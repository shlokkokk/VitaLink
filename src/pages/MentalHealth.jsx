import { useState, useEffect, useRef, useMemo } from 'react';
import { useTranslation } from '../context/TranslationContext';
import {
  Brain,
  Heart,
  Sparkles,
  PhoneCall,
  VolumeX,
  Wind,
  ShieldCheck,
  Lightbulb,
  Globe
} from 'lucide-react';

/* ───────────────────────────────────────────────────────────────
   INLINE STYLES  — kept co-located so the file is self-contained
   ─────────────────────────────────────────────────────────────── */
const S = {
  /* ── page root ── */
  pageRoot: {
    position: 'relative',
    overflow: 'hidden',
    minHeight: '100vh',
  },

  /* ── aurora canvas (positioned behind everything) ── */
  aurora: {
    position: 'fixed',
    inset: 0,
    zIndex: 0,
    pointerEvents: 'none',
    overflow: 'hidden',
  },
  auroraLayer: (idx) => {
    const configs = [
      { background: 'radial-gradient(ellipse 90% 60% at 20% 15%, rgba(168,85,247,0.18) 0%, transparent 70%)', animation: 'mentalAurora1 18s ease-in-out infinite' },
      { background: 'radial-gradient(ellipse 80% 50% at 75% 30%, rgba(13,148,136,0.14) 0%, transparent 70%)', animation: 'mentalAurora2 22s ease-in-out infinite' },
      { background: 'radial-gradient(ellipse 70% 70% at 50% 80%, rgba(168,85,247,0.10) 0%, transparent 60%)', animation: 'mentalAurora3 26s ease-in-out infinite' },
    ];
    const c = configs[idx];
    return {
      position: 'absolute', inset: '-20%', width: '140%', height: '140%',
      background: c.background,
      animation: c.animation,
      willChange: 'transform, opacity',
    };
  },

  /* ── floating gradient orbs ── */
  orb: (size, left, top, color, dur, delay) => ({
    position: 'absolute',
    width: size, height: size,
    borderRadius: '50%',
    background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
    left, top,
    animation: `floatOrb ${dur}s ease-in-out ${delay}s infinite`,
    pointerEvents: 'none',
    filter: 'blur(2px)',
  }),

  /* ── header ── */
  header: {
    display: 'flex', flexDirection: 'column', gap: '8px',
    animation: 'fadeInUp 0.7s ease-out both',
    position: 'relative', zIndex: 1,
  },
  headerTitle: {
    display: 'flex', alignItems: 'center', gap: '14px',
    fontSize: '2.25rem', fontWeight: 700, letterSpacing: '-1px',
  },
  headerIcon: {
    width: 44, height: 44, borderRadius: 'var(--radius-sm)',
    background: 'linear-gradient(135deg, var(--color-mental), var(--color-primary))',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: 'var(--glow-mental)',
    color: '#fff',
  },
  headerSub: {
    color: 'var(--text-secondary)', fontSize: '1rem',
    maxWidth: 520,
  },

  /* ── breathing card ── */
  breathCard: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', minHeight: 480, gap: 20,
    position: 'relative', zIndex: 1,
    animation: 'fadeInUp 0.8s ease-out 0.15s both',
    background: 'rgba(17,25,40,0.50)',
    backdropFilter: 'saturate(180%) blur(24px)',
    WebkitBackdropFilter: 'saturate(180%) blur(24px)',
    border: '1px solid rgba(168,85,247,0.12)',
    borderRadius: 'var(--radius-lg)',
    padding: '40px 24px',
    boxShadow: '0 8px 48px rgba(168,85,247,0.08)',
    overflow: 'hidden',
  },
  breathCardShimmer: {
    position: 'absolute', inset: 0, borderRadius: 'inherit',
    background: 'linear-gradient(135deg, transparent 40%, rgba(168,85,247,0.04) 50%, transparent 60%)',
    backgroundSize: '200% 200%',
    animation: 'shimmer 6s ease infinite',
    pointerEvents: 'none',
  },

  /* ── sound toggle ── */
  soundBtn: (active) => ({
    position: 'absolute', top: 24, right: 24,
    width: 48, height: 48, borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: active
      ? 'linear-gradient(135deg, var(--color-mental), var(--color-primary))'
      : 'var(--bg-input)',
    border: `1px solid ${active ? 'rgba(168,85,247,0.4)' : 'var(--border-color)'}`,
    boxShadow: active ? 'var(--glow-mental)' : 'none',
    cursor: 'pointer', color: active ? '#fff' : 'var(--text-secondary)',
    transition: 'all var(--transition-smooth)',
    zIndex: 2,
  }),

  /* ── sound wave bars ── */
  soundWaveContainer: {
    display: 'flex', alignItems: 'center', gap: 2,
  },
  soundBar: (i, active) => ({
    width: 3,
    height: active ? [14, 20, 10, 18, 12][i] : 4,
    borderRadius: 2,
    background: '#fff',
    transition: 'height 0.3s ease',
    animation: active ? `soundBarPulse 0.8s ease-in-out ${i * 0.12}s infinite alternate` : 'none',
  }),

  /* ── breathing circle layers ── */
  breathCenter: {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
    textAlign: 'center',
  },
  circleWrapper: {
    position: 'relative',
    width: 280, height: 280,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },

  /* outer ring */
  ringOuter: (phase) => {
    const scale = phase === 'exhale' ? 1 : phase === 'hold' ? 1.22 : 1;
    return {
      position: 'absolute', inset: 0, borderRadius: '50%',
      border: '1.5px solid rgba(168,85,247,0.12)',
      background: 'radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)',
      transform: `scale(${scale})`,
      transition: 'transform 4s cubic-bezier(0.4, 0, 0.2, 1)',
      animation: phase === 'inhale' ? 'breathRingOuter 4s ease-in-out forwards' : undefined,
    };
  },

  /* middle ring */
  ringMiddle: (phase) => {
    const scale = phase === 'exhale' ? 1 : phase === 'hold' ? 1.3 : 1;
    return {
      position: 'absolute', inset: '30px', borderRadius: '50%',
      background: 'transparent',
      border: '2px solid transparent',
      backgroundImage: 'linear-gradient(var(--bg-card), var(--bg-card)), linear-gradient(135deg, var(--color-mental), var(--color-primary), var(--color-mental))',
      backgroundOrigin: 'border-box',
      backgroundClip: 'padding-box, border-box',
      backgroundSize: '100% 100%, 300% 300%',
      animation: phase === 'inhale'
        ? 'breathRingMiddle 4s ease-in-out forwards, gradientShift 4s linear infinite'
        : `gradientShift 4s linear infinite`,
      transform: `scale(${scale})`,
      transition: 'transform 4s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 0 30px rgba(168,85,247,0.15)',
    };
  },

  /* inner circle */
  circleInner: (phase) => {
    const scale = phase === 'exhale' ? 1 : phase === 'hold' ? 1.45 : 1;
    return {
      position: 'absolute', inset: '64px', borderRadius: '50%',
      background: 'linear-gradient(135deg, var(--color-mental), hsl(220, 80%, 56%), var(--color-primary))',
      backgroundSize: '300% 300%',
      animation: phase === 'inhale'
        ? 'breathCircleInner 4s ease-in-out forwards, gradientShift 6s ease infinite'
        : 'gradientShift 6s ease infinite',
      transform: `scale(${scale})`,
      transition: 'transform 4s cubic-bezier(0.4, 0, 0.2, 1)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 0 40px rgba(168,85,247,0.3), 0 0 80px rgba(168,85,247,0.1)',
      color: '#fff',
      flexDirection: 'column',
    };
  },

  phaseText: {
    fontSize: '1.2rem', fontWeight: 700, letterSpacing: '1px',
    textTransform: 'uppercase',
    animation: 'phaseFade 4s ease-in-out',
  },
  timerText: {
    fontSize: '0.85rem', opacity: 0.8,
    display: 'flex', alignItems: 'center', gap: 4,
    fontWeight: 500,
  },

  /* ── phase indicators ── */
  phaseRow: {
    display: 'flex', gap: 28, marginTop: 16,
    position: 'relative', zIndex: 1,
  },
  phaseIndicatorWrapper: {
    position: 'relative',
    display: 'flex', flexDirection: 'column', alignItems: 'center',
  },
  phaseIndicator: (active) => ({
    fontSize: '0.78rem', fontWeight: 700,
    textTransform: 'uppercase', letterSpacing: '1.5px',
    color: active ? 'var(--color-mental)' : 'var(--text-muted)',
    paddingBottom: 8,
    transition: 'color var(--transition-smooth)',
    cursor: 'default',
  }),
  phaseUnderline: (active) => ({
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: 2, borderRadius: 1,
    background: active ? 'var(--color-mental)' : 'transparent',
    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: active ? '0 0 8px rgba(168,85,247,0.5)' : 'none',
  }),

  /* ── wellness tips section ── */
  sectionTitle: (delay) => ({
    display: 'flex', alignItems: 'center', gap: 10,
    fontSize: '1.15rem', fontWeight: 600,
    color: 'var(--color-mental)',
    animation: `fadeInUp 0.7s ease-out ${delay}s both`,
    position: 'relative', zIndex: 1,
  }),
  tipCard: (delay) => ({
    display: 'flex', gap: 16,
    position: 'relative', zIndex: 1,
    background: 'var(--bg-card)',
    backdropFilter: 'var(--glass-effect)',
    WebkitBackdropFilter: 'var(--glass-effect)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-md)',
    padding: '20px 20px 20px 24px',
    boxShadow: 'var(--shadow-md)',
    overflow: 'hidden',
    animation: `fadeInUp 0.6s ease-out ${delay}s both`,
    transition: 'transform var(--transition-smooth), border-color var(--transition-smooth), box-shadow var(--transition-smooth)',
  }),
  tipAccentBar: (color) => ({
    position: 'absolute', left: 0, top: 0, bottom: 0, width: 4,
    background: `linear-gradient(to bottom, ${color}, transparent)`,
    borderRadius: '4px 0 0 4px',
  }),
  tipIconWrap: (color, glowColor) => ({
    width: 42, height: 42, borderRadius: 'var(--radius-sm)',
    background: `rgba(${glowColor}, 0.12)`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: color,
    flexShrink: 0,
    boxShadow: `0 0 20px rgba(${glowColor}, 0.15)`,
  }),
  tipText: {
    fontSize: '0.92rem', lineHeight: 1.6, color: 'var(--text-primary)',
  },

  /* ── helplines section ── */
  helpCard: (accentColor, delay) => ({
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    position: 'relative', zIndex: 1,
    background: 'var(--bg-card)',
    backdropFilter: 'var(--glass-effect)',
    WebkitBackdropFilter: 'var(--glass-effect)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-md)',
    padding: '18px 20px',
    overflow: 'hidden',
    animation: `fadeInUp 0.6s ease-out ${delay}s both`,
    transition: 'transform var(--transition-smooth), border-color var(--transition-smooth), box-shadow var(--transition-smooth)',
    cursor: 'default',
  }),
  helpAccent: (color) => ({
    position: 'absolute', top: 0, left: 0, right: 0, height: 2,
    background: color,
    opacity: 0.6,
  }),
  helpName: { fontSize: '0.95rem', fontWeight: 600 },
  helpCountry: {
    fontSize: '0.78rem', color: 'var(--text-secondary)',
    display: 'flex', alignItems: 'center', gap: 6, marginTop: 3,
  },
  phonePill: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    background: 'rgba(244,63,94,0.12)',
    color: 'var(--color-danger)',
    border: '1px solid rgba(244,63,94,0.22)',
    padding: '8px 16px',
    borderRadius: 'var(--radius-xl)',
    fontWeight: 700, fontSize: '0.88rem',
    boxShadow: '0 0 16px rgba(244,63,94,0.15)',
    textDecoration: 'none',
    transition: 'all var(--transition-smooth)',
    whiteSpace: 'nowrap',
  },
};


/* ═══════════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export default function MentalHealth() {
  const { t } = useTranslation();
  const [breathPhase, setBreathPhase] = useState('inhale');
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [soundActive, setSoundActive] = useState(false);
  /* key forces React to remount the circle layers on each phase change
     so CSS animations restart cleanly */
  const [phaseKey, setPhaseKey] = useState(0);

  // Audio API Refs
  const audioCtxRef = useRef(null);
  const osc1Ref = useRef(null);
  const osc2Ref = useRef(null);
  const gainRef = useRef(null);

  /* ── breathing cycle timer ── */
  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setBreathPhase((cur) => {
            if (cur === 'inhale') return 'hold';
            if (cur === 'hold') return 'exhale';
            return 'inhale';
          });
          setPhaseKey((k) => k + 1);
          return 4;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  /* ── zen drone audio ── */
  const toggleSound = () => {
    if (soundActive) {
      try { osc1Ref.current && osc1Ref.current.stop(); } catch (e) { console.debug(e); }
      try { osc2Ref.current && osc2Ref.current.stop(); } catch (e) { console.debug(e); }
      setSoundActive(false);
    } else {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        const ctx = new Ctx();
        audioCtxRef.current = ctx;

        const osc1 = ctx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(110, ctx.currentTime);

        const osc2 = ctx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(110.5, ctx.currentTime);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 2.0);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();

        osc1Ref.current = osc1;
        osc2Ref.current = osc2;
        gainRef.current = gain;
        setSoundActive(true);
      } catch (e) {
        console.error('Web Audio API failed:', e);
      }
    }
  };

  useEffect(() => {
    return () => {
      try { osc1Ref.current && osc1Ref.current.stop(); } catch (e) { console.debug(e); }
      try { osc2Ref.current && osc2Ref.current.stop(); } catch (e) { console.debug(e); }
      try { audioCtxRef.current && audioCtxRef.current.close(); } catch (e) { console.debug(e); }
    };
  }, []);

  /* ── phase label ── */
  const getPhaseLabel = () => {
    if (breathPhase === 'inhale') return t('well_breath_inhale');
    if (breathPhase === 'hold') return t('well_breath_hold');
    return t('well_breath_exhale');
  };

  /* ── orbiting particles ── */
  const particles = useMemo(() => Array.from({ length: 8 }, (_, i) => i), []);

  /* ── tips data ── */
  const tips = [
    { key: 'well_tips_1', Icon: Heart, color: 'var(--color-mental)', rgb: '168,85,247' },
    { key: 'well_tips_2', Icon: Lightbulb, color: 'var(--color-warning)', rgb: '245,158,11' },
    { key: 'well_tips_3', Icon: ShieldCheck, color: 'var(--color-success)', rgb: '16,185,129' },
  ];

  /* ── helplines data ── */
  const helplines = [
    { name: 'Suicide & Crisis Lifeline', country: 'United States & Canada', phone: '988', href: 'tel:988', accent: 'linear-gradient(90deg, #3C3B6E, #B22234, #FFFFFF)' },
    { name: 'KIRAN Mental Health Helpline', country: 'India (24/7 Government)', phone: '1800-599-0019', href: 'tel:18005990019', accent: 'linear-gradient(90deg, #FF9933, #FFFFFF, #138808)' },
    { name: 'Teléfono de la Esperanza', country: 'Spain', phone: '717 003 717', href: 'tel:717003717', accent: 'linear-gradient(90deg, #AA151B, #F1BF00, #AA151B)' },
  ];

  /* ═══════════════════════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════════════════════ */
  return (
    <div style={S.pageRoot}>
      {/* ── SCOPED KEYFRAMES ── */}
      <style>{`
        /* aurora layers */
        @keyframes mentalAurora1 {
          0%, 100% { transform: translate(0,0) scale(1); opacity: 0.7; }
          33%      { transform: translate(6%,-10%) scale(1.15); opacity: 1; }
          66%      { transform: translate(-4%,5%) scale(0.95); opacity: 0.6; }
        }
        @keyframes mentalAurora2 {
          0%, 100% { transform: translate(0,0) scale(1); opacity: 0.6; }
          40%      { transform: translate(-8%,6%) scale(1.1); opacity: 0.9; }
          70%      { transform: translate(5%,-8%) scale(1.05); opacity: 0.5; }
        }
        @keyframes mentalAurora3 {
          0%, 100% { transform: translate(0,0) scale(1); opacity: 0.5; }
          50%      { transform: translate(4%,8%) scale(1.12); opacity: 0.8; }
        }

        /* breathing rings */
        @keyframes breathRingOuter {
          0%   { transform: scale(1); }
          100% { transform: scale(1.22); }
        }
        @keyframes breathRingMiddle {
          0%   { transform: scale(1); }
          100% { transform: scale(1.3); }
        }
        @keyframes breathCircleInner {
          0%   { transform: scale(1); }
          100% { transform: scale(1.45); }
        }

        /* exhale rings (reverse) */
        @keyframes breathRingOuterEx {
          0%   { transform: scale(1.22); }
          100% { transform: scale(1); }
        }
        @keyframes breathRingMiddleEx {
          0%   { transform: scale(1.3); }
          100% { transform: scale(1); }
        }
        @keyframes breathCircleInnerEx {
          0%   { transform: scale(1.45); }
          100% { transform: scale(1); }
        }

        /* phase text fade */
        @keyframes phaseFade {
          0%   { opacity: 0; transform: translateY(6px); }
          15%  { opacity: 1; transform: translateY(0); }
          85%  { opacity: 1; transform: translateY(0); }
          100% { opacity: 0.6; transform: translateY(-3px); }
        }

        /* sound bars */
        @keyframes soundBarPulse {
          0%   { transform: scaleY(0.5); }
          100% { transform: scaleY(1.3); }
        }

        /* particle orbiting */
        @keyframes particleOrbit {
          0%   { transform: rotate(var(--start-angle)) translateX(var(--orbit-radius)) rotate(calc(-1 * var(--start-angle))); opacity: 0.9; }
          100% { transform: rotate(calc(var(--start-angle) + 360deg)) translateX(var(--orbit-radius)) rotate(calc(-1 * (var(--start-angle) + 360deg))); opacity: 0.9; }
        }
        @keyframes particlePause {
          0%, 100% { opacity: 0.7; }
          50%      { opacity: 1; }
        }
        @keyframes particleReturn {
          0%   { transform: rotate(var(--start-angle)) translateX(var(--orbit-radius)) rotate(calc(-1 * var(--start-angle))); opacity: 0.9; }
          100% { transform: rotate(var(--start-angle)) translateX(calc(var(--orbit-radius) * 0.6)) rotate(calc(-1 * var(--start-angle))); opacity: 0.4; }
        }

        /* tip card hover */
        .mental-tip-card:hover {
          transform: translateY(-3px) !important;
          border-color: var(--border-color-hover) !important;
          box-shadow: var(--shadow-lg), 0 0 30px rgba(168,85,247,0.08) !important;
        }

        /* helpline card hover */
        .mental-help-card:hover {
          transform: translateY(-2px) !important;
          border-color: var(--border-color-hover) !important;
          box-shadow: var(--shadow-lg) !important;
        }
        .mental-help-card:hover .mental-phone-pill {
          box-shadow: 0 0 24px rgba(244,63,94,0.3), 0 0 48px rgba(244,63,94,0.1) !important;
          transform: scale(1.04);
        }
        .mental-phone-pill {
          transition: all 0.3s cubic-bezier(0.4,0,0.2,1) !important;
        }
        .mental-phone-pill:hover {
          background: rgba(244,63,94,0.22) !important;
          box-shadow: 0 0 28px rgba(244,63,94,0.35), 0 0 56px rgba(244,63,94,0.12) !important;
          transform: scale(1.06) !important;
        }

        /* sound btn hover */
        .mental-sound-btn:hover {
          transform: scale(1.08) !important;
        }
      `}</style>

      {/* ══════════ AURORA BACKGROUND ══════════ */}
      <div style={S.aurora}>
        <div style={S.auroraLayer(0)} />
        <div style={S.auroraLayer(1)} />
        <div style={S.auroraLayer(2)} />
      </div>

      {/* ══════════ FLOATING ORBS ══════════ */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={S.orb('220px', '8%', '12%', 'rgba(168,85,247,0.10)', 20, 0)} />
        <div style={S.orb('180px', '72%', '60%', 'rgba(13,148,136,0.08)', 24, 3)} />
        <div style={S.orb('140px', '55%', '15%', 'rgba(168,85,247,0.06)', 28, 6)} />
        <div style={S.orb('160px', '20%', '70%', 'rgba(13,148,136,0.07)', 22, 2)} />
        <div style={S.orb('100px', '85%', '25%', 'rgba(168,85,247,0.08)', 18, 4)} />
      </div>

      {/* ══════════ MAIN CONTENT ══════════ */}
      <div className="main-content">

        {/* ── Header ── */}
        <header style={S.header}>
          <h1 className="text-gradient-mental" style={S.headerTitle}>
            <div style={S.headerIcon}>
              <Brain size={24} />
            </div>
            {t('well_title')}
          </h1>
          <p style={S.headerSub}>{t('well_subtitle')}</p>
        </header>

        {/* ══════════ BREATHING GUIDE ══════════ */}
        <div style={S.breathCard}>
          <div style={S.breathCardShimmer} />

          {/* sound toggle */}
          <button
            className="mental-sound-btn"
            style={S.soundBtn(soundActive)}
            onClick={toggleSound}
            title={soundActive ? 'Mute Zen Ambiance' : 'Play Zen Ambiance'}
          >
            {soundActive ? (
              <div style={S.soundWaveContainer}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} style={S.soundBar(i, true)} />
                ))}
              </div>
            ) : (
              <VolumeX size={20} />
            )}
          </button>

          {/* title */}
          <div style={S.breathCenter}>
            <h3 style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
              {t('well_breath_box')}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', maxWidth: 340 }}>
              {t('well_breath_instruction')}
            </p>
          </div>

          {/* ── Mesmerizing breathing circle ── */}
          <div style={S.circleWrapper}>

            {/* orbiting particle dots */}
            {particles.map((i) => {
              const angle = (360 / particles.length) * i;
              const orbRadius = 138;
              const size = 4 + (i % 3);
              let anim = `particleOrbit 8s linear infinite`;
              if (breathPhase === 'hold') anim = `particlePause 2s ease-in-out infinite`;
              if (breathPhase === 'exhale') anim = `particleReturn 4s ease-in-out forwards`;

              return (
                <div
                  key={`${i}-${phaseKey}`}
                  style={{
                    position: 'absolute',
                    width: size, height: size,
                    borderRadius: '50%',
                    background: i % 2 === 0
                      ? 'rgba(168,85,247,0.7)'
                      : 'rgba(13,148,136,0.7)',
                    boxShadow: i % 2 === 0
                      ? '0 0 6px rgba(168,85,247,0.5)'
                      : '0 0 6px rgba(13,148,136,0.5)',
                    top: '50%', left: '50%',
                    marginTop: -size / 2, marginLeft: -size / 2,
                    '--start-angle': `${angle}deg`,
                    '--orbit-radius': `${orbRadius}px`,
                    animation: anim,
                    zIndex: 3,
                    pointerEvents: 'none',
                  }}
                />
              );
            })}

            {/* outer ring */}
            <div
              key={`outer-${phaseKey}`}
              style={{
                ...S.ringOuter(breathPhase),
                animation: breathPhase === 'inhale'
                  ? 'breathRingOuter 4s ease-in-out forwards'
                  : breathPhase === 'exhale'
                    ? 'breathRingOuterEx 4s ease-in-out forwards'
                    : undefined,
                transform: breathPhase === 'hold' ? 'scale(1.22)' : undefined,
              }}
            />

            {/* middle ring */}
            <div
              key={`mid-${phaseKey}`}
              style={{
                ...S.ringMiddle(breathPhase),
                animation: breathPhase === 'inhale'
                  ? 'breathRingMiddle 4s ease-in-out forwards, gradientShift 4s linear infinite'
                  : breathPhase === 'exhale'
                    ? 'breathRingMiddleEx 4s ease-in-out forwards, gradientShift 4s linear infinite'
                    : 'gradientShift 4s linear infinite',
                transform: breathPhase === 'hold' ? 'scale(1.3)' : undefined,
              }}
            />

            {/* inner circle */}
            <div
              key={`inner-${phaseKey}`}
              style={{
                ...S.circleInner(breathPhase),
                animation: breathPhase === 'inhale'
                  ? 'breathCircleInner 4s ease-in-out forwards, gradientShift 6s ease infinite'
                  : breathPhase === 'exhale'
                    ? 'breathCircleInnerEx 4s ease-in-out forwards, gradientShift 6s ease infinite'
                    : 'gradientShift 6s ease infinite',
                transform: breathPhase === 'hold' ? 'scale(1.45)' : undefined,
              }}
            >
              <span key={`phase-${phaseKey}`} style={S.phaseText}>
                {getPhaseLabel()}
              </span>
              <span style={S.timerText}>
                <Wind size={13} /> {secondsLeft}s
              </span>
            </div>
          </div>

          {/* ── phase indicators with sliding underline ── */}
          <div style={S.phaseRow}>
            {['inhale', 'hold', 'exhale'].map((p) => (
              <div key={p} style={S.phaseIndicatorWrapper}>
                <span style={S.phaseIndicator(breathPhase === p)}>
                  {t(`well_breath_${p}`).replace('...', '')}
                </span>
                <div style={S.phaseUnderline(breathPhase === p)} />
              </div>
            ))}
          </div>
        </div>

        {/* ══════════ WELLNESS TIPS ══════════ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <h3 style={S.sectionTitle(0.4)}>
            <Sparkles size={22} />
            <span>{t('well_tips_title')}</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {tips.map((tip, idx) => (
              <div
                key={tip.key}
                className="mental-tip-card"
                style={S.tipCard(0.5 + idx * 0.12)}
              >
                <div style={S.tipAccentBar(tip.color)} />
                <div style={S.tipIconWrap(tip.color, tip.rgb)}>
                  <tip.Icon size={22} />
                </div>
                <p style={S.tipText}>{t(tip.key)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════ HELPLINES ══════════ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <h3 style={S.sectionTitle(0.7)}>
            <PhoneCall size={20} />
            <span>{t('well_helpline')}</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {helplines.map((h, idx) => (
              <div
                key={h.phone}
                className="mental-help-card"
                style={S.helpCard(h.accent, 0.8 + idx * 0.12)}
              >
                {/* country flag accent bar */}
                <div style={S.helpAccent(h.accent)} />

                <div>
                  <h4 style={S.helpName}>{h.name}</h4>
                  <p style={S.helpCountry}>
                    <Globe size={13} />
                    {h.country}
                  </p>
                </div>

                <a
                  href={h.href}
                  className="mental-phone-pill"
                  style={S.phonePill}
                >
                  <PhoneCall size={14} />
                  {h.phone}
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
