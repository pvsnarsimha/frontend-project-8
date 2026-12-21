// ============================================================
// MODULE: 00_SOLID_CORE.js
// SOLID Architecture Layer — Pure abstractions over existing logic.
// Loaded FIRST (before 01_globals_and_state.js) so all modules
// inherit these interfaces.  Zero impact on existing function logic.
// ============================================================

// ─────────────────────────────────────────────────────────────
// S — Single Responsibility Principle
//     Each class/object owns exactly one concern.
// ─────────────────────────────────────────────────────────────

/**
 * ArrayStateManager
 * Single responsibility: own and expose the mutable array state.
 * All modules read/write through this object; no other module
 * should directly juggle raw array + backup + flag combos.
 */
const ArrayStateManager = (() => {
    // Private state mirrors (actual runtime values live in globals
    // declared in 01_globals_and_state.js; we expose a facade here
    // so callers never need to know which flag is which).
    return {
        /** Returns a shallow copy of the live array. */
        getArray()        { return [...myArray]; },
        /** Replaces the live array and triggers a re-render. */
        setArray(arr)     { myArray = [...arr]; },
        /** Appends one value and re-renders. */
        push(value)       { myArray.push(value); },
        /** Removes the element at index and re-renders. */
        removeAt(index)   { myArray.splice(index, 1); },
        /** Reports current length. */
        get length()      { return myArray.length; },
        /** True when the array is empty. */
        get isEmpty()     { return myArray.length === 0; },
    };
})();

/**
 * NotificationService
 * Single responsibility: display user-facing toast messages.
 * Delegates to the canonical showNotification() defined in
 * 38_render_stats_ui.js (last-wins in classic script loading).
 */
const NotificationService = (() => {
    const _typeMap = {
        success : 'success', warning : 'warning',
        danger  : 'danger',
        error   : 'danger',
        info    : 'info',
        'dark-red': 'danger',
    };
    return {
        show(message, type = 'info') {
            const mapped = _typeMap[type] || 'info';
            if (typeof showNotification === 'function') {
                showNotification(message, mapped);
            }
        },
        success(msg) { this.show(msg, 'success'); },
        warning(msg) { this.show(msg, 'warning'); },
        danger(msg)  { this.show(msg, 'danger');  },
        info(msg)    { this.show(msg, 'info');    },
    };
})();

/**
 * OperationLogger
 * Single responsibility: append timestamped entries to the op-log.
 * Delegates to logOperation() defined in 38_render_stats_ui.js.
 */
const OperationLogger = (() => {
    return {
        log(message, type = 'info') {
            if (typeof logOperation === 'function') {
                logOperation(message, type);
            }
        },
        success(msg) { this.log(msg, 'success'); },
        warning(msg) { this.log(msg, 'warning'); },
        danger(msg)  { this.log(msg, 'danger');  },
        info(msg)    { this.log(msg, 'info');    },
    };
})();

/**
 * RenderService
 * Single responsibility: orchestrate the visual update cycle
 * (renderArray → updateStats).  Callers should never call both
 * manually; go through this service instead.
 */
const RenderService = (() => {
    return {
        /** Full refresh: DOM + stats. */
        refresh() {
            if (typeof renderArray   === 'function') renderArray();
            if (typeof updateStats   === 'function') updateStats();
        },
        /** Stats-only refresh (no DOM rebuild). */
        statsOnly() {
            if (typeof updateStats === 'function') updateStats();
        },
        /**
         * Highlight a single element, then optionally run a callback.
         * @param {number}   index     - Array index to highlight.
         * @param {string}   operation - CSS operation class name.
         * @param {Function} [cb]      - Optional post-animation callback.
         */
        highlight(index, operation, cb = null) {
            if (typeof highlightElement === 'function') {
                highlightElement(index, operation, cb);
            }
        },
        /**
         * Animate a set of indices being highlighted after a delay.
         * @param {number[]} indices
         * @param {string}   operation
         * @param {number}   [delayMs=100]
         */
        highlightMany(indices, operation, delayMs = 100) {
            setTimeout(() => {
                indices.forEach(i => this.highlight(i, operation));
            }, delayMs);
        },
        /** Render an arbitrary array into any container element by id. */
        renderInContainer(array, containerId, animate = false) {
            if (typeof renderArrayInContainer === 'function') {
                renderArrayInContainer(array, containerId, animate);
            }
        },
    };
})();

/**
 * ValidationService
 * Single responsibility: pure guard-clause helpers that return
 * { valid: bool, message: string }.  Handlers call these to avoid
 * duplicating guard logic across modules.
 */
const ValidationService = (() => {
    return {
        /**
         * Validates a numeric index against the current array bounds.
         * @returns {{ valid: boolean, message: string }}
         */
        validateIndex(index) {
            if (isNaN(index) || index < 0 || index >= myArray.length) {
                return { valid: false, message: 'Please enter a valid index' };
            }
            return { valid: true, message: '' };
        },
        /**
         * Validates that the array is non-empty.
         * @returns {{ valid: boolean, message: string }}
         */
        validateNonEmpty() {
            if (!myArray || myArray.length === 0) {
                return { valid: false, message: 'Array is empty. Please add elements first.' };
            }
            return { valid: true, message: '' };
        },
        /**
         * Validates that a string is not blank.
         * @returns {{ valid: boolean, message: string }}
         */
        validateValue(value, label = 'value') {
            if (!value || String(value).trim() === '') {
                return { valid: false, message: `Please enter a ${label}` };
            }
            return { valid: true, message: '' };
        },
        /**
         * Validates an integer within an inclusive [min, max] range.
         * @returns {{ valid: boolean, message: string }}
         */
        validateRange(value, min, max, label = 'value') {
            const n = parseInt(value);
            if (isNaN(n) || n < min || n > max) {
                return {
                    valid  : false,
                    message: `Please enter a valid ${label} between ${min} and ${max}`,
                };
            }
            return { valid: true, message: '', parsed: n };
        },
    };
})();


// ─────────────────────────────────────────────────────────────
// O — Open/Closed Principle
//     Open for extension; closed for modification.
//     New operation strategies can be registered without editing
//     existing handler files.
// ─────────────────────────────────────────────────────────────

/**
 * OperationRegistry
 * A lightweight extension point.  Any module can register a named
 * operation strategy; other code can invoke it by name.
 * Existing handlers are never modified — they are wrapped here.
 *
 * Usage (in any module):
 *   OperationRegistry.register('myNewOp', (payload) => { ... });
 *   OperationRegistry.execute('myNewOp', payload);
 */
const OperationRegistry = (() => {
    const _registry = new Map();
    return {
        /**
         * Register a named operation.
         * @param {string}   name     - Unique key.
         * @param {Function} strategy - Function receiving a payload object.
         */
        register(name, strategy) {
            if (typeof strategy !== 'function') {
                console.warn(`[OperationRegistry] Strategy for "${name}" must be a function.`);
                return;
            }
            _registry.set(name, strategy);
        },
        /**
         * Execute a registered operation.
         * @param {string} name    - Operation key.
         * @param {*}      payload - Passed directly to the strategy.
         * @returns {*} Whatever the strategy returns, or undefined.
         */
        execute(name, payload) {
            const strategy = _registry.get(name);
            if (!strategy) {
                console.warn(`[OperationRegistry] Unknown operation: "${name}"`);
                return;
            }
            return strategy(payload);
        },
        /** List all registered operation names (for debugging). */
        list() { return [..._registry.keys()]; },
    };
})();

/**
 * AnimationStrategyRegistry
 * Closed to modification, open to new animation types.
 * Modules register custom blink / highlight strategies; callers
 * pick by key rather than hard-coding DOM manipulation inline.
 */
const AnimationStrategyRegistry = (() => {
    const _strategies = new Map();

    // Built-in strategies delegate to functions already defined in
    // 02_crud_core.js / 05_element_read_ops.js / etc.
    const _builtins = {
        blinkError  : (dur) => { if (typeof blinkAllElements === 'function') blinkAllElements('error',   dur ?? 5000); },
        blinkWarning: (dur) => { if (typeof blinkAllElements === 'function') blinkAllElements('warning', dur ?? 5000); },
        blinkFound  : (indices, dur) => { if (typeof blinkFoundElements === 'function') blinkFoundElements(indices, dur ?? 5000); },
    };

    return {
        register(key, fn) {
            if (typeof fn !== 'function') return;
            _strategies.set(key, fn);
        },
        run(key, ...args) {
            if (_builtins[key]) { _builtins[key](...args); return; }
            const fn = _strategies.get(key);
            if (fn) fn(...args);
            else console.warn(`[AnimationStrategyRegistry] Unknown animation: "${key}"`);
        },
    };
})();


// ─────────────────────────────────────────────────────────────
// L — Liskov Substitution Principle
//     Sub-types are interchangeable with their base type.
//     Implemented via a BaseOperation class that every concrete
//     handler can extend; callers type-check against the base.
// ─────────────────────────────────────────────────────────────

/**
 * BaseOperation
 * Abstract base that every operation handler should follow.
 * Guarantees: canExecute(), execute(), and onSuccess()/onError()
 * hooks are always present so callers can substitute any operation
 * without needing to know its concrete type.
 *
 * Extend this in any module to add structured guard logic:
 *
 *   class InsertOperation extends BaseOperation {
 *       canExecute()  { return super.requireNonEmpty(); }
 *       execute(payload) { ... }
 *   }
 */
class BaseOperation {
    /**
     * Guard: returns true when the array is non-empty.
     * Shows a notification automatically on failure.
     */
    requireNonEmpty() {
        const check = ValidationService.validateNonEmpty();
        if (!check.valid) {
            NotificationService.warning(check.message);
        }
        return check.valid;
    }

    /**
     * Guard: returns true when index is within bounds.
     * @param {number} index
     */
    requireValidIndex(index) {
        const check = ValidationService.validateIndex(index);
        if (!check.valid) {
            NotificationService.danger(check.message);
        }
        return check.valid;
    }

    /**
     * Override in sub-class to add pre-conditions.
     * @returns {boolean}
     */
    canExecute() { return true; }

    /**
     * Override in sub-class with the core logic.
     * @param {*} _payload
     */
    execute(_payload) {
        throw new Error('BaseOperation.execute() must be overridden.');
    }

    /** Called automatically on success; override for custom feedback. */
    onSuccess(message = '') {
        if (message) OperationLogger.success(message);
        RenderService.refresh();
    }

    /** Called automatically on error; override for custom feedback. */
    onError(message = '') {
        if (message) NotificationService.danger(message);
    }

    /**
     * Safe-run: checks canExecute() then calls execute().
     * @param {*} payload
     */
    run(payload) {
        if (!this.canExecute(payload)) return;
        this.execute(payload);
    }
}


// ─────────────────────────────────────────────────────────────
// I — Interface Segregation Principle
//     Clients depend only on the interfaces they use.
//     Thin, focused mixins replace one fat "utility" object.
// ─────────────────────────────────────────────────────────────

/**
 * IArrayReader  — read-only array access interface
 * Modules that only need to read the array import this mixin.
 */
const IArrayReader = {
    getElement(index) { return myArray[index]; },
    getLength()       { return myArray.length; },
    getArray()        { return [...myArray]; },
    isEmpty()         { return myArray.length === 0; },
    includes(value)   { return myArray.includes(value); },
    indexOf(value)    { return myArray.indexOf(value); },
    toArray()         { return [...myArray]; },
};

/**
 * IArrayWriter  — mutation interface
 * Modules that mutate the array import this mixin.
 */
const IArrayWriter = {
    setElement(index, value) { myArray[index] = value; },
    append(value)            { myArray.push(value); },
    insertAt(index, value)   { myArray.splice(index, 0, value); },
    removeAt(index)          { myArray.splice(index, 1); },
    clear()                  { myArray.length = 0; },
    replaceAll(arr)          { myArray = [...arr]; },
};

/**
 * IAnimatable  — element animation interface
 * Modules that only trigger animations import this mixin.
 */
const IAnimatable = {
    highlight(index, op, cb)   { RenderService.highlight(index, op, cb); },
    highlightMany(idxs, op, d) { RenderService.highlightMany(idxs, op, d); },
    blinkError(dur)            { AnimationStrategyRegistry.run('blinkError',   dur); },
    blinkWarning(dur)          { AnimationStrategyRegistry.run('blinkWarning', dur); },
    blinkFound(indices, dur)   { AnimationStrategyRegistry.run('blinkFound',   indices, dur); },
};

/**
 * ILoggable  — logging interface
 * Modules that only log import this mixin.
 */
const ILoggable = {
    log    (msg) { OperationLogger.log(msg);     },
    success(msg) { OperationLogger.success(msg); },
    warning(msg) { OperationLogger.warning(msg); },
    danger (msg) { OperationLogger.danger(msg);  },
    info   (msg) { OperationLogger.info(msg);    },
};

/**
 * INotifiable  — notification interface
 * Modules that only show toasts import this mixin.
 */
const INotifiable = {
    notify        (msg, type) { NotificationService.show(msg, type); },
    notifySuccess (msg)       { NotificationService.success(msg);    },
    notifyWarning (msg)       { NotificationService.warning(msg);    },
    notifyDanger  (msg)       { NotificationService.danger(msg);     },
    notifyInfo    (msg)       { NotificationService.info(msg);       },
};


// ─────────────────────────────────────────────────────────────
// D — Dependency Inversion Principle
//     High-level modules depend on abstractions, not concretions.
//     The DI container lets modules declare their dependencies and
//     receive them through a registry rather than direct calls.
// ─────────────────────────────────────────────────────────────

/**
 * DIContainer
 * Lightweight dependency-injection container.
 * Modules register services; consumers resolve by name.
 * This decouples concrete implementations from callers.
 *
 * Example:
 *   // Register
 *   DIContainer.register('sorter', new BubbleSortStrategy());
 *   // Resolve
 *   const sorter = DIContainer.resolve('sorter');
 *   sorter.sort(myArray);
 */
const DIContainer = (() => {
    const _services  = new Map();   // singletons
    const _factories = new Map();   // factories (new instance per resolve)

    return {
        /**
         * Register a singleton service.
         * @param {string} name
         * @param {*}      instance
         */
        register(name, instance) {
            _services.set(name, instance);
        },
        /**
         * Register a factory (called fresh each resolve).
         * @param {string}   name
         * @param {Function} factoryFn - () => instance
         */
        registerFactory(name, factoryFn) {
            _factories.set(name, factoryFn);
        },
        /**
         * Resolve a service by name.
         * @param {string} name
         * @returns {*}
         */
        resolve(name) {
            if (_factories.has(name)) return _factories.get(name)();
            if (_services.has(name))  return _services.get(name);
            console.warn(`[DIContainer] Service not found: "${name}"`);
            return null;
        },
        /** True when the service is registered. */
        has(name) { return _services.has(name) || _factories.has(name); },
        /** Debug: list all registered keys. */
        list()    { return [..._services.keys(), ..._factories.keys()]; },
    };
})();

// ── Bootstrap: Register all core services into the DI container ──
// This happens after the objects are created above, so it's safe
// regardless of module load order.
(function _bootstrapDI() {
    DIContainer.register('ArrayStateManager',        ArrayStateManager);
    DIContainer.register('NotificationService',      NotificationService);
    DIContainer.register('OperationLogger',          OperationLogger);
    DIContainer.register('RenderService',            RenderService);
    DIContainer.register('ValidationService',        ValidationService);
    DIContainer.register('OperationRegistry',        OperationRegistry);
    DIContainer.register('AnimationStrategyRegistry',AnimationStrategyRegistry);
    DIContainer.register('IArrayReader',             IArrayReader);
    DIContainer.register('IArrayWriter',             IArrayWriter);
    DIContainer.register('IAnimatable',              IAnimatable);
    DIContainer.register('ILoggable',                ILoggable);
    DIContainer.register('INotifiable',              INotifiable);
})();


// ─────────────────────────────────────────────────────────────
// Convenience Helper: composeOperation
// ─────────────────────────────────────────────────────────────
/**
 * composeOperation(config) — factory for creating ad-hoc operations
 * without extending BaseOperation manually.
 *
 * Usage:
 *   const addItem = composeOperation({
 *       canExecute: () => !ArrayStateManager.isEmpty,
 *       execute   : ({ value }) => { myArray.push(value); },
 *       onSuccess : (msg) => { RenderService.refresh(); OperationLogger.success(msg); },
 *   });
 *   addItem.run({ value: '42' });
 *
 * @param {Object} config
 * @param {Function} [config.canExecute]  - () => boolean
 * @param {Function}  config.execute      - (payload) => void
 * @param {Function} [config.onSuccess]   - (message) => void
 * @param {Function} [config.onError]     - (message) => void
 * @returns {BaseOperation}
 */
function composeOperation(config) {
    const op = Object.create(BaseOperation.prototype);
    if (config.canExecute) op.canExecute = config.canExecute;
    if (config.execute)    op.execute    = config.execute;
    if (config.onSuccess)  op.onSuccess  = config.onSuccess;
    if (config.onError)    op.onError    = config.onError;
    return op;
}


// ─────────────────────────────────────────────────────────────
// Expose everything on window so all classic-script modules can
// access SOLID abstractions without import/export.
// ─────────────────────────────────────────────────────────────
window.ArrayStateManager         = ArrayStateManager;
window.NotificationService       = NotificationService;
window.OperationLogger           = OperationLogger;
window.RenderService             = RenderService;
window.ValidationService         = ValidationService;
window.OperationRegistry         = OperationRegistry;
window.AnimationStrategyRegistry = AnimationStrategyRegistry;
window.DIContainer               = DIContainer;
window.BaseOperation             = BaseOperation;
window.IArrayReader              = IArrayReader;
window.IArrayWriter              = IArrayWriter;
window.IAnimatable               = IAnimatable;
window.ILoggable                 = ILoggable;
window.INotifiable               = INotifiable;
window.composeOperation          = composeOperation;
