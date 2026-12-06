import {Composition} from 'remotion';
import {Koc01, DURATION, FPS} from './v01/Koc01';
import {Koc02, DURATION as DURATION2} from './v02/Koc02';
import {Koc03, DURATION as DURATION3} from './v03/Koc03';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Koc01" component={Koc01} durationInFrames={DURATION} fps={FPS} width={1080} height={1920} />
      <Composition id="Koc02" component={Koc02} durationInFrames={DURATION2} fps={FPS} width={1080} height={1920} />
      <Composition id="Koc03" component={Koc03} durationInFrames={DURATION3} fps={FPS} width={1080} height={1920} />
    </>
  );
};
