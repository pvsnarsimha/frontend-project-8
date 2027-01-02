// ================================================================
// MODULE: CACHE STUDIO (LRU and LFU screen)
// Animates the frames from 44_cache_engine.js. Node cards stay in the
// DOM between frames, so every move is a visible glide, not a redraw.
// ================================================================
(function () {
    const { run, parseOps, opLabel } = window.CacheEngine;
    const esc = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    const LRU_FILL = 'put 1 A; put 2 B; put 3 C';
    const CACHES = {
        lru: {
            button: 'lruCacheBtn', name: 'LRU Cache', lc: 146, full: 'Least Recently Used', mascot: '🐘', who: 'Ellie, who remembers what you used last',
            story: 'Your phone keeps only a few apps open. When a new one arrives, the app you have <b>not touched for the longest time</b> gets closed.',
            cap: 3,
            demo: 'put 1 A; put 2 B; get 1; put 3 C; get 2; put 4 D; get 1; get 3; get 4',
            lab: [
                ['get', '🎯', 'get: hit', 'The key is there', 3, LRU_FILL, 'get 1'],
                ['get', '🙈', 'get: miss', 'The key is not there', 3, LRU_FILL, 'get 9'],
                ['put', '🐣', 'put: new key', 'There is still room', 3, 'put 1 A; put 2 B', 'put 3 C'],
                ['put', '✏️', 'put: update', 'The key already exists', 3, LRU_FILL, 'put 2 Z'],
                ['pop', '💥', 'put: cache full', 'Somebody gets popped', 3, LRU_FILL, 'put 4 D'],
                ['pop', '🛡️', 'get saves a key', 'A read protects it', 3, LRU_FILL + '; get 1', 'put 4 D']
            ],
            rules: [
                ['get(key)', '🔍', ['Ask the HashMap.', 'Missing? Return -1.', 'Found? Move the node next to HEAD.', 'Return its value.']],
                ['put(key, value)', '📥', ['Key exists? Remove its old node.', 'Create a node and save it in the map.', 'Place it next to HEAD.', 'Too many? Pop.']],
                ['pop (evict)', '🗑️', ['Look at tail.prev.', 'That is the least recently used.', 'Unlink it.', 'Delete its key from the map.']]
            ],
            tip: '<b>Memory trick:</b> HEAD side is fresh 🥬, TAIL side is stale 🍞. Every touch moves a node to HEAD. Pop from TAIL.',
            trap: '<code>get</code> also refreshes a key. Store the <b>key inside the node</b>, or you cannot delete it from the map when popping.'
        },
        lfu: {
            button: 'lfuCacheBtn', name: 'LFU Cache', lc: 460, full: 'Least Frequently Used', mascot: '🦉', who: 'Professor Hoot, who counts every use',
            story: 'Your offline playlist has limited slots. The song you played the <b>fewest times</b> is deleted. On a tie, the one not played for the longest goes.',
            cap: 3,
            demo: 'put 1 A; put 2 B; put 3 C; get 1; get 2; put 4 D; get 3; get 4; get 1',
            lab: [
                ['get', '🎯', 'get: hit', 'Its count goes up', 3, LRU_FILL, 'get 1'],
                ['get', '🙈', 'get: miss', 'The key is not there', 3, LRU_FILL, 'get 9'],
                ['get', '🪜', 'get: min_freq climbs', 'The lowest list empties', 2, 'put 1 A; put 2 B; get 1', 'get 2'],
                ['put', '🐣', 'put: new key', 'There is still room', 3, 'put 1 A; put 2 B; get 1', 'put 3 C'],
                ['put', '✏️', 'put: update', 'Counts as a use', 3, LRU_FILL, 'put 2 Z'],
                ['pop', '💥', 'put: cache full', 'Least used gets popped', 3, LRU_FILL + '; get 1; get 2', 'put 4 D'],
                ['pop', '⚖️', 'pop on a tie', 'The oldest one loses', 3, LRU_FILL + '; get 3', 'put 4 D']
            ],
            rules: [
                ['get(key)', '🔍', ['Ask key_map.', 'Missing? Return -1.', 'Found? _touch: move it one list up.', 'Return its value.']],
                ['put(key, value)', '📥', ['Key exists? Update, then _touch.', 'New and full? Pop first.', 'Add the node to the freq 1 list.', 'Set min_freq = 1.']],
                ['pop (evict)', '🗑️', ['Open the min_freq list.', 'Take its tail.prev (the oldest).', 'Unlink it.', 'Delete its key from key_map.']]
            ],
            tip: '<b>Memory trick:</b> each list is a floor of a building 🏢. Every use moves a key one floor up. Pop from the lowest floor, oldest first.',
            trap: 'A new key always resets <code>min_freq</code> to 1. <code>put</code> on an existing key counts as a use.'
        }
    };

    const W = 92, H = 62, STEP = 132, LEFT = 96, ROW = 112, TOP = 226, BENCH = 124;
    let stopCurrent = () => {};

    function paint(line) {
        return esc(line).replace(/(#.*$)|(&quot;.*?&quot;|'[^']*')|\b(def|class|return|for|in|if|else|not|and|or|del)\b|\b(\d+|None|True|False)\b/g,
            (m, comment, str, key, num) => `<span class="${comment ? 'c' : str ? 's' : key ? 'k' : num ? 'n' : ''}">${m}</span>`);
    }

    function markup(kind, c) {
        return `
        <header class="cs-hero">
            <div class="cs-hero-top">
                <div class="cs-hero-actions">
                    <button type="button" class="cs-ghost" data-act="focus">⛶ Full screen</button>
                    <button type="button" class="cs-ghost" data-act="return">↩ Back to array</button>
                </div>
            </div>
            <h3>${c.name} <span>LeetCode ${c.lc}</span></h3>
            <p><b>${c.full}.</b> ${c.story}</p>
        </header>

        <section class="cs-sec">
            <h5><i>1</i> Pick a move to learn</h5>
            <div class="cs-lab">
                ${c.lab.map(([type, icon, title, sub], i) => `<button type="button" class="cs-move ${type}" data-lab="${i}"><em>${icon}</em><b>${title}</b><small>${sub}</small></button>`).join('')}
                <button type="button" class="cs-move story" data-act="story"><em>🎬</em><b>Full story</b><small>Every move, one after another</small></button>
            </div>
        </section>

        <section class="cs-sec">
            <h5><i>2</i> …or drive the cache yourself</h5>
            <div class="cs-drive">
                <form class="cs-form put"><span>put(</span><input name="k" placeholder="key" autocomplete="off"><span>,</span><input name="v" placeholder="value" autocomplete="off"><span>)</span><button>📥 PUT</button></form>
                <form class="cs-form get"><span>get(</span><input name="k" placeholder="key" autocomplete="off"><span>)</span><button>🔍 GET</button></form>
                <label class="cs-cap">Capacity <select>${[1, 2, 3, 4, 5].map(n => `<option>${n}</option>`).join('')}<option value="custom">Custom…</option></select></label>
                <form class="cs-form cap" hidden><input name="cap" inputmode="numeric" placeholder="size" aria-label="Custom capacity" autocomplete="off"><button>✔ Set size</button></form>
                <button type="button" class="cs-ghost dark" data-act="clear">🧹 Empty cache</button>
            </div>
            <details class="cs-script">
                <summary>Run my own list of operations</summary>
                <form><input name="script" value="${esc(c.demo)}" autocomplete="off" aria-label="Operations"><button>▶ Run</button></form>
            </details>
            <p class="cs-error" role="alert"></p>
        </section>

        <div class="cs-work">
            <section class="cs-stage">
                <div class="cs-stage-head">
                    <div class="cs-opname"></div>
                    <label class="cs-quiz"><input type="checkbox"> 🧠 Quiz me before a pop</label>
                </div>
                <ol class="cs-phases"></ol>
                <div class="cs-talk">
                    <div class="cs-mascot" title="${c.who}">${c.mascot}</div>
                    <div class="cs-bubble" aria-live="polite"><div class="cs-say"></div><div class="cs-why"></div></div>
                </div>
                <div class="cs-now"><small></small><code></code></div>
                <div class="cs-viewport"><div class="cs-world">
                    <svg class="cs-arrows"></svg>
                    <div class="cs-tag cs-map-tag">🗺️ HashMap &nbsp;key → node</div>
                    <div class="cs-bench">🛠️ Workbench: nodes that are not linked yet</div>
                    <div class="cs-layer"></div>
                </div></div>
                <div class="cs-legend"><span class="n">next →</span><span class="p">← prev</span><span class="m">map pointer</span></div>
                <div class="cs-meters"></div>
                <div class="cs-transport">
                    <button type="button" data-act="restart" title="Restart">⏮</button>
                    <button type="button" data-act="back" title="Previous line (←)">◀</button>
                    <button type="button" data-act="play" class="main">▶ Play</button>
                    <button type="button" data-act="next" title="Next line (→)">▶|</button>
                    <button type="button" data-act="nextop" title="Finish this operation">⏭</button>
                    <input type="range" min="0" value="0" aria-label="Timeline">
                    <span class="cs-count"></span>
                    <select class="cs-speed" aria-label="Speed"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="1.75">1.75×</option><option value="3">3×</option></select>
                </div>
            </section>
            <aside class="cs-code">
                <div class="cs-code-head"><span>🐍 Python, running line by line</span></div>
                <div class="cs-lines"></div>
            </aside>
        </div>

        <section class="cs-sec">
            <h5><i>3</i> The three moves on one card</h5>
            <div class="cs-rules">${c.rules.map(([title, icon, steps]) => `<div><h6>${icon} ${title}</h6><ol>${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>`).join('')}</div>
            <div class="cs-notes">
                <p>💡 ${c.tip}</p>
                <p>🪤 <b>Interview trap:</b> ${c.trap}</p>
                <p>⏱️ <b>Complexity:</b> <code>get</code> and <code>put</code> are <b>O(1)</b>. Space is O(capacity).</p>
            </div>
        </section>`;
    }

    function open(kind, capacity) {
        stopCurrent();
        const c = CACHES[kind];
        const main = document.getElementById('arrayContainer');
        const root = document.createElement('div');
        root.className = `cs cs-${kind}`;
        root.tabIndex = -1;
        root.innerHTML = markup(kind, c);
        main.innerHTML = '';
        main.appendChild(root);

        const $ = s => root.querySelector(s);
        const world = $('.cs-world'), layer = $('.cs-layer'), svg = $('.cs-arrows'), viewport = $('.cs-viewport');
        const els = new Map();       // element key -> node card / chip on the board
        let cap = capacity || c.cap, setup = [], ops = [];
        let data, frames, at = 0, timer = null, width = 0, height = 0, asked = new Set();
        showCap();

        // 1-5 sit in the list; any other size shows in the "Custom" box
        function showCap() {
            const listed = cap <= 5;
            $('.cs-cap select').value = listed ? cap : 'custom';
            $('.cs-form.cap').hidden = listed;
            $('.cs-form.cap input').value = listed ? '' : cap;
        }

        function stop() {
            clearTimeout(timer);
            timer = null;
            $('[data-act="play"]').textContent = '▶ Play';
        }

        // ---------- board ----------
        function fit() {
            // Shrink to the width, and to the window height so board and controls fit together
            const around = $('.cs-stage').offsetHeight - viewport.offsetHeight;
            const tall = Math.max(.62, (window.innerHeight - around - 16) / height);
            // Never below .55: a long cache scrolls sideways instead of turning unreadable
            const scale = Math.min(1, Math.max(.55, viewport.clientWidth / width), tall) || 1;
            world.style.transform = `scale(${scale})`;
            world.style.left = Math.max(0, (viewport.clientWidth - width * scale) / 2) + 'px';
            viewport.style.height = height * scale + (width * scale > viewport.clientWidth + 1 ? 14 : 0) + 'px';
        }

        function place(key, cls, html, x, y, born) {
            let el = els.get(key);
            if (!el) {
                el = document.createElement('div');
                el.style.left = x + 'px';
                el.style.top = y + 'px';
                layer.appendChild(el);
                els.set(key, el);
                el.dataset.born = born ? '1' : '';
            }
            el.className = cls + (el.dataset.born ? ' born' : '');
            if (el.innerHTML !== html) el.innerHTML = html;
            el.style.left = x + 'px';
            el.style.top = y + 'px';
            return el;
        }

        function draw(frame) {
            const live = new Set(), pos = {}, rowY = {};
            const lfu = kind === 'lfu';
            const x = slot => LEFT + slot * STEP;
            const put = (key, ...rest) => { live.add(key); return place(key, ...rest); };

            frame.rows.forEach((row, r) => {
                const y = TOP + r * ROW;
                rowY[row.f] = y;
                const tag = lfu
                    ? `<b>freq ${row.f}</b>${row.f === frame.min && row.ids.length ? '<small>min_freq 👈</small>' : ''}`
                    : '<b>list</b><small>new → old</small>';
                put('tag' + row.f, 'cs-rowtag' + (lfu && row.f === frame.min && row.ids.length ? ' min' : ''), tag, 6, y + 10);
                pos['H' + row.f] = [x(0), y];
                put('H' + row.f, 'cs-node end', '<b>HEAD</b><small>newest side</small>', x(0), y);
                row.ids.forEach((id, i) => { pos[id] = [x(i + 1), y]; });
                pos['T' + row.f] = [x(row.ids.length + 1), y];
                put('T' + row.f, 'cs-node end', '<b>TAIL</b><small>oldest side</small>', x(row.ids.length + 1), y);
            });
            if (frame.loose) pos[frame.loose] = [x(1) + STEP / 2, BENCH];

            Object.entries(frame.nodes).forEach(([id, n]) => {
                const at_ = pos[id];
                if (!at_) return;
                const cls = ['cs-node', 'data', +id === frame.hot && 'hot', +id === frame.doom && 'doom', +id === frame.loose && 'loose'].filter(Boolean).join(' ');
                const size = String(n.key).length + String(n.val).length;
                const html = `<b class="${size > 12 ? 'tiny' : size > 6 ? 'small' : ''}" title="${esc(n.key)} : ${esc(n.val)}">${esc(n.key)} <span>:</span> ${esc(n.val)}</b><small>${lfu ? `used ${n.freq}×` : 'key : value'}</small>${+id === frame.doom ? '<i>🥺</i>' : +id === frame.hot ? '<i>😎</i>' : ''}`;
                put('n' + id, cls, html, at_[0], at_[1], true);
            });

            const chipAt = {};
            const keys = frame.map.slice().sort((a, b) => String(a[0]).localeCompare(String(b[0]), undefined, { numeric: true }));
            keys.forEach(([key, id], i) => {
                chipAt[key] = [LEFT + i * 84, 30];
                put('k' + key, 'cs-chip' + (id === frame.hot || id === frame.doom ? ' lit' : ''), esc(key), LEFT + i * 84, 30, true);
            });
            if (!keys.length) put('empty', 'cs-empty', '(empty)', LEFT, 40);

            // Anything no longer in the frame leaves: data nodes tumble into the bin
            els.forEach((el, key) => {
                if (live.has(key)) return;
                els.delete(key);
                if (key[0] !== 'n' && key[0] !== 'k') return el.remove();
                el.classList.add('gone');
                setTimeout(() => el.remove(), 900);
            });

            // ---------- arrows ----------
            let paths = '';
            const path = (cls, d, marker) => { paths += `<path class="${cls}" d="${d}" marker-end="url(#${kind}-${marker})"/>`; };
            const ref = (v, f) => pos[v === 'H' || v === 'T' ? v + f : v];
            frame.rows.forEach(row => {
                const chain = ['H', ...row.ids, 'T'].map(v => ref(v, row.f));
                for (let i = 0; i < chain.length - 1; i++) {
                    const [ax, ay] = chain[i], [bx] = chain[i + 1];
                    path('next', `M${ax + W} ${ay + 20}L${bx - 3} ${ay + 20}`, 'next');
                    path('prev', `M${bx} ${ay + 42}L${ax + W + 3} ${ay + 42}`, 'prev');
                }
            });
            frame.arcs.forEach(({ a, b, f, dir }) => {
                const from = ref(a, f), to = ref(b, f);
                if (!from || !to) return;
                if (dir === 'next' || dir === 'both') path('next new', `M${from[0] + W / 2} ${from[1] + H}C${from[0] + W / 2} ${from[1] + H + 42},${to[0] + W / 2} ${to[1] + H + 42},${to[0] + W / 2} ${to[1] + H + 4}`, 'next');
                if (dir === 'both') path('prev new', `M${to[0] + 22} ${to[1]}C${to[0] + 22} ${to[1] - 34},${from[0] + W - 22} ${from[1] - 34},${from[0] + W - 22} ${from[1] - 4}`, 'prev');
                if (dir === 'own' || dir === 'in') {
                    const up = from[1] < to[1];
                    path((b === 'H' ? 'prev' : dir === 'in' ? 'prev' : 'next') + ' new',
                        `M${from[0] + W / 2} ${from[1] + (up ? H : 0)}C${from[0] + W / 2} ${(from[1] + to[1] + H) / 2},${to[0] + W / 2} ${(from[1] + to[1] + H) / 2},${to[0] + W / 2} ${to[1] + (up ? -4 : H + 4)}`,
                        b === 'H' || dir === 'in' ? 'prev' : 'next');
                }
            });
            frame.map.forEach(([key, id]) => {
                if (!pos[id] || !chipAt[key]) return;
                const [cx, cy] = chipAt[key], [nx, ny] = pos[id];
                const lit = id === frame.hot || id === frame.doom;
                path('map' + (lit ? ' lit' : ''), `M${cx + 30} ${cy + 36}C${cx + 30} ${cy + 90},${nx + 18} ${ny - 60},${nx + 18} ${ny - 4}`, 'map');
            });
            const marker = m => `<marker id="${kind}-${m}" class="${m}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>`;
            svg.innerHTML = `<defs>${['next', 'prev', 'map'].map(marker).join('')}</defs>${paths}`;

            layer.querySelectorAll('.cs-pop').forEach(el => el.remove());
            if (frame.pop) {
                const where = (frame.pop.id && pos[frame.pop.id]) || [width / 2 - W / 2, BENCH];
                const pop = document.createElement('div');
                pop.className = 'cs-pop';
                pop.textContent = frame.pop.text;
                pop.style.left = where[0] + W / 2 + 'px';
                pop.style.top = where[1] - 8 + 'px';
                layer.appendChild(pop);
            }
        }

        // ---------- one frame ----------
        function show(n) {
            at = Math.max(0, Math.min(n, frames.length - 1));
            const frame = frames[at];
            draw(frame);
            // In a long cache, slide to the node being worked on
            const focus = els.get('n' + (frame.doom || frame.hot));
            if (focus && viewport.scrollWidth > viewport.clientWidth) {
                const scale = world.getBoundingClientRect().width / width;
                viewport.scrollTo({ left: parseFloat(focus.style.left) * scale - viewport.clientWidth / 2, behavior: 'smooth' });
            }

            $('.cs-say').innerHTML = frame.say;
            $('.cs-why').textContent = frame.why || '';
            const mascot = $('.cs-mascot');
            mascot.className = 'cs-mascot';
            void mascot.offsetWidth; // restart the animation
            mascot.classList.add(frame.mood || 'idle');

            $('.cs-opname').innerHTML = frame.op < 0 ? '<b>Ready</b>'
                : `<b>${esc(frame.label)}</b><small>operation ${frame.op + 1} of ${ops.length}</small>`;
            const phases = [...new Set(frames.filter(f => f.op === frame.op).map(f => f.phase))];
            const now = phases.indexOf(frame.phase);
            $('.cs-phases').innerHTML = phases.map((p, i) => `<li class="${i < now ? 'done' : i === now ? 'on' : ''}">${esc(p)}</li>`).join('');

            const lines = root.querySelectorAll('.cs-ln');
            lines.forEach((el, i) => el.classList.toggle('on', frame.line.includes(i)));
            $('.cs-now small').textContent = frame.line.length ? `LINE ${frame.line.map(i => i + 1).join(', ')}` : 'IDLE';
            $('.cs-now code').innerHTML = frame.line.length ? frame.line.map(i => paint(data.code[i].trim())).join('\n') : 'waiting for an operation';
            const panel = $('.cs-lines'), current = lines[frame.line[0]];
            if (current) panel.scrollTo({ top: current.offsetTop - panel.clientHeight / 2, behavior: 'smooth' });

            const used = frame.map.length;
            $('.cs-meters').innerHTML = `
                <div><small>seats used</small><span class="cs-seats">${cap > 12 ? '' : Array.from({ length: Math.max(cap, used) }, (_, i) => `<i class="${i >= cap ? 'over' : i < used ? 'full' : ''}"></i>`).join('')}</span><b>${used} / ${cap}</b></div>
                ${kind === 'lfu' ? `<div><small>min_freq</small><b>${frame.min || '–'}</b></div>` : ''}
                <div class="wide"><small>what get() returned</small><b>${frame.results.map(esc).join(' , ') || '–'}</b></div>`;

            $('.cs-transport input').value = at;
            $('.cs-count').textContent = `${at + 1} / ${frames.length}`;
            root.classList.remove('asking');
        }

        // ---------- playing ----------
        function quiz(frame) {
            if (!$('.cs-quiz input').checked || frame.ask === undefined || asked.has(at)) return false;
            stop();
            root.classList.add('asking');
            $('.cs-say').innerHTML = '🧠 <b>Your turn!</b> Tap the node that will be popped.';
            $('.cs-why').textContent = '';
            return true;
        }

        function play() {
            if (at >= frames.length - 1) show(0);
            if (quiz(frames[at])) return;
            $('[data-act="play"]').textContent = '⏸ Pause';
            const tick = () => {
                // Another tool took over the main area: stop quietly
                if (!root.isConnected || at >= frames.length - 1) return stop();
                show(at + 1);
                if (quiz(frames[at])) return;
                if (at === frames.length - 1) return stop();
                timer = setTimeout(tick, 1700 / +$('.cs-speed').value);
            };
            clearTimeout(timer);
            timer = setTimeout(tick, 900 / +$('.cs-speed').value);
        }

        // Rebuild the frames; `startOp` jumps to that operation's first line
        function load(next, startOp) {
            stop();
            data = run({ kind, cap, setup: next.setup, ops: next.ops });
            ({ setup, ops } = next);
            frames = data.frames;
            asked = new Set();
            const rows = Math.max(...frames.map(f => f.rows.length));
            // Sized by the longest list this run reaches, so a huge capacity stays compact
            const slots = Math.max(...frames.map(f => Math.max(...f.rows.map(r => r.ids.length)))) + 3;
            const chips = Math.max(...frames.map(f => f.map.length));
            width = Math.max(LEFT + Math.max(slots, 4) * STEP - (STEP - W) + 14, LEFT + chips * 84 + 14);
            height = TOP + rows * ROW + 6;
            world.style.width = width + 'px';
            world.style.height = height + 'px';
            svg.setAttribute('width', width);
            svg.setAttribute('height', height);
            els.clear();
            layer.innerHTML = '';
            $('.cs-lines').innerHTML = data.code.map((l, i) => `<div class="cs-ln"><i>${i + 1}</i>${paint(l)}</div>`).join('');
            $('.cs-transport input').max = frames.length - 1;
            $('.cs-error').textContent = '';
            fit();
            const start = startOp === undefined ? 0 : frames.findIndex(f => f.op === startOp);
            show(Math.max(0, start));
            fit();
        }

        const attempt = fn => {
            try { fn(); } catch (error) { $('.cs-error').textContent = '⚠ ' + error.message; }
        };
        const toStage = () => $('.cs-work').scrollIntoView({ behavior: 'smooth', block: 'start' });
        const mark = button => root.querySelectorAll('.cs-move').forEach(b => b.classList.toggle('on', b === button));

        function leave() {
            stop();
            observer.disconnect();
            main.innerHTML = '';
            _render.refresh();
        }

        root.addEventListener('submit', e => {
            e.preventDefault();
            const form = e.target;
            attempt(() => {
                if (form.matches('.cap')) {
                    const text = form.cap.value.trim();
                    if (!/^\d+$/.test(text) || +text < 1) throw new Error('Capacity must be a whole number, 1 or more.');
                    cap = +text;
                    showCap();
                    mark(null);
                    return load({ setup: [], ops: [] });
                }
                if (form.closest('.cs-script')) {
                    const next = parseOps(form.script.value);
                    if (!next.length) throw new Error('Type at least one operation.');
                    load({ setup: [], ops: next });
                } else {
                    const key = form.k.value.trim(), value = form.v ? form.v.value.trim() : '';
                    const [op] = parseOps(form.classList.contains('put') ? `put ${key} ${value}` : `get ${key}`);
                    // Keep building on what is in the cache; very old history is folded into the setup
                    const history = [...ops, op], cut = Math.max(0, history.length - 12);
                    load({ setup: [...setup, ...history.slice(0, cut)], ops: history.slice(cut) }, history.length - cut - 1);
                    form.reset();
                }
                mark(null);
                toStage();
                play();
            });
        });

        root.addEventListener('click', e => {
            const target = e.target.closest('button, .cs-node.data');
            if (!target) return;
            if (root.classList.contains('asking') && target.matches('.cs-node.data')) {
                const frame = frames[at], picked = els.get('n' + frame.ask);
                const right = target === picked;
                asked.add(at);
                root.classList.remove('asking');
                $('.cs-say').innerHTML = right ? '🏆 <b>Correct!</b> You think like a cache.' : `🙃 Not quite. <b>Node ${esc(frame.nodes[frame.ask].key)}</b> is the one. Watch why!`;
                picked.classList.add('answer');
                timer = setTimeout(play, 1400);
                return;
            }
            const { lab, act } = target.dataset;
            if (lab !== undefined) {
                const [, , , , labCap, fill, op] = c.lab[+lab];
                cap = labCap;
                showCap();
                load({ setup: parseOps(fill), ops: parseOps(op) });
                mark(target);
                toStage();
                return play();
            }
            if (act === 'story') {
                load({ setup: [], ops: parseOps(c.demo) });
                mark(target);
                toStage();
                return play();
            }
            if (act === 'play') return timer ? stop() : play();
            if (act === 'next' || act === 'back') { stop(); return show(at + (act === 'next' ? 1 : -1)); }
            if (act === 'restart') { stop(); asked = new Set(); return show(0); }
            if (act === 'nextop') {
                stop();
                const op = frames[Math.min(at + 1, frames.length - 1)].op;
                let end = at + 1;
                while (end + 1 < frames.length && frames[end + 1].op === op) end++;
                return show(end);
            }
            if (act === 'clear') { mark(null); return load({ setup: [], ops: [] }); }
            if (act === 'focus') {
                const on = root.classList.toggle('focus');
                target.textContent = on ? '✕ Exit full screen' : '⛶ Full screen';
                document.body.classList.toggle('cs-lock', on);
                fit();
                return $('.cs-work').scrollIntoView({ block: 'start' });
            }
            if (act === 'return') return leave();
        });

        $('.cs-cap select').addEventListener('change', e => {
            if (e.target.value === 'custom') {
                $('.cs-form.cap').hidden = false;
                return $('.cs-form.cap input').focus();
            }
            cap = +e.target.value;
            showCap();
            mark(null);
            load({ setup: [], ops: [] });
        });
        $('.cs-transport input').addEventListener('input', e => { stop(); show(+e.target.value); });

        // Keep the page's keyboard shortcuts from firing while typing here
        root.addEventListener('keydown', e => {
            e.stopPropagation();
            if (e.key === 'Escape' && root.classList.contains('focus')) return $('[data-act="focus"]').click();
            if (e.target.matches('input, select')) return;
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                stop();
                show(at + (e.key === 'ArrowRight' ? 1 : -1));
            }
        });

        const observer = new ResizeObserver(() => { if (root.isConnected) fit(); });
        observer.observe(viewport);
        stopCurrent = () => {
            stop();
            observer.disconnect();
            document.body.classList.remove('cs-lock');
        };

        load({ setup: [], ops: parseOps(c.demo) });
        main.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    document.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        const kind = Object.keys(CACHES).find(k => CACHES[k].button === button.id);
        if (!kind) return;
        // The LFU button has its own capacity box beside it
        const typed = kind === 'lfu' ? +document.getElementById('lfuCapacityInput')?.value : 0;
        open(kind, typed >= 1 ? Math.round(typed) : undefined);
    });

    // Opening any other tool replaces the main area: release timers and scroll lock
    new MutationObserver(() => {
        if (!document.querySelector('.cs')) document.body.classList.remove('cs-lock');
    }).observe(document.getElementById('arrayContainer'), { childList: true });
})();
