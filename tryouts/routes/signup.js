import express from "express"
import supabase from "../supabase.js";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';
dotenv.config();

const router = express.Router()

const signupLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 3,
    message: { error: "Too many accounts created from this IP. Please try again after an hour." },
    standardHeaders: true,
    legacyHeaders: false,
});

router.post("/signup", signupLimiter, [
    body('firstName').trim().escape().notEmpty().withMessage('First name is required'),
    body('lastName').trim().escape().notEmpty().withMessage('Last name is required'),
    body('email').isEmail().normalizeEmail().withMessage('A valid email is required'),
    body('password').isStrongPassword({
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1
    }).withMessage('Password must be at least 8 characters and contain an uppercase letter, a lowercase letter, a number, and a symbol.'),
    body('examType').trim().escape(),
    body('yearsOfStudy').trim().escape()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ error: errors.array()[0].msg });
        }

        const { firstName, lastName, email, password, examType, yearsOfStudy } = req.body
        if (!firstName || !lastName || !email || !password || !yearsOfStudy) {
            return res.status(400).json({ error: "Fill all required fields" })
        }

        //hash the password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)


        //check if user already exists
        const { data: existingUser, error: checkError } = await supabase
            .from('Users')
            .select('email')
            .eq('email', email)
            .single();

        if (existingUser) {
            return res.status(409).json({ error: "User with this email already exists" });
        }

        //create a new user
        const { data, error } = await supabase
            .from('Users')
            .insert({
                first_name: firstName,
                last_name: lastName,
                email: email,
                password_hash: hashedPassword,
                examType: examType,
                yearsOfStudy: yearsOfStudy
            })
            .select('*')
            .single();

        // Check for database error
        if (error || !data) {
            console.error('Database insert error:', error);
            return res.status(500).json({
                error: error?.message || 'Failed to create user account'
            });
        }

        const { password_hash, ...user } = data
        return res.status(201).json({
            message: "User created successfully",
            user: user
        })
    }
    //check for error
    catch (error) {
        console.error(error.message)
        // Handle specific database errors



        return res.status(500).json({ error: error.message })
    }






})



export default router