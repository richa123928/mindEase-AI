import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Bell, Moon, Sun, Save, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import api from '../../services/api';
import toast from 'react-hot-toast';

const AI_PERSONALITIES = [
  { value: 'therapist', label: '🧠 Therapist' },
  { value: 'friend', label: '💙 Friend' },
  { value: 'coach', label: '🎯 Coach' },
  { value: 'mentor', label: '⭐ Mentor' },
];

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const { darkMode, toggle } = useTheme();
  const [form, setForm] = useState({
    name: user?.name || '',
    preferences: user?.preferences || { darkMode: false, notifications: true, aiPersonality: 'therapist' },
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await api.put('/auth/profile', form);
      updateUser(data.user);
      toast.success('Profile updated!');
    } catch { toast.error('Failed to update profile'); }
    finally { setSaving(false); }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Profile & Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account and preferences.</p>
      </div>

      {/* Avatar */}
      <div className="card flex items-center gap-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">{user?.name}</h2>
          <p className="text-slate-500 flex items-center gap-2">
            <Mail className="w-4 h-4" /> {user?.email}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium ${user?.isVerified ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
              <Shield className="w-3 h-3" />
              {user?.isVerified ? 'Verified' : 'Unverified'}
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-violet-100 text-violet-700 font-medium capitalize">
              {user?.role}
            </span>
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <div className="card space-y-4">
        <h3 className="font-semibold text-slate-800 flex items-center gap-2"><User className="w-5 h-5 text-primary-500" /> Personal Info</h3>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Display Name</label>
          <input type="text" className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
          <input type="email" className="input bg-slate-50 text-slate-400 cursor-not-allowed" value={user?.email} disabled />
        </div>
      </div>

      {/* Preferences */}
      <div className="card space-y-4">
        <h3 className="font-semibold text-slate-800">Preferences</h3>

        {/* Dark mode */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon className="w-5 h-5 text-primary-500" /> : <Sun className="w-5 h-5 text-amber-500" />}
            <div>
              <p className="font-medium text-slate-700">Dark Mode</p>
              <p className="text-xs text-slate-400">Switch between light and dark themes</p>
            </div>
          </div>
          <button
            onClick={toggle}
            className={`w-12 h-6 rounded-full transition-colors relative ${darkMode ? 'bg-primary-500' : 'bg-slate-300'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform shadow ${darkMode ? 'translate-x-6' : 'translate-x-0.5'}`} />
          </button>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-primary-500" />
            <div>
              <p className="font-medium text-slate-700">Notifications</p>
              <p className="text-xs text-slate-400">Daily reminders and wellness updates</p>
            </div>
          </div>
          <button
            onClick={() => setForm({ ...form, preferences: { ...form.preferences, notifications: !form.preferences.notifications } })}
            className={`w-12 h-6 rounded-full transition-colors relative ${form.preferences.notifications ? 'bg-primary-500' : 'bg-slate-300'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform shadow ${form.preferences.notifications ? 'translate-x-6' : 'translate-x-0.5'}`} />
          </button>
        </div>

        {/* AI Personality */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">Preferred AI Personality</label>
          <div className="grid grid-cols-2 gap-2">
            {AI_PERSONALITIES.map(p => (
              <button
                key={p.value}
                onClick={() => setForm({ ...form, preferences: { ...form.preferences, aiPersonality: p.value } })}
                className={`p-3 rounded-xl text-sm font-medium border-2 transition-all ${
                  form.preferences.aiPersonality === p.value
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-slate-100 text-slate-600 hover:border-slate-300'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2 w-full justify-center">
        {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : <><Save className="w-4 h-4" /> Save Changes</>}
      </button>

      {/* Stats */}
      <div className="card">
        <h3 className="font-semibold text-slate-800 mb-4">Your Journey</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          {[
            { label: 'Wellness Score', value: `${user?.wellnessScore ?? 50}%` },
            { label: 'Day Streak', value: `${user?.streak ?? 0}` },
            { label: 'Member Since', value: new Date(user?.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) },
          ].map((s, i) => (
            <div key={i} className="bg-slate-50 rounded-xl p-3">
              <div className="text-xl font-bold gradient-text">{s.value}</div>
              <div className="text-xs text-slate-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}