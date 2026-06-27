import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, MicOff, Brain, Plus, Trash2, AlertTriangle } from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const PERSONALITIES = [
  { value: 'therapist', label: '🧠 Therapist', desc: 'Evidence-based, clinical support' },
  { value: 'friend', label: '💙 Friend', desc: 'Warm, casual conversation' },
  { value: 'coach', label: '🎯 Coach', desc: 'Goal-focused, action-oriented' },
  { value: 'mentor', label: '⭐ Mentor', desc: 'Wise guidance & perspective' },
];

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatId, setChatId] = useState(null);
  const [personality, setPersonality] = useState('therapist');
  const [history, setHistory] = useState([]);
  const [listening, setListening] = useState(false);
  const [showPersonality, setShowPersonality] = useState(false);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    fetchHistory();
    // Welcome message
    setMessages([{
      role: 'assistant',
      content: "Hello! I'm MindEase, your AI wellness companion. I'm here to listen and support you. How are you feeling today? 💙",
      timestamp: new Date(),
    }]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchHistory = async () => {
    try {
      const { data } = await api.get('/chat/history');
      setHistory(data.chats);
    } catch { }
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const { data } = await api.post('/chat/send', { message: input, chatId, personality });
      if (!chatId) setChatId(data.chatId);

      if (data.isCrisis) {
        setMessages(prev => [...prev, {
          role: 'system',
          content: '🆘 Crisis resources: Call or text 988 (Suicide & Crisis Lifeline) | iCall: 9152987821',
          timestamp: new Date(),
        }]);
      }

      setMessages(prev => [...prev, { role: 'assistant', content: data.message, timestamp: new Date() }]);
      fetchHistory();
    } catch {
      toast.error('Failed to get response. Please try again.');
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm having a moment of difficulty. Can you please try again? I'm here for you.",
        timestamp: new Date(),
      }]);
    } finally {
      setLoading(false);
    }
  };

  const startVoice = () => {
    if (!('webkitSpeechRecognition' in window)) return toast.error('Speech recognition not supported in this browser');
    recognitionRef.current = new window.webkitSpeechRecognition();
    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = false;
    recognitionRef.current.onresult = (e) => setInput(e.results[0][0].transcript);
    recognitionRef.current.onend = () => setListening(false);
    recognitionRef.current.start();
    setListening(true);
  };

  const stopVoice = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  const newChat = () => {
    setChatId(null);
    setMessages([{
      role: 'assistant',
      content: "Starting fresh! I'm here to listen. What's on your mind? 💙",
      timestamp: new Date(),
    }]);
  };

  return (
    <div className="flex gap-6 h-[calc(100vh-10rem)]">
      {/* Sidebar - History */}
      <div className="hidden lg:flex flex-col w-64 card p-4 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-700 text-sm">Sessions</h3>
          <button onClick={newChat} className="p-1.5 rounded-lg bg-primary-50 text-primary-500 hover:bg-primary-100 transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-2">
          {history.map(chat => (
            <button
              key={chat._id}
              onClick={() => { setChatId(chat._id); setMessages(chat.messages || []); }}
              className="w-full text-left p-3 rounded-xl hover:bg-slate-50 transition-colors group"
            >
              <p className="text-xs font-medium text-slate-600 truncate">{chat.title || 'Session'}</p>
              <p className="text-xs text-slate-400 mt-0.5">{new Date(chat.createdAt).toLocaleDateString()}</p>
            </button>
          ))}
          {history.length === 0 && (
            <p className="text-xs text-slate-400 text-center py-4">No previous sessions</p>
          )}
        </div>
      </div>

      {/* Main Chat */}
      <div className="flex-1 flex flex-col card overflow-hidden p-0">
        {/* Chat Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">MindEase AI</p>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-slate-400">Online · {PERSONALITIES.find(p => p.value === personality)?.label}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setShowPersonality(!showPersonality)}
                className="text-xs bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors font-medium"
              >
                Switch Mode
              </button>
              {showPersonality && (
                <div className="absolute right-0 top-full mt-2 w-64 card shadow-xl z-50 p-2 space-y-1">
                  {PERSONALITIES.map(p => (
                    <button
                      key={p.value}
                      onClick={() => { setPersonality(p.value); setShowPersonality(false); }}
                      className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors ${personality === p.value ? 'bg-primary-50 text-primary-700' : 'hover:bg-slate-50'}`}
                    >
                      <p className="font-medium text-sm">{p.label}</p>
                      <p className="text-xs text-slate-400">{p.desc}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={newChat} className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 transition-colors" title="New chat">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : msg.role === 'system' ? 'justify-center' : 'justify-start'} gap-3`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0 mt-1">
                    <Brain className="w-4 h-4 text-white" />
                  </div>
                )}
                {msg.role === 'system' ? (
                  <div className="flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-xl text-sm border border-red-200 max-w-md">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    {msg.content}
                  </div>
                ) : (
                  <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    <p className={`text-xs mt-1 ${msg.role === 'user' ? 'text-primary-100' : 'text-slate-400'}`}>
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <div className="flex justify-start gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div className="chat-bubble-ai">
                <div className="flex gap-1 py-1">
                  {[0, 1, 2].map(i => (
                    <span key={i} className="w-2 h-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="px-6 py-4 border-t border-slate-100">
          <div className="flex items-end gap-3">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
              placeholder="Share what's on your mind... (Enter to send)"
              className="input flex-1 resize-none min-h-[44px] max-h-32 py-3 text-sm"
              rows={1}
              style={{ height: 'auto' }}
              onInput={e => { e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 128) + 'px'; }}
            />
            <button
              onClick={listening ? stopVoice : startVoice}
              className={`p-3 rounded-xl transition-colors ${listening ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
            >
              {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="btn-primary p-3 rounded-xl"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-2 text-center">
            MindEase AI is not a substitute for professional mental healthcare. In crisis? Call 988.
          </p>
        </div>
      </div>
    </div>
  );
}