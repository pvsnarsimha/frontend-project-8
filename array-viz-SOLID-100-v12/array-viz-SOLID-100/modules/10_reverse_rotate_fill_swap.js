// ============================================================
// MODULE: REVERSE / ROTATE / FILL / SWAP
// ReverseArray, RotateOperation, FillArray, SwapByValues/Indices, animations
// Lines in JS block: 9232–10257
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


function handleReverseArray() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - cannot reverse');
        return;
    }
    
    // Store original array
    originalArrayForOperations = [...myArray];
    currentOperation = 'reverse';
    
    // Show dual visualization for reversal
    showReverseVisualization();
}

// NEW: Handle Rotate Operation (Left/Right)
function handleRotateOperation(direction) {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - cannot rotate');
        return;
    }
    
    currentOperation = direction;
    
    // Show input for positions
    rotateInputGroup.style.display = 'flex';
    rotatePositionsInput.focus();
    rotatePositionsInput.placeholder = `Enter positions (1 to ${myArray.length})`;
    
    // Update button text based on direction
    confirmRotateBtn.innerHTML = 
        direction === 'left' 
            ? '<i class="fas fa-undo me-2"></i>Rotate Left' 
            : '<i class="fas fa-redo me-2"></i>Rotate Right';
}

// NEW: Confirm Rotate Handler
function handleConfirmRotate() {
    const positions = parseInt(rotatePositionsInput.value);
    const maxPositions = myArray.length;
    
    if (isNaN(positions) || positions < 1 || positions > maxPositions) {
        _notify.danger(`Please enter a valid number between 1 and ${maxPositions}`);
        rotatePositionsInput.focus();
        return;
    }
    
    rotatePositions = positions;
    
    // Store original array
    originalArrayForOperations = [...myArray];
    
    // Hide input group
    rotateInputGroup.style.display = 'none';
    rotatePositionsInput.value = '';
    
    // Show rotation visualization
    if (currentOperation === 'left') {
        showRotateLeftVisualization();
    } else {
        showRotateRightVisualization();
    }
}

// NEW: Cancel Rotate Handler
function handleCancelRotate() {
    rotateInputGroup.style.display = 'none';
    rotatePositionsInput.value = '';
    currentOperation = null;
}

// NEW: Show Reverse Visualization
function showReverseVisualization() {
    // Create dual container for reverse operation
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Array Reversal Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalArrayOp"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrows-alt-h"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Reversed Array</div>
            <div class="transformed-array-container" id="transformedArrayOp"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Reversal Process:</strong> Swapping elements from both ends towards the center</p>
            <p class="mb-0" id="reverseExplanation">Starting reversal animation...</p>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterReverse" style="display: none;">
            <i class="fas fa-play me-1"></i>Continue with Reversed Array
        </button>
    `;
    
    // Replace the main array container
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Render original array
    renderArrayInContainer(originalArrayForOperations, 'originalArrayOp');
    
    // Render reversed array (initially same as original)
    renderArrayInContainer([...originalArrayForOperations], 'transformedArrayOp');
    
    // Start reversal animation
    performReverseAnimation();
}

// NEW: Perform Reverse Animation
function performReverseAnimation() {
    const originalContainer = document.getElementById('originalArrayOp');
    const transformedContainer = document.getElementById('transformedArrayOp');
    const explanation = document.getElementById('reverseExplanation');
    const continueButton = document.getElementById('continueAfterReverse');
    
    const array = [...originalArrayForOperations];
    const n = array.length;
    let step = 0;
    
    function performSwapStep(left, right) {
        if (left >= right) {
            // Reversal completed
            explanation.innerHTML = '<strong>Reversal Completed!</strong> Array has been successfully reversed.';
            
            // Show continue button
            continueButton.style.display = 'block';
            
            // Auto-proceed after 3 seconds
            const autoProceedTimer = setTimeout(() => {
                proceedWithReversedArray();
            }, 3000);
            
            continueButton.addEventListener('click', () => {
                clearTimeout(autoProceedTimer);
                proceedWithReversedArray();
            });
            
            return;
        }
        
        // Update explanation
        explanation.innerHTML = `Swapping elements at indices [${left}] and [${right}]: "${array[left]}" ↔ "${array[right]}"`;
        
        // Highlight elements being swapped in original array
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const leftElement = originalElements[left].querySelector('.element-value');
        const rightElement = originalElements[right].querySelector('.element-value');
        
        leftElement.classList.add('reverse-highlight');
        rightElement.classList.add('reverse-highlight');
        
        // Calculate swap distance for animation
        const leftRect = originalElements[left].getBoundingClientRect();
        const rightRect = originalElements[right].getBoundingClientRect();
        const swapDistance = rightRect.left - leftRect.left;
        
        leftElement.style.setProperty('--swap-distance', `${swapDistance}px`);
        rightElement.style.setProperty('--swap-distance', `-${swapDistance}px`);
        
        // Perform swap animation
        setTimeout(() => {
            leftElement.classList.add('swap-animation');
            rightElement.classList.add('swap-animation');
            
            // After animation, update the transformed array
            setTimeout(() => {
                // Swap the elements
                [array[left], array[right]] = [array[right], array[left]];
                
                // Update transformed array display
                renderArrayInContainer(array, 'transformedArrayOp');
                
                // Remove highlights
                leftElement.classList.remove('reverse-highlight', 'swap-animation');
                rightElement.classList.remove('reverse-highlight', 'swap-animation');
                
                // Move to next pair
                step++;
                performSwapStep(left + 1, right - 1);
            }, 1000);
        }, 500);
    }
    
    // Start the reversal process
    performSwapStep(0, n - 1);
}

// NEW: Proceed with Reversed Array
function proceedWithReversedArray() {
    // Reverse the actual array
    myArray.reverse();
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    _oplog.success('Array reversed successfully');
    _notify.success('Array reversed successfully');
    
    // Auto-reset after 8 seconds
    setTimeout(() => {
        resetAfterOperation();
    }, 8000);
}

// NEW: Show Rotate Left Visualization
function showRotateLeftVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Rotate Left by ${rotatePositions} Position(s)</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalArrayOp"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-left"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Rotated Array</div>
            <div class="transformed-array-container" id="transformedArrayOp"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Rotation Process:</strong> Moving first ${rotatePositions} element(s) to the end</p>
            <p class="mb-0" id="rotateExplanation">Starting rotation animation...</p>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterRotate" style="display: none;">
            <i class="fas fa-play me-1"></i>Continue with Rotated Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForOperations, 'originalArrayOp');
    renderArrayInContainer([...originalArrayForOperations], 'transformedArrayOp');
    
    performRotateLeftAnimation();
}

// NEW: Show Rotate Right Visualization
function showRotateRightVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Rotate Right by ${rotatePositions} Position(s)</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalArrayOp"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-right"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Rotated Array</div>
            <div class="transformed-array-container" id="transformedArrayOp"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Rotation Process:</strong> Moving last ${rotatePositions} element(s) to the beginning</p>
            <p class="mb-0" id="rotateExplanation">Starting rotation animation...</p>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterRotate" style="display: none;">
            <i class="fas fa-play me-1"></i>Continue with Rotated Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForOperations, 'originalArrayOp');
    renderArrayInContainer([...originalArrayForOperations], 'transformedArrayOp');
    
    performRotateRightAnimation();
}

// NEW: Perform Rotate Left Animation
function performRotateLeftAnimation() {
    const originalContainer = document.getElementById('originalArrayOp');
    const transformedContainer = document.getElementById('transformedArrayOp');
    const explanation = document.getElementById('rotateExplanation');
    const continueButton = document.getElementById('continueAfterRotate');
    
    const array = [...originalArrayForOperations];
    const k = rotatePositions;
    let currentStep = 0;
    
    function performRotationStep() {
        if (currentStep >= k) {
            // Rotation completed
            explanation.innerHTML = `<strong>Rotation Completed!</strong> Array rotated left by ${k} position(s).`;
            
            continueButton.style.display = 'block';
            const autoProceedTimer = setTimeout(() => {
                proceedWithRotatedArray();
            }, 3000);
            
            continueButton.addEventListener('click', () => {
                clearTimeout(autoProceedTimer);
                proceedWithRotatedArray();
            });
            
            return;
        }
        
        // Show current step
        explanation.innerHTML = `Moving element from position ${currentStep} to the end: "${array[currentStep]}"`;
        
        // Highlight current element being moved
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentStep].querySelector('.element-value');
        currentElement.classList.add('rotate-highlight');
        
        // Perform rotation animation
        setTimeout(() => {
            // Remove element from beginning and add to end
            const elementToMove = array.shift();
            array.push(elementToMove);
            
            // Update transformed array display
            renderArrayInContainer(array, 'transformedArrayOp');
            
            // Remove highlight
            currentElement.classList.remove('rotate-highlight');
            
            // Move to next step
            currentStep++;
            performRotationStep();
        }, 1500);
    }
    
    // Start rotation process
    performRotationStep();
}

// NEW: Perform Rotate Right Animation
function performRotateRightAnimation() {
    const originalContainer = document.getElementById('originalArrayOp');
    const transformedContainer = document.getElementById('transformedArrayOp');
    const explanation = document.getElementById('rotateExplanation');
    const continueButton = document.getElementById('continueAfterRotate');
    
    const array = [...originalArrayForOperations];
    const k = rotatePositions;
    let currentStep = 0;
    
    function performRotationStep() {
        if (currentStep >= k) {
            // Rotation completed
            explanation.innerHTML = `<strong>Rotation Completed!</strong> Array rotated right by ${k} position(s).`;
            
            continueButton.style.display = 'block';
            const autoProceedTimer = setTimeout(() => {
                proceedWithRotatedArray();
            }, 3000);
            
            continueButton.addEventListener('click', () => {
                clearTimeout(autoProceedTimer);
                proceedWithRotatedArray();
            });
            
            return;
        }
        
        // Show current step
        const moveIndex = array.length - 1;
        explanation.innerHTML = `Moving element from position ${moveIndex} to the beginning: "${array[moveIndex]}"`;
        
        // Highlight current element being moved
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[moveIndex].querySelector('.element-value');
        currentElement.classList.add('rotate-highlight');
        
        // Perform rotation animation
        setTimeout(() => {
            // Remove element from end and add to beginning
            const elementToMove = array.pop();
            array.unshift(elementToMove);
            
            // Update transformed array display
            renderArrayInContainer(array, 'transformedArrayOp');
            
            // Remove highlight
            currentElement.classList.remove('rotate-highlight');
            
            // Move to next step
            currentStep++;
            performRotationStep();
        }, 1500);
    }
    
    // Start rotation process
    performRotationStep();
}

// NEW: Proceed with Rotated Array
function proceedWithRotatedArray() {
    // Apply the rotation to the actual array
    if (currentOperation === 'left') {
        // Rotate left
        for (let i = 0; i < rotatePositions; i++) {
            myArray.push(myArray.shift());
        }
    } else {
        // Rotate right
        for (let i = 0; i < rotatePositions; i++) {
            myArray.unshift(myArray.pop());
        }
    }
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    const operationName = currentOperation === 'left' ? 'left rotation' : 'right rotation';
    _oplog.success(`Array ${operationName} by ${rotatePositions} position(s)`);
    _notify.success(`Array ${operationName} by ${rotatePositions} position(s) successful`);
    
    // Auto-reset after 8 seconds
    setTimeout(() => {
        resetAfterOperation();
    }, 8000);
}

// NEW: Reset after operation
function resetAfterOperation() {
    if (originalArrayForOperations.length === 0) {
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayForOperations];
    originalArrayForOperations = [];
    currentOperation = null;
    rotatePositions = 0;
    
    _render.refresh();
    updateStats();
    
    _oplog.info('Reset to original array after operation');
    _notify.info('Automatically reset to original array');
}
// NEW: Fill Array Handler
// NEW: Fill Array Handler
function handleFillArray() {
    const value = fillValue.value.trim();
    
    if (value === '') {
        _notify.warning('Please enter a value to fill');
        fillValue.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    const startIndex = fillStart.value === '' ? 0 : parseInt(fillStart.value);
    const endIndex = fillEnd.value === '' ? myArray.length - 1 : parseInt(fillEnd.value);
    
    // Validate indices
    if (isNaN(startIndex) || startIndex < 0 || startIndex >= myArray.length) {
        _notify.danger(`Please enter a valid start index between 0 and ${myArray.length - 1}`);
        fillStart.focus();
        return;
    }
    
    if (isNaN(endIndex) || endIndex < 0 || endIndex >= myArray.length) {
        _notify.danger(`Please enter a valid end index between 0 and ${myArray.length - 1}`);
        fillEnd.focus();
        return;
    }
    
    // ADD THIS VALIDATION: Check if start index is greater than end index
    if (startIndex > endIndex) {
        _notify.danger('Start index cannot be greater than end index');
        fillStart.focus();
        return;
    }
    
    // Store original array
    originalArrayForFill = [...myArray];
    isFillOperation = true;
    
    // Show fill operation visualization
    showFillVisualization(value, startIndex, endIndex);
}
// NEW: Show Fill Visualization
function showFillVisualization(value, startIndex, endIndex) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Fill Array Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalArrayOp"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After Fill Operation</div>
            <div class="transformed-array-container" id="transformedArrayOp"></div>
        </div>
        
        <div class="operation-explanation">
           <p class="mb-2"><strong>Fill Operation:</strong> Setting elements from index ${startIndex} to ${endIndex} to value "${value}"</p>
            <p class="mb-0" id="fillExplanation">Starting fill operation...</p>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterFill" style="display: none;">
            <i class="fas fa-play me-1"></i>Continue with Filled Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForFill, 'originalArrayOp');
    renderArrayInContainer([...originalArrayForFill], 'transformedArrayOp');
    
    performFillAnimation(value, startIndex, endIndex);
}

// NEW: Perform Fill Animation
function performFillAnimation(value, startIndex, endIndex) {
    const originalContainer = document.getElementById('originalArrayOp');
    const transformedContainer = document.getElementById('transformedArrayOp');
    const explanation = document.getElementById('fillExplanation');
    const continueButton = document.getElementById('continueAfterFill');
    
    const array = [...originalArrayForFill];
    let currentIndex = startIndex;
    
    function performFillStep() {
        if (currentIndex > endIndex) {
            // Fill operation completed
            explanation.innerHTML = `<strong>Fill Operation Completed!</strong> Filled ${endIndex - startIndex + 1} elements with value "${value}"`;
            
            continueButton.style.display = 'block';
            const autoProceedTimer = setTimeout(() => {
                proceedWithFilledArray(value, startIndex, endIndex);
            }, 3000);
            
            continueButton.addEventListener('click', () => {
                clearTimeout(autoProceedTimer);
                proceedWithFilledArray(value, startIndex, endIndex);
            });
            
            return;
        }
        
        // Update explanation
        explanation.innerHTML = `Filling index ${currentIndex} with value "${value}"`;
        
        // Highlight current element being filled
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentIndex].querySelector('.element-value');
        currentElement.classList.add('update');
        
        // Perform fill animation
        setTimeout(() => {
            // Update the array
            array[currentIndex] = value;
            
            // Update transformed array display
            renderArrayInContainer(array, 'transformedArrayOp');
            
            // Highlight the filled element in transformed array
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const transformedElement = transformedElements[currentIndex].querySelector('.element-value');
            transformedElement.classList.add('create', 'pulse');
            
            // Remove highlight from original element
            currentElement.classList.remove('update');
            
            // Move to next index
            currentIndex++;
            performFillStep();
        }, 800);
    }
    
    // Start fill operation
    performFillStep();
}

// NEW: Proceed with Filled Array
function proceedWithFilledArray(value, startIndex, endIndex) {
    // Apply the fill operation to the actual array
    for (let i = startIndex; i <= endIndex; i++) {
        myArray[i] = value;
    }
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Clear inputs
    fillValue.value = '';
    fillStart.value = '';
    fillEnd.value = '';
    
    _oplog.warning(`Filled array from index ${startIndex} to ${endIndex} with value "${value}"`);
    _notify.success(`Array filled successfully with "${value}"`);
    
    // Auto-reset after 8 seconds
    setTimeout(() => {
        resetAfterFillOperation();
    }, 8000);
}

// NEW: Reset after Fill Operation
function resetAfterFillOperation() {
    if (!isFillOperation || originalArrayForFill.length === 0) {
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayForFill];
    originalArrayForFill = [];
    isFillOperation = false;
    
    _render.refresh();
    updateStats();
    
    _oplog.info('Reset to original array after fill operation');
    _notify.info('Automatically reset to original array');
}

// NEW: Show Swap Input Group
function showSwapInputGroup(type) {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Hide all swap groups first
    swapByValuesGroup.style.display = 'none';
    swapByIndicesGroup.style.display = 'none';
    
    // Show the selected group
    if (type === 'values') {
        swapByValuesGroup.style.display = 'block';
        swapCount.focus();
    } else {
        swapByIndicesGroup.style.display = 'block';
        swapIndicesCount.focus();
    }
}

// NEW: Confirm Swap Count Handler (for values)
function handleConfirmSwapCount() {
    const count = parseInt(swapCount.value);
    
    if (isNaN(count) || count < 2) {
        _notify.danger('Please enter a valid number (minimum 2)');
        swapCount.focus();
        return;
    }
    
    if (count > myArray.length) {
        _notify.danger(`Cannot swap more elements than array size (${myArray.length})`);
        swapCount.focus();
        return;
    }
    
    // Create input fields for values
    swapValuesInputs.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Value ${i + 1}</span>
            <input type="text" class="form-control swap-value-input" placeholder="Enter element value">
        `;
        swapValuesInputs.appendChild(inputGroup);
    }
    
    const confirmButton = document.createElement('button');
    confirmButton.className = 'btn btn-glow w-100';
    confirmButton.innerHTML = '<i class="fas fa-exchange-alt me-2"></i>Perform Swap';
    confirmButton.addEventListener('click', handleSwapByValues);
    swapValuesInputs.appendChild(confirmButton);
}

// NEW: Confirm Swap Count Handler (for indices)
// NEW: Confirm Swap Count Handler (for indices)
function handleConfirmSwapIndicesCount() {
    const count = parseInt(swapIndicesCount.value);
    
    if (isNaN(count) || count < 2) {  // This line already ensures minimum 2
        _notify.danger('Please enter a valid number (minimum 2)');
        swapIndicesCount.focus();
        return;
    }
    
    if (count > myArray.length) {
        _notify.danger(`Cannot swap more indices than array size (${myArray.length})`);
        swapIndicesCount.focus();
        return;
    }
    
    // ADD THIS VALIDATION: Ensure we have enough unique indices available
    if (count > myArray.length) {
        _notify.danger(`Cannot select more than ${myArray.length} unique indices`);
        swapIndicesCount.focus();
        return;
    }
    
    // Create input fields for indices
    swapIndicesInputs.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Index ${i + 1}</span>
            <input type="number" class="form-control swap-index-input" placeholder="Enter index (0 to ${myArray.length - 1})" min="0" max="${myArray.length - 1}">
        `;
        swapIndicesInputs.appendChild(inputGroup);
    }
    
    const confirmButton = document.createElement('button');
    confirmButton.className = 'btn btn-glow w-100';
    confirmButton.innerHTML = '<i class="fas fa-sync-alt me-2"></i>Perform Swap';
    confirmButton.addEventListener('click', handleSwapByIndices);
    swapIndicesInputs.appendChild(confirmButton);
}

// NEW: Swap by Values Handler
function handleSwapByValues() {
    const valueInputs = document.querySelectorAll('.swap-value-input');
    const values = [];
    
    // Collect values
    for (let input of valueInputs) {
        const value = input.value.trim();
        if (value === '') {
            _notify.warning('Please fill all value fields');
            input.focus();
            return;
        }
        values.push(value);
    }
    
    // Check if all values exist in array
    const indices = [];
    for (let value of values) {
        let found = false;
        for (let i = 0; i < myArray.length; i++) {
            if (myArray[i] === value) {
                indices.push(i);
                found = true;
                break;
            }
        }
        if (!found) {
            _notify.danger(`Value "${value}" not found in array`);
            return;
        }
    }
    
    // Check for duplicate indices (same value multiple times)
    if (new Set(indices).size !== indices.length) {
        _notify.warning('Cannot swap the same element multiple times');
        return;
    }
    
    // Store original array
    originalArrayForSwap = [...myArray];
    isSwapOperation = true;
    
    // Perform swap visualization
    showSwapVisualization(indices, 'values');
}

// NEW: Swap by Indices Handler
// NEW: Swap by Indices Handler
function handleSwapByIndices() {
    const indexInputs = document.querySelectorAll('.swap-index-input');
    const indices = [];
    
    // Collect indices
    for (let input of indexInputs) {
        const index = parseInt(input.value);
        if (isNaN(index) || index < 0 || index >= myArray.length) {
            _notify.danger(`Please enter valid indices between 0 and ${myArray.length - 1}`);
            input.focus();
            return;
        }
        indices.push(index);
    }
    
    // Check for duplicate indices
    if (new Set(indices).size !== indices.length) {
        _notify.warning('Cannot swap the same index multiple times');
        return;
    }
    
    // ADD THIS VALIDATION: Check if there are at least 2 unique indices to swap
    if (indices.length < 2) {
        _notify.warning('At least 2 different indices are required for swapping');
        return;
    }
    
    // Store original array
    originalArrayForSwap = [...myArray];
    isSwapOperation = true;
    
    // Perform swap visualization
    showSwapVisualization(indices, 'indices');
}

// NEW: Show Swap Visualization
function showSwapVisualization(indices, type) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Swap Elements Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalArrayOp"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrows-alt-h"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After Swap Operation</div>
            <div class="transformed-array-container" id="transformedArrayOp"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Swap Operation:</strong> Swapping ${indices.length} elements</p>
            <p class="mb-0" id="swapExplanation">Starting swap operation...</p>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSwap" style="display: none;">
            <i class="fas fa-play me-1"></i>Continue with Swapped Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSwap, 'originalArrayOp');
    renderArrayInContainer([...originalArrayForSwap], 'transformedArrayOp');
    
    performSwapAnimation(indices);
}

// NEW: Perform Swap Animation
function performSwapAnimation(indices) {
    const originalContainer = document.getElementById('originalArrayOp');
    const transformedContainer = document.getElementById('transformedArrayOp');
    const explanation = document.getElementById('swapExplanation');
    const continueButton = document.getElementById('continueAfterSwap');
    
    const array = [...originalArrayForSwap];
    const n = indices.length;
    
    // Perform circular swap
    function performSwapStep(step) {
        if (step >= n) {
            // Swap operation completed
            explanation.innerHTML = `<strong>Swap Operation Completed!</strong> Successfully swapped ${n} elements`;
            
            continueButton.style.display = 'block';
            const autoProceedTimer = setTimeout(() => {
                proceedWithSwappedArray(indices);
            }, 3000);
            
            continueButton.addEventListener('click', () => {
                clearTimeout(autoProceedTimer);
                proceedWithSwappedArray(indices);
            });
            
            return;
        }
        
        const currentIndex = indices[step];
        const nextIndex = indices[(step + 1) % n];
        
        // Update explanation
        explanation.innerHTML = `Swapping index ${currentIndex} ("${array[currentIndex]}") with index ${nextIndex} ("${array[nextIndex]}")`;
        
        // Highlight elements being swapped
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentIndex].querySelector('.element-value');
        const nextElement = originalElements[nextIndex].querySelector('.element-value');
        
        currentElement.classList.add('reverse-highlight');
        nextElement.classList.add('reverse-highlight');
        
        // Calculate swap distance for animation
        const currentRect = originalElements[currentIndex].getBoundingClientRect();
        const nextRect = originalElements[nextIndex].getBoundingClientRect();
        const swapDistance = nextRect.left - currentRect.left;
        
        currentElement.style.setProperty('--swap-distance', `${swapDistance}px`);
        nextElement.style.setProperty('--swap-distance', `-${swapDistance}px`);
        
        // Perform swap animation
        setTimeout(() => {
            currentElement.classList.add('swap-animation');
            nextElement.classList.add('swap-animation');
            
            // After animation, update the array
            setTimeout(() => {
                // Swap the elements
                [array[currentIndex], array[nextIndex]] = [array[nextIndex], array[currentIndex]];
                
                // Update transformed array display
                renderArrayInContainer(array, 'transformedArrayOp');
                
                // Remove highlights
                currentElement.classList.remove('reverse-highlight', 'swap-animation');
                nextElement.classList.remove('reverse-highlight', 'swap-animation');
                
                // Move to next step
                performSwapStep(step + 1);
            }, 1000);
        }, 500);
    }
    
    // Start swap operation
    performSwapStep(0);
}

// NEW: Proceed with Swapped Array
function proceedWithSwappedArray(indices) {
    // Apply the swap operation to the actual array
    const n = indices.length;
    const tempArray = [...myArray];
    
    // Perform circular swap
    for (let i = 0; i < n - 1; i++) {
        [tempArray[indices[i]], tempArray[indices[i + 1]]] = [tempArray[indices[i + 1]], tempArray[indices[i]]];
    }
    
    myArray = tempArray;
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Clear swap inputs
    swapCount.value = '';
    swapIndicesCount.value = '';
    swapValuesInputs.innerHTML = '';
    swapIndicesInputs.innerHTML = '';
    swapByValuesGroup.style.display = 'none';
    swapByIndicesGroup.style.display = 'none';
    
    _oplog.log(`Swapped ${indices.length} elements at indices: ${indices.join(', ')}`, 'warning');
    _notify.success('Elements swapped successfully');
    
    // Auto-reset after 8 seconds
    setTimeout(() => {
        resetAfterSwapOperation();
    }, 8000);
}

// NEW: Reset after Swap Operation
function resetAfterSwapOperation() {
    if (!isSwapOperation || originalArrayForSwap.length === 0) {
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayForSwap];
    originalArrayForSwap = [];
    isSwapOperation = false;
    
    _render.refresh();
    updateStats();
    
    _oplog.info('Reset to original array after swap operation');
    _notify.info('Automatically reset to original array');
}
// NEW: Two-Pointer Traversal Handler
