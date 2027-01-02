// ================================================================
// MODULE: FUN LESSONS (player)
// Clicking a LeetCode Problem-IV button shows that problem's lesson in
// the main area, laid out like the Decode Ways and My Calendar screens.
// Content and frames come from 41_fun_lessons_data.js
// ================================================================
(function () {
    const { lessons, esc } = window.FunLessons;
    const solved = {};   // lesson number -> set of cracked challenge indexes
    let stopCurrent = () => {};

    const pick = list => list[Math.floor(Math.random() * list.length)];

    function confetti(box) {
        const bits = ['🎉', '✨', '💻', '⭐', '🚀', '🎓'];
        for (let i = 0; i < 32; i++) {
            const bit = document.createElement('i');
            bit.className = 'fl-confetti';
            bit.textContent = bits[i % bits.length];
            bit.style.left = Math.random() * 95 + '%';
            bit.style.animationDelay = Math.random() * 0.7 + 's';
            box.appendChild(bit);
            setTimeout(() => bit.remove(), 3500);
        }
    }

    // Python syntax colouring for one escaped line
    function paint(line) {
        return esc(line).replace(/(#.*$)|(&quot;.*?&quot;|'[^']*')|\b(def|class|return|for|in|if|else|not|and|or|del)\b|\b(\d+|True|False)\b/g,
            (m, comment, str, key, num) => `<span class="${comment ? 'c' : str ? 's' : key ? 'k' : num ? 'n' : ''}">${m}</span>`);
    }

    const answerText = v => (v === null ? 'none' : typeof v === 'boolean' ? (v ? 'true' : 'false') : String(v));

    function markup(lesson, values) {
        const done = solved[lesson.lc] || new Set();
        return `
        <div class="fl-hero" style="background:linear-gradient(135deg,${lesson.colors[0]},${lesson.colors[1]})">
            <div class="fl-face" role="button" tabindex="0" title="${esc(lesson.mascot)} says hi">${lesson.hero}</div>
            <div class="fl-hero-text">
                <h4>${esc(lesson.title)} <span class="fl-tag">LeetCode ${lesson.lc}</span></h4>
                <div class="fl-story">${esc(lesson.story)}</div>
                <div class="fl-bubble" aria-live="polite"></div>
            </div>
        </div>

        <div class="fl-cards">${lesson.cards.map(([h, body]) => `<div class="fl-card"><h6>${h}</h6><div>${body}</div></div>`).join('')}</div>

        <form class="fl-inputs fl-card">
            ${lesson.inputs.map(i => `<label>${esc(i.label)}<input name="${i.key}" value="${esc(values[i.key])}" autocomplete="off"></label>`).join('')}
            <button type="submit" class="fl-btn s">⚙ Load my input</button>
            ${lesson.inputs.some(i => i.useArray) ? '<button type="button" class="fl-btn o" data-act="mine">📥 Use my array</button>' : ''}
            <p class="fl-error" role="alert"></p>
        </form>

        <div class="fl-guess">
            <b>🎯 Your prediction:</b> ${esc(lesson.predict.q)}
            <input class="fl-guess-in" autocomplete="off" placeholder="?">
            <button type="button" class="fl-btn o" data-act="lock">🔒 Lock it in</button>
            <span class="fl-guess-msg">Predict first. It sticks better that way.</span>
        </div>

        <div class="fl-ctrl">
            <button type="button" class="fl-btn p" data-act="play">▶ Play</button>
            <button type="button" class="fl-btn s" data-act="next">⏭ Step</button>
            <button type="button" class="fl-btn o" data-act="back">⏮ Back</button>
            <button type="button" class="fl-btn o" data-act="nextop" hidden>⏩ Next operation</button>
            <div class="fl-speed">${[0.5, 1, 2, 4].map(s => `<button type="button" data-speed="${s}" class="${s === 1 ? 'on' : ''}">${s}×</button>`).join('')}</div>
            ${lesson.noClassic ? '' : '<button type="button" class="fl-btn o" data-act="classic">🧪 Classic visualizer</button>'}
            <button type="button" class="fl-btn o" data-act="return">↩ Return to Array</button>
        </div>

        <div class="fl-stage">
            <div class="fl-stage-t"><span>🛰️ Execution Console</span><span class="fl-count"></span></div>
            <div class="fl-scene"></div>
            <div class="fl-math"></div>
            <div class="fl-progress"><div></div></div>
        </div>

        <div class="fl-two">
            <div class="fl-code"><div class="fl-code-h">PYTHON · SYNCED WITH ${esc(lesson.mascot.toUpperCase())}</div>
                ${lesson.code.map(l => `<div class="ln">${paint(l)}</div>`).join('')}
            </div>
            <div class="fl-card"><h6>📡 Step log</h6><div class="fl-log"></div></div>
        </div>

        <div class="fl-final" hidden>
            <div class="fl-answer"></div>
            <div class="fl-cards two">
                <div class="fl-card"><h6>🪤 Interview traps</h6><div>${lesson.traps}</div></div>
                <div class="fl-card"><h6>🎤 Likely follow-up</h6><div>${lesson.ask}</div></div>
            </div>
        </div>

        <div class="fl-card">
            <h6>🔥 Challenge Zone: beat 5 test cases</h6>
            <div class="fl-note">Pick one, predict, then play it to the end. Edge cases are what interviewers love.</div>
            <div class="fl-chals">${lesson.challenges.map((c, i) => `
                <button type="button" class="fl-chal ${done.has(i) ? 'done' : ''}" data-chal="${i}">
                    <span>#${i + 1} ${esc(c.t)}</span><b>${esc(lesson.lc === 62 ? `${c.v.m} × ${c.v.n}` : Object.values(c.v)[0])}</b><small>${esc(c.h)}</small>
                </button>`).join('')}</div>
            <div class="fl-score">Cases cracked: <b>${done.size}</b> / ${lesson.challenges.length}</div>
        </div>`;
    }

    function open(lesson, opener, values, challenge) {
        stopCurrent();
        const main = document.getElementById('arrayContainer');
        const root = document.createElement('div');
        root.className = 'fl';

        if (!values) {
            values = Object.fromEntries(lesson.inputs.map(i => [i.key, i.value]));
            // Carry over what was already typed beside the button
            Object.entries(lesson.from || {}).forEach(([key, id]) => {
                const typed = document.getElementById(id)?.value.trim();
                if (typed) values[key] = typed;
            });
        }
        root.innerHTML = markup(lesson, values);
        main.innerHTML = '';
        main.appendChild(root);

        const $ = s => root.querySelector(s);
        const lines = root.querySelectorAll('.ln');
        let frames = [], answer, at = 0, shown = -1, timer = null, speed = 1, guess = null;

        function stop() {
            clearTimeout(timer);
            timer = null;
            $('[data-act="play"]').textContent = '▶ Play';
        }
        stopCurrent = stop;

        function say(html, mood) {
            const bubble = $('.fl-bubble'), face = $('.fl-face');
            bubble.innerHTML = html;
            bubble.classList.remove('pop'); face.className = 'fl-face';
            void bubble.offsetWidth; // restart the CSS animations
            bubble.classList.add('pop');
            if (mood) face.classList.add(mood);
        }

        // A new input (or a replay) deserves a new prediction
        function unlock() {
            guess = null;
            $('.fl-guess-in').value = '';
            $('.fl-guess-in').disabled = $('[data-act="lock"]').disabled = false;
            $('.fl-guess-msg').textContent = 'Predict first. It sticks better that way.';
        }

        function finish() {
            const expected = answerText(lesson.predict.of(answer));
            const right = guess !== null && guess.toLowerCase().replace(/\s/g, '') === expected.toLowerCase();
            $('.fl-final').hidden = false;
            $('.fl-answer').innerHTML = `Answer: <b>${esc(answerText(answer))}</b>` + (guess === null ? ''
                : `<div>${right ? '🥳 Your prediction was correct. Interview mode: unlocked.' : `🙃 You predicted ${esc(guess)}. Step back and find where it differs.`}</div>`);
            if (challenge !== undefined) {
                (solved[lesson.lc] = solved[lesson.lc] || new Set()).add(challenge);
                $(`[data-chal="${challenge}"]`).classList.add('done');
                $('.fl-score b').textContent = solved[lesson.lc].size;
            }
            confetti(root);
        }

        function show(n) {
            at = Math.max(0, Math.min(n, frames.length - 1));
            const frame = frames[at];
            say(frame.say, frame.mood);
            $('.fl-scene').innerHTML = typeof frame.scene === 'function' ? frame.scene() : frame.scene;
            $('.fl-math').textContent = frame.math;
            $('.fl-count').textContent = `Step ${at + 1} / ${frames.length}`;
            $('.fl-progress div').style.width = ((at + 1) / frames.length) * 100 + '%';
            lines.forEach((line, i) => line.classList.toggle('on', frame.line.includes(i)));
            // Long listings scroll inside their own panel to the executing line
            const panel = $('.fl-code'), current = lines[frame.line[0]];
            if (current && panel.scrollHeight > panel.clientHeight) {
                panel.scrollTop += current.getBoundingClientRect().top - panel.getBoundingClientRect().top - panel.clientHeight / 3;
            }

            const log = $('.fl-log');
            while (shown > at) { log.lastElementChild.remove(); shown--; }
            while (shown < at) {
                shown++;
                const item = document.createElement('div');
                item.className = frames[shown].mood;
                const step = frames[shown];
                const head = document.createElement('b');
                head.textContent = `Step ${shown + 1}` + (step.line.length
                    ? ` · line ${step.line.map(l => l + 1).join(', ')}: ${lesson.code[step.line[step.line.length - 1]].trim()}` : '');
                const body = document.createElement('pre');
                body.textContent = step.detail;
                item.append(head, body);
                if (step.op && step.op !== frames[shown - 1]?.op) {
                    const title = document.createElement('h6');
                    title.textContent = step.op;
                    item.prepend(title);
                }
                log.appendChild(item);
            }
            log.scrollTop = log.scrollHeight;
            if (at === frames.length - 1 && $('.fl-final').hidden) finish();
        }

        function play() {
            if (at >= frames.length - 1) {
                $('.fl-final').hidden = true;
                unlock();
                show(0);
            }
            $('[data-act="play"]').textContent = '⏸ Pause';
            const tick = () => {
                // Another tool took over the main area: stop quietly
                if (!root.isConnected || at >= frames.length - 1) return stop();
                show(at + 1);
                timer = setTimeout(tick, 1600 / speed);
            };
            timer = setTimeout(tick, 1600 / speed);
        }

        function load(next) {
            try {
                const result = lesson.run(next);
                stop();
                ({ frames, answer } = result);
                $('[data-act="nextop"]').hidden = !frames.some(f => f.opEnd);
                $('.fl-error').textContent = '';
                $('.fl-final').hidden = true;
                $('.fl-log').innerHTML = '';
                shown = -1;
                unlock();
                show(0);
                return true;
            } catch (error) {
                $('.fl-error').textContent = '⚠ ' + error.message;
                return false;
            }
        }

        const typed = () => Object.fromEntries(new FormData($('.fl-inputs')));

        function leave() {
            stop();
            main.innerHTML = '';
            _render.refresh();
        }

        $('.fl-inputs').addEventListener('submit', e => {
            e.preventDefault();
            challenge = undefined;
            if (load(typed())) play();
        });

        // Keep the page's keyboard shortcuts from firing while typing here
        root.addEventListener('keydown', e => {
            e.stopPropagation();
            if (e.key === 'Enter' && e.target.matches('.fl-guess-in')) $('[data-act="lock"]').click();
            if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.fl-face')) { e.preventDefault(); e.target.click(); }
        });

        root.addEventListener('click', e => {
            if (e.target.closest('.fl-face')) {
                return say(pick(['Explain your approach <b>before</b> you code. 🗣️', 'State brute force first, then optimise. 📉',
                    'Always dry-run one edge case out loud. 🧪', 'Complexity question incoming… be ready. ⏱️']), 'happy');
            }
            const speedButton = e.target.closest('[data-speed]');
            if (speedButton) {
                speed = +speedButton.dataset.speed;
                root.querySelectorAll('[data-speed]').forEach(b => b.classList.toggle('on', b === speedButton));
                return;
            }
            const chal = e.target.closest('[data-chal]');
            if (chal) {
                const i = +chal.dataset.chal;
                return open(lesson, opener, lesson.challenges[i].v, i);
            }
            const act = e.target.closest('[data-act]')?.dataset.act;
            if (act === 'play') return timer ? stop() : play();
            if (act === 'next' || act === 'back') { stop(); return show(at + (act === 'next' ? 1 : -1)); }
            if (act === 'nextop') {
                stop();
                const end = frames.findIndex((f, i) => i > at && f.opEnd);
                return show(end < 0 ? frames.length - 1 : end);
            }
            if (act === 'lock') {
                const value = $('.fl-guess-in').value.trim();
                if (!value) return void ($('.fl-guess-msg').textContent = 'Type a prediction first.');
                guess = value;
                $('.fl-guess-in').disabled = e.target.closest('button').disabled = true;
                $('.fl-guess-msg').textContent = `Locked: ${value} 🔒 Now press Play.`;
                return say(`Bold prediction: <b>${esc(value)}</b>. Let us trace it. 🧐`, 'think');
            }
            if (act === 'mine') {
                if (!myArray.length) return void ($('.fl-error').textContent = '⚠ Your array is empty.');
                $(`[name="${lesson.inputs.find(i => i.useArray).key}"]`).value = myArray.join(',');
                challenge = undefined;
                return void (load(typed()) && play());
            }
            if (act === 'return') return leave();
            if (act === 'classic') {
                leave();
                runOriginal(opener);
            }
        });

        // A bad pre-filled value (typed beside the button) still shows the default lesson
        if (!load(values)) {
            const message = $('.fl-error').textContent;
            load(Object.fromEntries(lesson.inputs.map(i => [i.key, i.value])));
            $('.fl-error').textContent = message;
        }
        const first = frames[0].say;
        say(`Hi, I’m <b>${esc(lesson.mascot)}</b>! ${first} <b>Predict first, then press Play.</b>`);
        main.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Clicking a problem button opens its lesson. "Classic visualizer"
    // inside the lesson lets the button do its original job.
    let passThrough = false;
    window.addEventListener('click', event => {
        if (passThrough) return;
        const button = event.target.closest('button');
        const lesson = button && lessons.find(l => l.button === button.id);
        if (!lesson) return;
        event.stopImmediatePropagation();
        event.preventDefault();
        open(lesson, button);
    }, true);

    function runOriginal(button) {
        passThrough = true;
        try {
            button.click();
        } finally {
            passThrough = false;
        }
    }
})();
