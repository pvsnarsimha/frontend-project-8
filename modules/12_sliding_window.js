// ============================================================
// MODULE: SLIDING WINDOW
// handleFixedWindow, handleVariableWindow, executeFixed/VariableWindowAlgorithm
// Lines in JS block: 11148–11602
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


function handleFixedWindow() {
    const k = parseInt(fixedWindowSize.value);
    
    if (isNaN(k) || k < 1 || k > myArray.length) {
        _notify.danger(`Please enter a valid window size between 1 and ${myArray.length}`);
        fixedWindowSize.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Check if array contains numbers
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseFloat(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('Sliding window operations require all array elements to be numbers');
        return;
    }
    
    if (isWindowOperationRunning) {
        _notify.warning('A window operation is already in progress');
        return;
    }
    
    isWindowOperationRunning = true;
    
    // Store original array
    originalArrayForWindow = [...myArray];
    
    // Perform fixed window visualization
    performFixedWindowVisualization(k);
}

// NEW: Variable-size Sliding Window Handler
function handleVariableWindow() {
    const targetSum = parseFloat(variableWindowSum.value);
    
    if (isNaN(targetSum)) {
        _notify.danger('Please enter a valid target sum');
        variableWindowSum.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Check if array contains numbers
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseFloat(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('Sliding window operations require all array elements to be numbers');
        return;
    }
    
    if (isWindowOperationRunning) {
        _notify.warning('A window operation is already in progress');
        return;
    }
    
    isWindowOperationRunning = true;
    
    // Store original array
    originalArrayForWindow = [...myArray];
    
    // Perform variable window visualization
    performVariableWindowVisualization(targetSum);
}
// NEW: Perform Fixed Window Visualization
function performFixedWindowVisualization(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Fixed-size Sliding Window (k = ${k})</h5>
        
        <div class="array-group">
            <div class="array-label">Array</div>
            <div class="original-array-container" id="windowArray"></div>
        </div>
        
        <div class="window-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find maximum sum of any contiguous subarray of length ${k}</p>
            <p class="mb-0" id="windowExplanation">Initializing sliding window...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="windowStepsContainer">
            <h6 class="text-center">Sliding Window Steps</h6>
            <div class="steps-container" id="windowSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Sum Found</div>
            <div class="stats-value" id="maxSumValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterWindow" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForWindow, 'windowArray');
    
    executeFixedWindowAlgorithm(k);
}

// NEW: Execute Fixed Window Algorithm with Animation
function executeFixedWindowAlgorithm(k) {
    const arrayContainer = document.getElementById('windowArray');
    const explanation = document.getElementById('windowExplanation');
    const stepsContainer = document.getElementById('windowSteps');
    const maxSumValue = document.getElementById('maxSumValue');
    const continueButton = document.getElementById('continueAfterWindow');
    
    const arr = originalArrayForWindow.map(val => parseFloat(val));
    let maxSum = 0;
    let currentSum = 0;
    let maxStart = 0;
    let step = 0;
    
    function executeStep() {
        if (step === 0) {
            // Step 1: Calculate first window
            explanation.innerHTML = `Calculating sum of first window (indices 0 to ${k-1})`;
            
            for (let i = 0; i < k; i++) {
                setTimeout(() => {
                    const elements = arrayContainer.querySelectorAll('.array-element');
                    const valueDiv = elements[i].querySelector('.element-value');
                    valueDiv.classList.add('window-included');
                }, i * 300);
            }
            
            setTimeout(() => {
                for (let i = 0; i < k; i++) {
                    currentSum += arr[i];
                }
                maxSum = currentSum;
                maxStart = 0;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> First window sum = ${currentSum} (indices 0-${k-1})
                    </div>
                `;
                
                maxSumValue.textContent = maxSum;
                step++;
                executeStep();
            }, k * 300 + 500);
            
        } else if (step <= arr.length - k) {
            const i = step + k - 1; // Current right pointer
            
            explanation.innerHTML = `Sliding window: Removing [${i-k}]=${arr[i-k]}, Adding [${i}]=${arr[i]}`;
            
            // Highlight the elements being swapped in the window
            const elements = arrayContainer.querySelectorAll('.array-element');
            
            // Remove left element highlight
            const leftElement = elements[i - k].querySelector('.element-value');
            leftElement.classList.remove('window-included');
            leftElement.classList.add('window-left');
            
            // Add right element highlight
            const rightElement = elements[i].querySelector('.element-value');
            rightElement.classList.add('window-right');
            
            setTimeout(() => {
                // Update sum
                currentSum += arr[i] - arr[i - k];
                
                // Remove temporary highlights
                leftElement.classList.remove('window-left');
                rightElement.classList.remove('window-right');
                rightElement.classList.add('window-included');
                
                // Update all window elements
                for (let j = i - k + 1; j <= i; j++) {
                    elements[j].querySelector('.element-value').classList.add('window-included');
                }
                
                // Check if this is new maximum
                if (currentSum > maxSum) {
                    maxSum = currentSum;
                    maxStart = i - k + 1;
                    
                    // Highlight the new maximum window
                    for (let j = maxStart; j < maxStart + k; j++) {
                        elements[j].querySelector('.element-value').classList.add('window-max');
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step + 1}:</strong> New max sum = ${maxSum} (indices ${maxStart}-${maxStart + k - 1})
                        </div>
                    `;
                } else {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step + 1}:</strong> Current sum = ${currentSum}, Max sum = ${maxSum}
                        </div>
                    `;
                }
                
                maxSumValue.textContent = maxSum;
                step++;
                executeStep();
            }, 1000);
            
        } else {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Maximum sum = ${maxSum} in window [${maxStart}-${maxStart + k - 1}]`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Maximum sum of any ${k}-length subarray = ${maxSum}
                </div>
            `;
            
            // Highlight the final maximum window
            const elements = arrayContainer.querySelectorAll('.array-element');
            for (let j = maxStart; j < maxStart + k; j++) {
                elements[j].querySelector('.element-value').classList.add('window-max');
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterWindow();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterWindow);
        }
    }
    
    // Start execution
    executeStep();
}

// NEW: Perform Variable Window Visualization
function performVariableWindowVisualization(targetSum) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Variable-size Sliding Window (Sum ≤ ${targetSum})</h5>
        
        <div class="array-group">
            <div class="array-label">Array</div>
            <div class="original-array-container" id="varWindowArray"></div>
        </div>
        
        <div class="window-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find longest subarray with sum ≤ ${targetSum}</p>
            <p class="mb-0" id="varWindowExplanation">Initializing sliding window...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="varWindowStepsContainer">
            <h6 class="text-center">Sliding Window Steps</h6>
            <div class="steps-container" id="varWindowSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Longest Subarray Length</div>
            <div class="stats-value" id="longestLengthValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterVarWindow" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForWindow, 'varWindowArray');
    
    executeVariableWindowAlgorithm(targetSum);
}

// NEW: Execute Variable Window Algorithm with Animation
function executeVariableWindowAlgorithm(targetSum) {
    const arrayContainer = document.getElementById('varWindowArray');
    const explanation = document.getElementById('varWindowExplanation');
    const stepsContainer = document.getElementById('varWindowSteps');
    const longestLengthValue = document.getElementById('longestLengthValue');
    const continueButton = document.getElementById('continueAfterVarWindow');
    
    const arr = originalArrayForWindow.map(val => parseFloat(val));
    let left = 0;
    let currentSum = 0;
    let maxLength = 0;
    let maxStart = 0;
    let step = 0;
    
    function executeStep(right) {
        if (right >= arr.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Longest subarray length = ${maxLength}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Longest subarray with sum ≤ ${targetSum} has length = ${maxLength}
                </div>
            `;
            
            // Highlight the final longest subarray
            const elements = arrayContainer.querySelectorAll('.array-element');
            for (let j = maxStart; j < maxStart + maxLength; j++) {
                elements[j].querySelector('.element-value').classList.add('window-max');
            }
            
            longestLengthValue.textContent = maxLength;
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterWindow();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterWindow);
            
            return;
        }
        
        // Add current element to window
        explanation.innerHTML = `Adding element [${right}]=${arr[right]} to window`;
        
        const elements = arrayContainer.querySelectorAll('.array-element');
        const rightElement = elements[right].querySelector('.element-value');
        rightElement.classList.add('window-right');
        
        setTimeout(() => {
            currentSum += arr[right];
            rightElement.classList.remove('window-right');
            rightElement.classList.add('window-included');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> Added [${right}]=${arr[right]}, Current sum = ${currentSum}
                </div>
            `;
            
            step++;
            
            // Shrink window from left if sum exceeds target
            if (currentSum > targetSum) {
                explanation.innerHTML = `Sum ${currentSum} > ${targetSum}, shrinking window from left`;
                
                const shrinkStep = () => {
                    if (currentSum > targetSum && left <= right) {
                        const leftElement = elements[left].querySelector('.element-value');
                        leftElement.classList.add('window-left');
                        
                        setTimeout(() => {
                            currentSum -= arr[left];
                            leftElement.classList.remove('window-left', 'window-included');
                            
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step">
                                    <strong>Step ${step + 1}:</strong> Removed [${left}]=${arr[left]}, New sum = ${currentSum}
                                </div>
                            `;
                            
                            step++;
                            left++;
                            shrinkStep();
                        }, 800);
                    } else {
                        // Continue with next right pointer
                        checkMaxLength(right);
                    }
                };
                
                shrinkStep();
            } else {
                checkMaxLength(right);
            }
            
            function checkMaxLength(right) {
                // Update max length if current window is valid and longer
                if (currentSum <= targetSum && (right - left + 1) > maxLength) {
                    maxLength = right - left + 1;
                    maxStart = left;
                    
                    // Highlight the new longest subarray
                    for (let j = maxStart; j <= right; j++) {
                        elements[j].querySelector('.element-value').classList.add('window-max');
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step + 1}:</strong> New longest subarray! Length = ${maxLength} (indices ${left}-${right})
                        </div>
                    `;
                }
                
                longestLengthValue.textContent = maxLength;
                
                // Move to next right pointer
                setTimeout(() => {
                    executeStep(right + 1);
                }, 1000);
            }
        }, 800);
    }
    
    // Start execution
    executeStep(0);
}

// NEW: Return to Original after Window Operations
function returnToOriginalAfterWindow() {
    // Reset to original array
    myArray = [...originalArrayForWindow];
    originalArrayForWindow = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isWindowOperationRunning = false;
    
    // Clear inputs
    fixedWindowSize.value = '';
    variableWindowSum.value = '';
    
    _oplog.info('Window operation completed - returned to original array');
    _notify.success('Returned to original array after window operation');
}
// NEW: Two-Pointer Sort Handler
