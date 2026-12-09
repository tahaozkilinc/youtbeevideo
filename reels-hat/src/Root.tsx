import {Composition} from 'remotion';
import {Koc01, DURATION, FPS} from './v01/Koc01';
import {Koc02, DURATION as DURATION2} from './v02/Koc02';
import {Koc03, DURATION as DURATION3} from './v03/Koc03';
import {Koc04, DURATION as DURATION4} from './v04/Koc04';
import {Sab01, DURATION as DURATION5} from './v05/Sab01';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Koc01" component={Koc01} durationInFrames={DURATION} fps={FPS} width={1080} height={1920} />
      <Composition id="Koc02" component={Koc02} durationInFrames={DURATION2} fps={FPS} width={1080} height={1920} />
      <Composition id="Koc03" component={Koc03} durationInFrames={DURATION3} fps={FPS} width={1080} height={1920} />
      <Composition id="Koc04" component={Koc04} durationInFrames={DURATION4} fps={FPS} width={1080} height={1920} />
      <Composition id="Sab01" component={Sab01} durationInFrames={DURATION5} fps={FPS} width={1080} height={1920} />
    </>
  );
};
