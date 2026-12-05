/* 🥝 第 6 课：像素 AI 小实验
 *  .eyes-demo  电脑的眼睛：图片在电脑里就是一张数字表
 *  .xo-demo    教电脑认 X 和 O：记住例子，新图和每个例子比，最像的那个说了算
 *  只用浏览器自带的东西，不用外部库。文字中英双语：L('中文', 'English')。
 */
(function () {
  'use strict';

  function L(zh, en) { return '<span class="zh">' + zh + '</span><span class="en">' + en + '</span>'; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function btn(html, cls) { var b = el('button', 'pg-btn' + (cls ? ' ' + cls : ''), html); b.type = 'button'; return b; }
  function brand() { return getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() || '#16a34a'; }

  /* ================= 👀 电脑的眼睛 ================= */
  var PICTURES = [
    { zh: '火箭', en: 'a rocket', rows: [
      '0000110000', '0001111000', '0001111000', '0001001000', '0001111000',
      '0001111000', '0011111100', '0110110110', '0100110010', '0001001000'] },
    { zh: '笑脸', en: 'a smiley face', rows: [
      '0011111100', '0100000010', '1010000101', '1000000001', '1000000001',
      '1010000101', '1001111001', '0100000010', '0011111100', '0000000000'] },
    { zh: '猫脸', en: 'a cat face', rows: [
      '1000000001', '1100000011', '1111111111', '1111111111', '1001111001',
      '1111111111', '1111001111', '0111111110', '0011111100', '0000000000'] }
  ];

  function initEyes(root) {
    var idx = 0, shown = false;
    var head = el('p', 'eyes-q');
    var grid = el('div', 'num-grid');
    var bar = el('div', 'pa-bar');
    var reveal = btn(L('🎨 把 1 涂黑看看', '🎨 Colour in the 1s'), 'run');
    var next = btn(L('➡️ 下一张', '➡️ Next picture'));
    bar.appendChild(reveal); bar.appendChild(next);
    var answer = el('p', 'pa-result');
    root.appendChild(head); root.appendChild(grid); root.appendChild(bar); root.appendChild(answer);

    function draw() {
      var p = PICTURES[idx];
      head.innerHTML = L('第 ' + (idx + 1) + ' / ' + PICTURES.length + ' 张：这是电脑「看到」的样子。<b>只看数字</b>，你能猜出画的是什么吗？',
        'Picture ' + (idx + 1) + ' / ' + PICTURES.length + ': this is what the computer "sees". <b>Just from the numbers</b>, can you tell what it is?');
      grid.innerHTML = '';
      grid.style.gridTemplateColumns = 'repeat(' + p.rows[0].length + ', 1fr)';
      p.rows.forEach(function (r) {
        r.split('').forEach(function (ch) {
          var c = el('span', 'num-cell' + (shown && ch === '1' ? ' on' : ''), ch);
          grid.appendChild(c);
        });
      });
      reveal.innerHTML = shown ? L('🔢 变回数字', '🔢 Back to numbers') : L('🎨 把 1 涂黑看看', '🎨 Colour in the 1s');
      answer.innerHTML = shown ? L('是' + p.zh + '！数字一点没变，变的只是<b>你</b>能不能看懂。', 'It\'s ' + p.en + '! The numbers didn\'t change at all; only whether <b>you</b> could read them.') : '';
    }
    reveal.onclick = function () { shown = !shown; draw(); };
    next.onclick = function () { idx = (idx + 1) % PICTURES.length; shown = false; draw(); };
    draw();

    var src = root.getAttribute('data-photo');
    if (src) initPhoto(root, src);
  }

  function initPhoto(root, src) {
    var box = el('div', 'photo-demo');
    box.appendChild(el('h4', null, L('📷 真照片也一样', '📷 Real photos too')));
    var bar = el('div', 'pa-bar');
    var bPhoto = btn(L('📷 照片', '📷 Photo'));
    var bBlocks = btn(L('🟫 变成格子', '🟫 Turn into squares'));
    var bNums = btn(L('🔢 变成数字', '🔢 Turn into numbers'));
    [bPhoto, bBlocks, bNums].forEach(function (b) { bar.appendChild(b); });
    var sliderWrap = el('label', 'pa-slider', L('一行几个格子：', 'Squares per row: '));
    var slider = document.createElement('input');
    slider.type = 'range'; slider.min = '4'; slider.max = '64'; slider.value = '16';
    var sliderVal = el('b', null, '16');
    sliderWrap.style.display = 'none';
    sliderWrap.appendChild(slider); sliderWrap.appendChild(sliderVal);
    var stage = el('div', 'photo-stage');
    var canvas = document.createElement('canvas');
    var nums = el('div', 'photo-nums');
    stage.appendChild(canvas); stage.appendChild(nums);
    var caption = el('p', 'muted photo-cap');
    var numNote = el('p', 'muted photo-cap', L('为了好看，这里每格只显示一个<b>亮度</b>数：0 最黑，255 最白。', 'To keep it readable, each square shows just one <b>brightness</b> number: 0 is darkest, 255 is brightest.'));
    box.appendChild(bar); box.appendChild(sliderWrap); box.appendChild(stage); box.appendChild(numNote); box.appendChild(caption);
    root.appendChild(box);

    var img = new Image();
    var mode = 'photo';
    img.onload = function () {
      var w = img.naturalWidth, h = img.naturalHeight;
      caption.innerHTML = L('这张照片宽 ' + w + '、高 ' + h + ' 个格子（像素），一共 <b>' + (w * h).toLocaleString() + '</b> 个。彩色照片每个格子有红、绿、蓝 3 个数，所以电脑拿到的是 <b>' + (w * h * 3).toLocaleString() + '</b> 个数。手机拍的照片大约有 1200 万个格子！',
        'This photo is ' + w + ' squares (pixels) wide and ' + h + ' high: <b>' + (w * h).toLocaleString() + '</b> in all. A colour photo has 3 numbers per square (red, green, blue), so the computer gets <b>' + (w * h * 3).toLocaleString() + '</b> numbers. A phone photo has about 12 million squares!');
      render();
    };
    img.src = src;

    function render() {
      if (!img.naturalWidth) return;
      var maxW = Math.min(stage.clientWidth || 480, 480);
      var ratio = img.naturalHeight / img.naturalWidth;
      [bPhoto, bBlocks, bNums].forEach(function (b) { b.classList.remove('run'); });
      sliderWrap.style.display = mode === 'blocks' ? '' : 'none';
      numNote.style.display = mode === 'nums' ? '' : 'none';
      if (mode === 'nums') {
        bNums.classList.add('run');
        canvas.style.display = 'none'; nums.style.display = '';
        var cols = 12, rows = Math.max(1, Math.round(cols * ratio));
        var g = grey(cols, rows);
        nums.style.gridTemplateColumns = 'repeat(' + cols + ', 1fr)';
        nums.innerHTML = '';
        g.forEach(function (v) {
          var c = el('span', null, String(v));
          c.style.background = 'rgb(' + v + ',' + v + ',' + v + ')';
          c.style.color = v > 128 ? '#000' : '#fff';
          nums.appendChild(c);
        });
        return;
      }
      canvas.style.display = ''; nums.style.display = 'none';
      canvas.width = maxW; canvas.height = Math.round(maxW * ratio);
      var ctx = canvas.getContext('2d');
      if (mode === 'photo') {
        bPhoto.classList.add('run');
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        return;
      }
      bBlocks.classList.add('run');
      var n = +slider.value, m = Math.max(1, Math.round(n * ratio));
      var tmp = document.createElement('canvas'); tmp.width = n; tmp.height = m;
      tmp.getContext('2d').drawImage(img, 0, 0, n, m);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(tmp, 0, 0, canvas.width, canvas.height);
    }

    function grey(cols, rows) {
      var tmp = document.createElement('canvas'); tmp.width = cols; tmp.height = rows;
      var t = tmp.getContext('2d'); t.drawImage(img, 0, 0, cols, rows);
      var d;
      try { d = t.getImageData(0, 0, cols, rows).data; } catch (e) { return []; }
      var out = [];
      for (var i = 0; i < d.length; i += 4) out.push(Math.round(0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]));
      return out;
    }

    bPhoto.onclick = function () { mode = 'photo'; render(); };
    bBlocks.onclick = function () { mode = 'blocks'; render(); };
    bNums.onclick = function () { mode = 'nums'; render(); };
    slider.oninput = function () { sliderVal.textContent = slider.value; render(); };
    window.addEventListener('resize', render);
  }

  /* ================= ✏️ 教电脑认 X 和 O ================= */
  var N = 9;

  function blank() { var a = []; for (var i = 0; i < N * N; i++) a.push(0); return a; }
  function inkCount(g) { var k = 0; g.forEach(function (v) { if (v) k++; }); return k; }

  // 把图挪到正中间（不改大小），这样画偏了一点也能比
  function center(g) {
    var x0 = N, x1 = -1, y0 = N, y1 = -1;
    g.forEach(function (v, i) {
      if (!v) return;
      var x = i % N, y = Math.floor(i / N);
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    });
    if (x1 < 0) return g.slice();
    var dx = Math.floor((N - 1 - x1 - x0) / 2), dy = Math.floor((N - 1 - y1 - y0) / 2);
    var o = blank();
    g.forEach(function (v, i) { if (v) o[(Math.floor(i / N) + dy) * N + (i % N) + dx] = 1; });
    return o;
  }

  // 像不像：两张都涂了的格子 ÷ 至少一张涂了的格子
  function compare(a, b) {
    var both = 0, any = 0;
    for (var i = 0; i < a.length; i++) { if (a[i] && b[i]) both++; if (a[i] || b[i]) any++; }
    return { both: both, any: any, score: any ? both / any : 0 };
  }

  // 一格都没对上时用：墨水在对方墨水上或者紧挨着（上下左右一格）就算「碰到」
  function touch(a, b) {
    function near(g, i) {
      if (g[i]) return true;
      var x = i % N, y = Math.floor(i / N);
      return (x > 0 && g[i - 1]) || (x < N - 1 && g[i + 1]) || (y > 0 && g[i - N]) || (y < N - 1 && g[i + N]);
    }
    var t = 0, ink = 0;
    for (var i = 0; i < a.length; i++) {
      if (a[i]) { ink++; if (near(b, i)) t++; }
      if (b[i]) { ink++; if (near(a, i)) t++; }
    }
    return ink ? t / ink : 0;
  }

  function guess(examples, g) {
    var G = center(g), best = null, near = false;
    var all = examples.map(function (ex) {
      var r = compare(center(ex.grid), G);
      r.ex = ex;
      if (!best || r.score > best.score) best = r;
      return r;
    });
    if (best && best.score === 0) {
      near = true; best = null;
      all.forEach(function (r) { r.near = touch(center(r.ex.grid), G); if (!best || r.near > best.near) best = r; });
    }
    var key = near ? 'near' : 'score';
    var tie = best && all.some(function (r) { return r !== best && r[key] === best[key] && r.ex.label !== best.ex.label; });
    return { all: all, best: best, tie: tie, near: near, centered: G };
  }

  // 现成的例子（「一键教坏」用）
  function shapeX(s) { var g = blank(), c = 4; for (var k = -s; k <= s; k++) { g[(c + k) * N + c + k] = 1; g[(c - k) * N + c + k] = 1; } return g; }
  function shapeO(s) {
    var g = blank(), c = 4;
    for (var k = -s; k <= s; k++) { g[(c + k) * N + c - s] = 1; g[(c + k) * N + c + s] = 1; g[(c - s) * N + c + k] = 1; g[(c + s) * N + c + k] = 1; }
    if (s >= 2) [[-s, -s], [s, -s], [-s, s], [s, s]].forEach(function (p) { g[(c + p[1]) * N + c + p[0]] = 0; });
    return g;
  }
  function plus(g, cells) { g = g.slice(); cells.forEach(function (i) { g[i] = 1; }); return g; }

  function initXO(root) {
    var examples = [];
    var draft = blank();
    var painting = null; // 1 = 涂, 0 = 擦
    var lastGuess = null;

    var top = el('div', 'xo-top');
    var left = el('div', 'xo-left');
    var gridEl = el('div', 'xo-grid');
    gridEl.style.gridTemplateColumns = 'repeat(' + N + ', 1fr)';
    var cells = [];
    for (var i = 0; i < N * N; i++) { var c = el('div', 'xo-cell'); c.setAttribute('data-i', i); gridEl.appendChild(c); cells.push(c); }
    left.appendChild(gridEl);
    left.appendChild(el('p', 'muted xo-hint', L('按住拖动来涂，点涂过的格子擦掉。', 'Click and drag to paint; start on a painted square to erase.')));

    var right = el('div', 'xo-right');
    var teachBar = el('div', 'pa-bar');
    var bX = btn(L('✖️ 这是 X，记住它', '✖️ This is an X, remember it'));
    var bO = btn(L('⭕ 这是 O，记住它', '⭕ This is an O, remember it'));
    teachBar.appendChild(bX); teachBar.appendChild(bO);
    var askBar = el('div', 'pa-bar');
    var bGuess = btn(L('🔮 你猜这是什么？', '🔮 What do you think this is?'), 'run');
    var bClear = btn(L('🧽 擦掉重画', '🧽 Clear'));
    askBar.appendChild(bGuess); askBar.appendChild(bClear);
    var result = el('div', 'pa-result xo-result');
    right.appendChild(teachBar); right.appendChild(askBar); right.appendChild(result);
    top.appendChild(left); top.appendChild(right);

    var memEl = el('div', 'xo-memory');
    var memBar = el('div', 'pa-bar');
    var bForget = btn(L('🗑️ 忘掉所有例子', '🗑️ Forget all examples'));
    var bBad = btn(L('🙈 一键教坏：X 都很小，O 都很大', '🙈 Teach it badly: all Xs small, all Os big'));
    memBar.appendChild(bForget); memBar.appendChild(bBad);

    root.appendChild(top);
    root.appendChild(el('h4', null, L('🧠 电脑的记忆：你教过它的例子', '🧠 The computer\'s memory: the examples you taught it')));
    root.appendChild(memEl);
    root.appendChild(memBar);

    function paintCells() { cells.forEach(function (c, i) { c.classList.toggle('on', !!draft[i]); }); }

    function cellFromEvent(e) {
      var t = document.elementFromPoint(e.clientX, e.clientY);
      return t && t.classList && t.classList.contains('xo-cell') && gridEl.contains(t) ? +t.getAttribute('data-i') : -1;
    }
    gridEl.addEventListener('pointerdown', function (e) {
      var i = cellFromEvent(e); if (i < 0) return;
      e.preventDefault();
      painting = draft[i] ? 0 : 1;
      draft[i] = painting; paintCells(); clearGuess();
    });
    gridEl.addEventListener('pointermove', function (e) {
      if (painting === null) return;
      var i = cellFromEvent(e); if (i < 0 || draft[i] === painting) return;
      draft[i] = painting; paintCells();
    });
    window.addEventListener('pointerup', function () { painting = null; });
    gridEl.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    function clearGuess() { lastGuess = null; result.innerHTML = ''; drawMemory(); }

    function teach(label) {
      if (inkCount(draft) < 3) { result.innerHTML = L('先在格子里画一个 ' + label + '（至少涂 3 格）。', 'Draw an ' + label + ' first (paint at least 3 squares).'); return; }
      examples.push({ label: label, grid: draft.slice() });
      draft = blank(); paintCells(); lastGuess = null;
      var nx = examples.filter(function (e) { return e.label === 'X'; }).length, no = examples.length - nx;
      result.innerHTML = L('记住了！现在它有 ' + nx + ' 个 X、' + no + ' 个 O 的例子。', 'Got it! It now has ' + nx + ' X and ' + no + ' O examples.') +
        (nx >= 1 && no >= 1 ? '' : '<br>' + L('两种都要教，它才能比。', 'Teach it both kinds so it can compare.'));
      drawMemory();
    }

    bX.onclick = function () { teach('X'); };
    bO.onclick = function () { teach('O'); };
    bClear.onclick = function () { draft = blank(); paintCells(); clearGuess(); };
    bForget.onclick = function () { examples = []; draft = blank(); paintCells(); clearGuess(); result.innerHTML = L('全忘了。它现在什么都不知道。', 'All forgotten. It knows nothing now.'); };
    bBad.onclick = function () {
      var x = shapeX(2), o4 = shapeO(4), o3 = shapeO(3);
      examples = [
        { label: 'X', grid: x }, { label: 'X', grid: plus(x, [3 * N + 4]) }, { label: 'X', grid: plus(x, [4 * N + 3, 4 * N + 5]) },
        { label: 'O', grid: o4 }, { label: 'O', grid: o3 }, { label: 'O', grid: plus(o4, [0 * N + 1, 8 * N + 7]) }
      ];
      draft = blank(); paintCells(); clearGuess();
      result.innerHTML = L('教好了：3 个<b>小</b> X，3 个<b>大</b> O。现在画一个<b>小小的 O</b>，让它猜。', 'Done: 3 <b>small</b> Xs and 3 <b>big</b> Os. Now draw a <b>small O</b> and ask it.');
    };

    bGuess.onclick = function () {
      var nx = examples.filter(function (e) { return e.label === 'X'; }).length, no = examples.length - nx;
      if (!nx || !no) { result.innerHTML = L('它还没学过 X 和 O 两种例子，没法猜。先教它！', 'It hasn\'t seen both X and O examples yet, so it can\'t guess. Teach it first!'); return; }
      if (inkCount(draft) < 3) { result.innerHTML = L('先画一个新的图形，再让它猜。', 'Draw a new shape first, then ask.'); return; }
      lastGuess = guess(examples, draft);
      var b = lastGuess.best;
      var pct = Math.round(b.score * 100);
      var verdict = lastGuess.tie
        ? L('🤷 有一个 X 和一个 O 跟它一样像，我分不出来！', '🤷 An X and an O look equally like it. I can\'t tell!')
        : L('我猜是 <b class="xo-big">' + b.ex.label + '</b>', 'I think it\'s an <b class="xo-big">' + b.ex.label + '</b>');
      var no_ = examples.indexOf(b.ex) + 1;
      result.innerHTML = verdict + '<br>' + (lastGuess.near
        ? L('你的图和每个例子都是 <b>0% 像</b>，一格都没对上！那就看哪个例子的墨水<b>离你的墨水最近</b>（隔壁一格也算碰到）：第 ' + no_ + ' 个例子。',
            'Your drawing is <b>0% alike</b> with every example: not one square matches! So it checks whose ink is <b>closest to yours</b> (one square away counts as touching): example ' + no_ + '.')
        : L('最像的是记忆里的第 ' + no_ + ' 个例子：两张都涂了 ' + b.both + ' 格 ÷ 至少一张涂了 ' + b.any + ' 格 = <b>' + pct + '% 像</b>。',
            'The closest is example ' + no_ + ' in memory: ' + b.both + ' squares painted in both ÷ ' + b.any + ' painted in either = <b>' + pct + '% alike</b>.'));
      var cmp = el('div', 'xo-compare');
      cmp.appendChild(figure(lastGuess.centered, null, L('你的图（挪到正中间）', 'Yours (moved to the centre)')));
      cmp.appendChild(figure(lastGuess.centered, center(b.ex.grid), L('叠在一起', 'On top of each other')));
      cmp.appendChild(figure(center(b.ex.grid), null, L('最像的例子：' + b.ex.label, 'Closest example: ' + b.ex.label)));
      result.appendChild(cmp);
      result.appendChild(el('p', 'muted xo-legend', L('🟩 两张都涂了　🟦 只有你涂了　⬜ 只有例子涂了', '🟩 painted in both　🟦 only yours　⬜ only the example')));
      drawMemory();
    };

    function figure(a, b, cap) {
      var f = el('figure', 'xo-fig');
      var cv = document.createElement('canvas');
      var s = 10; cv.width = cv.height = N * s;
      var ctx = cv.getContext('2d');
      var styles = getComputedStyle(document.documentElement);
      ctx.fillStyle = styles.getPropertyValue('--bg-soft') || '#eee'; ctx.fillRect(0, 0, cv.width, cv.height);
      for (var i = 0; i < N * N; i++) {
        var x = (i % N) * s, y = Math.floor(i / N) * s, col = null;
        if (b) { if (a[i] && b[i]) col = '#22c55e'; else if (a[i]) col = '#3b82f6'; else if (b[i]) col = '#9ca3af'; }
        else if (a[i]) col = brand();
        if (col) { ctx.fillStyle = col; ctx.fillRect(x + 1, y + 1, s - 2, s - 2); }
      }
      f.appendChild(cv);
      f.appendChild(el('figcaption', null, cap));
      return f;
    }

    function drawMemory() {
      memEl.innerHTML = '';
      if (!examples.length) { memEl.appendChild(el('p', 'muted', L('还是空的。画一个 X，点「这是 X，记住它」。', 'Empty. Draw an X and click "This is an X, remember it".'))); return; }
      ['X', 'O'].forEach(function (label) {
        var row = el('div', 'xo-row');
        row.appendChild(el('b', 'xo-row-label', label));
        examples.forEach(function (ex, k) {
          if (ex.label !== label) return;
          var r = lastGuess && lastGuess.all.filter(function (z) { return z.ex === ex; })[0];
          var cap = '#' + (k + 1) + (r ? ' · ' + Math.round(r.score * 100) + '%' : '');
          var f = figure(ex.grid, null, cap);
          if (r && r === lastGuess.best) f.classList.add('best');
          var del = btn('✕', 'xo-del'); del.title = KC.t('删掉这个例子', 'Delete this example');
          del.onclick = function () { examples.splice(examples.indexOf(ex), 1); clearGuess(); };
          f.appendChild(del);
          row.appendChild(f);
        });
        memEl.appendChild(row);
      });
    }

    paintCells(); drawMemory();
  }

  // 给 node 测试用
  if (typeof module !== 'undefined') { module.exports = { center: center, compare: compare, guess: guess, shapeX: shapeX, shapeO: shapeO, N: N }; return; }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.eyes-demo').forEach(initEyes);
    document.querySelectorAll('.xo-demo').forEach(initXO);
  });
})();
