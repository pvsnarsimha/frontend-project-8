// ============================================================
// MODULE: REARRANGE & SEGREGATE
// RearrangePositiveNegative, SegregateEvenOdd, animations
// Lines in JS block: 12596–13082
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


function handleRearrangePositiveNegative() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isRearrangeRunning) {
        _notify.warning('A rearrange operation is already in progress');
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
        _notify.danger('Rearrange operation requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForRearrange = [...myArray];
    
    // Start rearrange visualization
    showRearrangeVisualization();
}
// NEW: Show Rearrange Visualization
function showRearrangeVisualization() {
    isRearrangeRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Rearrange Positive & Negative Values</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalRearrangeArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Rearranged Array (Negatives First)</div>
            <div class="transformed-array-container" id="transformedRearrangeArray"></div>
        </div>
        
        <div class="rearrange-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Move all negative values to the front while maintaining relative order</p>
            <p class="mb-0" id="rearrangeExplanation">Initializing rearrangement process...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="rearrangeStepsContainer">
            <h6 class="text-center">Rearrangement Steps</h6>
            <div class="steps-container" id="rearrangeSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterRearrange" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForRearrange, 'originalRearrangeArray');
    renderArrayInContainer([...originalArrayForRearrange], 'transformedRearrangeArray');
    
    performRearrangeAnimation();
}

// NEW: Perform Rearrange Animation
function performRearrangeAnimation() {
    const originalContainer = document.getElementById('originalRearrangeArray');
    const transformedContainer = document.getElementById('transformedRearrangeArray');
    const explanation = document.getElementById('rearrangeExplanation');
    const stepsContainer = document.getElementById('rearrangeSteps');
    const continueButton = document.getElementById('continueAfterRearrange');
    
    let array = [...originalArrayForRearrange];
    const n = array.length;
    let step = 0;
    
    // First, classify elements as negative or positive
    explanation.innerHTML = 'Step 1: Classifying elements as negative or positive';
    
    setTimeout(() => {
        // Highlight negative and positive values
        const originalElements = originalContainer.querySelectorAll('.array-element');
        originalElements.forEach((element, index) => {
            const value = parseFloat(array[index]);
            const valueDiv = element.querySelector('.element-value');
            
            if (value < 0) {
                valueDiv.classList.add('negative-value');
            } else {
                valueDiv.classList.add('positive-value');
            }
        });
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 1:</strong> Classified elements - Negative values in blue, Positive values in yellow
            </div>
        `;
        
        step++;
        performRearrangeStep();
    }, 2000);
    
    function performRearrangeStep() {
        if (step === 1) {
            explanation.innerHTML = 'Step 2: Starting rearrangement - Moving negatives to front';
            
            // Use two-pointer approach to rearrange
            let left = 0;
            let right = 0;
            
            function rearrangeNext() {
                if (right >= n) {
                    // Rearrangement completed
                    explanation.innerHTML = '<strong>Rearrangement Completed!</strong> All negative values moved to the front.';
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Final:</strong> Rearrangement completed! Negative values: ${array.filter(val => parseFloat(val) < 0).length}, Positive values: ${array.filter(val => parseFloat(val) >= 0).length}
                        </div>
                    `;
                    
                    // Highlight the final rearranged array
                    const transformedElements = transformedContainer.querySelectorAll('.array-element');
                    transformedElements.forEach((element, index) => {
                        const value = parseFloat(array[index]);
                        const valueDiv = element.querySelector('.element-value');
                        
                        setTimeout(() => {
                            if (value < 0) {
                                valueDiv.classList.add('negative-value', 'bounce');
                            } else {
                                valueDiv.classList.add('positive-value', 'bounce');
                            }
                        }, index * 100);
                    });
                    
                    continueButton.style.display = 'block';
                    
                    // Auto-return after 5 seconds
                    setTimeout(() => {
                        returnToOriginalAfterRearrange();
                    }, 5000);
                    
                    continueButton.addEventListener('click', returnToOriginalAfterRearrange);
                    
                    return;
                }
                
                const currentValue = parseFloat(array[right]);
                
                if (currentValue < 0) {
                    // This is a negative value that needs to be moved to the front
                    explanation.innerHTML = `Step ${step + 1}: Found negative value at index ${right} = ${array[right]}, moving to position ${left}`;
                    
                    // Highlight the current negative value
                    const originalElements = originalContainer.querySelectorAll('.array-element');
                    const currentElement = originalElements[right].querySelector('.element-value');
                    const targetElement = originalElements[left].querySelector('.element-value');
                    
                    currentElement.classList.add('rearrange-current');
                    targetElement.classList.add('rearrange-target');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step + 1}:</strong> Moving negative value ${array[right]} from index ${right} to index ${left}
                        </div>
                    `;
                    
                    setTimeout(() => {
                        // Swap elements
                        [array[left], array[right]] = [array[right], array[left]];
                        
                        // Update transformed array
                        renderArrayInContainer(array, 'transformedRearrangeArray');
                        
                        // Remove highlights
                        currentElement.classList.remove('rearrange-current');
                        targetElement.classList.remove('rearrange-target');
                        
                        // Re-highlight the transformed array
                        const transformedElements = transformedContainer.querySelectorAll('.array-element');
                        transformedElements.forEach((element, index) => {
                            const value = parseFloat(array[index]);
                            const valueDiv = element.querySelector('.element-value');
                            
                            if (value < 0) {
                                valueDiv.classList.add('negative-value');
                            } else {
                                valueDiv.classList.add('positive-value');
                            }
                        });
                        
                        left++;
                        right++;
                        step++;
                        
                        rearrangeNext();
                    }, 2000);
                } else {
                    // Positive value, just move right pointer
                    explanation.innerHTML = `Step ${step + 1}: Positive value at index ${right} = ${array[right]}, keeping in place`;
                    
                    const originalElements = originalContainer.querySelectorAll('.array-element');
                    const currentElement = originalElements[right].querySelector('.element-value');
                    currentElement.classList.add('rearrange-current');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step + 1}:</strong> Positive value ${array[right]} at index ${right} - keeping in current position
                        </div>
                    `;
                    
                    setTimeout(() => {
                        currentElement.classList.remove('rearrange-current');
                        right++;
                        step++;
                        rearrangeNext();
                    }, 1500);
                }
            }
            
            // Start the rearrangement process
            rearrangeNext();
        }
    }
}

// NEW: Return to Original after Rearrange
function returnToOriginalAfterRearrange() {
    // Reset to original array
    myArray = [...originalArrayForRearrange];
    originalArrayForRearrange = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isRearrangeRunning = false;
    
    _oplog.info('Rearrange positive/negative values completed - returned to original array');
    _notify.success('Returned to original array after rearrangement');
}
// NEW: Segregate Even & Odd Numbers Handler
function handleSegregateEvenOdd() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isSegregateRunning) {
        _notify.warning('Segregation operation is already in progress');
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
        _notify.danger('Segregation requires all array elements to be numbers');
        return;
    }
    
    isSegregateRunning = true;
    
    // Store original array
    originalArrayForSegregate = [...myArray];
    
    // Show segregation visualization
    showSegregateVisualization();
}
// NEW: Show Segregate Visualization
function showSegregateVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Segregate Even & Odd Numbers</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSegregateArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Segregated Array (Even First)</div>
            <div class="transformed-array-container" id="transformedSegregateArray"></div>
        </div>
        
        <div class="segregate-explanation">
            <p class="mb-2"><strong>Segregation Algorithm:</strong> Move all even numbers to the front while maintaining relative order</p>
            <p class="mb-0" id="segregateExplanation">Initializing segregation process...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="segregateStepsContainer">
            <h6 class="text-center">Segregation Steps</h6>
            <div class="steps-container" id="segregateSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSegregate" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSegregate, 'originalSegregateArray');
    renderArrayInContainer([...originalArrayForSegregate], 'transformedSegregateArray');
    
    performSegregateAnimation();
}
// NEW: Perform Segregate Animation
function performSegregateAnimation() {
    const originalContainer = document.getElementById('originalSegregateArray');
    const transformedContainer = document.getElementById('transformedSegregateArray');
    const explanation = document.getElementById('segregateExplanation');
    const stepsContainer = document.getElementById('segregateSteps');
    const continueButton = document.getElementById('continueAfterSegregate');
    
    const array = [...originalArrayForSegregate];
    const numericArray = array.map(val => parseInt(val));
    let segregatedArray = [...numericArray];
    let nextEvenPos = 0;
    let step = 0;
    
    function performSegregateStep(i) {
        if (i >= segregatedArray.length) {
            // Segregation completed
            explanation.innerHTML = `<strong>Segregation Completed!</strong> All even numbers moved to the front.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Segregation completed! Even numbers: ${segregatedArray.filter(x => x % 2 === 0).length}, Odd numbers: ${segregatedArray.filter(x => x % 2 !== 0).length}
                </div>
            `;
            
            // Highlight even and odd sections
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const evenCount = segregatedArray.filter(x => x % 2 === 0).length;
            
            transformedElements.forEach((el, index) => {
                setTimeout(() => {
                    const valueDiv = el.querySelector('.element-value');
                    if (index < evenCount) {
                        valueDiv.classList.add('even-number');
                    } else {
                        valueDiv.classList.add('odd-number');
                    }
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterSegregate();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSegregate);
            
            return;
        }
        
        step++;
        const currentNumber = segregatedArray[i];
        const isEven = currentNumber % 2 === 0;
        
        explanation.innerHTML = `Step ${step}: Checking element [${i}] = ${currentNumber} (${isEven ? 'EVEN' : 'ODD'})`;
        
        // Highlight current element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[i].querySelector('.element-value');
        currentElement.classList.add('segregate-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${isEven ? 'active' : ''}">
                <strong>Step ${step}:</strong> Checking [${i}] = ${currentNumber} - ${isEven ? 'EVEN (will move to position ' + nextEvenPos + ')' : 'ODD (stays in current position)'}
            </div>
        `;
        
        setTimeout(() => {
            if (isEven && i !== nextEvenPos) {
                // Need to move this even number to nextEvenPos
                explanation.innerHTML = `Step ${step}: Moving EVEN number ${currentNumber} from position ${i} to ${nextEvenPos}`;
                
                // Highlight the target position
                const targetElement = originalElements[nextEvenPos].querySelector('.element-value');
                targetElement.classList.add('segregate-target');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Action:</strong> Moving EVEN number ${currentNumber} from index ${i} to ${nextEvenPos}
                    </div>
                `;
                
                setTimeout(() => {
                    // Perform the swap in segregated array
                    // Move current even number to nextEvenPos, shifting others
                    for (let j = i; j > nextEvenPos; j--) {
                        segregatedArray[j] = segregatedArray[j - 1];
                    }
                    segregatedArray[nextEvenPos] = currentNumber;
                    
                    // Update transformed array display
                    renderArrayInContainer(segregatedArray, 'transformedSegregateArray');
                    
                    // Remove highlights
                    currentElement.classList.remove('segregate-current');
                    targetElement.classList.remove('segregate-target');
                    
                    // Update nextEvenPos
                    nextEvenPos++;
                    
                    // Continue with next element
                    performSegregateStep(nextEvenPos);
                }, 1500);
                
            } else {
                if (isEven) {
                    // Even number already in correct position
                    explanation.innerHTML = `Step ${step}: EVEN number ${currentNumber} already at correct position ${nextEvenPos}`;
                    nextEvenPos++;
                } else {
                    // Odd number, no action needed
                    explanation.innerHTML = `Step ${step}: ODD number ${currentNumber} stays at position ${i}`;
                }
                
                // Remove highlight
                currentElement.classList.remove('segregate-current');
                
                // Continue with next element
                performSegregateStep(i + 1);
            }
        }, 1500);
    }
    
    // Start segregation process
    performSegregateStep(0);
}
// NEW: Return to Original after Segregate
function returnToOriginalAfterSegregate() {
    // Reset to original array
    myArray = [...originalArrayForSegregate];
    originalArrayForSegregate = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSegregateRunning = false;
    
    _oplog.info('Even-odd segregation completed - returned to original array');
    _notify.success('Returned to original array after segregation');
}
// NEW: Count Element Frequency Handler
