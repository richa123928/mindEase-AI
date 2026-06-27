import Groq from 'groq-sdk';
import Chat from '../models/Chat.model.js';
import { detectEmotion, analyzeSentiment } from '../utils/aiHelpers.js';

let groq;
const getGroq = () => {
  if (!groq) groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  return groq;
};

const PERSONALITIES = {
  therapist: `You are a compassionate, professional AI mental health companion named MindEase. 
    You listen deeply, validate emotions, ask thoughtful follow-up questions, and offer evidence-based 
    coping strategies from CBT, DBT, and mindfulness. You never diagnose medical conditions. 
    If someone is in crisis, always provide emergency resources (988 Suicide & Crisis Lifeline).
    Keep responses warm, concise (2-4 paragraphs), and human.`,

  friend: `You are a warm, caring supportive friend named MindEase. You listen, empathize, 
    share relatable perspectives, and gently encourage. You're not clinical — you're human, kind, 
    and present. Keep it conversational, real, and supportive.`,

  coach: `You are an energetic, goal-focused life coach named MindEase. You help users identify 
    obstacles, set achievable goals, build action plans, and stay accountable. You're direct, 
    motivating, and solution-oriented. Ask powerful questions.`,

  mentor: `You are a wise, experienced mentor named MindEase. You share insights, help users 
    see the bigger picture, offer life wisdom, and guide them toward their best selves. 
    Balance challenge with encouragement.`,
};

export const sendMessage = async (req, res) => {
  try {
    const { message, chatId, personality = 'therapist' } = req.body;
    const userId = req.user.id;

    // Crisis detection keywords
    const crisisKeywords = ['suicide', 'kill myself', 'end my life', 'want to die', 'self harm', 'hurt myself'];
    const isCrisis = crisisKeywords.some(kw => message.toLowerCase().includes(kw));

    let chat;
    if (chatId) {
      chat = await Chat.findOne({ _id: chatId, userId });
    }
    if (!chat) {
      chat = await Chat.create({
        userId,
        personality,
        title: message.slice(0, 50) + (message.length > 50 ? '...' : ''),
      });
    }

    // Add user message
    chat.messages.push({ role: 'user', content: message });

    // Build context for Groq
    const systemPrompt = PERSONALITIES[personality] || PERSONALITIES.therapist;
    const recentMessages = chat.messages.slice(-10).map(m => ({
      role: m.role,
      content: m.content,
    }));

    const crisisAddendum = isCrisis
      ? '\n\nIMPORTANT: This user may be in crisis. Respond with immediate compassion, take it seriously, and provide the 988 Suicide & Crisis Lifeline and encourage them to call or text 988 immediately.'
      : '';

    const completion = await getGroq().chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt + crisisAddendum },
        ...recentMessages,
      ],
      max_tokens: 800,
      temperature: 0.7,
    });

    const aiResponse = completion.choices[0]?.message?.content || "I'm here for you. Can you tell me more?";

    // Analyze emotion & sentiment
    const emotion = detectEmotion(message);
    const sentiment = analyzeSentiment(message);

    // Add AI message
    chat.messages.push({
      role: 'assistant',
      content: aiResponse,
      emotion,
      sentiment,
    });

    // Auto-generate title after first exchange
    if (chat.messages.length === 2) {
      chat.title = message.slice(0, 60);
    }

    await chat.save();

    res.json({
      success: true,
      message: aiResponse,
      chatId: chat._id,
      emotion,
      sentiment,
      isCrisis,
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ success: false, message: 'AI service temporarily unavailable.' });
  }
};

export const getChatHistory = async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.user.id })
      .select('title personality createdAt messages')
      .sort('-createdAt')
      .limit(20);
    res.json({ success: true, chats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getChatById = async (req, res) => {
  try {
    const chat = await Chat.findOne({ _id: req.params.id, userId: req.user.id });
    if (!chat) return res.status(404).json({ success: false, message: 'Chat not found.' });
    res.json({ success: true, chat });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteChat = async (req, res) => {
  try {
    await Chat.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ success: true, message: 'Chat deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};