const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '题目列表');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.txt'));

const banks = {};
for (const f of files) {
  const name = f.replace('.txt', '');
  const content = fs.readFileSync(path.join(dir, f), 'utf-8').replace(/\r\n/g, '\n').trim();
  banks[name] = content;
}

const banksJS = JSON.stringify(banks, null, 2).replace(/`/g, '__BACKTICK__');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>Java 八股文练习</title>
<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #f7f5f2;
  --surface: #ffffff;
  --surface-2: #faf8f6;
  --border: #e8e4de;
  --border-hover: #d4cfc6;
  --text: #1a1816;
  --text-2: #5c5650;
  --text-3: #9a948c;
  --accent: #c96442;
  --accent-hover: #b8573a;
  --accent-glow: rgba(201, 100, 66, 0.08);
  --accent-subtle: #fdf5f2;
  --accent-text: #ffffff;
  --tag-bg: #f0ece7;
  --tag-text: #6b645c;
  --success: #3a8d5c;
  --success-bg: #edf7f0;
  --danger: #c94442;
  --radius: 10px;
  --radius-sm: 6px;
  --shadow-sm: 0 1px 2px rgba(0,0,0,.04);
  --shadow: 0 2px 8px rgba(0,0,0,.06);
  --shadow-lg: 0 8px 24px rgba(0,0,0,.08);
  --font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif;
  --mono: "SF Mono", "Cascadia Code", "Fira Code", "JetBrains Mono", Consolas, monospace;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f0e0c;
    --surface: #1a1917;
    --surface-2: #201f1c;
    --border: #2e2c28;
    --border-hover: #3e3b36;
    --text: #e8e4de;
    --text-2: #a8a29e;
    --text-3: #6b6660;
    --accent: #e07a56;
    --accent-hover: #e88b6a;
    --accent-glow: rgba(224, 122, 86, 0.12);
    --accent-subtle: #1f1814;
    --accent-text: #1a1816;
    --tag-bg: #252320;
    --tag-text: #a8a29e;
    --success: #5cb87a;
    --success-bg: #141e17;
    --danger: #e06058;
    --shadow-sm: 0 1px 2px rgba(0,0,0,.2);
    --shadow: 0 2px 8px rgba(0,0,0,.3);
    --shadow-lg: 0 8px 24px rgba(0,0,0,.4);
  }
}

html { font-size: 16px; -webkit-tap-highlight-color: transparent; }
body {
  font-family: var(--font);
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  min-height: 100dvh;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* ===== Layout ===== */
.screen { display: none; min-height: 100dvh; padding: 32px 24px; }
.screen.active { display: flex; flex-direction: column; }
.container { max-width: 580px; width: 100%; margin: 0 auto; flex: 1; display: flex; flex-direction: column; }

/* ===== Header ===== */
.app-header {
  text-align: center;
  padding: 56px 0 44px;
}
.app-header h1 {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--text);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
.app-header h1 .dot {
  display: inline-block;
  width: 10px; height: 10px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}
.app-header p {
  color: var(--text-3);
  font-size: .9375rem;
  margin-top: 10px;
}

/* ===== Section Label ===== */
.section-label {
  font-size: .6875rem;
  font-weight: 600;
  color: var(--text-3);
  text-transform: uppercase;
  letter-spacing: .08em;
  margin-bottom: 12px;
  margin-top: 8px;
}

/* ===== Upload Zone ===== */
.upload-zone {
  border: 1.5px dashed var(--border);
  border-radius: var(--radius);
  padding: 52px 24px;
  text-align: center;
  cursor: pointer;
  transition: all .2s;
  background: var(--surface);
  position: relative;
}
.upload-zone:hover, .upload-zone.dragover {
  border-color: var(--accent);
  background: var(--accent-glow);
  box-shadow: var(--shadow);
}
.upload-zone input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
.upload-zone .upload-icon {
  display: block;
  width: 36px; height: 36px;
  margin: 0 auto 16px;
  color: var(--text-3);
  transition: color .2s;
}
.upload-zone:hover .upload-icon { color: var(--accent); }
.upload-zone p { color: var(--text-2); font-size: .875rem; }
.upload-zone .hint { color: var(--text-3); font-size: .8rem; margin-top: 6px; }

/* ===== Card ===== */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 22px 24px;
  margin-bottom: 20px;
  box-shadow: var(--shadow-sm);
  transition: box-shadow .2s;
}

/* ===== Toolbar ===== */
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}
.toolbar-title {
  font-size: .875rem;
  font-weight: 600;
  color: var(--text);
}
.toolbar-actions { display: flex; gap: 4px; }

/* ===== Chips ===== */
.chip-group { display: flex; flex-wrap: wrap; gap: 10px; }
.chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: var(--radius-sm);
  border: 1.5px solid var(--border);
  background: var(--surface);
  font-size: .8125rem;
  font-family: var(--mono);
  cursor: pointer;
  transition: all .15s;
  user-select: none;
  -webkit-user-select: none;
  color: var(--text-2);
}
.chip:hover { border-color: var(--border-hover); box-shadow: var(--shadow-sm); }
.chip.selected {
  background: var(--accent-subtle);
  color: var(--accent);
  border-color: var(--accent);
  font-weight: 600;
}
.chip .count {
  font-size: .6875rem;
  opacity: .5;
  font-weight: 400;
}

/* ===== Module Summary (built-in mode) ===== */
.module-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.module-summary .info {
  font-size: .8125rem;
  color: var(--text-2);
  line-height: 1.5;
}
.module-summary .info strong {
  color: var(--accent);
  font-family: var(--mono);
  font-weight: 600;
}
.toggle-switch {
  position: relative;
  width: 44px;
  height: 24px;
  flex-shrink: 0;
}
.toggle-switch input { opacity: 0; width: 0; height: 0; }
.toggle-slider {
  position: absolute;
  inset: 0;
  background: var(--border);
  border-radius: 12px;
  cursor: pointer;
  transition: background .25s;
}
.toggle-slider::before {
  content: '';
  position: absolute;
  width: 18px; height: 18px;
  left: 3px; top: 3px;
  background: #fff;
  border-radius: 50%;
  transition: transform .25s cubic-bezier(.4,0,.2,1);
  box-shadow: 0 1px 3px rgba(0,0,0,.15);
}
.toggle-switch input:checked + .toggle-slider { background: var(--accent); }
.toggle-switch input:checked + .toggle-slider::before { transform: translateX(20px); }

/* ===== Buttons ===== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  font-size: .875rem;
  font-weight: 500;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all .15s;
  font-family: var(--font);
  min-height: 40px;
  line-height: 1;
}
.btn:active { transform: scale(.97); }
.btn-primary {
  background: var(--accent);
  color: var(--accent-text);
  border-color: var(--accent);
  box-shadow: 0 1px 3px rgba(201,100,66,.2);
}
.btn-primary:hover { background: var(--accent-hover); box-shadow: 0 2px 6px rgba(201,100,66,.3); }
.btn-ghost {
  background: transparent;
  color: var(--text-2);
  border-color: var(--border);
}
.btn-ghost:hover { background: var(--accent-subtle); border-color: var(--border-hover); }
.btn-success {
  background: var(--success);
  color: #fff;
  border-color: var(--success);
  box-shadow: 0 1px 3px rgba(58,141,92,.2);
}
.btn-success:hover { filter: brightness(1.08); }
.btn-block { width: 100%; }
.btn-sm { padding: 5px 12px; font-size: .75rem; min-height: 30px; }

/* ===== Mode Cards ===== */
.mode-cards { display: flex; gap: 12px; margin-bottom: 20px; }
.mode-card {
  flex: 1;
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  cursor: pointer;
  transition: all .2s;
  box-shadow: var(--shadow-sm);
}
.mode-card:hover { border-color: var(--border-hover); box-shadow: var(--shadow); }
.mode-card.selected {
  border-color: var(--accent);
  background: var(--accent-glow);
  box-shadow: 0 0 0 1px var(--accent), var(--shadow);
}
.mode-card h3 {
  font-size: .875rem;
  font-weight: 600;
  margin-bottom: 4px;
}
.mode-card p {
  font-size: .75rem;
  color: var(--text-3);
  line-height: 1.4;
}
.mode-stepper {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-top: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  width: fit-content;
}
.mode-stepper button {
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: var(--text-2);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background .15s, color .15s;
  font-family: var(--mono);
  flex-shrink: 0;
}
.mode-stepper button:hover { background: var(--accent-subtle); color: var(--accent); }
.mode-stepper button:active { background: var(--border); }
.mode-stepper .stepper-value {
  width: 36px;
  text-align: center;
  font-size: .875rem;
  font-weight: 700;
  font-family: var(--mono);
  color: var(--text);
  border-left: 1px solid var(--border);
  border-right: 1px solid var(--border);
  height: 32px;
  line-height: 32px;
  user-select: none;
}

/* ===== Session Header ===== */
.session-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: var(--radius-sm);
  font-size: .6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .04em;
}
.badge-study { background: var(--accent-subtle); color: var(--accent); border: 1px solid var(--accent); }
.badge-exam { background: var(--success-bg); color: var(--success); border: 1px solid var(--success); }
.progress-text {
  font-size: .8125rem;
  color: var(--text-3);
  font-family: var(--mono);
  font-weight: 500;
}

/* Progress Bar */
.progress-bar-wrap {
  height: 3px;
  background: var(--border);
  margin-bottom: 14px;
  overflow: hidden;
  border-radius: 2px;
}
.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--accent-hover));
  transition: width .35s cubic-bezier(.4,0,.2,1);
  border-radius: 2px;
}

/* Module Tags */
.module-tags { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 14px; }
.module-tag {
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  font-size: .6875rem;
  background: var(--tag-bg);
  color: var(--tag-text);
  font-family: var(--mono);
  font-weight: 500;
}

/* ===== Question Card ===== */
.question-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px 22px;
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  box-shadow: var(--shadow-sm);
}
.question-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}
.question-module {
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  font-size: .6875rem;
  background: var(--accent-subtle);
  color: var(--accent);
  font-family: var(--mono);
  font-weight: 600;
}
.question-number {
  font-size: .6875rem;
  color: var(--text-3);
  font-family: var(--mono);
  margin-left: auto;
  font-weight: 500;
}
.q-tag {
  display: inline-block;
  padding: 1px 7px;
  border-radius: 4px;
  font-size: .625rem;
  font-family: var(--mono);
  font-weight: 600;
  line-height: 1.6;
}
.q-tag-year { background: var(--accent-subtle); color: var(--accent); }
.q-tag-freq { background: var(--success-bg); color: var(--success); }
.question-text {
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.75;
  margin-bottom: 14px;
  letter-spacing: -0.01em;
  color: var(--text);
}

/* Answer Area */
.answer-area {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}
.answer-area label {
  display: block;
  font-size: .6875rem;
  color: var(--text-3);
  margin-bottom: 6px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .06em;
  flex-shrink: 0;
}
.answer-textarea {
  width: 100%;
  flex: 1;
  min-height: 180px;
  padding: 14px 16px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius);
  font-size: .875rem;
  font-family: var(--font);
  line-height: 1.65;
  resize: vertical;
  transition: border-color .2s, box-shadow .2s;
  background: var(--surface-2);
  color: var(--text);
}
.answer-textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-glow);
}
.answer-textarea::placeholder { color: var(--text-3); }

/* Session Nav */
.session-nav {
  display: flex;
  gap: 10px;
  margin-top: 16px;
  padding-bottom: env(safe-area-inset-bottom);
}
.session-nav .btn { flex: 1; }

/* ===== Summary ===== */
.summary-header { padding: 36px 0 24px; }
.summary-header h2 {
  font-size: 1.375rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.summary-stats {
  display: flex;
  gap: 28px;
  margin-top: 14px;
}
.stat-value {
  font-size: 1.375rem;
  font-weight: 700;
  font-family: var(--mono);
  color: var(--accent);
}
.stat-label {
  font-size: .6875rem;
  color: var(--text-3);
  margin-top: 2px;
  font-weight: 500;
}

.summary-actions {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.summary-actions .btn { flex: 1; }

.summary-item {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px 18px;
  margin-bottom: 10px;
  box-shadow: var(--shadow-sm);
  transition: box-shadow .2s;
}
.summary-item:hover { box-shadow: var(--shadow); }
.summary-item-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}
.summary-q {
  font-weight: 500;
  font-size: .875rem;
  line-height: 1.65;
  margin-bottom: 12px;
}
.summary-a-label {
  font-size: .625rem;
  color: var(--text-3);
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: .06em;
  font-weight: 600;
}
.summary-a {
  padding: 12px 14px;
  background: var(--surface-2);
  border-radius: var(--radius-sm);
  font-size: .8125rem;
  line-height: 1.65;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--text-2);
  border: 1px solid var(--border);
}
.summary-a.empty { color: var(--text-3); font-style: italic; }

/* ===== Toast ===== */
.toast {
  position: fixed;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%) translateY(12px);
  background: var(--text);
  color: var(--bg);
  padding: 10px 24px;
  border-radius: var(--radius);
  font-size: .8125rem;
  font-weight: 500;
  opacity: 0;
  transition: all .25s cubic-bezier(.4,0,.2,1);
  z-index: 1000;
  pointer-events: none;
  white-space: nowrap;
  box-shadow: var(--shadow-lg);
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

/* ===== Footer Actions ===== */
.footer-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
  padding-top: 28px;
}

/* ===== Helper ===== */
.mt-auto { margin-top: auto; }
.text-center { text-align: center; }
.text-muted { color: var(--text-3); }
.text-sm { font-size: .8125rem; }

/* ===== Responsive ===== */
@media (min-width: 768px) {
  .screen { padding: 40px 48px; }
  .app-header { padding: 72px 0 56px; }
  .app-header h1 { font-size: 2.25rem; }
  .question-text { font-size: 1.0625rem; }
  .answer-textarea { min-height: 220px; }
}

/* ===== Animations ===== */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}
.fade-in { animation: fadeIn .25s ease; }
</style>
</head>
<body>

<!-- Setup Screen -->
<section id="setup-screen" class="screen active">
  <div class="container">
    <div class="app-header">
      <h1><span class="dot"></span>Java 八股文练习</h1>
      <p>选择模块和模式，开始练习</p>
    </div>

    <div id="module-section" class="card">
      <div class="toolbar">
        <span class="toolbar-title">选择模块</span>
        <div class="toolbar-actions">
          <button class="btn btn-sm btn-ghost" onclick="selectAllModules(true)">全选</button>
          <button class="btn btn-sm btn-ghost" onclick="selectAllModules(false)">取消</button>
        </div>
      </div>
      <div id="module-list" class="chip-group"></div>
    </div>

    <div id="mode-section">
      <p class="section-label">选择模式</p>
      <div class="mode-cards">
        <div class="mode-card selected" data-mode="study" onclick="selectMode('study')">
          <h3>刷题模式</h3>
          <p id="study-desc">根据所选模块随机出题，共 10 道</p>
          <div class="mode-stepper" onclick="event.stopPropagation()">
            <button onclick="adjustCount('study', -1)">−</button>
            <span class="stepper-value" id="study-count">10</span>
            <button onclick="adjustCount('study', 1)">+</button>
          </div>
        </div>
        <div class="mode-card" data-mode="exam" onclick="selectMode('exam')">
          <h3>考试模式</h3>
          <p id="exam-desc">全部模块随机 20 题</p>
          <div class="mode-stepper" onclick="event.stopPropagation()">
            <button onclick="adjustCount('exam', -1)">−</button>
            <span class="stepper-value" id="exam-count">20</span>
            <button onclick="adjustCount('exam', 1)">+</button>
          </div>
        </div>
      </div>
      <button class="btn btn-primary btn-block" onclick="startSession()">开始练习</button>
    </div>

    <div class="footer-actions mt-auto">
      <button class="btn btn-sm btn-ghost" onclick="toggleUpload()">导入额外题库</button>
      <button class="btn btn-sm btn-ghost" onclick="clearCache()">重置题库</button>
    </div>

    <div id="upload-zone" class="upload-zone" style="display:none;margin-top:12px">
      <input type="file" id="file-input" multiple accept=".txt,.md,.text">
      <svg class="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/>
        <path d="M14 2v6h6"/>
        <path d="M12 18v-6"/>
        <path d="m9 15 3-3 3 3"/>
      </svg>
      <p>点击或拖拽上传 .txt 文件</p>
      <p class="hint">文件名即模块名</p>
    </div>
  </div>
</section>

<!-- Session Screen -->
<section id="session-screen" class="screen">
  <div class="container">
    <div class="session-header">
      <span id="mode-badge" class="badge"></span>
      <span id="progress-text" class="progress-text"></span>
    </div>
    <div class="progress-bar-wrap">
      <div id="progress-bar" class="progress-bar" style="width:0"></div>
    </div>
    <div id="session-modules" class="module-tags"></div>

    <div id="question-card" class="question-card fade-in">
      <div class="question-meta">
        <span id="q-module" class="question-module"></span>
        <span id="q-tags"></span>
        <span id="q-number" class="question-number"></span>
      </div>
      <div id="q-text" class="question-text"></div>
      <div class="answer-area">
        <label for="answer-input">你的答案</label>
        <textarea id="answer-input" class="answer-textarea" placeholder="输入你的理解和回答..."></textarea>
      </div>
    </div>

    <div class="session-nav">
      <button id="prev-btn" class="btn btn-ghost" onclick="prevQuestion()">上一题</button>
      <button id="next-btn" class="btn btn-primary" onclick="nextQuestion()">下一题</button>
    </div>
  </div>
</section>

<!-- Summary Screen -->
<section id="summary-screen" class="screen">
  <div class="container">
    <div class="summary-header">
      <h2>练习总结</h2>
      <div id="summary-stats" class="summary-stats"></div>
    </div>

    <div class="summary-actions">
      <button class="btn btn-primary" onclick="copySummary()">复制全部</button>
      <button class="btn btn-ghost" onclick="newSession()">再来一轮</button>
    </div>

    <div id="summary-list"></div>
  </div>
</section>

<!-- Toast -->
<div id="toast" class="toast"></div>

<script>
// ===== Built-in Question Banks =====
const BUILTIN_BANKS = ${banksJS};

const state = {
  questionBank: new Map(),
  session: null,
  selectedMode: 'study',
  studyCount: 10,
  examCount: 20
};

document.addEventListener('DOMContentLoaded', () => {
  setupUpload();
  setupKeyboard();
  loadBuiltInBanks();
  loadFromCache();
  renderModules();
});

function loadBuiltInBanks() {
  for (const [name, content] of Object.entries(BUILTIN_BANKS)) {
    if (!state.questionBank.has(name)) {
      const questions = parseQuestions(content, name);
      if (questions.length > 0) state.questionBank.set(name, questions);
    }
  }
}

function setupUpload() {
  const zone = document.getElementById('upload-zone');
  const input = document.getElementById('file-input');
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('dragover'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
  });
  input.addEventListener('change', e => handleFiles(e.target.files));
}

async function handleFiles(files) {
  for (const file of files) {
    if (!file.name.match(/\\.(txt|md|text)$/i)) continue;
    const content = await readFile(file);
    const moduleName = file.name.replace(/\\.(txt|md|text)$/i, '');
    const questions = parseQuestions(content, moduleName);
    if (questions.length > 0) state.questionBank.set(moduleName, questions);
  }
  if (state.questionBank.size > 0) {
    renderModules();
  } else {
    showToast('未能解析到题目');
  }
}

function readFile(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = e => resolve(e.target.result);
    reader.readAsText(file, 'UTF-8');
  });
}

function parseQuestions(content, module) {
  content = content.replace(/^\\uFEFF/, '');
  const lines = content.replace(/\\r\\n/g, '\\n').replace(/\\r/g, '\\n').split('\\n');
  const questions = [];
  let current = null;
  const qRegex = /^\\s*(\\d+)\\s*[.、．]\\s*(.+)$/;
  const yearOnlyRegex = /^\\d{4}年?$/;
  const freqOnlyRegex = /^出现(\\d+)次$/;

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const qMatch = line.match(qRegex);
    if (qMatch) {
      if (current) questions.push(current);
      current = { id: module + '-' + qMatch[1], module, number: parseInt(qMatch[1]), text: qMatch[2], year: null, freq: null };
      continue;
    }
    if (current) {
      const yearMatch = line.match(yearOnlyRegex);
      if (yearMatch) { current.year = line.replace('年', ''); continue; }
      const freqMatch = line.match(freqOnlyRegex);
      if (freqMatch) { current.freq = parseInt(freqMatch[1]); continue; }
      current.text += '\\n' + line;
    }
  }
  if (current) questions.push(current);
  return questions;
}

function renderModules() {
  const list = document.getElementById('module-list');
  list.innerHTML = '';
  for (const [name, questions] of state.questionBank) {
    const chip = document.createElement('div');
    chip.className = 'chip selected';
    chip.dataset.module = name;
    chip.innerHTML = '<span>' + name + '</span><span class="count">' + questions.length + '</span>';
    chip.addEventListener('click', function() {
      this.classList.toggle('selected');
    });
    list.appendChild(chip);
  }
}

function selectAllModules(select) {
  document.querySelectorAll('#module-list .chip').forEach(c => {
    c.classList.toggle('selected', select);
  });
}

function getSelectedModules() {
  return Array.from(document.querySelectorAll('#module-list .chip.selected')).map(c => c.dataset.module);
}

function selectMode(mode) {
  state.selectedMode = mode;
  document.querySelectorAll('.mode-card').forEach(c => c.classList.toggle('selected', c.dataset.mode === mode));
}

function adjustCount(mode, delta) {
  const key = mode + 'Count';
  state[key] = Math.min(30, Math.max(2, state[key] + delta));
  document.getElementById(mode + '-count').textContent = state[key];
  const desc = mode === 'study'
    ? '根据所选模块随机出题，共 ' + state[key] + ' 道'
    : '全部模块随机 ' + state[key] + ' 题';
  document.getElementById(mode + '-desc').textContent = desc;
}

function startSession() {
  const modules = getSelectedModules();
  if (!modules.length) { showToast('请至少选择一个模块'); return; }
  const mode = state.selectedMode;
  const questions = mode === 'study' ? selectStudyQuestions(modules) : selectExamQuestions(modules);
  if (!questions.length) { showToast('题目不足'); return; }

  state.session = {
    mode, questions, currentIndex: 0, answers: new Map(),
    modules: [...new Set(questions.map(q => q.module))]
  };
  showScreen('session-screen');
  renderQuestion();
}

function selectStudyQuestions(modules) {
  const total = state.studyCount;
  const modCount = Math.min(randomInt(2, 3), modules.length);
  const chosen = shuffle([...modules]).slice(0, modCount);
  const perMod = Math.ceil(total / modCount);
  const result = [];
  for (const mod of chosen) {
    const bank = state.questionBank.get(mod);
    if (!bank?.length) continue;
    result.push(...shuffle([...bank]).slice(0, Math.min(perMod, bank.length)));
  }
  return shuffle(result).slice(0, total);
}

function selectExamQuestions(modules) {
  const pool = [];
  for (const mod of modules) { const b = state.questionBank.get(mod); if (b) pool.push(...b); }
  return shuffle(pool).slice(0, state.examCount);
}

function renderQuestion() {
  const s = state.session;
  const q = s.questions[s.currentIndex];
  const total = s.questions.length;
  const current = s.currentIndex + 1;

  document.getElementById('mode-badge').textContent = s.mode === 'study' ? '刷题' : '考试';
  document.getElementById('mode-badge').className = 'badge ' + (s.mode === 'study' ? 'badge-study' : 'badge-exam');
  document.getElementById('progress-text').textContent = current + ' / ' + total;
  document.getElementById('progress-bar').style.width = ((current / total) * 100) + '%';
  document.getElementById('session-modules').innerHTML = s.modules.map(m => '<span class="module-tag">' + m + '</span>').join('');
  document.getElementById('q-module').textContent = q.module;
  var tagsHTML = '';
  if (q.year) tagsHTML += '<span class="q-tag q-tag-year">' + q.year + '年</span>';
  if (q.freq) tagsHTML += '<span class="q-tag q-tag-freq">' + q.freq + '次</span>';
  document.getElementById('q-tags').innerHTML = tagsHTML;
  document.getElementById('q-number').textContent = '#' + q.number;
  document.getElementById('q-text').textContent = q.text;
  document.getElementById('answer-input').value = s.answers.get(q.id) || '';

  document.getElementById('prev-btn').disabled = s.currentIndex === 0;
  const nextBtn = document.getElementById('next-btn');
  if (s.currentIndex === total - 1) {
    nextBtn.textContent = '完成';
    nextBtn.className = 'btn btn-success';
  } else {
    nextBtn.textContent = '下一题';
    nextBtn.className = 'btn btn-primary';
  }

  const card = document.getElementById('question-card');
  card.classList.remove('fade-in');
  void card.offsetWidth;
  card.classList.add('fade-in');
}

function saveCurrentAnswer() {
  const s = state.session;
  if (!s) return;
  const q = s.questions[s.currentIndex];
  const v = document.getElementById('answer-input').value.trim();
  v ? s.answers.set(q.id, v) : s.answers.delete(q.id);
}

function nextQuestion() {
  saveCurrentAnswer();
  const s = state.session;
  s.currentIndex < s.questions.length - 1 ? (s.currentIndex++, renderQuestion()) : completeSession();
}

function prevQuestion() {
  saveCurrentAnswer();
  const s = state.session;
  if (s.currentIndex > 0) { s.currentIndex--; renderQuestion(); }
}

function completeSession() { renderSummary(); showScreen('summary-screen'); }

function renderSummary() {
  const s = state.session;
  document.getElementById('summary-stats').innerHTML =
    '<div class="stat-item"><div class="stat-value">' + s.questions.length + '</div><div class="stat-label">总题数</div></div>' +
    '<div class="stat-item"><div class="stat-value">' + s.modules.length + '</div><div class="stat-label">模块</div></div>' +
    '<div class="stat-item"><div class="stat-value">' + s.answers.size + '</div><div class="stat-label">已作答</div></div>';

  const list = document.getElementById('summary-list');
  list.innerHTML = '';
  s.questions.forEach((q, i) => {
    const answer = s.answers.get(q.id);
    const item = document.createElement('div');
    item.className = 'summary-item';
    var tags = '';
    if (q.year) tags += '<span class="q-tag q-tag-year">' + q.year + '年</span> ';
    if (q.freq) tags += '<span class="q-tag q-tag-freq">' + q.freq + '次</span> ';
    item.innerHTML =
      '<div class="summary-item-header">' +
        '<span class="question-module">' + q.module + '</span>' +
        tags +
        '<span class="question-number">#' + q.number + '</span>' +
      '</div>' +
      '<div class="summary-q">Q' + (i+1) + '. ' + q.text + '</div>' +
      '<div class="summary-a-label">你的答案</div>' +
      '<div class="summary-a' + (answer ? '' : ' empty') + '">' + (answer || '未作答') + '</div>';
    list.appendChild(item);
  });
}

function copySummary() {
  const s = state.session;
  const lines = ['=== Java 八股文练习总结 ===',
    '模式: ' + (s.mode === 'study' ? '刷题模式' : '考试模式') + ' | 共 ' + s.questions.length + ' 题 | ' + new Date().toLocaleDateString('zh-CN'), ''];
  const grouped = {};
  for (const q of s.questions) { (grouped[q.module] ??= []).push(q); }
  let n = 1;
  for (const [mod, qs] of Object.entries(grouped)) {
    lines.push('--- ' + mod + ' (' + qs.length + '题) ---', '');
    for (const q of qs) {
      lines.push('Q' + n + '. ' + q.text + (q.year ? ' (' + q.year + '年)' : ''));
      lines.push('A' + n + ': ' + (s.answers.get(q.id) || '（未作答）'), '');
      n++;
    }
  }
  const text = lines.join('\\n');
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('已复制'));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('已复制');
  }
}

function newSession() { state.session = null; showScreen('setup-screen'); }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function setupKeyboard() {
  document.addEventListener('keydown', e => {
    if (!state.session) return;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && document.getElementById('session-screen').classList.contains('active')) {
      e.preventDefault();
      nextQuestion();
    }
  });
}

function clearCache() {
  state.questionBank.clear();
  loadBuiltInBanks();
  renderModules();
  showToast('已重置为内置题库');
}

function toggleUpload() {
  const zone = document.getElementById('upload-zone');
  zone.style.display = zone.style.display === 'none' ? 'block' : 'none';
}

function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function randomInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
function showToast(m) {
  const t = document.getElementById('toast');
  t.textContent = m; t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 2000);
}
</script>
</body>
</html>`;

// Replace placeholder with actual backticks in the output
fs.writeFileSync(path.join(__dirname, 'index.html'), html.replace(/__BACKTICK__/g, '`'), 'utf-8');

let total = 0;
for (const [name, content] of Object.entries(banks)) {
  const count = (content.match(/^\d+\s*[.、．]/gm) || []).length;
  console.log(`  ${name}: ${count} 题`);
  total += count;
}
console.log(`\n  共 ${Object.keys(banks).length} 个模块，${total} 题`);
console.log('  index.html 已生成');
