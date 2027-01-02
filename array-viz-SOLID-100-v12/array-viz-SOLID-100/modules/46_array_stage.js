// ================================================================
// MODULE: ARRAY STAGE
// Teaching layer over the main array view: a declaration line, a
// memory-address inspector and optional negative indices. It only
// reads the boxes that renderArray() and the animations draw.
// ================================================================
(function () {
    const box = document.getElementById('arrayContainer');
    if (!box) return;
    const SIZE = 4; // bytes in one int

    const head = document.createElement('div');
    head.className = 'array-head';
    head.innerHTML = `
        <div class="ah-top">
            <div class="ah-decl"></div>
            <div class="ah-chips">
                <button type="button" data-show="show-addr" aria-pressed="false">📍 Memory addresses</button>
                <button type="button" data-show="show-neg" aria-pressed="false">➖ Negative index</button>
            </div>
        </div>
        <div class="ah-inspect" aria-live="polite"></div>`;
    box.before(head);

    const cells = () => [...box.querySelectorAll(':scope > .array-element')];
    const value = cell => cell.querySelector(':scope > .element-value')?.textContent.trim() ?? '';
    const base = () => parseInt(document.getElementById('memoryAddress')?.textContent, 16) || 0x1000;
    const hex = n => '0x' + n.toString(16).toUpperCase();
    let picked = null;

    const write = (el, html) => { if (el.innerHTML !== html) el.innerHTML = html; };
    const esc = v => v.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

    function inspect(all) {
        const i = all.indexOf(picked);
        write(head.querySelector('.ah-inspect'), i < 0
            ? '<em>👆 Point at or tap a box to see how the computer finds it.</em>'
            : `<span>arr[${i}] = ${esc(value(all[i]))}</span><span>arr[${i - all.length}] in Python</span>` +
              `<span>address = ${hex(base())} + ${i} × ${SIZE} = ${hex(base() + i * SIZE)}</span><span>⚡ read in O(1)</span>`);
    }

    function update() {
        const all = cells();
        head.classList.toggle('on', all.length > 0);
        if (!all.length) return;
        const values = all.map(value);
        const type = values.every(v => /^-?\d+$/.test(v)) ? 'int' : values.every(v => v !== '' && !isNaN(v)) ? 'float' : 'object';
        const shown = values.slice(0, 12).map(esc).join(', ') + (values.length > 12 ? ', …' : '');
        write(head.querySelector('.ah-decl'), `<b>${type}</b> arr[<i>${all.length}</i>] = { ${shown} };`);
        all.forEach((cell, i) => {
            const addr = hex(base() + i * SIZE), neg = `[${i - all.length}]`;
            if (cell.dataset.addr !== addr) cell.dataset.addr = addr;
            if (cell.dataset.neg !== neg) cell.dataset.neg = neg;
        });
        inspect(all);
    }

    function pick(event) {
        const cell = event.target.closest('.array-element');
        if (!cell || cell.parentElement !== box) return;
        picked?.classList.remove('is-picked');
        picked = cell;
        cell.classList.add('is-picked');
        inspect(cells());
    }
    box.addEventListener('mouseover', pick);
    box.addEventListener('click', pick);

    head.addEventListener('click', event => {
        const button = event.target.closest('[data-show]');
        if (!button) return;
        button.setAttribute('aria-pressed', box.classList.toggle(button.dataset.show));
    });

    new MutationObserver(update).observe(box, { childList: true, subtree: true, characterData: true });
    update();
})();
