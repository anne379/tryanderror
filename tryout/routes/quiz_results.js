import express from 'express';
import supabase from '../supabase.js';
import dotenv from 'dotenv';
import { authenticateToken } from './auth.js';

dotenv.config();
const router = express.Router();


router.get('/stats/me', authenticateToken, async (req, res) => {
  try {
    const user_id = req.user.id;
    console.log('Fetching stats for user_id:', user_id);

    // Get all quiz results for the user
    const { data: quizResults, error } = await supabase
      .from('QuestionsAnswered')
      .select('*')
      .eq('user_id', user_id)
      .order('completed_at', { ascending: false });

    console.log('Query result:', { quizResults, error });

    if (error) {
      console.error('Error fetching quiz results:', error);
      return res.status(500).json({ error: 'Failed to fetch quiz statistics' });
    }

    console.log(`Found ${quizResults?.length || 0} quiz results`);

    // Calculate overall statistics
    const totalQuizzes = quizResults.length;
    const totalQuestionsAnswered = quizResults.reduce((sum, quiz) => sum + (quiz.questions_answered || 0), 0);
    const averageScore = totalQuizzes > 0
      ? Math.round(quizResults.reduce((sum, quiz) => sum + quiz.score_percentage, 0) / totalQuizzes)
      : 0;
    const bestScore = totalQuizzes > 0
      ? Math.max(...quizResults.map(quiz => quiz.score_percentage))
      : 0;

    // Calculate study streak (simplified version - days with quiz activity)
    const uniqueDates = [...new Set(quizResults.map(quiz =>
      new Date(quiz.completed_at).toDateString()
    ))];
    const studyStreak = uniqueDates.length;

    // Group by quiz type (MCQ vs Theory)
    const byQuizType = {
      mcq: {
        total_attempts: 0,
        total_questions_answered: 0,
        total_score: 0,
        best_score: 0
      },
      theory: {
        total_attempts: 0,
        total_questions_answered: 0,
        total_score: 0,
        best_score: 0
      }
    };

    quizResults.forEach(quiz => {
      const quizType = quiz.quiz_type || 'mcq';
      if (byQuizType[quizType]) {
        byQuizType[quizType].total_attempts++;
        byQuizType[quizType].total_questions_answered += (quiz.questions_answered || 0);
        byQuizType[quizType].total_score += quiz.score_percentage;
        byQuizType[quizType].best_score = Math.max(byQuizType[quizType].best_score, quiz.score_percentage);
      }
    });

    // Calculate average scores by quiz type
    Object.keys(byQuizType).forEach(type => {
      if (byQuizType[type].total_attempts > 0) {
        byQuizType[type].average_score = Math.round(
          byQuizType[type].total_score / byQuizType[type].total_attempts
        );
      } else {
        byQuizType[type].average_score = 0;
      }
    });

    // Group by subject and quiz type
    const bySubject = {};
    quizResults.forEach(quiz => {
      const subject = quiz.subject;
      const quizType = quiz.quiz_type || 'mcq';
      if (!subject) return;

      if (!bySubject[subject]) {
        bySubject[subject] = {
          mcq: {
            total_attempts: 0,
            best_score: 0,
            total_score: 0,
            total_questions_answered: 0
          },
          theory: {
            total_attempts: 0,
            best_score: 0,
            total_score: 0,
            total_questions_answered: 0
          }
        };
      }

      if (bySubject[subject][quizType]) {
        bySubject[subject][quizType].total_attempts++;
        bySubject[subject][quizType].best_score = Math.max(
          bySubject[subject][quizType].best_score,
          quiz.score_percentage
        );
        bySubject[subject][quizType].total_score += quiz.score_percentage;
        bySubject[subject][quizType].total_questions_answered += (quiz.questions_answered || 0);
      }
    });

    // Calculate average scores by subject and quiz type
    Object.keys(bySubject).forEach(subject => {
      ['mcq', 'theory'].forEach(type => {
        if (bySubject[subject][type].total_attempts > 0) {
          bySubject[subject][type].average_score = Math.round(
            bySubject[subject][type].total_score / bySubject[subject][type].total_attempts
          );
        } else {
          bySubject[subject][type].average_score = 0;
        }
      });
    });

    // Recent activity (last 10 quizzes)
    const recentActivity = quizResults.slice(0, 10).map(quiz => ({
      subject: quiz.subject,
      score_percentage: quiz.score_percentage,
      questions_answered: quiz.questions_answered,
      completed_at: quiz.completed_at,
      year: quiz.year,
      attempt_number: quiz.attempt_number,
      quiz_type: quiz.quiz_type || 'mcq'
    }));

    const responseData = {
      overview: {
        total_quizzes: totalQuizzes,
        total_questions_answered: totalQuestionsAnswered,
        average_score: averageScore,
        best_score: bestScore,
        study_streak: studyStreak
      },
      by_quiz_type: byQuizType,
      by_subject: bySubject,
      recent_activity: recentActivity
    };

    console.log('Sending response:', responseData);

    res.status(200).json({
      success: true,
      data: responseData
    });

  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({
      error: 'Internal server error',
      details: error.message
    });
  }
});

// POST /api/quiz-results - Save quiz completion results
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      year,
      subject,
      total_questions,
      questions_correct,
      questions_incorrect,
      questions_unanswered,
      questions_answered,
      score_percentage,
      quiz_type,
      time_taken_seconds
    } = req.body;

    // Get user_id from authenticated token
    const user_id = req.user.id;

    console.log('Authenticated user ID:', user_id);
    console.log('Quiz result data:', req.body);

    // Validate required fields
    if (!year || !subject || total_questions === undefined ||
      questions_correct === undefined || questions_incorrect === undefined ||
      questions_unanswered === undefined || questions_answered === undefined ||
      score_percentage === undefined) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['year', 'subject', 'total_questions', 'questions_correct', 'questions_incorrect', 'questions_unanswered', 'questions_answered', 'score_percentage']
      });
    }


    if (quiz_type !== 'theory' && questions_answered !== (questions_correct + questions_incorrect)) {
      return res.status(400).json({
        error: 'Data validation failed: questions_answered should equal questions_correct + questions_incorrect'
      });
    }

    const { data: existingAttempts, error: attemptError } = await supabase
      .from('QuestionsAnswered')
      .select('attempt_number')
      .eq('user_id', user_id)
      .eq('year', year)
      .order('attempt_number', { ascending: false })
      .limit(1);

    if (attemptError) {
      console.error('Error fetching existing attempts:', attemptError);
      return res.status(500).json({ error: 'Failed to determine attempt number' });
    }


    const nextAttemptNumber = existingAttempts.length > 0
      ? existingAttempts[0].attempt_number + 1
      : 1;


    const insertData = {
      user_id,
      year: year.toString(),
      subject,
      attempt_number: nextAttemptNumber,
      total_questions,
      questions_correct,
      questions_incorrect,
      questions_unanswered,
      questions_answered,
      score_percentage,
      quiz_type: quiz_type || 'mcq',
      completed_at: new Date().toISOString(),
      time_taken_seconds
    };

    console.log('Insert data:', insertData);

    // Insert the quiz results
    const { data, error } = await supabase
      .from('QuestionsAnswered')
      .insert([insertData])
      .select()
      .single();

    if (error) {
      console.error('Supabase insert error:', error);
      return res.status(500).json({
        error: 'Failed to save quiz results',
        details: error.message
      });
    }

    console.log('Successfully inserted:', data);

    res.status(201).json({
      success: true,
      message: 'Quiz results saved successfully',
      data: {
        id: data.id,
        attempt_number: data.attempt_number,
        score_percentage: data.score_percentage,
        questions_answered: data.questions_answered,
        subject: data.subject
      }
    });

  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({
      error: 'Internal server error',
      details: error.message
    });
  }
});


router.get('/:userId', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const { subject, year, limit = 10 } = req.query;


    if (parseInt(userId) !== req.user.id) {
      return res.status(403).json({ error: 'Access denied. You can only view your own results.' });
    }

    let query = supabase
      .from('QuestionsAnswered')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false })
      .limit(parseInt(limit));

    if (subject) {
      query = query.eq('subject', subject);
    }

    if (year) {
      query = query.eq('year', year);
    }

    const { data, error } = await query;

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json({
      success: true,
      data
    });

  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({
      error: 'Internal server error',
      details: error.message
    });
  }
});

export default router;