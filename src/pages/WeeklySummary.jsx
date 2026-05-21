import { useMemo, useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useTranslation } from '../context/TranslationContext';
import HealthChart from '../components/HealthChart';
import {
  Printer,
  Heart,
  Droplets,
  Activity,
  BrainCircuit,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  ClipboardList,
  CalendarDays,
  Sparkles,
  Shield,
  Stethoscope
} from 'lucide-react';

/* ═══════════════════════════════════════════════════════════════
   Animated Circular Progress Ring
   ═══════════════════════════════════════════════════════════════ */
function CircularProgress({ value, size = 180, strokeWidth = 10, color, glowColor }) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedValue / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 300);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg
        width={size}
        height={size}
        style={{ transform: 'rotate(-90deg)', filter: `drop-shadow(0 0 12px ${glowColor})` }}
      >
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
        />
        {/* Animated progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 1.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
            filter: `drop-shadow(0 0 6px ${glowColor})`
          }}
        />
        {/* Decorative outer ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius + strokeWidth / 2 + 6}
          fill="none"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth={1}
          strokeDasharray="4 8"
        />
      </svg>
      {/* Center content */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <span
          style={{
            fontSize: '2.8rem',
            fontWeight: 800,
            letterSpacing: '-2px',
            background: `linear-gradient(135deg, ${color}, ${glowColor})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          {animatedValue}%
        </span>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 600 }}>
          compliance
        </span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Animated Section Wrapper (staggered entrance)
   ═══════════════════════════════════════════════════════════════ */
function AnimatedSection({ children, delay = 0, style = {} }) {
  return (
    <div
      style={{
        opacity: 0,
        animation: `slideInUp 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}s forwards`,
        ...style
      }}
    >
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Visual Separator
   ═══════════════════════════════════════════════════════════════ */
function SectionDivider() {
  return (
    <div className="no-print" style={{
      width: '100%',
      height: '1px',
      background: 'linear-gradient(90deg, transparent, rgba(var(--color-primary-rgb), 0.3), rgba(var(--color-mental-rgb), 0.2), transparent)',
      margin: '8px 0'
    }} />
  );
}

/* ═══════════════════════════════════════════════════════════════
   Main Component
   ═══════════════════════════════════════════════════════════════ */
export default function WeeklySummary() {
  const { t } = useTranslation();
  const { medications, healthLogs, streak, caregiver } = useApp();
  const [notes, setNotes] = useState('');

  // ─── 1. Calculate weekly adherence % ───
  const adherenceStats = useMemo(() => {
    let totalScheduled = 0;
    let totalTaken = 0;

    for (let i = 0; i < 7; i++) {
      const dateStr = new Date();
      dateStr.setDate(dateStr.getDate() - i);
      const dateKey = dateStr.toISOString().split('T')[0];

      medications.forEach(med => {
        if (med.active) {
          totalScheduled++;
          if (med.history[dateKey] === 'taken') {
            totalTaken++;
          }
        }
      });
    }

    const rate = totalScheduled > 0 ? Math.round((totalTaken / totalScheduled) * 100) : 100;
    return { rate, totalTaken, totalScheduled };
  }, [medications]);

  // ─── 2. Calculate average vitals ───
  const vitalsAverages = useMemo(() => {
    const logsWithBP = healthLogs.filter(l => l.bpSystolic && l.bpDiastolic);
    const logsWithGlucose = healthLogs.filter(l => l.glucose);
    const logsWithHR = healthLogs.filter(l => l.heartRate);

    const avgSys = logsWithBP.length > 0
      ? Math.round(logsWithBP.reduce((acc, curr) => acc + curr.bpSystolic, 0) / logsWithBP.length)
      : null;

    const avgDia = logsWithBP.length > 0
      ? Math.round(logsWithBP.reduce((acc, curr) => acc + curr.bpDiastolic, 0) / logsWithBP.length)
      : null;

    const avgGlucose = logsWithGlucose.length > 0
      ? Math.round(logsWithGlucose.reduce((acc, curr) => acc + curr.glucose, 0) / logsWithGlucose.length)
      : null;

    const avgHR = logsWithHR.length > 0
      ? Math.round(logsWithHR.reduce((acc, curr) => acc + curr.heartRate, 0) / logsWithHR.length)
      : null;

    return { avgSys, avgDia, avgGlucose, avgHR, loggedDays: healthLogs.length };
  }, [healthLogs]);

  // ─── 3. Count symptoms & mood indexes ───
  const symptomsAndMoods = useMemo(() => {
    const symptomCounts = {};
    const moodCounts = { great: 0, good: 0, ok: 0, bad: 0, awful: 0 };

    healthLogs.slice(0, 7).forEach(log => {
      if (moodCounts[log.mood] !== undefined) {
        moodCounts[log.mood]++;
      }

      log.symptoms.forEach(sym => {
        if (sym !== 'none') {
          symptomCounts[sym] = (symptomCounts[sym] || 0) + 1;
        }
      });
    });

    return { symptomCounts, moodCounts };
  }, [healthLogs]);

  // ─── 4. Auto-generated medical advice briefing ───
  const autoBriefing = useMemo(() => {
    let text = "";
    const nameList = medications.map(m => m.name).join(', ');

    if (adherenceStats.rate >= 90) {
      text += `Adherence sits at an excellent ${adherenceStats.rate}%. The patient is taking ${nameList} consistently. `;
    } else if (adherenceStats.rate >= 70) {
      text += `Adherence sits at a moderate ${adherenceStats.rate}%. Regular compliance with ${nameList} is being maintained, but minor gaps exist. `;
    } else {
      text += `Adherence sits at ${adherenceStats.rate}%, indicating a high risk of medication non-compliance. Attention to timing for ${nameList} is required. `;
    }

    if (vitalsAverages.avgGlucose) {
      if (vitalsAverages.avgGlucose > 140) {
        text += `Average blood glucose (${vitalsAverages.avgGlucose} mg/dL) is elevated above the normal fasting limit. `;
      } else {
        text += `Blood glucose levels remain stable, averaging ${vitalsAverages.avgGlucose} mg/dL. `;
      }
    }

    if (vitalsAverages.avgSys && vitalsAverages.avgDia) {
      if (vitalsAverages.avgSys > 130 || vitalsAverages.avgDia > 85) {
        text += `Average BP (${vitalsAverages.avgSys}/${vitalsAverages.avgDia} mmHg) shows mild hypertensive trends. `;
      } else {
        text += `Average blood pressure is in the normal target range (${vitalsAverages.avgSys}/${vitalsAverages.avgDia} mmHg). `;
      }
    }

    const symptomsList = Object.keys(symptomsAndMoods.symptomCounts);
    if (symptomsList.length > 0) {
      const translatedSyms = symptomsList.map(s => {
        const mapping = {
          symptom_dizziness: 'Dizziness',
          symptom_chest_pain: 'Chest Pain',
          symptom_nausea: 'Nausea',
          symptom_headache: 'Headache',
          symptom_shortness_breath: 'Short of Breath',
          symptom_fatigue: 'Fatigue'
        };
        return mapping[s] || s;
      }).join(', ');
      text += `Symptoms reported this week include: ${translatedSyms}. `;
    } else {
      text += `No clinical side effects or symptoms were reported this week. `;
    }

    return text;
  }, [adherenceStats, vitalsAverages, symptomsAndMoods, medications]);

  const handlePrint = () => {
    window.print();
  };

  // ─── Helpers ───
  const moodConfig = {
    great: { label: t('log_feeling_great'), color: 'hsl(148, 80%, 46%)', dotGlow: 'rgba(16, 185, 129, 0.5)' },
    good:  { label: t('log_feeling_good'),  color: 'hsl(173, 85%, 45%)', dotGlow: 'rgba(13, 148, 136, 0.5)' },
    ok:    { label: t('log_feeling_ok'),    color: 'hsl(35, 95%, 50%)',  dotGlow: 'rgba(245, 158, 11, 0.5)' },
    bad:   { label: t('log_feeling_bad'),   color: 'hsl(343, 88%, 56%)', dotGlow: 'rgba(244, 63, 94, 0.5)' },
    awful: { label: t('log_feeling_awful'), color: 'hsl(350, 90%, 48%)', dotGlow: 'rgba(220, 38, 38, 0.5)' }
  };

  const symMap = {
    symptom_dizziness: t('symptom_dizziness'),
    symptom_chest_pain: t('symptom_chest_pain'),
    symptom_nausea: t('symptom_nausea'),
    symptom_headache: t('symptom_headache'),
    symptom_shortness_breath: t('symptom_shortness_breath'),
    symptom_fatigue: t('symptom_fatigue')
  };

  const getBPStatus = () => {
    if (!vitalsAverages.avgSys) return { icon: Minus, color: 'var(--text-muted)', label: 'No data' };
    if (vitalsAverages.avgSys > 130 || vitalsAverages.avgDia > 85) return { icon: TrendingUp, color: 'var(--color-danger)', label: 'Elevated' };
    if (vitalsAverages.avgSys < 100) return { icon: TrendingDown, color: 'var(--color-warning)', label: 'Low' };
    return { icon: Minus, color: 'var(--color-success)', label: 'Normal' };
  };

  const getGlucoseStatus = () => {
    if (!vitalsAverages.avgGlucose) return { icon: Minus, color: 'var(--text-muted)', label: 'No data' };
    if (vitalsAverages.avgGlucose > 140) return { icon: TrendingUp, color: 'var(--color-danger)', label: 'High' };
    if (vitalsAverages.avgGlucose < 70) return { icon: TrendingDown, color: 'var(--color-warning)', label: 'Low' };
    return { icon: Minus, color: 'var(--color-success)', label: 'In range' };
  };

  const getHRStatus = () => {
    if (!vitalsAverages.avgHR) return { icon: Minus, color: 'var(--text-muted)', label: 'No data' };
    if (vitalsAverages.avgHR > 100) return { icon: TrendingUp, color: 'var(--color-warning)', label: 'Elevated' };
    if (vitalsAverages.avgHR < 60) return { icon: TrendingDown, color: 'var(--color-primary)', label: 'Low' };
    return { icon: Minus, color: 'var(--color-success)', label: 'Normal' };
  };

  const bpStatus = getBPStatus();
  const glucoseStatus = getGlucoseStatus();
  const hrStatus = getHRStatus();

  // ═══════════════════════════════════════════════════════════════
  //  RENDER
  // ═══════════════════════════════════════════════════════════════
  return (
    <div className="main-content" style={{ position: 'relative', overflow: 'hidden' }}>

      {/* ─── Floating Background Orbs ─── */}
      <div className="no-print" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: '5%', right: '10%', width: 300, height: 300,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(13, 148, 136, 0.08), transparent 70%)',
          animation: 'floatOrb 18s ease-in-out infinite', filter: 'blur(40px)'
        }} />
        <div style={{
          position: 'absolute', bottom: '15%', left: '5%', width: 250, height: 250,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(168, 85, 247, 0.06), transparent 70%)',
          animation: 'floatOrb 22s ease-in-out infinite 3s', filter: 'blur(50px)'
        }} />
        <div style={{
          position: 'absolute', top: '40%', left: '50%', width: 200, height: 200,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.05), transparent 70%)',
          animation: 'floatOrb 15s ease-in-out infinite 6s', filter: 'blur(35px)'
        }} />
      </div>

      {/* ════════════════════════════════════════════════════════════
          PRINT-ONLY HEADER — Professional Medical Document
          ════════════════════════════════════════════════════════════ */}
      <div
        className="print-only"
        style={{
          display: 'none',
          flexDirection: 'column',
          borderBottom: '3px double #000',
          paddingBottom: '16px',
          marginBottom: '24px',
          fontFamily: "'Georgia', 'Times New Roman', serif"
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', margin: 0 }}>
              VitaLink
            </h2>
            <p style={{ fontSize: '0.7rem', color: '#666', margin: '2px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Patient Adherence &amp; Clinical Summary Report
            </p>
          </div>
          <div style={{ textAlign: 'right', fontSize: '0.8rem', color: '#333' }}>
            <p style={{ margin: '2px 0' }}>Report Range: Last 7 Days</p>
            <p style={{ margin: '2px 0' }}>Generated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '32px', marginTop: '12px', fontSize: '0.8rem', color: '#444', borderTop: '1px solid #ccc', paddingTop: '8px' }}>
          <p style={{ margin: 0 }}>Patient: Active Registered Profile</p>
          <p style={{ margin: 0 }}>Caregiver: {caregiver?.name || 'Not configured'}</p>
          <p style={{ margin: 0 }}>Active Medications: {medications.filter(m => m.active).length}</p>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════
          PAGE HEADER
          ════════════════════════════════════════════════════════════ */}
      <AnimatedSection delay={0} style={{ position: 'relative', zIndex: 1 }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {/* Report Icon with gradient background */}
              <div className="no-print" style={{
                width: 52, height: 52, borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-success))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: 'var(--glow-primary)',
                animation: 'pulseGlow 4s ease-in-out infinite'
              }}>
                <ClipboardList size={26} style={{ color: 'var(--text-inverse)' }} />
              </div>
              <div>
                <h1 className="text-gradient-primary" style={{ fontSize: '2rem', margin: 0, letterSpacing: '-1px' }}>
                  {t('sum_title')}
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '2px' }}>
                  {t('sum_subtitle')}
                </p>
              </div>
            </div>
          </div>

          {/* Premium Download/Print Button */}
          <button
            className="btn no-print"
            onClick={handlePrint}
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              background: 'linear-gradient(135deg, hsl(173, 85%, 45%), hsl(162, 90%, 38%), hsl(148, 80%, 46%))',
              backgroundSize: '200% 200%',
              animation: 'gradientShift 4s ease infinite',
              color: 'var(--text-inverse)',
              padding: '14px 28px',
              borderRadius: 'var(--radius-md)',
              fontWeight: 700, fontSize: '0.95rem',
              border: 'none', cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(13, 148, 136, 0.35), 0 0 40px rgba(13, 148, 136, 0.1)',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              position: 'relative', overflow: 'hidden'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(13, 148, 136, 0.5), 0 0 60px rgba(13, 148, 136, 0.15)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(13, 148, 136, 0.35), 0 0 40px rgba(13, 148, 136, 0.1)'; }}
          >
            <Printer size={18} />
            <span>{t('sum_export_btn')}</span>
          </button>
        </header>
      </AnimatedSection>

      <SectionDivider />

      {/* ════════════════════════════════════════════════════════════
          ADHERENCE + VITALS HERO ROW
          ════════════════════════════════════════════════════════════ */}
      <AnimatedSection delay={0.1} style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px'
        }}>

          {/* ── Adherence Circular Progress Card ── */}
          <div className="glass-card" style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'center', gap: '16px', padding: '32px 24px',
            position: 'relative', overflow: 'hidden'
          }}>
            {/* Decorative pulsing ring behind the progress */}
            <div className="no-print" style={{
              position: 'absolute', width: 220, height: 220, borderRadius: '50%',
              border: '1px solid rgba(var(--color-success-rgb), 0.1)',
              animation: 'pulseRing 4s ease-in-out infinite'
            }} />

            <span style={{
              fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase',
              letterSpacing: '2px', fontWeight: 700
            }}>
              {t('sum_adherence')}
            </span>

            <CircularProgress
              value={adherenceStats.rate}
              size={180}
              strokeWidth={10}
              color="hsl(148, 80%, 46%)"
              glowColor="rgba(16, 185, 129, 0.4)"
            />

            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '6px 14px', borderRadius: 'var(--radius-xl)',
              background: 'rgba(var(--color-success-rgb), 0.1)',
              border: '1px solid rgba(var(--color-success-rgb), 0.15)'
            }}>
              <Shield size={14} style={{ color: 'var(--color-success)' }} />
              <span style={{ fontSize: '0.78rem', color: 'var(--color-success)', fontWeight: 600 }}>
                {adherenceStats.totalTaken} / {adherenceStats.totalScheduled} doses taken
              </span>
            </div>
          </div>

          {/* ── Blood Pressure Card ── */}
          <div className="glass-card" style={{
            display: 'flex', flexDirection: 'column', gap: '16px', padding: '28px 24px',
            position: 'relative', overflow: 'hidden',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            {/* Icon accent */}
            <div style={{
              width: 44, height: 44, borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, hsl(343, 88%, 56%), hsl(350, 90%, 48%))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(244, 63, 94, 0.3)'
            }}>
              <Heart size={22} style={{ color: '#fff' }} />
            </div>

            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 600 }}>
              {t('dash_bp')}
            </span>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span style={{
                fontSize: '2.6rem', fontWeight: 800, letterSpacing: '-2px',
                color: 'var(--color-danger)'
              }}>
                {vitalsAverages.avgSys ? `${vitalsAverages.avgSys}/${vitalsAverages.avgDia}` : 'N/A'}
              </span>
              {vitalsAverages.avgSys && (
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>mmHg</span>
              )}
            </div>

            {/* Trend indicator */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '4px 10px', borderRadius: 'var(--radius-xl)',
              background: `${bpStatus.color}15`,
              width: 'fit-content'
            }}>
              <bpStatus.icon size={14} style={{ color: bpStatus.color }} />
              <span style={{ fontSize: '0.72rem', color: bpStatus.color, fontWeight: 600 }}>
                {bpStatus.label}
              </span>
            </div>
          </div>

          {/* ── Glucose Card ── */}
          <div className="glass-card" style={{
            display: 'flex', flexDirection: 'column', gap: '16px', padding: '28px 24px',
            position: 'relative', overflow: 'hidden',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <div style={{
              width: 44, height: 44, borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, hsl(148, 80%, 46%), hsl(173, 85%, 45%))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(16, 185, 129, 0.3)'
            }}>
              <Droplets size={22} style={{ color: '#fff' }} />
            </div>

            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 600 }}>
              {t('dash_glucose')}
            </span>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span style={{
                fontSize: '2.6rem', fontWeight: 800, letterSpacing: '-2px',
                color: 'var(--color-success)'
              }}>
                {vitalsAverages.avgGlucose ? vitalsAverages.avgGlucose : 'N/A'}
              </span>
              {vitalsAverages.avgGlucose && (
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>mg/dL</span>
              )}
            </div>

            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '4px 10px', borderRadius: 'var(--radius-xl)',
              background: `${glucoseStatus.color}15`,
              width: 'fit-content'
            }}>
              <glucoseStatus.icon size={14} style={{ color: glucoseStatus.color }} />
              <span style={{ fontSize: '0.72rem', color: glucoseStatus.color, fontWeight: 600 }}>
                {glucoseStatus.label} &middot; Target: 70-130
              </span>
            </div>
          </div>

          {/* ── Heart Rate Card ── */}
          <div className="glass-card" style={{
            display: 'flex', flexDirection: 'column', gap: '16px', padding: '28px 24px',
            position: 'relative', overflow: 'hidden',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <div style={{
              width: 44, height: 44, borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, hsl(262, 85%, 68%), hsl(240, 80%, 62%))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(168, 85, 247, 0.3)'
            }}>
              <Activity size={22} style={{ color: '#fff' }} />
            </div>

            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 600 }}>
              Heart Rate
            </span>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span style={{
                fontSize: '2.6rem', fontWeight: 800, letterSpacing: '-2px',
                color: 'var(--color-mental)'
              }}>
                {vitalsAverages.avgHR ? vitalsAverages.avgHR : 'N/A'}
              </span>
              {vitalsAverages.avgHR && (
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>bpm</span>
              )}
            </div>

            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '4px 10px', borderRadius: 'var(--radius-xl)',
              background: `${hrStatus.color}15`,
              width: 'fit-content'
            }}>
              <hrStatus.icon size={14} style={{ color: hrStatus.color }} />
              <span style={{ fontSize: '0.72rem', color: hrStatus.color, fontWeight: 600 }}>
                {hrStatus.label}
              </span>
            </div>
          </div>

        </div>
      </AnimatedSection>

      <SectionDivider />

      {/* ════════════════════════════════════════════════════════════
          HEALTH CHART (Prominent)
          ════════════════════════════════════════════════════════════ */}
      <AnimatedSection delay={0.2} style={{ position: 'relative', zIndex: 1 }}>
        <div className="glass-card" style={{ padding: '28px', position: 'relative', overflow: 'hidden' }}>
          {/* Section Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div className="no-print" style={{
              width: 36, height: 36, borderRadius: 'var(--radius-xs)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-mental))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 12px rgba(13, 148, 136, 0.25)'
            }}>
              <TrendingUp size={18} style={{ color: '#fff' }} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>{t('sum_vitals_summary')}</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>7-day trend visualization</span>
            </div>
          </div>
          <HealthChart logs={healthLogs} />
        </div>
      </AnimatedSection>

      <SectionDivider />

      {/* ════════════════════════════════════════════════════════════
          MOOD & SYMPTOMS — Side by Side
          ════════════════════════════════════════════════════════════ */}
      <AnimatedSection delay={0.3} style={{ position: 'relative', zIndex: 1 }}>
        <div className="dashboard-grid">

          {/* ── Mood Distribution ── */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="no-print" style={{
                width: 36, height: 36, borderRadius: 'var(--radius-xs)',
                background: 'linear-gradient(135deg, hsl(35, 95%, 50%), hsl(25, 90%, 52%))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 12px rgba(245, 158, 11, 0.25)'
              }}>
                <Sparkles size={18} style={{ color: '#fff' }} />
              </div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>{t('sum_mood_trend')}</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {Object.entries(symptomsAndMoods.moodCounts).map(([moodId, count]) => {
                const cfg = moodConfig[moodId];
                if (count === 0) return null;
                const pct = Math.round((count / 7) * 100);
                return (
                  <div key={moodId} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    {/* Colored indicator dot */}
                    <div style={{
                      width: 12, height: 12, borderRadius: '50%',
                      background: cfg.color,
                      boxShadow: `0 0 8px ${cfg.dotGlow}`,
                      flexShrink: 0
                    }} />
                    <span style={{ width: '80px', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                      {cfg.label}
                    </span>
                    {/* Animated bar */}
                    <div style={{
                      flex: 1, height: '10px',
                      background: 'rgba(255,255,255,0.04)',
                      borderRadius: '6px', overflow: 'hidden',
                      border: '1px solid rgba(255,255,255,0.03)'
                    }}>
                      <div
                        style={{
                          width: `${pct}%`, height: '100%',
                          background: `linear-gradient(90deg, ${cfg.color}, ${cfg.color}88)`,
                          borderRadius: '6px',
                          transition: 'width 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                          boxShadow: `0 0 10px ${cfg.dotGlow}`
                        }}
                      />
                    </div>
                    <span style={{
                      fontSize: '0.85rem', fontWeight: 700,
                      color: cfg.color, minWidth: '20px', textAlign: 'right'
                    }}>
                      {count}
                    </span>
                  </div>
                );
              })}
              {Object.values(symptomsAndMoods.moodCounts).every(c => c === 0) && (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontStyle: 'italic' }}>
                  No mood data logged this week.
                </p>
              )}
            </div>
          </div>

          {/* ── Symptoms ── */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="no-print" style={{
                width: 36, height: 36, borderRadius: 'var(--radius-xs)',
                background: 'linear-gradient(135deg, hsl(343, 88%, 56%), hsl(15, 95%, 55%))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 12px rgba(244, 63, 94, 0.25)'
              }}>
                <AlertTriangle size={18} style={{ color: '#fff' }} />
              </div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>Symptoms Reported</h3>
            </div>

            {Object.keys(symptomsAndMoods.symptomCounts).length === 0 ? (
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', padding: '24px', gap: '8px'
              }}>
                <Shield size={32} style={{ color: 'var(--color-success)', opacity: 0.6 }} />
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center' }}>
                  No symptoms logged this week.
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {Object.entries(symptomsAndMoods.symptomCounts).map(([symId, count]) => (
                  <div
                    key={symId}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '8px',
                      padding: '8px 16px',
                      background: 'rgba(var(--color-danger-rgb), 0.08)',
                      border: '1px solid rgba(var(--color-danger-rgb), 0.15)',
                      borderRadius: 'var(--radius-xl)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(var(--color-danger-rgb), 0.14)';
                      e.currentTarget.style.transform = 'scale(1.04)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(var(--color-danger-rgb), 0.08)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-primary)', fontWeight: 500 }}>
                      {symMap[symId] || symId}
                    </span>
                    <span style={{
                      fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-danger)',
                      background: 'rgba(var(--color-danger-rgb), 0.12)',
                      padding: '2px 8px', borderRadius: 'var(--radius-xl)'
                    }}>
                      {count}x
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </AnimatedSection>

      <SectionDivider />

      {/* ════════════════════════════════════════════════════════════
          PHYSICIAN CONSULTATION SHEET
          ════════════════════════════════════════════════════════════ */}
      <AnimatedSection delay={0.4} style={{ position: 'relative', zIndex: 1 }}>
        <div className="glass-card" style={{
          display: 'flex', flexDirection: 'column', gap: '24px',
          padding: '32px',
          position: 'relative', overflow: 'hidden'
        }}>
          {/* Decorative top bar */}
          <div className="no-print" style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
            background: 'linear-gradient(90deg, var(--color-primary), var(--color-mental), var(--color-success))',
            backgroundSize: '200% 100%',
            animation: 'gradientShift 6s ease infinite'
          }} />

          {/* Section Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div className="no-print" style={{
              width: 42, height: 42, borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-mental))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(13, 148, 136, 0.25)'
            }}>
              <BrainCircuit size={22} style={{ color: '#fff' }} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700 }}>{t('sum_dr_notes')}</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                AI analysis &amp; physician workspace
              </span>
            </div>
          </div>

          {/* ── AI Compliance Analysis ── */}
          <div style={{
            background: 'rgba(var(--color-primary-rgb), 0.06)',
            border: '1px solid rgba(var(--color-primary-rgb), 0.12)',
            borderRadius: 'var(--radius-md)',
            padding: '24px',
            position: 'relative'
          }}>
            {/* Label */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              marginBottom: '14px'
            }}>
              <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
              <h4 style={{
                fontSize: '0.78rem', color: 'var(--color-primary)',
                textTransform: 'uppercase', fontWeight: 700,
                letterSpacing: '1.5px', margin: 0
              }}>
                AI Compliance Analysis Summary
              </h4>
            </div>

            <p style={{
              fontSize: '0.93rem', color: 'var(--text-primary)', lineHeight: '1.75',
              margin: 0, fontWeight: 400
            }}>
              {autoBriefing}
            </p>
          </div>

          {/* ── Visual separator ── */}
          <div style={{
            width: '100%', height: '1px',
            background: 'linear-gradient(90deg, transparent, var(--border-color), transparent)'
          }} />

          {/* ── Physician Write-in Box ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Stethoscope size={18} style={{ color: 'var(--color-mental)' }} />
              <label style={{
                fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)',
                textTransform: 'uppercase', letterSpacing: '0.5px'
              }}>
                Physician Consultation Notes &amp; Adjustments
              </label>
            </div>
            <textarea
              className="input-control"
              placeholder="Dr. Elena Vance can write dose adjustments, clinic appointment reminders, or laboratory work (HbA1c/Creatinine) scheduling instructions here..."
              rows="5"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={{
                resize: 'vertical',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.9rem',
                lineHeight: '1.7',
                background: 'rgba(var(--color-mental-rgb), 0.04)',
                border: '1px solid rgba(var(--color-mental-rgb), 0.1)',
                transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
              }}
            />
          </div>

          {/* ── Report Metadata Footer ── */}
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '16px',
            padding: '14px 20px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.75rem', color: 'var(--text-muted)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CalendarDays size={13} />
              <span>Generated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
            </div>
            <div style={{ width: '1px', background: 'var(--border-color)' }} />
            <span>Active Medications: {medications.filter(m => m.active).length}</span>
            <div style={{ width: '1px', background: 'var(--border-color)' }} />
            <span>Days Logged: {vitalsAverages.loggedDays}</span>
            {streak > 0 && (
              <>
                <div style={{ width: '1px', background: 'var(--border-color)' }} />
                <span>Current Streak: {streak} days</span>
              </>
            )}
          </div>
        </div>
      </AnimatedSection>

      {/* ════════════════════════════════════════════════════════════
          PRINT STYLES — Injected <style> for @media print
          ════════════════════════════════════════════════════════════ */}
      <style>{`
        @media print {
          /* Show print-only header */
          .print-only {
            display: flex !important;
          }
          /* Hide non-print elements */
          .no-print {
            display: none !important;
          }
          /* Reset dark mode styles for printing */
          .main-content {
            background: #fff !important;
            color: #000 !important;
            padding: 20px !important;
            margin: 0 !important;
            max-width: 100% !important;
            gap: 16px !important;
            overflow: visible !important;
          }
          .glass-card {
            background: #ffffff !important;
            border: 1px solid #ddd !important;
            box-shadow: none !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            page-break-inside: avoid;
            break-inside: avoid;
            padding: 16px !important;
          }
          /* Reset all text colors */
          h1, h2, h3, h4, p, span, label, div {
            color: #1a1a1a !important;
            -webkit-text-fill-color: #1a1a1a !important;
            background: none !important;
          }
          /* Restore specific data colors in print */
          .print-only h2 {
            color: #000 !important;
          }
          /* Remove animations */
          * {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
          /* Keep SVG chart visible */
          svg {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          /* Force specific SVG stroke colors */
          svg circle, svg path, svg line {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          /* Textarea should show as bordered box */
          textarea {
            border: 1px solid #ccc !important;
            background: #f9f9f9 !important;
            color: #333 !important;
            -webkit-text-fill-color: #333 !important;
            resize: none !important;
          }
          /* Dashboard grid should be 2-col on print */
          .dashboard-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          /* Ensure page breaks are clean */
          .glass-card + .glass-card {
            margin-top: 12px;
          }
        }
      `}</style>
    </div>
  );
}
