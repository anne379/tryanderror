
import express from 'express';
import supabase from '../supabase.js';

const router = express.Router();

router.get('/:subject', async (req, res) => {
    try {
        const { subject } = req.params;
        const { data, error } = await supabase
            .from('topics')
            .select('topic')
            .ilike('subject', subject);

        if (error) {
            return res.status(500).json({ error: error.message });
        }

        const topicsList = data.map(t => t.topic);
        res.status(200).json(topicsList);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
