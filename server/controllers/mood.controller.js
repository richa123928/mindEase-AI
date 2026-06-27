import Mood from '../models/Mood.model.js';

const MOOD_SCORES = {
  happy: 90, excited: 85, motivated: 80, calm: 75,
  lonely: 40, sad: 30, anxious: 25, stressed: 20, angry: 15,
};

export const logMood = async (req, res) => {
  try {
    const { mood, intensity, note, activities } = req.body;
    const entry = await Mood.create({
      userId: req.user.id,
      mood,
      intensity: intensity || 5,
      note,
      activities,
    });
    res.status(201).json({ success: true, entry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMoods = async (req, res) => {
  try {
    const { period = '7' } = req.query;
    const days = parseInt(period);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const moods = await Mood.find({
      userId: req.user.id,
      date: { $gte: startDate },
    }).sort('-date');

    // Analytics
    const moodCounts = {};
    let totalScore = 0;
    moods.forEach(m => {
      moodCounts[m.mood] = (moodCounts[m.mood] || 0) + 1;
      totalScore += MOOD_SCORES[m.mood] || 50;
    });

    const avgScore = moods.length > 0 ? Math.round(totalScore / moods.length) : 50;

    res.json({
      success: true,
      moods,
      analytics: {
        totalEntries: moods.length,
        averageScore: avgScore,
        moodDistribution: moodCounts,
        dominantMood: Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'calm',
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteMood = async (req, res) => {
  try {
    await Mood.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ success: true, message: 'Mood entry deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};