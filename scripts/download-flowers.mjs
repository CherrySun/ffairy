/**
 * 花卉素材下载脚本
 * 使用 Pexels API 免费下载花卉照片
 * 用法: PEXELS_API_KEY=xxx node scripts/download-flowers.mjs
 */
import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.join(__dirname, "../src/assets/flowers");

const API_KEY = process.env.PEXELS_API_KEY;
if (!API_KEY) {
  console.error("请设置环境变量 PEXELS_API_KEY");
  console.error("免费申请: https://www.pexels.com/api/");
  process.exit(1);
}

// 需要下载的花卉清单（中文名 → 英文搜索词）
const FLOWERS = {
  // EP1.1 闪电墙
  牡丹: "peony flower",
  玫瑰: "red rose",
  昙花: "epiphyllum flower",
  仙人掌花: "cactus flower bloom",
  三角梅: "bougainvillea",
  薰衣草: "lavender field",
  格桑花: "cosmos flower",
  睡莲: "water lily monet",
  樱花: "cherry blossom",
  茉莉: "jasmine flower",
  菊花: "chrysanthemum",
  荷花: "lotus flower",
  // EP0-1a 东方古韵
  梅花: "plum blossom",
  兰花: "cymbidium orchid",
  桂花: "osmanthus flower",
  水仙: "narcissus flower",
  山茶: "camellia japonica",
  芍药: "peony herbaceous",
  海棠: "crabapple blossom",
  桃花: "peach blossom",
  杏花: "apricot blossom",
  迎春花: "winter jasmine yellow",
  石榴花: "pomegranate flower",
  凤仙花: "impatiens flower",
  蜡梅: "wintersweet flower",
  栀子: "gardenia flower",
  // EP1.2 域代表花
  郁金香: "tulip",
  百合: "lily flower",
  天堂鸟: "bird of paradise flower",
  鸡蛋花: "plumeria frangipani",
  罂粟: "poppy field",
  蒲公英: "dandelion",
  金银花: "honeysuckle flower",
  曼珠沙华: "red spider lily",
  鬼兰: "ghost orchid",
  菖蒲: "iris flower purple",
  鸢尾: "iris germanica",
  紫藤: "wisteria",
  蝴蝶兰: "phalaenopsis orchid",
  凌霄花: "campsis trumpet vine",
  牵牛花: "morning glory",
  雪莲: "snow lotus",
  雪绒花: "edelweiss",
};

async function fetchPexels(query) {
  return new Promise((resolve, reject) => {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`;
    const req = https.request(url, { headers: { Authorization: API_KEY } }, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    });
    req.on("error", reject);
    req.end();
  });
}

async function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        // follow redirect
        https.get(res.headers.location, (res2) => {
          res2.pipe(file);
          file.on("finish", () => { file.close(); resolve(); });
        });
        return;
      }
      res.pipe(file);
      file.on("finish", () => { file.close(); resolve(); });
    }).on("error", (e) => { fs.unlink(filepath, () => {}); reject(e); });
  });
}

async function main() {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });

  const entries = Object.entries(FLOWERS);
  console.log(`准备下载 ${entries.length} 张花卉图片...\n`);

  let success = 0;
  let failed = 0;

  for (const [zhName, enQuery] of entries) {
    const filename = `${zhName}.jpg`;
    const filepath = path.join(ASSETS_DIR, filename);

    // 跳过已下载的
    if (fs.existsSync(filepath)) {
      console.log(`✓ ${zhName} 已存在，跳过`);
      success++;
      continue;
    }

    try {
      const result = await fetchPexels(enQuery);
      if (!result.photos || result.photos.length === 0) {
        console.log(`✗ ${zhName} (${enQuery}) - 未找到图片`);
        failed++;
        continue;
      }

      const photoUrl = result.photos[0].src.large2x; // 1920px
      await downloadFile(photoUrl, filepath);
      console.log(`✓ ${zhName} 下载完成`);
      success++;

      // 避免 API 限流
      await new Promise((r) => setTimeout(r, 200));
    } catch (e) {
      console.log(`✗ ${zhName} 下载失败: ${e.message}`);
      failed++;
    }
  }

  console.log(`\n完成: ${success} 成功, ${failed} 失败`);
}

main();
