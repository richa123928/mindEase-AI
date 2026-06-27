import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, BookOpen, Loader2, Trash2, Edit3 } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function JournalPage() {
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', mood: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchJournals(); }, [search]);

  const fetchJournals = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/journal${search ? `?search=${search}` : ''}`);
      setJournals(data.journals);
    } catch { } finally { setLoading(false); }
  };

  const createJournal = async () => {
    if (!form.title || !form.content) return toast.error('Please fill in title and content');
    setSubmitting(true);
    try {
      await api.post('/journal', form);
      toast.success('Journal saved & analyzed ✨');
      setForm({ title: '', content: '', mood: '' });
      setShowForm(false);
      fetchJournals();
    } catch { toast.error('Failed to save journal'); }
    finally { setSubmitting(false); }
  };

  const deleteJournal = async (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm('Delete this entry?')) return;
    try {
      await api.delete(`/journal/${id}`);
      toast.success('Entry deleted');
      fetchJournals();
    } catch { }
  };

  const sentimentColor = (label) => {
    if (label === 'positive') return 'text-emerald-500 bg-emerald-50';
    if (label === 'negative') return 'text-red-500 bg-red-50';
    return 'text-slate-500 bg-slate-100';
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Journal</h1>
          <p className="text-slate-500 mt-1">Write freely. AI analyzes your entries for insights.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Entry
        </button>
      </div>

      {/* Write Form */}
      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="card space-y-4">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Edit3 className="w-5 h-5 text-primary-500" /> New Journal Entry
          </h2>
          <input
            type="text"
            className="input"
            placeholder="Give your entry a title..."
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
          />
          <textarea
            className="input resize-none"
            rows={8}
            placeholder="Write freely about your thoughts, feelings, and experiences. The more you share, the more insight AI can provide..."
            value={form.content}
            onChange={e => setForm({ ...form, content: e.target.value })}
          />
          <select className="input" value={form.mood} onChange={e => setForm({ ...form, mood: e.target.value })}>
            <option value="">Select your mood (optional)</option>
            {['happy', 'sad', 'anxious', 'calm', 'stressed', 'motivated', 'angry', 'lonely', 'excited'].map(m => (
              <option key={m} value={m}>{m.charAt(0).toUpperCase() + m.slice(1)}</option>
            ))}
          </select>
          <div className="flex gap-3">
            <button onClick={createJournal} disabled={submitting} className="btn-primary flex items-center gap-2">
              {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</> : '✨ Save & Analyze'}
            </button>
            <button onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </motion.div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          className="input pl-10"
          placeholder="Search journals..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Journal List */}
      {loading ? (
        <div className="grid sm:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => <div key={i} className="card h-40 animate-pulse bg-slate-100" />)}
        </div>
      ) : journals.length > 0 ? (
        <div className="grid sm:grid-cols-2 gap-4">
          {journals.map((j, i) => (
            <motion.div key={j._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link to={`/journal/${j._id}`} className="card block hover:shadow-md transition-shadow group relative">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-amber-600" />
                  </div>
                  <button onClick={(e) => deleteJournal(j._id, e)} className="opacity-0 group-hover:opacity-100 p-1 text-red-400 hover:text-red-600 transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-semibold text-slate-800 mb-1 line-clamp-1">{j.title}</h3>
                <p className="text-xs text-slate-400 mb-3">{new Date(j.createdAt).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  {j.sentiment?.label && (
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sentimentColor(j.sentiment.label)}`}>
                      {j.sentiment.label}
                    </span>
                  )}
                  {j.emotions?.map((e, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-violet-50 text-violet-600 capitalize">{e}</span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-16 text-slate-400">
          <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-20" />
          <p className="font-medium">{search ? 'No journals match your search' : 'Start your first journal entry'}</p>
          <p className="text-sm mt-1">Your thoughts deserve a space to breathe.</p>
          {!showForm && (
            <button onClick={() => setShowForm(true)} className="btn-primary mt-4 mx-auto inline-flex items-center gap-2">
              <Plus className="w-4 h-4" /> Write Now
            </button>
          )}
        </div>
      )}
    </div>
  );
}