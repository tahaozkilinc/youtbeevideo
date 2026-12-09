import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {Appear, Bar, Bg, BigNum, C, Captions, FONT, FPS, Header, Label, Photo, Stage, clamp, makePages, sec, type Cap} from '../ui';
import captionsJson from './captions.json';

export {FPS};
export const DURATION = 1110;
const pages = makePages(captionsJson as Cap[]);

// Hizli sahne: 2 karelik gecis, beyaz flas, giriste "punch" zoom.
const Fast: React.FC<{from: number; to: number; children: React.ReactNode}> = ({from, to, children}) => {
  const f = useCurrentFrame();
  const a = sec(from);
  const b = sec(to);
  if (f < a || f > b) return null;
  const l = f - a;
  const s = spring({frame: l, fps: FPS, config: {damping: 11, stiffness: 220, mass: 0.7}});
  const scale = 1.1 - 0.1 * s;
  const flash = interpolate(l, [0, 5], [0.5, 0], clamp);
  const out = interpolate(f, [b - 2, b], [1, 0], clamp);
  return (
    <AbsoluteFill style={{opacity: out}}>
      <AbsoluteFill style={{transform: `scale(${scale})`}}>{children}</AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: flash, zIndex: 9, pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

const Big: React.FC<{at: number; text: string; color?: string; size?: number}> = ({at, text, color = C.white, size = 200}) => (
  <Appear at={at} dy={40}>
    <div style={{fontSize: size, fontWeight: 900, color, lineHeight: 0.98, letterSpacing: -4}}>{text}</div>
  </Appear>
);

export const Koc04: React.FC = () => {
  return (
    <AbsoluteFill style={{fontFamily: FONT, backgroundColor: C.bg1}}>
      <Bg />
      <Audio src={staticFile('v04/vo.mp3')} />

      {/* 1 kanca */}
      <Fast from={0} to={2.7}>
        <Photo src="v02/koc_hq.jpg" from={0} to={2.7} focusY={45} dark={0.62} />
        <Stage gap={16}>
          <Label at={0} text="KOÇ HOLDİNG | 2025 GELİRİ" size={38} />
          <BigNum at={0} value={64.3} decimals={1} size={320} instant from={50} />
          <Appear at={0} instant>
            <div style={{fontSize: 90, fontWeight: 900, color: C.white, letterSpacing: 4}}>MİLYAR DOLAR</div>
          </Appear>
        </Stage>
      </Fast>
      <Fast from={2.7} to={4.6}>
        <Stage gap={10}>
          <Label at={2.7} text="BİR DÜKKÂNDAN BAŞLADI" size={40} />
          <Big at={2.7} text="KOÇ" color={C.gold} size={420} />
          <Big at={3.2} text="AİLESİ" size={170} />
        </Stage>
      </Fast>

      {/* 2 1926 / 1963 */}
      <Fast from={4.6} to={7.4}>
        <Stage gap={10}>
          <BigNum at={4.6} value={1926} size={330} from={1900} />
          <Big at={5.0} text="Ankara'da küçük bir dükkân" size={90} />
        </Stage>
      </Fast>
      <Fast from={7.4} to={10.1}>
        <Photo src="v04/arcelik.jpg" from={7.4} to={10.1} focusY={50} dark={0.6} />
        <Stage gap={10}>
          <BigNum at={7.4} value={1963} size={330} from={1940} />
          <Big at={7.9} text="Türkiye'nin ilk holdingi" size={92} />
        </Stage>
      </Fast>

      {/* 3 Tupras */}
      <Fast from={10.1} to={13.2}>
        <Photo src="v02/tupras_pd.jpg" from={10.1} to={13.2} focusY={55} dark={0.55} />
        <Stage gap={10}>
          <Label at={10.1} text="2005" size={60} />
          <Big at={10.2} text="TÜPRAŞ" color={C.gold} size={230} />
          <Big at={10.8} text="İHALESİ" size={200} />
        </Stage>
      </Fast>
      <Fast from={13.2} to={16.7}>
        <Photo src="v02/tupras_pd.jpg" from={13.2} to={16.7} focusY={30} dark={0.62} />
        <Stage gap={14}>
          <BigNum at={13.2} value={4.14} decimals={2} size={300} unit="MİLYAR DOLAR" from={0} />
          <Appear at={14.5} dy={30}>
            <div style={{fontSize: 62, fontWeight: 900, color: C.white, marginTop: 30}}>Rakip teklif: 4,12 milyar $</div>
          </Appear>
        </Stage>
      </Fast>

      {/* 4 ortaklik */}
      <Fast from={16.7} to={19.0}>
        <Photo src="v04/omer.jpg" from={16.7} to={19.0} focusY={25} dark={0.7} />
        <Stage gap={30}>
          <Label at={16.7} text="AİLE ŞİRKETİ, KOÇ HOLDİNG'DE" size={36} />
          <Bar at={16.8} label="Pay" pct={43.75} display="%43,75" />
        </Stage>
      </Fast>
      <Fast from={19.0} to={21.5}>
        <Photo src="v04/rahmi.jpg" from={19.0} to={21.5} focusY={60} dark={0.72} />
        <Stage gap={30}>
          <Label at={19.0} text="RAHMİ M. KOÇ (MÜZE HEYKELİ)" size={32} />
          <Bar at={19.1} label="Oy hakkı" pct={55.62} display="%55,62" color={C.white} />
        </Stage>
      </Fast>

      {/* 5 Forbes */}
      <Fast from={21.5} to={24.4}>
        <Stage gap={10}>
          <Label at={21.5} text="FORBES | 2025" size={44} />
          <Big at={21.6} text="3 İSİM" color={C.gold} size={300} />
          <Big at={22.2} text="milyarderler listesinde" size={80} />
        </Stage>
      </Fast>
      <Fast from={24.4} to={26.8}>
        <Stage gap={10}>
          <BigNum at={24.4} value={9.1} decimals={1} size={380} unit="MİLYAR DOLAR" from={0} />
          <Label at={25.6} text="TOPLAM, TAHMİNİ" size={34} />
        </Stage>
      </Fast>

      {/* 6 gundem */}
      <Fast from={26.8} to={30.2}>
        <Stage gap={10}>
          <Label at={26.8} text="GÜNDEMDE NE VAR?" size={44} />
          <Big at={27.0} text="ALİ KOÇ" color={C.gold} size={260} />
          <Big at={28.2} text="7 yıllık Fenerbahçe başkanlığı bitti" size={78} />
        </Stage>
      </Fast>
      <Fast from={30.2} to={33.4}>
        <Stage gap={10}>
          <Label at={30.2} text="ARALIK 2026" size={50} />
          <Big at={30.4} text="CEO" color={C.gold} size={420} />
          <Big at={31.3} text="DEĞİŞTİ" size={200} />
        </Stage>
      </Fast>

      {/* 7 CTA */}
      <Fast from={33.4} to={37}>
        <Stage gap={20}>
          <Big at={33.4} text="Sıradaki aile hangisi?" size={150} />
          <Big at={34.6} text="Yorumlara yaz" color={C.gold} size={110} />
          <Label at={35.2} text="KAYNAKLAR AÇIKLAMADA" size={32} />
        </Stage>
      </Fast>

      <Header left="KÖKLÜ AİLELER" right="01 / 10" />
      <Captions pages={pages} />
    </AbsoluteFill>
  );
};
