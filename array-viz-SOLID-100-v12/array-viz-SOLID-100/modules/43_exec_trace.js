// ================================================================
// MODULE: EXECUTION TRACE
// The Python panel sits below each animation, so the highlighted line
// can be off screen. This mirrors it into a "now executing" bar inside
// the animation console of every LeetCode Problem-IV screen.
// ================================================================
(function () {
    // [screen, its animation console, where the bar goes inside it]
    const SCREENS = [
        ['.fl', '.fl-stage', '.fl-scene'],
        ['.dw', '.dw-stage', '.dw-strip'],
        ['.mc-wrap', '.mc-stage', '.mc-lane-label'],
        ['.coin-change-container', '.coin-change-explanation', null]
    ];
    const main = document.getElementById('arrayContainer');
    if (!main) return;

    function update() {
        SCREENS.forEach(([screen, consoleSel, beforeSel]) => {
            const root = main.querySelector(screen);
            const stage = root && root.querySelector(consoleSel);
            if (!stage) return;
            let bar = stage.querySelector('.exec-now');
            if (!bar) {
                bar = document.createElement('div');
                bar.className = 'exec-now';
                bar.innerHTML = '<small></small><span></span>';
                stage.insertBefore(bar, beforeSel ? stage.querySelector(beforeSel) : stage.firstChild);
            }
            const all = [...root.querySelectorAll('.ln')];
            const on = all.filter(line => line.classList.contains('on'));
            const head = on.length ? `▶ LINE ${on.map(l => all.indexOf(l) + 1).join(', ')}` : '⏸ IDLE';
            const code = on.length ? on.map(l => l.textContent.trim()).join('\n') : 'no line is running right now';
            // Only write on change, so this does not retrigger the observer forever
            if (bar.firstChild.textContent !== head) bar.firstChild.textContent = head;
            if (bar.lastChild.textContent !== code) bar.lastChild.textContent = code;
        });
    }

    new MutationObserver(update).observe(main, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
})();
