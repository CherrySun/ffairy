import React, { useState } from "react";
import { Player } from "@remotion/player";
import { EP1_1 } from "./episodes/EP1_1";
import { EP1_2 } from "./episodes/EP1_2";
import { EP1_3 } from "./episodes/EP1_3";
import { EP0_1a } from "./episodes/EP0_1a";
import { EP0_1b } from "./episodes/EP0_1b";

const FPS = 30;

const EPISODES = [
  {
    id: "EP1-1",
    title: "EP-1.1 为什么要办一场花的比赛",
    subtitle: "序章",
    component: EP1_1,
    durationInFrames: 3 * 60 * FPS,
    color: "#f0c27f",
  },
  {
    id: "EP1-2",
    title: "EP-1.2 八大花域",
    subtitle: "序章",
    component: EP1_2,
    durationInFrames: 4 * 60 * FPS,
    color: "#f0c27f",
  },
  {
    id: "EP1-3",
    title: "EP-1.3 谁来评判一朵花",
    subtitle: "序章",
    component: EP1_3,
    durationInFrames: 4 * 60 * FPS,
    color: "#f0c27f",
  },
  {
    id: "EP0-1a",
    title: "EP0-1a 笔墨未干，花已开",
    subtitle: "东方古韵 · 上",
    component: EP0_1a,
    durationInFrames: 5 * 60 * FPS,
    color: "#8b4513",
  },
  {
    id: "EP0-1b",
    title: "EP0-1b 东方古韵八席之争",
    subtitle: "东方古韵 · 下",
    component: EP0_1b,
    durationInFrames: 4 * 60 * FPS,
    color: "#8b4513",
  },
];

export const PlayerApp: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const ep = EPISODES[activeIdx];

  return (
    <div style={{ minHeight: "100vh", padding: "32px 0" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <h1
          style={{
            fontSize: 36,
            fontFamily: "'Noto Serif SC', serif",
            color: "#f0c27f",
            letterSpacing: 6,
            marginBottom: 8,
          }}
        >
          🌸 花仙子大赛
        </h1>
        <p style={{ fontSize: 16, color: "rgba(245,240,232,0.5)" }}>
          视频预览 · 5集先导片
        </p>
      </div>

      {/* Episode selector */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 8,
          marginBottom: 24,
          flexWrap: "wrap",
          padding: "0 24px",
        }}
      >
        {EPISODES.map((e, i) => (
          <button
            key={e.id}
            onClick={() => setActiveIdx(i)}
            style={{
              padding: "10px 20px",
              borderRadius: 8,
              border: i === activeIdx
                ? `2px solid ${e.color}`
                : "1px solid rgba(255,255,255,0.1)",
              backgroundColor: i === activeIdx
                ? `${e.color}20`
                : "rgba(255,255,255,0.03)",
              color: i === activeIdx ? e.color : "rgba(245,240,232,0.6)",
              cursor: "pointer",
              fontFamily: "'Noto Sans SC', sans-serif",
              fontSize: 14,
              transition: "all 0.2s",
            }}
          >
            <div style={{ fontWeight: 700 }}>{e.id}</div>
            <div style={{ fontSize: 12, marginTop: 2, opacity: 0.7 }}>
              {e.subtitle}
            </div>
          </button>
        ))}
      </div>

      {/* Episode title */}
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <h2
          style={{
            fontSize: 24,
            fontFamily: "'Noto Serif SC', serif",
            color: "#f5f0e8",
          }}
        >
          {ep.title}
        </h2>
      </div>

      {/* Player */}
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        <div
          style={{
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
          }}
        >
          <Player
            key={ep.id}
            component={ep.component}
            durationInFrames={ep.durationInFrames}
            compositionWidth={1920}
            compositionHeight={1080}
            fps={FPS}
            style={{ width: "100%" }}
            controls
            autoPlay={false}
          />
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          marginTop: 48,
          fontSize: 13,
          color: "rgba(245,240,232,0.3)",
        }}
      >
        Remotion Player · 花仙子大赛制作中
      </div>
    </div>
  );
};
