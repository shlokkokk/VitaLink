import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTranslation } from '../context/TranslationContext';
import {
  ShieldAlert,
  Shield,
  ShieldCheck,
  User,
  Mail,
  Phone,
  Clock,
  Check,
  CheckCircle2,
  Trash2,
  Send,
  AlertTriangle,
  Zap,
  Activity,
  Radio,
  Bell
} from 'lucide-react';

/* ═══════════════════════════════════════════════════
   Inline styles as JS objects for the premium UI
   ═══════════════════════════════════════════════════ */

const styles = {
  /* ── Page Container ── */
  page: {
    position: 'relative',
    overflow: 'hidden',
  },

  /* ── Floating Orbs Background ── */
  orbContainer: {
    position: 'fixed',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 0,
    overflow: 'hidden',
  },
  orb: (size, top, left, color, delay, duration) => ({
    position: 'absolute',
    width: size,
    height: size,
    borderRadius: '50%',
    background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
    top,
    left,
    animation: `floatOrb ${duration}s ease-in-out ${delay}s infinite`,
    opacity: 0.3,
    filter: 'blur(40px)',
  }),

  /* ── Header ── */
  header: {
    position: 'relative',
    zIndex: 1,
    animation: 'fadeInUp 0.6s ease-out both',
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '8px',
  },
  headerIconWrap: {
    width: '52px',
    height: '52px',
    borderRadius: 'var(--radius-md)',
    background: 'linear-gradient(135deg, hsl(35,95%,50%), hsl(343,88%,56%))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 24px rgba(245,158,11,0.3), 0 0 60px rgba(245,158,11,0.1)',
    animation: 'pulseGlow 3s ease-in-out infinite',
    flexShrink: 0,
  },
  headerSubtitle: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    lineHeight: 1.6,
    maxWidth: '600px',
    letterSpacing: '-0.2px',
  },

  /* ── Grid Layout ── */
  gridLayout: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '28px',
    position: 'relative',
    zIndex: 1,
  },

  /* ── Form Card ── */
  formCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    animation: 'slideInUp 0.7s ease-out 0.1s both',
    position: 'relative',
    overflow: 'hidden',
  },
  formCardShimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '2px',
    background: 'linear-gradient(90deg, transparent, rgba(13,148,136,0.6), rgba(168,85,247,0.6), transparent)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 3s linear infinite',
  },
  formCardTitle: {
    fontSize: '1.15rem',
    fontWeight: 700,
    letterSpacing: '-0.3px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  formCardTitleIcon: {
    color: 'var(--color-primary)',
    animation: 'iconGlow 3s ease-in-out infinite',
  },

  /* ── Section Divider ── */
  sectionDivider: {
    height: '1px',
    background: 'linear-gradient(90deg, transparent, var(--border-color-hover), transparent)',
    border: 'none',
    margin: '4px 0',
  },

  /* ── Success Banner ── */
  successBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: 'linear-gradient(135deg, rgba(16,185,129,0.12), rgba(13,148,136,0.08))',
    color: 'var(--color-success)',
    padding: '14px 18px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid rgba(16,185,129,0.25)',
    fontSize: '0.9rem',
    fontWeight: 600,
    animation: 'fadeInScale 0.4s ease-out both',
    boxShadow: '0 0 20px rgba(16,185,129,0.15)',
  },
  successIcon: {
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--color-success), hsl(173,85%,45%))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  /* ── Input Adorned ── */
  inputRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    width: '100%',
  },
  inputLabel: {
    fontSize: '0.82rem',
    fontWeight: 600,
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.6px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  inputWrap: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIconWrap: {
    position: 'absolute',
    left: '14px',
    width: '28px',
    height: '28px',
    borderRadius: 'var(--radius-xs)',
    background: 'rgba(var(--color-primary-rgb), 0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: 'none',
    zIndex: 2,
  },
  inputAdorned: {
    width: '100%',
    padding: '14px 16px 14px 52px',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: 'var(--bg-input)',
    border: '1px solid var(--border-color)',
    outline: 'none',
    fontSize: '0.95rem',
    transition: 'border-color 0.15s, box-shadow 0.15s, transform 0.15s',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)',
  },

  /* ── Threshold Selector ── */
  thresholdGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
  },

  /* ── Save Button ── */
  saveBtn: {
    position: 'relative',
    overflow: 'hidden',
    marginTop: '8px',
    fontWeight: 700,
    letterSpacing: '-0.2px',
    fontSize: '0.95rem',
    transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
  },
  saveBtnRipple: {
    position: 'absolute',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.35)',
    width: '20px',
    height: '20px',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%,-50%) scale(0)',
    animation: 'ripple 0.6s ease-out forwards',
    pointerEvents: 'none',
  },

  /* ── Right Column ── */
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },

  /* ── Alert Simulator Card ── */
  simCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    animation: 'slideInUp 0.7s ease-out 0.25s both',
    position: 'relative',
    overflow: 'hidden',
    borderColor: 'rgba(245,158,11,0.25)',
  },
  simCardGlowBorder: {
    position: 'absolute',
    inset: '-1px',
    borderRadius: 'var(--radius-md)',
    padding: '1px',
    background: 'linear-gradient(135deg, rgba(245,158,11,0.4), rgba(244,63,94,0.2), rgba(245,158,11,0.4))',
    backgroundSize: '200% 200%',
    animation: 'gradientShift 4s ease-in-out infinite',
    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
    WebkitMaskComposite: 'xor',
    maskComposite: 'exclude',
    pointerEvents: 'none',
    zIndex: 0,
  },
  simCardContent: {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  simHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  simIconWrap: {
    width: '44px',
    height: '44px',
    borderRadius: 'var(--radius-sm)',
    background: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(244,63,94,0.15))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    flexShrink: 0,
  },
  simIconPulseRing: {
    position: 'absolute',
    inset: '-4px',
    borderRadius: 'var(--radius-sm)',
    border: '2px solid rgba(245,158,11,0.3)',
    animation: 'pulseRing 2s ease-in-out infinite',
  },
  simTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: 'var(--color-warning)',
    letterSpacing: '-0.3px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  simDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
    letterSpacing: '-0.1px',
  },
  simBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    justifyContent: 'center',
    padding: '14px 24px',
    borderRadius: 'var(--radius-sm)',
    fontWeight: 700,
    fontSize: '0.9rem',
    cursor: 'pointer',
    border: '1px solid rgba(245,158,11,0.35)',
    background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(244,63,94,0.08))',
    color: 'var(--color-warning)',
    transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
    position: 'relative',
    overflow: 'hidden',
    letterSpacing: '-0.1px',
  },
  simBtnDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: 'var(--color-warning)',
    animation: 'pulseGlow 1.5s ease-in-out infinite',
    boxShadow: '0 0 8px rgba(245,158,11,0.6)',
  },

  /* ── Logs Card ── */
  logsCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    flex: 1,
    animation: 'slideInUp 0.7s ease-out 0.4s both',
  },
  logsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logsTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    letterSpacing: '-0.3px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logsTitleIcon: {
    color: 'var(--color-warning)',
  },
  clearBtn: {
    padding: '8px 14px',
    fontSize: '0.78rem',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: 'var(--color-danger)',
    background: 'rgba(var(--color-danger-rgb), 0.08)',
    border: '1px solid rgba(var(--color-danger-rgb), 0.15)',
    borderRadius: 'var(--radius-xs)',
    cursor: 'pointer',
    transition: 'all 0.2s',
    letterSpacing: '0.3px',
    textTransform: 'uppercase',
  },
  logsScroll: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    maxHeight: '320px',
    overflowY: 'auto',
    paddingRight: '4px',
  },

  /* ── Empty State ── */
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 20px',
    gap: '16px',
    animation: 'fadeIn 0.6s ease-out both',
  },
  emptyShieldWrap: {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    background: 'rgba(var(--color-success-rgb), 0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 30px rgba(16,185,129,0.2), 0 0 60px rgba(16,185,129,0.08)',
    animation: 'pulseGlow 4s ease-in-out infinite',
    position: 'relative',
  },
  emptyShieldRing: {
    position: 'absolute',
    inset: '-6px',
    borderRadius: '50%',
    border: '1px solid rgba(var(--color-success-rgb), 0.2)',
    animation: 'pulseRing 3s ease-in-out infinite',
  },
  emptyText: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
    fontStyle: 'italic',
    textAlign: 'center',
    maxWidth: '280px',
    lineHeight: 1.5,
  },

  /* ── Log Entry ── */
  logEntry: (index) => ({
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-sm)',
    padding: '16px',
    display: 'flex',
    gap: '14px',
    animation: `fadeInRight 0.4s ease-out ${index * 0.08}s both`,
    transition: 'border-color 0.2s, box-shadow 0.2s, transform 0.2s',
    position: 'relative',
    overflow: 'hidden',
  }),
  logAccentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '3px',
    background: 'linear-gradient(180deg, var(--color-danger), var(--color-warning))',
    borderRadius: '3px 0 0 3px',
  },
  logContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1,
    marginLeft: '8px',
  },
  logTopRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '3px 10px',
    borderRadius: 'var(--radius-xs)',
    background: 'linear-gradient(135deg, rgba(244,63,94,0.15), rgba(245,158,11,0.12))',
    border: '1px solid rgba(244,63,94,0.2)',
    color: 'var(--color-danger)',
    fontSize: '0.68rem',
    fontWeight: 800,
    letterSpacing: '1.2px',
    textTransform: 'uppercase',
    animation: 'popIn 0.5s ease-out both',
  },
  logTimestamp: {
    fontSize: '0.72rem',
    color: 'var(--text-muted)',
    fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
    letterSpacing: '0.5px',
    fontWeight: 500,
  },
  logMessage: {
    fontSize: '0.85rem',
    color: 'var(--text-primary)',
    lineHeight: 1.5,
    letterSpacing: '-0.1px',
  },
  logStatus: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.72rem',
    color: 'var(--color-success)',
    fontWeight: 700,
    letterSpacing: '0.3px',
    textTransform: 'uppercase',
  },
  logStatusDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: 'var(--color-success)',
    boxShadow: '0 0 6px rgba(16,185,129,0.5)',
    animation: 'pulseGlow 2s ease-in-out infinite',
  },
};

/* ═══════════════════════════════════════════════════
   Threshold Option Component
   ═══════════════════════════════════════════════════ */
function ThresholdOption({ value, label, severity, selected, onSelect }) {
  const severityConfig = {
    high: {
      color: 'var(--color-danger)',
      rgb: 'var(--color-danger-rgb)',
      bg: 'rgba(var(--color-danger-rgb), 0.08)',
      bgActive: 'rgba(var(--color-danger-rgb), 0.18)',
      border: 'rgba(var(--color-danger-rgb), 0.3)',
      icon: <Zap size={14} />,
      label: 'URGENT',
    },
    moderate: {
      color: 'var(--color-warning)',
      rgb: 'var(--color-warning-rgb)',
      bg: 'rgba(var(--color-warning-rgb), 0.08)',
      bgActive: 'rgba(var(--color-warning-rgb), 0.18)',
      border: 'rgba(var(--color-warning-rgb), 0.3)',
      icon: <Activity size={14} />,
      label: 'DEFAULT',
    },
    low: {
      color: 'var(--color-success)',
      rgb: 'var(--color-success-rgb)',
      bg: 'rgba(var(--color-success-rgb), 0.08)',
      bgActive: 'rgba(var(--color-success-rgb), 0.18)',
      border: 'rgba(var(--color-success-rgb), 0.3)',
      icon: <Shield size={14} />,
      label: 'RELAXED',
    },
  };

  const cfg = severityConfig[severity];
  const isActive = selected;

  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
        padding: '14px 10px',
        borderRadius: 'var(--radius-sm)',
        background: isActive ? cfg.bgActive : cfg.bg,
        border: `1.5px solid ${isActive ? cfg.border : 'var(--border-color)'}`,
        color: isActive ? cfg.color : 'var(--text-secondary)',
        cursor: 'pointer',
        transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
        transform: isActive ? 'scale(1.03)' : 'scale(1)',
        boxShadow: isActive ? `0 0 16px rgba(${cfg.rgb.replace('var(','').replace(')','')}, 0.2)` : 'none',
        fontFamily: 'var(--font-sans)',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.borderColor = cfg.border;
          e.currentTarget.style.transform = 'scale(1.02)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.borderColor = 'var(--border-color)';
          e.currentTarget.style.transform = 'scale(1)';
        }
      }}
    >
      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        {cfg.icon}
      </span>
      <span style={{ fontSize: '1.15rem', fontWeight: 800, letterSpacing: '-0.5px' }}>
        {label}
      </span>
      <span style={{
        fontSize: '0.62rem',
        fontWeight: 700,
        letterSpacing: '1px',
        textTransform: 'uppercase',
        opacity: 0.7,
      }}>
        {cfg.label}
      </span>
      {isActive && (
        <span style={{
          position: 'absolute',
          top: '6px',
          right: '6px',
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          background: cfg.color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'popIn 0.3s ease-out both',
        }}>
          <Check size={10} style={{ color: 'var(--text-inverse)' }} />
        </span>
      )}
    </button>
  );
}

/* ═══════════════════════════════════════════════════
   Main Caregiver Component
   ═══════════════════════════════════════════════════ */
export default function Caregiver() {
  const { t } = useTranslation();
  const {
    caregiver,
    saveCaregiverSettings,
    caregiverLogs,
    triggerCaregiverTestAlert,
    clearAlertLogs
  } = useApp();

  const [name, setName] = useState(caregiver.name);
  const [email, setEmail] = useState(caregiver.email);
  const [phone, setPhone] = useState(caregiver.phone);
  const [threshold, setThreshold] = useState(caregiver.threshold);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [showRipple, setShowRipple] = useState(false);
  const [simHovered, setSimHovered] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    saveCaregiverSettings({
      name,
      email,
      phone,
      threshold: parseInt(threshold, 10)
    });
    setShowRipple(true);
    setShowSaveSuccess(true);
    setTimeout(() => setShowRipple(false), 600);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  const handleSimulateAlert = () => {
    const template = t('care_logs_simulated');
    triggerCaregiverTestAlert(template);
  };

  return (
    <div className="main-content" style={styles.page}>
      {/* ── Floating Orbs Background ── */}
      <div style={styles.orbContainer}>
        <div style={styles.orb('300px', '10%', '-5%', 'rgba(245,158,11,0.15)', 0, 18)} />
        <div style={styles.orb('200px', '60%', '75%', 'rgba(244,63,94,0.1)', 2, 22)} />
        <div style={styles.orb('250px', '30%', '60%', 'rgba(13,148,136,0.1)', 4, 20)} />
      </div>

      {/* ── Header ── */}
      <header style={styles.header}>
        <div style={styles.headerTitle}>
          <div style={styles.headerIconWrap}>
            <ShieldAlert size={26} style={{ color: 'var(--text-inverse)' }} />
          </div>
          <div>
            <h1 className="text-gradient-primary" style={{ marginBottom: '2px' }}>
              {t('care_title')}
            </h1>
            <p style={styles.headerSubtitle}>{t('care_subtitle')}</p>
          </div>
        </div>
      </header>

      {/* ── Two Column Grid ── */}
      <div style={styles.gridLayout} className="dashboard-grid">

        {/* ═══ LEFT: Settings Form Card ═══ */}
        <div className="glass-card" style={styles.formCard}>
          <div style={styles.formCardShimmer} />

          <div style={styles.formCardTitle}>
            <Activity size={18} style={styles.formCardTitleIcon} />
            <span>Caregiver Configuration</span>
          </div>

          <hr style={styles.sectionDivider} />

          {/* Success Banner */}
          {showSaveSuccess && (
            <div style={styles.successBanner}>
              <div style={styles.successIcon}>
                <Check size={16} style={{ color: 'var(--text-inverse)' }} />
              </div>
              <span>Settings updated successfully!</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

            {/* Name Input */}
            <div style={styles.inputRow}>
              <label style={styles.inputLabel}>
                <User size={12} style={{ color: 'var(--color-primary)' }} />
                <span>{t('care_name')}</span>
              </label>
              <div style={styles.inputWrap}>
                <div style={styles.inputIconWrap}>
                  <User size={14} style={{ color: 'var(--color-primary)' }} />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  style={styles.inputAdorned}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-primary)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(var(--color-primary-rgb), 0.15)';
                    e.target.style.transform = 'translateY(-1px)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--border-color)';
                    e.target.style.boxShadow = 'none';
                    e.target.style.transform = 'translateY(0)';
                  }}
                />
              </div>
            </div>

            {/* Email Input */}
            <div style={styles.inputRow}>
              <label style={styles.inputLabel}>
                <Mail size={12} style={{ color: 'var(--color-primary)' }} />
                <span>{t('care_email')}</span>
              </label>
              <div style={styles.inputWrap}>
                <div style={styles.inputIconWrap}>
                  <Mail size={14} style={{ color: 'var(--color-primary)' }} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={styles.inputAdorned}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-primary)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(var(--color-primary-rgb), 0.15)';
                    e.target.style.transform = 'translateY(-1px)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--border-color)';
                    e.target.style.boxShadow = 'none';
                    e.target.style.transform = 'translateY(0)';
                  }}
                />
              </div>
            </div>

            {/* Phone Input */}
            <div style={styles.inputRow}>
              <label style={styles.inputLabel}>
                <Phone size={12} style={{ color: 'var(--color-primary)' }} />
                <span>{t('care_phone')}</span>
              </label>
              <div style={styles.inputWrap}>
                <div style={styles.inputIconWrap}>
                  <Phone size={14} style={{ color: 'var(--color-primary)' }} />
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  style={styles.inputAdorned}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-primary)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(var(--color-primary-rgb), 0.15)';
                    e.target.style.transform = 'translateY(-1px)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--border-color)';
                    e.target.style.boxShadow = 'none';
                    e.target.style.transform = 'translateY(0)';
                  }}
                />
              </div>
            </div>

            <hr style={styles.sectionDivider} />

            {/* Threshold Selector */}
            <div style={styles.inputRow}>
              <label style={styles.inputLabel}>
                <Clock size={12} style={{ color: 'var(--color-primary)' }} />
                <span>{t('care_threshold')}</span>
              </label>
              <div style={styles.thresholdGrid}>
                <ThresholdOption
                  value={12}
                  label={`12 ${t('care_hours')}`}
                  severity="high"
                  selected={parseInt(threshold, 10) === 12}
                  onSelect={setThreshold}
                />
                <ThresholdOption
                  value={24}
                  label={`24 ${t('care_hours')}`}
                  severity="moderate"
                  selected={parseInt(threshold, 10) === 24}
                  onSelect={setThreshold}
                />
                <ThresholdOption
                  value={48}
                  label={`48 ${t('care_hours')}`}
                  severity="low"
                  selected={parseInt(threshold, 10) === 48}
                  onSelect={setThreshold}
                />
              </div>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className="btn btn-primary"
              style={styles.saveBtn}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px) scale(1.01)';
                e.currentTarget.style.boxShadow = '0 6px 24px rgba(13,148,136,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'var(--glow-primary)';
              }}
            >
              {showRipple && <span style={styles.saveBtnRipple} />}
              <Check size={18} />
              <span>{t('care_save')}</span>
            </button>
          </form>
        </div>

        {/* ═══ RIGHT: Simulator + Logs ═══ */}
        <div style={styles.rightCol}>

          {/* ── Alert Simulator Card ── */}
          <div className="glass-card" style={styles.simCard}>
            <div style={styles.simCardGlowBorder} />
            <div style={styles.simCardContent}>
              <div style={styles.simHeader}>
                <div style={styles.simIconWrap}>
                  <div style={styles.simIconPulseRing} />
                  <ShieldAlert size={22} style={{ color: 'var(--color-warning)' }} />
                </div>
                <div>
                  <div style={styles.simTitle}>
                    <AlertTriangle size={16} />
                    <span>Alert Simulator</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    Test emergency dispatch system
                  </p>
                </div>
              </div>

              <p style={styles.simDesc}>
                Simulate an emergency dispatch to your caregiver. If the system detects inactivity beyond your set threshold, it fires these notifications instantly.
              </p>

              <button
                onClick={handleSimulateAlert}
                style={{
                  ...styles.simBtn,
                  ...(simHovered ? {
                    background: 'linear-gradient(135deg, rgba(245,158,11,0.25), rgba(244,63,94,0.15))',
                    borderColor: 'rgba(245,158,11,0.5)',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 20px rgba(245,158,11,0.25)',
                  } : {}),
                }}
                onMouseEnter={() => setSimHovered(true)}
                onMouseLeave={() => setSimHovered(false)}
              >
                <div style={styles.simBtnDot} />
                <Send size={16} />
                <span>{t('care_test_btn')}</span>
              </button>
            </div>
          </div>

          {/* ── Alert Logs ── */}
          <div className="glass-card" style={styles.logsCard}>
            <div style={styles.logsHeader}>
              <div style={styles.logsTitle}>
                <Bell size={18} style={styles.logsTitleIcon} />
                <span>{t('care_logs_title')}</span>
                {caregiverLogs.length > 0 && (
                  <span style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-xs)',
                    background: 'rgba(var(--color-warning-rgb), 0.12)',
                    color: 'var(--color-warning)',
                    letterSpacing: '0.5px',
                  }}>
                    {caregiverLogs.length}
                  </span>
                )}
              </div>

              {caregiverLogs.length > 0 && (
                <button
                  onClick={clearAlertLogs}
                  style={styles.clearBtn}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(var(--color-danger-rgb), 0.15)';
                    e.currentTarget.style.borderColor = 'rgba(var(--color-danger-rgb), 0.35)';
                    e.currentTarget.style.boxShadow = '0 0 16px rgba(var(--color-danger-rgb), 0.15)';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(var(--color-danger-rgb), 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(var(--color-danger-rgb), 0.15)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <Trash2 size={12} />
                  <span>Clear</span>
                </button>
              )}
            </div>

            <div style={styles.logsScroll}>
              {caregiverLogs.length === 0 ? (
                /* ── Empty State ── */
                <div style={styles.emptyState}>
                  <div style={styles.emptyShieldWrap}>
                    <div style={styles.emptyShieldRing} />
                    <ShieldCheck size={32} style={{ color: 'var(--color-success)' }} />
                  </div>
                  <p style={styles.emptyText}>
                    {t('care_logs_empty')}
                  </p>
                  <p style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    opacity: 0.6,
                  }}>
                    All systems nominal
                  </p>
                </div>
              ) : (
                /* ── Log Entries ── */
                caregiverLogs.map((log, index) => (
                  <div
                    key={log.id}
                    style={styles.logEntry(index)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(var(--color-warning-rgb), 0.3)';
                      e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.2)';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    {/* Left Gradient Accent Bar */}
                    <div style={styles.logAccentBar} />

                    <div style={styles.logContent}>
                      {/* Top Row: Badge + Timestamp */}
                      <div style={styles.logTopRow}>
                        <span style={styles.logBadge}>
                          <Radio size={8} />
                          EMERGENCY LOG
                        </span>
                        <span style={styles.logTimestamp}>
                          {log.time}
                        </span>
                      </div>

                      {/* Message */}
                      <p style={styles.logMessage}>
                        {log.message}
                      </p>

                      {/* Status */}
                      <div style={styles.logStatus}>
                        <div style={styles.logStatusDot} />
                        <CheckCircle2 size={12} />
                        <span>Sent Successfully</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>

      {/* ── Inline responsive style overrides ── */}
      <style>{`
        @media (min-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
