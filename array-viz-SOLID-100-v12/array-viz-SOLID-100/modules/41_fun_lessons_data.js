// ================================================================
// MODULE: FUN LESSONS (content)
// One interview lesson per LeetCode Problem-IV topic, pitched at B.Tech
// students. Each run() executes the real algorithm and records a frame
// for every step, so any input the learner types animates genuinely.
// The player that draws these frames is 42_fun_lessons_player.js
// ================================================================
(function () {
    const esc = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    // ---------- input readers (throw a friendly message) ----------
    function fail(msg) { throw new Error(msg); }

    function ints(text, name, max = 10, min = 1, lo = -999, hi = 999) {
        const parts = String(text).split(/[,\s]+/).filter(Boolean);
        const nums = parts.map(Number);
        if (parts.length < min || parts.length > max) fail(`${name}: enter ${min} to ${max} numbers.`);
        if (nums.some(n => !Number.isInteger(n) || n < lo || n > hi)) fail(`${name}: whole numbers from ${lo} to ${hi} only.`);
        return nums;
    }
    const int = (text, name, lo, hi) => ints(text, name, 1, 1, lo, hi)[0];

    function cacheOps(text) {
        const ops = String(text).split(/[;\n]+/).map(s => s.trim()).filter(Boolean).map(s => {
            const m = s.match(/^(?:(put)\s+(\w{1,4})\s+(\w{1,4})|(get)\s+(\w{1,4}))$/i);
            if (!m) fail(`Cannot parse "${s}". Format: put 1 A; get 1`);
            return m[1] ? { put: true, k: m[2], v: m[3] } : { put: false, k: m[5] };
        });
        if (!ops.length || ops.length > 14) fail('Enter 1 to 14 operations.');
        return ops;
    }

    // ---------- scene builders ----------
    // items: values; o.cls(i) -> css classes, o.top(i) -> marker, o.sub(i) -> caption
    const row = (label, items, o = {}) => `
        <div class="fl-line"><div class="fl-label">${esc(label)}</div><div class="fl-boxes">${
            items.length ? items.map((v, i) => `
            <div class="fl-cell">
                <span class="fl-top">${o.top ? o.top(i) || '' : ''}</span>
                <span class="fl-box ${o.cls ? o.cls(i) || '' : ''}">${esc(v)}</span>
                <span class="fl-sub">${esc(o.sub ? o.sub(i) : i)}</span>
            </div>`).join('') : '<span class="fl-empty">(empty)</span>'
        }</div></div>`;

    const meters = list => `<div class="fl-meters">${list.map(([k, v, cls]) =>
        `<div class="fl-meter ${cls || ''}"><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}</div>`;

    // Collects frames: say = mascot's line, math = the computation, line = code line(s)
    function film() {
        const frames = [];
        // detail = the full worked calculation for the step log (defaults to math)
        const add = (scene, say, math, line, mood, detail) => frames.push({ scene, say, math, detail: detail || math, line: [].concat(line ?? []), mood: mood || '' });
        return { frames, add, done: answer => ({ frames, answer }) };
    }

    const lessons = [];
    const list = a => `[${a.join(', ')}]`;
    const neg = n => (n < 0 ? `(${n})` : `${n}`);
    const ch = (t, h, v) => ({ t, h, v });

    // ============================================================
    lessons.push({
        button: 'maxSubarrayOneDeletionBtn', lc: 1186, hero: '🧑‍🎓', colors: ['#052e16', '#166534'],
        title: 'Maximum Subarray Sum with One Deletion', mascot: 'CGPA Charlie',
        story: 'Weekly performance scores, some negative. Choose one contiguous stretch to show the recruiter, and you may erase at most ONE bad week inside it.',
        inputs: [{ key: 'a', label: 'Weekly scores', value: '1,-2,4,3,-9,5', useArray: true }],
        cards: [
            ['💡 Intuition', 'Kadane, but with <b>two lives</b>: a run that has not deleted anything, and a run that already has.'],
            ['🧮 Recurrence', '<code>keep = max(keep + x, x)</code><br><code>used = max(used + x, keep<sub>prev</sub>)</code><br>Deleting <code>x</code> means taking the previous <code>keep</code>.'],
            ['⏱ Complexity', '<b>O(n)</b> time, <b>O(1)</b> space.<br>Brute force (every subarray, every deletion) is O(n³).']
        ],
        code: [
            'def maximumSum(a):',
            '    keep = best = a[0]',
            "    used = float('-inf')",
            '    for x in a[1:]:',
            '        used = max(used + x, keep)',
            '        keep = max(keep + x, x)',
            '        best = max(best, keep, used)',
            '    return best'
        ],
        predict: { q: 'what is the best sum?', of: a => a },
        challenges: [
            ch('Warm-up', 'One bad week', { a: '1,-2,0,3' }), ch('No deletion', 'Do you even need it?', { a: '2,3,4' }),
            ch('All red 🔻', 'Cannot delete everything', { a: '-5,-1,-7' }), ch('Two villains', 'Only one can go', { a: '8,-6,-6,8' }),
            ch('Boss fight', 'Spot the right one', { a: '5,-4,6,-3,-8,9' })
        ],
        run(v) {
            const a = ints(v.a, 'Weekly scores', 10);
            const f = film();
            let keep = a[0], used = -Infinity, best = a[0];
            const show = n => (n === -Infinity ? '−∞' : n);
            const scene = i => row('a[ ]', a, {
                cls: j => (j === i ? 'now ' : j < i ? 'seen ' : '') + (a[j] < 0 ? 'bad' : ''),
                top: j => (j === i ? '👇' : '')
            }) + meters([['keep (nothing deleted)', keep, 'blue'], ['used (1 deleted)', show(used), 'pink'], ['best', best, 'gold']]);
            f.add(scene(0), `Week 1 is compulsory: the subarray cannot be empty. So <b>used</b> is impossible for now.`, `keep = best = ${a[0]},  used = −∞`, [1, 2], '', `keep = a[0] = ${a[0]}\nbest = a[0] = ${a[0]}\nused = −∞ (nothing deleted yet is impossible)`);
            for (let i = 1; i < a.length; i++) {
                const x = a[i], oldKeep = keep, extend = used + x;
                used = Math.max(extend, oldKeep);
                f.add(scene(i), used === oldKeep
                    ? `Ctrl+Z on <b>${x}</b>! 🧽 Erasing this week is the best use of my one deletion.`
                    : `Deletion already spent earlier, so week <b>${x}</b> has to stay on the record.`,
                    `used = max(used + x, keep) = max(${show(extend)}, ${oldKeep}) = ${used}`, 4, x < 0 ? 'sad' : '',
                    `i = ${i}, x = a[${i}] = ${x}\nused + x = ${show(extend === -Infinity ? -Infinity : extend - x)} + ${neg(x)} = ${show(extend)}\nused = max(${show(extend)}, keep = ${oldKeep}) = ${used}`);
                keep = Math.max(oldKeep + x, x);
                f.add(scene(i), oldKeep + x < x
                    ? `My history is pure baggage. <b>Fresh start</b> from ${x}, like a new semester. 🎒`
                    : `Carry the streak forward without deleting anything.`,
                    `keep = max(keep + x, x) = max(${oldKeep + x}, ${x}) = ${keep}`, 5, '',
                    `keep + x = ${oldKeep} + ${neg(x)} = ${oldKeep + x}\nkeep = max(${oldKeep + x}, x = ${x}) = ${keep}`);
                const old = best;
                best = Math.max(best, keep, used);
                f.add(scene(i), best > old ? `New personal best: <b>${best}</b>. Putting that on the résumé! 📄` : `Nothing beats ${best} yet.`,
                    `best = max(${old}, ${keep}, ${used}) = ${best}`, 6, best > old ? 'happy' : '');
            }
            f.add(scene(a.length), `Placement-ready: the answer is <b>${best}</b>. 🎓`, `return ${best}`, 7, 'party');
            return f.done(best);
        }
    });

    // ============================================================
    lessons.push({
        button: 'maxPairChainBtn', lc: 646, hero: '🧑‍💼', colors: ['#082f49', '#0e7490'],
        title: 'Maximum Length of Pair Chain', mascot: 'Placement Coordinator Priya',
        story: 'Placement day: each [start, end] is an interview slot. You can attend the next one only if it starts strictly AFTER the last one ended. Attend as many as possible.',
        inputs: [{ key: 'p', label: 'Slots [a,b]', value: '[1,2] [2,3] [3,4] [7,9] [5,6]' }],
        cards: [
            ['💡 Intuition', 'Always take the slot that <b>frees you earliest</b>. It leaves the most room for the future.'],
            ['🧮 Greedy proof', 'Exchange argument: swapping any first choice for the earliest-ending one never reduces the count. So greedy is optimal.'],
            ['⏱ Complexity', '<b>O(n log n)</b> for the sort, O(1) extra.<br>The DP version is O(n²): mention it, then improve.']
        ],
        code: [
            'def findLongestChain(pairs):',
            '    pairs.sort(key=lambda p: p[1])',
            "    end, count = float('-inf'), 0",
            '    for a, b in pairs:',
            '        if a > end:',
            '            count += 1',
            '            end = b',
            '    return count'
        ],
        predict: { q: 'how many slots can you attend?', of: a => a },
        challenges: [
            ch('Warm-up', 'Touching ends', { p: '[1,2] [2,3] [3,4]' }), ch('The hog 🐘', 'One slot blocks all', { p: '[1,10] [2,3] [4,5]' }),
            ch('Free day', 'No clashes', { p: '[1,2] [7,8] [4,5]' }), ch('Negative time', 'Sorting still works', { p: '[-9,-5] [-6,0] [-4,2] [1,3]' }),
            ch('Boss fight', 'Heavy overlap', { p: '[1,4] [2,3] [3,6] [5,7] [8,9] [4,8]' })
        ],
        run(v) {
            const found = [...String(v.p).matchAll(/\[\s*(-?\d{1,3})\s*,\s*(-?\d{1,3})\s*\]/g)].map(m => [+m[1], +m[2]]);
            if (!found.length || found.length > 8 || String(v.p).replace(/\[[^\]]*\]/g, '').replace(/[,\s]/g, '')) fail('Enter 1 to 8 slots like: [1,2] [3,4]');
            if (found.some(([a, b]) => a >= b)) fail('Every slot needs a < b.');
            const f = film();
            const p = [...found];
            const state = [];
            let end = -Infinity, count = 0;
            const scene = i => row('slots', p.map(x => `${x[0]}→${x[1]}`), {
                cls: j => (state[j] || '') + (j === i ? ' now' : ''),
                top: j => (j === i ? '👇' : state[j] === 'good' ? '✅' : state[j] === 'bad' ? '🚫' : '')
            }) + meters([['free after', end === -Infinity ? '−∞' : end, 'blue'], ['attended', count, 'gold']]);
            f.add(scene(-1), 'The HR mails arrived in random order. Classic. 📬', `${p.length} slots, unsorted`, 0, '', `pairs = ${p.map(list).join(' ')}`);
            p.sort((x, y) => x[1] - y[1]);
            f.add(scene(-1), 'Sort by <b>END</b> time, not start. Whoever finishes first frees you first!', 'sort(key = end)', 1, 'happy', `ends: ${p.map(x => x[1]).join(' ≤ ')}\nsorted = ${p.map(list).join(' ')}\nend = −∞, count = 0`);
            p.forEach(([a, b], i) => {
                const was = end === -Infinity ? '−∞' : end;
                f.add(scene(i), `Next slot: ${a} to ${b}. Am I free by then?`, `is ${a} > ${was} ?`, [3, 4], 'think', `pair ${i + 1}: a = ${a}, b = ${b}\ncheck a > end : ${a} > ${was} → ${a > end ? 'True' : 'False'}`);
                if (a > end) {
                    count++; end = b; state[i] = 'good';
                    f.add(scene(i), `Attending! 🤝 I am now busy until <b>${b}</b>.`, `count = ${count},  end = ${b}`, [5, 6], 'happy', `count = ${count - 1} + 1 = ${count}\nend = b = ${b}`);
                } else {
                    state[i] = 'bad';
                    f.add(scene(i), `Clash! I am still in the previous interview. Skip it, no regrets.`, `${a} ≤ ${end} → skip`, 4, 'sad', `${a} > ${end} is False\ncount stays ${count}, end stays ${end}`);
                }
            });
            f.add(scene(-1), `<b>${count}</b> interview(s) in one day. Offer letters loading… 💼`, `return ${count}`, 7, 'party');
            return f.done(count);
        }
    });

    // ============================================================
    lessons.push({
        button: 'gridPathsBtn', lc: 62, hero: '🤖', colors: ['#1c1917', '#b45309'],
        title: 'Grid Paths (Unique Paths)', mascot: 'Delivery Bot DP-42',
        story: 'A campus delivery bot goes from the canteen (top-left) to your hostel room (bottom-right), moving only RIGHT or DOWN. Count the different routes.',
        inputs: [{ key: 'm', label: 'Rows m', value: '3' }, { key: 'n', label: 'Columns n', value: '4' }],
        cards: [
            ['💡 Intuition', 'You enter a cell only from <b>above</b> or from the <b>left</b>. Add those two counts.'],
            ['🧮 Recurrence', '<code>dp[r][c] = dp[r-1][c] + dp[r][c-1]</code><br>One row is enough: <code>dp[c] += dp[c-1]</code>'],
            ['⏱ Complexity', '<b>O(m·n)</b> time, <b>O(n)</b> space.<br>Closed form: C(m+n−2, m−1).']
        ],
        code: [
            'def uniquePaths(m, n):',
            '    dp = [1] * n',
            '    for r in range(1, m):',
            '        for c in range(1, n):',
            '            dp[c] += dp[c - 1]',
            '    return dp[-1]'
        ],
        predict: { q: 'how many routes are there?', of: a => a },
        challenges: [
            ch('Warm-up', 'Tiny grid', { m: '2', n: '2' }), ch('Corridor', 'Only one row', { m: '1', n: '6' }),
            ch('Square 3×3', 'Think C(4,2)', { m: '3', n: '3' }), ch('Symmetry', 'Compare 3×5 with 5×3', { m: '5', n: '3' }),
            ch('Boss fight', 'Full 6×6', { m: '6', n: '6' })
        ],
        run(v) {
            const m = int(v.m, 'Rows', 1, 6), n = int(v.n, 'Columns', 1, 6);
            const f = film();
            const g = Array.from({ length: m }, () => new Array(n).fill(''));
            const scene = (r, c) => `<div class="fl-grid" style="grid-template-columns:repeat(${n},54px)">${g.map((line, i) => line.map((x, j) =>
                `<span class="fl-box ${i === r && j === c ? 'now' : i === r - 1 && j === c ? 'blue' : i === r && j === c - 1 ? 'pink' : x !== '' ? 'good' : ''}">${
                    i === r && j === c ? '🤖' : i === 0 && j === 0 ? '🍔' : i === m - 1 && j === n - 1 ? '🏠' : ''}<em>${x}</em></span>`).join('')).join('')}</div>`;
            for (let c = 0; c < n; c++) g[0][c] = 1;
            for (let r = 0; r < m; r++) g[r][0] = 1;
            f.add(scene(-1, -1), 'Base case: along the top row or left column there is no choice at all. Just drive straight.', `dp = ${list(g[0])}`, 1, '', `dp = [1] * ${n} = ${list(g[0])}`);
            for (let r = 1; r < m; r++) {
                for (let c = 1; c < n; c++) {
                    f.add(scene(r, c), 'How could I have arrived here? Only from <b style="color:#0e7490">above</b> or from the <b style="color:#be185d">left</b>.', `dp[${r}][${c}] = ?`, [2, 3], 'think', `r = ${r}, c = ${c}\nabove = dp[${r - 1}][${c}] = ${g[r - 1][c]}\nleft  = dp[${r}][${c - 1}] = ${g[r][c - 1]}`);
                    g[r][c] = g[r - 1][c] + g[r][c - 1];
                    f.add(scene(r, c), 'Beep! Add them. No route is counted twice because the last move differs.', `dp[${r}][${c}] = ${g[r - 1][c]} + ${g[r][c - 1]} = ${g[r][c]}`, 4, 'happy',
                        `dp[${c}] = dp[${c}] + dp[${c - 1}] = ${g[r - 1][c]} + ${g[r][c - 1]} = ${g[r][c]}\ndp = ${list(g[r].map((x, j) => (j <= c ? x : g[r - 1][j])))}`);
                }
            }
            f.add(scene(-1, -1), `Food delivered 🍔➡️🏠 by any of <b>${g[m - 1][n - 1]}</b> routes. Still cold, obviously.`, `return ${g[m - 1][n - 1]}`, 5, 'party');
            return f.done(g[m - 1][n - 1]);
        }
    });

    // ============================================================
    lessons.push({
        button: 'arithmeticSlicesBtn', lc: 413, hero: '🕵️', colors: ['#172554', '#4338ca'],
        title: 'Arithmetic Slices', mascot: 'Detective Delta',
        story: 'An arithmetic slice is a contiguous subarray of length ≥ 3 with a constant difference. The detective hunts for every one of them in a single pass.',
        inputs: [{ key: 'a', label: 'Array', value: '1,2,3,4,8,12,16', useArray: true }],
        cards: [
            ['💡 Intuition', 'Extending a streak by one element creates exactly <b>one more</b> new slice than the previous step.'],
            ['🧮 Recurrence', 'If <code>a[i]−a[i−1] == a[i−1]−a[i−2]</code><br>then <code>run = run + 1</code>, else <code>0</code>.<br>Answer = Σ run.'],
            ['⏱ Complexity', '<b>O(n)</b> time, <b>O(1)</b> space.<br>Checking all subarrays is O(n³).']
        ],
        code: [
            'def numberOfArithmeticSlices(a):',
            '    run = total = 0',
            '    for i in range(2, len(a)):',
            '        if a[i] - a[i-1] == a[i-1] - a[i-2]:',
            '            run += 1',
            '            total += run',
            '        else:',
            '            run = 0',
            '    return total'
        ],
        predict: { q: 'how many slices are hiding?', of: a => a },
        challenges: [
            ch('Warm-up', 'Classic four', { a: '1,2,3,4' }), ch('Flat line', 'Difference zero', { a: '7,7,7,7,7' }),
            ch('No clue', 'Nothing matches', { a: '1,2,4,7,11' }), ch('Downhill', 'Negative difference', { a: '10,8,6,4,2' }),
            ch('Boss fight', 'Two separate streaks', { a: '1,3,5,7,8,9,10' })
        ],
        run(v) {
            const a = ints(v.a, 'Array', 10);
            const f = film();
            let run = 0, total = 0;
            const scene = i => row('a[ ]  (number below = difference)', a, {
                cls: j => (i >= 2 && j >= i - Math.max(run + 1, 2) && j <= i ? (run ? 'good' : 'blue') : ''),
                top: j => (j === i ? '🔍' : ''),
                sub: j => (j ? (a[j] - a[j - 1] >= 0 ? '+' : '') + (a[j] - a[j - 1]) : '·')
            }) + meters([['run (new slices here)', run, 'blue'], ['total', total, 'gold']]);
            f.add(scene(-1), 'Evidence board ready. Only the <b>differences</b> matter, the values are decoys.', 'run = 0, total = 0', 1);
            for (let i = 2; i < a.length; i++) {
                const d1 = a[i - 1] - a[i - 2], d2 = a[i] - a[i - 1];
                if (d1 === d2) {
                    run++; total += run;
                    f.add(scene(i), `Same difference! The streak grows and <b>${run}</b> new slice(s) end right here. 🧲`, `${d2} == ${d1} → run = ${run}, total = ${total}`, [3, 4, 5], 'happy',
                        `i = ${i}\na[${i}] − a[${i - 1}] = ${a[i]} − ${neg(a[i - 1])} = ${d2}\na[${i - 1}] − a[${i - 2}] = ${a[i - 1]} − ${neg(a[i - 2])} = ${d1}\n${d2} == ${d1} → True\nrun = ${run - 1} + 1 = ${run}\ntotal = ${total - run} + ${run} = ${total}`);
                } else {
                    run = 0;
                    f.add(scene(i), 'The pattern broke. Streak gone, like attendance after mid-sems. 📉', `${d2} ≠ ${d1} → run = 0`, [6, 7], 'sad',
                        `i = ${i}\na[${i}] − a[${i - 1}] = ${a[i]} − ${neg(a[i - 1])} = ${d2}\na[${i - 1}] − a[${i - 2}] = ${a[i - 1]} − ${neg(a[i - 2])} = ${d1}\n${d2} == ${d1} → False\nrun = 0, total stays ${total}`);
                }
            }
            f.add(scene(-1), a.length < 3 ? 'Under 3 elements: no slice can exist. Case closed.' : `Case closed: <b>${total}</b> slice(s).`, `return ${total}`, 8, 'party');
            return f.done(total);
        }
    });

    // ============================================================
    lessons.push({
        button: 'partitionEqualSubsetSumBtn', lc: 416, hero: '🧾', colors: ['#3b0764', '#7e22ce'],
        title: 'Partition Equal Subset Sum', mascot: 'Hostel Treasurer Tarun',
        story: 'Two roommates refuse to pay unless the bills split into two groups with EXACTLY equal totals. Can it be done?',
        inputs: [{ key: 'a', label: 'Bills', value: '1,5,11,5', useArray: true }],
        cards: [
            ['💡 Intuition', 'Equal halves ⇔ some subset sums to <b>total / 2</b>. That is 0/1 knapsack in disguise.'],
            ['🧮 Recurrence', '<code>can[s] |= can[s − x]</code><br>Loop <code>s</code> <b>backwards</b> so each bill is used at most once.'],
            ['⏱ Complexity', '<b>O(n · S)</b> time, <b>O(S)</b> space, S = total/2.<br>Pseudo-polynomial: the problem is NP-complete.']
        ],
        code: [
            'def canPartition(a):',
            '    total = sum(a)',
            '    if total % 2: return False',
            '    half = total // 2',
            '    can = [True] + [False] * half',
            '    for x in a:',
            '        for s in range(half, x - 1, -1):',
            '            can[s] = can[s] or can[s - x]',
            '    return can[half]'
        ],
        predict: { q: 'can it be split? (true / false)', of: a => a, bool: true },
        challenges: [
            ch('Warm-up', 'A fair split', { a: '1,5,11,5' }), ch('Odd one', 'Check the total first', { a: '1,2,4' }),
            ch('Even but no', 'Even is not enough', { a: '2,2,10' }), ch('Lonely bill', 'Only one item', { a: '8' }),
            ch('Boss fight', 'Eight bills', { a: '3,9,7,5,11,2,8,5' })
        ],
        run(v) {
            const a = ints(v.a, 'Bills', 8, 1, 1, 20);
            const f = film();
            const sum = a.reduce((s, x) => s + x, 0), half = sum / 2;
            if (sum % 2) {
                f.add(row('bills', a) + meters([['total', sum, 'pink']]), `Total is <b>${sum}</b>, which is odd. No DP needed, only therapy. 🙅`, `${sum} % 2 = 1 → False`, [1, 2], 'sad', `total = ${a.join(' + ')} = ${sum}\n${sum} % 2 = 1 → return False`);
                return f.done(false);
            }
            if (half > 40) fail('Keep the total at 80 or less so the table fits.');
            const can = new Array(half + 1).fill(false);
            can[0] = true;
            const scene = (i, hit) => row('bills', a, { cls: j => (j === i ? 'now' : j < i ? 'seen' : ''), top: j => (j === i ? '👇' : '') })
                + row(`can[s]: reachable sums, target ${half}`, can.map((c, s) => s), {
                    cls: s => (hit && hit.includes(s) ? 'gold' : can[s] ? 'good' : 'dim'), top: s => (s === half ? '🎯' : ''), sub: s => (can[s] ? 'T' : 'F')
                });
            f.add(scene(-1), `Total ${sum}, so each side needs <b>${half}</b>. Sum 0 is always reachable: pay nothing (dream).`, 'can[0] = True', [3, 4], '', `total = ${a.join(' + ')} = ${sum}\nhalf = ${sum} // 2 = ${half}\ncan[0] = True, can[1..${half}] = False`);
            a.forEach((x, i) => {
                const fresh = [], work = [];
                const tf = b => (b ? 'T' : 'F');
                for (let s = half; s >= x; s--) {
                    const before = can[s], from = can[s - x];
                    work.push(`can[${s}] = can[${s}] or can[${s}−${x}=${s - x}] = ${tf(before)} or ${tf(from)} = ${tf(before || from)}`);
                    if (from && !before) { can[s] = true; fresh.push(s); }
                }
                f.add(scene(i, fresh), fresh.length
                    ? `Bill <b>₹${x}</b> unlocks new sums. Scanning right-to-left so I never pay it twice. 🔓`
                    : `Bill ₹${x} unlocks nothing new.`,
                    fresh.length ? `x = ${x} → newly reachable: ${[...fresh].reverse().join(', ')}` : `x = ${x} → no new sum`, [5, 6, 7], fresh.length ? 'happy' : 'think',
                    `x = a[${i}] = ${x}\n${work.join('\n') || `${x} > half = ${half}: the loop does not run`}`);
            });
            f.add(scene(-1), can[half] ? `Yes! A group totals <b>${half}</b>. Friendship saved. 🤝` : `No group totals ${half}. Someone is moving out. 🧳`,
                `return ${can[half] ? 'True' : 'False'}`, 8, can[half] ? 'party' : 'sad', `can[${half}] = ${can[half] ? 'True' : 'False'} → return it`);
            return f.done(can[half]);
        }
    });

    // ============================================================
    lessons.push({
        button: 'targetSumBtn', from: { t: 'targetSumInput' }, lc: 494, hero: '🧙', colors: ['#4c0519', '#be123c'],
        title: 'Target Sum', mascot: 'Operator-Overload Wizard',
        story: 'Put + or − in front of EVERY number. How many sign assignments evaluate to the target?',
        inputs: [{ key: 'a', label: 'Numbers', value: '1,1,1,1,1', useArray: true }, { key: 't', label: 'Target', value: '3' }],
        cards: [
            ['💡 Intuition', '2ⁿ expressions, but very few <b>distinct sums</b>. Merge the duplicates.'],
            ['🧮 State', '<code>ways[sum]</code> = number of prefixes that reach <code>sum</code>.<br>Each x sends it to <code>sum+x</code> and <code>sum−x</code>.'],
            ['⏱ Complexity', '<b>O(n · S)</b> vs O(2ⁿ) brute force.<br>Also reducible to subset-sum: (total+target)/2.']
        ],
        code: [
            'def findTargetSumWays(a, target):',
            '    ways = {0: 1}',
            '    for x in a:',
            '        nxt = defaultdict(int)',
            '        for s, w in ways.items():',
            '            nxt[s + x] += w',
            '            nxt[s - x] += w',
            '        ways = nxt',
            '    return ways.get(target, 0)'
        ],
        predict: { q: 'how many ways hit the target?', of: a => a },
        challenges: [
            ch('Warm-up', 'Five ones', { a: '1,1,1,1,1', t: '3' }), ch('Zero trap 0️⃣', '+0 and −0 both count', { a: '0,0,1', t: '1' }),
            ch('Parity', 'Can it ever be odd?', { a: '2,4,6', t: '3' }), ch('Balance', 'Target zero', { a: '1,2,3', t: '0' }),
            ch('Boss fight', 'Seven numbers', { a: '1,2,3,4,5,6,7', t: '0' })
        ],
        run(v) {
            const a = ints(v.a, 'Numbers', 7, 1, 0, 20), t = int(v.t, 'Target', -999, 999);
            const f = film();
            let ways = new Map([[0, 1]]);
            const scene = i => {
                const keys = [...ways.keys()].sort((x, y) => x - y);
                return row('numbers', a, { cls: j => (j === i ? 'now' : j < i ? 'seen' : ''), top: j => (j === i ? '🪄' : '') })
                    + row('ways[sum]  (sum shown below)', keys.map(k => ways.get(k)), {
                        cls: j => (keys[j] === t ? 'gold' : 'blue'), top: j => (keys[j] === t ? '🎯' : ''), sub: j => keys[j]
                    });
            };
            f.add(scene(-1), 'Before any operator there is exactly one empty expression, worth 0.', 'ways = {0: 1}', 1);
            a.forEach((x, i) => {
                const next = new Map(), work = [];
                for (const [s, w] of ways) {
                    for (const [u, sign] of [[s + x, '+'], [s - x, '−']]) {
                        const had = next.get(u) || 0;
                        next.set(u, had + w);
                        work.push(`${s} ${sign} ${x} = ${u} :  ways[${u}] = ${had} + ${w} = ${had + w}`);
                    }
                }
                ways = next;
                const table = [...ways.keys()].sort((p, q) => p - q).map(k => `${k}: ${ways.get(k)}`).join(', ');
                f.add(scene(i), `<b>+${x}</b> or <b>−${x}</b>? Why choose! Fork every state, then merge equal sums. 🌌`,
                    `x = ${x} → ways = {${table}}`, [4, 5, 6, 7], 'happy',
                    `x = a[${i}] = ${x}\n${work.join('\n')}\n${2 ** (i + 1)} expressions, ${ways.size} distinct sum(s)`);
            });
            const res = ways.get(t) || 0;
            f.add(scene(-1), res ? `<b>${res}</b> expression(s) compile to ${t}. ✨` : `Nothing reaches ${t}. Even the wizard gets "undefined". 🫠`, `return ${res}`, 8, res ? 'party' : 'sad', `ways.get(${t}, 0) = ${res}`);
            return f.done(res);
        }
    });

    // ============================================================
    lessons.push({
        button: 'wordBreakBtn', lc: 139, hero: '⌨️', colors: ['#042f2e', '#0f766e'],
        title: 'Word Break', mascot: 'Parser Pooja',
        story: 'Your spacebar died during a coding contest. Can the string still be split into words from the dictionary?',
        inputs: [{ key: 's', label: 'String', value: 'applepenapple' }, { key: 'd', label: 'Dictionary', value: 'apple,pen' }],
        cards: [
            ['💡 Intuition', 'A prefix is breakable if a <b>shorter breakable prefix</b> is followed by a dictionary word.'],
            ['🧮 Recurrence', '<code>ok[end] = any(ok[cut] and s[cut:end] in words)</code><br>Base: <code>ok[0] = True</code>'],
            ['⏱ Complexity', 'O(n²) checks (O(n³) with slicing), O(n) space.<br>Greedy longest-word-first is <b>wrong</b>.']
        ],
        code: [
            'def wordBreak(s, words):',
            '    words = set(words)',
            '    ok = [True] + [False] * len(s)',
            '    for end in range(1, len(s) + 1):',
            '        for cut in range(end):',
            '            if ok[cut] and s[cut:end] in words:',
            '                ok[end] = True',
            '                break',
            '    return ok[-1]'
        ],
        predict: { q: 'can it be split? (true / false)', of: a => a, bool: true },
        challenges: [
            ch('Warm-up', 'Reuse allowed', { s: 'applepenapple', d: 'apple,pen' }), ch('Greedy trap', 'Longest first fails', { s: 'cars', d: 'car,ca,rs' }),
            ch('So close', 'One letter left', { s: 'catsandog', d: 'cats,dog,sand,and,cat' }), ch('All a’s', 'Many ways', { s: 'aaaaaaa', d: 'aaaa,aaa' }),
            ch('Boss fight', 'CS vocabulary', { s: 'codedebugdeploy', d: 'code,de,bug,debug,deploy' })
        ],
        run(v) {
            const s = String(v.s).trim().toLowerCase();
            const words = String(v.d).toLowerCase().split(/[,\s]+/).filter(Boolean);
            if (!/^[a-z]{1,16}$/.test(s)) fail('String: 1 to 16 letters.');
            if (!words.length || words.length > 12) fail('Dictionary: 1 to 12 words.');
            const dict = new Set(words);
            const f = film();
            const ok = new Array(s.length + 1).fill(false);
            ok[0] = true;
            const scene = (cut, end) => row('s', s.split(''), {
                cls: j => (end && j >= cut && j < end ? 'now' : ok[j + 1] ? 'good' : ''),
                top: j => (ok[j + 1] ? '✂️' : end && j === end - 1 ? '👇' : ''), sub: j => j + 1
            }) + row('ok[i]', ok.map(o => (o ? 'T' : 'F')), { cls: j => (end && j === end ? 'gold' : ok[j] ? 'good' : 'dim') })
                + `<div class="fl-words">${words.map(w => `<span class="${end && s.slice(cut, end) === w ? 'hit' : ''}">${esc(w)}</span>`).join('')}</div>`;
            f.add(scene(0, 0), 'The empty string is trivially valid. Every great DP starts by doing nothing.', 'ok[0] = True', 2);
            for (let end = 1; end <= s.length; end++) {
                const work = [];
                for (let cut = 0; cut < end; cut++) {
                    const piece = s.slice(cut, end);
                    work.push(`cut = ${cut}: ok[${cut}] = ${ok[cut] ? 'T' : 'F'}${ok[cut] ? `, "${piece}" ${dict.has(piece) ? '∈' : '∉'} words` : ' → skip'}`);
                    if (ok[cut] && dict.has(s.slice(cut, end))) {
                        ok[end] = true;
                        f.add(scene(cut, end), `Match! <b>"${s.slice(cut, end)}"</b> sits on top of an already-valid prefix. ✂️`, `ok[${cut}] and "${s.slice(cut, end)}" ∈ words → ok[${end}] = True`, [5, 6, 7], 'happy', `end = ${end}\n${work.join('\n')}\nok[${end}] = True, break`);
                        break;
                    }
                }
                if (!ok[end]) f.add(scene(0, end), `No valid last word ends at index ${end}. Keep compiling…`, `ok[${end}] = False`, [3, 4], 'think', `end = ${end}\n${work.join('\n')}\nno cut works → ok[${end}] = False`);
            }
            const res = ok[s.length];
            f.add(scene(0, 0), res ? 'Parsed successfully. Spacebar not required. 🎉' : 'Parse error. Blame the dictionary, never the code. 🐛', `return ${res ? 'True' : 'False'}`, 8, res ? 'party' : 'sad');
            return f.done(res);
        }
    });

    // ============================================================
    lessons.push({
        button: 'maxRectangleBtn', from: { k: 'maxRectangleSum' }, lc: 363, hero: '☁️', colors: ['#0c4a6e', '#2563eb'],
        title: 'Max Subarray Sum No Larger Than K', mascot: 'Cloud-Bill Bhavya',
        story: 'Daily cloud costs (negative = credits). Find the consecutive days that use the most of your ₹K budget without crossing it. This is the 1-D core of LeetCode 363.',
        inputs: [{ key: 'a', label: 'Daily costs', value: '2,-1,4,3,-2', useArray: true }, { key: 'k', label: 'Budget K', value: '6' }],
        cards: [
            ['💡 Intuition', 'Subarray sum = <code>prefix_now − prefix_old</code>. To stay ≤ K, pick the <b>smallest</b> old prefix ≥ prefix − K.'],
            ['🧮 Data structure', 'Keep old prefixes <b>sorted</b> and binary search (ceiling query).<br>A balanced BST or TreeSet in Java/C++.'],
            ['⏱ Complexity', 'O(n log n) with a balanced tree. A Python list insert is O(n).<br>Sliding window <b>fails</b> with negatives.']
        ],
        code: [
            'def maxSumNoLargerThanK(a, k):',
            "    seen, prefix, best = [0], 0, float('-inf')",
            '    for x in a:',
            '        prefix += x',
            '        i = bisect_left(seen, prefix - k)',
            '        if i < len(seen):',
            '            best = max(best, prefix - seen[i])',
            '        insort(seen, prefix)',
            '    return best'
        ],
        predict: { q: 'what is the largest sum within budget?', of: a => a },
        challenges: [
            ch('Warm-up', 'Exactly on budget', { a: '2,2,-1', k: '3' }), ch('Credits', 'Negatives everywhere', { a: '5,-4,-3,5', k: '6' }),
            ch('Broke 💸', 'Budget below everything', { a: '4,5,6', k: '3' }), ch('Negative budget', 'Need a net credit', { a: '3,-5,2,-4', k: '-2' }),
            ch('Boss fight', 'Ten days', { a: '7,-3,4,-8,6,2,-1,5,-4,3', k: '10' })
        ],
        run(v) {
            const a = ints(v.a, 'Daily costs', 10), k = int(v.k, 'Budget K', -999, 999);
            const f = film();
            const seen = [0];
            let prefix = 0, best = -Infinity;
            const scene = (i, pick) => row('a[ ]', a, { cls: j => (j === i ? 'now' : j < i ? 'seen' : ''), top: j => (j === i ? '👇' : '') })
                + row('seen: old prefix sums, sorted', seen, { cls: j => (j === pick ? 'gold' : 'blue'), top: j => (j === pick ? '✂️' : '') })
                + meters([['prefix', prefix, 'blue'], ['need old ≥', prefix - k, 'pink'], ['best ≤ ' + k, best === -Infinity ? '−∞' : best, 'gold']]);
            f.add(scene(-1, -1), 'Seed the list with prefix 0, so subarrays starting at day 1 are not forgotten.', 'seen = [0]', 1, '', `seen = [0], prefix = 0, best = −∞, k = ${k}`);
            a.forEach((x, i) => {
                prefix += x;
                f.add(scene(i, -1), `Day ${i + 1} costs ${x}. Which earlier point should I cut from?`, `prefix = ${prefix}, need old ≥ ${prefix} − ${k} = ${prefix - k}`, [3, 4], 'think',
                    `x = a[${i}] = ${x}\nprefix = ${prefix - x} + ${neg(x)} = ${prefix}\nneed = prefix − k = ${prefix} − ${neg(k)} = ${prefix - k}\ni = bisect_left(${list(seen)}, ${prefix - k}) = ${seen.filter(p => p < prefix - k).length}`);
                const j = seen.findIndex(p => p >= prefix - k);
                if (j >= 0) {
                    const got = prefix - seen[j];
                    const was = best === -Infinity ? '−∞' : best;
                    best = Math.max(best, got);
                    f.add(scene(i, j), got === k ? `Budget used <b>exactly</b>. Finance is crying happy tears. 🥹` : `Binary search found the ceiling. Valid window!`,
                        `${prefix} − ${seen[j]} = ${got},  best = ${best}`, [5, 6], 'happy',
                        `seen[${j}] = ${seen[j]}\nsum = prefix − seen[${j}] = ${prefix} − ${neg(seen[j])} = ${got} ≤ ${k}\nbest = max(${was}, ${got}) = ${best}`);
                } else {
                    f.add(scene(i, -1), 'Every window ending today blows the budget. 🚨', 'no old prefix is large enough', 5, 'sad', `i = ${seen.length} = len(seen)\nno prefix ≥ ${prefix - k} → best unchanged`);
                }
                seen.push(prefix);
                seen.sort((p, q) => p - q);
                f.add(scene(i, -1), 'File this prefix away for future days, keeping the order.', `insort(${prefix})`, 7, '', `insort(seen, ${prefix})\nseen = ${list(seen)}`);
            });
            const res = best === -Infinity ? null : best;
            f.add(scene(-1, -1), res === null ? `No window fits under ${k}. Time to switch to the free tier. 😅` : `Best spend within budget: <b>${res}</b>. ☁️`,
                `return ${res === null ? '-inf' : res}`, 8, res === null ? 'sad' : 'party');
            return f.done(res);
        }
    });

    const median = s => (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2);

    // ============================================================
    lessons.push({
        button: 'findMedianStreamBtn', lc: 295, hero: '⚖️', colors: ['#27272a', '#6d28d9'],
        title: 'Find Median from Data Stream', mascot: 'Leaderboard Meera',
        story: 'Contest scores stream in live. After every submission, instantly announce the median score, without re-sorting everything.',
        inputs: [{ key: 'a', label: 'Score stream', value: '5,15,1,3,8,7', useArray: true }],
        cards: [
            ['💡 Intuition', 'Only the two <b>middle</b> values matter. Keep the lower half in a max-heap and the upper half in a min-heap.'],
            ['🧮 Invariants', 'every low ≤ every high<br><code>len(low) − len(high) ∈ {0, 1}</code>'],
            ['⏱ Complexity', '<code>addNum</code> <b>O(log n)</b>, <code>findMedian</code> <b>O(1)</b>.<br>Sorted array insert would be O(n).']
        ],
        code: [
            'class MedianFinder:',
            '    def __init__(self):',
            '        self.low, self.high = [], []  # low is negated',
            '    def addNum(self, x):',
            '        heappush(self.low, -x)',
            '        heappush(self.high, -heappop(self.low))',
            '        if len(self.high) > len(self.low):',
            '            heappush(self.low, -heappop(self.high))',
            '    def findMedian(self):',
            '        if len(self.low) > len(self.high):',
            '            return -self.low[0]',
            '        return (-self.low[0] + self.high[0]) / 2'
        ],
        predict: { q: 'what is the FINAL median?', of: a => a[a.length - 1] },
        challenges: [
            ch('Warm-up', 'Three scores', { a: '1,2,3' }), ch('Sorted input', 'Watch it rebalance', { a: '1,2,3,4,5,6' }),
            ch('Reverse', 'Largest first', { a: '9,7,5,3,1' }), ch('Twins', 'Duplicates', { a: '4,4,4,2,2' }),
            ch('Boss fight', 'Wild swings', { a: '10,-10,20,-20,30,-30,0' })
        ],
        run(v) {
            const a = ints(v.a, 'Score stream', 10);
            const f = film();
            const low = [], high = [], out = [];
            const num = (p, q) => p - q;
            const scene = i => row('stream', a, { cls: j => (j === i ? 'now' : j < i ? 'seen' : ''), top: j => (j === i ? '👇' : '') })
                + `<div class="fl-heaps">`
                + row('low: max-heap (👑 = top)', low, { cls: j => (j === low.length - 1 ? 'gold' : 'blue'), top: j => (j === low.length - 1 ? '👑' : ''), sub: () => '' })
                + row('high: min-heap (👑 = top)', high, { cls: j => (j === 0 ? 'gold' : 'pink'), top: j => (j === 0 ? '👑' : ''), sub: () => '' })
                + '</div>' + meters([['medians', out.join(', ') || '—', 'gold']]);
            f.add(scene(-1), 'Two teams, two captains. I only ever look at the captains 👑.', 'low = [], high = []', 2);
            const lo = () => list([...low].reverse()), hi = () => list(high);
            a.forEach((x, i) => {
                low.push(x); low.sort(num);
                f.add(scene(i), `New score <b>${x}</b> enters the lower half first, no questions asked.`, `push ${x} → low`, 4, '', `x = ${x}\nlow  = ${lo()}\nhigh = ${hi()}`);
                const up = low.pop(); high.push(up); high.sort(num);
                f.add(scene(i), `The biggest of the lower half (<b>${up}</b>) gets promoted. Ordering guaranteed. 📈`, `move max(low) = ${up} → high`, 5, 'happy', `pop max(low) = ${up}, push to high\nlow  = ${lo()}\nhigh = ${hi()}`);
                if (high.length > low.length) {
                    const down = high.shift(); low.push(down); low.sort(num);
                    f.add(scene(i), `Upper half got too crowded, so <b>${down}</b> is sent back down.`, `move min(high) = ${down} → low`, [6, 7], 'sad', `len(high) = ${high.length + 1} > len(low) = ${low.length - 1}\npop min(high) = ${down}, push to low\nlow  = ${lo()}\nhigh = ${hi()}`);
                }
                const odd = low.length > high.length;
                const m = odd ? low[low.length - 1] : (low[low.length - 1] + high[0]) / 2;
                out.push(m);
                f.add(scene(i), `Balanced! Current median: <b>${m}</b> 🎯`, odd ? `median = top(low) = ${m}` : `median = (${low[low.length - 1]} + ${high[0]}) / 2 = ${m}`, odd ? [9, 10] : [11], 'happy',
                    `len(low) = ${low.length}, len(high) = ${high.length}\n${odd ? `odd count → median = top(low) = ${m}` : `even count → median = (${low[low.length - 1]} + ${neg(high[0])}) / 2 = ${m}`}`);
            });
            f.add(scene(-1), `Stream over. Medians announced: <b>${out.join(', ')}</b>`, `final median = ${out[out.length - 1]}`, 11, 'party');
            return f.done(out);
        }
    });

    // ============================================================
    lessons.push({
        button: 'slidingWindowMedianBtn', lc: 480, hero: '📡', colors: ['#111827', '#0d9488'],
        title: 'Sliding Window Median', mascot: 'Signal Engineer Sid',
        story: 'A noisy sensor spikes randomly. Clean it with a median filter: report the median of every window of K readings.',
        inputs: [{ key: 'a', label: 'Readings', value: '1,3,-1,-3,5,3,6,7', useArray: true }, { key: 'k', label: 'Window K', value: '3' }],
        cards: [
            ['💡 Intuition', 'Keep the window <b>sorted</b>. Each slide removes one value and inserts one value.'],
            ['🧮 Median index', '<code>(w[(k−1)//2] + w[k//2]) / 2</code><br>One formula for odd and even K.'],
            ['⏱ Complexity', 'This version O(n·k). Optimal: two heaps with <b>lazy deletion</b>, O(n log k).']
        ],
        code: [
            'def medianSlidingWindow(a, k):',
            '    win, out = [], []',
            '    for i, x in enumerate(a):',
            '        if i >= k:',
            '            win.pop(bisect_left(win, a[i - k]))',
            '        insort(win, x)',
            '        if i >= k - 1:',
            '            out.append((win[(k-1)//2] + win[k//2]) / 2)',
            '    return out'
        ],
        predict: { q: 'what is the LAST window’s median?', of: a => a[a.length - 1] },
        challenges: [
            ch('Warm-up', 'Classic', { a: '1,3,-1,-3,5,3,6,7', k: '3' }), ch('Even K', 'Average two', { a: '1,4,2,3', k: '4' }),
            ch('Spike ⚡', 'Outlier vanishes', { a: '2,2,99,2,2', k: '3' }), ch('K = 1', 'No filtering', { a: '5,1,4', k: '1' }),
            ch('Boss fight', 'Wide window', { a: '9,1,8,2,7,3,6,4,5,0', k: '5' })
        ],
        run(v) {
            const a = ints(v.a, 'Readings', 10), k = int(v.k, 'Window K', 1, a.length);
            const f = film();
            const win = [], out = [];
            const mid = j => win.length === k && (j === (k - 1) >> 1 || j === k >> 1);
            const scene = i => row('readings', a, { cls: j => (j === i ? 'now' : j > i - k && j < i ? 'good' : j <= i - k ? 'dim' : ''), top: j => (j === i ? '👇' : '') })
                + row(`window, sorted (k = ${k})`, win, { cls: j => (mid(j) ? 'gold' : 'blue'), top: j => (mid(j) ? '⭐' : ''), sub: j => j })
                + meters([['output', out.join(', ') || '—', 'gold']]);
            f.add(scene(-1), 'Sensor booting. Noise incoming, filter armed. 🛰️', 'win = [], out = []', 1);
            a.forEach((x, i) => {
                if (i >= k) {
                    const old = a[i - k], was = list(win);
                    win.splice(win.indexOf(old), 1);
                    f.add(scene(i), `Reading <b>${old}</b> is stale. Out it goes, like last semester’s notes. 🗑️`, `remove a[${i - k}] = ${old}`, [3, 4], 'sad', `i − k = ${i} − ${k} = ${i - k}, a[${i - k}] = ${old}\nwin = ${was} → ${list(win)}`);
                }
                const had = list(win);
                const at = win.findIndex(w => w >= x);
                win.splice(at < 0 ? win.length : at, 0, x);
                f.add(scene(i), `<b>${x}</b> slots into its sorted position.`, `insort(${x})`, 5, 'happy', `i = ${i}, x = a[${i}] = ${x}\nposition = ${at < 0 ? win.length - 1 : at}\nwin = ${had} → ${list(win)}`);
                if (i >= k - 1) {
                    out.push(median(win));
                    f.add(scene(i), 'Window full: read the middle. Spikes hide at the edges and get ignored. 😎', `median = (${win[(k - 1) >> 1]} + ${win[k >> 1]}) / 2 = ${out[out.length - 1]}`, [6, 7], '',
                        `win[(k−1)//2 = ${(k - 1) >> 1}] = ${win[(k - 1) >> 1]}\nwin[k//2 = ${k >> 1}] = ${win[k >> 1]}\nmedian = (${win[(k - 1) >> 1]} + ${neg(win[k >> 1])}) / 2 = ${out[out.length - 1]}\nout = ${list(out)}`);
                }
            });
            f.add(scene(a.length), `Signal cleaned: <b>${out.join(', ')}</b>`, `return ${out.length} medians`, 8, 'party');
            return f.done(out);
        }
    });

    // ============================================================
    const getAnswers = a => (a.length ? a[a.length - 1] : 'none');
    const opsRow = (ops, i) => row('operations', ops.map(o => (o.put ? `put ${o.k} ${o.v}` : `get ${o.k}`)), { cls: j => (j === i ? 'now' : j < i ? 'seen' : ''), sub: () => '' });

    lessons.push({
        button: 'lruCacheBtn', lc: 146, hero: '🧠', colors: ['#450a0a', '#c2410c'],
        title: 'LRU Cache', mascot: 'Tab-Hoarder Teja',
        story: 'Your 4 GB RAM laptop can keep only a few browser tabs alive. When a new one opens, the tab you have not touched for the longest gets killed.',
        inputs: [{ key: 'c', label: 'Capacity', value: '2' }, { key: 'o', label: 'Operations', value: 'put 1 A; put 2 B; get 1; put 3 C; get 2; put 4 D; get 1; get 3; get 4' }],
        cards: [
            ['💡 Intuition', 'Every use moves a key to the <b>most recent</b> end. Evict from the other end.'],
            ['🧮 Data structures', '<b>HashMap + doubly linked list</b>.<br>Python’s <code>OrderedDict</code> is exactly that.'],
            ['⏱ Complexity', '<code>get</code> and <code>put</code> both <b>O(1)</b>. Space O(capacity).']
        ],
        code: [
            'class LRUCache:',
            '    def __init__(self, cap):',
            '        self.cap, self.d = cap, OrderedDict()',
            '    def get(self, k):',
            '        if k not in self.d: return -1',
            '        self.d.move_to_end(k)',
            '        return self.d[k]',
            '    def put(self, k, v):',
            '        self.d[k] = v',
            '        self.d.move_to_end(k)',
            '        if len(self.d) > self.cap:',
            '            self.d.popitem(last=False)'
        ],
        predict: { q: 'what does the LAST get return?', of: getAnswers, text: true },
        challenges: [
            ch('Warm-up', 'LeetCode sample', { c: '2', o: 'put 1 1; put 2 2; get 1; put 3 3; get 2; put 4 4; get 1; get 3; get 4' }),
            ch('Update', 'put refreshes too', { c: '2', o: 'put 1 A; put 2 B; put 1 Z; put 3 C; get 2; get 1' }),
            ch('Size 1', 'Brutal', { c: '1', o: 'put 1 A; put 2 B; get 1; get 2' }),
            ch('get saves', 'A read protects', { c: '2', o: 'put 1 A; put 2 B; get 1; put 3 C; get 1' }),
            ch('Boss fight', 'Three slots', { c: '3', o: 'put 1 A; put 2 B; put 3 C; get 1; put 4 D; get 2; get 3; put 5 E; get 1; get 4' })
        ],
        run(v) {
            const cap = int(v.c, 'Capacity', 1, 5), ops = cacheOps(v.o);
            const f = film();
            const map = new Map(), out = [];
            const scene = (i, key) => {
                const keys = [...map.keys()];
                return opsRow(ops, i) + row('cache: least recent ← → most recent', keys.map(k => `${k}:${map.get(k)}`), {
                    cls: j => (keys[j] === key ? 'gold' : j === 0 ? 'pink' : 'blue'), top: j => (j === 0 ? '💀' : j === keys.length - 1 ? '🔥' : ''), sub: () => ''
                }) + meters([['get results', out.join(', ') || '—', 'gold']]);
            };
            const dictText = () => `{${[...map].map(([k, x]) => `${k}: ${x}`).join(', ')}}`;
            f.add(scene(-1), `RAM allows <b>${cap}</b> tab(s). Chrome is already sweating. 🥵`, `capacity = ${cap}`, 2);
            ops.forEach((o, i) => {
                const before = dictText();
                if (o.put) {
                    map.delete(o.k); map.set(o.k, o.v);
                    f.add(scene(i, o.k), `Tab <b>${o.k}</b> opened or updated. It is now the hottest one. 🔥`, `d[${o.k}] = ${o.v}; move_to_end(${o.k})`, [8, 9], 'happy', `op ${i + 1}: put(${o.k}, ${o.v})\nd = ${before}\n→ ${dictText()}\nlen(d) = ${map.size}, cap = ${cap}`);
                    if (map.size > cap) {
                        const old = map.keys().next().value;
                        f.add(scene(i, old), `Out of memory! Tab <b>${old}</b> has been ignored the longest…`, `len = ${map.size} > ${cap}`, 10, 'think', `len(d) = ${map.size} > cap = ${cap} → True\noldest key = ${old}`);
                        map.delete(old);
                        f.add(scene(i), `Killed tab ${old}. “Aw, snap!” 💥`, `popitem(last=False) removes ${old}`, 11, 'sad', `popitem(last=False) removes ${old}\nd = ${dictText()}`);
                    }
                } else if (map.has(o.k)) {
                    const val = map.get(o.k);
                    map.delete(o.k); map.set(o.k, val);
                    out.push(val);
                    f.add(scene(i, o.k), `Cache <b>hit</b>. Reading a tab also makes it recent again. 👀`, `get(${o.k}) = ${val}`, [5, 6], 'happy', `op ${i + 1}: get(${o.k})\nkey found → return ${val}\nd = ${before}\n→ ${dictText()}`);
                } else {
                    out.push(-1);
                    f.add(scene(i), `Cache <b>miss</b>. Tab ${o.k} is gone, reload it yourself.`, `get(${o.k}) = -1`, 4, 'sad', `op ${i + 1}: get(${o.k})\n${o.k} not in d = ${before} → return -1`);
                }
            });
            f.add(scene(-1), `Session over. get results: <b>${out.join(', ') || 'none'}</b>`, 'every operation was O(1)', [], 'party');
            return f.done(out);
        }
    });

    // ============================================================
    lessons.push({
        button: 'lfuCacheBtn', from: { c: 'lfuCapacityInput' }, lc: 460, hero: '🎧', colors: ['#1e1b4b', '#a21caf'],
        title: 'LFU Cache', mascot: 'DJ Divya',
        story: 'Your offline playlist has limited slots. The song played the LEAST often is deleted; on a tie, the one not played for the longest.',
        inputs: [{ key: 'c', label: 'Capacity', value: '2' }, { key: 'o', label: 'Operations', value: 'put 1 A; put 2 B; get 1; put 3 C; get 2; get 3; put 4 D; get 1; get 3; get 4' }],
        cards: [
            ['💡 Intuition', 'Group keys by <b>use count</b> and remember the smallest count. Eviction then needs no search.'],
            ['🧮 Data structures', '<code>val</code>, <code>freq</code> maps, plus <code>group[f]</code> = ordered set of keys used f times, and <code>low</code>.'],
            ['⏱ Complexity', '<code>get</code> and <code>put</code> <b>O(1)</b>.<br>A heap solution is O(log n).']
        ],
        code: [
            'class LFUCache:',
            '    def __init__(self, cap):',
            '        self.cap, self.low = cap, 0',
            '        self.val, self.freq = {}, {}',
            '        self.group = defaultdict(OrderedDict)',
            '    def touch(self, k):',
            '        f = self.freq[k]; del self.group[f][k]',
            '        self.freq[k] = f+1; self.group[f+1][k] = None',
            '        if not self.group[f] and self.low == f: self.low += 1',
            '    def get(self, k):',
            '        if k not in self.val: return -1',
            '        self.touch(k); return self.val[k]',
            '    def put(self, k, v):',
            '        if k in self.val:',
            '            self.val[k] = v; self.touch(k); return',
            '        if len(self.val) == self.cap:',
            '            old, _ = self.group[self.low].popitem(last=False)',
            '            del self.val[old], self.freq[old]',
            '        self.val[k] = v; self.freq[k] = 1',
            '        self.group[1][k] = None; self.low = 1'
        ],
        predict: { q: 'what does the LAST get return?', of: getAnswers, text: true },
        challenges: [
            ch('Warm-up', 'LeetCode sample', { c: '2', o: 'put 1 1; put 2 2; get 1; put 3 3; get 2; get 3; put 4 4; get 1; get 3; get 4' }),
            ch('Tie break', 'Oldest loses', { c: '2', o: 'put 1 A; put 2 B; put 3 C; get 1; get 2' }),
            ch('Superstar', 'Popular survives', { c: '2', o: 'put 1 A; get 1; get 1; put 2 B; put 3 C; get 1; get 2' }),
            ch('Update', 'put counts as use', { c: '2', o: 'put 1 A; put 2 B; put 1 Z; put 3 C; get 1; get 2' }),
            ch('Boss fight', 'Three slots', { c: '3', o: 'put 1 A; put 2 B; put 3 C; get 1; get 2; put 4 D; get 3; get 4; put 5 E; get 1; get 4' })
        ],
        run(v) {
            const cap = int(v.c, 'Capacity', 1, 5), ops = cacheOps(v.o);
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
                return opsRow(ops, i) + (levels.length ? levels.map(n => {
                    const keys = [...group[n]];
                    return row(`group[${n}]: played ${n} time(s)`, keys.map(k => `${k}:${val.get(k)}`), {
                        cls: j => (keys[j] === key ? 'gold' : n === min ? 'pink' : 'blue'), top: j => (n === min && j === 0 ? '💀' : ''), sub: () => ''
                    });
                }).join('') : row('cache', [])) + meters([['low (min plays)', min || '—', 'pink'], ['get results', out.join(', ') || '—', 'gold']]);
            };
            f.add(scene(-1), `<b>${cap}</b> offline slot(s). The 💀 marks who gets deleted next.`, `capacity = ${cap}, low = 0`, [2, 3, 4]);
            const groups = () => Object.keys(group).map(Number).filter(n => group[n].size).sort((x, y) => x - y)
                .map(n => `group[${n}] = [${[...group[n]].join(', ')}]`).join('\n') || 'all groups empty';
            ops.forEach((o, i) => {
                if (val.has(o.k)) {
                    const was = freq.get(o.k), lowWas = min;
                    if (o.put) val.set(o.k, o.v); else out.push(val.get(o.k));
                    touch(o.k);
                    f.add(scene(i, o.k), `Song <b>${o.k}</b> got another play and moves up a group. 📈`,
                        o.put ? `put(${o.k}, ${o.v}) → freq = ${freq.get(o.k)}` : `get(${o.k}) = ${val.get(o.k)} → freq = ${freq.get(o.k)}`, o.put ? [14, 6, 7, 8] : [11, 6, 7, 8], 'happy',
                        `op ${i + 1}: ${o.put ? `put(${o.k}, ${o.v})` : `get(${o.k}) → ${val.get(o.k)}`}\nfreq[${o.k}] = ${was} + 1 = ${freq.get(o.k)}\nlow = ${lowWas}${lowWas === min ? ' (unchanged)' : ` → ${min}`}\n${groups()}`);
                } else if (!o.put) {
                    out.push(-1);
                    f.add(scene(i), `Song ${o.k}? Not downloaded. Buffering forever… 🌀`, `get(${o.k}) = -1`, 10, 'sad', `op ${i + 1}: get(${o.k})\n${o.k} not in val → return -1`);
                } else {
                    if (val.size === cap) {
                        const loser = group[min].values().next().value;
                        f.add(scene(i, loser), `Storage full. Song <b>${loser}</b> is the least played (and oldest in that tie)…`, `evict from group[${min}]`, [15, 16], 'think', `op ${i + 1}: put(${o.k}, ${o.v})\nlen(val) = ${val.size} == cap = ${cap}\nlow = ${min} → oldest in group[${min}] is ${loser}`);
                        group[min].delete(loser); val.delete(loser); freq.delete(loser);
                        f.add(scene(i), `Deleted ${loser}. No farewell playlist. 🫡`, `del val[${loser}], freq[${loser}]`, 17, 'sad', `del val[${loser}], freq[${loser}]\n${groups()}`);
                    }
                    val.set(o.k, o.v); freq.set(o.k, 1); join(o.k, 1); min = 1;
                    f.add(scene(i, o.k), `New song <b>${o.k}</b> starts with 1 play, so <code>low</code> resets to 1.`, `group[1] += ${o.k}, low = 1`, [18, 19], 'happy', `val[${o.k}] = ${o.v}, freq[${o.k}] = 1\nlow = 1\n${groups()}`);
                }
            });
            f.add(scene(-1), `Party over. get results: <b>${out.join(', ') || 'none'}</b>`, 'every operation was O(1)', [], 'party');
            return f.done(out);
        }
    });

    // Interview talking points: [traps, follow-up]
    const talk = {
        1186: ['All negative: the answer is the largest element, never 0. Update <code>used</code> before <code>keep</code>.', '“Delete up to k elements?” Keep k+1 states.'],
        646: ['Sorting by start fails: [1,10] blocks [2,3] and [4,5]. The test is a &gt; end, not ≥.', '“Minimum intervals to remove?” LeetCode 435, same greedy.'],
        62: ['Plain recursion is exponential. Say so, then memoise.', 'Obstacles (LeetCode 63): a blocked cell holds 0.'],
        413: ['Slices are contiguous with length ≥ 3. Reset run to 0, not 1.', 'Arithmetic <i>subsequences</i> (LeetCode 446): a map per index, O(n²).'],
        416: ['Forgetting the odd-total exit, and looping forwards (that allows reuse).', '“Minimum difference between the two halves?” Largest reachable s ≤ total/2.'],
        494: ['A 0 doubles the count: +0 and −0 are different assignments.', 'Count subsets with sum (total + target) / 2.'],
        139: ['Greedy longest-word-first fails on "cars" with [car, ca, rs].', '“Return every sentence” (LeetCode 140): DFS + memo.'],
        363: ['Negative numbers break sliding window. Do not forget prefix 0.', 'Full 363: fix two rows, compress columns, run this.'],
        295: ['Python has only a min-heap, so negate for the max-heap.', '“All values in 0..100?” Use a count array.'],
        480: ['Even k needs the mean of two middles. Re-sorting each window costs O(n·k log k).', 'State this solution, then upgrade to two heaps with lazy deletion.'],
        146: ['<code>get</code> also refreshes recency. Interviewers may ban OrderedDict: be ready to code the linked list.', 'Thread safety and TTL expiry.'],
        460: ['A new key always resets low to 1. put on an existing key counts as a use.', '“LRU vs LFU?” Recency versus frequency.']
    };
    lessons.forEach(l => { [l.traps, l.ask] = talk[l.lc]; });

    window.FunLessons = { lessons, esc };
})();
