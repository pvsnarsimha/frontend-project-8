// ================================================================
// MODULE: STRING MATCHING LESSONS (Rabin-Karp, Z-Algorithm)
// Adds two lessons to the Fun Lessons player. Inputs are typed inside
// the lesson, and every frame comes from actually running the search.
// ================================================================
(function () {
    const { lessons, esc } = window.FunLessons;
    const ch = (t, h, text, pattern) => ({ t, h, v: { text, pattern } });

    function read(v) {
        const text = Array.from(String(v.text)), pat = Array.from(String(v.pattern));
        if (!text.length) throw new Error('Type the text to search in.');
        if (!pat.length) throw new Error('Type the pattern to search for.');
        if (pat.length > text.length) throw new Error('The pattern cannot be longer than the text.');
        if (text.length > 60) throw new Error('Up to 60 characters of text fit on screen.');
        return { text, pat };
    }

    const row = (label, chars, o = {}) => `
        <div class="fl-line"><div class="fl-label">${esc(label)}</div><div class="fl-boxes">${chars.map((c, i) => `
            <div class="fl-cell"><span class="fl-top">${o.top ? o.top(i) || '' : ''}</span>
            <span class="fl-box ${o.cls ? o.cls(i) || '' : ''}">${esc(c === ' ' ? '␣' : c)}</span>
            <span class="fl-sub">${esc(o.sub ? o.sub(i) : i)}</span></div>`).join('')}</div></div>`;
    const meters = list => `<div class="fl-meters">${list.map(([k, v, c]) =>
        `<div class="fl-meter ${c || ''}"><small>${esc(k)}</small><b>${esc(v)}</b></div>`).join('')}</div>`;
    const list = a => `[${a.join(', ')}]`;

    function film() {
        const frames = [];
        const add = (scene, say, math, line, mood) => frames.push({ scene, say, math, detail: math, line: [].concat(line), mood: mood || '' });
        return { frames, add };
    }

    const shared = {
        inputs: [{ key: 'text', label: 'Text', value: 'ABABCABAB' }, { key: 'pattern', label: 'Pattern', value: 'ABAB' }],
        predict: { q: 'how many times does the pattern occur?', of: r => (r === '[]' ? 0 : r.split(',').length) },
        challenges: [
            ch('Warm-up', 'Two matches', 'ABABCABAB', 'ABAB'), ch('Overlaps', 'Matches share letters', 'AAAAAA', 'AAA'),
            ch('Not there', 'Zero matches', 'HELLOWORLD', 'XYZ'), ch('Whole text', 'Equal lengths', 'PYTHON', 'PYTHON'),
            ch('With spaces', 'Space is a character', 'to be or not to be', 'to be')
        ],
        noClassic: true
    };

    // ============================================================
    lessons.push({
        ...shared,
        button: 'rabinKarpBtn', lc: '28 · Rabin-Karp', hero: '🕵️', colors: ['#3b0764', '#6d28d9'],
        title: 'Rabin-Karp: Fingerprint Matching', mascot: 'Hash Harry',
        story: 'Finding a phrase in a long document. Comparing every letter is slow, so first compare one small fingerprint (hash) per window.',
        cards: [
            ['💡 Intuition', 'Hash the pattern once. Slide a window over the text and compare <b>numbers</b>. Check letters only when the numbers agree.'],
            ['🧮 Rolling hash', '<code>t = (d·(t − out·h) + in) mod q</code><br>Drop the left letter, add the right one: <b>O(1)</b> per slide.'],
            ['⏱ Complexity', 'Average <b>O(n + m)</b>.<br>Worst case <b>O(n·m)</b> when many hashes collide. <b>O(1)</b> extra space.']
        ],
        code: [
            'def rabin_karp(text, pat):',
            '    n, m = len(text), len(pat)',
            '    d, q = 256, 101',
            '    h = pow(d, m - 1, q)',
            '    p = t = 0',
            '    for i in range(m):',
            '        p = (d * p + ord(pat[i])) % q',
            '        t = (d * t + ord(text[i])) % q',
            '    found = []',
            '    for s in range(n - m + 1):',
            '        if p == t and text[s:s+m] == pat:',
            '            found.append(s)',
            '        if s < n - m:',
            '            t = (d * (t - ord(text[s]) * h) + ord(text[s+m])) % q',
            '    return found'
        ],
        traps: 'Equal hashes do <b>not</b> prove a match: always compare the letters. In Java or C++, keep the rolling hash from going negative.',
        ask: '“Search for many patterns of the same length at once?” Keep their hashes in a set.',
        run(v) {
            const { text, pat } = read(v);
            const n = text.length, m = pat.length, d = 256, q = 101, code = c => c.codePointAt(0);
            let h = 1, p = 0, t = 0;
            for (let i = 0; i < m - 1; i++) h = (h * d) % q;
            const found = [], f = film();
            const scene = (s, state) => row('text', text, {
                cls: i => (found.some(x => i >= x && i < x + m) ? 'good ' : '') + (s !== null && i >= s && i < s + m ? (state === 'bad' ? 'bad' : 'now') : ''),
                top: i => (i === s ? '👇' : '')
            }) + row('pattern', pat) + meters([['pattern hash p', p, 'blue'], ['window hash t', s === null ? '—' : t, 'pink'], ['found at', list(found), 'gold']]);

            f.add(scene(null), `Text has ${n} letters, pattern has ${m}. We work modulo <b>q = ${q}</b>.`, `n = ${n}, m = ${m}, h = ${d}^${m - 1} mod ${q} = ${h}`, [1, 2, 3]);
            for (let i = 0; i < m; i++) {
                p = (d * p + code(pat[i])) % q;
                t = (d * t + code(text[i])) % q;
                f.add(scene(0), `Building both fingerprints: letter ${i + 1} of ${m}.`, `p = ${p}   t = ${t}   (added '${pat[i]}' and '${text[i]}')`, [6, 7], 'think');
            }
            for (let s = 0; s <= n - m; s++) {
                if (p !== t) {
                    f.add(scene(s), `Window ${s}: hashes differ, so <b>skip it</b> without reading the letters. ⚡`, `${t} ≠ ${p}`, 10);
                } else if (text.slice(s, s + m).join('') === pat.join('')) {
                    found.push(s);
                    f.add(scene(s), `Hashes agree <b>and</b> the letters agree. Match at index <b>${s}</b>! 🎯`, `found.append(${s})  →  ${list(found)}`, [10, 11], 'happy');
                } else {
                    f.add(scene(s, 'bad'), `Same hash, different letters. A <b>spurious hit</b>! 🎭 The letter check saves us.`, `${t} = ${p}  but  "${text.slice(s, s + m).join('')}" ≠ "${pat.join('')}"`, 10, 'sad');
                }
                if (s < n - m) {
                    const old = t;
                    t = (d * (t - code(text[s]) * h) + code(text[s + m])) % q;
                    t = (t + q) % q;
                    f.add(scene(s + 1), `Slide: drop '<b>${esc(text[s])}</b>', take '<b>${esc(text[s + m])}</b>'.`, `t = (${d}·(${old} − ${code(text[s])}·${h}) + ${code(text[s + m])}) mod ${q} = ${t}`, 13);
                }
            }
            f.add(scene(null), `Done. Found at <b>${list(found)}</b>.`, `return ${list(found)}`, 14, 'party');
            return { frames: f.frames, answer: list(found) };
        }
    });

    // ============================================================
    lessons.push({
        ...shared,
        button: 'zAlgorithmBtn', lc: '28 · Z-Algorithm', hero: '🧙', colors: ['#0c4a6e', '#0369a1'],
        title: 'Z-Algorithm: Reuse What You Already Matched', mascot: 'Z Wizard',
        story: 'Glue the pattern in front of the text. For every position, ask: how many letters from here match the beginning?',
        cards: [
            ['💡 Intuition', '<code>z[i]</code> = length of the match between <code>s[i:]</code> and the start of <code>s</code>. A value of at least <code>m</code> is an occurrence.'],
            ['🧮 Z-box', '<code>[l, r)</code> is the rightmost stretch known to equal the start. Inside it, copy an old answer instead of comparing again.'],
            ['⏱ Complexity', '<b>O(n + m)</b> time, because <code>r</code> only moves forward.<br><b>O(n + m)</b> space.']
        ],
        code: [
            'def z_search(text, pat):',
            "    s = pat + '$' + text",
            '    n, m = len(s), len(pat)',
            '    z = [0] * n',
            '    l = r = 0',
            '    found = []',
            '    for i in range(1, n):',
            '        if i < r:',
            '            z[i] = min(r - i, z[i - l])',
            '        while i + z[i] < n and s[z[i]] == s[i + z[i]]:',
            '            z[i] += 1',
            '        if i + z[i] > r:',
            '            l, r = i, i + z[i]',
            '        if i > m and z[i] >= m:',
            '            found.append(i - m - 1)',
            '    return found'
        ],
        traps: 'The text index of a match is <code>i − m − 1</code>, not <code>i</code>. Use a separator that is in neither string.',
        ask: '“Find the smallest repeating unit of a string?” The first i with <code>i + z[i] = n</code> and <code>n % i = 0</code>.',
        run(v) {
            const { text, pat } = read(v);
            const s = [...pat, '$', ...text], n = s.length, m = pat.length;
            const z = new Array(n).fill(0), found = [], f = film();
            let l = 0, r = 0;
            const scene = (i, filled, k) => row('s = pattern + $ + text', s, {
                cls: j => (j === i ? 'now ' : '') + (i !== null && k > 0 && (j < k || (j >= i && j < i + k)) ? 'blue ' : '') + (j === m ? 'bad' : ''),
                top: j => (j === i ? '👇' : ''),
                sub: j => (j > 0 && j <= filled ? z[j] : '·')
            }) + meters([['Z-box [l, r)', `[${l}, ${r})`, 'blue'], ['z[i]', i === null ? '—' : z[i], 'pink'], ['found at', list(found), 'gold']]);

            f.add(scene(null, 0, 0), `One string: pattern, <b>$</b>, then text. The number under each box will be its z value.`, `s = "${s.join('')}"`, [1, 2, 3, 4]);
            for (let i = 1; i < n; i++) {
                if (i < r) {
                    z[i] = Math.min(r - i, z[i - l]);
                    f.add(scene(i, i, z[i]), `Position ${i} is inside the Z-box. <b>Copy</b> what we already know. 📋`, `z[${i}] = min(${r} − ${i}, z[${i - l}] = ${z[i - l]}) = ${z[i]}`, [7, 8], 'think');
                }
                const start = z[i];
                while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++;
                f.add(scene(i, i, z[i]), z[i] > start ? `Compared letter by letter: <b>${z[i] - start}</b> more match.` : `No further letter matches here.`, `z[${i}] = ${z[i]}`, [9, 10]);
                if (i + z[i] > r) {
                    l = i; r = i + z[i];
                    if (z[i] > 0) f.add(scene(i, i, z[i]), `The Z-box moves to <b>[${l}, ${r})</b>.`, `l, r = ${l}, ${r}`, [11, 12]);
                }
                if (i > m && z[i] >= m) {
                    found.push(i - m - 1);
                    f.add(scene(i, i, z[i]), `z = ${z[i]} ≥ ${m}: the whole pattern is here! Text index <b>${i - m - 1}</b>. 🎯`, `found.append(${i} − ${m} − 1 = ${i - m - 1})`, [13, 14], 'happy');
                }
            }
            f.add(scene(null, n, 0), `Done. Found at <b>${list(found)}</b>.`, `return ${list(found)}`, 15, 'party');
            return { frames: f.frames, answer: list(found) };
        }
    });
})();
