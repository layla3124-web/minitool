/* =========================
   Tabs：切換介面（切來切去但感情不准動）
========================= */
const tabs = document.querySelectorAll(".tab");
const tools = document.querySelectorAll(".tool");

tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    tabs.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const target = btn.dataset.target;
    tools.forEach(s => s.classList.remove("active"));
    document.getElementById(target).classList.add("active");
  });
});

/* =========================
   共用：時間格式（數學很冷靜，愛情很吵）
========================= */
function formatDuration(ms){
  if (ms <= 0) return "已經到了 🤍（終於）";
  const totalSec = Math.floor(ms / 1000);
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${d} 天 ${h} 小時 ${m} 分 ${s} 秒（還在撐）`;
}

function pad2(n){ return String(n).padStart(2, "0"); }

function getLocalYMD(date){
  return `${date.getFullYear()}-${pad2(date.getMonth()+1)}-${pad2(date.getDate())}`;
}

/* =========================
   1️⃣ 一起等待：聖誕 / 跨年（搞笑版）
========================= */
const loveLines = [
  "我們不是在倒數，是在倒數誰先被烘乾。",
  "時間一直走，沒關係你先走，我享受一下沒有老公還有錢花的生活。",
  "每一秒都算數，但凡遲到先屠為敬。",
  "慢慢等沒關係，反正一個也別想跑。",
  "倒數的不是節日，是我什麼時候可以把你丟到愛河裡。",
  "今天也一樣：想打你，然後假裝很正常。"
];

const xmasLines = [
  "到那天，我想把第一句早安留給你（順便叫你起床買早餐嘻嘻）。",
  "聖誕不是禮物日，是可以合法要禮物的日子。",
  "早上八點前，先努力不要想（失敗）。"
];

const nyLines = [
  "跨年那一秒，希望你不要剛好在廁所。",
  "新年第一秒，希望你手機有電、有我。",
  "如果願望只能許一個：明年不要吵太多架。"
];

function pick(arr){
  return arr[Math.floor(Math.random() * arr.length)];
}

function setText(id, text){
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function shuffleLoveLine(){
  setText("loveLine", pick(loveLines));
}

function updateCountdowns(){
  const now = new Date();
  const year = now.getFullYear();

  const christmas = new Date(year, 11, 25, 8, 0, 0);
  const newYear = new Date(year + 1, 0, 1, 0, 0, 0);

  const xmasMs = christmas - now;
  const nyMs = newYear - now;

  setText("xmasTimer", formatDuration(xmasMs));
  setText("newYearTimer", formatDuration(nyMs));

  if (xmasMs <= 0) setText("xmasLine", "🎁 到了：可以名正言順黏人了。");
  else if (xmasMs < 6 * 3600 * 1000) setText("xmasLine", "快到了：先想好要不要早起。");
  else if (xmasMs < 2 * 86400 * 1000) setText("xmasLine", "快到了：行程空出來，不准裝忙。");
  else setText("xmasLine", pick(xmasLines));

  if (nyMs <= 0) setText("nyLine", "✨ 新年快樂：今年也沒甩掉彼此。");
  else if (nyMs < 6 * 3600 * 1000) setText("nyLine", "快到整點：手機拿好，不准消失。");
  else if (nyMs < 2 * 86400 * 1000) setText("nyLine", "跨年前：今年的委屈先放過。");
  else setText("nyLine", pick(nyLines));
}

shuffleLoveLine();
updateCountdowns();
setInterval(updateCountdowns, 1000);

/* =========================
   2️⃣ 我們走了多久（搞笑版）
========================= */
const startDate = document.getElementById("startDate");
const startTime = document.getElementById("startTime");
const togetherResult = document.getElementById("togetherResult");
const togetherLine = document.getElementById("togetherLine");

const togetherLines = [
  "不是每天都特別，但每天都要忍你。",
  "能走到現在，代表我們都滿難搞的。",
  "在一起久了，連沉默都知道在幹嘛。",
  "目前還沒分手，算是一種重大成就。",
  "走到現在還沒互封，這段感情很穩。",
  "能撐這麼久，代表真的有在愛。"
];

function getStartDateTime(){
  const d = startDate.value;
  if (!d) return null;
  const t = startTime.value || "00:00";
  const [yy, mm, dd] = d.split("-").map(Number);
  const [hh, mi] = t.split(":").map(Number);
  return new Date(yy, mm - 1, dd, hh, mi, 0);
}

function updateTogether(){
  const st = getStartDateTime();
  if (!st){
    togetherResult.textContent = "請先選擇日期（不然我算不了）";
    togetherLine.textContent = "選好日期，笑話才會出現。";
    return;
  }

  const now = new Date();
  const ms = now - st;

  if (ms < 0){
    togetherResult.textContent = "這是未來的日期欸 🤨";
    togetherLine.textContent = "你是不是想算倒數？那在第 4 頁。";
    return;
  }

  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);

  togetherResult.textContent = `我們已經一起撐了：${days} 天 ${hours} 小時 ${mins} 分`;
  if (!togetherLine.dataset.fixed){
    togetherLine.textContent = pick(togetherLines);
    togetherLine.dataset.fixed = "1";
  }
}

startDate.addEventListener("change", () => {
  togetherLine.dataset.fixed = "";
  updateTogether();
});
startTime.addEventListener("change", () => {
  togetherLine.dataset.fixed = "";
  updateTogether();
});

setInterval(updateTogether, 1000);

/* =========================
   3️⃣ 今日小任務（遠距離＋😈地獄，不重樣）
========================= */
const missionTitle = document.getElementById("missionTitle");
const missionDesc = document.getElementById("missionDesc");
const missionPoolHint = document.getElementById("missionPoolHint");

/* ---------- 題庫 ---------- */
const missionsSweetAll = [
  { title:"傳一張『現在的你』", desc:"不用好看，對方想看的是本人。", tag:"甜｜遠距離" },
  { title:"語音說一句：我今天有想到你", desc:"一句就好，不用演。", tag:"甜｜遠距離" },
  { title:"同步喝一口水", desc:"距離很遠，但一起很近。", tag:"甜｜遠距離" },
  { title:"傳一句：如果你在就好了", desc:"不用解釋，對方會懂。", tag:"甜｜遠距離" },
  { title:"一起聽同一首歌 1 分鐘", desc:"聽完只說一句感想。", tag:"甜｜遠距離" }
];

const missionsDailyAll = [
  { title:"傳一句：我到家了", desc:"讓對方放心。", tag:"日常｜遠距離" },
  { title:"問對方今天最累的是什麼", desc:"問了就聽完。", tag:"日常｜遠距離" },
  { title:"開著通話各做各的 10 分鐘", desc:"不用聊天。", tag:"日常｜遠距離" },
  { title:"提醒對方吃飯或休息", desc:"被提醒其實很幸福。", tag:"日常｜遠距離" },
  { title:"說清楚今天忙不忙", desc:"模糊最容易吵架。", tag:"日常｜遠距離" }
];

const missionsHellAll = [
  { title:"說出遠距離最折磨你的點", desc:"不能說沒事。", tag:"😈 地獄｜遠距離" },
  { title:"承認一次：你其實很黏", desc:"就算平常裝冷靜。", tag:"😈 地獄｜遠距離" },
  { title:"說一句：我有時候會亂想", desc:"不是指責，是分享。", tag:"😈 地獄｜遠距離" },
  { title:"說清楚什麼會讓你沒安全感", desc:"講出來比猜安全。", tag:"😈 地獄｜遠距離" },
  { title:"說一句：我其實需要你", desc:"需要不是弱。", tag:"😈 地獄｜遠距離" }
];

/* ---------- 洗牌 ---------- */
const shuffle = arr => [...arr].sort(() => Math.random() - 0.5);

let sweetDeck = shuffle(missionsSweetAll);
let dailyDeck = shuffle(missionsDailyAll);
let hellDeck  = shuffle(missionsHellAll);

function renderMission(card){
  missionTitle.textContent = `${card.title}（${card.tag}）`;
  missionDesc.textContent = card.desc;
  missionPoolHint.textContent =
    `甜 ${sweetDeck.length}｜日常 ${dailyDeck.length}｜地獄 ${hellDeck.length}`;
}

/* ---------- 抽卡 ---------- */
document.getElementById("drawSweetBtn")?.addEventListener("click", () => {
  if (!sweetDeck.length) sweetDeck = shuffle(missionsSweetAll);
  renderMission(sweetDeck.pop());
});

document.getElementById("drawDailyBtn")?.addEventListener("click", () => {
  if (!dailyDeck.length) dailyDeck = shuffle(missionsDailyAll);
  renderMission(dailyDeck.pop());
});

document.getElementById("drawMissionBtn")?.addEventListener("click", () => {
  const pool = [
    ...sweetDeck.map((c,i)=>["s",i,c]),
    ...dailyDeck.map((c,i)=>["d",i,c])
  ];
  if (!pool.length){
    sweetDeck = shuffle(missionsSweetAll);
    dailyDeck = shuffle(missionsDailyAll);
    return document.getElementById("drawMissionBtn").click();
  }
  const [t,i,c] = pool[Math.floor(Math.random()*pool.length)];
  t==="s" ? sweetDeck.splice(i,1) : dailyDeck.splice(i,1);
  renderMission(c);
});

document.getElementById("drawHellBtn")?.addEventListener("click", () => {
  if (!hellDeck.length) hellDeck = shuffle(missionsHellAll);
  renderMission(hellDeck.pop());
});

/* =========================
   4️⃣ 下一個我們的日子（搞笑版）
========================= */
const eventName = document.getElementById("eventName");
const eventDate = document.getElementById("eventDate");
const eventTime = document.getElementById("eventTime");
const eventResult = document.getElementById("eventResult");
const eventLine = document.getElementById("eventLine");

let eventTarget = null;

const eventLines = [
  "下一次不是等待，是終於不用忍耐，而可以直接送他歸西。",
  "期待請收好，不准偷用。",
  "我們在一起的那些日子，行程一律清空。",
  "到那天之前，我們先撐著。"
];

function buildEventDateTime(){
  const name = eventName.value.trim();
  const d = eventDate.value;
  const t = eventTime.value || "00:00";
  if (!name || !d) return null;

  const [yy, mm, dd] = d.split("-").map(Number);
  const [hh, mi] = t.split(":").map(Number);
  return { name, dt: new Date(yy, mm - 1, dd, hh, mi, 0) };
}

function updateEventCountdown(){
  if (!eventTarget){
    eventResult.textContent = "請先輸入事件與時間（我才能幫你等）";
    eventLine.textContent = "例如：下次見面 / 約會 / 終於可以過肩摔";
    return;
  }

  const now = new Date();
  const ms = eventTarget.dt - now;

  if (ms <= 0){
    eventResult.textContent = `🎉 ${eventTarget.name}：終於到了！`;
    eventLine.textContent = "今天不准說忙，忙你麻痺，直接開心。";
    return;
  }

  eventResult.textContent = `距離「${eventTarget.name}」還有：${formatDuration(ms)}`;
  if (!eventLine.dataset.fixed){
    eventLine.textContent = pick(eventLines);
    eventLine.dataset.fixed = "1";
  }
}

setInterval(updateEventCountdown, 1000);

/* 初始避免空畫面 */
updateTogether();
updateEventCountdown();
/* =========================
   修正：第一個介面「換一句 / 複製」
========================= */
document.getElementById("shuffleLineBtn")?.addEventListener("click", () => {
  shuffleLoveLine();
});

document.getElementById("copyLineBtn")?.addEventListener("click", async (e) => {
  const text = document.getElementById("loveLine")?.textContent || "";
  if (!text) return;

  const btn = e.currentTarget;
  try{
    await navigator.clipboard.writeText(text);
    btn.textContent = "已複製 🤍";
    setTimeout(() => (btn.textContent = "複製文案"), 1200);
  }catch{
    alert("複製失敗，請手動複製：\n\n" + text);
  }
});

/* =========================
   修正：第四個介面「下次見面」
========================= */
document.getElementById("startEventBtn")?.addEventListener("click", () => {
  const built = buildEventDateTime();
  if (!built){
    eventResult.textContent = "請先輸入事件名稱與日期";
    eventLine.textContent = "例如：下次見面 / 旅行 / 約會";
    eventTarget = null;
    return;
  }
  eventTarget = built;
  eventLine.dataset.fixed = "";
  updateEventCountdown();
});

document.getElementById("clearEventBtn")?.addEventListener("click", () => {
  eventName.value = "";
  eventDate.value = "";
  eventTime.value = "00:00";
  eventTarget = null;
  eventLine.dataset.fixed = "";
  updateEventCountdown();
});
