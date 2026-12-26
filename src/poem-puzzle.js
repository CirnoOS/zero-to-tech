import "./assets/css/poem-puzzle.css";

const LEVEL_COUNT = 5;
const MAX_SCORE = 80; // 以 0.1 分为单位，即 8.0 分
const MAX_CHANCES = 3;
const PENALTIES = {
  wrong: 5,
  hintTitle: 6,
  hintAnswer: 10,
};
const CORRECT_DELAY = 900;
const WRONG_FEEDBACK_DELAY = 450;

// 每联 10 个字互不重复，避免字块池里出现相同字。
const POEM_BANK = [
  { upper: "床前明月光", lower: "疑是地上霜", title: "静夜思", author: "李白" },
  { upper: "白日依山尽", lower: "黄河入海流", title: "登鹳雀楼", author: "王之涣" },
  { upper: "欲穷千里目", lower: "更上一层楼", title: "登鹳雀楼", author: "王之涣" },
  { upper: "红豆生南国", lower: "春来发几枝", title: "相思", author: "王维" },
  { upper: "千山鸟飞绝", lower: "万径人踪灭", title: "江雪", author: "柳宗元" },
  { upper: "孤舟蓑笠翁", lower: "独钓寒江雪", title: "江雪", author: "柳宗元" },
  { upper: "好雨知时节", lower: "当春乃发生", title: "春夜喜雨", author: "杜甫" },
  { upper: "随风潜入夜", lower: "润物细无声", title: "春夜喜雨", author: "杜甫" },
  { upper: "海内存知己", lower: "天涯若比邻", title: "送杜少府之任蜀州", author: "王勃" },
  { upper: "采菊东篱下", lower: "悠然见南山", title: "饮酒·其五", author: "陶渊明" },
  { upper: "山气日夕佳", lower: "飞鸟相与还", title: "饮酒·其五", author: "陶渊明" },
  { upper: "生当作人杰", lower: "死亦为鬼雄", title: "夏日绝句", author: "李清照" },
  { upper: "海上生明月", lower: "天涯共此时", title: "望月怀远", author: "张九龄" },
  { upper: "举杯邀明月", lower: "对影成三人", title: "月下独酌", author: "李白" },
  { upper: "松下问童子", lower: "言师采药去", title: "寻隐者不遇", author: "贾岛" },
  { upper: "夕阳无限好", lower: "只是近黄昏", title: "乐游原", author: "李商隐" },
];

const els = {
  gamePlay: document.querySelector("#game-play"),
  levelCount: document.querySelector("#level-count"),
  scoreCount: document.querySelector("#score-count"),
  chanceDots: document.querySelector("#chance-dots"),
  hintTitleBtn: document.querySelector("#hint-title-btn"),
  hintAnswerBtn: document.querySelector("#hint-answer-btn"),
  hintText: document.querySelector("#hint-text"),
  feedback: document.querySelector("#feedback"),
  board: document.querySelector("#game-board"),
  stamp: document.querySelector("#result-stamp"),
  upperSlots: document.querySelector("#upper-slots"),
  lowerSlots: document.querySelector("#lower-slots"),
  pool: document.querySelector("#char-pool"),
  poolRemaining: document.querySelector("#pool-remaining"),
  nextBtn: document.querySelector("#next-btn"),
  resultPanel: document.querySelector("#result-panel"),
  resultTag: document.querySelector("#result-tag"),
  resultTitle: document.querySelector("#result-title"),
  resultScore: document.querySelector("#result-score"),
  resultNote: document.querySelector("#result-note"),
  restartBtn: document.querySelector("#restart-btn"),
};

const state = {
  levels: [],
  levelIndex: 0,
  score: MAX_SCORE,
  chances: MAX_CHANCES,
  tiles: [],
  placed: [],
  hintTitleUsed: false,
  hintAnswerUsed: false,
  revealed: false,
  locked: false,
  finished: false,
  stampText: "",
  message: null,
};

let timerId = null;

function shuffle(items) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function formatScore(tenths) {
  return (tenths / 10).toFixed(1);
}

function currentPoem() {
  return state.levels[state.levelIndex];
}

function tileChar(tileId) {
  return state.tiles[tileId].char;
}

function makeTiles(poem) {
  return shuffle([...poem.upper, ...poem.lower]).map((char, index) => ({
    id: index,
    char,
  }));
}

function clearPendingTimer() {
  if (timerId !== null) {
    window.clearTimeout(timerId);
    timerId = null;
  }
}

function renderSlots() {
  const upperSlots = document.createDocumentFragment();
  const lowerSlots = document.createDocumentFragment();

  for (let slotIndex = 0; slotIndex < 10; slotIndex += 1) {
    const isUpper = slotIndex < 5;
    const lineName = isUpper ? "上句" : "下句";
    const position = (slotIndex % 5) + 1;
    const tileId = state.placed[slotIndex];
    const button = document.createElement("button");

    button.type = "button";
    button.className = "poem-slot";
    button.dataset.slotIndex = String(slotIndex);

    if (tileId === null || tileId === undefined) {
      button.classList.add("is-empty");
      button.disabled = true;
      button.setAttribute("aria-label", `${lineName}第 ${position} 字，空位`);
    } else {
      const char = tileChar(tileId);
      button.classList.add("is-filled");
      button.textContent = char;
      button.disabled = state.locked;
      button.setAttribute(
        "aria-label",
        `${lineName}第 ${position} 字：${char}，点击退回字块池`
      );
    }

    (isUpper ? upperSlots : lowerSlots).appendChild(button);
  }

  els.upperSlots.replaceChildren(upperSlots);
  els.lowerSlots.replaceChildren(lowerSlots);
}

function renderPool() {
  const placedIds = new Set(state.placed.filter((id) => id !== null));
  const fragment = document.createDocumentFragment();

  state.tiles.forEach((tile) => {
    if (placedIds.has(tile.id)) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "char-tile";
    button.dataset.tileId = String(tile.id);
    button.textContent = tile.char;
    button.disabled = state.locked;
    button.setAttribute("aria-label", `字块：${tile.char}`);
    fragment.appendChild(button);
  });

  els.pool.replaceChildren(fragment);
  els.poolRemaining.textContent = String(state.tiles.length - placedIds.size);
}

function render() {
  const poem = currentPoem();

  els.levelCount.textContent = `${state.levelIndex + 1} / ${LEVEL_COUNT}`;
  els.scoreCount.textContent = `${formatScore(state.score)} / 8.0`;

  const dots = document.createDocumentFragment();
  for (let index = 0; index < MAX_CHANCES; index += 1) {
    const dot = document.createElement("span");
    dot.className = "poem-game__chance";
    if (index >= state.chances) dot.classList.add("is-lost");
    dot.setAttribute("aria-hidden", "true");
    dots.appendChild(dot);
  }
  els.chanceDots.replaceChildren(dots);
  els.chanceDots.setAttribute(
    "aria-label",
    `剩余机会 ${state.chances} 次，共 ${MAX_CHANCES} 次`
  );

  els.hintTitleBtn.disabled =
    state.finished || state.locked || state.hintTitleUsed;
  els.hintAnswerBtn.disabled =
    state.finished ||
    state.locked ||
    !state.hintTitleUsed ||
    state.hintAnswerUsed;

  const showMeta = Boolean(poem) && (state.hintTitleUsed || state.revealed);
  els.hintText.hidden = !showMeta;
  els.hintText.textContent = showMeta
    ? `《${poem.title}》 · ${poem.author}`
    : "";

  if (state.message) {
    els.feedback.textContent = state.message.text;
    els.feedback.dataset.tone = state.message.tone;
  } else {
    els.feedback.textContent = "";
    delete els.feedback.dataset.tone;
  }

  renderSlots();
  renderPool();

  els.nextBtn.hidden = !state.revealed || state.finished;
  els.nextBtn.textContent =
    state.levelIndex === LEVEL_COUNT - 1 ? "查看结果" : "下一关";

  els.stamp.hidden = !state.stampText;
  els.stamp.textContent = state.stampText;
}

function focusFirstTile() {
  const firstTile = els.pool.querySelector("button:not(:disabled)");
  if (firstTile) firstTile.focus();
}

function focusNextButton() {
  if (!els.nextBtn.hidden) els.nextBtn.focus();
}

function fillAnswer() {
  const poem = currentPoem();
  const answerChars = [...poem.upper, ...poem.lower];
  const usedIds = new Set();

  state.placed = answerChars.map((char) => {
    const tile = state.tiles.find(
      (item) => item.char === char && !usedIds.has(item.id)
    );
    if (!tile) return null;
    usedIds.add(tile.id);
    return tile.id;
  });
}

function loadLevel() {
  clearPendingTimer();

  state.tiles = makeTiles(currentPoem());
  state.placed = Array(10).fill(null);
  state.chances = MAX_CHANCES;
  state.hintTitleUsed = false;
  state.hintAnswerUsed = false;
  state.revealed = false;
  state.locked = false;
  state.stampText = "";
  state.message = {
    text: "点击字块依次填入空格，点已填的格子可以退回。",
    tone: "info",
  };

  els.board.classList.remove("is-wrong", "is-correct");
}

function finishGame(reason) {
  clearPendingTimer();
  state.finished = true;
  state.locked = true;

  els.gamePlay.hidden = true;
  els.resultPanel.hidden = false;

  if (reason === "score") {
    els.resultTag.textContent = "止步";
    els.resultTitle.textContent = "分数用完了";
    els.resultNote.textContent = `第 ${state.levelIndex + 1} 关时分数扣到 0，挑战结束。`;
  } else {
    els.resultTag.textContent = "完成";
    els.resultTitle.textContent = "挑战完成";
    els.resultNote.textContent =
      state.score === MAX_SCORE
        ? "5 关全部完成，一分未扣，满分通关！"
        : "5 关全部完成。";
  }

  els.resultScore.textContent = formatScore(state.score);
  els.resultTitle.focus();
}

function advanceLevel() {
  clearPendingTimer();
  if (state.finished) return;

  if (state.levelIndex === LEVEL_COUNT - 1) {
    finishGame("complete");
    return;
  }

  state.levelIndex += 1;
  loadLevel();
  render();
  focusFirstTile();
}

function startGame({ moveFocus = false } = {}) {
  clearPendingTimer();

  state.levels = shuffle(POEM_BANK).slice(0, LEVEL_COUNT);
  state.levelIndex = 0;
  state.score = MAX_SCORE;
  state.finished = false;

  els.gamePlay.hidden = false;
  els.resultPanel.hidden = true;

  loadLevel();
  render();

  if (moveFocus) focusFirstTile();
}

function judge() {
  const poem = currentPoem();
  const answer = `${poem.upper}${poem.lower}`;
  const assembled = state.placed.map((tileId) => tileChar(tileId)).join("");

  state.locked = true;

  if (assembled === answer) {
    state.stampText = "正确";
    state.message = { text: "拼对了！", tone: "ok" };
    render();
    els.board.classList.add("is-correct");
    timerId = window.setTimeout(() => {
      timerId = null;
      advanceLevel();
    }, CORRECT_DELAY);
    return;
  }

  state.stampText = "";
  state.chances -= 1;
  state.score = Math.max(0, state.score - PENALTIES.wrong);
  els.board.classList.add("is-wrong");
  state.message = {
    text: `拼错了，失去 1 次机会，扣 0.5 分。还剩 ${state.chances} 次机会。`,
    tone: "bad",
  };

  if (state.score === 0) {
    render();
    finishGame("score");
    return;
  }

  if (state.chances === 0) {
    state.revealed = true;
    fillAnswer();
    state.message = { text: "3 次机会用完了，已公布答案。", tone: "bad" };
    render();
    focusNextButton();
    return;
  }

  render();
  timerId = window.setTimeout(() => {
    timerId = null;
    state.placed = Array(10).fill(null);
    state.locked = false;
    els.board.classList.remove("is-wrong");
    render();
    focusFirstTile();
  }, WRONG_FEEDBACK_DELAY);
}

function handleTileClick(tileId) {
  if (state.locked || state.finished) return;
  if (state.placed.includes(tileId)) return;

  const slotIndex = state.placed.indexOf(null);
  if (slotIndex === -1) return;

  state.placed[slotIndex] = tileId;
  state.message = null;

  if (state.placed.every((id) => id !== null)) {
    judge();
    return;
  }

  render();
  focusFirstTile();
}

function handleSlotClick(slotIndex) {
  if (state.locked || state.finished) return;

  const tileId = state.placed[slotIndex];
  if (tileId === null || tileId === undefined) return;

  state.placed[slotIndex] = null;
  state.message = null;
  render();

  const tileButton = els.pool.querySelector(`[data-tile-id="${tileId}"]`);
  if (tileButton) {
    tileButton.focus();
  } else {
    focusFirstTile();
  }
}

function handleHintTitle() {
  if (state.locked || state.finished || state.hintTitleUsed) return;

  state.hintTitleUsed = true;
  state.score = Math.max(0, state.score - PENALTIES.hintTitle);

  if (state.score === 0) {
    render();
    finishGame("score");
    return;
  }

  state.message = { text: "已提示诗题与作者，扣 0.6 分。", tone: "info" };
  render();

  if (!els.hintAnswerBtn.disabled) els.hintAnswerBtn.focus();
}

function handleHintAnswer() {
  if (
    state.locked ||
    state.finished ||
    !state.hintTitleUsed ||
    state.hintAnswerUsed
  ) {
    return;
  }

  state.hintAnswerUsed = true;
  state.locked = true;
  state.score = Math.max(0, state.score - PENALTIES.hintAnswer);

  if (state.score === 0) {
    render();
    finishGame("score");
    return;
  }

  state.revealed = true;
  fillAnswer();
  state.message = { text: "已公布答案，扣 1.0 分。", tone: "info" };
  render();
  focusNextButton();
}

function init() {
  els.pool.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-tile-id]");
    if (!button) return;
    handleTileClick(Number(button.dataset.tileId));
  });

  els.board.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-slot-index]");
    if (!button) return;
    handleSlotClick(Number(button.dataset.slotIndex));
  });

  els.hintTitleBtn.addEventListener("click", handleHintTitle);
  els.hintAnswerBtn.addEventListener("click", handleHintAnswer);
  els.nextBtn.addEventListener("click", advanceLevel);
  els.restartBtn.addEventListener("click", () => startGame({ moveFocus: true }));

  startGame();
}

if (els.gamePlay) {
  init();
}
