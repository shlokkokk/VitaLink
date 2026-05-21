import { useState, useRef, useEffect, useCallback } from 'react';
import { useTranslation } from '../context/TranslationContext';
import { useApp } from '../context/AppContext';
import VitaLinkLogo from './VitaLinkLogo';
import {
  LayoutDashboard,
  Pill,
  MessageSquare,
  Activity,
  ShieldAlert,
  FileText,
  Smile,
  Sun,
  Moon,
  Globe,
  Home,
  MoreHorizontal,
  X,
  ChevronDown,
  Check
} from 'lucide-react';

/* ─── inline styles (keeps component self-contained) ─── */
const css = `
/* ════════════════════════════════════════════════
   NAVIGATION — Premium glassmorphism sidebar + mobile nav
   ════════════════════════════════════════════════ */

/* ─── Keyframe Animations ─── */
@keyframes nav-logo-rotate {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes nav-logo-ring-pulse {
  0%, 100% { transform: scale(1); opacity: 0.4; }
  50%      { transform: scale(1.25); opacity: 0; }
}

@keyframes nav-active-gradient {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes nav-glow-dot {
  0%, 100% { box-shadow: 0 0 4px 1px rgba(var(--color-primary-rgb), 0.6); }
  50%      { box-shadow: 0 0 8px 3px rgba(var(--color-primary-rgb), 0.9); }
}

@keyframes nav-drawer-up {
  from { transform: translateY(100%); opacity: 0; }
  to   { transform: translateY(0); opacity: 1; }
}

@keyframes nav-drawer-down {
  from { transform: translateY(0); opacity: 1; }
  to   { transform: translateY(100%); opacity: 0; }
}

@keyframes nav-fade-in {
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes nav-icon-bounce {
  0%   { transform: scale(1); }
  40%  { transform: scale(0.85); }
  70%  { transform: scale(1.08); }
  100% { transform: scale(1); }
}

@keyframes nav-theme-rotate-in {
  from { transform: rotate(-90deg) scale(0); opacity: 0; }
  to   { transform: rotate(0deg) scale(1); opacity: 1; }
}

@keyframes nav-orb-float {
  0%, 100% { transform: translate(0, 0); }
  33%      { transform: translate(6px, -8px); }
  66%      { transform: translate(-4px, 4px); }
}

/* ─── Desktop Sidebar ─── */
.sidebar {
  position: fixed;
  left: 0; top: 0; bottom: 0;
  width: var(--sidebar-width);
  background:
    linear-gradient(175deg,
      rgba(var(--color-primary-rgb), 0.03) 0%,
      transparent 40%,
      rgba(var(--color-mental-rgb), 0.02) 100%),
    var(--bg-secondary);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  gap: 8px;
  z-index: 100;
  transition: transform var(--transition-smooth), border-color var(--transition-smooth);
  overflow: hidden;
}

/* subtle floating orbs for depth */
.sidebar::before,
.sidebar::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(40px);
  opacity: 0.35;
}
.sidebar::before {
  width: 120px; height: 120px;
  top: 60px; left: -30px;
  background: rgba(var(--color-primary-rgb), 0.12);
  animation: nav-orb-float 12s ease-in-out infinite;
}
.sidebar::after {
  width: 90px; height: 90px;
  bottom: 80px; right: -20px;
  background: rgba(var(--color-mental-rgb), 0.10);
  animation: nav-orb-float 15s ease-in-out infinite reverse;
}

/* ─── Brand Section ─── */
.brand-section {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 12px 16px;
  position: relative;
  z-index: 1;
}

.brand-logo-glow {
  width: 40px; height: 40px;
  border-radius: 12px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  backdrop-filter: var(--glass-effect);
  -webkit-backdrop-filter: var(--glass-effect);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  cursor: pointer;
  transition: transform var(--transition-bounce), box-shadow var(--transition-smooth), border-color var(--transition-smooth), background-color var(--transition-smooth);
  box-shadow: 
    0 4px 12px rgba(0, 0, 0, 0.15),
    inset 0 1px 1px rgba(255, 255, 255, 0.08),
    0 0 12px rgba(var(--color-primary-rgb), 0.15);
}

.brand-logo-glow::after {
  content: '';
  position: absolute;
  inset: -3px;
  border-radius: 14px;
  border: 1.5px solid rgba(var(--color-primary-rgb), 0.3);
  animation: nav-logo-ring-pulse 3s ease-in-out infinite;
  pointer-events: none;
}

.brand-logo-glow:hover {
  transform: scale(1.08) rotate(-3deg);
  border-color: rgba(var(--color-primary-rgb), 0.45);
  box-shadow: 
    0 6px 20px rgba(0, 0, 0, 0.22),
    inset 0 1px 1.5px rgba(255, 255, 255, 0.12),
    0 0 20px rgba(var(--color-primary-rgb), 0.35);
}

.brand-name {
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.5px;
  cursor: pointer;
  background: linear-gradient(135deg, var(--text-primary) 40%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  transition: opacity var(--transition-fast);
}

.brand-name:hover { opacity: 0.85; }

/* ─── Nav Links Container ─── */
.nav-links {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  padding: 4px 0;
  position: relative;
  z-index: 1;
}

/* ─── Separator ─── */
.nav-separator {
  height: 1px;
  margin: 8px 16px;
  background: linear-gradient(90deg,
    transparent,
    var(--border-color) 30%,
    var(--border-color) 70%,
    transparent);
}

/* ─── Nav Item (Desktop) ─── */
.nav-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 11px 16px;
  border-radius: var(--radius-sm);
  font-weight: 500;
  font-size: 0.92rem;
  color: var(--text-secondary);
  position: relative;
  cursor: pointer;
  transition:
    background-color var(--transition-fast),
    color var(--transition-fast),
    transform var(--transition-fast);
  border: 1px solid transparent;
  overflow: hidden;
}

/* hover background reveal */
.nav-item::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--bg-card-hover);
  opacity: 0;
  transition: opacity var(--transition-fast);
  pointer-events: none;
}

.nav-item:hover::before { opacity: 1; }
.nav-item:hover {
  color: var(--text-primary);
  transform: translateX(3px);
}

.nav-item:hover .nav-item-icon {
  color: var(--color-primary);
}

.nav-item-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px; height: 22px;
  flex-shrink: 0;
  transition: color var(--transition-fast), filter var(--transition-fast);
  position: relative;
  z-index: 1;
}

.nav-item span {
  position: relative;
  z-index: 1;
}

/* ─── Active Nav Item ─── */
.nav-item.active {
  color: var(--color-primary);
  border-color: transparent;
  background: transparent;
}

/* animated gradient bg */
.nav-item.active::before {
  opacity: 1;
  background: linear-gradient(135deg,
    rgba(var(--color-primary-rgb), 0.12),
    rgba(var(--color-primary-rgb), 0.06),
    rgba(var(--color-mental-rgb), 0.04),
    rgba(var(--color-primary-rgb), 0.12));
  background-size: 300% 300%;
  animation: nav-active-gradient 4s ease infinite;
}

/* glowing left border accent */
.nav-item.active::after {
  content: '';
  position: absolute;
  left: 0; top: 15%; bottom: 15%;
  width: 3px;
  border-radius: 0 3px 3px 0;
  background: linear-gradient(180deg, var(--color-primary), var(--color-success));
  box-shadow:
    0 0 8px rgba(var(--color-primary-rgb), 0.5),
    0 0 16px rgba(var(--color-primary-rgb), 0.2);
}

.nav-item.active .nav-item-icon {
  color: var(--color-primary);
  filter: drop-shadow(0 0 6px rgba(var(--color-primary-rgb), 0.5));
}

.nav-item.active:hover {
  transform: translateX(0);
}

/* ─── Nav Footer ─── */
.nav-footer {
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-top: 1px solid var(--border-color);
  padding-top: 16px;
  position: relative;
  z-index: 1;
}

/* ─── Language Selector ─── */
.nav-lang-selector {
  position: relative;
}

.nav-lang-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  width: 100%;
  border-radius: var(--radius-sm);
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.nav-lang-trigger:hover {
  border-color: var(--border-color-hover);
  background: var(--bg-card-hover);
  color: var(--text-primary);
}

.nav-lang-trigger .nav-lang-chevron {
  margin-left: auto;
  transition: transform var(--transition-fast);
}

.nav-lang-trigger.open .nav-lang-chevron {
  transform: rotate(180deg);
}

.nav-lang-dropdown {
  position: absolute;
  bottom: calc(100% + 6px);
  left: 0; right: 0;
  background: var(--bg-card);
  backdrop-filter: var(--glass-effect);
  -webkit-backdrop-filter: var(--glass-effect);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  padding: 4px;
  box-shadow: var(--shadow-lg);
  z-index: 200;
  animation: nav-fade-in 0.2s ease-out;
}

.nav-lang-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 12px;
  border-radius: var(--radius-xs);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.nav-lang-option:hover {
  background: rgba(var(--color-primary-rgb), 0.08);
  color: var(--text-primary);
}

.nav-lang-option.selected {
  color: var(--color-primary);
  background: rgba(var(--color-primary-rgb), 0.1);
}

/* ─── Theme Toggle (Pill) ─── */
.nav-theme-toggle {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px;
  border-radius: 50px;
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  cursor: pointer;
  transition: all var(--transition-smooth);
  position: relative;
  height: 40px;
}

.nav-theme-toggle:hover {
  border-color: var(--border-color-hover);
  box-shadow: 0 0 12px rgba(var(--color-primary-rgb), 0.1);
}

.nav-theme-track {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  position: relative;
}

.nav-theme-thumb {
  position: absolute;
  width: 28px; height: 28px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), var(--color-success));
  box-shadow: 0 0 10px rgba(var(--color-primary-rgb), 0.35);
  transition: left var(--transition-smooth), transform var(--transition-smooth);
  left: 0;
}

.nav-theme-thumb.moon {
  left: calc(100% - 28px);
}

.nav-theme-icons {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 6px;
  position: relative;
  z-index: 1;
  pointer-events: none;
}

.nav-theme-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px; height: 20px;
  transition: all var(--transition-smooth);
}

.nav-theme-icon.active-icon {
  color: var(--text-inverse);
}

.nav-theme-icon.inactive-icon {
  color: var(--text-muted);
}

.nav-theme-icon svg {
  animation: nav-theme-rotate-in 0.4s ease-out;
}

.nav-theme-label {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-secondary);
  margin-left: 4px;
  white-space: nowrap;
  transition: color var(--transition-fast);
}

/* ─── Home / Landing link in footer ─── */
.nav-home-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-muted);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.nav-home-link:hover {
  background: var(--bg-card-hover);
  color: var(--text-secondary);
}

/* ════════════════════════════════════════════════
   MOBILE NAVIGATION
   ════════════════════════════════════════════════ */

.mobile-nav {
  position: fixed;
  bottom: 0; left: 0; right: 0;
  height: 72px;
  background: var(--bg-card);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 100;
  padding: 0 8px;
  padding-bottom: env(safe-area-inset-bottom, 0);
}

.mobile-nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: var(--text-muted);
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  position: relative;
  transition:
    color var(--transition-fast),
    transform var(--transition-fast);
  -webkit-tap-highlight-color: transparent;
}

.mobile-nav-item:active {
  animation: nav-icon-bounce 0.35s ease;
}

.mobile-nav-item .mobile-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--transition-fast), color var(--transition-fast);
}

.mobile-nav-item:active .mobile-icon {
  transform: scale(0.88);
}

.mobile-nav-item.active {
  color: var(--color-primary);
}

.mobile-nav-item.active .mobile-icon {
  filter: drop-shadow(0 0 5px rgba(var(--color-primary-rgb), 0.45));
}

/* glowing dot below active icon */
.mobile-active-dot {
  position: absolute;
  bottom: 2px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px; height: 4px;
  border-radius: 50%;
  background: var(--color-primary);
  animation: nav-glow-dot 2s ease-in-out infinite;
}

/* ─── Mobile More Drawer ─── */
.nav-drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 98;
  -webkit-tap-highlight-color: transparent;
}

.nav-drawer-backdrop.closing {
  animation: nav-fade-out 0.25s ease-out forwards;
}

@keyframes nav-fade-out {
  to { opacity: 0; }
}

.nav-drawer {
  position: fixed;
  bottom: 72px;
  left: 8px; right: 8px;
  background: var(--bg-card);
  backdrop-filter: saturate(180%) blur(24px);
  -webkit-backdrop-filter: saturate(180%) blur(24px);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 8px;
  z-index: 99;
  box-shadow:
    0 -12px 40px rgba(0, 0, 0, 0.25),
    0 0 0 1px rgba(255, 255, 255, 0.04) inset;
  animation: nav-drawer-up 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  padding-bottom: calc(8px + env(safe-area-inset-bottom, 0));
}

.nav-drawer.closing {
  animation: nav-drawer-down 0.25s ease-in forwards;
}

.nav-drawer-handle {
  width: 36px; height: 4px;
  border-radius: 2px;
  background: var(--border-color-hover);
  margin: 4px auto 10px;
}

.nav-drawer-items {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nav-drawer-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 13px 16px;
  border-radius: var(--radius-md);
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
  -webkit-tap-highlight-color: transparent;
}

.nav-drawer-item:hover {
  background: var(--bg-card-hover);
  color: var(--text-primary);
}

.nav-drawer-item.active {
  color: var(--color-primary);
  background: rgba(var(--color-primary-rgb), 0.08);
}

.nav-drawer-item .drawer-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px; height: 36px;
  border-radius: var(--radius-sm);
  background: rgba(var(--color-primary-rgb), 0.06);
  border: 1px solid rgba(var(--color-primary-rgb), 0.08);
  transition: all var(--transition-fast);
}

.nav-drawer-item:hover .drawer-icon,
.nav-drawer-item.active .drawer-icon {
  background: rgba(var(--color-primary-rgb), 0.12);
  border-color: rgba(var(--color-primary-rgb), 0.15);
}

.nav-drawer-item.active .drawer-icon {
  box-shadow: 0 0 10px rgba(var(--color-primary-rgb), 0.2);
}

.nav-drawer-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 4px 4px;
  margin-top: 4px;
  border-top: 1px solid var(--border-color);
}

.nav-drawer-footer > * {
  flex: 1;
}

/* Compact mobile theme toggle */
.nav-mobile-theme-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
  -webkit-tap-highlight-color: transparent;
}

.nav-mobile-theme-btn:hover {
  background: var(--bg-card-hover);
  border-color: var(--border-color-hover);
}

.nav-mobile-lang-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
  -webkit-tap-highlight-color: transparent;
}

.nav-mobile-lang-btn:hover {
  background: var(--bg-card-hover);
  border-color: var(--border-color-hover);
}

/* ─── Visibility rules ─── */
@media (min-width: 1024px) {
  .mobile-nav { display: none; }
}
@media (max-width: 1023px) {
  .sidebar { display: none; }
}
`;

/* ─── language options ─── */
const LANGUAGES = [
  { code: 'en', label: 'English', flag: 'EN' },
  { code: 'hi', label: 'हिंदी',   flag: 'HI' },
  { code: 'es', label: 'Español', flag: 'ES' },
];

/* ─── nav items definition ─── */
const NAV_ITEMS = [
  { id: 'dashboard',   icon: LayoutDashboard },
  { id: 'medications', icon: Pill },
  { id: 'chat',        icon: MessageSquare },
  { id: 'logs',        icon: Activity },
];

const NAV_SECONDARY = [
  { id: 'caregiver', icon: ShieldAlert },
  { id: 'summary',   icon: FileText },
  { id: 'wellness',  icon: Smile },
];

const MOBILE_PRIMARY = NAV_ITEMS; // first 4 shown in bottom bar
const MORE_ITEMS = NAV_SECONDARY; // overflow into "more" drawer

export default function Navigation({ currentPage, setCurrentPage }) {
  const { t, locale, setLocale } = useTranslation();
  const { theme, toggleTheme } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerClosing, setDrawerClosing] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);

  /* ─── close language dropdown on outside click ─── */
  useEffect(() => {
    const handler = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  /* ─── navigation handler ─── */
  const handleNavClick = useCallback((pageId) => {
    setCurrentPage(pageId);
    if (mobileMenuOpen) {
      setDrawerClosing(true);
      setTimeout(() => {
        setMobileMenuOpen(false);
        setDrawerClosing(false);
      }, 250);
    }
  }, [setCurrentPage, mobileMenuOpen]);

  /* ─── close drawer with animation ─── */
  const closeDrawer = useCallback(() => {
    setDrawerClosing(true);
    setTimeout(() => {
      setMobileMenuOpen(false);
      setDrawerClosing(false);
    }, 250);
  }, []);

  /* ─── toggle drawer ─── */
  const toggleDrawer = useCallback(() => {
    if (mobileMenuOpen) {
      closeDrawer();
    } else {
      setMobileMenuOpen(true);
    }
  }, [mobileMenuOpen, closeDrawer]);

  /* ─── language select ─── */
  const handleLangSelect = useCallback((code) => {
    setLocale(code);
    setLangOpen(false);
  }, [setLocale]);

  const currentLang = LANGUAGES.find(l => l.code === locale) || LANGUAGES[0];
  const isDark = theme === 'dark';

  return (
    <>
      {/* inject scoped styles once */}
      <style>{css}</style>

      {/* ════════════════════════════════════════
          DESKTOP SIDEBAR
          ════════════════════════════════════════ */}
      <aside className="sidebar">
        {/* ── Brand ── */}
        <div className="brand-section">
          <div
            className="brand-logo-glow"
            onClick={() => handleNavClick('landing')}
            role="button"
            tabIndex={0}
            aria-label="Home"
            onKeyDown={(e) => e.key === 'Enter' && handleNavClick('landing')}
          >
            <VitaLinkLogo size={22} />
          </div>
          <span
            className="brand-name"
            onClick={() => handleNavClick('landing')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleNavClick('landing')}
          >
            {t('app_title')}
          </span>
        </div>

        {/* ── Primary nav links ── */}
        <nav className="nav-links">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-item${isActive ? ' active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
              >
                <span className="nav-item-icon"><Icon size={20} /></span>
                <span>{t(item.id)}</span>
              </a>
            );
          })}

          <div className="nav-separator" />

          {NAV_SECONDARY.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-item${isActive ? ' active' : ''}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
              >
                <span className="nav-item-icon"><Icon size={20} /></span>
                <span>{t(item.id)}</span>
              </a>
            );
          })}
        </nav>

        {/* ── Footer controls ── */}
        <div className="nav-footer">
          {/* Language Selector */}
          <div className="nav-lang-selector" ref={langRef}>
            <button
              className={`nav-lang-trigger${langOpen ? ' open' : ''}`}
              onClick={() => setLangOpen(prev => !prev)}
              type="button"
              aria-expanded={langOpen}
              aria-haspopup="listbox"
            >
              <Globe size={16} />
              <span>{currentLang.label}</span>
              <ChevronDown size={14} className="nav-lang-chevron" />
            </button>

            {langOpen && (
              <div className="nav-lang-dropdown" role="listbox">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.code}
                    className={`nav-lang-option${locale === lang.code ? ' selected' : ''}`}
                    role="option"
                    aria-selected={locale === lang.code}
                    onClick={() => handleLangSelect(lang.code)}
                  >
                    <span>{lang.label}</span>
                    {locale === lang.code && <Check size={14} />}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle — pill slider */}
          <button
            className="nav-theme-toggle"
            onClick={toggleTheme}
            type="button"
            aria-label={isDark ? t('theme_light') : t('theme_dark')}
          >
            <div className="nav-theme-track">
              <div className={`nav-theme-thumb${isDark ? '' : ' moon'}`} />
              <div className="nav-theme-icons">
                <span className={`nav-theme-icon${isDark ? ' active-icon' : ' inactive-icon'}`}>
                  <Sun size={14} />
                </span>
                <span className={`nav-theme-icon${isDark ? ' inactive-icon' : ' active-icon'}`}>
                  <Moon size={14} />
                </span>
              </div>
            </div>
            <span className="nav-theme-label">
              {isDark ? t('theme_light') : t('theme_dark')}
            </span>
          </button>

          {/* Home / Landing */}
          <a
            href="#landing"
            className="nav-home-link"
            onClick={(e) => { e.preventDefault(); handleNavClick('landing'); }}
          >
            <Home size={16} />
            <span>{t('landing')}</span>
          </a>
        </div>
      </aside>

      {/* ════════════════════════════════════════
          MOBILE BOTTOM NAV
          ════════════════════════════════════════ */}
      <nav className="mobile-nav">
        {MOBILE_PRIMARY.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-item${isActive ? ' active' : ''}`}
              onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
            >
              <span className="mobile-icon"><Icon size={21} /></span>
              <span>{t(item.id)}</span>
              {isActive && <span className="mobile-active-dot" />}
            </a>
          );
        })}

        {/* More button */}
        <a
          href="#more"
          className={`mobile-nav-item${MORE_ITEMS.some(i => i.id === currentPage) ? ' active' : ''}`}
          onClick={(e) => { e.preventDefault(); toggleDrawer(); }}
        >
          <span className="mobile-icon">
            {mobileMenuOpen ? <X size={21} /> : <MoreHorizontal size={21} />}
          </span>
          <span>More</span>
          {MORE_ITEMS.some(i => i.id === currentPage) && !mobileMenuOpen && (
            <span className="mobile-active-dot" />
          )}
        </a>
      </nav>

      {/* ════════════════════════════════════════
          MOBILE MORE DRAWER
          ════════════════════════════════════════ */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            className={`nav-drawer-backdrop${drawerClosing ? ' closing' : ''}`}
            onClick={closeDrawer}
          />

          {/* Drawer panel */}
          <div className={`nav-drawer${drawerClosing ? ' closing' : ''}`}>
            <div className="nav-drawer-handle" />

            <div className="nav-drawer-items">
              {MORE_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`nav-drawer-item${isActive ? ' active' : ''}`}
                    onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
                  >
                    <span className="drawer-icon"><Icon size={18} /></span>
                    <span>{t(item.id)}</span>
                  </a>
                );
              })}
            </div>

            <div className="nav-drawer-footer">
              {/* Mobile language cycle */}
              <button
                className="nav-mobile-lang-btn"
                type="button"
                onClick={() => {
                  const idx = LANGUAGES.findIndex(l => l.code === locale);
                  const next = LANGUAGES[(idx + 1) % LANGUAGES.length];
                  setLocale(next.code);
                }}
              >
                <Globe size={14} />
                <span>{currentLang.label}</span>
              </button>

              {/* Mobile theme toggle */}
              <button
                className="nav-mobile-theme-btn"
                type="button"
                onClick={toggleTheme}
              >
                {isDark ? <Sun size={14} /> : <Moon size={14} />}
                <span>{isDark ? t('theme_light') : t('theme_dark')}</span>
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
