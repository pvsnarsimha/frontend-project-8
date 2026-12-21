// ============================================================
// MODULE: 02_CRUD_CORE.js  (SOLID-refactored)
// Create, Insert, Read, Update, Delete, Slice, Resize, Notify, Blink helpers
//
// SOLID principles applied:
//   S — every handler delegates a single concern to a service
//   O — blink strategies registered via AnimationStrategyRegistry
//   L — CreateOperation / DeleteOperation extend BaseOperation
//   I — handlers use IArrayWriter/IArrayReader, not raw myArray
//   D — all services resolved from DIContainer, not called directly
// ============================================================

// ── Resolve services once (D — Dependency Inversion) ──────────
var _state = DIContainer.resolve('ArrayStateManager');
var _notify = DIContainer.resolve('NotificationService');
var _log = DIContainer.resolve('OperationLogger');
var _render = DIContainer.resolve('RenderService');
var _valid = DIContainer.resolve('ValidationService');
var _write = DIContainer.resolve('IArrayWriter');
var _read = DIContainer.resolve('IArrayReader');
var _anim = DIContainer.resolve('IAnimatable');

// ── O — Register blink strategies so callers never branch ─────
AnimationStrategyRegistry.register('blinkError', (dur = 5000) => {
    blinkAllElements('error', dur);
});
AnimationStrategyRegistry.register('blinkWarning', (dur = 5000) => {
    blinkAllElements('warning', dur);
});
AnimationStrategyRegistry.register('blinkFound', (indices, dur = 5000) => {
    blinkFoundElements(indices, dur);
});


// ─────────────────────────────────────────────────────────────
// L — Liskov: concrete operations extend BaseOperation
// ─────────────────────────────────────────────────────────────

class CreateOperation extends BaseOperation {
    canExecute(value) {
        if (!value) {
            _notify.warning('Please enter a value to add');
            return false;
        }
        return true;
    }
    execute(value) {
        _write.append(value);
        _render.refresh();
        _render.highlight(_read.getLength() - 1, 'create');
        _log.success(`Added "${value}" to the array`);
    }
}

class InsertOperation extends BaseOperation {
    canExecute({ index, value }) {
        if (isNaN(index) || index < 0 || index > _read.getLength()) {
            _notify.danger('Please enter a valid index');
            return false;
        }
        if (!value) {
            _notify.warning('Please enter a value to insert');
            return false;
        }
        return true;
    }
    execute({ index, value }) {
        _write.insertAt(index, value);
        _render.refresh();
        _render.highlight(index, 'create');
        _log.success(`Inserted "${value}" at index ${index}`);
    }
}

class DeleteByIndexOperation extends BaseOperation {
    canExecute(index) {
        return this.requireValidIndex(index);
    }
    execute(index) {
        const deletedValue = _read.getElement(index);
        _render.highlight(index, 'delete', () => {
            _write.removeAt(index);
            _render.refresh();
            _log.danger(`Deleted value "${deletedValue}" at index ${index}`);
        });
    }
}

class UpdateByIndexOperation extends BaseOperation {
    canExecute({ index, value }) {
        const check = _valid.validateIndex(index);
        if (!check.valid) { _notify.danger(check.message); return false; }
        if (!value) { _notify.warning('Please enter a new value'); return false; }
        return true;
    }
    execute({ index, value }) {
        const oldValue = _read.getElement(index);
        _write.setElement(index, value);
        _render.refresh();
        _render.highlight(index, 'update');
        _log.warning(`Updated index ${index} from "${oldValue}" to "${value}"`);
    }
}

// Register operations (O — Open/Closed: new ops without touching existing ones)
OperationRegistry.register('create',          (v)    => new CreateOperation().run(v));
OperationRegistry.register('insert',          (p)    => new InsertOperation().run(p));
OperationRegistry.register('deleteByIndex',   (i)    => new DeleteByIndexOperation().run(i));
OperationRegistry.register('updateByIndex',   (p)    => new UpdateByIndexOperation().run(p));


// ─────────────────────────────────────────────────────────────
// S — Single Responsibility: each handler reads ONE input,
//     delegates ALL logic to a service or operation.
// ─────────────────────────────────────────────────────────────

function handleCreate() {
    const value = createValue.value.trim();
    OperationRegistry.execute('create', value);
    if (value) createValue.value = '';
}

function handleCreateRandom() {
    const pool  = ['Apple','Banana','Cherry','Date','Elderberry','Fig','Grape','Honeydew'];
    const value = pool[Math.floor(Math.random() * pool.length)];
    OperationRegistry.execute('create', value);
}

function handleCreateArrayFromRange() {
    const size = parseInt(arraySize.value);
    if (isNaN(size) || size < 1 || size > 50) {
        _notify.danger('Please enter a valid size between 1 and 50');
        arraySize.focus();
        return;
    }
    _write.replaceAll(Array.from({ length: size }, (_, i) => i.toString()));
    _render.refresh();
    arraySize.value = '';
    _render.highlightMany([...Array(size).keys()], 'create', 100);
    _log.success(`Created new array with ${size} elements (0 to ${size - 1})`);
}

function handleResizeArray() {
    const newSize = parseInt(resizeSize.value);
    if (isNaN(newSize) || newSize < 1 || newSize > 100) {
        _notify.danger('Please enter a valid size between 1 and 100');
        resizeSize.focus();
        return;
    }
    if (_read.isEmpty()) {
        _notify.warning('Array is empty. Please create an array first.');
        return;
    }
    const oldSize = _read.getLength();
    if (newSize === oldSize) {
        _notify.info(`Array is already size ${newSize}`);
        return;
    }
    if (newSize > oldSize) {
        for (let i = oldSize; i < newSize; i++) _write.append(i.toString());
        _render.refresh();
        _render.highlightMany(
            Array.from({ length: newSize - oldSize }, (_, k) => oldSize + k),
            'create', 100
        );
        _log.success(`Resized array from ${oldSize} to ${newSize} (extended by ${newSize - oldSize} elements)`);
    } else {
        const arr     = _read.getArray();
        const removed = arr.slice(newSize).join(', ');
        _write.replaceAll(arr.slice(0, newSize));
        _render.refresh();
        _log.warning(`Resized array from ${oldSize} to ${newSize} (removed ${oldSize - newSize} elements: ${removed})`);
    }
    resizeSize.value = '';
}

function handleSlice() {
    if (_read.isEmpty()) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    const start = sliceStart.value === '' ? 0 : parseInt(sliceStart.value);
    const end   = sliceEnd.value   === '' ? _read.getLength() : parseInt(sliceEnd.value);

    if (isNaN(start) || start < 0 || start >= _read.getLength()) {
        _notify.danger('Please enter a valid start index');
        sliceStart.focus();
        return;
    }
    if (isNaN(end) || end < start || end > _read.getLength()) {
        _notify.danger('Please enter a valid end index');
        sliceEnd.focus();
        return;
    }
    const sub = _read.getArray().slice(start, end);
    if (sub.length === 0) {
        _notify.warning('The subarray is empty. Please select different indices.');
        return;
    }
    if (!isSubarray) originalArray = _read.getArray();
    _write.replaceAll(sub);
    isSubarray = true;
    _render.refresh();
    sliceStart.value = '';
    sliceEnd.value   = '';
    _render.highlightMany([...Array(sub.length).keys()], 'search', 100);
    _log.success(`Created subarray from index ${start} to ${end}`);
}

function handleResetArray() {
    if ((!isSubarray && !isCurrentlySorted) || (originalArray.length === 0 && sortedArrayBackup.length === 0)) {
        _notify.info('No original array to reset to');
        return;
    }
    if (isSubarray && originalArray.length > 0) {
        _write.replaceAll(originalArray);
        isSubarray      = false;
        originalArray   = [];
    } else if (isCurrentlySorted && sortedArrayBackup.length > 0) {
        _write.replaceAll(sortedArrayBackup);
        isCurrentlySorted  = false;
        sortedArrayBackup  = [];
    }
    _render.refresh();
    _render.highlightMany([..._read.getArray().keys()], 'create', 100);
    _log.info('Reset to original array');
}

function handleInsert() {
    const index = parseInt(insertIndex.value);
    const value = insertValue.value.trim();
    OperationRegistry.execute('insert', { index, value });
    if (!isNaN(index) && value) {
        insertIndex.value = '';
        insertValue.value = '';
    }
}

function handleRead() {
    const index = parseInt(readIndex.value);
    const check = _valid.validateIndex(index);
    if (!check.valid) { _notify.danger(check.message); readIndex.focus(); return; }
    _render.highlight(index, 'read');
    readIndex.value = '';
    _log.info(`Read value at index ${index}: "${_read.getElement(index)}"`);
}

function handleUpdate() {
    const index = parseInt(updateIndex.value);
    const value = updateValue.value.trim();
    OperationRegistry.execute('updateByIndex', { index, value });
    if (!isNaN(index) && value) {
        updateIndex.value = '';
        updateValue.value = '';
    }
}

function handleUpdateByElement() {
    const element  = updateElement.value.trim();
    const newValue = updateNewValue.value.trim();
    if (!element)  { _notify.warning('Please enter an element to update');  updateElement.focus();  return; }
    if (!newValue) { _notify.warning('Please enter a new value');            updateNewValue.focus(); return; }

    const arr     = _read.getArray();
    const toFind  = !isNaN(element)  ? Number(element)  : element;
    const toSet   = !isNaN(newValue) ? Number(newValue) : newValue;
    const indices = arr.reduce((acc, v, i) => (v == toFind ? [...acc, i] : acc), []);

    if (indices.length === 0) { _notify.danger(`Element "${element}" not found`); return; }

    indices.forEach(i => _write.setElement(i, toSet));
    _render.refresh();
    indices.forEach(i => _render.highlight(i, 'update'));
    updateElement.value  = '';
    updateNewValue.value = '';
    _log.warning(`Updated ${indices.length} occurrence(s) of "${element}" to "${newValue}"`);
}

function handleDelete() {
    const index = parseInt(deleteIndex.value);
    OperationRegistry.execute('deleteByIndex', index);
    if (!isNaN(index)) deleteIndex.value = '';
}

function handleDeleteByElement() {
    const element = deleteElement.value.trim();
    if (!element) { _notify.warning('Please enter an element to delete'); deleteElement.focus(); return; }

    const arr     = _read.getArray();
    const indices = arr.reduce((acc, v, i) => (String(v) === element || v == element ? [i, ...acc] : acc), []);
    if (indices.length === 0) { _notify.danger(`Element "${element}" not found`); return; }

    let done = 0;
    indices.forEach((idx, k) => {
        setTimeout(() => {
            _render.highlight(idx, 'delete', () => {
                _write.removeAt(idx);
                done++;
                if (done === indices.length) {
                    _render.refresh();
                    deleteElement.value = '';
                    _log.danger(`Deleted ${indices.length} occurrence(s) of "${element}"`);
                }
            });
        }, k * 300);
    });
}

function handleClearArray() {
    if (_read.isEmpty()) { _notify.info('Array is already empty'); return; }
    const els = document.querySelectorAll('.array-element');
    els.forEach((el, i) => setTimeout(() => el.classList.add('slide-out'), i * 100));
    setTimeout(() => {
        _write.clear();
        originalArray          = [];
        originalArrayForShift  = [];
        isSubarray             = false;
        isShifted              = false;
        _render.refresh();
        _log.danger('Cleared the entire array');
    }, els.length * 100 + 500);
}

function handleSearch() {
    if (_read.isEmpty()) { _notify.warning('Array is empty. Please initialize array first.'); return; }
    const element = searchElement.value.trim();
    if (!element) { _notify.warning('Please enter an element to search'); searchElement.focus(); return; }

    const arr   = _read.getArray();
    const query = arr.every(v => !isNaN(v)) && !isNaN(element) ? Number(element) : element;
    const hits  = arr.reduce((acc, v, i) => (v == query ? [...acc, i] : acc), []);

    if (hits.length === 0) {
        searchResults.innerHTML = `<p class="text-center mb-0 text-danger">Element "${element}" not found</p>`;
        _notify.danger(`Element "${element}" not found`);
        AnimationStrategyRegistry.run('blinkError');
        return;
    }
    hits.forEach(i => _render.highlight(i, 'search'));
    AnimationStrategyRegistry.run('blinkFound', hits);
    searchResults.innerHTML = `
        <p class="mb-2 text-success">Found "${element}" at ${hits.length} position(s):</p>
        <p class="mb-0">${hits.map(i => `Index [${i}]`).join(', ')}</p>`;
    searchElement.value = '';
    _notify.success(`Element "${element}" found at ${hits.length} position(s)`);
    _log.info(`Searched for "${element}" — found at indices: ${hits.join(', ')}`);
}

function handleSearchByIndex() {
    const index = parseInt(searchIndex.value);
    const check = _valid.validateIndex(index);
    if (!check.valid) { _notify.danger(check.message); searchIndex.focus(); return; }
    const value = _read.getElement(index);
    _render.highlight(index, 'search');
    searchResults.innerHTML = `<p class="mb-0">Value at index ${index} is: "${value}"</p>`;
    searchIndex.value = '';
    _log.info(`Searched index ${index} — found: "${value}"`);
}


// ─────────────────────────────────────────────────────────────
// Blink helpers (delegated to by AnimationStrategyRegistry)
// S: each function has one visual job only
// ─────────────────────────────────────────────────────────────

function blinkFoundElements(indices, duration = 5000) {
    const elements  = document.querySelectorAll('.array-element');
    let   blinkCount = 0;
    const maxBlinks  = 10;
    const iv = setInterval(() => {
        indices.forEach(i => {
            if (!elements[i]) return;
            if (blinkCount % 2 === 0) {
                Object.assign(elements[i].style, { backgroundColor:'#28a745', color:'white', transform:'scale(1.1)', boxShadow:'0 0 10px #28a745' });
            } else {
                Object.assign(elements[i].style, { backgroundColor:'', color:'', transform:'', boxShadow:'' });
            }
        });
        if (++blinkCount >= maxBlinks) {
            clearInterval(iv);
            setTimeout(() => indices.forEach(i => _render.highlight(i, 'search')), 100);
        }
    }, duration / maxBlinks);
}

function blinkAllElements(type, duration = 5000) {
    const elements = document.querySelectorAll('.array-element');
    const originals = [...elements].map(el => ({
        backgroundColor: el.style.backgroundColor,
        color:           el.style.color,
        transform:       el.style.transform,
        boxShadow:       el.style.boxShadow,
    }));
    const color = type === 'error' ? '#dc3545' : '#ffc107';
    const glow  = `0 0 10px ${color}`;
    let blinkCount = 0;
    const maxBlinks = 10;
    const iv = setInterval(() => {
        elements.forEach((el, i) => {
            if (blinkCount % 2 === 0) {
                Object.assign(el.style, { backgroundColor: color, color:'white', transform:'scale(1.05)', boxShadow: glow });
            } else {
                Object.assign(el.style, originals[i]);
            }
        });
        if (++blinkCount >= maxBlinks) {
            clearInterval(iv);
            setTimeout(() => elements.forEach((el, i) => Object.assign(el.style, originals[i])), 100);
        }
    }, duration / maxBlinks);
}

// ── showNotification is still needed for legacy callers in other modules ──
// (NotificationService wraps this; this definition is the canonical one)
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.custom-notification');
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.className = `custom-notification alert alert-${type === 'error' ? 'danger' : type} fade show`;
    el.innerHTML = `<strong>${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}</strong> ${message}`;
    el.style.cssText = 'position:fixed;top:20px;right:20px;z-index:1000;min-width:300px;animation:slideInRight 0.3s ease-out;';
    document.body.appendChild(el);
    setTimeout(() => el.parentNode && el.remove(), 5000);
}
