// ================================================================
// MODULE: CACHE LESSONS (LRU and LFU)
// Draws the textbook diagram used by GeeksforGeeks and interview
// guides: a HashMap whose entries point into doubly linked lists with
// HEAD/TAIL sentinels. LFU keeps one list per use count plus min_freq.
// Each frame is one executing step of the Python shown beside it.
// ================================================================
(function () {
    const { lessons, esc, kit } = window.FunLessons;
    const { cacheOps, film, ch, int, meters, opsRow, getAnswers } = kit;

    // ---------- the diagram ----------
    const NODE = 80, GAP = 24, ROW = 82, TOP = 112;

    // rows: [{label, ids, min}], loose: unlinked node ids, nodes: id -> {key, val, freq}
    function diagram({ rows, loose, nodes, map, hot, doomed, lfu, cap }) {
        // Sized for the fullest the cache can get, so the picture never jumps
        const LEFT = lfu ? 92 : 8;
        const WIDTH = Math.max(LEFT + (cap + 3) * (NODE + GAP) - GAP + 8, 440);
        const at = {};                                   // node id -> top-left corner
        const x = slot => LEFT + slot * (NODE + GAP);
        const height = TOP + rows.length * ROW + 74;
        let links = '', boxes = '';

        const box = (px, py, title, sub, cls) => `
            <g class="dg-node ${cls}"><rect x="${px}" y="${py}" width="${NODE}" height="46" rx="9"/>
            <text x="${px + NODE / 2}" y="${py + 20}">${esc(title)}</text>
            <text class="dg-small" x="${px + NODE / 2}" y="${py + 37}">${esc(sub)}</text></g>`;
        const node = (id, px, py, extra) => {
            const n = nodes[id];
            at[id] = [px, py];
            const cls = id === hot ? 'hot' : id === doomed ? 'doomed' : '';
            boxes += box(px, py, `${n.key} : ${n.val}`, lfu ? `freq ${n.freq}` : 'key : val', `${cls} ${extra || ''}`);
        };

        rows.forEach((row, r) => {
            const y = TOP + r * ROW;
            if (row.label) boxes += `<text class="dg-row ${row.min ? 'min' : ''}" x="4" y="${y + 20}">${esc(row.label)}</text>${row.min ? `<text class="dg-row min" x="4" y="${y + 36}">◀ min_freq</text>` : ''}`;
            boxes += box(x(0), y, 'HEAD', 'newest side', 'end');
            row.ids.forEach((id, i) => node(id, x(i + 1), y));
            boxes += box(x(row.ids.length + 1), y, 'TAIL', 'oldest side', 'end');
            for (let i = 0; i <= row.ids.length; i++) {
                const a = x(i) + NODE, b = x(i + 1);
                links += `<path class="dg-next" d="M${a} ${y + 15} L${b - 2} ${y + 15}" marker-end="url(#dgNext)"/>
                          <path class="dg-prev" d="M${b} ${y + 32} L${a + 2} ${y + 32}" marker-end="url(#dgPrev)"/>`;
            }
        });

        const looseY = TOP + rows.length * ROW + 14;
        if (loose.length) boxes += `<text class="dg-row" x="4" y="${looseY + 28}">unlinked</text>`;
        loose.forEach((id, i) => node(id, x(i + 1), looseY, 'loose'));

        const keys = [...map.keys()].sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }));
        let index = `<text class="dg-title" x="4" y="16">HashMap: key → node  (finds any node in O(1))</text>`;
        if (!keys.length) index += `<text class="dg-row" x="${LEFT}" y="48">(empty)</text>`;
        keys.forEach((key, i) => {
            const px = LEFT + i * 92, id = map.get(key), lit = id === hot || id === doomed;
            index += `<g class="dg-key ${lit ? 'lit' : ''}"><rect x="${px}" y="26" width="62" height="32" rx="8"/><text x="${px + 31}" y="47">${esc(key)}</text></g>`;
            if (at[id]) {
                const [nx, ny] = at[id], from = px + 31, to = nx + NODE / 2;
                links += `<path class="dg-map ${lit ? 'lit' : ''}" d="M${from} 58 C ${from} 96, ${to} ${ny - 44}, ${to} ${ny - 3}" marker-end="url(#dgMap)"/>`;
            }
        });

        const marker = (id, color) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${color}"/></marker>`;
        return `<div class="dg-wrap"><svg class="dg" style="max-width:${Math.round(WIDTH * 1.35)}px" viewBox="0 0 ${WIDTH} ${height}" role="img" aria-label="HashMap and doubly linked list">
            <defs>${marker('dgNext', '#22d3ee')}${marker('dgPrev', '#c084fc')}${marker('dgMap', '#fde68a')}</defs>
            ${links}${index}${boxes}</svg></div>
            <div class="dg-legend"><span class="n">→ next</span><span class="p">← prev</span><span class="m">⤵ map pointer</span></div>`;
    }

    // Shared bookkeeping: node table, frames tagged with the current operation
    function studio(code) {
        const f = film(), nodes = {};
        let count = 0, op = '';
        // line(text, after) finds a line of the Python shown on screen
        const line = (text, after) => {
            const from = after ? code.findIndex(l => l.includes(after)) : 0;
            const i = code.findIndex((l, k) => k >= from && l.includes(text));
            if (i < 0) throw new Error('missing code line ' + text);
            return i;
        };
        const make = (key, val) => { const id = ++count; nodes[id] = { key, val, freq: 1 }; return id; };
        const name = id => (id === 'H' ? 'HEAD' : id === 'T' ? 'TAIL' : `node(${nodes[id].key})`);
        // add to the front / remove from a list, returning the pointer writes made
        const unlink = (list, id) => {
            const i = list.indexOf(id), prev = i ? list[i - 1] : 'H', next = i < list.length - 1 ? list[i + 1] : 'T';
            list.splice(i, 1);
            return `${name(prev)}.next = ${name(next)}\n${name(next)}.prev = ${name(prev)}`;
        };
        const pushFront = (list, id) => {
            const first = list.length ? list[0] : 'T';
            list.unshift(id);
            return `${name(id)}.prev = HEAD,  ${name(id)}.next = ${name(first)}\n${name(first)}.prev = ${name(id)}\nHEAD.next = ${name(id)}`;
        };
        return {
            f, nodes, line, make, name, unlink, pushFront,
            begin(label) { op = label; },
            add(scene, say, math, lines, mood, detail) {
                f.add(scene, say, math, lines, mood, detail);
                f.frames[f.frames.length - 1].op = op;
            },
            // Close an operation by showing what it changed
            end(before, after) {
                const last = f.frames[f.frames.length - 1];
                last.opEnd = true;
                last.detail += `\n\nWhat ${op.split(': ')[1]} changed\nbefore: ${before}\nafter : ${after}`;
                last.scene += `<div class="dg-diff"><div><b>Before</b> ${esc(before)}</div><div><b>After</b> ${esc(after)}</div></div>`;
            }
        };
    }

    const NODE_CLASS = [
        'class Node:',
        '    def __init__(self, k=0, v=0):',
        '        self.key, self.val, self.freq = k, v, 1',
        '        self.prev = self.next = None'
    ];

    // ============================================================
    const LRU_CODE = [
        ...NODE_CLASS,
        'class LRUCache:',
        '    def __init__(self, cap):',
        '        self.cap, self.map = cap, {}',
        '        self.head, self.tail = Node(), Node()',
        '        self.head.next, self.tail.prev = self.tail, self.head',
        '    def _remove(self, node):',
        '        node.prev.next = node.next',
        '        node.next.prev = node.prev',
        '    def _add_front(self, node):',
        '        node.prev, node.next = self.head, self.head.next',
        '        self.head.next.prev = node',
        '        self.head.next = node',
        '    def get(self, key):',
        '        if key not in self.map:',
        '            return -1',
        '        node = self.map[key]',
        '        self._remove(node)',
        '        self._add_front(node)',
        '        return node.val',
        '    def put(self, key, value):',
        '        if key in self.map:',
        '            self._remove(self.map[key])',
        '        node = Node(key, value)',
        '        self.map[key] = node',
        '        self._add_front(node)',
        '        if len(self.map) > self.cap:',
        '            lru = self.tail.prev',
        '            self._remove(lru)',
        '            del self.map[lru.key]'
    ];

    lessons.push({
        button: 'lruCacheBtn', lc: 146, hero: '🧠', colors: ['#450a0a', '#c2410c'],
        title: 'LRU Cache', mascot: 'Tab-Hoarder Teja',
        story: 'Your 4 GB RAM laptop can keep only a few browser tabs alive. When a new one opens, the tab you have not touched for the longest gets killed.',
        inputs: [{ key: 'c', label: 'Capacity', value: '2' }, { key: 'o', label: 'Operations', value: 'put 1 A; put 2 B; get 1; put 3 C; get 2; put 4 D; get 1; get 3; get 4' }],
        cards: [
            ['💡 The diagram', '<b>HashMap + doubly linked list</b>. The map finds a node; the list remembers the order of use.'],
            ['🧮 Reading it', 'Next to <code>HEAD</code> = most recently used.<br>Next to <code>TAIL</code> = least recently used, evicted first.'],
            ['⏱ Complexity', '<code>get</code> and <code>put</code> both <b>O(1)</b>: a map lookup and a few pointer writes. Space O(capacity).']
        ],
        code: LRU_CODE,
        predict: { q: 'what does the LAST get return?', of: getAnswers, text: true },
        traps: '<code>get</code> also refreshes recency. Store the <b>key inside the node</b>, or eviction cannot delete it from the map.',
        ask: 'Thread safety and TTL expiry. In Python, <code>OrderedDict</code> packages this same structure.',
        challenges: [
            ch('Warm-up', 'LeetCode sample', { c: '2', o: 'put 1 1; put 2 2; get 1; put 3 3; get 2; put 4 4; get 1; get 3; get 4' }),
            ch('Update', 'put refreshes too', { c: '2', o: 'put 1 A; put 2 B; put 1 Z; put 3 C; get 2; get 1' }),
            ch('Size 1', 'Brutal', { c: '1', o: 'put 1 A; put 2 B; get 1; get 2' }),
            ch('get saves', 'A read protects', { c: '2', o: 'put 1 A; put 2 B; get 1; put 3 C; get 1' }),
            ch('Boss fight', 'Three slots', { c: '3', o: 'put 1 A; put 2 B; put 3 C; get 1; put 4 D; get 2; get 3; put 5 E; get 1; get 4' })
        ],
        run(v) {
            const cap = int(v.c, 'Capacity', 1, 5), ops = cacheOps(v.o);
            const s = studio(LRU_CODE), { nodes, line, name } = s;
            const list = [], loose = [], map = new Map(), out = [];
            const order = () => `HEAD ⇄ ${list.map(id => `${nodes[id].key}:${nodes[id].val} ⇄ `).join('')}TAIL`;
            const scene = (i, hot, doomed) => opsRow(ops, i)
                + diagram({ rows: [{ ids: list }], loose, nodes, map, hot, doomed, cap })
                + meters([['map size / capacity', `${map.size} / ${cap}`, map.size > cap ? 'pink' : 'blue'], ['get results', out.join(', ') || '—', 'gold']]);
            const removeLines = [line('node.prev.next'), line('node.next.prev')];
            const frontLines = [line('node.prev, node.next'), line('self.head.next.prev'), line('self.head.next = node')];

            s.add(scene(-1), `An empty cache: <code>HEAD</code> and <code>TAIL</code> point at each other. Capacity <b>${cap}</b>.`, `capacity = ${cap}`,
                [line('self.cap, self.map'), line('self.head, self.tail'), line('self.head.next, self.tail.prev')], '', `map = {}\nlist: HEAD ⇄ TAIL\ncapacity = ${cap}`);

            ops.forEach((o, i) => {
                const label = o.put ? `put(${o.k}, ${o.v})` : `get(${o.k})`;
                const before = order();
                s.begin(`Operation ${i + 1}: ${label}`);
                if (!o.put) {
                    const id = map.get(o.k), has = map.has(o.k);
                    s.add(scene(i, id), `<code>${label}</code>: first ask the HashMap whether key <b>${esc(o.k)}</b> exists.`, `${o.k} not in map → ${!has}`,
                        line('if key not in self.map'), 'think', `map keys = {${[...map.keys()].join(', ')}}\n"${o.k} not in map" is ${has ? 'False → the key is here' : 'True → miss'}`);
                    if (!has) {
                        out.push(-1);
                        s.add(scene(i), `Cache <b>miss</b>. Return -1. The list does not change.`, 'return -1', line('return -1', 'def get'), 'sad', 'return -1 (no pointer changes)');
                    } else {
                        s.add(scene(i, id), `The map jumps straight to <b>${name(id)}</b>. No walking along the list.`, `node = map[${o.k}]`,
                            line('node = self.map[key]'), '', `node = map[${o.k}] → ${o.k}:${nodes[id].val}`);
                        const writes = s.unlink(list, id); loose.push(id);
                        s.add(scene(i, id), `<b>Unlink</b> it: its two neighbours now point at each other.`, `_remove(${name(id)})`,
                            [line('self._remove(node)', 'def get'), ...removeLines], '', writes);
                        loose.pop(); const front = s.pushFront(list, id);
                        s.add(scene(i, id), `Re-insert right after <code>HEAD</code>. Key <b>${esc(o.k)}</b> is now the most recently used.`, `_add_front(${name(id)})`,
                            [line('self._add_front(node)', 'def get'), ...frontLines], 'happy', front);
                        out.push(nodes[id].val);
                        s.add(scene(i, id), `Cache <b>hit</b>: return <b>${esc(nodes[id].val)}</b>.`, `return ${nodes[id].val}`, line('return node.val'), 'happy', `return node.val = ${nodes[id].val}`);
                    }
                } else {
                    const old = map.get(o.k), has = map.has(o.k);
                    s.add(scene(i, old), `<code>${label}</code>: is key <b>${esc(o.k)}</b> already cached?`, `${o.k} in map → ${has}`,
                        line('if key in self.map'), 'think', `map keys = {${[...map.keys()].join(', ')}}\n"${o.k} in map" is ${has ? 'True → drop its old node' : 'False → it is new'}`);
                    if (has) {
                        const writes = s.unlink(list, old); map.delete(o.k);
                        s.add(scene(i), `Unlink the old node for <b>${esc(o.k)}</b>. A fresh one replaces it.`, `_remove(old node ${o.k})`,
                            [line('self._remove(self.map[key])'), ...removeLines], '', writes);
                    }
                    const id = s.make(o.k, o.v);
                    map.set(o.k, id); loose.push(id);
                    s.add(scene(i, id), `Create a node and record it in the HashMap. It is not in the list yet.`, `map[${o.k}] = Node(${o.k}, ${o.v})`,
                        [line('node = Node(key, value)'), line('self.map[key] = node')], '', `node = Node(${o.k}, ${o.v})\nmap[${o.k}] = node`);
                    loose.pop(); const front = s.pushFront(list, id);
                    s.add(scene(i, id), `Link it right after <code>HEAD</code>: newest goes in front.`, `_add_front(${name(id)})`,
                        [line('self._add_front(node)', 'def put'), ...frontLines], 'happy', front);
                    const over = map.size > cap, lru = list[list.length - 1];
                    s.add(scene(i, id, over ? lru : undefined), over ? `Too many! The node beside <code>TAIL</code> has been unused the longest.` : `Still within capacity. Nothing to evict.`,
                        `len(map) = ${map.size} > ${cap} → ${over}`, line('if len(self.map) > self.cap'), over ? 'think' : 'happy', `len(map) = ${map.size}\n${map.size} > ${cap} is ${over ? 'True → evict' : 'False → done'}`);
                    if (over) {
                        const gone = nodes[lru].key;
                        s.add(scene(i, undefined, lru), `The victim is <b>${name(lru)}</b>, found in O(1) as <code>tail.prev</code>.`, `lru = tail.prev = ${name(lru)}`,
                            line('lru = self.tail.prev'), 'sad', `lru = TAIL.prev = ${gone}:${nodes[lru].val}`);
                        const writes = s.unlink(list, lru); loose.push(lru);
                        s.add(scene(i, undefined, lru), `Unlink it from the list…`, `_remove(${name(lru)})`,
                            [line('self._remove(lru)'), ...removeLines], 'sad', writes);
                        loose.pop(); map.delete(gone);
                        s.add(scene(i), `…and delete key <b>${esc(gone)}</b> from the HashMap. It is gone. 💥`, `del map[${gone}]`,
                            line('del self.map[lru.key]'), 'sad', `del map[${gone}]\nmap keys = {${[...map.keys()].join(', ')}}`);
                    }
                }
                s.end(before, order());
            });
            s.begin('');
            s.add(scene(-1), `Session over. get results: <b>${esc(out.join(', ') || 'none')}</b>`, 'every operation was O(1)', [], 'party');
            return s.f.done(out);
        }
    });

    // ============================================================
    const LFU_CODE = [
        ...NODE_CLASS,
        'class DList:                      # one list per frequency',
        '    def __init__(self):',
        '        self.head, self.tail, self.size = Node(), Node(), 0',
        '        self.head.next, self.tail.prev = self.tail, self.head',
        '    def add_front(self, node):',
        '        node.prev, node.next = self.head, self.head.next',
        '        self.head.next.prev = node',
        '        self.head.next = node',
        '        self.size += 1',
        '    def remove(self, node):',
        '        node.prev.next = node.next',
        '        node.next.prev = node.prev',
        '        self.size -= 1',
        'class LFUCache:',
        '    def __init__(self, cap):',
        '        self.cap, self.min_freq = cap, 0',
        '        self.key_map = {}                  # key -> node',
        '        self.freq_map = defaultdict(DList) # freq -> list',
        '    def _touch(self, node):',
        '        f = node.freq',
        '        self.freq_map[f].remove(node)',
        '        if self.freq_map[f].size == 0 and self.min_freq == f:',
        '            self.min_freq += 1',
        '        node.freq += 1',
        '        self.freq_map[node.freq].add_front(node)',
        '    def get(self, key):',
        '        if key not in self.key_map:',
        '            return -1',
        '        node = self.key_map[key]',
        '        self._touch(node)',
        '        return node.val',
        '    def put(self, key, value):',
        '        if key in self.key_map:',
        '            node = self.key_map[key]',
        '            node.val = value',
        '            self._touch(node)',
        '            return',
        '        if len(self.key_map) == self.cap:',
        '            lfu = self.freq_map[self.min_freq]',
        '            old = lfu.tail.prev',
        '            lfu.remove(old)',
        '            del self.key_map[old.key]',
        '        node = Node(key, value)',
        '        self.key_map[key] = node',
        '        self.freq_map[1].add_front(node)',
        '        self.min_freq = 1'
    ];

    lessons.push({
        button: 'lfuCacheBtn', from: { c: 'lfuCapacityInput' }, lc: 460, hero: '🎧', colors: ['#1e1b4b', '#a21caf'],
        title: 'LFU Cache', mascot: 'DJ Divya',
        story: 'Your offline playlist has limited slots. The song played the LEAST often is deleted; on a tie, the one not played for the longest.',
        inputs: [{ key: 'c', label: 'Capacity', value: '2' }, { key: 'o', label: 'Operations', value: 'put 1 A; put 2 B; get 1; put 3 C; get 2; get 3; put 4 D; get 1; get 3; get 4' }],
        cards: [
            ['💡 The diagram', '<b>key_map</b> (key → node) plus <b>freq_map</b>: one doubly linked list for each use count.'],
            ['🧮 Reading it', '<code>min_freq</code> marks the least-used list. Inside a list, the node beside <code>TAIL</code> is the oldest, so it loses a tie.'],
            ['⏱ Complexity', '<code>get</code> and <code>put</code> <b>O(1)</b>: no searching and no heap.']
        ],
        code: LFU_CODE,
        predict: { q: 'what does the LAST get return?', of: getAnswers, text: true },
        traps: 'A new key always resets <code>min_freq</code> to 1. <code>put</code> on an existing key counts as a use.',
        ask: '“LRU vs LFU?” Recency versus frequency. LFU can cling to keys that were popular long ago.',
        challenges: [
            ch('Warm-up', 'LeetCode sample', { c: '2', o: 'put 1 1; put 2 2; get 1; put 3 3; get 2; get 3; put 4 4; get 1; get 3; get 4' }),
            ch('Tie break', 'Oldest loses', { c: '2', o: 'put 1 A; put 2 B; put 3 C; get 1; get 2' }),
            ch('Superstar', 'Popular survives', { c: '2', o: 'put 1 A; get 1; get 1; put 2 B; put 3 C; get 1; get 2' }),
            ch('Update', 'put counts as use', { c: '2', o: 'put 1 A; put 2 B; put 1 Z; put 3 C; get 1; get 2' }),
            ch('Boss fight', 'Three slots', { c: '3', o: 'put 1 A; put 2 B; put 3 C; get 1; get 2; put 4 D; get 3; get 4; put 5 E; get 1; get 4' })
        ],
        run(v) {
            const cap = int(v.c, 'Capacity', 1, 5), ops = cacheOps(v.o);
            const s = studio(LFU_CODE), { nodes, line, name } = s;
            const lists = {}, loose = [], map = new Map(), out = [];
            let min = 0;
            const listOf = f => (lists[f] = lists[f] || []);
            const used = () => Object.keys(lists).map(Number).filter(f => lists[f].length).sort((a, b) => a - b);
            const state = () => (used().map(f => `freq ${f}: ${lists[f].map(id => `${nodes[id].key}:${nodes[id].val}`).join(' ⇄ ')}`).join('  |  ') || 'empty') + `  (min_freq = ${min})`;
            const scene = (i, hot, doomed) => {
                const rows = used().map(f => ({ label: `freq ${f}`, ids: lists[f], min: f === min }));
                return opsRow(ops, i)
                    + diagram({ rows: rows.length ? rows : [{ label: 'freq 1', ids: [] }], loose, nodes, map, hot, doomed, lfu: true, cap })
                    + meters([['size / capacity', `${map.size} / ${cap}`, 'blue'], ['min_freq', min || '—', 'pink'], ['get results', out.join(', ') || '—', 'gold']]);
            };
            const removeLines = [line('node.prev.next'), line('node.next.prev'), line('self.size -= 1')];
            const frontLines = [line('node.prev, node.next'), line('self.head.next.prev'), line('self.head.next = node'), line('self.size += 1')];

            // _touch: move a node from its list to the next-higher one
            function touch(i, id) {
                const f = nodes[id].freq;
                s.add(scene(i, id), `Using a key raises its count. It currently sits in the <b>freq ${f}</b> list.`, `f = ${f}`, line('f = node.freq'), '', `f = ${name(id)}.freq = ${f}`);
                const writes = s.unlink(lists[f], id); loose.push(id);
                s.add(scene(i, id), `<b>Unlink</b> it from the freq ${f} list.`, `freq_map[${f}].remove(${name(id)})`,
                    [line('self.freq_map[f].remove'), ...removeLines], '', `${writes}\nfreq_map[${f}].size = ${lists[f].length}`);
                const empty = !lists[f].length, bump = empty && min === f;
                if (bump) min++;
                s.add(scene(i, id), bump ? `That was the last key with the minimum count, so <code>min_freq</code> moves up.` : `<code>min_freq</code> stays as it is.`,
                    `size == 0 (${empty}) and min_freq == f (${bump || min === f}) → ${bump}`,
                    bump ? [line('if self.freq_map[f].size'), line('self.min_freq += 1')] : line('if self.freq_map[f].size'), 'think',
                    bump ? `freq_map[${f}] is empty and min_freq = ${f}\nmin_freq = ${f} + 1 = ${min}` : `size == 0 is ${empty}, min_freq = ${min}, f = ${f}\nmin_freq stays ${min}`);
                nodes[id].freq++;
                loose.pop(); const front = s.pushFront(listOf(f + 1), id); loose.push(id);
                lists[f + 1].shift();
                s.add(scene(i, id), `Count it: this key has now been used <b>${f + 1}</b> times.`, `freq = ${f} + 1 = ${f + 1}`, line('node.freq += 1'), '', `node.freq = ${f} + 1 = ${f + 1}`);
                loose.pop(); lists[f + 1].unshift(id);
                s.add(scene(i, id), `Link it at the front of the <b>freq ${f + 1}</b> list.`, `freq_map[${f + 1}].add_front(${name(id)})`,
                    [line('self.freq_map[node.freq].add_front'), ...frontLines], 'happy', front);
            }

            s.add(scene(-1), `Empty cache. Capacity <b>${cap}</b>, no frequency lists yet.`, `capacity = ${cap}, min_freq = 0`,
                [line('self.cap, self.min_freq'), line('self.key_map = {}'), line('self.freq_map = ')], '', `key_map = {}\nfreq_map = {}\ncapacity = ${cap}, min_freq = 0`);

            ops.forEach((o, i) => {
                const label = o.put ? `put(${o.k}, ${o.v})` : `get(${o.k})`;
                const before = state();
                const id = map.get(o.k), has = map.has(o.k);
                s.begin(`Operation ${i + 1}: ${label}`);
                if (!o.put) {
                    s.add(scene(i, id), `<code>${label}</code>: is key <b>${esc(o.k)}</b> in <code>key_map</code>?`, `${o.k} not in key_map → ${!has}`,
                        line('if key not in self.key_map'), 'think', `key_map keys = {${[...map.keys()].join(', ')}}\n"${o.k} not in key_map" is ${has ? 'False → the key is here' : 'True → miss'}`);
                    if (!has) {
                        out.push(-1);
                        s.add(scene(i), `Miss. Return -1. Nothing moves.`, 'return -1', line('return -1', 'def get'), 'sad', 'return -1 (no pointer changes)');
                    } else {
                        s.add(scene(i, id), `<code>key_map</code> jumps straight to <b>${name(id)}</b>.`, `node = key_map[${o.k}]`, line('node = self.key_map[key]', 'def get'), '', `node = key_map[${o.k}] → ${o.k}:${nodes[id].val}`);
                        s.add(scene(i, id), `A read is a use, so call <code>_touch</code>.`, `_touch(${name(id)})`, line('self._touch(node)', 'def get'), '', 'call _touch(node)');
                        touch(i, id);
                        out.push(nodes[id].val);
                        s.add(scene(i, id), `Return <b>${esc(nodes[id].val)}</b>.`, `return ${nodes[id].val}`, line('return node.val'), 'happy', `return node.val = ${nodes[id].val}`);
                    }
                } else {
                    s.add(scene(i, id), `<code>${label}</code>: is key <b>${esc(o.k)}</b> already cached?`, `${o.k} in key_map → ${has}`,
                        line('if key in self.key_map', 'def put'), 'think', `key_map keys = {${[...map.keys()].join(', ')}}\n"${o.k} in key_map" is ${has ? 'True → update it' : 'False → it is new'}`);
                    if (has) {
                        nodes[id].val = o.v;
                        s.add(scene(i, id), `Overwrite the value in place.`, `node.val = ${o.v}`,
                            [line('node = self.key_map[key]', 'def put'), line('node.val = value')], '', `node = key_map[${o.k}]\nnode.val = ${o.v}`);
                        s.add(scene(i, id), `An update is a use, so call <code>_touch</code>.`, `_touch(${name(id)})`, line('self._touch(node)', 'def put'), '', 'call _touch(node)');
                        touch(i, id);
                        s.add(scene(i, id), `Updated. Done.`, 'return', line('            return', 'def put'), 'happy', 'return');
                    } else {
                        const full = map.size === cap;
                        s.add(scene(i), full ? `The cache is <b>full</b>: somebody must leave first.` : `There is room. No eviction needed.`,
                            `len(key_map) = ${map.size} == ${cap} → ${full}`, line('if len(self.key_map) == self.cap'), 'think', `len(key_map) = ${map.size}\n${map.size} == ${cap} is ${full ? 'True → evict' : 'False'}`);
                        if (full) {
                            const lfu = lists[min], loser = lfu[lfu.length - 1], gone = nodes[loser].key;
                            s.add(scene(i, undefined, loser), `Go to the <b>freq ${min}</b> list: the least used keys live there.`, `lfu = freq_map[${min}]`,
                                line('lfu = self.freq_map'), '', `min_freq = ${min}\nfreq_map[${min}] = [${lfu.map(n => nodes[n].key).join(', ')}]  (newest first)`);
                            s.add(scene(i, undefined, loser), `Beside <code>TAIL</code> sits the oldest of them: <b>${name(loser)}</b>.`, `old = lfu.tail.prev = ${name(loser)}`,
                                line('old = lfu.tail.prev'), 'sad', `old = TAIL.prev = ${gone}:${nodes[loser].val}`);
                            const writes = s.unlink(lfu, loser); loose.push(loser);
                            s.add(scene(i, undefined, loser), `Unlink it…`, `lfu.remove(${name(loser)})`, [line('lfu.remove(old)'), ...removeLines], 'sad', `${writes}\nfreq_map[${min}].size = ${lfu.length}`);
                            loose.pop(); map.delete(gone);
                            s.add(scene(i), `…and delete key <b>${esc(gone)}</b> from <code>key_map</code>. 💥`, `del key_map[${gone}]`, line('del self.key_map[old.key]'), 'sad', `del key_map[${gone}]\nkey_map keys = {${[...map.keys()].join(', ')}}`);
                        }
                        const fresh = s.make(o.k, o.v);
                        map.set(o.k, fresh); loose.push(fresh);
                        s.add(scene(i, fresh), `Create the node (<code>freq = 1</code>) and record it in <code>key_map</code>.`, `key_map[${o.k}] = Node(${o.k}, ${o.v})`,
                            [line('node = Node(key, value)'), line('self.key_map[key] = node')], '', `node = Node(${o.k}, ${o.v}), node.freq = 1\nkey_map[${o.k}] = node`);
                        loose.pop(); const front = s.pushFront(listOf(1), fresh);
                        s.add(scene(i, fresh), `Link it at the front of the <b>freq 1</b> list.`, `freq_map[1].add_front(${name(fresh)})`,
                            [line('self.freq_map[1].add_front'), ...frontLines], 'happy', front);
                        const was = min;
                        min = 1;
                        s.add(scene(i, fresh), `A brand-new key has the smallest possible count, so <code>min_freq = 1</code>.`, 'min_freq = 1', line('self.min_freq = 1'), 'happy', `min_freq: ${was} → 1`);
                    }
                }
                s.end(before, state());
            });
            s.begin('');
            s.add(scene(-1), `Party over. get results: <b>${esc(out.join(', ') || 'none')}</b>`, 'every operation was O(1)', [], 'party');
            return s.f.done(out);
        }
    });
})();
