import Groq from 'groq-sdk';
import Journal from '../models/Journal.model.js';
import { analyzeSentiment, detectEmotion } from '../utils/aiHelpers.js';

let groq;
const getGroq = () => {
  if (!groq) groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  return groq;
};


export const createJournal = async (req, res) => {
  try {
    const { title, content, mood } = req.body;

    // AI Analysis
    const sentiment = analyzeSentiment(content);
    const emotions = [detectEmotion(content)];

    // Get AI reflection
    let aiReflection = '';
    let themes = [];
    try {
      const completion = await getGroq().chat.completions.create({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'You are a compassionate journaling assistant. Analyze the journal entry and respond with a JSON object containing: "reflection" (2-3 sentence empathetic reflection), "themes" (array of 3-5 key themes as strings). Only respond with the JSON object, nothing else.',
          },
          { role: 'user', content: `Journal entry: "${content}"` },
        ],
        max_tokens: 300,
        temperature: 0.6,
      });

      const raw = completion.choices[0]?.message?.content || '{}';
      const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
      aiReflection = parsed.reflection || '';
      themes = parsed.themes || [];
    } catch {
      aiReflection = 'Thank you for sharing your thoughts. Journaling is a powerful tool for self-awareness.';
    }

    const journal = await Journal.create({
      userId: req.user.id,
      title,
      content,
      mood,
      sentiment,
      emotions,
      themes,
      aiReflection,
    });

    res.status(201).json({ success: true, journal });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getJournals = async (req, res) => {
  try {
    const { search, limit = 20, page = 1 } = req.query;
    const query = { userId: req.user.id };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await Journal.countDocuments(query);
    const journals = await Journal.find(query)
      .sort('-createdAt')
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .select('title mood sentiment emotions themes createdAt');

    res.json({ success: true, journals, total, page: parseInt(page) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getJournalById = async (req, res) => {
  try {
    const journal = await Journal.findOne({ _id: req.params.id, userId: req.user.id });
    if (!journal) return res.status(404).json({ success: false, message: 'Journal not found.' });
    res.json({ success: true, journal });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateJournal = async (req, res) => {
  try {
    const { title, content } = req.body;
    const sentiment = analyzeSentiment(content);
    const journal = await Journal.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { title, content, sentiment },
      { new: true }
    );
    res.json({ success: true, journal });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteJournal = async (req, res) => {
  try {
    await Journal.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ success: true, message: 'Journal deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};