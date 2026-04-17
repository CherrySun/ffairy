/**
 * 前5集数据定义
 * 每集的结构化数据——旁白、时间轴、花卉信息等
 */

// ─── EP-1.1 为什么要办一场花的比赛 ─────────────────

export const EP1_1_DATA = {
  title: "为什么要办一场花的比赛？",
  subtitle: "EP-1.1 · 序章",
  duration: "3:00",

  // 开场金句——逐字浮现
  openingLine: "如果全世界的花，都来参加一场选美……谁会赢？",

  // 花卉快闪名单（大量花名快速跳闪，体现"多"）
  flashFlowers: [
    { name: "牡丹", tagline: "国色天香" },
    { name: "玫瑰", tagline: "定义爱情" },
    { name: "昙花", tagline: "一生一次" },
    { name: "仙人掌花", tagline: "你不知道它会开花" },
    { name: "三角梅", tagline: "深圳高架桥" },
    { name: "薰衣草", tagline: "普罗旺斯的紫" },
    { name: "格桑花", tagline: "海拔五千米" },
    { name: "睡莲", tagline: "莫奈的执念" },
    { name: "樱花", tagline: "七天就凋谢" },
    { name: "茉莉", tagline: "五块钱一束" },
    { name: "菊花", tagline: "东篱下" },
    { name: "荷花", tagline: "出淤泥不染" },
    { name: "郁金香", tagline: "荷兰的疯狂" },
    { name: "百合", tagline: "百年好合" },
    { name: "天堂鸟", tagline: "像一只真的鸟" },
    { name: "桂花", tagline: "蟾宫折桂" },
    { name: "兰花", tagline: "空谷幽香" },
    { name: "梅花", tagline: "傲雪凌霜" },
    { name: "鸡蛋花", tagline: "寺庙门口" },
    { name: "紫藤", tagline: "挂满整座桥" },
    { name: "水仙", tagline: "凌波仙子" },
    { name: "山茶", tagline: "整朵坠落" },
    { name: "蒲公英", tagline: "吹一口气" },
    { name: "罂粟", tagline: "美到危险" },
    { name: "曼珠沙华", tagline: "彼岸花" },
    { name: "鸢尾", tagline: "梵高画过" },
    { name: "蝴蝶兰", tagline: "比蝴蝶更像蝴蝶" },
    { name: "栀子", tagline: "六月的味道" },
    { name: "雪莲", tagline: "天山上" },
    { name: "海棠", tagline: "苏东坡半夜追星" },
    { name: "凌霄花", tagline: "攀到最高处" },
    { name: "芍药", tagline: "比牡丹更老" },
    { name: "桃花", tagline: "桃花源" },
    { name: "金银花", tagline: "路边就有" },
    { name: "牵牛花", tagline: "清晨限定" },
    { name: "雪绒花", tagline: "阿尔卑斯山" },
  ],

  // 金字塔数据
  pyramid: [
    { level: "候选", count: 355, label: "355种花" },
    { level: "入围", count: 64, label: "64位选手" },
    { level: "域冠军", count: 8, label: "8位冠军" },
    { level: "花仙子", count: 1, label: "1位花仙子" },
  ],

  // 评审团速览
  juryPreview: [
    { emoji: "🌱", name: "园丁", count: 80 },
    { emoji: "🎨", name: "艺术家", count: 80 },
    { emoji: "📷", name: "摄影师", count: 60 },
    { emoji: "🔬", name: "植物学家", count: 60 },
    { emoji: "✍️", name: "作家诗人", count: 80 },
    { emoji: "👶", name: "孩子", count: 80 },
    { emoji: "👴", name: "长者", count: 80 },
    { emoji: "💼", name: "打工人", count: 100 },
    { emoji: "🧘", name: "僧人", count: 40 },
    { emoji: "🍵", name: "厨师茶人", count: 60 },
    { emoji: "🏥", name: "中医", count: 60 },
    { emoji: "🐝", name: "蜜蜂", count: 40 },
    { emoji: "👗", name: "时尚设计师", count: 80 },
    { emoji: "💕", name: "恋人", count: 80 },
    { emoji: "🌍", name: "全球公民", count: 80 },
  ],

  // 收尾悬念——不剧透，只设悬念
  closingHook: {
    text: "355朵花，1060张选票。",
    subtext: "谁能活到最后？",
  },
};

// ─── EP-1.2 八大花域 ────────────────────────────────

export const EP1_2_DATA = {
  title: "八大花域",
  subtitle: "EP-1.2 · 序章",
  duration: "4:00",

  totalFlowers: 355,

  domains: [
    {
      id: "oriental",
      name: "东方古韵",
      emoji: "🏯",
      count: 45,
      color: "#8b0000",
      bgColor: "#f5efe0",
      tagline: "笔墨未干，花已开",
      description: "来自东亚三千年的诗画传统。这里的花不是用来看的，是用来'读'的。",
      representativeFlowers: ["牡丹", "梅花", "菊花", "荷花"],
      visualStyle: "水墨晕染",
    },
    {
      id: "european",
      name: "欧陆经典",
      emoji: "🏰",
      count: 46,
      color: "#1b3a4b",
      bgColor: "#f0ead6",
      tagline: "从凡尔赛到普罗旺斯",
      description: "欧洲人用花讲权力、讲爱情、讲阶级。",
      representativeFlowers: ["玫瑰", "郁金香", "薰衣草", "百合"],
      visualStyle: "油画笔触",
    },
    {
      id: "tropical",
      name: "热带风情",
      emoji: "🌴",
      count: 43,
      color: "#ff6b35",
      bgColor: "#004e64",
      tagline: "赤道上的感官轰炸",
      description: "颜色要最烈，香气要最浓，形状要最夸张。",
      representativeFlowers: ["天堂鸟", "三角梅", "茉莉", "鸡蛋花"],
      visualStyle: "饱和度爆炸",
    },
    {
      id: "wild",
      name: "野性之美",
      emoji: "🌾",
      count: 45,
      color: "#6b8e23",
      bgColor: "#f5f0e0",
      tagline: "无人浇灌的花园",
      description: "活下去，然后开花。",
      representativeFlowers: ["罂粟", "蒲公英", "金银花", "蓟"],
      visualStyle: "胶片质感",
    },
    {
      id: "nocturnal",
      name: "暗夜魅影",
      emoji: "🌙",
      count: 43,
      color: "#2d1b69",
      bgColor: "#0a0a1a",
      tagline: "月光下的秘密",
      description: "美得让人害怕。",
      representativeFlowers: ["昙花", "曼珠沙华", "黑玫瑰", "鬼兰"],
      visualStyle: "月光冷调",
    },
    {
      id: "aquatic",
      name: "水泽灵秀",
      emoji: "💧",
      count: 44,
      color: "#1a6b7a",
      bgColor: "#e8f4f8",
      tagline: "浮在水面的诗",
      description: "莫奈用后半辈子画睡莲，画了250幅还没画够。",
      representativeFlowers: ["睡莲", "荷花", "菖蒲", "鸢尾"],
      visualStyle: "水面倒影",
    },
    {
      id: "climbing",
      name: "轻盈飞舞",
      emoji: "🦋",
      count: 45,
      color: "#7b2d8b",
      bgColor: "#f8f0ff",
      tagline: "攀上去，垂下来",
      description: "蝴蝶兰静静立在那里，却比真蝴蝶更像蝴蝶。",
      representativeFlowers: ["紫藤", "蝴蝶兰", "凌霄花", "牵牛花"],
      visualStyle: "藤蔓蔓延",
    },
    {
      id: "resilient",
      name: "坚韧之花",
      emoji: "🪨",
      count: 45,
      color: "#8b6914",
      bgColor: "#f0ece0",
      tagline: "石头缝里开出的",
      description: "活着这件事本身，比美更让人敬畏。",
      representativeFlowers: ["仙人掌花", "雪莲", "格桑花", "雪绒花"],
      visualStyle: "岩石纹理",
    },
  ],
};

// ─── EP-1.3 谁来评判一朵花 ──────────────────────────

export const EP1_3_DATA = {
  title: "谁来评判一朵花？",
  subtitle: "EP-1.3 · 序章",
  duration: "4:00",

  openingConflict: {
    left: { text: "花大蜜多，一朵够采半天！", speaker: "🐝 蜜蜂" },
    right: { text: "梅兰竹菊，梅字排第一，这没有问题。", speaker: "👴 82岁的王奶奶" },
  },

  juryGroups: [
    {
      emoji: "🌱", name: "园丁", count: 80,
      description: "他们的手指甲缝里永远有泥土。不看花语，看花期。",
      quote: "鸡蛋花的树形更美，叶片厚实，开花时那种从绿转白的过渡很干净。",
      personality: "实用主义者",
    },
    {
      emoji: "🎨", name: "艺术家", count: 80,
      description: "把每朵花当成一幅画来审。构图、色彩、光影。",
      quote: "莫奈在吉维尼建了紫藤拱桥，然后用一生画它。",
      personality: "唯美主义者",
    },
    {
      emoji: "📷", name: "摄影师", count: 60,
      description: "只问一个问题：这朵花，上不上镜？",
      quote: null,
      personality: "视觉猎手",
    },
    {
      emoji: "🔬", name: "植物学家", count: 60,
      description: "全场最理性。会质疑你凭什么只选了一种兰花。",
      quote: null,
      personality: "理性主义者",
    },
    {
      emoji: "✍️", name: "作家诗人", count: 80,
      description: "花在他们手里不是植物，是隐喻。",
      quote: "茉莉的香气可以穿过墙壁、穿过门缝、穿过整个街区。它是花里的流浪者。",
      personality: "隐喻猎人",
    },
    {
      emoji: "👶", name: "孩子", count: 80,
      description: "花好看就投。花香就投。花名字好玩就投。",
      quote: null,
      personality: "纯真直觉",
    },
    {
      emoji: "👴", name: "长者", count: 80,
      description: "他们的票里藏着记忆。每一票都不是在投花，是在投自己的人生。",
      quote: "我母亲临走前，枕头边放的是一束茉莉。那个香，我这辈子忘不了。",
      personality: "记忆守护者",
    },
    {
      emoji: "💼", name: "都市打工人", count: 100,
      description: "全场最大票仓。不选最美的，选最'自己'的。",
      quote: "我来投票之前，手里还拿着一杯茉莉绿茶。我不是在投花，我是在投我自己的生活。",
      personality: "生活投票者",
    },
    {
      emoji: "🧘", name: "僧人", count: 40,
      description: "票最少，但每一票都像敲了一下钟。永远投给更内敛的那一方。",
      quote: "鸡蛋花无刺、无毒、无欲，它只是安静地香，安静地落。",
      personality: "禅意投票者",
    },
    {
      emoji: "🍵", name: "厨师茶人", count: 60,
      description: "评判标准简单粗暴——能吃吗？能喝吗？",
      quote: "桂花糕桂花酒桂花茶都是我的招牌。水仙能吃吗？",
      personality: "味觉优先",
    },
    {
      emoji: "🏥", name: "中医", count: 60,
      description: "看花先看药性。在他们眼里，花圃就是药房。",
      quote: "也许花仙子不应该是最有用的，而应该是最被爱的。",
      personality: "药性信徒",
    },
    {
      emoji: "🐝", name: "蜜蜂", count: 40,
      description: "纯粹的实用主义者。花大蜜多就投谁。不上夜班。",
      quote: null,
      personality: "花蜜至上",
    },
    {
      emoji: "👗", name: "时尚设计师", count: 80,
      description: "和长者的审美方向完全相反。七场比赛，没有一次方向重合。",
      quote: null,
      personality: "时尚先锋",
    },
    {
      emoji: "💕", name: "恋人", count: 80,
      description: "四分之一决赛给了玫瑰70票。但决赛时反水了。",
      quote: "掌心的花胜过女神的花。",
      personality: "爱情投票者",
    },
    {
      emoji: "🌍", name: "全球公民", count: 80,
      description: "茉莉是四个国家的国花。牡丹只是中国的。",
      quote: null,
      personality: "国际视野",
    },
  ],

  // 投票悬念数据——不透露具体花名，只展示评审团的分歧
  finalVoteConflicts: [
    { groupA: "中医", groupB: "打工人", description: "完全相反的审美", gap: "巨大" },
    { groupA: "长者", groupB: "时尚设计师", description: "七场比赛，没有一次方向重合", gap: "对立" },
    { groupA: "蜜蜂", groupB: "僧人", description: "一个要最多的蜜，一个要最少的欲", gap: "极端" },
  ],
};

// ─── EP0-1a 笔墨未干花已开 ──────────────────────────

export const EP0_1a_DATA = {
  title: "笔墨未干，花已开",
  subtitle: "EP0-1a · 东方古韵 · 上",
  duration: "5:00",
  domain: "东方古韵",

  // 四君子
  fourGentlemen: [
    {
      name: "梅花",
      poem: "疏影横斜水清浅，暗香浮动月黄昏",
      poet: "林逋",
      story: "宋代林逋终身不娶，以梅为妻——'梅妻鹤子'。一个人因为一棵树的花，决定了自己的一生。",
    },
    {
      name: "兰花",
      poem: "芝兰生于深林，不以无人而不芳",
      poet: "孔子",
      story: "全世界兰科有三万多种，但中国人只认'春兰'那一款。因为它够淡，够幽，够不争。",
    },
    {
      name: "菊花",
      poem: "采菊东篱下，悠然见南山",
      poet: "陶渊明",
      story: "从此菊花不再只是花，它是一个中年人放弃功名后，和自己和解的方式。",
    },
  ],

  // 群花速写
  flowerProfiles: [
    {
      name: "牡丹",
      highlight: "唐代的国民偶像",
      poem: "唯有牡丹真国色，花开时节动京城",
      poet: "刘禹锡",
    },
    {
      name: "荷花",
      highlight: "出淤泥而不染",
      poem: "出淤泥而不染，濯清涟而不妖",
      poet: "周敦颐",
    },
    { name: "桂花", highlight: "蟾宫折桂", poem: null, poet: null },
    { name: "水仙", highlight: "白衣黄冠的极简美学", poem: null, poet: null },
    { name: "山茶", highlight: "落花不散瓣——武士的死亡美学", poem: null, poet: null },
    {
      name: "芍药",
      highlight: "比牡丹更老的爱情之花",
      poem: null,
      poet: null,
    },
    {
      name: "海棠",
      highlight: "苏东坡半夜追星",
      poem: "只恐夜深花睡去，故烧高烛照红妆",
      poet: "苏轼",
    },
    { name: "樱花", highlight: "七天盛开七天凋谢——物哀", poem: null, poet: null },
    { name: "桃花", highlight: "陶渊明的乌托邦", poem: null, poet: null },
    { name: "杏花", highlight: "古诗里最会出逃的花", poem: null, poet: null },
    { name: "迎春花", highlight: "北方的春天是它喊来的", poem: null, poet: null },
    { name: "石榴花", highlight: "多子多福", poem: null, poet: null },
    { name: "凤仙花", highlight: "古代女孩的天然指甲油", poem: null, poet: null },
    { name: "蜡梅", highlight: "比梅花更早更苦更香", poem: null, poet: null },
    { name: "栀子", highlight: "六月江南的气味", poem: null, poet: null },
  ],

  totalCandidates: 45,
  selectCount: 8,
};

// ─── EP0-1b 东方古韵八席之争 ────────────────────────

export const EP0_1b_DATA = {
  title: "八席之争",
  subtitle: "EP0-1b · 东方古韵 · 下",
  duration: "4:00",
  domain: "东方古韵",

  selected: [
    {
      rank: 1, name: "牡丹", emoji: "🌺",
      keyword: "国色天香",
      reason: "唐代国花地位，'国色天香'的千年盛名。牡丹不是被选中的，它是必须在的。",
    },
    {
      rank: 2, name: "梅花", emoji: "🌸",
      keyword: "傲雪凌霜",
      reason: "寒冬傲骨，中国文人'君子比德'最核心的载体。",
    },
    {
      rank: 3, name: "菊花", emoji: "🌼",
      keyword: "隐逸清高",
      reason: "秋日花魁，陶渊明的精神图腾。",
    },
    {
      rank: 4, name: "荷花", emoji: "🪷",
      keyword: "出淤泥不染",
      reason: "唯一的夏花，唯一的水生代表，唯一兼具儒释道三家属性的候选者。",
    },
    {
      rank: 5, name: "兰花", emoji: "🌿",
      keyword: "空谷幽香",
      reason: "'空谷幽香，不求人知。' 四君子里最安静的一位。",
    },
    {
      rank: 6, name: "桂花", emoji: "🟡",
      keyword: "蟾宫折桂",
      reason: "这8朵花里最'有气味'的存在。",
    },
    {
      rank: 7, name: "水仙", emoji: "🤍",
      keyword: "凌波仙子",
      reason: "白衣黄冠的极简美学，宋代文人案头清供。",
    },
    {
      rank: 8, name: "山茶", emoji: "🔴",
      keyword: "悲烈之美",
      reason: "落花整朵坠地，不散瓣——日本武士视此为'悲烈之美'。",
    },
  ],

  regrets: [
    {
      name: "芍药",
      reason: "资历比牡丹更老，但和牡丹太像了。同属芍药科，两者同时入选会稀释彼此的代表性。",
    },
    {
      name: "蜡梅",
      reason: "论香气可能是45朵花里最馥郁的。但梅花已经覆盖了'傲寒'维度，蜡梅入选只会形成内耗。",
    },
    {
      name: "樱花",
      reason: "日本文化中知名度最高的花，'物哀'美学的终极象征。但太耀眼了，在多元框架下有遮蔽其他花卉的风险。",
    },
  ],

  totalCandidates: 45,
};
