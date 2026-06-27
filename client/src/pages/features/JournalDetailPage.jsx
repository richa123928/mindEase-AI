import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Brain, Trash2, Loader2 } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

export default function JournalDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [journal, setJournal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/journal/${id}`).then(res => setJournal(res.data.journal)).catch(() => navigate('/journal')).finally(() => setLoading(false));
  }, [id]);

  const deleteJournal = async () => {
    if (!confirm('Delete this entry?')) return;
    await api.delete(`/journal/${id}`);
    toast.success('Journal deleted');
    navigate('/journal');
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary-500" /></div>;
  if (!journal) return null;

  const sentimentColor = { positive: 'text-emerald-600 bg-emerald-50', negative: 'text-red-600 bg-red-50', neutral: 'text-slate-600 bg-slate-100' };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/journal" className="flex items-center gap-2 text-slate-500 hover:text-slate-700 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Journals
        </Link>
        <button onClick={deleteJournal} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="card">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">{journal.title}</h1>
        <p className="text-sm text-slate-400 mb-6">{new Date(journal.createdAt).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{journal.content}</p>
      </div>

      {/* AI Analysis */}
      <div className="card bg-gradient-to-br from-violet-50 to-indigo-50 border-violet-100">
        <h2 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          AI Analysis
        </h2>

        <div className="space-y-4">
          {journal.aiReflection && (
            <div>
              <p className="text-sm font-medium text-slate-700 mb-1">💭 Reflection</p>
              <p className="text-sm text-slate-600 leading-relaxed bg-white rounded-xl p-3">{journal.aiReflection}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-slate-700 mb-2">Sentiment</p>
              <span className={`text-sm px-3 py-1 rounded-full font-medium ${sentimentColor[journal.sentiment?.label] || sentimentColor.neutral}`}>
                {journal.sentiment?.label || 'neutral'} ({journal.sentiment?.score > 0 ? '+' : ''}{journal.sentiment?.score})
              </span>
            </div>
            {journal.emotions?.length > 0 && (
              <div>
                <p className="text-sm font-medium text-slate-700 mb-2">Emotions</p>
                <div className="flex flex-wrap gap-1">
                  {journal.emotions.map((e, i) => (
                    <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-white text-violet-700 border border-violet-200 capitalize">{e}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {journal.themes?.length > 0 && (
            <div>
              <p className="text-sm font-medium text-slate-700 mb-2">Key Themes</p>
              <div className="flex flex-wrap gap-2">
                {journal.themes.map((t, i) => (
                  <span key={i} className="text-xs px-3 py-1 rounded-full bg-primary-100 text-primary-700 font-medium">{t}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}