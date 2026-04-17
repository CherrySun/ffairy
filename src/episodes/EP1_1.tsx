/**
 * EP-1.1 为什么要办一场花的比赛
 *
 * 视觉语言：暗夜中浮现的光
 * - 开场全黑，文字像星光一个字一个字浮现
 * - 花卉快闪用"闪电墙"——不是简单切换，是一面照片墙被闪电照亮
 * - 金字塔用花瓣堆叠——355片花瓣逐层减少
 * - 收尾那朵茉莉藏在暗处，只露一角
 *
 * 和其他集的区别：这是唯一一集在"黑暗"中讲故事
 * 后面的集开始有颜色、有光、有世界观
 */
import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";
import { DOMAIN_PALETTES, FPS, timeToFrame } from "../styles/design-system";
import { EP1_1_DATA } from "../data/episodes";
import { JuryAvatar } from "../components/JuryAvatars";

// ─── 场景1：黑屏金句逐字浮现 ────────────────────────
const OpeningQuote: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const text = EP1_1_DATA.openingLine;
  const chars = [...text];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 200px",
      }}
    >
      <div
        style={{
          fontFamily: "'ZCOOL XiaoWei', serif",
          fontSize: 52,
          color: "#f5f0e8",
          letterSpacing: 4,
          lineHeight: 1.8,
          textAlign: "center",
        }}
      >
        {chars.map((char, i) => {
          // 每个字间隔3帧出现，带淡入+微微上移
          const charDelay = i * 3;
          const opacity = interpolate(
            frame,
            [charDelay, charDelay + 12],
            [0, 1],
            { extrapolateRight: "clamp" }
          );
          const y = interpolate(
            frame,
            [charDelay, charDelay + 12],
            [15, 0],
            { extrapolateRight: "clamp" }
          );

          return (
            <span
              key={i}
              style={{
                opacity,
                transform: `translateY(${y}px)`,
                display: "inline-block",
              }}
            >
              {char}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ─── 场景2：花卉闪电墙 ──────────────────────────────
// 6×6 格子，36朵花跳格子式随机闪烁——不是按顺序，是随机位置闪亮
// 体现"多"的冲击感
const FlowerFlashWall: React.FC = () => {
  const frame = useCurrentFrame();
  const flowers = EP1_1_DATA.flashFlowers;

  // 伪随机跳闪顺序（打乱索引）
  const flashOrder = React.useMemo(() => {
    const indices = flowers.map((_, i) => i);
    // Fisher-Yates shuffle with fixed seed
    for (let i = indices.length - 1; i > 0; i--) {
      const j = ((i * 7919 + 13) % (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices;
  }, []);

  // 每朵花闪亮6帧(0.2秒)，间隔更快更密——跳格子节奏
  const FLASH_DUR = 6;
  const FLASH_GAP = 4; // 每朵间隔4帧，闪得更快

  return (
    <AbsoluteFill style={{ backgroundColor: "#050505" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gridTemplateRows: `repeat(${Math.ceil(flowers.length / 6)}, 1fr)`,
          width: "100%",
          height: "100%",
          padding: 24,
          gap: 10,
        }}
      >
        {flowers.map((flower, i) => {
          // 这朵花在跳闪序列中的位置
          const orderIdx = flashOrder.indexOf(i);
          const flashStart = orderIdx * FLASH_GAP;
          const flashEnd = flashStart + FLASH_DUR;
          const isLit = frame >= flashStart && frame < flashEnd;

          const brightness = isLit
            ? interpolate(
                frame,
                [flashStart, flashStart + 1, flashEnd - 1, flashEnd],
                [0, 1, 1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              )
            : 0.06;

          return (
            <div
              key={i}
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 8,
                overflow: "hidden",
                backgroundColor: `rgba(255,255,255,${brightness * 0.12})`,
                border: isLit
                  ? "1.5px solid rgba(240,194,127,0.7)"
                  : "1px solid rgba(255,255,255,0.03)",
                boxShadow: isLit
                  ? `0 0 ${brightness * 16}px rgba(240,194,127,${brightness * 0.3})`
                  : "none",
              }}
            >
              <div
                style={{
                  fontSize: 24,
                  fontFamily: "'Noto Serif SC', serif",
                  color: `rgba(245,240,232,${brightness})`,
                  marginBottom: 3,
                }}
              >
                {flower.name}
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontFamily: "'Noto Sans SC', sans-serif",
                  color: `rgba(240,194,127,${brightness * 0.8})`,
                }}
              >
                {flower.tagline}
              </div>
            </div>
          );
        })}
      </div>

      {/* 全部闪完后 → "355" 大字冲击 */}
      {frame > flowers.length * FLASH_GAP + FLASH_DUR && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(0,0,0,0.88)",
          }}
        >
          <div
            style={{
              fontSize: 220,
              fontFamily: "'Noto Sans SC', sans-serif",
              fontWeight: 900,
              color: DOMAIN_PALETTES.序章.accent,
              opacity: interpolate(
                frame,
                [flowers.length * FLASH_GAP + FLASH_DUR, flowers.length * FLASH_GAP + FLASH_DUR + 12],
                [0, 1],
                { extrapolateRight: "clamp" }
              ),
              transform: `scale(${interpolate(
                frame,
                [flowers.length * FLASH_GAP + FLASH_DUR, flowers.length * FLASH_GAP + FLASH_DUR + 12],
                [0.5, 1],
                { extrapolateRight: "clamp" }
              )})`,
            }}
          >
            355
          </div>
          <div
            style={{
              fontSize: 28,
              fontFamily: "'Noto Sans SC', sans-serif",
              color: "rgba(245,240,232,0.5)",
              marginTop: 16,
              opacity: interpolate(
                frame,
                [flowers.length * FLASH_GAP + FLASH_DUR + 10, flowers.length * FLASH_GAP + FLASH_DUR + 22],
                [0, 1],
                { extrapolateRight: "clamp" }
              ),
            }}
          >
            种候选花卉，来自六大洲
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ─── 场景3：花瓣金字塔 ──────────────────────────────
// 不用常规信息图，用花瓣堆成的金字塔——每层花瓣数量对应选手数
const PetalPyramid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const data = EP1_1_DATA.pyramid;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: DOMAIN_PALETTES.序章.bg,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 24,
      }}
    >
      {data.map((level, i) => {
        // 每层依次出现
        const layerDelay = i * 30; // 每层间隔1秒
        const progress = interpolate(
          frame,
          [layerDelay, layerDelay + 20],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        // 宽度随层级递减
        const widthPercent = [80, 55, 30, 15][i];

        return (
          <div
            key={i}
            style={{
              width: `${widthPercent}%`,
              padding: "20px 0",
              backgroundColor: `rgba(240,194,127,${0.15 + i * 0.08})`,
              borderRadius: 8,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 16,
              opacity: progress,
              transform: `translateY(${(1 - progress) * 30}px)`,
            }}
          >
            <span
              style={{
                fontSize: 48,
                fontWeight: 900,
                fontFamily: "'Noto Sans SC', sans-serif",
                color: DOMAIN_PALETTES.序章.accent,
              }}
            >
              {level.count}
            </span>
            <span
              style={{
                fontSize: 22,
                fontFamily: "'Noto Serif SC', serif",
                color: DOMAIN_PALETTES.序章.text,
              }}
            >
              {level.label}
            </span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ─── 场景4：评审团星空 ──────────────────────────────
// 15个评审团像星座一样分布在夜空中
// 每个"星座"亮起时带光晕，大圆形头像
const JuryConstellation: React.FC = () => {
  const frame = useCurrentFrame();
  const jury = EP1_1_DATA.juryPreview;

  // 每个评审团的主题色
  const juryColors: Record<string, string> = {
    "园丁": "#5a8f4a", "艺术家": "#c26b4a", "摄影师": "#6b8fa3",
    "植物学家": "#4a7a5a", "作家诗人": "#8b6f8a", "孩子": "#e0a040",
    "长者": "#a08060", "打工人": "#6080a0", "僧人": "#b0a070",
    "厨师茶人": "#c07050", "中医": "#708050", "蜜蜂": "#d0a020",
    "时尚设计师": "#c06080", "恋人": "#d07080", "全球公民": "#5090b0",
  };

  // 预定义的"星座"位置——不规则分布
  const positions = [
    { x: 15, y: 20 }, { x: 45, y: 12 }, { x: 75, y: 22 },
    { x: 25, y: 42 }, { x: 55, y: 38 }, { x: 85, y: 35 },
    { x: 10, y: 60 }, { x: 35, y: 58 }, { x: 60, y: 62 },
    { x: 82, y: 55 }, { x: 20, y: 78 }, { x: 48, y: 82 },
    { x: 70, y: 76 }, { x: 30, y: 92 }, { x: 65, y: 90 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: DOMAIN_PALETTES.序章.bg,
        position: "relative",
      }}
    >
      {jury.map((group, i) => {
        const delay = i * 6;
        const opacity = interpolate(
          frame,
          [delay, delay + 12],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        const pos = positions[i];
        const color = juryColors[group.name] || DOMAIN_PALETTES.序章.accent;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: "translate(-50%, -50%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity,
            }}
          >
            {/* 现代插画风头像 */}
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                boxShadow: `0 0 ${opacity * 20}px ${color}40`,
              }}
            >
              <JuryAvatar juryName={group.name} size={64} />
            </div>
            <span
              style={{
                fontSize: 16,
                color: DOMAIN_PALETTES.序章.text,
                fontFamily: "'Noto Sans SC', sans-serif",
                marginTop: 6,
              }}
            >
              {group.name}
            </span>
            <span
              style={{
                fontSize: 14,
                color: color,
                fontFamily: "'Noto Sans SC', sans-serif",
                fontWeight: 700,
              }}
            >
              {group.count}票
            </span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ─── 场景5：收尾悬念 ──────────────────────────────
const ClosingHook: React.FC = () => {
  const frame = useCurrentFrame();

  const line1Opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const line2Opacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateRight: "clamp",
  });
  const line3Opacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 40,
      }}
    >
      <div
        style={{
          fontSize: 48,
          fontFamily: "'Noto Serif SC', serif",
          color: "#f5f0e8",
          opacity: line1Opacity,
        }}
      >
        355朵花，1060张选票。
      </div>
      <div
        style={{
          fontSize: 72,
          fontFamily: "'Noto Sans SC', sans-serif",
          fontWeight: 900,
          color: DOMAIN_PALETTES.序章.accent,
          opacity: line2Opacity,
        }}
      >
        谁能活到最后？
      </div>
      <div
        style={{
          fontSize: 28,
          fontFamily: "'Noto Sans SC', sans-serif",
          color: "rgba(245,240,232,0.6)",
          opacity: line3Opacity,
        }}
      >
        比赛，开始。
      </div>
    </AbsoluteFill>
  );
};

// ─── 主合成 ──────────────────────────────────────
export const EP1_1: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* [0:00-0:10] 开场金句 */}
      <Sequence from={0} durationInFrames={timeToFrame("0:10")}>
        <OpeningQuote />
      </Sequence>

      {/* [0:10-0:40] 花卉闪电墙 */}
      <Sequence
        from={timeToFrame("0:10")}
        durationInFrames={timeToFrame("0:30")}
      >
        <FlowerFlashWall />
      </Sequence>

      {/* [1:30-2:15] 花瓣金字塔 */}
      <Sequence
        from={timeToFrame("1:30")}
        durationInFrames={timeToFrame("0:45")}
      >
        <PetalPyramid />
      </Sequence>

      {/* [2:15-2:45] 评审团星空 */}
      <Sequence
        from={timeToFrame("2:15")}
        durationInFrames={timeToFrame("0:30")}
      >
        <JuryConstellation />
      </Sequence>

      {/* [2:45-3:00] 收尾悬念 */}
      <Sequence
        from={timeToFrame("2:45")}
        durationInFrames={timeToFrame("0:15")}
      >
        <ClosingHook />
      </Sequence>
    </AbsoluteFill>
  );
};
