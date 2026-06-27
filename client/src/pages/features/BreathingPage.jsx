import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Play, Pause, RotateCcw } from 'lucide-react';

const EXERCISES = [
  {
    name: 'Box Breathing',
    emoji: '📦',
    desc: 'Equal inhale, hold, exhale, hold. Great for stress reduction.',
    phases: [
      { label: 'Inhale', duration: 4, color: '#6366F1' },
      { label: 'Hold', duration: 4, color: '#8B5CF6' },
      { label: 'Exhale', duration: 4, color: '#14B8A6' },
      { label: 'Hold', duration: 4, color: '#06B6D4' },
    ],
  },
  {
    name: '4-7-8 Breathing',
    emoji: '🌙',
    desc: 'Inhale 4s, hold 7s, exhale 8s. Promotes sleep and relaxation.',
    phases: [
      { label: 'Inhale', duration: 4, color: '#6366F1' },
      { label: 'Hold', duration: 7, color: '#8B5CF6' },
      { label: 'Exhale', duration: 8, color: '#14B8A6' },
    ],
  },
  {
    name: 'Deep Relaxation',
    emoji: '🧘',
    desc: 'Slow, deep breathing for full body relaxation.',
    phases: [
      { label: 'Inhale', duration: 5, color: '#6366F1' },
      { label: 'Hold', duration: 2, color: '#8B5CF6' },
      { label: 'Exhale', duration: 7, color: '#14B8A6' },
    ],
  },
];

export default function BreathingPage() {
  const [selected, setSelected] = useState(EXERCISES[0]);
  const [running, setRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(EXERCISES[0].phases[0].duration);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef(null);

  const currentPhase = selected.phases[phaseIndex];

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setPhaseIndex(pi => {
              const next = (pi + 1) % selected.phases.length;
              if (next === 0) setCycles(c => c + 1);
              setTimeLeft(selected.phases[next].duration);
              return next;
            });
            return selected.phases[(phaseIndex + 1) % selected.phases.length].duration;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, phaseIndex, selected]);

  const reset = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setPhaseIndex(0);
    setTimeLeft(selected.phases[0].duration);
    setCycles(0);
  };

  const selectExercise = (ex) => {
    setSelected(ex);
    reset();
    setTimeLeft(ex.phases[0].duration);
  };

  const scale = currentPhase.label === 'Inhale' ? 1.35
    : currentPhase.label === 'Exhale' ? 0.7
    : 1;

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Breathing Exercises</h1>
        <p className="text-slate-500 mt-1">Calm your mind and body with guided breathing.</p>
      </div>

      {/* Exercise Selection */}
      <div className="grid grid-cols-3 gap-3">
        {EXERCISES.map(ex => (
          <button
            key={ex.name}
            onClick={() => selectExercise(ex)}
            className={`card text-center p-4 transition-all ${selected.name === ex.name ? 'border-2 border-primary-500 shadow-md' : 'hover:shadow-sm border-2 border-transparent'}`}
          >
            <div className="text-3xl mb-2">{ex.emoji}</div>
            <p className="font-semibold text-slate-800 text-sm">{ex.name}</p>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">{ex.desc}</p>
          </button>
        ))}
      </div>

      {/* Breathing Circle */}
      <div className="card text-center py-12">
        <div className="relative flex items-center justify-center mb-8">
          {/* Outer rings */}
          {running && [1, 2, 3].map(i => (
            <motion.div
              key={i}
              animate={{ scale: scale * (1 + i * 0.15), opacity: 0.15 / i }}
              transition={{ duration: currentPhase.duration - 1, ease: 'easeInOut' }}
              className="absolute rounded-full"
              style={{
                width: 200 + i * 30,
                height: 200 + i * 30,
                background: currentPhase.color,
              }}
            />
          ))}

          {/* Main circle */}
          <motion.div
            animate={{ scale: running ? scale : 1 }}
            transition={{ duration: currentPhase.duration - 1, ease: 'easeInOut' }}
            className="w-48 h-48 rounded-full flex flex-col items-center justify-center relative z-10 shadow-2xl"
            style={{ background: `linear-gradient(135deg, ${currentPhase.color}, ${currentPhase.color}aa)` }}
          >
            <motion.p
              key={currentPhase.label}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-white text-xl font-bold"
            >
              {currentPhase.label}
            </motion.p>
            <p className="text-white/80 text-4xl font-bold">{timeLeft}</p>
          </motion.div>
        </div>

        {/* Phase indicators */}
        <div className="flex justify-center gap-2 mb-6">
          {selected.phases.map((p, i) => (
            <div
              key={i}
              className="px-3 py-1 rounded-full text-xs font-medium transition-all"
              style={{
                background: i === phaseIndex ? currentPhase.color + '20' : '#f1f5f9',
                color: i === phaseIndex ? currentPhase.color : '#94a3b8',
                borderWidth: 1,
                borderColor: i === phaseIndex ? currentPhase.color : 'transparent',
              }}
            >
              {p.label} {p.duration}s
            </div>
          ))}
        </div>

        <p className="text-slate-500 mb-6">
          {running ? `Completed cycles: ${cycles}` : 'Press play to begin'}
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => setRunning(!running)}
            className="btn-primary flex items-center gap-2 px-8"
          >
            {running ? <><Pause className="w-5 h-5" /> Pause</> : <><Play className="w-5 h-5" /> {cycles > 0 ? 'Resume' : 'Start'}</>}
          </button>
          <button onClick={reset} className="btn-secondary flex items-center gap-2">
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </div>
      </div>

      {cycles > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card bg-emerald-50 border-emerald-100 text-center">
          <p className="text-emerald-700 font-medium">🌟 Great work! You've completed {cycles} cycle{cycles > 1 ? 's' : ''}.</p>
          <p className="text-emerald-600 text-sm mt-1">Regular breathing practice reduces stress and improves focus.</p>
        </motion.div>
      )}
    </div>
  );
}