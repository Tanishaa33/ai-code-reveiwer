import express from 'express';
import { GoogleGenAI } from '@google/generative-ai';
import Review from '../models/Review.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Middleware to protect routes
const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Not authorized' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token failed' });
  }
};

router.post('/analyze', protect, async (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).json({ message: 'No code provided' });

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      Analyze the following code snippet. Provide your output strictly in JSON format with exactly these 4 keys:
      "workingBefore" (a numeric score out of 100 on code quality/correctness),
      "workingAfter" (an estimated numeric score out of 100 after applying fixes),
      "problem" (a concise, 1-2 sentence description of bugs or inefficiencies found),
      "solution" (a concise, clean description of the solution/refactoring steps).
      
      Code to analyze:
      ${code}
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Quick sanitization to make sure JSON parsing works cleanly
    const jsonString = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
    const analysisData = JSON.parse(jsonString);

    const savedReview = await Review.create({
      userId: req.userId,
      code,
      analysis: analysisData
    });

    res.status(200).json(savedReview);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'AI Analysis failed.' });
  }
});

router.get('/history', protect, async (req, res) => {
  try {
    const history = await Review.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;