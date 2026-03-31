import express from 'express';
import supabase from '../supabase.js';
import { authenticateToken } from './auth.js';

const router = express.Router();

router.post('/verify', authenticateToken, async (req, res) => {
    try {
        const { reference } = req.body;
        const userEmail = req.user.email; // Extracted from JWT token via authenticateToken
        
        if (!reference) {
            return res.status(400).json({ error: 'Missing payment reference' });
        }

        console.log(`Verifying payment reference: ${reference} for user: ${userEmail}`);

        // Verify with Paystack using the Test Secret Key
        const fetchUrl = `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`;
        // Use global fetch
        const response = await globalThis.fetch(fetchUrl, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${process.env.TEST_SECRET_KEY}`
            }
        });
        
        const data = await response.json();
        
        if (data.status && data.data.status === 'success') {
            console.log('Payment verified successfully with Paystack');
            
            // Valid transaction, update Supabase user
            const { error, data: updatedUser } = await supabase
                .from('Users')
                .update({ subscription: 'Lumi Pro' })
                .eq('email', userEmail)
                .select()
                .single();
                
            if (error) {
                console.error('Failed to update user subscription:', error);
                return res.status(500).json({ error: 'Payment successful, but failed to update account status. Contact support.' });
            }
            
            return res.status(200).json({ 
                success: true, 
                message: 'Payment verified and subscription activated',
                user: updatedUser
            });
        } else {
            console.error('Paystack verification failed:', data);
            return res.status(400).json({ error: 'Payment verification failed or pending' });
        }
    } catch (err) {
        console.error('Payment verification error:', err);
        return res.status(500).json({ error: 'Internal server error during verification' });
    }
});

export default router;
