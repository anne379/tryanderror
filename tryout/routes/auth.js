import express from 'express';
import supabase from '../supabase.js';
import dotenv from 'dotenv';
import cors from 'cors'
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { Resend } from 'resend';
import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';

dotenv.config()
const router = express.Router()

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 4, // limit each IP to 5 requests per windowMs
    message: { error: "Too many login attempts from this IP. Please try again after 15 minutes." },
    standardHeaders: true,
    legacyHeaders: false,
});

router.post('/login', loginLimiter, [
    body('email').isEmail().normalizeEmail().withMessage('A valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ error: errors.array()[0].msg });
        }

        const { email, password } = req.body;
        //validate input
        if (!email || !password) {
            return res.status(400).json({ error: "Fill in all required fields" })
        }

        //retrieve from the database and check if user email is valid
        const { data, error } = await supabase
            .from('Users')
            .select('*')
            .eq('email', email)
            .single();

        if (error || !data) {
            return res.status(401).json({ error: "Invalid email or password" });
        }
        //compare password
        const isPasswordValid = await bcrypt.compare(password, data.password_hash)

        if (!isPasswordValid) {
            return res.status(401).json({ error: "Invalid credentials" })
        }

        //create tokenPayload
        const tokenPayload = {
            id: data.id,
            email: data.email,
        }

        //create jwt token
        const JWT_SECRET = process.env.JWT_SECRET
        const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN

        const token = jwt.sign(tokenPayload, JWT_SECRET, {
            expiresIn: JWT_EXPIRES_IN
        })

        // Set cookie for localhost development
        res.cookie('authToken', token, {
            httpOnly: true,
            secure: false, // Set to false for localhost (HTTP)
            sameSite: 'lax', // Changed from 'none' to 'lax' for localhost
            maxAge: 60 * 60 * 1000, // 1 hour
            path: '/' // Explicitly set path
        });

        //response data
        const { password_hash, ...user } = data;
        return res.status(200).json({
            message: "Login successful",
            user: user,
            token: token // Also send token in response for fallback
        })

    }
    catch (error) {
        console.error(error.message)
        return res.status(500).json({ error: 'Internal server error' })
    }

})

//middleware to verify token
const authenticateToken = (req, res, next) => {
    const JWT_SECRET = process.env.JWT_SECRET;

    console.log('=== AUTH MIDDLEWARE DEBUG ===');
    console.log('Cookies:', req.cookies);
    console.log('Headers:', req.headers);
    console.log('Authorization header:', req.headers['authorization']);

    // First try to get token from cookies
    let token = req.cookies.authToken;

    // If no cookie token, check authorization header for mobile apps
    if (!token) {
        const authHeader = req.headers['authorization'];
        token = authHeader && authHeader.split(' ')[1]; // Bearer <token>
    }

    if (!token) {
        return res.status(401).json({ error: 'Access token is required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            console.error('JWT verification error:', err.message);
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

const forgotPasswordLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: { error: "Too many password reset requests from this IP. Please try again after 15 minutes." },
    standardHeaders: true,
    legacyHeaders: false,
});

router.post('/forgot-password', forgotPasswordLimiter, async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ error: "Email is required" });

        const { data: user, error } = await supabase
            .from('Users')
            .select('*')
            .eq('email', email)
            .single();

        if (error || !user) {
            // Return 200 even if user not found to prevent email enumeration
            return res.status(200).json({ message: "If that email exists, a reset link has been sent." });
        }

        const resetToken = crypto.randomBytes(32).toString('hex');
        const resetTokenExpires = Date.now() + 3600000; // 1 hour

        const { error: updateError } = await supabase
            .from('Users')
            .update({
                reset_password_token: resetToken,
                reset_password_expires: resetTokenExpires
            })
            .eq('email', email);

        if (updateError) throw updateError;

        const resend = new Resend(process.env.RESEND_API_KEY);
        const resetLink = `http://localhost:5173/reset-password?token=${resetToken}`;

        await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: email,
            subject: 'Lumi - Password Reset',
            html: `<p>You requested a password reset. Click the link below to reset it:</p><br><a href="${resetLink}">Reset Password</a><br><p>This link expires in 1 hour.</p>`
        });

        return res.status(200).json({ message: "If that email exists, a reset link has been sent." });
    } catch (error) {
        console.error("Forgot password error:", error.message);
        return res.status(500).json({ error: 'Internal server error' });
    }
});

router.post('/reset-password', forgotPasswordLimiter, async (req, res) => {
    try {
        const { token, newPassword } = req.body;
        if (!token || !newPassword) return res.status(400).json({ error: "Token and new password required" });
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[A-Za-z\d\W_]{8,}$/;
        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({ error: "Password must be at least 8 characters and contain an uppercase letter, a lowercase letter, a number, and a symbol." });
        }

        const { data: user, error } = await supabase
            .from('Users')
            .select('*')
            .eq('reset_password_token', token)
            .single();

        if (error || !user || parseInt(user.reset_password_expires) < Date.now()) {
            return res.status(400).json({ error: "Invalid or expired reset token" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        const { error: updateError } = await supabase
            .from('Users')
            .update({
                password_hash: hashedPassword,
                reset_password_token: null,
                reset_password_expires: null
            })
            .eq('id', user.id);

        if (updateError) throw updateError;

        return res.status(200).json({ message: "Password updated successfully" });
    } catch (error) {
        console.error("Reset password error:", error.message);
        return res.status(500).json({ error: "Internal server error" });
    }
});

export { authenticateToken };
export default router