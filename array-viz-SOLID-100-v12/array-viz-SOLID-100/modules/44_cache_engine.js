// ================================================================
// MODULE: CACHE ENGINE (LRU and LFU)
// Runs the real algorithms and records one frame per executed line of
// the Python shown on screen. A frame is plain data (nodes, lists,
// map, pointer writes); 45_cache_studio.js draws it.
// ================================================================
(function () {
    const NODE_CLASS = [
        'class Node:',
        '    def __init__(self, k=0, v=0):',
        '        self.key, self.val, self.freq = k, v, 1',
        '        self.prev = self.next = None'
    ];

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

    function parseOps(text, max = 30) {
        const ops = String(text).split(/[;\n]+/).map(s => s.trim()).filter(Boolean).map(s => {
            const m = s.match(/^(?:(put)\s+(\w{1,4})\s+(\w{1,4})|(get)\s+(\w{1,4}))$/i);
            if (!m) throw new Error(`Cannot read "${s}". Write it like: put 1 A; get 1`);
            return m[1] ? { put: true, k: m[2], v: m[3] } : { put: false, k: m[5] };
        });
        if (ops.length > max) throw new Error(`Use at most ${max} operations.`);
        return ops;
    }

    const opLabel = o => (o.put ? `put(${o.k}, ${o.v})` : `get(${o.k})`);

    // run({ kind, cap, setup, ops }): `setup` ops fill the cache silently,
    // every op in `ops` is recorded line by line.
    function run({ kind, cap, setup = [], ops = [] }) {
        const lfu = kind === 'lfu';
        const code = lfu ? LFU_CODE : LRU_CODE;
        const nodes = {}, map = new Map(), lists = {}, frames = [], results = [];
        let loose = null, min = 0, count = 0, record = false, current = -1, label = '';

        const line = (text, after) => {
            const from = after ? code.findIndex(l => l.includes(after)) : 0;
            const i = code.findIndex((l, k) => k >= from && l.includes(text));
            if (i < 0) throw new Error('missing code line ' + text);
            return i;
        };
        const listOf = f => (lists[f] = lists[f] || []);
        const name = id => (id === 'H' ? 'HEAD' : id === 'T' ? 'TAIL' : `node(${nodes[id].key})`);
        const keys = () => `{${[...map.keys()].join(', ')}}`;

        // x: { line, say, mood, phase, why, hot, doom, arcs, pop, ask }
        function emit(x) {
            if (!record) return;
            const rows = (lfu ? Object.keys(lists).map(Number).sort((a, b) => a - b) : [1])
                .filter(f => !lfu || lists[f].length || x.keepRow === f)
                .map(f => ({ f, ids: [...(lists[f] || [])] }));
            frames.push({
                mood: '', arcs: [], ...x,
                line: [].concat(x.line ?? []),
                op: current, label, min, loose,
                rows: rows.length ? rows : [{ f: 1, ids: [] }],
                map: [...map.entries()],
                nodes: Object.fromEntries(Object.entries(nodes).map(([id, n]) => [id, { ...n }])),
                results: [...results]
            });
        }

        // ---------- pointer surgery, one line per frame ----------
        function remove(f, id, callLine, x) {
            const list = listOf(f), i = list.indexOf(id);
            const prev = i ? list[i - 1] : 'H', next = i < list.length - 1 ? list[i + 1] : 'T';
            const fn = lfu ? `freq_map[${f}].remove` : '_remove';
            emit({ ...x, keepRow: f, line: callLine, hot: x.doom ? null : id, say: `Call <code>${fn}(${name(id)})</code>. We cut this node out of the chain by changing its <b>two neighbours</b>.`, why: `A doubly linked node knows its prev and next, so no searching is needed: O(1).` });
            emit({ ...x, keepRow: f, line: line('node.prev.next'), hot: x.doom ? null : id, arcs: [{ a: prev, b: next, f, dir: 'next' }], say: `<b>${name(prev)}.next</b> now skips over and points to <b>${name(next)}</b>.`, why: `${name(prev)}.next = ${name(next)}` });
            list.splice(i, 1);
            loose = id;
            emit({ ...x, keepRow: f, line: line('node.next.prev'), hot: x.doom ? null : id, arcs: [{ a: prev, b: next, f, dir: 'both' }], say: `<b>${name(next)}.prev</b> points back to <b>${name(prev)}</b>. The node is out of the chain! ✂️`, why: `${name(next)}.prev = ${name(prev)}`, pop: { id, text: 'SNIP! ✂️' } });
            if (lfu) emit({ ...x, keepRow: f, line: line('self.size -= 1'), hot: x.doom ? null : id, say: `The freq ${f} list now holds <b>${list.length}</b> node(s).`, why: `size of freq_map[${f}] = ${list.length}` });
        }

        function addFront(f, id, callLine, x) {
            const list = listOf(f), first = list.length ? list[0] : 'T';
            const fn = lfu ? `freq_map[${f}].add_front` : '_add_front';
            loose = id;
            emit({ ...x, keepRow: f, line: callLine, hot: id, say: `Call <code>${fn}(${name(id)})</code>: put it right after <b>HEAD</b>, the "newest" seat. 💺`, why: 'Inserting next to a sentinel never needs an if-check for an empty list.' });
            emit({ ...x, keepRow: f, line: line('node.prev, node.next'), hot: id, arcs: [{ a: id, b: 'H', f, dir: 'own' }, { a: id, b: first, f, dir: 'own' }], say: `First the new node holds both hands out: <b>prev → HEAD</b>, <b>next → ${name(first)}</b>.`, why: `${name(id)}.prev = HEAD, ${name(id)}.next = ${name(first)}` });
            emit({ ...x, keepRow: f, line: line('self.head.next.prev'), hot: id, arcs: [{ a: id, b: 'H', f, dir: 'own' }, { a: first, b: id, f, dir: 'in' }], say: `<b>${name(first)}.prev</b> now points to the new node.`, why: `${name(first)}.prev = ${name(id)}` });
            list.unshift(id);
            loose = null;
            emit({ ...x, keepRow: f, line: line('self.head.next = node'), hot: id, say: `<b>HEAD.next</b> points to it. It slides into place! 🎉`, why: `HEAD.next = ${name(id)}`, pop: { id, text: 'CLICK! 🔗' }, mood: 'happy' });
            if (lfu) emit({ ...x, keepRow: f, line: line('self.size += 1'), hot: id, say: `The freq ${f} list now holds <b>${list.length}</b> node(s).`, why: `size of freq_map[${f}] = ${list.length}` });
        }

        function touch(id) {
            const f = nodes[id].freq;
            emit({ phase: 'Count it', line: line('f = node.freq'), hot: id, say: `Inside <code>_touch</code>: this key has been used <b>${f}</b> time(s), so it lives in list <b>freq ${f}</b>.`, why: `f = ${f}` });
            remove(f, id, line('self.freq_map[f].remove'), { phase: 'Unlink' });
            const empty = !lists[f].length, bump = empty && min === f;
            emit({ phase: 'min_freq', keepRow: f, line: line('if self.freq_map[f].size'), hot: id, mood: 'think', say: `Did we just empty the <b>smallest</b> list? size == 0 is <b>${empty ? 'True' : 'False'}</b>, min_freq == f is <b>${min === f ? 'True' : 'False'}</b>.`, why: `${empty} and ${min === f} → ${bump}` });
            if (bump) {
                min++;
                emit({ phase: 'min_freq', line: line('self.min_freq += 1'), hot: id, say: `Yes! So <code>min_freq</code> climbs to <b>${min}</b>. 🪜`, why: `min_freq = ${f} + 1 = ${min}`, pop: { id, text: 'min_freq ⬆' } });
            }
            nodes[id].freq++;
            emit({ phase: 'Count it', line: line('node.freq += 1'), hot: id, mood: 'happy', say: `Level up! Its use count is now <b>${f + 1}</b>. ⭐`, why: `node.freq = ${f} + 1 = ${f + 1}`, pop: { id, text: '+1 ⭐' } });
            addFront(f + 1, id, line('self.freq_map[node.freq].add_front'), { phase: 'Move up' });
        }

        function get(o) {
            const def = line('def get');
            const has = map.has(o.k), id = map.get(o.k);
            emit({ phase: 'Look up', line: def, say: `Somebody asks: <code>get(${o.k})</code>. "Do you have key <b>${o.k}</b>?" 🙋`, why: 'Every get starts at the HashMap.' });
            emit({ phase: 'Look up', line: line(lfu ? 'if key not in self.key_map' : 'if key not in self.map', 'def get'), hot: id, mood: 'think', say: has ? `The HashMap has key <b>${o.k}</b>, so "not in" is <b>False</b>. We carry on.` : `Key <b>${o.k}</b> is not in the HashMap, so "not in" is <b>True</b>.`, why: `keys = ${keys()}` });
            if (!has) {
                results.push(-1);
                emit({ phase: 'Return', line: line('return -1', 'def get'), mood: 'sad', say: `Cache <b>MISS</b> 😢 Return <b>-1</b>. Nothing in the cache moves.`, why: 'A miss changes no pointers and no counts.', pop: { text: 'MISS! 🙈' } });
                return;
            }
            emit({ phase: 'Look up', line: line(lfu ? 'node = self.key_map[key]' : 'node = self.map[key]', 'def get'), hot: id, say: `The map <b>teleports</b> us straight to <b>${name(id)}</b>. No walking along the list. ⚡`, why: `node = map[${o.k}] → ${o.k} : ${nodes[id].val}`, pop: { id, text: 'FOUND! 🎯' } });
            if (lfu) {
                emit({ phase: 'Count it', line: line('self._touch(node)', 'def get'), hot: id, say: 'Reading a key counts as <b>using</b> it, so we call <code>_touch</code>.', why: 'LFU counts how often each key is used.' });
                touch(id);
            } else {
                remove(1, id, line('self._remove(node)', 'def get'), { phase: 'Unlink' });
                addFront(1, id, line('self._add_front(node)', 'def get'), { phase: 'Move to front' });
            }
            results.push(nodes[id].val);
            emit({ phase: 'Return', line: line('return node.val'), hot: id, mood: 'happy', say: `Cache <b>HIT</b>! Return <b>${nodes[id].val}</b>. 🥳`, why: lfu ? 'Its count went up, so it is now safer from eviction.' : 'It is now the most recently used, so it is the safest from eviction.', pop: { id, text: 'HIT! 🥳' } });
        }

        const create = o => { const id = ++count; nodes[id] = { key: o.k, val: o.v, freq: 1 }; return id; };

        function lruPut(o) {
            const has = map.has(o.k), old = map.get(o.k);
            emit({ phase: 'Check key', line: line('def put'), say: `New request: <code>put(${o.k}, ${o.v})</code>. "Please remember <b>${o.k} = ${o.v}</b>." 📝`, why: 'Every put first checks whether the key already exists.' });
            emit({ phase: 'Check key', line: line('if key in self.map', 'def put'), hot: old, mood: 'think', say: has ? `Key <b>${o.k}</b> is <b>already cached</b>. We will replace its node.` : `Key <b>${o.k}</b> is <b>new</b>. We skip the removal.`, why: `keys = ${keys()}` });
            if (has) remove(1, old, line('self._remove(self.map[key])'), { phase: 'Drop old' });
            const id = create(o);
            loose = id;
            if (has) delete nodes[old];
            emit({ phase: 'Create', line: line('node = Node(key, value)'), hot: id, say: `A fresh node is born on the workbench: <b>${o.k} : ${o.v}</b> 🐣`, why: 'It is not linked to anything yet.', pop: { id, text: has ? 'REFRESHED! ♻️' : 'HELLO! 🐣' } });
            map.set(o.k, id);
            emit({ phase: 'Create', line: line('self.map[key] = node'), hot: id, say: `Write it in the HashMap: <b>map[${o.k}]</b> → this node. 🗺️`, why: `keys = ${keys()}` });
            addFront(1, id, line('self._add_front(node)', 'def put'), { phase: 'Insert front' });
            const over = map.size > cap;
            emit({ phase: 'Capacity', line: line('if len(self.map) > self.cap'), mood: over ? 'think' : 'happy', say: over ? `Uh-oh! <b>${map.size}</b> keys but only <b>${cap}</b> seats. Someone has to go… who? 🤔` : `<b>${map.size}</b> of ${cap} seats used. Everybody fits, so we are done. ✅`, why: `${map.size} > ${cap} is ${over ? 'True' : 'False'}`, ask: over ? lists[1][lists[1].length - 1] : undefined });
            if (!over) return;
            const victim = lists[1][lists[1].length - 1], gone = nodes[victim].key;
            emit({ phase: 'Pick victim', line: line('lru = self.tail.prev'), doom: victim, mood: 'sad', say: `The node next to <b>TAIL</b> has been ignored the longest: <b>${name(victim)}</b>. 😰`, why: `lru = tail.prev = ${gone} : ${nodes[victim].val}`, pop: { id: victim, text: 'ME?! 😱' } });
            remove(1, victim, line('self._remove(lru)'), { phase: 'Pop it', doom: victim, mood: 'sad' });
            map.delete(gone);
            loose = null;
            delete nodes[victim];
            emit({ phase: 'Pop it', line: line('del self.map[lru.key]'), mood: 'sad', say: `Erase key <b>${gone}</b> from the HashMap too. Bye bye! 🗑️`, why: `This is why each node stores its key. keys = ${keys()}`, pop: { text: `${gone} popped! 💥` } });
        }

        function lfuPut(o) {
            const has = map.has(o.k), id = map.get(o.k);
            emit({ phase: 'Check key', line: line('def put'), say: `New request: <code>put(${o.k}, ${o.v})</code>. "Please remember <b>${o.k} = ${o.v}</b>." 📝`, why: 'Every put first checks whether the key already exists.' });
            emit({ phase: 'Check key', line: line('if key in self.key_map', 'def put'), hot: id, mood: 'think', say: has ? `Key <b>${o.k}</b> is <b>already cached</b>. Just update it.` : `Key <b>${o.k}</b> is <b>new</b>.`, why: `keys = ${keys()}` });
            if (has) {
                emit({ phase: 'Update', line: line('node = self.key_map[key]', 'def put'), hot: id, say: `Jump to <b>${name(id)}</b> through the HashMap.`, why: `node = key_map[${o.k}]` });
                nodes[id].val = o.v;
                emit({ phase: 'Update', line: line('node.val = value'), hot: id, say: `Overwrite the value: it is now <b>${o.v}</b>. ✏️`, why: `node.val = ${o.v}`, pop: { id, text: 'UPDATED ✏️' } });
                emit({ phase: 'Count it', line: line('self._touch(node)', 'def put'), hot: id, say: 'An update is also a <b>use</b>, so call <code>_touch</code>.', why: 'The count must grow.' });
                touch(id);
                emit({ phase: 'Done', line: line('            return', 'def put'), hot: id, mood: 'happy', say: 'Updated. We return early: nobody needs to be evicted. ✅', why: 'The number of keys did not change.' });
                return;
            }
            const full = map.size === cap;
            const bucket = listOf(min), victim = full ? bucket[bucket.length - 1] : undefined;
            emit({ phase: 'Capacity', line: line('if len(self.key_map) == self.cap'), mood: full ? 'think' : 'happy', say: full ? `The cache is <b>FULL</b> (${map.size}/${cap}). Someone has to leave first… who? 🤔` : `Only ${map.size} of ${cap} seats used. No eviction needed. ✅`, why: `${map.size} == ${cap} is ${full ? 'True' : 'False'}`, ask: victim });
            if (full) {
                const gone = nodes[victim].key, from = min;
                emit({ phase: 'Pick victim', line: line('lfu = self.freq_map'), mood: 'think', say: `Open the <b>freq ${from}</b> list (that is <code>min_freq</code>): the least used keys live there.`, why: bucket.length > 1 ? `${bucket.length} keys tie here, so the oldest one loses.` : 'Only one key has the lowest count.' });
                emit({ phase: 'Pick victim', line: line('old = lfu.tail.prev'), doom: victim, mood: 'sad', say: `Next to <b>TAIL</b> is the oldest of them: <b>${name(victim)}</b>. 😰`, why: `old = lfu.tail.prev = ${gone} : ${nodes[victim].val}`, pop: { id: victim, text: 'ME?! 😱' } });
                remove(from, victim, line('lfu.remove(old)'), { phase: 'Pop it', doom: victim, mood: 'sad' });
                map.delete(gone);
                loose = null;
                delete nodes[victim];
                emit({ phase: 'Pop it', line: line('del self.key_map[old.key]'), mood: 'sad', say: `Erase key <b>${gone}</b> from <code>key_map</code>. Bye bye! 🗑️`, why: `keys = ${keys()}`, pop: { text: `${gone} popped! 💥` } });
            }
            const fresh = create(o);
            loose = fresh;
            emit({ phase: 'Create', line: line('node = Node(key, value)'), hot: fresh, say: `A fresh node is born: <b>${o.k} : ${o.v}</b> with <b>freq = 1</b> 🐣`, why: 'It is not linked to anything yet.', pop: { id: fresh, text: 'HELLO! 🐣' } });
            map.set(o.k, fresh);
            emit({ phase: 'Create', line: line('self.key_map[key] = node'), hot: fresh, say: `Write it in <code>key_map</code>. 🗺️`, why: `keys = ${keys()}` });
            addFront(1, fresh, line('self.freq_map[1].add_front'), { phase: 'Insert' });
            const was = min;
            min = 1;
            emit({ phase: 'min_freq', line: line('self.min_freq = 1'), hot: fresh, mood: 'happy', say: `A brand-new key has the smallest possible count, so <code>min_freq = 1</code>. ✅`, why: `min_freq: ${was} → 1` });
        }

        const apply = o => (o.put ? (lfu ? lfuPut(o) : lruPut(o)) : get(o));

        setup.forEach(apply);
        results.length = 0;
        record = true;
        label = 'Start';
        const init = lfu
            ? [line('self.cap, self.min_freq'), line('self.key_map = {}'), line('self.freq_map = ')]
            : [line('self.cap, self.map'), line('self.head, self.tail'), line('self.head.next, self.tail.prev')];
        emit({
            phase: 'Ready', line: setup.length ? [] : init,
            say: setup.length
                ? `The cache is pre-filled for you. Capacity <b>${cap}</b>. Press <b>▶ Play</b>!`
                : `An empty cache with <b>${cap}</b> seats. HEAD and TAIL are just bouncers: they hold no data. 🚪`,
            why: `capacity = ${cap}`
        });
        ops.forEach((o, i) => {
            current = i;
            label = opLabel(o);
            apply(o);
        });

        return { frames, code, results: [...results] };
    }

    window.CacheEngine = { run, parseOps, opLabel };
})();
