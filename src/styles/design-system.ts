/**
 * 花仙子大赛 · 全局设计系统
 *
 * 设计原则：
 * 1. 每集有独特视觉语言，不靠同一套模板
 * 2. 通用的只有：排版网格、字体规范、色彩系统
 * 3. 动画手法每集不同——EP1.1 用"浮现"，EP1.2 用"聚散"，EP1.3 用"对峙"
 */

// ─── 色彩系统 ───────────────────────────────────────
// 每个花域一套主色，但不是简单的背景色换一下
// 而是整个画面的色彩倾向、光影方向、纹理质感都跟着变

export const DOMAIN_PALETTES = {
  序章: {
    primary: "#1a1a2e", // 深夜蓝——开场的神秘感
    secondary: "#e8d5b7", // 暖金——温暖叙事
    accent: "#f0c27f", // 花蜜金
    bg: "#0d0d1a",
    text: "#f5f0e8",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
  },
  东方古韵: {
    primary: "#2d1b14", // 檀木棕
    secondary: "#c4a35a", // 宣纸黄
    accent: "#8b0000", // 胭脂红
    bg: "#f5efe0", // 宣纸底——整个画面要像展开一幅卷轴
    text: "#2d1b14",
    gradient: "linear-gradient(180deg, #f5efe0 0%, #e8dcc8 100%)",
    // 特有属性
    inkColor: "#1a1a1a",
    sealRed: "#c41e3a", // 印章红
  },
  欧陆经典: {
    primary: "#1b3a4b",
    secondary: "#d4af37", // 金色
    accent: "#8b2252",
    bg: "#f0ead6",
    text: "#1b3a4b",
    gradient: "linear-gradient(135deg, #f0ead6 0%, #e6ddc4 100%)",
  },
  热带风情: {
    primary: "#ff6b35",
    secondary: "#004e64",
    accent: "#f7c948",
    bg: "#004e64",
    text: "#ffffff",
    gradient: "linear-gradient(135deg, #004e64 0%, #00a896 100%)",
  },
} as const;

// ─── 排版系统 ───────────────────────────────────────

export const TYPOGRAPHY = {
  // 序章用的字体系列——现代感
  prologue: {
    title: "Noto Serif SC, serif",
    body: "Noto Sans SC, sans-serif",
    accent: "ZCOOL XiaoWei, serif", // 手写感标题
  },
  // 东方古韵用的字体——古典感
  oriental: {
    title: "Ma Shan Zheng, cursive", // 行楷
    body: "Noto Serif SC, serif",
    accent: "ZCOOL QingKe HuangYou, cursive", // 趣味手写
  },
} as const;

// ─── 时间工具 ───────────────────────────────────────

export const FPS = 30;

/** 把 "1:30" 格式转成帧数 */
export function timeToFrame(time: string): number {
  const [min, sec] = time.split(":").map(Number);
  return (min * 60 + sec) * FPS;
}

/** 把秒数转成帧数 */
export function secondsToFrames(s: number): number {
  return Math.round(s * FPS);
}

// ─── 动画缓动 ───────────────────────────────────────
// 不用 Remotion 默认的 spring，自定义几种有性格的缓动

/** 水墨晕开——慢入慢出，像墨滴在宣纸上扩散 */
export function inkEase(t: number): number {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** 花瓣飘落——有轻微的左右摇摆 */
export function petalDrift(t: number, amplitude = 0.1): number {
  return t + amplitude * Math.sin(t * Math.PI * 4);
}

/** 光点聚合——先散后聚，最后一瞬间弹到位 */
export function particleSnap(t: number): number {
  if (t < 0.7) return t / 0.7 * 0.8; // 80% 路程用 70% 时间
  // 最后 30% 时间弹射到位
  const remaining = (t - 0.7) / 0.3;
  return 0.8 + 0.2 * (1 - Math.pow(1 - remaining, 3));
}
