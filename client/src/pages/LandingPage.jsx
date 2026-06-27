import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Brain, MessageCircle, SmilePlus, BookOpen, Wind, Star,
  Shield, Zap, Heart, ChevronRight, Check, ArrowRight
} from 'lucide-react';

const features = [
  { icon: MessageCircle, title: 'AI Therapist', desc: 'Real-time, compassionate conversations powered by advanced AI. Multiple personality modes to suit your needs.', color: 'from-violet-500 to-purple-600' },
  { icon: SmilePlus, title: 'Mood Tracker', desc: 'Log daily emotions, track patterns, and gain insights into your emotional health over time.', color: 'from-pink-500 to-rose-600' },
  { icon: BookOpen, title: 'AI Journal', desc: 'Write freely and let AI analyze your entries for sentiment, themes, and personalized reflections.', color: 'from-amber-500 to-orange-600' },
  { icon: Wind, title: 'Breathing & Meditation', desc: 'Guided breathing exercises and meditation sessions to reduce stress and anxiety instantly.', color: 'from-teal-500 to-cyan-600' },
  { icon: Star, title: 'Daily Coach', desc: 'Start each day with personalized affirmations, challenges, and wellness tips from your AI coach.', color: 'from-indigo-500 to-blue-600' },
  { icon: Shield, title: 'Safe & Private', desc: 'Your data is encrypted and never shared. Crisis detection with emergency resources always available.', color: 'from-emerald-500 to-green-600' },
];

const stats = [
  { value: '10K+', label: 'Active Users' },
  { value: '500K+', label: 'AI Conversations' },
  { value: '4.9★', label: 'User Rating' },
  { value: '24/7', label: 'Always Available' },
];

const plans = [
  {
    name: 'Free', price: '₹0', period: 'forever',
    features: ['5 AI chats/month', 'Basic mood tracking', '3 journal entries', 'Breathing exercises'],
    cta: 'Get Started Free', primary: false,
  },
  {
    name: 'Pro', price: '₹299', period: '/month',
    features: ['Unlimited AI chats', 'Full mood analytics', 'Unlimited journaling', 'Daily AI coach', 'PDF reports', 'Priority support'],
    cta: 'Start Pro Trial', primary: true,
  },
  {
    name: 'Annual', price: '₹1999', period: '/year',
    features: ['Everything in Pro', 'Save ₹1600/year', 'Early access features', 'Dedicated support'],
    cta: 'Best Value', primary: false,
  },
];

const faqs = [
  { q: 'Is MindEase AI a replacement for therapy?', a: 'No. MindEase AI is a supportive wellness companion, not a substitute for professional mental health care. We always recommend seeing a licensed therapist for clinical concerns.' },
  { q: 'How private is my data?', a: 'Your conversations and journal entries are encrypted and never sold or shared with third parties. You own your data.' },
  { q: 'What AI powers MindEase?', a: 'We use state-of-the-art large language models with specialized mental wellness training to provide empathetic, evidence-based responses.' },
  { q: 'Is there crisis support?', a: 'Yes. MindEase detects crisis signals and immediately provides emergency resources including the 988 Suicide & Crisis Lifeline.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">MindEase AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
            <a href="#features" className="hover:text-primary-500 transition-colors">Features</a>
            <a href="#how" className="hover:text-primary-500 transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-primary-500 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-primary-500 transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-primary-500 transition-colors">Sign In</Link>
            <Link to="/register" className="btn-primary text-sm py-2 px-4">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-teal-50" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-medium mb-6 border border-primary-100">
              <Zap className="w-4 h-4" />
              AI-Powered Mental Wellness
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              Your mind deserves{' '}
              <span className="gradient-text">better care</span>
            </h1>
            <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed">
              MindEase AI combines compassionate AI therapy, mood science, and daily coaching to support your mental wellness — anytime, anywhere.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-primary flex items-center justify-center gap-2 text-base py-3.5 px-8">
                Start Free Today <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#features" className="btn-secondary flex items-center justify-center gap-2 text-base py-3.5 px-8">
                See How It Works
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-400">No credit card required · Free forever plan available</p>
          </motion.div>

          {/* Floating UI Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 relative"
          >
            <div className="glass rounded-3xl p-6 max-w-2xl mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">MindEase AI</p>
                  <span className="flex items-center gap-1 text-xs text-emerald-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Online
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="chat-bubble-ai text-sm">
                  Hello! I'm MindEase, your AI wellness companion. How are you feeling today? 💙
                </div>
                <div className="chat-bubble-user text-sm ml-auto">
                  I've been feeling really stressed about work lately...
                </div>
                <div className="chat-bubble-ai text-sm">
                  I hear you, and it makes sense to feel that way. Work stress is something many people navigate. Can you tell me more about what's been weighing on you most? 🤝
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <input
                  className="flex-1 input text-sm py-2"
                  placeholder="Share what's on your mind..."
                  readOnly
                />
                <button className="btn-primary py-2 px-4 text-sm">Send</button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-gradient-to-r from-primary-500 to-secondary-500">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                <div className="text-4xl font-bold">{s.value}</div>
                <div className="text-primary-100 mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Everything you need to thrive</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">A complete mental wellness toolkit built for modern life.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="card hover:shadow-md transition-shadow duration-300 group"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple steps to better mental health</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Create your account', desc: 'Sign up free in seconds. No credit card needed.' },
              { step: '2', title: 'Start a session', desc: 'Chat with your AI therapist, log your mood, or write in your journal.' },
              { step: '3', title: 'Track & grow', desc: 'See your wellness trends, celebrate progress, and build healthy habits.' },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, honest pricing</h2>
            <p className="text-slate-500">Start free. Upgrade when you're ready.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`rounded-2xl p-6 ${plan.primary ? 'bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-xl shadow-primary-500/30 scale-105' : 'card'}`}
              >
                <div className={`text-sm font-semibold mb-1 ${plan.primary ? 'text-primary-100' : 'text-slate-500'}`}>{plan.name}</div>
                <div className={`text-4xl font-bold mb-1 ${plan.primary ? 'text-white' : 'text-slate-900'}`}>{plan.price}</div>
                <div className={`text-sm mb-6 ${plan.primary ? 'text-primary-100' : 'text-slate-400'}`}>{plan.period}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <Check className={`w-4 h-4 flex-shrink-0 ${plan.primary ? 'text-teal-300' : 'text-emerald-500'}`} />
                      <span className={plan.primary ? 'text-primary-50' : 'text-slate-600'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/register"
                  className={`block text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all ${
                    plan.primary
                      ? 'bg-white text-primary-600 hover:bg-primary-50'
                      : 'btn-primary'
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Frequently asked questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="card">
                <h3 className="font-semibold text-slate-800 mb-2">{faq.q}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary-500 via-secondary-500 to-accent-500">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Start your wellness journey today</h2>
          <p className="text-primary-100 text-lg mb-8">Join thousands of people improving their mental health with MindEase AI.</p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold py-4 px-8 rounded-2xl hover:bg-primary-50 transition-colors text-lg shadow-xl">
            Get Started Free <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">MindEase AI</span>
            </div>
            <p className="text-sm">© 2026 MindEase AI. Not a substitute for professional mental healthcare.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}