import express from 'express'
import questions from './routes/questions.js'
import signup from './routes/signup.js'
import cors from 'cors'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser';
import auth from './routes/auth.js'
import quizResults from './routes/quiz_results.js'
import markTheory from './routes/mark-theory.js'
import topics from './routes/topics.js'
import payment from './routes/payment.js'
import helmet from 'helmet';
import hpp from 'hpp';

dotenv.config()
const app = express()
const PORT = 5001

const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions))
app.use(helmet()) // Set security HTTP headers
app.use(express.json({ limit: '10kb' })) // Limit body size to prevent DOS
app.use(hpp()) // Prevent HTTP Parameter Pollution
app.use(cookieParser())

app.use('/api/questions', questions)
app.use('/api/auth', signup)
app.use('/api/auth', auth)
app.use('/api/quiz-results', quizResults)
app.use('/api/mark-theory', markTheory)
app.use('/api/topics', topics)
app.use('/api/payment', payment)


app.listen(PORT, console.log("Server running on " + PORT))

