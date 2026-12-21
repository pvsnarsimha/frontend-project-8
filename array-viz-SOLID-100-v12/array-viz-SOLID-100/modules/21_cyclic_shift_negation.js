// ============================================================
// MODULE: CYCLIC SHIFT & NEGATION
// CyclicShiftOperation, InPlaceNegation, animations
// Lines in JS block: 17310–17781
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


function handleCyclicShiftOperation(direction) {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - cannot perform cyclic shift');
        return;
    }
    
    if (isCyclicShiftRunning) {
        _notify.warning('A cyclic shift operation is already in progress');
        return;
    }
    
    currentCyclicShiftType = direction;
    cyclicShiftInputGroup.style.display = 'flex';
    
    // Update button text based on direction
    const directionText = direction === 'left' ? 'Left' : 'Right';
    confirmCyclicShiftBtn.innerHTML = `<i class="fas fa-play me-2"></i>Apply Cyclic Shift ${directionText}`;
    
    // Set placeholder with array length info
    cyclicShiftPositionsInput.placeholder = `Enter positions (1 to ${myArray.length})`;
    cyclicShiftPositionsInput.max = myArray.length;
    
    cyclicShiftPositionsInput.focus();
}

// NEW: Confirm Cyclic Shift
function handleConfirmCyclicShift() {
    const positions = parseInt(cyclicShiftPositionsInput.value);
    
    if (isNaN(positions) || positions < 1 || positions > myArray.length) {
        // Show error message in red color
        searchResults.innerHTML = `
            <div class="alert alert-danger mb-0">
                <strong>Error:</strong> Please enter positions between 1 and ${myArray.length}
            </div>
        `;
        _notify.danger(`Please enter positions between 1 and ${myArray.length}`);
        cyclicShiftPositionsInput.focus();
        return;
    }
    
    cyclicShiftPositions = positions;
    
    // Store original array
    originalArrayForCyclicShift = [...myArray];
    
    // Hide input group
    cyclicShiftInputGroup.style.display = 'none';
    cyclicShiftPositionsInput.value = '';
    
    // Start cyclic shift animation
    performCyclicShiftAnimation();
}

// NEW: Cancel Cyclic Shift
function handleCancelCyclicShift() {
    cyclicShiftInputGroup.style.display = 'none';
    cyclicShiftPositionsInput.value = '';
    currentCyclicShiftType = null;
    cyclicShiftPositions = 0;
    
    _notify.info('Cyclic shift operation cancelled');
}

// NEW: Perform Cyclic Shift Animation
function performCyclicShiftAnimation() {
    if (isCyclicShiftRunning) return;
    
    isCyclicShiftRunning = true;
    cyclicShiftLeftBtn.disabled = true;
    cyclicShiftRightBtn.disabled = true;
    
    const directionText = currentCyclicShiftType === 'left' ? 'Left' : 'Right';
    
    // Create dual visualization
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Cyclic Shift ${directionText} by ${cyclicShiftPositions} Positions</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalCyclicArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After Cyclic Shift ${directionText}</div>
            <div class="transformed-array-container" id="transformedCyclicArray"></div>
        </div>
        
        <div class="cyclic-shift-explanation">
            <p class="mb-2"><strong>Cyclic Shift ${directionText}:</strong> Elements wrap around when they reach the end of the array</p>
            <p class="mb-0" id="cyclicShiftExplanation">Preparing cyclic shift animation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="cyclicShiftStepsContainer">
            <h6 class="text-center">Cyclic Shift Steps</h6>
            <div class="steps-container" id="cyclicShiftSteps"></div>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Render both arrays
    renderArrayInContainer(originalArrayForCyclicShift, 'originalCyclicArray');
    renderArrayInContainer([...originalArrayForCyclicShift], 'transformedCyclicArray');
    
    // Start the step-by-step animation
    performStepByStepCyclicShift();
}

// NEW: Perform Step-by-Step Cyclic Shift
function performStepByStepCyclicShift() {
    const originalContainer = document.getElementById('originalCyclicArray');
    const transformedContainer = document.getElementById('transformedCyclicArray');
    const explanation = document.getElementById('cyclicShiftExplanation');
    const stepsContainer = document.getElementById('cyclicShiftSteps');
    
    const n = myArray.length;
    const k = cyclicShiftPositions;
    const direction = currentCyclicShiftType;
    
    // Calculate the shifted array
    let shiftedArray;
    if (direction === 'left') {
        shiftedArray = [...originalArrayForCyclicShift.slice(k), ...originalArrayForCyclicShift.slice(0, k)];
    } else {
        shiftedArray = [...originalArrayForCyclicShift.slice(n - k), ...originalArrayForCyclicShift.slice(0, n - k)];
    }
    
    explanation.innerHTML = `<strong>Cyclic Shift ${direction === 'left' ? 'Left' : 'Right'}:</strong> Moving ${k} position(s) ${direction === 'left' ? 'left' : 'right'} with wrap-around`;
    
    // Show the algorithm explanation
    stepsContainer.innerHTML = `
        <div class="algorithm-step active">
            <strong>Algorithm:</strong> 
            ${direction === 'left' ? 
                `shiftedArray = array[${k}:] + array[:${k}]` : 
                `shiftedArray = array[${n-k}:] + array[:${n-k}]`
            }
        </div>
        <div class="algorithm-step">
            <strong>Step 1:</strong> Identify elements that will move ${direction === 'left' ? 'left' : 'right'} by ${k} positions
        </div>
        <div class="algorithm-step">
            <strong>Step 2:</strong> Elements reaching the ${direction === 'left' ? 'beginning' : 'end'} wrap around to the ${direction === 'left' ? 'end' : 'beginning'}
        </div>
        <div class="algorithm-step">
            <strong>Step 3:</strong> Update array with new positions
        </div>
    `;
    
    let currentStep = 0;
    
    function performNextStep() {
        if (currentStep >= n) {
            // Animation completed
            explanation.innerHTML = `<strong>Cyclic Shift ${direction === 'left' ? 'Left' : 'Right'} Completed!</strong> All ${n} elements shifted by ${k} positions`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Cyclic shift completed! Array will automatically return to original in 5 seconds.
                </div>
            `;
            
            // Update the actual array
            myArray = [...shiftedArray];
            
            // Auto-return to original after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterCyclicShift();
            }, 5000);
            
            return;
        }
        
        const originalIndex = currentStep;
        let newIndex;
        
        if (direction === 'left') {
            newIndex = (originalIndex - k + n) % n;
        } else {
            newIndex = (originalIndex + k) % n;
        }
        
        // Highlight the moving element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        const originalElement = originalElements[originalIndex];
        const transformedElement = transformedElements[newIndex];
        
        const originalValueDiv = originalElement.querySelector('.element-value');
        const transformedValueDiv = transformedElement.querySelector('.element-value');
        
        // Show movement with animation
        originalValueDiv.classList.add('cyclic-shift-moving');
        transformedValueDiv.classList.add('cyclic-shift-new-position');
        
        // Update step explanation
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Move ${currentStep + 1}:</strong> Element "${originalArrayForCyclicShift[originalIndex]}" at [${originalIndex}] 
                → [${newIndex}] ${direction === 'left' ? '(left shift)' : '(right shift)'}
            </div>
        `;
        
        // Scroll to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Update transformed array display
        transformedValueDiv.textContent = originalArrayForCyclicShift[originalIndex];
        
        setTimeout(() => {
            // Remove highlights
            originalValueDiv.classList.remove('cyclic-shift-moving');
            transformedValueDiv.classList.remove('cyclic-shift-new-position');
            transformedValueDiv.classList.add('cyclic-shift-original');
            
            currentStep++;
            performNextStep();
        }, 1000);
    }
    
    // Start the animation
    performNextStep();
}

// NEW: Return to Original Array after Cyclic Shift
function returnToOriginalAfterCyclicShift() {
    if (originalArrayForCyclicShift.length === 0) {
        _notify.info('No original array to return to');
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayForCyclicShift];
    originalArrayForCyclicShift = [];
    
    // Reset the main array display
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset operation state
    isCyclicShiftRunning = false;
    cyclicShiftLeftBtn.disabled = false;
    cyclicShiftRightBtn.disabled = false;
    currentCyclicShiftType = null;
    cyclicShiftPositions = 0;
    
    // Show completion message
    searchResults.innerHTML = `
        <div class="alert alert-success mb-0">
            <strong>Success:</strong> Cyclic shift operation completed and array automatically returned to original state
        </div>
    `;
    
    _oplog.success(`Cyclic shift ${currentCyclicShiftType} by ${cyclicShiftPositions} positions completed and reset`);
    _notify.success('Array returned to original state after cyclic shift');
    
    // Highlight all elements to show reset
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
}
// NEW: In-place Negation Handler
function handleInPlaceNegation() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isNegationRunning) {
        _notify.warning('A negation operation is already in progress');
        return;
    }
    
    // Check if all elements are numbers
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseFloat(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('In-place negation requires all array elements to be numbers');
        return;
    }
    
    isNegationRunning = true;
    inPlaceNegationBtn.disabled = true;
    
    // Store original array
    originalArrayForNegation = [...myArray];
    
    // Show negation visualization
    showNegationVisualization();
}

// NEW: Show Negation Visualization
function showNegationVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">In-place Negation Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalNegationArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After In-place Negation</div>
            <div class="transformed-array-container" id="transformedNegationArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>In-place Negation:</strong> Negates every element of a mutable numeric sequence</p>
            <p class="mb-0" id="negationExplanation">Starting in-place negation operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="negationStepsContainer">
            <h6 class="text-center">Negation Operation Steps</h6>
            <div class="steps-container" id="negationSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterNegation" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForNegation, 'originalNegationArray');
    renderArrayInContainer([...originalArrayForNegation], 'transformedNegationArray');
    
    performNegationAnimation();
}

// NEW: Perform Negation Animation
function performNegationAnimation() {
    const originalContainer = document.getElementById('originalNegationArray');
    const transformedContainer = document.getElementById('transformedNegationArray');
    const explanation = document.getElementById('negationExplanation');
    const stepsContainer = document.getElementById('negationSteps');
    const continueButton = document.getElementById('continueAfterNegation');
    
    const array = [...originalArrayForNegation];
    const n = array.length;
    let currentIndex = 0;
    
    function performNegationStep() {
        if (currentIndex >= n) {
            // Negation completed
            explanation.innerHTML = `<strong>In-place Negation Completed!</strong> All elements have been negated.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${currentIndex + 1}:</strong> In-place negation completed! All ${n} elements have been negated.
                </div>
            `;
            
            // Update the actual array
            myArray = array.map(val => (-parseFloat(val)).toString());
            
            // Show continue button
            continueButton.style.display = 'block';
            
            // Auto-return to original after 5 seconds
            const autoReturnTimer = setTimeout(() => {
                returnToOriginalAfterNegation();
            }, 5000);
            
            // Manual click handler
            continueButton.addEventListener('click', () => {
                clearTimeout(autoReturnTimer);
                returnToOriginalAfterNegation();
            });
            
            return;
        }
        
        // Highlight current element in original array
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const originalValueDiv = originalElements[currentIndex].querySelector('.element-value');
        originalValueDiv.classList.add('negation-current');
        
        // Get current value
        const currentValue = parseFloat(array[currentIndex]);
        const negatedValue = -currentValue;
        
        // Update step explanation
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> 
                Negating element at index [${currentIndex}]<br>
                Original: ${currentValue} → Negated: ${negatedValue}<br>
                Operation: ${currentValue} × (-1) = ${negatedValue}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Update explanation
        explanation.innerHTML = `Negating element at index ${currentIndex}: ${currentValue} → ${negatedValue}`;
        
        // After a delay, update the transformed array
        setTimeout(() => {
            // Update transformed array element
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const transformedValueDiv = transformedElements[currentIndex].querySelector('.element-value');
            transformedValueDiv.textContent = negatedValue;
            transformedValueDiv.classList.add('negation-highlight', 'transform-animation');
            
            // Remove highlight from original element
            originalValueDiv.classList.remove('negation-current');
            
            // Move to next step
            currentIndex++;
            performNegationStep();
        }, 1500);
    }
    
    // Start the step-by-step negation
    performNegationStep();
}

// NEW: Return to Original After Negation
function returnToOriginalAfterNegation() {
    // Reset to original array
    myArray = [...originalArrayForNegation];
    originalArrayForNegation = [];
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isNegationRunning = false;
    inPlaceNegationBtn.disabled = false;
    
    _oplog.success('In-place negation completed and array reset to original');
    _notify.success('In-place negation completed and array reset to original');
}

// NEW: Find Elements Appearing > n/3 Times Handler
