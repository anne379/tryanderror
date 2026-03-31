
import express from 'express';
import supabase from '../supabase.js';
import dotenv from 'dotenv';
import cors from 'cors';    
dotenv.config();
const router = express.Router();

router.get('/' , async(req,res)=>{
    try{
        const { year, examType, subject, type, topic } = req.query;
        let query = supabase
            .from('Questions')
            .select('*')
            .eq('examType', examType)
            .eq('subject', subject)
            .eq('type', type);

        if (year) {
            query = query.eq('year', parseInt(year));
        } else if (topic) {
            query = query.eq('topic', topic);
        }

        const { data, error } = await query;
            console.log('Supabase response:', { data, error }); 
       if(error){
        res.status(500).json({error : error.message})
       }
         else{
          res.status(200).json(data)
         }
    }catch(error){
        res.status(500).json({error: error.message})
    }
})

export default router;