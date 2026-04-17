import { Composition } from "remotion";
import { EP1_1 } from "./episodes/EP1_1";
import { EP1_2 } from "./episodes/EP1_2";
import { EP1_3 } from "./episodes/EP1_3";
import { EP0_1a } from "./episodes/EP0_1a";
import { EP0_1b } from "./episodes/EP0_1b";

// 30fps, 全系列标准
const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Phase -1 序章 */}
      <Composition
        id="EP1-1"
        component={EP1_1}
        durationInFrames={3 * 60 * FPS} // 3分钟
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="EP1-2"
        component={EP1_2}
        durationInFrames={4 * 60 * FPS} // 4分钟
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="EP1-3"
        component={EP1_3}
        durationInFrames={4 * 60 * FPS} // 4分钟
        fps={FPS}
        width={1920}
        height={1080}
      />
      {/* Phase 0 东方古韵 */}
      <Composition
        id="EP0-1a"
        component={EP0_1a}
        durationInFrames={5 * 60 * FPS} // 5分钟
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="EP0-1b"
        component={EP0_1b}
        durationInFrames={4 * 60 * FPS} // 4分钟
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
