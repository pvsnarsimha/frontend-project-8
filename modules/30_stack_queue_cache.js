// ============================================================
// MODULE: STACK / QUEUE / PRIORITY QUEUE / BROWSER HISTORY / ORDERED STREAM
// ImplementStack, ImplementQueue, PriorityQueue, BrowserHistory, DesignOrderedStream
// Lines in JS block: 59796–62127
// ============================================================

// ── SOLID Services (auto-injected by solid_refactor.py) ──────
// D — Dependency Inversion: resolve from DIContainer, not direct refs
// Using var (not const) so multiple classic-script modules can coexist in global scope
var _sn = (typeof DIContainer !== 'undefined') ? DIContainer.resolve('NotificationService') : null;
var _lo = (typeof DIContainer !== 'undefined') ? DIContainer.resolve('OperationLogger')      : null;
var _rs = (typeof DIContainer !== 'undefined') ? DIContainer.resolve('RenderService')        : null;
var _ar = (typeof DIContainer !== 'undefined') ? DIContainer.resolve('IArrayReader')         : null;
var _aw = (typeof DIContainer !== 'undefined') ? DIContainer.resolve('IArrayWriter')         : null;
// Helper shims — safe, re-declarable, always resolve fresh from DI
var _notify = { show:(m,t)=>_sn&&_sn.show(m,t), success:m=>_sn&&_sn.success(m), warning:m=>_sn&&_sn.warning(m), danger:m=>_sn&&_sn.danger(m), info:m=>_sn&&_sn.info(m) };
var _oplog  = { log:(m,t)=>_lo&&_lo.log(m,t),   success:m=>_lo&&_lo.success(m), warning:m=>_lo&&_lo.warning(m), danger:m=>_lo&&_lo.danger(m), info:m=>_lo&&_lo.info(m) };
var _render = { refresh:()=>_rs&&_rs.refresh(), statsOnly:()=>_rs&&_rs.statsOnly(), highlight:(i,op,cb)=>_rs&&_rs.highlight(i,op,cb), highlightMany:(is,op,d)=>_rs&&_rs.highlightMany(is,op,d) };
// ─────────────────────────────────────────────────────────────


function handleImplementStack() {
    stackImplementationGroup.style.display = 'block';
    stackSizeInput.focus();
    _oplog.info('Started stack implementation setup');
}

function handleCreateStack() {
    const size = parseInt(stackSizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 50) {
        _notify.danger('Please enter a valid stack size between 1 and 50');
        stackSizeInput.focus();
        return;
    }
    
    // Store original array
    originalArrayForStack = [...myArray];
    
    // Create stack
    stack = {
        arr: new Array(size),
        top: -1,
        capacity: size
    };
    
    // Show stack operations
    stackOperations.style.display = 'block';
    stackInfo.style.display = 'flex';
    stackExplanation.style.display = 'block';
    
    // Update stack info
    updateStackInfo();
    
    // Render stack visualization
    renderStack();
    
    _oplog.success(`Created stack with capacity ${size}`);
    _notify.success(`Stack created with capacity ${size}`);
}

function handlePush() {
    if (!stack) {
        _notify.warning('Please create a stack first');
        return;
    }
    
    const value = pushValue.value.trim();
    if (value === '') {
        _notify.warning('Please enter a value to push');
        pushValue.focus();
        return;
    }
    
    if (isStackOperationRunning) {
        _notify.warning('A stack operation is already in progress');
        return;
    }
    
    performPushOperation(value);
}

function handlePop() {
    if (!stack) {
        _notify.warning('Please create a stack first');
        return;
    }
    
    const count = parseInt(popCount.value) || 1;
    
    if (count < 1) {
        _notify.warning('Please enter a valid number of pops');
        popCount.focus();
        return;
    }
    
    if (isStackOperationRunning) {
        _notify.warning('A stack operation is already in progress');
        return;
    }
    
    performPopOperation(count);
}

// CHANGED: Renamed handlePeek to handleStackPeek to avoid conflict
function handleStackPeek() {
    if (!stack) {
        _notify.warning('Please create a stack first');
        return;
    }
    
    if (isStackOperationRunning) {
        _notify.warning('A stack operation is already in progress');
        return;
    }
    
    performPeekOperation();
}

function handleIsFull() {
    if (!stack) {
        _notify.warning('Please create a stack first');
        return;
    }
    
    const isFull = stack.top === stack.capacity - 1;
    const message = isFull ? 'Stack is FULL' : 'Stack is NOT full';
    const type = isFull ? 'warning' : 'info';
    
    _notify.show(message, type);
    _oplog.log(`Checked if stack is full: ${message}`, type);
    
    // Visual feedback
    if (isFull) {
        const stackContainer = document.getElementById('arrayContainer');
        stackContainer.classList.add('shake');
        setTimeout(() => {
            stackContainer.classList.remove('shake');
        }, 500);
    }
}

function handleIsEmpty() {
    if (!stack) {
        _notify.warning('Please create a stack first');
        return;
    }
    
    const isEmpty = stack.top === -1;
    const message = isEmpty ? 'Stack is EMPTY' : 'Stack is NOT empty';
    const type = isEmpty ? 'warning' : 'info';
    
    _notify.show(message, type);
    _oplog.log(`Checked if stack is empty: ${message}`, type);
}

function handleResetStack() {
    if (!stack && !isStackOperationRunning) {
        _notify.info('No stack to reset');
        return;
    }
    
    // Stop any running animation first
    if (isStackOperationRunning) {
        stopStackAnimation();
    }
    
    // Reset to original array
    myArray = [...originalArrayForStack];
    stack = null;
    isStackOperationRunning = false;
    
    // Hide stack interface
    stackOperations.style.display = 'none';
    stackInfo.style.display = 'none';
    stackExplanation.style.display = 'none';
    stackImplementationGroup.style.display = 'none';
    
    // Clear inputs
    stackSizeInput.value = '';
    pushValue.value = '';
    popCount.value = '1';
    
    // Return to normal array view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    _oplog.info('Stack implementation reset (Shift+R)');
    _notify.success('Stack reset to original position');
}

function performPushOperation(value) {
    isStackOperationRunning = true;
    
    // Auto-scroll to animation
    setTimeout(() => {
        scrollToAnimation();
    }, 100);
    
    if (stack.top === stack.capacity - 1) {
        _notify.danger('Stack Overflow! Cannot push to full stack');
        _oplog.danger(`Push operation failed: Stack Overflow (tried to push "${value}")`);
        isStackOperationRunning = false;
        
        // Scroll back to controls after error
        setTimeout(() => {
            scrollToStackControls();
        }, 500);
        return;
    }
    
    // Create operation log
    const operationLog = document.createElement('div');
    operationLog.className = 'stack-operation-log';
    operationLog.innerHTML = '<h6>Push Operation Steps</h6>';
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(operationLog);
    
    renderStack();
    
    let step = 0;
    
    function executePushStep() {
        if (isStackOperationRunning === false) return;
        
        switch (step) {
            case 0:
                addOperationStep(operationLog, `Step 1: Check if stack is full (top = ${stack.top}, capacity = ${stack.capacity})`, 'info');
                setTimeout(executePushStep, 1500);
                break;
                
            case 1:
                addOperationStep(operationLog, `Step 2: Stack is not full, proceeding with push operation`, 'success');
                setTimeout(executePushStep, 1500);
                break;
                
            case 2:
                addOperationStep(operationLog, `Step 3: Increment top pointer from ${stack.top} to ${stack.top + 1}`, 'info');
                highlightTopPointer();
                setTimeout(executePushStep, 1500);
                break;
                
            case 3:
                stack.top++;
                updateStackInfo();
                addOperationStep(operationLog, `Step 4: Insert value "${value}" at position ${stack.top}`, 'info');
                setTimeout(executePushStep, 1500);
                break;
                
            case 4:
                stack.arr[stack.top] = value;
                renderStack();
                addOperationStep(operationLog, `Step 5: Value "${value}" successfully pushed to stack`, 'success');
                
                // Highlight the pushed element
                const stackElements = document.querySelectorAll('.stack-element');
                if (stackElements[stack.top]) {
                    const pushedElement = stackElements[stack.top];
                    pushedElement.classList.add('push-animation', 'top-element');
                }
                
                setTimeout(() => {
                    pushValue.value = '';
                    isStackOperationRunning = false;
                    _oplog.success(`Pushed "${value}" to stack`);
                    _notify.success(`"${value}" pushed to stack successfully`);
                    
                    // Auto-scroll back to stack controls after completion
                    setTimeout(() => {
                        scrollToStackControls();
                    }, 500);
                }, 2000);
                return;
        }
        
        step++;
    }
    
    executePushStep();
}

function performPopOperation(count) {
    isStackOperationRunning = true;
    
    // Auto-scroll to animation
    setTimeout(() => {
        scrollToAnimation();
    }, 100);
    
    if (stack.top === -1) {
        _notify.danger('Stack Underflow! Cannot pop from empty stack');
        _oplog.danger(`Pop operation failed: Stack Underflow (tried to pop ${count} elements)`);
        isStackOperationRunning = false;
        
        // Scroll back to controls after error
        setTimeout(() => {
            scrollToStackControls();
        }, 500);
        return;
    }
    
    if (count > stack.top + 1) {
        _notify.danger(`Cannot pop ${count} elements. Only ${stack.top + 1} elements in stack`);
        _oplog.danger(`Pop operation failed: Insufficient elements`);
        isStackOperationRunning = false;
        
        // Scroll back to controls after error
        setTimeout(() => {
            scrollToStackControls();
        }, 500);
        return;
    }
    
    const operationLog = document.createElement('div');
    operationLog.className = 'stack-operation-log';
    operationLog.innerHTML = `<h6>Pop Operation Steps (Popping ${count} element${count > 1 ? 's' : ''})</h6>`;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(operationLog);
    
    renderStack();
    
    let step = 0;
    let poppedCount = 0;
    const poppedValues = [];
    
    function executePopStep() {
        if (isStackOperationRunning === false) return;
        
        if (poppedCount >= count || stack.top === -1) {
            // Operation completed
            addOperationStep(operationLog, `Pop operation completed. Popped values: [${poppedValues.join(', ')}]`, 'success');
            
            setTimeout(() => {
                popCount.value = '1';
                isStackOperationRunning = false;
                _oplog.log(`Popped ${count} element${count > 1 ? 's' : ''} from stack: [${poppedValues.join(', ')}]`, 'success');
                _notify.success(`Popped ${count} element${count > 1 ? 's' : ''} successfully`);
                
                // Auto-scroll back to stack controls after completion
                setTimeout(() => {
                    scrollToStackControls();
                }, 500);
            }, 2000);
            return;
        }
        
        switch (step % 5) {
            case 0:
                addOperationStep(operationLog, `Step ${poppedCount + 1}.1: Check if stack is empty (top = ${stack.top})`, 'info');
                setTimeout(executePopStep, 1500);
                break;
                
            case 1:
                addOperationStep(operationLog, `Step ${poppedCount + 1}.2: Stack is not empty, proceeding with pop`, 'success');
                setTimeout(executePopStep, 1500);
                break;
                
            case 2:
                const valueToPop = stack.arr[stack.top];
                addOperationStep(operationLog, `Step ${poppedCount + 1}.3: Access top element "${valueToPop}" at position ${stack.top}`, 'info');
                
                // Highlight the element to be popped
                const stackElements = document.querySelectorAll('.stack-element');
                if (stackElements[stack.top]) {
                    stackElements[stack.top].classList.add('pop-animation');
                }
                
                setTimeout(executePopStep, 1500);
                break;
                
            case 3:
                addOperationStep(operationLog, `Step ${poppedCount + 1}.4: Decrement top pointer from ${stack.top} to ${stack.top - 1}`, 'info');
                setTimeout(executePopStep, 1500);
                break;
                
            case 4:
                const poppedValue = stack.arr[stack.top];
                stack.arr[stack.top] = undefined;
                stack.top--;
                poppedValues.push(poppedValue);
                poppedCount++;
                
                updateStackInfo();
                renderStack();
                addOperationStep(operationLog, `Step ${poppedCount + 1}.5: Value "${poppedValue}" popped successfully`, 'success');
                
                setTimeout(executePopStep, 1500);
                break;
        }
        
        step++;
    }
    
    executePopStep();
}

function performPeekOperation() {
    isStackOperationRunning = true;
    
    // Auto-scroll to animation
    setTimeout(() => {
        scrollToAnimation();
    }, 100);
    
    if (stack.top === -1) {
        _notify.danger('Stack is empty! Cannot peek');
        _oplog.danger('Peek operation failed: Stack is empty');
        isStackOperationRunning = false;
        
        // Scroll back to controls after error
        setTimeout(() => {
            scrollToStackControls();
        }, 500);
        return;
    }
    
    const operationLog = document.createElement('div');
    operationLog.className = 'stack-operation-log';
    operationLog.innerHTML = '<h6>Peek Operation Steps</h6>';
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(operationLog);
    
    renderStack();
    
    let step = 0;
    
    function executePeekStep() {
        if (isStackOperationRunning === false) return;
        
        switch (step) {
            case 0:
                addOperationStep(operationLog, `Step 1: Check if stack is empty (top = ${stack.top})`, 'info');
                setTimeout(executePeekStep, 1500);
                break;
                
            case 1:
                addOperationStep(operationLog, 'Step 2: Stack is not empty, proceeding with peek', 'success');
                setTimeout(executePeekStep, 1500);
                break;
                
            case 2:
                const topValue = stack.arr[stack.top];
                addOperationStep(operationLog, `Step 3: Access top element at position ${stack.top}`, 'info');
                
                // Highlight the top element
                const stackElements = document.querySelectorAll('.stack-element');
                if (stackElements[stack.top]) {
                    stackElements[stack.top].classList.add('peek-highlight');
                }
                
                setTimeout(executePeekStep, 1500);
                break;
                
            case 3:
                addOperationStep(operationLog, `Step 4: Top element is "${stack.arr[stack.top]}"`, 'success');
                
                setTimeout(() => {
                    isStackOperationRunning = false;
                    _oplog.success(`Peek operation: Top element is "${stack.arr[stack.top]}"`);
                    _notify.success(`Top element is "${stack.arr[stack.top]}"`);
                    
                    // Remove highlight after delay
                    const stackElements = document.querySelectorAll('.stack-element');
                    if (stackElements[stack.top]) {
                        setTimeout(() => {
                            stackElements[stack.top].classList.remove('peek-highlight');
                        }, 1000);
                    }
                    
                    // Auto-scroll back to stack controls after completion
                    setTimeout(() => {
                        scrollToStackControls();
                    }, 500);
                }, 2000);
                return;
        }
        
        step++;
    }
    
    executePeekStep();
}

// Stack Utility Functions
function renderStack() {
    const mainContainer = document.getElementById('arrayContainer');
    const existingLog = mainContainer.querySelector('.stack-operation-log');
    
    if (existingLog) {
        mainContainer.innerHTML = '';
        mainContainer.appendChild(existingLog);
    }
    
    const stackContainer = document.createElement('div');
    stackContainer.className = 'stack-container';
    
    // Create stack elements
    for (let i = stack.capacity - 1; i >= 0; i--) {
        const stackElement = document.createElement('div');
        stackElement.className = 'stack-element';
        
        if (i <= stack.top) {
            stackElement.textContent = stack.arr[i];
            if (i === stack.top) {
                stackElement.classList.add('top-element');
            }
        } else {
            stackElement.textContent = '∅';
            stackElement.style.opacity = '0.5';
        }
        
        stackContainer.appendChild(stackElement);
    }
    
    // Add top pointer
    const pointer = document.createElement('div');
    pointer.className = 'stack-pointer';
    pointer.textContent = `TOP → ${stack.top}`;
    stackContainer.appendChild(pointer);
    
    mainContainer.appendChild(stackContainer);
    
    // Add comparison section
    const comparisonSection = document.createElement('div');
    comparisonSection.className = 'stack-comparison';
    comparisonSection.innerHTML = `
        <div class="comparison-section">
            <div class="comparison-title">Array Representation</div>
            <div class="code-snippet">
                [${stack.arr.map((val, idx) => 
                    idx <= stack.top ? val : '∅'
                ).join(', ')}]
            </div>
            <div class="mt-2">
                <strong>Top Index:</strong> ${stack.top}<br>
                <strong>Capacity:</strong> ${stack.capacity}
            </div>
        </div>
        <div class="comparison-section">
            <div class="comparison-title">Stack Operations</div>
            <div class="code-snippet">
                push(x): O(1) - Add element<br>
                pop(): O(1) - Remove element<br>
                peek(): O(1) - View top<br>
                isEmpty(): O(1)<br>
                isFull(): O(1)
            </div>
        </div>
    `;
    
    mainContainer.appendChild(comparisonSection);
}

function updateStackInfo() {
    stackSizeValue.textContent = stack.capacity;
    stackTopValue.textContent = stack.top;
    stackStatus.textContent = stack.top === -1 ? 'Empty' : 
                             stack.top === stack.capacity - 1 ? 'Full' : 'Available';
}

function highlightTopPointer() {
    const pointers = document.querySelectorAll('.stack-pointer');
    pointers.forEach(pointer => {
        pointer.classList.add('pulse');
        setTimeout(() => {
            pointer.classList.remove('pulse');
        }, 1000);
    });
}

function addOperationStep(container, message, type) {
    const step = document.createElement('div');
    step.className = `stack-operation-step ${type}`;
    step.textContent = message;
    container.appendChild(step);
    container.scrollTop = container.scrollHeight;
}

function stopStackAnimation() {
    isStackOperationRunning = false;
    if (stackAnimationTimeout) {
        clearTimeout(stackAnimationTimeout);
    }
    _notify.warning('Stack animation stopped');
    _oplog.warning('Stack animation stopped (Shift+X)');
    
    // Re-render stack in current state
    if (stack) {
        renderStack();
    }
}

// Auto-scroll utility functions
function scrollToAnimation() {
    const arrayContainer = document.getElementById('arrayContainer');
    if (arrayContainer) {
        arrayContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center'
        });
    }
}

function scrollToStackControls() {
    const stackControls = document.getElementById('stackOperations');
    if (stackControls) {
        stackControls.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center'
        });
    }
}
// NEW: Implement Queue Handler
function handleImplementQueue() {
    if (isQueueOperationRunning) {
        _notify.warning('Queue operation is already in progress');
        return;
    }

    // Store original array
    originalArrayForQueue = [...myArray];
    
    // Show queue size input dialog
    showQueueSizeInput();
}

// NEW: Show Queue Size Input
function showQueueSizeInput() {
    const queueSizeHtml = `
        <div class="glass-card">
            <h5 class="text-center mb-4">Initialize Queue</h5>
            <div class="mb-3">
                <label class="form-label">Enter Queue Size</label>
                <div class="input-group">
                    <input type="number" class="form-control" id="queueSizeInput" 
                           placeholder="Enter queue size (1-20)" min="1" max="20">
                    <button class="btn btn-glow" id="confirmQueueSizeBtn">
                        <i class="fas fa-check me-2"></i>Initialize Queue
                    </button>
                </div>
                <small class="text-muted">Maximum number of elements the queue can hold</small>
            </div>
        </div>
    `;

    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = queueSizeHtml;

    // Add event listener for confirm button
    document.getElementById('confirmQueueSizeBtn').addEventListener('click', confirmQueueSize);
    
    // Add Enter key support
    document.getElementById('queueSizeInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            confirmQueueSize();
        }
    });
    
    // Auto-focus the input
    document.getElementById('queueSizeInput').focus();
}

// NEW: Confirm Queue Size
function confirmQueueSize() {
    const sizeInput = document.getElementById('queueSizeInput');
    const size = parseInt(sizeInput.value);

    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid queue size between 1 and 20');
        sizeInput.focus();
        return;
    }

    queueSize = size;
    queueArray = Array(size).fill(null);
    front = -1;
    rear = -1;

    isQueueOperationRunning = true;
    showQueueVisualization();
}
// NEW: Update the queue statistics display
function showQueueVisualization() {
    const queueHtml = `
        <div class="queue-container">
            <h4 class="text-center mb-4">Queue Implementation using Circular Array</h4>
            
            <div class="queue-visualization" id="queueVisualization">
                <!-- Queue items will be dynamically generated -->
            </div>
            
            <div class="queue-pointers" id="queuePointers">
                <!-- Pointers will be dynamically generated -->
            </div>

            <div class="queue-stats">
                <div class="stats-card">
                    <div>Queue Capacity</div>
                    <div class="stats-value">${queueSize}</div>
                </div>
                <div class="stats-card">
                    <div>Current Size</div>
                    <div class="stats-value" id="currentSize">0</div>
                </div>
                <div class="stats-card">
                    <div>Front</div>
                    <div class="stats-value" id="frontPointer">${front}</div>
                </div>
                <div class="stats-card">
                    <div>Rear</div>
                    <div class="stats-value" id="rearPointer">${rear}</div>
                </div>
            </div>

            <div class="queue-operations">
                <div class="mb-3">
                    <label class="form-label">Enqueue Operation</label>
                    <div class="input-group">
                        <input type="text" class="form-control" id="enqueueValue" placeholder="Enter value">
                        <button class="btn btn-success" id="enqueueBtn">
                            <i class="fas fa-plus-circle me-2"></i>Enqueue
                        </button>
                    </div>
                    <small class="text-muted" id="enqueueStatus">Ready to enqueue</small>
                </div>
                
                <div class="mb-3">
                    <label class="form-label">Dequeue Operation</label>
                    <div class="input-group">
                        <input type="number" class="form-control" id="dequeueCount" 
                               placeholder="Count (1)" min="1" value="1">
                        <button class="btn btn-warning" id="dequeueBtn">
                            <i class="fas fa-minus-circle me-2"></i>Dequeue
                        </button>
                    </div>
                    <small class="text-muted" id="dequeueStatus">Elements available: 0</small>
                </div>
            </div>

            <div class="d-grid gap-2">
                <button class="btn btn-glow" id="peekBtn">
                    <i class="fas fa-eye me-2"></i>Peek (Front Element)
                </button>
                <button class="btn btn-outline-light" id="resetQueueBtn">
                    <i class="fas fa-undo me-2"></i>Reset Queue (Shift+R)
                </button>
            </div>

            <div class="queue-explanation">
                <p class="mb-2"><strong>Circular Queue Operations (FIFO - First In First Out):</strong></p>
                <ul class="mb-0">
                    <li><strong>Enqueue:</strong> Add element at rear (circular fashion)</li>
                    <li><strong>Dequeue:</strong> Remove element from front (circular fashion)</li>
                    <li><strong>Peek:</strong> View front element without removing</li>
                    <li><strong>Circular:</strong> Reuses empty spaces created by dequeue</li>
                </ul>
            </div>

            <div class="algorithm-steps mt-3">
                <h6 class="text-center">Queue Operation Steps</h6>
                <div class="steps-container" id="queueSteps"></div>
            </div>
        </div>
    `;

    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = queueHtml;

    // Initialize queue visualization
    renderQueue();
    updateQueuePointers();
    updateQueueStatus();

    // Add event listeners
    document.getElementById('enqueueBtn').addEventListener('click', handleEnqueue);
    document.getElementById('dequeueBtn').addEventListener('click', handleDequeue);
    document.getElementById('peekBtn').addEventListener('click', handlePeek);
    document.getElementById('resetQueueBtn').addEventListener('click', resetAfterQueueOperation);

    // Add Enter key support
    document.getElementById('enqueueValue').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') handleEnqueue();
    });
    document.getElementById('dequeueCount').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') handleDequeue();
    });

    // Auto-scroll to queue operations
    setTimeout(() => {
        document.getElementById('enqueueValue').focus();
        document.querySelector('.queue-operations').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }, 500);

    _oplog.info('Circular Queue implementation initialized with size: ' + queueSize);
}

// NEW: Update Queue Status
function updateQueueStatus() {
    const currentSize = getQueueSize();
    document.getElementById('currentSize').textContent = currentSize;
    
    const enqueueStatus = document.getElementById('enqueueStatus');
    const dequeueStatus = document.getElementById('dequeueStatus');
    
    if (isQueueFull()) {
        enqueueStatus.textContent = 'Queue is FULL! Cannot enqueue.';
        enqueueStatus.className = 'text-danger';
    } else {
        enqueueStatus.textContent = `Space available: ${queueSize - currentSize}`;
        enqueueStatus.className = 'text-success';
    }
    
    dequeueStatus.textContent = `Elements available: ${currentSize}`;
    dequeueStatus.className = currentSize > 0 ? 'text-warning' : 'text-muted';
}




// NEW: Render Queue with proper circular visualization
function renderQueue() {
    const visualization = document.getElementById('queueVisualization');
    if (!visualization) return;

    let html = '<div class="queue-items-container">';
    
    for (let i = 0; i < queueSize; i++) {
        const value = queueArray[i] !== null && queueArray[i] !== undefined ? queueArray[i] : 'Empty';
        const isActive = (front !== -1 && i >= front && i <= rear) || 
                        (front !== -1 && rear < front && (i >= front || i <= rear));
        
        html += `
            <div class="queue-item ${isActive ? 'active' : ''} ${value === 'Empty' ? 'empty' : ''}">
                <div class="queue-value">${value}</div>
                <div class="queue-index">[${i}]</div>
            </div>
        `;
    }
    
    html += '</div>';
    visualization.innerHTML = html;
}



// NEW: Update Queue Pointers
function updateQueuePointers() {
    document.getElementById('frontPointer').textContent = front;
    document.getElementById('rearPointer').textContent = rear;
    updateQueueStatus();
}

// NEW: Handle Enqueue Operation (with better validation)
function handleEnqueue() {
    const valueInput = document.getElementById('enqueueValue');
    const value = valueInput.value.trim();

    if (value === '') {
        _notify.warning('Please enter a value to enqueue');
        valueInput.focus();
        return;
    }

    if (isQueueFull()) {
        _notify.danger('Queue is full! Cannot enqueue more elements.');
        valueInput.focus();
        return;
    }

    // Auto-scroll to show animation
    document.getElementById('queueVisualization').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
    });

    performEnqueueAnimation(value);
}


// NEW: Perform Enqueue Animation (Updated for Circular Queue)
function performEnqueueAnimation(value) {
    const stepsContainer = document.getElementById('queueSteps');
    stepsContainer.innerHTML = '';

    // Step 1: Check if queue is full
    addQueueStep('Step 1: Checking if queue is full', false);
    
    if (isQueueFull()) {
        addQueueStep('Queue is FULL! Cannot enqueue element.', false);
        _notify.danger('Queue is full! Cannot enqueue more elements.');
        return;
    }

    // Step 2: Check if queue is empty
    addQueueStep('Step 2: Checking if queue is empty', false);
    
    if (front === -1) {
        addQueueStep('Queue is empty. Setting front = 0, rear = 0', false);
        front = 0;
        rear = 0;
    } else {
        // Step 3: Increment rear in circular fashion
        addQueueStep('Step 3: Incrementing rear pointer in circular fashion', false);
        rear = (rear + 1) % queueSize;
        addQueueStep(`Rear moved to position: ${rear}`, false);
    }
    
    // Step 4: Add element at rear
    addQueueStep(`Step 4: Adding element "${value}" at position ${rear}`, true);
    
    queueArray[rear] = value;
    updateQueuePointers();
    renderQueue();

    // Animation
    const queueItems = document.querySelectorAll('.queue-item');
    if (queueItems[rear]) {
        const newItem = queueItems[rear];
        newItem.classList.add('enqueue-animation');
        
        setTimeout(() => {
            newItem.classList.remove('enqueue-animation');
        }, 1000);
    }

    // Clear input and auto-scroll back to operations
    setTimeout(() => {
        document.getElementById('enqueueValue').value = '';
        document.getElementById('enqueueValue').focus();
        document.querySelector('.queue-operations').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }, 1500);

    _oplog.success(`Enqueued element: "${value}" at position ${rear}`);
    _notify.success(`Element "${value}" enqueued successfully`);
}
// NEW: Handle Dequeue Operation (with better validation)
function handleDequeue() {
    const countInput = document.getElementById('dequeueCount');
    const count = parseInt(countInput.value);

    if (isNaN(count) || count < 1) {
        _notify.danger('Please enter a valid dequeue count');
        countInput.focus();
        return;
    }

    if (isQueueEmpty()) {
        _notify.danger('Queue is empty! Cannot dequeue elements.');
        countInput.focus();
        return;
    }

    const currentSize = getQueueSize();
    if (count > currentSize) {
        _notify.danger(`Cannot dequeue ${count} elements. Queue has only ${currentSize} elements.`);
        countInput.focus();
        return;
    }

    // Auto-scroll to show animation
    document.getElementById('queueVisualization').scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
    });

    performDequeueAnimation(count);
}


// NEW: Perform Dequeue Animation
// NEW: Perform Dequeue Animation (Updated for Circular Queue)
function performDequeueAnimation(count) {
    const stepsContainer = document.getElementById('queueSteps');
    stepsContainer.innerHTML = '';

    let dequeuedElements = [];

    function dequeueStep(currentCount) {
        if (currentCount <= 0 || isQueueEmpty()) {
            // Dequeue completed
            addQueueStep(`Dequeue completed. Removed elements: ${dequeuedElements.join(', ')}`, true);
            
            // Auto-scroll back to operations
            setTimeout(() => {
                document.getElementById('dequeueCount').value = '1';
                document.getElementById('dequeueCount').focus();
                document.querySelector('.queue-operations').scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
            }, 1000);

            _oplog.log(`Dequeued ${dequeuedElements.length} elements: ${dequeuedElements.join(', ')}`, 'warning');
            _notify.success(`Dequeued ${dequeuedElements.length} elements successfully`);
            return;
        }

        // Step details
        addQueueStep(`Step ${count - currentCount + 1}: Removing element from front (position ${front})`, true);
        
        // Get element to dequeue
        const element = queueArray[front];
        dequeuedElements.push(element);

        // Animation
        const queueItems = document.querySelectorAll('.queue-item');
        if (queueItems[front]) {
            const removedItem = queueItems[front];
            removedItem.classList.add('dequeue-animation');
        }

        // Actual dequeue operation
        setTimeout(() => {
            queueArray[front] = null;
            
            if (front === rear) {
                // Queue becomes empty
                addQueueStep(`Queue becomes empty. Resetting front and rear to -1`, false);
                front = -1;
                rear = -1;
            } else {
                // Move front in circular fashion
                addQueueStep(`Moving front pointer in circular fashion from ${front} to ${(front + 1) % queueSize}`, false);
                front = (front + 1) % queueSize;
            }

            updateQueuePointers();
            renderQueue();

            // Continue with next dequeue
            dequeueStep(currentCount - 1);
        }, 1000);
    }

    // Start dequeue process
    dequeueStep(count);
}
// NEW: Get Current Queue Size (Circular Queue)
function getQueueSize() {
    if (front === -1) return 0;
    if (rear >= front) return rear - front + 1;
    return queueSize - front + rear + 1;
}

// NEW: Handle Peek Operation
function handlePeek() {
    if (isQueueEmpty()) {
        _notify.warning('Queue is empty! No element to peek.');
        return;
    }

    const frontElement = queueArray[front];
    _notify.info(`Front element is: ${frontElement}`);
    _oplog.info(`Peeked front element: ${frontElement}`);

    // Highlight the front element
    const queueItems = document.querySelectorAll('.queue-item');
    if (queueItems[front]) {
        const frontItem = queueItems[front];
        frontItem.classList.add('peek-animation');
        
        setTimeout(() => {
            frontItem.classList.remove('peek-animation');
        }, 2000);
    }
}


// NEW: Add Queue Step
function addQueueStep(message, isActive) {
    const stepsContainer = document.getElementById('queueSteps');
    const step = document.createElement('div');
    step.className = `queue-step ${isActive ? 'active' : ''}`;
    step.textContent = message;
    stepsContainer.appendChild(step);
    stepsContainer.scrollTop = stepsContainer.scrollHeight;
}

// NEW: Check if Queue is Empty
function isQueueEmpty() {
    return front === -1;
}

// NEW: Check if Queue is Full (Circular Queue)
function isQueueFull() {
    return (rear + 1) % queueSize === front;
}

// NEW: Reset Queue Operation
function resetAfterQueueOperation() {
    // Reset to original array
    myArray = [...originalArrayForQueue];
    originalArrayForQueue = [];
    
    // Reset queue variables
    queueArray = [];
    queueSize = 0;
    front = -1;
    rear = -1;
    isQueueOperationRunning = false;
    
    // Remove queue visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    _oplog.info('Queue operation completed - returned to original array');
    _notify.success('Returned to original array after queue operation');
}
// NEW: Implement Priority Queue Handler
// Start Priority Queue Handler
function handleStartPriorityQueue() {
    if (priorityQueueActive) {
        _notify.info('Priority Queue is already active');
        return;
    }

    // Show priority queue section
    priorityQueueSection.style.display = 'block';
    queueCapacityInput.focus();
    
    _oplog.info('Priority Queue mode activated');
    _notify.success('Priority Queue mode started. Set queue capacity to begin.');
}

// Create Queue Handler
function handleCreateQueue() {
    const capacity = parseInt(queueCapacityInput.value);
    
    if (isNaN(capacity) || capacity < 1 || capacity > 20) {
        _notify.danger('Please enter a valid capacity between 1 and 20');
        queueCapacityInput.focus();
        return;
    }

    // Backup original array
    originalDataBackup = [...myArray];
    
    // Initialize queue
    maxCapacity = capacity;
    heapElements = [];
    priorityQueueActive = true;
    
    // Show queue controls and status
    queueControls.style.display = 'flex';
    queueStatus.style.display = 'flex';
    
    // Update status display
    updateQueueStatus();
    
    // Show heap type selection
    showHeapTypeOptions();
    
    _oplog.success(`Created Priority Queue with capacity ${capacity}`);
    _notify.success(`Priority Queue created with capacity ${capacity}`);
}

// Show Heap Type Selection
function showHeapTypeOptions() {
    const explanationDiv = document.createElement('div');
    explanationDiv.className = 'heap-explanation';
    explanationDiv.innerHTML = `
        <p class="mb-2"><strong>Priority Queue Type:</strong> 
            <button class="btn btn-sm ${usingMinHeap ? 'btn-success' : 'btn-outline-success'}" id="selectMinHeapBtn">
                Min-Heap (Ascending Priority)
            </button>
            <button class="btn btn-sm ${!usingMinHeap ? 'btn-warning' : 'btn-outline-warning'}" id="selectMaxHeapBtn">
                Max-Heap (Descending Priority)
            </button>
        </p>
        <p class="mb-0" id="heapDescription">
            ${usingMinHeap ? 'Min-Heap: Smallest element has highest priority' : 'Max-Heap: Largest element has highest priority'}
        </p>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.appendChild(explanationDiv);
    
    // Add event listeners for heap type buttons
    document.getElementById('selectMinHeapBtn').addEventListener('click', () => {
        usingMinHeap = true;
        showHeapTypeOptions();
        _oplog.info('Switched to Min-Heap (Ascending Priority)');
    });
    
    document.getElementById('selectMaxHeapBtn').addEventListener('click', () => {
        usingMinHeap = false;
        showHeapTypeOptions();
        _oplog.info('Switched to Max-Heap (Descending Priority)');
    });
}

// Add Element Handler
function handleAddElement() {
    if (!priorityQueueActive) {
        _notify.warning('Please create the queue first');
        return;
    }
    
    const value = elementValueInput.value.trim();
    const priority = parseInt(elementPriorityInput.value);
    
    if (value === '') {
        _notify.danger('Please enter a value');
        elementValueInput.focus();
        return;
    }
    
    if (isNaN(priority)) {
        _notify.danger('Please enter a valid priority number');
        elementPriorityInput.focus();
        return;
    }
    
    if (heapElements.length >= maxCapacity) {
        _notify.danger('Queue is full! Cannot add more elements');
        return;
    }
    
    // Auto-scroll up for animation
    scrollToContainerTop();
    
    // Perform add operation with animation
    animateAddElement(value, priority);
}

// Remove Element Handler
function handleRemoveElement() {
    if (!priorityQueueActive) {
        _notify.warning('Please create the queue first');
        return;
    }
    
    if (heapElements.length === 0) {
        _notify.danger('Queue is empty! Cannot remove');
        return;
    }
    
    // Auto-scroll up for animation
    scrollToContainerTop();
    
    // Perform remove operation with animation
    animateRemoveElement();
}

// View Top Handler
function handleViewTop() {
    if (!priorityQueueActive) {
        _notify.warning('Please create the queue first');
        return;
    }
    
    if (heapElements.length === 0) {
        _notify.danger('Queue is empty!');
        return;
    }
    
    // Auto-scroll up for animation
    scrollToContainerTop();
    
    // Perform view top operation with animation
    animateViewTop();
}

// Restore Original Array Handler
function handleRestoreOriginal() {
    if (!priorityQueueActive) {
        _notify.info('No active queue to restore from');
        return;
    }
    
    // Restore original array
    myArray = [...originalDataBackup];
    originalDataBackup = [];
    
    // Hide queue elements
    priorityQueueSection.style.display = 'none';
    queueControls.style.display = 'none';
    queueStatus.style.display = 'none';
    
    // Reset variables
    priorityQueueActive = false;
    heapElements = [];
    maxCapacity = 0;
    
    // Clear inputs
    queueCapacityInput.value = '';
    elementValueInput.value = '';
    elementPriorityInput.value = '';
    
    // Return to normal array view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    _oplog.info('Restored original array');
    _notify.success('Original array restored successfully');
}

// Auto-scroll to top for animations
function scrollToContainerTop() {
    const arrayContainer = document.getElementById('arrayContainer');
    arrayContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Auto-scroll back to operations after animation
function scrollToOperations() {
    setTimeout(() => {
        const queueOps = document.getElementById('queueControls');
        if (queueOps) {
            queueOps.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, 1000);
}

// Update Queue Status
function updateQueueStatus() {
    document.getElementById('queueSizeDisplay').textContent = heapElements.length;
    document.getElementById('queueTopDisplay').textContent = 
        heapElements.length > 0 ? `${getTopElement()?.value || '-'}` : '-';
    document.getElementById('queueCapacityDisplay').textContent = maxCapacity;
}

// Get top element (element with highest priority)
function getTopElement() {
    if (heapElements.length === 0) return null;
    return heapElements[0];
}

// Heapify up function for maintaining heap property
function moveElementUp(index) {
    if (index === 0) return;
    
    const parentIndex = Math.floor((index - 1) / 2);
    
    if (shouldSwapElements(parentIndex, index)) {
        // Swap with parent
        [heapElements[parentIndex], heapElements[index]] = 
        [heapElements[index], heapElements[parentIndex]];
        moveElementUp(parentIndex);
    }
}

// Heapify down function for maintaining heap property
function moveElementDown(index) {
    const leftChildIndex = 2 * index + 1;
    const rightChildIndex = 2 * index + 2;
    let targetIndex = index;
    
    if (leftChildIndex < heapElements.length && shouldSwapElements(targetIndex, leftChildIndex)) {
        targetIndex = leftChildIndex;
    }
    
    if (rightChildIndex < heapElements.length && shouldSwapElements(targetIndex, rightChildIndex)) {
        targetIndex = rightChildIndex;
    }
    
    if (targetIndex !== index) {
        [heapElements[index], heapElements[targetIndex]] = 
        [heapElements[targetIndex], heapElements[index]];
        moveElementDown(targetIndex);
    }
}

// Check if swap should occur based on heap type
function shouldSwapElements(parentIndex, childIndex) {
    const parentPriority = heapElements[parentIndex].priority;
    const childPriority = heapElements[childIndex].priority;
    
    return usingMinHeap ? childPriority < parentPriority : childPriority > parentPriority;
}

// Perform Add Element Animation
function animateAddElement(value, priority) {
    const newItem = { value, priority };
    
    // Create visualization container
    const queueContainer = document.createElement('div');
    queueContainer.className = 'priority-queue-container';
    queueContainer.innerHTML = `
        <h5 class="text-center mb-3">Adding Element: "${value}" with Priority ${priority}</h5>
        
        <div class="queue-diagram">
            <div class="array-label">Priority Queue (Heap) Structure</div>
            <div id="heapDisplay" class="heap-visualization"></div>
        </div>
        
        <div class="heap-explanation">
            <p class="mb-2"><strong>Add Process:</strong> Adding element and maintaining heap property</p>
            <p class="mb-0" id="addDescription">Starting add operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3">
            <h6 class="text-center">Add Steps</h6>
            <div class="steps-container" id="addSteps"></div>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(queueContainer);
    
    const description = document.getElementById('addDescription');
    const stepsContainer = document.getElementById('addSteps');
    
    let currentStep = 0;
    
    function executeAddStep() {
        switch (currentStep) {
            case 0:
                description.innerHTML = `Step 1: Adding element "${value}" with priority ${priority} to the end of heap`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Add new element at the next available position
                    </div>
                `;
                
                // Add element to heap
                heapElements.push(newItem);
                updateQueueStatus();
                renderHeapDisplay();
                
                // Highlight the new element
                setTimeout(() => {
                    const heapNodes = document.querySelectorAll('.queue-node');
                    if (heapNodes.length > 0) {
                        const newNode = heapNodes[heapNodes.length - 1];
                        newNode.classList.add('active');
                    }
                }, 500);
                break;
                
            case 1:
                description.innerHTML = `Step 2: Performing heapify-up to maintain ${usingMinHeap ? 'min-heap' : 'max-heap'} property`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Compare with parent and swap if necessary (Heapify-Up)
                    </div>
                `;
                
                // Perform heapify-up with animation
                animateMoveUp(heapElements.length - 1, stepsContainer, description, () => {
                    currentStep++;
                    executeAddStep();
                });
                return;
                
            case 2:
                description.innerHTML = `<strong>Add Completed!</strong> Element "${value}" successfully added`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Element added successfully. Heap property maintained.
                    </div>
                `;
                
                // Final highlight
                renderHeapDisplay();
                setTimeout(() => {
                    const heapRoot = document.querySelector('.queue-node');
                    if (heapRoot) {
                        heapRoot.classList.add('active');
                    }
                }, 500);
                
                // Clear inputs
                elementValueInput.value = '';
                elementPriorityInput.value = '';
                
                // Auto-scroll back to operations
                scrollToOperations();
                
                _oplog.success(`Added element "${value}" with priority ${priority}`);
                return;
        }
        
        currentStep++;
        setTimeout(executeAddStep, 1500);
    }
    
    executeAddStep();
}

// Perform Move Up Animation
function animateMoveUp(index, stepsContainer, description, callback) {
    if (index === 0) {
        callback();
        return;
    }
    
    const parentIndex = Math.floor((index - 1) / 2);
    
    if (shouldSwapElements(parentIndex, index)) {
        description.innerHTML = `Heapify-Up: Swapping with parent (Index ${parentIndex})`;
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Heapify-Up:</strong> Swapping elements at indices ${parentIndex} and ${index}
            </div>
        `;
        
        // Highlight elements being swapped
        renderHeapDisplay();
        setTimeout(() => {
            const heapNodes = document.querySelectorAll('.queue-node');
            heapNodes[parentIndex].classList.add('priority-high');
            heapNodes[index].classList.add('priority-high');
            
            setTimeout(() => {
                // Perform swap
                [heapElements[parentIndex], heapElements[index]] = 
                [heapElements[index], heapElements[parentIndex]];
                
                // Update visualization
                renderHeapDisplay();
                
                // Continue heapify-up
                animateMoveUp(parentIndex, stepsContainer, description, callback);
            }, 1000);
        }, 500);
    } else {
        description.innerHTML = 'Heapify-Up: No swap needed - heap property satisfied';
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Heapify-Up:</strong> No swap needed - heap property maintained
            </div>
        `;
        callback();
    }
}

// Perform Remove Element Animation
function animateRemoveElement() {
    if (heapElements.length === 0) return;
    
    const removedItem = getTopElement();
    
    const queueContainer = document.createElement('div');
    queueContainer.className = 'priority-queue-container';
    queueContainer.innerHTML = `
        <h5 class="text-center mb-3">Remove Operation: Removing Highest Priority Element</h5>
        
        <div class="queue-diagram">
            <div class="array-label">Priority Queue (Heap) Structure</div>
            <div id="heapDisplay" class="heap-visualization"></div>
        </div>
        
        <div class="heap-explanation">
            <p class="mb-2"><strong>Remove Process:</strong> Removing root and maintaining heap property</p>
            <p class="mb-0" id="removeDescription">Starting remove operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3">
            <h6 class="text-center">Remove Steps</h6>
            <div class="steps-container" id="removeSteps"></div>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(queueContainer);
    
    const description = document.getElementById('removeDescription');
    const stepsContainer = document.getElementById('removeSteps');
    
    let currentStep = 0;
    
    function executeRemoveStep() {
        switch (currentStep) {
            case 0:
                description.innerHTML = `Step 1: Removing top element "${removedItem.value}" (priority ${removedItem.priority})`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Remove the top element (highest priority)
                    </div>
                `;
                
                // Highlight root
                renderHeapDisplay();
                setTimeout(() => {
                    const heapRoot = document.querySelector('.queue-node');
                    if (heapRoot) {
                        heapRoot.classList.add('priority-high');
                    }
                }, 500);
                break;
                
            case 1:
                description.innerHTML = 'Step 2: Moving last element to top position';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Move last element to top position
                    </div>
                `;
                
                // Move last element to top
                if (heapElements.length === 1) {
                    heapElements.pop();
                } else {
                    heapElements[0] = heapElements.pop();
                }
                updateQueueStatus();
                renderHeapDisplay();
                break;
                
            case 2:
                if (heapElements.length > 0) {
                    description.innerHTML = `Step 3: Performing heapify-down to maintain ${usingMinHeap ? 'min-heap' : 'max-heap'} property`;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 3:</strong> Compare with children and swap if necessary (Heapify-Down)
                        </div>
                    `;
                    
                    // Perform heapify-down with animation
                    animateMoveDown(0, stepsContainer, description, () => {
                        currentStep++;
                        executeRemoveStep();
                    });
                    return;
                }
                break;
                
            case 3:
                description.innerHTML = `<strong>Remove Completed!</strong> Element "${removedItem.value}" successfully removed`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Element removed successfully. Heap property maintained.
                    </div>
                `;
                
                // Final visualization
                renderHeapDisplay();
                
                // Auto-scroll back to operations
                scrollToOperations();
                
                _oplog.success(`Removed element "${removedItem.value}" with priority ${removedItem.priority}`);
                return;
        }
        
        currentStep++;
        setTimeout(executeRemoveStep, 1500);
    }
    
    executeRemoveStep();
}

// Perform Move Down Animation
function animateMoveDown(index, stepsContainer, description, callback) {
    const leftChildIndex = 2 * index + 1;
    const rightChildIndex = 2 * index + 2;
    let targetIndex = index;
    
    // Find the target child
    if (leftChildIndex < heapElements.length && shouldSwapElements(targetIndex, leftChildIndex)) {
        targetIndex = leftChildIndex;
    }
    
    if (rightChildIndex < heapElements.length && shouldSwapElements(targetIndex, rightChildIndex)) {
        targetIndex = rightChildIndex;
    }
    
    if (targetIndex !== index) {
        description.innerHTML = `Heapify-Down: Swapping with ${targetIndex === leftChildIndex ? 'left' : 'right'} child (Index ${targetIndex})`;
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Heapify-Down:</strong> Swapping elements at indices ${index} and ${targetIndex}
            </div>
        `;
        
        // Highlight elements being swapped
        renderHeapDisplay();
        setTimeout(() => {
            const heapNodes = document.querySelectorAll('.queue-node');
            heapNodes[index].classList.add('priority-high');
            heapNodes[targetIndex].classList.add('priority-high');
            
            setTimeout(() => {
                // Perform swap
                [heapElements[index], heapElements[targetIndex]] = 
                [heapElements[targetIndex], heapElements[index]];
                
                // Update visualization
                renderHeapDisplay();
                
                // Continue heapify-down
                animateMoveDown(targetIndex, stepsContainer, description, callback);
            }, 1000);
        }, 500);
    } else {
        description.innerHTML = 'Heapify-Down: No swap needed - heap property satisfied';
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Heapify-Down:</strong> No swap needed - heap property maintained
            </div>
        `;
        callback();
    }
}

// Perform View Top Animation
function animateViewTop() {
    const topItem = getTopElement();
    
    const queueContainer = document.createElement('div');
    queueContainer.className = 'priority-queue-container';
    queueContainer.innerHTML = `
        <h5 class="text-center mb-3">View Top Operation: Viewing Highest Priority Element</h5>
        
        <div class="queue-diagram">
            <div class="array-label">Priority Queue (Heap) Structure</div>
            <div id="heapDisplay" class="heap-visualization"></div>
        </div>
        
        <div class="heap-explanation">
            <p class="mb-2"><strong>View Process:</strong> Viewing the top element without removal</p>
            <p class="mb-0" id="viewDescription">Starting view operation...</p>
        </div>
        
        <div class="stats-card mt-3">
            <div>Highest Priority Element</div>
            <div class="stats-value">${topItem.value} (Priority: ${topItem.priority})</div>
        </div>
        
        <div class="algorithm-steps mt-3">
            <h6 class="text-center">View Steps</h6>
            <div class="steps-container" id="viewSteps"></div>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(queueContainer);
    
    const description = document.getElementById('viewDescription');
    const stepsContainer = document.getElementById('viewSteps');
    
    renderHeapDisplay();
    
    // Highlight the top element
    setTimeout(() => {
        const heapRoot = document.querySelector('.queue-node');
        if (heapRoot) {
            heapRoot.classList.add('active');
        }
        
        description.innerHTML = `<strong>View Completed!</strong> Highest priority element is "${topItem.value}" with priority ${topItem.priority}`;
        stepsContainer.innerHTML = `
            <div class="algorithm-step active">
                <strong>Step 1:</strong> Access the top element (index 0)
            </div>
            <div class="algorithm-step active">
                <strong>Step 2:</strong> Return element without modifying the heap
            </div>
            <div class="algorithm-step active">
                <strong>Final:</strong> Element "${topItem.value}" with priority ${topItem.priority} is at the top
            </div>
        `;
        
        // Auto-scroll back to operations
        scrollToOperations();
        
        _oplog.info(`Viewed element "${topItem.value}" with priority ${topItem.priority}`);
    }, 1000);
}

// Render Heap Display
function renderHeapDisplay() {
    const heapDisplay = document.getElementById('heapDisplay');
    if (!heapDisplay) return;
    
    heapDisplay.innerHTML = '';
    
    if (heapElements.length === 0) {
        heapDisplay.innerHTML = `
            <div class="queue-empty-message">
                <i class="fas fa-inbox fa-2x mb-3"></i>
                <p>Priority Queue is Empty</p>
            </div>
        `;
        return;
    }
    
    // Calculate heap levels
    const levelCount = Math.ceil(Math.log2(heapElements.length + 1));
    
    for (let level = 0; level < levelCount; level++) {
        const levelStart = Math.pow(2, level) - 1;
        const levelEnd = Math.min(Math.pow(2, level + 1) - 1, heapElements.length);
        
        const levelDiv = document.createElement('div');
        levelDiv.className = 'queue-level';
        
        for (let i = levelStart; i < levelEnd; i++) {
            const element = heapElements[i];
            const nodeDiv = document.createElement('div');
            nodeDiv.className = 'queue-node';
            nodeDiv.innerHTML = `
                <div class="queue-node-value">${element.value}</div>
                <div class="queue-node-priority">P:${element.priority}</div>
            `;
            
            // Add priority-based styling
            if (i === 0) {
                nodeDiv.classList.add('priority-high');
            }
            
            levelDiv.appendChild(nodeDiv);
        }
        
        heapDisplay.appendChild(levelDiv);
        
        // Add connections between levels (except for last level)
        if (level < levelCount - 1) {
            const connectionsDiv = document.createElement('div');
            connectionsDiv.className = 'queue-connections';
            heapDisplay.appendChild(connectionsDiv);
        }
    }
}

// NEW: Browser History Handler
function handleBrowserHistory() {
    if (isBrowserHistoryRunning) {
        _notify.warning('Browser history simulation is already running');
        return;
    }

    isBrowserHistoryRunning = true;
    
    // Store original array
    originalArrayForBrowser = [...myArray];
    
    // Initialize browser history with a default homepage
    const homepage = myArray.length > 0 ? myArray[0] : "leetcode.com";
    browserHistory = new BrowserHistoryVisualization(homepage);
    
    // Show browser history visualization
    showBrowserHistoryVisualization();
}
// NEW: Show Browser History Visualization
function showBrowserHistoryVisualization() {
    const browserContainer = document.createElement('div');
    browserContainer.className = 'browser-history-container';
    browserContainer.innerHTML = `
        <h4 class="text-center mb-4">Browser History Simulation</h4>
        
        <div class="browser-history-visualization">
            <div class="browser-stats">
                <div class="browser-stat">
                    <div>Current Position</div>
                    <div class="browser-stat-value" id="browserCurrentPos">0</div>
                </div>
                <div class="browser-stat">
                    <div>History End</div>
                    <div class="browser-stat-value" id="browserEndPos">0</div>
                </div>
                <div class="browser-stat">
                    <div>Total Pages</div>
                    <div class="browser-stat-value" id="browserTotalPages">1</div>
                </div>
            </div>
            
            <div class="browser-pointer" id="browserPointer">
                ↑ Current Pointer (Position: 0)
            </div>
            
            <div class="browser-stack" id="browserStack">
                <div class="browser-page current">leetcode.com</div>
            </div>
            
            <div class="browser-controls">
                <div class="browser-input-group">
                    <input type="text" class="form-control" id="browserUrl" placeholder="Enter URL" value="google.com">
                    <button class="btn btn-glow" id="browserVisitBtn">
                        <i class="fas fa-plane-departure me-1"></i>Visit
                    </button>
                </div>
                
                <div class="browser-input-group">
                    <input type="number" class="form-control" id="browserBackSteps" placeholder="Steps" value="1" min="1">
                    <button class="btn btn-glow" id="browserBackBtn">
                        <i class="fas fa-arrow-left me-1"></i>Back
                    </button>
                </div>
                
                <div class="browser-input-group">
                    <input type="number" class="form-control" id="browserForwardSteps" placeholder="Steps" value="1" min="1">
                    <button class="btn btn-glow" id="browserForwardBtn">
                        <i class="fas fa-arrow-right me-1"></i>Forward
                    </button>
                </div>
            </div>
            
            <div class="browser-explanation">
                <p class="mb-2"><strong>Browser History Algorithm:</strong> Array + Pointer implementation</p>
                <p class="mb-0"><strong>Keyboard Shortcut:</strong> Left Shift + R to return to original array</p>
                <p class="mb-0" id="browserExplanation">Ready to simulate browser history operations...</p>
            </div>
            
            <div class="algorithm-steps mt-3">
                <h6 class="text-center">Operation Steps</h6>
                <div class="steps-container" id="browserSteps"></div>
            </div>
            
            <div class="text-center mt-3">
                <button class="btn btn-outline-light" id="browserResetBtn">
                    <i class="fas fa-undo me-1"></i>Reset Browser History
                </button>
                <button class="btn btn-outline-light" id="browserCloseBtn">
                    <i class="fas fa-times me-1"></i>Close Simulation
                </button>
            </div>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(browserContainer);
    
    // Initialize browser history display
    updateBrowserHistoryDisplay();
    
    // Add event listeners for browser controls
    document.getElementById('browserVisitBtn').addEventListener('click', handleBrowserVisit);
    document.getElementById('browserBackBtn').addEventListener('click', handleBrowserBack);
    document.getElementById('browserForwardBtn').addEventListener('click', handleBrowserForward);
    document.getElementById('browserResetBtn').addEventListener('click', handleBrowserReset);
    document.getElementById('browserCloseBtn').addEventListener('click', handleBrowserClose);
    
    // Add keyboard shortcut for returning to original array (Left Shift + R)
    document.addEventListener('keydown', handleBrowserKeyboardShortcut);
}

// NEW: Update Browser History Display
function updateBrowserHistoryDisplay() {
    if (!browserHistory) return;
    
    const state = browserHistory.getCurrentState();
    const stackContainer = document.getElementById('browserStack');
    const pointerElement = document.getElementById('browserPointer');
    const explanationElement = document.getElementById('browserExplanation');
    const stepsContainer = document.getElementById('browserSteps');
    
    // Update stats
    document.getElementById('browserCurrentPos').textContent = state.current;
    document.getElementById('browserEndPos').textContent = state.end;
    document.getElementById('browserTotalPages').textContent = state.history.length;
    
    // Update pointer
    pointerElement.textContent = `↑ Current Pointer (Position: ${state.current})`;
    pointerElement.style.marginLeft = `${state.current * 60}px`;
    
    // Clear and rebuild stack
    stackContainer.innerHTML = '';
    
    state.history.forEach((url, index) => {
        const pageElement = document.createElement('div');
        pageElement.className = 'browser-page';
        
        if (index === state.current) {
            pageElement.classList.add('current');
        } else if (index <= state.end) {
            pageElement.classList.add('visited');
        } else {
            pageElement.classList.add('cleared');
        }
        
        pageElement.textContent = `${url} [${index}]`;
        pageElement.title = `Index: ${index}${index === state.current ? ' (Current)' : ''}${index > state.end ? ' (Cleared)' : ''}`;
        
        stackContainer.appendChild(pageElement);
    });
    
    // Update explanation with current state
    explanationElement.innerHTML = `
        <strong>Current State:</strong> Position: ${state.current}, End: ${state.end}, 
        Current Page: "${state.currentPage}", History Size: ${state.history.length}
    `;
    
    // Update steps
    stepsContainer.innerHTML = '';
    state.operations.forEach((op, index) => {
        const stepElement = document.createElement('div');
        stepElement.className = `algorithm-step browser-step ${index === state.operations.length - 1 ? 'active' : ''}`;
        stepElement.innerHTML = `<strong>Step ${index + 1}:</strong> ${op}`;
        stepsContainer.appendChild(stepElement);
    });
    
    // Auto-scroll to bottom of steps
    stepsContainer.scrollTop = stepsContainer.scrollHeight;
}

// NEW: Browser Visit Handler
function handleBrowserVisit() {
    const urlInput = document.getElementById('browserUrl');
    const url = urlInput.value.trim();
    
    if (!url) {
        _notify.warning('Please enter a URL to visit');
        return;
    }
    
    browserHistory.visit(url);
    updateBrowserHistoryDisplay();
    
    // Animate the new page
    setTimeout(() => {
        const stackContainer = document.getElementById('browserStack');
        const pages = stackContainer.querySelectorAll('.browser-page');
        if (pages.length > 0) {
            const currentPage = pages[browserHistory.curr];
            currentPage.classList.add('pulse');
            setTimeout(() => currentPage.classList.remove('pulse'), 1000);
        }
    }, 100);
}

// NEW: Browser Back Handler
function handleBrowserBack() {
    const stepsInput = document.getElementById('browserBackSteps');
    const steps = parseInt(stepsInput.value) || 1;
    
    const previousPage = browserHistory.back(steps);
    updateBrowserHistoryDisplay();
    
    _notify.info(`Navigated back to: ${previousPage}`);
    
    // Animate the pointer movement
    const pointerElement = document.getElementById('browserPointer');
    pointerElement.classList.add('bounce');
    setTimeout(() => pointerElement.classList.remove('bounce'), 1000);
}

// NEW: Browser Forward Handler
function handleBrowserForward() {
    const stepsInput = document.getElementById('browserForwardSteps');
    const steps = parseInt(stepsInput.value) || 1;
    
    const nextPage = browserHistory.forward(steps);
    updateBrowserHistoryDisplay();
    
    _notify.info(`Navigated forward to: ${nextPage}`);
    
    // Animate the pointer movement
    const pointerElement = document.getElementById('browserPointer');
    pointerElement.classList.add('bounce');
    setTimeout(() => pointerElement.classList.remove('bounce'), 1000);
}

// NEW: Browser Reset Handler
function handleBrowserReset() {
    const homepage = browserHistory.history[0];
    browserHistory = new BrowserHistoryVisualization(homepage);
    updateBrowserHistoryDisplay();
    _notify.info('Browser history reset to initial state');
}

// NEW: Browser Close Handler
function handleBrowserClose() {
    // Remove keyboard event listener
    document.removeEventListener('keydown', handleBrowserKeyboardShortcut);
    
    // Reset to original array
    myArray = [...originalArrayForBrowser];
    originalArrayForBrowser = [];
    
    // Remove browser visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isBrowserHistoryRunning = false;
    browserHistory = null;
    
    _oplog.info('Browser history simulation completed');
    _notify.success('Returned to array visualization');
}

// NEW: Browser Keyboard Shortcut Handler (Left Shift + R) - Modified to return to original position
function handleBrowserKeyboardShortcut(event) {
    if (event.key === 'R' && event.shiftKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        handleBrowserClose(); // This will return to original array visualization
        _notify.info('Returned to original array (Shift+R)');
    }
}
// NEW: Handle Design Ordered Stream
function handleDesignOrderedStream() {
    const size = parseInt(streamSize.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid stream size between 1 and 20');
        streamSize.focus();
        return;
    }

    // Store original array
    originalArrayBeforeStream = [...myArray];
    
    // Create ordered stream
    orderedStream = new OrderedStream(size);
    isStreamActive = true;
    
    // Show ordered stream group
    orderedStreamGroup.style.display = 'block';
    
    // Reset inputs
    streamIndex.value = '';
    streamValue.value = '';
    streamIndex.max = size;
    
    // Update display
    currentPointer.textContent = '1';
    lastChunk.textContent = '[]';
    
    // Show ordered stream visualization
    showOrderedStreamVisualization();
    
    _oplog.success(`Created ordered stream with size ${size}`);
    _notify.success(`Ordered stream created with size ${size}. Use indices 1 to ${size}.`);
}

// NEW: Handle Insert into Stream
function handleInsertIntoStream() {
    if (!isStreamActive || !orderedStream) {
        _notify.warning('Please create an ordered stream first');
        return;
    }
    
    const index = parseInt(streamIndex.value);
    const value = streamValue.value.trim();
    
    if (isNaN(index) || index < 1 || index > orderedStream.size) {
        _notify.danger(`Please enter a valid index between 1 and ${orderedStream.size}`);
        streamIndex.focus();
        return;
    }
    
    if (value === '') {
        _notify.warning('Please enter a value to insert');
        streamValue.focus();
        return;
    }
    
    try {
        // Insert into stream
        const chunk = orderedStream.insert(index, value);
        
        // Update display
        currentPointer.textContent = orderedStream.ptr.toString();
        lastChunk.textContent = JSON.stringify(chunk);
        
        // Clear inputs
        streamValue.value = '';
        
        // Update visualization
        updateOrderedStreamVisualization(chunk);
        
        _oplog.success(`Inserted "${value}" at index ${index}. Returned chunk: ${JSON.stringify(chunk)}`);
        
        // Check if stream is complete
        if (orderedStream.ptr > orderedStream.size) {
            _notify.success('Ordered stream is complete! All indices have been filled.');
        }
        
    } catch (error) {
        _notify.danger(error.message);
    }
}

// NEW: Handle Reset Stream
function handleResetStream() {
    if (!isStreamActive) {
        _notify.info('No active ordered stream to reset');
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayBeforeStream];
    originalArrayBeforeStream = [];
    
    // Hide ordered stream group
    orderedStreamGroup.style.display = 'none';
    
    // Reset stream data
    orderedStream = null;
    isStreamActive = false;
    
    // Clear inputs
    streamSize.value = '';
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    _oplog.info('Ordered stream reset');
    _notify.success('Ordered stream reset successfully');
}

// NEW: Show Ordered Stream Visualization
function showOrderedStreamVisualization() {
    const streamContainer = document.createElement('div');
    streamContainer.className = 'stream-container';
    streamContainer.innerHTML = `
        <h5 class="stream-title">Ordered Stream Visualization (Size: ${orderedStream.size})</h5>
        <div class="array-container" id="streamArrayContainer"></div>
        
        <div class="chunk-container" id="chunkContainer" style="display: none;">
            <div class="chunk-title">Current Chunk</div>
            <div class="array-container" id="currentChunkContainer"></div>
        </div>
        
        <div class="final-stream-container" id="finalStreamContainer" style="display: none;">
            <div class="final-stream-title">Final Reconstructed Stream</div>
            <div class="array-container" id="finalStreamDisplay"></div>
        </div>
        
        <div class="algorithm-explanation mt-3">
            <h6>Ordered Stream Algorithm</h6>
            <p>Insert values at specific indices. When you insert at the current pointer, it returns consecutive chunks of values.</p>
            
            <div class="code-snippet">
                class OrderedStream {<br>
                &nbsp;&nbsp;constructor(n) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;this.data = Array(n + 1).fill(null);<br>
                &nbsp;&nbsp;&nbsp;&nbsp;this.ptr = 1;<br>
                &nbsp;&nbsp;}<br>
                &nbsp;&nbsp;insert(idKey, value) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;this.data[idKey] = value;<br>
                &nbsp;&nbsp;&nbsp;&nbsp;if (idKey === this.ptr) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;const result = [];<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;while (this.ptr < this.data.length && this.data[this.ptr]) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;result.push(this.data[this.ptr++]);<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return result;<br>
                &nbsp;&nbsp;&nbsp;&nbsp;}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;return [];<br>
                &nbsp;&nbsp;}<br>
                }
            </div>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(streamContainer);
    
    renderStreamArray();
}

// NEW: Render Stream Array
function renderStreamArray() {
    const container = document.getElementById('streamArrayContainer');
    container.innerHTML = '';
    
    for (let i = 1; i <= orderedStream.size; i++) {
        const streamElement = document.createElement('div');
        streamElement.className = 'stream-element';
        
        const value = orderedStream.data[i];
        const isPointer = i === orderedStream.ptr;
        
        streamElement.innerHTML = `
            <div class="stream-value ${value ? 'stream-filled' : 'stream-empty'} ${isPointer ? 'stream-pointer' : ''}" 
                 data-index="${i}" id="streamElement${i}">
                ${value || 'null'}
                <div class="stream-index">[${i}]</div>
            </div>
        `;
        
        container.appendChild(streamElement);
    }
}

// NEW: Update Ordered Stream Visualization
function updateOrderedStreamVisualization(chunk) {
    // Update main stream display
    renderStreamArray();
    
    // Show chunk if any was returned
    if (chunk.length > 0) {
        const chunkContainer = document.getElementById('chunkContainer');
        const currentChunkContainer = document.getElementById('currentChunkContainer');
        
        chunkContainer.style.display = 'block';
        currentChunkContainer.innerHTML = '';
        
        // Display the chunk
        chunk.forEach((value, index) => {
            const chunkElement = document.createElement('div');
            chunkElement.className = 'array-element';
            chunkElement.innerHTML = `
                <div class="element-value stream-chunk">
                    ${value}
                </div>
                <div class="element-index">[${index}]</div>
            `;
            currentChunkContainer.appendChild(chunkElement);
        });
        
        // Highlight the chunk in the main stream
        const startIndex = orderedStream.ptr - chunk.length;
        for (let i = startIndex; i < orderedStream.ptr; i++) {
            const element = document.getElementById(`streamElement${i}`);
            if (element) {
                element.classList.add('stream-chunk');
            }
        }
    }
    
    // Show final reconstructed stream
    const finalStream = orderedStream.getFullStream();
    if (finalStream.length > 0) {
        const finalStreamContainer = document.getElementById('finalStreamContainer');
        const finalStreamDisplay = document.getElementById('finalStreamDisplay');
        
        finalStreamContainer.style.display = 'block';
        finalStreamDisplay.innerHTML = '';
        
        finalStream.forEach((value, index) => {
            const streamElement = document.createElement('div');
            streamElement.className = 'array-element';
            streamElement.innerHTML = `
                <div class="element-value success-color">
                    ${value}
                </div>
                <div class="element-index">[${index}]</div>
            `;
            finalStreamDisplay.appendChild(streamElement);
        });
    }
}
// Handle RLE Process
