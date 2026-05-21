import React, { useMemo, useState, useRef, useEffect, useCallback } from 'react';
import { useTranslation } from '../context/TranslationContext';
import { Activity, Droplets, TrendingUp, BarChart3 } from 'lucide-react';

/* ═══════════════════════════════════════════════════════════
   HealthChart — Premium SVG health‐dashboard charts
   Smooth cubic bézier paths · gradient area fills ·
   animated stroke draw · glowing data points · hover tooltips
   ═══════════════════════════════════════════════════════════ */

// ── Helpers ──────────────────────────────────────────────

/** Monotone cubic spline interpolation (Fritsch–Carlson)
 *  Returns an SVG <path> `d` string through all (x,y) points. */
function buildSmoothPath(points) {
  const n = points.length;
  if (n === 0) return '';
  if (n === 1) return `M ${points[0].x} ${points[0].y}`;

  // tangents
  const dx = [];
  const dy = [];
  const m = [];
  for (let i = 0; i < n - 1; i++) {
    dx.push(points[i + 1].x - points[i].x);
    dy.push(points[i + 1].y - points[i].y);
    m.push(dy[i] / (dx[i] || 1));
  }

  const alpha = [m[0]];
  for (let i = 1; i < n - 1; i++) {
    if (m[i - 1] * m[i] <= 0) {
      alpha.push(0);
    } else {
      alpha.push((m[i - 1] + m[i]) / 2);
    }
  }
  alpha.push(m[n - 2]);

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < n - 1; i++) {
    const segLen = dx[i] / 3;
    const cp1x = points[i].x + segLen;
    const cp1y = points[i].y + alpha[i] * segLen;
    const cp2x = points[i + 1].x - segLen;
    const cp2y = points[i + 1].y - alpha[i + 1] * segLen;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${points[i + 1].x} ${points[i + 1].y}`;
  }
  return d;
}

/** Build a closed area path beneath a smooth curve */
function buildAreaPath(points, yBottom) {
  if (points.length < 2) return '';
  const linePath = buildSmoothPath(points);
  return `${linePath} L ${points[points.length - 1].x} ${yBottom} L ${points[0].x} ${yBottom} Z`;
}

/** Build a closed area between two smooth curves (for BP spread) */
function buildSpreadPath(topPts, botPts) {
  if (topPts.length < 2) return '';
  const topPath = buildSmoothPath(topPts);
  // bottom path is reversed
  const revBot = [...botPts].reverse();
  let botD = `L ${revBot[0].x} ${revBot[0].y}`;
  const n = revBot.length;
  const dx = [], dy = [], m = [];
  for (let i = 0; i < n - 1; i++) {
    dx.push(revBot[i + 1].x - revBot[i].x);
    dy.push(revBot[i + 1].y - revBot[i].y);
    m.push(dy[i] / (dx[i] || 1));
  }
  const alpha = [m[0] || 0];
  for (let i = 1; i < n - 1; i++) {
    alpha.push(m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2);
  }
  alpha.push(m[n - 2] || 0);
  for (let i = 0; i < n - 1; i++) {
    const segLen = dx[i] / 3;
    const cp1x = revBot[i].x + segLen;
    const cp1y = revBot[i].y + alpha[i] * segLen;
    const cp2x = revBot[i + 1].x - segLen;
    const cp2y = revBot[i + 1].y - alpha[i + 1] * segLen;
    botD += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${revBot[i + 1].x} ${revBot[i + 1].y}`;
  }
  return `${topPath} ${botD} Z`;
}

/** Format a date string nicely  */
function fmtDate(dateStr) {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  } catch {
    const parts = dateStr.split('-');
    return parts[2] || dateStr;
  }
}

// ── Inline Styles ────────────────────────────────────────

const styles = {
  wrapper: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '28px',
    width: '100%',
  },
  card: {
    position: 'relative',
    padding: '28px 24px 20px',
    overflow: 'hidden',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
  },
  cardTitleWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  iconWrap: (color) => ({
    width: 34,
    height: 34,
    borderRadius: 'var(--radius-sm)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: `rgba(${color}, 0.12)`,
    color: `rgb(${color})`,
    flexShrink: 0,
  }),
  cardTitle: {
    fontSize: '0.95rem',
    fontWeight: 600,
    letterSpacing: '-0.3px',
    color: 'var(--text-primary)',
  },
  cardUnit: {
    fontSize: '0.75rem',
    fontWeight: 400,
    color: 'var(--text-muted)',
    marginLeft: '6px',
  },
  chartScroll: {
    position: 'relative',
    width: '100%',
    overflowX: 'auto',
  },
  svg: {
    width: '100%',
    minWidth: '420px',
    display: 'block',
  },
  legend: {
    display: 'flex',
    gap: '20px',
    marginTop: '16px',
    fontSize: '0.78rem',
    fontWeight: 500,
    justifyContent: 'center',
    color: 'var(--text-secondary)',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  legendDot: (color) => ({
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: color,
    boxShadow: `0 0 6px ${color}55`,
  }),
  // tooltip
  tooltip: (x, y, visible) => ({
    position: 'absolute',
    left: `${x}px`,
    top: `${y}px`,
    transform: 'translate(-50%, -120%)',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-color-hover)',
    borderRadius: 'var(--radius-sm)',
    padding: '6px 12px',
    fontSize: '0.78rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    pointerEvents: 'none',
    opacity: visible ? 1 : 0,
    transition: 'opacity 0.15s ease',
    whiteSpace: 'nowrap',
    zIndex: 10,
    boxShadow: '0 4px 20px rgba(0,0,0,0.35)',
    backdropFilter: 'blur(8px)',
  }),
  emptyContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 24px',
    gap: '20px',
    textAlign: 'center',
    animation: 'fadeInUp 0.6s ease forwards',
  },
  emptyIconOuter: {
    width: 80,
    height: 80,
    borderRadius: '50%',
    background: 'rgba(var(--color-primary-rgb), 0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  emptyIconInner: {
    width: 52,
    height: 52,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, rgba(var(--color-primary-rgb), 0.18), rgba(var(--color-success-rgb), 0.12))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--color-primary)',
  },
  emptyPulseRing: {
    position: 'absolute',
    inset: -4,
    borderRadius: '50%',
    border: '2px solid rgba(var(--color-primary-rgb), 0.15)',
    animation: 'pulseRing 3s ease-in-out infinite',
  },
  emptyText: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
    maxWidth: 320,
  },
};

// ── CSS keyframes injected once via <style> ──────────────
const chartCSS = `
@keyframes healthChartDraw {
  from { stroke-dashoffset: var(--path-len); }
  to   { stroke-dashoffset: 0; }
}
@keyframes healthChartAreaFade {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes healthChartDotPop {
  0%   { r: 0; opacity: 0; }
  60%  { r: 5.5; opacity: 1; }
  100% { r: 4.5; opacity: 1; }
}
@keyframes healthChartGlowPulse {
  0%, 100% { opacity: 0.35; r: 10; }
  50%      { opacity: 0.6; r: 13; }
}
@keyframes healthChartCardIn {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
`;

// inject once
let cssInjected = false;
function injectCSS() {
  if (cssInjected) return;
  cssInjected = true;
  const el = document.createElement('style');
  el.textContent = chartCSS;
  document.head.appendChild(el);
}

// ── Chart Dimensions ─────────────────────────────────────
const W = 540;
const H = 220;
const PAD = { top: 28, right: 24, bottom: 38, left: 48 };
const CW = W - PAD.left - PAD.right;
const CH = H - PAD.top - PAD.bottom;

// ── Sub‑Component: Premium Chart ─────────────────────────

function PremiumChart({
  points,       // [{ x, y, val, label? }] per series
  series,       // [{ key, color, colorRgb, gradId, label }]
  yMin, yMax,
  normalRange,  // { low, high, color } optional green band
  spreadSeries, // { topKey, botKey } optional fill between two series
  dates,        // string[] for x-axis
  animDelay = 0,
}) {
  const svgRef = useRef(null);
  const containerRef = useRef(null);
  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, content: '' });
  const [pathLengths, setPathLengths] = useState({});

  // measure path lengths for stroke anim
  useEffect(() => {
    if (!svgRef.current) return;
    const lengths = {};
    series.forEach((s) => {
      const el = svgRef.current.querySelector(`#path-${s.gradId}`);
      if (el) lengths[s.gradId] = el.getTotalLength();
    });
    setPathLengths(lengths);
  }, [points, series]);

  // Y-axis ticks (5 labels)
  const yTicks = useMemo(() => {
    const count = 5;
    const ticks = [];
    for (let i = 0; i < count; i++) {
      const val = yMax - (i / (count - 1)) * (yMax - yMin);
      const y = PAD.top + (i / (count - 1)) * CH;
      ticks.push({ val: Math.round(val), y });
    }
    return ticks;
  }, [yMin, yMax]);

  // compute normal range band Y coords
  const normalBand = useMemo(() => {
    if (!normalRange) return null;
    const range = yMax - yMin;
    const y1 = PAD.top + ((yMax - normalRange.high) / range) * CH;
    const y2 = PAD.top + ((yMax - normalRange.low) / range) * CH;
    return { y1, y2, height: y2 - y1 };
  }, [normalRange, yMin, yMax]);

  // handle hover
  const handlePointHover = useCallback((e, content, svgX, svgY) => {
    if (!containerRef.current) return;
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    const scaleX = rect.width / W;
    const scaleY = rect.height / H;
    setTooltip({
      show: true,
      x: svgX * scaleX,
      y: svgY * scaleY,
      content,
    });
  }, []);

  const handlePointLeave = useCallback(() => {
    setTooltip({ show: false, x: 0, y: 0, content: '' });
  }, []);

  return (
    <div ref={containerRef} style={{ ...styles.chartScroll, position: 'relative' }}>
      {/* Tooltip */}
      <div style={styles.tooltip(tooltip.x, tooltip.y, tooltip.show)}>
        {tooltip.content}
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        style={styles.svg}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Gradient defs per series */}
          {series.map((s) => (
            <React.Fragment key={s.gradId}>
              {/* Stroke gradient */}
              <linearGradient id={`stroke-${s.gradId}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={s.color} stopOpacity="0.85" />
                <stop offset="50%" stopColor={s.color} stopOpacity="1" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0.7" />
              </linearGradient>
              {/* Area gradient */}
              <linearGradient id={`area-${s.gradId}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity="0.25" />
                <stop offset="60%" stopColor={s.color} stopOpacity="0.06" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0" />
              </linearGradient>
              {/* Glow filter */}
              <filter id={`glow-${s.gradId}`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </React.Fragment>
          ))}

          {/* Spread gradient if provided */}
          {spreadSeries && (
            <linearGradient id="spread-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(343,88%,56%)" stopOpacity="0.08" />
              <stop offset="50%" stopColor="hsl(262,85%,68%)" stopOpacity="0.05" />
              <stop offset="100%" stopColor="hsl(173,85%,45%)" stopOpacity="0.08" />
            </linearGradient>
          )}

          {/* Subtle grid pattern */}
          <pattern id="chartGrid" x={PAD.left} y={PAD.top} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--border-color)" strokeWidth="0.4" opacity="0.5" />
          </pattern>
        </defs>

        {/* Background grid */}
        <rect x={PAD.left} y={PAD.top} width={CW} height={CH} fill="url(#chartGrid)" rx="2" />

        {/* Horizontal grid lines (dashed) */}
        {yTicks.map((tick, i) => (
          <line
            key={i}
            x1={PAD.left}
            y1={tick.y}
            x2={PAD.left + CW}
            y2={tick.y}
            stroke="var(--border-color)"
            strokeWidth="0.6"
            strokeDasharray={i === yTicks.length - 1 ? 'none' : '4 6'}
            opacity={i === yTicks.length - 1 ? 0.6 : 0.35}
          />
        ))}

        {/* Y-axis labels */}
        {yTicks.map((tick, i) => (
          <text
            key={i}
            x={PAD.left - 8}
            y={tick.y + 3.5}
            textAnchor="end"
            fill="var(--text-muted)"
            fontSize="9"
            fontWeight="500"
            fontFamily="var(--font-sans)"
          >
            {tick.val}
          </text>
        ))}

        {/* Normal range band */}
        {normalBand && (
          <rect
            x={PAD.left}
            y={normalBand.y1}
            width={CW}
            height={normalBand.height}
            fill={normalRange.color}
            opacity="0.06"
            rx="3"
          />
        )}
        {normalBand && (
          <>
            <line
              x1={PAD.left} y1={normalBand.y1}
              x2={PAD.left + CW} y2={normalBand.y1}
              stroke={normalRange.color} strokeWidth="0.8" strokeDasharray="3 4" opacity="0.25"
            />
            <line
              x1={PAD.left} y1={normalBand.y1 + normalBand.height}
              x2={PAD.left + CW} y2={normalBand.y1 + normalBand.height}
              stroke={normalRange.color} strokeWidth="0.8" strokeDasharray="3 4" opacity="0.25"
            />
          </>
        )}

        {/* Spread fill between BP lines */}
        {spreadSeries && points[spreadSeries.topKey] && points[spreadSeries.botKey] && (
          <path
            d={buildSpreadPath(
              points[spreadSeries.topKey],
              points[spreadSeries.botKey],
              PAD.top + CH
            )}
            fill="url(#spread-fill)"
            style={{
              animation: `healthChartAreaFade 1s ${animDelay + 0.6}s ease forwards`,
              opacity: 0,
            }}
          />
        )}

        {/* Area fills */}
        {series.map((s) => {
          const pts = points[s.key];
          if (!pts || pts.length < 2) return null;
          return (
            <path
              key={`area-${s.gradId}`}
              d={buildAreaPath(pts, PAD.top + CH)}
              fill={`url(#area-${s.gradId})`}
              style={{
                animation: `healthChartAreaFade 1s ${animDelay + 0.4}s ease forwards`,
                opacity: 0,
              }}
            />
          );
        })}

        {/* Lines */}
        {series.map((s) => {
          const pts = points[s.key];
          if (!pts || pts.length < 2) return null;
          const len = pathLengths[s.gradId] || 800;
          return (
            <path
              key={`line-${s.gradId}`}
              id={`path-${s.gradId}`}
              d={buildSmoothPath(pts)}
              fill="none"
              stroke={`url(#stroke-${s.gradId})`}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter={`url(#glow-${s.gradId})`}
              style={{
                '--path-len': len,
                strokeDasharray: len,
                strokeDashoffset: len,
                animation: `healthChartDraw 1.4s ${animDelay}s cubic-bezier(0.65,0,0.35,1) forwards`,
              }}
            />
          );
        })}

        {/* Data points */}
        {series.map((s) => {
          const pts = points[s.key];
          if (!pts) return null;
          return pts.map((pt, i) => (
            <g
              key={`dot-${s.gradId}-${i}`}
              onMouseEnter={(e) => handlePointHover(e, `${s.label}: ${pt.val}`, pt.x, pt.y)}
              onMouseLeave={handlePointLeave}
              style={{ cursor: 'pointer' }}
            >
              {/* Outer glow ring */}
              <circle
                cx={pt.x} cy={pt.y} r="10"
                fill={s.color}
                opacity="0"
                style={{
                  animation: `healthChartGlowPulse 3s ${animDelay + 1 + i * 0.12}s ease-in-out infinite`,
                }}
              />
              {/* Inner solid dot */}
              <circle
                cx={pt.x} cy={pt.y}
                fill={s.color}
                stroke="var(--bg-secondary)"
                strokeWidth="2"
                style={{
                  r: 0,
                  animation: `healthChartDotPop 0.4s ${animDelay + 1 + i * 0.1}s cubic-bezier(0.34,1.56,0.64,1) forwards`,
                }}
              />
              {/* Invisible hit area */}
              <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
            </g>
          ));
        })}

        {/* X-axis date labels */}
        {dates.map((d, i) => {
          const x = PAD.left + (i / (dates.length - 1 || 1)) * CW;
          return (
            <text
              key={i}
              x={x}
              y={H - 10}
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9.5"
              fontWeight="500"
              fontFamily="var(--font-sans)"
              style={{
                opacity: 0,
                animation: `fadeIn 0.3s ${animDelay + 0.8 + i * 0.06}s ease forwards`,
              }}
            >
              {fmtDate(d)}
            </text>
          );
        })}
      </svg>
    </div>
  );
}


// ── Main Component ───────────────────────────────────────

export default function HealthChart({ logs }) {
  const { t } = useTranslation();

  useEffect(() => { injectCSS(); }, []);

  // Sort logs chronologically (oldest → newest)
  const chartData = useMemo(() => {
    return [...logs].slice(0, 7).reverse();
  }, [logs]);

  // ── Blood Pressure coordinates ──
  const bpResult = useMemo(() => {
    if (chartData.length < 2) return null;

    const allVals = chartData.flatMap((d) => [d.bpSystolic || 120, d.bpDiastolic || 80]);
    const rawMax = Math.max(...allVals, 160);
    const rawMin = Math.min(...allVals, 60);
    const padRange = (rawMax - rawMin) * 0.12;
    const yMax = Math.ceil((rawMax + padRange) / 10) * 10;
    const yMin = Math.floor((rawMin - padRange) / 10) * 10;
    const range = yMax - yMin;

    const sysPoints = [];
    const diaPoints = [];
    const dates = [];

    chartData.forEach((d, i) => {
      const x = PAD.left + (i / (chartData.length - 1 || 1)) * CW;
      const sysVal = d.bpSystolic || 120;
      const diaVal = d.bpDiastolic || 80;
      const sysY = PAD.top + ((yMax - sysVal) / range) * CH;
      const diaY = PAD.top + ((yMax - diaVal) / range) * CH;
      sysPoints.push({ x, y: sysY, val: sysVal });
      diaPoints.push({ x, y: diaY, val: diaVal });
      dates.push(d.date);
    });

    return { sysPoints, diaPoints, dates, yMin, yMax };
  }, [chartData]);

  // ── Glucose coordinates ──
  const glucResult = useMemo(() => {
    if (chartData.length < 2) return null;

    const allVals = chartData.map((d) => d.glucose || 100);
    const rawMax = Math.max(...allVals, 180);
    const rawMin = Math.min(...allVals, 60);
    const padRange = (rawMax - rawMin) * 0.15;
    const yMax = Math.ceil((rawMax + padRange) / 10) * 10;
    const yMin = Math.floor((rawMin - padRange) / 10) * 10;
    const range = yMax - yMin;

    const glucPoints = [];
    const dates = [];

    chartData.forEach((d, i) => {
      const x = PAD.left + (i / (chartData.length - 1 || 1)) * CW;
      const val = d.glucose || 100;
      const y = PAD.top + ((yMax - val) / range) * CH;
      glucPoints.push({ x, y, val });
      dates.push(d.date);
    });

    return { glucPoints, dates, yMin, yMax };
  }, [chartData]);

  // ── Empty State ──
  if (chartData.length < 2) {
    return (
      <div className="glass-card" style={styles.emptyContainer}>
        <div style={styles.emptyIconOuter}>
          <div style={styles.emptyPulseRing} />
          <div style={styles.emptyIconInner}>
            <BarChart3 size={24} />
          </div>
        </div>
        <p style={styles.emptyText}>{t('sum_no_logs')}</p>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.8rem',
          color: 'var(--color-primary)',
          fontWeight: 500,
        }}>
          <TrendingUp size={14} />
          <span>Log at least 2 entries to see trends</span>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>

      {/* ── Blood Pressure Chart ── */}
      {bpResult && (
        <div
          className="glass-card"
          style={{
            ...styles.card,
            animation: 'healthChartCardIn 0.6s ease forwards',
            opacity: 0,
          }}
        >
          <div style={styles.cardHeader}>
            <div style={styles.cardTitleWrap}>
              <div style={styles.iconWrap('var(--color-danger-rgb)')}>
                <Activity size={17} />
              </div>
              <span style={styles.cardTitle}>
                {t('dash_bp')}
                <span style={styles.cardUnit}>mmHg</span>
              </span>
            </div>
          </div>

          <PremiumChart
            points={{ sys: bpResult.sysPoints, dia: bpResult.diaPoints }}
            series={[
              { key: 'sys', color: 'hsl(343,88%,56%)', colorRgb: '244,63,94', gradId: 'bpSys', label: 'Systolic' },
              { key: 'dia', color: 'hsl(173,85%,45%)', colorRgb: '13,148,136', gradId: 'bpDia', label: 'Diastolic' },
            ]}
            yMin={bpResult.yMin}
            yMax={bpResult.yMax}
            dates={bpResult.dates}
            spreadSeries={{ topKey: 'sys', botKey: 'dia' }}
            animDelay={0.15}
          />

          <div style={styles.legend}>
            <span style={styles.legendItem}>
              <span style={styles.legendDot('hsl(343,88%,56%)')} />
              Systolic
            </span>
            <span style={styles.legendItem}>
              <span style={styles.legendDot('hsl(173,85%,45%)')} />
              Diastolic
            </span>
          </div>
        </div>
      )}

      {/* ── Glucose Chart ── */}
      {glucResult && (
        <div
          className="glass-card"
          style={{
            ...styles.card,
            animation: 'healthChartCardIn 0.6s 0.15s ease forwards',
            opacity: 0,
          }}
        >
          <div style={styles.cardHeader}>
            <div style={styles.cardTitleWrap}>
              <div style={styles.iconWrap('var(--color-success-rgb)')}>
                <Droplets size={17} />
              </div>
              <span style={styles.cardTitle}>
                {t('dash_glucose')}
                <span style={styles.cardUnit}>mg/dL</span>
              </span>
            </div>
          </div>

          <PremiumChart
            points={{ gluc: glucResult.glucPoints }}
            series={[
              { key: 'gluc', color: 'hsl(148,80%,46%)', colorRgb: '16,185,129', gradId: 'glucose', label: 'Glucose' },
            ]}
            yMin={glucResult.yMin}
            yMax={glucResult.yMax}
            dates={glucResult.dates}
            normalRange={{ low: 70, high: 140, color: 'hsl(148,80%,46%)' }}
            animDelay={0.35}
          />

          <div style={styles.legend}>
            <span style={styles.legendItem}>
              <span style={styles.legendDot('hsl(148,80%,46%)')} />
              Glucose Level
            </span>
            <span style={styles.legendItem}>
              <span style={{
                width: 16,
                height: 8,
                borderRadius: 2,
                backgroundColor: 'hsla(148,80%,46%,0.12)',
                border: '1px solid hsla(148,80%,46%,0.25)',
              }} />
              Normal (70–140)
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
