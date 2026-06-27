import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SmilePlus, Loader2, Trash2 } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const MOODS = [
  { value: 'happy', emoji: '😊', label: 'Happy', color: '#f59e0b' },
  { value: 'excited', emoji: '🤩', label: 'Excited', color: '#f97316' },
  { value: 'motivated', emoji: '💪', label: 'Motivated', color: '#6366f1' },
  { value: 'calm', emoji: '😌', label: 'Calm', color: '#14b8a6' },
  { value: 'lonely', emoji: '😔', label: 'Lonely', color: '#8b5cf6' },
  { value: 'sad', emoji: '😢', label: 'Sad', color: '#3b82f6' },
  { value: 'anxious', emoji: '😰', label: 'Anxious', color: '#eab308' },
  { value: 'stressed', emoji: '😤', label: 'Stressed', color: '#ef4444' },
  { value: 'angry', emoji: '😠', label: 'Angry', color: '#dc2626' },
];

export default function MoodPage() {
  const [selectedMood, setSelectedMood] = useState('');
  const [note, setNote] = useState('');
  const [intensity, setIntensity] = useState(5);
  const [loading, setLoading] = useState(false);
  const [moods, setMoods] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [period, setPeriod] = useState('7');

  useEffect(() => { fetchMoods(); }, [period]);

  const fetchMoods = async () => {
    try {
      const { data } = await api.get(`/mood?period=${period}`);
      setMoods(data.moods);
      setAnalytics(data.analytics);
    } catch { }
  };

  const handleLog = async () => {
    if (!selectedMood) return toast.error('Please select a mood');
    setLoading(true);
    try {
      await api.post('/mood', { mood: selectedMood, note, intensity });
      toast.success('Mood logged! 🌟');
      setSelectedMood('');
      setNote('');
      setIntensity(5);
      fetchMoods();
    } catch {
      toast.error('Failed to log mood');
    } finally {
      setLoading(false);
    }
  };

  const deleteMood = async (id) => {
    try {
      await api.delete(`/mood/${id}`);
      toast.success('Entry deleted');
      fetchMoods();
    } catch { }
  };

  const chartData = Object.entries(analytics?.moodDistribution || {}).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
    fill: MOODS.find(m => m.value === name)?.color || '#6366F1',
  }));

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Mood Tracker</h1>
        <p className="text-slate-500 mt-1">How are you feeling right now?</p>
      </div>

      {/* Log Mood */}
      <div className="card">
        <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <SmilePlus className="w-5 h-5 text-primary-500" /> Log Your Mood
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3 mb-6">
          {MOODS.map(m => (
            <motion.button
              key={m.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedMood(m.value)}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 transition-all ${
                selectedMood === m.value
                  ? 'border-primary-500 bg-primary-50 shadow-md'
                  : 'border-slate-100 hover:border-slate-300'
              }`}
            >
              <span className="text-3xl">{m.emoji}</span>
              <span className="text-xs font-medium text-slate-600">{m.label}</span>
            </motion.button>
          ))}
        </div>

        {selectedMood && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Intensity: {intensity}/10
              </label>
              <input
                type="range" min="1" max="10" value={intensity}
                onChange={e => setIntensity(parseInt(e.target.value))}
                className="w-full accent-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Add a note (optional)</label>
              <textarea
                value={note}
                onChange={e => setNote(e.target.value)}
                className="input resize-none"
                rows={2}
                placeholder="What's contributing to this feeling?"
              />
            </div>
            <button onClick={handleLog} disabled={loading} className="btn-primary flex items-center gap-2">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Logging...</> : '✓ Log Mood'}
            </button>
          </motion.div>
        )}
      </div>

      {/* Analytics */}
      {analytics && (
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Logs', value: analytics.totalEntries, emoji: '📊' },
            { label: 'Avg. Score', value: `${analytics.averageScore}%`, emoji: '📈' },
            { label: 'Most Common', value: analytics.dominantMood, emoji: '🎯' },
          ].map((s, i) => (
            <div key={i} className="card text-center">
              <div className="text-3xl mb-1">{s.emoji}</div>
              <div className="text-2xl font-bold text-slate-800 capitalize">{s.value}</div>
              <div className="text-sm text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">Mood Distribution</h3>
          <select value={period} onChange={e => setPeriod(e.target.value)} className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px' }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-40 flex items-center justify-center text-slate-400 text-sm">No data for this period</div>
        )}
      </div>

      {/* History */}
      <div className="card">
        <h3 className="font-semibold text-slate-800 mb-4">Recent Entries</h3>
        <div className="space-y-3">
          {moods.slice(0, 10).map(m => {
            const mood = MOODS.find(mo => mo.value === m.mood);
            return (
              <div key={m._id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 group transition-colors">
                <span className="text-2xl">{mood?.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-700 capitalize">{m.mood}</span>
                    <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{m.intensity}/10</span>
                  </div>
                  {m.note && <p className="text-sm text-slate-500 mt-0.5 truncate">{m.note}</p>}
                  <p className="text-xs text-slate-400 mt-0.5">{new Date(m.date).toLocaleString()}</p>
                </div>
                <button onClick={() => deleteMood(m._id)} className="opacity-0 group-hover:opacity-100 p-1 text-red-400 hover:text-red-600 transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
          {moods.length === 0 && (
            <div className="text-center py-8 text-slate-400">
              <SmilePlus className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p>No mood entries yet. Start tracking above!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}