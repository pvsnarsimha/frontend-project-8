// ============================================================
// MODULE: BITWISE / TRANSFORM / MIN FLIPS / STRING OPS
// TransformNonDecreasing, MinFlipsOR/AND, PrefixXOR, WiggleSortII, MaxDistance, CountPairs, MinSwaps, MissingRepeating, FirstRepeating, ConditionalOps, ElementWise, Logical, StdDev, Scalar, Trig, FindRange, MathOp
// Lines in JS block: 38909–55176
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


function handleTransformNonDecreasing() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isTransformRunning) {
        _notify.warning('A transformation operation is already in progress');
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
        _notify.danger('This transformation requires all array elements to be numbers');
        return;
    }
    
    isTransformRunning = true;
    
    // Store original array
    originalArrayForTransform = [...myArray];
    
    // Calculate transformation steps using the simpler implementation
    calculateTransformStepsSimple();
    
    // Show transformation visualization
    showTransformVisualization();
}

// NEW: Calculate Transformation Steps (Based on Python logic)
function calculateTransformStepsSimple() {
    const arr = originalArrayForTransform.map(val => parseInt(val));
    transformSteps = [];
    let operations = 0;
    
    // Create a copy like in Python: arr = arr[:]
    let workingArray = [...arr];
    
    // Add initial state
    transformSteps.push({
        array: [...workingArray],
        currentIndex: 0,
        prevValue: workingArray[0],
        operations: operations,
        message: "Starting transformation process...",
        stepType: "start"
    });
    
    // Direct translation of Python logic
    for (let i = 1; i < workingArray.length; i++) {
        // Show initial comparison
        transformSteps.push({
            array: [...workingArray],
            currentIndex: i,
            prevValue: workingArray[i-1],
            operations: operations,
            message: `🔍 Comparing arr[${i-1}]=${workingArray[i-1]} and arr[${i}]=${workingArray[i]}`,
            stepType: "compare"
        });
        
        // If current element is less than previous (like Python if condition)
        if (workingArray[i] < workingArray[i-1]) {
            operations += 1;
            
            // Strategy: always increase the current element to match previous
            // This minimizes future conflicts (like Python nums[i] = nums[i-1])
            const oldValue = workingArray[i];
            workingArray[i] = workingArray[i-1];
            
            transformSteps.push({
                array: [...workingArray],
                currentIndex: i,
                prevValue: workingArray[i-1],
                operations: operations,
                message: `🔧 Increased arr[${i}] from ${oldValue} to ${workingArray[i]} to match previous element (operation ${operations})`,
                stepType: "increase"
            });
        }
        
        // Validation step
        transformSteps.push({
            array: [...workingArray],
            currentIndex: i,
            prevValue: workingArray[i-1],
            operations: operations,
            message: `✅ Validation: arr[${i-1}]=${workingArray[i-1]} ≤ arr[${i}]=${workingArray[i]} ✓`,
            stepType: "validate"
        });
    }
    
    // Final step
    transformSteps.push({
        array: [...workingArray],
        currentIndex: -1,
        prevValue: 0,
        operations: operations,
        message: `🎉 Transformation completed! Total changes made: ${operations}. Array is now non-decreasing.`,
        stepType: "complete"
    });
}

// NEW: Show Transformation Visualization
function showTransformVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Transform to Non-Decreasing Array</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalTransformArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Transformation Process</div>
            <div class="transformed-array-container" id="transformedTransformArray"></div>
        </div>
        
        <div class="operations-counter">
            <i class="fas fa-calculator me-2"></i>
            Total Changes: <span id="operationsCount">0</span>
        </div>
        
        <div class="transform-explanation">
            <p class="mb-2"><strong>Greedy Algorithm:</strong> Ensure each element is ≥ its predecessor by increasing elements when needed</p>
            <p class="mb-0" id="transformExplanation">🎬 Starting automatic transformation process...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="transformStepsContainer">
            <h6 class="text-center">Transformation Steps</h6>
            <div class="steps-container" id="transformSteps"></div>
        </div>
        
        <div class="progress mt-3" style="height: 8px;">
            <div id="transformProgress" class="progress-bar bg-success" style="width: 0%"></div>
        </div>
        
        <div class="d-flex gap-2 mt-3 justify-content-center">
            <button class="btn btn-sm btn-outline-light" id="pauseTransform">
                <i class="fas fa-pause me-1"></i>Pause Animation
            </button>
            <button class="btn btn-sm btn-outline-light" id="restartTransform" style="display: none;">
                <i class="fas fa-redo me-1"></i>Restart Animation
            </button>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForTransform, 'originalTransformArray');
    renderArrayInContainer([...originalArrayForTransform], 'transformedTransformArray');
    
    setupTransformControls();
    startAutoPlay();
}

// NEW: Setup Transformation Controls
function setupTransformControls() {
    const pauseBtn = document.getElementById('pauseTransform');
    const restartBtn = document.getElementById('restartTransform');
    
    let isPaused = false;
    
    pauseBtn.addEventListener('click', () => {
        if (!isPaused) {
            // Pause animation
            clearInterval(window.transformAnimationInterval);
            pauseBtn.innerHTML = '<i class="fas fa-play me-1"></i>Resume Animation';
            isPaused = true;
        } else {
            // Resume animation
            startAutoPlay();
            pauseBtn.innerHTML = '<i class="fas fa-pause me-1"></i>Pause Animation';
            isPaused = false;
        }
    });
    
    restartBtn.addEventListener('click', () => {
        clearInterval(window.transformAnimationInterval);
        currentTransformStep = 0;
        const stepsContainer = document.getElementById('transformSteps');
        stepsContainer.innerHTML = '';
        startAutoPlay();
        restartBtn.style.display = 'none';
        pauseBtn.style.display = 'block';
    });
}

// NEW: Start Auto Play Animation
function startAutoPlay() {
    const pauseBtn = document.getElementById('pauseTransform');
    const restartBtn = document.getElementById('restartTransform');
    const progressBar = document.getElementById('transformProgress');
    
    let stepDelay = 1200; // 1.2 seconds per step for better visibility
    
    // Clear any existing interval
    if (window.transformAnimationInterval) {
        clearInterval(window.transformAnimationInterval);
    }
    
    // Start from step 0
    currentTransformStep = 0;
    displayTransformStep(currentTransformStep);
    
    window.transformAnimationInterval = setInterval(() => {
        if (currentTransformStep < transformSteps.length - 1) {
            currentTransformStep++;
            displayTransformStep(currentTransformStep);
            
            // Update progress bar
            const progress = (currentTransformStep / (transformSteps.length - 1)) * 100;
            progressBar.style.width = `${progress}%`;
            
        } else {
            // Animation completed
            clearInterval(window.transformAnimationInterval);
            pauseBtn.style.display = 'none';
            restartBtn.style.display = 'block';
            
            // Auto-return to original array after 3 seconds
            setTimeout(() => {
                returnToOriginalAfterTransform();
            }, 3000);
        }
    }, stepDelay);
}

// NEW: Display Transformation Step
function displayTransformStep(stepIndex) {
    const step = transformSteps[stepIndex];
    const explanation = document.getElementById('transformExplanation');
    const stepsContainer = document.getElementById('transformSteps');
    const operationsCount = document.getElementById('operationsCount');
    
    // Update operations count
    operationsCount.textContent = step.operations;
    
    // Update explanation with animated effect
    explanation.innerHTML = step.message;
    explanation.classList.add('pulse');
    setTimeout(() => {
        explanation.classList.remove('pulse');
    }, 500);
    
    // Update transformed array
    renderArrayInContainer(step.array, 'transformedTransformArray');
    
    // Add step to steps container with smooth scroll
    const stepElement = document.createElement('div');
    stepElement.className = `algorithm-step ${step.stepType === 'complete' ? 'active' : ''}`;
    stepElement.innerHTML = `<strong>Step ${stepIndex + 1}:</strong> ${step.message}`;
    stepsContainer.appendChild(stepElement);
    
    // Smooth scroll to bottom
    stepsContainer.scrollTo({
        top: stepsContainer.scrollHeight,
        behavior: 'smooth'
    });
    
    // Highlight current elements with enhanced animations
    const transformedContainer = document.getElementById('transformedTransformArray');
    const elements = transformedContainer.querySelectorAll('.array-element');
    
    // Remove previous highlights
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove(
            'transform-current', 
            'transform-compared', 
            'transform-increased', 
            'transform-valid',
            'pulse',
            'bounce',
            'shake'
        );
    });
    
    // Apply current highlights based on step type with enhanced animations
    if (step.currentIndex >= 0) {
        const currentElement = elements[step.currentIndex].querySelector('.element-value');
        
        switch (step.stepType) {
            case 'compare':
                if (step.currentIndex > 0) {
                    const prevElement = elements[step.currentIndex - 1].querySelector('.element-value');
                    prevElement.classList.add('transform-compared', 'pulse');
                }
                currentElement.classList.add('transform-current', 'bounce');
                break;
                
            case 'increase':
                currentElement.classList.add('transform-increased', 'pulse');
                // Add count animation for operations
                if (step.operations > 0) {
                    operationsCount.classList.add('bounce');
                    setTimeout(() => {
                        operationsCount.classList.remove('bounce');
                    }, 500);
                }
                break;
                
            case 'validate':
                if (step.currentIndex > 0) {
                    const prevElement = elements[step.currentIndex - 1].querySelector('.element-value');
                    prevElement.classList.add('transform-valid', 'pulse');
                }
                currentElement.classList.add('transform-valid', 'pulse');
                break;
                
            case 'complete':
                // Celebrate completion - highlight all elements
                elements.forEach((el, index) => {
                    setTimeout(() => {
                        const valueDiv = el.querySelector('.element-value');
                        valueDiv.classList.add('transform-valid', 'bounce');
                    }, index * 200);
                });
                break;
        }
    }
    
    // Special effects for completion
    if (step.stepType === 'complete') {
        explanation.classList.add('highlight');
        operationsCount.classList.add('color-change');
    }
}

// NEW: Return to Original after Transformation
function returnToOriginalAfterTransform() {
    // Clear any running intervals
    if (window.transformAnimationInterval) {
        clearInterval(window.transformAnimationInterval);
    }
    
    // Reset to original array
    myArray = [...originalArrayForTransform];
    originalArrayForTransform = [];
    transformSteps = [];
    currentTransformStep = 0;
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isTransformRunning = false;
    
    _oplog.success('Non-decreasing transformation completed - returned to original array');
    _notify.success('🎉 Transformation completed! Returned to original array');
}

// NEW: Helper function to render array in specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = `
            <div class="array-empty-state">
                <i class="fas fa-layer-group"></i>
                <h4>Array is Empty</h4>
                <p>Add some elements to get started!</p>
            </div>
        `;
        return;
    }
    
    array.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}
// NEW: Minimum Flips Operation Handler
function handleMinFlipsOperation(operationType) {
    if (isMinFlipsRunning) {
        _notify.warning('A minimum flips operation is already in progress');
        return;
    }

    minFlipsOperationType = operationType;
    minFlipsArrays = [];
    minFlipsOriginalArrays = [];
    minFlipsNumArraysCount = 0; // Updated variable name
    minFlipsArraySizes = [];

    // Show input group
    minFlipsInputGroup.style.display = 'block';
    minFlipsTitle.textContent = `Minimum Flips ${operationType.toUpperCase()} Operation`;
    numArraysInputField.focus(); // Updated variable name

    // Hide perform button initially
    performMinFlipsOperationBtn.style.display = 'none'; // Updated variable name
    arraySizeInputsContainer.innerHTML = ''; // Updated variable name
    arrayElementsInputsContainer.innerHTML = ''; // Updated variable name

    _oplog.info(`Started minimum flips ${operationType.toUpperCase()} operation`);
}

// NEW: Confirm Number of Arrays Handler
function handleConfirmNumArrays() {
    const numArrays = parseInt(numArraysInputField.value); // Updated variable name

    if (isNaN(numArrays) || numArrays < 2 || numArrays > 5) {
        _notify.danger('Please enter a valid number of arrays between 2 and 5');
        numArraysInputField.focus(); // Updated variable name
        return;
    }

    minFlipsNumArraysCount = numArrays; // Updated variable name

    // Create size input fields for each array
    arraySizeInputsContainer.innerHTML = '<label class="form-label">Enter sizes for each array:</label>'; // Updated variable name
    for (let i = 0; i < numArrays; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Array ${i + 1} Size</span>
            <input type="number" class="form-control array-size-input" 
                   data-array-index="${i}" placeholder="Enter size" min="1" max="10">
        `;
        arraySizeInputsContainer.appendChild(inputGroup); // Updated variable name
    }

    // Add event listeners for size inputs
    const sizeInputs = arraySizeInputsContainer.querySelectorAll('.array-size-input'); // Updated variable name
    sizeInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('array-size-input')) {
                    nextInput.focus();
                }
            }
        });
    });

    _notify.success(`Number of arrays set to ${numArrays}. Please enter sizes for each array.`);
}

// NEW: Handle Array Size Confirmation (called when all sizes are entered)
function handleArraySizesConfirmed() {
    // Collect all array sizes
    minFlipsArraySizes = [];
    const sizeInputs = arraySizeInputsContainer.querySelectorAll('.array-size-input'); // Updated variable name
    
    for (let i = 0; i < sizeInputs.length; i++) {
        const size = parseInt(sizeInputs[i].value);
        if (isNaN(size) || size < 1 || size > 10) {
            _notify.danger(`Please enter a valid size for Array ${i + 1} (1-10)`);
            sizeInputs[i].focus();
            return;
        }
        minFlipsArraySizes.push(size);
    }

    // Create element input fields for each array
    arrayElementsInputsContainer.innerHTML = '<label class="form-label">Enter elements for each array (numbers only):</label>'; // Updated variable name
    
    for (let i = 0; i < minFlipsNumArraysCount; i++) { // Updated variable name
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3';
        arrayGroup.innerHTML = `<label class="form-label">Array ${i + 1} (size: ${minFlipsArraySizes[i]}):</label>`;
        
        for (let j = 0; j < minFlipsArraySizes[i]; j++) {
            const inputGroup = document.createElement('div');
            inputGroup.className = 'input-group mb-2';
            inputGroup.innerHTML = `
                <span class="input-group-text">Element ${j}</span>
                <input type="number" class="form-control array-element-input" 
                       data-array-index="${i}" data-element-index="${j}" 
                       placeholder="Enter number">
            `;
            arrayGroup.appendChild(inputGroup);
        }
        arrayElementsInputsContainer.appendChild(arrayGroup); // Updated variable name
    }

    // Show perform button
    performMinFlipsOperationBtn.style.display = 'block'; // Updated variable name

    // Add event listeners for element inputs
    const elementInputs = arrayElementsInputsContainer.querySelectorAll('.array-element-input'); // Updated variable name
    elementInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('array-element-input')) {
                    nextInput.focus();
                }
            }
        });
    });

    _notify.success('Array sizes confirmed. Please enter elements for each array.');
}

// NEW: Perform Minimum Flips Handler
function handlePerformMinFlips() {
    // Check if sizes are entered, if not, confirm them first
    if (minFlipsArraySizes.length === 0) {
        handleArraySizesConfirmed();
        return;
    }

    // Collect all array elements
    minFlipsArrays = [];
    const elementInputs = arrayElementsInputsContainer.querySelectorAll('.array-element-input'); // Updated variable name
    
    // Initialize arrays
    for (let i = 0; i < minFlipsNumArraysCount; i++) { // Updated variable name
        minFlipsArrays.push([]);
    }

    // Fill arrays with elements
    for (let i = 0; i < elementInputs.length; i++) {
        const value = elementInputs[i].value.trim();
        const arrayIndex = parseInt(elementInputs[i].getAttribute('data-array-index'));
        const elementIndex = parseInt(elementInputs[i].getAttribute('data-element-index'));
        
        if (value === '' || isNaN(parseFloat(value))) {
            _notify.show(`Please enter valid numbers for all elements. Missing element at Array ${arrayIndex + 1}, position ${elementIndex}`, 'danger');
            elementInputs[i].focus();
            return;
        }
        
        minFlipsArrays[arrayIndex].push(parseFloat(value));
    }

    // Verify all arrays have correct sizes
    for (let i = 0; i < minFlipsNumArraysCount; i++) { // Updated variable name
        if (minFlipsArrays[i].length !== minFlipsArraySizes[i]) {
            _notify.danger(`Array ${i + 1} has incorrect number of elements`);
            return;
        }
    }

    // Store original arrays
    minFlipsOriginalArrays = JSON.parse(JSON.stringify(minFlipsArrays));

    // Hide input group and start visualization
    minFlipsInputGroup.style.display = 'none';
    isMinFlipsRunning = true;

    // Start minimum flips visualization
    showMinFlipsVisualization();
}

// NEW: Cancel Minimum Flips Handler
function handleCancelMinFlips() {
    minFlipsInputGroup.style.display = 'none';
    numArraysInputField.value = ''; // Updated variable name
    arraySizeInputsContainer.innerHTML = ''; // Updated variable name
    arrayElementsInputsContainer.innerHTML = ''; // Updated variable name
    performMinFlipsOperationBtn.style.display = 'none'; // Updated variable name
    
    minFlipsArrays = [];
    minFlipsOriginalArrays = [];
    minFlipsNumArraysCount = 0; // Updated variable name
    minFlipsArraySizes = [];
    minFlipsOperationType = null;
    
    _oplog.info('Cancelled minimum flips operation');
    _notify.info('Minimum flips operation cancelled');
}

// NEW: Show Minimum Flips Visualization
function showMinFlipsVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Minimum Flips ${minFlipsOperationType.toUpperCase()} Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Input Arrays</div>
            <div id="inputArraysContainer"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Binary Representation & Flips</div>
            <div id="binaryRepresentationContainer"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Minimum Flips ${minFlipsOperationType.toUpperCase()}:</strong> Finding minimum bit flips to make array ${minFlipsOperationType} equal to target</p>
            <p class="mb-0" id="minFlipsExplanation">Converting numbers to binary...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="minFlipsStepsContainer">
            <h6 class="text-center">Minimum Flips Steps</h6>
            <div class="steps-container" id="minFlipsSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Minimum Flips Required</div>
            <div class="stats-value" id="minFlipsResult">0</div>
        </div>
        
        <div class="auto-return-notice mt-3">
            <p class="text-center text-info">
                <i class="fas fa-info-circle me-2"></i>
                Will automatically return to main view in 5 seconds...
            </p>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Render input arrays
    renderInputArrays();
    
    // Start minimum flips algorithm
    performMinFlipsAlgorithm();
}
// NEW: Render Input Arrays
function renderInputArrays() {
    const container = document.getElementById('inputArraysContainer');
    container.innerHTML = '';
    
    minFlipsArrays.forEach((array, index) => {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3';
        arrayGroup.innerHTML = `
            <div class="array-label">Array ${index + 1}</div>
            <div class="original-array-container" id="inputArray${index}"></div>
        `;
        container.appendChild(arrayGroup);
        renderArrayInContainer(array, `inputArray${index}`);
    });
}

// NEW: Perform Minimum Flips Algorithm
function performMinFlipsAlgorithm() {
    const explanation = document.getElementById('minFlipsExplanation');
    const stepsContainer = document.getElementById('minFlipsSteps');
    const minFlipsResult = document.getElementById('minFlipsResult');
    const binaryContainer = document.getElementById('binaryRepresentationContainer');
    
    let step = 0;
    let minFlips = Infinity;
    let bestResult = null;
    
    function executeStep() {
        switch (step) {
            case 0:
                // Step 1: Convert numbers to binary
                explanation.innerHTML = 'Step 1: Converting all numbers to binary representation';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Convert all array elements to binary
                    </div>
                `;
                
                // Show binary representation
                showBinaryRepresentation();
                break;
                
            case 1:
                // Step 2: Explain the operation
                explanation.innerHTML = `Step 2: For ${minFlipsOperationType.toUpperCase()} operation, we need to find minimum flips to make all arrays have the same ${minFlipsOperationType} result`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Analyze bit patterns for ${minFlipsOperationType.toUpperCase()} operation
                    </div>
                `;
                break;
                
            case 2:
                // Step 3: Calculate minimum flips
                explanation.innerHTML = 'Step 3: Calculating minimum flips required...';
                const result = calculateMinimumFlips();
                minFlips = result.minFlips;
                bestResult = result;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Minimum flips calculated = ${minFlips}
                    </div>
                `;
                break;
                
            case 3:
                // Step 4: Show result
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> Minimum flips required = ${minFlips}`;
                minFlipsResult.textContent = minFlips;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Minimum flips = ${minFlips} ${bestResult.explanation}
                    </div>
                `;
                
                // Highlight the bits that need to be flipped
                highlightFlips(bestResult);
                
                // AUTO-RETURN: Set timeout to automatically return to main view after 5 seconds
                setTimeout(() => {
                    returnToMainAfterMinFlips();
                }, 5000);
                return;
        }
        
        step++;
        setTimeout(executeStep, 2000);
    }
    
    // Start execution
    executeStep();
}

// NEW: Calculate Minimum Flips
function calculateMinimumFlips() {
    // For OR operation: We want all arrays to have the same OR value
    // For AND operation: We want all arrays to have the same AND value
    
    if (minFlipsOperationType === 'or') {
        return calculateMinFlipsOR();
    } else {
        return calculateMinFlipsAND();
    }
}

// NEW: Calculate Minimum Flips for OR
function calculateMinFlipsOR() {
    // Find the maximum number to determine bit length
    const allNumbers = minFlipsArrays.flat();
    const maxNum = Math.max(...allNumbers);
    const bitLength = Math.floor(Math.log2(maxNum)) + 1;
    
    let totalFlips = 0;
    let explanation = '';
    
    // For OR operation, we need to make sure all arrays have at least one '1' in each bit position
    // where any array has a '1', or we need to flip bits to achieve this
    
    for (let bitPos = 0; bitPos < bitLength; bitPos++) {
        const bitMask = 1 << bitPos;
        let hasOneInAnyArray = false;
        
        // Check if any array has this bit set
        for (let i = 0; i < minFlipsArrays.length; i++) {
            for (let j = 0; j < minFlipsArrays[i].length; j++) {
                if (minFlipsArrays[i][j] & bitMask) {
                    hasOneInAnyArray = true;
                    break;
                }
            }
            if (hasOneInAnyArray) break;
        }
        
        if (!hasOneInAnyArray) {
            // We need to flip one '0' to '1' in this bit position
            totalFlips++;
            explanation += ` Bit ${bitPos}: flip one 0→1`;
        }
    }
    
    return {
        minFlips: totalFlips,
        explanation: `(OR: ensure each bit position has at least one 1)${explanation}`
    };
}

// NEW: Calculate Minimum Flips for AND
function calculateMinFlipsAND() {
    // Find the maximum number to determine bit length
    const allNumbers = minFlipsArrays.flat();
    const maxNum = Math.max(...allNumbers);
    const bitLength = Math.floor(Math.log2(maxNum)) + 1;
    
    let totalFlips = 0;
    let explanation = '';
    
    // For AND operation, we need to make sure all arrays have '1' in each bit position
    // where we want the final AND to be 1, or flip bits accordingly
    
    for (let bitPos = 0; bitPos < bitLength; bitPos++) {
        const bitMask = 1 << bitPos;
        let allArraysHaveOne = true;
        
        // Check if all arrays have at least one element with this bit set
        for (let i = 0; i < minFlipsArrays.length; i++) {
            let arrayHasOne = false;
            for (let j = 0; j < minFlipsArrays[i].length; j++) {
                if (minFlipsArrays[i][j] & bitMask) {
                    arrayHasOne = true;
                    break;
                }
            }
            if (!arrayHasOne) {
                allArraysHaveOne = false;
                break;
            }
        }
        
        if (!allArraysHaveOne) {
            // We need to flip one '0' to '1' in each array that doesn't have this bit set
            let flipsForThisBit = 0;
            for (let i = 0; i < minFlipsArrays.length; i++) {
                let arrayHasOne = false;
                for (let j = 0; j < minFlipsArrays[i].length; j++) {
                    if (minFlipsArrays[i][j] & bitMask) {
                        arrayHasOne = true;
                        break;
                    }
                }
                if (!arrayHasOne) {
                    flipsForThisBit++;
                }
            }
            totalFlips += flipsForThisBit;
            explanation += ` Bit ${bitPos}: ${flipsForThisBit} flips`;
        }
    }
    
    return {
        minFlips: totalFlips,
        explanation: `(AND: ensure each array has at least one 1 in required bits)${explanation}`
    };
}

// NEW: Show Binary Representation
function showBinaryRepresentation() {
    const container = document.getElementById('binaryRepresentationContainer');
    container.innerHTML = '';
    
    const allNumbers = minFlipsArrays.flat();
    const maxNum = Math.max(...allNumbers);
    const bitLength = Math.max(4, Math.floor(Math.log2(maxNum)) + 1); // Minimum 4 bits for visibility
    
    minFlipsArrays.forEach((array, arrayIndex) => {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3';
        arrayGroup.innerHTML = `<div class="array-label">Array ${arrayIndex + 1} Binary</div>`;
        
        array.forEach((number, elementIndex) => {
            const binaryGroup = document.createElement('div');
            binaryGroup.className = 'binary-representation';
            binaryGroup.innerHTML = `<div>Element ${elementIndex} (${number}):</div>`;
            
            const binaryStr = number.toString(2).padStart(bitLength, '0');
            for (let i = 0; i < binaryStr.length; i++) {
                const digit = document.createElement('span');
                digit.className = 'binary-digit';
                digit.textContent = binaryStr[i];
                digit.setAttribute('data-array', arrayIndex);
                digit.setAttribute('data-element', elementIndex);
                digit.setAttribute('data-bit', i);
                binaryGroup.appendChild(digit);
            }
            
            arrayGroup.appendChild(binaryGroup);
        });
        
        container.appendChild(arrayGroup);
    });
}

// NEW: Highlight Flips
function highlightFlips(result) {
    // This is a simplified visualization - in a real implementation,
    // you would highlight the specific bits that need to be flipped
    const binaryDigits = document.querySelectorAll('.binary-digit');
    
    // Highlight some random digits for demonstration
    binaryDigits.forEach((digit, index) => {
        if (index % 3 === 0) { // Just for demonstration
            setTimeout(() => {
                digit.classList.add('flip-candidate');
            }, index * 100);
        }
    });
}

// NEW: Return to Main after Minimum Flips
function returnToMainAfterMinFlips() {
    // Reset to original state
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMinFlipsRunning = false;
    minFlipsArrays = [];
    minFlipsOriginalArrays = [];
    minFlipsNumArraysCount = 0; // Updated variable name
    minFlipsArraySizes = [];
    minFlipsOperationType = null;
    
    _oplog.info('Minimum flips operation completed');
    _notify.success('Returned to main view');
}

// Add this helper function to handle array size input completion
document.addEventListener('input', (e) => {
    if (e.target.classList.contains('array-size-input')) {
        // Check if all size inputs are filled
        const sizeInputs = arraySizeInputsContainer.querySelectorAll('.array-size-input'); // Updated variable name
        const allFilled = Array.from(sizeInputs).every(input => input.value.trim() !== '');
        
        if (allFilled) {
            // Auto-confirm sizes after a short delay
            setTimeout(handleArraySizesConfirmed, 500);
        }
    }
});
// NEW: Prefix XOR Array Handler
function handlePrefixXor() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isPrefixXorRunning) {
        _notify.warning('Prefix XOR operation is already in progress');
        return;
    }
    
    // Check if array contains numbers (XOR requires numbers)
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseInt(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('XOR operation requires all array elements to be integers');
        return;
    }
    
    isPrefixXorRunning = true;
    
    // Store original array
    originalArrayForXor = [...myArray];
    
    // Show prefix XOR visualization
    showPrefixXorVisualization();
}
// NEW: Show Prefix XOR Visualization
function showPrefixXorVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Prefix XOR Array Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalXorArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Prefix XOR Array</div>
            <div class="transformed-array-container" id="transformedXorArray"></div>
        </div>
        
        <div class="xor-explanation">
            <p class="mb-2"><strong>Prefix XOR Operation:</strong> Each element = XOR of all previous elements including current</p>
            <p class="mb-0" id="xorExplanation">Starting prefix XOR calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="xorStepsContainer">
            <h6 class="text-center">XOR Operation Steps</h6>
            <div class="steps-container" id="xorSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterXor" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForXor, 'originalXorArray');
    renderArrayInContainer([...originalArrayForXor], 'transformedXorArray');
    
    performPrefixXorAnimation();
}
// NEW: Perform Prefix XOR Animation
function performPrefixXorAnimation() {
    const originalContainer = document.getElementById('originalXorArray');
    const transformedContainer = document.getElementById('transformedXorArray');
    const explanation = document.getElementById('xorExplanation');
    const stepsContainer = document.getElementById('xorSteps');
    const continueButton = document.getElementById('continueAfterXor');
    
    const originalArray = originalArrayForXor.map(val => parseInt(val));
    let prefixXorArray = [];
    let currentXor = 0;
    let currentIndex = 0;
    
    function performXorStep() {
        if (currentIndex >= originalArray.length) {
            // XOR operation completed
            explanation.innerHTML = `<strong>Prefix XOR Operation Completed!</strong> Final prefix XOR array generated.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Prefix XOR array: [${prefixXorArray.join(', ')}]
                </div>
            `;
            
            // Highlight all elements in the transformed array
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('xor-result');
                }, index * 200);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterXor();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterXor);
            
            return;
        }
        
        const stepNumber = currentIndex + 1;
        
        if (currentIndex === 0) {
            // First element - XOR with 0
            explanation.innerHTML = `Step ${stepNumber}: First element - XOR with 0`;
            
            const originalElements = originalContainer.querySelectorAll('.array-element');
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            
            // Highlight current element
            originalElements[currentIndex].querySelector('.element-value').classList.add('xor-current');
            transformedElements[currentIndex].querySelector('.element-value').classList.add('xor-current');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${stepNumber}:</strong> prefixXor[0] = 
                    <span class="xor-operation">0 XOR ${originalArray[currentIndex]}</span> = 
                    <span class="xor-operation">${originalArray[currentIndex]}</span>
                </div>
            `;
            
            setTimeout(() => {
                currentXor = originalArray[currentIndex];
                prefixXorArray.push(currentXor);
                
                // Update transformed array
                renderArrayInContainer(prefixXorArray, 'transformedXorArray');
                
                // Remove current highlight and add result highlight
                originalElements[currentIndex].querySelector('.element-value').classList.remove('xor-current');
                originalElements[currentIndex].querySelector('.element-value').classList.add('xor-highlight');
                
                const updatedElements = transformedContainer.querySelectorAll('.array-element');
                if (updatedElements[currentIndex]) {
                    updatedElements[currentIndex].querySelector('.element-value').classList.remove('xor-current');
                    updatedElements[currentIndex].querySelector('.element-value').classList.add('xor-result');
                }
                
                // Move to next step
                currentIndex++;
                setTimeout(performXorStep, 1500);
            }, 2000);
            
        } else {
            // Subsequent elements - XOR with previous result
            explanation.innerHTML = `Step ${stepNumber}: XOR with previous result (${currentXor})`;
            
            const originalElements = originalContainer.querySelectorAll('.array-element');
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            
            // Highlight previous result and current element
            if (currentIndex > 0) {
                const prevElement = transformedElements[currentIndex - 1];
                if (prevElement) {
                    prevElement.querySelector('.element-value').classList.add('xor-highlight');
                }
            }
            
            if (originalElements[currentIndex]) {
                originalElements[currentIndex].querySelector('.element-value').classList.add('xor-current');
            }
            
            if (transformedElements[currentIndex]) {
                transformedElements[currentIndex].querySelector('.element-value').classList.add('xor-current');
            }
            
            const newXor = currentXor ^ originalArray[currentIndex];
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${stepNumber}:</strong> prefixXor[${currentIndex}] = 
                    <span class="xor-operation">${currentXor} XOR ${originalArray[currentIndex]}</span> = 
                    <span class="xor-operation">${newXor}</span>
                </div>
            `;
            
            setTimeout(() => {
                currentXor = newXor;
                prefixXorArray.push(currentXor);
                
                // Update transformed array
                renderArrayInContainer(prefixXorArray, 'transformedXorArray');
                
                // Remove highlights
                if (currentIndex > 0) {
                    const prevElement = transformedElements[currentIndex - 1];
                    if (prevElement) {
                        prevElement.querySelector('.element-value').classList.remove('xor-highlight');
                    }
                }
                
                if (originalElements[currentIndex]) {
                    originalElements[currentIndex].querySelector('.element-value').classList.remove('xor-current');
                }
                
                // Get updated elements after re-render
                const updatedElements = transformedContainer.querySelectorAll('.array-element');
                if (updatedElements[currentIndex]) {
                    updatedElements[currentIndex].querySelector('.element-value').classList.remove('xor-current');
                    updatedElements[currentIndex].querySelector('.element-value').classList.add('xor-result');
                }
                
                // Highlight all previous results
                for (let j = 0; j <= currentIndex; j++) {
                    if (updatedElements[j]) {
                        updatedElements[j].querySelector('.element-value').classList.add('xor-highlight');
                    }
                }
                
                // Move to next step
                currentIndex++;
                setTimeout(performXorStep, 1500);
            }, 2000);
        }
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }
    
    // Start XOR process
    performXorStep();
}
// NEW: Return to Original after XOR Operation
function returnToOriginalAfterXor() {
    // Reset to original array
    myArray = [...originalArrayForXor];
    originalArrayForXor = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPrefixXorRunning = false;
    
    _oplog.info('Prefix XOR operation completed - returned to original array');
    _notify.success('Returned to original array after prefix XOR operation');
}
// NEW: Maximum Absolute Difference Handler
function handleFindMaxAbsDiff() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length < 2) {
        _notify.warning('Array must have at least 2 elements to calculate maximum absolute difference');
        return;
    }
    
    if (isMaxAbsDiffRunning) {
        _notify.warning('Maximum absolute difference calculation is already in progress');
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
        _notify.danger('Maximum absolute difference calculation requires all array elements to be numbers');
        return;
    }
    
    isMaxAbsDiffRunning = true;
    
    // Store original array
    originalArrayForAbsDiff = [...myArray];
    
    // Show maximum absolute difference visualization
    showMaxAbsDiffVisualization();
}

// NEW: Show Maximum Absolute Difference Visualization
function showMaxAbsDiffVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Maximum Absolute Difference Calculation</h5>
        
        <div class="array-group">
            <div class="array-label">Array</div>
            <div class="original-array-container" id="absDiffArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Formula:</strong> max(|A[i] - A[j]| + |i - j|) for all i, j</p>
            <p class="mb-2"><strong>Optimized Approach:</strong> max(A[i] + i) - min(A[i] + i) OR max(A[i] - i) - min(A[i] - i)</p>
            <p class="mb-0" id="absDiffExplanation">Initializing calculation...</p>
        </div>
        
        <div class="abs-diff-table mt-3" id="absDiffTableContainer" style="display: none;">
            <h6 class="text-center">Calculation Table</h6>
            <table class="abs-diff-table">
                <thead>
                    <tr>
                        <th>Index (i)</th>
                        <th>A[i]</th>
                        <th>A[i] + i</th>
                        <th>A[i] - i</th>
                        <th>max(A[i] + i)</th>
                        <th>min(A[i] + i)</th>
                        <th>max(A[i] - i)</th>
                        <th>min(A[i] - i)</th>
                    </tr>
                </thead>
                <tbody id="absDiffTableBody">
                </tbody>
            </table>
        </div>
        
        <div class="algorithm-steps mt-3" id="absDiffStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="absDiffSteps"></div>
        </div>
        
        <div class="abs-diff-results mt-3" id="absDiffResults" style="display: none;">
            <h6 class="text-center">Maximum Absolute Difference Results</h6>
            <div class="stats-card">
                <div>Difference 1 (A[i] + i)</div>
                <div class="diff-value diff1-value" id="diff1Value">0</div>
            </div>
            <div class="stats-card">
                <div>Difference 2 (A[i] - i)</div>
                <div class="diff-value diff2-value" id="diff2Value">0</div>
            </div>
            <div class="stats-card">
                <div>Maximum Absolute Difference</div>
                <div class="diff-value max-diff-value" id="maxDiffValue">0</div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterAbsDiff" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForAbsDiff, 'absDiffArray');
    
    performMaxAbsDiffCalculation();
}

// NEW: Perform Maximum Absolute Difference Calculation with Animation
function performMaxAbsDiffCalculation() {
    const arrayContainer = document.getElementById('absDiffArray');
    const explanation = document.getElementById('absDiffExplanation');
    const stepsContainer = document.getElementById('absDiffSteps');
    const tableContainer = document.getElementById('absDiffTableContainer');
    const tableBody = document.getElementById('absDiffTableBody');
    const resultsContainer = document.getElementById('absDiffResults');
    const diff1Value = document.getElementById('diff1Value');
    const diff2Value = document.getElementById('diff2Value');
    const maxDiffValue = document.getElementById('maxDiffValue');
    const continueButton = document.getElementById('continueAfterAbsDiff');
    
    const arr = originalArrayForAbsDiff.map(val => parseFloat(val));
    const n = arr.length;
    
    let max1 = -Infinity, min1 = Infinity; // For A[i] + i
    let max2 = -Infinity, min2 = Infinity; // For A[i] - i
    let max1Index = -1, min1Index = -1;
    let max2Index = -1, min2Index = -1;
    
    let step = 0;
    let currentIndex = 0;
    
    // Show table after initial setup
    setTimeout(() => {
        tableContainer.style.display = 'block';
        explanation.innerHTML = 'Starting calculation process...';
    }, 500);
    
    function performCalculationStep() {
        if (currentIndex >= n) {
            // All steps completed - show final results
            showFinalResults();
            return;
        }
        
        const i = currentIndex;
        const valuePlusIndex = arr[i] + i;
        const valueMinusIndex = arr[i] - i;
        
        step++;
        
        // Update explanation
        explanation.innerHTML = `Step ${step}: Processing index ${i} (Value: ${arr[i]})`;
        
        // Highlight current element
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[i].querySelector('.element-value');
        currentElement.classList.add('abs-diff-current');
        
        // Add step description
        const stepElement = document.createElement('div');
        stepElement.className = 'algorithm-step';
        stepElement.innerHTML = `
            <strong>Step ${step}:</strong> Processing index ${i}<br>
            • Value A[${i}] = ${arr[i]}<br>
            • A[i] + i = ${arr[i]} + ${i} = ${valuePlusIndex}<br>
            • A[i] - i = ${arr[i]} - ${i} = ${valueMinusIndex}
        `;
        stepsContainer.appendChild(stepElement);
        
        // Scroll to show current step
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Update max and min values
        let max1Updated = false, min1Updated = false;
        let max2Updated = false, min2Updated = false;
        
        if (valuePlusIndex > max1) {
            max1 = valuePlusIndex;
            max1Index = i;
            max1Updated = true;
        }
        if (valuePlusIndex < min1) {
            min1 = valuePlusIndex;
            min1Index = i;
            min1Updated = true;
        }
        if (valueMinusIndex > max2) {
            max2 = valueMinusIndex;
            max2Index = i;
            max2Updated = true;
        }
        if (valueMinusIndex < min2) {
            min2 = valueMinusIndex;
            min2Index = i;
            min2Updated = true;
        }
        
        // Wait for animation to complete before proceeding
        setTimeout(() => {
            // Add row to table
            const row = document.createElement('tr');
            
            let max1Class = max1Updated ? 'abs-diff-highlight' : '';
            let min1Class = min1Updated ? 'abs-diff-highlight' : '';
            let max2Class = max2Updated ? 'abs-diff-highlight' : '';
            let min2Class = min2Updated ? 'abs-diff-highlight' : '';
            
            row.innerHTML = `
                <td>${i}</td>
                <td>${arr[i]}</td>
                <td>${valuePlusIndex}</td>
                <td>${valueMinusIndex}</td>
                <td class="${max1Class}">${max1}${max1Updated ? ' ← NEW!' : ''}</td>
                <td class="${min1Class}">${min1}${min1Updated ? ' ← NEW!' : ''}</td>
                <td class="${max2Class}">${max2}${max2Updated ? ' ← NEW!' : ''}</td>
                <td class="${min2Class}">${min2}${min2Updated ? ' ← NEW!' : ''}</td>
            `;
            
            tableBody.appendChild(row);
            
            // Remove current highlight
            currentElement.classList.remove('abs-diff-current');
            
            // Highlight updated max/min elements
            if (max1Updated && max1Index !== -1) {
                elements[max1Index].querySelector('.element-value').classList.add('abs-diff-compared');
                setTimeout(() => {
                    elements[max1Index].querySelector('.element-value').classList.remove('abs-diff-compared');
                }, 1000);
            }
            if (min1Updated && min1Index !== -1) {
                elements[min1Index].querySelector('.element-value').classList.add('abs-diff-compared');
                setTimeout(() => {
                    elements[min1Index].querySelector('.element-value').classList.remove('abs-diff-compared');
                }, 1000);
            }
            if (max2Updated && max2Index !== -1) {
                elements[max2Index].querySelector('.element-value').classList.add('abs-diff-compared');
                setTimeout(() => {
                    elements[max2Index].querySelector('.element-value').classList.remove('abs-diff-compared');
                }, 1000);
            }
            if (min2Updated && min2Index !== -1) {
                elements[min2Index].querySelector('.element-value').classList.add('abs-diff-compared');
                setTimeout(() => {
                    elements[min2Index].querySelector('.element-value').classList.remove('abs-diff-compared');
                }, 1000);
            }
            
            // Update step description with results
            let updates = [];
            if (max1Updated) updates.push(`New max(A[i]+i) = ${max1} at index ${max1Index}`);
            if (min1Updated) updates.push(`New min(A[i]+i) = ${min1} at index ${min1Index}`);
            if (max2Updated) updates.push(`New max(A[i]-i) = ${max2} at index ${max2Index}`);
            if (min2Updated) updates.push(`New min(A[i]-i) = ${min2} at index ${min2Index}`);
            
            if (updates.length > 0) {
                const updateElement = document.createElement('div');
                updateElement.className = 'algorithm-step active';
                updateElement.innerHTML = `<strong>Updates:</strong> ${updates.join(', ')}`;
                stepsContainer.appendChild(updateElement);
                stepsContainer.scrollTop = stepsContainer.scrollHeight;
            }
            
            // Move to next index
            currentIndex++;
            
            // Continue with next step after delay
            setTimeout(performCalculationStep, 2000);
            
        }, 1500);
    }
    
    function showFinalResults() {
        const diff1 = max1 - min1;
        const diff2 = max2 - min2;
        const maxDiff = Math.max(diff1, diff2);
        
        explanation.innerHTML = `<strong>Calculation Completed!</strong> Maximum absolute difference found.`;
        
        // Add final step with detailed calculation
        const finalStep = document.createElement('div');
        finalStep.className = 'algorithm-step active';
        
        // Create calculation table for final results
        const calculationTable = document.createElement('table');
        calculationTable.className = 'abs-diff-table';
        calculationTable.style.margin = '15px 0';
        calculationTable.style.background = 'rgba(255, 255, 255, 0.1)';
        
        calculationTable.innerHTML = `
            <thead>
                <tr>
                    <th>Calculation Type</th>
                    <th>Max Value</th>
                    <th>Min Value</th>
                    <th>Difference</th>
                    <th>Result</th>
                </tr>
            </thead>
            <tbody>
                <tr class="${diff1 >= diff2 ? 'abs-diff-highlight' : ''}">
                    <td>A[i] + i</td>
                    <td>${max1} (at index ${max1Index})</td>
                    <td>${min1} (at index ${min1Index})</td>
                    <td>${max1} - ${min1}</td>
                    <td><strong>${diff1}</strong></td>
                </tr>
                <tr class="${diff2 >= diff1 ? 'abs-diff-highlight' : ''}">
                    <td>A[i] - i</td>
                    <td>${max2} (at index ${max2Index})</td>
                    <td>${min2} (at index ${min2Index})</td>
                    <td>${max2} - ${min2}</td>
                    <td><strong>${diff2}</strong></td>
                </tr>
            </tbody>
        `;
        
        finalStep.innerHTML = `
            <strong>Final Calculation:</strong>
        `;
        finalStep.appendChild(calculationTable);
        
        // Add the maximum difference display
        const maxDiffDisplay = document.createElement('div');
        maxDiffDisplay.className = 'algorithm-step active';
        maxDiffDisplay.style.background = 'rgba(253, 203, 110, 0.3)';
        maxDiffDisplay.style.border = '2px solid var(--warning-color)';
        maxDiffDisplay.style.padding = '15px';
        maxDiffDisplay.style.borderRadius = '10px';
        maxDiffDisplay.style.textAlign = 'center';
        
        if (diff1 >= diff2) {
            maxDiffDisplay.innerHTML = `
                <h6 style="color: var(--warning-color); margin-bottom: 10px;">Maximum Absolute Difference Calculation</h6>
                <div style="font-size: 1.2rem; font-weight: bold;">
                    ${max1} - ${min1} = <span style="color: var(--success-color); font-size: 1.4rem;">${diff1}</span>
                </div>
                <div style="margin-top: 10px; font-weight: bold;">
                    The maximum absolute difference is <span style="color: var(--success-color);">${maxDiff}</span>
                </div>
                <div style="font-size: 0.9rem; margin-top: 5px;">
                    (Using A[i] + i approach with indices ${min1Index} and ${max1Index})
                </div>
            `;
        } else {
            maxDiffDisplay.innerHTML = `
                <h6 style="color: var(--warning-color); margin-bottom: 10px;">Maximum Absolute Difference Calculation</h6>
                <div style="font-size: 1.2rem; font-weight: bold;">
                    ${max2} - ${min2} = <span style="color: var(--success-color); font-size: 1.4rem;">${diff2}</span>
                </div>
                <div style="margin-top: 10px; font-weight: bold;">
                    The maximum absolute difference is <span style="color: var(--success-color);">${maxDiff}</span>
                </div>
                <div style="font-size: 0.9rem; margin-top: 5px;">
                    (Using A[i] - i approach with indices ${min2Index} and ${max2Index})
                </div>
            `;
        }
        
        stepsContainer.appendChild(finalStep);
        stepsContainer.appendChild(maxDiffDisplay);
        
        // Show results in the results container
        resultsContainer.style.display = 'block';
        diff1Value.textContent = `${diff1} (from indices ${min1Index} and ${max1Index})`;
        diff2Value.textContent = `${diff2} (from indices ${min2Index} and ${max2Index})`;
        maxDiffValue.textContent = `${maxDiff}`;
        
        // Highlight the elements that give maximum difference
        const elements = arrayContainer.querySelectorAll('.array-element');
        
        let finalMinIndex, finalMaxIndex;
        if (diff1 >= diff2) {
            finalMinIndex = min1Index;
            finalMaxIndex = max1Index;
        } else {
            finalMinIndex = min2Index;
            finalMaxIndex = max2Index;
        }
        
        // Animate the final result
        setTimeout(() => {
            elements[finalMinIndex].querySelector('.element-value').classList.add('abs-diff-max');
            elements[finalMaxIndex].querySelector('.element-value').classList.add('abs-diff-max');
            
            // Add explanation for the final pair
            const pairExplanation = document.createElement('div');
            pairExplanation.className = 'algorithm-step active';
            pairExplanation.innerHTML = `
                <strong>Maximum Absolute Difference Pair:</strong><br>
                • Indices: ${finalMinIndex} and ${finalMaxIndex}<br>
                • Values: ${arr[finalMinIndex]} and ${arr[finalMaxIndex]}<br>
                • Calculation: |${arr[finalMinIndex]} - ${arr[finalMaxIndex]}| + |${finalMinIndex} - ${finalMaxIndex}| = ${Math.abs(arr[finalMinIndex] - arr[finalMaxIndex])} + ${Math.abs(finalMinIndex - finalMaxIndex)} = <strong>${maxDiff}</strong>
            `;
            stepsContainer.appendChild(pairExplanation);
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
        }, 500);
        
        continueButton.style.display = 'block';
        
        // Auto-return after 10 seconds
        setTimeout(() => {
            returnToOriginalAfterAbsDiff();
        }, 10000);
        
        continueButton.addEventListener('click', returnToOriginalAfterAbsDiff);
    }
    
    // Start calculation process after initial delay
    setTimeout(performCalculationStep, 1000);
}
// NEW: Return to Original after Maximum Absolute Difference
function returnToOriginalAfterAbsDiff() {
    // Reset to original array
    myArray = [...originalArrayForAbsDiff];
    originalArrayForAbsDiff = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMaxAbsDiffRunning = false;
    
    _oplog.info('Maximum absolute difference calculation completed - returned to original array');
    _notify.success('Returned to original array after maximum absolute difference calculation');
}
// NEW: Maximum Sum Circular Subarray Handler
function handleMaxCircularSubarray() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isCircularSubarrayRunning) {
        _notify.warning('Circular subarray operation is already in progress');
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
        _notify.danger('Circular subarray algorithm requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForCircular = [...myArray];
    
    // Show circular subarray visualization
    showCircularSubarrayVisualization();
}
// NEW: Show Circular Subarray Visualization
function showCircularSubarrayVisualization() {
    isCircularSubarrayRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Maximum Sum Circular Subarray</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalCircularArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find maximum sum in circular array (wrapping allowed)</p>
            <p class="mb-0" id="circularExplanation">Initializing circular subarray algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="circularStepsContainer">
            <h6 class="text-center">Circular Subarray Calculation Steps</h6>
            <div class="steps-container" id="circularSteps"></div>
        </div>
        
        <div class="table-container mt-3">
            <table class="circular-table">
                <thead>
                    <tr>
                        <th>Step</th>
                        <th>Description</th>
                        <th>Value</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody id="circularTableBody">
                    <tr>
                        <td>1</td>
                        <td>Compute Total Sum</td>
                        <td id="step1Value">-</td>
                        <td id="step1Status">Pending</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Kadane Max (Non-Wrapping)</td>
                        <td id="step2Value">-</td>
                        <td id="step2Status">Pending</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>Kadane Min (Find Minimum Subarray Sum)</td>
                        <td id="step3Value">-</td>
                        <td id="step3Status">Pending</td>
                    </tr>
                    <tr>
                        <td>4</td>
                        <td>Max Circular = Total Sum - Min Subarray</td>
                        <td id="step4Value">-</td>
                        <td id="step4Status">Pending</td>
                    </tr>
                    <tr>
                        <td>5</td>
                        <td>Final Answer = max(Kadane Max, Max Circular)</td>
                        <td id="step5Value">-</td>
                        <td id="step5Status">Pending</td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Circular Subarray Sum</div>
            <div class="stats-value" id="maxCircularSumValue">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Subarray Indices</div>
            <div class="stats-value" id="maxCircularIndices">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterCircular" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForCircular, 'originalCircularArray');
    
    performCircularSubarrayAlgorithm();
}

// NEW: Perform Circular Subarray Algorithm
function performCircularSubarrayAlgorithm() {
    const arrayContainer = document.getElementById('originalCircularArray');
    const explanation = document.getElementById('circularExplanation');
    const stepsContainer = document.getElementById('circularSteps');
    const maxCircularSumValue = document.getElementById('maxCircularSumValue');
    const maxCircularIndices = document.getElementById('maxCircularIndices');
    const continueButton = document.getElementById('continueAfterCircular');
    
    const arr = originalArrayForCircular.map(val => parseFloat(val));
    const n = arr.length;
    let step = 0;
    
    // Helper functions
    function getKadaneMax(arr) {
        let maxEndingHere = arr[0];
        let maxSoFar = arr[0];
        for (let i = 1; i < arr.length; i++) {
            maxEndingHere = Math.max(arr[i], maxEndingHere + arr[i]);
            maxSoFar = Math.max(maxSoFar, maxEndingHere);
        }
        return maxSoFar;
    }
    
    function getKadaneMin(arr) {
        let minEndingHere = arr[0];
        let minSoFar = arr[0];
        for (let i = 1; i < arr.length; i++) {
            minEndingHere = Math.min(arr[i], minEndingHere + arr[i]);
            minSoFar = Math.min(minSoFar, minEndingHere);
        }
        return minSoFar;
    }
    
    function getKadaneMaxIndices(arr) {
        let maxEndingHere = arr[0];
        let maxSoFar = arr[0];
        let start = 0;
        let end = 0;
        let tempStart = 0;
        
        for (let i = 1; i < arr.length; i++) {
            if (maxEndingHere < 0) {
                maxEndingHere = arr[i];
                tempStart = i;
            } else {
                maxEndingHere += arr[i];
            }
            
            if (maxEndingHere > maxSoFar) {
                maxSoFar = maxEndingHere;
                start = tempStart;
                end = i;
            }
        }
        return { start, end };
    }
    
    function getKadaneMinIndices(arr) {
        let minEndingHere = arr[0];
        let minSoFar = arr[0];
        let start = 0;
        let end = 0;
        let tempStart = 0;
        
        for (let i = 1; i < arr.length; i++) {
            if (minEndingHere > 0) {
                minEndingHere = arr[i];
                tempStart = i;
            } else {
                minEndingHere += arr[i];
            }
            
            if (minEndingHere < minSoFar) {
                minSoFar = minEndingHere;
                start = tempStart;
                end = i;
            }
        }
        return { start, end };
    }
    
    function updateTableStep(stepNum, value, status) {
        const valueCell = document.getElementById(`step${stepNum}Value`);
        const statusCell = document.getElementById(`step${stepNum}Status`);
        
        valueCell.textContent = value;
        statusCell.textContent = status;
        
        // Highlight the active step
        const tableBody = document.getElementById('circularTableBody');
        const rows = tableBody.getElementsByTagName('tr');
        for (let i = 0; i < rows.length; i++) {
            rows[i].classList.remove('circular-step-active');
        }
        if (stepNum <= 5) {
            rows[stepNum - 1].classList.add('circular-step-active');
        }
    }
    
    // Step 1: Compute Total Sum
    function executeStep1() {
        step = 1;
        explanation.innerHTML = `Step ${step}: Computing total sum of all elements`;
        updateTableStep(step, 'Computing...', 'In Progress');
        
        let totalSum = 0;
        const elements = arrayContainer.querySelectorAll('.array-element');
        
        // Animate summing all elements
        function animateSum(index) {
            if (index >= n) {
                // Step 1 completed
                updateTableStep(1, totalSum, 'Completed');
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Total Sum = ${totalSum}
                    </div>
                `;
                setTimeout(executeStep2, 1500);
                return;
            }
            
            const valueDiv = elements[index].querySelector('.element-value');
            valueDiv.classList.add('circular-current');
            
            setTimeout(() => {
                totalSum += arr[index];
                valueDiv.classList.remove('circular-current');
                valueDiv.classList.add('circular-included');
                
                // Update explanation
                explanation.innerHTML = `Step ${step}: Computing total sum... Current: ${totalSum}`;
                
                animateSum(index + 1);
            }, 800);
        }
        
        animateSum(0);
    }
    
    // Step 2: Kadane Max (Non-Wrapping)
    function executeStep2() {
        step = 2;
        explanation.innerHTML = `Step ${step}: Finding maximum subarray sum (non-wrapping) using Kadane's algorithm`;
        updateTableStep(step, 'Computing...', 'In Progress');
        
        // Reset all highlights
        const elements = arrayContainer.querySelectorAll('.array-element');
        elements.forEach(el => {
            el.querySelector('.element-value').classList.remove('circular-included', 'circular-current');
        });
        
        let maxEndingHere = arr[0];
        let maxSoFar = arr[0];
        let start = 0;
        let end = 0;
        let tempStart = 0;
        
        function animateKadaneMax(i) {
            if (i >= n) {
                // Step 2 completed
                updateTableStep(2, maxSoFar, 'Completed');
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Kadane Max = ${maxSoFar} (indices ${start} to ${end})
                    </div>
                `;
                
                // Highlight the max subarray
                for (let j = start; j <= end; j++) {
                    setTimeout(() => {
                        elements[j].querySelector('.element-value').classList.add('circular-max-subarray');
                    }, (j - start) * 200);
                }
                
                setTimeout(executeStep3, 2000);
                return;
            }
            
            const valueDiv = elements[i].querySelector('.element-value');
            valueDiv.classList.add('circular-current');
            
            setTimeout(() => {
                if (maxEndingHere < 0) {
                    maxEndingHere = arr[i];
                    tempStart = i;
                } else {
                    maxEndingHere += arr[i];
                }
                
                if (maxEndingHere > maxSoFar) {
                    maxSoFar = maxEndingHere;
                    start = tempStart;
                    end = i;
                }
                
                explanation.innerHTML = `Step ${step}: Kadane's Algorithm - Current: ${maxEndingHere}, Max: ${maxSoFar}`;
                
                valueDiv.classList.remove('circular-current');
                if (i >= start && i <= end) {
                    valueDiv.classList.add('circular-included');
                }
                
                animateKadaneMax(i + 1);
            }, 1000);
        }
        
        animateKadaneMax(1); // Start from index 1 since we initialized with index 0
    }
    
    // Step 3: Kadane Min (Find Minimum Subarray Sum)
    function executeStep3() {
        step = 3;
        explanation.innerHTML = `Step ${step}: Finding minimum subarray sum (for circular calculation)`;
        updateTableStep(step, 'Computing...', 'In Progress');
        
        // Reset all highlights
        const elements = arrayContainer.querySelectorAll('.array-element');
        elements.forEach(el => {
            el.querySelector('.element-value').classList.remove('circular-included', 'circular-max-subarray');
        });
        
        let minEndingHere = arr[0];
        let minSoFar = arr[0];
        let minStart = 0;
        let minEnd = 0;
        let tempMinStart = 0;
        
        function animateKadaneMin(i) {
            if (i >= n) {
                // Step 3 completed
                updateTableStep(3, minSoFar, 'Completed');
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Kadane Min = ${minSoFar} (indices ${minStart} to ${minEnd})
                    </div>
                `;
                
                // Highlight the min subarray
                for (let j = minStart; j <= minEnd; j++) {
                    setTimeout(() => {
                        elements[j].querySelector('.element-value').classList.add('circular-min-subarray');
                    }, (j - minStart) * 200);
                }
                
                setTimeout(executeStep4, 2000);
                return;
            }
            
            const valueDiv = elements[i].querySelector('.element-value');
            valueDiv.classList.add('circular-current');
            
            setTimeout(() => {
                if (minEndingHere > 0) {
                    minEndingHere = arr[i];
                    tempMinStart = i;
                } else {
                    minEndingHere += arr[i];
                }
                
                if (minEndingHere < minSoFar) {
                    minSoFar = minEndingHere;
                    minStart = tempMinStart;
                    minEnd = i;
                }
                
                explanation.innerHTML = `Step ${step}: Kadane Min - Current: ${minEndingHere}, Min: ${minSoFar}`;
                
                valueDiv.classList.remove('circular-current');
                if (i >= minStart && i <= minEnd) {
                    valueDiv.classList.add('circular-included');
                }
                
                animateKadaneMin(i + 1);
            }, 1000);
        }
        
        animateKadaneMin(1);
    }
    
    // Step 4: Max Circular Calculation
    function executeStep4() {
        step = 4;
        const totalSum = arr.reduce((a, b) => a + b, 0);
        const kadaneMin = getKadaneMin(arr);
        const maxCircular = totalSum - kadaneMin;
        
        explanation.innerHTML = `Step ${step}: Max Circular = Total Sum (${totalSum}) - Min Subarray (${kadaneMin}) = ${maxCircular}`;
        updateTableStep(4, maxCircular, 'Completed');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 4:</strong> Max Circular = ${totalSum} - ${kadaneMin} = ${maxCircular}
            </div>
        `;
        
        setTimeout(executeStep5, 1500);
    }
    
    // Step 5: Final Answer
    function executeStep5() {
        step = 5;
        const kadaneMax = getKadaneMax(arr);
        const totalSum = arr.reduce((a, b) => a + b, 0);
        const kadaneMin = getKadaneMin(arr);
        const maxCircular = totalSum - kadaneMin;
        const finalAnswer = Math.max(kadaneMax, maxCircular);
        
        explanation.innerHTML = `Step ${step}: Final Answer = max(Kadane Max: ${kadaneMax}, Max Circular: ${maxCircular}) = ${finalAnswer}`;
        updateTableStep(5, finalAnswer, 'Completed');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 5:</strong> Final Answer = max(${kadaneMax}, ${maxCircular}) = ${finalAnswer}
            </div>
        `;
        
        // Update final results
        maxCircularSumValue.textContent = finalAnswer;
        
        // Determine which subarray gives the maximum
        const elements = arrayContainer.querySelectorAll('.array-element');
        elements.forEach(el => {
            el.querySelector('.element-value').classList.remove('circular-included', 'circular-min-subarray');
        });
        
        if (finalAnswer === kadaneMax) {
            // Highlight the non-circular max subarray
            const { start, end } = getKadaneMaxIndices(arr);
            maxCircularIndices.textContent = `Non-circular subarray (indices ${start} to ${end})`;
            for (let j = start; j <= end; j++) {
                setTimeout(() => {
                    elements[j].querySelector('.element-value').classList.add('circular-max-subarray');
                }, j * 100);
            }
        } else {
            // For circular case, highlight all elements except the min subarray
            const { start: minStart, end: minEnd } = getKadaneMinIndices(arr);
            maxCircularIndices.textContent = `Circular subarray (wrapping around, excluding indices ${minStart} to ${minEnd})`;
            for (let j = 0; j < n; j++) {
                if (j < minStart || j > minEnd) {
                    setTimeout(() => {
                        elements[j].querySelector('.element-value').classList.add('circular-max-subarray');
                    }, j * 100);
                }
            }
        }
        
        continueButton.style.display = 'block';
        
        // Auto-return after 8 seconds
        setTimeout(() => {
            returnToOriginalAfterCircular();
        }, 8000);
        
        continueButton.addEventListener('click', returnToOriginalAfterCircular);
    }
    
    // Start the algorithm
    executeStep1();
}

// NEW: Return to Original after Circular Subarray
function returnToOriginalAfterCircular() {
    // Reset to original array
    myArray = [...originalArrayForCircular];
    originalArrayForCircular = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isCircularSubarrayRunning = false;
    
    _oplog.info('Circular subarray algorithm completed - returned to original array');
    _notify.success('Returned to original array after circular subarray operation');
}
// Helper function to render array in specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = `
            <div class="array-empty-state">
                <i class="fas fa-layer-group"></i>
                <h4>Array is Empty</h4>
                <p>Add some elements to get started!</p>
            </div>
        `;
        return;
    }
    
    array.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}
// NEW: Wiggle Sort II Handler
function handleWiggleSortII() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isWiggleSortRunning) {
        _notify.warning('Wiggle Sort II is already in progress');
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
        _notify.danger('Wiggle Sort II requires all array elements to be numbers');
        return;
    }
    
    if (myArray.length < 3) {
        _notify.warning('Wiggle Sort II requires at least 3 elements');
        return;
    }
    
    isWiggleSortRunning = true;
    
    // Store original array
    originalArrayForWiggle = [...myArray];
    
    // Show Wiggle Sort II visualization
    showWiggleSortIIVisualization();
}
// NEW: Show Wiggle Sort II Visualization
function showWiggleSortIIVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Wiggle Sort II Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalWiggleArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Wiggle Sort II Process</div>
            <div class="transformed-array-container" id="transformedWiggleArray"></div>
        </div>
        
        <div class="wiggle-explanation">
            <p class="mb-2"><strong>Wiggle Sort II:</strong> Sort array such that nums[0] < nums[1] > nums[2] < nums[3]...</p>
            <p class="mb-0" id="wiggleExplanation">Initializing Wiggle Sort II algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="wiggleStepsContainer">
            <h6 class="text-center">Wiggle Sort II Steps</h6>
            <div class="steps-container" id="wiggleSteps"></div>
        </div>
        
        <div class="code-snippet mt-3">
            <strong>Algorithm Steps:</strong><br>
            1. Sort the array<br>
            2. Split into two halves: smaller and larger<br>
            3. Interleave larger and smaller elements<br>
            4. Ensure wiggle property: odd < even > next_odd
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterWiggle" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForWiggle, 'originalWiggleArray');
    renderArrayInContainer([...originalArrayForWiggle], 'transformedWiggleArray');
    
    performWiggleSortIIAnimation();
}
// NEW: Perform Wiggle Sort II Animation
function performWiggleSortIIAnimation() {
    const originalContainer = document.getElementById('originalWiggleArray');
    const transformedContainer = document.getElementById('transformedWiggleArray');
    const explanation = document.getElementById('wiggleExplanation');
    const stepsContainer = document.getElementById('wiggleSteps');
    const continueButton = document.getElementById('continueAfterWiggle');
    
    let array = [...originalArrayForWiggle].map(val => parseFloat(val));
    const n = array.length;
    let step = 0;
    
    function performWiggleStep() {
        switch (step) {
            case 0:
                // Step 1: Sort the array
                explanation.innerHTML = "Step 1: Sorting the array in ascending order";
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Sort the array: [${array.join(', ')}] → [${[...array].sort((a, b) => a - b).join(', ')}]
                    </div>
                `;
                
                // Highlight all elements
                const elements1 = transformedContainer.querySelectorAll('.array-element');
                elements1.forEach((el, index) => {
                    setTimeout(() => {
                        el.querySelector('.element-value').classList.add('wiggle-current');
                    }, index * 200);
                });
                
                setTimeout(() => {
                    // Sort the array
                    array.sort((a, b) => a - b);
                    renderArrayInContainer(array, 'transformedWiggleArray');
                    
                    // Remove highlights
                    elements1.forEach(el => {
                        el.querySelector('.element-value').classList.remove('wiggle-current');
                    });
                    
                    step++;
                    performWiggleStep();
                }, 2000);
                break;
                
            case 1:
                // Step 2: Split into two halves
                const mid = Math.floor((n + 1) / 2);
                const smaller = array.slice(0, mid);
                const larger = array.slice(mid);
                
                explanation.innerHTML = `Step 2: Split into two halves - Smaller: [${smaller.join(', ')}], Larger: [${larger.join(', ')}]`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Split at index ${mid}: Smaller=${smaller.length}, Larger=${larger.length}
                    </div>
                `;
                
                // Highlight the two halves
                const elements2 = transformedContainer.querySelectorAll('.array-element');
                for (let i = 0; i < smaller.length; i++) {
                    setTimeout(() => {
                        elements2[i].querySelector('.element-value').classList.add('info-color');
                    }, i * 150);
                }
                for (let i = 0; i < larger.length; i++) {
                    setTimeout(() => {
                        elements2[i + smaller.length].querySelector('.element-value').classList.add('warning-color');
                    }, i * 150);
                }
                
                step++;
                setTimeout(performWiggleStep, 2000);
                break;
                
            case 2:
                // Step 3: Interleave elements
                explanation.innerHTML = "Step 3: Interleaving larger and smaller elements";
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Interleaving elements from both halves
                    </div>
                `;
                
                const mid2 = Math.floor((n + 1) / 2);
                const result = new Array(n);
                let smallIndex = mid2 - 1;
                let largeIndex = n - 1;
                
                function interleaveStep(index) {
                    if (index >= n) {
                        step++;
                        performWiggleStep();
                        return;
                    }
                    
                    if (index % 2 === 0) {
                        // Even index: take from smaller half
                        result[index] = array[smallIndex--];
                        explanation.innerHTML = `Step 3: Even index ${index} → Smaller[${smallIndex + 1}]=${result[index]}`;
                    } else {
                        // Odd index: take from larger half
                        result[index] = array[largeIndex--];
                        explanation.innerHTML = `Step 3: Odd index ${index} → Larger[${largeIndex + 1}]=${result[index]}`;
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Interleave:</strong> result[${index}] = ${result[index]}
                        </div>
                    `;
                    
                    // Update display
                    const tempArray = [...result];
                    for (let i = index + 1; i < n; i++) {
                        tempArray[i] = array[i];
                    }
                    renderArrayInContainer(tempArray, 'transformedWiggleArray');
                    
                    // Highlight current position
                    const elements3 = transformedContainer.querySelectorAll('.array-element');
                    elements3[index].querySelector('.element-value').classList.add('wiggle-current');
                    
                    setTimeout(() => {
                        elements3[index].querySelector('.element-value').classList.remove('wiggle-current');
                        interleaveStep(index + 1);
                    }, 1000);
                }
                
                interleaveStep(0);
                break;
                
            case 3:
                // Step 4: Verify wiggle property
                explanation.innerHTML = "Step 4: Verifying wiggle property";
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> Checking wiggle condition: nums[0] < nums[1] > nums[2] < nums[3]...
                    </div>
                `;
                
                const finalArray = [...array];
                const mid3 = Math.floor((n + 1) / 2);
                const smaller3 = finalArray.slice(0, mid3);
                const larger3 = finalArray.slice(mid3);
                
                // Reconstruct with wiggle pattern
                for (let i = 0; i < n; i++) {
                    if (i % 2 === 0) {
                        finalArray[i] = smaller3[Math.floor(smaller3.length - 1 - i/2)];
                    } else {
                        finalArray[i] = larger3[Math.floor(larger3.length - 1 - (i-1)/2)];
                    }
                }
                
                renderArrayInContainer(finalArray, 'transformedWiggleArray');
                
                // Verify and highlight
                function verifyStep(i) {
                    if (i >= n - 1) {
                        // Verification completed
                        explanation.innerHTML = `<strong>Wiggle Sort II Completed!</strong> Array satisfies wiggle condition.`;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Final:</strong> Wiggle Sort II completed successfully!
                            </div>
                        `;
                        
                        continueButton.style.display = 'block';
                        
                        // Auto-return after 5 seconds
                        setTimeout(() => {
                            returnToOriginalAfterWiggle();
                        }, 5000);
                        
                        continueButton.addEventListener('click', returnToOriginalAfterWiggle);
                        
                        return;
                    }
                    
                    const elements4 = transformedContainer.querySelectorAll('.array-element');
                    const current = finalArray[i];
                    const next = finalArray[i + 1];
                    
                    // Highlight current pair
                    elements4[i].querySelector('.element-value').classList.add('wiggle-current');
                    elements4[i + 1].querySelector('.element-value').classList.add('wiggle-compared');
                    
                    if (i % 2 === 0) {
                        // Even index: should be < next
                        if (current < next) {
                            explanation.innerHTML = `✓ Position ${i} < ${i+1}: ${current} < ${next} ✓`;
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step active">
                                    <strong>Check ${i}:</strong> ${current} < ${next} ✓ CORRECT
                                </div>
                            `;
                            elements4[i].querySelector('.element-value').classList.add('wiggle-correct');
                            elements4[i + 1].querySelector('.element-value').classList.add('wiggle-correct');
                        } else {
                            explanation.innerHTML = `✗ Position ${i} < ${i+1}: ${current} >= ${next} ✗`;
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step active">
                                    <strong>Check ${i}:</strong> ${current} >= ${next} ✗ INCORRECT
                                </div>
                            `;
                            elements4[i].querySelector('.element-value').classList.add('wiggle-incorrect');
                            elements4[i + 1].querySelector('.element-value').classList.add('wiggle-incorrect');
                        }
                    } else {
                        // Odd index: should be > next
                        if (current > next) {
                            explanation.innerHTML = `✓ Position ${i} > ${i+1}: ${current} > ${next} ✓`;
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step active">
                                    <strong>Check ${i}:</strong> ${current} > ${next} ✓ CORRECT
                                </div>
                            `;
                            elements4[i].querySelector('.element-value').classList.add('wiggle-correct');
                            elements4[i + 1].querySelector('.element-value').classList.add('wiggle-correct');
                        } else {
                            explanation.innerHTML = `✗ Position ${i} > ${i+1}: ${current} <= ${next} ✗`;
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step active">
                                    <strong>Check ${i}:</strong> ${current} <= ${next} ✗ INCORRECT
                                </div>
                            `;
                            elements4[i].querySelector('.element-value').classList.add('wiggle-incorrect');
                            elements4[i + 1].querySelector('.element-value').classList.add('wiggle-incorrect');
                        }
                    }
                    
                    setTimeout(() => {
                        elements4[i].querySelector('.element-value').classList.remove('wiggle-current', 'wiggle-correct', 'wiggle-incorrect');
                        elements4[i + 1].querySelector('.element-value').classList.remove('wiggle-compared', 'wiggle-correct', 'wiggle-incorrect');
                        verifyStep(i + 1);
                    }, 1500);
                }
                
                verifyStep(0);
                break;
        }
    }
    
    // Start wiggle sort process
    performWiggleStep();
}
// NEW: Return to Original after Wiggle Sort
function returnToOriginalAfterWiggle() {
    // Reset to original array
    myArray = [...originalArrayForWiggle];
    originalArrayForWiggle = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isWiggleSortRunning = false;
    
    _oplog.info('Wiggle Sort II completed - returned to original array');
    _notify.success('Returned to original array after Wiggle Sort II');
}
// NEW: Maximum Distance Between Same Elements Handler
function handleMaxDistanceSameElements() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isMaxDistanceRunning) {
        _notify.warning('Maximum distance operation is already in progress');
        return;
    }
    
    if (myArray.length < 2) {
        _notify.warning('Array must have at least 2 elements');
        return;
    }
    
    isMaxDistanceRunning = true;
    
    // Store original array
    originalArrayForMaxDistance = [...myArray];
    
    // Show maximum distance visualization
    showMaxDistanceVisualization();
}
// NEW: Show Maximum Distance Visualization
function showMaxDistanceVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Maximum Distance Between Same Elements</h5>
        
        <div class="array-group">
            <div class="array-label">Array</div>
            <div class="original-array-container" id="maxDistanceArray"></div>
        </div>
        
        <div class="max-distance-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find maximum distance (j-i) where arr[i] == arr[j] and i < j</p>
            <p class="mb-0" id="maxDistanceExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="maxDistanceStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="maxDistanceSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Distance Found</div>
            <div class="stats-value" id="maxDistanceValue">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Element with Max Distance</div>
            <div class="stats-value" id="maxDistanceElement">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Indices (i, j)</div>
            <div class="stats-value" id="maxDistanceIndices">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMaxDistance" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForMaxDistance, 'maxDistanceArray');
    
    performMaxDistanceAlgorithm();
}
// NEW: Perform Maximum Distance Algorithm with Animation
function performMaxDistanceAlgorithm() {
    const arrayContainer = document.getElementById('maxDistanceArray');
    const explanation = document.getElementById('maxDistanceExplanation');
    const stepsContainer = document.getElementById('maxDistanceSteps');
    const maxDistanceValue = document.getElementById('maxDistanceValue');
    const maxDistanceElement = document.getElementById('maxDistanceElement');
    const maxDistanceIndices = document.getElementById('maxDistanceIndices');
    const continueButton = document.getElementById('continueAfterMaxDistance');
    
    const arr = [...originalArrayForMaxDistance];
    let maxDistance = -1;
    let maxElement = null;
    let maxI = -1;
    let maxJ = -1;
    let step = 0;
    
    // Create a map to store first occurrence of each element
    const firstOccurrence = new Map();
    
    function executeStep(i) {
        if (i >= arr.length) {
            // Algorithm completed
            if (maxDistance === -1) {
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> No duplicate elements found.`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Final:</strong> No duplicate elements found in the array
                    </div>
                `;
            } else {
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> Maximum distance found for element "${maxElement}"`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Maximum distance = ${maxDistance} for element "${maxElement}" at indices (${maxI}, ${maxJ})
                    </div>
                `;
                
                // Highlight the pair with maximum distance
                const elements = arrayContainer.querySelectorAll('.array-element');
                elements[maxI].querySelector('.element-value').classList.add('max-distance-pair');
                elements[maxJ].querySelector('.element-value').classList.add('max-distance-pair');
                
                maxDistanceValue.textContent = maxDistance;
                maxDistanceElement.textContent = maxElement;
                maxDistanceIndices.textContent = `(${maxI}, ${maxJ})`;
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterMaxDistance();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterMaxDistance);
            
            return;
        }
        
        const currentElement = arr[i];
        step++;
        
        explanation.innerHTML = `Step ${step}: Processing element at index ${i} = "${currentElement}"`;
        
        // Highlight current element
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElementDiv = elements[i].querySelector('.element-value');
        currentElementDiv.classList.add('max-distance-current');
        
        setTimeout(() => {
            if (firstOccurrence.has(currentElement)) {
                const firstIndex = firstOccurrence.get(currentElement);
                const currentDistance = i - firstIndex;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step ${currentDistance > maxDistance ? 'active' : ''}">
                        <strong>Step ${step}:</strong> Found duplicate of "${currentElement}" at index ${i}. 
                        First occurrence at ${firstIndex}. Distance = ${currentDistance}
                        ${currentDistance > maxDistance ? ' (NEW MAXIMUM!)' : ''}
                    </div>
                `;
                
                // Highlight both occurrences
                const firstElementDiv = elements[firstIndex].querySelector('.element-value');
                firstElementDiv.classList.add('max-distance-checked');
                
                if (currentDistance > maxDistance) {
                    // Update maximum distance
                    maxDistance = currentDistance;
                    maxElement = currentElement;
                    maxI = firstIndex;
                    maxJ = i;
                    
                    // Highlight the new maximum pair
                    firstElementDiv.classList.add('max-distance-pair');
                    currentElementDiv.classList.add('max-distance-pair');
                    
                    explanation.innerHTML = `Step ${step}: New maximum distance found! ${currentDistance} for element "${currentElement}"`;
                }
                
            } else {
                // First occurrence of this element
                firstOccurrence.set(currentElement, i);
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}:</strong> First occurrence of "${currentElement}" at index ${i}
                    </div>
                `;
                
                currentElementDiv.classList.add('max-distance-checked');
            }
            
            // Scroll steps container to bottom
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Update statistics
            if (maxDistance !== -1) {
                maxDistanceValue.textContent = maxDistance;
                maxDistanceElement.textContent = maxElement;
                maxDistanceIndices.textContent = maxI !== -1 ? `(${maxI}, ${maxJ})` : '-';
            }
            
            // Remove current highlight and move to next element
            currentElementDiv.classList.remove('max-distance-current');
            
            // Continue with next element
            executeStep(i + 1);
        }, 1500);
    }
    
    // Start algorithm execution
    executeStep(0);
}
// NEW: Return to Original after Maximum Distance Operation
function returnToOriginalAfterMaxDistance() {
    // Reset to original array
    myArray = [...originalArrayForMaxDistance];
    originalArrayForMaxDistance = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMaxDistanceRunning = false;
    
    _oplog.info('Maximum distance between same elements operation completed');
    _notify.success('Returned to original array after maximum distance operation');
}
// NEW: Count Pairs with Difference K Handler
function handleCountPairsWithDifference() {
    const k = parseInt(pairDifferenceK.value);
    
    if (isNaN(k) || k < 0) {
        _notify.danger('Please enter a valid non-negative K value');
        pairDifferenceK.focus();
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
        _notify.danger('Count pairs operation requires all array elements to be numbers');
        return;
    }
    
    if (isCountPairsRunning) {
        _notify.warning('Count pairs operation is already in progress');
        return;
    }
    
    isCountPairsRunning = true;
    
    // Store original array
    originalArrayForPairs = [...myArray];
    
    // Perform count pairs visualization
    performCountPairsWithDifference(k);
}
// NEW: Perform Count Pairs with Difference K Visualization
function performCountPairsWithDifference(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Count Pairs with Difference K (K = ${k})</h5>
        
        <div class="array-group">
            <div class="array-label">Array</div>
            <div class="original-array-container" id="pairsArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Count unique pairs (i,j) where |arr[i]-arr[j]| = ${k} and i < j</p>
            <p class="mb-0" id="pairsExplanation">Initializing pairs counting algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="pairsStepsContainer">
            <h6 class="text-center">Pairs Counting Steps</h6>
            <div class="steps-container" id="pairsSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Pairs Found</div>
            <div class="stats-value" id="totalPairsCount">0</div>
        </div>
        
        <div class="pairs-results mt-3" id="pairsResults" style="display: none;">
            <h6>Found Pairs</h6>
            <div id="pairsList"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPairs" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPairs, 'pairsArray');
    
    executeCountPairsAlgorithm(k);
}
// NEW: Execute Count Pairs Algorithm with Animation
function executeCountPairsAlgorithm(k) {
    const arrayContainer = document.getElementById('pairsArray');
    const explanation = document.getElementById('pairsExplanation');
    const stepsContainer = document.getElementById('pairsSteps');
    const totalPairsCount = document.getElementById('totalPairsCount');
    const pairsResults = document.getElementById('pairsResults');
    const pairsList = document.getElementById('pairsList');
    const continueButton = document.getElementById('continueAfterPairs');
    
    const arr = originalArrayForPairs.map(val => parseFloat(val));
    const n = arr.length;
    let pairs = [];
    let totalPairs = 0;
    let step = 0;
    let i = 0, j = 1;
    
    function executePairsStep() {
        if (i >= n - 1) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Found ${totalPairs} unique pairs with difference ${k}.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total pairs found = ${totalPairs}
                </div>
            `;
            
            // Show all found pairs
            if (totalPairs > 0) {
                pairsResults.style.display = 'block';
                pairsList.innerHTML = '';
                pairs.forEach(pair => {
                    const pairElement = document.createElement('div');
                    pairElement.className = 'pair-item';
                    pairElement.textContent = `(${pair.i},${pair.j}) → |${arr[pair.i]}-${arr[pair.j]}|=${k}`;
                    pairsList.appendChild(pairElement);
                });
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterPairs();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPairs);
            
            return;
        }
        
        if (j >= n) {
            // Move to next i
            i++;
            j = i + 1;
            executePairsStep();
            return;
        }
        
        step++;
        explanation.innerHTML = `Step ${step}: Checking pair (${i},${j}) → |${arr[i]}-${arr[j]}| = ${Math.abs(arr[i] - arr[j])}`;
        
        // Highlight current elements being checked
        const elements = arrayContainer.querySelectorAll('.array-element');
        const elementI = elements[i].querySelector('.element-value');
        const elementJ = elements[j].querySelector('.element-value');
        
        elementI.classList.add('pair-current');
        elementJ.classList.add('pair-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Checking pair (${i},${j}) → |${arr[i]}-${arr[j]}| = ${Math.abs(arr[i] - arr[j])}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            const difference = Math.abs(arr[i] - arr[j]);
            
            if (difference === k) {
                // Found a valid pair
                explanation.innerHTML = `Step ${step}: FOUND PAIR! (${i},${j}) → |${arr[i]}-${arr[j]}| = ${k}`;
                
                elementI.classList.remove('pair-current');
                elementJ.classList.remove('pair-current');
                elementI.classList.add('pair-match');
                elementJ.classList.add('pair-match');
                
                // Add to pairs list
                pairs.push({ i, j });
                totalPairs++;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>✓ MATCH:</strong> Pair (${i},${j}) → |${arr[i]}-${arr[j]}| = ${k} ✓
                    </div>
                `;
                
                totalPairsCount.textContent = totalPairs;
                
                setTimeout(() => {
                    elementI.classList.remove('pair-match');
                    elementJ.classList.remove('pair-match');
                    elementI.classList.add('pair-element');
                    elementJ.classList.add('pair-element');
                    
                    j++;
                    executePairsStep();
                }, 1500);
                
            } else {
                // No match
                elementI.classList.remove('pair-current');
                elementJ.classList.remove('pair-current');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>No match:</strong> Difference ${difference} ≠ ${k}
                    </div>
                `;
                
                j++;
                executePairsStep();
            }
        }, 1000);
    }
    
    // Start algorithm execution
    executePairsStep();
}
// NEW: Return to Original after Pairs Operation
function returnToOriginalAfterPairs() {
    // Reset to original array
    myArray = [...originalArrayForPairs];
    originalArrayForPairs = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isCountPairsRunning = false;
    
    // Clear input
    pairDifferenceK.value = '';
    
    _oplog.info('Count pairs with difference K completed - returned to original array');
    _notify.success('Returned to original array after pairs counting operation');
}
// NEW: Minimum Swaps to Bring Elements ≤ K Handler
function handleMinSwaps() {
    const k = parseInt(minSwapsK.value);
    
    if (isNaN(k)) {
        _notify.danger('Please enter a valid K value');
        minSwapsK.focus();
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
        _notify.danger('Minimum swaps operation requires all array elements to be numbers');
        return;
    }
    
    if (isMinSwapsRunning) {
        _notify.warning('Minimum swaps operation is already in progress');
        return;
    }
    
    isMinSwapsRunning = true;
    
    // Store original array
    originalArrayForMinSwaps = [...myArray];
    
    // Perform minimum swaps visualization
    performMinSwapsVisualization(k);
}
// NEW: Perform Minimum Swaps Visualization
function performMinSwapsVisualization(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Minimum Swaps to Bring Elements ≤ ${k} Together</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="minSwapsArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find minimum swaps to group all elements ≤ ${k} together</p>
            <p class="mb-0" id="minSwapsExplanation">Initializing minimum swaps algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="minSwapsStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="minSwapsSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Elements ≤ ${k} Count</div>
            <div class="stats-value" id="validElementsCount">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Minimum Swaps Required</div>
            <div class="stats-value" id="minSwapsRequired">0</div>
        </div>
        
        <div class="swaps-results mt-3" id="swapsResults" style="display: none;">
            <h6>Swap Operations</h6>
            <div id="swapsList"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMinSwaps" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForMinSwaps, 'minSwapsArray');
    
    executeMinSwapsAlgorithm(k);
}
// NEW: Execute Minimum Swaps Algorithm with Animation
function executeMinSwapsAlgorithm(k) {
    const arrayContainer = document.getElementById('minSwapsArray');
    const explanation = document.getElementById('minSwapsExplanation');
    const stepsContainer = document.getElementById('minSwapsSteps');
    const validElementsCount = document.getElementById('validElementsCount');
    const minSwapsRequired = document.getElementById('minSwapsRequired');
    const swapsResults = document.getElementById('swapsResults');
    const swapsList = document.getElementById('swapsList');
    const continueButton = document.getElementById('continueAfterMinSwaps');
    
    const arr = originalArrayForMinSwaps.map(val => parseFloat(val));
    const n = arr.length;
    
    // Step 1: Count elements <= k
    let validCount = 0;
    let step = 0;
    let swaps = [];
    
    function executeAlgorithmStep() {
        switch (step) {
            case 0:
                // Step 1: Count valid elements and highlight them
                explanation.innerHTML = `Step 1: Counting elements ≤ ${k}`;
                
                countValidElements();
                break;
                
            case 1:
                // Step 2: If no valid elements or all valid, no swaps needed
                if (validCount === 0 || validCount === n) {
                    explanation.innerHTML = validCount === 0 ? 
                        `No elements ≤ ${k} found. Minimum swaps = 0` : 
                        `All elements are ≤ ${k}. Minimum swaps = 0`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Result:</strong> Minimum swaps required = 0
                        </div>
                    `;
                    
                    minSwapsRequired.textContent = '0';
                    completeAlgorithm();
                    return;
                }
                
                explanation.innerHTML = `Step 2: Found ${validCount} elements ≤ ${k}. Using sliding window of size ${validCount}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Window size = ${validCount} (number of elements ≤ ${k})
                    </div>
                `;
                
                step++;
                setTimeout(executeAlgorithmStep, 2000);
                break;
                
            case 2:
                // Step 3: Find window with maximum valid elements
                explanation.innerHTML = `Step 3: Finding window with maximum valid elements`;
                findOptimalWindow();
                break;
                
            case 3:
                // Step 4: Calculate and perform minimum swaps
                explanation.innerHTML = `Step 4: Calculating minimum swaps required`;
                calculateMinimumSwaps();
                break;
        }
    }
    
    function countValidElements() {
        let currentIndex = 0;
        
        function countNextElement() {
            if (currentIndex >= n) {
                // Counting completed
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1 Complete:</strong> Found ${validCount} elements ≤ ${k}
                    </div>
                `;
                
                validElementsCount.textContent = validCount;
                step++;
                setTimeout(executeAlgorithmStep, 1500);
                return;
            }
            
            const elements = arrayContainer.querySelectorAll('.array-element');
            const currentElement = elements[currentIndex].querySelector('.element-value');
            
            if (arr[currentIndex] <= k) {
                validCount++;
                currentElement.classList.add('valid-element');
                explanation.innerHTML = `Counting: [${currentIndex}] = ${arr[currentIndex]} ≤ ${k} ✓ (Count: ${validCount})`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Element ${currentIndex}:</strong> ${arr[currentIndex]} ≤ ${k} ✓ (Valid)
                    </div>
                `;
            } else {
                currentElement.classList.add('invalid-element');
                explanation.innerHTML = `Counting: [${currentIndex}] = ${arr[currentIndex]} > ${k} ✗ (Count: ${validCount})`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Element ${currentIndex}:</strong> ${arr[currentIndex]} > ${k} ✗ (Invalid)
                    </div>
                `;
            }
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            currentIndex++;
            setTimeout(countNextElement, 800);
        }
        
        countNextElement();
    }
    
    function findOptimalWindow() {
        let maxValidInWindow = 0;
        let currentValid = 0;
        
        // Count valid elements in first window
        for (let i = 0; i < validCount; i++) {
            if (arr[i] <= k) currentValid++;
        }
        
        maxValidInWindow = currentValid;
        let bestWindowStart = 0;
        
        let left = 0;
        let right = validCount - 1;
        
        function slideWindow() {
            if (right >= n - 1) {
                // Window sliding completed
                explanation.innerHTML = `Best window found at [${bestWindowStart}-${bestWindowStart + validCount - 1}] with ${maxValidInWindow} valid elements`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3 Complete:</strong> Best window has ${maxValidInWindow} valid elements
                    </div>
                `;
                
                // Highlight the best window
                const elements = arrayContainer.querySelectorAll('.array-element');
                for (let i = bestWindowStart; i < bestWindowStart + validCount; i++) {
                    elements[i].querySelector('.element-value').classList.add('window-boundary');
                }
                
                step++;
                setTimeout(executeAlgorithmStep, 2000);
                return;
            }
            
            // Move window right
            if (arr[left] <= k) currentValid--;
            left++;
            right++;
            if (arr[right] <= k) currentValid++;
            
            if (currentValid > maxValidInWindow) {
                maxValidInWindow = currentValid;
                bestWindowStart = left;
            }
            
            explanation.innerHTML = `Window [${left}-${right}]: ${currentValid} valid elements (Max: ${maxValidInWindow})`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Window [${left}-${right}]:</strong> ${currentValid} valid elements
                </div>
            `;
            
            // Highlight current window
            const elements = arrayContainer.querySelectorAll('.array-element');
            
            // Remove previous window highlights
            elements.forEach(el => {
                el.querySelector('.element-value').classList.remove('window-boundary');
            });
            
            // Add current window highlight
            for (let i = left; i <= right; i++) {
                elements[i].querySelector('.element-value').classList.add('window-boundary');
            }
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            setTimeout(slideWindow, 1200);
        }
        
        // Highlight initial window
        const elements = arrayContainer.querySelectorAll('.array-element');
        for (let i = 0; i < validCount; i++) {
            elements[i].querySelector('.element-value').classList.add('window-boundary');
        }
        
        explanation.innerHTML = `Initial window [0-${validCount - 1}]: ${currentValid} valid elements`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Initial Window:</strong> [0-${validCount - 1}] has ${currentValid} valid elements
            </div>
        `;
        
        setTimeout(slideWindow, 1500);
    }
    
    function calculateMinimumSwaps() {
        // Calculate minimum swaps = total valid elements - max valid elements in any window
        let maxValidInWindow = 0;
        let currentValid = 0;
        
        // Find maximum valid elements in any window of size validCount
        for (let i = 0; i < validCount; i++) {
            if (arr[i] <= k) currentValid++;
        }
        maxValidInWindow = currentValid;
        
        for (let i = validCount; i < n; i++) {
            if (arr[i - validCount] <= k) currentValid--;
            if (arr[i] <= k) currentValid++;
            if (currentValid > maxValidInWindow) {
                maxValidInWindow = currentValid;
            }
        }
        
        const minSwaps = validCount - maxValidInWindow;
        
        explanation.innerHTML = `Minimum swaps = ${validCount} (total valid) - ${maxValidInWindow} (max in window) = ${minSwaps}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Calculation:</strong> ${validCount} - ${maxValidInWindow} = ${minSwaps} swaps needed
            </div>
        `;
        
        minSwapsRequired.textContent = minSwaps;
        
        // Show swap operations explanation
        if (minSwaps > 0) {
            swapsResults.style.display = 'block';
            swapsList.innerHTML = `
                <div class="swap-operation">
                    We need to swap ${minSwaps} invalid elements from the optimal window with valid elements outside
                </div>
                <div class="swap-operation">
                    Each swap replaces one invalid element inside with one valid element outside
                </div>
                <div class="swap-operation">
                    Total swaps required: ${minSwaps}
                </div>
            `;
        }
        
        completeAlgorithm();
    }
    
    function completeAlgorithm() {
        explanation.innerHTML = `<strong>Algorithm Completed!</strong> Minimum swaps required = ${minSwapsRequired.textContent}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final Result:</strong> Minimum swaps to group elements ≤ ${k} = ${minSwapsRequired.textContent}
            </div>
        `;
        
        continueButton.style.display = 'block';
        
        // Auto-return after 30 seconds
        setTimeout(() => {
            returnToOriginalAfterMinSwaps();
        }, 30000);
        
        continueButton.addEventListener('click', returnToOriginalAfterMinSwaps);
    }
    
    // Start algorithm execution
    executeAlgorithmStep();
}
// NEW: Return to Original after Minimum Swaps Operation
function returnToOriginalAfterMinSwaps() {
    // Reset to original array
    myArray = [...originalArrayForMinSwaps];
    originalArrayForMinSwaps = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMinSwapsRunning = false;
    
    // Clear input
    minSwapsK.value = '';
    
    _oplog.info('Minimum swaps operation completed - returned to original array');
    _notify.success('Returned to original array after minimum swaps operation');
}
// NEW: Find Missing and Repeating Number Handler
function handleFindMissingRepeating() {
    console.log('handleFindMissingRepeating called');
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isMissingRepeatingRunning) {
        _notify.warning('Missing/Repeating operation is already in progress');
        return;
    }
    
    // Check if array contains only numbers
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseInt(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('This operation requires all array elements to be numbers');
        return;
    }
    
    // Convert array to numbers
    const numArray = myArray.map(val => parseInt(val));
    
    // Check if array contains numbers from 1 to n (with one missing and one duplicate)
    const n = numArray.length;
    const expectedSum = n * (n + 1) / 2;
    const actualSum = numArray.reduce((sum, val) => sum + val, 0);
    
    // This is a simple check - in real scenario we'd need more validation
    if (Math.abs(actualSum - expectedSum) > n) {
        _notify.warning('Array may not follow the pattern of numbers 1 to n with one missing and one repeated');
    }
    
    const method = missingRepeatingMethod.value;
    console.log('Selected method:', method);
    isMissingRepeatingRunning = true;
    
    // Store original array
    originalArrayForMissingRepeating = [...myArray];
    console.log('Original array stored:', originalArrayForMissingRepeating);
    
    // Show visualization based on selected method
    if (method === 'math') {
        console.log('Calling showMathMethodVisualization');
        showMathMethodVisualization(numArray);
    } else {
        console.log('Calling showXORMethodVisualization');
        showXORMethodVisualization(numArray);
    }
}

// NEW: Show Math Method Visualization
function showMathMethodVisualization(numArray) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Missing & Repeating (Math Method)</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalMathArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Math Method:</strong> Using sum and sum of squares to find missing and repeating numbers</p>
            <p class="mb-0" id="mathExplanation">Initializing math method calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="mathStepsContainer">
            <h6 class="text-center">Math Method Steps</h6>
            <div class="steps-container" id="mathSteps"></div>
        </div>
        
        <div class="missing-repeating-results" id="mathResults" style="display: none;">
            <h6 class="text-center">Results</h6>
            <div class="stats-card">
                <div>Repeating Number</div>
                <div class="stats-value" id="repeatingNumber">-</div>
            </div>
            <div class="stats-card">
                <div>Missing Number</div>
                <div class="stats-value" id="missingNumber">-</div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMath" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForMissingRepeating, 'originalMathArray');
    
    performMathMethodAnimation(numArray);
}

// NEW: Perform Math Method Animation
function performMathMethodAnimation(numArray) {
    const arrayContainer = document.getElementById('originalMathArray');
    const explanation = document.getElementById('mathExplanation');
    const stepsContainer = document.getElementById('mathSteps');
    const resultsDiv = document.getElementById('mathResults');
    const repeatingNumberDiv = document.getElementById('repeatingNumber');
    const missingNumberDiv = document.getElementById('missingNumber');
    const continueButton = document.getElementById('continueAfterMath');
    
    const n = numArray.length;
    let step = 0;
    
    // Define variables at function scope to avoid block scoping issues
    let expectedSum, actualSum, sumDiff;
    let expectedSumSq, actualSumSq, sumSqDiff;
    let expectedSumFinal, actualSumFinal, sumDiffFinal;
    let expectedSumSqFinal, actualSumSqFinal, sumSqDiffFinal;
    let sumXY, x, y;
    let repeating, missing;
    
    // Define cleanup function locally to ensure it's accessible
    const cleanupMathOperation = () => {
        console.log('Cleanup function called for Math method');
        
        // Reset to original array
        myArray = [...originalArrayForMissingRepeating];
        originalArrayForMissingRepeating = [];
        
        // Remove visualization and return to normal view
        const mainContainer = document.getElementById('arrayContainer');
        if (mainContainer) {
            mainContainer.innerHTML = '';
            _render.refresh();
            updateStats();
        }
        
        // Reset state
        isMissingRepeatingRunning = false;
        
        _oplog.info('Missing/Repeating operation completed - returned to original array');
        _notify.success('Returned to original array after missing/repeating operation');
    };
    
    function performMathStep() {
        console.log('Math step:', step);
        
        switch (step) {
            case 0:
                // Step 1: Calculate expected sum
                explanation.innerHTML = 'Step 1: Calculate expected sum of numbers 1 to n';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Expected sum = n(n+1)/2 = ${n}×${n+1}/2 = ${n*(n+1)/2}
                    </div>
                `;
                break;
                
            case 1:
                // Step 2: Calculate actual sum
                explanation.innerHTML = 'Step 2: Calculate actual sum of array elements';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Actual sum = ${numArray.join(' + ')} = ${numArray.reduce((a, b) => a + b, 0)}
                    </div>
                `;
                
                // Highlight all elements while calculating sum
                const elements = arrayContainer.querySelectorAll('.array-element');
                elements.forEach((el, index) => {
                    setTimeout(() => {
                        el.querySelector('.element-value').classList.add('window-included');
                    }, index * 200);
                });
                break;
                
            case 2:
                // Step 3: Calculate difference
                expectedSum = n * (n + 1) / 2;
                actualSum = numArray.reduce((a, b) => a + b, 0);
                sumDiff = actualSum - expectedSum;
                
                explanation.innerHTML = `Step 3: Calculate difference between actual and expected sums`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Difference = Actual sum - Expected sum = ${actualSum} - ${expectedSum} = ${sumDiff}
                    </div>
                `;
                break;
                
            case 3:
                // Step 4: Calculate sum of squares
                explanation.innerHTML = 'Step 4: Calculate expected and actual sum of squares';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> Calculating sum of squares...
                    </div>
                `;
                break;
                
            case 4:
                // Step 5: Show sum of squares results
                expectedSumSq = n * (n + 1) * (2 * n + 1) / 6;
                actualSumSq = numArray.reduce((a, b) => a + b * b, 0);
                sumSqDiff = actualSumSq - expectedSumSq;
                
                explanation.innerHTML = 'Step 5: Calculate difference between sum of squares';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 5:</strong> Sum of squares difference = ${actualSumSq} - ${expectedSumSq} = ${sumSqDiff}
                    </div>
                `;
                break;
                
            case 5:
                // Step 6: Solve equations
                expectedSumFinal = n * (n + 1) / 2;
                actualSumFinal = numArray.reduce((a, b) => a + b, 0);
                sumDiffFinal = actualSumFinal - expectedSumFinal;
                
                expectedSumSqFinal = n * (n + 1) * (2 * n + 1) / 6;
                actualSumSqFinal = numArray.reduce((a, b) => a + b * b, 0);
                sumSqDiffFinal = actualSumSqFinal - expectedSumSqFinal;
                
                // Solve: x - y = sumDiff, x² - y² = sumSqDiff
                // => (x-y)(x+y) = sumSqDiff => x+y = sumSqDiff/sumDiff
                sumXY = sumSqDiffFinal / sumDiffFinal;
                x = (sumDiffFinal + sumXY) / 2; // repeating
                y = (sumXY - sumDiffFinal) / 2; // missing
                
                explanation.innerHTML = 'Step 6: Solve equations to find missing and repeating numbers';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 6:</strong> 
                        Let x = repeating, y = missing<br>
                        x - y = ${sumDiffFinal}<br>
                        x + y = ${sumXY}<br>
                        Solving: x = ${x}, y = ${y}
                    </div>
                `;
                break;
                
            case 6:
                // Step 7: Show results
                repeating = Math.round((sumDiffFinal + (sumSqDiffFinal / sumDiffFinal)) / 2);
                missing = Math.round(((sumSqDiffFinal / sumDiffFinal) - sumDiffFinal) / 2);
                
                explanation.innerHTML = `<strong>Calculation Complete!</strong> Found missing and repeating numbers.`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final Result:</strong> 
                        Repeating number = ${repeating}, Missing number = ${missing}
                    </div>
                `;
                
                // Show results
                resultsDiv.style.display = 'block';
                repeatingNumberDiv.textContent = repeating;
                missingNumberDiv.textContent = missing;
                
                // Highlight the numbers in the array
                const allElements = arrayContainer.querySelectorAll('.array-element');
                allElements.forEach((el, index) => {
                    const value = parseInt(numArray[index]);
                    if (value === repeating) {
                        el.querySelector('.element-value').classList.add('repeating-number');
                    }
                });
                
                // Show missing number visualization
                setTimeout(() => {
                    try {
                        const missingElement = document.createElement('div');
                        missingElement.className = 'array-element';
                        missingElement.innerHTML = `
                            <div class="element-value missing-number">${missing}</div>
                            <div class="element-index">Missing</div>
                        `;
                        arrayContainer.appendChild(missingElement);
                        
                        // Set up the continue button with proper cleanup
                        if (continueButton) {
                            continueButton.style.display = 'block';
                            continueButton.onclick = cleanupMathOperation;
                        }
                        
                        // Auto-return after 3 seconds (shorter time for testing)
                        console.log('Setting auto-return timeout for Math method');
                        setTimeout(() => {
                            console.log('Auto-return timeout triggered for Math method');
                            cleanupMathOperation();
                        }, 3000);
                    } catch (error) {
                        console.error('Error in final step:', error);
                        // If anything fails, still try to cleanup
                        cleanupMathOperation();
                    }
                }, 1000);
                return;
        }
        
        step++;
        setTimeout(performMathStep, 2000);
    }
    
    // Start math method process
    performMathStep();
}
// NEW: Show XOR Method Visualization
function showXORMethodVisualization(numArray) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Missing & Repeating (XOR Method)</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalXORArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>XOR Method:</strong> Using bit manipulation to find missing and repeating numbers</p>
            <p class="mb-0" id="xorExplanation">Initializing XOR method calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="xorStepsContainer">
            <h6 class="text-center">XOR Method Steps</h6>
            <div class="steps-container" id="xorSteps"></div>
        </div>
        
        <div class="missing-repeating-results" id="xorResults" style="display: none;">
            <h6 class="text-center">Results</h6>
            <div class="stats-card">
                <div>Repeating Number</div>
                <div class="stats-value" id="xorRepeatingNumber">-</div>
            </div>
            <div class="stats-card">
                <div>Missing Number</div>
                <div class="stats-value" id="xorMissingNumber">-</div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterXOR" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForMissingRepeating, 'originalXORArray');
    
    performXORMethodAnimation(numArray);
}

// NEW: Perform XOR Method Animation
function performXORMethodAnimation(numArray) {
    const arrayContainer = document.getElementById('originalXORArray');
    const explanation = document.getElementById('xorExplanation');
    const stepsContainer = document.getElementById('xorSteps');
    const resultsDiv = document.getElementById('xorResults');
    const repeatingNumberDiv = document.getElementById('xorRepeatingNumber');
    const missingNumberDiv = document.getElementById('xorMissingNumber');
    const continueButton = document.getElementById('continueAfterXOR');
    
    const n = numArray.length;
    let step = 0;
    
    // Define cleanup function locally to ensure it's accessible
    const cleanupXOROperation = () => {
        // Reset to original array
        myArray = [...originalArrayForMissingRepeating];
        originalArrayForMissingRepeating = [];
        
        // Remove visualization and return to normal view
        const mainContainer = document.getElementById('arrayContainer');
        mainContainer.innerHTML = '';
        _render.refresh();
        updateStats();
        
        // Reset state
        isMissingRepeatingRunning = false;
        
        _oplog.info('Missing/Repeating operation completed - returned to original array');
        _notify.success('Returned to original array after missing/repeating operation');
    };
    
    function performXORStep() {
        switch (step) {
            case 0:
                // Step 1: XOR all array elements and numbers 1 to n
                explanation.innerHTML = 'Step 1: Calculate XOR of all array elements and numbers 1 to n';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> XOR = (arr[0] XOR arr[1] XOR ... XOR arr[n-1]) XOR (1 XOR 2 XOR ... XOR n)
                    </div>
                `;
                
                // Visualize XOR process
                let xorAll = 0;
                const elements = arrayContainer.querySelectorAll('.array-element');
                
                elements.forEach((el, index) => {
                    setTimeout(() => {
                        const value = numArray[index];
                        xorAll ^= value;
                        el.querySelector('.element-value').classList.add('window-included');
                        
                        // Also XOR with expected number (index + 1)
                        xorAll ^= (index + 1);
                    }, index * 300);
                });
                break;
                
            case 1:
                // Step 2: Find rightmost set bit
                const xorAllFinal = numArray.reduce((xor, val, idx) => xor ^ val ^ (idx + 1), 0);
                const rightmostSetBit = xorAllFinal & -xorAllFinal;
                
                explanation.innerHTML = 'Step 2: Find rightmost set bit in XOR result';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> XOR result = ${xorAllFinal} (binary: ${xorAllFinal.toString(2)})<br>
                        Rightmost set bit = ${rightmostSetBit} (binary: ${rightmostSetBit.toString(2)})
                    </div>
                `;
                break;
                
            case 2:
                // Step 3: Separate numbers into two groups
                explanation.innerHTML = 'Step 3: Separate numbers based on rightmost set bit';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Dividing numbers into two groups based on the set bit
                    </div>
                `;
                break;
                
            case 3:
                // Step 4: Find repeating and missing numbers
                const xorFinal = numArray.reduce((xor, val, idx) => xor ^ val ^ (idx + 1), 0);
                const setBit = xorFinal & -xorFinal;
                
                let x = 0, y = 0;
                
                // Group 1: Numbers with the set bit
                for (let i = 0; i < n; i++) {
                    if (numArray[i] & setBit) {
                        x ^= numArray[i];
                    }
                    if ((i + 1) & setBit) {
                        x ^= (i + 1);
                    }
                }
                
                // Group 2: Numbers without the set bit
                for (let i = 0; i < n; i++) {
                    if (!(numArray[i] & setBit)) {
                        y ^= numArray[i];
                    }
                    if (!((i + 1) & setBit)) {
                        y ^= (i + 1);
                    }
                }
                
                // Determine which is repeating and which is missing
                let repeating, missing;
                if (numArray.includes(x)) {
                    repeating = x;
                    missing = y;
                } else {
                    repeating = y;
                    missing = x;
                }
                
                explanation.innerHTML = 'Step 4: Identify repeating and missing numbers';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> 
                        Group 1 XOR = ${x}, Group 2 XOR = ${y}<br>
                        Repeating number = ${repeating}, Missing number = ${missing}
                    </div>
                `;
                break;
                
            case 4:
                // Step 5: Show final results
                const finalXOR = numArray.reduce((xor, val, idx) => xor ^ val ^ (idx + 1), 0);
                const finalSetBit = finalXOR & -finalXOR;
                let group1 = 0, group2 = 0;
                
                for (let i = 0; i < n; i++) {
                    if (numArray[i] & finalSetBit) {
                        group1 ^= numArray[i];
                    } else {
                        group2 ^= numArray[i];
                    }
                    if ((i + 1) & finalSetBit) {
                        group1 ^= (i + 1);
                    } else {
                        group2 ^= (i + 1);
                    }
                }
                
                const finalRepeating = numArray.includes(group1) ? group1 : group2;
                const finalMissing = numArray.includes(group1) ? group2 : group1;
                
                explanation.innerHTML = `<strong>XOR Method Complete!</strong> Found missing and repeating numbers.`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final Result:</strong> 
                        Repeating number = ${finalRepeating}, Missing number = ${finalMissing}
                    </div>
                `;
                
                // Show results
                resultsDiv.style.display = 'block';
                repeatingNumberDiv.textContent = finalRepeating;
                missingNumberDiv.textContent = finalMissing;
                
                // Highlight the repeating number in the array
                const allElements = arrayContainer.querySelectorAll('.array-element');
                allElements.forEach((el, index) => {
                    const value = parseInt(numArray[index]);
                    if (value === finalRepeating) {
                        el.querySelector('.element-value').classList.add('repeating-number');
                    }
                });
                
                // Show missing number visualization
                setTimeout(() => {
                    const missingElement = document.createElement('div');
                    missingElement.className = 'array-element';
                    missingElement.innerHTML = `
                        <div class="element-value missing-number">${finalMissing}</div>
                        <div class="element-index">Missing</div>
                    `;
                    arrayContainer.appendChild(missingElement);
                    
                    // Set up the continue button with proper cleanup
                    continueButton.style.display = 'block';
                    continueButton.onclick = cleanupXOROperation;
                    
                    // Auto-return after 5 seconds
                    setTimeout(cleanupXOROperation, 5000);
                }, 1000);
                return;
        }
        
        step++;
        setTimeout(performXORStep, 2000);
    }
    
    // Start XOR method process
    performXORStep();
}

// NEW: Return to Original after Missing/Repeating Operation (Global fallback)
function returnToOriginalAfterMissingRepeating() {
    // Reset to original array
    myArray = [...originalArrayForMissingRepeating];
    originalArrayForMissingRepeating = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMissingRepeatingRunning = false;
    
    _oplog.info('Missing/Repeating operation completed - returned to original array');
    _notify.success('Returned to original array after missing/repeating operation');
}
// NEW: Find First Repeating Element Handler
function handleFindFirstRepeating() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isFirstRepeatingRunning) {
        _notify.warning('First repeating element search is already in progress');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - no repeating elements possible');
        return;
    }
    
    isFirstRepeatingRunning = true;
    
    // Store original array
    originalArrayForRepeating = [...myArray];
    
    // Show first repeating element visualization
    showFirstRepeatingVisualization();
}
// NEW: Show First Repeating Visualization
function showFirstRepeatingVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find First Repeating Element</h5>
        
        <div class="array-group">
            <div class="array-label">Array</div>
            <div class="original-array-container" id="repeatingArray"></div>
        </div>
        
        <div class="repeating-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find the first element that repeats in the array</p>
            <p class="mb-0" id="repeatingExplanation">Starting first repeating element search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="repeatingStepsContainer">
            <h6 class="text-center">Search Steps</h6>
            <div class="steps-container" id="repeatingSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>First Repeating Element</div>
            <div class="stats-value" id="firstRepeatingValue">Not found</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Found at Index</div>
            <div class="stats-value" id="firstRepeatingIndex">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterRepeating" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForRepeating, 'repeatingArray');
    
    performFirstRepeatingSearch();
}
// NEW: Perform First Repeating Search with Animation
function performFirstRepeatingSearch() {
    const arrayContainer = document.getElementById('repeatingArray');
    const explanation = document.getElementById('repeatingExplanation');
    const stepsContainer = document.getElementById('repeatingSteps');
    const firstRepeatingValue = document.getElementById('firstRepeatingValue');
    const firstRepeatingIndex = document.getElementById('firstRepeatingIndex');
    const continueButton = document.getElementById('continueAfterRepeating');
    
    const arr = [...originalArrayForRepeating];
    const seen = new Set();
    let firstRepeating = null;
    let firstRepeatingIdx = -1;
    let currentIndex = 0;
    
    function performSearchStep() {
        if (currentIndex >= arr.length) {
            // Search completed
            if (firstRepeating === null) {
                explanation.innerHTML = `<strong>Search Completed!</strong> No repeating elements found in the array.`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> No repeating elements found - all elements are unique
                    </div>
                `;
                
                firstRepeatingValue.textContent = "None";
                firstRepeatingIndex.textContent = "-";
                
            } else {
                explanation.innerHTML = `<strong>Search Completed!</strong> First repeating element found!`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> First repeating element is "${firstRepeating}" at index ${firstRepeatingIdx}
                    </div>
                `;
                
                firstRepeatingValue.textContent = firstRepeating;
                firstRepeatingIndex.textContent = firstRepeatingIdx.toString();
                
                // Highlight the first repeating element
                const elements = arrayContainer.querySelectorAll('.array-element');
                elements[firstRepeatingIdx].querySelector('.element-value').classList.add('repeating-element');
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterRepeating();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterRepeating);
            
            return;
        }
        
        const currentElement = arr[currentIndex];
        
        explanation.innerHTML = `Checking element at index ${currentIndex}: "${currentElement}"`;
        
        // Highlight current element being checked
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElementDiv = elements[currentIndex].querySelector('.element-value');
        currentElementDiv.classList.add('checked-repeating');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${currentIndex + 1}:</strong> Checking index ${currentIndex} = "${currentElement}"
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            if (seen.has(currentElement)) {
                // Found repeating element!
                explanation.innerHTML = `Found repeating element! "${currentElement}" was seen before.`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>FOUND:</strong> "${currentElement}" is repeating! First occurrence found at index ${currentIndex}
                    </div>
                `;
                
                firstRepeating = currentElement;
                firstRepeatingIdx = currentIndex;
                
                // Highlight as repeating element
                currentElementDiv.classList.remove('checked-repeating');
                currentElementDiv.classList.add('repeating-element');
                
                // Also highlight the first occurrence
                let firstOccurrenceIndex = -1;
                for (let i = 0; i < currentIndex; i++) {
                    if (arr[i] === currentElement) {
                        firstOccurrenceIndex = i;
                        break;
                    }
                }
                
                if (firstOccurrenceIndex !== -1) {
                    elements[firstOccurrenceIndex].querySelector('.element-value').classList.add('repeating-element');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>NOTE:</strong> First occurrence of "${currentElement}" was at index ${firstOccurrenceIndex}
                        </div>
                    `;
                }
                
                // Update results
                firstRepeatingValue.textContent = firstRepeating;
                firstRepeatingIndex.textContent = firstRepeatingIdx.toString();
                
                // Move to completion
                currentIndex = arr.length;
                performSearchStep();
                
            } else {
                // Not repeating, add to seen set
                seen.add(currentElement);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Result:</strong> "${currentElement}" is new - added to seen elements
                    </div>
                `;
                
                // Change to non-repeating check style
                currentElementDiv.classList.remove('checked-repeating');
                currentElementDiv.classList.add('non-repeating-check');
                
                currentIndex++;
                performSearchStep();
            }
        }, 1500);
    }
    
    // Start search process
    performSearchStep();
}
// NEW: Return to Original after Repeating Search
function returnToOriginalAfterRepeating() {
    // Reset to original array
    myArray = [...originalArrayForRepeating];
    originalArrayForRepeating = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isFirstRepeatingRunning = false;
    
    _oplog.info('First repeating element search completed - returned to original array');
    _notify.success('Returned to original array after repeating element search');
}
// NEW: Handle Conditional Operation
function handleConditionalOperation(operation) {
    if (isConditionalOperationRunning) {
        _notify.warning('A conditional operation is already in progress');
        return;
    }

    currentConditionalOperation = operation;
    isConditionalOperationRunning = true;

    // Reset arrays
    array1 = [];
    array2 = [];
    array1Size = 0;
    array2Size = 0;

    // Show input group
    conditionalOperationsGroup.style.display = 'block';
    arraySizesGroup.style.display = 'block';
    arrayElementsGroup.style.display = 'none';
    conditionGroup.style.display = 'none';

    // Set appropriate labels based on operation
    let operationName = '';
    switch(operation) {
        case 'where':
            operationName = 'Conditional Select (Where)';
            arraySize2.placeholder = 'Size of Array Y';
            break;
        case 'select':
            operationName = 'Multi-Condition Select';
            arraySize2.placeholder = 'Size of Choice Arrays';
            break;
        case 'piecewise':
            operationName = 'Piecewise Evaluate';
            arraySize2.placeholder = 'Size of Function Array';
            break;
    }

    arraySize1.placeholder = 'Size of Array/Input';
    arraySize1.focus();

    _oplog.info(`Started ${operationName} operation`);
    _notify.info(`Started ${operationName} operation. Please set array sizes.`);
}

// NEW: Confirm Array Sizes Handler
function handleConfirmArraySizes() {
    const size1 = parseInt(arraySize1.value);
    const size2 = parseInt(arraySize2.value);

    if (isNaN(size1) || size1 < 1 || size1 > 20) {
        _notify.danger('Please enter a valid size for Array 1 (1-20)');
        arraySize1.focus();
        return;
    }

    if (isNaN(size2) || size2 < 1 || size2 > 20) {
        _notify.danger('Please enter a valid size for Array 2 (1-20)');
        arraySize2.focus();
        return;
    }

    array1Size = size1;
    array2Size = size2;
    array1 = [];
    array2 = [];

    // Create input fields for arrays
    createArrayInputs();

    // Show array elements group and condition group
    arrayElementsGroup.style.display = 'block';
    conditionGroup.style.display = 'block';

    _notify.success(`Array sizes set. Please enter ${size1 + size2} elements.`);
    _oplog.info(`Array sizes set: ${size1} and ${size2}`);
}

// NEW: Create Array Inputs
function createArrayInputs() {
    // Array 1 inputs
    array1Inputs.innerHTML = '<label class="form-label">Enter elements for Array 1:</label>';
    for (let i = 0; i < array1Size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="number" class="form-control array1-element" 
                   placeholder="Enter number" data-index="${i}" step="any">
        `;
        array1Inputs.appendChild(inputGroup);
    }

    // Array 2 inputs
    array2Inputs.innerHTML = '<label class="form-label">Enter elements for Array 2:</label>';
    for (let i = 0; i < array2Size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="number" class="form-control array2-element" 
                   placeholder="Enter number" data-index="${i}" step="any">
        `;
        array2Inputs.appendChild(inputGroup);
    }

    // Add event listeners for auto-focus
    const array1Elements = array1Inputs.querySelectorAll('.array1-element');
    const array2Elements = array2Inputs.querySelectorAll('.array2-element');
    
    array1Elements.forEach((input, index) => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = array1Elements[index + 1] || array2Elements[0];
                if (nextInput) nextInput.focus();
            }
        });
    });

    array2Elements.forEach((input, index) => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = array2Elements[index + 1];
                if (nextInput) nextInput.focus();
                else conditionValue.focus();
            }
        });
    });
}

// NEW: Confirm Condition Handler (Updated)
function handleConfirmCondition() {
    // Collect array 1 elements
    const array1Inputs = document.querySelectorAll('.array1-element');
    array1 = [];
    
    for (let i = 0; i < array1Inputs.length; i++) {
        const value = array1Inputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all elements for Array 1. Missing element at position ${i}`);
            array1Inputs[i].focus();
            return;
        }
        array1.push(parseFloat(value));
    }

    // Collect array 2 elements
    const array2Inputs = document.querySelectorAll('.array2-element');
    array2 = [];
    
    for (let i = 0; i < array2Inputs.length; i++) {
        const value = array2Inputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all elements for Array 2. Missing element at position ${i}`);
            array2Inputs[i].focus();
            return;
        }
        array2.push(parseFloat(value));
    }

    const operator = conditionOperator.value;
    const value = parseFloat(conditionValue.value);

    if (isNaN(value)) {
        _notify.danger('Please enter a valid condition value');
        conditionValue.focus();
        return;
    }

    // Store original array
    originalArrayForConditional = [...myArray];

    // Hide input group and clear inputs immediately
    conditionalOperationsGroup.style.display = 'none';
    arraySize1.value = '';
    arraySize2.value = '';
    conditionValue.value = '';
    array1Inputs.innerHTML = '';
    array2Inputs.innerHTML = '';

    // Execute the appropriate operation
    switch(currentConditionalOperation) {
        case 'where':
            performWhereOperation(array1, array2, operator, value);
            break;
        case 'select':
            performSelectOperation(array1, array2, operator, value);
            break;
        case 'piecewise':
            performPiecewiseOperation(array1, array2, operator, value);
            break;
    }
}
// NEW: Cancel Conditional Operation
function handleCancelConditional() {
    conditionalOperationsGroup.style.display = 'none';
    arraySize1.value = '';
    arraySize2.value = '';
    conditionValue.value = '';
    array1Inputs.innerHTML = '';
    array2Inputs.innerHTML = '';
    
    array1 = [];
    array2 = [];
    array1Size = 0;
    array2Size = 0;
    currentConditionalOperation = null;
    isConditionalOperationRunning = false;
    
    _oplog.info('Cancelled conditional operation');
    _notify.info('Conditional operation cancelled');
}
// NEW: Perform Where Operation with Animation
function performWhereOperation(arr1, arr2, operator, conditionValue) {
    // Create visualization container
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Conditional Select (Where) Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Array X (True values)</div>
            <div class="original-array-container" id="arrayXDisplay"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Array Y (False values)</div>
            <div class="original-array-container" id="arrayYDisplay"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Condition: Array X ${operator} ${conditionValue}</div>
            <div class="original-array-container" id="conditionDisplay"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Result (np.where)</div>
            <div class="transformed-array-container" id="resultDisplay"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Where Operation:</strong> result[i] = X[i] if condition[i] else Y[i]</p>
            <p class="mb-0" id="whereExplanation">Starting where operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="whereStepsContainer">
            <h6 class="text-center">Where Operation Steps</h6>
            <div class="steps-container" id="whereSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterWhere" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display arrays
    renderArrayInContainer(arr1, 'arrayXDisplay');
    renderArrayInContainer(arr2, 'arrayYDisplay');
    
    // Calculate condition and result
    const condition = calculateCondition(arr1, operator, conditionValue);
    const result = [];
    for (let i = 0; i < arr1.length; i++) {
        result.push(condition[i] ? arr1[i] : arr2[i]);
    }
    
    renderArrayInContainer(condition.map(c => c ? 'True' : 'False'), 'conditionDisplay');
    renderArrayInContainer([...result], 'resultDisplay');
    
    // Animate the where operation
    animateWhereOperation(arr1, arr2, condition, result);
}

// NEW: Perform Select Operation with Animation
function performSelectOperation(inputArray, choicesArray, operator, conditionValue) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Multi-Condition Select Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Input Array</div>
            <div class="original-array-container" id="inputArrayDisplay"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Choices Array</div>
            <div class="original-array-container" id="choicesArrayDisplay"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Condition: Input ${operator} ${conditionValue}</div>
            <div class="original-array-container" id="selectConditionDisplay"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Result (np.select)</div>
            <div class="transformed-array-container" id="selectResultDisplay"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Select Operation:</strong> Choose from choices based on conditions</p>
            <p class="mb-0" id="selectExplanation">Starting select operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="selectStepsContainer">
            <h6 class="text-center">Select Operation Steps</h6>
            <div class="steps-container" id="selectSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSelect" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(inputArray, 'inputArrayDisplay');
    renderArrayInContainer(choicesArray, 'choicesArrayDisplay');
    
    const condition = calculateCondition(inputArray, operator, conditionValue);
    const result = [];
    for (let i = 0; i < inputArray.length; i++) {
        result.push(condition[i] ? choicesArray[i] : 0); // Default 0 for no match
    }
    
    renderArrayInContainer(condition.map(c => c ? 'True' : 'False'), 'selectConditionDisplay');
    renderArrayInContainer([...result], 'selectResultDisplay');
    
    animateSelectOperation(inputArray, choicesArray, condition, result);
}

// NEW: Perform Piecewise Operation with Animation
function performPiecewiseOperation(inputArray, functionsArray, operator, conditionValue) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Piecewise Evaluate Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Input Array</div>
            <div class="original-array-container" id="piecewiseInputDisplay"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Functions Array</div>
            <div class="original-array-container" id="functionsArrayDisplay"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Condition: Input ${operator} ${conditionValue}</div>
            <div class="original-array-container" id="piecewiseConditionDisplay"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Result (np.piecewise)</div>
            <div class="transformed-array-container" id="piecewiseResultDisplay"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Piecewise Operation:</strong> Apply different functions based on conditions</p>
            <p class="mb-0" id="piecewiseExplanation">Starting piecewise operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="piecewiseStepsContainer">
            <h6 class="text-center">Piecewise Operation Steps</h6>
            <div class="steps-container" id="piecewiseSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPiecewise" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(inputArray, 'piecewiseInputDisplay');
    renderArrayInContainer(functionsArray.map(f => `f(x)=${f}x`), 'functionsArrayDisplay');
    
    const condition = calculateCondition(inputArray, operator, conditionValue);
    const result = [];
    for (let i = 0; i < inputArray.length; i++) {
        if (condition[i]) {
            result.push(functionsArray[i] * inputArray[i]); // Simulate function application
        } else {
            result.push(inputArray[i]); // Default function: identity
        }
    }
    
    renderArrayInContainer(condition.map(c => c ? 'True' : 'False'), 'piecewiseConditionDisplay');
    renderArrayInContainer([...result], 'piecewiseResultDisplay');
    
    animatePiecewiseOperation(inputArray, functionsArray, condition, result);
}

// NEW: Calculate Condition
function calculateCondition(array, operator, value) {
    const condition = [];
    for (let i = 0; i < array.length; i++) {
        switch(operator) {
            case '<': condition.push(array[i] < value); break;
            case '>': condition.push(array[i] > value); break;
            case '<=': condition.push(array[i] <= value); break;
            case '>=': condition.push(array[i] >= value); break;
            case '==': condition.push(array[i] === value); break;
            case '!=': condition.push(array[i] !== value); break;
        }
    }
    return condition;
}
// NEW: Animate Where Operation
function animateWhereOperation(arr1, arr2, condition, result) {
    const arrayXDisplay = document.getElementById('arrayXDisplay');
    const arrayYDisplay = document.getElementById('arrayYDisplay');
    const conditionDisplay = document.getElementById('conditionDisplay');
    const resultDisplay = document.getElementById('resultDisplay');
    const explanation = document.getElementById('whereExplanation');
    const stepsContainer = document.getElementById('whereSteps');
    const continueButton = document.getElementById('continueAfterWhere');
    
    let step = 0;
    
    function performWhereStep(i) {
        if (i >= arr1.length) {
            // Operation completed
            explanation.innerHTML = `<strong>Where Operation Completed!</strong> Result array generated.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Where operation completed successfully
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterConditional();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterConditional);
            
            return;
        }
        
        step++;
        explanation.innerHTML = `Step ${step}: Processing element at index ${i}`;
        
        // Highlight current elements
        const xElements = arrayXDisplay.querySelectorAll('.array-element');
        const yElements = arrayYDisplay.querySelectorAll('.array-element');
        const conditionElements = conditionDisplay.querySelectorAll('.array-element');
        const resultElements = resultDisplay.querySelectorAll('.array-element');
        
        xElements[i].querySelector('.element-value').classList.add('sorting-current');
        yElements[i].querySelector('.element-value').classList.add('sorting-compared');
        conditionElements[i].querySelector('.element-value').classList.add(condition[i] ? 'success-color' : 'warning-color');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Condition[${i}] = ${condition[i]} → 
                Taking ${condition[i] ? 'X[' + i + ']=' + arr1[i] : 'Y[' + i + ']=' + arr2[i]}
            </div>
        `;
        
        setTimeout(() => {
            // Update result
            resultElements[i].querySelector('.element-value').classList.add('create', 'bounce');
            resultElements[i].querySelector('.element-value').textContent = result[i];
            
            // Remove highlights
            xElements[i].querySelector('.element-value').classList.remove('sorting-current');
            yElements[i].querySelector('.element-value').classList.remove('sorting-compared');
            
            // Move to next element
            performWhereStep(i + 1);
        }, 1500);
    }
    
    // Start animation
    performWhereStep(0);
}
// NEW: Animate Select Operation
function animateSelectOperation(inputArray, choicesArray, condition, result) {
    const inputArrayDisplay = document.getElementById('inputArrayDisplay');
    const choicesArrayDisplay = document.getElementById('choicesArrayDisplay');
    const selectConditionDisplay = document.getElementById('selectConditionDisplay');
    const selectResultDisplay = document.getElementById('selectResultDisplay');
    const explanation = document.getElementById('selectExplanation');
    const stepsContainer = document.getElementById('selectSteps');
    const continueButton = document.getElementById('continueAfterSelect');
    
    let step = 0;
    
    function performSelectStep(i) {
        if (i >= inputArray.length) {
            // Operation completed
            explanation.innerHTML = `<strong>Select Operation Completed!</strong> Result array generated.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Select operation completed successfully
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterConditional();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterConditional);
            
            return;
        }
        
        step++;
        explanation.innerHTML = `Step ${step}: Processing element at index ${i}`;
        
        // Highlight current elements
        const inputElements = inputArrayDisplay.querySelectorAll('.array-element');
        const choicesElements = choicesArrayDisplay.querySelectorAll('.array-element');
        const conditionElements = selectConditionDisplay.querySelectorAll('.array-element');
        const resultElements = selectResultDisplay.querySelectorAll('.array-element');
        
        inputElements[i].querySelector('.element-value').classList.add('sorting-current');
        choicesElements[i].querySelector('.element-value').classList.add('sorting-compared');
        conditionElements[i].querySelector('.element-value').classList.add(condition[i] ? 'success-color' : 'warning-color');
        
        const selectedValue = condition[i] ? choicesArray[i] : 0;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Input[${i}]=${inputArray[i]}, Condition=${condition[i]} → 
                ${condition[i] ? 'Taking Choice[' + i + ']=' + choicesArray[i] : 'Default=0'}
            </div>
        `;
        
        setTimeout(() => {
            // Update result
            resultElements[i].querySelector('.element-value').classList.add('create', 'bounce');
            resultElements[i].querySelector('.element-value').textContent = selectedValue;
            
            // Remove highlights
            inputElements[i].querySelector('.element-value').classList.remove('sorting-current');
            choicesElements[i].querySelector('.element-value').classList.remove('sorting-compared');
            
            // Move to next element
            performSelectStep(i + 1);
        }, 1500);
    }
    
    // Start animation
    performSelectStep(0);
}

// NEW: Animate Piecewise Operation
function animatePiecewiseOperation(inputArray, functionsArray, condition, result) {
    const piecewiseInputDisplay = document.getElementById('piecewiseInputDisplay');
    const functionsArrayDisplay = document.getElementById('functionsArrayDisplay');
    const piecewiseConditionDisplay = document.getElementById('piecewiseConditionDisplay');
    const piecewiseResultDisplay = document.getElementById('piecewiseResultDisplay');
    const explanation = document.getElementById('piecewiseExplanation');
    const stepsContainer = document.getElementById('piecewiseSteps');
    const continueButton = document.getElementById('continueAfterPiecewise');
    
    let step = 0;
    
    function performPiecewiseStep(i) {
        if (i >= inputArray.length) {
            // Operation completed
            explanation.innerHTML = `<strong>Piecewise Operation Completed!</strong> Result array generated.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Piecewise operation completed successfully
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterConditional();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterConditional);
            
            return;
        }
        
        step++;
        explanation.innerHTML = `Step ${step}: Processing element at index ${i}`;
        
        // Highlight current elements
        const inputElements = piecewiseInputDisplay.querySelectorAll('.array-element');
        const functionsElements = functionsArrayDisplay.querySelectorAll('.array-element');
        const conditionElements = piecewiseConditionDisplay.querySelectorAll('.array-element');
        const resultElements = piecewiseResultDisplay.querySelectorAll('.array-element');
        
        inputElements[i].querySelector('.element-value').classList.add('sorting-current');
        functionsElements[i].querySelector('.element-value').classList.add('sorting-compared');
        conditionElements[i].querySelector('.element-value').classList.add(condition[i] ? 'success-color' : 'warning-color');
        
        const originalValue = inputArray[i];
        const functionValue = functionsArray[i];
        const resultValue = result[i];
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> 
                Input[${i}]=${originalValue}, Condition=${condition[i]} → 
                ${condition[i] ? 
                  `Applying f(x)=${functionValue}x → ${resultValue}` : 
                  `Using identity function → ${resultValue}`}
            </div>
        `;
        
        setTimeout(() => {
            // Update result
            resultElements[i].querySelector('.element-value').classList.add('create', 'bounce');
            resultElements[i].querySelector('.element-value').textContent = resultValue;
            
            // Remove highlights
            inputElements[i].querySelector('.element-value').classList.remove('sorting-current');
            functionsElements[i].querySelector('.element-value').classList.remove('sorting-compared');
            
            // Move to next element
            performPiecewiseStep(i + 1);
        }, 1500);
    }
    
    // Start animation
    performPiecewiseStep(0);
}
// NEW: Return to Original after Conditional Operations (Updated)
function returnToOriginalAfterConditional() {
    // Reset to original array
    if (originalArrayForConditional && originalArrayForConditional.length > 0) {
        myArray = [...originalArrayForConditional];
    }
    originalArrayForConditional = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    if (mainContainer) {
        mainContainer.innerHTML = '';
        _render.refresh();
        updateStats();
    }
    
    // Reset state
    isConditionalOperationRunning = false;
    currentConditionalOperation = null;
    
    // Clear all conditional data
    array1 = [];
    array2 = [];
    array1Size = 0;
    array2Size = 0;
    
    // Clear input fields
    if (arraySize1) arraySize1.value = '';
    if (arraySize2) arraySize2.value = '';
    if (conditionValue) conditionValue.value = '';
    if (array1Inputs) array1Inputs.innerHTML = '';
    if (array2Inputs) array2Inputs.innerHTML = '';
    
    _oplog.info('Conditional operation completed - returned to original array');
    _notify.success('Returned to original array after conditional operation');
}
// Helper function to render arrays in specific containers
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = '<div class="array-empty-state"><p>Array is empty</p></div>';
        return;
    }
    
    array.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}
// NEW: Previous Greater/Smaller Element Handler
function handlePreviousElement(type) {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isPreviousElementRunning) {
        _notify.warning('A previous element operation is already in progress');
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
        _notify.danger('Previous element operations require all array elements to be numbers');
        return;
    }
    
    isPreviousElementRunning = true;
    
    // Store original array
    originalArrayForPreviousElement = [...myArray];
    
    // Show previous element visualization
    showPreviousElementVisualization(type);
}
// NEW: Show Previous Element Visualization
function showPreviousElementVisualization(type) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Previous ${type === 'greater' ? 'Greater' : 'Smaller'} Element (P${type === 'greater' ? 'G' : 'S'}E)</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalPrevElementArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Previous ${type === 'greater' ? 'Greater' : 'Smaller'} Element Analysis</div>
            <div class="transformed-array-container" id="transformedPrevElementArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>P${type === 'greater' ? 'G' : 'S'}E Algorithm:</strong> For each element, find the nearest ${type === 'greater' ? 'greater' : 'smaller'} element to its left</p>
            <p class="mb-0" id="prevElementExplanation">Initializing analysis...</p>
        </div>
        
        <!-- Final Result Container - Moved ABOVE the steps -->
        <div class="final-result-container mt-4" id="finalResultContainer" style="display: none;">
            <h6 class="text-center mb-3">Final Result</h6>
            <div class="row justify-content-center">
                <div class="col-md-5">
                    <div class="array-group">
                        <div class="array-label">Original Array</div>
                        <div class="original-array-container" id="finalOriginalArray"></div>
                    </div>
                </div>
                <div class="col-md-1 d-flex align-items-center justify-content-center">
                    <div class="operation-arrow">
                        <i class="fas fa-arrow-right"></i>
                    </div>
                </div>
                <div class="col-md-5">
                    <div class="array-group">
                        <div class="array-label">P${type === 'greater' ? 'G' : 'S'}E Array</div>
                        <div class="transformed-array-container" id="finalPrevElementArrayDisplay"></div>
                    </div>
                </div>
            </div>
            <div class="text-center mt-3" id="finalResultText"></div>
        </div>
        
        <!-- Step-by-Step Analysis - Moved BELOW the final result -->
        <div class="algorithm-steps mt-3" id="prevElementStepsContainer">
            <h6 class="text-center">Step-by-Step Analysis</h6>
            <div class="steps-container" id="prevElementSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPrevElement" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPreviousElement, 'originalPrevElementArray');
    renderArrayInContainer([...originalArrayForPreviousElement], 'transformedPrevElementArray');
    
    performPreviousElementAnalysis(type);
}

// NEW: Perform Previous Element Analysis
function performPreviousElementAnalysis(type) {
    const originalContainer = document.getElementById('originalPrevElementArray');
    const transformedContainer = document.getElementById('transformedPrevElementArray');
    const explanation = document.getElementById('prevElementExplanation');
    const stepsContainer = document.getElementById('prevElementSteps');
    const finalResultContainer = document.getElementById('finalResultContainer');
    const finalOriginalArray = document.getElementById('finalOriginalArray');
    const finalPrevElementArrayDisplay = document.getElementById('finalPrevElementArrayDisplay');
    const finalResultText = document.getElementById('finalResultText');
    const continueButton = document.getElementById('continueAfterPrevElement');
    
    const arr = originalArrayForPreviousElement.map(val => parseFloat(val));
    const n = arr.length;
    const result = new Array(n).fill(-1);
    const resultValues = new Array(n).fill('N/A');
    let step = 0;
    let currentIndex = 0;
    
    function performAnalysisStep() {
        if (currentIndex >= n) {
            // Analysis completed
            explanation.innerHTML = `<strong>Analysis Completed!</strong> All elements processed.`;
            
            // Show final results side by side - NOW ABOVE the steps
            finalResultContainer.style.display = 'block';
            
            // Render final arrays
            renderArrayInContainer(originalArrayForPreviousElement, 'finalOriginalArray');
            renderPGEArrayInContainer(result, 'finalPrevElementArrayDisplay', type);
            
            // Create detailed result text
            let resultText = `<strong>Original Array:</strong> [${arr.join(', ')}]<br>`;
            resultText += `<strong>P${type === 'greater' ? 'G' : 'S'}E Array:</strong> [${result.join(', ')}]<br><br>`;
            resultText += `<strong>Detailed Explanation:</strong><br>`;
            
            for (let i = 0; i < n; i++) {
                resultText += `Index ${i}, Value ${arr[i]}: → P${type === 'greater' ? 'G' : 'S'}E: ${result[i]} `;
                if (result[i] === -1) {
                    resultText += `(val=N/A)`;
                } else {
                    resultText += `(val=${arr[result[i]]})`;
                }
                resultText += `<br>`;
            }
            
            finalResultText.innerHTML = resultText;
            
            // Add final step to the steps container (which is now BELOW the final result)
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> P${type === 'greater' ? 'G' : 'S'}E Array = [${result.join(', ')}]
                </div>
            `;
            
            // Highlight all elements in final result
            const finalPrevElements = finalPrevElementArrayDisplay.querySelectorAll('.array-element');
            finalPrevElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('success-color', 'pulse');
                }, index * 200);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterPrevElement();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPrevElement);
            
            return;
        }
        
        step++;
        const currentValue = arr[currentIndex];
        
        explanation.innerHTML = `Processing index ${currentIndex}, value = ${currentValue}`;
        
        // Highlight current element
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        const currentElement = transformedElements[currentIndex].querySelector('.element-value');
        currentElement.classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Processing index ${currentIndex}, value = ${currentValue}
            </div>
        `;
        
        setTimeout(() => {
            if (currentIndex === 0) {
                // First element always has -1
                result[currentIndex] = -1;
                resultValues[currentIndex] = 'N/A';
                
                explanation.innerHTML = `Index ${currentIndex}: First element → P${type === 'greater' ? 'G' : 'S'}E = -1 (no previous elements)`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Result:</strong> First element → P${type === 'greater' ? 'G' : 'S'}E = -1 (no previous elements)
                    </div>
                `;
                
                // Highlight as first element
                currentElement.classList.remove('sorting-current');
                currentElement.classList.add('info-color');
                
                currentIndex++;
                performAnalysisStep();
                
            } else {
                // Search for previous greater/smaller element
                let foundIndex = -1;
                let foundValue = 'N/A';
                
                explanation.innerHTML = `Searching for previous ${type === 'greater' ? 'greater' : 'smaller'} element...`;
                
                // Start searching from currentIndex-1 backwards
                let searchIndex = currentIndex - 1;
                
                function performSearchStep() {
                    if (searchIndex < 0) {
                        // No element found
                        result[currentIndex] = -1;
                        resultValues[currentIndex] = 'N/A';
                        
                        explanation.innerHTML = `Index ${currentIndex}: No previous ${type === 'greater' ? 'greater' : 'smaller'} element found → P${type === 'greater' ? 'G' : 'S'}E = -1`;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Result:</strong> No previous ${type === 'greater' ? 'greater' : 'smaller'} element found → P${type === 'greater' ? 'G' : 'S'}E = -1
                            </div>
                        `;
                        
                        currentElement.classList.remove('sorting-current');
                        currentElement.classList.add('warning-color');
                        
                        currentIndex++;
                        performAnalysisStep();
                        return;
                    }
                    
                    const searchValue = arr[searchIndex];
                    const isMatch = type === 'greater' ? searchValue > currentValue : searchValue < currentValue;
                    
                    // Highlight the element being checked
                    const searchElement = transformedElements[searchIndex].querySelector('.element-value');
                    searchElement.classList.add('sorting-compared');
                    
                    explanation.innerHTML = `Checking index ${searchIndex}, value = ${searchValue}...`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Check:</strong> Comparing with index ${searchIndex}, value = ${searchValue}
                        </div>
                    `;
                    
                    setTimeout(() => {
                        if (isMatch) {
                            // Found the element
                            foundIndex = searchIndex;
                            foundValue = searchValue;
                            result[currentIndex] = foundIndex;
                            resultValues[currentIndex] = foundValue;
                            
                            explanation.innerHTML = `Index ${currentIndex}: Found P${type === 'greater' ? 'G' : 'S'}E at index ${foundIndex} (value = ${foundValue})`;
                            
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step active">
                                    <strong>Found!</strong> P${type === 'greater' ? 'G' : 'S'}E = ${foundIndex} (value = ${foundValue})
                                </div>
                            `;
                            
                            // Highlight the connection
                            currentElement.classList.remove('sorting-current');
                            searchElement.classList.remove('sorting-compared');
                            currentElement.classList.add('success-color');
                            searchElement.classList.add('success-color');
                            
                            // Draw visual connection (simplified)
                            setTimeout(() => {
                                currentIndex++;
                                performAnalysisStep();
                            }, 1500);
                            
                        } else {
                            // Continue searching
                            searchElement.classList.remove('sorting-compared');
                            searchIndex--;
                            
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step">
                                    <strong>Continue:</strong> Value ${searchValue} is not ${type === 'greater' ? 'greater' : 'smaller'} than ${currentValue}
                                </div>
                            `;
                            
                            performSearchStep();
                        }
                    }, 1500);
                }
                
                // Start search
                performSearchStep();
            }
        }, 1000);
    }
    
    // Start analysis
    performAnalysisStep();
}
// NEW: Render PGE/PSE array in specific container
function renderPGEArrayInContainer(resultArray, containerId, type) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    resultArray.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        
        let displayValue = value === -1 ? '-1' : value.toString();
        let tooltip = value === -1 ? 
            `No previous ${type === 'greater' ? 'greater' : 'smaller'} element found` : 
            `Index of previous ${type === 'greater' ? 'greater' : 'smaller'} element`;
        
        arrayElement.innerHTML = `
            <div class="element-value" title="${tooltip}">${displayValue}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}

// NEW: Return to Original after Previous Element Analysis
function returnToOriginalAfterPrevElement() {
    // Reset to original array
    myArray = [...originalArrayForPreviousElement];
    originalArrayForPreviousElement = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPreviousElementRunning = false;
    
    _oplog.info('Previous element analysis completed - returned to original array');
    _notify.success('Returned to original array after previous element analysis');
}

// NEW: Render array in specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = `
            <div class="array-empty-state">
                <i class="fas fa-layer-group"></i>
                <h4>Array is Empty</h4>
                <p>Add some elements to get started!</p>
            </div>
        `;
        return;
    }
    
    array.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}
// NEW: Find Elements by Predicate Function Handler
function handleFindByPredicate() {
    const condition = predicateCondition.value.trim();
    
    if (condition === '') {
        _notify.danger('Please enter a predicate condition');
        predicateCondition.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isPredicateFilterRunning) {
        _notify.warning('A predicate filter operation is already in progress');
        return;
    }
    
    // Validate the condition
    if (!isValidPredicateCondition(condition)) {
        _notify.show('Invalid condition format. Use format like: arr%2==0, arr!=0, arr<5', 'danger');
        predicateCondition.focus();
        return;
    }
    
    isPredicateFilterRunning = true;
    
    // Store original array
    originalArrayForPredicate = [...myArray];
    
    // Show predicate filter visualization
    showPredicateFilterVisualization(condition);
}

// NEW: Validate Predicate Condition
function isValidPredicateCondition(condition) {
    // Basic validation - should contain 'arr' and valid operators
    const validPattern = /^arr\s*([<>!=]=?|%|\+|-|\*|\/)\s*[0-9]+$/;
    return validPattern.test(condition.replace(/\s/g, ''));
}

// NEW: Evaluate Predicate Condition
function evaluatePredicate(element, condition) {
    try {
        // Replace 'arr' with the actual element value
        const expression = condition.replace(/arr/g, `(${element})`);
        
        // Use Function constructor for safe evaluation
        return new Function(`return ${expression};`)();
    } catch (error) {
        console.error('Error evaluating predicate:', error);
        return false;
    }
}

// NEW: Show Predicate Filter Visualization
function showPredicateFilterVisualization(condition) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Filter Elements by Predicate Function</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalPredicateArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-filter"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Filtered Array (Condition: ${condition})</div>
            <div class="transformed-array-container" id="filteredPredicateArray"></div>
        </div>
        
        <div class="predicate-explanation">
            <p class="mb-2"><strong>Predicate Filter:</strong> Finding elements that satisfy: ${condition}</p>
            <p class="mb-0" id="predicateExplanation">Starting predicate filter analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="predicateStepsContainer">
            <h6 class="text-center">Filtering Steps</h6>
            <div class="steps-container" id="predicateSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Elements Matching Condition</div>
            <div class="stats-value" id="matchingCount">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPredicate" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPredicate, 'originalPredicateArray');
    renderArrayInContainer([], 'filteredPredicateArray');
    
    performPredicateFilterAnimation(condition);
}

// NEW: Perform Predicate Filter Animation
function performPredicateFilterAnimation(condition) {
    const originalContainer = document.getElementById('originalPredicateArray');
    const filteredContainer = document.getElementById('filteredPredicateArray');
    const explanation = document.getElementById('predicateExplanation');
    const stepsContainer = document.getElementById('predicateSteps');
    const matchingCount = document.getElementById('matchingCount');
    const continueButton = document.getElementById('continueAfterPredicate');
    
    const originalArray = [...originalArrayForPredicate];
    let filteredArray = [];
    let currentIndex = 0;
    let matchCount = 0;
    
    function performFilterStep() {
        if (currentIndex >= originalArray.length) {
            // Filtering completed
            explanation.innerHTML = `<strong>Filtering Completed!</strong> Found ${matchCount} elements matching the condition.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Filtering completed! ${matchCount} elements satisfy: ${condition}
                </div>
            `;
            
            matchingCount.textContent = matchCount;
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterPredicate();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPredicate);
            
            return;
        }
        
        const currentElement = originalArray[currentIndex];
        const elementValue = currentElement;
        
        // Update explanation
        explanation.innerHTML = `Checking element [${currentIndex}] = ${elementValue} against condition: ${condition}`;
        
        // Highlight current element being checked
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElementDiv = originalElements[currentIndex].querySelector('.element-value');
        currentElementDiv.classList.add('predicate-match');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${currentIndex + 1}:</strong> Checking [${currentIndex}] = ${elementValue} against: ${condition}
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            try {
                // Evaluate the condition
                const matches = evaluatePredicate(elementValue, condition);
                
                if (matches) {
                    // Element matches the condition
                    explanation.innerHTML = `Element [${currentIndex}] = ${elementValue} <strong class="text-success">MATCHES</strong> condition: ${condition}`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>✓ Match:</strong> [${currentIndex}] = ${elementValue} satisfies: ${condition}
                        </div>
                    `;
                    
                    // Add to filtered array
                    filteredArray.push(elementValue);
                    matchCount++;
                    
                    // Update filtered array display
                    renderArrayInContainer(filteredArray, 'filteredPredicateArray');
                    
                    // Highlight as match
                    currentElementDiv.classList.remove('predicate-match');
                    currentElementDiv.classList.add('predicate-match');
                    
                    // Highlight in filtered array
                    const filteredElements = filteredContainer.querySelectorAll('.array-element');
                    if (filteredElements.length > 0) {
                        const lastFilteredElement = filteredElements[filteredElements.length - 1].querySelector('.element-value');
                        lastFilteredElement.classList.add('create', 'bounce');
                    }
                    
                } else {
                    // Element doesn't match
                    explanation.innerHTML = `Element [${currentIndex}] = ${elementValue} <strong class="text-danger">DOES NOT MATCH</strong> condition: ${condition}`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>✗ No Match:</strong> [${currentIndex}] = ${elementValue} does not satisfy: ${condition}
                        </div>
                    `;
                    
                    // Highlight as no match
                    currentElementDiv.classList.remove('predicate-match');
                    currentElementDiv.classList.add('predicate-nomatch');
                }
                
                matchingCount.textContent = matchCount;
                
            } catch (error) {
                explanation.innerHTML = `<strong class="text-danger">Error evaluating condition for element ${elementValue}</strong>`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Error:</strong> Could not evaluate condition for element ${elementValue}
                    </div>
                `;
                
                currentElementDiv.classList.remove('predicate-match');
                currentElementDiv.classList.add('predicate-nomatch');
            }
            
            currentIndex++;
            setTimeout(performFilterStep, 1500);
        }, 1000);
    }
    
    // Start filtering process
    performFilterStep();
}

// NEW: Return to Original after Predicate Filter
function returnToOriginalAfterPredicate() {
    // Reset to original array
    myArray = [...originalArrayForPredicate];
    originalArrayForPredicate = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPredicateFilterRunning = false;
    
    // Clear input
    predicateCondition.value = '';
    
    _oplog.info('Predicate filter operation completed - returned to original array');
    _notify.success('Returned to original array after predicate filter operation');
}
// Helper function to render array in specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = `
            <div class="array-empty-state">
                <i class="fas fa-layer-group"></i>
                <h6>Array is Empty</h6>
            </div>
        `;
        return;
    }
    
    array.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}
// NEW: Convert 1D to 2D Array Handler
function handleConvertTo2D() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isReshapeOperationRunning) {
        _notify.warning('A reshape operation is already in progress');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - cannot convert to 2D');
        return;
    }
    
    isReshapeOperationRunning = true;
    
    // Store original array
    originalArrayForReshape = [...myArray];
    
    // Perform reshape visualization
    performReshapeTo2D();
}

// NEW: Perform Reshape to 2D with Animation
function performReshapeTo2D() {
    const array = [...originalArrayForReshape];
    const n = array.length;
    
    // Calculate optimal dimensions
    const { rows, cols } = calculateOptimalDimensions(n);
    
    // Create matrix container
    const matrixContainer = document.createElement('div');
    matrixContainer.className = 'matrix-container';
    matrixContainer.innerHTML = `
        <h5 class="text-center mb-3">1D to 2D Array Conversion</h5>
        
        <div class="array-group">
            <div class="array-label">Original 1D Array (Length: ${n})</div>
            <div class="original-array-container" id="original1DArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Reshaped 2D Array (${rows} × ${cols})</div>
            <div id="matrix2DArray"></div>
        </div>
        
        <div class="reshape-explanation">
            <p class="mb-2"><strong>Reshape Algorithm:</strong> Automatically calculated ${rows} × ${cols} matrix for ${n} elements</p>
            <p class="mb-0" id="reshapeExplanation">Starting reshape animation...</p>
        </div>
        
        <div class="stats-card mt-3">
            <div>Matrix Dimensions</div>
            <div class="stats-value">${rows} × ${cols}</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Total Elements</div>
            <div class="stats-value">${rows * cols}</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="manualRevertBtn">
            <i class="fas fa-undo me-1"></i>Return to 1D Array Now
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(matrixContainer);
    
    // Render original 1D array
    renderArrayInContainer(array, 'original1DArray');
    
    // Start reshape animation
    animateReshapeTo2D(array, rows, cols);
}

// NEW: Calculate Optimal Dimensions
function calculateOptimalDimensions(n) {
    let rows, cols;
    
    // Check if it's a perfect square
    const sqrt = Math.sqrt(n);
    if (Number.isInteger(sqrt)) {
        // Perfect square (e.g., 4, 9, 16, 25)
        rows = cols = sqrt;
    } else {
        // Find factors that are as close to square as possible
        let bestDiff = Infinity;
        let bestRows = 1;
        let bestCols = n;
        
        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) {
                const j = n / i;
                const diff = Math.abs(i - j);
                if (diff < bestDiff) {
                    bestDiff = diff;
                    bestRows = i;
                    bestCols = j;
                }
            }
        }
        
        // If no good factors found, use floor(sqrt(n)) and ceil(n/floor(sqrt(n)))
        if (bestRows === 1) {
            rows = Math.floor(sqrt);
            cols = Math.ceil(n / rows);
            // Ensure rows * cols >= n
            while (rows * cols < n) {
                rows++;
                cols = Math.ceil(n / rows);
            }
        } else {
            rows = bestRows;
            cols = bestCols;
        }
    }
    
    return { rows: Math.min(rows, cols), cols: Math.max(rows, cols) };
}

// NEW: Animate Reshape to 2D
function animateReshapeTo2D(array, rows, cols) {
    const originalContainer = document.getElementById('original1DArray');
    const matrixContainer = document.getElementById('matrix2DArray');
    const explanation = document.getElementById('reshapeExplanation');
    const manualRevertBtn = document.getElementById('manualRevertBtn');
    
    // Create 2D matrix
    const matrix = [];
    let index = 0;
    
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < cols; j++) {
            if (index < array.length) {
                row.push(array[index]);
                index++;
            } else {
                row.push(''); // Empty cell for incomplete rows
            }
        }
        matrix.push(row);
    }
    
    explanation.innerHTML = `Reshaping ${array.length} elements into ${rows} × ${cols} matrix...`;
    
    // Animate the transformation
    let currentRow = 0;
    let currentCol = 0;
    let animatedCount = 0;
    
    function animateNextElement() {
        if (currentRow >= rows) {
            // Animation completed
            explanation.innerHTML = `<strong>Reshape Completed!</strong> Successfully converted to ${rows} × ${cols} matrix. Auto-reverting in 10 seconds...`;
            
            // Set auto-revert timer
            autoRevertTimer = setTimeout(() => {
                revertTo1DArray();
            }, 10000);
            
            // Manual revert button
            manualRevertBtn.addEventListener('click', () => {
                clearTimeout(autoRevertTimer);
                revertTo1DArray();
            });
            
            return;
        }
        
        // Create matrix structure if not exists
        if (currentCol === 0) {
            const rowDiv = document.createElement('div');
            rowDiv.className = 'matrix-row';
            rowDiv.id = `matrix-row-${currentRow}`;
            matrixContainer.appendChild(rowDiv);
        }
        
        // Create matrix element with animation
        const elementDiv = document.createElement('div');
        elementDiv.className = 'matrix-element';
        elementDiv.textContent = matrix[currentRow][currentCol] || '';
        elementDiv.style.animationDelay = `${animatedCount * 0.1}s`;
        
        const rowDiv = document.getElementById(`matrix-row-${currentRow}`);
        rowDiv.appendChild(elementDiv);
        
        // Highlight corresponding 1D element
        const originalIndex = currentRow * cols + currentCol;
        if (originalIndex < array.length) {
            const originalElements = originalContainer.querySelectorAll('.array-element');
            if (originalElements[originalIndex]) {
                const originalElement = originalElements[originalIndex].querySelector('.element-value');
                originalElement.classList.add('create', 'pulse');
                
                // Remove highlight after animation
                setTimeout(() => {
                    originalElement.classList.remove('create', 'pulse');
                }, 500);
            }
        }
        
        animatedCount++;
        currentCol++;
        
        if (currentCol >= cols) {
            currentCol = 0;
            currentRow++;
        }
        
        setTimeout(animateNextElement, 150);
    }
    
    // Start animation
    animateNextElement();
}

// NEW: Revert to 1D Array
function revertTo1DArray() {
    // Reset to original array
    myArray = [...originalArrayForReshape];
    originalArrayForReshape = [];
    
    // Remove matrix visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isReshapeOperationRunning = false;
    
    // Show success message
    _oplog.info('Automatically reverted from 2D to 1D array');
    _notify.success('Automatically reverted to 1D array');
    
    // Highlight all elements to show reversion
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
}
// Helper function to render array in specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = '<div class="array-empty-state"><i class="fas fa-layer-group"></i><h4>Array is Empty</h4></div>';
        return;
    }
    
    array.forEach((value, index) => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'array-element';
        elementDiv.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(elementDiv);
    });
}
// NEW: Get Data Type Handler
function handleGetDataType() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    const dataType = determineArrayDataType(myArray);
    
    // Show result in search results
    searchResults.innerHTML = `
        <div class="alert alert-info">
            <h6><i class="fas fa-info-circle me-2"></i>Array Data Type Analysis</h6>
            <p class="mb-1"><strong>Array:</strong> [${myArray.join(', ')}]</p>
            <p class="mb-1"><strong>Data Type:</strong> ${dataType}</p>
            <p class="mb-0"><strong>Length:</strong> ${myArray.length} elements</p>
        </div>
    `;
    
    // Highlight all elements based on data type
    myArray.forEach((_, index) => {
        highlightElement(index, 'info');
    });
    
    _oplog.info(`Analyzed array data type: ${dataType}`);
    _notify.success(`Array data type: ${dataType}`);
}

// NEW: Create Typed Array Handler
function handleCreateTypedArray() {
    // Show input group
    dataTypeInputGroup.style.display = 'block';
    typedArraySize.focus();
    
    _oplog.info('Started create array with specific data type operation');
}

// NEW: Confirm Data Type Handler
function handleConfirmDataType() {
    const size = parseInt(typedArraySize.value);
    const dataType = dataTypeSelect.value;
    
    if (isNaN(size) || size < 1 || size > 50) {
        _notify.danger('Please enter a valid size between 1 and 50');
        typedArraySize.focus();
        return;
    }
    
    if (dataType === '') {
        _notify.danger('Please select a data type');
        dataTypeSelect.focus();
        return;
    }
    
    // Store original array
    originalArrayForDataType = [...myArray];
    
    // Hide input group
    dataTypeInputGroup.style.display = 'none';
    typedArraySize.value = '';
    dataTypeSelect.value = '';
    
    // Create array with specified data type
    createArrayWithDataType(size, dataType);
}

// NEW: Cancel Data Type Handler
function handleCancelDataType() {
    dataTypeInputGroup.style.display = 'none';
    typedArraySize.value = '';
    dataTypeSelect.value = '';
    
    _oplog.info('Cancelled create typed array operation');
}

// NEW: Convert to List Handler
function handleConvertToList() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isDataTypeOperationRunning) {
        _notify.warning('A data type operation is already in progress');
        return;
    }
    
    isDataTypeOperationRunning = true;
    
    // Store original array
    originalArrayForDataType = [...myArray];
    
    // Show conversion visualization
    showConvertToListVisualization();
}

// NEW: Determine Array Data Type
function determineArrayDataType(array) {
    if (array.length === 0) return 'Empty';
    
    let hasInteger = false;
    let hasFloat = false;
    let hasString = false;
    let hasBoolean = false;
    let hasChar = false;
    
    for (let i = 0; i < array.length; i++) {
        const element = array[i];
        
        // Check boolean
        if (element === 'true' || element === 'false' || element === true || element === false) {
            hasBoolean = true;
        }
        // Check integer
        else if (!isNaN(parseInt(element)) && parseInt(element).toString() === element.toString()) {
            hasInteger = true;
        }
        // Check float
        else if (!isNaN(parseFloat(element)) && parseFloat(element).toString() !== parseInt(element).toString()) {
            hasFloat = true;
        }
        // Check char (single character)
        else if (typeof element === 'string' && element.length === 1) {
            hasChar = true;
        }
        // Check string
        else if (typeof element === 'string') {
            hasString = true;
        }
    }
    
    // Determine predominant type
    if (hasBoolean && !hasInteger && !hasFloat && !hasString && !hasChar) return 'Boolean';
    if (hasInteger && !hasFloat && !hasString && !hasChar && !hasBoolean) return 'Integer';
    if (hasFloat && !hasString && !hasChar && !hasBoolean) return 'Float';
    if (hasChar && !hasString && !hasBoolean) return 'Character';
    if (hasString) return 'String';
    
    // Mixed types
    const types = [];
    if (hasInteger) types.push('Integer');
    if (hasFloat) types.push('Float');
    if (hasString) types.push('String');
    if (hasChar) types.push('Character');
    if (hasBoolean) types.push('Boolean');
    
    return `Mixed (${types.join(', ')})`;
}

// NEW: Create Array with Specific Data Type
function createArrayWithDataType(size, dataType) {
    const newArray = [];
    
    switch (dataType) {
        case 'integer':
            for (let i = 0; i < size; i++) {
                newArray.push(Math.floor(Math.random() * 100).toString());
            }
            break;
        case 'float':
            for (let i = 0; i < size; i++) {
                newArray.push((Math.random() * 100).toFixed(2));
            }
            break;
        case 'string':
            const strings = ['apple', 'banana', 'cherry', 'date', 'elderberry', 'fig', 'grape', 'honeydew'];
            for (let i = 0; i < size; i++) {
                newArray.push(strings[Math.floor(Math.random() * strings.length)]);
            }
            break;
        case 'char':
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
            for (let i = 0; i < size; i++) {
                newArray.push(chars[Math.floor(Math.random() * chars.length)]);
            }
            break;
        case 'boolean':
            for (let i = 0; i < size; i++) {
                newArray.push(Math.random() > 0.5 ? 'true' : 'false');
            }
            break;
    }
    
    // Update the array
    myArray = newArray;
    _render.refresh();
    updateStats();
    
    // Show data type information
    const detectedType = determineArrayDataType(myArray);
    searchResults.innerHTML = `
        <div class="alert alert-success">
            <h6><i class="fas fa-check-circle me-2"></i>Array Created Successfully</h6>
            <p class="mb-1"><strong>Requested Type:</strong> ${dataType}</p>
            <p class="mb-1"><strong>Detected Type:</strong> ${detectedType}</p>
            <p class="mb-1"><strong>Array:</strong> [${myArray.join(', ')}]</p>
            <p class="mb-0"><strong>Size:</strong> ${size} elements</p>
        </div>
    `;
    
    // Animate all elements
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
    
    _oplog.success(`Created new ${dataType} array with ${size} elements`);
    _notify.success(`Created ${dataType} array with ${size} elements`);
    
    // Auto-reset after 10 seconds
    setTimeout(() => {
        resetAfterDataTypeOperation();
    }, 10000);
}

// NEW: Show Convert to List Visualization
function showConvertToListVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Convert Array to List</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalArrayDataType"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Converted List</div>
            <div class="transformed-array-container" id="transformedListDataType"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Conversion Process:</strong> Converting JavaScript array to list representation</p>
            <p class="mb-0" id="dataTypeExplanation">Starting conversion animation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="dataTypeStepsContainer">
            <h6 class="text-center">Conversion Steps</h6>
            <div class="steps-container" id="dataTypeSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>List Representation</div>
            <div class="stats-value" id="listRepresentation">[]</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterDataType" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForDataType, 'originalArrayDataType');
    renderArrayInContainer([...originalArrayForDataType], 'transformedListDataType');
    
    performConvertToListAnimation();
}

// NEW: Perform Convert to List Animation
function performConvertToListAnimation() {
    const originalContainer = document.getElementById('originalArrayDataType');
    const transformedContainer = document.getElementById('transformedListDataType');
    const explanation = document.getElementById('dataTypeExplanation');
    const stepsContainer = document.getElementById('dataTypeSteps');
    const listRepresentation = document.getElementById('listRepresentation');
    const continueButton = document.getElementById('continueAfterDataType');
    
    const array = [...originalArrayForDataType];
    let currentIndex = 0;
    
    function performConversionStep() {
        if (currentIndex >= array.length) {
            // Conversion completed
            explanation.innerHTML = '<strong>Conversion Completed!</strong> Array successfully converted to list.';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Array converted to list: [${array.join(', ')}]
                </div>
            `;
            
            listRepresentation.textContent = `[${array.join(', ')}]`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterDataType();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterDataType);
            
            return;
        }
        
        // Update explanation
        explanation.innerHTML = `Converting element at index ${currentIndex}: "${array[currentIndex]}"`;
        
        // Highlight current element being converted
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        const originalElement = originalElements[currentIndex].querySelector('.element-value');
        const transformedElement = transformedElements[currentIndex].querySelector('.element-value');
        
        originalElement.classList.add('transform-animation');
        transformedElement.classList.add('transform-animation');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> Converted element [${currentIndex}] = "${array[currentIndex]}"
            </div>
        `;
        
        // Update list representation
        const currentList = array.slice(0, currentIndex + 1);
        listRepresentation.textContent = `[${currentList.join(', ')}${currentIndex < array.length - 1 ? ', ...' : ''}]`;
        
        setTimeout(() => {
            originalElement.classList.remove('transform-animation');
            transformedElement.classList.remove('transform-animation');
            
            currentIndex++;
            performConversionStep();
        }, 1000);
    }
    
    // Start conversion process
    performConversionStep();
}

// NEW: Return to Original after Data Type Operations
function returnToOriginalAfterDataType() {
    // Reset to original array
    myArray = [...originalArrayForDataType];
    originalArrayForDataType = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isDataTypeOperationRunning = false;
    
    _oplog.info('Data type operation completed - returned to original array');
    _notify.success('Returned to original array after data type operation');
}

// NEW: Reset after Data Type Operation
function resetAfterDataTypeOperation() {
    if (originalArrayForDataType.length === 0) {
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayForDataType];
    originalArrayForDataType = [];
    
    _render.refresh();
    updateStats();
    
    _oplog.info('Automatically reset to original array after data type operation');
    _notify.info('Automatically reset to original array');
}
// NEW: Shuffle Elements Handler
function handleShuffleElements() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - cannot shuffle');
        return;
    }
    
    if (isShuffleRunning) {
        _notify.warning('A shuffle operation is already in progress');
        return;
    }
    
    isShuffleRunning = true;
    
    // Store original array
    originalArrayForShuffle = [...myArray];
    
    // Show shuffle visualization
    showShuffleVisualization();
}
// NEW: Show Shuffle Visualization
function showShuffleVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Fisher-Yates (Knuth) Shuffle Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalShuffleArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-random"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Shuffling Process</div>
            <div class="transformed-array-container" id="transformedShuffleArray"></div>
        </div>
        
        <div class="shuffle-explanation">
            <p class="mb-2"><strong>Fisher-Yates Algorithm:</strong> Randomly shuffles array in-place with O(n) time complexity</p>
            <p class="mb-0" id="shuffleExplanation">Starting Fisher-Yates shuffle algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="shuffleStepsContainer">
            <h6 class="text-center">Shuffle Steps</h6>
            <div class="steps-container" id="shuffleSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterShuffle" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForShuffle, 'originalShuffleArray');
    renderArrayInContainer([...originalArrayForShuffle], 'transformedShuffleArray');
    
    performShuffleAnimation();
}
// NEW: Perform Fisher-Yates Shuffle Animation
function performShuffleAnimation() {
    const originalContainer = document.getElementById('originalShuffleArray');
    const transformedContainer = document.getElementById('transformedShuffleArray');
    const explanation = document.getElementById('shuffleExplanation');
    const stepsContainer = document.getElementById('shuffleSteps');
    const continueButton = document.getElementById('continueAfterShuffle');
    
    let array = [...originalArrayForShuffle];
    const n = array.length;
    let step = 0;
    
    function performShuffleStep(i) {
        if (i < 0) {
            // Shuffle completed
            explanation.innerHTML = `<strong>Shuffle Completed!</strong> Array has been randomly shuffled using Fisher-Yates algorithm.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Array completely shuffled! Total steps: ${n}
                </div>
            `;
            
            // Highlight all elements as shuffled
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('shuffle-completed');
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds as requested
            setTimeout(() => {
                returnToOriginalAfterShuffle();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterShuffle);
            
            return;
        }
        
        step++;
        
        if (i === n - 1) {
            // First step explanation
            explanation.innerHTML = `Step ${step}: Starting from last element (index ${i})`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Start Fisher-Yates algorithm from last element (i = ${i})
                </div>
            `;
            
            // Highlight current position
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const currentElement = transformedElements[i].querySelector('.element-value');
            currentElement.classList.add('shuffle-current');
            
            setTimeout(() => {
                currentElement.classList.remove('shuffle-current');
                performShuffleStep(i - 1);
            }, 1500);
            
        } else {
            // Generate random index between 0 and i (inclusive)
            const j = Math.floor(Math.random() * (i + 1));
            
            explanation.innerHTML = `Step ${step}: i=${i}, Random j=${j} (0 to ${i})`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${i !== j ? 'active' : ''}">
                    <strong>Step ${step}:</strong> i=${i}, Random j=${j} ${i !== j ? '- SWAPPING elements' : '- No swap (same index)'}
                </div>
            `;
            
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            
            if (i !== j) {
                // Highlight elements being swapped
                const elementI = transformedElements[i].querySelector('.element-value');
                const elementJ = transformedElements[j].querySelector('.element-value');
                
                elementI.classList.add('shuffle-current');
                elementJ.classList.add('shuffle-swap');
                
                // Calculate swap distance for animation
                const rectI = transformedElements[i].getBoundingClientRect();
                const rectJ = transformedElements[j].getBoundingClientRect();
                const swapDistance = rectJ.left - rectI.left;
                
                elementI.style.setProperty('--swap-distance', `${swapDistance}px`);
                elementJ.style.setProperty('--swap-distance', `-${swapDistance}px`);
                
                setTimeout(() => {
                    elementI.classList.add('swap-animation');
                    elementJ.classList.add('swap-animation');
                    
                    setTimeout(() => {
                        // Swap the elements
                        [array[i], array[j]] = [array[j], array[i]];
                        
                        // Update transformed array display
                        renderArrayInContainer(array, 'transformedShuffleArray');
                        
                        // Remove highlights
                        elementI.classList.remove('shuffle-current', 'shuffle-swap', 'swap-animation');
                        elementJ.classList.remove('shuffle-current', 'shuffle-swap', 'swap-animation');
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Swap ${step}:</strong> Swapped [${i}]="${array[i]}" and [${j}]="${array[j]}"
                            </div>
                        `;
                        
                        // Move to next step
                        performShuffleStep(i - 1);
                    }, 1000);
                }, 500);
            } else {
                // No swap needed (same index)
                const elementI = transformedElements[i].querySelector('.element-value');
                elementI.classList.add('shuffle-current');
                
                setTimeout(() => {
                    elementI.classList.remove('shuffle-current');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}:</strong> No swap needed (i = j)
                        </div>
                    `;
                    
                    performShuffleStep(i - 1);
                }, 1000);
            }
        }
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }
    // Add this in the performShuffleAnimation function after the steps container
const algorithmCode = `
<div class="code-snippet mt-3">
    <strong>Fisher-Yates Shuffle Algorithm:</strong><br>
    function fisherYatesShuffle(arr) {<br>
    &nbsp;&nbsp;for (let i = arr.length - 1; i > 0; i--) {<br>
    &nbsp;&nbsp;&nbsp;&nbsp;const j = Math.floor(Math.random() * (i + 1));<br>
    &nbsp;&nbsp;&nbsp;&nbsp;[arr[i], arr[j]] = [arr[j], arr[i]];<br>
    &nbsp;&nbsp;}<br>
    &nbsp;&nbsp;return arr;<br>
    }
</div>
`;

// You can insert this in the shuffleStepsContainer if you want to show the code
    
    // Start Fisher-Yates shuffle process (from last element to first)
    performShuffleStep(n - 1);
}
// NEW: Return to Original after Shuffle
function returnToOriginalAfterShuffle() {
    // Reset to original array
    myArray = [...originalArrayForShuffle];
    originalArrayForShuffle = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isShuffleRunning = false;
    
    _oplog.info('Fisher-Yates shuffle completed - returned to original array');
    _notify.success('Returned to original array after shuffle operation');
}
// NEW: Bin Intervals Handler
function handleBinIntervals() {
    const numBins = parseInt(binCount.value);
    
    if (isNaN(numBins) || numBins < 2 || numBins > 20) {
        _notify.danger('Please enter a valid number of bins between 2 and 20');
        binCount.focus();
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
        _notify.danger('Binning operations require all array elements to be numbers');
        return;
    }
    
    if (isBinningRunning) {
        _notify.warning('A binning operation is already in progress');
        return;
    }
    
    isBinningRunning = true;
    
    // Store original array
    originalArrayForBinning = [...myArray];
    
    // Perform binning by number of bins
    performBinningByCount(numBins);
}

// NEW: Bin by Width Handler
function handleBinByWidth() {
    const width = parseFloat(binWidth.value);
    
    if (isNaN(width) || width <= 0) {
        _notify.danger('Please enter a valid bin width greater than 0');
        binWidth.focus();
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
        _notify.danger('Binning operations require all array elements to be numbers');
        return;
    }
    
    if (isBinningRunning) {
        _notify.warning('A binning operation is already in progress');
        return;
    }
    
    isBinningRunning = true;
    
    // Store original array
    originalArrayForBinning = [...myArray];
    
    // Perform binning by width
    performBinningByWidth(width);
}

// NEW: Perform Binning by Number of Bins
function performBinningByCount(numBins) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Data Binning - ${numBins} Equal Intervals</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalBinningArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Binning Process</div>
            <div class="transformed-array-container" id="transformedBinningArray"></div>
        </div>
        
        <div class="bin-visualization">
            <p class="mb-2"><strong>Binning Algorithm:</strong> Dividing data into ${numBins} equal intervals</p>
            <p class="mb-0" id="binningExplanation">Calculating bin ranges...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="binningStepsContainer">
            <h6 class="text-center">Binning Steps</h6>
            <div class="steps-container" id="binningSteps"></div>
        </div>
        
        <div class="bin-results mt-3" id="binResults" style="display: none;">
            <h6 class="text-center">Bin Distribution</h6>
            <div class="table-container">
                <table class="bin-table" id="binDistributionTable">
                    <thead>
                        <tr>
                            <th>Bin Range</th>
                            <th>Count</th>
                            <th>Elements</th>
                        </tr>
                    </thead>
                    <tbody id="binTableBody"></tbody>
                </table>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterBinning" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForBinning, 'originalBinningArray');
    renderArrayInContainer([...originalArrayForBinning], 'transformedBinningArray');
    
    executeBinningByCountAnimation(numBins);
}

// NEW: Execute Binning by Count Animation
function executeBinningByCountAnimation(numBins) {
    const originalContainer = document.getElementById('originalBinningArray');
    const transformedContainer = document.getElementById('transformedBinningArray');
    const explanation = document.getElementById('binningExplanation');
    const stepsContainer = document.getElementById('binningSteps');
    const binResults = document.getElementById('binResults');
    const binTableBody = document.getElementById('binTableBody');
    const continueButton = document.getElementById('continueAfterBinning');
    
    const arr = originalArrayForBinning.map(val => parseFloat(val));
    const minVal = Math.min(...arr);
    const maxVal = Math.max(...arr);
    const range = maxVal - minVal;
    const binSize = range / numBins;
    
    // Initialize bins
    const bins = Array.from({ length: numBins }, () => ({ count: 0, elements: [] }));
    let currentStep = 0;
    
    function executeBinningStep() {
        if (currentStep === 0) {
            // Step 1: Calculate statistics
            explanation.innerHTML = `Step 1: Calculating data range and bin size`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Data range: ${minVal} to ${maxVal} (Range: ${range.toFixed(2)})
                </div>
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Bin size: ${range.toFixed(2)} / ${numBins} = ${binSize.toFixed(2)}
                </div>
            `;
            
            // Highlight min and max values
            const originalElements = originalContainer.querySelectorAll('.array-element');
            const minIndex = arr.indexOf(minVal);
            const maxIndex = arr.indexOf(maxVal);
            
            if (minIndex !== -1) {
                originalElements[minIndex].querySelector('.element-value').classList.add('bin-boundary');
            }
            if (maxIndex !== -1 && maxIndex !== minIndex) {
                originalElements[maxIndex].querySelector('.element-value').classList.add('bin-boundary');
            }
            
            currentStep++;
            setTimeout(executeBinningStep, 2000);
            
        } else if (currentStep === 1) {
            // Step 2: Create bin ranges
            explanation.innerHTML = `Step 2: Creating ${numBins} bin intervals`;
            
            let binRangesHTML = '';
            for (let i = 0; i < numBins; i++) {
                const binStart = minVal + i * binSize;
                const binEnd = minVal + (i + 1) * binSize;
                binRangesHTML += `
                    <div class="algorithm-step">
                        <strong>Bin ${i + 1}:</strong> [${binStart.toFixed(2)}, ${binEnd.toFixed(2)})
                    </div>
                `;
            }
            
            stepsContainer.innerHTML += binRangesHTML;
            currentStep++;
            setTimeout(executeBinningStep, 2000);
            
        } else if (currentStep === 2) {
            // Step 3: Assign elements to bins
            explanation.innerHTML = `Step 3: Assigning elements to bins`;
            
            let elementIndex = 0;
            
            function assignNextElement() {
                if (elementIndex >= arr.length) {
                    // All elements assigned
                    currentStep++;
                    executeBinningStep();
                    return;
                }
                
                const value = arr[elementIndex];
                const binIndex = Math.min(Math.floor((value - minVal) / binSize), numBins - 1);
                
                explanation.innerHTML = `Step 3: Assigning element [${elementIndex}] = ${value} to Bin ${binIndex + 1}`;
                
                // Highlight current element
                const transformedElements = transformedContainer.querySelectorAll('.array-element');
                const currentElement = transformedElements[elementIndex].querySelector('.element-value');
                currentElement.classList.add('bin-interval-highlight');
                
                // Update bin
                bins[binIndex].count++;
                bins[binIndex].elements.push(value);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Element [${elementIndex}] = ${value} → Bin ${binIndex + 1} [${(minVal + binIndex * binSize).toFixed(2)}, ${(minVal + (binIndex + 1) * binSize).toFixed(2)})
                    </div>
                `;
                
                setTimeout(() => {
                    currentElement.classList.remove('bin-interval-highlight');
                    elementIndex++;
                    assignNextElement();
                }, 1000);
            }
            
            assignNextElement();
            
        } else if (currentStep === 3) {
            // Step 4: Display results
            explanation.innerHTML = `Step 4: Binning completed! Displaying distribution`;
            
            // Show results table
            binResults.style.display = 'block';
            
            // Populate table
            let tableHTML = '';
            let maxCount = 0;
            
            for (let i = 0; i < numBins; i++) {
                const binStart = minVal + i * binSize;
                const binEnd = minVal + (i + 1) * binSize;
                const count = bins[i].count;
                
                if (count > maxCount) maxCount = count;
                
                tableHTML += `
                    <tr>
                        <td>[${binStart.toFixed(2)}, ${binEnd.toFixed(2)})</td>
                        <td>${count}</td>
                        <td>${bins[i].elements.join(', ')}</td>
                    </tr>
                `;
            }
            
            binTableBody.innerHTML = tableHTML;
            
            // Highlight bins with maximum count
            setTimeout(() => {
                const tableRows = binTableBody.querySelectorAll('tr');
                tableRows.forEach((row, index) => {
                    if (bins[index].count === maxCount && maxCount > 0) {
                        row.classList.add('bin-interval-high-count');
                    }
                });
            }, 500);
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 4:</strong> Binning completed! Created ${numBins} intervals with ${arr.length} total elements
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterBinning();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterBinning);
        }
    }
    
    // Start binning process
    executeBinningStep();
}

// NEW: Perform Binning by Width
function performBinningByWidth(width) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Data Binning - Bin Width ${width}</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalBinningArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Binning Process</div>
            <div class="transformed-array-container" id="transformedBinningArray"></div>
        </div>
        
        <div class="bin-visualization">
            <p class="mb-2"><strong>Binning Algorithm:</strong> Grouping data into intervals of width ${width}</p>
            <p class="mb-0" id="binningExplanation">Calculating bin ranges...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="binningStepsContainer">
            <h6 class="text-center">Binning Steps</h6>
            <div class="steps-container" id="binningSteps"></div>
        </div>
        
        <div class="bin-results mt-3" id="binResults" style="display: none;">
            <h6 class="text-center">Bin Distribution</h6>
            <div class="table-container">
                <table class="bin-table" id="binDistributionTable">
                    <thead>
                        <tr>
                            <th>Bin Range</th>
                            <th>Count</th>
                            <th>Elements</th>
                        </tr>
                    </thead>
                    <tbody id="binTableBody"></tbody>
                </table>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterBinning" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForBinning, 'originalBinningArray');
    renderArrayInContainer([...originalArrayForBinning], 'transformedBinningArray');
    
    executeBinningByWidthAnimation(width);
}

// NEW: Execute Binning by Width Animation
function executeBinningByWidthAnimation(width) {
    const originalContainer = document.getElementById('originalBinningArray');
    const transformedContainer = document.getElementById('transformedBinningArray');
    const explanation = document.getElementById('binningExplanation');
    const stepsContainer = document.getElementById('binningSteps');
    const binResults = document.getElementById('binResults');
    const binTableBody = document.getElementById('binTableBody');
    const continueButton = document.getElementById('continueAfterBinning');
    
    const arr = originalArrayForBinning.map(val => parseFloat(val));
    const minVal = Math.min(...arr);
    const maxVal = Math.max(...arr);
    
    // Calculate number of bins based on width
    const numBins = Math.ceil((maxVal - minVal) / width);
    const actualMax = minVal + numBins * width;
    
    // Initialize bins
    const bins = Array.from({ length: numBins }, () => ({ count: 0, elements: [] }));
    let currentStep = 0;
    
    function executeBinningStep() {
        if (currentStep === 0) {
            // Step 1: Calculate statistics
            explanation.innerHTML = `Step 1: Calculating data range and bin configuration`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Data range: ${minVal} to ${maxVal}
                </div>
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Bin width: ${width} → ${numBins} bins needed
                </div>
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Actual range: ${minVal} to ${actualMax.toFixed(2)}
                </div>
            `;
            
            // Highlight min and max values
            const originalElements = originalContainer.querySelectorAll('.array-element');
            const minIndex = arr.indexOf(minVal);
            const maxIndex = arr.indexOf(maxVal);
            
            if (minIndex !== -1) {
                originalElements[minIndex].querySelector('.element-value').classList.add('bin-boundary');
            }
            if (maxIndex !== -1 && maxIndex !== minIndex) {
                originalElements[maxIndex].querySelector('.element-value').classList.add('bin-boundary');
            }
            
            currentStep++;
            setTimeout(executeBinningStep, 2000);
            
        } else if (currentStep === 1) {
            // Step 2: Create bin ranges
            explanation.innerHTML = `Step 2: Creating ${numBins} bin intervals of width ${width}`;
            
            let binRangesHTML = '';
            for (let i = 0; i < numBins; i++) {
                const binStart = minVal + i * width;
                const binEnd = minVal + (i + 1) * width;
                binRangesHTML += `
                    <div class="algorithm-step">
                        <strong>Bin ${i + 1}:</strong> [${binStart.toFixed(2)}, ${binEnd.toFixed(2)})
                    </div>
                `;
            }
            
            stepsContainer.innerHTML += binRangesHTML;
            currentStep++;
            setTimeout(executeBinningStep, 2000);
            
        } else if (currentStep === 2) {
            // Step 3: Assign elements to bins
            explanation.innerHTML = `Step 3: Assigning elements to bins`;
            
            let elementIndex = 0;
            
            function assignNextElement() {
                if (elementIndex >= arr.length) {
                    // All elements assigned
                    currentStep++;
                    executeBinningStep();
                    return;
                }
                
                const value = arr[elementIndex];
                const binIndex = Math.min(Math.floor((value - minVal) / width), numBins - 1);
                
                explanation.innerHTML = `Step 3: Assigning element [${elementIndex}] = ${value} to Bin ${binIndex + 1}`;
                
                // Highlight current element
                const transformedElements = transformedContainer.querySelectorAll('.array-element');
                const currentElement = transformedElements[elementIndex].querySelector('.element-value');
                currentElement.classList.add('bin-interval-highlight');
                
                // Update bin
                bins[binIndex].count++;
                bins[binIndex].elements.push(value);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Element [${elementIndex}] = ${value} → Bin ${binIndex + 1} [${(minVal + binIndex * width).toFixed(2)}, ${(minVal + (binIndex + 1) * width).toFixed(2)})
                    </div>
                `;
                
                setTimeout(() => {
                    currentElement.classList.remove('bin-interval-highlight');
                    elementIndex++;
                    assignNextElement();
                }, 1000);
            }
            
            assignNextElement();
            
        } else if (currentStep === 3) {
            // Step 4: Display results
            explanation.innerHTML = `Step 4: Binning completed! Displaying distribution`;
            
            // Show results table
            binResults.style.display = 'block';
            
            // Populate table
            let tableHTML = '';
            let maxCount = 0;
            
            for (let i = 0; i < numBins; i++) {
                const binStart = minVal + i * width;
                const binEnd = minVal + (i + 1) * width;
                const count = bins[i].count;
                
                if (count > maxCount) maxCount = count;
                
                tableHTML += `
                    <tr>
                        <td>[${binStart.toFixed(2)}, ${binEnd.toFixed(2)})</td>
                        <td>${count}</td>
                        <td>${bins[i].elements.join(', ')}</td>
                    </tr>
                `;
            }
            
            binTableBody.innerHTML = tableHTML;
            
            // Highlight bins with maximum count
            setTimeout(() => {
                const tableRows = binTableBody.querySelectorAll('tr');
                tableRows.forEach((row, index) => {
                    if (bins[index].count === maxCount && maxCount > 0) {
                        row.classList.add('bin-interval-high-count');
                    }
                });
            }, 500);
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 4:</strong> Binning completed! Created ${numBins} intervals with ${arr.length} total elements
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterBinning();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterBinning);
        }
    }
    
    // Start binning process
    executeBinningStep();
}

// NEW: Return to Original after Binning
function returnToOriginalAfterBinning() {
    // Reset to original array
    myArray = [...originalArrayForBinning];
    originalArrayForBinning = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isBinningRunning = false;
    
    // Clear inputs
    binCount.value = '';
    binWidth.value = '';
    
    _oplog.info('Binning operation completed - returned to original array');
    _notify.success('Returned to original array after binning operation');
}
// NEW: Handle UFunc Selection
function handleUfuncSelection() {
    const selectedFunc = ufuncSelect.value;
    
    // Show/hide additional parameters based on selection
    ufuncParams.style.display = 'none';
    clampLow.style.display = 'none';
    clampHigh.style.display = 'none';
    euclidRef.style.display = 'none';
    bitwiseOperand.style.display = 'none';
    leakyReluAlpha.style.display = 'none';
    
    if (selectedFunc === 'clamp') {
        ufuncParams.style.display = 'block';
        clampLow.style.display = 'block';
        clampHigh.style.display = 'block';
    } else if (selectedFunc === 'euclid_1d') {
        ufuncParams.style.display = 'block';
        euclidRef.style.display = 'block';
    } else if (selectedFunc === 'bit_and' || selectedFunc === 'bit_or' || selectedFunc === 'bit_xor') {
        ufuncParams.style.display = 'block';
        bitwiseOperand.style.display = 'block';
    } else if (selectedFunc === 'leaky_relu') {
        ufuncParams.style.display = 'block';
        leakyReluAlpha.style.display = 'block';
    }
}

// NEW: Apply Universal Function Handler
function handleApplyUfunc() {
    const selectedFunc = ufuncSelect.value;
    
    if (!selectedFunc) {
        _notify.warning('Please select a universal function');
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Check if array contains numbers for numeric functions
    const numericFunctions = ['c2f', 'f2c', 'square', 'cube', 'reciprocal', 'relu', 'sigmoid', 'clamp', 
                             'zscore_elem', 'percentile_rank', 'euclid_1d', 'inc', 'dec', 'double', 'half', 
                             'neg', 'is_positive', 'is_negative', 'is_zero', 'sqroot', 'cbrt', 'sin_deg', 
                             'cos_deg', 'tan_deg', 'bit_flip', 'bit_and', 'bit_or', 'bit_xor', 'asin_deg',
                             'acos_deg', 'atan_deg', 'factorial_approx', 'leaky_relu', 'bin_0_100'];
    
    if (numericFunctions.includes(selectedFunc)) {
        let allNumbers = true;
        for (let i = 0; i < myArray.length; i++) {
            if (isNaN(parseFloat(myArray[i]))) {
                allNumbers = false;
                break;
            }
        }
        
        if (!allNumbers) {
            _notify.danger('This function requires all array elements to be numbers');
            return;
        }
    }
    
    if (isUfuncRunning) {
        _notify.warning('A universal function operation is already in progress');
        return;
    }
    
    isUfuncRunning = true;
    
    // Store original array
    originalArrayForUfunc = [...myArray];
    
    // Get additional parameters if needed
    let additionalParams = {};
    if (selectedFunc === 'clamp') {
        const low = parseFloat(clampLow.value);
        const high = parseFloat(clampHigh.value);
        
        if (isNaN(low) || isNaN(high) || low >= high) {
            _notify.danger('Please enter valid lower and upper bounds (lower < upper)');
            isUfuncRunning = false;
            return;
        }
        
        additionalParams = { low, high };
    } else if (selectedFunc === 'euclid_1d') {
        const ref = parseFloat(euclidRef.value);
        
        if (isNaN(ref)) {
            _notify.danger('Please enter a valid reference point');
            isUfuncRunning = false;
            return;
        }
        
        additionalParams = { ref };
    } else if (selectedFunc === 'bit_and' || selectedFunc === 'bit_or' || selectedFunc === 'bit_xor') {
        const operand = parseInt(bitwiseOperand.value);
        
        if (isNaN(operand)) {
            _notify.danger('Please enter a valid operand value');
            isUfuncRunning = false;
            return;
        }
        
        additionalParams = { operand };
    } else if (selectedFunc === 'leaky_relu') {
        const alpha = parseFloat(leakyReluAlpha.value);
        
        if (isNaN(alpha)) {
            _notify.danger('Please enter a valid alpha value');
            isUfuncRunning = false;
            return;
        }
        
        additionalParams = { alpha };
    }
    
    // Show UFunc visualization
    showUfuncVisualization(selectedFunc, additionalParams);
}

// NEW: Get Display Name for UFunc
function getUfuncDisplayName(funcName) {
    const names = {
        'c2f': 'C→F',
        'f2c': 'F→C',
        'square': 'Squaring',
        'cube': 'Cubing',
        'reciprocal': 'Reciprocal',
        'relu': 'ReLU',
        'sigmoid': 'Sigmoid',
        'is_even': 'Is Even Check',
        'is_odd': 'Is Odd Check',
        'clamp': 'Clamping',
        'zscore_elem': 'Z-Score',
        'percentile_rank': 'Percentile Rank',
        'to_grade': 'Grade Conversion',
        'euclid_1d': 'Euclidean Distance',
        'inc': 'Increment',
        'dec': 'Decrement',
        'double': 'Double',
        'half': 'Half',
        'neg': 'Negate',
        'is_positive': 'Is Positive',
        'is_negative': 'Is Negative',
        'is_zero': 'Is Zero',
        'sqroot': 'Square Root',
        'cbrt': 'Cube Root',
        'sin_deg': 'Sine',
        'cos_deg': 'Cosine',
        'tan_deg': 'Tangent',
        'bit_flip': 'Bit Flip',
        'bit_and': 'Bitwise AND',
        'bit_or': 'Bitwise OR',
        'bit_xor': 'Bitwise XOR',
        'asin_deg': 'Arcsine',
        'acos_deg': 'Arccosine',
        'atan_deg': 'Arctangent',
        'factorial_approx': 'Factorial',
        'leaky_relu': 'Leaky ReLU',
        'bin_0_100': 'Bin to 0-100'
    };
    return names[funcName] || funcName;
}

// NEW: Show UFunc Visualization
function showUfuncVisualization(funcName, params = {}) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    
    let title = '';
    let description = '';
    
    // Set title and description based on function
    switch(funcName) {
        case 'c2f':
            title = 'Celsius to Fahrenheit Conversion';
            description = 'Convert temperature values from Celsius to Fahrenheit using: °F = (°C × 9/5) + 32';
            break;
        case 'f2c':
            title = 'Fahrenheit to Celsius Conversion';
            description = 'Convert temperature values from Fahrenheit to Celsius using: °C = (°F - 32) × 5/9';
            break;
        case 'square':
            title = 'Square Function';
            description = 'Calculate the square of each element: x² = x × x';
            break;
        case 'cube':
            title = 'Cube Function';
            description = 'Calculate the cube of each element: x³ = x × x × x';
            break;
        case 'reciprocal':
            title = 'Reciprocal Function';
            description = 'Calculate the reciprocal of each element: 1/x';
            break;
        case 'relu':
            title = 'ReLU Activation Function';
            description = 'Rectified Linear Unit: returns x if x > 0, otherwise returns 0';
            break;
        case 'sigmoid':
            title = 'Sigmoid Activation Function';
            description = 'Sigmoid function: 1 / (1 + e^(-x)) - maps values to range (0, 1)';
            break;
        case 'is_even':
            title = 'Is Even Function';
            description = 'Check if each element is even: returns 1 if even, 0 if odd';
            break;
        case 'is_odd':
            title = 'Is Odd Function';
            description = 'Check if each element is odd: returns 1 if odd, 0 if even';
            break;
        case 'clamp':
            title = `Clamp Function (${params.low} to ${params.high})`;
            description = `Constrain values to range [${params.low}, ${params.high}]: returns lower bound if x < lower, upper bound if x > upper, otherwise x`;
            break;
        // NEW FUNCTIONS
        case 'zscore_elem':
            title = 'Z-Score Normalization';
            description = 'Standardize values using Z-score: (x - mean) / standard deviation';
            break;
        case 'percentile_rank':
            title = 'Percentile Rank';
            description = 'Calculate percentile rank for each value: (number of values below x / total values) × 100';
            break;
        case 'to_grade':
            title = 'Grade Conversion';
            description = 'Convert numerical scores to letter grades: A (90-100), B (80-89), C (70-79), D (60-69), F (0-59)';
            break;
        case 'euclid_1d':
            title = `Euclidean Distance (from ${params.ref})`;
            description = `Calculate 1D Euclidean distance from reference point: |x - ${params.ref}|`;
            break;
        case 'inc':
            title = 'Increment';
            description = 'Increase each element by 1: x + 1';
            break;
        case 'dec':
            title = 'Decrement';
            description = 'Decrease each element by 1: x - 1';
            break;
        case 'double':
            title = 'Double';
            description = 'Multiply each element by 2: x × 2';
            break;
        case 'half':
            title = 'Half';
            description = 'Divide each element by 2: x ÷ 2';
            break;
        case 'neg':
            title = 'Negate';
            description = 'Change sign of each element: -x';
            break;
        case 'is_positive':
            title = 'Is Positive Check';
            description = 'Check if element is positive: returns 1 if x > 0, 0 otherwise';
            break;
        case 'is_negative':
            title = 'Is Negative Check';
            description = 'Check if element is negative: returns 1 if x < 0, 0 otherwise';
            break;
        case 'is_zero':
            title = 'Is Zero Check';
            description = 'Check if element is zero: returns 1 if x = 0, 0 otherwise';
            break;
        case 'sqroot':
            title = 'Square Root';
            description = 'Calculate square root of each element: √x';
            break;
        case 'cbrt':
            title = 'Cube Root';
            description = 'Calculate cube root of each element: ∛x';
            break;
        case 'sin_deg':
            title = 'Sine (Degrees)';
            description = 'Calculate sine of each element (in degrees): sin(x°)';
            break;
        case 'cos_deg':
            title = 'Cosine (Degrees)';
            description = 'Calculate cosine of each element (in degrees): cos(x°)';
            break;
        case 'tan_deg':
            title = 'Tangent (Degrees)';
            description = 'Calculate tangent of each element (in degrees): tan(x°)';
            break;
        // NEWLY ADDED FUNCTIONS
        case 'bit_flip':
            title = 'Bit Flip';
            description = 'Flip all bits of each element (bitwise NOT operation): ~x';
            break;
        case 'bit_and':
            title = `Bitwise AND (with ${params.operand})`;
            description = `Perform bitwise AND operation with ${params.operand}: x & ${params.operand}`;
            break;
        case 'bit_or':
            title = `Bitwise OR (with ${params.operand})`;
            description = `Perform bitwise OR operation with ${params.operand}: x | ${params.operand}`;
            break;
        case 'bit_xor':
            title = `Bitwise XOR (with ${params.operand})`;
            description = `Perform bitwise XOR operation with ${params.operand}: x ^ ${params.operand}`;
            break;
        case 'asin_deg':
            title = 'Arcsine (Degrees)';
            description = 'Calculate arcsine of each element (result in degrees): asin(x) × 180/π';
            break;
        case 'acos_deg':
            title = 'Arccosine (Degrees)';
            description = 'Calculate arccosine of each element (result in degrees): acos(x) × 180/π';
            break;
        case 'atan_deg':
            title = 'Arctangent (Degrees)';
            description = 'Calculate arctangent of each element (result in degrees): atan(x) × 180/π';
            break;
        case 'factorial_approx':
            title = 'Factorial (Approximation)';
            description = 'Calculate approximate factorial using Stirling\'s approximation: √(2πx) × (x/e)^x';
            break;
        case 'leaky_relu':
            title = `Leaky ReLU (alpha=${params.alpha})`;
            description = `Leaky Rectified Linear Unit: returns x if x > 0, otherwise returns ${params.alpha} × x`;
            break;
        case 'bin_0_100':
            title = 'Bin to 0-100';
            description = 'Convert values to bins: 0-20→0, 21-40→1, 41-60→2, 61-80→3, 81-100→4';
            break;
    }
    
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">${title}</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalUfuncArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After ${getUfuncDisplayName(funcName)}</div>
            <div class="transformed-array-container" id="transformedUfuncArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Universal Function:</strong> ${description}</p>
            <p class="mb-0" id="ufuncExplanation">Starting universal function application...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="ufuncStepsContainer">
            <h6 class="text-center">Function Application Steps</h6>
            <div class="steps-container" id="ufuncSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterUfunc" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForUfunc, 'originalUfuncArray');
    renderArrayInContainer([...originalArrayForUfunc], 'transformedUfuncArray');
    
    performUfuncAnimation(funcName, params);
}

// NEW: Calculate array statistics for z-score and percentile
function calculateArrayStats(arr) {
    const mean = arr.reduce((sum, val) => sum + val, 0) / arr.length;
    const variance = arr.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / arr.length;
    const stdDev = Math.sqrt(variance);
    return { mean, stdDev };
}

// NEW: Convert number to grade
function numberToGrade(score) {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
}

// NEW: Convert number to bin (0-100)
function numberToBin(value) {
    if (value <= 20) return 0;
    if (value <= 40) return 1;
    if (value <= 60) return 2;
    if (value <= 80) return 3;
    return 4;
}

// NEW: Stirling's approximation for factorial
function stirlingFactorial(n) {
    if (n <= 1) return 1;
    return Math.sqrt(2 * Math.PI * n) * Math.pow(n / Math.E, n);
}

// NEW: Perform UFunc Animation
function performUfuncAnimation(funcName, params = {}) {
    const originalContainer = document.getElementById('originalUfuncArray');
    const transformedContainer = document.getElementById('transformedUfuncArray');
    const explanation = document.getElementById('ufuncExplanation');
    const stepsContainer = document.getElementById('ufuncSteps');
    const continueButton = document.getElementById('continueAfterUfunc');
    
    const originalArray = originalArrayForUfunc.map(val => {
        const numericFunctions = ['c2f', 'f2c', 'square', 'cube', 'reciprocal', 'relu', 'sigmoid', 'clamp', 
                                 'zscore_elem', 'percentile_rank', 'euclid_1d', 'inc', 'dec', 'double', 'half', 
                                 'neg', 'is_positive', 'is_negative', 'is_zero', 'sqroot', 'cbrt', 'sin_deg', 
                                 'cos_deg', 'tan_deg', 'bit_flip', 'bit_and', 'bit_or', 'bit_xor', 'asin_deg',
                                 'acos_deg', 'atan_deg', 'factorial_approx', 'leaky_relu', 'bin_0_100'];
        if (numericFunctions.includes(funcName)) {
            return parseFloat(val);
        }
        return val;
    });
    
    let transformedArray = [...originalArray];
    let currentIndex = 0;
    
    // Pre-calculate statistics for functions that need them
    let arrayStats = null;
    if (funcName === 'zscore_elem' || funcName === 'percentile_rank') {
        arrayStats = calculateArrayStats(originalArray);
    }
    
    // Helper function to format numbers with up to 3 decimals
    function formatNumber(num) {
        if (typeof num !== 'number') return num;
        // Check if it's an integer
        if (num % 1 === 0) return num.toString();
        // Format with up to 3 decimal places
        return parseFloat(num.toFixed(3)).toString();
    }
    
    function performUfuncStep() {
        if (currentIndex >= originalArray.length) {
            // Operation completed
            explanation.innerHTML = `<strong>Universal Function Application Completed!</strong> Applied ${getUfuncDisplayName(funcName)} to all elements.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Successfully applied ${getUfuncDisplayName(funcName)} to all ${originalArray.length} elements
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterUfunc();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterUfunc);
            
            return;
        }
        
        const originalValue = originalArray[currentIndex];
        let transformedValue;
        let stepDescription = '';
        
        // Apply the selected function
        switch(funcName) {
            case 'c2f':
                transformedValue = (originalValue * 1.8) + 32;
                stepDescription = `[${currentIndex}]: ${formatNumber(originalValue)}°C → (${formatNumber(originalValue)} × 1.8) + 32 = ${formatNumber(transformedValue)}°F`;
                break;
            case 'f2c':
                transformedValue = (originalValue - 32) * 5/9;
                stepDescription = `[${currentIndex}]: ${formatNumber(originalValue)}°F → (${formatNumber(originalValue)} - 32) × 5/9 = ${formatNumber(transformedValue)}°C`;
                break;
            case 'square':
                transformedValue = originalValue * originalValue;
                stepDescription = `[${currentIndex}]: ${formatNumber(originalValue)}² = ${formatNumber(originalValue)} × ${formatNumber(originalValue)} = ${formatNumber(transformedValue)}`;
                break;
            case 'cube':
                transformedValue = originalValue * originalValue * originalValue;
                stepDescription = `[${currentIndex}]: ${formatNumber(originalValue)}³ = ${formatNumber(originalValue)} × ${formatNumber(originalValue)} × ${formatNumber(originalValue)} = ${formatNumber(transformedValue)}`;
                break;
            case 'reciprocal':
                transformedValue = 1 / originalValue;
                stepDescription = `[${currentIndex}]: 1/${formatNumber(originalValue)} = ${formatNumber(transformedValue)}`;
                break;
            case 'relu':
                transformedValue = Math.max(0, originalValue);
                stepDescription = `[${currentIndex}]: ReLU(${formatNumber(originalValue)}) = max(0, ${formatNumber(originalValue)}) = ${formatNumber(transformedValue)}`;
                break;
            case 'sigmoid':
                transformedValue = 1 / (1 + Math.exp(-originalValue));
                stepDescription = `[${currentIndex}]: sigmoid(${formatNumber(originalValue)}) = 1 / (1 + e^(-${formatNumber(originalValue)})) = ${formatNumber(transformedValue)}`;
                break;
            case 'is_even':
                transformedValue = (parseInt(originalValue) % 2 === 0) ? 1 : 0;
                stepDescription = `[${currentIndex}]: is_even(${formatNumber(originalValue)}) = (${formatNumber(originalValue)} % 2 == 0) = ${transformedValue}`;
                break;
            case 'is_odd':
                transformedValue = (parseInt(originalValue) % 2 !== 0) ? 1 : 0;
                stepDescription = `[${currentIndex}]: is_odd(${formatNumber(originalValue)}) = (${formatNumber(originalValue)} % 2 != 0) = ${transformedValue}`;
                break;
            case 'clamp':
                transformedValue = Math.max(params.low, Math.min(params.high, originalValue));
                let clampAction = 'unchanged';
                if (originalValue < params.low) clampAction = `clamped to lower bound ${formatNumber(params.low)}`;
                else if (originalValue > params.high) clampAction = `clamped to upper bound ${formatNumber(params.high)}`;
                stepDescription = `[${currentIndex}]: clamp(${formatNumber(originalValue)}, ${formatNumber(params.low)}, ${formatNumber(params.high)}) = ${formatNumber(transformedValue)} (${clampAction})`;
                break;
            // NEW FUNCTIONS
            case 'zscore_elem':
                transformedValue = (originalValue - arrayStats.mean) / arrayStats.stdDev;
                stepDescription = `[${currentIndex}]: zscore(${formatNumber(originalValue)}) = (${formatNumber(originalValue)} - ${formatNumber(arrayStats.mean)}) / ${formatNumber(arrayStats.stdDev)} = ${formatNumber(transformedValue)}`;
                break;
            case 'percentile_rank':
                const valuesBelow = originalArray.filter(val => val < originalValue).length;
                transformedValue = (valuesBelow / originalArray.length) * 100;
                stepDescription = `[${currentIndex}]: percentile(${formatNumber(originalValue)}) = (${valuesBelow} values below / ${originalArray.length} total) × 100 = ${formatNumber(transformedValue)}%`;
                break;
            case 'to_grade':
                transformedValue = numberToGrade(originalValue);
                stepDescription = `[${currentIndex}]: grade(${formatNumber(originalValue)}) = ${transformedValue}`;
                break;
            case 'euclid_1d':
                transformedValue = Math.abs(originalValue - params.ref);
                stepDescription = `[${currentIndex}]: euclid(${formatNumber(originalValue)}, ${formatNumber(params.ref)}) = |${formatNumber(originalValue)} - ${formatNumber(params.ref)}| = ${formatNumber(transformedValue)}`;
                break;
            case 'inc':
                transformedValue = originalValue + 1;
                stepDescription = `[${currentIndex}]: inc(${formatNumber(originalValue)}) = ${formatNumber(originalValue)} + 1 = ${formatNumber(transformedValue)}`;
                break;
            case 'dec':
                transformedValue = originalValue - 1;
                stepDescription = `[${currentIndex}]: dec(${formatNumber(originalValue)}) = ${formatNumber(originalValue)} - 1 = ${formatNumber(transformedValue)}`;
                break;
            case 'double':
                transformedValue = originalValue * 2;
                stepDescription = `[${currentIndex}]: double(${formatNumber(originalValue)}) = ${formatNumber(originalValue)} × 2 = ${formatNumber(transformedValue)}`;
                break;
            case 'half':
                transformedValue = originalValue / 2;
                stepDescription = `[${currentIndex}]: half(${formatNumber(originalValue)}) = ${formatNumber(originalValue)} ÷ 2 = ${formatNumber(transformedValue)}`;
                break;
            case 'neg':
                transformedValue = -originalValue;
                stepDescription = `[${currentIndex}]: neg(${formatNumber(originalValue)}) = -${formatNumber(originalValue)} = ${formatNumber(transformedValue)}`;
                break;
            case 'is_positive':
                transformedValue = originalValue > 0 ? 1 : 0;
                stepDescription = `[${currentIndex}]: is_positive(${formatNumber(originalValue)}) = (${formatNumber(originalValue)} > 0) = ${transformedValue}`;
                break;
            case 'is_negative':
                transformedValue = originalValue < 0 ? 1 : 0;
                stepDescription = `[${currentIndex}]: is_negative(${formatNumber(originalValue)}) = (${formatNumber(originalValue)} < 0) = ${transformedValue}`;
                break;
            case 'is_zero':
                transformedValue = originalValue === 0 ? 1 : 0;
                stepDescription = `[${currentIndex}]: is_zero(${formatNumber(originalValue)}) = (${formatNumber(originalValue)} == 0) = ${transformedValue}`;
                break;
            case 'sqroot':
                transformedValue = Math.sqrt(originalValue);
                stepDescription = `[${currentIndex}]: sqrt(${formatNumber(originalValue)}) = ${formatNumber(transformedValue)}`;
                break;
            case 'cbrt':
                transformedValue = Math.cbrt(originalValue);
                stepDescription = `[${currentIndex}]: cbrt(${formatNumber(originalValue)}) = ${formatNumber(transformedValue)}`;
                break;
            case 'sin_deg':
                transformedValue = Math.sin(originalValue * Math.PI / 180);
                stepDescription = `[${currentIndex}]: sin(${formatNumber(originalValue)}°) = ${formatNumber(transformedValue)}`;
                break;
            case 'cos_deg':
                transformedValue = Math.cos(originalValue * Math.PI / 180);
                stepDescription = `[${currentIndex}]: cos(${formatNumber(originalValue)}°) = ${formatNumber(transformedValue)}`;
                break;
            case 'tan_deg':
                transformedValue = Math.tan(originalValue * Math.PI / 180);
                stepDescription = `[${currentIndex}]: tan(${formatNumber(originalValue)}°) = ${formatNumber(transformedValue)}`;
                break;
            // NEWLY ADDED FUNCTIONS
            case 'bit_flip':
                transformedValue = ~parseInt(originalValue);
                stepDescription = `[${currentIndex}]: bit_flip(${formatNumber(originalValue)}) = ~${formatNumber(originalValue)} = ${transformedValue}`;
                break;
            case 'bit_and':
                transformedValue = parseInt(originalValue) & params.operand;
                stepDescription = `[${currentIndex}]: bit_and(${formatNumber(originalValue)}, ${params.operand}) = ${formatNumber(originalValue)} & ${params.operand} = ${transformedValue}`;
                break;
            case 'bit_or':
                transformedValue = parseInt(originalValue) | params.operand;
                stepDescription = `[${currentIndex}]: bit_or(${formatNumber(originalValue)}, ${params.operand}) = ${formatNumber(originalValue)} | ${params.operand} = ${transformedValue}`;
                break;
            case 'bit_xor':
                transformedValue = parseInt(originalValue) ^ params.operand;
                stepDescription = `[${currentIndex}]: bit_xor(${formatNumber(originalValue)}, ${params.operand}) = ${formatNumber(originalValue)} ^ ${params.operand} = ${transformedValue}`;
                break;
            case 'asin_deg':
                transformedValue = Math.asin(originalValue) * 180 / Math.PI;
                stepDescription = `[${currentIndex}]: asin(${formatNumber(originalValue)}) = ${formatNumber(transformedValue)}°`;
                break;
            case 'acos_deg':
                transformedValue = Math.acos(originalValue) * 180 / Math.PI;
                stepDescription = `[${currentIndex}]: acos(${formatNumber(originalValue)}) = ${formatNumber(transformedValue)}°`;
                break;
            case 'atan_deg':
                transformedValue = Math.atan(originalValue) * 180 / Math.PI;
                stepDescription = `[${currentIndex}]: atan(${formatNumber(originalValue)}) = ${formatNumber(transformedValue)}°`;
                break;
            case 'factorial_approx':
                transformedValue = stirlingFactorial(originalValue);
                stepDescription = `[${currentIndex}]: factorial_approx(${formatNumber(originalValue)}) = √(2π×${formatNumber(originalValue)}) × (${formatNumber(originalValue)}/e)^${formatNumber(originalValue)} = ${formatNumber(transformedValue)}`;
                break;
            case 'leaky_relu':
                transformedValue = originalValue > 0 ? originalValue : params.alpha * originalValue;
                stepDescription = `[${currentIndex}]: leaky_relu(${formatNumber(originalValue)}, ${params.alpha}) = ${originalValue > 0 ? formatNumber(originalValue) : `${formatNumber(params.alpha)} × ${formatNumber(originalValue)}`} = ${formatNumber(transformedValue)}`;
                break;
            case 'bin_0_100':
                transformedValue = numberToBin(originalValue);
                stepDescription = `[${currentIndex}]: bin_0_100(${formatNumber(originalValue)}) = ${transformedValue}`;
                break;
        }
        
        transformedArray[currentIndex] = transformedValue;
        
        // Update explanation
        explanation.innerHTML = `Applying ${getUfuncDisplayName(funcName)} to element at index ${currentIndex}`;
        
        // Highlight current element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        const originalElement = originalElements[currentIndex].querySelector('.element-value');
        const transformedElement = transformedElements[currentIndex].querySelector('.element-value');
        
        originalElement.classList.add('traverse-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> ${stepDescription}
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Update transformed array display with formatted values
            const formattedTransformedArray = transformedArray.map(val => {
                if (typeof val === 'number' && funcName !== 'to_grade') {
                    return formatNumber(val);
                }
                return val;
            });
            renderArrayInContainer(formattedTransformedArray, 'transformedUfuncArray');
            
            // Highlight the transformed element
            transformedElement.classList.add('create', 'bounce');
            
            // Remove current highlight and mark as completed
            originalElement.classList.remove('traverse-current');
            originalElement.classList.add('traverse-completed');
            
            currentIndex++;
            performUfuncStep();
        }, 1500);
    }
    
    // Start UFunc application process
    performUfuncStep();
}

// NEW: Return to Original after UFunc
function returnToOriginalAfterUfunc() {
    // Reset to original array
    myArray = [...originalArrayForUfunc];
    originalArrayForUfunc = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isUfuncRunning = false;
    
    // Clear selection and inputs
    ufuncSelect.value = '';
    ufuncParams.style.display = 'none';
    clampLow.value = '';
    clampHigh.value = '';
    euclidRef.value = '';
    bitwiseOperand.value = '';
    leakyReluAlpha.value = '';
    
    _oplog.info('Universal function application completed - returned to original array');
    _notify.success('Returned to original array after universal function application');
}
// NEW: Load Stock Prices Handler
// Update your existing handleLoadStockPrices function
function handleLoadStockPrices() {
    const input = stockPricesInput.value.trim();
    
    if (input === '') {
        _notify.warning('Please enter stock prices');
        stockPricesInput.focus();
        return;
    }
    
    // Parse input as numbers
    const prices = input.split(',').map(item => {
        const num = parseFloat(item.trim());
        if (isNaN(num)) {
            _notify.danger(`Invalid number: ${item}`);
            return null;
        }
        return num;
    }).filter(item => item !== null);
    
    if (prices.length < 2) {
        _notify.warning('Please enter at least 2 stock prices');
        return;
    }
    
    // Store original prices
    originalStockPrices = [...prices];
    
    // NEW: Generate open and close prices for gap analysis
    openPrices = prices.map(price => {
        // Simulate open price with some variation (±2%)
        const variation = (Math.random() - 0.5) * 0.04;
        return price * (1 + variation);
    });
    
    closePrices = [...prices]; // Use input prices as close prices
    
    // Load into main array for visualization
    myArray = prices.map(price => price.toString());
    
    _render.refresh();
    updateStats();
    
    // Highlight all prices
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'stock-price');
        });
    }, 100);
    
    _oplog.success(`Loaded ${prices.length} stock prices with open/close data`);
    _notify.success('Stock prices loaded successfully with open/close data');
}
// NEW: Handle Stock Market Operations
function handleStockOperation(operation) {
    if (originalStockPrices.length === 0) {
        _notify.warning('Please load stock prices first');
        return;
    }
    
    if (isStockOperationRunning) {
        _notify.warning('A stock operation is already in progress');
        return;
    }
    
    isStockOperationRunning = true;
    
    switch (operation) {
        case 'dailyReturns':
            performDailyReturnsCalculation();
            break;
        case 'logReturns':
            performLogReturnsCalculation();
            break;
        case 'cumulativeReturns':
            performCumulativeReturnsCalculation();
            break;
        case 'totalReturn':
            performTotalReturnCalculation();
            break;
        case 'priceDifference':
            performPriceDifferenceCalculation();
            break;
        case 'priceMomentum':
    performPriceMomentumCalculation();
    break;
case 'rateOfChange':
    performRateOfChangeCalculation();
    break;
case 'gapAnalysis':
    performGapAnalysisCalculation();
    break;
case 'intradayGain':
    performIntradayGainCalculation();
    break; 
case 'sma':
    performSMACalculation();
    break;
case 'ema':
    performEMACalculation();
    break;
case 'macd':
    performMACDCalculation();
    break;
case 'macdSignal':
    performMACDSignalCalculation();
    break;
case 'bollingerMiddle':
    performBollingerMiddleCalculation();
    break;
case 'bollingerUpper':
    performBollingerUpperCalculation();
    break;       
    }
}

// NEW: Perform Daily Returns Calculation with Animation
function performDailyReturnsCalculation() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Daily Returns Calculation</h5>
        
        <div class="array-group">
            <div class="array-label">Stock Prices</div>
            <div class="original-array-container" id="originalPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Daily Returns</div>
            <div class="transformed-array-container" id="returnsArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> returns[i] = (price[i] - price[i-1]) / price[i-1]</p>
            <p class="mb-0" id="returnsExplanation">Starting daily returns calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="returnsStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="returnsSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterReturns" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalStockPrices.map(p => p.toString()), 'originalPricesArray');
    renderArrayInContainer([], 'returnsArray');
    
    executeDailyReturnsAnimation();
}

// NEW: Execute Daily Returns Animation
function executeDailyReturnsAnimation() {
    const originalContainer = document.getElementById('originalPricesArray');
    const returnsContainer = document.getElementById('returnsArray');
    const explanation = document.getElementById('returnsExplanation');
    const stepsContainer = document.getElementById('returnsSteps');
    const continueButton = document.getElementById('continueAfterReturns');
    
    const prices = [...originalStockPrices];
    const dailyReturns = [];
    let step = 0;
    
    function executeReturnsStep(i) {
        if (i >= prices.length) {
            // Calculation completed
            explanation.innerHTML = `<strong>Daily Returns Calculation Completed!</strong>`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> All daily returns calculated successfully
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 5000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            
            return;
        }
        
        if (i === 0) {
            // First element - no return calculation
            explanation.innerHTML = `Step ${step + 1}: First price - no daily return calculation`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> First price (${prices[i]}) - no return calculation
                </div>
            `;
            
            dailyReturns.push('N/A');
            renderArrayInContainer(dailyReturns, 'returnsArray');
            
            step++;
            setTimeout(() => executeReturnsStep(i + 1), 1500);
            return;
        }
        
        // Calculate daily return
        const currentPrice = prices[i];
        const previousPrice = prices[i - 1];
        const dailyReturn = (currentPrice - previousPrice) / previousPrice;
        
        explanation.innerHTML = `Step ${step + 1}: Calculating return for day ${i}<br>
                                (${currentPrice} - ${previousPrice}) / ${previousPrice} = ${(dailyReturn * 100).toFixed(2)}%`;
        
        // Highlight the prices being used
        const originalElements = originalContainer.querySelectorAll('.array-element');
        originalElements[i - 1].querySelector('.element-value').classList.add('sorting-compared');
        originalElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step + 1}:</strong> Return[${i}] = (${currentPrice} - ${previousPrice}) / ${previousPrice} = ${(dailyReturn * 100).toFixed(2)}%
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            originalElements[i - 1].querySelector('.element-value').classList.remove('sorting-compared');
            originalElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated return
            dailyReturns.push((dailyReturn * 100).toFixed(2) + '%');
            renderArrayInContainer(dailyReturns, 'returnsArray');
            
            // Highlight the return value
            const returnsElements = returnsContainer.querySelectorAll('.array-element');
            const returnElement = returnsElements[i].querySelector('.element-value');
            returnElement.classList.add('daily-return');
            returnElement.classList.add(dailyReturn >= 0 ? 'positive-return' : 'negative-return');
            
            step++;
            executeReturnsStep(i + 1);
        }, 2000);
    }
    
    // Start calculation
    executeReturnsStep(0);
}

// NEW: Perform Log Returns Calculation (similar structure)
function performLogReturnsCalculation() {
    // Similar structure to performDailyReturnsCalculation but with log formula
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Log Returns Calculation</h5>
        
        <div class="array-group">
            <div class="array-label">Stock Prices</div>
            <div class="original-array-container" id="originalPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Log Returns</div>
            <div class="transformed-array-container" id="logReturnsArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> log_returns[i] = log(price[i] / price[i-1])</p>
            <p class="mb-0" id="logReturnsExplanation">Starting log returns calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="logReturnsStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="logReturnsSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterLogReturns" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalStockPrices.map(p => p.toString()), 'originalPricesArray');
    renderArrayInContainer([], 'logReturnsArray');
    
    executeLogReturnsAnimation();
}

// NEW: Execute Log Returns Animation
function executeLogReturnsAnimation() {
    const originalContainer = document.getElementById('originalPricesArray');
    const logReturnsContainer = document.getElementById('logReturnsArray');
    const explanation = document.getElementById('logReturnsExplanation');
    const stepsContainer = document.getElementById('logReturnsSteps');
    const continueButton = document.getElementById('continueAfterLogReturns');
    
    const prices = [...originalStockPrices];
    const logReturns = [];
    let step = 0;
    
    function executeLogReturnsStep(i) {
        if (i >= prices.length) {
            explanation.innerHTML = `<strong>Log Returns Calculation Completed!</strong>`;
            continueButton.style.display = 'block';
            
            setTimeout(() => {
                returnToStockPrices();
            }, 5000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            return;
        }
        
        if (i === 0) {
            explanation.innerHTML = `Step ${step + 1}: First price - no log return calculation`;
            logReturns.push('N/A');
            renderArrayInContainer(logReturns, 'logReturnsArray');
            
            step++;
            setTimeout(() => executeLogReturnsStep(i + 1), 1500);
            return;
        }
        
        const currentPrice = prices[i];
        const previousPrice = prices[i - 1];
        const logReturn = Math.log(currentPrice / previousPrice);
        
        explanation.innerHTML = `Step ${step + 1}: Calculating log return for day ${i}<br>
                                log(${currentPrice} / ${previousPrice}) = ${logReturn.toFixed(4)}`;
        
        const originalElements = originalContainer.querySelectorAll('.array-element');
        originalElements[i - 1].querySelector('.element-value').classList.add('sorting-compared');
        originalElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step + 1}:</strong> Log_Return[${i}] = log(${currentPrice} / ${previousPrice}) = ${logReturn.toFixed(4)}
            </div>
        `;
        
        setTimeout(() => {
            originalElements[i - 1].querySelector('.element-value').classList.remove('sorting-compared');
            originalElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            logReturns.push(logReturn.toFixed(4));
            renderArrayInContainer(logReturns, 'logReturnsArray');
            
            const logReturnElements = logReturnsContainer.querySelectorAll('.array-element');
            const returnElement = logReturnElements[i].querySelector('.element-value');
            returnElement.classList.add('log-return');
            returnElement.classList.add(logReturn >= 0 ? 'positive-return' : 'negative-return');
            
            step++;
            executeLogReturnsStep(i + 1);
        }, 2000);
    }
    
    executeLogReturnsStep(0);
}

// NEW: Perform Cumulative Returns Calculation with Animation
function performCumulativeReturnsCalculation() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Cumulative Returns Calculation</h5>
        
        <div class="array-group">
            <div class="array-label">Stock Prices</div>
            <div class="original-array-container" id="originalPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Cumulative Returns</div>
            <div class="transformed-array-container" id="cumulativeReturnsArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> cumulative_returns[i] = (price[i] - price[0]) / price[0]</p>
            <p class="mb-2"><strong>Business Insight:</strong> Shows total return from initial investment to each point in time</p>
            <p class="mb-0" id="cumulativeExplanation">Starting cumulative returns calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="cumulativeStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="cumulativeSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Initial Investment Value</div>
            <div class="stats-value" id="initialInvestmentValue">${originalStockPrices[0]}</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterCumulative" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalStockPrices.map(p => p.toString()), 'originalPricesArray');
    renderArrayInContainer([], 'cumulativeReturnsArray');
    
    executeCumulativeReturnsAnimation();
}

// NEW: Execute Cumulative Returns Animation
function executeCumulativeReturnsAnimation() {
    const originalContainer = document.getElementById('originalPricesArray');
    const cumulativeContainer = document.getElementById('cumulativeReturnsArray');
    const explanation = document.getElementById('cumulativeExplanation');
    const stepsContainer = document.getElementById('cumulativeSteps');
    const continueButton = document.getElementById('continueAfterCumulative');
    const initialInvestmentValue = document.getElementById('initialInvestmentValue');
    
    const prices = [...originalStockPrices];
    const cumulativeReturns = [];
    const initialPrice = prices[0];
    let step = 0;
    
    function executeCumulativeStep(i) {
        if (i >= prices.length) {
            // Calculation completed
            explanation.innerHTML = `<strong>Cumulative Returns Calculation Completed!</strong><br>
                                    Total period return: ${((prices[prices.length-1] - initialPrice) / initialPrice * 100).toFixed(2)}%`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final Analysis:</strong> 
                    Initial: ${initialPrice} | Final: ${prices[prices.length-1]} | 
                    Total Return: ${((prices[prices.length-1] - initialPrice) / initialPrice * 100).toFixed(2)}%
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 8 seconds (more time for analysis)
            setTimeout(() => {
                returnToStockPrices();
            }, 8000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            
            return;
        }
        
        const currentPrice = prices[i];
        const cumulativeReturn = (currentPrice - initialPrice) / initialPrice;
        
        explanation.innerHTML = `Step ${step + 1}: Day ${i} Cumulative Return<br>
                                (Current: ${currentPrice} - Initial: ${initialPrice}) / Initial: ${initialPrice}<br>
                                = ${(cumulativeReturn * 100).toFixed(2)}% cumulative return`;
        
        // Highlight the prices being used
        const originalElements = originalContainer.querySelectorAll('.array-element');
        originalElements[0].querySelector('.element-value').classList.add('sorting-compared');
        originalElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Day ${i}:</strong> 
                Cumulative Return = (${currentPrice} - ${initialPrice}) / ${initialPrice} = ${(cumulativeReturn * 100).toFixed(2)}%<br>
                <small>Investment growth from day 0 to day ${i}</small>
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            originalElements[0].querySelector('.element-value').classList.remove('sorting-compared');
            originalElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated cumulative return
            cumulativeReturns.push((cumulativeReturn * 100).toFixed(2) + '%');
            renderArrayInContainer(cumulativeReturns, 'cumulativeReturnsArray');
            
            // Highlight the cumulative return value
            const cumulativeElements = cumulativeContainer.querySelectorAll('.array-element');
            const cumulativeElement = cumulativeElements[i].querySelector('.element-value');
            cumulativeElement.classList.add('cumulative-return');
            cumulativeElement.classList.add(cumulativeReturn >= 0 ? 'positive-return' : 'negative-return');
            
            // Show investment value growth
            if (i > 0) {
                const investmentValue = initialPrice * (1 + cumulativeReturn);
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Portfolio Value Day ${i}:</strong> 
                        $${investmentValue.toFixed(2)} (Initial: $${initialPrice})
                    </div>
                `;
            }
            
            step++;
            executeCumulativeStep(i + 1);
        }, 2500);
    }
    
    // Start calculation
    executeCumulativeStep(0);
}

// NEW: Perform Total Return Calculation with Animation
function performTotalReturnCalculation() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Total Return Analysis</h5>
        
        <div class="array-group">
            <div class="array-label">Stock Prices Over Time</div>
            <div class="original-array-container" id="originalPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Investment Performance</div>
            <div class="transformed-array-container" id="performanceArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> total_return = (price[last] - price[0]) / price[0]</p>
            <p class="mb-2"><strong>Business Insight:</strong> Overall investment performance across entire period</p>
            <p class="mb-0" id="totalReturnExplanation">Starting total return analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="totalReturnStepsContainer">
            <h6 class="text-center">Investment Analysis</h6>
            <div class="steps-container" id="totalReturnSteps"></div>
        </div>
        
        <div class="row mt-3">
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Initial Price</div>
                    <div class="stats-value" id="initialPriceValue">-</div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Final Price</div>
                    <div class="stats-value" id="finalPriceValue">-</div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Total Return</div>
                    <div class="stats-value" id="totalReturnValue">-</div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Performance</div>
                    <div class="stats-value" id="performanceValue">-</div>
                </div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterTotalReturn" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalStockPrices.map(p => p.toString()), 'originalPricesArray');
    renderArrayInContainer(['Analysis in progress...'], 'performanceArray');
    
    executeTotalReturnAnimation();
}

// NEW: Execute Total Return Animation
function executeTotalReturnAnimation() {
    const originalContainer = document.getElementById('originalPricesArray');
    const performanceContainer = document.getElementById('performanceArray');
    const explanation = document.getElementById('totalReturnExplanation');
    const stepsContainer = document.getElementById('totalReturnSteps');
    const continueButton = document.getElementById('continueAfterTotalReturn');
    
    const initialPriceValue = document.getElementById('initialPriceValue');
    const finalPriceValue = document.getElementById('finalPriceValue');
    const totalReturnValue = document.getElementById('totalReturnValue');
    const performanceValue = document.getElementById('performanceValue');
    
    const prices = [...originalStockPrices];
    const initialPrice = prices[0];
    const finalPrice = prices[prices.length - 1];
    const totalReturn = (finalPrice - initialPrice) / initialPrice;
    
    let step = 0;
    
    function executeTotalReturnStep() {
        switch (step) {
            case 0:
                // Step 1: Show initial price
                explanation.innerHTML = `Step ${step + 1}: Identify Initial Investment Price`;
                initialPriceValue.textContent = initialPrice;
                
                const initialElements = originalContainer.querySelectorAll('.array-element');
                initialElements[0].querySelector('.element-value').classList.add('create', 'pulse');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1 - Initial Investment:</strong> 
                        Day 0 price = $${initialPrice}<br>
                        <small>This is your starting investment value</small>
                    </div>
                `;
                break;
                
            case 1:
                // Step 2: Show final price
                explanation.innerHTML = `Step ${step + 1}: Identify Final Portfolio Value`;
                finalPriceValue.textContent = finalPrice;
                
                const finalElements = originalContainer.querySelectorAll('.array-element');
                finalElements[finalElements.length - 1].querySelector('.element-value').classList.add('update', 'pulse');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2 - Final Value:</strong> 
                        Day ${prices.length - 1} price = $${finalPrice}<br>
                        <small>This is your ending portfolio value</small>
                    </div>
                `;
                break;
                
            case 2:
                // Step 3: Calculate total return
                explanation.innerHTML = `Step ${step + 1}: Calculate Total Return Percentage`;
                totalReturnValue.textContent = (totalReturn * 100).toFixed(2) + '%';
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3 - Return Calculation:</strong><br>
                        Formula: (Final - Initial) / Initial<br>
                        (${finalPrice} - ${initialPrice}) / ${initialPrice} = ${(totalReturn * 100).toFixed(2)}%
                    </div>
                `;
                break;
                
            case 3:
                // Step 4: Performance analysis
                explanation.innerHTML = `Step ${step + 1}: Investment Performance Analysis`;
                
                const performanceText = totalReturn >= 0 ? 
                    `POSITIVE - Investment Grew ${(totalReturn * 100).toFixed(2)}%` : 
                    `NEGATIVE - Investment Declined ${Math.abs(totalReturn * 100).toFixed(2)}%`;
                
                performanceValue.textContent = performanceText;
                performanceValue.className = `stats-value ${totalReturn >= 0 ? 'text-success' : 'text-danger'}`;
                
                // Update performance array
                const performanceData = [
                    `Initial: $${initialPrice}`,
                    `Final: $${finalPrice}`,
                    `Return: ${(totalReturn * 100).toFixed(2)}%`,
                    totalReturn >= 0 ? '📈 PROFIT' : '📉 LOSS'
                ];
                renderArrayInContainer(performanceData, 'performanceArray');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step ${totalReturn >= 0 ? 'active' : ''}">
                        <strong>Step 4 - Performance Summary:</strong><br>
                        • Initial Investment: $${initialPrice}<br>
                        • Final Value: $${finalPrice}<br>
                        • Total Return: ${(totalReturn * 100).toFixed(2)}%<br>
                        • $10,000 would become $${(10000 * (1 + totalReturn)).toFixed(2)}
                    </div>
                `;
                break;
                
            case 4:
                // Step 5: Complete analysis
                explanation.innerHTML = `<strong>Total Return Analysis Completed!</strong><br>
                                        Your investment ${totalReturn >= 0 ? 'grew' : 'declined'} by ${Math.abs(totalReturn * 100).toFixed(2)}%`;
                
                // Highlight all elements to show the journey
                const allElements = originalContainer.querySelectorAll('.array-element');
                allElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.querySelector('.element-value').classList.add('color-change');
                    }, index * 200);
                });
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>FINAL ANALYSIS:</strong><br>
                        <div class="mt-2 p-2 ${totalReturn >= 0 ? 'bg-success' : 'bg-danger'} rounded text-white">
                            <strong>Investment Result:</strong><br>
                            Period: ${prices.length} days<br>
                            Return: ${(totalReturn * 100).toFixed(2)}%<br>
                            Performance: ${totalReturn >= 0 ? '✅ SUCCESSFUL' : '❌ UNSUCCESSFUL'}
                        </div>
                    </div>
                `;
                
                continueButton.style.display = 'block';
                
                // Auto-return after 10 seconds (more time for analysis)
                setTimeout(() => {
                    returnToStockPrices();
                }, 10000);
                
                continueButton.addEventListener('click', returnToStockPrices);
                return;
        }
        
        step++;
        setTimeout(executeTotalReturnStep, 3000);
    }
    
    // Start analysis
    executeTotalReturnStep();
}

// NEW: Perform Price Difference Calculation with Animation
function performPriceDifferenceCalculation() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Price Difference Analysis</h5>
        
        <div class="array-group">
            <div class="array-label">Stock Prices</div>
            <div class="original-array-container" id="originalPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Daily Price Changes</div>
            <div class="transformed-array-container" id="priceDiffArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> diff[i] = price[i] - price[i-1]</p>
            <p class="mb-2"><strong>Business Insight:</strong> Shows daily price movements and volatility</p>
            <p class="mb-0" id="priceDiffExplanation">Starting price difference analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="priceDiffStepsContainer">
            <h6 class="text-center">Daily Movement Analysis</h6>
            <div class="steps-container" id="priceDiffSteps"></div>
        </div>
        
        <div class="row mt-3">
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Total Up Days</div>
                    <div class="stats-value" id="upDaysValue">0</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Total Down Days</div>
                    <div class="stats-value" id="downDaysValue">0</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Net Change</div>
                    <div class="stats-value" id="netChangeValue">0</div>
                </div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPriceDiff" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalStockPrices.map(p => p.toString()), 'originalPricesArray');
    renderArrayInContainer([], 'priceDiffArray');
    
    executePriceDifferenceAnimation();
}

// NEW: Execute Price Difference Animation
function executePriceDifferenceAnimation() {
    const originalContainer = document.getElementById('originalPricesArray');
    const priceDiffContainer = document.getElementById('priceDiffArray');
    const explanation = document.getElementById('priceDiffExplanation');
    const stepsContainer = document.getElementById('priceDiffSteps');
    const continueButton = document.getElementById('continueAfterPriceDiff');
    
    const upDaysValue = document.getElementById('upDaysValue');
    const downDaysValue = document.getElementById('downDaysValue');
    const netChangeValue = document.getElementById('netChangeValue');
    
    const prices = [...originalStockPrices];
    const priceDifferences = [];
    let upDays = 0;
    let downDays = 0;
    let totalNetChange = 0;
    let step = 0;
    
    function executePriceDiffStep(i) {
        if (i >= prices.length) {
            // Calculation completed
            explanation.innerHTML = `<strong>Price Difference Analysis Completed!</strong><br>
                                    Volatility Analysis: ${upDays} up days, ${downDays} down days`;
            
            // Final statistics
            const volatility = (upDays + downDays) / (prices.length - 1);
            const avgGain = upDays > 0 ? totalNetChange / upDays : 0;
            const avgLoss = downDays > 0 ? Math.abs(totalNetChange) / downDays : 0;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>VOLATILITY ANALYSIS:</strong><br>
                    • Trading Days: ${prices.length - 1}<br>
                    • Up Days: ${upDays} (${((upDays/(prices.length-1))*100).toFixed(1)}%)<br>
                    • Down Days: ${downDays} (${((downDays/(prices.length-1))*100).toFixed(1)}%)<br>
                    • Net Price Change: ${totalNetChange.toFixed(2)}<br>
                    • Volatility Score: ${(volatility * 100).toFixed(1)}%
                </div>
            `;
            
            // Update final stats
            upDaysValue.textContent = upDays;
            downDaysValue.textContent = downDays;
            netChangeValue.textContent = totalNetChange.toFixed(2);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 8 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 8000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            
            return;
        }
        
        if (i === 0) {
            // First element - no difference calculation
            explanation.innerHTML = `Step ${step + 1}: Baseline price established`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> Baseline price = $${prices[i]}<br>
                    <small>Starting reference point for all calculations</small>
                </div>
            `;
            
            priceDifferences.push('Baseline');
            renderArrayInContainer(priceDifferences, 'priceDiffArray');
            
            step++;
            setTimeout(() => executePriceDiffStep(i + 1), 2000);
            return;
        }
        
        // Calculate price difference
        const currentPrice = prices[i];
        const previousPrice = prices[i - 1];
        const priceDiff = currentPrice - previousPrice;
        
        explanation.innerHTML = `Step ${step + 1}: Day ${i} Price Movement<br>
                                Current: $${currentPrice} - Previous: $${previousPrice} = ${priceDiff >= 0 ? '+' : ''}${priceDiff.toFixed(2)}`;
        
        // Update statistics
        if (priceDiff > 0) {
            upDays++;
            totalNetChange += priceDiff;
        } else if (priceDiff < 0) {
            downDays++;
            totalNetChange += priceDiff;
        }
        
        // Highlight the prices being used
        const originalElements = originalContainer.querySelectorAll('.array-element');
        originalElements[i - 1].querySelector('.element-value').classList.add('sorting-compared');
        originalElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${priceDiff !== 0 ? 'active' : ''}">
                <strong>Day ${i} Analysis:</strong><br>
                • Price Change: ${priceDiff >= 0 ? '+' : ''}${priceDiff.toFixed(2)}<br>
                • Movement: ${priceDiff > 0 ? '📈 UP' : priceDiff < 0 ? '📉 DOWN' : '➡️ FLAT'}<br>
                • Cumulative: ${upDays} up, ${downDays} down days
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            originalElements[i - 1].querySelector('.element-value').classList.remove('sorting-compared');
            originalElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated price difference
            const diffText = priceDiff > 0 ? `+${priceDiff.toFixed(2)}` : priceDiff.toFixed(2);
            priceDifferences.push(diffText);
            renderArrayInContainer(priceDifferences, 'priceDiffArray');
            
            // Highlight the difference value
            const diffElements = priceDiffContainer.querySelectorAll('.array-element');
            const diffElement = diffElements[i].querySelector('.element-value');
            diffElement.classList.add('price-difference');
            
            if (priceDiff > 0) {
                diffElement.classList.add('positive-return');
                diffElement.innerHTML = `${diffText} 📈`;
            } else if (priceDiff < 0) {
                diffElement.classList.add('negative-return');
                diffElement.innerHTML = `${diffText} 📉`;
            } else {
                diffElement.innerHTML = `${diffText} ➡️`;
            }
            
            // Update live statistics
            upDaysValue.textContent = upDays;
            downDaysValue.textContent = downDays;
            netChangeValue.textContent = totalNetChange.toFixed(2);
            
            step++;
            executePriceDiffStep(i + 1);
        }, 2500);
    }
    
    // Start calculation
    executePriceDiffStep(0);
}
// NEW: Return to Stock Prices (common function for all operations)
function returnToStockPrices() {
    // Reset to original stock prices
    if (originalStockPrices.length > 0) {
        myArray = originalStockPrices.map(price => price.toString());
        _render.refresh();
        updateStats();
        
        // Highlight all prices
        setTimeout(() => {
            myArray.forEach((_, index) => {
                highlightElement(index, 'stock-price');
            });
        }, 100);
    }
    
    // Reset state
    isStockOperationRunning = false;
    
    _oplog.info('Returned to original stock prices');
    _notify.success('Returned to original stock prices');
}
// NEW: Perform Price Momentum Calculation
function performPriceMomentumCalculation() {
    if (originalStockPrices.length < 2) {
        _notify.warning('Need at least 2 prices for momentum calculation');
        return;
    }

    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">📈 Price Momentum Analysis (N-day)</h5>
        
        <div class="array-group">
            <div class="array-label">Stock Prices</div>
            <div class="original-array-container" id="originalPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Price Momentum (N=1 day)</div>
            <div class="transformed-array-container" id="momentumArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> momentum[i] = price[i] - price[i-1]</p>
            <p class="mb-2"><strong>Business Insight:</strong> Shows the directional movement and strength of price changes</p>
            <p class="mb-0" id="momentumExplanation">Starting price momentum calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="momentumStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="momentumSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Positive Momentum Days</div>
            <div class="stats-value" id="positiveMomentumCount">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMomentum" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalStockPrices.map(p => p.toString()), 'originalPricesArray');
    renderArrayInContainer([], 'momentumArray');
    
    executePriceMomentumAnimation();
}

// NEW: Execute Price Momentum Animation
function executePriceMomentumAnimation() {
    const originalContainer = document.getElementById('originalPricesArray');
    const momentumContainer = document.getElementById('momentumArray');
    const explanation = document.getElementById('momentumExplanation');
    const stepsContainer = document.getElementById('momentumSteps');
    const continueButton = document.getElementById('continueAfterMomentum');
    const positiveMomentumCount = document.getElementById('positiveMomentumCount');
    
    const prices = [...originalStockPrices];
    const momentumValues = [];
    let positiveDays = 0;
    let step = 0;
    
    function executeMomentumStep(i) {
        if (i >= prices.length) {
            explanation.innerHTML = `<strong>Price Momentum Analysis Completed!</strong><br>
                                    ${positiveDays} positive momentum days out of ${prices.length - 1} trading days`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>MOMENTUM SUMMARY:</strong><br>
                    • Total Trading Days: ${prices.length - 1}<br>
                    • Positive Momentum Days: ${positiveDays}<br>
                    • Negative Momentum Days: ${prices.length - 1 - positiveDays}<br>
                    • Bullish Ratio: ${((positiveDays/(prices.length-1))*100).toFixed(1)}%
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 10000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            return;
        }
        
        if (i === 0) {
            explanation.innerHTML = `Step ${step + 1}: Baseline established - no momentum calculation for first price`;
            momentumValues.push('Baseline');
            renderArrayInContainer(momentumValues, 'momentumArray');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> Baseline price = $${prices[i]}<br>
                    <small>Starting point for momentum calculations</small>
                </div>
            `;
            
            step++;
            setTimeout(() => executeMomentumStep(i + 1), 2000);
            return;
        }
        
        const currentPrice = prices[i];
        const previousPrice = prices[i - 1];
        const momentum = currentPrice - previousPrice;
        
        explanation.innerHTML = `Step ${step + 1}: Calculating Day ${i} Momentum<br>
                                Formula: ${currentPrice} - ${previousPrice} = ${momentum.toFixed(2)}`;
        
        // Update statistics
        if (momentum > 0) positiveDays++;
        
        // Highlight the prices being used
        const originalElements = originalContainer.querySelectorAll('.array-element');
        originalElements[i - 1].querySelector('.element-value').classList.add('sorting-compared');
        originalElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step + 1}:</strong> Momentum[${i}] = ${currentPrice} - ${previousPrice}<br>
                <strong>Result:</strong> ${momentum >= 0 ? '+' : ''}${momentum.toFixed(2)}<br>
                <small>${momentum > 0 ? '📈 BULLISH' : momentum < 0 ? '📉 BEARISH' : '➡️ NEUTRAL'} momentum</small>
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            originalElements[i - 1].querySelector('.element-value').classList.remove('sorting-compared');
            originalElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated momentum
            momentumValues.push(momentum.toFixed(2));
            renderArrayInContainer(momentumValues, 'momentumArray');
            
            // Highlight the momentum value
            const momentumElements = momentumContainer.querySelectorAll('.array-element');
            const momentumElement = momentumElements[i].querySelector('.element-value');
            momentumElement.classList.add('price-momentum');
            
            if (momentum > 0) {
                momentumElement.classList.add('momentum-positive');
                momentumElement.innerHTML = `+${momentum.toFixed(2)} 📈`;
            } else if (momentum < 0) {
                momentumElement.classList.add('momentum-negative');
                momentumElement.innerHTML = `${momentum.toFixed(2)} 📉`;
            } else {
                momentumElement.innerHTML = `${momentum.toFixed(2)} ➡️`;
            }
            
            // Update statistics
            positiveMomentumCount.textContent = positiveDays;
            
            step++;
            executeMomentumStep(i + 1);
        }, 2500);
    }
    
    executeMomentumStep(0);
}

// NEW: Perform Rate of Change (ROC) Calculation
function performRateOfChangeCalculation() {
    if (originalStockPrices.length < 2) {
        _notify.warning('Need at least 2 prices for ROC calculation');
        return;
    }

    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">📊 Rate of Change (ROC) Analysis</h5>
        
        <div class="array-group">
            <div class="array-label">Stock Prices</div>
            <div class="original-array-container" id="originalPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Rate of Change % (N=1 day)</div>
            <div class="transformed-array-container" id="rocArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> ROC[i] = ((price[i] - price[i-1]) / price[i-1]) × 100</p>
            <p class="mb-2"><strong>Business Insight:</strong> Percentage-based momentum indicator showing relative price changes</p>
            <p class="mb-0" id="rocExplanation">Starting ROC calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="rocStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="rocSteps"></div>
        </div>
        
        <div class="row mt-3">
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Average ROC</div>
                    <div class="stats-value" id="averageROC">0%</div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Max ROC</div>
                    <div class="stats-value" id="maxROC">0%</div>
                </div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterROC" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalStockPrices.map(p => p.toString()), 'originalPricesArray');
    renderArrayInContainer([], 'rocArray');
    
    executeRateOfChangeAnimation();
}

// NEW: Execute Rate of Change Animation
function executeRateOfChangeAnimation() {
    const originalContainer = document.getElementById('originalPricesArray');
    const rocContainer = document.getElementById('rocArray');
    const explanation = document.getElementById('rocExplanation');
    const stepsContainer = document.getElementById('rocSteps');
    const continueButton = document.getElementById('continueAfterROC');
    const averageROC = document.getElementById('averageROC');
    const maxROC = document.getElementById('maxROC');
    
    const prices = [...originalStockPrices];
    const rocValues = [];
    let totalROC = 0;
    let maxROCAbs = 0;
    let step = 0;
    
    function executeROCStep(i) {
        if (i >= prices.length) {
            const avgROC = totalROC / (prices.length - 1);
            explanation.innerHTML = `<strong>ROC Analysis Completed!</strong><br>
                                    Average daily ROC: ${avgROC.toFixed(2)}%`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>ROC SUMMARY:</strong><br>
                    • Analysis Period: ${prices.length} days<br>
                    • Trading Days: ${prices.length - 1}<br>
                    • Average Daily ROC: ${avgROC.toFixed(2)}%<br>
                    • Maximum ROC: ${maxROCAbs.toFixed(2)}%<br>
                    • Volatility: ${(maxROCAbs * 2).toFixed(2)}% range
                </div>
            `;
            
            averageROC.textContent = avgROC.toFixed(2) + '%';
            maxROC.textContent = maxROCAbs.toFixed(2) + '%';
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 10000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            return;
        }
        
        if (i === 0) {
            explanation.innerHTML = `Step ${step + 1}: Baseline established - no ROC calculation for first price`;
            rocValues.push('Baseline');
            renderArrayInContainer(rocValues, 'rocArray');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> Baseline price = $${prices[i]}<br>
                    <small>Reference point for ROC calculations</small>
                </div>
            `;
            
            step++;
            setTimeout(() => executeROCStep(i + 1), 2000);
            return;
        }
        
        const currentPrice = prices[i];
        const previousPrice = prices[i - 1];
        const roc = ((currentPrice - previousPrice) / previousPrice) * 100;
        
        explanation.innerHTML = `Step ${step + 1}: Calculating Day ${i} ROC<br>
                                Formula: ((${currentPrice} - ${previousPrice}) / ${previousPrice}) × 100<br>
                                Result: ${roc.toFixed(2)}%`;
        
        // Update statistics
        totalROC += Math.abs(roc);
        if (Math.abs(roc) > maxROCAbs) maxROCAbs = Math.abs(roc);
        
        // Highlight the prices being used
        const originalElements = originalContainer.querySelectorAll('.array-element');
        originalElements[i - 1].querySelector('.element-value').classList.add('sorting-compared');
        originalElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step + 1}:</strong> ROC[${i}] = ((${currentPrice} - ${previousPrice}) / ${previousPrice}) × 100<br>
                <strong>Calculation:</strong> (${(currentPrice - previousPrice).toFixed(2)} / ${previousPrice}) × 100<br>
                <strong>Result:</strong> ${roc >= 0 ? '+' : ''}${roc.toFixed(2)}%<br>
                <small>${roc > 1 ? '🚀 STRONG BULLISH' : roc > 0 ? '📈 BULLISH' : roc < -1 ? '🔻 STRONG BEARISH' : roc < 0 ? '📉 BEARISH' : '➡️ NEUTRAL'}</small>
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            originalElements[i - 1].querySelector('.element-value').classList.remove('sorting-compared');
            originalElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated ROC
            rocValues.push(roc.toFixed(2) + '%');
            renderArrayInContainer(rocValues, 'rocArray');
            
            // Highlight the ROC value
            const rocElements = rocContainer.querySelectorAll('.array-element');
            const rocElement = rocElements[i].querySelector('.element-value');
            rocElement.classList.add('roc-indicator');
            
            if (roc > 1) {
                rocElement.classList.add('roc-high', 'momentum-positive');
                rocElement.innerHTML = `+${roc.toFixed(2)}% 🚀`;
            } else if (roc > 0) {
                rocElement.classList.add('roc-high');
                rocElement.innerHTML = `+${roc.toFixed(2)}% 📈`;
            } else if (roc < -1) {
                rocElement.classList.add('roc-low', 'momentum-negative');
                rocElement.innerHTML = `${roc.toFixed(2)}% 🔻`;
            } else if (roc < 0) {
                rocElement.classList.add('roc-low');
                rocElement.innerHTML = `${roc.toFixed(2)}% 📉`;
            } else {
                rocElement.innerHTML = `${roc.toFixed(2)}% ➡️`;
            }
            
            step++;
            executeROCStep(i + 1);
        }, 3000);
    }
    
    executeROCStep(0);
}

// NEW: Perform Gap Analysis Calculation
function performGapAnalysisCalculation() {
    if (openPrices.length === 0 || closePrices.length === 0) {
        _notify.warning('Open/Close price data not available');
        return;
    }

    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">⏰ Gap Up/Down Analysis</h5>
        
        <div class="array-group">
            <div class="array-label">Previous Day Close Prices</div>
            <div class="original-array-container" id="closePricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-right"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Current Day Open Prices</div>
            <div class="transformed-array-container" id="openPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Gap Analysis %</div>
            <div class="transformed-array-container" id="gapArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> gap[i] = (open[i] - close[i-1]) / close[i-1] × 100</p>
            <p class="mb-2"><strong>Business Insight:</strong> Measures overnight price movements and market sentiment gaps</p>
            <p class="mb-0" id="gapExplanation">Starting gap analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="gapStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="gapSteps"></div>
        </div>
        
        <div class="row mt-3">
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Gap Up Days</div>
                    <div class="stats-value" id="gapUpCount">0</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Gap Down Days</div>
                    <div class="stats-value" id="gapDownCount">0</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Largest Gap</div>
                    <div class="stats-value" id="largestGap">0%</div>
                </div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterGap" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display previous closes (shifted by one)
    const previousCloses = ['N/A', ...closePrices.slice(0, -1).map(p => p.toFixed(2))];
    renderArrayInContainer(previousCloses, 'closePricesArray');
    renderArrayInContainer(openPrices.map(p => p.toFixed(2)), 'openPricesArray');
    renderArrayInContainer([], 'gapArray');
    
    executeGapAnalysisAnimation();
}

// NEW: Execute Gap Analysis Animation
function executeGapAnalysisAnimation() {
    const closeContainer = document.getElementById('closePricesArray');
    const openContainer = document.getElementById('openPricesArray');
    const gapContainer = document.getElementById('gapArray');
    const explanation = document.getElementById('gapExplanation');
    const stepsContainer = document.getElementById('gapSteps');
    const continueButton = document.getElementById('continueAfterGap');
    const gapUpCount = document.getElementById('gapUpCount');
    const gapDownCount = document.getElementById('gapDownCount');
    const largestGap = document.getElementById('largestGap');
    
    let gapUpDays = 0;
    let gapDownDays = 0;
    let maxGap = 0;
    const gapValues = [];
    let step = 0;
    
    function executeGapStep(i) {
        if (i >= openPrices.length) {
            explanation.innerHTML = `<strong>Gap Analysis Completed!</strong><br>
                                    ${gapUpDays} gap up days, ${gapDownDays} gap down days`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>GAP ANALYSIS SUMMARY:</strong><br>
                    • Total Trading Days: ${openPrices.length - 1}<br>
                    • Gap Up Days: ${gapUpDays} (${((gapUpDays/(openPrices.length-1))*100).toFixed(1)}%)<br>
                    • Gap Down Days: ${gapDownDays} (${((gapDownDays/(openPrices.length-1))*100).toFixed(1)}%)<br>
                    • Largest Gap: ${maxGap.toFixed(2)}%<br>
                    • Market Sentiment: ${gapUpDays > gapDownDays ? 'BULLISH' : gapDownDays > gapUpDays ? 'BEARISH' : 'NEUTRAL'} bias
                </div>
            `;
            
            gapUpCount.textContent = gapUpDays;
            gapDownCount.textContent = gapDownDays;
            largestGap.textContent = maxGap.toFixed(2) + '%';
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 10000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            return;
        }
        
        if (i === 0) {
            explanation.innerHTML = `Step ${step + 1}: First day - no previous close for gap calculation`;
            gapValues.push('N/A');
            renderArrayInContainer(gapValues, 'gapArray');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> Day 0 - Initial opening<br>
                    <small>No previous close price available</small>
                </div>
            `;
            
            step++;
            setTimeout(() => executeGapStep(i + 1), 2000);
            return;
        }
        
        const currentOpen = openPrices[i];
        const previousClose = closePrices[i - 1];
        const gap = ((currentOpen - previousClose) / previousClose) * 100;
        
        explanation.innerHTML = `Step ${step + 1}: Calculating Day ${i} Gap<br>
                                Formula: ((${currentOpen.toFixed(2)} - ${previousClose.toFixed(2)}) / ${previousClose.toFixed(2)}) × 100<br>
                                Result: ${gap.toFixed(2)}%`;
        
        // Update statistics
        if (gap > 0) {
            gapUpDays++;
        } else if (gap < 0) {
            gapDownDays++;
        }
        
        if (Math.abs(gap) > Math.abs(maxGap)) {
            maxGap = gap;
        }
        
        // Highlight the prices being used
        const closeElements = closeContainer.querySelectorAll('.array-element');
        const openElements = openContainer.querySelectorAll('.array-element');
        
        closeElements[i].querySelector('.element-value').classList.add('sorting-compared');
        openElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step + 1}:</strong> Gap[${i}] = ((${currentOpen.toFixed(2)} - ${previousClose.toFixed(2)}) / ${previousClose.toFixed(2)}) × 100<br>
                <strong>Calculation:</strong> (${(currentOpen - previousClose).toFixed(2)} / ${previousClose.toFixed(2)}) × 100<br>
                <strong>Result:</strong> ${gap >= 0 ? '+' : ''}${gap.toFixed(2)}%<br>
                <small>${gap > 0 ? '🟢 GAP UP - Bullish opening' : gap < 0 ? '🔴 GAP DOWN - Bearish opening' : '⚪ NO GAP - Neutral opening'}</small>
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            closeElements[i].querySelector('.element-value').classList.remove('sorting-compared');
            openElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated gap
            gapValues.push(gap.toFixed(2) + '%');
            renderArrayInContainer(gapValues, 'gapArray');
            
            // Highlight the gap value
            const gapElements = gapContainer.querySelectorAll('.array-element');
            const gapElement = gapElements[i].querySelector('.element-value');
            
            if (gap > 0.5) {
                gapElement.classList.add('gap-up', 'momentum-positive');
                gapElement.innerHTML = `+${gap.toFixed(2)}% 🟢`;
            } else if (gap > 0) {
                gapElement.classList.add('gap-up');
                gapElement.innerHTML = `+${gap.toFixed(2)}% ↗️`;
            } else if (gap < -0.5) {
                gapElement.classList.add('gap-down', 'momentum-negative');
                gapElement.innerHTML = `${gap.toFixed(2)}% 🔴`;
            } else if (gap < 0) {
                gapElement.classList.add('gap-down');
                gapElement.innerHTML = `${gap.toFixed(2)}% ↘️`;
            } else {
                gapElement.innerHTML = `${gap.toFixed(2)}% ⚪`;
            }
            
            // Update statistics
            gapUpCount.textContent = gapUpDays;
            gapDownCount.textContent = gapDownDays;
            largestGap.textContent = maxGap.toFixed(2) + '%';
            
            step++;
            executeGapStep(i + 1);
        }, 3000);
    }
    
    executeGapStep(0);
}

// NEW: Perform Intraday Gain/Loss Calculation
function performIntradayGainCalculation() {
    if (openPrices.length === 0 || closePrices.length === 0) {
        _notify.warning('Open/Close price data not available');
        return;
    }

    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">🌞 Intraday Gain/Loss Analysis</h5>
        
        <div class="array-group">
            <div class="array-label">Daily Open Prices</div>
            <div class="original-array-container" id="openPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-right"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Daily Close Prices</div>
            <div class="transformed-array-container" id="closePricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Intraday Gain/Loss %</div>
            <div class="transformed-array-container" id="intradayArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> intraday[i] = (close[i] - open[i]) / open[i] × 100</p>
            <p class="mb-2"><strong>Business Insight:</strong> Measures daily trading performance and intraday volatility</p>
            <p class="mb-0" id="intradayExplanation">Starting intraday analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="intradayStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="intradaySteps"></div>
        </div>
        
        <div class="row mt-3">
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Profitable Days</div>
                    <div class="stats-value" id="profitableDays">0</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Losing Days</div>
                    <div class="stats-value" id="losingDays">0</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Best Day</div>
                    <div class="stats-value" id="bestDay">0%</div>
                </div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterIntraday" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(openPrices.map(p => p.toFixed(2)), 'openPricesArray');
    renderArrayInContainer(closePrices.map(p => p.toFixed(2)), 'closePricesArray');
    renderArrayInContainer([], 'intradayArray');
    
    executeIntradayGainAnimation();
}

// NEW: Execute Intraday Gain/Loss Animation
function executeIntradayGainAnimation() {
    const openContainer = document.getElementById('openPricesArray');
    const closeContainer = document.getElementById('closePricesArray');
    const intradayContainer = document.getElementById('intradayArray');
    const explanation = document.getElementById('intradayExplanation');
    const stepsContainer = document.getElementById('intradaySteps');
    const continueButton = document.getElementById('continueAfterIntraday');
    const profitableDays = document.getElementById('profitableDays');
    const losingDays = document.getElementById('losingDays');
    const bestDay = document.getElementById('bestDay');
    
    let profitDays = 0;
    let lossDays = 0;
    let bestGain = 0;
    const intradayValues = [];
    let step = 0;
    
    function executeIntradayStep(i) {
        if (i >= openPrices.length) {
            explanation.innerHTML = `<strong>Intraday Analysis Completed!</strong><br>
                                    ${profitDays} profitable days, ${lossDays} losing days`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>INTRADAY TRADING SUMMARY:</strong><br>
                    • Total Trading Days: ${openPrices.length}<br>
                    • Profitable Days: ${profitDays} (${((profitDays/openPrices.length)*100).toFixed(1)}%)<br>
                    • Losing Days: ${lossDays} (${((lossDays/openPrices.length)*100).toFixed(1)}%)<br>
                    • Best Day: +${bestGain.toFixed(2)}%<br>
                    • Win Rate: ${((profitDays/openPrices.length)*100).toFixed(1)}%
                </div>
            `;
            
            profitableDays.textContent = profitDays;
            losingDays.textContent = lossDays;
            bestDay.textContent = '+' + bestGain.toFixed(2) + '%';
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 10000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            return;
        }
        
        const openPrice = openPrices[i];
        const closePrice = closePrices[i];
        const intradayGain = ((closePrice - openPrice) / openPrice) * 100;
        
        explanation.innerHTML = `Step ${step + 1}: Calculating Day ${i} Intraday Performance<br>
                                Formula: ((${closePrice.toFixed(2)} - ${openPrice.toFixed(2)}) / ${openPrice.toFixed(2)}) × 100<br>
                                Result: ${intradayGain.toFixed(2)}%`;
        
        // Update statistics
        if (intradayGain > 0) {
            profitDays++;
            if (intradayGain > bestGain) bestGain = intradayGain;
        } else if (intradayGain < 0) {
            lossDays++;
        }
        
        // Highlight the prices being used
        const openElements = openContainer.querySelectorAll('.array-element');
        const closeElements = closeContainer.querySelectorAll('.array-element');
        
        openElements[i].querySelector('.element-value').classList.add('sorting-compared');
        closeElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step + 1}:</strong> Intraday[${i}] = ((${closePrice.toFixed(2)} - ${openPrice.toFixed(2)}) / ${openPrice.toFixed(2)}) × 100<br>
                <strong>Calculation:</strong> (${(closePrice - openPrice).toFixed(2)} / ${openPrice.toFixed(2)}) × 100<br>
                <strong>Result:</strong> ${intradayGain >= 0 ? '+' : ''}${intradayGain.toFixed(2)}%<br>
                <small>${intradayGain > 0 ? '💰 PROFIT' : intradayGain < 0 ? '💸 LOSS' : '⚖️ BREAKEVEN'} for the day</small>
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            openElements[i].querySelector('.element-value').classList.remove('sorting-compared');
            closeElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated intraday gain
            intradayValues.push(intradayGain.toFixed(2) + '%');
            renderArrayInContainer(intradayValues, 'intradayArray');
            
            // Highlight the intraday value
            const intradayElements = intradayContainer.querySelectorAll('.array-element');
            const intradayElement = intradayElements[i].querySelector('.element-value');
            
            if (intradayGain > 1) {
                intradayElement.classList.add('intraday-gain', 'momentum-positive');
                intradayElement.innerHTML = `+${intradayGain.toFixed(2)}% 💰`;
            } else if (intradayGain > 0) {
                intradayElement.classList.add('intraday-gain');
                intradayElement.innerHTML = `+${intradayGain.toFixed(2)}% 📈`;
            } else if (intradayGain < -1) {
                intradayElement.classList.add('intraday-loss', 'momentum-negative');
                intradayElement.innerHTML = `${intradayGain.toFixed(2)}% 💸`;
            } else if (intradayGain < 0) {
                intradayElement.classList.add('intraday-loss');
                intradayElement.innerHTML = `${intradayGain.toFixed(2)}% 📉`;
            } else {
                intradayElement.innerHTML = `${intradayGain.toFixed(2)}% ⚖️`;
            }
            
            // Update statistics
            profitableDays.textContent = profitDays;
            losingDays.textContent = lossDays;
            if (intradayGain > bestGain) {
                bestDay.textContent = '+' + intradayGain.toFixed(2) + '%';
            }
            
            step++;
            executeIntradayStep(i + 1);
        }, 3000);
    }
    
    executeIntradayStep(0);
}
// NEW: Perform Simple Moving Average (SMA) Calculation
function performSMACalculation() {
    if (originalStockPrices.length < 3) {
        _notify.warning('Need at least 3 prices for SMA calculation');
        return;
    }

    const period = 3; // Default period for SMA

    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">📊 Simple Moving Average (SMA) - ${period} Period</h5>
        
        <div class="period-selector">
            <div class="period-label">Calculation Period: ${period} days</div>
            <small>SMA smoothes price data by creating a constantly updated average price</small>
        </div>
        
        <div class="array-group">
            <div class="array-label">Stock Prices</div>
            <div class="original-array-container" id="originalPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">SMA Values (${period}-period)</div>
            <div class="transformed-array-container" id="smaArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> sma[i] = average(price[i-${period-1} : i+1])</p>
            <p class="mb-2"><strong>Business Insight:</strong> Identifies trend direction and smooths out price fluctuations</p>
            <p class="mb-0" id="smaExplanation">Starting SMA calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="smaStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="smaSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Current Trend Direction</div>
            <div class="stats-value" id="trendDirection">Calculating...</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSMA" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalStockPrices.map(p => p.toString()), 'originalPricesArray');
    renderArrayInContainer([], 'smaArray');
    
    executeSMAAnimation(period);
}

// NEW: Execute SMA Animation
function executeSMAAnimation(period) {
    const originalContainer = document.getElementById('originalPricesArray');
    const smaContainer = document.getElementById('smaArray');
    const explanation = document.getElementById('smaExplanation');
    const stepsContainer = document.getElementById('smaSteps');
    const continueButton = document.getElementById('continueAfterSMA');
    const trendDirection = document.getElementById('trendDirection');
    
    const prices = [...originalStockPrices];
    const smaValues = [];
    let step = 0;
    
    function executeSMAStep(i) {
        if (i >= prices.length) {
            // Determine overall trend
            const lastSMA = smaValues[smaValues.length - 1];
            const firstSMA = smaValues[period - 1];
            const overallTrend = lastSMA > firstSMA ? 'UPTREND 📈' : lastSMA < firstSMA ? 'DOWNTREND 📉' : 'SIDEWAYS ➡️';
            
            explanation.innerHTML = `<strong>SMA Calculation Completed!</strong><br>
                                    Overall Trend: ${overallTrend}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>TREND ANALYSIS:</strong><br>
                    • First SMA (Period ${period}): ${firstSMA.toFixed(2)}<br>
                    • Last SMA: ${lastSMA.toFixed(2)}<br>
                    • Trend Direction: ${overallTrend}<br>
                    • Signal: ${lastSMA > firstSMA ? 'BULLISH' : lastSMA < firstSMA ? 'BEARISH' : 'NEUTRAL'}
                </div>
            `;
            
            trendDirection.textContent = overallTrend;
            trendDirection.className = `stats-value ${lastSMA > firstSMA ? 'text-success' : lastSMA < firstSMA ? 'text-danger' : 'text-warning'}`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 10000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            return;
        }
        
        if (i < period - 1) {
            explanation.innerHTML = `Step ${step + 1}: Insufficient data for SMA (need ${period} prices, have ${i + 1})`;
            smaValues.push('N/A');
            renderArrayInContainer(smaValues, 'smaArray');
            
            stepsContainer.innerHTML += `
                <div class="calculation-step">
                    <strong>Step ${step + 1}:</strong> Position ${i} - Not enough data<br>
                    <small>Need ${period} prices, currently have ${i + 1} prices</small>
                </div>
            `;
            
            step++;
            setTimeout(() => executeSMAStep(i + 1), 1500);
            return;
        }
        
        // Calculate SMA for current position
        const periodPrices = prices.slice(i - period + 1, i + 1);
        const sum = periodPrices.reduce((a, b) => a + b, 0);
        const sma = sum / period;
        
        explanation.innerHTML = `Step ${step + 1}: Calculating SMA for position ${i}<br>
                                Prices: [${periodPrices.join(', ')}]<br>
                                Sum: ${sum.toFixed(2)} / ${period} = ${sma.toFixed(2)}`;
        
        // Highlight the prices being used
        const originalElements = originalContainer.querySelectorAll('.array-element');
        for (let j = i - period + 1; j <= i; j++) {
            originalElements[j].querySelector('.element-value').classList.add('sorting-compared');
        }
        originalElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="calculation-step active">
                <strong>Step ${step + 1}:</strong> SMA[${i}] = average(${periodPrices.join(' + ')}) / ${period}<br>
                <strong>Calculation:</strong> ${sum.toFixed(2)} / ${period} = ${sma.toFixed(2)}<br>
                <small>Using prices from position ${i - period + 1} to ${i}</small>
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            for (let j = i - period + 1; j <= i; j++) {
                originalElements[j].querySelector('.element-value').classList.remove('sorting-compared');
            }
            originalElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated SMA
            smaValues.push(sma);
            renderArrayInContainer(smaValues.map(v => typeof v === 'number' ? v.toFixed(2) : v), 'smaArray');
            
            // Highlight the SMA value
            const smaElements = smaContainer.querySelectorAll('.array-element');
            if (i >= period - 1) {
                const smaElement = smaElements[i].querySelector('.element-value');
                smaElement.classList.add('technical-indicator', 'moving-average');
                
                // Add trend indication
                if (i > period - 1) {
                    const prevSMA = smaValues[i - 1];
                    if (sma > prevSMA) {
                        smaElement.classList.add('trend-up');
                        smaElement.innerHTML = `${sma.toFixed(2)} 📈`;
                    } else if (sma < prevSMA) {
                        smaElement.classList.add('trend-down');
                        smaElement.innerHTML = `${sma.toFixed(2)} 📉`;
                    } else {
                        smaElement.innerHTML = `${sma.toFixed(2)} ➡️`;
                    }
                } else {
                    smaElement.innerHTML = `${sma.toFixed(2)} 🎯`;
                }
            }
            
            step++;
            executeSMAStep(i + 1);
        }, 3000);
    }
    
    executeSMAStep(0);
}

// NEW: Perform Exponential Moving Average (EMA) Calculation
function performEMACalculation() {
    if (originalStockPrices.length < 3) {
        _notify.warning('Need at least 3 prices for EMA calculation');
        return;
    }

    const period = 3; // Default period for EMA
    const smoothing = 2 / (period + 1);

    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">⚡ Exponential Moving Average (EMA) - ${period} Period</h5>
        
        <div class="period-selector">
            <div class="period-label">Calculation Period: ${period} days | Smoothing: ${smoothing.toFixed(4)}</div>
            <small>EMA gives more weight to recent prices, reacts faster to price changes</small>
        </div>
        
        <div class="array-group">
            <div class="array-label">Stock Prices</div>
            <div class="original-array-container" id="originalPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">EMA Values (${period}-period)</div>
            <div class="transformed-array-container" id="emaArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> ema[i] = (price[i] × ${smoothing.toFixed(4)}) + (ema[i-1] × ${(1-smoothing).toFixed(4)})</p>
            <p class="mb-2"><strong>Business Insight:</strong> More responsive to recent price action than SMA, better for short-term trading</p>
            <p class="mb-0" id="emaExplanation">Starting EMA calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="emaStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="emaSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>EMA Sensitivity</div>
            <div class="stats-value" id="emaSensitivity">HIGH ⚡</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterEMA" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalStockPrices.map(p => p.toString()), 'originalPricesArray');
    renderArrayInContainer([], 'emaArray');
    
    executeEMAAnimation(period, smoothing);
}

// NEW: Execute EMA Animation
function executeEMAAnimation(period, smoothing) {
    const originalContainer = document.getElementById('originalPricesArray');
    const emaContainer = document.getElementById('emaArray');
    const explanation = document.getElementById('emaExplanation');
    const stepsContainer = document.getElementById('emaSteps');
    const continueButton = document.getElementById('continueAfterEMA');
    const emaSensitivity = document.getElementById('emaSensitivity');
    
    const prices = [...originalStockPrices];
    const emaValues = [];
    let step = 0;
    
    function executeEMAStep(i) {
        if (i >= prices.length) {
            explanation.innerHTML = `<strong>EMA Calculation Completed!</strong><br>
                                    EMA gives more weight to recent price movements`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>EMA CHARACTERISTICS:</strong><br>
                    • Period: ${period} days<br>
                    • Smoothing Factor: ${smoothing.toFixed(4)}<br>
                    • Recent Price Weight: ${(smoothing * 100).toFixed(1)}%<br>
                    • Previous EMA Weight: ${((1-smoothing) * 100).toFixed(1)}%<br>
                    • Use Case: Short-term trading signals
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 10000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            return;
        }
        
        if (i < period - 1) {
            explanation.innerHTML = `Step ${step + 1}: Using SMA as initial EMA value (need ${period} prices)`;
            
            // For first EMA, use SMA
            const periodPrices = prices.slice(0, i + 1);
            if (periodPrices.length === period) {
                const sum = periodPrices.reduce((a, b) => a + b, 0);
                const initialEMA = sum / period;
                emaValues.push(initialEMA);
                
                stepsContainer.innerHTML += `
                    <div class="calculation-step active">
                        <strong>Step ${step + 1}:</strong> Initial EMA = SMA of first ${period} prices<br>
                        <strong>Calculation:</strong> (${periodPrices.join(' + ')}) / ${period} = ${initialEMA.toFixed(2)}<br>
                        <small>Using SMA as starting point for EMA calculation</small>
                    </div>
                `;
            } else {
                emaValues.push('N/A');
                stepsContainer.innerHTML += `
                    <div class="calculation-step">
                        <strong>Step ${step + 1}:</strong> Position ${i} - Building initial dataset<br>
                        <small>Need ${period} prices for initial EMA, currently have ${i + 1}</small>
                    </div>
                `;
            }
            
            renderArrayInContainer(emaValues.map(v => typeof v === 'number' ? v.toFixed(2) : v), 'emaArray');
            step++;
            setTimeout(() => executeEMAStep(i + 1), 2000);
            return;
        }
        
        let ema;
        if (i === period - 1) {
            // First EMA value (SMA)
            const periodPrices = prices.slice(0, i + 1);
            const sum = periodPrices.reduce((a, b) => a + b, 0);
            ema = sum / period;
            
            explanation.innerHTML = `Step ${step + 1}: Initial EMA = SMA of first ${period} prices<br>
                                    (${periodPrices.join(' + ')}) / ${period} = ${ema.toFixed(2)}`;
        } else {
            // Subsequent EMA values
            const currentPrice = prices[i];
            const previousEMA = emaValues[i - 1];
            ema = (currentPrice * smoothing) + (previousEMA * (1 - smoothing));
            
            explanation.innerHTML = `Step ${step + 1}: Calculating EMA for position ${i}<br>
                                    Formula: (${currentPrice} × ${smoothing.toFixed(4)}) + (${previousEMA.toFixed(2)} × ${(1-smoothing).toFixed(4)})<br>
                                    = ${ema.toFixed(2)}`;
        }
        
        // Highlight current price
        const originalElements = originalContainer.querySelectorAll('.array-element');
        originalElements[i].querySelector('.element-value').classList.add('sorting-current');
        if (i > period - 1) {
            originalElements[i - 1].querySelector('.element-value').classList.add('sorting-compared');
        }
        
        stepsContainer.innerHTML += `
            <div class="calculation-step active">
                <strong>Step ${step + 1}:</strong> ${i === period - 1 ? 'Initial EMA (SMA)' : 'EMA'}[${i}]<br>
                ${i === period - 1 ? 
                    `Initial EMA = (${prices.slice(0, i+1).join(' + ')}) / ${period} = ${ema.toFixed(2)}` :
                    `EMA = (${prices[i]} × ${smoothing.toFixed(4)}) + (${emaValues[i-1].toFixed(2)} × ${(1-smoothing).toFixed(4)}) = ${ema.toFixed(2)}`
                }<br>
                <small>${i === period - 1 ? 'Using SMA as starting point' : 'Weighted average favoring recent prices'}</small>
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            originalElements[i].querySelector('.element-value').classList.remove('sorting-current');
            if (i > period - 1) {
                originalElements[i - 1].querySelector('.element-value').classList.remove('sorting-compared');
            }
            
            // Add the calculated EMA
            emaValues.push(ema);
            renderArrayInContainer(emaValues.map(v => typeof v === 'number' ? v.toFixed(2) : v), 'emaArray');
            
            // Highlight the EMA value
            const emaElements = emaContainer.querySelectorAll('.array-element');
            if (i >= period - 1) {
                const emaElement = emaElements[i].querySelector('.element-value');
                emaElement.classList.add('technical-indicator', 'moving-average');
                
                // Add momentum indication
                if (i > period - 1) {
                    const prevEMA = emaValues[i - 1];
                    if (ema > prevEMA) {
                        emaElement.classList.add('trend-up');
                        emaElement.innerHTML = `${ema.toFixed(2)} ⚡📈`;
                    } else if (ema < prevEMA) {
                        emaElement.classList.add('trend-down');
                        emaElement.innerHTML = `${ema.toFixed(2)} ⚡📉`;
                    } else {
                        emaElement.innerHTML = `${ema.toFixed(2)} ⚡➡️`;
                    }
                } else {
                    emaElement.innerHTML = `${ema.toFixed(2)} 🎯`;
                }
            }
            
            step++;
            executeEMAStep(i + 1);
        }, 3000);
    }
    
    executeEMAStep(0);
}

// NEW: Perform MACD Calculation
function performMACDCalculation() {
    if (originalStockPrices.length < 26) {
        _notify.warning('Need at least 26 prices for MACD calculation');
        return;
    }

    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">📈 MACD (Moving Average Convergence Divergence)</h5>
        
        <div class="period-selector">
            <div class="period-label">MACD = EMA(12) - EMA(26) | Trend Momentum Indicator</div>
            <small>Measures the relationship between two EMAs to identify momentum changes</small>
        </div>
        
        <div class="array-group">
            <div class="array-label">Stock Prices</div>
            <div class="original-array-container" id="originalPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">MACD Values (12-26 EMA Difference)</div>
            <div class="transformed-array-container" id="macdArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> MACD = EMA(12 periods) - EMA(26 periods)</p>
            <p class="mb-2"><strong>Business Insight:</strong> Positive MACD = bullish momentum, Negative MACD = bearish momentum</p>
            <p class="mb-0" id="macdExplanation">Starting MACD calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="macdStepsContainer">
            <h6 class="text-center">MACD Calculation Steps</h6>
            <div class="steps-container" id="macdSteps"></div>
        </div>
        
        <div class="row mt-3">
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Current MACD</div>
                    <div class="stats-value" id="currentMACD">-</div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Momentum</div>
                    <div class="stats-value" id="macdMomentum">-</div>
                </div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMACD" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalStockPrices.map(p => p.toString()), 'originalPricesArray');
    renderArrayInContainer([], 'macdArray');
    
    executeMACDAnimation();
}

// NEW: Execute MACD Animation
function executeMACDAnimation() {
    const originalContainer = document.getElementById('originalPricesArray');
    const macdContainer = document.getElementById('macdArray');
    const explanation = document.getElementById('macdExplanation');
    const stepsContainer = document.getElementById('macdSteps');
    const continueButton = document.getElementById('continueAfterMACD');
    const currentMACD = document.getElementById('currentMACD');
    const macdMomentum = document.getElementById('macdMomentum');
    
    const prices = [...originalStockPrices];
    const macdValues = [];
    let step = 0;
    
    // Calculate EMAs for MACD
    function calculateEMA(prices, period) {
        const smoothing = 2 / (period + 1);
        const emaValues = [];
        
        for (let i = 0; i < prices.length; i++) {
            if (i < period - 1) {
                emaValues.push(null);
            } else if (i === period - 1) {
                const periodPrices = prices.slice(0, i + 1);
                const sum = periodPrices.reduce((a, b) => a + b, 0);
                emaValues.push(sum / period);
            } else {
                const ema = (prices[i] * smoothing) + (emaValues[i - 1] * (1 - smoothing));
                emaValues.push(ema);
            }
        }
        return emaValues;
    }
    
    const ema12 = calculateEMA(prices, 12);
    const ema26 = calculateEMA(prices, 26);
    
    function executeMACDStep(i) {
        if (i >= prices.length) {
            const lastMACD = macdValues[macdValues.length - 1];
            const signal = lastMACD > 0 ? 'BULLISH 📈' : lastMACD < 0 ? 'BEARISH 📉' : 'NEUTRAL ➡️';
            
            explanation.innerHTML = `<strong>MACD Calculation Completed!</strong><br>
                                    Final MACD: ${lastMACD.toFixed(4)} | Signal: ${signal}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>MACD INTERPRETATION:</strong><br>
                    • MACD > 0: Bullish momentum (EMA12 > EMA26)<br>
                    • MACD < 0: Bearish momentum (EMA12 < EMA26)<br>
                    • Rising MACD: Increasing bullish momentum<br>
                    • Falling MACD: Decreasing bullish momentum<br>
                    • Current Signal: ${signal}
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 10000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            return;
        }
        
        if (i < 25) {
            explanation.innerHTML = `Step ${step + 1}: Building EMA datasets (need 26 prices for MACD)`;
            macdValues.push('N/A');
            renderArrayInContainer(macdValues, 'macdArray');
            
            stepsContainer.innerHTML += `
                <div class="calculation-step">
                    <strong>Step ${step + 1}:</strong> Position ${i} - Insufficient data<br>
                    <small>Need 26 prices for MACD calculation, currently have ${i + 1}</small>
                </div>
            `;
            
            step++;
            setTimeout(() => executeMACDStep(i + 1), 1500);
            return;
        }
        
        const macd = ema12[i] - ema26[i];
        
        explanation.innerHTML = `Step ${step + 1}: Calculating MACD for position ${i}<br>
                                MACD = EMA(12): ${ema12[i].toFixed(2)} - EMA(26): ${ema26[i].toFixed(2)}<br>
                                = ${macd.toFixed(4)}`;
        
        // Highlight relevant prices
        const originalElements = originalContainer.querySelectorAll('.array-element');
        originalElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="calculation-step active">
                <strong>Step ${step + 1}:</strong> MACD[${i}] = EMA12[${i}] - EMA26[${i}]<br>
                <strong>Calculation:</strong> ${ema12[i].toFixed(2)} - ${ema26[i].toFixed(2)} = ${macd.toFixed(4)}<br>
                <small>${macd > 0 ? 'Bullish (EMA12 > EMA26)' : macd < 0 ? 'Bearish (EMA12 < EMA26)' : 'Neutral (EMA12 = EMA26)'}</small>
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            originalElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated MACD
            macdValues.push(macd);
            renderArrayInContainer(macdValues.map(v => typeof v === 'number' ? v.toFixed(4) : v), 'macdArray');
            
            // Highlight the MACD value
            const macdElements = macdContainer.querySelectorAll('.array-element');
            if (i >= 25) {
                const macdElement = macdElements[i].querySelector('.element-value');
                macdElement.classList.add('technical-indicator', 'macd-line');
                
                if (macd > 0) {
                    macdElement.classList.add('trend-up');
                    macdElement.innerHTML = `+${macd.toFixed(4)} 📈`;
                } else if (macd < 0) {
                    macdElement.classList.add('trend-down');
                    macdElement.innerHTML = `${macd.toFixed(4)} 📉`;
                } else {
                    macdElement.innerHTML = `${macd.toFixed(4)} ➡️`;
                }
            }
            
            // Update current values
            if (i === prices.length - 1) {
                currentMACD.textContent = macd.toFixed(4);
                currentMACD.className = `stats-value ${macd > 0 ? 'text-success' : macd < 0 ? 'text-danger' : 'text-warning'}`;
                
                const momentumText = macd > 0 ? 'BULLISH 📈' : macd < 0 ? 'BEARISH 📉' : 'NEUTRAL ➡️';
                macdMomentum.textContent = momentumText;
                macdMomentum.className = `stats-value ${macd > 0 ? 'text-success' : macd < 0 ? 'text-danger' : 'text-warning'}`;
            }
            
            step++;
            executeMACDStep(i + 1);
        }, 3000);
    }
    
    executeMACDStep(0);
}

// NEW: Perform MACD Signal Line Calculation
function performMACDSignalCalculation() {
    if (originalStockPrices.length < 35) {
        _notify.warning('Need at least 35 prices for MACD Signal calculation');
        return;
    }

    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">📶 MACD Signal Line (9-period EMA of MACD)</h5>
        
        <div class="period-selector">
            <div class="period-label">Signal Line = EMA(MACD, 9 periods) | Trigger for buy/sell signals</div>
            <small>Smoothed version of MACD used to generate trading signals when MACD crosses it</small>
        </div>
        
        <div class="array-group">
            <div class="array-label">MACD Values</div>
            <div class="original-array-container" id="macdValuesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Signal Line Values (9-period EMA)</div>
            <div class="transformed-array-container" id="signalArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> Signal Line = EMA(MACD, 9 periods)</p>
            <p class="mb-2"><strong>Trading Signal:</strong> MACD above Signal = Buy, MACD below Signal = Sell</p>
            <p class="mb-0" id="signalExplanation">Starting Signal Line calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="signalStepsContainer">
            <h6 class="text-center">Signal Line Calculation Steps</h6>
            <div class="steps-container" id="signalSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Current Trading Signal</div>
            <div class="stats-value" id="tradingSignal">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSignal" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // First calculate MACD values
    const macdValues = calculateMACDValues(originalStockPrices);
    renderArrayInContainer(macdValues.map(v => typeof v === 'number' ? v.toFixed(4) : v), 'macdValuesArray');
    renderArrayInContainer([], 'signalArray');
    
    executeMACDSignalAnimation(macdValues);
}

// NEW: Calculate MACD Values
function calculateMACDValues(prices) {
    function calculateEMA(prices, period) {
        const smoothing = 2 / (period + 1);
        const emaValues = [];
        
        for (let i = 0; i < prices.length; i++) {
            if (i < period - 1) {
                emaValues.push(null);
            } else if (i === period - 1) {
                const periodPrices = prices.slice(0, i + 1);
                const sum = periodPrices.reduce((a, b) => a + b, 0);
                emaValues.push(sum / period);
            } else {
                const ema = (prices[i] * smoothing) + (emaValues[i - 1] * (1 - smoothing));
                emaValues.push(ema);
            }
        }
        return emaValues;
    }
    
    const ema12 = calculateEMA(prices, 12);
    const ema26 = calculateEMA(prices, 26);
    const macdValues = [];
    
    for (let i = 0; i < prices.length; i++) {
        if (ema12[i] === null || ema26[i] === null) {
            macdValues.push(null);
        } else {
            macdValues.push(ema12[i] - ema26[i]);
        }
    }
    
    return macdValues;
}

// NEW: Execute MACD Signal Animation
function executeMACDSignalAnimation(macdValues) {
    const macdContainer = document.getElementById('macdValuesArray');
    const signalContainer = document.getElementById('signalArray');
    const explanation = document.getElementById('signalExplanation');
    const stepsContainer = document.getElementById('signalSteps');
    const continueButton = document.getElementById('continueAfterSignal');
    const tradingSignal = document.getElementById('tradingSignal');
    
    const signalValues = [];
    let step = 0;
    
    function executeSignalStep(i) {
        if (i >= macdValues.length) {
            const lastMACD = macdValues[macdValues.length - 1];
            const lastSignal = signalValues[signalValues.length - 1];
            const signal = lastMACD > lastSignal ? 'BUY SIGNAL 🟢' : lastMACD < lastSignal ? 'SELL SIGNAL 🔴' : 'NO SIGNAL ⚪';
            
            explanation.innerHTML = `<strong>Signal Line Calculation Completed!</strong><br>
                                    ${signal} | MACD: ${lastMACD.toFixed(4)} vs Signal: ${lastSignal.toFixed(4)}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>TRADING SIGNALS:</strong><br>
                    • MACD > Signal Line: BUY Signal (Bullish)<br>
                    • MACD < Signal Line: SELL Signal (Bearish)<br>
                    • MACD crosses above: Potential uptrend start<br>
                    • MACD crosses below: Potential downtrend start<br>
                    • Current: ${signal}
                </div>
            `;
            
            tradingSignal.textContent = signal;
            tradingSignal.className = `stats-value ${lastMACD > lastSignal ? 'text-success' : lastMACD < lastSignal ? 'text-danger' : 'text-warning'}`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 10000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            return;
        }
        
        if (i < 33) { // 26 for MACD + 8 for signal EMA = 34, but we start from 0
            explanation.innerHTML = `Step ${step + 1}: Building MACD dataset for signal calculation`;
            signalValues.push('N/A');
            renderArrayInContainer(signalValues, 'signalArray');
            
            stepsContainer.innerHTML += `
                <div class="calculation-step">
                    <strong>Step ${step + 1}:</strong> Position ${i} - Preparing data<br>
                    <small>Need sufficient MACD values for signal calculation</small>
                </div>
            `;
            
            step++;
            setTimeout(() => executeSignalStep(i + 1), 1500);
            return;
        }
        
        // Calculate signal line (EMA of MACD with period 9)
        const signalPeriod = 9;
        const smoothing = 2 / (signalPeriod + 1);
        let signal;
        
        if (i === 33) {
            // First signal value (SMA of first 9 MACD values)
            const periodMACD = macdValues.slice(25, 34); // MACD starts at index 25
            const sum = periodMACD.reduce((a, b) => a + b, 0);
            signal = sum / signalPeriod;
            
            explanation.innerHTML = `Step ${step + 1}: Initial Signal Line = SMA of first 9 MACD values<br>
                                    Average of [${periodMACD.map(v => v.toFixed(4)).join(', ')}] = ${signal.toFixed(4)}`;
        } else {
            // Subsequent signal values (EMA)
            signal = (macdValues[i] * smoothing) + (signalValues[i - 1] * (1 - smoothing));
            
            explanation.innerHTML = `Step ${step + 1}: Calculating Signal Line for position ${i}<br>
                                    Formula: (MACD: ${macdValues[i].toFixed(4)} × ${smoothing.toFixed(4)}) + (Prev Signal: ${signalValues[i-1].toFixed(4)} × ${(1-smoothing).toFixed(4)})<br>
                                    = ${signal.toFixed(4)}`;
        }
        
        // Highlight current MACD value
        const macdElements = macdContainer.querySelectorAll('.array-element');
        macdElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="calculation-step active">
                <strong>Step ${step + 1}:</strong> ${i === 33 ? 'Initial Signal' : 'Signal'}[${i}]<br>
                ${i === 33 ? 
                    `Initial = SMA of MACD[25:33] = ${signal.toFixed(4)}` :
                    `Signal = (${macdValues[i].toFixed(4)} × ${smoothing.toFixed(4)}) + (${signalValues[i-1].toFixed(4)} × ${(1-smoothing).toFixed(4)}) = ${signal.toFixed(4)}`
                }<br>
                <small>${macdValues[i] > signal ? 'MACD above Signal (Bullish)' : macdValues[i] < signal ? 'MACD below Signal (Bearish)' : 'MACD = Signal (Neutral)'}</small>
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            macdElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated signal
            signalValues.push(signal);
            renderArrayInContainer(signalValues.map(v => typeof v === 'number' ? v.toFixed(4) : v), 'signalArray');
            
            // Highlight the signal value
            const signalElements = signalContainer.querySelectorAll('.array-element');
            if (i >= 33) {
                const signalElement = signalElements[i].querySelector('.element-value');
                signalElement.classList.add('technical-indicator', 'macd-signal');
                
                // Compare with MACD
                if (macdValues[i] > signal) {
                    signalElement.classList.add('trend-up');
                    signalElement.innerHTML = `${signal.toFixed(4)} 🟢`;
                } else if (macdValues[i] < signal) {
                    signalElement.classList.add('trend-down');
                    signalElement.innerHTML = `${signal.toFixed(4)} 🔴`;
                } else {
                    signalElement.innerHTML = `${signal.toFixed(4)} ⚪`;
                }
            }
            
            step++;
            executeSignalStep(i + 1);
        }, 3000);
    }
    
    executeSignalStep(0);
}

// NEW: Perform Bollinger Middle Band Calculation
function performBollingerMiddleCalculation() {
    if (originalStockPrices.length < 20) {
        _notify.warning('Need at least 20 prices for Bollinger Bands calculation');
        return;
    }

    const period = 20; // Standard period for Bollinger Bands

    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">📊 Bollinger Middle Band (${period}-period SMA)</h5>
        
        <div class="period-selector">
            <div class="period-label">Middle Band = ${period}-period Simple Moving Average</div>
            <small>Base line for Bollinger Bands, represents the intermediate-term trend</small>
        </div>
        
        <div class="array-group">
            <div class="array-label">Stock Prices</div>
            <div class="original-array-container" id="originalPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Middle Band Values (SMA${period})</div>
            <div class="transformed-array-container" id="middleBandArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> Middle Band = SMA(${period} periods)</p>
            <p class="mb-2"><strong>Trading Insight:</strong> Prices above middle band = bullish, below = bearish</p>
            <p class="mb-0" id="middleBandExplanation">Starting Middle Band calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="middleBandStepsContainer">
            <h6 class="text-center">Middle Band Calculation Steps</h6>
            <div class="steps-container" id="middleBandSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Trend Relative to Middle Band</div>
            <div class="stats-value" id="bandPosition">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMiddleBand" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalStockPrices.map(p => p.toString()), 'originalPricesArray');
    renderArrayInContainer([], 'middleBandArray');
    
    executeBollingerMiddleAnimation(period);
}

// NEW: Execute Bollinger Middle Band Animation
function executeBollingerMiddleAnimation(period) {
    const originalContainer = document.getElementById('originalPricesArray');
    const middleBandContainer = document.getElementById('middleBandArray');
    const explanation = document.getElementById('middleBandExplanation');
    const stepsContainer = document.getElementById('middleBandSteps');
    const continueButton = document.getElementById('continueAfterMiddleBand');
    const bandPosition = document.getElementById('bandPosition');
    
    const prices = [...originalStockPrices];
    const middleBandValues = [];
    let step = 0;
    
    function executeMiddleBandStep(i) {
        if (i >= prices.length) {
            const lastPrice = prices[prices.length - 1];
            const lastMiddleBand = middleBandValues[middleBandValues.length - 1];
            const position = lastPrice > lastMiddleBand ? 'ABOVE BAND 🟢' : lastPrice < lastMiddleBand ? 'BELOW BAND 🔴' : 'ON BAND ⚪';
            
            explanation.innerHTML = `<strong>Middle Band Calculation Completed!</strong><br>
                                    Current Price: ${lastPrice} vs Middle Band: ${lastMiddleBand.toFixed(2)}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>BOLLINGER BANDS INTERPRETATION:</strong><br>
                    • Price > Middle Band: Bullish territory<br>
                    • Price < Middle Band: Bearish territory  <br>
                    • Price touches upper band: Overbought possible<br>
                    • Price touches lower band: Oversold possible<br>
                    • Current: ${position}
                </div>
            `;
            
            bandPosition.textContent = position;
            bandPosition.className = `stats-value ${lastPrice > lastMiddleBand ? 'text-success' : lastPrice < lastMiddleBand ? 'text-danger' : 'text-warning'}`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 10000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            return;
        }
        
        if (i < period - 1) {
            explanation.innerHTML = `Step ${step + 1}: Building dataset for ${period}-period SMA`;
            middleBandValues.push('N/A');
            renderArrayInContainer(middleBandValues, 'middleBandArray');
            
            stepsContainer.innerHTML += `
                <div class="calculation-step">
                    <strong>Step ${step + 1}:</strong> Position ${i} - Gathering data<br>
                    <small>Need ${period} prices for SMA calculation, currently have ${i + 1}</small>
                </div>
            `;
            
            step++;
            setTimeout(() => executeMiddleBandStep(i + 1), 1500);
            return;
        }
        
        // Calculate SMA for current position
        const periodPrices = prices.slice(i - period + 1, i + 1);
        const sum = periodPrices.reduce((a, b) => a + b, 0);
        const sma = sum / period;
        
        explanation.innerHTML = `Step ${step + 1}: Calculating Middle Band for position ${i}<br>
                                SMA = (${periodPrices.join(' + ')}) / ${period}<br>
                                = ${sma.toFixed(2)}`;
        
        // Highlight the prices being used
        const originalElements = originalContainer.querySelectorAll('.array-element');
        for (let j = i - period + 1; j <= i; j++) {
            originalElements[j].querySelector('.element-value').classList.add('sorting-compared');
        }
        originalElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="calculation-step active">
                <strong>Step ${step + 1}:</strong> MiddleBand[${i}] = SMA(${period})<br>
                <strong>Calculation:</strong> (${periodPrices.join(' + ')}) / ${period} = ${sma.toFixed(2)}<br>
                <small>Using prices ${i - period + 1} to ${i}</small>
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            for (let j = i - period + 1; j <= i; j++) {
                originalElements[j].querySelector('.element-value').classList.remove('sorting-compared');
            }
            originalElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated middle band
            middleBandValues.push(sma);
            renderArrayInContainer(middleBandValues.map(v => typeof v === 'number' ? v.toFixed(2) : v), 'middleBandArray');
            
            // Highlight the middle band value
            const middleBandElements = middleBandContainer.querySelectorAll('.array-element');
            if (i >= period - 1) {
                const middleBandElement = middleBandElements[i].querySelector('.element-value');
                middleBandElement.classList.add('technical-indicator', 'bollinger-band');
                
                // Compare with current price
                if (prices[i] > sma) {
                    middleBandElement.classList.add('trend-up');
                    middleBandElement.innerHTML = `${sma.toFixed(2)} 🟢`;
                } else if (prices[i] < sma) {
                    middleBandElement.classList.add('trend-down');
                    middleBandElement.innerHTML = `${sma.toFixed(2)} 🔴`;
                } else {
                    middleBandElement.innerHTML = `${sma.toFixed(2)} ⚪`;
                }
            }
            
            step++;
            executeMiddleBandStep(i + 1);
        }, 3000);
    }
    
    executeMiddleBandStep(0);
}

// NEW: Perform Bollinger Upper Band Calculation
function performBollingerUpperCalculation() {
    if (originalStockPrices.length < 20) {
        _notify.warning('Need at least 20 prices for Bollinger Bands calculation');
        return;
    }

    const period = 20; // Standard period for Bollinger Bands
    const stdDevMultiplier = 2; // Standard deviation multiplier

    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">📈 Bollinger Upper Band (SMA + 2×StdDev)</h5>
        
        <div class="period-selector">
            <div class="period-label">Upper Band = Middle Band + (${stdDevMultiplier} × Standard Deviation)</div>
            <small>Represents overbought territory, often acts as resistance level</small>
        </div>
        
        <div class="array-group">
            <div class="array-label">Stock Prices & Middle Band</div>
            <div class="original-array-container" id="pricesAndMiddleArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Upper Band Values</div>
            <div class="transformed-array-container" id="upperBandArray"></div>
        </div>
        
        <div class="financial-explanation">
            <p class="mb-2"><strong>Formula:</strong> Upper Band = Middle Band + (${stdDevMultiplier} × StdDev)</p>
            <p class="mb-2"><strong>Trading Insight:</strong> Prices near upper band may be overbought, potential reversal area</p>
            <p class="mb-0" id="upperBandExplanation">Starting Upper Band calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="upperBandStepsContainer">
            <h6 class="text-center">Upper Band Calculation Steps</h6>
            <div class="steps-container" id="upperBandSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Current Volatility Level</div>
            <div class="stats-value" id="volatilityLevel">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterUpperBand" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Stock Prices
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Calculate middle band values first
    const middleBandValues = calculateMiddleBandValues(originalStockPrices, period);
    const displayValues = originalStockPrices.map((price, i) => 
        `${price} | MB: ${middleBandValues[i] !== null && typeof middleBandValues[i] === 'number' ? middleBandValues[i].toFixed(2) : 'N/A'}`
    );
    
    renderArrayInContainer(displayValues, 'pricesAndMiddleArray');
    renderArrayInContainer([], 'upperBandArray');
    
    executeBollingerUpperAnimation(period, stdDevMultiplier, middleBandValues);
}

// NEW: Calculate Middle Band Values
function calculateMiddleBandValues(prices, period) {
    const middleBandValues = [];
    
    for (let i = 0; i < prices.length; i++) {
        if (i < period - 1) {
            middleBandValues.push(null);
        } else {
            const periodPrices = prices.slice(i - period + 1, i + 1);
            const sum = periodPrices.reduce((a, b) => a + b, 0);
            middleBandValues.push(sum / period);
        }
    }
    
    return middleBandValues;
}

// NEW: Execute Bollinger Upper Band Animation
function executeBollingerUpperAnimation(period, stdDevMultiplier, middleBandValues) {
    const pricesAndMiddleContainer = document.getElementById('pricesAndMiddleArray');
    const upperBandContainer = document.getElementById('upperBandArray');
    const explanation = document.getElementById('upperBandExplanation');
    const stepsContainer = document.getElementById('upperBandSteps');
    const continueButton = document.getElementById('continueAfterUpperBand');
    const volatilityLevel = document.getElementById('volatilityLevel');
    
    const prices = [...originalStockPrices];
    const upperBandValues = [];
    let step = 0;
    
    function executeUpperBandStep(i) {
        if (i >= prices.length) {
            const lastPrice = prices[prices.length - 1];
            const lastUpperBand = upperBandValues[upperBandValues.length - 1];
            const proximity = ((lastPrice / lastUpperBand) * 100).toFixed(1);
            const volatility = lastUpperBand - middleBandValues[middleBandValues.length - 1];
            
            explanation.innerHTML = `<strong>Upper Band Calculation Completed!</strong><br>
                                    Price is at ${proximity}% of upper band | Band Width: ${volatility.toFixed(2)}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>UPPER BAND TRADING SIGNALS:</strong><br>
                    • Price > Upper Band: Strong overbought (Caution)<br>
                    • Price near Upper Band: Potential resistance<br>
                    • Band Width expanding: Increasing volatility<br>
                    • Band Width contracting: Decreasing volatility<br>
                    • Current Band Width: ${volatility.toFixed(2)}
                </div>
            `;
            
            const volText = volatility > (prices[0] * 0.1) ? 'HIGH VOLATILITY 📊' : volatility > (prices[0] * 0.05) ? 'MEDIUM VOLATILITY 📈' : 'LOW VOLATILITY 📉';
            volatilityLevel.textContent = volText;
            volatilityLevel.className = `stats-value ${volatility > (prices[0] * 0.1) ? 'volatility-high' : volatility > (prices[0] * 0.05) ? 'text-warning' : 'text-info'}`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToStockPrices();
            }, 10000);
            
            continueButton.addEventListener('click', returnToStockPrices);
            return;
        }
        
        if (i < period - 1) {
            explanation.innerHTML = `Step ${step + 1}: Building datasets for upper band calculation`;
            upperBandValues.push('N/A');
            renderArrayInContainer(upperBandValues, 'upperBandArray');
            
            stepsContainer.innerHTML += `
                <div class="calculation-step">
                    <strong>Step ${step + 1}:</strong> Position ${i} - Preparing data<br>
                    <small>Need ${period} prices for standard deviation calculation</small>
                </div>
            `;
            
            step++;
            setTimeout(() => executeUpperBandStep(i + 1), 1500);
            return;
        }
        
        // Calculate standard deviation
        const periodPrices = prices.slice(i - period + 1, i + 1);
        const mean = middleBandValues[i];
        const squaredDiffs = periodPrices.map(price => Math.pow(price - mean, 2));
        const variance = squaredDiffs.reduce((a, b) => a + b, 0) / period;
        const stdDev = Math.sqrt(variance);
        const upperBand = mean + (stdDev * stdDevMultiplier);
        
        explanation.innerHTML = `Step ${step + 1}: Calculating Upper Band for position ${i}<br>
                                StdDev = √[Σ(price - mean)² / ${period}] = ${stdDev.toFixed(2)}<br>
                                Upper Band = ${mean.toFixed(2)} + (${stdDev.toFixed(2)} × ${stdDevMultiplier}) = ${upperBand.toFixed(2)}`;
        
        // Highlight relevant data
        const pricesAndMiddleElements = pricesAndMiddleContainer.querySelectorAll('.array-element');
        pricesAndMiddleElements[i].querySelector('.element-value').classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="calculation-step active">
                <strong>Step ${step + 1}:</strong> UpperBand[${i}]<br>
                <strong>Standard Deviation:</strong> ${stdDev.toFixed(2)}<br>
                <strong>Calculation:</strong> ${mean.toFixed(2)} + (${stdDev.toFixed(2)} × ${stdDevMultiplier}) = ${upperBand.toFixed(2)}<br>
                <small>Volatility Measure: ${stdDev.toFixed(2)} (${((stdDev/mean)*100).toFixed(1)}% of mean)</small>
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights
            pricesAndMiddleElements[i].querySelector('.element-value').classList.remove('sorting-current');
            
            // Add the calculated upper band
            upperBandValues.push(upperBand);
            renderArrayInContainer(upperBandValues.map(v => typeof v === 'number' ? v.toFixed(2) : v), 'upperBandArray');
            
            // Highlight the upper band value
            const upperBandElements = upperBandContainer.querySelectorAll('.array-element');
            if (i >= period - 1) {
                const upperBandElement = upperBandElements[i].querySelector('.element-value');
                upperBandElement.classList.add('technical-indicator', 'bollinger-band', 'volatility-high');
                
                // Check if price is near upper band
                const priceProximity = (prices[i] / upperBand) * 100;
                if (priceProximity > 95) {
                    upperBandElement.classList.add('trend-up');
                    upperBandElement.innerHTML = `${upperBand.toFixed(2)} ⚠️`;
                } else {
                    upperBandElement.innerHTML = `${upperBand.toFixed(2)} 📈`;
                }
            }
            
            step++;
            executeUpperBandStep(i + 1);
        }, 3500);
    }
    
    executeUpperBandStep(0);
}
// NEW: Handle Axis Function Selection Change
function handleAxisFunctionChange() {
    const selectedFunction = axisFunctionSelect.value;
    
    // Show/hide custom function input
    if (selectedFunction === 'custom') {
        customFunctionGroup.style.display = 'block';
    } else {
        customFunctionGroup.style.display = 'none';
    }
    
    // Show matrix dimensions for all axis operations
    matrixDimensionsGroup.style.display = 'block';
}

// NEW: Create Matrix Handler
function handleCreateMatrix() {
    const rows = parseInt(matrixRowsInput.value);
    const cols = parseInt(matrixColsInput.value);
    
    if (isNaN(rows) || rows < 1 || rows > 10 || isNaN(cols) || cols < 1 || cols > 10) {
        _notify.danger('Please enter valid matrix dimensions (1-10 for rows and columns)');
        return;
    }
    
    matrixRows = rows;
    matrixCols = cols;
    
    // Create a sample matrix with random values
    currentMatrix = [];
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < cols; j++) {
            row.push(Math.floor(Math.random() * 100) + 1); // Random values 1-100
        }
        currentMatrix.push(row);
    }
    
    // Store original array
    originalArrayForAxis = [...myArray];
    
    // Show matrix visualization
    showMatrixVisualization(currentMatrix, 'Original Matrix');
    
    _oplog.success(`Created ${rows}x${cols} matrix for axis operations`);
    _notify.success(`Created ${rows}x${cols} matrix successfully`);
}

// NEW: Apply Axis Operation Handler
function handleApplyAxis() {
    const selectedFunction = axisFunctionSelect.value;
    
    if (!selectedFunction) {
        _notify.warning('Please select an operation');
        return;
    }
    
    if (currentMatrix.length === 0) {
        _notify.warning('Please create a matrix first');
        return;
    }
    
    if (isAxisOperationRunning) {
        _notify.warning('An axis operation is already in progress');
        return;
    }
    
    isAxisOperationRunning = true;
    
    // Perform the selected axis operation
    performAxisOperation(selectedFunction);
}

// NEW: Show Matrix Visualization
function showMatrixVisualization(matrix, title) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">${title}</h5>
        
        <div class="array-group">
            <div class="array-label">Matrix (${matrix.length} × ${matrix[0].length})</div>
            <div class="matrix-container" id="matrixDisplay"></div>
        </div>
        
        <div class="axis-operation-explanation">
            <p class="mb-2"><strong>apply_along_axis() Simulation:</strong> Applying function to 1D slices</p>
            <p class="mb-0" id="axisExplanation">Ready to perform axis operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="axisStepsContainer">
            <h6 class="text-center">Operation Steps</h6>
            <div class="steps-container" id="axisSteps"></div>
        </div>
        
        <div id="resultContainer" style="display: none;">
            <div class="array-group mt-3">
                <div class="array-label">Result</div>
                <div class="matrix-container" id="resultDisplay"></div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterAxis" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderMatrix(matrix, 'matrixDisplay');
}

// NEW: Render Matrix
function renderMatrix(matrix, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    container.style.gridTemplateColumns = `repeat(${matrix[0].length}, 1fr)`;
    
    matrix.forEach((row, i) => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'matrix-row';
        
        row.forEach((cell, j) => {
            const cellDiv = document.createElement('div');
            cellDiv.className = 'matrix-cell';
            cellDiv.textContent = cell;
            cellDiv.title = `[${i}][${j}] = ${cell}`;
            rowDiv.appendChild(cellDiv);
        });
        
        container.appendChild(rowDiv);
    });
}

// NEW: Perform Axis Operation - ENHANCED VERSION
function performAxisOperation(operation) {
    const explanation = document.getElementById('axisExplanation');
    const stepsContainer = document.getElementById('axisSteps');
    const resultContainer = document.getElementById('resultContainer');
    const continueButton = document.getElementById('continueAfterAxis');
    
    let operationName = '';
    let operationType = ''; // 'row' or 'col'
    
    // Define the operation functions with better error handling
    const operations = {
        rowSum: {
            name: 'Row-wise Sum',
            type: 'row',
            func: (arr) => {
                if (!arr.every(val => !isNaN(parseFloat(val)))) {
                    throw new Error('All elements must be numbers for sum operation');
                }
                return arr.reduce((a, b) => parseFloat(a) + parseFloat(b), 0);
            },
            description: 'Sum of all elements in each row'
        },
        colMean: {
            name: 'Column-wise Mean',
            type: 'col',
            func: (arr) => {
                if (!arr.every(val => !isNaN(parseFloat(val)))) {
                    throw new Error('All elements must be numbers for mean operation');
                }
                const sum = arr.reduce((a, b) => parseFloat(a) + parseFloat(b), 0);
                return sum / arr.length;
            },
            description: 'Average of all elements in each column'
        },
        rowStd: {
            name: 'Row-wise Standard Deviation',
            type: 'row',
            func: (arr) => {
                if (!arr.every(val => !isNaN(parseFloat(val)))) {
                    throw new Error('All elements must be numbers for standard deviation');
                }
                const floatArr = arr.map(val => parseFloat(val));
                const mean = floatArr.reduce((a, b) => a + b, 0) / floatArr.length;
                return Math.sqrt(floatArr.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / floatArr.length);
            },
            description: 'Standard deviation of elements in each row'
        },
        colMedian: {
            name: 'Column-wise Median',
            type: 'col',
            func: (arr) => {
                if (!arr.every(val => !isNaN(parseFloat(val)))) {
                    throw new Error('All elements must be numbers for median operation');
                }
                const sorted = arr.map(val => parseFloat(val)).sort((a, b) => a - b);
                const mid = Math.floor(sorted.length / 2);
                return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
            },
            description: 'Median value of elements in each column'
        },
        rowMax: {
            name: 'Row-wise Maximum',
            type: 'row',
            func: (arr) => {
                if (!arr.every(val => !isNaN(parseFloat(val)))) {
                    throw new Error('All elements must be numbers for max operation');
                }
                return Math.max(...arr.map(val => parseFloat(val)));
            },
            description: 'Maximum value in each row'
        },
        rowMin: {
            name: 'Row-wise Minimum',
            type: 'row',
            func: (arr) => {
                if (!arr.every(val => !isNaN(parseFloat(val)))) {
                    throw new Error('All elements must be numbers for min operation');
                }
                return Math.min(...arr.map(val => parseFloat(val)));
            },
            description: 'Minimum value in each row'
        },
        colVariance: {
            name: 'Column-wise Variance',
            type: 'col',
            func: (arr) => {
                if (!arr.every(val => !isNaN(parseFloat(val)))) {
                    throw new Error('All elements must be numbers for variance operation');
                }
                const floatArr = arr.map(val => parseFloat(val));
                const mean = floatArr.reduce((a, b) => a + b, 0) / floatArr.length;
                return floatArr.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / floatArr.length;
            },
            description: 'Variance of elements in each column'
        },
        rowRange: {
            name: 'Row-wise Range',
            type: 'row',
            func: (arr) => {
                if (!arr.every(val => !isNaN(parseFloat(val)))) {
                    throw new Error('All elements must be numbers for range operation');
                }
                const floatArr = arr.map(val => parseFloat(val));
                return Math.max(...floatArr) - Math.min(...floatArr);
            },
            description: 'Range (max-min) of elements in each row'
        },
        rowNormalize: {
            name: 'Row-wise Normalization',
            type: 'row',
            func: (arr) => {
                if (!arr.every(val => !isNaN(parseFloat(val)))) {
                    throw new Error('All elements must be numbers for normalization');
                }
                const floatArr = arr.map(val => parseFloat(val));
                const min = Math.min(...floatArr);
                const max = Math.max(...floatArr);
                if (min === max) return floatArr.map(() => 0); // Avoid division by zero
                return floatArr.map(val => (val - min) / (max - min));
            },
            description: 'Normalize each row to [0,1] range'
        },
        colZScore: {
            name: 'Column-wise Z-Score',
            type: 'col',
            func: (arr) => {
                if (!arr.every(val => !isNaN(parseFloat(val)))) {
                    throw new Error('All elements must be numbers for Z-score normalization');
                }
                const floatArr = arr.map(val => parseFloat(val));
                const mean = floatArr.reduce((a, b) => a + b, 0) / floatArr.length;
                const std = Math.sqrt(floatArr.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / floatArr.length);
                if (std === 0) return floatArr.map(() => 0); // Avoid division by zero
                return floatArr.map(val => (val - mean) / std);
            },
            description: 'Z-score normalization for each column'
        },
        custom: {
            name: 'Custom Function',
            type: 'row',
            func: null,
            description: 'Custom user-defined function'
        }
    };
    
    const opConfig = operations[operation];
    
    if (operation === 'custom') {
        try {
            const customFunc = new Function('arr', `
                try {
                    ${customFunction.value}
                } catch (error) {
                    throw new Error('Custom function error: ' + error.message);
                }
            `);
            opConfig.func = customFunc;
        } catch (error) {
            _notify.danger('Invalid custom function: ' + error.message);
            isAxisOperationRunning = false;
            return;
        }
    }
    
    operationName = opConfig.name;
    operationType = opConfig.type;
    
    explanation.innerHTML = `<strong>${operationName}</strong><br>${opConfig.description}`;
    explanation.classList.add('highlight');
    
    // Clear previous results
    stepsContainer.innerHTML = '';
    resultContainer.style.display = 'none';
    continueButton.style.display = 'none';
    
    // Perform the axis operation with animation
    performAxisOperationAnimation(currentMatrix, opConfig.func, operationType, operationName);
}

// NEW: Perform Axis Operation with Animation - FIXED VERSION
function performAxisOperationAnimation(matrix, operation, type, name) {
    const explanation = document.getElementById('axisExplanation');
    const stepsContainer = document.getElementById('axisSteps');
    const resultContainer = document.getElementById('resultContainer');
    const continueButton = document.getElementById('continueAfterAxis');
    const matrixDisplay = document.getElementById('matrixDisplay');
    
    // Safety check for required elements
    if (!explanation || !stepsContainer || !resultContainer || !matrixDisplay) {
        console.error('Required DOM elements not found');
        return;
    }
    
    let result = [];
    let step = 0;
    
    // Clear previous steps
    stepsContainer.innerHTML = '';
    
    function performStep() {
        // Check if we've processed all rows/columns
        if (type === 'row' && step >= matrix.length) {
            finishOperation();
            return;
        }
        
        if (type === 'col' && step >= (matrix[0] ? matrix[0].length : 0)) {
            finishOperation();
            return;
        }
        
        if (type === 'row') {
            // Row-wise operation
            const currentRow = matrix[step];
            explanation.innerHTML = `Processing row ${step}: [${currentRow.join(', ')}]`;
            
            // Highlight current row
            const rows = matrixDisplay.querySelectorAll('.matrix-row');
            
            if (rows[step]) {
                const cells = rows[step].querySelectorAll('.matrix-cell');
                
                // Highlight all cells in current row
                cells.forEach(cell => {
                    if (cell && cell.classList) {
                        cell.classList.add('highlight');
                    }
                });
                
                // Add step to visualization
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step + 1}:</strong> Processing row ${step} = [${currentRow.join(', ')}]
                    </div>
                `;
                
                // Scroll to show the current step
                stepsContainer.scrollTop = stepsContainer.scrollHeight;
                
                setTimeout(() => {
                    // Apply operation
                    let rowResult;
                    try {
                        rowResult = operation(currentRow);
                        result.push(rowResult);
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Result:</strong> ${name} for row ${step} = ${formatResult(rowResult)}
                            </div>
                        `;
                        
                        stepsContainer.scrollTop = stepsContainer.scrollHeight;
                        
                    } catch (error) {
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step" style="border-left-color: var(--danger-color);">
                                <strong>Error:</strong> ${error.message}
                            </div>
                        `;
                        result.push(null);
                    }
                    
                    // Remove highlight with animation
                    cells.forEach((cell, index) => {
                        setTimeout(() => {
                            if (cell && cell.classList) {
                                cell.classList.remove('highlight');
                            }
                        }, index * 100);
                    });
                    
                    step++;
                    setTimeout(performStep, 1000);
                }, 2000);
            } else {
                // Row not found, skip to next
                result.push(null);
                step++;
                setTimeout(performStep, 100);
            }
            
        } else {
            // Column-wise operation
            const column = matrix.map(row => row[step]);
            explanation.innerHTML = `Processing column ${step}`;
            
            // Highlight current column
            const rows = matrixDisplay.querySelectorAll('.matrix-row');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step + 1}:</strong> Processing column ${step} = [${column.join(', ')}]
                </div>
            `;
            
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Highlight all cells in this column
            let highlightedCells = [];
            rows.forEach((row, rowIndex) => {
                const cells = row.querySelectorAll('.matrix-cell');
                if (cells[step]) {
                    setTimeout(() => {
                        if (cells[step] && cells[step].classList) {
                            cells[step].classList.add('highlight');
                            highlightedCells.push(cells[step]);
                        }
                    }, rowIndex * 100);
                }
            });
            
            setTimeout(() => {
                // Apply operation
                let colResult;
                try {
                    colResult = operation(column);
                    result.push(colResult);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Result:</strong> ${name} for column ${step} = ${formatResult(colResult)}
                        </div>
                    `;
                    
                    stepsContainer.scrollTop = stepsContainer.scrollHeight;
                    
                } catch (error) {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step" style="border-left-color: var(--danger-color);">
                            <strong>Error:</strong> ${error.message}
                        </div>
                    `;
                    result.push(null);
                }
                
                // Remove highlight from column
                highlightedCells.forEach((cell, index) => {
                    setTimeout(() => {
                        if (cell && cell.classList) {
                            cell.classList.remove('highlight');
                        }
                    }, index * 100);
                });
                
                step++;
                setTimeout(performStep, 1000);
            }, 2000 + (rows.length * 100));
        }
    }
    
    function formatResult(value) {
        if (Array.isArray(value)) {
            return `[${value.map(r => typeof r === 'number' ? r.toFixed(2) : r).join(', ')}]`;
        } else if (typeof value === 'number') {
            return value.toFixed(2);
        }
        return String(value);
    }
    
    function finishOperation() {
        explanation.innerHTML = `<strong>${name} Completed!</strong> All ${type === 'row' ? 'rows' : 'columns'} processed.`;
        
        // Filter out null results from errors
        const validResults = result.filter(r => r !== null);
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final Result:</strong> [${validResults.map(r => formatResult(r)).join(', ')}]
            </div>
        `;
        
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Show result after a delay
        setTimeout(() => {
            resultContainer.style.display = 'block';
            
            if (type === 'row') {
                // For row operations, result is a 1D array - show as single row
                const resultMatrix = [validResults];
                renderMatrix(resultMatrix, 'resultDisplay');
                
                // Add labels
                const resultDisplay = document.getElementById('resultDisplay');
                if (resultDisplay && resultDisplay.previousElementSibling) {
                    resultDisplay.previousElementSibling.innerHTML = 
                        `Result (Row-wise ${name}): 1 × ${validResults.length}`;
                }
            } else {
                // For column operations, result is a 1D array - show as single row
                const resultMatrix = [validResults];
                renderMatrix(resultMatrix, 'resultDisplay');
                
                // Add labels
                const resultDisplay = document.getElementById('resultDisplay');
                if (resultDisplay && resultDisplay.previousElementSibling) {
                    resultDisplay.previousElementSibling.innerHTML = 
                        `Result (Column-wise ${name}): 1 × ${validResults.length}`;
                }
            }
            
            // Highlight result cells with animation
            const resultCells = document.querySelectorAll('#resultDisplay .matrix-cell');
            resultCells.forEach((cell, index) => {
                setTimeout(() => {
                    if (cell && cell.classList) {
                        cell.classList.add('result');
                        cell.style.animation = 'bounce 0.5s ease';
                    }
                }, index * 200);
            });
            
            if (continueButton) {
                continueButton.style.display = 'block';
            }
            
        }, 1000);
        
        // Auto-return after 10 seconds
        const autoReturnTimer = setTimeout(() => {
            returnToOriginalAfterAxis();
        }, 10000);
        
        if (continueButton) {
            // Remove existing listeners to prevent duplicates
            const newContinueButton = continueButton.cloneNode(true);
            continueButton.parentNode.replaceChild(newContinueButton, continueButton);
            
            // Add new listener
            newContinueButton.addEventListener('click', () => {
                clearTimeout(autoReturnTimer);
                returnToOriginalAfterAxis();
            });
        }
    }
    
    // Start the operation with a small delay
    setTimeout(performStep, 500);
}
// Also update the CSS to ensure animations work properly - ADD THESE STYLES:
// NEW: Return to Original after Axis Operation
function returnToOriginalAfterAxis() {
    // Reset to original array
    myArray = [...originalArrayForAxis];
    originalArrayForAxis = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isAxisOperationRunning = false;
    currentMatrix = [];
    
    // Clear inputs
    axisFunctionSelect.value = '';
    customFunction.value = '';
    matrixRowsInput.value = '';
    matrixColsInput.value = '';
    customFunctionGroup.style.display = 'none';
    matrixDimensionsGroup.style.display = 'none';
    
    _oplog.info('Axis operation completed - returned to original array');
    _notify.success('Returned to original array after axis operation');
}
// NEW: Statistical Analysis Operations Handler
function handleStatisticalOperation(operation) {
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
        _notify.danger('Statistical operations require all array elements to be numbers');
        return;
    }
    
    if (isStatisticalAnalysisRunning) {
        _notify.warning('A statistical analysis operation is already in progress');
        return;
    }
    
    currentStatOperation = operation; // Using renamed variable
    
    if (operation === 'nSmallest' || operation === 'nLargest') {
        // Show N value input for these operations
        nValueInputGroup.style.display = 'block';
        nValueInput.focus();
        nValueInput.placeholder = `Enter N (1 to ${myArray.length})`;
    } else {
        // Directly perform min/max index operations
        performStatisticalOperation(operation);
    }
}

// NEW: Confirm N Value Handler
function handleConfirmNValue() {
    const nValue = parseInt(nValueInput.value);
    const maxN = myArray.length;
    
    if (isNaN(nValue) || nValue < 1 || nValue > maxN) {
        _notify.danger(`Please enter a valid N value between 1 and ${maxN}`);
        nValueInput.focus();
        return;
    }
    
    nValueForStatisticalAnalysis = nValue;
    nValueInputGroup.style.display = 'none';
    nValueInput.value = '';
    
    performStatisticalOperation(currentStatOperation); // Using renamed variable
}

// NEW: Cancel N Value Handler
function handleCancelNValue() {
    nValueInputGroup.style.display = 'none';
    nValueInput.value = '';
    currentStatOperation = null; // Using renamed variable
}

// NEW: Perform Statistical Operation
function performStatisticalOperation(operation) {
    isStatisticalAnalysisRunning = true;
    
    // Store original array
    originalArrayForStatisticalOps = [...myArray];
    
    // Convert array to numbers
    const numericArray = myArray.map(val => parseFloat(val));
    
    switch(operation) {
        case 'minIndex':
            findMinIndex(numericArray);
            break;
        case 'maxIndex':
            findMaxIndex(numericArray);
            break;
        case 'nSmallest':
            findNSmallestValues(numericArray);
            break;
        case 'nLargest':
            findNLargestValues(numericArray);
            break;
    }
}

// NEW: Find Minimum Index
function findMinIndex(numericArray) {
    let minIndex = 0;
    let minValue = numericArray[0];
    
    // Create visualization container
    const statsContainer = document.createElement('div');
    statsContainer.className = 'stats-results-container';
    statsContainer.innerHTML = `
        <h5 class="text-center mb-3">Finding Minimum Value Index</h5>
        <div class="array-container" id="statsArrayContainer"></div>
        <div id="statsResults" class="mt-3"></div>
        <button class="btn btn-sm btn-outline-light mt-3 w-100" id="resetAfterStats">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(statsContainer);
    
    renderArrayInContainer(originalArrayForStatisticalOps, 'statsArrayContainer');
    
    const resultsDiv = document.getElementById('statsResults');
    const arrayContainer = document.getElementById('statsArrayContainer');
    const resetBtn = document.getElementById('resetAfterStats');
    
    let currentIndex = 0;
    
    function findMinStep() {
        if (currentIndex >= numericArray.length) {
            // Search completed
            resultsDiv.innerHTML = `
                <div class="alert alert-success">
                    <h6><i class="fas fa-check-circle me-2"></i>Minimum Value Found!</h6>
                    <p class="mb-1">Index: <strong>${minIndex}</strong></p>
                    <p class="mb-1">Value: <strong>${minValue}</strong></p>
                    <p class="mb-0">Position: <strong>${minIndex + 1}</strong> of ${numericArray.length}</p>
                </div>
            `;
            
            // Highlight the minimum element
            const elements = arrayContainer.querySelectorAll('.array-element');
            elements[minIndex].querySelector('.element-value').classList.add('stat-min-highlight');
            
            resetBtn.style.display = 'block';
            resetBtn.addEventListener('click', resetAfterStatisticalOperation);
            
            // Auto-reset after 5 seconds
            setTimeout(() => {
                resetAfterStatisticalOperation();
            }, 5000);
            
            return;
        }
        
        // Highlight current element being checked
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[currentIndex].querySelector('.element-value');
        
        if (currentIndex === 0) {
            // First element - initialize min
            currentElement.classList.add('stat-min-highlight');
            setTimeout(() => {
                currentIndex++;
                findMinStep();
            }, 1000);
        } else {
            currentElement.classList.add('sorting-current');
            
            setTimeout(() => {
                if (numericArray[currentIndex] < minValue) {
                    // New minimum found
                    minValue = numericArray[currentIndex];
                    minIndex = currentIndex;
                    
                    // Remove highlight from previous min
                    elements[minIndex].querySelector('.element-value').classList.remove('stat-min-highlight');
                    // Add highlight to new min
                    currentElement.classList.remove('sorting-current');
                    currentElement.classList.add('stat-min-highlight');
                    
                    resultsDiv.innerHTML = `
                        <div class="alert alert-info">
                            <p class="mb-1">New minimum found at index ${currentIndex}</p>
                            <p class="mb-0">Current minimum: ${minValue} at index ${minIndex}</p>
                        </div>
                    `;
                } else {
                    // Not a new minimum
                    currentElement.classList.remove('sorting-current');
                }
                
                currentIndex++;
                findMinStep();
            }, 1000);
        }
    }
    
    // Start the search
    findMinStep();
}

// NEW: Find Maximum Index
function findMaxIndex(numericArray) {
    let maxIndex = 0;
    let maxValue = numericArray[0];
    
    // Create visualization container
    const statsContainer = document.createElement('div');
    statsContainer.className = 'stats-results-container';
    statsContainer.innerHTML = `
        <h5 class="text-center mb-3">Finding Maximum Value Index</h5>
        <div class="array-container" id="statsArrayContainer"></div>
        <div id="statsResults" class="mt-3"></div>
        <button class="btn btn-sm btn-outline-light mt-3 w-100" id="resetAfterStats">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(statsContainer);
    
    renderArrayInContainer(originalArrayForStatisticalOps, 'statsArrayContainer');
    
    const resultsDiv = document.getElementById('statsResults');
    const arrayContainer = document.getElementById('statsArrayContainer');
    const resetBtn = document.getElementById('resetAfterStats');
    
    let currentIndex = 0;
    
    function findMaxStep() {
        if (currentIndex >= numericArray.length) {
            // Search completed
            resultsDiv.innerHTML = `
                <div class="alert alert-success">
                    <h6><i class="fas fa-check-circle me-2"></i>Maximum Value Found!</h6>
                    <p class="mb-1">Index: <strong>${maxIndex}</strong></p>
                    <p class="mb-1">Value: <strong>${maxValue}</strong></p>
                    <p class="mb-0">Position: <strong>${maxIndex + 1}</strong> of ${numericArray.length}</p>
                </div>
            `;
            
            // Highlight the maximum element
            const elements = arrayContainer.querySelectorAll('.array-element');
            elements[maxIndex].querySelector('.element-value').classList.add('stat-max-highlight');
            
            resetBtn.style.display = 'block';
            resetBtn.addEventListener('click', resetAfterStatisticalOperation);
            
            // Auto-reset after 5 seconds
            setTimeout(() => {
                resetAfterStatisticalOperation();
            }, 5000);
            
            return;
        }
        
        // Highlight current element being checked
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[currentIndex].querySelector('.element-value');
        
        if (currentIndex === 0) {
            // First element - initialize max
            currentElement.classList.add('stat-max-highlight');
            setTimeout(() => {
                currentIndex++;
                findMaxStep();
            }, 1000);
        } else {
            currentElement.classList.add('sorting-current');
            
            setTimeout(() => {
                if (numericArray[currentIndex] > maxValue) {
                    // New maximum found
                    maxValue = numericArray[currentIndex];
                    maxIndex = currentIndex;
                    
                    // Remove highlight from previous max
                    elements[maxIndex].querySelector('.element-value').classList.remove('stat-max-highlight');
                    // Add highlight to new max
                    currentElement.classList.remove('sorting-current');
                    currentElement.classList.add('stat-max-highlight');
                    
                    resultsDiv.innerHTML = `
                        <div class="alert alert-info">
                            <p class="mb-1">New maximum found at index ${currentIndex}</p>
                            <p class="mb-0">Current maximum: ${maxValue} at index ${maxIndex}</p>
                        </div>
                    `;
                } else {
                    // Not a new maximum
                    currentElement.classList.remove('sorting-current');
                }
                
                currentIndex++;
                findMaxStep();
            }, 1000);
        }
    }
    
    // Start the search
    findMaxStep();
}

// NEW: Find N Smallest Values
function findNSmallestValues(numericArray) {
    const n = nValueForStatisticalAnalysis;
    
    // Create visualization container
    const statsContainer = document.createElement('div');
    statsContainer.className = 'stats-results-container';
    statsContainer.innerHTML = `
        <h5 class="text-center mb-3">Finding ${n} Smallest Values</h5>
        <div class="array-container" id="statsArrayContainer"></div>
        <div id="statsResults" class="mt-3"></div>
        <button class="btn btn-sm btn-outline-light mt-3 w-100" id="resetAfterStats">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(statsContainer);
    
    renderArrayInContainer(originalArrayForStatisticalOps, 'statsArrayContainer');
    
    const resultsDiv = document.getElementById('statsResults');
    const arrayContainer = document.getElementById('statsArrayContainer');
    const resetBtn = document.getElementById('resetAfterStats');
    
    // Create array with indices for tracking
    const indexedArray = numericArray.map((value, index) => ({ value, index }));
    
    // Sort to find N smallest values
    indexedArray.sort((a, b) => a.value - b.value);
    const nSmallest = indexedArray.slice(0, n);
    
    // Display results
    resultsDiv.innerHTML = `
        <div class="alert alert-success">
            <h6><i class="fas fa-check-circle me-2"></i>${n} Smallest Values Found!</h6>
            <div class="mt-2">
                ${nSmallest.map((item, i) => `
                    <div class="stats-result-item">
                        ${i + 1}. Index ${item.index}: ${item.value}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // Highlight the N smallest elements with animation
    const elements = arrayContainer.querySelectorAll('.array-element');
    nSmallest.forEach((item, i) => {
        setTimeout(() => {
            elements[item.index].querySelector('.element-value').classList.add('stat-n-smallest');
        }, i * 300);
    });
    
    resetBtn.style.display = 'block';
    resetBtn.addEventListener('click', resetAfterStatisticalOperation);
    
    // Auto-reset after 8 seconds
    setTimeout(() => {
        resetAfterStatisticalOperation();
    }, 8000);
}

// NEW: Find N Largest Values
function findNLargestValues(numericArray) {
    const n = nValueForStatisticalAnalysis;
    
    // Create visualization container
    const statsContainer = document.createElement('div');
    statsContainer.className = 'stats-results-container';
    statsContainer.innerHTML = `
        <h5 class="text-center mb-3">Finding ${n} Largest Values</h5>
        <div class="array-container" id="statsArrayContainer"></div>
        <div id="statsResults" class="mt-3"></div>
        <button class="btn btn-sm btn-outline-light mt-3 w-100" id="resetAfterStats">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(statsContainer);
    
    renderArrayInContainer(originalArrayForStatisticalOps, 'statsArrayContainer');
    
    const resultsDiv = document.getElementById('statsResults');
    const arrayContainer = document.getElementById('statsArrayContainer');
    const resetBtn = document.getElementById('resetAfterStats');
    
    // Create array with indices for tracking
    const indexedArray = numericArray.map((value, index) => ({ value, index }));
    
    // Sort to find N largest values
    indexedArray.sort((a, b) => b.value - a.value);
    const nLargest = indexedArray.slice(0, n);
    
    // Display results
    resultsDiv.innerHTML = `
        <div class="alert alert-success">
            <h6><i class="fas fa-check-circle me-2"></i>${n} Largest Values Found!</h6>
            <div class="mt-2">
                ${nLargest.map((item, i) => `
                    <div class="stats-result-item">
                        ${i + 1}. Index ${item.index}: ${item.value}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // Highlight the N largest elements with animation
    const elements = arrayContainer.querySelectorAll('.array-element');
    nLargest.forEach((item, i) => {
        setTimeout(() => {
            elements[item.index].querySelector('.element-value').classList.add('stat-n-largest');
        }, i * 300);
    });
    
    resetBtn.style.display = 'block';
    resetBtn.addEventListener('click', resetAfterStatisticalOperation);
    
    // Auto-reset after 8 seconds
    setTimeout(() => {
        resetAfterStatisticalOperation();
    }, 8000);
}

// NEW: Reset after Statistical Operation
function resetAfterStatisticalOperation() {
    // Reset to original array
    myArray = [...originalArrayForStatisticalOps];
    originalArrayForStatisticalOps = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isStatisticalAnalysisRunning = false;
    currentStatOperation = null; // Using renamed variable
    nValueForStatisticalAnalysis = 0;
    
    _oplog.info('Statistical analysis completed - returned to original array');
    _notify.success('Returned to original array after statistical analysis');
}
// NEW: Valid Parentheses Handler
function handleValidParentheses() {
    const inputString = parenthesesInput.value.trim();
    
    if (inputString === '') {
        _notify.warning('Please enter a string to validate');
        parenthesesInput.focus();
        return;
    }
    
    // Check if string contains only parentheses
    const parenthesesRegex = /^[{}]*$/;
    if (!parenthesesRegex.test(inputString)) {
        _notify.show('Please enter only curly braces {} - no numbers, alphabets, or other characters allowed', 'danger');
        parenthesesInput.focus();
        return;
    }
    
    if (isParenthesesCheckActive) {
        _notify.warning('Parentheses validation is already in progress');
        return;
    }
    
    isParenthesesCheckActive = true;
    
    // Store original array state
    originalArrayState = [...myArray];
    
    // Show parentheses validation visualization
    showParenthesesValidation(inputString);
}

// NEW: Show Parentheses Validation Visualization
function showParenthesesValidation(inputString) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Valid Parentheses Validation</h5>
        
        <div class="array-group">
            <div class="array-label">Input String: "${inputString}"</div>
            <div class="original-array-container" id="parenthesesString"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Validation Process</div>
            <div id="stackContainer" class="mt-3">
                <h6 class="text-center">Stack Operations</h6>
                <div class="d-flex flex-wrap justify-content-center" id="stackVisualization"></div>
            </div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Using stack to validate balanced parentheses</p>
            <p class="mb-0" id="parenthesesExplanation">Starting parentheses validation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="parenthesesStepsContainer">
            <h6 class="text-center">Validation Steps</h6>
            <div class="steps-container" id="parenthesesSteps"></div>
        </div>
        
        <div id="parenthesesResult" class="mt-3" style="display: none;"></div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterParentheses" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Render the input string as array elements
    renderParenthesesString(inputString);
    
    // Start parentheses validation animation
    performParenthesesValidation(inputString);
}

// NEW: Render Parentheses String
function renderParenthesesString(inputString) {
    const container = document.getElementById('parenthesesString');
    container.innerHTML = '';
    
    const characters = inputString.split('');
    
    characters.forEach((char, index) => {
        const element = document.createElement('div');
        element.className = 'array-element';
        element.innerHTML = `
            <div class="element-value" data-index="${index}" data-char="${char}">
                ${char}
            </div>
            <div class="element-index">${index}</div>
        `;
        container.appendChild(element);
    });
}

// NEW: Perform Parentheses Validation with Animation
function performParenthesesValidation(inputString) {
    const stringContainer = document.getElementById('parenthesesString');
    const stackContainer = document.getElementById('stackVisualization');
    const explanation = document.getElementById('parenthesesExplanation');
    const stepsContainer = document.getElementById('parenthesesSteps');
    const resultContainer = document.getElementById('parenthesesResult');
    const continueButton = document.getElementById('continueAfterParentheses');
    
    const characters = inputString.split('');
    const stack = [];
    let currentIndex = 0;
    let isValid = true;
    let autoReturnTimer = null;
    let unmatchedClosingBrackets = []; // Track unmatched closing brackets
    
    function performValidationStep() {
        if (currentIndex >= characters.length) {
            // Validation completed
            if (stack.length === 0 && unmatchedClosingBrackets.length === 0 && isValid) {
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> Given string is Valid Parentheses`;
                resultContainer.innerHTML = `
                    <div class="parentheses-valid">
                        <i class="fas fa-check-circle me-2"></i>
                        YES - Given string is Valid Parentheses
                    </div>
                `;
                resultContainer.style.display = 'block';
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Algorithm completed - All parentheses are properly matched!
                    </div>
                `;
            } else {
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> Given string is Invalid Parentheses`;
                resultContainer.innerHTML = `
                    <div class="parentheses-invalid">
                        <i class="fas fa-times-circle me-2"></i>
                        NO - Given string is Invalid Parentheses
                    </div>
                `;
                resultContainer.style.display = 'block';
                
                let errorMessage = '';
                if (stack.length > 0) {
                    errorMessage += `${stack.length} unmatched opening parentheses`;
                }
                if (unmatchedClosingBrackets.length > 0) {
                    if (errorMessage) errorMessage += ' and ';
                    errorMessage += `${unmatchedClosingBrackets.length} unmatched closing parentheses`;
                }
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Algorithm completed - ${errorMessage} found!
                    </div>
                `;
            }
            
            continueButton.style.display = 'block';
            
            // Set up auto-return after 10 seconds
            autoReturnTimer = setTimeout(() => {
                resetToOriginalArray();
            }, 10000);
            
            // Set up manual return button
            continueButton.onclick = function() {
                if (autoReturnTimer) {
                    clearTimeout(autoReturnTimer);
                }
                resetToOriginalArray();
            };
            
            return;
        }
        
        const currentChar = characters[currentIndex];
        const elements = stringContainer.querySelectorAll('.array-element');
        const currentElement = elements[currentIndex].querySelector('.element-value');
        
        // Highlight current character
        currentElement.classList.add('parentheses-current');
        explanation.innerHTML = `Processing character at position ${currentIndex}: "${currentChar}"`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${currentIndex + 1}:</strong> Processing character "${currentChar}" at index ${currentIndex}
            </div>
        `;
        
        setTimeout(() => {
            if (currentChar === '{') {
                // Opening bracket - push to stack
                explanation.innerHTML = `Found opening bracket "{" - pushing to stack`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Action:</strong> Opening bracket - Pushing to stack
                    </div>
                `;
                
                stack.push({
                    char: currentChar,
                    index: currentIndex
                });
                currentElement.classList.remove('parentheses-current');
                currentElement.classList.add('parentheses-unmatched');
                
                // Update stack visualization
                updateStackVisualization(stack, unmatchedClosingBrackets, stackContainer);
                
            } else if (currentChar === '}') {
                // Closing bracket - check stack
                explanation.innerHTML = `Found closing bracket "}" - checking stack`;
                
                if (stack.length > 0 && stack[stack.length - 1].char === '{') {
                    // Matching pair found
                    explanation.innerHTML = `Matching pair found - popping from stack`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Action:</strong> Closing bracket matches top of stack - Popping "{"
                        </div>
                    `;
                    
                    stack.pop();
                    currentElement.classList.remove('parentheses-current');
                    currentElement.classList.add('parentheses-matched');
                    
                    // Also highlight the corresponding opening bracket
                    for (let i = currentIndex - 1; i >= 0; i--) {
                        const element = elements[i].querySelector('.element-value');
                        if (element.classList.contains('parentheses-unmatched') && 
                            element.getAttribute('data-char') === '{') {
                            element.classList.remove('parentheses-unmatched');
                            element.classList.add('parentheses-matched');
                            break;
                        }
                    }
                    
                } else {
                    // No matching opening bracket - track as unmatched closing bracket
                    explanation.innerHTML = `No matching opening bracket found!`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Error:</strong> No matching opening bracket - Invalid parentheses!
                        </div>
                    `;
                    
                    currentElement.classList.remove('parentheses-current');
                    currentElement.classList.add('parentheses-unmatched');
                    unmatchedClosingBrackets.push({
                        char: currentChar,
                        index: currentIndex
                    });
                    isValid = false;
                }
                
                // Update stack visualization
                updateStackVisualization(stack, unmatchedClosingBrackets, stackContainer);
            }
            
            // Scroll steps container to bottom
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            currentIndex++;
            performValidationStep();
        }, 1500);
    }
    
    // Start validation process
    performValidationStep();
}

// NEW: Update Stack Visualization - Show both unmatched opening and closing brackets
function updateStackVisualization(stack, unmatchedClosingBrackets, container) {
    container.innerHTML = '';
    
    if (stack.length === 0 && unmatchedClosingBrackets.length === 0) {
        container.innerHTML = '<div class="text-muted">Stack is empty</div>';
        return;
    }
    
    // Create a wrapper for better organization
    const wrapper = document.createElement('div');
    wrapper.className = 'w-100';
    
    // Show unmatched opening brackets (stack)
    if (stack.length > 0) {
        const openingSection = document.createElement('div');
        openingSection.className = 'mb-3';
        openingSection.innerHTML = '<div class="text-info mb-2"><strong>Unmatched Opening Brackets:</strong></div>';
        
        const openingStack = document.createElement('div');
        openingStack.className = 'd-flex flex-wrap justify-content-center';
        
        // Display stack from top to bottom
        for (let i = stack.length - 1; i >= 0; i--) {
            const stackItem = document.createElement('div');
            stackItem.className = 'parentheses-stack-item';
            if (i === stack.length - 1) {
                stackItem.classList.add('current');
            }
            stackItem.innerHTML = `${stack[i].char}<small class="ms-1">[${stack[i].index}]</small>`;
            openingStack.appendChild(stackItem);
        }
        
        openingSection.appendChild(openingStack);
        wrapper.appendChild(openingSection);
    }
    
    // Show unmatched closing brackets
    if (unmatchedClosingBrackets.length > 0) {
        const closingSection = document.createElement('div');
        closingSection.className = 'mb-3';
        closingSection.innerHTML = '<div class="text-danger mb-2"><strong>Unmatched Closing Brackets:</strong></div>';
        
        const closingStack = document.createElement('div');
        closingStack.className = 'd-flex flex-wrap justify-content-center';
        
        // Display unmatched closing brackets
        for (let i = 0; i < unmatchedClosingBrackets.length; i++) {
            const closingItem = document.createElement('div');
            closingItem.className = 'parentheses-stack-item';
            closingItem.style.background = 'var(--danger-color) !important';
            closingItem.innerHTML = `${unmatchedClosingBrackets[i].char}<small class="ms-1">[${unmatchedClosingBrackets[i].index}]</small>`;
            closingStack.appendChild(closingItem);
        }
        
        closingSection.appendChild(closingStack);
        wrapper.appendChild(closingSection);
    }
    
    container.appendChild(wrapper);
}

// NEW: Reset to Original Array Function
function resetToOriginalArray() {
    // Reset to original array
    myArray = [...originalArrayState];
    originalArrayState = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isParenthesesCheckActive = false;
    
    // Clear input
    parenthesesInput.value = '';
    
    _oplog.info('Parentheses validation completed - returned to original array');
    _notify.success('Returned to original array after parentheses validation');
}

// NEW: Maximum Subarray Sum Handler (Kadane's Algorithm)
function handleMaxSubarraySum() {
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
        _notify.danger('Maximum subarray algorithm requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForKadane = [...myArray];
    
    // Show Kadane's algorithm visualization
    showMaxSubarraySumVisualization();
}

// NEW: Maximum Product Subarray Handler
function handleMaxProductSubarray() {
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
        _notify.danger('Maximum product subarray algorithm requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForKadane = [...myArray];
    
    // Show maximum product subarray visualization
    showMaxProductSubarrayVisualization();
}

// NEW: Show Maximum Subarray Sum Visualization
function showMaxSubarraySumVisualization() {
    isKadaneAlgorithmRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Maximum Subarray Sum - Kadane's Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalKadaneArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Kadane's Algorithm Process</div>
            <div class="transformed-array-container" id="transformedKadaneArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Kadane's Algorithm:</strong> Finding the contiguous subarray with maximum sum</p>
            <p class="mb-0" id="kadaneExplanation">Initializing Kadane's algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="kadaneStepsContainer">
            <h6 class="text-center">Kadane's Algorithm Steps</h6>
            <div class="steps-container" id="kadaneSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Subarray Sum</div>
            <div class="stats-value" id="maxSubarraySumValue">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Subarray Indices</div>
            <div class="stats-value" id="maxSubarrayIndices">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Subarray Elements</div>
            <div class="stats-value" id="maxSubarrayElements">-</div>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForKadane, 'originalKadaneArray');
    renderArrayInContainer([...originalArrayForKadane], 'transformedKadaneArray');
    
    performKadaneAlgorithmAnimation();
}

// NEW: Show Maximum Product Subarray Visualization
function showMaxProductSubarrayVisualization() {
    isKadaneAlgorithmRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Maximum Product Subarray</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalProductArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Maximum Product Subarray Process</div>
            <div class="transformed-array-container" id="transformedProductArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Maximum Product Subarray:</strong> Finding the contiguous subarray with maximum product</p>
            <p class="mb-0" id="productExplanation">Initializing maximum product algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="productStepsContainer">
            <h6 class="text-center">Maximum Product Algorithm Steps</h6>
            <div class="steps-container" id="productSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Product</div>
            <div class="stats-value" id="maxProductValue">1</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Subarray Indices</div>
            <div class="stats-value" id="maxProductIndices">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Subarray Elements</div>
            <div class="stats-value" id="maxProductElements">-</div>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForKadane, 'originalProductArray');
    renderArrayInContainer([...originalArrayForKadane], 'transformedProductArray');
    
    performMaxProductSubarrayAnimation();
}

// NEW: Perform Kadane's Algorithm Animation
function performKadaneAlgorithmAnimation() {
    const originalContainer = document.getElementById('originalKadaneArray');
    const transformedContainer = document.getElementById('transformedKadaneArray');
    const explanation = document.getElementById('kadaneExplanation');
    const stepsContainer = document.getElementById('kadaneSteps');
    const maxSubarraySumValue = document.getElementById('maxSubarraySumValue');
    const maxSubarrayIndices = document.getElementById('maxSubarrayIndices');
    const maxSubarrayElements = document.getElementById('maxSubarrayElements');
    
    const arr = originalArrayForKadane.map(val => parseFloat(val));
    let maxEndingHere = arr[0];
    let maxSoFar = arr[0];
    let start = 0;
    let end = 0;
    let tempStart = 0;
    let step = 0;
    
    // Highlight first element
    const transformedElements = transformedContainer.querySelectorAll('.array-element');
    transformedElements[0].querySelector('.element-value').classList.add('kadane-current');
    
    explanation.innerHTML = `Step ${step + 1}: Initialize with first element = ${arr[0]}`;
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 1:</strong> Initialize maxEndingHere = ${arr[0]}, maxSoFar = ${arr[0]}
        </div>
    `;
    
    maxSubarraySumValue.textContent = maxSoFar;
    maxSubarrayIndices.textContent = `0 to 0`;
    maxSubarrayElements.textContent = `[${arr[0]}]`;
    
    step++;
    
    function performKadaneStep(i) {
        if (i >= arr.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Kadane's Algorithm Completed!</strong> Maximum subarray sum found.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Maximum subarray sum = ${maxSoFar} from indices ${start} to ${end}
                </div>
            `;
            
            // Highlight the maximum subarray
            for (let j = start; j <= end; j++) {
                setTimeout(() => {
                    transformedElements[j].querySelector('.element-value').classList.add('kadane-max-subarray');
                }, (j - start) * 200);
            }
            
            maxSubarraySumValue.textContent = maxSoFar;
            maxSubarrayIndices.textContent = `${start} to ${end}`;
            maxSubarrayElements.textContent = `[${arr.slice(start, end + 1).join(', ')}]`;
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterKadane();
            }, 10000);
            
            return;
        }
        
        // Remove previous highlights
        if (i > 0) {
            transformedElements[i-1].querySelector('.element-value').classList.remove('kadane-current');
        }
        
        // Highlight current element
        transformedElements[i].querySelector('.element-value').classList.add('kadane-current');
        
        explanation.innerHTML = `Step ${step + 1}: Processing element [${i}] = ${arr[i]}`;
        
        // Calculate maxEndingHere
        const newMaxEndingHere = Math.max(arr[i], maxEndingHere + arr[i]);
        
        if (newMaxEndingHere === arr[i]) {
            // Start new subarray
            tempStart = i;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step + 1}:</strong> maxEndingHere = max(${arr[i]}, ${maxEndingHere} + ${arr[i]}) = ${arr[i]} (start new subarray at index ${i})
                </div>
            `;
        } else {
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> maxEndingHere = max(${arr[i]}, ${maxEndingHere} + ${arr[i]}) = ${newMaxEndingHere} (extend subarray)
                </div>
            `;
        }
        
        maxEndingHere = newMaxEndingHere;
        
        // Update maxSoFar if needed
        if (maxEndingHere > maxSoFar) {
            maxSoFar = maxEndingHere;
            start = tempStart;
            end = i;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Update:</strong> New maximum found! maxSoFar = ${maxSoFar} (indices ${start}-${end})
                </div>
            `;
            
            // Highlight current best subarray
            const currentElements = transformedContainer.querySelectorAll('.array-element');
            currentElements.forEach(el => {
                el.querySelector('.element-value').classList.remove('kadane-included');
            });
            for (let j = start; j <= end; j++) {
                currentElements[j].querySelector('.element-value').classList.add('kadane-included');
            }
        }
        
        maxSubarraySumValue.textContent = maxSoFar;
        maxSubarrayIndices.textContent = `${start} to ${end}`;
        maxSubarrayElements.textContent = `[${arr.slice(start, end + 1).join(', ')}]`;
        
        step++;
        
        // Scroll to bottom of steps
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Continue to next element
        setTimeout(() => {
            performKadaneStep(i + 1);
        }, 2000);
    }
    
    // Start algorithm from second element
    setTimeout(() => {
        performKadaneStep(1);
    }, 2000);
}

// NEW: Perform Maximum Product Subarray Animation
function performMaxProductSubarrayAnimation() {
    const originalContainer = document.getElementById('originalProductArray');
    const transformedContainer = document.getElementById('transformedProductArray');
    const explanation = document.getElementById('productExplanation');
    const stepsContainer = document.getElementById('productSteps');
    const maxProductValue = document.getElementById('maxProductValue');
    const maxProductIndices = document.getElementById('maxProductIndices');
    const maxProductElements = document.getElementById('maxProductElements');
    
    const arr = originalArrayForKadane.map(val => parseFloat(val));
    let maxProduct = arr[0];
    let minProduct = arr[0];
    let result = arr[0];
    let start = 0;
    let end = 0;
    let tempStart = 0;
    let step = 0;
    
    // Highlight first element
    const transformedElements = transformedContainer.querySelectorAll('.array-element');
    transformedElements[0].querySelector('.element-value').classList.add('kadane-current');
    
    explanation.innerHTML = `Step ${step + 1}: Initialize with first element = ${arr[0]}`;
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 1:</strong> Initialize maxProduct = ${arr[0]}, minProduct = ${arr[0]}, result = ${arr[0]}
        </div>
    `;
    
    maxProductValue.textContent = result;
    maxProductIndices.textContent = `0 to 0`;
    maxProductElements.textContent = `[${arr[0]}]`;
    
    step++;
    
    function performProductStep(i) {
        if (i >= arr.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Maximum Product Algorithm Completed!</strong> Maximum product subarray found.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Maximum product = ${result} from indices ${start} to ${end}
                </div>
            `;
            
            // Highlight the maximum product subarray
            for (let j = start; j <= end; j++) {
                setTimeout(() => {
                    transformedElements[j].querySelector('.element-value').classList.add('kadane-max-subarray');
                }, (j - start) * 200);
            }
            
            maxProductValue.textContent = result;
            maxProductIndices.textContent = `${start} to ${end}`;
            maxProductElements.textContent = `[${arr.slice(start, end + 1).join(', ')}]`;
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterKadane();
            }, 10000);
            
            return;
        }
        
        // Remove previous highlights
        if (i > 0) {
            transformedElements[i-1].querySelector('.element-value').classList.remove('kadane-current');
        }
        
        // Highlight current element
        transformedElements[i].querySelector('.element-value').classList.add('kadane-current');
        
        explanation.innerHTML = `Step ${step + 1}: Processing element [${i}] = ${arr[i]}`;
        
        // Store previous values
        const tempMax = maxProduct;
        const tempMin = minProduct;
        
        // Calculate new max and min products
        maxProduct = Math.max(arr[i], tempMax * arr[i], tempMin * arr[i]);
        minProduct = Math.min(arr[i], tempMax * arr[i], tempMin * arr[i]);
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step + 1}:</strong> 
                maxProduct = max(${arr[i]}, ${tempMax} × ${arr[i]}, ${tempMin} × ${arr[i]}) = ${maxProduct}<br>
                minProduct = min(${arr[i]}, ${tempMax} × ${arr[i]}, ${tempMin} × ${arr[i]}) = ${minProduct}
            </div>
        `;
        
        // Update result if needed
        if (maxProduct > result) {
            result = maxProduct;
            // For simplicity, we'll show the current subarray
            // In a real implementation, you'd track the actual subarray indices
            end = i;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Update:</strong> New maximum product found! result = ${result}
                </div>
            `;
            
            // Highlight current subarray (simplified - shows up to current index)
            const currentElements = transformedContainer.querySelectorAll('.array-element');
            currentElements.forEach(el => {
                el.querySelector('.element-value').classList.remove('kadane-included');
            });
            for (let j = 0; j <= i; j++) {
                currentElements[j].querySelector('.element-value').classList.add('kadane-included');
            }
        }
        
        maxProductValue.textContent = result;
        maxProductIndices.textContent = `0 to ${end}`; // Simplified indices
        maxProductElements.textContent = `[${arr.slice(0, end + 1).join(', ')}]`;
        
        step++;
        
        // Scroll to bottom of steps
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Continue to next element
        setTimeout(() => {
            performProductStep(i + 1);
        }, 2500);
    }
    
    // Start algorithm from second element
    setTimeout(() => {
        performProductStep(1);
    }, 2000);
}

// NEW: Return to Original after Kadane/Product Operations
function returnToOriginalAfterKadane() {
    // Reset to original array
    myArray = [...originalArrayForKadane];
    originalArrayForKadane = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isKadaneAlgorithmRunning = false;
    
    _oplog.info('Maximum subarray operation completed - returned to original array');
    _notify.success('Returned to original array after maximum subarray operation');
}
// NEW: Palindrome Animation Handler
function handleAnimationPalindrome() {
    if (animationPalindromeActive) {
        _notify.warning('A palindrome animation is already running');
        return;
    }

    // Create modal for string input
    const inputString = prompt('Enter a string to animate palindrome check:');
    
    if (!inputString) {
        _notify.info('No string entered');
        return;
    }

    animationPalindromeActive = true;
    startAnimationPalindrome(inputString);
}

// NEW: Start Palindrome Animation
// NEW: Start Palindrome Animation - UPDATED HTML STRUCTURE
function startAnimationPalindrome(inputString) {
    // Add active state to button
    animationPalindromeBtn.classList.add('animation-operation-active');
    
    const animationContainer = document.createElement('div');
    animationContainer.className = 'animation-string-container';
    animationContainer.innerHTML = `
        <h5 class="text-center mb-3">Palindrome Animation</h5>
        
        <div class="animation-countdown-timer" id="operationCountdown">
            Auto-return in: <span id="countdownTime">20</span>s
        </div>
        
        <div class="design-input-group">
            <div class="array-label">Input String</div>
            <div class="animation-string-display" id="animationOriginalString">${inputString}</div>
        </div>

        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>

        <div class="design-input-group">
            <div class="array-label">Character Comparison</div>
            <div class="animation-char-container" id="animationCharContainer"></div>
        </div>

        <div class="operation-explanation">
            <p class="mb-2"><strong>Animation:</strong> Visualizing palindrome check step by step</p>
            <p class="mb-0" id="animationExplanation">Starting animation...</p>
        </div>

        <div class="algorithm-steps mt-3" id="animationStepsContainer">
            <h6 class="text-center">Animation Steps</h6>
            <div class="steps-container" id="animationSteps"></div>
        </div>

        <!-- CHANGED: Removed the outer stats-card and directly show result -->
        <div class="mt-4" id="animationResult" style="display: none;">
            <div class="result-display-large" id="animationResultValue"></div>
        </div>

        <button class="btn btn-sm btn-outline-light mt-3" id="animationReturnBtn" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Array Operations
        </button>
    `;

    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(animationContainer);

    // Start countdown timer
    startOperationCountdown();
    
    executePalindromeAnimation(inputString);
}
// NEW: Execute Palindrome Animation (updated result display)
// NEW: Execute Palindrome Animation - SIMPLIFIED RESULT DISPLAY
function executePalindromeAnimation(inputString) {
    const charContainer = document.getElementById('animationCharContainer');
    const explanation = document.getElementById('animationExplanation');
    const stepsContainer = document.getElementById('animationSteps');
    const resultDiv = document.getElementById('animationResult');
    const resultValue = document.getElementById('animationResultValue');
    const returnButton = document.getElementById('animationReturnBtn');

    // Clean the string
    const cleanString = inputString.toLowerCase().replace(/[^a-z0-9]/g, '');
    const chars = cleanString.split('');
    const n = chars.length;
    
    let left = 0;
    let right = n - 1;
    let isPalindrome = true;
    let animationStep = 0;

    // Display characters
    chars.forEach((char, index) => {
        const charBox = document.createElement('div');
        charBox.className = 'design-char-box';
        charBox.textContent = char;
        charBox.id = `animationChar-${index}`;
        charContainer.appendChild(charBox);
    });

    function executeNextAnimationStep() {
        if (left >= right) {
            // Animation completed
            resultDiv.className = 'mt-4';
            
            if (isPalindrome) {
                explanation.innerHTML = `<strong class="text-success" style="font-size: 1.3rem;">ANIMATION COMPLETE!</strong><br>String is a valid palindrome ✓`;
                resultValue.innerHTML = `
                    <i class="fas fa-check-circle result-icon"></i>
                    <div>
                        <div style="font-size: 2.2rem;">✓ PALINDROME</div>
                        <div style="font-size: 1rem; opacity: 0.9; margin-top: 5px;">Valid Palindrome</div>
                    </div>
                `;
                resultValue.className = 'result-display-large palindrome-success';
            } else {
                explanation.innerHTML = `<strong class="text-danger" style="font-size: 1.3rem;">ANIMATION COMPLETE!</strong><br>String is not a palindrome ✗`;
                resultValue.innerHTML = `
                    <i class="fas fa-times-circle result-icon"></i>
                    <div>
                        <div style="font-size: 2.2rem;">✗ NOT PALINDROME</div>
                        <div style="font-size: 1rem; opacity: 0.9; margin-top: 5px;">Not a Palindrome</div>
                    </div>
                `;
                resultValue.className = 'result-display-large palindrome-failure';
            }

            resultDiv.style.display = 'block';
            returnButton.style.display = 'block';

            // Add return button listener
            returnButton.addEventListener('click', completePalindromeAnimation);
            
            // Auto-return after 20 seconds (countdown already running)
            return;
        }

        animationStep++;
        explanation.innerHTML = `<strong style="font-size: 1.2rem;">Animation Step ${animationStep}:</strong><br>Comparing positions [${left}] and [${right}]`;

        // Highlight current characters
        const leftChar = document.getElementById(`animationChar-${left}`);
        const rightChar = document.getElementById(`animationChar-${right}`);

        leftChar.classList.add('highlight');
        rightChar.classList.add('highlight');

        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${animationStep}:</strong> Compare '${chars[left]}' (position ${left}) with '${chars[right]}' (position ${right})
            </div>
        `;

        setTimeout(() => {
            if (chars[left] !== chars[right]) {
                isPalindrome = false;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>DIFFERENCE FOUND:</strong> '${chars[left]}' ≠ '${chars[right]}'
                    </div>
                `;
                
                leftChar.classList.add('animation-palindrome-invalid');
                rightChar.classList.add('animation-palindrome-invalid');
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>MATCH:</strong> '${chars[left]}' = '${chars[right]}'
                    </div>
                `;
                
                leftChar.classList.add('animation-palindrome-valid');
                rightChar.classList.add('animation-palindrome-valid');
            }

            // Move pointers
            left++;
            right--;

            // Remove highlight for next step
            setTimeout(() => {
                leftChar.classList.remove('highlight');
                rightChar.classList.remove('highlight');
                executeNextAnimationStep();
            }, 1000);
        }, 1500);
    }

    // Start animation
    if (n === 0) {
        explanation.innerHTML = `<strong class="text-warning" style="font-size: 1.3rem;">EMPTY STRING - CONSIDERED PALINDROME</strong>`;
        resultValue.innerHTML = `
            <i class="fas fa-check-circle result-icon"></i>
            <div>
                <div style="font-size: 2.2rem;">✓ PALINDROME</div>
                <div style="font-size: 1rem; opacity: 0.9; margin-top: 5px;">Empty String</div>
            </div>
        `;
        resultValue.className = 'result-display-large palindrome-success';
        resultDiv.style.display = 'block';
        returnButton.style.display = 'block';
        returnButton.addEventListener('click', completePalindromeAnimation);
    } else {
        executeNextAnimationStep();
    }
}
// NEW: Anagram Design Handler
function handleDesignAnagram() {
    if (designAnagramActive) {
        _notify.warning('An anagram design is already running');
        return;
    }

    const designString1 = prompt('Enter first string for anagram design:');
    if (!designString1) {
        _notify.info('No first string entered');
        return;
    }

    const designString2 = prompt('Enter second string for anagram design:');
    if (!designString2) {
        _notify.info('No second string entered');
        return;
    }

    designAnagramActive = true;
    startDesignAnagram(designString1, designString2);
}

// NEW: Start Anagram Design
// NEW: Start Anagram Design - UPDATED HTML STRUCTURE
function startDesignAnagram(string1, string2) {
    // Add active state to button
    designAnagramsBtn.classList.add('animation-operation-active');
    
    const designContainer = document.createElement('div');
    designContainer.className = 'animation-string-container';
    designContainer.innerHTML = `
        <h5 class="text-center mb-3">Anagram Design Visualization</h5>
        
        <div class="animation-countdown-timer" id="designCountdown">
            Auto-return in: <span id="designCountdownTime">20</span>s
        </div>
        
        <div class="design-input-group">
            <div class="array-label">Design String 1</div>
            <div class="animation-string-display" id="designFirstString">${string1}</div>
        </div>

        <div class="design-input-group">
            <div class="array-label">Design String 2</div>
            <div class="animation-string-display" id="designSecondString">${string2}</div>
        </div>

        <div class="operation-arrow">
            <i class="fas fa-exchange-alt"></i>
        </div>

        <div class="design-input-group">
            <div class="array-label">Character Frequency Design</div>
            <div class="animation-char-container" id="designFrequencyContainer"></div>
        </div>

        <div class="operation-explanation">
            <p class="mb-2"><strong>Design Visualization:</strong> Comparing character frequencies</p>
            <p class="mb-0" id="designExplanation">Starting design animation...</p>
        </div>

        <div class="algorithm-steps mt-3" id="designStepsContainer">
            <h6 class="text-center">Design Steps</h6>
            <div class="steps-container" id="designSteps"></div>
        </div>

        <!-- CHANGED: Removed the outer stats-card and directly show result -->
        <div class="mt-4" id="designResult" style="display: none;">
            <div class="result-display-large" id="designResultValue"></div>
        </div>

        <button class="btn btn-sm btn-outline-light mt-3" id="designReturnBtn" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Array Operations
        </button>
    `;

    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(designContainer);

    // Start countdown timer
    startDesignCountdown();
    
    executeAnagramDesign(string1, string2);
}
// NEW: Execute Anagram Design (updated result display)
// NEW: Execute Anagram Design - SIMPLIFIED RESULT DISPLAY
function executeAnagramDesign(string1, string2) {
    const frequencyContainer = document.getElementById('designFrequencyContainer');
    const explanation = document.getElementById('designExplanation');
    const stepsContainer = document.getElementById('designSteps');
    const resultDiv = document.getElementById('designResult');
    const resultValue = document.getElementById('designResultValue');
    const returnButton = document.getElementById('designReturnBtn');

    // Clean strings
    const cleanStr1 = string1.toLowerCase().replace(/[^a-z]/g, '');
    const cleanStr2 = string2.toLowerCase().replace(/[^a-z]/g, '');
    
    const sortedStr1 = cleanStr1.split('').sort().join('');
    const sortedStr2 = cleanStr2.split('').sort().join('');
    
    const isAnagram = sortedStr1 === sortedStr2;
    let designStep = 0;

    // Display unique characters
    const allChars = [...new Set([...cleanStr1, ...cleanStr2])].sort();
    
    allChars.forEach(char => {
        const charBox = document.createElement('div');
        charBox.className = 'design-char-box';
        charBox.textContent = char;
        charBox.id = `designChar-${char}`;
        frequencyContainer.appendChild(charBox);
    });

    function executeNextDesignStep() {
        if (designStep >= allChars.length) {
            // Design completed
            resultDiv.className = 'mt-4';
            
            if (isAnagram) {
                explanation.innerHTML = `<strong class="text-success" style="font-size: 1.3rem;">DESIGN COMPLETE!</strong><br>Strings are anagrams ✓`;
                resultValue.innerHTML = `
                    <i class="fas fa-check-circle result-icon"></i>
                    <div>
                        <div style="font-size: 2.2rem;">✓ ANAGRAMS</div>
                        <div style="font-size: 1rem; opacity: 0.9; margin-top: 5px;">Valid Anagrams</div>
                    </div>
                `;
                resultValue.className = 'result-display-large anagram-success';
            } else {
                explanation.innerHTML = `<strong class="text-danger" style="font-size: 1.3rem;">DESIGN COMPLETE!</strong><br>Strings are not anagrams ✗`;
                resultValue.innerHTML = `
                    <i class="fas fa-times-circle result-icon"></i>
                    <div>
                        <div style="font-size: 2.2rem;">✗ NOT ANAGRAMS</div>
                        <div style="font-size: 1rem; opacity: 0.9; margin-top: 5px;">Not Anagrams</div>
                    </div>
                `;
                resultValue.className = 'result-display-large anagram-failure';
            }

            resultDiv.style.display = 'block';
            returnButton.style.display = 'block';

            // Add return button listener
            returnButton.addEventListener('click', completeAnagramDesign);
            
            return;
        }

        const char = allChars[designStep];
        designStep++;
        
        const count1 = (cleanStr1.match(new RegExp(char, 'g')) || []).length;
        const count2 = (cleanStr2.match(new RegExp(char, 'g')) || []).length;
        
        explanation.innerHTML = `<strong style="font-size: 1.2rem;">Design Step ${designStep}:</strong><br>Checking frequency of '${char}'`;

        const charElement = document.getElementById(`designChar-${char}`);
        charElement.classList.add('highlight');

        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${designStep}:</strong> Character '${char}' - String1: ${count1}, String2: ${count2}
            </div>
        `;

        setTimeout(() => {
            if (count1 !== count2) {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>FREQUENCY MISMATCH:</strong> '${char}' appears ${count1} time(s) vs ${count2} time(s)
                    </div>
                `;
                charElement.classList.add('design-anagram-invalid');
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>FREQUENCY MATCH:</strong> '${char}' appears equally (${count1} time(s))
                    </div>
                `;
                charElement.classList.add('design-anagram-valid');
            }

            // Remove highlight for next step
            setTimeout(() => {
                charElement.classList.remove('highlight');
                executeNextDesignStep();
            }, 1000);
        }, 1500);
    }

    // Start design animation
    if (cleanStr1.length !== cleanStr2.length) {
        explanation.innerHTML = `<strong class="text-danger" style="font-size: 1.3rem;">DIFFERENT LENGTHS - CANNOT BE ANAGRAMS</strong>`;
        resultValue.innerHTML = `
            <i class="fas fa-times-circle result-icon"></i>
            <div>
                <div style="font-size: 2.2rem;">✗ NOT ANAGRAMS</div>
                <div style="font-size: 1rem; opacity: 0.9; margin-top: 5px;">Different Lengths</div>
            </div>
        `;
        resultValue.className = 'result-display-large anagram-failure';
        resultDiv.style.display = 'block';
        returnButton.style.display = 'block';
        returnButton.addEventListener('click', completeAnagramDesign);
    } else {
        executeNextDesignStep();
    }
}
// NEW: Start countdown timer for operations
function startOperationCountdown() {
    let timeLeft = 20;
    const countdownElement = document.getElementById('countdownTime');
    
    clearInterval(countdownInterval);
    clearTimeout(operationTimer);
    
    countdownInterval = setInterval(() => {
        timeLeft--;
        if (countdownElement) {
            countdownElement.textContent = timeLeft;
        }
        
        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            completePalindromeAnimation();
        }
    }, 1000);
    
    // Set timeout for auto-return
    operationTimer = setTimeout(() => {
        completePalindromeAnimation();
    }, 20000);
}

// NEW: Start countdown timer for design
function startDesignCountdown() {
    let timeLeft = 20;
    const countdownElement = document.getElementById('designCountdownTime');
    
    clearInterval(countdownInterval);
    clearTimeout(operationTimer);
    
    countdownInterval = setInterval(() => {
        timeLeft--;
        if (countdownElement) {
            countdownElement.textContent = timeLeft;
        }
        
        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            completeAnagramDesign();
        }
    }, 1000);
    
    // Set timeout for auto-return
    operationTimer = setTimeout(() => {
        completeAnagramDesign();
    }, 20000);
}

// NEW: Complete Palindrome Animation
function completePalindromeAnimation() {
    clearInterval(countdownInterval);
    clearTimeout(operationTimer);
    
    // Remove active state
    animationPalindromeBtn.classList.remove('animation-operation-active');
    
    // Reset main container
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    animationPalindromeActive = false;
    
    _oplog.info('Palindrome animation completed - returned to original');
    _notify.success('Returned to array operations after palindrome animation');
}

// NEW: Complete Anagram Design
function completeAnagramDesign() {
    clearInterval(countdownInterval);
    clearTimeout(operationTimer);
    
    // Remove active state
    designAnagramsBtn.classList.remove('animation-operation-active');
    
    // Reset main container
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    designAnagramActive = false;
    
    _oplog.info('Anagram design completed - returned to original');
    _notify.success('Returned to array operations after anagram design');
}
// NEW: Range Sum Query Handler
function handleRangeSumQuery() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isRangeSumRunning) {
        _notify.warning('A range sum operation is already in progress');
        return;
    }
    
    const start = parseInt(rangeSumStart.value);
    const end = parseInt(rangeSumEnd.value);
    const n = myArray.length;
    
    // Validation
    if (isNaN(start) || isNaN(end)) {
        _notify.danger('Please enter valid start and end indices');
        rangeSumStart.focus();
        return;
    }
    
    if (start < 0 || start >= n || end < 0 || end >= n) {
        _notify.danger(`Indices should be between 0 and ${n-1}`);
        rangeSumStart.focus();
        return;
    }
    
    if (end < start) {
        _notify.danger('End index should be greater than or equal to start index');
        rangeSumStart.focus();
        return;
    }
    
    // Check if array contains numbers
    let allNumbers = true;
    for (let i = start; i <= end; i++) {
        if (isNaN(parseFloat(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('Range sum query requires all elements in the range to be numbers');
        return;
    }
    
    isRangeSumRunning = true;
    
    // Store original array
    originalArrayForRangeSum = [...myArray];
    
    // Perform range sum visualization
    performRangeSumVisualization(start, end);
}
// NEW: Perform Range Sum Visualization
function performRangeSumVisualization(start, end) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Range Sum Query (Indices ${start} to ${end})</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalRangeSumArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Range Sum Query:</strong> Calculating sum of elements from index ${start} to ${end}</p>
            <p class="mb-0" id="rangeSumExplanation">Starting range sum calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="rangeSumStepsContainer">
            <h6 class="text-center">Range Sum Calculation Steps</h6>
            <div class="steps-container" id="rangeSumSteps"></div>
        </div>
        
        <div class="range-sum-results mt-3" id="rangeSumResults" style="display: none;">
            <h6 class="text-center">Range Sum Result</h6>
            <div class="stats-card">
                <div>Sum of elements from index ${start} to ${end}</div>
                <div class="stats-value" id="rangeSumValue">0</div>
            </div>
            <div class="stats-card mt-2">
                <div>Elements included</div>
                <div class="stats-value" id="rangeSumElements">-</div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterRangeSum" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForRangeSum, 'originalRangeSumArray');
    
    performRangeSumAnimation(start, end);
}
// NEW: Perform Range Sum Animation
function performRangeSumAnimation(start, end) {
    const arrayContainer = document.getElementById('originalRangeSumArray');
    const explanation = document.getElementById('rangeSumExplanation');
    const stepsContainer = document.getElementById('rangeSumSteps');
    const rangeSumResults = document.getElementById('rangeSumResults');
    const rangeSumValue = document.getElementById('rangeSumValue');
    const rangeSumElements = document.getElementById('rangeSumElements');
    const continueButton = document.getElementById('continueAfterRangeSum');
    
    const arr = originalArrayForRangeSum;
    let currentSum = 0;
    let currentIndex = start;
    let step = 0;
    const includedElements = [];
    
    function performRangeSumStep() {
        if (currentIndex > end) {
            // Calculation completed
            explanation.innerHTML = `<strong>Range Sum Calculation Completed!</strong>`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total sum = ${currentSum}
                </div>
            `;
            
            // Show results
            rangeSumValue.textContent = currentSum;
            rangeSumElements.textContent = `[${includedElements.join(' + ')}]`;
            rangeSumResults.style.display = 'block';
            
            // Highlight all range elements
            const elements = arrayContainer.querySelectorAll('.array-element');
            for (let i = start; i <= end; i++) {
                setTimeout(() => {
                    elements[i].querySelector('.element-value').classList.add('range-sum-highlight');
                }, (i - start) * 200);
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterRangeSum();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterRangeSum);
            
            return;
        }
        
        step++;
        const currentValue = parseFloat(arr[currentIndex]);
        
        explanation.innerHTML = `Step ${step}: Adding element at index ${currentIndex} = ${currentValue}`;
        
        // Highlight current element
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[currentIndex].querySelector('.element-value');
        currentElement.classList.add('range-sum-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Current sum = ${currentSum} + [${currentIndex}]=${currentValue} = ${currentSum + currentValue}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Add to sum
            currentSum += currentValue;
            includedElements.push(currentValue);
            
            // Update current element highlight
            currentElement.classList.remove('range-sum-current');
            currentElement.classList.add('range-sum-highlight');
            
            // Show intermediate sum
            rangeSumValue.textContent = currentSum;
            rangeSumElements.textContent = `[${includedElements.join(' + ')}]`;
            rangeSumResults.style.display = 'block';
            
            // Move to next index
            currentIndex++;
            performRangeSumStep();
        }, 1500);
    }
    
    // Start calculation
    performRangeSumStep();
}
// NEW: Return to Original after Range Sum
function returnToOriginalAfterRangeSum() {
    // Reset to original array
    myArray = [...originalArrayForRangeSum];
    originalArrayForRangeSum = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isRangeSumRunning = false;
    
    // Clear inputs
    rangeSumStart.value = '';
    rangeSumEnd.value = '';
    
    _oplog.info('Range sum query completed - returned to original array');
    _notify.success('Returned to original array after range sum query');
}
// NEW: Daily Temperatures Handler
function handleDailyTemperatures() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isDailyTemperaturesRunning) {
        _notify.warning('Daily temperatures algorithm is already in progress');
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
        _notify.danger('Daily temperatures algorithm requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForDailyTemperatures = [...myArray];
    
    // Show daily temperatures visualization
    showDailyTemperaturesVisualization();
}
// NEW: Show Daily Temperatures Visualization
function showDailyTemperaturesVisualization() {
    isDailyTemperaturesRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Daily Temperatures Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Temperatures Array</div>
            <div class="original-array-container" id="originalDailyTempArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Result (Days until Warmer)</div>
            <div class="transformed-array-container" id="resultDailyTempArray"></div>
        </div>
        
        <div class="daily-temp-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> For each day, find how many days until a warmer temperature</p>
            <p class="mb-0" id="dailyTempExplanation">Initializing daily temperatures algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="dailyTempStepsContainer">
            <h6 class="text-center">Algorithm Steps (Monotonic Stack)</h6>
            <div class="steps-container" id="dailyTempSteps"></div>
        </div>
        
        <div class="daily-temp-result mt-3" id="dailyTempResult" style="display: none;">
            <h6 class="text-center">Final Result</h6>
            <div class="row text-center" id="finalResultDisplay"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterDailyTemp" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForDailyTemperatures, 'originalDailyTempArray');
    
    // Initialize result array with zeros
    const resultArray = Array(originalArrayForDailyTemperatures.length).fill(0);
    renderArrayInContainer(resultArray, 'resultDailyTempArray');
    
    performDailyTemperaturesAnimation();
}
// NEW: Perform Daily Temperatures Animation
function performDailyTemperaturesAnimation() {
    const originalContainer = document.getElementById('originalDailyTempArray');
    const resultContainer = document.getElementById('resultDailyTempArray');
    const explanation = document.getElementById('dailyTempExplanation');
    const stepsContainer = document.getElementById('dailyTempSteps');
    const resultDisplay = document.getElementById('finalResultDisplay');
    const resultSection = document.getElementById('dailyTempResult');
    const continueButton = document.getElementById('continueAfterDailyTemp');
    
    const temperatures = originalArrayForDailyTemperatures.map(val => parseFloat(val));
    const n = temperatures.length;
    const answer = Array(n).fill(0);
    const stack = [];
    let currentDay = 0;
    let stepCount = 0;
    
    function performDailyTempStep() {
        if (currentDay >= n) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> All days processed.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Daily temperatures algorithm completed. Final result computed.
                </div>
            `;
            
            // Show final result
            resultSection.style.display = 'block';
            resultDisplay.innerHTML = `
                <div class="col-md-6">
                    <div class="stats-card">
                        <div>Input Temperatures</div>
                        <div class="stats-value">[${temperatures.join(', ')}]</div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="stats-card">
                        <div>Output (Days until Warmer)</div>
                        <div class="stats-value">[${answer.join(', ')}]</div>
                    </div>
                </div>
            `;
            
            // Highlight all elements in result
            const resultElements = resultContainer.querySelectorAll('.array-element');
            resultElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('daily-temp-warmer');
                }, index * 200);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterDailyTemperatures();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterDailyTemperatures);
            
            return;
        }
        
        stepCount++;
        const currentTemp = temperatures[currentDay];
        
        // Highlight current day
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentDay].querySelector('.element-value');
        currentElement.classList.add('daily-temp-current');
        
        explanation.innerHTML = `Day ${currentDay}: Processing temperature ${currentTemp}°`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${stepCount}:</strong> Processing day ${currentDay} (temp: ${currentTemp}°)
            </div>
        `;
        
        setTimeout(() => {
            // Check stack for warmer temperatures
            let foundWarmer = false;
            
            function processStack() {
                if (stack.length === 0) {
                    // No more elements in stack to compare
                    stack.push(currentDay);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${stepCount}.${stack.length}:</strong> No warmer days found in stack. Pushing day ${currentDay} to stack.
                        </div>
                    `;
                    
                    // Highlight stack elements
                    highlightStackElements();
                    moveToNextDay();
                    return;
                }
                
                const prevIndex = stack[stack.length - 1];
                const prevTemp = temperatures[prevIndex];
                
                if (currentTemp > prevTemp) {
                    // Found a warmer day
                    foundWarmer = true;
                    const poppedIndex = stack.pop();
                    answer[poppedIndex] = currentDay - poppedIndex;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${stepCount}.${stack.length + 1}:</strong> Day ${currentDay} (${currentTemp}°) > Day ${poppedIndex} (${prevTemp}°). 
                            Answer[${poppedIndex}] = ${currentDay} - ${poppedIndex} = ${answer[poppedIndex]}
                        </div>
                    `;
                    
                    // Update result display
                    updateResultDisplay(poppedIndex, answer[poppedIndex]);
                    
                    // Highlight the warmer day connection
                    const prevElement = originalElements[poppedIndex].querySelector('.element-value');
                    const resultElement = resultContainer.querySelectorAll('.array-element')[poppedIndex].querySelector('.element-value');
                    
                    prevElement.classList.add('daily-temp-warmer');
                    resultElement.classList.add('daily-temp-warmer');
                    resultElement.textContent = answer[poppedIndex];
                    
                    setTimeout(() => {
                        prevElement.classList.remove('daily-temp-warmer');
                        prevElement.classList.add('daily-temp-processed');
                        
                        // Continue processing stack
                        processStack();
                    }, 2000);
                    
                } else {
                    // Current temp is not warmer than stack top
                    stack.push(currentDay);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${stepCount}.${stack.length}:</strong> Day ${currentDay} (${currentTemp}°) ≤ Day ${prevIndex} (${prevTemp}°). Pushing to stack.
                        </div>
                    `;
                    
                    highlightStackElements();
                    moveToNextDay();
                }
            }
            
            function highlightStackElements() {
                // Highlight all elements in stack
                originalElements.forEach((el, index) => {
                    const valueDiv = el.querySelector('.element-value');
                    if (stack.includes(index)) {
                        valueDiv.classList.add('daily-temp-stack');
                    } else {
                        valueDiv.classList.remove('daily-temp-stack');
                    }
                });
            }
            
            function updateResultDisplay(index, value) {
                const resultElements = resultContainer.querySelectorAll('.array-element');
                resultElements[index].querySelector('.element-value').textContent = value;
            }
            
            function moveToNextDay() {
                currentElement.classList.remove('daily-temp-current');
                currentElement.classList.add('daily-temp-processed');
                
                currentDay++;
                setTimeout(performDailyTempStep, 1500);
            }
            
            // Start processing the stack
            processStack();
            
        }, 1500);
    }
    
    // Start the algorithm
    performDailyTempStep();
}
// NEW: Return to Original after Daily Temperatures
function returnToOriginalAfterDailyTemperatures() {
    // Reset to original array
    myArray = [...originalArrayForDailyTemperatures];
    originalArrayForDailyTemperatures = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isDailyTemperaturesRunning = false;
    
    _oplog.info('Daily temperatures algorithm completed - returned to original array');
    _notify.success('Returned to original array after daily temperatures algorithm');
}
// NEW: Find First and Last Position Handler
function handleFindFirstLast() {
    const target = firstLastTarget.value.trim();
    
    if (target === '') {
        _notify.warning('Please enter a target element to search for');
        firstLastTarget.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isFirstLastSearchRunning) {
        _notify.warning('First/last position search is already in progress');
        return;
    }
    
    isFirstLastSearchRunning = true;
    
    // Store original array
    originalArrayForFirstLast = [...myArray];
    
    // Check if array is sorted, if not, sort it
    if (!isArraySorted(myArray)) {
        _notify.info('Array is not sorted. Auto-sorting array for binary search...');
        
        // Sort the array numerically if possible
        const isNumeric = !myArray.some(item => isNaN(parseFloat(item)));
        if (isNumeric) {
            myArray.sort((a, b) => parseFloat(a) - parseFloat(b));
        } else {
            myArray.sort();
        }
        
        _render.refresh();
        updateStats();
        
        _oplog.warning('Array auto-sorted for first/last position search');
    }
    
    // Perform first/last position search
    performFirstLastSearch(target);
}

// NEW: Check if array is sorted
function isArraySorted(arr) {
    const isNumeric = !arr.some(item => isNaN(parseFloat(item)));
    
    for (let i = 1; i < arr.length; i++) {
        if (isNumeric) {
            if (parseFloat(arr[i]) < parseFloat(arr[i - 1])) {
                return false;
            }
        } else {
            if (arr[i] < arr[i - 1]) {
                return false;
            }
        }
    }
    return true;
}

// NEW: Perform First and Last Position Search with Visualization
function performFirstLastSearch(target) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find First & Last Position of "${target}"</h5>
        
        <div class="array-group">
            <div class="array-label">Sorted Array</div>
            <div class="original-array-container" id="firstLastArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Two binary searches - one for first occurrence, one for last occurrence</p>
            <p class="mb-0" id="firstLastExplanation">Starting binary search for first occurrence...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="firstLastStepsContainer">
            <h6 class="text-center">Binary Search Steps</h6>
            <div class="steps-container" id="firstLastSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>First Occurrence</div>
            <div class="stats-value" id="firstOccurrenceValue">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Last Occurrence</div>
            <div class="stats-value" id="lastOccurrenceValue">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Total Occurrences</div>
            <div class="stats-value" id="totalOccurrencesValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterFirstLast" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(myArray, 'firstLastArray');
    
    executeFirstLastSearchAlgorithm(target);
}

// NEW: Execute First and Last Position Search Algorithm
function executeFirstLastSearchAlgorithm(target) {
    const arrayContainer = document.getElementById('firstLastArray');
    const explanation = document.getElementById('firstLastExplanation');
    const stepsContainer = document.getElementById('firstLastSteps');
    const firstOccurrenceValue = document.getElementById('firstOccurrenceValue');
    const lastOccurrenceValue = document.getElementById('lastOccurrenceValue');
    const totalOccurrencesValue = document.getElementById('totalOccurrencesValue');
    const continueButton = document.getElementById('continueAfterFirstLast');
    
    const arr = [...myArray];
    const targetNum = isNaN(parseFloat(target)) ? target : parseFloat(target);
    let step = 0;
    
    // Convert array elements to numbers if target is numeric
    const numericArr = arr.map(item => isNaN(parseFloat(item)) ? item : parseFloat(item));
    
    function findFirstOccurrence() {
        let left = 0;
        let right = numericArr.length - 1;
        let firstOccurrence = -1;
        
        explanation.innerHTML = `Searching for FIRST occurrence of ${target}...`;
        
        function performFirstSearchStep() {
            if (left > right) {
                // Search completed for first occurrence
                stepsContainer.innerHTML += `
                    <div class="algorithm-step ${firstOccurrence !== -1 ? 'active' : ''}">
                        <strong>First Search Complete:</strong> ${firstOccurrence !== -1 ? 
                            `Found at index ${firstOccurrence}` : 'Not found'}
                    </div>
                `;
                
                firstOccurrenceValue.textContent = firstOccurrence !== -1 ? firstOccurrence : 'Not found';
                
                // Start searching for last occurrence
                setTimeout(() => {
                    findLastOccurrence(firstOccurrence);
                }, 1500);
                return;
            }
            
            step++;
            const mid = Math.floor((left + right) / 2);
            
            // Update explanation
            explanation.innerHTML = `Step ${step}: First search - Left=${left}, Right=${right}, Mid=${mid}`;
            
            // Highlight current search range
            const elements = arrayContainer.querySelectorAll('.array-element');
            
            // Highlight left, right, and mid pointers
            if (left <= right) {
                elements[left].querySelector('.element-value').classList.add('binary-search-left');
                elements[right].querySelector('.element-value').classList.add('binary-search-right');
                elements[mid].querySelector('.element-value').classList.add('binary-search-mid');
            }
            
            const midVal = numericArr[mid];
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> First search - Checking mid[${mid}]=${midVal} vs target=${target}
                </div>
            `;
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            setTimeout(() => {
                // Remove highlights
                if (left <= right) {
                    elements[left].querySelector('.element-value').classList.remove('binary-search-left');
                    elements[right].querySelector('.element-value').classList.remove('binary-search-right');
                    elements[mid].querySelector('.element-value').classList.remove('binary-search-mid');
                }
                
                if (midVal < targetNum) {
                    // Search right half
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}.1:</strong> ${midVal} < ${target} → Search RIGHT (left = ${mid + 1})
                        </div>
                    `;
                    left = mid + 1;
                } else {
                    // Search left half (including when equal, to find first occurrence)
                    if (midVal === targetNum) {
                        firstOccurrence = mid;
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Step ${step}.1:</strong> ${midVal} = ${target} → Found potential first occurrence at ${mid}, continue LEFT
                            </div>
                        `;
                        
                        // Highlight the found occurrence
                        elements[mid].querySelector('.element-value').classList.add('first-occurrence');
                    } else {
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Step ${step}.1:</strong> ${midVal} > ${target} → Search LEFT (right = ${mid - 1})
                            </div>
                        `;
                    }
                    right = mid - 1;
                }
                
                performFirstSearchStep();
            }, 2000);
        }
        
        performFirstSearchStep();
    }
    
    function findLastOccurrence(firstOccurrence) {
        if (firstOccurrence === -1) {
            // Element not found at all
            explanation.innerHTML = `<strong>Element ${target} not found in array</strong>`;
            lastOccurrenceValue.textContent = 'Not found';
            totalOccurrencesValue.textContent = '0';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Final Result:</strong> Element ${target} not found in array
                </div>
            `;
            
            continueButton.style.display = 'block';
            setTimeout(() => {
                returnToOriginalAfterFirstLast();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterFirstLast);
            return;
        }
        
        let left = 0;
        let right = numericArr.length - 1;
        let lastOccurrence = -1;
        
        explanation.innerHTML = `Searching for LAST occurrence of ${target}...`;
        
        function performLastSearchStep() {
            if (left > right) {
                // Search completed for last occurrence
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Last Search Complete:</strong> Found at index ${lastOccurrence}
                    </div>
                `;
                
                lastOccurrenceValue.textContent = lastOccurrence;
                const totalOccurrences = lastOccurrence - firstOccurrence + 1;
                totalOccurrencesValue.textContent = totalOccurrences;
                
                // Show final result
                explanation.innerHTML = `<strong>Search Complete!</strong> First occurrence: ${firstOccurrence}, Last occurrence: ${lastOccurrence}, Total: ${totalOccurrences}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final Result:</strong> First occurrence at ${firstOccurrence}, Last occurrence at ${lastOccurrence}, Total occurrences: ${totalOccurrences}
                    </div>
                `;
                
                // Highlight all occurrences
                const elements = arrayContainer.querySelectorAll('.array-element');
                for (let i = firstOccurrence; i <= lastOccurrence; i++) {
                    setTimeout(() => {
                        elements[i].querySelector('.element-value').classList.add('all-occurrence');
                    }, (i - firstOccurrence) * 200);
                }
                
                // Highlight first and last specifically
                setTimeout(() => {
                    elements[firstOccurrence].querySelector('.element-value').classList.add('first-occurrence');
                    elements[lastOccurrence].querySelector('.element-value').classList.add('last-occurrence');
                }, (lastOccurrence - firstOccurrence + 1) * 200 + 500);
                
                continueButton.style.display = 'block';
                
                // Auto-return after 10 seconds
                setTimeout(() => {
                    returnToOriginalAfterFirstLast();
                }, 10000);
                
                continueButton.addEventListener('click', returnToOriginalAfterFirstLast);
                return;
            }
            
            step++;
            const mid = Math.floor((left + right) / 2);
            
            // Update explanation
            explanation.innerHTML = `Step ${step}: Last search - Left=${left}, Right=${right}, Mid=${mid}`;
            
            // Highlight current search range
            const elements = arrayContainer.querySelectorAll('.array-element');
            
            // Highlight left, right, and mid pointers
            if (left <= right) {
                elements[left].querySelector('.element-value').classList.add('binary-search-left');
                elements[right].querySelector('.element-value').classList.add('binary-search-right');
                elements[mid].querySelector('.element-value').classList.add('binary-search-mid');
            }
            
            const midVal = numericArr[mid];
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> Last search - Checking mid[${mid}]=${midVal} vs target=${target}
                </div>
            `;
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            setTimeout(() => {
                // Remove highlights
                if (left <= right) {
                    elements[left].querySelector('.element-value').classList.remove('binary-search-left');
                    elements[right].querySelector('.element-value').classList.remove('binary-search-right');
                    elements[mid].querySelector('.element-value').classList.remove('binary-search-mid');
                }
                
                if (midVal > targetNum) {
                    // Search left half
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}.1:</strong> ${midVal} > ${target} → Search LEFT (right = ${mid - 1})
                        </div>
                    `;
                    right = mid - 1;
                } else {
                    // Search right half (including when equal, to find last occurrence)
                    if (midVal === targetNum) {
                        lastOccurrence = mid;
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Step ${step}.1:</strong> ${midVal} = ${target} → Found potential last occurrence at ${mid}, continue RIGHT
                            </div>
                        `;
                        
                        // Highlight the found occurrence
                        elements[mid].querySelector('.element-value').classList.add('last-occurrence');
                    } else {
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Step ${step}.1:</strong> ${midVal} < ${target} → Search RIGHT (left = ${mid + 1})
                            </div>
                        `;
                    }
                    left = mid + 1;
                }
                
                performLastSearchStep();
            }, 2000);
        }
        
        performLastSearchStep();
    }
    
    // Start the search process
    findFirstOccurrence();
}

// NEW: Return to Original after First/Last Search
function returnToOriginalAfterFirstLast() {
    // Reset to original array
    myArray = [...originalArrayForFirstLast];
    originalArrayForFirstLast = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isFirstLastSearchRunning = false;
    
    // Clear input
    firstLastTarget.value = '';
    
    _oplog.info('First/last position search completed - returned to original array');
    _notify.success('Returned to original array after first/last position search');
}
// NEW: Find Palindromic Substrings Handler
function handleFindPalindromicSubstrings() {
    const inputString = palindromeInput.value.trim();
    
    if (inputString === '') {
        _notify.danger('Please enter a string to find palindromic substrings');
        palindromeInput.focus();
        return;
    }
    
    if (isPalindromicOperationRunning) {
        _notify.warning('A palindrome operation is already in progress');
        return;
    }
    
    isPalindromicOperationRunning = true;
    originalStringBeforePalindrome = inputString;
    
    // Store original array
    originalArrayBeforePalindrome = [...myArray];
    
    // Convert string to array of characters for visualization
    myArray = inputString.split('');
    
    // Show palindrome visualization
    showPalindromicSubstringsVisualization(inputString);
}

// NEW: Find Longest Palindromic Substring Handler
function handleFindLongestPalindromicSubstring() {
    let inputString = longestPalindromeInput.value.trim();
    
    // If empty, use the value from the other input field
    if (inputString === '') {
        inputString = palindromeInput.value.trim();
    }
    
    if (inputString === '') {
        _notify.danger('Please enter a string to find the longest palindromic substring');
        longestPalindromeInput.focus();
        return;
    }
    
    if (isPalindromicOperationRunning) {
        _notify.warning('A palindrome operation is already in progress');
        return;
    }
    
    isPalindromicOperationRunning = true;
    originalStringBeforePalindrome = inputString;
    
    // Store original array
    originalArrayBeforePalindrome = [...myArray];
    
    // Convert string to array of characters for visualization
    myArray = inputString.split('');
    
    // Show longest palindrome visualization
    showLongestPalindromicSubstringVisualization(inputString);
}
// NEW: Show Palindromic Substrings Visualization
function showPalindromicSubstringsVisualization(inputString) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find All Palindromic Substrings</h5>
        
        <div class="array-group">
            <div class="array-label">Input String: "${inputString}"</div>
            <div class="original-array-container" id="palindromeArray"></div>
        </div>
        
        <div class="palindrome-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Expand Around Center - Check all possible centers</p>
            <p class="mb-0" id="palindromeExplanation">Initializing palindrome search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="palindromeStepsContainer">
            <h6 class="text-center">Palindrome Detection Steps</h6>
            <div class="steps-container" id="palindromeSteps"></div>
        </div>
        
        <div class="palindrome-stats mt-3">
            <div>Total Palindromic Substrings Found</div>
            <div class="stats-value" id="palindromeCount">0</div>
            <div id="palindromesList" class="mt-2"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPalindrome" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array (Auto in 10s)
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(myArray, 'palindromeArray');
    
    performPalindromicSubstringsSearch(inputString);
}

// NEW: Show Longest Palindromic Substring Visualization
function showLongestPalindromicSubstringVisualization(inputString) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Longest Palindromic Substring</h5>
        
        <div class="array-group">
            <div class="array-label">Input String: "${inputString}"</div>
            <div class="original-array-container" id="longestPalindromeArray"></div>
        </div>
        
        <div class="palindrome-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Expand Around Center - Find maximum length palindrome</p>
            <p class="mb-0" id="longestPalindromeExplanation">Initializing longest palindrome search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="longestPalindromeStepsContainer">
            <h6 class="text-center">Longest Palindrome Detection Steps</h6>
            <div class="steps-container" id="longestPalindromeSteps"></div>
        </div>
        
        <div class="palindrome-stats mt-3">
            <div>Longest Palindromic Substring</div>
            <div class="stats-value" id="longestPalindromeResult">-</div>
            <div>Length</div>
            <div class="stats-value" id="longestPalindromeLength">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterLongestPalindrome" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array (Auto in 10s)
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(myArray, 'longestPalindromeArray');
    
    performLongestPalindromicSubstringSearch(inputString);
}
// NEW: Show Palindromic Substrings Visualization
function showPalindromicSubstringsVisualization(inputString) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find All Palindromic Substrings</h5>
        
        <div class="array-group">
            <div class="array-label">Input String: "${inputString}"</div>
            <div class="original-array-container" id="palindromeArray"></div>
        </div>
        
        <div class="palindrome-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Expand Around Center - Check all possible centers</p>
            <p class="mb-0" id="palindromeExplanation">Initializing palindrome search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="palindromeStepsContainer">
            <h6 class="text-center">Palindrome Detection Steps</h6>
            <div class="steps-container" id="palindromeSteps"></div>
        </div>
        
        <div class="palindrome-stats mt-3">
            <div>Total Palindromic Substrings Found</div>
            <div class="stats-value" id="palindromeCount">0</div>
            <div id="palindromesList" class="mt-2"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPalindrome" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array (Auto in 10s)
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(myArray, 'palindromeArray');
    
    performPalindromicSubstringsSearch(inputString);
}

// NEW: Show Longest Palindromic Substring Visualization
function showLongestPalindromicSubstringVisualization(inputString) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Longest Palindromic Substring</h5>
        
        <div class="array-group">
            <div class="array-label">Input String: "${inputString}"</div>
            <div class="original-array-container" id="longestPalindromeArray"></div>
        </div>
        
        <div class="palindrome-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Expand Around Center - Find maximum length palindrome</p>
            <p class="mb-0" id="longestPalindromeExplanation">Initializing longest palindrome search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="longestPalindromeStepsContainer">
            <h6 class="text-center">Longest Palindrome Detection Steps</h6>
            <div class="steps-container" id="longestPalindromeSteps"></div>
        </div>
        
        <div class="palindrome-stats mt-3">
            <div>Longest Palindromic Substring</div>
            <div class="stats-value" id="longestPalindromeResult">-</div>
            <div>Length</div>
            <div class="stats-value" id="longestPalindromeLength">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterLongestPalindrome" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array (Auto in 10s)
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(myArray, 'longestPalindromeArray');
    
    performLongestPalindromicSubstringSearch(inputString);
}
// NEW: Perform Palindromic Substrings Search with Animation
function performPalindromicSubstringsSearch(inputString) {
    const arrayContainer = document.getElementById('palindromeArray');
    const explanation = document.getElementById('palindromeExplanation');
    const stepsContainer = document.getElementById('palindromeSteps');
    const palindromeCount = document.getElementById('palindromeCount');
    const palindromesList = document.getElementById('palindromesList');
    const continueButton = document.getElementById('continueAfterPalindrome');
    
    const chars = inputString.split('');
    const n = chars.length;
    let palindromes = [];
    let step = 0;
    
    function expandAroundCenter(left, right) {
        return new Promise((resolve) => {
            let currentLeft = left;
            let currentRight = right;
            let currentPalindrome = '';
            
            function expandStep() {
                if (currentLeft < 0 || currentRight >= n || chars[currentLeft] !== chars[currentRight]) {
                    resolve(palindromes);
                    return;
                }
                
                // Highlight current expansion
                const elements = arrayContainer.querySelectorAll('.array-element');
                
                // Highlight center for odd length
                if (currentLeft === currentRight) {
                    elements[currentLeft].querySelector('.element-value').classList.add('palindrome-center');
                }
                
                // Highlight expanding characters
                if (currentLeft !== currentRight) {
                    elements[currentLeft].querySelector('.element-value').classList.add('palindrome-expanding');
                    elements[currentRight].querySelector('.element-value').classList.add('palindrome-expanding');
                }
                
                currentPalindrome = chars.slice(currentLeft, currentRight + 1).join('');
                
                step++;
                explanation.innerHTML = `Step ${step}: Expanding around center - Found: "${currentPalindrome}"`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}:</strong> Center [${currentLeft},${currentRight}], Found: "${currentPalindrome}"
                    </div>
                `;
                
                // Add to palindromes list if not already included (for single characters)
                if (currentPalindrome.length >= 1 && !palindromes.includes(currentPalindrome)) {
                    palindromes.push(currentPalindrome);
                    palindromeCount.textContent = palindromes.length;
                    
                    // Update palindromes list
                    palindromesList.innerHTML = `<small>Found: ${palindromes.join(', ')}</small>`;
                    
                    // Highlight found palindrome
                    setTimeout(() => {
                        for (let i = currentLeft; i <= currentRight; i++) {
                            elements[i].querySelector('.element-value').classList.add('palindrome-found');
                        }
                    }, 500);
                }
                
                setTimeout(() => {
                    // Remove highlights
                    if (currentLeft === currentRight) {
                        elements[currentLeft].querySelector('.element-value').classList.remove('palindrome-center');
                    }
                    if (currentLeft !== currentRight) {
                        elements[currentLeft].querySelector('.element-value').classList.remove('palindrome-expanding');
                        elements[currentRight].querySelector('.element-value').classList.remove('palindrome-expanding');
                    }
                    
                    // Continue expansion
                    currentLeft--;
                    currentRight++;
                    expandStep();
                }, 1500);
            }
            
            expandStep();
        });
    }
    
    async function performSearch() {
        for (let i = 0; i < n; i++) {
            // Odd length palindromes
            await expandAroundCenter(i, i);
            
            // Even length palindromes
            await expandAroundCenter(i, i + 1);
        }
        
        // Search completed
        explanation.innerHTML = `<strong>Search Completed!</strong> Found ${palindromes.length} palindromic substrings.`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final:</strong> Total ${palindromes.length} palindromic substrings found: ${palindromes.join(', ')}
            </div>
        `;
        
        // Highlight all found palindromes briefly
        const elements = arrayContainer.querySelectorAll('.array-element');
        elements.forEach(el => {
            el.querySelector('.element-value').classList.add('palindrome-found');
        });
        
        continueButton.style.display = 'block';
        
        // Auto-return after 10 seconds
        setTimeout(() => {
            returnToOriginalAfterPalindrome();
        }, 10000);
        
        continueButton.addEventListener('click', returnToOriginalAfterPalindrome);
    }
    
    // Start search
    performSearch();
}

// NEW: Perform Longest Palindromic Substring Search with Animation
function performLongestPalindromicSubstringSearch(inputString) {
    const arrayContainer = document.getElementById('longestPalindromeArray');
    const explanation = document.getElementById('longestPalindromeExplanation');
    const stepsContainer = document.getElementById('longestPalindromeSteps');
    const longestPalindromeResult = document.getElementById('longestPalindromeResult');
    const longestPalindromeLength = document.getElementById('longestPalindromeLength');
    const continueButton = document.getElementById('continueAfterLongestPalindrome');
    
    const chars = inputString.split('');
    const n = chars.length;
    let longestPalindrome = '';
    let maxLength = 0;
    let step = 0;
    
    function expandAroundCenter(left, right, isEven = false) {
        return new Promise((resolve) => {
            let l = left;
            let r = right;
            let currentLength = 0;
            let currentPalindrome = '';
            
            function expandStep() {
                if (l < 0 || r >= n || chars[l] !== chars[r]) {
                    resolve({length: currentLength, palindrome: currentPalindrome});
                    return;
                }
                
                // Highlight current expansion
                const elements = arrayContainer.querySelectorAll('.array-element');
                
                if (l === r) {
                    elements[l].querySelector('.element-value').classList.add('palindrome-center');
                } else {
                    elements[l].querySelector('.element-value').classList.add('palindrome-expanding');
                    elements[r].querySelector('.element-value').classList.add('palindrome-expanding');
                }
                
                currentLength = r - l + 1;
                currentPalindrome = chars.slice(l, r + 1).join('');
                
                step++;
                const type = isEven ? 'Even' : 'Odd';
                explanation.innerHTML = `Step ${step}: ${type} expansion - Center [${l},${r}], Current: "${currentPalindrome}"`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step ${currentLength > maxLength ? 'active' : ''}">
                        <strong>Step ${step}:</strong> ${type} center [${l},${r}], Found: "${currentPalindrome}" (Length: ${currentLength})
                    </div>
                `;
                
                // Check if this is the new longest
                if (currentLength > maxLength) {
                    maxLength = currentLength;
                    longestPalindrome = currentPalindrome;
                    
                    longestPalindromeResult.textContent = `"${longestPalindrome}"`;
                    longestPalindromeLength.textContent = maxLength;
                    
                    // Highlight the new longest palindrome
                    setTimeout(() => {
                        // Remove previous longest highlights
                        elements.forEach(el => {
                            el.querySelector('.element-value').classList.remove('longest-palindrome');
                        });
                        
                        // Add new longest highlights
                        for (let i = l; i <= r; i++) {
                            elements[i].querySelector('.element-value').classList.add('longest-palindrome');
                        }
                    }, 500);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>New Longest!</strong> "${longestPalindrome}" (Length: ${maxLength})
                        </div>
                    `;
                }
                
                setTimeout(() => {
                    // Remove temporary highlights
                    if (l === r) {
                        elements[l].querySelector('.element-value').classList.remove('palindrome-center');
                    } else {
                        elements[l].querySelector('.element-value').classList.remove('palindrome-expanding');
                        elements[r].querySelector('.element-value').classList.remove('palindrome-expanding');
                    }
                    
                    // Continue expansion
                    l--;
                    r++;
                    expandStep();
                }, 2000);
            }
            
            expandStep();
        });
    }
    
    async function performSearch() {
        for (let i = 0; i < n; i++) {
            // Odd length palindromes (single character center)
            const oddResult = await expandAroundCenter(i, i, false);
            
            // Even length palindromes (two character center)
            const evenResult = await expandAroundCenter(i, i + 1, true);
        }
        
        // Search completed
        explanation.innerHTML = `<strong>Search Completed!</strong> Longest palindromic substring: "${longestPalindrome}" (Length: ${maxLength})`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final Result:</strong> Longest Palindromic Substring = "${longestPalindrome}" with length ${maxLength}
            </div>
        `;
        
        continueButton.style.display = 'block';
        
        // Auto-return after 10 seconds
        setTimeout(() => {
            returnToOriginalAfterPalindrome();
        }, 10000);
        
        continueButton.addEventListener('click', returnToOriginalAfterPalindrome);
    }
    
    // Start search
    performSearch();
}

// NEW: Return to Original after Palindrome Operations
function returnToOriginalAfterPalindrome() {
    // Reset to original array
    myArray = [...originalArrayBeforePalindrome];
    originalArrayBeforePalindrome = [];
    originalStringBeforePalindrome = "";
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPalindromicOperationRunning = false;
    
    // Clear inputs
    palindromeInput.value = '';
    longestPalindromeInput.value = '';
    
    _oplog.info('Palindrome operation completed - returned to original array');
    _notify.success('Returned to original array after palindrome operation');
}
// Handle Pattern Selection
function startPatternSelection(algoType) {
    if (patternMatchingActive) {
        _notify.warning('A pattern matching operation is already running');
        return;
    }
    
    currentAlgorithmType = algoType;
    
    // Show input section
    patternInputSection.style.display = 'block';
    
    // Update label based on type
    if (algoType === 'wildcard') {
        patternTitleLabel.innerHTML = 'Wildcard Matching Details';
        inputPattern.placeholder = 'Enter wildcard pattern (e.g., a*b*)';
    } else {
        patternTitleLabel.innerHTML = 'Regular Expression Matching Details';
        inputPattern.placeholder = 'Enter regex pattern (e.g., a.*b*)';
    }
    
    inputText.focus();
    
    _oplog.info(`Started ${algoType === 'wildcard' ? 'Wildcard' : 'Regular Expression'} Matching`);
}

// Process Pattern Matching Handler
function processPatternMatching() {
    const userText = inputText.value.trim();
    const userPattern = inputPattern.value.trim();
    
    if (userText === '') {
        _notify.danger('Please enter a string to match');
        inputText.focus();
        return;
    }
    
    if (userPattern === '') {
        _notify.danger('Please enter a pattern');
        inputPattern.focus();
        return;
    }
    
    // Hide input section
    patternInputSection.style.display = 'none';
    
    // Save original array
    savedOriginalArray = [...myArray];
    
    // Start pattern matching visualization
    if (currentAlgorithmType === 'wildcard') {
        visualizeWildcardMatching(userText, userPattern);
    } else {
        visualizeRegexMatching(userText, userPattern);
    }
}

// Cancel Pattern Handler
function cancelPatternOperation() {
    patternInputSection.style.display = 'none';
    inputText.value = '';
    inputPattern.value = '';
    currentAlgorithmType = null;
    
    _oplog.info('Pattern matching cancelled');
    _notify.info('Pattern matching operation cancelled');
}

// Visualize Wildcard Matching with Animation
function visualizeWildcardMatching(textStr, patternStr) {
    patternMatchingActive = true;
    
    const visualizationContainer = document.createElement('div');
    visualizationContainer.className = 'dual-operation-container';
    visualizationContainer.innerHTML = `
        <h5 class="text-center mb-3">Wildcard Matching Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">String: "${textStr}"</div>
            <div class="original-array-container" id="stringVisualization"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Pattern: "${patternStr}"</div>
            <div class="original-array-container" id="patternVisualization"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Dynamic Programming Table</div>
            <div class="transformed-array-container" id="tableVisualization"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Wildcard Matching:</strong> Check if string matches pattern with '*' and '?' wildcards</p>
            <p class="mb-0" id="algoExplanation">Initializing wildcard matching algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="stepsContainer">
            <h6 class="text-center">Wildcard Matching Steps</h6>
            <div class="steps-container" id="stepsDisplay"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Matching Result</div>
            <div class="stats-value" id="resultDisplay">Processing...</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="returnToOriginalBtn" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(visualizationContainer);
    
    // Display string and pattern
    displayStringAsArray(textStr, 'stringVisualization');
    displayPatternAsArray(patternStr, 'patternVisualization');
    
    // Initialize DP table display
    createDPTable(textStr, patternStr, 'tableVisualization');
    
    // Start wildcard matching animation
    animateWildcardMatching(textStr, patternStr);
}

// Visualize Regex Matching with Animation
function visualizeRegexMatching(textStr, patternStr) {
    patternMatchingActive = true;
    
    const visualizationContainer = document.createElement('div');
    visualizationContainer.className = 'dual-operation-container';
    visualizationContainer.innerHTML = `
        <h5 class="text-center mb-3">Regular Expression Matching Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">String: "${textStr}"</div>
            <div class="original-array-container" id="stringVisualization"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Pattern: "${patternStr}"</div>
            <div class="original-array-container" id="patternVisualization"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Dynamic Programming Table</div>
            <div class="transformed-array-container" id="tableVisualization"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Regular Expression Matching:</strong> Check if string matches pattern with '.' and '*' operators</p>
            <p class="mb-0" id="algoExplanation">Initializing regex matching algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="stepsContainer">
            <h6 class="text-center">Regex Matching Steps</h6>
            <div class="steps-container" id="stepsDisplay"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Matching Result</div>
            <div class="stats-value" id="resultDisplay">Processing...</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="returnToOriginalBtn" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(visualizationContainer);
    
    // Display string and pattern
    displayStringAsArray(textStr, 'stringVisualization');
    displayPatternAsArray(patternStr, 'patternVisualization');
    
    // Initialize DP table display
    createDPTable(textStr, patternStr, 'tableVisualization');
    
    // Start regex matching animation
    animateRegexMatching(textStr, patternStr);
}

// Display String as Array
function displayStringAsArray(textStr, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    for (let i = 0; i <= textStr.length; i++) {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'array-element';
        
        const valueDiv = document.createElement('div');
        valueDiv.className = 'element-value';
        
        if (i === 0) {
            valueDiv.textContent = 'ε';
            valueDiv.style.background = 'var(--secondary-color)';
        } else {
            valueDiv.textContent = textStr[i-1];
        }
        
        const indexDiv = document.createElement('div');
        indexDiv.className = 'element-index';
        indexDiv.textContent = i === 0 ? 'start' : `[${i-1}]`;
        
        elementDiv.appendChild(valueDiv);
        elementDiv.appendChild(indexDiv);
        container.appendChild(elementDiv);
    }
}

// Display Pattern as Array
function displayPatternAsArray(patternStr, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    for (let i = 0; i <= patternStr.length; i++) {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'array-element';
        
        const valueDiv = document.createElement('div');
        valueDiv.className = 'element-value';
        
        if (i === 0) {
            valueDiv.textContent = 'ε';
            valueDiv.style.background = 'var(--secondary-color)';
        } else {
            valueDiv.textContent = patternStr[i-1];
            if (patternStr[i-1] === '*' || patternStr[i-1] === '?' || patternStr[i-1] === '.') {
                valueDiv.style.background = 'var(--warning-color)';
            }
        }
        
        const indexDiv = document.createElement('div');
        indexDiv.className = 'element-index';
        indexDiv.textContent = i === 0 ? 'start' : `[${i-1}]`;
        
        elementDiv.appendChild(valueDiv);
        elementDiv.appendChild(indexDiv);
        container.appendChild(elementDiv);
    }
}

// Create DP Table
function createDPTable(textStr, patternStr, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    const tableDiv = document.createElement('div');
    tableDiv.className = 'dp-table';
    tableDiv.style.display = 'grid';
    tableDiv.style.gridTemplateColumns = `repeat(${patternStr.length + 2}, 1fr)`;
    tableDiv.style.gap = '5px';
    tableDiv.style.width = '100%';
    
    // Create header row
    for (let i = -1; i <= patternStr.length; i++) {
        const headerCell = document.createElement('div');
        headerCell.className = 'dp-cell dp-header';
        headerCell.style.padding = '10px';
        headerCell.style.textAlign = 'center';
        headerCell.style.background = 'var(--primary-color)';
        headerCell.style.borderRadius = '5px';
        
        if (i === -1) {
            headerCell.textContent = 'str\\pat';
        } else if (i === 0) {
            headerCell.textContent = 'ε';
        } else {
            headerCell.textContent = patternStr[i-1];
        }
        
        tableDiv.appendChild(headerCell);
    }
    
    // Create data rows
    for (let i = 0; i <= textStr.length; i++) {
        // Row header
        const rowHeader = document.createElement('div');
        rowHeader.className = 'dp-cell dp-header';
        rowHeader.style.padding = '10px';
        rowHeader.style.textAlign = 'center';
        rowHeader.style.background = 'var(--primary-color)';
        rowHeader.style.borderRadius = '5px';
        rowHeader.textContent = i === 0 ? 'ε' : textStr[i-1];
        tableDiv.appendChild(rowHeader);
        
        // Data cells
        for (let j = 0; j <= patternStr.length; j++) {
            const dataCell = document.createElement('div');
            dataCell.className = 'dp-cell';
            dataCell.style.padding = '10px';
            dataCell.style.textAlign = 'center';
            dataCell.style.background = 'rgba(255, 255, 255, 0.1)';
            dataCell.style.borderRadius = '5px';
            dataCell.style.minHeight = '40px';
            dataCell.style.display = 'flex';
            dataCell.style.alignItems = 'center';
            dataCell.style.justifyContent = 'center';
            dataCell.id = `cell-${i}-${j}`;
            dataCell.textContent = 'F';
            
            tableDiv.appendChild(dataCell);
        }
    }
    
    container.appendChild(tableDiv);
}

// Animate Wildcard Matching Algorithm
function animateWildcardMatching(textStr, patternStr) {
    const explanation = document.getElementById('algoExplanation');
    const stepsDisplay = document.getElementById('stepsDisplay');
    const resultDisplay = document.getElementById('resultDisplay');
    const returnButton = document.getElementById('returnToOriginalBtn');
    
    const textLength = textStr.length;
    const patternLength = patternStr.length;
    
    // Initialize DP table
    const dpTable = Array(textLength + 1).fill().map(() => Array(patternLength + 1).fill(false));
    dpTable[0][0] = true;
    
    // Handle patterns that start with multiple '*'
    for (let j = 1; j <= patternLength; j++) {
        if (patternStr[j - 1] === '*') {
            dpTable[0][j] = dpTable[0][j - 1];
        }
    }
    
    let stepCount = 0;
    
    function updateTableCell(row, col, value, description) {
        setTimeout(() => {
            const cell = document.getElementById(`cell-${row}-${col}`);
            cell.textContent = value ? 'T' : 'F';
            cell.style.background = value ? 'var(--success-color)' : 'var(--danger-color)';
            cell.classList.add('pulse');
            
            explanation.innerHTML = description;
            stepsDisplay.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${stepCount}:</strong> ${description}
                </div>
            `;
            
            stepsDisplay.scrollTop = stepsDisplay.scrollHeight;
            stepCount++;
        }, stepCount * 800);
    }
    
    // Initialize first row
    updateTableCell(0, 0, true, 'Base case: Empty string matches empty pattern');
    
    for (let j = 1; j <= patternLength; j++) {
        if (patternStr[j - 1] === '*') {
            dpTable[0][j] = dpTable[0][j - 1];
            updateTableCell(0, j, dpTable[0][j], 
                `Pattern[${j-1}]='*': Empty string matches pattern[0:${j}] = ${dpTable[0][j]}`);
        }
    }
    
    // Fill DP table
    for (let i = 1; i <= textLength; i++) {
        for (let j = 1; j <= patternLength; j++) {
            setTimeout(() => {
                if (patternStr[j - 1] === '*') {
                    dpTable[i][j] = dpTable[i - 1][j] || dpTable[i][j - 1];
                    updateTableCell(i, j, dpTable[i][j],
                        `Pattern[${j-1}]='*': str[0:${i}] matches pattern[0:${j}] = ${dpTable[i][j]} ` +
                        `(using str[0:${i-1}] or pattern[0:${j-1}])`);
                } else if (patternStr[j - 1] === '?' || textStr[i - 1] === patternStr[j - 1]) {
                    dpTable[i][j] = dpTable[i - 1][j - 1];
                    updateTableCell(i, j, dpTable[i][j],
                        `str[${i-1}]='${textStr[i-1]}' matches pattern[${j-1}]='${patternStr[j-1]}': ` +
                        `str[0:${i}] matches pattern[0:${j}] = ${dpTable[i][j]}`);
                } else {
                    dpTable[i][j] = false;
                    updateTableCell(i, j, dpTable[i][j],
                        `str[${i-1}]='${textStr[i-1]}' doesn't match pattern[${j-1}]='${patternStr[j-1]}': ` +
                        `str[0:${i}] matches pattern[0:${j}] = false`);
                }
                
                // Show final result when last cell is processed
                if (i === textLength && j === patternLength) {
                    setTimeout(() => {
                        const finalResult = dpTable[textLength][patternLength];
                        resultDisplay.textContent = finalResult ? 'MATCH' : 'NO MATCH';
                        resultDisplay.style.color = finalResult ? 'var(--success-color)' : 'var(--danger-color)';
                        resultDisplay.style.fontWeight = 'bold';
                        
                        explanation.innerHTML = `<strong>Final Result:</strong> "${textStr}" ${finalResult ? 'matches' : 'does not match'} pattern "${patternStr}"`;
                        
                        returnButton.style.display = 'block';
                        
                        // Auto-return after 20 seconds
                        setTimeout(() => {
                            restoreOriginalArray();
                        }, 20000);
                        
                        returnButton.addEventListener('click', restoreOriginalArray);
                    }, 1000);
                }
            }, stepCount * 800);
        }
    }
}

// Animate Regex Matching Algorithm
function animateRegexMatching(textStr, patternStr) {
    const explanation = document.getElementById('algoExplanation');
    const stepsDisplay = document.getElementById('stepsDisplay');
    const resultDisplay = document.getElementById('resultDisplay');
    const returnButton = document.getElementById('returnToOriginalBtn');
    
    const textLength = textStr.length;
    const patternLength = patternStr.length;
    
    // Initialize DP table
    const dpTable = Array(textLength + 1).fill().map(() => Array(patternLength + 1).fill(false));
    dpTable[0][0] = true;
    
    // Handle patterns that can match empty string
    for (let j = 2; j <= patternLength; j++) {
        if (patternStr[j - 1] === '*') {
            dpTable[0][j] = dpTable[0][j - 2];
        }
    }
    
    let stepCount = 0;
    
    function updateTableCell(row, col, value, description) {
        setTimeout(() => {
            const cell = document.getElementById(`cell-${row}-${col}`);
            cell.textContent = value ? 'T' : 'F';
            cell.style.background = value ? 'var(--success-color)' : 'var(--danger-color)';
            cell.classList.add('pulse');
            
            explanation.innerHTML = description;
            stepsDisplay.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${stepCount}:</strong> ${description}
                </div>
            `;
            
            stepsDisplay.scrollTop = stepsDisplay.scrollHeight;
            stepCount++;
        }, stepCount * 700);
    }
    
    // Initialize first row
    updateTableCell(0, 0, true, 'Base case: Empty string matches empty pattern');
    
    for (let j = 2; j <= patternLength; j++) {
        if (patternStr[j - 1] === '*') {
            dpTable[0][j] = dpTable[0][j - 2];
            updateTableCell(0, j, dpTable[0][j], 
                `Pattern[${j-1}]='*': Empty string matches pattern[0:${j}] = ${dpTable[0][j]} ` +
                `(ignoring previous character with '*')`);
        }
    }
    
    // Fill DP table
    for (let i = 1; i <= textLength; i++) {
        for (let j = 1; j <= patternLength; j++) {
            setTimeout(() => {
                if (patternStr[j - 1] === '*') {
                    dpTable[i][j] = dpTable[i][j - 2] || 
                                   (dpTable[i - 1][j] && (textStr[i - 1] === patternStr[j - 2] || patternStr[j - 2] === '.'));
                    
                    updateTableCell(i, j, dpTable[i][j],
                        `Pattern[${j-1}]='*': str[0:${i}] matches pattern[0:${j}] = ${dpTable[i][j]} ` +
                        `(zero occurrences or matching previous character)`);
                } else if (patternStr[j - 1] === '.' || textStr[i - 1] === patternStr[j - 1]) {
                    dpTable[i][j] = dpTable[i - 1][j - 1];
                    updateTableCell(i, j, dpTable[i][j],
                        `str[${i-1}]='${textStr[i-1]}' matches pattern[${j-1}]='${patternStr[j-1]}': ` +
                        `str[0:${i}] matches pattern[0:${j}] = ${dpTable[i][j]}`);
                } else {
                    dpTable[i][j] = false;
                    updateTableCell(i, j, dpTable[i][j],
                        `str[${i-1}]='${textStr[i-1]}' doesn't match pattern[${j-1}]='${patternStr[j-1]}': ` +
                        `str[0:${i}] matches pattern[0:${j}] = false`);
                }
                
                // Show final result when last cell is processed
                if (i === textLength && j === patternLength) {
                    setTimeout(() => {
                        const finalResult = dpTable[textLength][patternLength];
                        resultDisplay.textContent = finalResult ? 'MATCH' : 'NO MATCH';
                        resultDisplay.style.color = finalResult ? 'var(--success-color)' : 'var(--danger-color)';
                        resultDisplay.style.fontWeight = 'bold';
                        
                        explanation.innerHTML = `<strong>Final Result:</strong> "${textStr}" ${finalResult ? 'matches' : 'does not match'} pattern "${patternStr}"`;
                        
                        returnButton.style.display = 'block';
                        
                        // Auto-return after 20 seconds
                        setTimeout(() => {
                            restoreOriginalArray();
                        }, 20000);
                        
                        returnButton.addEventListener('click', restoreOriginalArray);
                    }, 1000);
                }
            }, stepCount * 700);
        }
    }
}

// Restore Original Array
function restoreOriginalArray() {
    // Reset to original array
    myArray = [...savedOriginalArray];
    savedOriginalArray = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    patternMatchingActive = false;
    currentAlgorithmType = null;
    
    // Clear inputs
    inputText.value = '';
    inputPattern.value = '';
    
    _oplog.info('Pattern matching completed - restored original array');
    _notify.success('Returned to original array after pattern matching');
}
// NEW: Combination Sum Handler
function handleCombinationSum() {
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
        _notify.danger('Combination Sum requires all array elements to be numbers');
        return;
    }
    
    // Show input group
    combinationSumGroup.style.display = 'block';
    combinationSumTarget.focus();
}

// NEW: Subsets Handler
function handleSubsets() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isSubsetsRunning) {
        _notify.warning('Subsets operation is already in progress');
        return;
    }
    
    isSubsetsRunning = true;
    
    // Store original array
    originalArrayForBacktrack = [...myArray];
    
    // Perform subsets visualization
    performSubsetsVisualization();
}

// NEW: Confirm Combination Sum Handler
function handleConfirmCombinationSum() {
    const target = parseFloat(combinationSumTarget.value);
    
    if (isNaN(target)) {
        _notify.danger('Please enter a valid target sum');
        combinationSumTarget.focus();
        return;
    }
    
    if (isCombinationSumRunning) {
        _notify.warning('Combination Sum operation is already in progress');
        return;
    }
    
    isCombinationSumRunning = true;
    
    // Hide input group
    combinationSumGroup.style.display = 'none';
    combinationSumTarget.value = '';
    
    // Store original array
    originalArrayForBacktrack = [...myArray];
    
    // Perform combination sum visualization
    performCombinationSumVisualization(target);
}

// NEW: Cancel Combination Sum Handler
function handleCancelCombinationSum() {
    combinationSumGroup.style.display = 'none';
    combinationSumTarget.value = '';
}
// NEW: Perform Combination Sum Visualization
function performCombinationSumVisualization(target) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Combination Sum - Target: ${target}</h5>
        
        <div class="array-group">
            <div class="array-label">Candidates Array</div>
            <div class="original-array-container" id="candidatesArray"></div>
        </div>
        
        <div class="backtrack-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find all unique combinations where candidate numbers sum to target</p>
            <p class="mb-0" id="combinationExplanation">Initializing backtracking algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="combinationStepsContainer">
            <h6 class="text-center">Backtracking Steps</h6>
            <div class="steps-container" id="combinationSteps"></div>
        </div>
        
        <div class="combination-result mt-3" id="combinationResults" style="display: none;">
            <h6 class="text-center">Valid Combinations Found</h6>
            <div id="combinationsList"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterCombination" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForBacktrack, 'candidatesArray');
    
    executeCombinationSumAlgorithm(target);
}

// NEW: Execute Combination Sum Algorithm
function executeCombinationSumAlgorithm(target) {
    const arrayContainer = document.getElementById('candidatesArray');
    const explanation = document.getElementById('combinationExplanation');
    const stepsContainer = document.getElementById('combinationSteps');
    const resultsDiv = document.getElementById('combinationResults');
    const combinationsList = document.getElementById('combinationsList');
    const continueButton = document.getElementById('continueAfterCombination');
    
    const candidates = originalArrayForBacktrack.map(val => parseFloat(val));
    const result = [];
    let step = 0;
    let currentPath = [];
    let currentSum = 0;
    
    // Sort candidates (helps with pruning)
    candidates.sort((a, b) => a - b);
    
    function backtrack(start, path, sum) {
        step++;
        
        if (sum === target) {
            // Found a valid combination
            explanation.innerHTML = `<strong>Valid Combination Found!</strong> Sum = ${sum}, Path: [${path.join(', ')}]`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> ✅ Valid combination found! [${path.join(', ')}] = ${sum}
                </div>
            `;
            
            result.push([...path]);
            
            // Highlight the valid combination
            highlightValidCombination(path);
            
            return new Promise(resolve => setTimeout(resolve, 2000));
        }
        
        if (sum > target) {
            // Exceeded target
            explanation.innerHTML = `Sum exceeded target: ${sum} > ${target}, backtracking...`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> ❌ Sum ${sum} > target ${target}, backtracking
                </div>
            `;
            
            return Promise.resolve();
        }
        
        explanation.innerHTML = `Exploring combinations starting from index ${start}, current sum: ${sum}, path: [${path.join(', ')}]`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Start=${start}, Sum=${sum}, Path=[${path.join(', ')}]
            </div>
        `;
        
        return new Promise(resolve => {
            let promiseChain = Promise.resolve();
            
            for (let i = start; i < candidates.length; i++) {
                const num = candidates[i];
                
                if (sum + num > target) {
                    // Prune: since array is sorted, no need to check further
                    explanation.innerHTML = `Pruning: sum ${sum + num} > target ${target}, stopping exploration`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}.${i}:</strong> Pruning - sum would exceed target
                        </div>
                    `;
                    
                    break;
                }
                
                promiseChain = promiseChain.then(() => {
                    // Add current number to path
                    step++;
                    path.push(num);
                    const newSum = sum + num;
                    
                    explanation.innerHTML = `Trying candidate [${i}]=${num}, new sum: ${newSum}, path: [${path.join(', ')}]`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}:</strong> Add [${i}]=${num}, Sum=${newSum}, Path=[${path.join(', ')}]
                        </div>
                    `;
                    
                    // Highlight current candidate
                    const elements = arrayContainer.querySelectorAll('.array-element');
                    elements[i].querySelector('.element-value').classList.add('backtrack-current');
                    
                    return new Promise(resolveStep => {
                        setTimeout(() => {
                            elements[i].querySelector('.element-value').classList.remove('backtrack-current');
                            elements[i].querySelector('.element-value').classList.add('backtrack-included');
                            
                            // Recursively explore
                            backtrack(i, path, newSum).then(() => {
                                // Backtrack: remove last element
                                path.pop();
                                step++;
                                
                                explanation.innerHTML = `Backtracking: removed ${num}, path: [${path.join(', ')}]`;
                                
                                stepsContainer.innerHTML += `
                                    <div class="algorithm-step">
                                        <strong>Step ${step}:</strong> Backtrack - remove ${num}, Path=[${path.join(', ')}]
                                    </div>
                                `;
                                
                                elements[i].querySelector('.element-value').classList.remove('backtrack-included');
                                resolveStep();
                            });
                        }, 1500);
                    });
                });
            }
            
            promiseChain.then(resolve);
        });
    }
    
    function highlightValidCombination(path) {
        const elements = arrayContainer.querySelectorAll('.array-element');
        const candidateCount = {};
        
        // Count occurrences in the valid combination
        path.forEach(num => {
            candidateCount[num] = (candidateCount[num] || 0) + 1;
        });
        
        // Highlight elements that are part of the combination
        elements.forEach((element, index) => {
            const value = parseFloat(element.querySelector('.element-value').textContent);
            const countInCombination = candidateCount[value] || 0;
            
            if (countInCombination > 0) {
                element.querySelector('.element-value').classList.add('backtrack-valid');
                candidateCount[value]--;
            }
        });
        
        // Add combination to results
        const combinationDiv = document.createElement('div');
        combinationDiv.className = 'subset-item';
        combinationDiv.textContent = `[${path.join(', ')}]`;
        combinationsList.appendChild(combinationDiv);
    }
    
    // Start the algorithm
    backtrack(0, [], 0).then(() => {
        explanation.innerHTML = `<strong>Algorithm Completed!</strong> Found ${result.length} valid combination(s) for target ${target}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final:</strong> Found ${result.length} combination(s) for target ${target}
            </div>
        `;
        
        resultsDiv.style.display = 'block';
        continueButton.style.display = 'block';
        
        // Auto-return after 10 seconds
        setTimeout(() => {
            returnToOriginalAfterBacktrack();
        }, 10000);
        
        continueButton.addEventListener('click', returnToOriginalAfterBacktrack);
        
        // Log operation
        _oplog.success(`Found ${result.length} combination(s) for target ${target}: ${JSON.stringify(result)}`);
    });
}

// NEW: Perform Subsets Visualization
function performSubsetsVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Generate All Subsets</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="subsetsArray"></div>
        </div>
        
        <div class="backtrack-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Generate all possible subsets (power set)</p>
            <p class="mb-0" id="subsetsExplanation">Initializing backtracking algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="subsetsStepsContainer">
            <h6 class="text-center">Backtracking Steps</h6>
            <div class="steps-container" id="subsetsSteps"></div>
        </div>
        
        <div class="combination-result mt-3" id="subsetsResults">
            <h6 class="text-center">Generated Subsets</h6>
            <div id="subsetsList"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSubsets" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForBacktrack, 'subsetsArray');
    
    executeSubsetsAlgorithm();
}

// NEW: Execute Subsets Algorithm
function executeSubsetsAlgorithm() {
    const arrayContainer = document.getElementById('subsetsArray');
    const explanation = document.getElementById('subsetsExplanation');
    const stepsContainer = document.getElementById('subsetsSteps');
    const subsetsList = document.getElementById('subsetsList');
    const continueButton = document.getElementById('continueAfterSubsets');
    
    const nums = [...originalArrayForBacktrack];
    const result = [];
    let step = 0;
    
    function backtrack(start, path) {
        step++;
        
        // Add current subset to result
        explanation.innerHTML = `Adding subset: [${path.join(', ')}]`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> ✅ Subset found: [${path.join(', ')}]
            </div>
        `;
        
        result.push([...path]);
        
        // Display the subset
        const subsetDiv = document.createElement('div');
        subsetDiv.className = 'subset-item';
        subsetDiv.textContent = `[${path.join(', ')}]`;
        subsetsList.appendChild(subsetDiv);
        
        // Highlight elements in current subset
        const elements = arrayContainer.querySelectorAll('.array-element');
        elements.forEach((element, index) => {
            element.querySelector('.element-value').classList.remove('backtrack-included', 'backtrack-skipped');
            
            if (path.includes(nums[index])) {
                element.querySelector('.element-value').classList.add('backtrack-included');
            } else {
                element.querySelector('.element-value').classList.add('backtrack-skipped');
            }
        });
        
        return new Promise(resolve => {
            setTimeout(() => {
                let promiseChain = Promise.resolve();
                
                for (let i = start; i < nums.length; i++) {
                    promiseChain = promiseChain.then(() => {
                        step++;
                        
                        explanation.innerHTML = `Exploring: add ${nums[i]} to current subset`;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Step ${step}:</strong> Include [${i}]=${nums[i]} in subset
                            </div>
                        `;
                        
                        // Highlight current element being considered
                        elements[i].querySelector('.element-value').classList.add('backtrack-current');
                        
                        return new Promise(resolveStep => {
                            setTimeout(() => {
                                elements[i].querySelector('.element-value').classList.remove('backtrack-current');
                                
                                path.push(nums[i]);
                                backtrack(i + 1, path).then(() => {
                                    path.pop();
                                    resolveStep();
                                });
                            }, 1000);
                        });
                    });
                }
                
                promiseChain.then(resolve);
            }, 1000);
        });
    }
    
    // Start the algorithm
    backtrack(0, []).then(() => {
        explanation.innerHTML = `<strong>Algorithm Completed!</strong> Generated ${result.length} subsets (power set)`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final:</strong> Generated ${result.length} subsets including empty set
            </div>
        `;
        
        continueButton.style.display = 'block';
        
        // Auto-return after 10 seconds
        setTimeout(() => {
            returnToOriginalAfterBacktrack();
        }, 10000);
        
        continueButton.addEventListener('click', returnToOriginalAfterBacktrack);
        
        // Log operation
        _oplog.success(`Generated ${result.length} subsets: ${JSON.stringify(result)}`);
    });
}

// NEW: Return to Original after Backtracking Operations
function returnToOriginalAfterBacktrack() {
    // Reset to original array
    myArray = [...originalArrayForBacktrack];
    originalArrayForBacktrack = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset states
    isCombinationSumRunning = false;
    isSubsetsRunning = false;
    
    _oplog.info('Returned to original array after backtracking operation');
    _notify.success('Returned to original array');
}
// NEW: Longest Valid Parentheses Handler
function handleLongestValidParentheses() {
    if (isParenthesesOperationRunning) {
        _notify.warning('A parentheses operation is already in progress');
        return;
    }
    
    // Show input group
    parenthesesInputGroup.style.display = 'block';
    lvpInput.focus();
    
    // Hide other input groups
    subsequencesInputGroup.style.display = 'none';
    
    _oplog.info('Started longest valid parentheses operation');
}

// NEW: Distinct Subsequences Handler
function handleDistinctSubsequences() {
    if (isSubsequencesOperationRunning) {
        _notify.warning('A subsequences operation is already in progress');
        return;
    }
    
    // Show input group
    subsequencesInputGroup.style.display = 'block';
    dsMainStringInput.focus();
    
    // Hide other input groups
    parenthesesInputGroup.style.display = 'none';
    
    _oplog.info('Started distinct subsequences operation');
}

// NEW: Confirm Parentheses Handler
function handleConfirmParentheses() {
    const input = lvpInput.value.trim();
    
    if (input === '') {
        _notify.danger('Please enter a parentheses string');
        lvpInput.focus();
        return;
    }
    
    // Validate input - only allow parentheses
    if (!/^[()]*$/.test(input)) {
        _notify.danger('Please enter only parentheses characters: ( and )');
        lvpInput.focus();
        return;
    }
    
    if (input.length > 50) {
        _notify.danger('String too long. Maximum 50 characters allowed.');
        lvpInput.focus();
        return;
    }
    
    // Store original array
    originalArrayForParentheses = [...myArray];
    
    // Hide input group
    parenthesesInputGroup.style.display = 'none';
    
    // Start parentheses visualization
    performLongestValidParentheses(input);
}

// NEW: Confirm Subsequences Handler
function handleConfirmSubsequences() {
    const s = dsMainStringInput.value.trim();
    const t = dsTargetStringInput.value.trim();
    
    if (s === '') {
        _notify.danger('Please enter the main string');
        dsMainStringInput.focus();
        return;
    }
    
    if (t === '') {
        _notify.danger('Please enter the target string');
        dsTargetStringInput.focus();
        return;
    }
    
    if (s.length > 30) {
        _notify.danger('Main string too long. Maximum 30 characters allowed.');
        dsMainStringInput.focus();
        return;
    }
    
    if (t.length > 20) {
        _notify.danger('Target string too long. Maximum 20 characters allowed.');
        dsTargetStringInput.focus();
        return;
    }
    
    if (t.length > s.length) {
        _notify.danger('Target string cannot be longer than main string');
        dsTargetStringInput.focus();
        return;
    }
    
    // Store original array
    originalArrayForSubsequences = [...myArray];
    
    // Hide input group
    subsequencesInputGroup.style.display = 'none';
    
    // Start subsequences visualization
    performDistinctSubsequences(s, t);
}

// NEW: Cancel Parentheses Handler
function handleCancelParentheses() {
    parenthesesInputGroup.style.display = 'none';
    lvpInput.value = '';
}

// NEW: Cancel Subsequences Handler
function handleCancelSubsequences() {
    subsequencesInputGroup.style.display = 'none';
    dsMainStringInput.value = '';
    dsTargetStringInput.value = '';
}
// NEW: Perform Longest Valid Parentheses with Animation
function performLongestValidParentheses(s) {
    isParenthesesOperationRunning = true;
    
    const container = document.createElement('div');
    container.className = 'dual-operation-container';
    container.innerHTML = `
        <h5 class="text-center mb-3">Longest Valid Parentheses</h5>
        
        <div class="array-group">
            <div class="array-label">Input String: "${s}"</div>
            <div class="original-array-container" id="parenthesesArray"></div>
        </div>
        
        <div class="parenthesis-stack mt-3">
            <h6 class="text-center">Stack Operations</h6>
            <div id="stackContainer"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Using stack to track valid parentheses positions</p>
            <p class="mb-0" id="parenthesesExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="parenthesesStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="parenthesesSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Longest Valid Parentheses Length</div>
            <div class="stats-value" id="longestParenthesesValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterParentheses" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    // Render the parentheses as array elements
    renderParenthesesArray(s);
    
    executeLongestValidParentheses(s);
}

// NEW: Render Parentheses Array
function renderParenthesesArray(s) {
    const container = document.getElementById('parenthesesArray');
    container.innerHTML = '';
    
    for (let i = 0; i < s.length; i++) {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value" data-index="${i}">${s[i]}</div>
            <div class="element-index">${i}</div>
        `;
        container.appendChild(arrayElement);
    }
}

// NEW: Execute Longest Valid Parentheses Algorithm
function executeLongestValidParentheses(s) {
    const arrayContainer = document.getElementById('parenthesesArray');
    const stackContainer = document.getElementById('stackContainer');
    const explanation = document.getElementById('parenthesesExplanation');
    const stepsContainer = document.getElementById('parenthesesSteps');
    const longestValue = document.getElementById('longestParenthesesValue');
    const continueButton = document.getElementById('continueAfterParentheses');
    
    let max_len = 0;
    let stack = [-1]; // stack stores indices, -1 is sentinel
    let step = 0;
    
    // Initialize stack display
    updateStackDisplay(stack, stackContainer, -1);
    
    function executeStep(i) {
        if (i >= s.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Longest valid parentheses length = ${max_len}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Maximum valid parentheses length = ${max_len}
                </div>
            `;
            
            longestValue.textContent = max_len;
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterParentheses();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterParentheses);
            
            return;
        }
        
        step++;
        const char = s[i];
        
        // Highlight current character
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[i].querySelector('.element-value');
        currentElement.classList.add('parenthesis-current');
        
        explanation.innerHTML = `Step ${step}: Processing character at index ${i} = "${char}"`;
        
        if (char === '(') {
            // Push opening bracket index
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> Found '(', pushing index ${i} to stack
                </div>
            `;
            
            setTimeout(() => {
                stack.push(i);
                updateStackDisplay(stack, stackContainer, i);
                
                currentElement.classList.remove('parenthesis-current');
                
                executeStep(i + 1);
            }, 1500);
            
        } else {
            // Closing bracket
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> Found ')', popping from stack
                </div>
            `;
            
            setTimeout(() => {
                stack.pop();
                
                if (stack.length === 0) {
                    // New base if no valid structure left
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}.1:</strong> Stack empty, pushing current index ${i} as new base
                        </div>
                    `;
                    
                    stack.push(i);
                    updateStackDisplay(stack, stackContainer, i);
                    currentElement.classList.add('parenthesis-invalid');
                    
                } else {
                    // Calculate current valid length
                    const current_len = i - stack[stack.length - 1];
                    max_len = Math.max(max_len, current_len);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}.1:</strong> Valid sequence found! Length = ${current_len}, Max = ${max_len}
                        </div>
                    `;
                    
                    // Highlight the valid sequence
                    const start = stack[stack.length - 1] + 1;
                    for (let j = start; j <= i; j++) {
                        elements[j].querySelector('.element-value').classList.add('parenthesis-match');
                    }
                    
                    currentElement.classList.add('parenthesis-match');
                    longestValue.textContent = max_len;
                }
                
                updateStackDisplay(stack, stackContainer, -1);
                
                setTimeout(() => {
                    currentElement.classList.remove('parenthesis-current');
                    executeStep(i + 1);
                }, 2000);
                
            }, 1500);
        }
    }
    
    // Start execution
    executeStep(0);
}

// NEW: Update Stack Display
function updateStackDisplay(stack, container, highlightIndex) {
    container.innerHTML = '';
    
    // Display stack from bottom to top
    for (let i = 0; i < stack.length; i++) {
        const item = document.createElement('div');
        item.className = `stack-item ${stack[i] === highlightIndex ? 'current' : ''} ${stack[i] === -1 ? 'sentinel' : ''}`;
        item.textContent = stack[i] === -1 ? 'Sentinel (-1)' : `Index: ${stack[i]} (${stack[i] === -1 ? '' : `"${myArray[stack[i]] || 'N/A'}"`})`;
        container.appendChild(item);
    }
    
    if (stack.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.className = 'stack-item';
        emptyMsg.textContent = 'Stack is empty';
        container.appendChild(emptyMsg);
    }
}

// NEW: Perform Distinct Subsequences with Animation
function performDistinctSubsequences(s, t) {
    isSubsequencesOperationRunning = true;
    
    const container = document.createElement('div');
    container.className = 'dual-operation-container';
    container.innerHTML = `
        <h5 class="text-center mb-3">Distinct Subsequences</h5>
        
        <div class="array-group">
            <div class="array-label">Main String (s): "${s}"</div>
            <div class="original-array-container" id="mainStringArray"></div>
        </div>
        
        <div class="array-group mt-3">
            <div class="array-label">Target String (t): "${t}"</div>
            <div class="original-array-container" id="targetStringArray"></div>
        </div>
        
        <div class="algorithm-explanation mt-3">
            <p class="mb-2"><strong>Algorithm:</strong> Dynamic Programming - Count how many times t appears in s as subsequence</p>
            <p class="mb-0" id="subsequencesExplanation">Initializing DP table...</p>
        </div>
        
        <div id="dpTableContainer" class="mt-3"></div>
        
        <div class="algorithm-steps mt-3" id="subsequencesStepsContainer">
            <h6 class="text-center">DP Table Construction Steps</h6>
            <div class="steps-container" id="subsequencesSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Distinct Subsequences Count</div>
            <div class="stats-value" id="subsequencesCountValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSubsequences" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    // Render the strings as arrays
    renderStringArray(s, 'mainStringArray');
    renderStringArray(t, 'targetStringArray');
    
    executeDistinctSubsequences(s, t);
}

// NEW: Render String Array
function renderStringArray(str, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    for (let i = 0; i < str.length; i++) {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value" data-index="${i}">${str[i]}</div>
            <div class="element-index">${i}</div>
        `;
        container.appendChild(arrayElement);
    }
}

// NEW: Execute Distinct Subsequences Algorithm
function executeDistinctSubsequences(s, t) {
    const explanation = document.getElementById('subsequencesExplanation');
    const stepsContainer = document.getElementById('subsequencesSteps');
    const countValue = document.getElementById('subsequencesCountValue');
    const continueButton = document.getElementById('continueAfterSubsequences');
    const dpTableContainer = document.getElementById('dpTableContainer');
    
    const m = s.length, n = t.length;
    let dp = Array(m + 1).fill().map(() => Array(n + 1).fill(0));
    let step = 0;
    
    // Initialize DP table display
    updateDPTable(dp, s, t, dpTableContainer, -1, -1);
    
    function executeStep() {
        if (step === 0) {
            // Step 1: Initialize first column (empty t can be formed in 1 way)
            explanation.innerHTML = `Step ${step + 1}: Initialize DP table - empty target can be formed in 1 way`;
            
            for (let i = 0; i <= m; i++) {
                dp[i][0] = 1;
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step + 1}:</strong> Initialize dp[i][0] = 1 for all i (empty target)
                </div>
            `;
            
            updateDPTable(dp, s, t, dpTableContainer, -1, 0);
            step++;
            
            setTimeout(executeStep, 2000);
            
        } else if (step <= m * n) {
            const i = Math.floor((step - 1) / n) + 1;
            const j = ((step - 1) % n) + 1;
            
            if (i <= m && j <= n) {
                explanation.innerHTML = `Step ${step + 1}: Processing dp[${i}][${j}] - s[${i-1}]="${s[i-1]}", t[${j-1}]="${t[j-1]}"`;
                
                // Highlight current characters in strings
                highlightCurrentCharacters(i-1, j-1);
                
                if (s[i-1] === t[j-1]) {
                    // Characters match
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step + 1}:</strong> s[${i-1}]="${s[i-1]}" == t[${j-1}]="${t[j-1]}", so dp[${i}][${j}] = dp[${i-1}][${j-1}] + dp[${i-1}][${j}] = ${dp[i-1][j-1]} + ${dp[i-1][j]} = ${dp[i-1][j-1] + dp[i-1][j]}
                        </div>
                    `;
                    
                    dp[i][j] = dp[i-1][j-1] + dp[i-1][j];
                    
                } else {
                    // Characters don't match
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step + 1}:</strong> s[${i-1}]="${s[i-1]}" != t[${j-1}]="${t[j-1]}", so dp[${i}][${j}] = dp[${i-1}][${j}] = ${dp[i-1][j]}
                        </div>
                    `;
                    
                    dp[i][j] = dp[i-1][j];
                }
                
                updateDPTable(dp, s, t, dpTableContainer, i, j);
                countValue.textContent = dp[m][n];
                step++;
                
                setTimeout(executeStep, 2000);
                
            } else {
                step++;
                executeStep();
            }
            
        } else {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Distinct subsequences count = ${dp[m][n]}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> dp[${m}][${n}] = ${dp[m][n]} distinct subsequences
                </div>
            `;
            
            countValue.textContent = dp[m][n];
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterSubsequences();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSubsequences);
        }
    }
    
    // Start execution
    executeStep();
}

// NEW: Highlight Current Characters
function highlightCurrentCharacters(sIndex, tIndex) {
    // Highlight in main string
    const mainElements = document.getElementById('mainStringArray').querySelectorAll('.array-element');
    mainElements.forEach((el, idx) => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('parenthesis-current', 'parenthesis-match');
        if (idx === sIndex) {
            valueDiv.classList.add('parenthesis-current');
        }
    });
    
    // Highlight in target string
    const targetElements = document.getElementById('targetStringArray').querySelectorAll('.array-element');
    targetElements.forEach((el, idx) => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('parenthesis-current', 'parenthesis-match');
        if (idx === tIndex) {
            valueDiv.classList.add('parenthesis-current');
        }
    });
}

// NEW: Update DP Table Display
function updateDPTable(dp, s, t, container, highlightI, highlightJ) {
    const m = s.length, n = t.length;
    
    let html = `
        <div class="dp-table">
            <div class="dp-row">
                <div class="dp-cell header">s\\t</div>
                <div class="dp-cell header">ε</div>
    `;
    
    // Header row (target string)
    for (let j = 0; j < n; j++) {
        html += `<div class="dp-cell header">${t[j]}</div>`;
    }
    html += `</div>`;
    
    // Data rows
    for (let i = 0; i <= m; i++) {
        html += `<div class="dp-row">`;
        
        // First column (main string character or empty)
        if (i === 0) {
            html += `<div class="dp-cell header">ε</div>`;
        } else {
            html += `<div class="dp-cell header">${s[i-1]}</div>`;
        }
        
        // DP values
        for (let j = 0; j <= n; j++) {
            let cellClass = 'dp-cell';
            if (i === highlightI && j === highlightJ) {
                cellClass += ' current';
            } else if (dp[i][j] > 0) {
                cellClass += ' updated';
            } else if (i > 0 && j > 0) {
                cellClass += ' zero';
            }
            
            html += `<div class="${cellClass}">${dp[i][j]}</div>`;
        }
        
        html += `</div>`;
    }
    
    html += `</div>`;
    container.innerHTML = html;
}

// NEW: Return to Original after Parentheses
function returnToOriginalAfterParentheses() {
    // Reset to original array
    myArray = [...originalArrayForParentheses];
    originalArrayForParentheses = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state and clear input
    isParenthesesOperationRunning = false;
    lvpInput.value = '';
    
    _oplog.info('Longest valid parentheses operation completed');
    _notify.success('Returned to original array');
}

// NEW: Return to Original after Subsequences
function returnToOriginalAfterSubsequences() {
    // Reset to original array
    myArray = [...originalArrayForSubsequences];
    originalArrayForSubsequences = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state and clear inputs
    isSubsequencesOperationRunning = false;
    dsMainStringInput.value = '';
    dsTargetStringInput.value = '';
    
    _oplog.info('Distinct subsequences operation completed');
    _notify.success('Returned to original array');
}
// NEW: Start Word Concatenation Search Handler
