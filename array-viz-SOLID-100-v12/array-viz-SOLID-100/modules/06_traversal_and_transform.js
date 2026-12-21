// ============================================================
// MODULE: TRAVERSAL & TRANSFORM
// Shift, Pop, TraverseForward/Backward, CumulativeSum, PrefixSum
// Lines in JS block: 6244–6835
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


function handleShiftLeft() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - cannot shift');
        return;
    }
    
    // Store original array if this is the first shift operation
    if (!isShifted) {
        originalArrayForShift = [...myArray];
    }
    
    // Perform left shift
    const firstElement = myArray.shift(); // Remove first element
    myArray.push(firstElement); // Add it to the end
    
    _render.refresh();
    updateStats();
    isShifted = true;
    
    // Animate the shift
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'update');
        });
    }, 100);
    
    _oplog.warning(`Shifted array left. First element "${firstElement}" moved to end`);
    _notify.success('Array shifted left successfully');
}

// NEW: Shift Right Handler
function handleShiftRight() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - cannot shift');
        return;
    }
    
    // Store original array if this is the first shift operation
    if (!isShifted) {
        originalArrayForShift = [...myArray];
    }
    
    // Perform right shift
    const lastElement = myArray.pop(); // Remove last element
    myArray.unshift(lastElement); // Add it to the beginning
    
    _render.refresh();
    updateStats();
    isShifted = true;
    
    // Animate the shift
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'update');
        });
    }, 100);
    
    _oplog.warning(`Shifted array right. Last element "${lastElement}" moved to beginning`);
    _notify.success('Array shifted right successfully');
}

// NEW: Reset Shift Handler
function handleResetShift() {
    if (!isShifted || originalArrayForShift.length === 0) {
        _notify.info('No shift operation to reset');
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayForShift];
    originalArrayForShift = [];
    isShifted = false;
    
    _render.refresh();
    updateStats();
    
    // Highlight all elements
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
    
    _oplog.info('Reset array to original state after shift operations');
    _notify.success('Array reset to original state');
}

// NEW: Pop Last Element Handler
function handlePopLast() {
    if (myArray.length === 0) {
        // Show error message in red color
        searchResults.innerHTML = `
            <p class="mb-1 text-danger"><strong>Error: No elements in array</strong></p>
            <p class="mb-0 text-danger">Array is empty. Please add elements first.</p>
        `;
        _notify.danger('Array is empty. Cannot pop last element.');
        _oplog.danger('Attempted to pop from empty array - failed');
        return;
    }
    
    const lastElement = myArray[myArray.length - 1];
    const lastIndex = myArray.length - 1;
    
    // Highlight the last element before popping
    highlightElement(lastIndex, 'delete', () => {
        myArray.pop(); // Remove last element
        _render.refresh();
        updateStats();
        
        // Show success message in green color
        searchResults.innerHTML = `
            <p class="mb-1 text-success"><strong>Success: Last Element Popped</strong></p>
            <p class="mb-1">Popped Element: "${lastElement}"</p>
            <p class="mb-0">New array length: ${myArray.length}</p>
        `;
        
        _oplog.success(`Popped last element: "${lastElement}"`);
        _notify.success(`Last element "${lastElement}" popped successfully`);
    });
}    
// NEW: Traverse Forward Handler
function handleTraverseForward() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isTraversalRunning) {
        _notify.warning('A traversal operation is already in progress');
        return;
    }
    
    isTraversalRunning = true;
    traversalDirection = 'forward';
    traverseForwardBtn.disabled = true;
    traverseBackwardBtn.disabled = true;
    
    // Reset all elements first
    const elements = document.querySelectorAll('.array-element');
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('traverse-current', 'traverse-completed');
    });
    
    // Start traversal from index 0
    performTraverseForward(0);
}

// NEW: Traverse Backward Handler
function handleTraverseBackward() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isTraversalRunning) {
        _notify.warning('A traversal operation is already in progress');
        return;
    }
    
    isTraversalRunning = true;
    traversalDirection = 'backward';
    traverseForwardBtn.disabled = true;
    traverseBackwardBtn.disabled = true;
    
    // Reset all elements first
    const elements = document.querySelectorAll('.array-element');
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('traverse-current', 'traverse-completed');
    });
    
    // Start traversal from last index
    performTraverseBackward(myArray.length - 1);
}

// NEW: Perform Forward Traversal
function performTraverseForward(currentIndex) {
    if (currentIndex >= myArray.length || traversalDirection !== 'forward') {
        // Traversal completed
        resetTraversalState();
        _oplog.success('Forward traversal completed');
        _notify.success('Forward traversal completed');
        return;
    }
    
    const elements = document.querySelectorAll('.array-element');
    
    // Mark previous elements as completed
    for (let i = 0; i < currentIndex; i++) {
        const prevElement = elements[i];
        const prevValueDiv = prevElement.querySelector('.element-value');
        prevValueDiv.classList.remove('traverse-current');
        prevValueDiv.classList.add('traverse-completed');
    }
    
    // Highlight current element
    const currentElement = elements[currentIndex];
    const valueDiv = currentElement.querySelector('.element-value');
    valueDiv.classList.remove('traverse-completed');
    valueDiv.classList.add('traverse-current');
    
    // Update search results to show current traversal status
    searchResults.innerHTML = `
        <p class="mb-1"><strong>Forward Traversal in Progress</strong></p>
        <p class="mb-1">Current Index: [${currentIndex}]</p>
        <p class="mb-1">Current Value: "${myArray[currentIndex]}"</p>
        <p class="mb-0">Progress: ${currentIndex + 1}/${myArray.length}</p>
    `;
    
    // Move to next element after delay
    setTimeout(() => {
        performTraverseForward(currentIndex + 1);
    }, 800);
}

// NEW: Perform Backward Traversal
function performTraverseBackward(currentIndex) {
    if (currentIndex < 0 || traversalDirection !== 'backward') {
        // Traversal completed
        resetTraversalState();
        _oplog.success('Backward traversal completed');
        _notify.success('Backward traversal completed');
        return;
    }
    
    const elements = document.querySelectorAll('.array-element');
    
    // Mark elements after current as completed
    for (let i = myArray.length - 1; i > currentIndex; i--) {
        const nextElement = elements[i];
        const nextValueDiv = nextElement.querySelector('.element-value');
        nextValueDiv.classList.remove('traverse-current');
        nextValueDiv.classList.add('traverse-completed');
    }
    
    // Highlight current element
    const currentElement = elements[currentIndex];
    const valueDiv = currentElement.querySelector('.element-value');
    valueDiv.classList.remove('traverse-completed');
    valueDiv.classList.add('traverse-current');
    
    // Update search results to show current traversal status
    searchResults.innerHTML = `
        <p class="mb-1"><strong>Backward Traversal in Progress</strong></p>
        <p class="mb-1">Current Index: [${currentIndex}]</p>
        <p class="mb-1">Current Value: "${myArray[currentIndex]}"</p>
        <p class="mb-0">Progress: ${myArray.length - currentIndex}/${myArray.length}</p>
    `;
    
    // Move to previous element after delay
    setTimeout(() => {
        performTraverseBackward(currentIndex - 1);
    }, 800);
}

// NEW: Reset Traversal State
function resetTraversalState() {
    isTraversalRunning = false;
    traversalDirection = null;
    traverseForwardBtn.disabled = false;
    traverseBackwardBtn.disabled = false;
    
    // Reset all traversal highlights
    const elements = document.querySelectorAll('.array-element');
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('traverse-current', 'traverse-completed');
    });
    
    // Clear search results after a short delay
    setTimeout(() => {
        searchResults.innerHTML = '<p class="text-center mb-0">Traversal operation completed</p>';
    }, 2000);
}
// Calculate sum of all elements
function calculateSum() {
    if (myArray.length === 0) return 0;
    
    let sum = 0;
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (!isNaN(num)) {
            sum += num;
        }
    }
    return sum;
}

// Calculate product of all elements
function calculateProduct() {
    if (myArray.length === 0) return 1;
    
    let product = 1;
    let hasValidNumbers = false;
    
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (!isNaN(num)) {
            product *= num;
            hasValidNumbers = true;
        }
    }
    
    return hasValidNumbers ? product : 0;
}
// NEW: Cumulative Sum Array Handler (Updated)
// UPDATED: Cumulative Sum Array Handler with Dual Display
function handleCumulativeSum() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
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
        _notify.danger('Cumulative sum requires all array elements to be numbers');
        return;
    }
    
    // Store original array BEFORE transformation
    if (!isSubarray) {
        originalArray = [...myArray];
    }
    
    // Create cumulative sum array
    const cumulativeArray = [];
    let runningSum = 0;
    
    for (let i = 0; i < myArray.length; i++) {
        runningSum += parseFloat(myArray[i]);
        cumulativeArray.push(runningSum.toString());
    }
    
    // Show dual array visualization with step-by-step calculation
    showDualArrayVisualizationWithCalculation(
        originalArray, 
        cumulativeArray, 
        'Cumulative Sum Transformation',
        'Each element contains the sum of all previous elements including current',
        'cumulative'
    );
}

// UPDATED: Prefix Sum Array Handler with Step-by-Step Calculation Animation
function handlePrefixSum() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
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
        _notify.danger('Prefix sum requires all array elements to be numbers');
        return;
    }
    
    // Store original array BEFORE transformation
    if (!isSubarray) {
        originalArray = [...myArray];
    }
    
    // Create prefix sum array
    const prefixArray = [];
    let runningSum = 0;
    
    for (let i = 0; i < myArray.length; i++) {
        runningSum += parseFloat(myArray[i]);
        prefixArray.push(runningSum.toString());
    }
    
    // Show dual array visualization with step-by-step calculation
    showDualArrayVisualizationWithCalculation(
        originalArray, 
        prefixArray, 
        'Prefix Sum Transformation',
        'Each element contains the sum of all elements from index 0 to current index',
        'prefix'
    );
}

// NEW: Show Dual Array Visualization with Step-by-Step Calculation
function showDualArrayVisualizationWithCalculation(originalArray, transformedArray, title, explanation, type) {
    // Create dual array container
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-array-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">${title}</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalArrayVis"></div>
        </div>
        
        <div class="transformation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">${type === 'cumulative' ? 'Cumulative Sum Array' : 'Prefix Sum Array'}</div>
            <div class="transformed-array-container" id="transformedArrayVis"></div>
        </div>
        
        <div class="transformation-explanation">
            <p class="mb-0">${explanation}</p>
        </div>
        
        <div class="calculation-steps mt-3" id="calculationSteps">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="stepsContainer"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterVisualization" style="display: none;">
            <i class="fas fa-play me-1"></i>Continue with Transformed Array
        </button>
    `;
    
    // Replace the main array container with dual visualization
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Render original array
    renderArrayInContainer(originalArray, 'originalArrayVis');
    
    // Render empty transformed array
    renderArrayInContainer(new Array(originalArray.length).fill('?'), 'transformedArrayVis');
    
    // Start step-by-step calculation animation
    performStepByStepCalculation(originalArray, transformedArray, type);
}

// NEW: Perform Step-by-Step Calculation Animation
// NEW: Modified function to automatically handle transformation
function performStepByStepCalculation(originalArray, transformedArray, type) {
    const stepsContainer = document.getElementById('stepsContainer');
    const transformedContainer = document.getElementById('transformedArrayVis');
    const originalContainer = document.getElementById('originalArrayVis');
    const continueButton = document.getElementById('continueAfterVisualization');
    
    let runningSum = 0;
    let currentStep = 0;
    
    // Function to perform one calculation step
    function performStep(index) {
        if (index >= originalArray.length) {
            // All steps completed
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${currentStep}:</strong> Calculation Complete!
                </div>
            `;
            
            // Show continue button
            continueButton.style.display = 'block';
            
            // Auto-proceed after 3 seconds if user doesn't click the button
            const autoProceedTimer = setTimeout(() => {
                proceedWithTransformation();
            }, 3000);
            
            // Manual click handler
            continueButton.addEventListener('click', () => {
                clearTimeout(autoProceedTimer);
                proceedWithTransformation();
            });
            
            return;
        }
        
        // Highlight current original element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const originalValueDiv = originalElements[index].querySelector('.element-value');
        originalValueDiv.classList.add('traverse-current');
        
        // Calculate new value
        const currentValue = parseFloat(originalArray[index]);
        runningSum += currentValue;
        
        // Update step explanation
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentStep}:</strong> 
                ${type === 'cumulative' ? 'Cumulative' : 'Prefix'} Sum [${index}] = 
                ${index > 0 ? `${runningSum - currentValue} + ${currentValue}` : currentValue} 
                = ${runningSum}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // After a delay, update the transformed array
        setTimeout(() => {
            // Update transformed array element
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const transformedValueDiv = transformedElements[index].querySelector('.element-value');
            transformedValueDiv.textContent = runningSum;
            transformedValueDiv.classList.add('cumulative-highlight', 'transform-animation');
            
            // Remove highlight from original element
            originalValueDiv.classList.remove('traverse-current');
            
            // Move to next step
            currentStep++;
            performStep(index + 1);
        }, 1500);
    }
    
    // Function to proceed with transformation
    function proceedWithTransformation() {
        // Update the actual array
        myArray = [...transformedArray];
        isSubarray = true;
        
        // Remove dual visualization and return to normal view
        const mainContainer = document.getElementById('arrayContainer');
        mainContainer.innerHTML = '';
        _render.refresh();
        updateStats();
        
        _oplog.success(`Transformed array to ${type === 'cumulative' ? 'cumulative sum' : 'prefix sum'}`);
        _notify.success(`Array transformed to ${type === 'cumulative' ? 'cumulative sum' : 'prefix sum'} successfully`);
        
        // Auto-reset after 10 seconds
        setTimeout(() => {
            if (isSubarray && originalArray.length > 0) {
                resetAfterTransformation();
                _notify.info(`Automatically reset to original array after ${type === 'cumulative' ? 'cumulative sum' : 'prefix sum'}`);
            }
        }, 10000);
    }
    
    // Start the step-by-step calculation
    performStep(0);
}

// NEW: Reset after transformation
function resetAfterTransformation() {
    if (!isSubarray || originalArray.length === 0) {
        _notify.info('No transformation to reset');
        return;
    }
    
    // Reset to original array
    myArray = [...originalArray];
    originalArray = [];
    isSubarray = false;
    
    _render.refresh();
    updateStats();
    
    // Clear search results
    searchResults.innerHTML = '<p class="text-center mb-0">Reset to original array</p>';
    
    // Highlight all elements
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
    
    _oplog.info('Reset to original array after transformation');
    _notify.success('Reset to original array successfully');
}
// NEW: Find Subarray with Given Sum Handler
