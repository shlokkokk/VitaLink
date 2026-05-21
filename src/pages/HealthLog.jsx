import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useTranslation } from '../context/TranslationContext';
import HealthChart from '../components/HealthChart';
import {
  SmilePlus,
  Smile,
  Meh,
  Frown,
  AlertOctagon,
  Activity,
  TrendingUp,
  Droplets,
  Gauge,
  HeartPulse,
  Sparkles,
  ClipboardList,
  Stethoscope,
  Save
} from 'lucide-react';

/* ── inline keyframes injected once ── */
const styleId = 'healthlog-styles';
if (typeof document !== 'undefined' && !document.getElementById(styleId)) {
  const sheet = document.createElement('style');
  sheet.id = styleId;
  sheet.textContent = `
    @keyframes hl-moodRingPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(var(--ring-rgb), 0.45); }
      50%      { box-shadow: 0 0 0 10px rgba(var(--ring-rgb), 0), 0 0 24px rgba(var(--ring-rgb), 0.25); }
    }
    @keyframes hl-successSlide {
      0%   { opacity: 0; transform: translateY(-20px) scale(0.97); }
      60%  { opacity: 1; transform: translateY(4px) scale(1.01); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes hl-checkDraw {
      0%   { stroke-dashoffset: 24; }
      100% { stroke-dashoffset: 0; }
    }
    @keyframes hl-btnShimmer {
      0%   { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    @keyframes hl-selectBounce {
      0%   { transform: scale(1); }
      40%  { transform: scale(1.12); }
      70%  { transform: scale(0.96); }
      100% { transform: scale(1); }
    }
    @keyframes hl-orbFloat1 {
      0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.25; }
      33%      { transform: translate(30px, -40px) scale(1.15); opacity: 0.4; }
      66%      { transform: translate(-20px, -20px) scale(0.9); opacity: 0.2; }
    }
    @keyframes hl-orbFloat2 {
      0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.2; }
      50%      { transform: translate(-40px, 30px) scale(1.2); opacity: 0.35; }
    }
    @keyframes hl-gradientBorder {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes hl-pillPop {
      0%   { transform: scale(1); }
      50%  { transform: scale(1.08); }
      100% { transform: scale(1); }
    }
  `;
  document.head.appendChild(sheet);
}

/* ── mood color configs ── */
const moodColors = {
  great: { bg: 'linear-gradient(135deg, hsl(148,80%,46%), hsl(160,85%,40%))', rgb: '16,185,129', glow: 'rgba(16,185,129,', text: '#fff' },
  good:  { bg: 'linear-gradient(135deg, hsl(173,85%,45%), hsl(185,80%,40%))', rgb: '13,148,136', glow: 'rgba(13,148,136,', text: '#fff' },
  ok:    { bg: 'linear-gradient(135deg, hsl(35,95%,50%), hsl(40,90%,48%))',   rgb: '245,158,11', glow: 'rgba(245,158,11,', text: '#fff' },
  bad:   { bg: 'linear-gradient(135deg, hsl(343,88%,56%), hsl(350,85%,50%))', rgb: '244,63,94',  glow: 'rgba(244,63,94,',  text: '#fff' },
  awful: { bg: 'linear-gradient(135deg, hsl(0,80%,45%), hsl(350,90%,38%))',   rgb: '200,30,30',  glow: 'rgba(200,30,30,',  text: '#fff' }
};

export default function HealthLog() {
  const { t } = useTranslation();
  const { healthLogs, saveDailyLog } = useApp();

  const [mood, setMood] = useState('good');
  const [symptoms, setSymptoms] = useState(['none']);
  const [bpSystolic, setBpSystolic] = useState('');
  const [bpDiastolic, setBpDiastolic] = useState('');
  const [glucose, setGlucose] = useState('');
  const [heartRate, setHeartRate] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [bouncingMood, setBouncingMood] = useState(null);
  const [bouncingPill, setBouncingPill] = useState(null);
  const [focusedInput, setFocusedInput] = useState(null);

  useEffect(() => {
    const handle = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(handle);
  }, []);

  const moodOptions = [
    { id: 'great', label: t('log_feeling_great'), icon: SmilePlus },
    { id: 'good',  label: t('log_feeling_good'),  icon: Smile },
    { id: 'ok',    label: t('log_feeling_ok'),     icon: Meh },
    { id: 'bad',   label: t('log_feeling_bad'),    icon: Frown },
    { id: 'awful', label: t('log_feeling_awful'),   icon: AlertOctagon }
  ];

  const symptomOptions = [
    { id: 'none',                   label: t('symptom_none') },
    { id: 'symptom_dizziness',      label: t('symptom_dizziness') },
    { id: 'symptom_chest_pain',     label: t('symptom_chest_pain') },
    { id: 'symptom_nausea',         label: t('symptom_nausea') },
    { id: 'symptom_headache',       label: t('symptom_headache') },
    { id: 'symptom_shortness_breath', label: t('symptom_shortness_breath') },
    { id: 'symptom_fatigue',        label: t('symptom_fatigue') }
  ];

  const vitalsConfig = [
    { key: 'bpSystolic',  label: t('log_bp_sys'),     unit: 'mmHg', placeholder: '120', icon: Gauge,      value: bpSystolic,  set: setBpSystolic },
    { key: 'bpDiastolic', label: t('log_bp_dia'),     unit: 'mmHg', placeholder: '80',  icon: Gauge,      value: bpDiastolic, set: setBpDiastolic },
    { key: 'glucose',     label: t('log_glucose'),     unit: 'mg/dL', placeholder: '100', icon: Droplets,   value: glucose,     set: setGlucose },
    { key: 'heartRate',   label: t('log_heart_rate'), unit: 'BPM',  placeholder: '72',  icon: HeartPulse, value: heartRate,   set: setHeartRate }
  ];

  const handleMoodSelect = (id) => {
    setMood(id);
    setBouncingMood(id);
    setTimeout(() => setBouncingMood(null), 400);
  };

  const handleSymptomToggle = (id) => {
    setBouncingPill(id);
    setTimeout(() => setBouncingPill(null), 300);

    if (id === 'none') {
      setSymptoms(['none']);
      return;
    }
    setSymptoms(prev => {
      const filtered = prev.filter(s => s !== 'none');
      if (filtered.includes(id)) {
        const next = filtered.filter(s => s !== id);
        return next.length === 0 ? ['none'] : next;
      }
      return [...filtered, id];
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const logData = {
      mood,
      symptoms,
      bpSystolic: bpSystolic ? parseInt(bpSystolic, 10) : null,
      bpDiastolic: bpDiastolic ? parseInt(bpDiastolic, 10) : null,
      glucose: glucose ? parseInt(glucose, 10) : null,
      heartRate: heartRate ? parseInt(heartRate, 10) : null
    };
    saveDailyLog(logData);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 4000);
  };

  /* ── Stagger helper ── */
  const stagger = (index, base = 0.1) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.5s cubic-bezier(0.4,0,0.2,1) ${base + index * 0.08}s, transform 0.5s cubic-bezier(0.34,1.56,0.64,1) ${base + index * 0.08}s`
  });

  return (
    <div className="main-content" style={{ position: 'relative', overflow: 'hidden' }}>

      {/* ── Floating orbs background ── */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', width: 260, height: 260, borderRadius: '50%',
          background: `radial-gradient(circle, rgba(var(--color-primary-rgb), 0.12) 0%, transparent 70%)`,
          top: '5%', right: '10%', animation: 'hl-orbFloat1 18s ease-in-out infinite', filter: 'blur(40px)'
        }} />
        <div style={{
          position: 'absolute', width: 200, height: 200, borderRadius: '50%',
          background: `radial-gradient(circle, rgba(var(--color-mental-rgb), 0.1) 0%, transparent 70%)`,
          bottom: '15%', left: '5%', animation: 'hl-orbFloat2 22s ease-in-out infinite', filter: 'blur(50px)'
        }} />
        <div style={{
          position: 'absolute', width: 160, height: 160, borderRadius: '50%',
          background: `radial-gradient(circle, rgba(var(--color-success-rgb), 0.08) 0%, transparent 70%)`,
          top: '50%', left: '50%', animation: 'hl-orbFloat1 25s ease-in-out infinite reverse', filter: 'blur(45px)'
        }} />
      </div>

      {/* ── Page Header ── */}
      <header style={{ position: 'relative', zIndex: 1, ...stagger(0) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 'var(--radius-sm)',
            background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--glow-primary)'
          }}>
            <ClipboardList size={22} color="var(--text-inverse)" strokeWidth={2.2} />
          </div>
          <div>
            <h1 className="text-gradient-primary" style={{ fontSize: '2rem', lineHeight: 1.15, letterSpacing: '-1px' }}>
              {t('log_title')}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: 2 }}>
              {t('log_subtitle')}
            </p>
          </div>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 32, position: 'relative', zIndex: 1 }}>

        {/* ══════════════ Form Container ══════════════ */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: 0, padding: 0, overflow: 'hidden', ...stagger(1) }}>

          {/* ── Success Banner ── */}
          {showSuccess && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(13,148,136,0.15))',
              borderBottom: '1px solid rgba(16,185,129,0.3)',
              padding: '16px 28px',
              animation: 'hl-successSlide 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards'
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--color-success), hsl(160,85%,40%))',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                boxShadow: '0 0 16px rgba(16,185,129,0.4)'
              }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 8.5L6.5 12L13 4"
                    stroke="var(--text-inverse)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    style={{ strokeDasharray: 24, animation: 'hl-checkDraw 0.4s 0.2s ease forwards', strokeDashoffset: 24 }}
                  />
                </svg>
              </div>
              <span style={{ fontWeight: 600, color: 'var(--color-success)', fontSize: '0.95rem' }}>
                {t('log_success')}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>

            {/* ══════ MOOD SECTION ══════ */}
            <div style={{ padding: '28px 28px 24px', ...stagger(2) }}>
              <SectionHeader icon={Sparkles} label={t('log_feeling')} gradient="primary" />
              <div style={{
                display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center', marginTop: 18
              }}>
                {moodOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isActive = mood === opt.id;
                  const colors = moodColors[opt.id];
                  const isBouncing = bouncingMood === opt.id;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleMoodSelect(opt.id)}
                      style={{
                        '--ring-rgb': colors.rgb,
                        width: 84, height: 100,
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
                        borderRadius: 'var(--radius-lg)',
                        background: isActive ? colors.bg : 'var(--bg-input)',
                        border: isActive ? `2px solid ${colors.glow}0.6)` : '1px solid var(--border-color)',
                        color: isActive ? colors.text : 'var(--text-muted)',
                        cursor: 'pointer',
                        position: 'relative',
                        transition: 'all 0.35s cubic-bezier(0.34,1.56,0.64,1)',
                        transform: isBouncing ? 'scale(1.12)' : (isActive ? 'scale(1.04)' : 'scale(1)'),
                        boxShadow: isActive
                          ? `0 0 20px ${colors.glow}0.35), 0 0 50px ${colors.glow}0.12), 0 8px 32px rgba(0,0,0,0.2)`
                          : 'var(--shadow-sm)',
                        animation: isActive ? 'hl-moodRingPulse 2s ease-in-out infinite' : 'none'
                      }}
                      onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.transform = 'scale(1.06)'; e.currentTarget.style.borderColor = `${colors.glow}0.35)`; } }}
                      onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = 'var(--border-color)'; } }}
                    >
                      {/* Active glow ring */}
                      {isActive && (
                        <div style={{
                          position: 'absolute', inset: -4, borderRadius: 'calc(var(--radius-lg) + 4px)',
                          border: `2px solid ${colors.glow}0.3)`,
                          animation: 'pulseRing 2s ease-in-out infinite', pointerEvents: 'none'
                        }} />
                      )}
                      <Icon size={28} strokeWidth={isActive ? 2.4 : 1.8} />
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <Divider />

            {/* ══════ SYMPTOMS SECTION ══════ */}
            <div style={{ padding: '24px 28px', ...stagger(3) }}>
              <SectionHeader icon={Stethoscope} label={t('log_symptoms')} gradient="mental" />
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
                {symptomOptions.map((opt) => {
                  const isActive = symptoms.includes(opt.id);
                  const isBouncing = bouncingPill === opt.id;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSymptomToggle(opt.id)}
                      style={{
                        padding: '9px 20px',
                        borderRadius: 50,
                        background: isActive
                          ? 'linear-gradient(135deg, rgba(var(--color-primary-rgb),0.2), rgba(var(--color-primary-rgb),0.08))'
                          : 'var(--bg-input)',
                        border: isActive
                          ? '1.5px solid rgba(var(--color-primary-rgb),0.5)'
                          : '1px solid var(--border-color)',
                        color: isActive ? 'var(--color-primary)' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                        fontWeight: isActive ? 700 : 500,
                        letterSpacing: '0.01em',
                        transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
                        transform: isBouncing ? 'scale(1.1)' : 'scale(1)',
                        boxShadow: isActive
                          ? '0 0 16px rgba(var(--color-primary-rgb),0.2), 0 2px 8px rgba(0,0,0,0.1)'
                          : 'none',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)';
                          e.currentTarget.style.borderColor = 'rgba(var(--color-primary-rgb),0.3)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.transform = 'scale(1)';
                          e.currentTarget.style.borderColor = 'var(--border-color)';
                        }
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <Divider />

            {/* ══════ VITALS SECTION ══════ */}
            <div style={{ padding: '24px 28px', ...stagger(4) }}>
              <SectionHeader icon={Activity} label={t('log_vitals')} gradient="primary" />
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: 16,
                marginTop: 18
              }}>
                {vitalsConfig.map((vital) => {
                  const VIcon = vital.icon;
                  const isFocused = focusedInput === vital.key;

                  return (
                    <div
                      key={vital.key}
                      style={{
                        position: 'relative',
                        borderRadius: 'var(--radius-md)',
                        padding: 2,
                        background: isFocused
                          ? 'linear-gradient(135deg, var(--color-primary), var(--color-success), var(--color-mental), var(--color-primary))'
                          : 'transparent',
                        backgroundSize: isFocused ? '300% 300%' : 'auto',
                        animation: isFocused ? 'hl-gradientBorder 3s ease infinite' : 'none',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <div style={{
                        background: 'var(--bg-card)',
                        borderRadius: 'calc(var(--radius-md) - 2px)',
                        padding: '16px 16px 14px',
                        border: isFocused ? 'none' : '1px solid var(--border-color)',
                        display: 'flex', flexDirection: 'column', gap: 10,
                        transition: 'border-color 0.2s ease'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{
                            width: 30, height: 30, borderRadius: 'var(--radius-xs)',
                            background: isFocused
                              ? 'linear-gradient(135deg, rgba(var(--color-primary-rgb),0.25), rgba(var(--color-success-rgb),0.15))'
                              : 'rgba(var(--color-primary-rgb),0.1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transition: 'background 0.3s ease'
                          }}>
                            <VIcon size={15} style={{ color: 'var(--color-primary)' }} />
                          </div>
                          <label style={{
                            fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)',
                            letterSpacing: '0.03em', textTransform: 'uppercase'
                          }}>
                            {vital.label}
                          </label>
                        </div>
                        <div style={{ position: 'relative' }}>
                          <input
                            type="number"
                            className="input-control"
                            placeholder={vital.placeholder}
                            value={vital.value}
                            onChange={(e) => vital.set(e.target.value)}
                            onFocus={() => setFocusedInput(vital.key)}
                            onBlur={() => setFocusedInput(null)}
                            style={{
                              paddingRight: 52,
                              border: isFocused ? '1px solid transparent' : undefined,
                              background: isFocused ? 'rgba(var(--color-primary-rgb),0.05)' : 'var(--bg-input)',
                              transition: 'all 0.2s ease'
                            }}
                          />
                          <span style={{
                            position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                            fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)',
                            letterSpacing: '0.04em', pointerEvents: 'none', opacity: 0.7
                          }}>
                            {vital.unit}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ══════ SUBMIT BUTTON ══════ */}
            <div style={{ padding: '8px 28px 28px', ...stagger(5) }}>
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '16px 32px',
                  borderRadius: 'var(--radius-md)',
                  border: 'none',
                  background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-hover), var(--color-success), var(--color-primary))',
                  backgroundSize: '300% 100%',
                  animation: 'hl-btnShimmer 4s ease infinite',
                  color: 'var(--text-inverse)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  boxShadow: '0 0 24px rgba(var(--color-primary-rgb),0.3), 0 4px 16px rgba(0,0,0,0.2)',
                  transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px) scale(1.01)';
                  e.currentTarget.style.boxShadow = '0 0 40px rgba(var(--color-primary-rgb),0.45), 0 8px 32px rgba(0,0,0,0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 0 24px rgba(var(--color-primary-rgb),0.3), 0 4px 16px rgba(0,0,0,0.2)';
                }}
              >
                <Save size={19} strokeWidth={2.4} />
                {t('btn_save')}
              </button>
            </div>
          </form>
        </div>

        {/* ══════════════ Health History & Charts ══════════════ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, ...stagger(6) }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, rgba(var(--color-primary-rgb),0.15), rgba(var(--color-success-rgb),0.1))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid rgba(var(--color-primary-rgb),0.15)'
            }}>
              <TrendingUp size={19} style={{ color: 'var(--color-primary)' }} />
            </div>
            <h3 className="text-gradient-primary" style={{ fontSize: '1.2rem', letterSpacing: '-0.3px' }}>
              Health History & Trends
            </h3>
          </div>
          <HealthChart logs={healthLogs} />
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   Sub-components
   ══════════════════════════════════════ */

function SectionHeader({ icon: Icon, label, gradient = 'primary' }) {
  const gradientClass = gradient === 'mental' ? 'text-gradient-mental' : 'text-gradient-primary';
  const bgFrom = gradient === 'mental' ? 'var(--color-mental-rgb)' : 'var(--color-primary-rgb)';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        width: 32, height: 32, borderRadius: 'var(--radius-xs)',
        background: `linear-gradient(135deg, rgba(${bgFrom},0.18), rgba(${bgFrom},0.06))`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `1px solid rgba(${bgFrom},0.12)`
      }}>
        <Icon size={16} style={{ color: gradient === 'mental' ? 'var(--color-mental)' : 'var(--color-primary)' }} />
      </div>
      <h3 className={gradientClass} style={{ fontSize: '1.05rem', fontWeight: 700, letterSpacing: '-0.3px' }}>
        {label}
      </h3>
    </div>
  );
}

function Divider() {
  return (
    <div style={{ padding: '0 28px' }}>
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, transparent, var(--border-color) 20%, var(--border-color) 80%, transparent)',
      }} />
    </div>
  );
}
