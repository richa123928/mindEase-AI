import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { MessageCircle, SmilePlus, BookOpen, Wind, Brain, TrendingUp, Flame, Lightbulb, ArrowRight } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const MOOD_COLORS = {
  happy: '#f59e0b', excited: '#f97316', motivated: '#6366f1',
  calm: '#14b8a6', lonely: '#8b5cf6', sad: '#3b82f6',
  anxious: '#ef4444', stressed: '#dc2626', angry: '#b91c1c',
};

const quickActions = [
  { to: '/chat', icon: MessageCircle, label: 'AI Chat', color: 'from-violet-500 to-purple-600' },
  { to: '/mood', icon: SmilePlus, label: 'Log Mood', color: 'from-pink-500 to-rose-600' },
  { to: '/journal', icon: BookOpen, label: 'Journal', color: 'from-amber-500 to-orange-600' },
  { to: '/breathing', icon: Wind, label: 'Breathe', color: 'from-teal-500 to-cyan-600' },
];

export default function DashboardHome() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard').then(res => {
      setData(res.data.dashboard);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const getWellnessColor = (score) => {
    if (score >= 70) return 'text-emerald-500';
    if (score >= 40) return 'text-amber-500';
    return 'text-red-500';
  };

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card h-32 animate-pulse bg-slate-100" />
        ))}
      </div>
    );
  }

  const pieData = data?.emotionDistribution
    ? Object.entries(data.emotionDistribution).map(([name, value]) => ({ name, value }))
    : [];

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          {getGreeting()}, <span className="gradient-text">{user?.name?.split(' ')[0]}</span> 👋
        </h1>
        <p className="text-slate-500 mt-1">Here's your wellness overview for today.</p>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Wellness Score', value: `${data?.wellnessScore ?? 50}%`, icon: Brain, color: getWellnessColor(data?.wellnessScore ?? 50), bg: 'bg-violet-50' },
          { label: 'Day Streak', value: `${data?.streak ?? 0} days`, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50' },
          { label: 'Mood Logs', value: data?.totalMoodLogs ?? 0, icon: SmilePlus, color: 'text-pink-500', bg: 'bg-pink-50' },
          { label: 'Journal Entries', value: data?.totalJournals ?? 0, icon: BookOpen, color: 'text-amber-500', bg: 'bg-amber-50' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map(({ to, icon: Icon, label, color }, i) => (
            <Link key={i} to={to}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`card bg-gradient-to-br ${color} text-white flex flex-col items-center justify-center gap-3 py-6 cursor-pointer border-0 shadow-md hover:shadow-lg transition-shadow`}
              >
                <Icon className="w-7 h-7" />
                <span className="font-semibold text-sm">{label}</span>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Mood Trend */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-500" /> Weekly Mood Trend
            </h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={data?.weeklyMoodData || []}>
              <defs>
                <linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                formatter={(val) => [`${val}%`, 'Mood Score']}
              />
              <Area type="monotone" dataKey="score" stroke="#6366F1" strokeWidth={2.5} fill="url(#moodGrad)" connectNulls />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Emotion Distribution */}
        <div className="card">
          <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4">Emotion Distribution</h3>
          {pieData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={MOOD_COLORS[entry.name] || '#6366F1'} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val, name) => [val, name]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1.5 mt-2">
                {pieData.slice(0, 4).map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: MOOD_COLORS[item.name] || '#6366F1' }} />
                      <span className="text-slate-600 capitalize">{item.name}</span>
                    </div>
                    <span className="font-medium text-slate-700">{item.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-40 text-slate-400 text-sm text-center">
              <SmilePlus className="w-10 h-10 mb-2 opacity-30" />
              <p>No mood data yet.<br />Start tracking to see insights!</p>
            </div>
          )}
        </div>
      </div>

      {/* Insights */}
      {data?.insights?.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" /> AI Insights
          </h3>
          <div className="space-y-3">
            {data.insights.map((insight, i) => (
              <div key={i} className={`flex items-start gap-3 p-4 rounded-xl text-sm ${
                insight.type === 'positive' ? 'bg-emerald-50 text-emerald-800' :
                insight.type === 'warning' ? 'bg-amber-50 text-amber-800' :
                'bg-blue-50 text-blue-800'
              }`}>
                <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{
                  background: insight.type === 'positive' ? '#10b981' : insight.type === 'warning' ? '#f59e0b' : '#3b82f6'
                }} />
                <p>{insight.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      {data?.recentActivity?.chats?.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">Recent Sessions</h3>
            <Link to="/chat" className="text-sm text-primary-500 flex items-center gap-1 hover:text-primary-600">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-2">
            {data.recentActivity.chats.map((chat) => (
              <Link key={chat._id} to={`/chat`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-violet-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-700 truncate">{chat.title || 'Session'}</p>
                  <p className="text-xs text-slate-400">{new Date(chat.createdAt).toLocaleDateString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}