import Chat from '../models/Chat.model.js';
import Mood from '../models/Mood.model.js';
import Journal from '../models/Journal.model.js';
import User from '../models/User.model.js';

const MOOD_SCORES = {
  happy: 90, excited: 85, motivated: 80, calm: 75,
  lonely: 40, sad: 30, anxious: 25, stressed: 20, angry: 15,
};

export const getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [moods, journals, chats, user] = await Promise.all([
      Mood.find({ userId, date: { $gte: thirtyDaysAgo } }).sort('date'),
      Journal.find({ userId, createdAt: { $gte: thirtyDaysAgo } }).select('title createdAt sentiment mood'),
      Chat.find({ userId, createdAt: { $gte: thirtyDaysAgo } }).select('title createdAt personality'),
      User.findById(userId),
    ]);

    // Calculate wellness score
    const recentMoods = moods.filter(m => m.date >= sevenDaysAgo);
    let wellnessScore = 50;
    if (recentMoods.length > 0) {
      const avg = recentMoods.reduce((sum, m) => sum + (MOOD_SCORES[m.mood] || 50), 0) / recentMoods.length;
      wellnessScore = Math.round(avg);
    }

    // Weekly mood trend
    const weeklyMoodData = [];
    for (let i = 6; i >= 0; i--) {
      const day = new Date();
      day.setDate(day.getDate() - i);
      day.setHours(0, 0, 0, 0);
      const nextDay = new Date(day);
      nextDay.setDate(nextDay.getDate() + 1);

      const dayMoods = moods.filter(m => m.date >= day && m.date < nextDay);
      const avgScore = dayMoods.length > 0
        ? Math.round(dayMoods.reduce((sum, m) => sum + (MOOD_SCORES[m.mood] || 50), 0) / dayMoods.length)
        : null;

      weeklyMoodData.push({
        day: day.toLocaleDateString('en-US', { weekday: 'short' }),
        score: avgScore,
        entries: dayMoods.length,
      });
    }

    // Emotion distribution
    const emotionCounts = {};
    moods.forEach(m => {
      emotionCounts[m.mood] = (emotionCounts[m.mood] || 0) + 1;
    });

    res.json({
      success: true,
      dashboard: {
        wellnessScore,
        totalMoodLogs: moods.length,
        totalJournals: journals.length,
        totalChatSessions: chats.length,
        streak: user.streak || 0,
        weeklyMoodData,
        emotionDistribution: emotionCounts,
        recentActivity: {
          moods: moods.slice(-5).reverse(),
          journals: journals.slice(0, 5),
          chats: chats.slice(0, 5),
        },
        insights: generateInsights(moods, journals, chats),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

function generateInsights(moods, journals, chats) {
  const insights = [];

  if (moods.length === 0) {
    insights.push({ type: 'info', text: 'Start logging your mood daily to see personalized insights.' });
  } else {
    const moodCounts = {};
    moods.forEach(m => { moodCounts[m.mood] = (moodCounts[m.mood] || 0) + 1; });
    const dominant = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0];

    if (dominant) {
      if (['stressed', 'anxious', 'sad'].includes(dominant[0])) {
        insights.push({ type: 'warning', text: `You've been feeling ${dominant[0]} frequently. Consider trying a breathing exercise or talking to the AI therapist.` });
      } else if (['happy', 'excited', 'motivated'].includes(dominant[0])) {
        insights.push({ type: 'positive', text: `You've been feeling ${dominant[0]} most often. Keep up the great work! 🌟` });
      }
    }
  }

  if (journals.length >= 3) {
    insights.push({ type: 'positive', text: `You've written ${journals.length} journal entries this month. Journaling consistently boosts self-awareness.` });
  }

  if (chats.length >= 5) {
    insights.push({ type: 'info', text: 'You\'re actively using AI therapy sessions. Consistency is key to emotional growth.' });
  }

  return insights;
}