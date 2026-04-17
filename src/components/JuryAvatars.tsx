import React from 'react';

export const JURY_COLORS: Record<string, { bg: string; stroke: string }> = {
  '园丁': { bg: '#E8F5E9', stroke: '#2E7D32' },
  '艺术家': { bg: '#FFF3E0', stroke: '#E65100' },
  '摄影师': { bg: '#E3F2FD', stroke: '#1565C0' },
  '植物学家': { bg: '#E0F2F1', stroke: '#00695C' },
  '作家诗人': { bg: '#FFF8E1', stroke: '#F57F17' },
  '孩子': { bg: '#FCE4EC', stroke: '#C62828' },
  '长者': { bg: '#F3E5F5', stroke: '#6A1B9A' },
  '都市打工人': { bg: '#EFEBE9', stroke: '#4E342E' },
  '僧人': { bg: '#FFF9C4', stroke: '#F9A825' },
  '厨师茶人': { bg: '#FFEBEE', stroke: '#BF360C' },
  '中医': { bg: '#E8EAF6', stroke: '#283593' },
  '蜜蜂': { bg: '#FFFDE7', stroke: '#F57F17' },
  '时尚设计师': { bg: '#FCE4EC', stroke: '#AD1457' },
  '恋人': { bg: '#FFEBEE', stroke: '#D32F2F' },
  '全球公民': { bg: '#E0F7FA', stroke: '#00838F' },
};

interface AvatarProps {
  size: number;
  bg: string;
  stroke: string;
  children: React.ReactNode;
}

const AvatarBase: React.FC<AvatarProps> = ({ size, bg, stroke, children }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="30" fill={bg} fillOpacity={0.85} stroke={stroke} strokeWidth="1.5" />
    <g stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {children}
    </g>
  </svg>
);

// 园丁 — sprout in hands
const Gardener: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['园丁'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <path d="M24 40 C24 40 28 36 32 36 C36 36 40 40 40 40" />
      <line x1="32" y1="36" x2="32" y2="26" />
      <path d="M32 30 C28 26 28 22 32 22 C36 22 36 26 32 30" fill={c.bg} />
      <path d="M32 28 C36 24 40 24 38 28 C36 32 32 28 32 28" fill={c.bg} />
    </AvatarBase>
  );
};

// 艺术家 — paint palette
const Artist: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['艺术家'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <ellipse cx="32" cy="34" rx="14" ry="10" />
      <circle cx="25" cy="32" r="2" fill={c.stroke} />
      <circle cx="30" cy="28" r="1.8" fill="#E53935" />
      <circle cx="36" cy="28" r="1.8" fill="#1E88E5" />
      <circle cx="39" cy="33" r="1.8" fill="#43A047" />
      <ellipse cx="23" cy="37" rx="3" ry="4" fill={c.bg} stroke={c.stroke} strokeWidth="1.5" />
    </AvatarBase>
  );
};

// 摄影师 — camera
const Photographer: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['摄影师'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <rect x="18" y="26" width="28" height="18" rx="3" />
      <path d="M26 26 L28 22 H36 L38 26" />
      <circle cx="32" cy="35" r="6" />
      <circle cx="32" cy="35" r="3" />
      <circle cx="41" cy="29" r="1.5" fill={c.stroke} />
    </AvatarBase>
  );
};

// 植物学家 — magnifying glass over leaf
const Botanist: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['植物学家'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <circle cx="30" cy="30" r="10" />
      <line x1="37" y1="37" x2="44" y2="44" strokeWidth="2.5" />
      <path d="M27 33 C27 28 30 25 33 28" fill={c.bg} />
      <line x1="30" y1="34" x2="30" y2="27" strokeWidth="1.5" />
    </AvatarBase>
  );
};

// 作家诗人 — quill pen
const Writer: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['作家诗人'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <path d="M24 44 L26 36 L40 20 C42 18 44 20 42 22 L28 38 Z" />
      <line x1="26" y1="36" x2="28" y2="38" />
      <path d="M40 20 C38 18 42 14 44 16 C46 18 42 22 40 20" fill={c.bg} />
      <path d="M24 44 C22 44 22 42 24 44" />
    </AvatarBase>
  );
};

// 孩子 — child face
const Children: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['孩子'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <circle cx="32" cy="34" r="12" />
      <circle cx="28" cy="32" r="1.5" fill={c.stroke} />
      <circle cx="36" cy="32" r="1.5" fill={c.stroke} />
      <path d="M29 37 Q32 40 35 37" />
      <path d="M22 28 Q26 18 32 20 Q38 18 42 28" />
    </AvatarBase>
  );
};

// 长者 — wise elderly face
const Elders: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['长者'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <circle cx="32" cy="34" r="12" />
      <line x1="26" y1="31" x2="30" y2="31" />
      <line x1="34" y1="31" x2="38" y2="31" />
      <path d="M30 37 Q32 39 34 37" />
      <path d="M24 28 Q28 24 32 26 Q36 24 40 28" />
      <path d="M26 34 Q28 33 30 34" />
      <path d="M34 34 Q36 33 38 34" />
    </AvatarBase>
  );
};

// 都市打工人 — coffee cup
const UrbanWorker: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['都市打工人'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <path d="M22 28 H38 L36 44 H24 Z" />
      <path d="M38 31 Q44 31 44 36 Q44 40 38 40" />
      <path d="M27 24 Q28 20 29 24" />
      <path d="M30 22 Q31 18 32 22" />
      <path d="M33 24 Q34 20 35 24" />
    </AvatarBase>
  );
};

// 僧人 — meditation figure
const Monk: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['僧人'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <circle cx="32" cy="24" r="5" />
      <path d="M26 30 Q32 28 38 30 L40 42 H24 Z" />
      <path d="M28 36 H36" />
      <circle cx="32" cy="22" r="0" />
    </AvatarBase>
  );
};

// 厨师茶人 — teapot
const ChefTea: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['厨师茶人'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <ellipse cx="30" cy="38" rx="10" ry="6" />
      <path d="M20 36 Q20 28 30 28 Q40 28 40 36" />
      <path d="M40 32 Q46 32 46 36 Q46 40 40 40" />
      <path d="M20 34 L16 30" strokeWidth="2.5" />
      <line x1="28" y1="28" x2="28" y2="24" />
      <line x1="32" y1="28" x2="32" y2="24" />
    </AvatarBase>
  );
};

// 中医 — mortar and pestle
const TCMDoctor: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['中医'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <path d="M20 36 Q20 28 32 28 Q44 28 44 36 L42 44 H22 Z" />
      <line x1="32" y1="22" x2="38" y2="18" strokeWidth="2.5" />
      <circle cx="39" cy="17" r="2" fill={c.stroke} />
      <path d="M26 34 Q32 30 38 34" />
    </AvatarBase>
  );
};

// 蜜蜂 — bee silhouette
const Bee: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['蜜蜂'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <ellipse cx="32" cy="36" rx="8" ry="6" />
      <ellipse cx="32" cy="28" rx="5" ry="4" />
      <line x1="32" y1="33" x2="32" y2="39" strokeWidth="1.5" />
      <line x1="26" y1="36" x2="38" y2="36" strokeWidth="1.5" />
      <path d="M27 28 Q22 20 20 22" />
      <path d="M37 28 Q42 20 44 22" />
      <path d="M24 30 Q18 24 22 22" fill={c.bg} />
      <path d="M40 30 Q46 24 42 22" fill={c.bg} />
    </AvatarBase>
  );
};

// 时尚设计师 — scissors
const FashionDesigner: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['时尚设计师'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <circle cx="26" cy="40" r="4" />
      <circle cx="38" cy="40" r="4" />
      <line x1="28" y1="37" x2="38" y2="22" />
      <line x1="36" y1="37" x2="26" y2="22" />
      <circle cx="32" cy="30" r="1" fill={c.stroke} />
    </AvatarBase>
  );
};

// 恋人 — two connected hearts
const Lovers: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['恋人'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <path d="M24 30 C24 26 20 24 20 28 C20 32 24 36 28 38 C32 36 36 32 36 28 C36 24 32 26 32 30"
        fill={c.bg} />
      <path d="M32 30 C32 26 28 24 28 28 C28 32 32 36 36 38 C40 36 44 32 44 28 C44 24 40 26 40 30"
        fill={c.bg} />
    </AvatarBase>
  );
};

// 全球公民 — globe
const GlobalCitizen: React.FC<{ size: number }> = ({ size }) => {
  const c = JURY_COLORS['全球公民'];
  return (
    <AvatarBase size={size} bg={c.bg} stroke={c.stroke}>
      <circle cx="32" cy="32" r="12" />
      <ellipse cx="32" cy="32" rx="5" ry="12" />
      <line x1="20" y1="32" x2="44" y2="32" />
      <path d="M22 26 Q32 28 42 26" />
      <path d="M22 38 Q32 36 42 38" />
    </AvatarBase>
  );
};

const AVATAR_MAP: Record<string, React.FC<{ size: number }>> = {
  '园丁': Gardener,
  '艺术家': Artist,
  '摄影师': Photographer,
  '植物学家': Botanist,
  '作家诗人': Writer,
  '孩子': Children,
  '长者': Elders,
  '都市打工人': UrbanWorker,
  '僧人': Monk,
  '厨师茶人': ChefTea,
  '中医': TCMDoctor,
  '蜜蜂': Bee,
  '时尚设计师': FashionDesigner,
  '恋人': Lovers,
  '全球公民': GlobalCitizen,
};

interface JuryAvatarProps {
  juryName: string;
  size?: number;
}

export const JuryAvatar: React.FC<JuryAvatarProps> = ({ juryName, size = 64 }) => {
  const AvatarComponent = AVATAR_MAP[juryName];
  if (!AvatarComponent) {
    // Fallback: plain circle with first character
    const colors = JURY_COLORS[juryName] || { bg: '#F5F5F5', stroke: '#616161' };
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" fill={colors.bg} fillOpacity={0.85} stroke={colors.stroke} strokeWidth="1.5" />
        <text x="32" y="38" textAnchor="middle" fontSize="20" fill={colors.stroke} fontFamily="sans-serif">
          {juryName.charAt(0)}
        </text>
      </svg>
    );
  }
  return <AvatarComponent size={size} />;
};

export default JuryAvatar;
