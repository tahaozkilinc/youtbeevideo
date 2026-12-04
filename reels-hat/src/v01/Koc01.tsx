import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import captionsJson from './captions.json';

export const FPS = 30;
export const DURATION = 1800;

const C = {
  bg1: '#0A0F1F',
  bg2: '#16203F',
  gold: '#F2B84B',
  white: '#FFFFFF',
  mute: '#9FB0D0',
  card: 'rgba(255,255,255,0.07)',
  line: 'rgba(255,255,255,0.14)',
};
const FONT = "Inter, 'DejaVu Sans', Arial, sans-serif";
const sec = (s: number) => Math.round(s * FPS);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/* ---------- genel yardimcilar ---------- */

const Bg: React.FC = () => {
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

const Header: React.FC = () => (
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
    }}
  >
    <div style={{color: C.gold}}>KÖKLÜ AİLELER</div>
    <div style={{color: C.mute}}>01 / 10</div>
  </div>
);

const Scene: React.FC<{from: number; to: number; fadeIn?: boolean; children: React.ReactNode}> = ({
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

const Stage: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 22}) => (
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

const Appear: React.FC<{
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
  return (
    <div style={{opacity: op * dim, transform: `translateY(${(1 - p) * dy}px)`, ...style}}>{children}</div>
  );
};

const Year: React.FC<{at: number; value: number; size?: number; color?: string}> = ({
  at,
  value,
  size = 300,
  color = C.gold,
}) => {
  const f = useCurrentFrame();
  const local = f - sec(at);
  const p = interpolate(local, [0, 22], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const shown = Math.round(value - (1 - p) * 40);
  const s = spring({frame: local, fps: FPS, config: {damping: 12, stiffness: 120}});
  return (
    <div
      style={{
        fontSize: size,
        fontWeight: 900,
        color,
        letterSpacing: -6,
        lineHeight: 1,
        transform: `scale(${0.85 + 0.15 * s})`,
        opacity: interpolate(local, [0, 5], [0, 1], clamp),
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {shown}
    </div>
  );
};

const Row: React.FC<{at: number; title: string; sub?: string; tag?: string; size?: number}> = ({
  at,
  title,
  sub,
  tag,
  size = 60,
}) => (
  <Appear at={at} dy={50}>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 30,
        background: C.card,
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

const Label: React.FC<{at: number; text: string; color?: string; size?: number}> = ({
  at,
  text,
  color = C.mute,
  size = 46,
}) => (
  <Appear at={at} dy={30}>
    <div style={{fontSize: size, fontWeight: 800, color, letterSpacing: 6}}>{text}</div>
  </Appear>
);

/* ---------- altyazi ---------- */

type Cap = {text: string; startMs: number; endMs: number};
const caps = captionsJson as Cap[];
const pages: Cap[][] = (() => {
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
})();

const Captions: React.FC = () => {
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

/* ---------- ana kompozisyon ---------- */

export const Koc01: React.FC = () => {
  return (
    <AbsoluteFill style={{fontFamily: FONT, backgroundColor: C.bg1}}>
      <Bg />
      <Header />
      <Audio src={staticFile('v01/vo_raw.mp3')} />

      {/* 1. Kanca */}
      <Scene from={0} to={6.3} fadeIn={false}>
        <Stage gap={26}>
          <Appear at={0} instant dimAt={4.1}>
            <div style={{fontSize: 130, fontWeight: 900, color: C.white, lineHeight: 1.02}}>BİR DÜKKÂN</div>
          </Appear>
          <Appear at={2.1} dimAt={4.1}>
            <div style={{fontSize: 130, fontWeight: 900, color: C.gold, lineHeight: 1.02}}>BİR HOLDİNG</div>
          </Appear>
          <Appear at={4.1} dy={90}>
            <div style={{fontSize: 340, fontWeight: 900, color: C.white, lineHeight: 1, letterSpacing: -8}}>KOÇ</div>
          </Appear>
        </Stage>
      </Scene>

      {/* 2. 1926 */}
      <Scene from={6.3} to={12.5}>
        <Stage>
          <Year at={6.3} value={1926} size={330} />
          <Label at={7.4} text="ANKARA" color={C.gold} />
          <Row at={8.0} title="Vehbi Koç" sub="Koç Topluluğu'nun kurucusu" />
          <Row at={9.3} title="Babasının adını taşıyan dükkân" size={52} />
          <Row at={10.6} title="Ticaret siciline kayıt" sub="31 Mayıs 1926" />
        </Stage>
      </Scene>

      {/* 3. 1963 */}
      <Scene from={12.5} to={15.5}>
        <Stage>
          <Year at={12.55} value={1963} size={330} />
          <Appear at={14.0}>
            <div style={{fontSize: 110, fontWeight: 900, color: C.white, lineHeight: 1.02}}>Koç Holding kuruldu</div>
          </Appear>
          <Label at={14.5} text="TÜRKİYE'NİN İLK HOLDİNGİ" color={C.gold} size={40} />
        </Stage>
      </Scene>

      {/* 4. Bugun cati altinda */}
      <Scene from={15.5} to={21.7}>
        <Stage gap={18}>
          <Label at={15.6} text="BUGÜN BU ÇATI ALTINDA" color={C.gold} size={42} />
          <Row at={17.1} title="Arçelik" sub="Beyaz eşya" size={64} />
          <Row at={18.0} title="Tofaş" sub="Otomotiv" size={64} />
          <Row at={18.7} title="Ford Otosan" sub="Otomotiv" size={64} />
          <Row at={19.75} title="Tüpraş" sub="Enerji ve rafineri" size={64} />
          <Row at={20.5} title="Yapı Kredi" sub="Bankacılık" size={64} />
        </Stage>
      </Scene>

      {/* 5. 2006 */}
      <Scene from={21.7} to={28.3}>
        <Stage>
          <Year at={21.75} value={2006} size={330} />
          <Label at={22.5} text="İKİ BÜYÜK HAMLE" color={C.gold} />
          <Row at={23.75} title="Tüpraş" sub="Koç Topluluğu'na geçti" size={66} />
          <Row at={25.9} title="Koçbank + Yapı Kredi" sub="Birleşme" size={58} />
        </Stage>
      </Scene>

      {/* 6. 2024 Beko */}
      <Scene from={28.3} to={32.4}>
        <Stage>
          <Year at={28.3} value={2024} size={330} />
          <Label at={29.4} text="ARÇELİK'İN KÜRESEL MARKASI" size={40} />
          <Appear at={31.2} dy={100}>
            <div style={{fontSize: 250, fontWeight: 900, color: C.white, lineHeight: 1, letterSpacing: -6}}>BEKO</div>
          </Appear>
        </Stage>
      </Scene>

      {/* 7. Kultur */}
      <Scene from={32.4} to={39.1}>
        <Stage gap={26}>
          <Label at={32.5} text="KÜLTÜRE YATIRIM" color={C.gold} />
          <Row at={34.4} tag="1980" title="Sadberk Hanım Müzesi" sub="Türkiye'nin ilk özel müzesi" size={52} />
          <Row at={35.8} tag="1993" title="Koç Üniversitesi" size={52} />
          <Row at={37.2} tag="1994" title="Rahmi M. Koç Müzesi" sub="Hasköy, İstanbul" size={52} />
        </Stage>
      </Scene>

      {/* 8. Gundem: Fenerbahce */}
      <Scene from={39.1} to={46.5}>
        <Stage gap={28}>
          <Appear at={39.15}>
            <div style={{fontSize: 118, fontWeight: 900, color: C.gold, lineHeight: 1.02}}>Gündemde ne oldu?</div>
          </Appear>
          <Row at={40.6} title="Ali Koç" sub="Fenerbahçe başkanlığı, 2018 - 2025" size={70} />
          <Row at={43.6} title="Eylül 2025 seçimi" sub="Yedi yıllık dönem sona erdi" size={54} />
        </Stage>
      </Scene>

      {/* 9. Gundem: CEO degisimi */}
      <Scene from={46.5} to={55.3}>
        <Stage gap={26}>
          <Appear at={46.45}>
            <div style={{fontSize: 96, fontWeight: 900, color: C.gold, lineHeight: 1.02}}>Aralık 2026</div>
          </Appear>
          <Appear at={49.1}>
            <div style={{fontSize: 84, fontWeight: 900, color: C.white, lineHeight: 1.05}}>Koç Holding CEO görevi değişti</div>
          </Appear>
          <Row at={51.0} title="Levent Çakıroğlu" sub="Önceki CEO" size={58} />
          <Row at={52.5} title="Özgür Burak Akkol" sub="CEO vekili" size={58} />
        </Stage>
      </Scene>

      {/* 10. Kapanis */}
      <Scene from={55.3} to={60}>
        <Stage gap={30}>
          <Appear at={55.35}>
            <div style={{fontSize: 130, fontWeight: 900, color: C.white, lineHeight: 1.02}}>Sıradaki aile hangisi?</div>
          </Appear>
          <Appear at={57.0}>
            <div style={{fontSize: 100, fontWeight: 900, color: C.gold, lineHeight: 1.02}}>Yorumlara yaz</div>
          </Appear>
          <Label at={58.0} text="KAYNAKLAR AÇIKLAMADA" size={34} />
        </Stage>
      </Scene>

      <Captions />
    </AbsoluteFill>
  );
};
