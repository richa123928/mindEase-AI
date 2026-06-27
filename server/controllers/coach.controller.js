import Groq from 'groq-sdk';

let groq;
const getGroq = () => {
  if (!groq) groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  return groq;
};

export const getDailyCoach = async (req, res) => {
  try {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    const completion = await getGroq().chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are a daily wellness coach. Generate today's wellness content for ${today}. 
          Respond ONLY with a JSON object containing exactly these keys:
          - "affirmation": a powerful daily affirmation (1-2 sentences)
          - "quote": an inspiring quote with attribution
          - "challenge": a specific, achievable wellness challenge for today
          - "gratitudePrompt": a thoughtful gratitude journaling prompt
          - "tip": a practical mental wellness tip
          Only return the JSON, no markdown, no preamble.`,
        },
        { role: 'user', content: 'Generate my daily wellness content.' },
      ],
      max_tokens: 600,
      temperature: 0.8,
    });

    const raw = completion.choices[0]?.message?.content || '{}';
    const content = JSON.parse(raw.replace(/```json|```/g, '').trim());

    res.json({ success: true, content, date: today });
  } catch (error) {
    // Fallback content
    res.json({
      success: true,
      content: {
        affirmation: 'I am worthy of peace, love, and all good things. Today I choose to grow.',
        quote: '"The greatest glory in living lies not in never falling, but in rising every time we fall." — Nelson Mandela',
        challenge: 'Take 3 mindful breaks today — pause, breathe deeply for 1 minute, and notice how you feel.',
        gratitudePrompt: 'What is one small moment from yesterday that brought you unexpected joy or comfort?',
        tip: 'Drink a glass of water before checking your phone each morning. This simple habit grounds you in the present moment.',
      },
      date: new Date().toLocaleDateString(),
    });
  }
};