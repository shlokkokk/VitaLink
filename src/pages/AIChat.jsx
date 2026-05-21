import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useTranslation } from '../context/TranslationContext';
import { askVitaLink } from '../services/ai';
import {
  MessageSquare,
  Send,
  Key,
  Bot,
  User,
  Eye,
  EyeOff,
  Sparkles,
  Shield,
  Lock,
  ArrowRight,
  X
} from 'lucide-react';

/* ════════════════════════════════════════════════════════════
   Scoped inline styles – kept co-located for zero-leak encapsulation
   ════════════════════════════════════════════════════════════ */
const injectChatStyles = () => {
  const id = 'vitalink-aichat-styles';
  if (document.getElementById(id)) return;
  const style = document.createElement('style');
  style.id = id;
  style.textContent = `
    /* ── Chat page entrance ── */
    .chat-page-wrapper {
      animation: chatPageIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    @keyframes chatPageIn {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* ── Floating orbs background ── */
    .chat-orbs-bg {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 0;
      border-radius: inherit;
    }
    .chat-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(60px);
      opacity: 0.12;
    }
    .chat-orb--1 {
      width: 220px; height: 220px;
      background: hsl(173, 85%, 45%);
      top: -40px; left: -60px;
      animation: orbDrift 18s ease-in-out infinite;
    }
    .chat-orb--2 {
      width: 180px; height: 180px;
      background: hsl(262, 85%, 68%);
      bottom: 40px; right: -40px;
      animation: orbDrift 22s ease-in-out infinite reverse;
    }
    .chat-orb--3 {
      width: 120px; height: 120px;
      background: hsl(148, 80%, 46%);
      top: 50%; left: 50%;
      animation: floatOrb 16s ease-in-out infinite 2s;
    }

    /* ── Message slide animations ── */
    .chat-msg-enter-bot {
      animation: msgSlideBot 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .chat-msg-enter-user {
      animation: msgSlideUser 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    @keyframes msgSlideBot {
      from { opacity: 0; transform: translateX(-28px) scale(0.96); }
      to   { opacity: 1; transform: translateX(0) scale(1); }
    }
    @keyframes msgSlideUser {
      from { opacity: 0; transform: translateX(28px) scale(0.96); }
      to   { opacity: 1; transform: translateX(0) scale(1); }
    }

    /* ── Bot bubble: frosted glass + animated gradient left border ── */
    .chat-bubble-bot {
      position: relative;
      align-self: flex-start;
      max-width: 78%;
      padding: 16px 20px 16px 24px;
      background: rgba(17, 25, 40, 0.55);
      backdrop-filter: saturate(180%) blur(16px);
      -webkit-backdrop-filter: saturate(180%) blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 4px 16px 16px 16px;
      color: var(--text-primary);
      font-size: 0.93rem;
      line-height: 1.6;
      overflow: hidden;
    }
    .chat-bubble-bot::before {
      content: '';
      position: absolute;
      left: 0; top: 0; bottom: 0;
      width: 3px;
      background: linear-gradient(180deg, hsl(173, 85%, 45%), hsl(262, 85%, 68%), hsl(148, 80%, 46%));
      background-size: 100% 200%;
      animation: gradientBorderSlide 4s ease infinite;
      border-radius: 3px 0 0 3px;
    }
    @keyframes gradientBorderSlide {
      0%, 100% { background-position: 0% 0%; }
      50%      { background-position: 0% 100%; }
    }

    /* ── User bubble: gradient + shine ── */
    .chat-bubble-user {
      position: relative;
      align-self: flex-end;
      max-width: 78%;
      padding: 16px 20px;
      background: linear-gradient(135deg, hsl(173, 85%, 42%), hsl(173, 90%, 32%));
      border: none;
      border-radius: 16px 4px 16px 16px;
      color: #ffffff;
      font-size: 0.93rem;
      line-height: 1.6;
      overflow: hidden;
    }
    .chat-bubble-user::after {
      content: '';
      position: absolute;
      top: 0; left: -100%;
      width: 60%;
      height: 100%;
      background: linear-gradient(
        105deg,
        transparent 30%,
        rgba(255, 255, 255, 0.12) 50%,
        transparent 70%
      );
      animation: userShine 4s ease-in-out infinite 1s;
    }
    @keyframes userShine {
      0%   { left: -100%; }
      40%  { left: 140%; }
      100% { left: 140%; }
    }

    /* ── Bot avatar pulsing glow ring ── */
    .bot-avatar-ring {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 34px; height: 34px;
      border-radius: 50%;
      background: rgba(13, 148, 136, 0.15);
      flex-shrink: 0;
    }
    .bot-avatar-ring::before {
      content: '';
      position: absolute;
      inset: -3px;
      border-radius: 50%;
      border: 2px solid rgba(13, 148, 136, 0.4);
      animation: avatarPulse 2.5s ease-in-out infinite;
    }
    @keyframes avatarPulse {
      0%, 100% { transform: scale(1); opacity: 0.4; border-color: rgba(13, 148, 136, 0.4); }
      50%      { transform: scale(1.15); opacity: 0.8; border-color: rgba(13, 148, 136, 0.7); }
    }

    /* ── User avatar ── */
    .user-avatar {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 34px; height: 34px;
      border-radius: 50%;
      background: linear-gradient(135deg, hsl(173, 85%, 42%), hsl(173, 90%, 32%));
      flex-shrink: 0;
      box-shadow: 0 0 12px rgba(13, 148, 136, 0.25);
    }

    /* ── Typing indicator ── */
    .typing-indicator {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 6px 4px;
    }
    .typing-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--color-primary);
      opacity: 0.4;
      animation: typingBounce 1.4s ease-in-out infinite;
    }
    .typing-dot:nth-child(2) { animation-delay: 0.16s; }
    .typing-dot:nth-child(3) { animation-delay: 0.32s; }
    @keyframes typingBounce {
      0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
      30%           { transform: translateY(-8px); opacity: 1; }
    }

    /* ── Initial greeting wave ── */
    .bot-wave-avatar {
      animation: waveIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) both;
    }
    @keyframes waveIn {
      0%   { transform: scale(0) rotate(-45deg); opacity: 0; }
      60%  { transform: scale(1.15) rotate(8deg); opacity: 1; }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }

    /* ── Suggested prompt cards ── */
    .prompt-card-premium {
      position: relative;
      background: rgba(17, 25, 40, 0.5);
      backdrop-filter: saturate(160%) blur(12px);
      -webkit-backdrop-filter: saturate(160%) blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: var(--radius-sm);
      padding: 14px 16px;
      font-size: 0.85rem;
      color: var(--text-secondary);
      cursor: pointer;
      text-align: left;
      transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
      overflow: hidden;
      opacity: 0;
      animation: promptCardIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .prompt-card-premium:nth-child(1) { animation-delay: 0.1s; }
    .prompt-card-premium:nth-child(2) { animation-delay: 0.2s; }
    .prompt-card-premium:nth-child(3) { animation-delay: 0.3s; }
    .prompt-card-premium:nth-child(4) { animation-delay: 0.4s; }
    @keyframes promptCardIn {
      from { opacity: 0; transform: translateY(16px) scale(0.95); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    .prompt-card-premium::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      padding: 1px;
      background: linear-gradient(135deg, transparent, transparent);
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      transition: background 0.3s ease;
      pointer-events: none;
    }
    .prompt-card-premium:hover {
      border-color: transparent;
      background: rgba(13, 148, 136, 0.08);
      color: var(--text-primary);
      transform: translateY(-2px);
      box-shadow: 0 4px 24px rgba(13, 148, 136, 0.12);
    }
    .prompt-card-premium:hover::before {
      background: linear-gradient(135deg, hsl(173, 85%, 45%), hsl(262, 85%, 68%), hsl(148, 80%, 46%));
    }

    /* ── Chat input glowing focus ── */
    .chat-input-premium {
      flex: 1;
      padding: 14px 20px;
      border-radius: 100px;
      background-color: rgba(30, 41, 59, 0.55);
      border: 1px solid rgba(255, 255, 255, 0.07);
      outline: none;
      font-size: 0.93rem;
      font-family: var(--font-sans);
      color: var(--text-primary);
      transition: border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
    }
    .chat-input-premium::placeholder {
      color: var(--text-muted);
    }
    .chat-input-premium:focus {
      border-color: hsl(173, 85%, 45%);
      box-shadow: 0 0 0 3px rgba(13, 148, 136, 0.18), 0 0 20px rgba(13, 148, 136, 0.1);
      background-color: rgba(30, 41, 59, 0.7);
    }

    /* ── Send button ── */
    .send-btn-premium {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px; height: 48px;
      border-radius: 50%;
      border: none;
      background: linear-gradient(135deg, hsl(173, 85%, 45%), hsl(173, 90%, 35%));
      color: #ffffff;
      cursor: pointer;
      flex-shrink: 0;
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      box-shadow: 0 0 16px rgba(13, 148, 136, 0.3);
    }
    .send-btn-premium:hover:not(:disabled) {
      transform: scale(1.12);
      box-shadow: 0 0 24px rgba(13, 148, 136, 0.5), 0 0 48px rgba(13, 148, 136, 0.15);
    }
    .send-btn-premium:active:not(:disabled) {
      transform: scale(0.95);
    }
    .send-btn-premium:disabled {
      opacity: 0.35;
      cursor: not-allowed;
      box-shadow: none;
    }

    /* ── API Key card ── */
    .api-key-card {
      position: relative;
      background: rgba(17, 25, 40, 0.65);
      backdrop-filter: saturate(180%) blur(16px);
      -webkit-backdrop-filter: saturate(180%) blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: var(--radius-md);
      padding: 24px;
      animation: fadeInUp 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
      overflow: hidden;
    }
    .api-key-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 2px;
      background: linear-gradient(90deg, hsl(173, 85%, 45%), hsl(262, 85%, 68%), hsl(148, 80%, 46%));
      background-size: 200% 100%;
      animation: shimmer 3s linear infinite;
    }

    /* ── Status dot pulse ── */
    .status-dot {
      width: 8px; height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }
    .status-dot--active {
      background-color: var(--color-success);
      box-shadow: 0 0 6px rgba(16, 185, 129, 0.5);
      animation: statusPulse 2s ease-in-out infinite;
    }
    .status-dot--inactive {
      background-color: var(--color-warning);
      box-shadow: 0 0 6px rgba(245, 158, 11, 0.4);
      animation: statusPulse 2.5s ease-in-out infinite;
    }
    @keyframes statusPulse {
      0%, 100% { opacity: 0.6; transform: scale(1); }
      50%      { opacity: 1; transform: scale(1.3); }
    }

    /* ── Messages area subtle grid pattern ── */
    .chat-messages-area {
      position: relative;
      flex: 1;
      overflow-y: auto;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 18px;
      z-index: 1;
    }
    .chat-messages-area::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image:
        radial-gradient(circle at 1px 1px, rgba(255,255,255,0.015) 1px, transparent 0);
      background-size: 32px 32px;
      pointer-events: none;
      z-index: 0;
    }

    /* ── Prompt sparkle icon ── */
    .prompt-sparkle {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 22px; height: 22px;
      border-radius: 6px;
      background: linear-gradient(135deg, rgba(13, 148, 136, 0.2), rgba(168, 85, 247, 0.15));
      flex-shrink: 0;
    }

    /* ── Header glow icon container ── */
    .header-icon-box {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 44px; height: 44px;
      border-radius: var(--radius-sm);
      background: linear-gradient(135deg, rgba(13, 148, 136, 0.15), rgba(168, 85, 247, 0.1));
      border: 1px solid rgba(13, 148, 136, 0.2);
      animation: glowPulse 3s ease-in-out infinite;
    }

    /* ── Key toggle button ── */
    .key-toggle-btn {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 18px;
      border-radius: 100px;
      font-size: 0.82rem;
      font-weight: 600;
      font-family: var(--font-sans);
      cursor: pointer;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(17, 25, 40, 0.6);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: var(--text-secondary);
      transition: all 0.3s ease;
    }
    .key-toggle-btn:hover {
      border-color: rgba(255, 255, 255, 0.14);
      background: rgba(17, 25, 40, 0.8);
      color: var(--text-primary);
    }

    /* ── Scrollbar inside messages ── */
    .chat-messages-area::-webkit-scrollbar { width: 5px; }
    .chat-messages-area::-webkit-scrollbar-track { background: transparent; }
    .chat-messages-area::-webkit-scrollbar-thumb {
      background: rgba(255,255,255,0.08);
      border-radius: 10px;
    }
    .chat-messages-area::-webkit-scrollbar-thumb:hover {
      background: rgba(255,255,255,0.15);
    }
  `;
  document.head.appendChild(style);
};

/* ════════════════════════════════════════════════════════════
   Component
   ════════════════════════════════════════════════════════════ */
export default function AIChat() {
  const { t, locale } = useTranslation();
  const { medications, healthLogs, streak } = useApp();

  // ── State ──
  const [messages, setMessages] = useState([
    {
      id: 'init',
      sender: 'bot',
      text: "Hello! I'm VitaLink, your warm health companion. How are you feeling today? You can ask me anything about your medicines, what symptoms you are having, or if you just need a moment to relax and breathe. I'm here for you."
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // API Key & Provider configurations
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('vitalink_ai_api_key') || '');
  const [apiUrl, setApiUrl] = useState(() => localStorage.getItem('vitalink_ai_base_url') || 'https://api.x.ai/v1');
  const [apiModel, setApiModel] = useState(() => localStorage.getItem('vitalink_ai_model_name') || 'grok-2');
  const [showKeyForm, setShowKeyForm] = useState(false);
  const [showKeyInput, setShowKeyInput] = useState(false);

  const messagesEndRef = useRef(null);

  // Inject scoped styles once
  useEffect(() => { injectChatStyles(); }, []);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // ── Handlers ──
  const handleSaveKey = (e) => {
    e.preventDefault();
    localStorage.setItem('vitalink_ai_api_key', apiKey.trim());
    localStorage.setItem('vitalink_ai_base_url', apiUrl.trim());
    localStorage.setItem('vitalink_ai_model_name', apiModel.trim());
    setShowKeyForm(false);
  };

  const handleClearKey = () => {
    localStorage.removeItem('vitalink_ai_api_key');
    localStorage.removeItem('vitalink_ai_base_url');
    localStorage.removeItem('vitalink_ai_model_name');
    setApiKey('');
    setApiUrl('https://api.x.ai/v1');
    setApiModel('grok-2');
  };

  const handleSendMessage = async (textToSend) => {
    if (!textToSend.trim()) return;

    const userMsg = {
      id: `msg-${messages.length}`,
      sender: 'user',
      text: textToSend
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    const patientContext = { medications, healthLogs, streak, locale };
    const responseText = await askVitaLink(textToSend, [...messages, userMsg], patientContext);

    const botMsg = {
      id: `msg-bot-${messages.length + 1}`,
      sender: 'bot',
      text: responseText
    };

    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  const submitForm = (e) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const suggestedPrompts = [
    t('chat_suggest_1'),
    t('chat_suggest_2'),
    t('chat_suggest_3'),
    t('chat_suggest_4')
  ];

  /* ══════════════════════════════ RENDER ══════════════════════════════ */
  return (
    <div className="main-content chat-page-wrapper">

      {/* ── Page Header ── */}
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="header-icon-box">
            <MessageSquare size={22} style={{ color: 'var(--color-primary)' }} />
          </div>
          <div>
            <h1
              className="text-gradient-primary"
              style={{ fontSize: '1.8rem', letterSpacing: '-0.5px', lineHeight: 1.2 }}
            >
              {t('chat_title')}
            </h1>
            <p style={{
              color: 'var(--text-muted)',
              fontSize: '0.88rem',
              marginTop: '2px',
              letterSpacing: '0.2px'
            }}>
              {t('chat_subtitle')}
            </p>
          </div>
        </div>

        <button
          className="key-toggle-btn"
          onClick={() => setShowKeyForm(prev => !prev)}
        >
          {apiKey ? <Lock size={14} /> : <Key size={14} />}
          <span>{apiKey ? 'API Active' : 'Configure AI API'}</span>
          <span className={`status-dot ${apiKey ? 'status-dot--active' : 'status-dot--inactive'}`} />
        </button>
      </header>

      {/* ── API Key Form Card ── */}
      {showKeyForm && (
        <div className="api-key-card">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '14px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, rgba(13,148,136,0.2), rgba(168,85,247,0.12))'
              }}>
                <Shield size={16} style={{ color: 'var(--color-primary)' }} />
              </div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>
                Configure Custom LLM API
              </h4>
            </div>
            <button
              onClick={() => setShowKeyForm(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '4px',
                borderRadius: '6px',
                display: 'flex',
                transition: 'color 0.2s'
              }}
            >
              <X size={16} />
            </button>
          </div>

          <p style={{
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
            lineHeight: 1.5,
            marginBottom: '16px'
          }}>
            Connect to any OpenAI-compatible provider (e.g. xAI, Nvidia NIM, Together AI, or local models). If left empty,
            VitaLink falls back to a smart pre-coded medical rules engine.
          </p>

          <form onSubmit={handleSaveKey} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            alignItems: 'stretch'
          }}>
            {/* API Base URL */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                API Base URL (e.g. https://api.x.ai/v1)
              </label>
              <input
                type="text"
                className="chat-input-premium"
                placeholder="https://api.x.ai/v1"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                style={{ borderRadius: 'var(--radius-sm)', width: '100%' }}
              />
            </div>

            {/* Model Name */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                Model Identifier
              </label>
              <input
                type="text"
                className="chat-input-premium"
                placeholder="grok-2"
                value={apiModel}
                onChange={(e) => setApiModel(e.target.value)}
                style={{ borderRadius: 'var(--radius-sm)', width: '100%' }}
              />
            </div>

            {/* API Key Input */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', position: 'relative' }}>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                API Key
              </label>
              <div style={{ position: 'relative', width: '100%' }}>
                <input
                  type={showKeyInput ? 'text' : 'password'}
                  className="chat-input-premium"
                  placeholder="Enter API key..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  style={{
                    borderRadius: 'var(--radius-sm)',
                    paddingRight: '42px',
                    width: '100%'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowKeyInput(p => !p)}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    padding: '4px',
                    transition: 'color 0.2s'
                  }}
                >
                  {showKeyInput ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <button
                type="submit"
                className="btn btn-primary"
                style={{
                  padding: '10px 20px',
                  fontSize: '0.82rem',
                  borderRadius: '100px'
                }}
              >
                Save Configuration
              </button>
              {apiKey && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleClearKey}
                  style={{
                    padding: '10px 20px',
                    fontSize: '0.82rem',
                    borderRadius: '100px',
                    color: 'var(--color-danger)'
                  }}
                >
                  Clear Settings
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      {/* ── Chat Container ── */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        height: '620px',
        background: 'rgba(17, 25, 40, 0.5)',
        backdropFilter: 'saturate(180%) blur(20px)',
        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: '0 8px 40px rgba(0,0,0,0.25), 0 0 80px rgba(13,148,136,0.04)'
      }}>

        {/* Floating orb background */}
        <div className="chat-orbs-bg">
          <div className="chat-orb chat-orb--1" />
          <div className="chat-orb chat-orb--2" />
          <div className="chat-orb chat-orb--3" />
        </div>

        {/* ── Messages List ── */}
        <div className="chat-messages-area">
          {messages.map((msg) => {
            const isBot = msg.sender === 'bot';
            const isInitial = msg.id === 'init';
            return (
              <div
                key={msg.id}
                className={isBot ? 'chat-msg-enter-bot' : 'chat-msg-enter-user'}
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  alignSelf: isBot ? 'flex-start' : 'flex-end',
                  maxWidth: '82%',
                  flexDirection: isBot ? 'row' : 'row-reverse'
                }}
              >
                {/* Avatar */}
                {isBot ? (
                  <div
                    className={`bot-avatar-ring ${isInitial ? 'bot-wave-avatar' : ''}`}
                    style={{ marginTop: '2px' }}
                  >
                    <Bot size={17} style={{ color: 'var(--color-primary)' }} />
                  </div>
                ) : (
                  <div className="user-avatar" style={{ marginTop: '2px' }}>
                    <User size={16} style={{ color: '#ffffff' }} />
                  </div>
                )}

                {/* Bubble */}
                <div className={isBot ? 'chat-bubble-bot' : 'chat-bubble-user'}>
                  <div style={{ whiteSpace: 'pre-wrap', position: 'relative', zIndex: 1 }}>
                    {msg.text}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing indicator */}
          {isLoading && (
            <div
              className="chat-msg-enter-bot"
              style={{
                display: 'flex',
                gap: '12px',
                alignItems: 'flex-start',
                alignSelf: 'flex-start'
              }}
            >
              <div className="bot-avatar-ring" style={{ marginTop: '2px' }}>
                <Bot size={17} style={{ color: 'var(--color-primary)' }} />
              </div>
              <div className="chat-bubble-bot" style={{ padding: '14px 22px' }}>
                <div className="typing-indicator">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ── Suggested Prompts ── */}
        {messages.length === 1 && (
          <div style={{
            padding: '0 20px 14px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            zIndex: 1
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              paddingLeft: '2px'
            }}>
              <div className="prompt-sparkle">
                <Sparkles size={12} style={{ color: 'var(--color-primary)' }} />
              </div>
              <span style={{
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                fontWeight: 600,
                letterSpacing: '0.4px',
                textTransform: 'uppercase'
              }}>
                {t('chat_suggest_title')}
              </span>
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '10px'
            }}>
              {suggestedPrompts.map((prompt, index) => (
                <button
                  key={index}
                  className="prompt-card-premium"
                  onClick={() => handleSendMessage(prompt)}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px'
                  }}>
                    <ArrowRight
                      size={13}
                      style={{
                        color: 'var(--color-primary)',
                        marginTop: '2px',
                        flexShrink: 0,
                        opacity: 0.6
                      }}
                    />
                    <span>{prompt}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Chat Input ── */}
        <form
          onSubmit={submitForm}
          style={{
            display: 'flex',
            gap: '12px',
            padding: '16px 20px',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            alignItems: 'center',
            background: 'rgba(8, 12, 20, 0.4)',
            zIndex: 1
          }}
        >
          <input
            type="text"
            className="chat-input-premium"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t('chat_placeholder')}
            disabled={isLoading}
          />
          <button
            type="submit"
            className="send-btn-premium"
            disabled={isLoading || !inputValue.trim()}
          >
            <Send size={18} style={{ marginLeft: '1px' }} />
          </button>
        </form>
      </div>
    </div>
  );
}
