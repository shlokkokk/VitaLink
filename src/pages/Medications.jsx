import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { useTranslation } from '../context/TranslationContext';
import {
  Pill,
  Plus,
  Clock,
  Trash2,
  Edit3,
  Check,
  X,
  Calendar,
  Shield
} from 'lucide-react';

/* ══════════════════════════════════════════════════════════════
   Scoped Styles — injected once via <style>
   ══════════════════════════════════════════════════════════════ */
const STYLES = `
/* ── page wrapper ── */
.med-page{position:relative;overflow:hidden}

/* floating orbs */
.med-page::before,
.med-page::after{
  content:'';position:absolute;border-radius:50%;pointer-events:none;
  filter:blur(100px);opacity:.35;z-index:0;
}
.med-page::before{
  width:420px;height:420px;top:-120px;right:-80px;
  background:radial-gradient(circle,rgba(13,148,136,.38),transparent 70%);
  animation:floatOrb 18s ease-in-out infinite;
}
.med-page::after{
  width:340px;height:340px;bottom:60px;left:-100px;
  background:radial-gradient(circle,rgba(168,85,247,.28),transparent 70%);
  animation:floatOrb 22s ease-in-out infinite reverse;
}

/* ── header ── */
.med-header{
  display:flex;justify-content:space-between;align-items:center;
  flex-wrap:wrap;gap:16px;position:relative;z-index:1;
  animation:fadeInUp .5s ease-out both;
}
.med-header-info h1{
  font-size:2.25rem;font-weight:800;letter-spacing:-1.2px;line-height:1.1;
}
.med-header-info p{
  color:var(--text-secondary);margin-top:6px;font-size:.95rem;
}
.med-add-btn{
  display:inline-flex;align-items:center;gap:10px;
  padding:13px 26px;border-radius:var(--radius-md);font-weight:700;
  font-size:.95rem;cursor:pointer;border:none;
  background:linear-gradient(135deg,var(--color-primary),var(--color-primary-hover));
  color:var(--text-inverse);box-shadow:var(--glow-primary);
  transition:all var(--transition-smooth);position:relative;overflow:hidden;
}
.med-add-btn:hover{transform:translateY(-2px);box-shadow:0 6px 28px rgba(13,148,136,.45)}
.med-add-btn .plus-icon{
  transition:transform .4s var(--transition-bounce);
}
.med-add-btn:hover .plus-icon{transform:rotate(90deg)}

/* shimmer on button */
.med-add-btn::after{
  content:'';position:absolute;top:0;left:0;right:0;bottom:0;
  background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.18) 50%,transparent 60%);
  background-size:200% 100%;animation:shimmer 3s infinite;pointer-events:none;
}

/* ── card list ── */
.med-list{
  display:flex;flex-direction:column;gap:24px;
  position:relative;z-index:1;
}
.med-grid{
  display:grid;grid-template-columns:1fr;gap:24px;
}

/* ── single medication card ── */
.med-card{
  position:relative;
  background:var(--bg-card);
  backdrop-filter:var(--glass-effect);
  -webkit-backdrop-filter:var(--glass-effect);
  border:1px solid var(--border-color);
  border-radius:var(--radius-md);
  padding:0;
  box-shadow:var(--shadow-md);
  overflow:hidden;
  transition:transform var(--transition-smooth),border-color var(--transition-smooth),box-shadow var(--transition-smooth);
  opacity:0;
  animation:slideInUp .55s ease-out forwards;
}
.med-card:hover{
  border-color:var(--border-color-hover);
  box-shadow:var(--shadow-lg);
  transform:translateY(-4px);
}

/* animated gradient accent bar on left */
.med-card-accent{
  position:absolute;left:0;top:0;bottom:0;width:4px;
  background:linear-gradient(180deg,var(--color-primary),var(--color-success),var(--color-mental));
  background-size:100% 300%;
  animation:gradientShift 4s ease infinite;
  border-radius:4px 0 0 4px;
}

.med-card-body{
  padding:24px 24px 24px 20px;
  margin-left:4px;
  display:flex;flex-direction:column;gap:20px;
}

/* ── card header row ── */
.med-card-header{
  display:flex;justify-content:space-between;align-items:flex-start;gap:12px;
}
.med-card-title-row{
  display:flex;align-items:center;gap:14px;min-width:0;
}

/* rotating gradient pill icon */
.med-icon-wrap{
  width:44px;height:44px;min-width:44px;
  border-radius:12px;
  display:flex;align-items:center;justify-content:center;
  position:relative;
  background:linear-gradient(135deg,rgba(13,148,136,.15),rgba(16,185,129,.12));
  color:var(--color-primary);
  overflow:hidden;
  transition:box-shadow var(--transition-smooth);
}
.med-icon-wrap::before{
  content:'';position:absolute;inset:-2px;
  border-radius:14px;
  background:conic-gradient(from 0deg,var(--color-primary),var(--color-success),var(--color-mental),var(--color-primary));
  opacity:.2;
  animation:spin 6s linear infinite;
  z-index:0;
}
.med-icon-wrap svg{position:relative;z-index:1}
.med-card:hover .med-icon-wrap{
  box-shadow:0 0 16px rgba(var(--color-primary-rgb),.3);
}

.med-name{
  font-size:1.2rem;font-weight:700;letter-spacing:-.3px;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
}
.med-timeslot{
  font-size:.84rem;color:var(--text-secondary);
  display:flex;align-items:center;gap:6px;margin-top:2px;
}
.med-timeslot-text{
  background:linear-gradient(135deg,var(--color-primary),var(--color-success));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  font-weight:600;text-transform:capitalize;
}

/* condition chip */
.med-condition-chip{
  display:inline-flex;align-items:center;gap:5px;
  font-size:.73rem;font-weight:600;letter-spacing:.3px;
  padding:4px 12px;
  background:rgba(var(--color-mental-rgb),.1);
  border:1px solid rgba(var(--color-mental-rgb),.2);
  border-radius:20px;
  color:var(--color-mental);
  transition:all var(--transition-fast);
}
.med-condition-chip:hover{
  background:rgba(var(--color-mental-rgb),.18);
  border-color:rgba(var(--color-mental-rgb),.35);
}

/* ── action buttons ── */
.med-actions{display:flex;gap:6px;flex-shrink:0}
.med-action-btn{
  width:34px;height:34px;
  display:flex;align-items:center;justify-content:center;
  border-radius:var(--radius-sm);
  background:var(--bg-input);
  border:1px solid var(--border-color);
  cursor:pointer;
  color:var(--text-secondary);
  transition:all var(--transition-fast);
}
.med-action-btn:hover{
  background:var(--bg-card-hover);
  border-color:var(--border-color-hover);
  color:var(--text-primary);
  transform:translateY(-1px);
}
.med-action-btn.delete-btn:hover{
  color:var(--color-danger);
  border-color:rgba(var(--color-danger-rgb),.35);
  background:rgba(var(--color-danger-rgb),.08);
  box-shadow:0 0 18px rgba(var(--color-danger-rgb),.25);
}

/* ── 7-day adherence section ── */
.med-history-section{
  border-top:1px solid var(--border-color);
  padding-top:16px;
}
.med-history-label{
  font-size:.82rem;font-weight:600;color:var(--text-secondary);
  display:flex;align-items:center;gap:7px;margin-bottom:14px;
  letter-spacing:.2px;
}

.med-adherence-grid{
  display:flex;justify-content:space-between;
  background:rgba(var(--color-primary-rgb),.04);
  border:1px solid var(--border-color);
  border-radius:var(--radius-sm);
  padding:14px 10px;
  gap:2px;
}

.med-day-col{
  display:flex;flex-direction:column;align-items:center;gap:6px;
  flex:1;
}
.med-day-label{
  font-size:.68rem;font-weight:600;color:var(--text-muted);
  text-transform:uppercase;letter-spacing:.5px;
}
.med-day-num{
  font-size:.7rem;font-weight:700;color:var(--text-secondary);
}

/* adherence dot button */
.med-dot{
  width:32px;height:32px;
  border-radius:50%;border:none;
  display:flex;align-items:center;justify-content:center;
  cursor:pointer;position:relative;
  transition:all .25s cubic-bezier(.34,1.56,.64,1);
  outline:none;
}
.med-dot:active{transform:scale(.88)}

/* empty state dot */
.med-dot.empty{
  background:var(--bg-input);
  border:1.5px solid var(--border-color);
  box-shadow:inset 0 1px 4px rgba(0,0,0,.15);
}
.med-dot.empty:hover{
  border-color:rgba(var(--color-primary-rgb),.4);
  box-shadow:0 0 10px rgba(var(--color-primary-rgb),.15);
  transform:scale(1.12);
}

/* taken state */
.med-dot.taken{
  background:linear-gradient(135deg,var(--color-success),hsl(160,80%,42%));
  color:var(--text-inverse);
  box-shadow:0 0 12px rgba(var(--color-success-rgb),.4),0 2px 8px rgba(var(--color-success-rgb),.2);
  animation:dotBounceIn .4s cubic-bezier(.34,1.56,.64,1) both;
}

/* skipped state */
.med-dot.skipped{
  background:linear-gradient(135deg,var(--color-danger),hsl(350,88%,48%));
  color:var(--text-inverse);
  box-shadow:0 0 12px rgba(var(--color-danger-rgb),.4),0 2px 8px rgba(var(--color-danger-rgb),.2);
  animation:dotShake .45s ease both;
}

@keyframes dotBounceIn{
  0%{transform:scale(0);opacity:0}
  50%{transform:scale(1.25)}
  100%{transform:scale(1);opacity:1}
}
@keyframes dotShake{
  0%,100%{transform:translateX(0)}
  15%{transform:translateX(-4px)}
  30%{transform:translateX(4px)}
  45%{transform:translateX(-3px)}
  60%{transform:translateX(3px)}
  75%{transform:translateX(-1px)}
  90%{transform:translateX(1px)}
}

/* ── empty state ── */
.med-empty{
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:60px 32px;gap:20px;
  background:var(--bg-card);
  backdrop-filter:var(--glass-effect);
  border:1px solid var(--border-color);
  border-radius:var(--radius-md);
  box-shadow:var(--shadow-md);
  animation:fadeInUp .6s ease-out both;
  position:relative;z-index:1;
  text-align:center;
}
.med-empty-icon{
  width:80px;height:80px;
  border-radius:50%;
  background:linear-gradient(135deg,rgba(var(--color-primary-rgb),.12),rgba(var(--color-mental-rgb),.08));
  display:flex;align-items:center;justify-content:center;
  color:var(--color-primary);
  position:relative;
  animation:floatY 3.5s ease-in-out infinite;
}
.med-empty-icon::after{
  content:'';position:absolute;inset:-6px;
  border-radius:50%;
  border:2px dashed rgba(var(--color-primary-rgb),.2);
  animation:spin 12s linear infinite;
}
.med-empty-text{
  color:var(--text-secondary);font-size:1.05rem;max-width:320px;
}
.med-empty-cta{
  display:inline-flex;align-items:center;gap:10px;
  padding:14px 30px;border-radius:var(--radius-md);
  font-weight:700;font-size:.95rem;cursor:pointer;border:none;
  background:linear-gradient(135deg,var(--color-primary),var(--color-success));
  color:var(--text-inverse);
  box-shadow:var(--glow-primary);
  transition:all var(--transition-smooth);position:relative;overflow:hidden;
}
.med-empty-cta:hover{
  transform:translateY(-3px) scale(1.03);
  box-shadow:0 6px 32px rgba(var(--color-primary-rgb),.4);
}
.med-empty-cta::after{
  content:'';position:absolute;top:0;left:0;right:0;bottom:0;
  background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.2) 50%,transparent 60%);
  background-size:200% 100%;animation:shimmer 2.5s infinite;pointer-events:none;
}

/* ── modal overlay ── */
.med-modal-overlay{
  position:fixed;top:0;left:0;right:0;bottom:0;
  background:rgba(0,0,0,.55);
  backdrop-filter:blur(12px);
  -webkit-backdrop-filter:blur(12px);
  display:flex;align-items:center;justify-content:center;
  z-index:200;padding:16px;
  animation:overlayFadeIn .3s ease-out both;
}
@keyframes overlayFadeIn{
  from{opacity:0}to{opacity:1}
}

.med-modal{
  width:100%;max-width:520px;
  background:var(--bg-card);
  backdrop-filter:var(--glass-effect);
  -webkit-backdrop-filter:var(--glass-effect);
  border:1px solid var(--border-color);
  border-radius:var(--radius-lg);
  padding:32px;
  box-shadow:var(--shadow-lg),0 0 80px rgba(var(--color-primary-rgb),.08);
  display:flex;flex-direction:column;gap:24px;
  animation:modalScaleIn .4s cubic-bezier(.34,1.56,.64,1) both;
}
@keyframes modalScaleIn{
  from{opacity:0;transform:scale(.95) translateY(12px)}
  to{opacity:1;transform:scale(1) translateY(0)}
}

.med-modal-title{
  display:flex;align-items:center;gap:12px;
  font-size:1.3rem;font-weight:700;letter-spacing:-.3px;
}
.med-modal-title-icon{
  width:40px;height:40px;border-radius:12px;
  background:linear-gradient(135deg,rgba(var(--color-primary-rgb),.15),rgba(var(--color-success-rgb),.1));
  display:flex;align-items:center;justify-content:center;
  color:var(--color-primary);
}

.med-modal-form{display:flex;flex-direction:column;gap:18px}
.med-modal-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}

/* gradient focus border on inputs */
.med-input-wrap{position:relative}
.med-input-wrap .input-control{
  position:relative;z-index:1;
  background:var(--bg-input);
}
.med-input-wrap::after{
  content:'';position:absolute;inset:-1.5px;
  border-radius:calc(var(--radius-sm) + 1.5px);
  background:linear-gradient(135deg,var(--color-primary),var(--color-success),var(--color-mental));
  opacity:0;transition:opacity .3s ease;z-index:0;
  pointer-events:none;
}
.med-input-wrap:focus-within::after{opacity:1}
.med-input-wrap:focus-within .input-control{
  border-color:transparent;
  box-shadow:none;
}

.med-form-label{
  font-size:.84rem;font-weight:600;color:var(--text-secondary);
  letter-spacing:.2px;
}

/* animated save button */
.med-save-btn{
  flex:1;padding:13px 24px;border-radius:var(--radius-md);
  font-weight:700;font-size:.95rem;cursor:pointer;border:none;
  background:linear-gradient(135deg,var(--color-primary),var(--color-primary-hover),var(--color-success));
  background-size:200% 200%;animation:gradientShift 3s ease infinite;
  color:var(--text-inverse);
  box-shadow:var(--glow-primary);
  transition:all var(--transition-smooth);
}
.med-save-btn:hover{
  transform:translateY(-2px);
  box-shadow:0 6px 28px rgba(var(--color-primary-rgb),.45);
}
.med-cancel-btn{
  padding:13px 24px;border-radius:var(--radius-md);
  font-weight:600;font-size:.95rem;cursor:pointer;
  background:var(--bg-input);border:1px solid var(--border-color);
  color:var(--text-primary);
  transition:all var(--transition-fast);
}
.med-cancel-btn:hover{
  background:var(--bg-card-hover);border-color:var(--border-color-hover);
}

/* ── responsive ── */
@media(max-width:600px){
  .med-header{flex-direction:column;align-items:flex-start}
  .med-modal-row{grid-template-columns:1fr}
  .med-modal{padding:24px}
  .med-dot{width:28px;height:28px}
}
`;

let stylesInjected = false;
function injectStyles() {
  if (stylesInjected) return;
  stylesInjected = true;
  const tag = document.createElement('style');
  tag.setAttribute('data-med-styles', '');
  tag.textContent = STYLES;
  document.head.appendChild(tag);
}

/* ══════════════════════════════════════════════════════════════
   Component
   ══════════════════════════════════════════════════════════════ */
export default function Medications() {
  injectStyles();

  const { t } = useTranslation();
  const {
    medications,
    addMedication,
    editMedication,
    deleteMedication,
    toggleMedicationStatus
  } = useApp();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingMed, setEditingMed] = useState(null);

  // Form fields
  const [name, setName] = useState('');
  const [dose, setDose] = useState('');
  const [frequency, setFrequency] = useState('daily');
  const [timeslot, setTimeslot] = useState('morning');
  const [condition, setCondition] = useState('');

  // 7-day window
  const last7Days = useMemo(() => {
    const days = [];
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push({
        dateStr: d.toISOString().split('T')[0],
        dayLabel: weekdays[d.getDay()],
        dayNum: d.getDate()
      });
    }
    return days;
  }, []);

  const openAddModal = () => {
    setEditingMed(null);
    setName('');
    setDose('');
    setFrequency('daily');
    setTimeslot('morning');
    setCondition('');
    setIsFormOpen(true);
  };

  const openEditModal = (med) => {
    setEditingMed(med);
    setName(med.name);
    setDose(med.dose);
    setFrequency(med.frequency);
    setTimeslot(med.timeslot);
    setCondition(med.condition);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!name || !dose) return;

    const medData = { name, dose, frequency, timeslot, condition };

    if (editingMed) {
      editMedication({ ...editingMed, ...medData });
    } else {
      addMedication(medData);
    }

    setIsFormOpen(false);
  };

  /* ── render ── */
  return (
    <div className="main-content med-page">
      {/* Header */}
      <header className="med-header">
        <div className="med-header-info">
          <h1 className="text-gradient-primary">{t('meds_manager')}</h1>
          <p>{t('meds_checklist')}</p>
        </div>
        <button className="med-add-btn" onClick={openAddModal}>
          <Plus size={18} className="plus-icon" />
          <span>{t('meds_add')}</span>
        </button>
      </header>

      {/* Card List */}
      <div className="med-list">
        {medications.length === 0 ? (
          /* ── Empty State ── */
          <div className="med-empty">
            <div className="med-empty-icon">
              <Pill size={36} />
            </div>
            <p className="med-empty-text">{t('no_meds')}</p>
            <button className="med-empty-cta" onClick={openAddModal}>
              <Plus size={18} />
              <span>{t('meds_add')}</span>
            </button>
          </div>
        ) : (
          /* ── Medication Cards ── */
          <div className="med-grid">
            {medications.map((med, idx) => (
              <div
                key={med.id}
                className="med-card"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Animated gradient accent bar */}
                <div className="med-card-accent" />

                <div className="med-card-body">
                  {/* Title row */}
                  <div className="med-card-header">
                    <div className="med-card-title-row">
                      <div className="med-icon-wrap">
                        <Pill size={20} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div className="med-name">{med.name}</div>
                        <div className="med-timeslot">
                          <Clock size={12} style={{ flexShrink: 0 }} />
                          <span className="med-timeslot-text">
                            {med.dose} &bull; {t(`meds_time_${med.timeslot}`)}
                          </span>
                          <span style={{ color: 'var(--text-muted)', fontSize: '.78rem' }}>
                            ({t(`meds_freq_${med.frequency}`)})
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="med-actions">
                      <button
                        className="med-action-btn"
                        onClick={() => openEditModal(med)}
                        title={t('btn_edit')}
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        className="med-action-btn delete-btn"
                        onClick={() => deleteMedication(med.id)}
                        title={t('btn_delete')}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Condition tag */}
                  {med.condition && (
                    <div>
                      <span className="med-condition-chip">
                        <Shield size={10} />
                        {med.condition}
                      </span>
                    </div>
                  )}

                  {/* 7-Day Adherence Grid */}
                  <div className="med-history-section">
                    <div className="med-history-label">
                      <Calendar size={14} />
                      <span>{t('meds_history')}</span>
                    </div>

                    <div className="med-adherence-grid">
                      {last7Days.map((day) => {
                        const status = med.history[day.dateStr];
                        const isTaken = status === 'taken';
                        const isSkipped = status === 'skipped';

                        let dotClass = 'med-dot empty';
                        let dotContent = null;

                        if (isTaken) {
                          dotClass = 'med-dot taken';
                          dotContent = <Check size={14} strokeWidth={3} />;
                        } else if (isSkipped) {
                          dotClass = 'med-dot skipped';
                          dotContent = <X size={14} strokeWidth={3} />;
                        }

                        return (
                          <div className="med-day-col" key={day.dateStr}>
                            <span className="med-day-label">{day.dayLabel}</span>
                            <button
                              className={dotClass}
                              key={`${day.dateStr}-${status || 'none'}`}
                              onClick={() =>
                                toggleMedicationStatus(med.id, day.dateStr, 'taken')
                              }
                              title={
                                isTaken
                                  ? t('meds_taken_badge')
                                  : isSkipped
                                  ? t('meds_skipped_badge')
                                  : t('meds_mark_taken')
                              }
                            >
                              {dotContent}
                            </button>
                            <span className="med-day-num">{day.dayNum}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Add / Edit Modal ── */}
      {isFormOpen && (
        <div
          className="med-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsFormOpen(false);
          }}
        >
          <div className="med-modal">
            <div className="med-modal-title">
              <div className="med-modal-title-icon">
                <Pill size={20} />
              </div>
              <span>{editingMed ? t('meds_edit') : t('meds_add')}</span>
            </div>

            <form className="med-modal-form" onSubmit={handleFormSubmit}>
              {/* Name */}
              <div className="input-group">
                <label className="med-form-label">{t('meds_name')}</label>
                <div className="med-input-wrap">
                  <input
                    type="text"
                    className="input-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('meds_name_placeholder')}
                    required
                  />
                </div>
              </div>

              {/* Dose */}
              <div className="input-group">
                <label className="med-form-label">{t('meds_dose')}</label>
                <div className="med-input-wrap">
                  <input
                    type="text"
                    className="input-control"
                    value={dose}
                    onChange={(e) => setDose(e.target.value)}
                    placeholder={t('meds_dose_placeholder')}
                    required
                  />
                </div>
              </div>

              {/* Frequency + Timeslot */}
              <div className="med-modal-row">
                <div className="input-group">
                  <label className="med-form-label">{t('meds_freq')}</label>
                  <div className="med-input-wrap">
                    <select
                      className="input-control"
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value)}
                      style={{ cursor: 'pointer' }}
                    >
                      <option value="daily">{t('meds_freq_daily')}</option>
                      <option value="weekly">{t('meds_freq_weekly')}</option>
                    </select>
                  </div>
                </div>

                <div className="input-group">
                  <label className="med-form-label">{t('meds_time')}</label>
                  <div className="med-input-wrap">
                    <select
                      className="input-control"
                      value={timeslot}
                      onChange={(e) => setTimeslot(e.target.value)}
                      style={{ cursor: 'pointer' }}
                    >
                      <option value="morning">{t('meds_time_morning')}</option>
                      <option value="afternoon">{t('meds_time_afternoon')}</option>
                      <option value="evening">{t('meds_time_evening')}</option>
                      <option value="night">{t('meds_time_night')}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Condition */}
              <div className="input-group">
                <label className="med-form-label">{t('meds_cond')}</label>
                <div className="med-input-wrap">
                  <input
                    type="text"
                    className="input-control"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    placeholder={t('meds_cond_placeholder')}
                  />
                </div>
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '4px' }}>
                <button type="submit" className="med-save-btn">
                  {t('btn_save')}
                </button>
                <button
                  type="button"
                  className="med-cancel-btn"
                  onClick={() => setIsFormOpen(false)}
                >
                  {t('btn_cancel')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
