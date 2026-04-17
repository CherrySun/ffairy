/**
 * EP-1.2 八大花域
 *
 * 视觉语言：聚散宇宙
 * - 开场是355个彩色粒子在混沌中漂浮
 * - 然后按颜色聚合成8个星团——这就是8个花域
 * - 每个域的介绍不是简单的图文卡，而是：
 *   域的代表色从星团中"爆开"，铺满整个画面，
 *   然后代表花卉照片从色彩中"凝结"出来
 * - 和EP1.1的区别：EP1.1是黑暗中的光点，这集是色彩的爆炸
 */
import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { FPS, timeToFrame } from "../styles/design-system";
import { EP1_2_DATA } from "../data/episodes";

// ─── 场景1：粒子混沌 → 8团聚合 ─────────────────────
// 355个小圆点随机运动，然后按域分色聚拢
const ParticleChaos: React.FC = () => {
  const frame = useCurrentFrame();
  const domains = EP1_2_DATA.domains;

  // 生成355个粒子的初始随机位置（用种子确保一致性）
  const particles = React.useMemo(() => {
    const result: Array<{
      id: number;
      domainIdx: number;
      startX: number;
      startY: number;
      targetX: number;
      targetY: number;
      color: string;
    }> = [];

    // 8个域的聚合目标中心点（2×4排列）
    const clusterCenters = [
      { x: 20, y: 30 }, { x: 40, y: 30 }, { x: 60, y: 30 }, { x: 80, y: 30 },
      { x: 20, y: 70 }, { x: 40, y: 70 }, { x: 60, y: 70 }, { x: 80, y: 70 },
    ];

    let id = 0;
    domains.forEach((domain, di) => {
      const center = clusterCenters[di];
      for (let j = 0; j < domain.count; j++) {
        // 伪随机但确定的位置
        const seed = id * 7919 + 1;
        result.push({
          id: id++,
          domainIdx: di,
          startX: ((seed * 13) % 100),
          startY: ((seed * 17) % 100),
          targetX: center.x + ((seed * 3) % 16) - 8,
          targetY: center.y + ((seed * 5) % 16) - 8,
          color: domain.color,
        });
      }
    });
    return result;
  }, []);

  // 聚合进度：前40帧混沌，40-100帧聚合
  const clusterProgress = interpolate(frame, [40, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a14" }}>
      <svg width="100%" height="100%" viewBox="0 0 100 100">
        {particles.map((p) => {
          const x = interpolate(clusterProgress, [0, 1], [p.startX, p.targetX]);
          const y = interpolate(clusterProgress, [0, 1], [p.startY, p.targetY]);
          // 混沌时半透明白色，聚合后显示域色
          const opacity = interpolate(clusterProgress, [0, 0.5, 1], [0.3, 0.5, 0.8]);

          return (
            <circle
              key={p.id}
              cx={x}
              cy={y}
              r={0.4}
              fill={clusterProgress > 0.5 ? p.color : "#ffffff"}
              opacity={opacity}
            />
          );
        })}
      </svg>

      {/* 聚合完成后显示域名标签 */}
      {clusterProgress > 0.9 && (
        <>
          {domains.map((domain, i) => {
            const centers = [
              { x: 20, y: 30 }, { x: 40, y: 30 }, { x: 60, y: 30 }, { x: 80, y: 30 },
              { x: 20, y: 70 }, { x: 40, y: 70 }, { x: 60, y: 70 }, { x: 80, y: 70 },
            ];
            const c = centers[i];
            const labelOpacity = interpolate(
              frame, [100, 115], [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: `${c.x}%`,
                  top: `${c.y + 12}%`,
                  transform: "translateX(-50%)",
                  textAlign: "center",
                  opacity: labelOpacity,
                }}
              >
                <div style={{ fontSize: 28 }}>{domain.emoji}</div>
                <div
                  style={{
                    fontSize: 18,
                    color: "#f5f0e8",
                    fontFamily: "'Noto Serif SC', serif",
                    marginTop: 4,
                  }}
                >
                  {domain.name}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "rgba(245,240,232,0.5)",
                    fontFamily: "'Noto Sans SC', sans-serif",
                  }}
                >
                  {domain.count}种花
                </div>
              </div>
            );
          })}
        </>
      )}
    </AbsoluteFill>
  );
};

// ─── 场景2：域详情——色彩爆开 ────────────────────────
// 每个域20秒：域色从中心爆开铺满 → 代表花卉从色彩中凝结 → 域名+描述浮现
interface DomainRevealProps {
  domainIndex: number;
}

const DomainReveal: React.FC<DomainRevealProps> = ({ domainIndex }) => {
  const frame = useCurrentFrame();
  const domain = EP1_2_DATA.domains[domainIndex];

  // 色彩爆开：圆形从中心扩散
  const expandProgress = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const circleRadius = expandProgress * 150; // vw%

  // 域名浮现
  const titleOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 描述文字
  const descOpacity = interpolate(frame, [25, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 代表花卉名（从底部浮入）
  const flowersOpacity = interpolate(frame, [35, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a14", overflow: "hidden" }}>
      {/* 色彩爆开圆 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: `${circleRadius}vw`,
          height: `${circleRadius}vw`,
          borderRadius: "50%",
          backgroundColor: domain.color,
          opacity: 0.15,
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* 域名 + emoji */}
      <div
        style={{
          position: "absolute",
          top: "25%",
          width: "100%",
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <div style={{ fontSize: 64 }}>{domain.emoji}</div>
        <div
          style={{
            fontSize: 56,
            fontFamily: "'Noto Serif SC', serif",
            color: "#f5f0e8",
            marginTop: 12,
            letterSpacing: 8,
          }}
        >
          {domain.name}
        </div>
        <div
          style={{
            fontSize: 22,
            color: domain.color,
            fontFamily: "'Noto Sans SC', sans-serif",
            marginTop: 8,
          }}
        >
          {domain.count}种候选花卉
        </div>
      </div>

      {/* 描述 */}
      <div
        style={{
          position: "absolute",
          top: "55%",
          width: "100%",
          textAlign: "center",
          padding: "0 200px",
          opacity: descOpacity,
        }}
      >
        <div
          style={{
            fontSize: 26,
            fontFamily: "'Noto Serif SC', serif",
            color: "rgba(245,240,232,0.85)",
            lineHeight: 1.8,
          }}
        >
          {domain.description}
        </div>
      </div>

      {/* 代表花卉 */}
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          gap: 40,
          opacity: flowersOpacity,
          transform: `translateY(${(1 - flowersOpacity) * 20}px)`,
        }}
      >
        {domain.representativeFlowers.map((name, i) => (
          <div
            key={i}
            style={{
              padding: "8px 24px",
              borderRadius: 20,
              backgroundColor: "rgba(255,255,255,0.08)",
              border: `1px solid ${domain.color}40`,
              color: "#f5f0e8",
              fontSize: 18,
              fontFamily: "'Noto Sans SC', sans-serif",
            }}
          >
            {name}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ─── 主合成 ──────────────────────────────────────
export const EP1_2: React.FC = () => {
  const DOMAIN_DURATION = 20 * FPS; // 每域20秒

  return (
    <AbsoluteFill>
      {/* [0:00-0:40] 粒子聚合 */}
      <Sequence from={0} durationInFrames={timeToFrame("0:40")}>
        <ParticleChaos />
      </Sequence>

      {/* [0:40-3:15] 八域巡礼——每域20秒 */}
      {EP1_2_DATA.domains.map((_, i) => (
        <Sequence
          key={i}
          from={timeToFrame("0:40") + i * DOMAIN_DURATION}
          durationInFrames={DOMAIN_DURATION}
        >
          <DomainReveal domainIndex={i} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
