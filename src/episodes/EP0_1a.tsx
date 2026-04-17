/**
 * EP0-1a 笔墨未干花已开
 *
 * 视觉语言：水墨卷轴
 * - 整个画面是一张宣纸，从右向左缓缓展开
 * - 文字像毛笔写上去的，墨迹有晕染扩散效果
 * - 四君子部分：每朵花从墨点"晕开"成花的轮廓
 * - 群花速写：竖排文字像古籍批注，花名用朱砂色
 * - 和前三集（黑暗/粒子/对峙）完全不同——
 *   这集进入"东方古韵"域，画面从暗色调切换到宣纸暖色
 */
import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { FPS, timeToFrame, DOMAIN_PALETTES } from "../styles/design-system";
import { EP0_1a_DATA } from "../data/episodes";

const P = DOMAIN_PALETTES.东方古韵;

// ─── 场景1：卷轴展开 + 域标题 ──────────────────────────
const ScrollUnfurl: React.FC = () => {
  const frame = useCurrentFrame();

  // 卷轴展开：clipPath 从右向左揭开
  const revealPercent = interpolate(frame, [0, 60], [0, 100], {
    extrapolateRight: "clamp",
  });

  // 标题：墨迹浮现
  const titleOpacity = interpolate(frame, [30, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 副标题
  const subOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 印章落下
  const sealProgress = interpolate(frame, [65, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#2d1b14" }}>
      {/* 宣纸底 */}
      <div
        style={{
          position: "absolute",
          top: "5%",
          left: "5%",
          width: "90%",
          height: "90%",
          backgroundColor: P.bg,
          clipPath: `inset(0 ${100 - revealPercent}% 0 0)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* 卷轴纹理——上下边缘的装饰线 */}
        <div
          style={{
            position: "absolute",
            top: 0,
            width: "100%",
            height: 4,
            background: `linear-gradient(90deg, transparent 0%, ${P.accent} 20%, ${P.accent} 80%, transparent 100%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: 4,
            background: `linear-gradient(90deg, transparent 0%, ${P.accent} 20%, ${P.accent} 80%, transparent 100%)`,
          }}
        />

        {/* 标题 */}
        <div
          style={{
            fontSize: 72,
            fontFamily: "'Ma Shan Zheng', cursive, 'Noto Serif SC', serif",
            color: P.inkColor,
            letterSpacing: 12,
            opacity: titleOpacity,
          }}
        >
          笔墨未干，花已开
        </div>

        {/* 副标题 */}
        <div
          style={{
            fontSize: 24,
            fontFamily: "'Noto Serif SC', serif",
            color: "rgba(45,27,20,0.6)",
            marginTop: 20,
            opacity: subOpacity,
            letterSpacing: 4,
          }}
        >
          东方古韵 · 四十五朵候选
        </div>

        {/* 印章 */}
        <div
          style={{
            position: "absolute",
            right: "12%",
            bottom: "15%",
            width: 80,
            height: 80,
            border: `3px solid ${P.sealRed}`,
            borderRadius: 8,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: sealProgress,
            transform: `scale(${interpolate(sealProgress, [0, 1], [1.5, 1])}) rotate(${interpolate(sealProgress, [0, 1], [-15, -3])}deg)`,
          }}
        >
          <span
            style={{
              fontSize: 28,
              fontFamily: "'Ma Shan Zheng', cursive, 'Noto Serif SC', serif",
              color: P.sealRed,
            }}
          >
            花赛
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── 场景2：四君子——墨点晕开 ────────────────────────
// 梅兰菊各自从一滴墨点扩散成介绍面板
interface GentlemanCardProps {
  index: number;
}

const GentlemanCard: React.FC<GentlemanCardProps> = ({ index }) => {
  const frame = useCurrentFrame();
  const g = EP0_1a_DATA.fourGentlemen[index];

  // 墨滴扩散
  const inkSpread = interpolate(frame, [0, 30], [0, 120], {
    extrapolateRight: "clamp",
  });

  // 花名从墨中浮现
  const nameOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 诗句逐字浮现（比EP1.1慢——更有书法感）
  const poemChars = [...g.poem];
  const poemStart = 35;

  // 故事
  const storyOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: P.bg }}>
      {/* 墨滴圆 */}
      <div
        style={{
          position: "absolute",
          left: "25%",
          top: "35%",
          width: `${inkSpread}vh`,
          height: `${inkSpread}vh`,
          borderRadius: "50%",
          backgroundColor: P.inkColor,
          opacity: 0.06,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* 花名——大字 */}
      <div
        style={{
          position: "absolute",
          left: "25%",
          top: "30%",
          transform: "translate(-50%, -50%)",
          opacity: nameOpacity,
        }}
      >
        <div
          style={{
            fontSize: 120,
            fontFamily: "'Ma Shan Zheng', cursive, 'Noto Serif SC', serif",
            color: P.inkColor,
            letterSpacing: 16,
          }}
        >
          {g.name}
        </div>
      </div>

      {/* 诗句——竖排，在右侧 */}
      <div
        style={{
          position: "absolute",
          right: "15%",
          top: "15%",
          writingMode: "vertical-rl",
          display: "flex",
          gap: 8,
        }}
      >
        {poemChars.map((char, i) => {
          const charDelay = poemStart + i * 4;
          const opacity = interpolate(
            frame,
            [charDelay, charDelay + 10],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          return (
            <span
              key={i}
              style={{
                fontSize: 36,
                fontFamily: "'Noto Serif SC', serif",
                color: P.inkColor,
                opacity,
                display: "inline-block",
              }}
            >
              {char === "，" || char === "。" ? char : char}
            </span>
          );
        })}
      </div>

      {/* 诗人署名 */}
      <div
        style={{
          position: "absolute",
          right: "10%",
          bottom: "35%",
          fontSize: 20,
          fontFamily: "'Noto Serif SC', serif",
          color: "rgba(45,27,20,0.5)",
          opacity: interpolate(frame, [70, 80], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        —— {g.poet}
      </div>

      {/* 故事 */}
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "10%",
          right: "10%",
          textAlign: "center",
          opacity: storyOpacity,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontFamily: "'Noto Serif SC', serif",
            color: "rgba(45,27,20,0.75)",
            lineHeight: 2,
          }}
        >
          {g.story}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── 场景3：群花速写——古籍批注式 ──────────────────────
// 15朵花的名字和亮点，像古书页边批注一样排列
const FlowerCatalog: React.FC = () => {
  const frame = useCurrentFrame();
  const flowers = EP0_1a_DATA.flowerProfiles;

  // 分3列5行
  const cols = [
    flowers.slice(0, 5),
    flowers.slice(5, 10),
    flowers.slice(10, 15),
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: P.bg,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "60px 80px",
        gap: 60,
      }}
    >
      {/* 标题 */}
      <div
        style={{
          position: "absolute",
          top: "6%",
          width: "100%",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 36,
            fontFamily: "'Ma Shan Zheng', cursive, 'Noto Serif SC', serif",
            color: P.inkColor,
            letterSpacing: 8,
            opacity: interpolate(frame, [0, 15], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          四十五朵候选 · 群像
        </div>
      </div>

      {/* 三列 */}
      <div
        style={{
          display: "flex",
          gap: 80,
          marginTop: 40,
        }}
      >
        {cols.map((col, ci) =>
          <div key={ci} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {col.map((flower, fi) => {
              const idx = ci * 5 + fi;
              const delay = 10 + idx * 5;
              const progress = interpolate(frame, [delay, delay + 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              return (
                <div
                  key={fi}
                  style={{
                    opacity: progress,
                    transform: `translateX(${(1 - progress) * 20}px)`,
                    display: "flex",
                    alignItems: "baseline",
                    gap: 12,
                  }}
                >
                  {/* 花名——朱砂色 */}
                  <span
                    style={{
                      fontSize: 28,
                      fontFamily: "'Noto Serif SC', serif",
                      color: P.sealRed,
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {flower.name}
                  </span>
                  {/* 批注——墨色 */}
                  <span
                    style={{
                      fontSize: 16,
                      fontFamily: "'Noto Serif SC', serif",
                      color: "rgba(45,27,20,0.6)",
                    }}
                  >
                    {flower.highlight}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ─── 场景4：悬念过渡 ──────────────────────────────
const TransitionToSelection: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: P.bg,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 30,
      }}
    >
      <div
        style={{
          fontSize: 120,
          fontFamily: "'Ma Shan Zheng', cursive, 'Noto Serif SC', serif",
          color: P.inkColor,
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        45 → 8
      </div>
      <div
        style={{
          fontSize: 28,
          fontFamily: "'Noto Serif SC', serif",
          color: "rgba(45,27,20,0.6)",
          opacity: interpolate(frame, [20, 40], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          letterSpacing: 4,
        }}
      >
        谁能代表三千年的花事？
      </div>
    </AbsoluteFill>
  );
};

// ─── 主合成 ──────────────────────────────────────
export const EP0_1a: React.FC = () => {
  const GENTLEMAN_DUR = 50 * FPS / 30; // 约50帧 ~1.7秒 不对，应该更长
  const GENTLEMAN_FRAMES = 5 * FPS; // 每位君子5秒

  return (
    <AbsoluteFill>
      {/* [0:00-0:30] 卷轴展开 */}
      <Sequence from={0} durationInFrames={timeToFrame("0:30")}>
        <ScrollUnfurl />
      </Sequence>

      {/* [0:30-1:00] 梅 */}
      <Sequence
        from={timeToFrame("0:30")}
        durationInFrames={timeToFrame("0:50")}
      >
        <GentlemanCard index={0} />
      </Sequence>

      {/* [1:20-1:50] 兰 */}
      <Sequence
        from={timeToFrame("1:20")}
        durationInFrames={timeToFrame("0:50")}
      >
        <GentlemanCard index={1} />
      </Sequence>

      {/* [2:10-2:40] 菊 */}
      <Sequence
        from={timeToFrame("2:10")}
        durationInFrames={timeToFrame("0:50")}
      >
        <GentlemanCard index={2} />
      </Sequence>

      {/* [3:00-4:20] 群花速写 */}
      <Sequence
        from={timeToFrame("3:00")}
        durationInFrames={timeToFrame("1:20")}
      >
        <FlowerCatalog />
      </Sequence>

      {/* [4:20-5:00] 悬念过渡 */}
      <Sequence
        from={timeToFrame("4:20")}
        durationInFrames={timeToFrame("0:40")}
      >
        <TransitionToSelection />
      </Sequence>
    </AbsoluteFill>
  );
};
