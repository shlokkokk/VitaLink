import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from '../context/TranslationContext';
import VitaLinkLogo from '../components/VitaLinkLogo';
import {
  MessageSquare,
  Activity,
  ShieldAlert,
  ArrowRight,
  Heart,
  ChevronRight,
  CheckCircle2,
  Bell,
  Sparkles,
  Globe,
  Target,
  Zap,
  Shield,
  Users
} from 'lucide-react';
import '../styles/landing.css';

/* ───────── Floating Orb Background ───────── */
function FloatingOrbs() {
  return (
    <div className="landing-orbs-container" aria-hidden="true">
      <div className="landing-orb orb-1" />
      <div className="landing-orb orb-2" />
      <div className="landing-orb orb-3" />
      <div className="landing-orb orb-4" />
      <div className="landing-orb orb-5" />
    </div>
  );
}

/* ───────── Animated SVG Ring Decoration ───────── */
function PulsingRing({ size = 200, className = '' }) {
  const id = React.useId();
  const sweepTailId = `radar-sweep-tail-${id}`;
  const ringGradId = `radar-ring-grad-${id}`;

  return (
    <svg
      className={`landing-pulsing-ring ${className}`}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {/* Sweep tail gradient */}
        <linearGradient id={sweepTailId} x1="100" y1="10" x2="163.6" y2="36.4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </linearGradient>

        {/* Ring stroke gradient */}
        <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-primary)" />
          <stop offset="100%" stopColor="var(--color-success)" />
        </linearGradient>
      </defs>

      {/* Outer Scope Border */}
      <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="0.8" opacity="0.12" />

      {/* Measurement Ticks Ring */}
      <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1" strokeDasharray="1 5" opacity="0.22" />

      {/* Concentric Grid Circles */}
      <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="0.5" opacity="0.08" />
      <circle cx="100" cy="100" r="45" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.12" />
      <circle cx="100" cy="100" r="20" stroke="currentColor" strokeWidth="0.5" opacity="0.06" />

      {/* Crosshair Lines */}
      <line x1="10" y1="100" x2="190" y2="100" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.12" />
      <line x1="100" y1="10" x2="100" y2="190" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.12" />

      {/* Center diagnostic core */}
      <circle cx="100" cy="100" r="3" fill="var(--color-primary)" opacity="0.8" />
      <circle cx="100" cy="100" r="3" stroke="var(--color-primary)" strokeWidth="0.5" opacity="0.4" fill="none">
        <animate attributeName="r" values="3;8;3" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="3s" repeatCount="indefinite" />
      </circle>

      {/* Pulsing telemetry emission circle */}
      <circle cx="100" cy="100" r="90" stroke={`url(#${ringGradId})`} strokeWidth="0.8" fill="none" opacity="0.25">
        <animate attributeName="r" values="55;92;55" dur="6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.25;0.05;0.25" dur="6s" repeatCount="indefinite" />
      </circle>

      {/* Rotating sweep generator */}
      <g style={{ transformOrigin: '100px 100px', animation: 'spin 6s linear infinite' }}>
        {/* Sweep line */}
        <line x1="100" y1="100" x2="100" y2="10" stroke="var(--color-primary)" strokeWidth="1.2" opacity="0.75" />
        {/* Sweep tail wedge */}
        <path d="M 100 100 L 100 10 A 90 90 0 0 1 163.6 36.4 Z" fill={`url(#${sweepTailId})`} />
      </g>

      {/* Telemetry Monospace Text */}
      <text x="100" y="58" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="currentColor" opacity="0.22" letterSpacing="0.5">V_LNK // DIAG_03</text>
      <text x="38" y="103" fontSize="5" fontFamily="monospace" fill="currentColor" opacity="0.18">SYS_SWP</text>
      <text x="135" y="152" fontSize="5" fontFamily="monospace" fill="currentColor" opacity="0.22">SDG_3_OK</text>

      {/* Diagnostic Target Blips */}
      {/* Target A (Bottom Right) */}
      <circle cx="142" cy="142" r="3.5" fill="var(--color-primary)" opacity="0.8" />
      <circle cx="142" cy="142" r="3.5" stroke="var(--color-primary)" strokeWidth="0.5" fill="none" opacity="0.5">
        <animate attributeName="r" values="3.5;10;3.5" dur="3.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0;0.5" dur="3.5s" repeatCount="indefinite" />
      </circle>

      {/* Target B (Top Left) */}
      <circle cx="47" cy="47" r="3" fill="var(--color-success)" opacity="0.85" />
      <circle cx="47" cy="47" r="3" stroke="var(--color-success)" strokeWidth="0.5" fill="none" opacity="0.4">
        <animate attributeName="r" values="3;9;3" dur="2.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite" />
      </circle>

      {/* Target C (Bottom Left) */}
      <circle cx="78" cy="138" r="2.5" fill="var(--color-mental)" opacity="0.75" />
    </svg>
  );
}

/* ───────── Typing Indicator ───────── */
function TypingIndicator() {
  return (
    <div className="landing-typing-indicator">
      <span className="landing-typing-dot" />
      <span className="landing-typing-dot" />
      <span className="landing-typing-dot" />
    </div>
  );
}

/* ───────── Feature Card ───────── */
function FeatureCard({ icon: Icon, title, description, colorClass, index }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 800 + index * 200);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div
      ref={ref}
      className={`feature-showcase-card ${isVisible ? 'feature-visible' : ''}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className={`feature-icon-wrapper ${colorClass}`}>
        <div className="feature-icon-gradient-ring" />
        <Icon size={24} />
      </div>
      <h3>{title}</h3>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
        {description}
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════
   LANDING PAGE
   ═══════════════════════════════════════════ */
export default function Landing({ setCurrentPage }) {
  const { t } = useTranslation();
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const timer = requestAnimationFrame(() => setHeroReady(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  return (
    <div className="landing-container">
      {/* Gradient mesh background */}
      <div className="landing-hero-bg" />
      <FloatingOrbs />

      {/* Decorative SVG rings */}
      <PulsingRing size={280} className="ring-pos-1" />
      <PulsingRing size={180} className="ring-pos-2" />

      {/* ── HEADER ── */}
      <header className="landing-header">
        <div className="landing-header-brand">
          <div className="brand-logo-glow">
            <VitaLinkLogo size={22} />
          </div>
          <span className="brand-name">{t('app_title')}</span>
        </div>
        <button
          className="btn btn-secondary landing-header-cta"
          onClick={() => setCurrentPage('dashboard')}
        >
          <span>{t('landing_enter')}</span>
          <ChevronRight size={16} />
        </button>
      </header>

      {/* ── HERO SECTION ── */}
      <section className="landing-hero">
        {/* SDG Badge */}
        <div className={`landing-badge ${heroReady ? 'badge-enter' : ''}`}>
          <Heart size={14} fill="currentColor" />
          <span>SDG 3 Health Ally</span>
          <Sparkles size={12} style={{ opacity: 0.7 }} />
        </div>

        {/* Headline */}
        <h1 className={`landing-hero-headline ${heroReady ? 'headline-enter' : ''}`}>
          <span className="text-gradient-primary">{t('landing_headline')}</span>
        </h1>

        {/* Subheadline */}
        <p className={`landing-hero-sub ${heroReady ? 'sub-enter' : ''}`}>
          {t('landing_subheadline')}
        </p>

        {/* CTA Buttons */}
        <div className={`landing-cta-container ${heroReady ? 'cta-enter' : ''}`}>
          <button
            className="btn btn-primary landing-primary-cta"
            onClick={() => setCurrentPage('dashboard')}
          >
            <span>{t('landing_enter')}</span>
            <ArrowRight size={18} />
          </button>
          <button
            className="btn btn-secondary landing-secondary-cta"
            onClick={() => {
              const el = document.querySelector('.landing-features-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Learn More</span>
            <Zap size={16} />
          </button>
        </div>

        {/* ── APP MOCKUP ── */}
        <div className={`app-mockup-wrapper ${heroReady ? 'mockup-enter' : ''}`}>
          {/* Glow behind the mockup */}
          <div className="mockup-glow" aria-hidden="true" />

          <div className="app-mockup-header">
            <div className="mockup-dots-group">
              <div className="mockup-dot red" />
              <div className="mockup-dot yellow" />
              <div className="mockup-dot green" />
            </div>
            <div className="mockup-url-bar">
              <Globe size={12} style={{ opacity: 0.5 }} />
              <span>vitalink-companion.org/app</span>
            </div>
            <div className="mockup-header-spacer" />
          </div>

          <div className="app-mockup-content">
            {/* Grid pattern overlay */}
            <div className="mockup-grid-pattern" aria-hidden="true" />

            {/* Floating card 1 — Medication Taken */}
            <div className="floating-card c1">
              <div className="floating-card-icon fc-icon-success">
                <CheckCircle2 size={20} />
              </div>
              <div className="floating-card-text">
                <h4>Metformin 500mg</h4>
                <p>Morning dose taken at 8:15 AM</p>
              </div>
            </div>

            {/* Floating card 2 — Caregiver Shield */}
            <div className="floating-card c2">
              <div className="floating-card-icon fc-icon-warning">
                <Bell size={20} />
              </div>
              <div className="floating-card-text">
                <h4>Caregiver Shield Active</h4>
                <p>Dr. Vance will be notified if inactive</p>
              </div>
            </div>

            {/* Central AI Chat Preview */}
            <div className="floating-card c3">
              <div className="fc3-header">
                <div className="brand-logo-glow fc3-logo">
                  <VitaLinkLogo size={20} />
                </div>
                <h4 className="fc3-title">Your Health Companion</h4>
              </div>
              <p className="fc3-message">
                &ldquo;Good morning! Just a gentle check-in &mdash; did you take your metformin this morning? You&rsquo;re on a 5-day streak. Let&rsquo;s keep it going!&rdquo;
              </p>
              <TypingIndicator />
              <div className="fc3-actions">
                <span className="fc3-chip fc3-chip-primary">
                  <CheckCircle2 size={12} />
                  Yes, Taken
                </span>
                <span className="fc3-chip fc3-chip-ghost">
                  Not yet
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section className="landing-features-section">
        <div className="landing-features-grid">
          <FeatureCard
            icon={MessageSquare}
            title={t('landing_feat1_title')}
            description={t('landing_feat1_desc')}
            colorClass="teal"
            index={0}
          />
          <FeatureCard
            icon={Activity}
            title={t('landing_feat2_title')}
            description={t('landing_feat2_desc')}
            colorClass="purple"
            index={1}
          />
          <FeatureCard
            icon={ShieldAlert}
            title={t('landing_feat3_title')}
            description={t('landing_feat3_desc')}
            colorClass="orange"
            index={2}
          />
        </div>

        {/* ── SDG Alignment ── */}
        <div className="sdg-alignment-card">
          <div className="sdg-alignment-header">
            <div className="sdg-icon-decoration">
              <Target size={28} />
            </div>
            <div>
              <h2 className="text-gradient-primary">{t('landing_sdg_title')}</h2>
              <p className="sdg-alignment-desc">{t('landing_sdg_desc')}</p>
            </div>
          </div>

          <div className="sdg-grid">
            <div className="sdg-item">
              <div className="sdg-accent-bar accent-teal" />
              <div className="sdg-item-header">
                <div className="sdg-item-icon sdg-icon-teal">
                  <Shield size={18} />
                </div>
                <div className="sdg-target-num">Target 3.4 &mdash; Reduce Premature Mortality</div>
              </div>
              <p className="sdg-item-desc">
                Improving compliance with chronic prescription regimens (Metformin, Amlodipine) prevents lethal complications like diabetic ketoacidosis, heart failure, and stroke.
              </p>
            </div>

            <div className="sdg-item">
              <div className="sdg-accent-bar accent-emerald" />
              <div className="sdg-item-header">
                <div className="sdg-item-icon sdg-icon-emerald">
                  <Users size={18} />
                </div>
                <div className="sdg-target-num">Target 3.8 &mdash; Universal Health Coverage &amp; Tech Access</div>
              </div>
              <p className="sdg-item-desc">
                Providing a lightweight, zero-cost, multilingual web application that works on low-cost devices ensures that digital medicine support reaches rural and lower-income families.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div className="landing-footer-brand">
            <div className="brand-logo-glow" style={{ width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <VitaLinkLogo size={16} />
            </div>
            <span className="landing-footer-name">VitaLink</span>
          </div>
          <p className="landing-footer-copy">
            <Heart size={12} fill="currentColor" style={{ color: 'var(--color-danger)', verticalAlign: 'middle' }} />
            {' '}
            &copy; 2026 VitaLink. Built for SDG Target 3 (Good Health &amp; Well-Being).
          </p>
        </div>
      </footer>
    </div>
  );
}
