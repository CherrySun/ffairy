/**
 * EP-1.3 谁来评判一朵花
 *
 * 视觉语言：对峙与角力
 * - 开场是左右对立的两句话，像辩论赛的双方
 * - 15个评审团用"天平砝码"的方式逐个登场——
 *   每个团的票数化为物理重量，放上天平
 * - 投票冲突用拔河绳可视化——两端拉扯
 * - 和EP1.1（黑暗浮现）、EP1.2（粒子聚散）完全不同：
 *   这集的核心是"张力"和"冲突"
 */
import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { FPS, timeToFrame, DOMAIN_PALETTES } from "../styles/design-system";
import { EP1_3_DATA } from "../data/episodes";
import { JuryAvatar } from "../components/JuryAvatars";

// ─── 场景1：对峙开场 ────────────────────────────────
// 屏幕一分为二，左右两句话同时滑入，中间一条裂缝
const ConflictOpening: React.FC = () => {
  const frame = useCurrentFrame();
  const { left, right } = EP1_3_DATA.openingConflict;

  // 左侧从左滑入
  const leftX = interpolate(frame, [0, 25], [-100, 0], {
    extrapolateRight: "clamp",
  });
  // 右侧从右滑入
  const rightX = interpolate(frame, [0, 25], [100, 0], {
    extrapolateRight: "clamp",
  });

  // 中间裂缝闪光
  const crackGlow = interpolate(frame, [25, 35, 45], [0, 1, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "谁来评判一朵花？" 标题在对峙之后浮现
  const titleOpacity = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleScale = interpolate(frame, [60, 80], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a14", overflow: "hidden" }}>
      {/* 左半 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "50%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 60px",
          transform: `translateX(${leftX}%)`,
          backgroundColor: "rgba(139,0,0,0.08)",
        }}
      >
        <div style={{ fontSize: 56 }}>{left.speaker.split(" ")[0]}</div>
        <div
          style={{
            fontSize: 28,
            fontFamily: "'Noto Serif SC', serif",
            color: "#f5f0e8",
            textAlign: "center",
            marginTop: 20,
            lineHeight: 1.6,
          }}
        >
          "{left.text}"
        </div>
        <div
          style={{
            fontSize: 16,
            color: "rgba(245,240,232,0.5)",
            fontFamily: "'Noto Sans SC', sans-serif",
            marginTop: 12,
          }}
        >
          —— {left.speaker}
        </div>
      </div>

      {/* 右半 */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "50%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 60px",
          transform: `translateX(${rightX}%)`,
          backgroundColor: "rgba(27,58,75,0.08)",
        }}
      >
        <div style={{ fontSize: 56 }}>{right.speaker.split(" ")[0]}</div>
        <div
          style={{
            fontSize: 28,
            fontFamily: "'Noto Serif SC', serif",
            color: "#f5f0e8",
            textAlign: "center",
            marginTop: 20,
            lineHeight: 1.6,
          }}
        >
          "{right.text}"
        </div>
        <div
          style={{
            fontSize: 16,
            color: "rgba(245,240,232,0.5)",
            fontFamily: "'Noto Sans SC', sans-serif",
            marginTop: 12,
          }}
        >
          —— {right.speaker}
        </div>
      </div>

      {/* 中间裂缝 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          width: 3,
          height: "100%",
          backgroundColor: `rgba(240,194,127,${crackGlow})`,
          boxShadow: `0 0 ${crackGlow * 30}px rgba(240,194,127,${crackGlow * 0.5})`,
          transform: "translateX(-50%)",
        }}
      />

      {/* 标题 */}
      <div
        style={{
          position: "absolute",
          bottom: "12%",
          width: "100%",
          textAlign: "center",
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontFamily: "'Noto Serif SC', serif",
            color: DOMAIN_PALETTES.序章.accent,
            letterSpacing: 6,
          }}
        >
          谁来评判一朵花？
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── 场景2：评审团大卡片登场 ────────────────────────────
// 每屏3-4个评审团，大卡片布局，更有视觉冲击力
// 用现代插画风头像替代原始emoji
interface JuryScaleProps {
  startIndex: number;
  endIndex: number;
}

// 每个评审团的主题色——用于卡片边框和票数条
const JURY_CARD_COLORS: Record<string, string> = {
  "园丁": "#5a8f4a",
  "艺术家": "#c26b4a",
  "摄影师": "#6b8fa3",
  "植物学家": "#4a7a5a",
  "作家诗人": "#8b6f8a",
  "孩子": "#e0a040",
  "长者": "#a08060",
  "都市打工人": "#6080a0",
  "僧人": "#b0a070",
  "厨师茶人": "#c07050",
  "中医": "#708050",
  "蜜蜂": "#d0a020",
  "时尚设计师": "#c06080",
  "恋人": "#d07080",
  "全球公民": "#5090b0",
};

const JuryScale: React.FC<JuryScaleProps> = ({ startIndex, endIndex }) => {
  const frame = useCurrentFrame();
  const groups = EP1_3_DATA.juryGroups.slice(startIndex, endIndex);
  const count = groups.length;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a14",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "60px 100px",
        gap: count <= 3 ? 48 : 32,
      }}
    >
      {groups.map((group, i) => {
        const delay = i * 20;
        const progress = interpolate(frame, [delay, delay + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        // 票数条宽度
        const maxCount = 100;
        const barWidth = (group.count / maxCount) * 100;
        const cardColor = JURY_CARD_COLORS[group.name] || DOMAIN_PALETTES.序章.accent;

        // quote延迟浮现
        const quoteOpacity = group.quote
          ? interpolate(frame, [delay + 18, delay + 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : 0;

        return (
          <div
            key={i}
            style={{
              width: "100%",
              opacity: progress,
              transform: `translateY(${(1 - progress) * 40}px)`,
              display: "flex",
              alignItems: "flex-start",
              gap: 28,
              padding: "24px 32px",
              borderRadius: 16,
              backgroundColor: "rgba(255,255,255,0.03)",
              border: `1px solid ${cardColor}40`,
              boxShadow: `0 0 20px ${cardColor}15`,
            }}
          >
            {/* 头像区域 - 现代插画风 */}
            <div
              style={{
                width: 88,
                height: 88,
                minWidth: 88,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <JuryAvatar juryName={group.name} size={88} />
            </div>

            {/* 内容区 */}
            <div style={{ flex: 1 }}>
              {/* 名称 + 性格标签 + 票数 */}
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 16,
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontSize: 28,
                    fontFamily: "'Noto Sans SC', sans-serif",
                    fontWeight: 700,
                    color: "#f5f0e8",
                  }}
                >
                  {group.name}
                </span>
                <span
                  style={{
                    fontSize: 14,
                    fontFamily: "'Noto Sans SC', sans-serif",
                    color: `${cardColor}cc`,
                    padding: "2px 10px",
                    borderRadius: 12,
                    border: `1px solid ${cardColor}40`,
                  }}
                >
                  {group.personality}
                </span>
                <span
                  style={{
                    fontSize: 22,
                    fontFamily: "'Noto Sans SC', sans-serif",
                    fontWeight: 700,
                    color: cardColor,
                    marginLeft: "auto",
                  }}
                >
                  {group.count}票
                </span>
              </div>

              {/* 描述 */}
              <div
                style={{
                  fontSize: 18,
                  fontFamily: "'Noto Sans SC', sans-serif",
                  color: "rgba(245,240,232,0.7)",
                  lineHeight: 1.5,
                  marginBottom: 12,
                }}
              >
                {group.description}
              </div>

              {/* 票数条 */}
              <div
                style={{
                  width: "100%",
                  height: 6,
                  backgroundColor: "rgba(255,255,255,0.06)",
                  borderRadius: 3,
                  overflow: "hidden",
                  marginBottom: group.quote ? 12 : 0,
                }}
              >
                <div
                  style={{
                    width: `${barWidth * progress}%`,
                    height: "100%",
                    backgroundColor: cardColor,
                    borderRadius: 3,
                    opacity: 0.8,
                  }}
                />
              </div>

              {/* 引言 */}
              {group.quote && (
                <div
                  style={{
                    fontSize: 16,
                    fontFamily: "'Noto Serif SC', serif",
                    color: "rgba(245,240,232,0.45)",
                    fontStyle: "italic",
                    opacity: quoteOpacity,
                    lineHeight: 1.6,
                    borderLeft: `2px solid ${cardColor}40`,
                    paddingLeft: 16,
                  }}
                >
                  "{group.quote}"
                </div>
              )}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ─── 场景3：审美分歧 ────────────────────────────────
// 不剧透决赛对阵，只展示评审团之间的天然矛盾
const AestheticClash: React.FC = () => {
  const frame = useCurrentFrame();
  const conflicts = EP1_3_DATA.finalVoteConflicts;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a14",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 60,
        padding: "0 100px",
      }}
    >
      {/* 标题 */}
      <div
        style={{
          fontSize: 36,
          fontFamily: "'Noto Serif SC', serif",
          color: "#f5f0e8",
          opacity: interpolate(frame, [0, 15], [0, 1], {
            extrapolateRight: "clamp",
          }),
          marginBottom: 20,
        }}
      >
        当他们坐在同一张桌子前……
      </div>

      {conflicts.map((c, i) => {
        const delay = 20 + i * 40;
        const progress = interpolate(frame, [delay, delay + 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              width: "100%",
              opacity: progress,
              transform: `translateY(${(1 - progress) * 30}px)`,
            }}
          >
            {/* 对立条 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: 64,
                gap: 40,
              }}
            >
              {/* 左方 */}
              <div
                style={{
                  flex: 1,
                  textAlign: "right",
                  fontSize: 28,
                  fontFamily: "'Noto Serif SC', serif",
                  color: "rgba(139,0,0,0.8)",
                }}
              >
                {c.groupA}
              </div>

              {/* VS */}
              <div
                style={{
                  fontSize: 20,
                  fontFamily: "'Noto Sans SC', sans-serif",
                  color: DOMAIN_PALETTES.序章.accent,
                  fontWeight: 700,
                  padding: "8px 16px",
                  borderRadius: 8,
                  backgroundColor: "rgba(240,194,127,0.1)",
                  border: "1px solid rgba(240,194,127,0.3)",
                }}
              >
                VS
              </div>

              {/* 右方 */}
              <div
                style={{
                  flex: 1,
                  textAlign: "left",
                  fontSize: 28,
                  fontFamily: "'Noto Serif SC', serif",
                  color: "rgba(27,58,75,0.8)",
                }}
              >
                {c.groupB}
              </div>
            </div>

            {/* 描述 */}
            <div
              style={{
                textAlign: "center",
                marginTop: 8,
                fontSize: 18,
                color: "rgba(245,240,232,0.5)",
                fontFamily: "'Noto Sans SC', sans-serif",
              }}
            >
              {c.description}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ─── 场景4：悬念结尾 ────────────────────────────────
const ClosingSuspense: React.FC = () => {
  const frame = useCurrentFrame();

  const lines = [
    { text: "1060张票。15种立场。", delay: 0 },
    { text: "有人投给记忆，有人投给味觉，有人投给蜜。", delay: 30 },
    { text: "好戏，才刚刚开始。", delay: 70 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 36,
      }}
    >
      {lines.map((line, i) => {
        const opacity = interpolate(
          frame,
          [line.delay, line.delay + 20],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        return (
          <div
            key={i}
            style={{
              fontSize: i === 2 ? 44 : 30,
              fontFamily: "'Noto Serif SC', serif",
              color: i === 2 ? DOMAIN_PALETTES.序章.accent : "#f5f0e8",
              opacity,
              letterSpacing: i === 2 ? 4 : 2,
            }}
          >
            {line.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ─── 主合成 ──────────────────────────────────────
export const EP1_3: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* [0:00-0:40] 对峙开场 */}
      <Sequence from={0} durationInFrames={timeToFrame("0:40")}>
        <ConflictOpening />
      </Sequence>

      {/* [0:40-1:05] 评审团第1组（园丁、艺术家、摄影师、植物学家） */}
      <Sequence
        from={timeToFrame("0:40")}
        durationInFrames={timeToFrame("0:25")}
      >
        <JuryScale startIndex={0} endIndex={4} />
      </Sequence>

      {/* [1:05-1:30] 评审团第2组（作家诗人、孩子、长者、打工人） */}
      <Sequence
        from={timeToFrame("1:05")}
        durationInFrames={timeToFrame("0:25")}
      >
        <JuryScale startIndex={4} endIndex={8} />
      </Sequence>

      {/* [1:30-1:55] 评审团第3组（僧人、厨师茶人、中医、蜜蜂） */}
      <Sequence
        from={timeToFrame("1:30")}
        durationInFrames={timeToFrame("0:25")}
      >
        <JuryScale startIndex={8} endIndex={12} />
      </Sequence>

      {/* [1:55-2:20] 评审团第4组（时尚设计师、恋人、全球公民） */}
      <Sequence
        from={timeToFrame("1:55")}
        durationInFrames={timeToFrame("0:25")}
      >
        <JuryScale startIndex={12} endIndex={15} />
      </Sequence>

      {/* [2:20-3:20] 审美分歧 */}
      <Sequence
        from={timeToFrame("2:20")}
        durationInFrames={timeToFrame("1:00")}
      >
        <AestheticClash />
      </Sequence>

      {/* [3:20-3:50] 悬念结尾 */}
      <Sequence
        from={timeToFrame("3:20")}
        durationInFrames={timeToFrame("0:30")}
      >
        <ClosingSuspense />
      </Sequence>
    </AbsoluteFill>
  );
};
