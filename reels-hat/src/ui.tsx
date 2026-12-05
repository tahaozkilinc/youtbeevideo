import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';

export const FPS = 30;
export const C = {
  bg1: '#0A0F1F',
  bg2: '#16203F',
  gold: '#F2B84B',
  white: '#FFFFFF',
  mute: '#9FB0D0',
  card: 'rgba(255,255,255,0.08)',
  line: 'rgba(255,255,255,0.14)',
};
export const FONT = "Inter, 'DejaVu Sans', Arial, sans-serif";
export const sec = (s: number) => Math.round(s * FPS);
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const drift = (f * 0.7) % 120;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 78% ${22 + Math.sin(f / 80) * 7}%, #25356B 0%, ${C.bg2} 38%, ${C.bg1} 82%)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -120,
          backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`,
          backgroundSize: '120px 120px',
          transform: `translate(${-drift}px, ${-drift}px)`,
          opacity: 0.3,
        }}
      />
    </AbsoluteFill>
  );
};

export const Header: React.FC<{left: string; right: string}> = ({left, right}) => (
  <div
    style={{
      position: 'absolute',
      left: 80,
      right: 80,
      top: 210,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: 34,
      fontWeight: 800,
      letterSpacing: 8,
      zIndex: 5,
    }}
  >
    <div style={{color: C.gold}}>{left}</div>
    <div style={{color: C.mute}}>{right}</div>
  </div>
);

export const Scene: React.FC<{from: number; to: number; fadeIn?: boolean; children: React.ReactNode}> = ({
  from,
  to,
  fadeIn = true,
  children,
}) => {
  const f = useCurrentFrame();
  const a = sec(from);
  const b = sec(to);
  if (f < a - 1 || f > b + 1) return null;
  const o = interpolate(f, [a, a + (fadeIn ? 7 : 1), b - 7, b], [fadeIn ? 0 : 1, 1, 1, 0], clamp);
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

export const Stage: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 22}) => (
  <div
    style={{
      position: 'absolute',
      left: 80,
      right: 80,
      top: 330,
      height: 1040,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap,
    }}
  >
    {children}
  </div>
);

export const Appear: React.FC<{
  at: number;
  children: React.ReactNode;
  instant?: boolean;
  dy?: number;
  dimAt?: number;
  style?: React.CSSProperties;
}> = ({at, children, instant, dy = 60, dimAt, style}) => {
  const f = useCurrentFrame();
  const local = f - sec(at);
  const p = instant ? 1 : spring({frame: local, fps: FPS, config: {damping: 14, stiffness: 140, mass: 0.8}});
  const op = instant ? 1 : interpolate(local, [0, 6], [0, 1], clamp);
  const dim = dimAt === undefined ? 1 : interpolate(f - sec(dimAt), [0, 10], [1, 0.3], clamp);
  return <div style={{opacity: op * dim, transform: `translateY(${(1 - p) * dy}px)`, ...style}}>{children}</div>;
};

export const Row: React.FC<{at: number; title: string; sub?: string; tag?: string; size?: number}> = ({
  at,
  title,
  sub,
  tag,
  size = 64,
}) => (
  <Appear at={at} dy={50}>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 30,
        background: 'rgba(10,15,31,0.62)',
        border: `2px solid ${C.line}`,
        borderLeft: `10px solid ${C.gold}`,
        borderRadius: 24,
        padding: '24px 36px',
      }}
    >
      {tag ? <div style={{fontSize: 56, fontWeight: 900, color: C.gold, minWidth: 150}}>{tag}</div> : null}
      <div>
        <div style={{fontSize: size, fontWeight: 800, color: C.white, lineHeight: 1.05}}>{title}</div>
        {sub ? <div style={{fontSize: 38, color: C.mute, marginTop: 10, fontWeight: 500}}>{sub}</div> : null}
      </div>
    </div>
  </Appear>
);

export const Label: React.FC<{at: number; text: string; color?: string; size?: number}> = ({
  at,
  text,
  color = C.mute,
  size = 46,
}) => (
  <Appear at={at} dy={30}>
    <div style={{fontSize: size, fontWeight: 800, color, letterSpacing: 6}}>{text}</div>
  </Appear>
);

export const BigNum: React.FC<{
  at: number;
  value: number;
  decimals?: number;
  prefix?: string;
  unit?: string;
  size?: number;
  color?: string;
  instant?: boolean;
  from?: number;
}> = ({at, value, decimals = 0, prefix = '', unit, size = 300, color = C.gold, instant, from = 0}) => {
  const f = useCurrentFrame();
  const local = f - sec(at);
  const p = interpolate(local, [0, 26], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const s = instant ? 1 : spring({frame: local, fps: FPS, config: {damping: 12, stiffness: 120}});
  const shown = (from + (value - from) * p).toFixed(decimals).replace('.', ',');
  return (
    <div
      style={{
        opacity: instant ? 1 : interpolate(local, [0, 5], [0, 1], clamp),
        transform: `scale(${0.85 + 0.15 * s})`,
        transformOrigin: 'left center',
      }}
    >
      <div style={{fontSize: size, fontWeight: 900, color, letterSpacing: -6, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>
        {prefix}
        {shown}
      </div>
      {unit ? (
        <div style={{fontSize: Math.round(size * 0.24), fontWeight: 800, color: C.white, letterSpacing: 4, marginTop: 22}}>{unit}</div>
      ) : null}
    </div>
  );
};

export const Bar: React.FC<{at: number; label: string; pct: number; display: string; color?: string}> = ({
  at,
  label,
  pct,
  display,
  color = C.gold,
}) => {
  const f = useCurrentFrame();
  const local = f - sec(at);
  const w = interpolate(local, [0, 34], [0, pct], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <Appear at={at} dy={30}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12}}>
        <div style={{fontSize: 44, fontWeight: 800, color: C.white}}>{label}</div>
        <div style={{fontSize: 84, fontWeight: 900, color}}>{display}</div>
      </div>
      <div style={{height: 44, borderRadius: 22, background: 'rgba(255,255,255,0.14)', overflow: 'hidden'}}>
        <div style={{width: `${w}%`, height: '100%', borderRadius: 22, background: color}} />
      </div>
    </Appear>
  );
};

/** Tam ekran fotograf: yavas yakinlasma + karartma */
export const Photo: React.FC<{src: string; from: number; to: number; focusY?: number; dark?: number}> = ({
  src,
  from,
  to,
  focusY = 50,
  dark = 0.62,
}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [sec(from), sec(to)], [1.06, 1.22], clamp);
  return (
    <AbsoluteFill>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: `50% ${focusY}%`,
          transform: `scale(${t})`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(10,15,31,${dark - 0.2}) 0%, rgba(10,15,31,${dark}) 45%, rgba(10,15,31,${dark + 0.25}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

export type Cap = {text: string; startMs: number; endMs: number};

export const makePages = (caps: Cap[]): Cap[][] => {
  const out: Cap[][] = [];
  let cur: Cap[] = [];
  caps.forEach((c) => {
    cur.push(c);
    if (cur.length >= 4 || /[.,:?!]$/.test(c.text)) {
      out.push(cur);
      cur = [];
    }
  });
  if (cur.length) out.push(cur);
  return out;
};

export const Captions: React.FC<{pages: Cap[][]}> = ({pages}) => {
  const f = useCurrentFrame();
  const t = (f / FPS) * 1000;
  let pi = -1;
  for (let i = 0; i < pages.length; i++) {
    if (pages[i][0].startMs - 60 <= t) pi = i;
  }
  if (pi < 0) return null;
  const page = pages[pi];
  if (t > page[page.length - 1].endMs + 500) return null;
  let ai = 0;
  page.forEach((w, i) => {
    if (w.startMs <= t) ai = i;
  });
  return (
    <div
      style={{
        position: 'absolute',
        left: 80,
        right: 80,
        bottom: 340,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '4px 40px',
        zIndex: 6,
      }}
    >
      {page.map((w, i) => {
        const active = i === ai;
        const since = f - Math.round((w.startMs / 1000) * FPS);
        const s = active ? spring({frame: since, fps: FPS, config: {damping: 10, stiffness: 220, mass: 0.6}}) : 1;
        const scale = active ? 0.86 + 0.2 * s : 1;
        return (
          <span
            key={`${pi}-${i}`}
            style={{
              display: 'inline-block',
              fontSize: 92,
              fontWeight: 900,
              lineHeight: 1.15,
              color: active ? C.gold : C.white,
              opacity: i > ai ? 0.6 : 1,
              transform: `scale(${scale})`,
              textShadow: '0 5px 0 rgba(0,0,0,0.55), 0 0 28px rgba(0,0,0,0.7)',
            }}
          >
            {w.text.replace(/[.,:?!]+$/, '')}
          </span>
        );
      })}
    </div>
  );
};
