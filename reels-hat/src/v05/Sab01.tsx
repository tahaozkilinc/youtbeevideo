import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {Appear, Bar, Bg, BigNum, C, Captions, FONT, FPS, Header, Label, Photo, Stage, clamp, makePages, sec, type Cap} from '../uiSab';
import captionsJson from './captions.json';

export {FPS};
export const DURATION = 1210;
const pages = makePages(captionsJson as Cap[]);

// Hizli sahne: 2 karelik gecis, beyaz flas, giriste "punch" zoom.
const Fast: React.FC<{from: number; to: number; children: React.ReactNode}> = ({from, to, children}) => {
  const f = useCurrentFrame();
  const a = sec(from);
  const b = sec(to);
  if (f < a || f > b) return null;
  const l = f - a;
  const s = spring({frame: l, fps: FPS, config: {damping: 30, stiffness: 260, mass: 0.6}});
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

export const Sab01: React.FC = () => {
  return (
    <AbsoluteFill style={{fontFamily: FONT, backgroundColor: C.bg1}}>
      <Bg />
      <Audio src={staticFile('v05/vo.mp3')} />

      <Fast from={0} to={4.5}>
        <Photo src="v05/atli.jpg" from={0} to={4.5} focusY={40} dark={0.66} />
        <Stage gap={14}>
          <Label at={0} text="SABANCI | 2025 BİRLEŞİK GELİR" size={34} />
          <BigNum at={0} value={1.624} decimals={3} size={300} instant from={0.9} />
          <Appear at={0} instant>
            <div style={{fontSize: 84, fontWeight: 900, color: C.white, letterSpacing: 3}}>TRİLYON LİRA</div>
          </Appear>
        </Stage>
      </Fast>
      <Fast from={4.5} to={6.5}>
        <Stage gap={10}>
          <Label at={4.5} text="PAMUK TÜCCARINDAN HOLDİNGE" size={38} />
          <Big at={4.5} text="SABANCI" color={C.gold} size={215} />
          <Big at={5.0} text="AİLESİ" size={170} />
        </Stage>
      </Fast>

      <Fast from={6.5} to={9.2}>
        <Photo src="v05/yali.jpg" from={6.5} to={9.2} focusY={60} dark={0.66} />
        <Stage gap={10}>
          <BigNum at={6.5} value={1925} size={330} from={1900} />
          <Big at={6.9} text="Adana'da pamuk ticareti" size={88} />
        </Stage>
      </Fast>
      <Fast from={9.2} to={10.9}>
        <Stage gap={14}>
          <Label at={9.2} text="1948 | SABANCI'NIN İLK BANKASI" size={36} />
          <Big at={9.25} text="AKBANK" color={C.gold} size={200} />
          <Big at={9.6} text="kuruldu" size={96} />
        </Stage>
      </Fast>
      <Fast from={10.9} to={12.7}>
        <Stage gap={10}>
          <BigNum at={10.9} value={1967} size={330} from={1950} />
          <Big at={11.2} text="Sabancı Holding" size={96} />
        </Stage>
      </Fast>
      <Fast from={12.7} to={14.4}>
        <Stage gap={10}>
          <BigNum at={12.7} value={1997} size={330} from={1980} />
          <Big at={13.0} text="Borsaya açıldı" size={96} />
        </Stage>
      </Fast>

      <Fast from={14.4} to={17.5}>
        <Photo src="v05/muze.jpg" from={14.4} to={17.5} focusY={50} dark={0.72} />
        <Stage gap={30}>
          <Label at={14.4} text="HALKA AÇIK PAY | 2025 SONU" size={36} />
          <Bar at={14.5} label="Halka açık hisse" pct={53.2} display="%53,2" />
        </Stage>
      </Fast>
      <Fast from={17.5} to={21.0}>
        <Stage gap={10}>
          <Label at={17.5} text="SABANCI AİLESİ" size={40} />
          <Big at={17.6} text="ORTAK" color={C.gold} size={210} />
          <Big at={18.0} text="KONTROL" size={190} />
          <Big at={19.4} text="Çoğunluk hissedarı" size={70} />
        </Stage>
      </Fast>

      <Fast from={21.0} to={22.5}>
        <Stage gap={10}>
          <BigNum at={21.0} value={18} size={420} unit="ÜLKEDE FAALİYET" from={0} />
        </Stage>
      </Fast>
      <Fast from={22.5} to={24.1}>
        <Stage gap={10}>
          <Label at={22.5} text="2025 SONU" size={36} />
          <BigNum at={22.5} value={63} size={400} unit="BİNDEN FAZLA ÇALIŞAN" from={0} prefix="+" />
        </Stage>
      </Fast>
      <Fast from={24.1} to={26.6}>
        <Stage gap={10}>
          <Label at={24.1} text="KONSOLİDE NET KÂR | 2025" size={38} />
          <BigNum at={24.1} value={3.8} decimals={1} size={380} unit="MİLYAR TL" from={0} />
        </Stage>
      </Fast>
      <Fast from={26.6} to={30.2}>
        <Photo src="v05/atli.jpg" from={26.6} to={30.2} focusY={30} dark={0.68} />
        <Stage gap={12}>
          <Label at={26.6} text="NET VARLIK DEĞERİ (NAV)" size={38} />
          <BigNum at={26.7} value={9.6} decimals={1} size={380} unit="MİLYAR DOLAR" from={0} />
          <Label at={28.6} text="NAKİT HARİÇ, 2025 SONU" size={30} />
        </Stage>
      </Fast>

      <Fast from={30.2} to={33.2}>
        <Stage gap={10}>
          <Label at={30.2} text="GÜNDEMDE NE VAR?" size={44} />
          <Big at={30.3} text="GÜLER" color={C.gold} size={210} />
          <Big at={30.5} text="SABANCI" size={190} />
          <Big at={31.8} text="başkanlığı bıraktı" size={78} />
        </Stage>
      </Fast>
      <Fast from={33.2} to={37.2}>
        <Stage gap={10}>
          <Label at={33.2} text="İLK KEZ AİLE DIŞINDAN" size={42} />
          <Big at={33.5} text="HAYRİ" color={C.gold} size={210} />
          <Big at={34.0} text="ÇULHACI" size={175} />
          <Big at={35.6} text="Yönetim kurulu başkanı" size={70} />
        </Stage>
      </Fast>

      <Fast from={37.2} to={40.3}>
        <Stage gap={20}>
          <Big at={37.2} text="Sıradaki aile hangisi?" size={150} />
          <Big at={38.3} text="Yorumlara yaz" color={C.gold} size={110} />
          <Label at={38.9} text="KAYNAKLAR AÇIKLAMADA" size={32} />
        </Stage>
      </Fast>

      <Header left="KÖKLÜ AİLELER" right="02 / 10" />
      <Captions pages={pages} />
    </AbsoluteFill>
  );
};
