/**
 * TTS 配音生成脚本
 * 支持 Fish Audio API（多方言、多音色）
 * 用法: FISH_API_KEY=xxx node scripts/generate-tts.mjs
 *
 * 方言分配：
 * - 序章（EP1.1~1.3）: 标准普通话，温暖知性女声
 * - 东方古韵（EP0-1a/b）: 苏州腔普通话，轻柔婉转
 */
import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIO_DIR = path.join(__dirname, "../src/assets/audio");

const API_KEY = process.env.FISH_API_KEY;

// 配音文本——按集、按场景分段
// 每段对应一个音频文件，方便在 Remotion 中精确同步
export const NARRATION_SCRIPTS = {
  "EP1_1": {
    voice: "标准普通话·女声",
    segments: [
      {
        id: "ep1_1_opening",
        text: "如果全世界的花，都来参加一场选美……谁会赢？",
        startTime: "0:00",
      },
      {
        id: "ep1_1_flash",
        text: "牡丹，国色天香。玫瑰，定义爱情。昙花，一生只开一次。仙人掌——你不知道它也会开花。三角梅，爬满深圳的每一座高架桥。薰衣草，普罗旺斯的紫色海。格桑花，海拔五千米的倔强。睡莲，莫奈一生的执念。樱花，七天盛开，七天凋谢。茉莉，五块钱一束，但整条街都是它的香气。菊花，东篱下的隐士。荷花，出淤泥而不染。",
        startTime: "0:10",
      },
      {
        id: "ep1_1_pyramid",
        text: "355种候选花卉。经过八个花域的初选，64位选手进入正赛。再经过七轮淘汰，8位域冠军站上总决赛。最终，只有一朵花，能成为花仙子。",
        startTime: "1:30",
      },
      {
        id: "ep1_1_jury",
        text: "谁来投票？不是专家委员会，不是网络投票。而是15个评审团——园丁、艺术家、摄影师、植物学家、作家、孩子、老人、打工人、僧人、厨师、中医、蜜蜂、时尚设计师、恋人、和全球公民。1060张选票。",
        startTime: "2:15",
      },
      {
        id: "ep1_1_closing",
        text: "355朵花，1060张选票。谁能活到最后？比赛，开始。",
        startTime: "2:45",
      },
    ],
  },

  "EP1_2": {
    voice: "标准普通话·女声",
    segments: [
      {
        id: "ep1_2_intro",
        text: "355朵花，不可能一起比。它们首先要找到自己的'域'——自己的世界，自己的审美体系，自己的文化根基。",
        startTime: "0:00",
      },
      {
        id: "ep1_2_oriental",
        text: "东方古韵。来自东亚三千年的诗画传统。这里的花不是用来看的，是用来'读'的。牡丹、梅花、菊花、荷花——每一朵都是一首诗。45位候选。",
        startTime: "0:40",
      },
      {
        id: "ep1_2_european",
        text: "欧陆经典。从凡尔赛到普罗旺斯。欧洲人用花讲权力、讲爱情、讲阶级。玫瑰、郁金香、薰衣草、百合。46位候选。",
        startTime: "1:00",
      },
      {
        id: "ep1_2_tropical",
        text: "热带风情。赤道上的感官轰炸。颜色要最烈，香气要最浓，形状要最夸张。天堂鸟、三角梅、茉莉、鸡蛋花。43位候选。",
        startTime: "1:20",
      },
      {
        id: "ep1_2_wild",
        text: "野性之美。无人浇灌的花园。活下去，然后开花。罂粟、蒲公英、金银花。45位候选。",
        startTime: "1:40",
      },
      {
        id: "ep1_2_nocturnal",
        text: "暗夜魅影。月光下的秘密。美得让人害怕。昙花、曼珠沙华、黑玫瑰、鬼兰。43位候选。",
        startTime: "2:00",
      },
      {
        id: "ep1_2_aquatic",
        text: "水泽灵秀。浮在水面的诗。莫奈用后半辈子画睡莲，画了250幅还没画够。睡莲、荷花、菖蒲、鸢尾。44位候选。",
        startTime: "2:20",
      },
      {
        id: "ep1_2_climbing",
        text: "轻盈飞舞。攀上去，垂下来。蝴蝶兰静静立在那里，却比真蝴蝶更像蝴蝶。紫藤、蝴蝶兰、凌霄花、牵牛花。45位候选。",
        startTime: "2:40",
      },
      {
        id: "ep1_2_resilient",
        text: "坚韧之花。石头缝里开出的。活着这件事本身，比美更让人敬畏。仙人掌花、雪莲、格桑花、雪绒花。45位候选。",
        startTime: "3:00",
      },
    ],
  },

  "EP1_3": {
    voice: "标准普通话·女声",
    segments: [
      {
        id: "ep1_3_opening",
        text: "蜜蜂说：花大蜜多，一朵够采半天！82岁的王奶奶说：梅兰竹菊，梅字排第一，这没有问题。同一朵花，他们看到的不是同一种美。",
        startTime: "0:00",
      },
      {
        id: "ep1_3_gardener",
        text: "园丁。他们的手指甲缝里永远有泥土。不看花语，看花期。80票。",
        startTime: "0:40",
      },
      {
        id: "ep1_3_artist",
        text: "艺术家。把每朵花当成一幅画来审。构图、色彩、光影。莫奈在吉维尼建了紫藤拱桥，然后用一生画它。80票。",
        startTime: "0:50",
      },
      {
        id: "ep1_3_worker",
        text: "都市打工人。全场最大票仓，100票。不选最美的，选最'自己'的。'我来投票之前，手里还拿着一杯茉莉绿茶。我不是在投花，我是在投我自己的生活。'",
        startTime: "1:20",
      },
      {
        id: "ep1_3_monk",
        text: "僧人。票最少，只有40票。但每一票都像敲了一下钟。永远投给更内敛的那一方。'鸡蛋花无刺、无毒、无欲，它只是安静地香，安静地落。'",
        startTime: "1:40",
      },
      {
        id: "ep1_3_conflict",
        text: "当中医和打工人坐在同一张桌子前，他们看到的是完全不同的花。长者和时尚设计师，七场比赛，没有一次投票方向重合。蜜蜂要最多的蜜，僧人要最少的欲。这场比赛的悬念，不在花身上——在人身上。",
        startTime: "2:30",
      },
      {
        id: "ep1_3_closing",
        text: "1060张票。15种立场。有人投给记忆，有人投给味觉，有人投给蜜。好戏，才刚刚开始。",
        startTime: "3:30",
      },
    ],
  },

  "EP0_1a": {
    voice: "苏州腔普通话·女声",
    segments: [
      {
        id: "ep0_1a_opening",
        text: "东方古韵。笔墨未干，花已开。三千年的诗画传统里，花不是装饰品，是一面镜子——你看到的花，就是你看到的自己。",
        startTime: "0:00",
      },
      {
        id: "ep0_1a_plum",
        text: "梅花。疏影横斜水清浅，暗香浮动月黄昏。宋代的林逋，终身不娶，以梅为妻，以鹤为子。一个人因为一棵树的花，决定了自己的一生。",
        startTime: "0:30",
      },
      {
        id: "ep0_1a_orchid",
        text: "兰花。芝兰生于深林，不以无人而不芳。全世界兰科有三万多种，但中国人只认'春兰'那一款。因为它够淡，够幽，够不争。",
        startTime: "1:20",
      },
      {
        id: "ep0_1a_chrysanthemum",
        text: "菊花。采菊东篱下，悠然见南山。从此菊花不再只是花，它是一个中年人放弃功名后，和自己和解的方式。",
        startTime: "2:10",
      },
      {
        id: "ep0_1a_catalog",
        text: "45朵候选。牡丹——唐代的国民偶像。荷花——出淤泥而不染。桂花——蟾宫折桂。海棠——苏东坡半夜追星，'只恐夜深花睡去，故烧高烛照红妆'。樱花，七天盛开七天凋谢。栀子，六月江南的气味。还有凤仙花——古代女孩的天然指甲油。",
        startTime: "3:00",
      },
      {
        id: "ep0_1a_transition",
        text: "45朵花，只能选8朵。谁能代表三千年的花事？",
        startTime: "4:20",
      },
    ],
  },

  "EP0_1b": {
    voice: "苏州腔普通话·女声",
    segments: [
      {
        id: "ep0_1b_opening",
        text: "东方古韵，八席之争。45盏灯，45个候选。今天，只有8盏会留到最后。",
        startTime: "0:00",
      },
      {
        id: "ep0_1b_peony",
        text: "第一席，牡丹。国色天香。唐代国花的地位，千年的盛名。牡丹不是被选中的——它是必须在的。",
        startTime: "0:50",
      },
      {
        id: "ep0_1b_plum",
        text: "第二席，梅花。傲雪凌霜。寒冬傲骨，中国文人'君子比德'最核心的载体。",
        startTime: "1:06",
      },
      {
        id: "ep0_1b_chrysanthemum",
        text: "第三席，菊花。隐逸清高。秋日花魁，陶渊明的精神图腾。",
        startTime: "1:22",
      },
      {
        id: "ep0_1b_lotus",
        text: "第四席，荷花。出淤泥不染。唯一的夏花，唯一的水生代表，唯一兼具儒释道三家属性的候选者。",
        startTime: "1:38",
      },
      {
        id: "ep0_1b_orchid_to_camellia",
        text: "第五席，兰花，空谷幽香。第六席，桂花，蟾宫折桂，8朵花里最'有气味'的存在。第七席，水仙，凌波仙子，白衣黄冠的极简美学。第八席，山茶，悲烈之美——落花整朵坠地，不散瓣。",
        startTime: "1:54",
      },
      {
        id: "ep0_1b_regrets",
        text: "遗憾席。芍药——资历比牡丹更老，但和牡丹太像了，同属芍药科，两者同时入选只会稀释彼此。蜡梅——论香气可能是45朵花里最馥郁的，但梅花已经覆盖了'傲寒'维度。樱花——物哀美学的终极象征，但太耀眼了，在多元框架下有遮蔽风险。",
        startTime: "3:10",
      },
    ],
  },
};

// TTS 生成主函数
async function generateTTS() {
  if (!API_KEY) {
    console.log("未设置 FISH_API_KEY，仅导出配音文本");
    console.log("申请地址: https://fish.audio/");
    console.log("\n=== 配音文本导出 ===\n");

    for (const [ep, data] of Object.entries(NARRATION_SCRIPTS)) {
      console.log(`\n── ${ep} (${data.voice}) ──`);
      for (const seg of data.segments) {
        console.log(`  [${seg.startTime}] ${seg.id}`);
        console.log(`  ${seg.text}\n`);
      }
    }

    // 导出为 JSON 文件供后续使用
    const outputPath = path.join(AUDIO_DIR, "narration-scripts.json");
    fs.mkdirSync(AUDIO_DIR, { recursive: true });
    fs.writeFileSync(outputPath, JSON.stringify(NARRATION_SCRIPTS, null, 2), "utf-8");
    console.log(`\n已导出到 ${outputPath}`);
    return;
  }

  // TODO: 接入 Fish Audio API 进行实际 TTS 生成
  console.log("Fish Audio TTS 生成（待实现）");
}

generateTTS();
