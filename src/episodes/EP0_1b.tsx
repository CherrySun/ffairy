/**
 * EP0-1b 八席之争
 *
 * 视觉语言：方阵点灯
 * - 45个灯位排成方阵（7×7去掉4角），初始全暗
 * - 每讲到一朵入选花，对应灯位亮起金色
 * - 每讲到一朵遗憾花，灯位闪红然后灭去
 * - 最终画面：45盏中只有8盏亮着——沉默的庄严感
 * - 和前几集完全不同的节奏：不是"展示"而是"选择"的仪式感
 */
import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { FPS, timeToFrame, DOMAIN_PALETTES } from "../styles/design-system";
import { EP0_1b_DATA } from "../data/episodes";

const P = DOMAIN_PALETTES.东方古韵;

// ─── 场景1：方阵全暗 → 逐一点亮 ──────────────────────
const LanternGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const selected = EP0_1b_DATA.selected;

  // 45个灯位 (9×5)
  const totalLamps = 45;
  const cols = 9;
  const rows = 5;

  // 选中的灯位索引（伪随机分散在方阵中）
  const selectedPositions = [4, 12, 18, 22, 27, 31, 36, 40];

  // 每盏灯的点亮时间
  const lightUpDelay = (index: number) => {
    const selIdx = selectedPositions.indexOf(index);
    if (selIdx === -1) return -1; // 不亮
    return selIdx * 40; // 每朵花间隔40帧
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1a1008",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* 标题 */}
      <div
        style={{
          position: "absolute",
          top: "6%",
          fontSize: 36,
          fontFamily: "'Ma Shan Zheng', cursive, 'Noto Serif SC', serif",
          color: P.secondary,
          letterSpacing: 8,
          opacity: interpolate(frame, [0, 20], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        东方古韵 · 八席之争
      </div>

      {/* 方阵 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 16,
          padding: "0 200px",
          width: "100%",
        }}
      >
        {Array.from({ length: totalLamps }).map((_, i) => {
          const selIdx = selectedPositions.indexOf(i);
          const delay = selIdx >= 0 ? selIdx * 40 + 20 : -1;

          // 灯的亮度
          let brightness = 0.06; // 默认暗灯
          let lampColor = "rgba(196,163,90,0.15)";
          let flowerName = "";

          if (delay >= 0) {
            brightness = interpolate(
              frame,
              [delay, delay + 15],
              [0.06, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            lampColor = `rgba(196,163,90,${brightness * 0.8})`;
            flowerName = selected[selIdx]?.name || "";
          }

          return (
            <div
              key={i}
              style={{
                aspectRatio: "1",
                borderRadius: "50%",
                backgroundColor: lampColor,
                boxShadow:
                  brightness > 0.5
                    ? `0 0 ${brightness * 20}px rgba(196,163,90,${brightness * 0.4})`
                    : "none",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                transition: "none",
              }}
            >
              {brightness > 0.5 && flowerName && (
                <>
                  <div
                    style={{
                      fontSize: 22,
                      fontFamily: "'Noto Serif SC', serif",
                      color: P.bg,
                      fontWeight: 700,
                      opacity: brightness,
                    }}
                  >
                    {selected[selIdx]?.emoji}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontFamily: "'Noto Serif SC', serif",
                      color: P.bg,
                      opacity: brightness * 0.9,
                      marginTop: 2,
                    }}
                  >
                    {flowerName}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* 计数器 */}
      <div
        style={{
          position: "absolute",
          bottom: "8%",
          fontSize: 24,
          fontFamily: "'Noto Sans SC', sans-serif",
          color: "rgba(196,163,90,0.6)",
        }}
      >
        {(() => {
          let lit = 0;
          selectedPositions.forEach((_, si) => {
            const d = si * 40 + 20;
            if (frame > d + 15) lit++;
          });
          return `${lit} / 8 席`;
        })()}
      </div>
    </AbsoluteFill>
  );
};

// ─── 场景2：入选花详情卡 ──────────────────────────
// 每朵花4秒：排名 + 花名 + 关键词 + 入选理由
interface FlowerCardProps {
  flowerIndex: number;
}

const FlowerCard: React.FC<FlowerCardProps> = ({ flowerIndex }) => {
  const frame = useCurrentFrame();
  const flower = EP0_1b_DATA.selected[flowerIndex];

  const rankOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });
  const nameOpacity = interpolate(frame, [8, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const reasonOpacity = interpolate(frame, [20, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: P.bg }}>
      {/* 左侧大排名 */}
      <div
        style={{
          position: "absolute",
          left: "8%",
          top: "50%",
          transform: "translateY(-50%)",
          opacity: rankOpacity,
        }}
      >
        <div
          style={{
            fontSize: 180,
            fontFamily: "'Noto Sans SC', sans-serif",
            fontWeight: 900,
            color: "rgba(45,27,20,0.08)",
          }}
        >
          {flower.rank}
        </div>
      </div>

      {/* 中央内容 */}
      <div
        style={{
          position: "absolute",
          left: "30%",
          top: "50%",
          transform: "translateY(-50%)",
          maxWidth: "55%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, opacity: nameOpacity }}>
          <span style={{ fontSize: 56 }}>{flower.emoji}</span>
          <span
            style={{
              fontSize: 64,
              fontFamily: "'Ma Shan Zheng', cursive, 'Noto Serif SC', serif",
              color: P.inkColor,
              letterSpacing: 8,
            }}
          >
            {flower.name}
          </span>
        </div>

        {/* 关键词 */}
        <div
          style={{
            marginTop: 12,
            fontSize: 22,
            fontFamily: "'Noto Serif SC', serif",
            color: P.sealRed,
            opacity: nameOpacity,
            letterSpacing: 4,
          }}
        >
          {flower.keyword}
        </div>

        {/* 入选理由 */}
        <div
          style={{
            marginTop: 24,
            fontSize: 22,
            fontFamily: "'Noto Serif SC', serif",
            color: "rgba(45,27,20,0.7)",
            lineHeight: 1.8,
            opacity: reasonOpacity,
          }}
        >
          {flower.reason}
        </div>
      </div>

      {/* 右下印章 */}
      <div
        style={{
          position: "absolute",
          right: "8%",
          bottom: "10%",
          width: 60,
          height: 60,
          border: `2px solid ${P.sealRed}`,
          borderRadius: 6,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          opacity: reasonOpacity * 0.6,
          transform: `rotate(-5deg)`,
        }}
      >
        <span
          style={{
            fontSize: 20,
            fontFamily: "'Ma Shan Zheng', cursive",
            color: P.sealRed,
          }}
        >
          入选
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ─── 场景3：遗憾三花 ──────────────────────────────
const RegretFlowers: React.FC = () => {
  const frame = useCurrentFrame();
  const regrets = EP0_1b_DATA.regrets;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: P.bg,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 40,
        padding: "0 200px",
      }}
    >
      {/* 标题 */}
      <div
        style={{
          fontSize: 36,
          fontFamily: "'Ma Shan Zheng', cursive, 'Noto Serif SC', serif",
          color: "rgba(45,27,20,0.4)",
          letterSpacing: 8,
          opacity: interpolate(frame, [0, 15], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        遗憾席
      </div>

      {regrets.map((r, i) => {
        const delay = 15 + i * 30;
        const progress = interpolate(frame, [delay, delay + 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              opacity: progress,
              display: "flex",
              alignItems: "flex-start",
              gap: 20,
              width: "100%",
            }}
          >
            {/* 花名——划线效果 */}
            <div
              style={{
                fontSize: 32,
                fontFamily: "'Noto Serif SC', serif",
                color: "rgba(45,27,20,0.3)",
                textDecoration: "line-through",
                textDecorationColor: P.sealRed,
                whiteSpace: "nowrap",
                minWidth: 80,
              }}
            >
              {r.name}
            </div>

            {/* 理由 */}
            <div
              style={{
                fontSize: 18,
                fontFamily: "'Noto Serif SC', serif",
                color: "rgba(45,27,20,0.5)",
                lineHeight: 1.8,
              }}
            >
              {r.reason}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ─── 主合成 ──────────────────────────────────────
export const EP0_1b: React.FC = () => {
  const CARD_DURATION = 4 * FPS; // 每花4秒

  return (
    <AbsoluteFill>
      {/* [0:00-0:50] 方阵点灯 */}
      <Sequence from={0} durationInFrames={timeToFrame("0:50")}>
        <LanternGrid />
      </Sequence>

      {/* [0:50-3:10] 八朵花详情卡 */}
      {EP0_1b_DATA.selected.map((_, i) => (
        <Sequence
          key={i}
          from={timeToFrame("0:50") + i * CARD_DURATION}
          durationInFrames={CARD_DURATION}
        >
          <FlowerCard flowerIndex={i} />
        </Sequence>
      ))}

      {/* [3:10-4:00] 遗憾三花 */}
      <Sequence
        from={timeToFrame("3:10")}
        durationInFrames={timeToFrame("0:50")}
      >
        <RegretFlowers />
      </Sequence>
    </AbsoluteFill>
  );
};
