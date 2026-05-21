import { useMemo, useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { useTranslation } from '../context/TranslationContext';
import {
  Flame,
  ShieldCheck,
  Activity,
  Check,
  X,
  ArrowRight,
  Plus,
  Droplets,
  Smile,
  Sun,
  Sunset,
  Moon,
  CloudMoon,
  Quote,
  Sparkles,
  CalendarDays,
  Pill
} from 'lucide-react';

/* ─── tiny inline keyframe injector (runs once) ─── */
const STYLE_ID = 'vl-dash-anims';
function injectStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const sheet = document.createElement('style');
  sheet.id = STYLE_ID;
  sheet.textContent = `
    @keyframes vl-fadeSlideUp {
      from { opacity:0; transform:translateY(28px) scale(0.97); }
      to   { opacity:1; transform:translateY(0) scale(1); }
    }
    @keyframes vl-ringDraw {
      from { stroke-dashoffset: var(--ring-circ); }
      to   { stroke-dashoffset: var(--ring-target); }
    }
    @keyframes vl-pulseGlow {
      0%,100% { opacity:.55; transform:scale(1); }
      50%     { opacity:1;   transform:scale(1.08); }
    }
    @keyframes vl-floatOrb {
      0%,100% { transform:translate(0,0) scale(1); }
      33%     { transform:translate(6px,-8px) scale(1.12); }
      66%     { transform:translate(-4px,5px) scale(0.92); }
    }
    @keyframes vl-shimmer {
      0%   { background-position:200% center; }
      100% { background-position:-200% center; }
    }
    @keyframes vl-fireParticle {
      0%   { opacity:1; transform:translateY(0) scale(1); }
      100% { opacity:0; transform:translateY(-32px) scale(0.2); }
    }
    @keyframes vl-checkPop {
      0%   { transform:scale(0.5); opacity:0; }
      50%  { transform:scale(1.25); }
      100% { transform:scale(1); opacity:1; }
    }
    @keyframes vl-ringPulse {
      0%,100% { opacity:0.18; r:68; }
      50%     { opacity:0.35; r:72; }
    }
    @keyframes vl-orbitDot {
      from { transform:rotate(0deg) translateX(78px) rotate(0deg); }
      to   { transform:rotate(360deg) translateX(78px) rotate(-360deg); }
    }
    @keyframes vl-gradientFlow {
      0%   { background-position:0% 50%; }
      50%  { background-position:100% 50%; }
      100% { background-position:0% 50%; }
    }
    @keyframes vl-quoteFloat {
      0%,100% { transform:translateY(0) rotate(-2deg); opacity:0.12; }
      50%     { transform:translateY(-6px) rotate(2deg); opacity:0.20; }
    }
    @keyframes vl-shieldPulse {
      0%,100% { box-shadow:0 0 12px rgba(16,185,129,0.2); }
      50%     { box-shadow:0 0 28px rgba(16,185,129,0.45); }
    }
  `;
  document.head.appendChild(sheet);
}

/* ─── animated entrance wrapper ─── */
function Entrance({ delay = 0, children, style = {} }) {
  return (
    <div
      style={{
        opacity: 0,
        animation: `vl-fadeSlideUp 0.6s cubic-bezier(.22,1,.36,1) ${delay}ms forwards`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─── tiny fire particles ─── */
function FireParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 7 }, (_, i) => ({
      id: i,
      left: 10 + ((i * 13) % 31),
      size: 3 + ((i * 7) % 5),
      delay: ((i * 9) % 21) / 10,
      duration: 1.2 + ((i * 11) % 9) / 10,
    })), []);

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            bottom: '30%',
            left: `${p.left}px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: '50%',
            background: 'radial-gradient(circle, hsl(35,100%,65%), hsl(15,100%,55%))',
            animation: `vl-fireParticle ${p.duration}s ease-out ${p.delay}s infinite`,
            filter: 'blur(0.5px)',
          }}
        />
      ))}
    </div>
  );
}

/* ─── floating background orbs ─── */
function FloatingOrbs() {
  const orbs = useMemo(() => [
    { size: 180, x: '8%', y: '15%', color: 'var(--color-primary-rgb)', delay: '0s', dur: '18s' },
    { size: 120, x: '75%', y: '60%', color: 'var(--color-mental-rgb)', delay: '3s', dur: '22s' },
    { size: 90, x: '60%', y: '10%', color: 'var(--color-success-rgb)', delay: '6s', dur: '20s' },
  ], []);

  return (
    <div style={{
      position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden',
    }}>
      {orbs.map((o, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: o.x,
            top: o.y,
            width: o.size,
            height: o.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(${o.color},0.08) 0%, transparent 70%)`,
            animation: `vl-floatOrb ${o.dur} ease-in-out ${o.delay} infinite`,
            filter: 'blur(40px)',
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   DASHBOARD  COMPONENT
   ═══════════════════════════════════════════════ */
export default function Dashboard({ setCurrentPage }) {
  const { t, locale } = useTranslation();
  const {
    medications,
    healthLogs,
    streak,
    toggleMedicationStatus,
    caregiver,
  } = useApp();

  /* inject animations once */
  useEffect(() => { injectStyles(); }, []);

  /* ─ today string ─ */
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  /* ─ formatted date ─ */
  const formattedDate = useMemo(() => {
    const now = new Date();
    try {
      return now.toLocaleDateString(locale === 'hi' ? 'hi-IN' : locale === 'es' ? 'es-ES' : 'en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      });
    } catch { return now.toDateString(); }
  }, [locale]);

  /* ─ adherence ─ */
  const todayAdherence = useMemo(() => {
    const todayMeds = medications.filter(m => m.active);
    if (todayMeds.length === 0) return 0;
    const takenCount = todayMeds.filter(med => med.history[todayStr] === 'taken').length;
    return Math.round((takenCount / todayMeds.length) * 100);
  }, [medications, todayStr]);

  /* ─ latest log ─ */
  const latestLog = useMemo(() => healthLogs[0] || null, [healthLogs]);

  /* ─ daily quote ─ */
  const dailyQuote = useMemo(() => {
    const quotes = {
      en: [
        "Your health is an investment, not an expense. Keep up the dedication!",
        "Every small step in taking your medication protects your future smiles.",
        "A healthy lifestyle is a journey of consistency, not perfection. You are doing great!",
        "Listen to your body. Rest when needed, and stay consistent with your medicines.",
      ],
      hi: [
        "आपका स्वास्थ्य एक निवेश है, खर्च नहीं। अपनी लगन बनाए रखें!",
        "दवा लेने में उठाया गया हर छोटा कदम आपके भविष्य की मुस्कान की रक्षा करता है।",
        "स्वस्थ जीवन शैली निरंतरता की यात्रा है, पूर्णता की नहीं। आप बहुत अच्छा कर रहे हैं!",
        "अपने शरीर की सुनें। जरूरत पड़ने पर आराम करें और अपनी दवाओं के प्रति निरंतर रहें।",
      ],
      es: [
        "Tu salud es una inversión, no un gasto. ¡Mantén la dedicación!",
        "Cada pequeño paso que das al tomar tu medicación protege tus sonrisas futuras.",
        "Un estilo de vida saludable es un viaje de constancia, no de perfección. ¡Lo estás haciendo genial!",
        "Escucha a tu cuerpo. Descansa cuando lo necesites y sé constante con tus medicamentos.",
      ],
    };
    const list = quotes[locale] || quotes['en'];
    return list[new Date().getDate() % list.length];
  }, [locale]);

  /* ─ mood translator ─ */
  const getTranslatedMood = useCallback((moodKey) => {
    if (!moodKey) return t('not_logged');
    const map = {
      great: t('log_feeling_great'),
      good: t('log_feeling_good'),
      ok: t('log_feeling_ok'),
      bad: t('log_feeling_bad'),
      awful: t('log_feeling_awful'),
    };
    return map[moodKey] || moodKey;
  }, [t]);

  /* ─ organized meds ─ */
  const organizedMeds = useMemo(() => {
    const active = medications.filter(m => m.active);
    const slots = { morning: [], afternoon: [], evening: [], night: [] };
    active.forEach(med => { if (slots[med.timeslot]) slots[med.timeslot].push(med); });
    return slots;
  }, [medications]);

  /* ─ SVG ring math ─ */
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (todayAdherence / 100) * circumference;

  /* ─ animation mount flag ─ */
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const id = setTimeout(() => setMounted(true), 80); return () => clearTimeout(id); }, []);

  /* ─ recently clicked buttons (for pop animation) ─ */
  const [poppedIds, setPoppedIds] = useState({});
  const handleToggle = useCallback((medId, date, action) => {
    toggleMedicationStatus(medId, date, action);
    const key = `${medId}-${action}`;
    setPoppedIds(prev => ({ ...prev, [key]: true }));
    setTimeout(() => setPoppedIds(prev => { const n = { ...prev }; delete n[key]; return n; }), 400);
  }, [toggleMedicationStatus]);

  /* ─ slot icon map ─ */
  const slotIcon = { morning: Sun, afternoon: Sunset, evening: CloudMoon, night: Moon };
  const slotColors = {
    morning: 'hsl(35,95%,50%)',
    afternoon: 'hsl(25,90%,55%)',
    evening: 'hsl(262,85%,68%)',
    night: 'hsl(220,70%,55%)',
  };

  /* ──────────── RENDER ──────────── */
  return (
    <div className="main-content" style={{ position: 'relative', zIndex: 1 }}>
      <FloatingOrbs />

      {/* ═══ WELCOME HEADER ═══ */}
      <Entrance delay={0}>
        <header style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: 44, height: 44, borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-success))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--glow-primary)',
            }}>
              <Sparkles size={22} color="var(--text-inverse)" />
            </div>
            <div>
              <h1
                style={{
                  fontSize: '2.1rem', fontWeight: 800, letterSpacing: '-1.5px',
                  background: 'linear-gradient(135deg, var(--color-primary), var(--color-success), var(--color-mental))',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  animation: 'vl-gradientFlow 6s ease infinite',
                }}
              >
                {t('dash_welcome')}
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 2 }}>
                {t('dash_subtitle')}
              </p>
            </div>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            marginTop: 8, paddingLeft: 2,
          }}>
            <CalendarDays size={14} style={{ color: 'var(--text-muted)' }} />
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.2px' }}>
              {formattedDate}
            </span>
          </div>
        </header>
      </Entrance>

      {/* ═══ OVERVIEW GRID ═══ */}
      <div className="dashboard-grid">

        {/* ── ADHERENCE RING ── */}
        <Entrance delay={100}>
          <div
            className="glass-card"
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              textAlign: 'center', gap: '18px', position: 'relative', overflow: 'hidden',
            }}
          >
            {/* subtle top gradient overlay */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: '50%',
              background: 'linear-gradient(180deg, rgba(var(--color-success-rgb),0.04) 0%, transparent 100%)',
              pointerEvents: 'none', borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
            }} />

            <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--text-muted)', fontWeight: 600, zIndex: 1 }}>
              {t('dash_progress')}
            </h3>

            {/* SVG Ring */}
            <div style={{ position: 'relative', width: 160, height: 160, zIndex: 1 }}>
              <svg width="160" height="160" viewBox="0 0 160 160" style={{ transform: 'rotate(-90deg)' }}>
                {/* background track */}
                <circle cx="80" cy="80" r={radius} fill="transparent"
                  stroke="var(--border-color)" strokeWidth="10" />

                {/* glowing trail (wider, blurred behind main arc) */}
                <circle cx="80" cy="80" r={radius} fill="transparent"
                  stroke="var(--color-success)" strokeWidth="16" strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={mounted ? targetOffset : circumference}
                  style={{
                    transition: mounted ? 'stroke-dashoffset 1.4s cubic-bezier(.22,1,.36,1)' : 'none',
                    filter: 'blur(6px)', opacity: 0.45,
                  }} />

                {/* main arc */}
                <circle cx="80" cy="80" r={radius} fill="transparent"
                  stroke="url(#adherenceGrad)" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={mounted ? targetOffset : circumference}
                  style={{
                    transition: mounted ? 'stroke-dashoffset 1.4s cubic-bezier(.22,1,.36,1)' : 'none',
                  }} />

                {/* pulsing outer ring */}
                <circle cx="80" cy="80" r="68" fill="transparent"
                  stroke="rgba(var(--color-success-rgb),0.15)" strokeWidth="1"
                  style={{ animation: 'vl-ringPulse 3s ease-in-out infinite' }} />

                {/* orbiting dot */}
                <circle cx="80" cy="80" r="3" fill="var(--color-success)"
                  style={{
                    transformOrigin: '80px 80px',
                    animation: 'vl-orbitDot 8s linear infinite',
                    filter: 'drop-shadow(0 0 4px var(--color-success))',
                  }} />

                <defs>
                  <linearGradient id="adherenceGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="var(--color-success)" />
                    <stop offset="100%" stopColor="var(--color-primary)" />
                  </linearGradient>
                </defs>
              </svg>

              {/* center text */}
              <div style={{
                position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{
                  fontSize: '2.2rem', fontWeight: 800, letterSpacing: '-1px',
                  color: 'var(--text-primary)',
                  animation: mounted ? 'vl-pulseGlow 3s ease-in-out infinite' : 'none',
                }}>
                  {todayAdherence}%
                </span>
                <span style={{
                  fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '2px',
                  color: 'var(--color-success)', fontWeight: 600,
                }}>
                  {t('active')}
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, zIndex: 1, maxWidth: 240 }}>
              {t('dash_progress_sub')}
            </p>
          </div>
        </Entrance>

        {/* ── STREAK + CAREGIVER ── */}
        <Entrance delay={200}>
          <div className="glass-card" style={{
            display: 'flex', flexDirection: 'column', gap: '22px',
            position: 'relative', overflow: 'hidden',
          }}>
            {/* ── Streak ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', position: 'relative' }}>
              <div style={{
                position: 'relative', width: 52, height: 52, borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, rgba(245,158,11,0.18), rgba(239,68,68,0.10))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                animation: 'vl-pulseGlow 2.5s ease-in-out infinite',
                boxShadow: '0 0 20px rgba(245,158,11,0.25)',
              }}>
                <Flame size={26} color="hsl(35,95%,55%)" fill="hsl(35,95%,55%)" style={{ filter: 'drop-shadow(0 0 6px rgba(245,158,11,0.6))' }} />
                <FireParticles />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                  <span style={{
                    fontSize: '2rem', fontWeight: 800, letterSpacing: '-1px',
                    background: 'linear-gradient(135deg, hsl(40,100%,60%), hsl(15,100%,55%))',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  }}>
                    {streak}
                  </span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'hsl(35,95%,55%)' }}>
                    {t('streak_count', { count: streak }).replace(/\d+/g, '').trim()}
                  </span>
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                  {t('dash_streak_desc')}
                </p>
              </div>
            </div>

            {/* divider */}
            <div style={{
              height: 1,
              background: 'linear-gradient(90deg, transparent, var(--border-color), transparent)',
            }} />

            {/* ── Caregiver Shield ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: 52, height: 52, borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(13,148,136,0.08))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                animation: 'vl-shieldPulse 3s ease-in-out infinite',
              }}>
                <ShieldCheck size={26} color="var(--color-success)" style={{ filter: 'drop-shadow(0 0 6px rgba(16,185,129,0.5))' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--text-primary)' }}>
                    {t('dash_caregiver_alert')}
                  </span>
                  <span style={{
                    fontSize: '0.6rem', fontWeight: 700, textTransform: 'uppercase',
                    letterSpacing: '1px', padding: '2px 8px', borderRadius: 20,
                    background: 'rgba(16,185,129,0.15)', color: 'var(--color-success)',
                    border: '1px solid rgba(16,185,129,0.25)',
                  }}>
                    {t('active')}
                  </span>
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  {t('dash_caregiver_alert_sub')} &middot; {caregiver.threshold}h
                </p>
              </div>
            </div>
          </div>
        </Entrance>

        {/* ── QUICK VITALS ── */}
        <Entrance delay={300}>
          <div className="glass-card" style={{
            display: 'flex', flexDirection: 'column', gap: '16px',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: '40%',
              background: 'linear-gradient(180deg, rgba(var(--color-primary-rgb),0.03) 0%, transparent 100%)',
              pointerEvents: 'none', borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
            }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 1 }}>
              <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--text-muted)', fontWeight: 600 }}>
                {t('dash_quick_log')}
              </h3>
              <button
                className="btn btn-secondary"
                onClick={() => setCurrentPage('logs')}
                style={{
                  padding: '6px 14px', fontSize: '0.72rem', display: 'flex', alignItems: 'center', gap: '6px',
                  borderRadius: 20,
                }}
              >
                <span>Log</span>
                <ArrowRight size={12} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 1 }}>
              {/* BP */}
              <VitalRow
                icon={<Activity size={16} />}
                color="var(--color-danger)"
                colorRgb="var(--color-danger-rgb)"
                label={t('dash_bp')}
                value={latestLog && latestLog.bpSystolic ? `${latestLog.bpSystolic}/${latestLog.bpDiastolic} mmHg` : t('not_logged')}
              />
              {/* Glucose */}
              <VitalRow
                icon={<Droplets size={16} />}
                color="var(--color-primary)"
                colorRgb="var(--color-primary-rgb)"
                label={t('dash_glucose')}
                value={latestLog && latestLog.glucose ? `${latestLog.glucose} mg/dL` : t('not_logged')}
              />
              {/* Mood */}
              <VitalRow
                icon={<Smile size={16} />}
                color="var(--color-mental)"
                colorRgb="var(--color-mental-rgb)"
                label={t('dash_mood')}
                value={getTranslatedMood(latestLog ? latestLog.mood : null)}
                highlight
              />
            </div>
          </div>
        </Entrance>
      </div>

      {/* ═══ WELLNESS QUOTE ═══ */}
      <Entrance delay={400}>
        <div
          className="glass-card"
          style={{
            position: 'relative', overflow: 'hidden',
            background: 'linear-gradient(135deg, rgba(var(--color-primary-rgb),0.08), rgba(var(--color-mental-rgb),0.06), rgba(var(--color-success-rgb),0.04))',
            border: '1px solid rgba(var(--color-primary-rgb),0.12)',
            padding: '28px 32px',
          }}
        >
          {/* decorative quote marks */}
          <Quote
            size={64}
            style={{
              position: 'absolute', top: -6, left: 12, color: 'var(--color-primary)',
              opacity: 0.07, transform: 'rotate(-8deg)',
              animation: 'vl-quoteFloat 6s ease-in-out infinite',
            }}
          />
          <Quote
            size={40}
            style={{
              position: 'absolute', bottom: 4, right: 20, color: 'var(--color-mental)',
              opacity: 0.06, transform: 'rotate(180deg)',
              animation: 'vl-quoteFloat 7s ease-in-out 1s infinite',
            }}
          />

          {/* shimmer bar */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 2,
            background: 'linear-gradient(90deg, transparent, rgba(var(--color-primary-rgb),0.5), rgba(var(--color-mental-rgb),0.5), transparent)',
            backgroundSize: '200% auto',
            animation: 'vl-shimmer 4s linear infinite',
          }} />

          <h4 style={{
            fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '2px',
            fontWeight: 700, marginBottom: 12,
            background: 'linear-gradient(90deg, var(--color-primary), var(--color-mental))',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            {t('dash_quote')}
          </h4>
          <p style={{
            fontStyle: 'italic', fontSize: '1.05rem', lineHeight: 1.65,
            color: 'var(--text-primary)', position: 'relative', zIndex: 1,
          }}>
            &ldquo;{dailyQuote}&rdquo;
          </p>
        </div>
      </Entrance>

      {/* ═══ MEDICATION CHECKLIST ═══ */}
      <Entrance delay={500}>
        <div className="glass-card" style={{
          display: 'flex', flexDirection: 'column', gap: '24px',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* top gradient accent */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 2,
            background: 'linear-gradient(90deg, var(--color-primary), var(--color-success), var(--color-mental))',
          }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: 36, height: 36, borderRadius: 'var(--radius-sm)',
                background: 'linear-gradient(135deg, rgba(var(--color-primary-rgb),0.15), rgba(var(--color-success-rgb),0.08))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Pill size={18} color="var(--color-primary)" />
              </div>
              <h3 style={{ fontWeight: 700, letterSpacing: '-0.3px' }}>{t('dash_meds_today')}</h3>
            </div>
            <button
              className="btn btn-secondary"
              onClick={() => setCurrentPage('medications')}
              style={{
                padding: '6px 14px', fontSize: '0.72rem', display: 'flex', alignItems: 'center', gap: '6px',
                borderRadius: 20,
              }}
            >
              <Plus size={13} />
              <span>Manage</span>
            </button>
          </div>

          {medications.length === 0 ? (
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              padding: '40px 0', gap: 12,
            }}>
              <Pill size={36} style={{ color: 'var(--text-muted)', opacity: 0.4 }} />
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: '0.9rem' }}>
                {t('no_meds')}
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {['morning', 'afternoon', 'evening', 'night'].map((slot, slotIdx) => {
                const medsInSlot = organizedMeds[slot] || [];
                if (medsInSlot.length === 0) return null;
                const SlotIcon = slotIcon[slot];
                const slotColor = slotColors[slot];

                return (
                  <Entrance key={slot} delay={600 + slotIdx * 80}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {/* slot header */}
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        paddingBottom: 6, borderBottom: `1px solid rgba(${slot === 'morning' ? '245,158,11' : slot === 'afternoon' ? '239,115,50' : slot === 'evening' ? '168,85,247' : '100,130,200'},0.12)`,
                      }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: 8,
                          background: `${slotColor}18`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <SlotIcon size={14} color={slotColor} />
                        </div>
                        <span style={{
                          fontSize: '0.82rem', fontWeight: 700, textTransform: 'uppercase',
                          letterSpacing: '1px', color: slotColor,
                        }}>
                          {t(`meds_time_${slot}`)}
                        </span>
                        <span style={{
                          fontSize: '0.65rem', fontWeight: 600, padding: '1px 8px',
                          borderRadius: 10, background: `${slotColor}12`, color: slotColor,
                          marginLeft: 'auto',
                        }}>
                          {medsInSlot.length}
                        </span>
                      </div>

                      {/* med items */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {medsInSlot.map((med) => {
                          const status = med.history[todayStr];
                          const isTaken = status === 'taken';
                          const isSkipped = status === 'skipped';
                          const takenPop = poppedIds[`${med.id}-taken`];
                          const skippedPop = poppedIds[`${med.id}-skipped`];

                          return (
                            <div
                              key={med.id}
                              style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                padding: '14px 16px',
                                background: isTaken
                                  ? 'rgba(var(--color-success-rgb),0.06)'
                                  : isSkipped
                                    ? 'rgba(var(--color-danger-rgb),0.05)'
                                    : 'var(--bg-secondary)',
                                border: `1px solid ${isTaken ? 'rgba(var(--color-success-rgb),0.2)' : isSkipped ? 'rgba(var(--color-danger-rgb),0.15)' : 'var(--border-color)'}`,
                                borderRadius: 'var(--radius-sm)',
                                borderLeft: `3px solid ${isTaken ? 'var(--color-success)' : isSkipped ? 'var(--color-danger)' : slotColor}`,
                                transition: 'all var(--transition-smooth)',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div>
                                  <h5 style={{
                                    fontSize: '0.95rem', fontWeight: 600,
                                    textDecoration: isSkipped ? 'line-through' : 'none',
                                    opacity: isSkipped ? 0.5 : 1,
                                    transition: 'all var(--transition-fast)',
                                  }}>
                                    {med.name}
                                  </h5>
                                  <p style={{
                                    fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2,
                                  }}>
                                    {med.dose} &middot; {med.condition}
                                  </p>
                                </div>
                              </div>

                              <div style={{ display: 'flex', gap: '8px' }}>
                                {/* TAKE button */}
                                <button
                                  onClick={() => handleToggle(med.id, todayStr, 'taken')}
                                  title={t('meds_mark_taken')}
                                  style={{
                                    width: 38, height: 38, borderRadius: '50%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer',
                                    background: isTaken
                                      ? 'linear-gradient(135deg, var(--color-success), hsl(160,80%,40%))'
                                      : 'transparent',
                                    border: `2px solid ${isTaken ? 'transparent' : 'rgba(var(--color-success-rgb),0.3)'}`,
                                    color: isTaken ? 'var(--text-inverse)' : 'var(--text-muted)',
                                    boxShadow: isTaken ? '0 0 16px rgba(var(--color-success-rgb),0.35)' : 'none',
                                    transition: 'all var(--transition-bounce)',
                                    transform: takenPop ? 'scale(1.2)' : 'scale(1)',
                                    animation: takenPop ? 'vl-checkPop 0.4s cubic-bezier(.34,1.56,.64,1)' : 'none',
                                  }}
                                >
                                  <Check size={18} strokeWidth={isTaken ? 3 : 2} />
                                </button>

                                {/* SKIP button */}
                                <button
                                  onClick={() => handleToggle(med.id, todayStr, 'skipped')}
                                  title={t('meds_mark_skipped')}
                                  style={{
                                    width: 38, height: 38, borderRadius: '50%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer',
                                    background: isSkipped
                                      ? 'linear-gradient(135deg, var(--color-danger), hsl(355,85%,48%))'
                                      : 'transparent',
                                    border: `2px solid ${isSkipped ? 'transparent' : 'rgba(var(--color-danger-rgb),0.2)'}`,
                                    color: isSkipped ? 'var(--text-inverse)' : 'var(--text-muted)',
                                    boxShadow: isSkipped ? '0 0 16px rgba(var(--color-danger-rgb),0.30)' : 'none',
                                    transition: 'all var(--transition-bounce)',
                                    transform: skippedPop ? 'scale(1.2)' : 'scale(1)',
                                    animation: skippedPop ? 'vl-checkPop 0.4s cubic-bezier(.34,1.56,.64,1)' : 'none',
                                  }}
                                >
                                  <X size={18} strokeWidth={isSkipped ? 3 : 2} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </Entrance>
                );
              })}
            </div>
          )}
        </div>
      </Entrance>
    </div>
  );
}

/* ═══ VITAL ROW SUBCOMPONENT ═══ */
function VitalRow({ icon, color, colorRgb, label, value, highlight }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '12px',
      padding: '12px 14px',
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderLeft: `3px solid ${color}`,
      borderRadius: 'var(--radius-sm)',
      transition: 'all var(--transition-fast)',
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 8,
        background: `rgba(${colorRgb},0.1)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: color,
        flexShrink: 0,
      }}>
        {icon}
      </div>
      <span style={{ flex: 1, fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
        {label}
      </span>
      <span style={{
        fontWeight: 700, fontSize: '0.9rem',
        color: highlight ? color : 'var(--text-primary)',
        letterSpacing: '-0.3px',
      }}>
        {value}
      </span>
    </div>
  );
}
