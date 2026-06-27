import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, RefreshCw, Loader2, Quote, Target, Heart, Lightbulb, Sparkles } from 'lucide-react';
import api from '../../services/api';

export default function CoachPage() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState('');

  useEffect(() => { fetchCoach(); }, []);

  const fetchCoach = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/coach/daily');
      setContent(data.content);
      setDate(data.date);
    } catch { } finally { setLoading(false); }
  };

  const cards = content ? [
    { icon: Sparkles, label: 'Daily Affirmation', text: content.affirmation, color: 'from-violet-500 to-purple-600', bg: 'bg-violet-50', border: 'border-violet-100' },
    { icon: Quote, label: 'Inspiration', text: content.quote, color: 'from-amber-500 to-orange-600', bg: 'bg-amber-50', border: 'border-amber-100' },
    { icon: Target, label: 'Today\'s Challenge', text: content.challenge, color: 'from-emerald-500 to-green-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
    { icon: Heart, label: 'Gratitude Prompt', text: content.gratitudePrompt, color: 'from-pink-500 to-rose-600', bg: 'bg-pink-50', border: 'border-pink-100' },
    { icon: Lightbulb, label: 'Wellness Tip', text: content.tip, color: 'from-cyan-500 to-teal-600', bg: 'bg-cyan-50', border: 'border-cyan-100' },
  ] : [];

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <Star className="w-8 h-8 text-amber-500" /> Daily Coach
          </h1>
          {date && <p className="text-slate-500 mt-1">{date}</p>}
        </div>
        <button onClick={fetchCoach} disabled={loading} className="btn-secondary flex items-center gap-2">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center animate-pulse">
            <Star className="w-8 h-8 text-white" />
          </div>
          <p className="text-slate-500">Preparing your daily wellness content...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {cards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`card ${card.bg} ${card.border} border`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center flex-shrink-0`}>
                  <card.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-slate-700">{card.label}</h3>
              </div>
              <p className="text-slate-700 leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}