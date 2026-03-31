import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import supabase from '../supabase.js';
import dotenv from 'dotenv';

dotenv.config();
const router = express.Router();

// Initialize Gemini AI (will be checked per request)
let genAI;

router.post('/', async (req, res) => {
    try {
        console.log('\n=== AI Marking Request Received ===');
        const { answers, questions } = req.body;

        console.log('Number of questions:', questions?.length);
        console.log('Number of answers:', Object.keys(answers || {}).length);

        if (!answers || !questions || questions.length === 0) {
            console.error('❌ Missing data - answers:', !!answers, 'questions:', questions?.length);
            return res.status(400).json({ error: 'Missing answers or questions' });
        }

        // Check if API key is set
        if (!process.env.GEMINI_API_KEY) {
            console.error('❌ GEMINI_API_KEY not found in environment variables');
            return res.status(500).json({ error: 'AI service not configured. Please add GEMINI_API_KEY to .env file' });
        }

        console.log('✅ API Key present');

        // Initialize Gemini AI with the key
        genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

        // Prepare batch marking prompt
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        // Build the marking prompt
        let prompt = `You are a top-notch WAEC (West African Examinations Council) Chief Examiner.
Your goal is to mark student answers with extreme accuracy, strictly following the specific marking scheme provided for each question.

### Marking Principles:
1. **Strict Adherence to Marking Scheme**: You MUST grade the answer based STRICTLY on what is in the "marking_scheme". Follow its "grading_rubric", "marking_criteria", or "acceptable_points" exactly. Do not award marks for correct statements that are not backed by the scheme.
2. **Partial Credit**: Award partial marks as specified in the scheme's allocation rules.
3. **Terminology**: For Science/Technical subjects, require precise terminology, acceptable synonyms, and required keywords as defined in the scheme.
4. **Consistency**: Be fair and consistent.
5. **Quality Check**: Pay attention to "instructions" or "examiner_notes" included in the marking scheme.

Return your response as a JSON array with this exact structure:
[
  {
    "question_id": <question_id>,
    "score": <score_out_of_total>,
    "max_marks": <total_marks_for_question_from_scheme_or_db>,
    "percentage": <percentage_score>,
    "feedback": "<precise feedback citing specific missing keywords or rubric points from the scheme>",
    "strengths": ["<specific points hit>"],
    "improvements": ["<specific points missed or misconceptions>"]
  }
]

Questions to mark:
`;

        // Filter out non-markable objects (like CASE STUDY passages)
        const markableQuestions = questions.filter(q =>
            q.question_number &&
            q.question_number !== 'CASE STUDY' &&
            q.question_text
        );

        console.log('Markable questions count:', markableQuestions.length);

        // Add each question and answer
        markableQuestions.forEach((question, index) => {
            const studentAnswer = answers[question.id] || '';
            const answerText = typeof studentAnswer === 'object' ? studentAnswer.text || '' : studentAnswer;

            // Parse marking scheme if it's a string (e.g., from DB JSON stringified)
            let parsedMarkingScheme = null;
            if (question.marking_scheme) {
                if (typeof question.marking_scheme === 'string') {
                    try {
                        parsedMarkingScheme = JSON.parse(question.marking_scheme);
                    } catch (e) {
                        console.warn(`Could not parse marking_scheme for question ${question.id}`);
                        parsedMarkingScheme = question.marking_scheme;
                    }
                } else {
                    parsedMarkingScheme = question.marking_scheme;
                }
            }

            // Determine if we have a robust marking scheme object
            const hasMarkingScheme = parsedMarkingScheme && typeof parsedMarkingScheme === 'object';
            const totalMarks = parsedMarkingScheme?.total_marks || question.mark || 10;

            prompt += `
---
QUESTION ${index + 1} (ID: ${question.id}):
Question Number: ${question.question_number}
Total Marks: ${totalMarks}
Question: ${question.question_text}

MARKING SCHEME / MODEL ANSWER:
${hasMarkingScheme
                    ? JSON.stringify(parsedMarkingScheme, null, 2)
                    : (question.solution_text || 'No model answer provided')}

STUDENT ANSWER:
${answerText || 'No answer provided'}
---
`;
        });

        prompt += `\n\nRemember: Return ONLY a valid JSON array. Do not include any other text.`;

        console.log('📤 Sending request to Gemini API...');
        console.log('Prompt length:', prompt.length, 'characters');

        // Call Gemini API
        const result = await model.generateContent(prompt);
        console.log('✅ Received response from Gemini API');
        const response = await result.response;
        let responseText = response.text();

        // Clean up response - remove markdown code blocks if present
        responseText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

        // Parse the JSON response
        let markingResults;
        try {
            markingResults = JSON.parse(responseText);
        } catch (parseError) {
            console.error('Failed to parse AI response:', responseText);
            throw new Error('Invalid response format from AI');
        }

        // Validate the response structure
        console.log('Parsed results count:', markingResults?.length);
        console.log('Expected questions count:', markableQuestions.length);

        if (!Array.isArray(markingResults)) {
            console.error('❌ AI response is not an array:', typeof markingResults);
            throw new Error('AI response does not match expected format: Not an array');
        }

        if (markingResults.length !== markableQuestions.length) {
            console.error('❌ AI response length mismatch. Got:', markingResults.length, 'Expected:', markableQuestions.length);
            console.log('AI Response Content:', JSON.stringify(markingResults, null, 2));
            throw new Error(`AI response does not match expected format: Expected ${markableQuestions.length} items but got ${markingResults.length}`);
        }

        res.status(200).json({
            success: true,
            results: markingResults,
            total_questions: questions.length
        });

    } catch (error) {
        console.error('\n❌ Error marking theory questions:');
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        console.error('Error stack:', error.stack);

        res.status(500).json({
            error: error.message || 'Failed to mark questions',
            details: error.toString(),
            type: error.name
        });
    }
});

export default router;
