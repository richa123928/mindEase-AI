const EMOTION_KEYWORDS = {
  happy: ['happy', 'joy', 'great', 'wonderful', 'amazing', 'love', 'excited', 'fantastic', 'blessed'],
  sad: ['sad', 'unhappy', 'depressed', 'miserable', 'cry', 'crying', 'tears', 'hopeless', 'grief'],
  angry: ['angry', 'furious', 'mad', 'rage', 'frustrated', 'irritated', 'annoyed', 'hate'],
  anxious: ['anxious', 'worried', 'nervous', 'panic', 'fear', 'scared', 'dread', 'uneasy'],
  stressed: ['stressed', 'overwhelmed', 'pressure', 'burnout', 'exhausted', 'tired', 'drained'],
  calm: ['calm', 'peaceful', 'relaxed', 'serene', 'content', 'okay', 'fine', 'alright'],
  motivated: ['motivated', 'inspired', 'driven', 'focused', 'goal', 'achieve', 'succeed'],
};

const POSITIVE_WORDS = ['happy', 'good', 'great', 'wonderful', 'love', 'amazing', 'excellent', 'joy', 'blessed', 'grateful', 'hope', 'motivated', 'peaceful', 'calm', 'excited'];
const NEGATIVE_WORDS = ['sad', 'bad', 'terrible', 'hate', 'angry', 'depressed', 'anxious', 'stressed', 'worried', 'fear', 'hopeless', 'tired', 'overwhelmed', 'alone', 'lonely'];

export const detectEmotion = (text) => {
  const lower = text.toLowerCase();
  let maxCount = 0;
  let detectedEmotion = 'calm';

  for (const [emotion, keywords] of Object.entries(EMOTION_KEYWORDS)) {
    const count = keywords.filter(kw => lower.includes(kw)).length;
    if (count > maxCount) {
      maxCount = count;
      detectedEmotion = emotion;
    }
  }

  return detectedEmotion;
};

export const analyzeSentiment = (text) => {
  const lower = text.toLowerCase();
  const words = lower.split(/\s+/);

  let score = 0;
  words.forEach(word => {
    if (POSITIVE_WORDS.includes(word)) score += 1;
    if (NEGATIVE_WORDS.includes(word)) score -= 1;
  });

  const normalized = Math.max(-1, Math.min(1, score / Math.max(words.length * 0.1, 1)));

  let label = 'neutral';
  if (normalized > 0.2) label = 'positive';
  else if (normalized < -0.2) label = 'negative';

  return { score: parseFloat(normalized.toFixed(2)), label };
};