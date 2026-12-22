// ================================================================
// MODULE: FUN LESSONS (player)
// Clicking a LeetCode Problem-IV button plays the frames produced by
// 41_fun_lessons_data.js
// ================================================================
(function () {
    const { lessons, esc } = window.FunLessons;
    let close = null; // closes the open lesson

    function el(tag, className, html) {
        const node = document.createElement(tag);
        node.className = className;
        if (html !== undefined) node.innerHTML = html;
        return node;
    }

    function confetti(box) {
        const bits = ['🎉', '✨', '🍌', '⭐', '🎈', '🍕'];
        for (let i = 0; i < 36; i++) {
            const bit = el('i', 'fl-confetti', bits[i % bits.length]);
            bit.style.left = Math.random() * 100 + '%';
            bit.style.animationDelay = Math.random() * 0.8 + 's';
            box.appendChild(bit);
            setTimeout(() => bit.remove(), 3600);
        }
    }

    function open(lesson, opener) {
        if (close) close();

        const overlay = el('div', 'fl-overlay');
        overlay.innerHTML = `
        <div class="fl-card" role="dialog" aria-modal="true" aria-label="${esc(lesson.title)}">
            <button type="button" class="fl-x" aria-label="Close">✖</button>
            <h4>${lesson.hero} ${esc(lesson.title)} <span class="fl-tag">LeetCode ${lesson.lc}</span></h4>
            <p class="fl-story">${esc(lesson.story)}</p>
            <button type="button" class="fl-btn fl-go">🚀 Skip to the visualizer</button>
            <form class="fl-inputs">
                ${lesson.inputs.map(i => `<label>${esc(i.label)}<input name="${i.key}" value="${esc(i.value)}" autocomplete="off"></label>`).join('')}
                <button type="submit" class="fl-btn">🎬 Run my input</button>
                ${lesson.inputs.some(i => i.useArray) ? '<button type="button" class="fl-btn alt" data-act="mine">📥 Use my array</button>' : ''}
            </form>
            <p class="fl-error" role="alert"></p>
            <div class="fl-main">
                <div>
                    <div class="fl-talk"><span class="fl-hero">${lesson.hero}</span><p class="fl-say" aria-live="polite"></p></div>
                    <div class="fl-stage"></div>
                    <div class="fl-controls">
                        <button type="button" class="fl-btn alt" data-act="first">⏮ Restart</button>
                        <button type="button" class="fl-btn alt" data-act="back">◀ Back</button>
                        <button type="button" class="fl-btn" data-act="play"></button>
                        <button type="button" class="fl-btn alt" data-act="next">Next ▶</button>
                        <label>Speed <select class="fl-speed">
                            <option value="3000">🐢 slow</option>
                            <option value="1700" selected>🐇 normal</option>
                            <option value="800">🚀 crazy</option>
                        </select></label>
                        <span class="fl-count"></span>
                    </div>
                    <div class="fl-progress"><div></div></div>
                </div>
                <pre class="fl-code">${lesson.code.map(c => `<code>${esc(c)}</code>`).join('')}</pre>
            </div>
            <div class="fl-notes">
                <div><b>💡 Aha!</b> ${esc(lesson.insight)}</div>
                <div><b>⏱ Big-O</b> ${esc(lesson.complexity)}</div>
                <div><b>🪤 Traps</b> ${esc(lesson.traps)}</div>
                <div><b>🎤 Interview</b> ${esc(lesson.ask)}</div>
            </div>
            <div class="fl-quiz"><b>🧠 Pop quiz:</b> ${esc(lesson.quiz.q)}
                <span>${lesson.quiz.options.map((o, i) => `<button type="button" class="fl-btn alt" data-quiz="${i}">${esc(o)}</button>`).join('')}</span>
                <em aria-live="polite"></em>
            </div>
        </div>`;

        const $ = s => overlay.querySelector(s);
        Object.entries(lesson.from || {}).forEach(([key, id]) => {
            const typed = document.getElementById(id)?.value.trim();
            if (typed) $(`[name="${key}"]`).value = typed;
        });
        const lines = overlay.querySelectorAll('.fl-code code');
        const playBtn = $('[data-act="play"]');
        let frames = [], at = 0, timer = null;

        function stop() {
            clearTimeout(timer);
            timer = null;
            playBtn.textContent = '▶ Play';
        }

        function show(n) {
            at = Math.max(0, Math.min(n, frames.length - 1));
            const frame = frames[at];
            $('.fl-say').textContent = frame.say;
            $('.fl-stage').innerHTML = frame.scene;
            $('.fl-count').textContent = `Step ${at + 1} / ${frames.length}`;
            $('.fl-progress div').style.width = ((at + 1) / frames.length) * 100 + '%';
            lines.forEach((line, i) => line.classList.toggle('on', frame.line.includes(i)));
            const talk = $('.fl-talk');
            talk.className = 'fl-talk';
            void talk.offsetWidth; // restart the CSS animation
            talk.className = 'fl-talk ' + (frame.mood || 'pop');
            if (frame.mood === 'party') confetti($('.fl-card'));
        }

        function play() {
            if (at >= frames.length - 1) show(0);
            playBtn.textContent = '⏸ Pause';
            const tick = () => {
                if (at >= frames.length - 1) return stop();
                show(at + 1);
                timer = setTimeout(tick, +$('.fl-speed').value);
            };
            timer = setTimeout(tick, +$('.fl-speed').value);
        }

        function load() {
            stop();
            const values = Object.fromEntries(new FormData($('.fl-inputs')));
            try {
                frames = lesson.run(values).frames;
                $('.fl-error').textContent = '';
                show(0);
                play();
            } catch (error) {
                $('.fl-error').textContent = '🙊 ' + error.message;
            }
        }

        $('.fl-inputs').addEventListener('submit', e => { e.preventDefault(); load(); });

        overlay.addEventListener('click', e => {
            if (e.target === overlay || e.target.closest('.fl-x')) return close();
            if (e.target.closest('.fl-go')) {
                close();
                return runOriginal(opener);
            }
            const quiz = e.target.closest('[data-quiz]');
            if (quiz) {
                const right = +quiz.dataset.quiz === lesson.quiz.answer;
                $('.fl-quiz em').textContent = right ? '🥳 Correct! Your interviewer is impressed.' : '🙃 Nope! Watch the cartoon again and retry.';
                if (right) confetti($('.fl-card'));
                return;
            }
            const act = e.target.closest('[data-act]')?.dataset.act;
            if (act === 'play') return timer ? stop() : play();
            if (act === 'mine') {
                if (!myArray.length) return void ($('.fl-error').textContent = '🙊 Your array is empty.');
                $(`[name="${lesson.inputs.find(i => i.useArray).key}"]`).value = myArray.join(',');
                return load();
            }
            if (act) {
                stop();
                show(act === 'first' ? 0 : at + (act === 'next' ? 1 : -1));
            }
        });

        // Keep the page's keyboard shortcuts from firing while a lesson is open
        const onKey = e => {
            e.stopPropagation();
            if (e.key === 'Escape') close();
        };
        window.addEventListener('keydown', onKey, true);

        close = () => {
            stop();
            window.removeEventListener('keydown', onKey, true);
            overlay.remove();
            close = null;
            opener.focus({ preventScroll: true });
        };

        document.body.appendChild(overlay);
        load();
        $('.fl-x').focus({ preventScroll: true });
    }

    // Clicking a problem button plays its cartoon first. "Skip to the
    // visualizer" then lets the button do its original job.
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
