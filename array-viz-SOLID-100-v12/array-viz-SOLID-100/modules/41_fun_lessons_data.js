// ================================================================
// MODULE: FUN LESSONS (content)
// One cartoon lesson per LeetCode Problem-IV topic. Each run() executes
// the real algorithm and records a frame for every step, so whatever
// input the learner types, the animation and the answer are genuine.
// The player that draws these frames is 42_fun_lessons_player.js
// ================================================================
(function () {
    const esc = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    // ---------- input readers (throw a friendly message) ----------
    function fail(msg) { throw new Error(msg); }

    function ints(text, name, max = 10, min = 1, lo = -999, hi = 999) {
        const parts = String(text).split(/[,\s]+/).filter(Boolean);
        const nums = parts.map(Number);
        if (parts.length < min || parts.length > max) fail(`${name}: give me ${min} to ${max} numbers.`);
        if (nums.some(n => !Number.isInteger(n) || n < lo || n > hi)) fail(`${name}: whole numbers from ${lo} to ${hi} only.`);
        return nums;
    }
    const int = (text, name, lo, hi) => ints(text, name, 1, 1, lo, hi)[0];

    function cacheOps(text) {
        const ops = String(text).split(/[;\n]+/).map(s => s.trim()).filter(Boolean).map(s => {
            const m = s.match(/^(?:(put)\s+(\w{1,4})\s+(\w{1,4})|(get)\s+(\w{1,4}))$/i);
            if (!m) fail(`I can't read "${s}". Write: put 1 A; get 1`);
            return m[1] ? { put: true, k: m[2], v: m[3] } : { put: false, k: m[5] };
        });
        if (!ops.length || ops.length > 14) fail('Give me 1 to 14 operations.');
        return ops;
    }

    // ---------- scene builders ----------
    // items: values; o.cls(i) -> css classes, o.top(i) -> marker, o.sub(i) -> caption
    const row = (label, items, o = {}) => `
        <div class="fl-line"><span class="fl-label">${esc(label)}</span><div class="fl-row-boxes">${
            items.length ? items.map((v, i) => `
            <div class="fl-cell">
                <span class="fl-top">${o.top ? o.top(i) || '' : ''}</span>
                <span class="fl-box ${o.cls ? o.cls(i) || '' : ''}">${esc(v)}</span>
                <span class="fl-sub">${esc(o.sub ? o.sub(i) : i)}</span>
            </div>`).join('') : '<span class="fl-empty">(nothing here)</span>'
        }</div></div>`;

    const meters = list => `<div class="fl-meters">${list.map(([k, v, cls]) =>
        `<div class="fl-meter ${cls || ''}"><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}</div>`;

    // Collects frames. say = narration, line = code line(s) to highlight
    function film() {
        const frames = [];
        const add = (scene, say, line, mood) => frames.push({ scene, say, line: [].concat(line ?? []), mood: mood || '' });
        return { frames, add, done: answer => ({ frames, answer }) };
    }

    const lessons = [];

    // ============================================================
    lessons.push({
        button: 'maxSubarrayOneDeletionBtn', hero: '🐊', lc: 1186,
        title: 'Chompy the Croc and the Spit-Out Ticket',
        story: 'Chompy eats snacks in a row and cannot skip around. Yummy snacks add points, rotten ones subtract. Chompy owns ONE magic ticket to spit out a single snack.',
        inputs: [{ key: 'a', label: 'Snack points', value: '1,-2,4,3,-9,5', useArray: true }],
        code: [
            'let keep = a[0];          // ticket unused',
            'let used = -Infinity;     // ticket used',
            'let best = a[0];',
            'for (let i = 1; i < a.length; i++) {',
            '  used = Math.max(used + a[i], keep);',
            '  keep = Math.max(keep + a[i], a[i]);',
            '  best = Math.max(best, keep, used);',
            '}',
            'return best;'
        ],
        run(v) {
            const a = ints(v.a, 'Snack points', 10);
            const f = film();
            let keep = a[0], used = -Infinity, best = a[0];
            const scene = i => row('Snacks', a, {
                cls: j => (j === i ? 'now ' : j < i ? 'seen ' : '') + (a[j] < 0 ? 'bad' : 'good'),
                top: j => (j === i ? '🐊' : ''), sub: j => (a[j] < 0 ? '🤢' : '😋')
            }) + meters([['keep (ticket in pocket)', keep], ['used (ticket spent)', used === -Infinity ? '—' : used], ['BEST ever', best, 'gold']]);
            f.add(scene(0), `First bite: ${a[0]}. Chompy cannot spend the ticket yet, because an empty tummy is not allowed!`, [0, 1, 2]);
            for (let i = 1; i < a.length; i++) {
                const x = a[i], oldKeep = keep, extend = used + x;
                used = Math.max(extend, oldKeep);
                f.add(scene(i), used === oldKeep
                    ? `PTOOEY! 💦 Spitting out ${x} keeps ${oldKeep}. That beats ${extend === -Infinity ? 'nothing' : extend}.`
                    : `Ticket already spent earlier, so just gulp ${x}: used = ${used}.`, 4, x < 0 ? 'yuck' : '');
                keep = Math.max(oldKeep + x, x);
                f.add(scene(i), keep === x && oldKeep + x < x
                    ? `That old tummy (${oldKeep}) is dragging me down. FRESH START at ${x}! 🛁`
                    : `Keep munching without the ticket: ${oldKeep} + (${x}) = ${keep}.`, 5);
                const old = best;
                best = Math.max(best, keep, used);
                f.add(scene(i), best > old ? `🏆 NEW RECORD: ${best}! Chompy does a happy tail wiggle.` : `Record stays ${best}.`, 6, best > old ? 'yay' : '');
            }
            f.add(scene(a.length), `Burp! 🎉 The biggest meal with at most one spit-out is ${best}.`, 8, 'party');
            return f.done(best);
        },
        insight: 'Keep TWO running answers: "no deletion yet" and "one deletion used". Deleting a[i] means used = keep from the step before.',
        complexity: 'Time O(n) · Space O(1)',
        traps: 'All-negative arrays: the answer is the largest single number, never 0. Update used BEFORE keep, or you delete the wrong snack.',
        ask: 'Follow-up: "What if you may delete k elements?" Keep an array of k+1 states.',
        quiz: { q: 'Why must used be updated before keep?', options: ['used needs the OLD keep', 'JavaScript is slower otherwise', 'keep can never be negative'], answer: 0 }
    });

    // ============================================================
    lessons.push({
        button: 'maxPairChainBtn', hero: '🐸', lc: 646,
        title: 'Froggo’s Lily Pad Parkour',
        story: 'Each pair [a,b] is a lily pad from a to b. Froggo may hop only to a pad that STARTS after the last one ENDED. Visit as many pads as possible!',
        inputs: [{ key: 'p', label: 'Pads', value: '[1,2] [2,3] [3,4] [7,9] [5,6]' }],
        code: [
            'pairs.sort((x, y) => x[1] - y[1]);  // earliest END first',
            'let end = -Infinity, count = 0;',
            'for (const [a, b] of pairs) {',
            '  if (a > end) {',
            '    count++;',
            '    end = b;',
            '  }',
            '}',
            'return count;'
        ],
        run(v) {
            const found = [...String(v.p).matchAll(/\[\s*(-?\d{1,3})\s*,\s*(-?\d{1,3})\s*\]/g)].map(m => [+m[1], +m[2]]);
            if (!found.length || found.length > 8 || String(v.p).replace(/\[[^\]]*\]/g, '').replace(/[,\s]/g, '')) fail('Write 1 to 8 pads like: [1,2] [3,4]');
            if (found.some(([a, b]) => a >= b)) fail('Every pad needs a < b.');
            const f = film();
            const p = [...found];
            const state = [];
            let end = -Infinity, count = 0;
            const scene = i => row('Pads', p.map(x => `${x[0]}→${x[1]}`), {
                cls: j => (state[j] || '') + (j === i ? ' now' : ''),
                top: j => (j === i ? '🐸' : state[j] === 'good' ? '🪷' : state[j] === 'bad' ? '💦' : '')
            }) + meters([['last pad ended at', end === -Infinity ? '—' : end], ['pads visited', count, 'gold']]);
            f.add(scene(-1), 'Pads are floating around in chaos. Froggo is confused. 🌀');
            p.sort((x, y) => x[1] - y[1]);
            f.add(scene(-1), 'Secret frog wisdom: sort by END. A pad that finishes early leaves the most room for later hops!', 0, 'yay');
            p.forEach(([a, b], i) => {
                f.add(scene(i), `Can I hop to ${a}→${b}? Does ${a} come after ${end === -Infinity ? 'the very beginning' : end}?`, [2, 3]);
                if (a > end) {
                    count++; end = b; state[i] = 'good';
                    f.add(scene(i), `RIBBIT! 🎯 Landed. ${count} pad(s) so far, now standing until ${b}.`, [4, 5], 'yay');
                } else {
                    state[i] = 'bad';
                    f.add(scene(i), `SPLASH! 💦 ${a} is not greater than ${end}. Skip this soggy pad.`, 3, 'yuck');
                }
            });
            f.add(scene(-1), `🎉 Froggo’s longest chain has ${count} pad(s)!`, 8, 'party');
            return f.done(count);
        },
        insight: 'This is interval scheduling: greedily take the pair that ENDS first. It beats the O(n²) DP the original visualizer teaches, so mention both.',
        complexity: 'Time O(n log n) for the sort · Space O(1) extra',
        traps: 'Sorting by START fails: [1,10] would block [2,3] and [4,5]. The test is a > end, not a >= end.',
        ask: 'Follow-up: "Minimum pairs to remove so none overlap?" That is LeetCode 435, the same greedy.',
        quiz: { q: 'What do we sort by?', options: ['Start of the pair', 'End of the pair', 'Length of the pair'], answer: 1 }
    });

    // ============================================================
    lessons.push({
        button: 'gridPathsBtn', hero: '🤖', lc: 62,
        title: 'Pizza-Bot’s Delivery Maze',
        story: 'Pizza-Bot starts top-left and the hungry customer sits bottom-right. The bot can only roll RIGHT or DOWN. How many different routes can deliver the pizza?',
        inputs: [{ key: 'm', label: 'Rows', value: '3' }, { key: 'n', label: 'Columns', value: '4' }],
        code: [
            'const dp = new Array(n).fill(1);   // top row: 1 way',
            'for (let r = 1; r < m; r++) {',
            '  for (let c = 1; c < n; c++) {',
            '    dp[c] += dp[c - 1];  // from above + from left',
            '  }',
            '}',
            'return dp[n - 1];'
        ],
        run(v) {
            const m = int(v.m, 'Rows', 1, 6), n = int(v.n, 'Columns', 1, 6);
            const f = film();
            const g = Array.from({ length: m }, () => new Array(n).fill(''));
            const scene = (r, c) => `<div class="fl-grid" style="grid-template-columns:repeat(${n},52px)">${g.map((line, i) => line.map((x, j) =>
                `<span class="fl-box ${i === r && j === c ? 'now' : (i === r - 1 && j === c) || (i === r && j === c - 1) ? 'help' : x !== '' ? 'good' : ''}">${
                    i === r && j === c ? '🤖' : i === m - 1 && j === n - 1 && x === '' ? '😋' : ''}<em>${x}</em></span>`).join('')).join('')}</div>`;
            for (let c = 0; c < n; c++) g[0][c] = 1;
            for (let r = 0; r < m; r++) g[r][0] = 1;
            f.add(scene(-1, -1), 'Top row and left column: only ONE way to get there (go straight, no choices). So they are all 1.', 0);
            for (let r = 1; r < m; r++) {
                for (let c = 1; c < n; c++) {
                    f.add(scene(r, c), `Bot asks: "How can I reach here?" Only from ABOVE (${g[r - 1][c]} ways) or from the LEFT (${g[r][c - 1]} ways).`, [2, 3]);
                    g[r][c] = g[r - 1][c] + g[r][c - 1];
                    f.add(scene(r, c), `${g[r - 1][c]} + ${g[r][c - 1]} = ${g[r][c]} routes. Beep boop! 🤓`, 3, 'yay');
                }
            }
            f.add(scene(-1, -1), `🍕 DELIVERED! There are ${g[m - 1][n - 1]} different routes.`, 6, 'party');
            return f.done(g[m - 1][n - 1]);
        },
        insight: 'ways(cell) = ways(above) + ways(left). One row of memory is enough, because "above" is what dp[c] still holds.',
        complexity: 'Time O(m·n) · Space O(n)',
        traps: 'Plain recursion without memo is exponential. Say this out loud, then show the DP.',
        ask: 'Follow-up: obstacles (LeetCode 63): set blocked cells to 0. Math answer: C(m+n−2, m−1).',
        quiz: { q: 'A blocked cell should hold…', options: ['1 way', '0 ways', 'the value from above'], answer: 1 }
    });

    // ============================================================
    lessons.push({
        button: 'arithmeticSlicesBtn', hero: '🧗', lc: 413,
        title: 'Stair-Master Sam Counts Staircases',
        story: 'A "staircase" is 3 or more neighbouring steps with the SAME jump between them. Sam walks along and counts every staircase hiding inside.',
        inputs: [{ key: 'a', label: 'Step heights', value: '1,2,3,4,8,12,16', useArray: true }],
        code: [
            'let run = 0, total = 0;',
            'for (let i = 2; i < a.length; i++) {',
            '  if (a[i] - a[i-1] === a[i-1] - a[i-2]) {',
            '    run++;          // one more than last time',
            '    total += run;',
            '  } else {',
            '    run = 0;',
            '  }',
            '}',
            'return total;'
        ],
        run(v) {
            const a = ints(v.a, 'Step heights', 10);
            const f = film();
            let run = 0, total = 0;
            const scene = i => row('Steps', a, {
                cls: j => (i >= 2 && j >= i - Math.max(run + 1, 2) && j <= i ? (run ? 'good' : 'help') : ''),
                top: j => (j === i ? '🧗' : ''),
                sub: j => (j ? (a[j] - a[j - 1] >= 0 ? '+' : '') + (a[j] - a[j - 1]) : 'start')
            }) + meters([['new staircases ending here', run], ['TOTAL', total, 'gold']]);
            f.add(scene(-1), 'The little numbers under the boxes are the JUMPS. Sam loves it when jumps repeat.', 0);
            for (let i = 2; i < a.length; i++) {
                const d1 = a[i - 1] - a[i - 2], d2 = a[i] - a[i - 1];
                if (d1 === d2) {
                    run++; total += run;
                    f.add(scene(i), `Same jump (${d2})! 🤩 The staircase grows, giving ${run} NEW slice(s) ending right here.`, [2, 3, 4], 'yay');
                } else {
                    run = 0;
                    f.add(scene(i), `Jump changed from ${d1} to ${d2}. Sam trips! 🤕 Streak back to 0.`, [5, 6], 'yuck');
                }
            }
            f.add(scene(-1), a.length < 3 ? 'Fewer than 3 steps: no staircase at all!' : `🎉 Sam found ${total} staircase(s)!`, 9, 'party');
            return f.done(total);
        },
        insight: 'If a slice of length L ends here, stretching it by one creates exactly one more slice than before. So add 1, 2, 3… as the streak grows.',
        complexity: 'Time O(n) · Space O(1)',
        traps: 'Slices must be contiguous and length ≥ 3. Reset run to 0, not 1, when the difference changes.',
        ask: 'Follow-up: "Count arithmetic SUBSEQUENCES" (LeetCode 446) needs a map per index, O(n²).',
        quiz: { q: 'How many slices are inside 1,3,5,7?', options: ['2', '3', '4'], answer: 1 }
    });

    // ============================================================
    lessons.push({
        button: 'partitionEqualSubsetSumBtn', hero: '🏴‍☠️', lc: 416,
        title: 'Two Pirate Twins Split the Loot',
        story: 'Two jealous twins will sink the ship unless both get EXACTLY the same gold. So: can we pick some coins that add up to half of the total?',
        inputs: [{ key: 'a', label: 'Gold bags', value: '1,5,11,5', useArray: true }],
        code: [
            'const sum = a.reduce((s, x) => s + x, 0);',
            'if (sum % 2) return false;',
            'const can = new Array(sum / 2 + 1).fill(false);',
            'can[0] = true;',
            'for (const x of a) {',
            '  for (let s = sum / 2; s >= x; s--) {  // BACKWARDS',
            '    if (can[s - x]) can[s] = true;',
            '  }',
            '}',
            'return can[sum / 2];'
        ],
        run(v) {
            const a = ints(v.a, 'Gold bags', 8, 1, 1, 20);
            const f = film();
            const sum = a.reduce((s, x) => s + x, 0), half = sum / 2;
            if (sum % 2) {
                f.add(row('Bags', a) + meters([['total gold', sum, 'bad']]), `Total is ${sum}, an ODD number. You cannot cut a coin in half! ⚔️ Instant NO.`, [0, 1], 'yuck');
                return f.done(false);
            }
            if (half > 40) fail('Keep the total at 80 or less so the treasure map fits.');
            const can = new Array(half + 1).fill(false);
            can[0] = true;
            const scene = (i, hit) => row('Bags', a, { cls: j => (j === i ? 'now' : j < i ? 'seen' : ''), top: j => (j === i ? '🦜' : '') })
                + row(`Reachable sums (target ${half})`, can.map((c, s) => s), {
                    cls: s => (hit && hit.includes(s) ? 'now' : can[s] ? 'good' : 'dim'), top: s => (s === half ? '🎯' : ''), sub: s => (can[s] ? '✔' : '·')
                });
            f.add(scene(-1), `Total ${sum}, so each twin needs ${half}. We can always make 0: take nothing! 😴`, [0, 2, 3]);
            a.forEach((x, i) => {
                const fresh = [];
                for (let s = half; s >= x; s--) if (can[s - x] && !can[s]) { can[s] = true; fresh.push(s); }
                f.add(scene(i, fresh), fresh.length
                    ? `Bag ${x} joins! New sums unlocked: ${fresh.reverse().join(', ')}. 🔓`
                    : `Bag ${x} unlocks nothing new. Parrot shrugs. 🤷`, [4, 5, 6], fresh.length ? 'yay' : '');
            });
            f.add(scene(-1), can[half] ? `🎉 YES! Some bags make exactly ${half}. The twins hug. The ship is saved!` : `😱 NO pile makes ${half}. Abandon ship!`, 9, can[half] ? 'party' : 'yuck');
            return f.done(can[half]);
        },
        insight: 'This is 0/1 knapsack: "can some subset reach sum/2?" Looping backwards stops one bag being used twice.',
        complexity: 'Time O(n · sum/2) · Space O(sum/2)',
        traps: 'Forgetting the odd-total shortcut, and looping forwards (that turns it into unlimited coins).',
        ask: 'Follow-up: "Split into two parts with the smallest difference?" Take the largest reachable s ≤ sum/2.',
        quiz: { q: 'Why loop s backwards?', options: ['It is faster', 'So each bag is used only once', 'To avoid negative numbers'], answer: 1 }
    });

    // ============================================================
    lessons.push({
        button: 'targetSumBtn', from: { t: 'targetSumInput' }, hero: '🧙', lc: 494,
        title: 'The Indecisive Wizard of Plus and Minus',
        story: 'Wizard Wobbles must stick a + or a − on EVERY number. How many spell combinations land exactly on the target?',
        inputs: [{ key: 'a', label: 'Numbers', value: '1,1,1,1,1', useArray: true }, { key: 't', label: 'Target', value: '3' }],
        code: [
            'let ways = new Map([[0, 1]]);   // sum -> how many ways',
            'for (const x of a) {',
            '  const next = new Map();',
            '  for (const [sum, w] of ways) {',
            '    for (const s of [sum + x, sum - x]) {',
            '      next.set(s, (next.get(s) || 0) + w);',
            '    }',
            '  }',
            '  ways = next;',
            '}',
            'return ways.get(target) || 0;'
        ],
        run(v) {
            const a = ints(v.a, 'Numbers', 7, 1, 0, 20), t = int(v.t, 'Target', -999, 999);
            const f = film();
            let ways = new Map([[0, 1]]);
            const scene = i => {
                const keys = [...ways.keys()].sort((x, y) => x - y);
                return row('Numbers', a, { cls: j => (j === i ? 'now' : j < i ? 'seen' : ''), top: j => (j === i ? '🪄' : '') })
                    + row('Parallel universes (sum → ways)', keys.map(k => ways.get(k)), {
                        cls: j => (keys[j] === t ? 'gold' : 'help'), top: j => (keys[j] === t ? '🎯' : ''), sub: j => 'sum ' + keys[j]
                    });
            };
            f.add(scene(-1), 'Before any spell there is exactly 1 universe, where the sum is 0.', 0);
            a.forEach((x, i) => {
                const next = new Map();
                for (const [s, w] of ways) for (const u of [s + x, s - x]) next.set(u, (next.get(u) || 0) + w);
                ways = next;
                f.add(scene(i), `ZAP! ⚡ Every universe splits: +${x} and −${x}. Twins that land on the same sum merge and add their counts.`, [1, 3, 4, 5], i % 2 ? 'yuck' : 'yay');
            });
            const res = ways.get(t) || 0;
            f.add(scene(-1), res ? `🎉 ${res} spell(s) hit ${t}!` : `No universe reaches ${t}. The wizard cries into his hat. 😭`, 10, res ? 'party' : 'yuck');
            return f.done(res);
        },
        insight: 'Do not explore 2ⁿ spell lists. Many reach the same sum, so store sum → count and merge them.',
        complexity: 'Time O(n · S) · Space O(S), where S is the number of different sums',
        traps: 'A 0 in the array doubles the count (+0 and −0 are different choices).',
        ask: 'Follow-up: turn it into knapsack: count subsets with sum (total + target) / 2.',
        quiz: { q: 'With numbers 0 and target 0, how many ways?', options: ['1', '2', '0'], answer: 1 }
    });

    // ============================================================
    lessons.push({
        button: 'wordBreakBtn', hero: '🦜', lc: 139,
        title: 'Polly the Parrot Chops the Gibberish',
        story: 'Polly hears one long squawk and must chop it into real dictionary words. A cut is only allowed if everything BEFORE it was already chopped properly.',
        inputs: [{ key: 's', label: 'Squawk', value: 'applepenapple' }, { key: 'd', label: 'Dictionary', value: 'apple,pen' }],
        code: [
            'const ok = new Array(s.length + 1).fill(false);',
            'ok[0] = true;                 // empty text is fine',
            'for (let end = 1; end <= s.length; end++) {',
            '  for (let cut = 0; cut < end; cut++) {',
            '    if (ok[cut] && dict.has(s.slice(cut, end))) {',
            '      ok[end] = true;',
            '      break;',
            '    }',
            '  }',
            '}',
            'return ok[s.length];'
        ],
        run(v) {
            const s = String(v.s).trim().toLowerCase();
            const words = String(v.d).toLowerCase().split(/[,\s]+/).filter(Boolean);
            if (!/^[a-z]{1,16}$/.test(s)) fail('Squawk: 1 to 16 letters.');
            if (!words.length || words.length > 12) fail('Dictionary: 1 to 12 words.');
            const dict = new Set(words);
            const f = film();
            const ok = new Array(s.length + 1).fill(false);
            ok[0] = true;
            const scene = (cut, end) => row('Squawk', s.split(''), {
                cls: j => (end && j >= cut && j < end ? 'now' : ok[j + 1] ? 'good' : ''),
                top: j => (end && j === end - 1 ? '🦜' : ok[j + 1] ? '✂️' : ''), sub: j => j + 1
            }) + `<div class="fl-words">${words.map(w => `<span class="${end && s.slice(cut, end) === w ? 'hit' : ''}">${esc(w)}</span>`).join('')}</div>`;
            f.add(scene(0, 0), 'ok[0] = true: saying nothing is always correct. Even for a parrot. 🤐', 1);
            for (let end = 1; end <= s.length; end++) {
                for (let cut = end - 1; cut >= 0; cut--) {
                    if (ok[cut] && dict.has(s.slice(cut, end))) {
                        ok[end] = true;
                        f.add(scene(cut, end), `SQUAWK! "${s.slice(cut, end)}" is a word and everything before it was fine. ✂️ Cut after letter ${end}!`, [4, 5, 6], 'yay');
                        break;
                    }
                }
                if (!ok[end]) f.add(scene(0, end), `"${s.slice(0, end)}" has no good cut at the end yet. Polly keeps reading… 🤔`, [2, 3]);
            }
            const res = ok[s.length];
            f.add(scene(0, 0), res ? '🎉 Polly chopped the whole squawk into real words. Cracker time!' : '🙈 Cannot be chopped. Polly blames the dictionary.', 10, res ? 'party' : 'yuck');
            return f.done(res);
        },
        insight: 'ok[end] is true if some earlier true cut is followed by a dictionary word. The visualization shows the longest jumps being tried last.',
        complexity: 'Time O(n²) checks (O(n³) counting slicing) · Space O(n)',
        traps: 'Greedy "longest word first" fails: "cars" with [car, ca, rs] needs ca + rs.',
        ask: 'Follow-up: "Return all the sentences" (LeetCode 140): DFS with memo.',
        quiz: { q: 'ok[i] means…', options: ['letter i is a word', 'the first i letters can be fully split', 'there are i words'], answer: 1 }
    });

    // ============================================================
    lessons.push({
        button: 'maxRectangleBtn', from: { k: 'maxRectangleSum' }, hero: '🛗', lc: 363,
        title: 'The Grumpy Elevator With a Weight Limit',
        story: 'Pick neighbouring passengers. Their total weight must be as BIG as possible but never above K, or the elevator screams. (This is the 1-D heart of LeetCode 363.)',
        inputs: [{ key: 'a', label: 'Weights', value: '2,-1,4,3,-2', useArray: true }, { key: 'k', label: 'Limit K', value: '6' }],
        code: [
            'const seen = [0];          // sorted prefix sums',
            'let prefix = 0, best = -Infinity;',
            'for (const x of a) {',
            '  prefix += x;',
            '  const i = lowerBound(seen, prefix - k);',
            '  if (i < seen.length)',
            '    best = Math.max(best, prefix - seen[i]);',
            '  seen.splice(lowerBound(seen, prefix), 0, prefix);',
            '}',
            'return best;'
        ],
        run(v) {
            const a = ints(v.a, 'Weights', 10), k = int(v.k, 'Limit K', -999, 999);
            const f = film();
            const seen = [0];
            let prefix = 0, best = -Infinity;
            const scene = (i, pick) => row('Passengers', a, { cls: j => (j === i ? 'now' : j < i ? 'seen' : ''), top: j => (j === i ? '🛗' : '') })
                + row('Old prefix sums (sorted)', seen, { cls: j => (j === pick ? 'gold' : 'help'), top: j => (j === pick ? '✂️' : '') })
                + meters([['prefix', prefix], ['need old sum ≥', prefix - k], ['best ≤ ' + k, best === -Infinity ? '—' : best, 'gold']]);
            f.add(scene(-1, -1), 'Trick: a group’s weight = prefix now − some older prefix. Start with an old prefix of 0.', [0, 1]);
            a.forEach((x, i) => {
                prefix += x;
                f.add(scene(i, -1), `In hops ${x}. Running total ${prefix}. To stay ≤ ${k}, cut off an old prefix that is at least ${prefix - k}.`, [3, 4]);
                const j = seen.findIndex(p => p >= prefix - k);
                if (j >= 0) {
                    const got = prefix - seen[j];
                    best = Math.max(best, got);
                    f.add(scene(i, j), `Smallest such old sum is ${seen[j]}: group weighs ${prefix} − ${seen[j]} = ${got}. ${got === k ? 'EXACTLY full! 🤩' : '👌'}`, [5, 6], 'yay');
                } else {
                    f.add(scene(i, -1), '🚨 BEEEP! Every possible group ending here is too heavy.', 5, 'yuck');
                }
                seen.push(prefix);
                seen.sort((p, q) => p - q);
                f.add(scene(i, -1), `Remember ${prefix} for the future, in sorted order.`, 7);
            });
            const res = best === -Infinity ? null : best;
            f.add(scene(-1, -1), res === null ? `No group fits under ${k}. Take the stairs! 🚶` : `🎉 Heaviest allowed group weighs ${res}.`, 9, res === null ? 'yuck' : 'party');
            return f.done(res);
        },
        insight: 'Want prefix − old ≤ k as large as possible? Take the SMALLEST old ≥ prefix − k. A sorted list plus binary search does it.',
        complexity: 'Binary search O(log n) per step. A JS array insert is O(n); a balanced tree gives O(n log n) total.',
        traps: 'Sliding window does NOT work when there are negative numbers. Do not forget the starting prefix 0.',
        ask: 'Follow-up (363): fix two rows of a matrix, squash columns into an array, then run this.',
        quiz: { q: 'Why not a sliding window?', options: ['Negative numbers break it', 'K is too large', 'Arrays are unsorted'], answer: 0 }
    });

    // ---------- median helpers ----------
    const median = s => (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2);

    // ============================================================
    lessons.push({
        button: 'findMedianStreamBtn', hero: '⚖️', lc: 295,
        title: 'The Seesaw of Tiny Team vs Giant Team',
        story: 'Kids arrive one by one. The small half sits on the left, the big half on the right, and the seesaw must stay balanced. Then the median is right at the middle!',
        inputs: [{ key: 'a', label: 'Arriving numbers', value: '5,15,1,3,8,7', useArray: true }],
        code: [
            '// low = max-heap, high = min-heap',
            'addNum(x) {',
            '  low.push(x);',
            '  high.push(low.pop());  // promote biggest',
            '  if (high.size() > low.size())',
            '    low.push(high.pop());  // rebalance',
            '}',
            'findMedian() {',
            '  return low.size() > high.size()',
            '    ? low.peek() : (low.peek() + high.peek()) / 2;',
            '}'
        ],
        run(v) {
            const a = ints(v.a, 'Arriving numbers', 10);
            const f = film();
            const low = [], high = [], out = [];
            const num = (p, q) => p - q;
            const scene = i => row('Arriving', a, { cls: j => (j === i ? 'now' : j < i ? 'seen' : ''), top: j => (j === i ? '🚸' : '') })
                + `<div class="fl-seesaw" style="transform:rotate(${Math.max(-5, Math.min(5, (high.length - low.length) * 4))}deg)">`
                + row('🐜 Small half (top = biggest)', low, { cls: j => (j === low.length - 1 ? 'gold' : 'help'), top: j => (j === low.length - 1 ? '👑' : ''), sub: () => '' })
                + row('🦣 Big half (top = smallest)', high, { cls: j => (j === 0 ? 'gold' : 'good'), top: j => (j === 0 ? '👑' : ''), sub: () => '' })
                + '</div>' + meters([['medians so far', out.join(', ') || '—', 'gold']]);
            f.add(scene(-1), 'Two teams, two captains 👑. We only ever need to peek at the captains.', 0);
            a.forEach((x, i) => {
                low.push(x); low.sort(num);
                f.add(scene(i), `${x} joins the small team first. No questions asked.`, 2);
                const up = low.pop(); high.push(up); high.sort(num);
                f.add(scene(i), `The small team’s biggest kid (${up}) gets promoted across. 🛫`, 3, 'yay');
                if (high.length > low.length) {
                    const down = high.shift(); low.push(down); low.sort(num);
                    f.add(scene(i), `WOBBLE! 😵 Big team is heavier, so its smallest kid (${down}) slides back.`, [4, 5], 'yuck');
                }
                const m = low.length > high.length ? low[low.length - 1] : (low[low.length - 1] + high[0]) / 2;
                out.push(m);
                f.add(scene(i), `Balanced! Median = ${m} 🎯`, [8, 9], 'yay');
            });
            f.add(scene(-1), `🎉 Medians after each arrival: ${out.join(', ')}`, 9, 'party');
            return f.done(out);
        },
        insight: 'You never need the whole list sorted, only the two middle values. Two heaps keep them on top.',
        complexity: 'addNum O(log n) · findMedian O(1) · Space O(n)',
        traps: 'JavaScript has no built-in heap: ask the interviewer whether you may assume one. The animation shows heaps as sorted rows.',
        ask: 'Follow-up: "All numbers are 0–100?" Use a count array of size 101.',
        quiz: { q: 'Which structure holds the small half?', options: ['Min-heap', 'Max-heap', 'Stack'], answer: 1 }
    });

    // ============================================================
    lessons.push({
        button: 'slidingWindowMedianBtn', hero: '🕶️', lc: 480,
        title: 'Bouncer Bruno’s K-Seat Night Club',
        story: 'The club has exactly K seats. A new guest enters, the oldest guest is kicked out, and Bruno keeps everyone seated by height to announce the middle one.',
        inputs: [{ key: 'a', label: 'Guest queue', value: '1,3,-1,-3,5,3,6,7', useArray: true }, { key: 'k', label: 'Seats K', value: '3' }],
        code: [
            'const win = [], out = [];     // win stays sorted',
            'for (let i = 0; i < a.length; i++) {',
            '  if (i >= k)',
            '    win.splice(lowerBound(win, a[i - k]), 1);',
            '  win.splice(lowerBound(win, a[i]), 0, a[i]);',
            '  if (i >= k - 1)',
            '    out.push((win[(k-1) >> 1] + win[k >> 1]) / 2);',
            '}',
            'return out;'
        ],
        run(v) {
            const a = ints(v.a, 'Guest queue', 10), k = int(v.k, 'Seats K', 1, a.length);
            const f = film();
            const win = [], out = [];
            const scene = i => row('Queue', a, {
                cls: j => (j === i ? 'now' : j > i - k && j < i ? 'good' : j <= i - k ? 'dim' : ''),
                top: j => (j === i ? '🕶️' : '')
            }) + row(`Club, sorted (${k} seats)`, win, {
                cls: j => (win.length === k && (j === (k - 1) >> 1 || j === k >> 1) ? 'gold' : 'help'),
                top: j => (win.length === k && (j === (k - 1) >> 1 || j === k >> 1) ? '⭐' : ''), sub: () => ''
            }) + meters([['medians', out.join(', ') || '—', 'gold']]);
            f.add(scene(-1), 'The club is empty. Bruno cracks his knuckles. 💪', 0);
            a.forEach((x, i) => {
                if (i >= k) {
                    const old = a[i - k];
                    win.splice(win.indexOf(old), 1);
                    f.add(scene(i), `"Your time is up, ${old}!" 👢 Out the door.`, [2, 3], 'yuck');
                }
                const at = win.findIndex(w => w >= x);
                win.splice(at < 0 ? win.length : at, 0, x);
                f.add(scene(i), `${x} squeezes into the right seat, keeping the order.`, 4, 'yay');
                if (i >= k - 1) {
                    out.push(median(win));
                    f.add(scene(i), `🎤 "Tonight’s median is ${out[out.length - 1]}!"`, [5, 6]);
                }
            });
            f.add(scene(a.length), `🎉 Medians of every window: ${out.join(', ')}`, 8, 'party');
            return f.done(out);
        },
        insight: 'Keep the window sorted: remove the leaver and insert the newcomer by binary search, then read the middle.',
        complexity: 'This version O(n·k). Optimal: two heaps with lazy deletion, O(n log k).',
        traps: 'Even K needs the average of two middles. Sorting the window from scratch each time costs O(n·k log k).',
        ask: 'Say the simple solution first, then offer the two-heap upgrade.',
        quiz: { q: 'n numbers and window k give how many medians?', options: ['n', 'n − k', 'n − k + 1'], answer: 2 }
    });

    // ============================================================
    const cacheDefaults = 'put 1 A; put 2 B; get 1; put 3 C; get 2; put 4 D; get 1; get 3; get 4';

    lessons.push({
        button: 'lruCacheBtn', hero: '🧊', lc: 146,
        title: 'The Tiny Fridge of Forgotten Leftovers',
        story: 'The fridge has few shelves. Whatever you touched LEAST RECENTLY has grown fur, so it gets thrown out when new food arrives.',
        inputs: [{ key: 'c', label: 'Shelves', value: '2' }, { key: 'o', label: 'Operations', value: cacheDefaults }],
        code: [
            'get(key) {',
            '  if (!map.has(key)) return -1;',
            '  const v = map.get(key);',
            '  map.delete(key); map.set(key, v);   // now freshest',
            '  return v;',
            '}',
            'put(key, value) {',
            '  map.delete(key);',
            '  map.set(key, value);',
            '  if (map.size > capacity)',
            '    map.delete(map.keys().next().value); // oldest',
            '}'
        ],
        run(v) {
            const cap = int(v.c, 'Shelves', 1, 5), ops = cacheOps(v.o);
            const f = film();
            const map = new Map(), out = [];
            const scene = (i, key) => {
                const keys = [...map.keys()];
                return row('Operations', ops.map(o => (o.put ? `put ${o.k} ${o.v}` : `get ${o.k}`)), { cls: j => (j === i ? 'now' : j < i ? 'seen' : ''), sub: () => '' })
                    + row('Fridge: 🤮 oldest ← → freshest 😍', keys.map(k => `${k}:${map.get(k)}`), {
                        cls: j => (keys[j] === key ? 'gold' : 'help'), top: j => (j === 0 ? '🕸️' : j === keys.length - 1 ? '✨' : ''), sub: () => ''
                    }) + meters([['get answers', out.join(', ') || '—', 'gold']]);
            };
            f.add(scene(-1), `An empty fridge with ${cap} shelf/shelves.`, []);
            ops.forEach((o, i) => {
                if (o.put) {
                    map.delete(o.k); map.set(o.k, o.v);
                    f.add(scene(i, o.k), `Stash ${o.k}:${o.v} at the FRESH end. 🥡`, [6, 7, 8], 'yay');
                    if (map.size > cap) {
                        const old = map.keys().next().value;
                        f.add(scene(i, old), `Too full! ${old} is the mouldiest…`, 9, 'yuck');
                        map.delete(old);
                        f.add(scene(i), `YEET! 🗑️ ${old} flies into the bin.`, 10, 'yuck');
                    }
                } else if (map.has(o.k)) {
                    const val = map.get(o.k);
                    map.delete(o.k); map.set(o.k, val);
                    out.push(val);
                    f.add(scene(i, o.k), `Found ${o.k}! Sniffed it, so it counts as fresh again and moves to the end. 👃`, [2, 3, 4], 'yay');
                } else {
                    out.push(-1);
                    f.add(scene(i), `${o.k}? Not here. Return −1. 😢`, 1, 'yuck');
                }
            });
            f.add(scene(-1), `🎉 Fridge night over. get answers: ${out.join(', ') || 'none'}`, [], 'party');
            return f.done(out);
        },
        insight: 'Hash map for O(1) lookup, ordered list for recency. A JS Map keeps insertion order, so delete + set moves a key to the end.',
        complexity: 'get and put O(1) · Space O(capacity)',
        traps: 'Interviewers often ban the Map-order shortcut: be ready to write a doubly linked list plus hash map. get also refreshes recency.',
        ask: 'Follow-up: thread safety, or expiry times for entries.',
        quiz: { q: 'Which operations make a key "fresh"?', options: ['Only put', 'Only get', 'Both get and put'], answer: 2 }
    });

    // ============================================================
    lessons.push({
        button: 'lfuCacheBtn', from: { c: 'lfuCapacityInput' }, hero: '🏆', lc: 460,
        title: 'The Brutal Popularity Contest',
        story: 'The club can only hold a few members. The LEAST popular one gets voted off. In a tie, whoever has been ignored the longest goes.',
        inputs: [{ key: 'c', label: 'Seats', value: '2' }, { key: 'o', label: 'Operations', value: 'put 1 A; put 2 B; get 1; put 3 C; get 2; get 3; put 4 D; get 1; get 3; get 4' }],
        code: [
            '// val: key->value, freq: key->uses',
            '// group: uses->keys (oldest first), min = lowest uses',
            'touch(k) {  move k from group[f] to group[f+1];',
            '  if (group[f] is empty && min === f) min++; }',
            'get(k) { if (!val.has(k)) return -1;',
            '  touch(k); return val.get(k); }',
            'put(k, v) {',
            '  if (val.has(k)) { val.set(k, v); touch(k); return; }',
            '  if (val.size === capacity)',
            '    evict oldest key of group[min];',
            '  val.set(k, v); freq.set(k, 1); group[1].add(k); min = 1;',
            '}'
        ],
        run(v) {
            const cap = int(v.c, 'Seats', 1, 5), ops = cacheOps(v.o);
            const f = film();
            const val = new Map(), freq = new Map(), group = {}, out = [];
            let min = 0;
            const join = (k, n) => (group[n] = group[n] || new Set()).add(k);
            const touch = k => {
                const n = freq.get(k);
                group[n].delete(k); freq.set(k, n + 1); join(k, n + 1);
                if (min === n && !group[n].size) min++;
            };
            const scene = (i, key) => {
                const levels = Object.keys(group).map(Number).filter(n => group[n].size).sort((x, y) => x - y);
                return row('Operations', ops.map(o => (o.put ? `put ${o.k} ${o.v}` : `get ${o.k}`)), { cls: j => (j === i ? 'now' : j < i ? 'seen' : ''), sub: () => '' })
                    + (levels.length ? levels.map(n => {
                        const keys = [...group[n]];
                        return row(`Popularity ${n} ${'⭐'.repeat(Math.min(n, 5))}`, keys.map(k => `${k}:${val.get(k)}`), {
                            cls: j => (keys[j] === key ? 'gold' : n === min ? 'bad' : 'help'), top: j => (n === min && j === 0 ? '🎯' : ''), sub: () => ''
                        });
                    }).join('') : row('Club', [])) + meters([['min popularity', min || '—'], ['get answers', out.join(', ') || '—', 'gold']]);
            };
            f.add(scene(-1), `Doors open. ${cap} seat(s). The 🎯 marks who is in danger.`, [0, 1]);
            ops.forEach((o, i) => {
                if (val.has(o.k)) {
                    if (o.put) val.set(o.k, o.v); else out.push(val.get(o.k));
                    touch(o.k);
                    f.add(scene(i, o.k), `${o.k} gets attention and climbs a popularity level! 📈`, o.put ? [7, 2] : [4, 5, 2], 'yay');
                } else if (!o.put) {
                    out.push(-1);
                    f.add(scene(i), `Who is ${o.k}? Never heard of them. −1 🙄`, 4, 'yuck');
                } else {
                    if (val.size === cap) {
                        const loser = group[min].values().next().value;
                        f.add(scene(i, loser), `Club is full. ${loser} is the least popular (and oldest in the tie)…`, [8, 9], 'yuck');
                        group[min].delete(loser); val.delete(loser); freq.delete(loser);
                        f.add(scene(i), `VOTED OFF THE ISLAND! 🏝️ Bye ${loser}.`, 9, 'yuck');
                    }
                    val.set(o.k, o.v); freq.set(o.k, 1); join(o.k, 1); min = 1;
                    f.add(scene(i, o.k), `Newbie ${o.k} joins at popularity 1, so min resets to 1.`, 10, 'yay');
                }
            });
            f.add(scene(-1), `🎉 Contest over. get answers: ${out.join(', ') || 'none'}`, [], 'party');
            return f.done(out);
        },
        insight: 'Group keys by use count and remember the minimum count. Then eviction never needs a search.',
        complexity: 'get and put O(1) · Space O(capacity)',
        traps: 'Ties are broken by least recently used. A new key ALWAYS resets min to 1. put on an existing key also counts as a use.',
        ask: 'Interviewers want you to compare LRU and LFU: recency versus frequency.',
        quiz: { q: 'After inserting a brand-new key, min becomes…', options: ['0', '1', 'unchanged'], answer: 1 }
    });

    window.FunLessons = { lessons, esc };
})();
