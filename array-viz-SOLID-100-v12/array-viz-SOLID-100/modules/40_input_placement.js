// ================================================================
// MODULE: INPUT PLACEMENT
// When a button opens an input panel, move that panel directly below
// the button, so the user does not have to scroll to find it.
// Works for every button: it watches what a click reveals.
// ================================================================
(function () {
    const FIELDS = 'input:not([type="hidden"]), textarea, select';
    const panelsByButton = new WeakMap();

    const isShown = el => el.style.display !== 'none' && !el.classList.contains('d-none');

    function revealedPanels(records, button) {
        const found = new Set();
        records.forEach(({ target }) => {
            if (!isShown(target) || target.contains(button)) return;
            // Visualizations stay in the main area; they are too wide for the side panel
            if (target.closest('#arrayContainer, .modal')) return;
            if (target.matches('.tab-pane, body')) return;
            if (target.matches(FIELDS) || target.querySelector(FIELDS)) found.add(target);
        });
        // Keep only the outermost panels
        return [...found].filter(el => ![...found].some(o => o !== el && o.contains(el)));
    }

    function placeBelow(button, panels, startY) {
        const row = button.closest('.input-group, .btn-group') || button;
        const focused = document.activeElement;
        let anchor = row;
        panels.forEach(panel => {
            if (panel.contains(row)) return;
            if (anchor.nextElementSibling !== panel) anchor.after(panel);
            anchor = panel;
        });
        if (anchor === row) return;
        // Moving a node drops focus, so restore it (or focus the first field)
        const target = panels.some(p => p.contains(focused))
            ? focused
            : panels[0].querySelector(FIELDS) || panels[0];
        target.focus({ preventScroll: true });
        // The handler may already be scrolling to the old position: stop that first
        window.scrollTo({ top: startY, behavior: 'instant' });
        panels[0].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    document.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button || button.closest('.modal, [data-bs-toggle], .fl-overlay, .fl-open')) return;

        const main = document.getElementById('arrayContainer');
        const hadFields = !!main?.querySelector(FIELDS);
        const startY = window.scrollY;
        // The callback can run before the timeout below, so collect in both places
        const records = [];
        const observer = new MutationObserver(list => records.push(...list));
        observer.observe(document.body, {
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class']
        });

        // Runs after the button's own click handlers
        setTimeout(() => {
            let panels = revealedPanels(records.concat(observer.takeRecords()), button);
            observer.disconnect();
            if (panels.length) panelsByButton.set(button, panels);
            else panels = (panelsByButton.get(button) || []).filter(p => p.isConnected && isShown(p));
            if (panels.length) {
                placeBelow(button, panels, startY);
            } else if (main && !hadFields && !main.contains(button) && main.querySelector(FIELDS)) {
                // Some tools build their inputs in the main area instead: scroll to them
                main.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 0);
    }, true);
})();
