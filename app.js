// ============================================
// 花仙子大赛 · Application Logic
// ============================================

let currentPage = 'hero';
let navHistory = [];
let scrollPositions = {};

function navigateTo(pageId, data) {
  const current = document.querySelector('.page.active, .page.back-active');
  if (current) {
    scrollPositions[current.id] = window.scrollY;
    navHistory.push({ id: current.id, data: current._pageData || null });
    current.classList.remove('active', 'back-active');
  }

  // Render content first (before showing) so the page is ready
  currentPage = pageId;
  switch(pageId) {
    case 'domains-intro': renderDomainsIntro(); break;
    case 'phase0': renderPhase0Grid(); break;
    case 'phase0-detail': renderPhase0Detail(data); break;
    case 'phase1': renderPhase1Grid(); break;
    case 'phase1-detail': renderPhase1Detail(data); break;
    case 'match-detail': renderMatchDetail(data); break;
    case 'phase2': renderPhase2(); break;
    case 'judges': renderJudges(); break;
  }

  const page = document.getElementById(pageId);
  if (page) {
    page._pageData = data;
    // Force reflow to ensure animation replays
    page.style.animation = 'none';
    void page.offsetHeight;
    page.style.animation = '';
    window.scrollTo(0, 0);
    page.classList.add('active');
  }
}

function goBack() {
  if (navHistory.length === 0) return;
  const prev = navHistory.pop();
  const current = document.querySelector('.page.active, .page.back-active');
  if (current) current.classList.remove('active', 'back-active');

  const prevPage = document.getElementById(prev.id);
  if (prevPage) {
    // Re-render if the page needs data
    if (prev.data != null) {
      currentPage = prev.id;
      switch(prev.id) {
        case 'phase0-detail': renderPhase0Detail(prev.data); break;
        case 'phase1-detail': renderPhase1Detail(prev.data); break;
        case 'match-detail': renderMatchDetail(prev.data); break;
      }
    }
    prevPage._pageData = prev.data;
    // Force reflow to ensure animation replays
    prevPage.style.animation = 'none';
    void prevPage.offsetHeight;
    prevPage.style.animation = '';
    prevPage.classList.add('back-active');
    const savedScroll = scrollPositions[prev.id] || 0;
    requestAnimationFrame(() => {
      window.scrollTo(0, savedScroll);
    });
  }
  currentPage = prev.id;
}

// ---- Shared: Flower Profile Card ----
function renderFlowerProfile(flowerName, options = {}) {
  const info = (typeof FLOWER_INFO !== 'undefined') ? FLOWER_INFO[flowerName] : null;
  const img = FLOWER_IMG[flowerName];
  const emoji = FLOWER_EMOJI[flowerName] || '🌸';
  const lang = FLOWER_LANG[flowerName] || '';
  const compact = options.compact || false;

  const imgHtml = img
    ? `<img src="${img}" alt="${flowerName}" class="flower-photo" onerror="this.style.display='none'">`
    : `<div class="flower-emoji-fallback">${emoji}</div>`;

  if (compact) {
    return `
      <div class="flower-profile compact">
        <div class="flower-profile-img">${imgHtml}</div>
        <div class="flower-profile-body">
          <div class="flower-profile-name">${emoji} ${flowerName}</div>
          <div class="flower-profile-lang">${lang}</div>
          ${info ? `<div class="flower-profile-brief">${info.traits.split('。')[0]}。</div>` : ''}
        </div>
      </div>
    `;
  }

  return `
    <div class="flower-profile full">
      <div class="flower-profile-img">${imgHtml}</div>
      <div class="flower-profile-body">
        <div class="flower-profile-name">${emoji} ${flowerName}</div>
        <div class="flower-profile-lang">${lang}</div>
        ${info ? `
          <div class="flower-profile-meta">
            ${info.origin ? `<span class="meta-tag">📍 ${info.origin}</span>` : ''}
            ${info.season ? `<span class="meta-tag">🗓 花期 ${info.season}</span>` : ''}
          </div>
          <div class="flower-profile-section">
            <div class="section-label">外观特征</div>
            <p>${info.traits}</p>
          </div>
          <div class="flower-profile-section">
            <div class="section-label">文化意义</div>
            <p>${info.culture}</p>
          </div>
          <div class="flower-profile-section">
            <div class="section-label">实用价值</div>
            <p>${info.uses}</p>
          </div>
          <div class="flower-profile-section fun-fact">
            <div class="section-label">💡 冷知识</div>
            <p>${info.funFact}</p>
          </div>
        ` : `
          <div class="flower-profile-section"><p style="color:var(--text-dim)">详细资料加载中...</p></div>
        `}
      </div>
    </div>
  `;
}

// ---- Phase 0 ----
function renderPhase0Grid() {
  const grid = document.getElementById('phase0-grid');
  grid.innerHTML = DOMAINS.map(d => `
    <div class="domain-card" style="--domain-color:${d.color}" onclick="navigateTo('phase0-detail','${d.id}')">
      <div class="domain-icon">${d.icon}</div>
      <div class="domain-name">${d.name}</div>
      <div class="domain-info">${d.desc}</div>
      <div class="domain-champion">
        <span class="label">八强代表 → </span>
        <span class="name">${d.flowers.map(f => `<img src="images/${f}.jpg" style="width:1.2em;height:1.2em;border-radius:50%;object-fit:cover;vertical-align:middle"> ${f}`).join(' · ')}</span>
      </div>
    </div>
  `).join('');
}

function renderPhase0Detail(domainId) {
  const d = DOMAINS.find(x => x.id === domainId);
  if (!d) return;
  document.getElementById('p0-domain-title').textContent = `${d.icon} ${d.name}域`;
  document.getElementById('p0-domain-desc').textContent = d.desc;

  // Finalists — clickable cards that expand to full profile
  const finalists = document.getElementById('p0-finalists');
  finalists.innerHTML = d.flowers.map(f => `
    <div class="finalist-card ${f === d.champion ? 'champion' : ''}" style="position:relative" onclick="toggleFlowerExpand(this, '${f}')">
      <div class="flower-img"><img src="images/${f}.jpg" alt="${f}" class="flower-photo" onerror="this.style.display='none'"></div>
      <div class="flower-name">${f}</div>
      <div class="flower-lang">${FLOWER_LANG[f] || ''}</div>
      <div class="flower-expand-hint">跳至详细资料 ↓</div>
    </div>
  `).join('');

  // Full flower profiles for all 8 flowers in this domain
  const allFlowers = document.getElementById('p0-all-flowers');
  allFlowers.innerHTML = d.flowers.map(f => renderFlowerProfile(f)).join('') +
    `<div class="phase-crosslink" onclick="navigateTo('phase1-detail','${domainId}')">
      <span>查看${d.name}域比拼 →</span>
    </div>`;
}

function toggleFlowerExpand(el, flowerName) {
  // Scroll the corresponding full profile into view
  const profiles = document.querySelectorAll('#p0-all-flowers .flower-profile');
  for (const p of profiles) {
    if (p.querySelector('.flower-profile-name')?.textContent.includes(flowerName)) {
      p.scrollIntoView({ behavior: 'smooth', block: 'center' });
      p.classList.add('highlight');
      setTimeout(() => p.classList.remove('highlight'), 2000);
      break;
    }
  }
}

// ---- Phase 1 ----
function renderPhase1Grid() {
  const grid = document.getElementById('phase1-grid');
  grid.innerHTML = DOMAINS.map(d => `
    <div class="domain-card" style="--domain-color:${d.color}" onclick="navigateTo('phase1-detail','${d.id}')">
      <div class="domain-icon">${d.icon}</div>
      <div class="domain-name">${d.name}域</div>
      <div class="domain-info">${d.desc}</div>
      <div class="domain-champion">
        <span class="label">🏆 域冠军：</span>
        <span class="name"><img src="images/${d.champion}.jpg" style="width:1.4em;height:1.4em;border-radius:50%;object-fit:cover;vertical-align:middle"> ${d.champion}</span>
      </div>
    </div>
  `).join('');
}

function renderPhase1Detail(domainId) {
  const d = DOMAINS.find(x => x.id === domainId);
  const matchData = PHASE1_MATCHES[domainId];
  if (!d || !matchData) return;

  document.getElementById('p1-domain-title').textContent = `${d.icon} ${d.name}域 · 花仙争辉`;

  renderBracket('p1-bracket', matchData.matches, domainId, 'phase1');

  const list = document.getElementById('p1-matches');
  list.innerHTML = '<h3 class="section-title">全部比赛</h3>' +
    matchData.matches.map((m, i) => `
    <div class="match-card" onclick="navigateTo('match-detail',${JSON.stringify({phase:'p1',domain:domainId,index:i}).replace(/"/g,'&quot;')})">
      <div class="round-label">${formatRound(m.round)}</div>
      <div class="fighters">
        <span class="fighter ${m.scoreA > m.scoreB ? 'winner' : 'loser'}">${FLOWER_EMOJI[m.a]||'🌸'} ${m.a}</span>
        <span class="vs">vs</span>
        <span class="fighter ${m.scoreB > m.scoreA ? 'winner' : 'loser'}">${FLOWER_EMOJI[m.b]||'🌸'} ${m.b}</span>
      </div>
      <div class="score">${m.scoreA} : ${m.scoreB}</div>
    </div>
  `).join('');
}

// ---- Match Detail ----
function renderMatchDetail(data) {
  let match, backPage, backData;
  if (typeof data === 'string') data = JSON.parse(data.replace(/&quot;/g,'"'));

  if (data.phase === 'p1') {
    match = PHASE1_MATCHES[data.domain].matches[data.index];
    backPage = 'phase1-detail';
    backData = data.domain;
  } else {
    match = PHASE2_MATCHES[data.index];
    backPage = 'phase2';
    backData = null;
  }

  document.getElementById('match-back-btn').onclick = () => goBack();
  document.getElementById('match-title').textContent = `${formatRound(match.round)}`;

  const isAWinner = match.scoreA > match.scoreB;
  const margin = Math.abs(match.scoreA - match.scoreB);
  const content = document.getElementById('match-content');

  content.innerHTML = `
    <div class="match-header">
      <div class="match-fighter ${isAWinner ? 'winner' : 'loser'}">
        <div class="emoji">${FLOWER_IMG[match.a] ? `<img src="${FLOWER_IMG[match.a]}" alt="${match.a}" style="width:80px;height:80px;border-radius:50%;object-fit:cover" onerror="this.style.display='none'">` : '🌸'}</div>
        <div class="name">${match.a}</div>
        <div style="font-size:0.8rem;color:var(--text-dim)">${FLOWER_LANG[match.a] || ''}</div>
      </div>
      <div class="match-vs">VS</div>
      <div class="match-fighter ${!isAWinner ? 'winner' : 'loser'}">
        <div class="emoji">${FLOWER_IMG[match.b] ? `<img src="${FLOWER_IMG[match.b]}" alt="${match.b}" style="width:80px;height:80px;border-radius:50%;object-fit:cover" onerror="this.style.display='none'">` : '🌸'}</div>
        <div class="name">${match.b}</div>
        <div style="font-size:0.8rem;color:var(--text-dim)">${FLOWER_LANG[match.b] || ''}</div>
      </div>
    </div>

    <div class="match-score-display">${match.scoreA} : ${match.scoreB}</div>
    <div class="match-margin">${margin <= 10 ? '⚡ 仅' + margin + '票之差！' : margin + '票差距'}</div>

    ${match.votes && match.votes.length ? renderVoteTable(match) : '<p style="color:var(--text-dim);text-align:center">投票明细数据整理中...</p>'}

    ${match.quotes && match.quotes.length ? `
      <div class="match-quotes">
        <h4 style="margin-bottom:16px;color:var(--text-bright)">💬 评审发言精选</h4>
        ${match.quotes.map(q => `
          <div class="match-quote">
            <span class="side">${q.side}</span>
            <span class="text">"${q.text}"</span>
            <div class="author">— ${q.author}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    <div class="match-flower-profiles">
      <h3 class="section-title">选手档案</h3>
      <div class="match-profiles-grid">
        ${renderFlowerProfile(match.a)}
        ${renderFlowerProfile(match.b)}
      </div>
    </div>
  `;

  setTimeout(() => animateVoteBars(), 100);
}

function renderVoteTable(match) {
  const isAWinner = match.scoreA > match.scoreB;
  return `
    <table class="vote-table">
      <thead>
        <tr>
          <th>评审团</th>
          <th>人数</th>
          <th style="text-align:right">${FLOWER_EMOJI[match.a]||''} ${match.a}</th>
          <th style="width:30%"></th>
          <th>${FLOWER_EMOJI[match.b]||''} ${match.b}</th>
        </tr>
      </thead>
      <tbody>
        ${match.votes.map((v, i) => {
          const j = JUDGES[i];
          const pctA = v[0] / j.count * 100;
          const pctB = v[1] / j.count * 100;
          const aWins = v[0] > v[1];
          return `
            <tr>
              <td>${j.icon} ${j.name}</td>
              <td style="color:var(--text-dim)">${j.count}</td>
              <td class="vote-count ${aWins ? 'winner' : ''}" style="text-align:right">${v[0]}</td>
              <td class="vote-bar-cell">
                <div style="display:flex;height:6px;gap:2px">
                  <div class="vote-bar left" data-width="${pctA}" style="width:0;flex:none;background:${aWins ? 'var(--accent)' : 'var(--text-dim)'}"></div>
                  <div class="vote-bar right" data-width="${pctB}" style="width:0;flex:none;background:${!aWins ? 'var(--accent)' : 'rgba(255,255,255,0.15)'}"></div>
                </div>
              </td>
              <td class="vote-count ${!aWins ? 'winner' : ''}">${v[1]}</td>
            </tr>
          `;
        }).join('')}
        <tr style="border-top:2px solid rgba(255,255,255,0.1);font-weight:700">
          <td>合计</td>
          <td style="color:var(--text-dim)">1060</td>
          <td class="vote-count ${isAWinner ? 'winner' : ''}" style="text-align:right">${match.scoreA}</td>
          <td></td>
          <td class="vote-count ${!isAWinner ? 'winner' : ''}">${match.scoreB}</td>
        </tr>
      </tbody>
    </table>
  `;
}

function animateVoteBars() {
  document.querySelectorAll('.vote-bar').forEach((bar, i) => {
    const width = bar.dataset.width;
    setTimeout(() => {
      bar.style.width = width + '%';
    }, i * 30);
  });
}

// ---- Phase 2 ----
function renderPhase2() {
  renderBracket('p2-bracket', PHASE2_MATCHES, null, 'phase2');

  const list = document.getElementById('p2-matches');
  list.innerHTML = '<h3 class="section-title">全部比赛</h3>' +
    PHASE2_MATCHES.map((m, i) => `
    <div class="match-card" onclick="navigateTo('match-detail',${JSON.stringify({phase:'p2',index:i}).replace(/"/g,'&quot;')})">
      <div class="round-label">${formatRound(m.round)}</div>
      <div class="fighters">
        <span class="fighter ${m.scoreA > m.scoreB ? 'winner' : 'loser'}">${FLOWER_EMOJI[m.a]||'🌸'} ${m.a}</span>
        <span class="vs">vs</span>
        <span class="fighter ${m.scoreB > m.scoreA ? 'winner' : 'loser'}">${FLOWER_EMOJI[m.b]||'🌸'} ${m.b}</span>
      </div>
      <div class="score">${m.scoreA} : ${m.scoreB}</div>
    </div>
  `).join('');
}

// ---- Bracket Rendering ----
function renderBracket(containerId, matches, domainId, phase) {
  const container = document.getElementById(containerId);
  if (!matches || matches.length === 0) {
    container.innerHTML = '<p style="color:var(--text-dim);padding:20px">赛程数据加载中...</p>';
    return;
  }

  const qf = matches.filter(m => m.round.startsWith('QF'));
  const sf = matches.filter(m => m.round.startsWith('SF'));
  const final = matches.filter(m => m.round === 'Final');

  container.innerHTML = `
    <div class="bracket">
      <div class="bracket-round">
        <div class="bracket-round-title">四分之一决赛</div>
        ${qf.map((m,i) => renderBracketMatch(m, phase, domainId, i)).join('')}
      </div>
      <div class="bracket-round">
        <div class="bracket-round-title">半决赛</div>
        ${sf.map((m,i) => renderBracketMatch(m, phase, domainId, qf.length + i)).join('')}
      </div>
      <div class="bracket-round">
        <div class="bracket-round-title">决赛</div>
        ${final.map((m,i) => renderBracketMatch(m, phase, domainId, qf.length + sf.length + i)).join('')}
      </div>
      ${final.length > 0 ? `
        <div class="bracket-round">
          <div class="bracket-round-title">🏆 冠军</div>
          <div style="padding:16px;text-align:center">
            <div><img src="images/${final[0].scoreA > final[0].scoreB ? final[0].a : final[0].b}.jpg" style="width:80px;height:80px;border-radius:50%;object-fit:cover"></div>
            <div style="font-size:1.2rem;font-weight:700;color:var(--accent);margin-top:8px">
              ${final[0].scoreA > final[0].scoreB ? final[0].a : final[0].b}
            </div>
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderBracketMatch(m, phase, domainId, index) {
  const dataStr = phase === 'phase2'
    ? JSON.stringify({phase:'p2',index}).replace(/"/g,'&quot;')
    : JSON.stringify({phase:'p1',domain:domainId,index}).replace(/"/g,'&quot;');

  return `
    <div class="bracket-match" onclick="navigateTo('match-detail','${dataStr}')">
      <div class="bracket-entry ${m.scoreA > m.scoreB ? 'winner' : 'loser'}">
        <span>${FLOWER_EMOJI[m.a]||'🌸'} ${m.a}</span>
        <span class="score">${m.scoreA}</span>
      </div>
      <div class="bracket-entry ${m.scoreB > m.scoreA ? 'winner' : 'loser'}">
        <span>${FLOWER_EMOJI[m.b]||'🌸'} ${m.b}</span>
        <span class="score">${m.scoreB}</span>
      </div>
    </div>
  `;
}

// ---- Domains Intro ----
function renderDomainsIntro() {
  const container = document.getElementById('domains-intro-content');

  const totalFlowers = 64;
  const totalCandidates = 355;

  container.innerHTML = `
    <div class="di-overview">
      <div class="di-narrative">
        <p>全球已知的开花植物超过 <strong>35 万种</strong>，分布在约 <strong>416 个科</strong> 中。我们从中挑选了 <strong>${totalCandidates} 种</strong>在人类文明中留下过深刻印记的花卉，最终由各域评审团选出 <strong>${totalFlowers} 位代表</strong>参加花仙子大赛。</p>
        <p>划分花域的依据不是植物学分类（那样太枯燥），而是 <strong>文化气质与审美意象</strong>——同一个域里的花，共享某种精神底色。东方古韵里的牡丹和梅花，跨越了芍药科和蔷薇科的界限，但它们共同构成了中国人心中"花"的原型。</p>
      </div>
      <div class="di-stats-row">
        <div class="di-stat-block">
          <div class="di-stat-num">${totalCandidates}</div>
          <div class="di-stat-label">候选花卉</div>
        </div>
        <div class="di-stat-block">
          <div class="di-stat-num">64</div>
          <div class="di-stat-label">科</div>
        </div>
        <div class="di-stat-block">
          <div class="di-stat-num">8</div>
          <div class="di-stat-label">花域</div>
        </div>
        <div class="di-stat-block">
          <div class="di-stat-num">${totalFlowers}</div>
          <div class="di-stat-label">入选代表</div>
        </div>
      </div>
    </div>

    <h3 class="section-title">为什么这样划分？</h3>
    <div class="di-philosophy">
      <p>传统植物学按进化关系分类：纲、目、科、属、种。但花仙子大赛关注的不是基因，而是 <strong>花与人之间的故事</strong>。一朵花的"意义"不在于它的花被片数量，而在于它唤起了什么样的情感。</p>
      <p>于是我们用八个维度重新组织了花的世界：<strong>历史文脉</strong>（东方古韵 vs 欧陆经典）、<strong>生态气候</strong>（热带风情 vs 坚韧之花）、<strong>生长环境</strong>（水泽灵秀 vs 野性之美）、<strong>时间诗意</strong>（暗夜魅影）、和 <strong>形态韵律</strong>（轻盈飞舞）。每个花域就像一个性格鲜明的展厅，走进去，你会遇见气质相近的一群花。</p>
    </div>

    <h3 class="section-title">八大花域</h3>
    <div class="di-domains-list">
      ${DOMAINS.map(d => {
        const flowerPreviews = d.flowers.map(f =>
          `<span class="di-flower-chip" style="--dc:${d.color}">${FLOWER_EMOJI[f]||'🌸'} ${f}</span>`
        ).join('');

        const domainDescMap = {
          d1: '以中国、日本、韩国传统文化为纽带。这里的花出现在唐诗、宋词、水墨画、茶道与禅院中。它们不只是植物，更是东方美学的符号——牡丹的雍容是盛唐，梅花的傲骨是文人。',
          d2: '从荷兰郁金香热到英国玫瑰园，从法国香水到北欧仲夏花环。这个域的花塑造了西方文明对"浪漫"的定义。它们是花店的常客，也是无数油画的主角。',
          d3: '赤道两侧 23.5° 以内的热烈绽放。高温高湿孕育了地球上最浓艳的花色——鸡蛋花的纯净、天堂鸟的张扬、三角梅的倔强。这里的花不需要花语，颜色本身就是语言。',
          d4: '没有人种植，没有人浇灌，但它们年年准时绽放。路边的蒲公英、田埂上的虞美人、篱笆上的金银花——这些花的美是"被发现"的美，是生命本身的不驯。',
          d5: '太阳落山后才是它们的舞台。昙花一现的惊艳、夜来香的暗涌、曼珠沙华的彼岸意象——这个域的花与黑暗共生，在人类的恐惧和敬畏之间开出神秘的花朵。',
          d6: '根扎在泥里，花开在水上。睡莲的宁静、鸢尾的优雅、荇菜的古意——水泽之花天生带着一种超脱的气质，仿佛它们不属于岸上的世界。',
          d7: '紫藤如瀑、蝴蝶兰似蝶、风铃草像铃——这个域的花共享一种"动态美"。它们不是静止的画，而是风中的舞者。形态的轻盈让它们成为艺术家最爱的模特。',
          d8: '海拔 4000 米的雪莲、沙漠深处的仙人掌花、岩缝中的格桑花——极端环境是它们的舞台。这些花用最少的资源开出最震撼的花朵，每一瓣都是对生命的礼赞。'
        };

        return `
          <div class="di-domain-card" style="--dc:${d.color}">
            <div class="di-domain-header">
              <span class="di-domain-icon">${d.icon}</span>
              <span class="di-domain-name">${d.name}</span>
              <span class="di-domain-count">${d.flowers.length} 位代表</span>
            </div>
            <div class="di-domain-body">${domainDescMap[d.id] || d.desc}</div>
            <div class="di-domain-flowers">${flowerPreviews}</div>
            <div class="di-domain-link" onclick="event.stopPropagation();navigateTo('phase0-detail','${d.id}')">
              进入${d.name}域 →
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// ---- Judges ----
// Pre-computed analysis from judge-results.json (embedded to avoid async load)
const JUDGE_ANALYSIS = {
  gardener: { agreeRate:76, contrarian:11, close:30, fav:['火焰树','玫瑰','牡丹'], analysis:'二十年的种花经验让园丁们的票投得又稳又准——76%的跟随大盘率说明他们深谙"群众的审美"。但园丁心里有本账：火焰树、玫瑰、牡丹这些好养又争气的花，他们永远投高票。而那些"看着好看但难伺候"的花，园丁的冷淡是藏不住的。' },
  artist: { agreeRate:59, contrarian:18, close:24, fav:['火焰树','紫藤','牡丹'], analysis:'艺术家评审团是全场最"叛逆"的灵魂之一——18次反大盘，在15组评审里格外扎眼。他们偏爱火焰树、紫藤、牡丹这类视觉冲击力强的花，对"群众喜闻乐见"的选择常常嗤之以鼻。24场势均力敌说明他们内部分歧也不小——审美这件事，艺术家之间也吵。' },
  photographer: { agreeRate:70, contrarian:14, close:23, fav:['火焰树','三角梅','薰衣草'], analysis:'摄影师的票跟着光影走。火焰树、三角梅、薰衣草这些层次丰富、微距友好的花，永远是他们的心头好。跟随大盘率70%说明他们虽然有自己的执念，但审美底线和大众高度重合。23场势均力敌——大概是横构图派和竖构图派又打起来了。' },
  botanist: { agreeRate:46, contrarian:27, close:37, fav:['萍蓬草','鬼兰','雪莲'], analysis:'植物学家看花不看脸——他们关心的是花被片数量、传粉策略和系统发育位置。萍蓬草、鬼兰、雪莲得到科学家的青睐，大概因为它们在分类学上足够"有故事"。27次反大盘投票暴露了一个事实：科学审美和大众审美之间，隔着一条进化树的距离。' },
  writer: { agreeRate:73, contrarian:11, close:16, fav:['梅花','荇菜','雪莲'], analysis:'作家诗人的票几乎是用墨水写的——梅花、荇菜、雪莲这些在诗词歌赋中出镜率最高的花，永远能拿到文人的额外加分。跟随大盘率73%说明文学审美和大众审美出人意料地同步。毕竟，能被写进诗里的花，多半也是被所有人记住的花。' },
  child: { agreeRate:48, contrarian:28, close:14, fav:['火焰树','雏菊','黑玫瑰'], analysis:'孩子是全场最不可预测的评审——28次反大盘，14场势均力敌，说明80个孩子的注意力分散在颜色、形状和"像不像冰淇淋"之间。他们偏爱火焰树、雏菊、黑玫瑰，讨厌的花则完全看心情。最纯真的审美，有时也是最混乱的。' },
  elder: { agreeRate:71, contrarian:14, close:17, fav:['菊花','雪莲','梅花'], analysis:'长者的票稳如磐石，71%的跟随大盘率是经验主义的胜利。他们坚定地站在菊花、雪莲、梅花这些"老派审美"一边，对新潮的花保持着礼貌而坚定的距离。每一票都像是在说："年轻时我也见过，最后留下来的还是这几朵。"' },
  worker: { agreeRate:68, contrarian:19, close:32, fav:['野百合','昙花','格桑花'], analysis:'百位打工人的票是全场最接地气的民意——他们不在乎花语多深沉、花型多精致，只在乎"窗台上能不能养活"和"加班回来还开不开"。野百合、昙花、格桑花是打工人的心头好，因为这些花像他们自己：不娇气，耐得住。19次反大盘，是生活给的底气。' },
  monk: { agreeRate:68, contrarian:17, close:24, fav:['鸡蛋花','格桑花','曼珠沙华'], analysis:'僧人评审团的审美确实和红尘不在一个频道——仅40票的配额让每一票都重如偈语，但17次反大盘说明他们有自己的花中禅意。鸡蛋花、格桑花、曼珠沙华得到僧人青睐，大概因为它们的气质里有一种出世的寂静。当所有人选热烈时，僧人永远选清凉。' },
  chef: { agreeRate:59, contrarian:16, close:26, fav:['茉莉','桂花','紫罗兰'], analysis:'厨师茶人的评审标准只有一条：能不能入菜入茶。茉莉、桂花、紫罗兰是他们的最爱，因为这些花在厨房里有第二条命。59%的跟随大盘率说明味觉审美和视觉审美之间的交集比想象中大——好看的花，往往也好吃。' },
  tcm: { agreeRate:63, contrarian:19, close:13, fav:['雪莲','牡丹','金银花'], analysis:'中医的票带着药香——雪莲、牡丹、金银花在《本草纲目》里都有记载，这些花在中医眼里不是花，是药引子。19次反大盘投票多半出现在"好看但没药用价值"的花身上。对中医来说，美不美是其次，能不能治病才是关键。' },
  bee: { agreeRate:56, contrarian:20, close:32, fav:['薰衣草','鬼兰','牡丹'], analysis:'蜜蜂代表是全场最诚实的评审——它们的票完全跟着花蜜产量走，没有情怀，没有文化包袱，纯粹的生物经济学。薰衣草、鬼兰、牡丹是蜜蜂的五星餐厅，而那些花粉少蜜腺差的花，别管长得多好看，蜜蜂给零分。40票虽少，但每一票都是飞了三公里用脚投出来的。' },
  fashion: { agreeRate:52, contrarian:24, close:18, fav:['黑玫瑰','火焰树','玫瑰'], analysis:'时尚设计师的审美永远领先半步——黑玫瑰、火焰树、玫瑰是T台上的常客，也是设计师的心头好。但24次反大盘暴露了时尚圈的老毛病：大众追什么，他们偏不选什么。52%的跟随大盘率其实不低，说明真正的时尚终究要回到经典。' },
  lover: { agreeRate:78, contrarian:13, close:18, fav:['玫瑰','黑玫瑰','茉莉'], analysis:'恋人评审团投票全看花语——玫瑰、黑玫瑰、茉莉这些在告白场景里出镜率最高的花，永远能拿到恋人的满分。18场势均力敌说明80对恋人的口味差异不小，毕竟每段爱情对花的期待都不同。但有一点是统一的：他们永远给"浪漫"加分。' },
  citizen: { agreeRate:75, contrarian:11, close:25, fav:['雪绒花','玫瑰','鬼兰'], analysis:'全球公民是全场视野最广的评审——他们的投票带着跨文化的比较意识。雪绒花、玫瑰、鬼兰能拿到全球公民的高票，说明这些花的影响力跨越了国界。11次反大盘往往发生在"中国审美独有的花"上——不是不美，是西方评委没有那层文化记忆。' }
};

function renderJudges() {
  const grid = document.getElementById('judges-grid');
  grid.innerHTML = JUDGES.map((j, ji) => {
    const a = JUDGE_ANALYSIS[j.id] || {};
    const favHtml = (a.fav || []).map(f => `<span class="fav-flower">${FLOWER_EMOJI[f]||'🌸'} ${f}</span>`).join('');

    return `
      <div class="judge-card" onclick="this.classList.toggle('expanded')">
        <div class="judge-card-top">
          <div class="icon">${j.icon}</div>
          <div class="name">${j.name}</div>
          <div class="count">${j.count} 票/场</div>
          <div class="judge-agree-pill">${a.agreeRate || 50}% 大盘</div>
          <div class="judge-expand-arrow">▾</div>
        </div>
        <div class="desc">${j.desc}</div>
        <div class="judge-detail">
          <div class="judge-stats">
            <div class="judge-stat">
              <span class="judge-stat-label">跟随大盘率</span>
              <span class="judge-stat-value">${a.agreeRate || 50}%</span>
            </div>
            <div class="judge-stat">
              <span class="judge-stat-label">反大盘场次</span>
              <span class="judge-stat-value">${a.contrarian || 0}/63</span>
            </div>
            <div class="judge-stat">
              <span class="judge-stat-label">势均力敌场</span>
              <span class="judge-stat-value">${a.close || 0}场</span>
            </div>
          </div>
          <div class="judge-fav">
            <div class="judge-fav-label">偏爱花卉</div>
            <div class="judge-fav-list">${favHtml}</div>
          </div>
          <div class="judge-analysis">${a.analysis || ''}</div>
        </div>
      </div>
    `;
  }).join('');
}

// ---- Utilities ----
function formatRound(r) {
  const map = {
    'QF1': '四分之一决赛 ①',
    'QF2': '四分之一决赛 ②',
    'QF3': '四分之一决赛 ③',
    'QF4': '四分之一决赛 ④',
    'SF1': '半决赛 ①',
    'SF2': '半决赛 ②',
    'Final': '🏆 决赛'
  };
  return map[r] || r;
}

// Handle browser back
window.addEventListener('popstate', () => {
  goBack();
});

// Init
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('hero').classList.add('active');
});
