import {Composition} from 'remotion';
import {Koc01, DURATION, FPS} from './v01/Koc01';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Koc01"
      component={Koc01}
      durationInFrames={DURATION}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
