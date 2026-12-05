import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {
  Appear,
  Bar,
  Bg,
  BigNum,
  C,
  Captions,
  FONT,
  FPS,
  Header,
  Label,
  Photo,
  Row,
  Scene,
  Stage,
  makePages,
  type Cap,
} from '../ui';
import captionsJson from './captions.json';

export {FPS};
export const DURATION = 1950;
const pages = makePages(captionsJson as Cap[]);

export const Koc02: React.FC = () => {
  return (
    <AbsoluteFill style={{fontFamily: FONT, backgroundColor: C.bg1}}>
      <Bg />
      <Audio src={staticFile('v02/vo.mp3')} />

      {/* 1. Kanca: 64,3 milyar dolar */}
      <Scene from={0} to={7.3} fadeIn={false}>
        <Photo src="v02/koc_hq.jpg" from={0} to={7.3} focusY={45} dark={0.6} />
        <Stage gap={20}>
          <Label at={0} text="KOÇ HOLDİNG | 2025 GELİRİ" color={C.gold} size={38} />
          <BigNum at={0} value={64.3} decimals={1} size={300} instant from={52} />
          <Appear at={0} instant>
            <div style={{fontSize: 84, fontWeight: 900, color: C.white, letterSpacing: 4}}>MİLYAR DOLAR</div>
          </Appear>
          <Appear at={5.0} dy={80}>
            <div style={{fontSize: 220, fontWeight: 900, color: C.white, lineHeight: 1, letterSpacing: -6, marginTop: 40}}>KOÇ</div>
          </Appear>
        </Stage>
      </Scene>

      {/* 2. 1926 ve 1963 */}
      <Scene from={7.3} to={16.3}>
        <Stage gap={34}>
          <Label at={7.4} text="BİR DÜKKÂNDAN HOLDİNGE" color={C.gold} />
          <Row at={8.2} tag="1926" title="Dükkân kaydı" sub="Ankara, babasının adını taşıyan dükkân" size={64} />
          <Row at={13.4} tag="1963" title="Koç Holding kuruldu" sub="Türkiye'nin ilk holdingi" size={64} />
        </Stage>
      </Scene>

      {/* 3. Tupras ihalesi (gercek fotograf) */}
      <Scene from={16.3} to={28.1}>
        <Photo src="v02/tupras_pd.jpg" from={16.3} to={28.1} focusY={55} dark={0.56} />
        <Stage gap={26}>
          <Label at={16.4} text="2005 | TÜPRAŞ İHALESİ" color={C.gold} size={42} />
          <Row at={18.7} title="Koç + Shell" sub="Yüzde 51 hisse için" size={72} />
          <BigNum at={21.3} value={4.14} decimals={2} size={260} unit="MİLYAR DOLAR" />
          <Row at={24.0} title="Rakip ortaklık: 4,12 milyar $" sub="Çalık + Indian Oil, 10. tur teklifi" size={52} />
        </Stage>
      </Scene>

      {/* 4. Ortaklik yapisi */}
      <Scene from={28.1} to={38.7}>
        <Stage gap={40}>
          <Appear at={28.15}>
            <div style={{fontSize: 108, fontWeight: 900, color: C.gold, lineHeight: 1.02}}>Aile ne kadarına sahip?</div>
          </Appear>
          <Label at={30.3} text="FAMILY DANIŞMANLIK, KOÇ HOLDİNG'DE" size={34} />
          <Bar at={33.9} label="Pay" pct={43.75} display="%43,75" />
          <Bar at={35.6} label="Oy hakkı" pct={55.62} display="%55,62" color={C.white} />
          <Label at={37.3} text="KOÇ HOLDİNG YATIRIMCI İLİŞKİLERİ, KASIM 2026" size={28} />
        </Stage>
      </Scene>

      {/* 5. Forbes */}
      <Scene from={38.7} to={46.2}>
        <Stage gap={30}>
          <Label at={38.8} text="FORBES | 2025 LİSTESİ" color={C.gold} size={42} />
          <Row at={41.4} title="Ailenin 3 ismi" sub="Dünya milyarderler listesinde" size={70} />
          <BigNum at={42.6} value={9.1} decimals={1} size={300} unit="MİLYAR DOLAR TOPLAM SERVET" />
          <Label at={44.6} text="TAHMİNİ DEĞER, NİSAN 2025" size={30} />
        </Stage>
      </Scene>

      {/* 6. Gundem: Fenerbahce */}
      <Scene from={46.2} to={53.5}>
        <Stage gap={28}>
          <Appear at={46.25}>
            <div style={{fontSize: 118, fontWeight: 900, color: C.gold, lineHeight: 1.02}}>Gündemde ne oldu?</div>
          </Appear>
          <Row at={47.8} title="Ali Koç" sub="Fenerbahçe başkanlığı, 2018 - 2025" size={70} />
          <Row at={50.6} title="Eylül 2025 seçimi" sub="Yedi yıllık dönem sona erdi" size={54} />
        </Stage>
      </Scene>

      {/* 7. Gundem: CEO degisimi */}
      <Scene from={53.5} to={61.1}>
        <Stage gap={26}>
          <Appear at={53.55}>
            <div style={{fontSize: 96, fontWeight: 900, color: C.gold, lineHeight: 1.02}}>Aralık 2026</div>
          </Appear>
          <Appear at={55.2}>
            <div style={{fontSize: 84, fontWeight: 900, color: C.white, lineHeight: 1.05}}>Koç Holding'de CEO değişti</div>
          </Appear>
          <Row at={57.8} title="Özgür Burak Akkol" sub="CEO vekili" size={62} />
        </Stage>
      </Scene>

      {/* 8. Kapanis */}
      <Scene from={61.1} to={65}>
        <Stage gap={30}>
          <Appear at={61.15}>
            <div style={{fontSize: 130, fontWeight: 900, color: C.white, lineHeight: 1.02}}>Sıradaki aile hangisi?</div>
          </Appear>
          <Appear at={62.9}>
            <div style={{fontSize: 100, fontWeight: 900, color: C.gold, lineHeight: 1.02}}>Yorumlara yaz</div>
          </Appear>
          <Label at={63.5} text="KAYNAKLAR AÇIKLAMADA" size={34} />
        </Stage>
      </Scene>

      <Header left="KÖKLÜ AİLELER" right="01 / 10" />
      <Captions pages={pages} />
    </AbsoluteFill>
  );
};
