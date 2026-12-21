// ============================================================
// MODULE: SET OPS + STATS & MATH OPS
// UnionIntersection, DiffSymDiff, SubsetComp, SupersetComp, CheckMemoryAddress, FindComparison, Mean, Median, ElementWiseOp, LogicalOp, StdDev, Variance, ScalarOp, TrigOp
// Lines in JS block: 30099–36370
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


function handleUnionIntersectionOperation(operationType) {
    if (isUnionIntersectionRunning) {
        _notify.warning('A set operation is already in progress');
        return;
    }
    
    if (isDiffSymDiffRunning) {
        _notify.warning('Please complete the current set operation first');
        return;
    }

    currentUnionIntersectionOp = operationType;
    unionIntersectionArrays = [];
    
    // Show input group
    unionIntersectionGroup.style.display = 'block';
    numArraysUnionIntersection.focus();
    numArraysUnionIntersection.value = ''; // Clear previous value
    numArraysUnionIntersection.min = 2;
    numArraysUnionIntersection.max = 5;
    numArraysUnionIntersection.placeholder = 'Enter number of arrays (2-5)';
    
    // Hide perform button initially
    performUnionIntersectionBtn.style.display = 'none';
    
    const operationName = operationType === 'union' ? 'Union' : 'Intersection';
    _oplog.info(`Started ${operationName} operation`);
}

function handleConfirmNumArraysUnionIntersection() {
    const count = parseInt(numArraysUnionIntersection.value);
    
    if (isNaN(count) || count < 2 || count > 5) {
        _notify.danger('Please enter a valid number of arrays between 2 and 5');
        numArraysUnionIntersection.focus();
        return;
    }
    
    // Create input fields for arrays
    unionIntersectionInputs.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3';
        arrayGroup.innerHTML = `
            <label class="form-label">Array ${String.fromCharCode(65 + i)} Details</label>
            <div class="input-group mb-2">
                <input type="number" class="form-control union-intersection-array-size" 
                       data-array-index="${i}" placeholder="Size of Array ${String.fromCharCode(65 + i)}" min="1" max="20">
                <button class="btn btn-glow confirm-union-intersection-size-btn" data-array-index="${i}">
                    <i class="fas fa-check me-2"></i>Set Size
                </button>
            </div>
            <div class="array-inputs-container" id="unionIntersectionInputs${i}"></div>
        `;
        unionIntersectionInputs.appendChild(arrayGroup);
    }
    
    // Add event listeners for array size buttons
    const sizeButtons = unionIntersectionInputs.querySelectorAll('.confirm-union-intersection-size-btn');
    sizeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const arrayIndex = parseInt(e.target.getAttribute('data-array-index'));
            handleConfirmUnionIntersectionArraySize(arrayIndex);
        });
    });
    
    // Add Enter key support for size inputs
    const sizeInputs = unionIntersectionInputs.querySelectorAll('.union-intersection-array-size');
    sizeInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const arrayIndex = parseInt(e.target.getAttribute('data-array-index'));
                handleConfirmUnionIntersectionArraySize(arrayIndex);
            }
        });
    });
    
    _notify.success(`Set up ${count} arrays for ${currentUnionIntersectionOp} operation`);
}

function handleConfirmUnionIntersectionArraySize(arrayIndex) {
    const sizeInput = document.querySelector(`.union-intersection-array-size[data-array-index="${arrayIndex}"]`);
    const size = parseInt(sizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger(`Please enter a valid size between 1 and 20 for Array ${String.fromCharCode(65 + arrayIndex)}`);
        sizeInput.focus();
        return;
    }
    
    // Create input fields for array elements
    const inputsContainer = document.getElementById(`unionIntersectionInputs${arrayIndex}`);
    inputsContainer.innerHTML = `<label class="form-label">Enter elements for Array ${String.fromCharCode(65 + arrayIndex)}:</label>`;
    
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="text" class="form-control union-intersection-array-element" 
                   data-array-index="${arrayIndex}" data-element-index="${i}" placeholder="Enter value">
        `;
        inputsContainer.appendChild(inputGroup);
    }
    
    // Disable size input and button
    sizeInput.disabled = true;
    document.querySelector(`.confirm-union-intersection-size-btn[data-array-index="${arrayIndex}"]`).disabled = true;
    
    // Add event listeners for element inputs
    const elementInputs = inputsContainer.querySelectorAll('.union-intersection-array-element');
    elementInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('union-intersection-array-element')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Check if all arrays are ready
    checkAllUnionIntersectionArraysReady();
}

function checkAllUnionIntersectionArraysReady() {
    const allSizeInputs = unionIntersectionInputs.querySelectorAll('.union-intersection-array-size');
    let allReady = true;
    
    for (let i = 0; i < allSizeInputs.length; i++) {
        if (!allSizeInputs[i].disabled) {
            allReady = false;
            break;
        }
    }
    
    if (allReady) {
        performUnionIntersectionBtn.style.display = 'block';
        _notify.success('All arrays are ready. Click "Perform Set Operation" to continue.');
    }
}

function handlePerformUnionIntersection() {
    const arrayCount = parseInt(numArraysUnionIntersection.value);
    unionIntersectionArrays = [];
    
    // Collect all array elements
    for (let i = 0; i < arrayCount; i++) {
        const elementInputs = document.querySelectorAll(`.union-intersection-array-element[data-array-index="${i}"]`);
        const array = [];
        
        for (let j = 0; j < elementInputs.length; j++) {
            const value = elementInputs[j].value.trim();
            if (value === '') {
                _notify.danger(`Please enter all elements for Array ${String.fromCharCode(65 + i)}. Missing element at position ${j}`);
                elementInputs[j].focus();
                return;
            }
            array.push(value);
        }
        
        unionIntersectionArrays.push(array);
    }
    
    // Store original array
    originalArrayBeforeUnionIntersection = [...myArray];
    
    // Hide input group
    unionIntersectionGroup.style.display = 'none';
    
    // Start set operation visualization
    showUnionIntersectionVisualization();
}

function handleCancelUnionIntersection() {
    unionIntersectionGroup.style.display = 'none';
    numArraysUnionIntersection.value = '';
    unionIntersectionInputs.innerHTML = '';
    performUnionIntersectionBtn.style.display = 'none';
    
    unionIntersectionArrays = [];
    currentUnionIntersectionOp = null;
    isUnionIntersectionRunning = false;
    
    _oplog.info('Cancelled union/intersection operation');
    _notify.info('Union/Intersection operation cancelled');
}

// =============================================
// SET DIFFERENCE & SYMMETRIC DIFFERENCE FUNCTIONS
// =============================================

function handleDiffSymDiffOperation(operationType) {
    if (isDiffSymDiffRunning) {
        _notify.warning('A set operation is already in progress');
        return;
    }
    
    if (isUnionIntersectionRunning) {
        _notify.warning('Please complete the current set operation first');
        return;
    }

    currentDiffSymDiffOp = operationType;
    diffSymDiffArrays = [];
    
    // Show input group
    diffSymDiffGroup.style.display = 'block';
    numArraysDiffSymDiff.focus();
    numArraysDiffSymDiff.value = '2'; // Fixed to 2 arrays
    numArraysDiffSymDiff.min = 2;
    numArraysDiffSymDiff.max = 2;
    numArraysDiffSymDiff.disabled = true;
    
    // Hide perform button initially
    performDiffSymDiffBtn.style.display = 'none';
    
    const operationName = operationType === 'difference' ? 'Set Difference' : 'Symmetric Difference';
    _oplog.info(`Started ${operationName} operation`);
    
    // Auto-confirm 2 arrays for difference operations
    setTimeout(() => {
        handleConfirmNumArraysDiffSymDiff();
    }, 100);
}

function handleConfirmNumArraysDiffSymDiff() {
    const count = parseInt(numArraysDiffSymDiff.value);
    
    // Always 2 arrays for difference operations
    if (count !== 2) {
        _notify.danger('Set operations require exactly 2 arrays');
        return;
    }
    
    // Create input fields for arrays
    diffSymDiffInputs.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3';
        arrayGroup.innerHTML = `
            <label class="form-label">Array ${String.fromCharCode(65 + i)} Details</label>
            <div class="input-group mb-2">
                <input type="number" class="form-control diff-symdiff-array-size" 
                       data-array-index="${i}" placeholder="Size of Array ${String.fromCharCode(65 + i)}" min="1" max="20">
                <button class="btn btn-glow confirm-diff-symdiff-size-btn" data-array-index="${i}">
                    <i class="fas fa-check me-2"></i>Set Size
                </button>
            </div>
            <div class="array-inputs-container" id="diffSymDiffInputs${i}"></div>
        `;
        diffSymDiffInputs.appendChild(arrayGroup);
    }
    
    // Add event listeners for array size buttons
    const sizeButtons = diffSymDiffInputs.querySelectorAll('.confirm-diff-symdiff-size-btn');
    sizeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const arrayIndex = parseInt(e.target.getAttribute('data-array-index'));
            handleConfirmDiffSymDiffArraySize(arrayIndex);
        });
    });
    
    // Add Enter key support for size inputs
    const sizeInputs = diffSymDiffInputs.querySelectorAll('.diff-symdiff-array-size');
    sizeInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const arrayIndex = parseInt(e.target.getAttribute('data-array-index'));
                handleConfirmDiffSymDiffArraySize(arrayIndex);
            }
        });
    });
    
    _notify.success(`Set up 2 arrays for ${currentDiffSymDiffOp} operation`);
}

function handleConfirmDiffSymDiffArraySize(arrayIndex) {
    const sizeInput = document.querySelector(`.diff-symdiff-array-size[data-array-index="${arrayIndex}"]`);
    const size = parseInt(sizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger(`Please enter a valid size between 1 and 20 for Array ${String.fromCharCode(65 + arrayIndex)}`);
        sizeInput.focus();
        return;
    }
    
    // Create input fields for array elements
    const inputsContainer = document.getElementById(`diffSymDiffInputs${arrayIndex}`);
    inputsContainer.innerHTML = `<label class="form-label">Enter elements for Array ${String.fromCharCode(65 + arrayIndex)}:</label>`;
    
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="text" class="form-control diff-symdiff-array-element" 
                   data-array-index="${arrayIndex}" data-element-index="${i}" placeholder="Enter value">
        `;
        inputsContainer.appendChild(inputGroup);
    }
    
    // Disable size input and button
    sizeInput.disabled = true;
    document.querySelector(`.confirm-diff-symdiff-size-btn[data-array-index="${arrayIndex}"]`).disabled = true;
    
    // Add event listeners for element inputs
    const elementInputs = inputsContainer.querySelectorAll('.diff-symdiff-array-element');
    elementInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('diff-symdiff-array-element')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Check if all arrays are ready
    checkAllDiffSymDiffArraysReady();
}

function checkAllDiffSymDiffArraysReady() {
    const allSizeInputs = diffSymDiffInputs.querySelectorAll('.diff-symdiff-array-size');
    let allReady = true;
    
    for (let i = 0; i < allSizeInputs.length; i++) {
        if (!allSizeInputs[i].disabled) {
            allReady = false;
            break;
        }
    }
    
    if (allReady) {
        performDiffSymDiffBtn.style.display = 'block';
        _notify.success('Both arrays are ready. Click "Perform Set Operation" to continue.');
    }
}

function handlePerformDiffSymDiff() {
    const arrayCount = 2; // Always 2 for difference operations
    diffSymDiffArrays = [];
    
    // Collect all array elements
    for (let i = 0; i < arrayCount; i++) {
        const elementInputs = document.querySelectorAll(`.diff-symdiff-array-element[data-array-index="${i}"]`);
        const array = [];
        
        for (let j = 0; j < elementInputs.length; j++) {
            const value = elementInputs[j].value.trim();
            if (value === '') {
                _notify.danger(`Please enter all elements for Array ${String.fromCharCode(65 + i)}. Missing element at position ${j}`);
                elementInputs[j].focus();
                return;
            }
            array.push(value);
        }
        
        diffSymDiffArrays.push(array);
    }
    
    // Store original array
    originalArrayBeforeDiffSymDiff = [...myArray];
    
    // Hide input group
    diffSymDiffGroup.style.display = 'none';
    
    // Start set operation visualization
    showDiffSymDiffVisualization();
}

function handleCancelDiffSymDiff() {
    diffSymDiffGroup.style.display = 'none';
    numArraysDiffSymDiff.disabled = false;
    diffSymDiffInputs.innerHTML = '';
    performDiffSymDiffBtn.style.display = 'none';
    
    diffSymDiffArrays = [];
    currentDiffSymDiffOp = null;
    isDiffSymDiffRunning = false;
    
    _oplog.info('Cancelled difference operation');
    _notify.info('Difference operation cancelled');
}

// =============================================
// VISUALIZATION FUNCTIONS WITH ANIMATION
// =============================================

function showUnionIntersectionVisualization() {
    isUnionIntersectionRunning = true;
    
    const operationName = currentUnionIntersectionOp === 'union' ? 'Union of Arrays' : 'Intersection of Arrays';
    
    const multiContainer = document.createElement('div');
    multiContainer.className = 'multi-operation-container';
    multiContainer.innerHTML = `
        <h5 class="text-center mb-3">${operationName}</h5>
        
        <div class="multi-arrays-container" id="unionIntersectionArraysContainer"></div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="result-group">
            <div class="array-label">${operationName} Result</div>
            <div class="transformed-array-container" id="unionIntersectionResultArray"></div>
        </div>
        
        <div class="set-operation-explanation">
            <p class="mb-2"><strong>Set Operation:</strong> ${getUnionIntersectionExplanation()}</p>
            <p class="mb-0" id="unionIntersectionExplanation">Starting set operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="unionIntersectionStepsContainer">
            <h6 class="text-center">Set Operation Steps</h6>
            <div class="steps-container" id="unionIntersectionSteps"></div>
        </div>
        
        <div class="set-operation-result mt-3" id="unionIntersectionResult" style="display: none;">
            <h6 class="text-center">Final Result</h6>
            <div id="unionIntersectionResultContent"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterUnionIntersection" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(multiContainer);
    
    // Display all input arrays
    const arraysContainer = document.getElementById('unionIntersectionArraysContainer');
    unionIntersectionArrays.forEach((array, index) => {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'array-group';
        arrayGroup.innerHTML = `
            <div class="array-label">Array ${String.fromCharCode(65 + index)}</div>
            <div class="original-array-container" id="unionIntersectionArray${index}"></div>
        `;
        arraysContainer.appendChild(arrayGroup);
        renderArrayInContainer(array, `unionIntersectionArray${index}`);
    });
    
    // Initialize empty result array
    renderArrayInContainer([], 'unionIntersectionResultArray');
    
    // Start set operation animation
    performUnionIntersectionAnimation();
}

function getUnionIntersectionExplanation() {
    if (currentUnionIntersectionOp === 'union') {
        return '∪ (Union): All unique elements from all arrays';
    } else {
        return '∩ (Intersection): Elements common to all arrays';
    }
}

function performUnionIntersectionAnimation() {
    const arraysContainers = [];
    for (let i = 0; i < unionIntersectionArrays.length; i++) {
        arraysContainers.push(document.getElementById(`unionIntersectionArray${i}`));
    }
    const resultContainer = document.getElementById('unionIntersectionResultArray');
    const explanation = document.getElementById('unionIntersectionExplanation');
    const stepsContainer = document.getElementById('unionIntersectionSteps');
    const resultDiv = document.getElementById('unionIntersectionResult');
    const resultContent = document.getElementById('unionIntersectionResultContent');
    const continueButton = document.getElementById('continueAfterUnionIntersection');
    
    let resultArray = [];
    let step = 0;
    let allElements = [];
    let uniqueElements = [];
    
    function performUnionIntersectionStep() {
        if (currentUnionIntersectionOp === 'union') {
            performUnionOperation();
        } else {
            performIntersectionOperation();
        }
    }
    
    function performUnionOperation() {
        if (step === 0) {
            explanation.innerHTML = 'Step 1: Collecting all elements from all arrays';
            stepsContainer.innerHTML = `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Initialize Union operation
                </div>
            `;
            step++;
            setTimeout(performUnionOperation, 1500);
            return;
        }
        
        if (step === 1) {
            // Collect all elements with animation
            allElements = [];
            explanation.innerHTML = 'Step 2: Collecting all elements from each array';
            
            let arrayIndex = 0;
            function collectFromArray() {
                if (arrayIndex >= unionIntersectionArrays.length) {
                    step++;
                    setTimeout(performUnionOperation, 1000);
                    return;
                }
                
                const currentArray = unionIntersectionArrays[arrayIndex];
                explanation.innerHTML = `Step 2.${arrayIndex + 1}: Collecting elements from Array ${String.fromCharCode(65 + arrayIndex)}`;
                
                // Highlight current array
                const container = arraysContainers[arrayIndex];
                const elements = container.querySelectorAll('.array-element');
                
                elements.forEach((element, elemIndex) => {
                    setTimeout(() => {
                        const valueElement = element.querySelector('.element-value');
                        valueElement.classList.add('set-operation-highlight');
                        allElements.push(currentArray[elemIndex]);
                        
                        // Add to steps
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Step 2.${arrayIndex + 1}.${elemIndex + 1}:</strong> Collected "${currentArray[elemIndex]}" from Array ${String.fromCharCode(65 + arrayIndex)}
                            </div>
                        `;
                        
                        setTimeout(() => {
                            valueElement.classList.remove('set-operation-highlight');
                        }, 500);
                    }, elemIndex * 300);
                });
                
                setTimeout(() => {
                    arrayIndex++;
                    collectFromArray();
                }, currentArray.length * 350);
            }
            
            collectFromArray();
            return;
        }
        
        if (step === 2) {
            explanation.innerHTML = 'Step 3: Removing duplicates to get unique elements';
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 3:</strong> Removing duplicate elements
                </div>
            `;
            
            // Show all collected elements first
            renderArrayInContainer(allElements, 'unionIntersectionResultArray');
            
            setTimeout(() => {
                // Remove duplicates with animation
                uniqueElements = [...new Set(allElements)];
                
                // Animate removal of duplicates
                const resultElements = resultContainer.querySelectorAll('.array-element');
                let removedCount = 0;
                
                allElements.forEach((element, index) => {
                    if (allElements.indexOf(element) !== index) {
                        // This is a duplicate
                        setTimeout(() => {
                            resultElements[index - removedCount].querySelector('.element-value').classList.add('set-operation-excluded');
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step">
                                    <strong>Step 3.${index + 1}:</strong> Removed duplicate "${element}"
                                </div>
                            `;
                            removedCount++;
                        }, index * 200);
                    }
                });
                
                setTimeout(() => {
                    // Show final unique array
                    renderArrayInContainer(uniqueElements, 'unionIntersectionResultArray');
                    resultArray = uniqueElements;
                    
                    // Animate final result
                    const finalElements = resultContainer.querySelectorAll('.array-element');
                    finalElements.forEach((el, idx) => {
                        setTimeout(() => {
                            el.querySelector('.element-value').classList.add('create', 'bounce');
                        }, idx * 200);
                    });
                    
                    step++;
                    setTimeout(performUnionOperation, 1000);
                }, allElements.length * 250);
            }, 1000);
            return;
        }
        
        // Operation completed
        explanation.innerHTML = `<strong>Union Operation Completed!</strong> Found ${resultArray.length} unique elements`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final:</strong> Union = [${resultArray.join(', ')}]
            </div>
        `;
        
        // Show final result
        resultDiv.style.display = 'block';
        resultContent.innerHTML = `
            <p><strong>Total Elements Collected:</strong> ${allElements.length}</p>
            <p><strong>Unique Elements (Union):</strong> ${resultArray.length}</p>
            <p><strong>Result:</strong> [${resultArray.join(', ')}]</p>
        `;
        
        continueButton.style.display = 'block';
        
        // Auto-return after 30 seconds
        setTimeout(() => {
            returnToOriginalAfterUnionIntersection();
        }, 30000);
        
        continueButton.addEventListener('click', returnToOriginalAfterUnionIntersection);
    }
    
    function performIntersectionOperation() {
        if (step === 0) {
            explanation.innerHTML = 'Step 1: Finding elements common to all arrays';
            stepsContainer.innerHTML = `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Initialize Intersection operation
                </div>
            `;
            step++;
            setTimeout(performIntersectionOperation, 1500);
            return;
        }
        
        if (step === 1) {
            // Start with first array
            explanation.innerHTML = 'Step 2: Starting with elements from Array A';
            const firstArray = unionIntersectionArrays[0];
            
            // Highlight first array
            const firstContainer = arraysContainers[0];
            const firstElements = firstContainer.querySelectorAll('.array-element');
            
            firstElements.forEach((element, index) => {
                setTimeout(() => {
                    element.querySelector('.element-value').classList.add('set-operation-highlight');
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step 2.${index + 1}:</strong> Considering "${firstArray[index]}" from Array A
                        </div>
                    `;
                    
                    setTimeout(() => {
                        element.querySelector('.element-value').classList.remove('set-operation-highlight');
                    }, 500);
                }, index * 300);
            });
            
            step++;
            setTimeout(performIntersectionOperation, firstArray.length * 350);
            return;
        }
        
        if (step === 2) {
            // Check each element from first array against other arrays
            explanation.innerHTML = 'Step 3: Checking elements against other arrays';
            const firstArray = unionIntersectionArrays[0];
            let currentElementIndex = 0;
            
            function checkNextElement() {
                if (currentElementIndex >= firstArray.length) {
                    step++;
                    setTimeout(performIntersectionOperation, 1000);
                    return;
                }
                
                const currentElement = firstArray[currentElementIndex];
                explanation.innerHTML = `Step 3.${currentElementIndex + 1}: Checking if "${currentElement}" exists in all arrays`;
                
                // Highlight in first array
                const firstContainer = arraysContainers[0];
                const firstElement = firstContainer.querySelectorAll('.array-element')[currentElementIndex];
                firstElement.querySelector('.element-value').classList.add('set-operation-highlight');
                
                let existsInAll = true;
                let arrayCheckIndex = 1;
                
                function checkInNextArray() {
                    if (arrayCheckIndex >= unionIntersectionArrays.length) {
                        // Done checking all arrays
                        setTimeout(() => {
                            firstElement.querySelector('.element-value').classList.remove('set-operation-highlight');
                            
                            if (existsInAll) {
                                resultArray.push(currentElement);
                                renderArrayInContainer(resultArray, 'unionIntersectionResultArray');
                                
                                // Highlight as included
                                firstElement.querySelector('.element-value').classList.add('set-operation-included');
                                
                                // Highlight in result
                                const resultElements = resultContainer.querySelectorAll('.array-element');
                                const newResultElement = resultElements[resultElements.length - 1].querySelector('.element-value');
                                newResultElement.classList.add('create', 'bounce');
                                
                                stepsContainer.innerHTML += `
                                    <div class="algorithm-step">
                                        <strong>Step 3.${currentElementIndex + 1}:</strong> "${currentElement}" exists in all arrays - ADDED
                                    </div>
                                `;
                            } else {
                                stepsContainer.innerHTML += `
                                    <div class="algorithm-step">
                                        <strong>Step 3.${currentElementIndex + 1}:</strong> "${currentElement}" not in all arrays - SKIPPED
                                    </div>
                                `;
                            }
                            
                            currentElementIndex++;
                            setTimeout(checkNextElement, 500);
                        }, 500);
                        return;
                    }
                    
                    // Check in current array
                    const checkArray = unionIntersectionArrays[arrayCheckIndex];
                    const arrayContainer = arraysContainers[arrayCheckIndex];
                    
                    // Find element in this array
                    const elementIndex = checkArray.indexOf(currentElement);
                    
                    if (elementIndex !== -1) {
                        // Element found - highlight it
                        const foundElement = arrayContainer.querySelectorAll('.array-element')[elementIndex];
                        foundElement.querySelector('.element-value').classList.add('set-operation-highlight');
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Step 3.${currentElementIndex + 1}.${arrayCheckIndex}:</strong> Found in Array ${String.fromCharCode(65 + arrayCheckIndex)}
                            </div>
                        `;
                        
                        setTimeout(() => {
                            foundElement.querySelector('.element-value').classList.remove('set-operation-highlight');
                            arrayCheckIndex++;
                            setTimeout(checkInNextArray, 300);
                        }, 500);
                    } else {
                        // Element not found
                        existsInAll = false;
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Step 3.${currentElementIndex + 1}.${arrayCheckIndex}:</strong> Not found in Array ${String.fromCharCode(65 + arrayCheckIndex)}
                            </div>
                        `;
                        arrayCheckIndex = unionIntersectionArrays.length; // Skip remaining checks
                        setTimeout(checkInNextArray, 300);
                    }
                }
                
                checkInNextArray();
            }
            
            checkNextElement();
            return;
        }
        
        // Operation completed
        explanation.innerHTML = `<strong>Intersection Operation Completed!</strong> Found ${resultArray.length} common elements`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final:</strong> Intersection = [${resultArray.join(', ')}]
            </div>
        `;
        
        // Show final result
        resultDiv.style.display = 'block';
        resultContent.innerHTML = `
            <p><strong>Total Arrays:</strong> ${unionIntersectionArrays.length}</p>
            <p><strong>Common Elements (Intersection):</strong> ${resultArray.length}</p>
            <p><strong>Result:</strong> [${resultArray.join(', ')}]</p>
        `;
        
        continueButton.style.display = 'block';
        
        // Auto-return after 30 seconds
        setTimeout(() => {
            returnToOriginalAfterUnionIntersection();
        }, 30000);
        
        continueButton.addEventListener('click', returnToOriginalAfterUnionIntersection);
    }
    
    // Start set operation
    performUnionIntersectionStep();
}

function showDiffSymDiffVisualization() {
    isDiffSymDiffRunning = true;
    
    const operationName = currentDiffSymDiffOp === 'difference' ? 'Set Difference (A - B)' : 'Symmetric Difference';
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">${operationName}</h5>
        
        <div class="array-group">
            <div class="array-label">Array A</div>
            <div class="original-array-container" id="diffSymDiffArrayA"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Array B</div>
            <div class="original-array-container" id="diffSymDiffArrayB"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">${operationName} Result</div>
            <div class="transformed-array-container" id="diffSymDiffResultArray"></div>
        </div>
        
        <div class="set-operation-explanation">
            <p class="mb-2"><strong>Set Operation:</strong> ${getDiffSymDiffExplanation()}</p>
            <p class="mb-0" id="diffSymDiffExplanation">Starting set operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="diffSymDiffStepsContainer">
            <h6 class="text-center">Set Operation Steps</h6>
            <div class="steps-container" id="diffSymDiffSteps"></div>
        </div>
        
        <div class="set-operation-result mt-3" id="diffSymDiffResult" style="display: none;">
            <h6 class="text-center">Final Result</h6>
            <div id="diffSymDiffResultContent"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterDiffSymDiff" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display the input arrays
    renderArrayInContainer(diffSymDiffArrays[0], 'diffSymDiffArrayA');
    renderArrayInContainer(diffSymDiffArrays[1], 'diffSymDiffArrayB');
    renderArrayInContainer([], 'diffSymDiffResultArray');
    
    // Start set operation animation
    performDiffSymDiffAnimation();
}

function getDiffSymDiffExplanation() {
    if (currentDiffSymDiffOp === 'difference') {
        return 'A - B: Elements in A but not in B';
    } else {
        return '(A - B) ∪ (B - A): Elements in either A or B but not in both';
    }
}

function performDiffSymDiffAnimation() {
    const arrayAContainer = document.getElementById('diffSymDiffArrayA');
    const arrayBContainer = document.getElementById('diffSymDiffArrayB');
    const resultContainer = document.getElementById('diffSymDiffResultArray');
    const explanation = document.getElementById('diffSymDiffExplanation');
    const stepsContainer = document.getElementById('diffSymDiffSteps');
    const resultDiv = document.getElementById('diffSymDiffResult');
    const resultContent = document.getElementById('diffSymDiffResultContent');
    const continueButton = document.getElementById('continueAfterDiffSymDiff');
    
    const arrayA = [...diffSymDiffArrays[0]];
    const arrayB = [...diffSymDiffArrays[1]];
    let resultArray = [];
    let step = 0;
    
    function performDiffSymDiffStep() {
        if (currentDiffSymDiffOp === 'difference') {
            performDifferenceOperation();
        } else {
            performSymmetricDifferenceOperation();
        }
    }
    
    function performDifferenceOperation() {
        if (step === 0) {
            explanation.innerHTML = 'Step 1: Finding elements in Array A that are not in Array B';
            stepsContainer.innerHTML = `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Initialize Set Difference operation (A - B)
                </div>
            `;
            step++;
            setTimeout(performDifferenceOperation, 1500);
            return;
        }
        
        if (step <= arrayA.length) {
            const currentIndex = step - 1;
            const currentElement = arrayA[currentIndex];
            
            explanation.innerHTML = `Step ${step + 1}: Checking if "${currentElement}" from Array A exists in Array B`;
            
            // Highlight current element in A
            const elementsA = arrayAContainer.querySelectorAll('.array-element');
            const currentElementA = elementsA[currentIndex].querySelector('.element-value');
            currentElementA.classList.add('set-operation-highlight');
            
            // Check if element exists in B
            const existsInB = arrayB.includes(currentElement);
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${!existsInB ? 'active' : ''}">
                    <strong>Step ${step + 1}:</strong> "${currentElement}" ${existsInB ? 'exists' : 'does not exist'} in Array B - ${existsInB ? 'EXCLUDE' : 'INCLUDE'}
                </div>
            `;
            
            setTimeout(() => {
                if (!existsInB) {
                    // Element doesn't exist in B - include in result
                    resultArray.push(currentElement);
                    renderArrayInContainer(resultArray, 'diffSymDiffResultArray');
                    
                    // Highlight as included
                    currentElementA.classList.remove('set-operation-highlight');
                    currentElementA.classList.add('set-operation-included');
                    
                    // Highlight in result
                    const resultElements = resultContainer.querySelectorAll('.array-element');
                    const newResultElement = resultElements[resultElements.length - 1].querySelector('.element-value');
                    newResultElement.classList.add('create', 'bounce');
                } else {
                    // Element exists in B - exclude from result
                    currentElementA.classList.remove('set-operation-highlight');
                    currentElementA.classList.add('set-operation-excluded');
                    
                    // Highlight corresponding element in B
                    const elementsB = arrayBContainer.querySelectorAll('.array-element');
                    const indexInB = arrayB.indexOf(currentElement);
                    if (indexInB !== -1) {
                        elementsB[indexInB].querySelector('.element-value').classList.add('set-operation-highlight');
                        setTimeout(() => {
                            elementsB[indexInB].querySelector('.element-value').classList.remove('set-operation-highlight');
                        }, 1000);
                    }
                }
                
                step++;
                performDifferenceOperation();
            }, 2000);
            
        } else {
            // Operation completed
            explanation.innerHTML = `<strong>Set Difference Completed!</strong> Found ${resultArray.length} elements in A but not in B`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> A - B = [${resultArray.join(', ')}]
                </div>
            `;
            
            // Show final result
            resultDiv.style.display = 'block';
            resultContent.innerHTML = `
                <p><strong>A - B:</strong> [${resultArray.join(', ')}]</p>
                <p><strong>B - A:</strong> [${arrayB.filter(x => !arrayA.includes(x)).join(', ')}]</p>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterDiffSymDiff();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterDiffSymDiff);
        }
    }
    
    function performSymmetricDifferenceOperation() {
        if (step === 0) {
            explanation.innerHTML = 'Step 1: Calculating Symmetric Difference = (A - B) ∪ (B - A)';
            stepsContainer.innerHTML = `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Initialize Symmetric Difference operation
                </div>
            `;
            step++;
            setTimeout(performSymmetricDifferenceOperation, 1500);
            return;
        }
        
        if (step === 1) {
            // Calculate A - B
            explanation.innerHTML = 'Step 2: First, calculate A - B (elements in A but not in B)';
            
            const aMinusB = arrayA.filter(x => !arrayB.includes(x));
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 2:</strong> A - B = [${aMinusB.join(', ')}]
                </div>
            `;
            
            // Highlight A - B elements
            const elementsA = arrayAContainer.querySelectorAll('.array-element');
            arrayA.forEach((element, index) => {
                if (!arrayB.includes(element)) {
                    setTimeout(() => {
                        elementsA[index].querySelector('.element-value').classList.add('set-operation-included', 'bounce');
                    }, index * 200);
                }
            });
            
            step++;
            setTimeout(performSymmetricDifferenceOperation, arrayA.length * 250 + 1000);
            return;
        }
        
        if (step === 2) {
            // Calculate B - A
            explanation.innerHTML = 'Step 3: Next, calculate B - A (elements in B but not in A)';
            
            const bMinusA = arrayB.filter(x => !arrayA.includes(x));
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 3:</strong> B - A = [${bMinusA.join(', ')}]
                </div>
            `;
            
            // Highlight B - A elements
            const elementsB = arrayBContainer.querySelectorAll('.array-element');
            arrayB.forEach((element, index) => {
                if (!arrayA.includes(element)) {
                    setTimeout(() => {
                        elementsB[index].querySelector('.element-value').classList.add('set-operation-included', 'bounce');
                    }, index * 200);
                }
            });
            
            step++;
            setTimeout(performSymmetricDifferenceOperation, arrayB.length * 250 + 1000);
            return;
        }
        
        if (step === 3) {
            // Combine both differences
            explanation.innerHTML = 'Step 4: Combine A - B and B - A for Symmetric Difference';
            
            const aMinusB = arrayA.filter(x => !arrayB.includes(x));
            const bMinusA = arrayB.filter(x => !arrayA.includes(x));
            resultArray = [...aMinusB, ...bMinusA];
            
            renderArrayInContainer(resultArray, 'diffSymDiffResultArray');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 4:</strong> Symmetric Difference = (A - B) ∪ (B - A) = [${resultArray.join(', ')}]
                </div>
            `;
            
            // Highlight result elements
            const resultElements = resultContainer.querySelectorAll('.array-element');
            resultElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('create', 'bounce');
                }, index * 200);
            });
            
            step++;
            setTimeout(performSymmetricDifferenceOperation, resultArray.length * 250 + 1000);
            return;
        }
        
        // Operation completed
        explanation.innerHTML = `<strong>Symmetric Difference Completed!</strong> Found ${resultArray.length} unique elements`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final:</strong> A Δ B = [${resultArray.join(', ')}]
            </div>
        `;
        
        // Show final result
        resultDiv.style.display = 'block';
        resultContent.innerHTML = `
            <p><strong>A - B:</strong> [${arrayA.filter(x => !arrayB.includes(x)).join(', ')}]</p>
            <p><strong>B - A:</strong> [${arrayB.filter(x => !arrayA.includes(x)).join(', ')}]</p>
            <p><strong>A Δ B (Symmetric Difference):</strong> [${resultArray.join(', ')}]</p>
        `;
        
        continueButton.style.display = 'block';
        
        // Auto-return after 30 seconds
        setTimeout(() => {
            returnToOriginalAfterDiffSymDiff();
        }, 30000);
        
        continueButton.addEventListener('click', returnToOriginalAfterDiffSymDiff);
    }
    
    // Start set operation
    performDiffSymDiffStep();
}

// =============================================
// RETURN TO ORIGINAL FUNCTIONS
// =============================================

function returnToOriginalAfterUnionIntersection() {
    // Reset to original array
    myArray = [...originalArrayBeforeUnionIntersection];
    originalArrayBeforeUnionIntersection = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isUnionIntersectionRunning = false;
    
    // Clear all set operation data
    unionIntersectionArrays = [];
    currentUnionIntersectionOp = null;
    
    // Reset input groups
    unionIntersectionGroup.style.display = 'none';
    numArraysUnionIntersection.value = '';
    unionIntersectionInputs.innerHTML = '';
    performUnionIntersectionBtn.style.display = 'none';
    
    const operationName = currentUnionIntersectionOp === 'union' ? 'Union' : 'Intersection';
    _oplog.info(`${operationName} completed - returned to original array`);
    _notify.success(`Returned to original array after ${operationName.toLowerCase()} operation`);
}

function returnToOriginalAfterDiffSymDiff() {
    // Reset to original array
    myArray = [...originalArrayBeforeDiffSymDiff];
    originalArrayBeforeDiffSymDiff = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isDiffSymDiffRunning = false;
    
    // Clear all set operation data
    diffSymDiffArrays = [];
    currentDiffSymDiffOp = null;
    
    // Reset input groups
    diffSymDiffGroup.style.display = 'none';
    numArraysDiffSymDiff.disabled = false;
    diffSymDiffInputs.innerHTML = '';
    performDiffSymDiffBtn.style.display = 'none';
    
    const operationName = currentDiffSymDiffOp === 'difference' ? 'Set Difference' : 'Symmetric Difference';
    _oplog.info(`${operationName} completed - returned to original array`);
    _notify.success(`Returned to original array after ${operationName.toLowerCase()} operation`);
}

// =============================================
// HELPER FUNCTIONS
// =============================================

function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    array.forEach((value, index) => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'array-element';
        elementDiv.innerHTML = `
            <div class="element-index">${index}</div>
            <div class="element-value">${value}</div>
        `;
        container.appendChild(elementDiv);
    });
}
// NEW: Check Subset Handler
function handleCheckSubsetComp() {
    if (isSubsetCompRunning) {
        _notify.warning('A subset check operation is already in progress');
        return;
    }

    // Reset arrays
    subsetCompArrays = [];
    
    // Show input group
    subsetCompInputGroup.style.display = 'block';
    numArraysSubsetComp.focus();
    
    // Hide perform button initially
    performSubsetCompBtn.style.display = 'none';
    
    _oplog.info('Started subset comparison operation');
}

// NEW: Check Superset Handler
function handleCheckSupersetComp() {
    if (isSupersetCompRunning) {
        _notify.warning('A superset check operation is already in progress');
        return;
    }

    // Reset arrays
    supersetCompArrays = [];
    
    // Show input group
    supersetCompInputGroup.style.display = 'block';
    numArraysSupersetComp.focus();
    
    // Hide perform button initially
    performSupersetCompBtn.style.display = 'none';
    
    _oplog.info('Started superset comparison operation');
}

// NEW: Confirm Number of Arrays for Subset
function handleConfirmNumArraysSubsetComp() {
    const numArrays = parseInt(numArraysSubsetComp.value);
    
    if (isNaN(numArrays) || numArrays < 2 || numArrays > 5) {
        _notify.danger('Please enter a valid number of arrays between 2 and 5');
        numArraysSubsetComp.focus();
        return;
    }
    
    // Create input fields for each array
    subsetCompArraysInputs.innerHTML = '<h6>Enter Array Details:</h6>';
    for (let i = 0; i < numArrays; i++) {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3 subset-comp-container';
        arrayGroup.innerHTML = `
            <label class="form-label">Array ${i + 1} Details</label>
            <div class="input-group mb-2">
                <input type="number" class="form-control subset-comp-size" 
                       data-array-index="${i}" placeholder="Size of Array ${i + 1}" min="1" max="20">
                <button class="btn btn-glow confirm-subset-comp-size-btn" data-array-index="${i}">
                    <i class="fas fa-check me-2"></i>Set Size
                </button>
            </div>
            <div class="subset-comp-elements-inputs" id="subsetCompElementsInputs${i}"></div>
        `;
        subsetCompArraysInputs.appendChild(arrayGroup);
    }
    
    // Add event listeners for size confirmation buttons
    const sizeButtons = subsetCompArraysInputs.querySelectorAll('.confirm-subset-comp-size-btn');
    sizeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const arrayIndex = parseInt(this.getAttribute('data-array-index'));
            handleConfirmSubsetCompSize(arrayIndex);
        });
    });
    
    // Add event listeners for size inputs
    const sizeInputs = subsetCompArraysInputs.querySelectorAll('.subset-comp-size');
    sizeInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const arrayIndex = parseInt(this.getAttribute('data-array-index'));
                handleConfirmSubsetCompSize(arrayIndex);
            }
        });
    });
    
    _notify.success(`Set up ${numArrays} arrays for subset comparison`);
}

// NEW: Confirm Number of Arrays for Superset
function handleConfirmNumArraysSupersetComp() {
    const numArrays = parseInt(numArraysSupersetComp.value);
    
    if (isNaN(numArrays) || numArrays < 2 || numArrays > 5) {
        _notify.danger('Please enter a valid number of arrays between 2 and 5');
        numArraysSupersetComp.focus();
        return;
    }
    
    // Create input fields for each array
    supersetCompArraysInputs.innerHTML = '<h6>Enter Array Details:</h6>';
    for (let i = 0; i < numArrays; i++) {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3 superset-comp-container';
        arrayGroup.innerHTML = `
            <label class="form-label">Array ${i + 1} Details</label>
            <div class="input-group mb-2">
                <input type="number" class="form-control superset-comp-size" 
                       data-array-index="${i}" placeholder="Size of Array ${i + 1}" min="1" max="20">
                <button class="btn btn-glow confirm-superset-comp-size-btn" data-array-index="${i}">
                    <i class="fas fa-check me-2"></i>Set Size
                </button>
            </div>
            <div class="superset-comp-elements-inputs" id="supersetCompElementsInputs${i}"></div>
        `;
        supersetCompArraysInputs.appendChild(arrayGroup);
    }
    
    // Add event listeners for size confirmation buttons
    const sizeButtons = supersetCompArraysInputs.querySelectorAll('.confirm-superset-comp-size-btn');
    sizeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const arrayIndex = parseInt(this.getAttribute('data-array-index'));
            handleConfirmSupersetCompSize(arrayIndex);
        });
    });
    
    // Add event listeners for size inputs
    const sizeInputs = supersetCompArraysInputs.querySelectorAll('.superset-comp-size');
    sizeInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const arrayIndex = parseInt(this.getAttribute('data-array-index'));
                handleConfirmSupersetCompSize(arrayIndex);
            }
        });
    });
    
    _notify.success(`Set up ${numArrays} arrays for superset comparison`);
}

// NEW: Confirm Subset Comparison Size
function handleConfirmSubsetCompSize(arrayIndex) {
    const sizeInput = document.querySelector(`.subset-comp-size[data-array-index="${arrayIndex}"]`);
    const size = parseInt(sizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger(`Please enter a valid size for Array ${arrayIndex + 1} between 1 and 20`);
        sizeInput.focus();
        return;
    }
    
    // Create element input fields
    const elementsContainer = document.getElementById(`subsetCompElementsInputs${arrayIndex}`);
    elementsContainer.innerHTML = `<label class="form-label">Enter ${size} elements for Array ${arrayIndex + 1}:</label>`;
    
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="text" class="form-control subset-comp-element" 
                   data-array-index="${arrayIndex}" data-element-index="${i}" 
                   placeholder="Enter value">
        `;
        elementsContainer.appendChild(inputGroup);
    }
    
    // Add event listeners for element inputs
    const elementInputs = elementsContainer.querySelectorAll('.subset-comp-element');
    elementInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                // Auto-focus next input
                const nextInput = this.nextElementSibling;
                if (nextInput && nextInput.classList.contains('subset-comp-element')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    _notify.success(`Size ${size} set for Array ${arrayIndex + 1}. Please enter elements.`);
    
    // Check if all arrays have sizes set and show perform button
    checkAllSubsetCompSizesSet();
}

// NEW: Confirm Superset Comparison Size
function handleConfirmSupersetCompSize(arrayIndex) {
    const sizeInput = document.querySelector(`.superset-comp-size[data-array-index="${arrayIndex}"]`);
    const size = parseInt(sizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger(`Please enter a valid size for Array ${arrayIndex + 1} between 1 and 20`);
        sizeInput.focus();
        return;
    }
    
    // Create element input fields
    const elementsContainer = document.getElementById(`supersetCompElementsInputs${arrayIndex}`);
    elementsContainer.innerHTML = `<label class="form-label">Enter ${size} elements for Array ${arrayIndex + 1}:</label>`;
    
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="text" class="form-control superset-comp-element" 
                   data-array-index="${arrayIndex}" data-element-index="${i}" 
                   placeholder="Enter value">
        `;
        elementsContainer.appendChild(inputGroup);
    }
    
    // Add event listeners for element inputs
    const elementInputs = elementsContainer.querySelectorAll('.superset-comp-element');
    elementInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                // Auto-focus next input
                const nextInput = this.nextElementSibling;
                if (nextInput && nextInput.classList.contains('superset-comp-element')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    _notify.success(`Size ${size} set for Array ${arrayIndex + 1}. Please enter elements.`);
    
    // Check if all arrays have sizes set and show perform button
    checkAllSupersetCompSizesSet();
}

// NEW: Check if all subset comparison sizes are set
function checkAllSubsetCompSizesSet() {
    const numArrays = parseInt(numArraysSubsetComp.value);
    let allSizesSet = true;
    
    for (let i = 0; i < numArrays; i++) {
        const elementsContainer = document.getElementById(`subsetCompElementsInputs${i}`);
        if (!elementsContainer || elementsContainer.innerHTML === '') {
            allSizesSet = false;
            break;
        }
    }
    
    if (allSizesSet) {
        performSubsetCompBtn.style.display = 'block';
    }
}

// NEW: Check if all superset comparison sizes are set
function checkAllSupersetCompSizesSet() {
    const numArrays = parseInt(numArraysSupersetComp.value);
    let allSizesSet = true;
    
    for (let i = 0; i < numArrays; i++) {
        const elementsContainer = document.getElementById(`supersetCompElementsInputs${i}`);
        if (!elementsContainer || elementsContainer.innerHTML === '') {
            allSizesSet = false;
            break;
        }
    }
    
    if (allSizesSet) {
        performSupersetCompBtn.style.display = 'block';
    }
}

// NEW: Perform Subset Check
function handlePerformSubsetComp() {
    const numArrays = parseInt(numArraysSubsetComp.value);
    subsetCompArrays = [];
    
    // Collect all arrays
    for (let i = 0; i < numArrays; i++) {
        const elementInputs = document.querySelectorAll(`.subset-comp-element[data-array-index="${i}"]`);
        const array = [];
        
        for (let j = 0; j < elementInputs.length; j++) {
            const value = elementInputs[j].value.trim();
            if (value === '') {
                _notify.danger(`Please enter all elements for Array ${i + 1}. Missing element at position ${j}`);
                elementInputs[j].focus();
                return;
            }
            array.push(value);
        }
        
        subsetCompArrays.push(array);
    }
    
    // Store original array
    originalArrayForSubsetComp = [...myArray];
    
    // Hide input group
    subsetCompInputGroup.style.display = 'none';
    
    // Start subset comparison visualization
    showSubsetCompVisualization();
}

// NEW: Perform Superset Check
function handlePerformSupersetComp() {
    const numArrays = parseInt(numArraysSupersetComp.value);
    supersetCompArrays = [];
    
    // Collect all arrays
    for (let i = 0; i < numArrays; i++) {
        const elementInputs = document.querySelectorAll(`.superset-comp-element[data-array-index="${i}"]`);
        const array = [];
        
        for (let j = 0; j < elementInputs.length; j++) {
            const value = elementInputs[j].value.trim();
            if (value === '') {
                _notify.danger(`Please enter all elements for Array ${i + 1}. Missing element at position ${j}`);
                elementInputs[j].focus();
                return;
            }
            array.push(value);
        }
        
        supersetCompArrays.push(array);
    }
    
    // Store original array
    originalArrayForSupersetComp = [...myArray];
    
    // Hide input group
    supersetCompInputGroup.style.display = 'none';
    
    // Start superset comparison visualization
    showSupersetCompVisualization();
}

// NEW: Cancel Subset Check
function handleCancelSubsetComp() {
    subsetCompInputGroup.style.display = 'none';
    numArraysSubsetComp.value = '2';
    subsetCompArraysInputs.innerHTML = '';
    performSubsetCompBtn.style.display = 'none';
    subsetCompArrays = [];
    
    _oplog.info('Cancelled subset comparison operation');
    _notify.info('Subset comparison cancelled');
}

// NEW: Cancel Superset Check
function handleCancelSupersetComp() {
    supersetCompInputGroup.style.display = 'none';
    numArraysSupersetComp.value = '2';
    supersetCompArraysInputs.innerHTML = '';
    performSupersetCompBtn.style.display = 'none';
    supersetCompArrays = [];
    
    _oplog.info('Cancelled superset comparison operation');
    _notify.info('Superset comparison cancelled');
}

// NEW: Show Subset Comparison Visualization
function showSubsetCompVisualization() {
    isSubsetCompRunning = true;
    
    const container = document.createElement('div');
    container.className = 'dual-operation-container';
    container.innerHTML = `
        <h5 class="text-center mb-3">Subset Comparison Operation</h5>
        
        <div id="subsetCompArraysDisplay" class="mb-4"></div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Subset Check:</strong> Checking if arrays are subsets of each other</p>
            <p class="mb-0" id="subsetCompExplanation">Starting subset comparison...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="subsetCompStepsContainer">
            <h6 class="text-center">Subset Comparison Steps</h6>
            <div class="steps-container" id="subsetCompSteps"></div>
        </div>
        
        <div id="subsetCompResults" class="mt-3"></div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSubsetComp">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    // Display all arrays
    displaySubsetCompArrays();
    
    // Start subset comparison animation
    performSubsetCompAnimation();
}

// NEW: Show Superset Comparison Visualization
function showSupersetCompVisualization() {
    isSupersetCompRunning = true;
    
    const container = document.createElement('div');
    container.className = 'dual-operation-container';
    container.innerHTML = `
        <h5 class="text-center mb-3">Superset Comparison Operation</h5>
        
        <div id="supersetCompArraysDisplay" class="mb-4"></div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Superset Check:</strong> Checking if arrays are supersets of each other</p>
            <p class="mb-0" id="supersetCompExplanation">Starting superset comparison...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="supersetCompStepsContainer">
            <h6 class="text-center">Superset Comparison Steps</h6>
            <div class="steps-container" id="supersetCompSteps"></div>
        </div>
        
        <div id="supersetCompResults" class="mt-3"></div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSupersetComp">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    // Display all arrays
    displaySupersetCompArrays();
    
    // Start superset comparison animation
    performSupersetCompAnimation();
}

// NEW: Display Subset Comparison Arrays
function displaySubsetCompArrays() {
    const displayContainer = document.getElementById('subsetCompArraysDisplay');
    displayContainer.innerHTML = '';
    
    subsetCompArrays.forEach((array, index) => {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'array-group mb-4';
        arrayGroup.innerHTML = `
            <div class="array-label">Array ${index + 1} (Size: ${array.length})</div>
            <div class="original-array-container" id="subsetCompArray${index}"></div>
        `;
        displayContainer.appendChild(arrayGroup);
        renderArrayInContainer(array, `subsetCompArray${index}`);
    });
}

// NEW: Display Superset Comparison Arrays
function displaySupersetCompArrays() {
    const displayContainer = document.getElementById('supersetCompArraysDisplay');
    displayContainer.innerHTML = '';
    
    supersetCompArrays.forEach((array, index) => {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'array-group mb-4';
        arrayGroup.innerHTML = `
            <div class="array-label">Array ${index + 1} (Size: ${array.length})</div>
            <div class="original-array-container" id="supersetCompArray${index}"></div>
        `;
        displayContainer.appendChild(arrayGroup);
        renderArrayInContainer(array, `supersetCompArray${index}`);
    });
}

// NEW: Perform Subset Comparison Animation
function performSubsetCompAnimation() {
    const explanation = document.getElementById('subsetCompExplanation');
    const stepsContainer = document.getElementById('subsetCompSteps');
    const resultsContainer = document.getElementById('subsetCompResults');
    const continueButton = document.getElementById('continueAfterSubsetComp');
    
    let currentComparison = 0;
    const totalComparisons = subsetCompArrays.length * (subsetCompArrays.length - 1);
    
    function performComparisonStep() {
        if (currentComparison >= totalComparisons) {
            // All comparisons completed
            explanation.innerHTML = '<strong>Subset Comparison Completed!</strong>';
            
            // Show final results
            displaySubsetCompFinalResults(resultsContainer);
            
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', returnToOriginalAfterSubsetComp);
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterSubsetComp();
            }, 10000);
            
            return;
        }
        
        const i = Math.floor(currentComparison / (subsetCompArrays.length - 1));
        const j = currentComparison % (subsetCompArrays.length - 1);
        const actualJ = j >= i ? j + 1 : j;
        
        if (i !== actualJ) {
            explanation.innerHTML = `Checking if Array ${i + 1} is subset of Array ${actualJ + 1}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${currentComparison + 1}:</strong> Checking if Array ${i + 1} ⊆ Array ${actualJ + 1}
                </div>
            `;
            
            // Perform the subset check with animation
            checkSubsetWithAnimation(i, actualJ, stepsContainer, () => {
                currentComparison++;
                performComparisonStep();
            });
        } else {
            currentComparison++;
            performComparisonStep();
        }
    }
    
    // Start comparison process
    performComparisonStep();
}

// NEW: Perform Superset Comparison Animation
function performSupersetCompAnimation() {
    const explanation = document.getElementById('supersetCompExplanation');
    const stepsContainer = document.getElementById('supersetCompSteps');
    const resultsContainer = document.getElementById('supersetCompResults');
    const continueButton = document.getElementById('continueAfterSupersetComp');
    
    let currentComparison = 0;
    const totalComparisons = supersetCompArrays.length * (supersetCompArrays.length - 1);
    
    function performComparisonStep() {
        if (currentComparison >= totalComparisons) {
            // All comparisons completed
            explanation.innerHTML = '<strong>Superset Comparison Completed!</strong>';
            
            // Show final results
            displaySupersetCompFinalResults(resultsContainer);
            
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', returnToOriginalAfterSupersetComp);
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterSupersetComp();
            }, 10000);
            
            return;
        }
        
        const i = Math.floor(currentComparison / (supersetCompArrays.length - 1));
        const j = currentComparison % (supersetCompArrays.length - 1);
        const actualJ = j >= i ? j + 1 : j;
        
        if (i !== actualJ) {
            explanation.innerHTML = `Checking if Array ${i + 1} is superset of Array ${actualJ + 1}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${currentComparison + 1}:</strong> Checking if Array ${i + 1} ⊇ Array ${actualJ + 1}
                </div>
            `;
            
            // Perform the superset check with animation
            checkSupersetWithAnimation(i, actualJ, stepsContainer, () => {
                currentComparison++;
                performComparisonStep();
            });
        } else {
            currentComparison++;
            performComparisonStep();
        }
    }
    
    // Start comparison process
    performComparisonStep();
}

// NEW: Check Subset with Animation
function checkSubsetWithAnimation(i, j, stepsContainer, callback) {
    const arr1 = subsetCompArrays[i];
    const arr2 = subsetCompArrays[j];
    let allElementsFound = true;
    let currentElement = 0;
    
    function checkNextElement() {
        if (currentElement >= arr1.length) {
            // All elements checked
            const result = allElementsFound;
            const message = result ? 
                `<span class="text-success">Yes, it is true! Array ${i + 1} is subset of Array ${j + 1}</span>` :
                `<span class="text-danger">No, it is false! Array ${i + 1} is not subset of Array ${j + 1}</span>`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${result ? 'active' : ''}">
                    <strong>Result:</strong> ${message}
                </div>
            `;
            
            callback();
            return;
        }
        
        const element = arr1[currentElement];
        let found = false;
        
        // Highlight current element in arr1
        const arr1Container = document.getElementById(`subsetCompArray${i}`);
        const arr1Elements = arr1Container.querySelectorAll('.array-element');
        arr1Elements[currentElement].querySelector('.element-value').classList.add('subset-comp-element-match');
        
        // Search for element in arr2
        searchElementInArray(j, element, (foundIndex) => {
            if (foundIndex !== -1) {
                found = true;
            } else {
                allElementsFound = false;
                arr1Elements[currentElement].querySelector('.element-value').classList.remove('subset-comp-element-match');
                arr1Elements[currentElement].querySelector('.element-value').classList.add('subset-comp-element-not-found');
            }
            
            currentElement++;
            setTimeout(checkNextElement, 1000);
        });
    }
    
    // Start checking elements
    checkNextElement();
}

// NEW: Check Superset with Animation
function checkSupersetWithAnimation(i, j, stepsContainer, callback) {
    const arr1 = supersetCompArrays[i];
    const arr2 = supersetCompArrays[j];
    let allElementsFound = true;
    let currentElement = 0;
    
    function checkNextElement() {
        if (currentElement >= arr2.length) {
            // All elements checked
            const result = allElementsFound;
            const message = result ? 
                `<span class="text-success">Yes, it is true! Array ${i + 1} is superset of Array ${j + 1}</span>` :
                `<span class="text-danger">No, it is false! Array ${i + 1} is not superset of Array ${j + 1}</span>`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${result ? 'active' : ''}">
                    <strong>Result:</strong> ${message}
                </div>
            `;
            
            callback();
            return;
        }
        
        const element = arr2[currentElement];
        let found = false;
        
        // Highlight current element in arr2
        const arr2Container = document.getElementById(`supersetCompArray${j}`);
        const arr2Elements = arr2Container.querySelectorAll('.array-element');
        arr2Elements[currentElement].querySelector('.element-value').classList.add('superset-comp-element-match');
        
        // Search for element in arr1
        searchElementInSupersetArray(i, element, (foundIndex) => {
            if (foundIndex !== -1) {
                found = true;
            } else {
                allElementsFound = false;
                arr2Elements[currentElement].querySelector('.element-value').classList.remove('superset-comp-element-match');
                arr2Elements[currentElement].querySelector('.element-value').classList.add('subset-comp-element-not-found');
            }
            
            currentElement++;
            setTimeout(checkNextElement, 1000);
        });
    }
    
    // Start checking elements
    checkNextElement();
}

// NEW: Search Element in Array for Subset
function searchElementInArray(arrayIndex, element, callback) {
    const arr = subsetCompArrays[arrayIndex];
    const container = document.getElementById(`subsetCompArray${arrayIndex}`);
    const elements = container.querySelectorAll('.array-element');
    let currentIndex = 0;
    
    function searchNext() {
        if (currentIndex >= arr.length) {
            callback(-1); // Element not found
            return;
        }
        
        // Highlight current element being checked
        elements[currentIndex].querySelector('.element-value').classList.add('search');
        
        setTimeout(() => {
            if (arr[currentIndex] === element) {
                // Element found
                elements[currentIndex].querySelector('.element-value').classList.remove('search');
                elements[currentIndex].querySelector('.element-value').classList.add('subset-comp-element-match');
                callback(currentIndex);
            } else {
                // Element not found at this position
                elements[currentIndex].querySelector('.element-value').classList.remove('search');
                currentIndex++;
                searchNext();
            }
        }, 500);
    }
    
    searchNext();
}

// NEW: Search Element in Array for Superset
function searchElementInSupersetArray(arrayIndex, element, callback) {
    const arr = supersetCompArrays[arrayIndex];
    const container = document.getElementById(`supersetCompArray${arrayIndex}`);
    const elements = container.querySelectorAll('.array-element');
    let currentIndex = 0;
    
    function searchNext() {
        if (currentIndex >= arr.length) {
            callback(-1); // Element not found
            return;
        }
        
        // Highlight current element being checked
        elements[currentIndex].querySelector('.element-value').classList.add('search');
        
        setTimeout(() => {
            if (arr[currentIndex] === element) {
                // Element found
                elements[currentIndex].querySelector('.element-value').classList.remove('search');
                elements[currentIndex].querySelector('.element-value').classList.add('superset-comp-element-match');
                callback(currentIndex);
            } else {
                // Element not found at this position
                elements[currentIndex].querySelector('.element-value').classList.remove('search');
                currentIndex++;
                searchNext();
            }
        }, 500);
    }
    
    searchNext();
}

// NEW: Display Subset Comparison Final Results
function displaySubsetCompFinalResults(container) {
    let resultsHTML = '<h6 class="text-center">Subset Comparison Results</h6>';
    
    for (let i = 0; i < subsetCompArrays.length; i++) {
        for (let j = 0; j < subsetCompArrays.length; j++) {
            if (i !== j) {
                const isSubset = isArraySubset(subsetCompArrays[i], subsetCompArrays[j]);
                const resultClass = isSubset ? 'text-success' : 'text-danger';
                const resultText = isSubset ? 'Yes' : 'No';
                resultsHTML += `
                    <div class="algorithm-step ${isSubset ? 'active' : ''}">
                        <strong>Array ${i + 1} ⊆ Array ${j + 1}:</strong> 
                        <span class="${resultClass}">${resultText}</span>
                    </div>
                `;
            }
        }
    }
    
    container.innerHTML = resultsHTML;
}

// NEW: Display Superset Comparison Final Results
function displaySupersetCompFinalResults(container) {
    let resultsHTML = '<h6 class="text-center">Superset Comparison Results</h6>';
    
    for (let i = 0; i < supersetCompArrays.length; i++) {
        for (let j = 0; j < supersetCompArrays.length; j++) {
            if (i !== j) {
                const isSuperset = isArraySubset(supersetCompArrays[j], supersetCompArrays[i]); // A is superset of B if B is subset of A
                const resultClass = isSuperset ? 'text-success' : 'text-danger';
                const resultText = isSuperset ? 'Yes' : 'No';
                resultsHTML += `
                    <div class="algorithm-step ${isSuperset ? 'active' : ''}">
                        <strong>Array ${i + 1} ⊇ Array ${j + 1}:</strong> 
                        <span class="${resultClass}">${resultText}</span>
                    </div>
                `;
            }
        }
    }
    
    container.innerHTML = resultsHTML;
}

// NEW: Utility function to check if array is subset
function isArraySubset(arr1, arr2) {
    // Create copies to avoid modifying original arrays
    const copyArr2 = [...arr2];
    
    for (let element of arr1) {
        const index = copyArr2.indexOf(element);
        if (index === -1) {
            return false;
        }
        // Remove the found element to handle duplicates
        copyArr2.splice(index, 1);
    }
    return true;
}

// NEW: Return to Original after Subset Comparison
function returnToOriginalAfterSubsetComp() {
    // Reset to original array
    myArray = [...originalArrayForSubsetComp];
    originalArrayForSubsetComp = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSubsetCompRunning = false;
    
    // Clear all subset comparison data
    subsetCompArrays = [];
    
    _oplog.info('Subset comparison completed - returned to original array');
    _notify.success('Returned to original array after subset comparison');
}

// NEW: Return to Original after Superset Comparison
function returnToOriginalAfterSupersetComp() {
    // Reset to original array
    myArray = [...originalArrayForSupersetComp];
    originalArrayForSupersetComp = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSupersetCompRunning = false;
    
    // Clear all superset comparison data
    supersetCompArrays = [];
    
    _oplog.info('Superset comparison completed - returned to original array');
    _notify.success('Returned to original array after superset comparison');
}
// NEW: Generate Memory Address
function generateMemoryAddress() {
    // Generate a realistic-looking memory address
    const prefix = '0x';
    const address = Math.floor(Math.random() * 0xFFFFFFFF).toString(16).toUpperCase().padStart(8, '0');
    return prefix + address;
}

// NEW: Update Memory Address Display
function updateMemoryAddress() {
    if (myArray.length === 0) {
        memoryAddress.textContent = '-';
        currentMemoryAddress = '';
        return;
    }
    
    // Generate or retrieve memory address for current array
    const arrayKey = myArray.join(',');
    if (!memoryAddresses.has(arrayKey)) {
        memoryAddresses.set(arrayKey, generateMemoryAddress());
    }
    
    currentMemoryAddress = memoryAddresses.get(arrayKey);
    memoryAddress.textContent = currentMemoryAddress;
}

// NEW: Show Memory Address Details
function showMemoryAddressDetails() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    const detailsContainer = document.createElement('div');
    detailsContainer.className = 'memory-address-details';
    detailsContainer.innerHTML = `
        <h5 class="text-center mb-3">Memory Address Details</h5>
        
        <div class="stats-card mb-3">
            <div>Base Memory Address</div>
            <div class="stats-value">${currentMemoryAddress}</div>
        </div>
        
        <div class="memory-address-table-container">
            <table class="memory-address-table">
                <thead>
                    <tr>
                        <th>Index</th>
                        <th>Element</th>
                        <th>Memory Address</th>
                        <th>Offset</th>
                    </tr>
                </thead>
                <tbody id="memoryAddressTableBody">
                    <!-- Memory addresses will be populated here -->
                </tbody>
            </table>
        </div>
        
        <div class="algorithm-explanation mt-3">
            <h6>Memory Addressing Explanation</h6>
            <p>Each array element is stored in consecutive memory locations:</p>
            <div class="code-snippet">
                Base Address: ${currentMemoryAddress}<br>
                Element Size: 4 bytes (typical for integers)<br>
                Address Calculation: Base + (Index × Element Size)
            </div>
        </div>
        
        <div class="d-grid gap-2 mt-3">
            <button class="btn btn-glow" id="goBackToArrayBtn">
                <i class="fas fa-arrow-left me-2"></i>Go Back to Original Array
            </button>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(detailsContainer);
    
    // Populate memory address table
    populateMemoryAddressTable();
    
    // Add go back button event listener
    document.getElementById('goBackToArrayBtn').addEventListener('click', () => {
        _render.refresh();
        updateStats();
    });
}

// NEW: Populate Memory Address Table
function populateMemoryAddressTable() {
    const tableBody = document.getElementById('memoryAddressTableBody');
    tableBody.innerHTML = '';
    
    const baseAddress = parseInt(currentMemoryAddress, 16);
    const elementSize = 4; // 4 bytes per element
    
    myArray.forEach((element, index) => {
        const offset = index * elementSize;
        const elementAddress = '0x' + (baseAddress + offset).toString(16).toUpperCase().padStart(8, '0');
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index}</td>
            <td>${element}</td>
            <td>${elementAddress}</td>
            <td>+${offset} bytes</td>
        `;
        tableBody.appendChild(row);
    });
}

// NEW: Highlight Memory Address in Array

// NEW: Highlight Memory Address with Timeout Display
function highlightMemoryAddressWithTimeout(index) {
    const elements = document.querySelectorAll('.array-element');
    if (index >= 0 && index < elements.length) {
        // Remove previous highlights and memory address displays
        elements.forEach(el => {
            el.querySelector('.element-value').classList.remove('memory-address-highlight');
            // Remove any existing memory address display
            const existingDisplay = el.querySelector('.memory-display-temp');
            if (existingDisplay) {
                existingDisplay.remove();
            }
        });
        
        // Highlight current element
        const element = elements[index];
        const elementValue = element.querySelector('.element-value');
        elementValue.classList.add('memory-address-highlight');
        
        // Calculate memory address
        const baseAddress = parseInt(currentMemoryAddress, 16);
        const elementAddress = '0x' + (baseAddress + (index * 4)).toString(16).toUpperCase().padStart(8, '0');
        
        // Create memory address display below the element
        const memoryDisplay = document.createElement('div');
        memoryDisplay.className = 'memory-display-temp';
        memoryDisplay.innerHTML = `
            <div class="memory-address-popup">
                <div class="memory-address-title">Memory Address:</div>
                <div class="memory-address-value">${elementAddress}</div>
                <div class="memory-address-offset">Offset: +${index * 4} bytes</div>
                <div class="memory-address-timer">
                    <div class="progress">
                        <div class="progress-bar bg-success" role="progressbar" style="width: 100%"></div>
                    </div>
                    <small class="text-muted">Disappearing in <span class="timer-count">10</span>s</small>
                </div>
            </div>
        `;
        
        // Insert after the array element
        element.parentNode.insertBefore(memoryDisplay, element.nextSibling);
        
        // Start countdown timer
        let countdown = 10;
        const timerElement = memoryDisplay.querySelector('.timer-count');
        const progressBar = memoryDisplay.querySelector('.progress-bar');
        
        const timerInterval = setInterval(() => {
            countdown--;
            timerElement.textContent = countdown;
            progressBar.style.width = `${(countdown / 10) * 100}%`;
            
            if (countdown <= 0) {
                clearInterval(timerInterval);
            }
        }, 1000);
        
        // Set timeout to remove highlight and display after 10 seconds
        setTimeout(() => {
            // Remove highlight
            elementValue.classList.remove('memory-address-highlight');
            
            // Fade out animation for memory display
            memoryDisplay.style.opacity = '0';
            memoryDisplay.style.transform = 'translateY(-10px)';
            memoryDisplay.style.transition = 'all 0.3s ease';
            
            // Remove after animation completes
            setTimeout(() => {
                if (memoryDisplay && memoryDisplay.parentNode) {
                    memoryDisplay.parentNode.removeChild(memoryDisplay);
                }
            }, 300);
            
            // Clear interval just in case
            clearInterval(timerInterval);
            
        }, 10000);
        
        // Also update search results
        searchResults.innerHTML = `
            <p class="mb-1 text-success"><strong>Memory Address Found</strong></p>
            <p class="mb-1">Element: "${myArray[index]}" at index ${index}</p>
            <p class="mb-1">Memory Address: ${elementAddress}</p>
            <p class="mb-0">Offset: +${index * 4} bytes from base ${currentMemoryAddress}</p>
        `;
    }
}
// Add this CSS to your existing styles
const memoryDisplayStyles = document.createElement('style');
memoryDisplayStyles.textContent = `
    .memory-display-temp {
        margin-top: 5px;
        margin-bottom: 15px;
        animation: slideDown 0.3s ease;
    }
    
    .memory-address-popup {
        background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
        border: 1px solid #4caf50;
        border-radius: 8px;
        padding: 12px;
        box-shadow: 0 4px 12px rgba(76, 175, 80, 0.2);
    }
    
    .memory-address-title {
        font-size: 12px;
        color: #2e7d32;
        font-weight: bold;
        margin-bottom: 4px;
    }
    
    .memory-address-value {
        font-family: 'Courier New', monospace;
        font-size: 14px;
        font-weight: bold;
        color: #1b5e20;
        background: rgba(255, 255, 255, 0.7);
        padding: 4px 8px;
        border-radius: 4px;
        margin-bottom: 4px;
    }
    
    .memory-address-offset {
        font-size: 11px;
        color: #388e3c;
        margin-bottom: 8px;
    }
    
    .memory-address-timer .progress {
        height: 5px;
        margin-bottom: 4px;
    }
    
    .memory-address-timer small {
        font-size: 10px;
        display: block;
        text-align: center;
    }
    
    .timer-count {
        font-weight: bold;
        color: #d32f2f;
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .memory-address-highlight {
        box-shadow: 0 0 0 3px #4caf50 !important;
        border-color: #2e7d32 !important;
        transform: scale(1.05);
        transition: all 0.3s ease;
        position: relative;
        z-index: 10;
    }
`;
document.head.appendChild(memoryDisplayStyles);
// NEW: Add Memory Address Button to UI
function addMemoryAddressButton() {
    // Add button to Read tab
    const readTab = document.getElementById('read');
    const memoryButton = document.createElement('div');
    memoryButton.className = 'mb-3';
    memoryButton.innerHTML = `
        <label class="form-label">Memory Address Operations</label>
        <div class="input-group mb-2">
            <button class="btn btn-glow" id="showMemoryDetailsBtn">
                <i class="fas fa-memory me-2"></i>Show Memory Addresses
            </button>
        </div>
        <div class="input-group mb-2">
            <input type="number" class="form-control" id="memoryIndex" placeholder="Index to check memory" min="0">
            <button class="btn btn-glow" id="checkMemoryAddressBtn">
                <i class="fas fa-search me-2"></i>Check Memory Address
            </button>
        </div>
    `;
    
    // Insert after existing content in Read tab
    const existingContent = readTab.querySelector('.mb-3:last-child');
    existingContent.parentNode.insertBefore(memoryButton, existingContent.nextSibling);
    
    // Add event listeners
    document.getElementById('showMemoryDetailsBtn').addEventListener('click', showMemoryAddressDetails);
    document.getElementById('checkMemoryAddressBtn').addEventListener('click', handleCheckMemoryAddress);
    
    // Add Enter key support
    document.getElementById('memoryIndex').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleCheckMemoryAddress();
    });
}
// NEW: Handle Check Memory Address
function handleCheckMemoryAddress() {
    const index = parseInt(document.getElementById('memoryIndex').value);
    
    if (isNaN(index) || index < 0 || index >= myArray.length) {
        _notify.danger(`Please enter a valid index between 0 and ${myArray.length - 1}`);
        document.getElementById('memoryIndex').focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Highlight and show memory address below the element
    highlightMemoryAddressWithTimeout(index);
    _oplog.info(`Checked memory address for element at index ${index}`);
    
    // Clear the input field after operation
    document.getElementById('memoryIndex').value = '';
}


// Update the updateStats function to include memory address
function updateStats() {
    arrayLength.textContent = myArray.length;
    firstElement.textContent = myArray.length > 0 ? myArray[0] : '-';
    lastElement.textContent = myArray.length > 0 ? myArray[myArray.length - 1] : '-';
    totalOperations.textContent = operationCount;
    
    // Calculate sum and product
    let sum = 0;
    let product = 1;
    let allNumbers = true;
    
    myArray.forEach(element => {
        const num = parseFloat(element);
        if (!isNaN(num)) {
            sum += num;
            product *= num;
        } else {
            allNumbers = false;
        }
    });
    
    if (allNumbers && myArray.length > 0) {
        sumElements.textContent = sum;
        productElements.textContent = product;
    } else {
        sumElements.textContent = 'N/A';
        productElements.textContent = 'N/A';
    }
    
    // Update memory address
    updateMemoryAddress();
}
// Initialize memory address system
function initializeMemorySystem() {
    addMemoryAddressButton();
    updateMemoryAddress();
}
// Call this after DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // ... existing initialization code ...
    initializeMemorySystem();
});   
// NEW: Find First Element > x or Last Element < x Handler
function handleFindComparison(type) {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isComparisonRunning) {
        _notify.warning('A comparison operation is already in progress');
        return;
    }
    
    // Get the x value based on the type
    const xInput = type === 'greater' ? comparisonValue.value.trim() : comparisonValueLess.value.trim();
    
    if (xInput === '') {
        _notify.danger(`Please enter a value for x`);
        if (type === 'greater') {
            comparisonValue.focus();
        } else {
            comparisonValueLess.focus();
        }
        return;
    }
    
    // Try to convert to number, but keep as string if not numeric
    let x;
    const isNumeric = !isNaN(parseFloat(xInput)) && isFinite(xInput);
    if (isNumeric) {
        x = parseFloat(xInput);
    } else {
        x = xInput;
    }
    
    // Store original array
    originalArrayForComparison = [...myArray];
    
    // Perform comparison search
    performComparisonSearch(type, x, isNumeric);
}

// NEW: Perform Comparison Search with Animation
function performComparisonSearch(type, x, isNumeric) {
    isComparisonRunning = true;
    
    const operationName = type === 'greater' ? 'First Element > x' : 'Last Element < x';
    const comparisonSymbol = type === 'greater' ? '>' : '<';
    
    // Create visualization container
    const visualContainer = document.createElement('div');
    visualContainer.className = 'dual-operation-container';
    visualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find ${operationName} (${comparisonSymbol} ${x})</h5>
        
        <div class="array-group">
            <div class="array-label">Searching Array</div>
            <div class="original-array-container" id="comparisonArray"></div>
        </div>
        
        <div class="comparison-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Finding ${type === 'greater' ? 'first element greater than' : 'last element less than'} ${x}</p>
            <p class="mb-0" id="comparisonExplanation">Starting search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="comparisonStepsContainer">
            <h6 class="text-center">Search Steps</h6>
            <div class="steps-container" id="comparisonSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Result</div>
            <div class="stats-value" id="comparisonResult">Searching...</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterComparison" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(visualContainer);
    
    renderArrayInContainer(originalArrayForComparison, 'comparisonArray');
    
    executeComparisonSearch(type, x, isNumeric);
}

// NEW: Execute Comparison Search Algorithm
function executeComparisonSearch(type, x, isNumeric) {
    const arrayContainer = document.getElementById('comparisonArray');
    const explanation = document.getElementById('comparisonExplanation');
    const stepsContainer = document.getElementById('comparisonSteps');
    const resultElement = document.getElementById('comparisonResult');
    const continueButton = document.getElementById('continueAfterComparison');
    
    const arr = [...originalArrayForComparison];
    let foundIndex = -1;
    let foundValue = null;
    let currentStep = 0;
    
    function executeComparisonStep(i) {
        if (type === 'greater') {
            // Find first element > x
            if (i >= arr.length) {
                // Search completed - not found
                explanation.innerHTML = `<strong>Search Completed!</strong> No element found that is greater than ${x}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> No element greater than ${x} found in the array
                    </div>
                `;
                
                resultElement.innerHTML = `<span class="text-danger">Not Found</span>`;
                resultElement.classList.add('text-danger');
                
                // Highlight all elements as checked but not found
                const elements = arrayContainer.querySelectorAll('.array-element');
                elements.forEach(el => {
                    el.querySelector('.element-value').classList.add('comparison-checked');
                });
                
                continueButton.style.display = 'block';
                continueButton.addEventListener('click', returnToOriginalAfterComparison);
                
                // Auto-return after 5 seconds
                setTimeout(() => {
                    returnToOriginalAfterComparison();
                }, 5000);
                
                return;
            }
            
            currentStep++;
            explanation.innerHTML = `Step ${currentStep}: Checking element at index ${i} = ${arr[i]}`;
            
            // Highlight current element
            const elements = arrayContainer.querySelectorAll('.array-element');
            const currentElement = elements[i].querySelector('.element-value');
            currentElement.classList.add('comparison-current');
            
            // Compare values
            let comparisonResult;
            if (isNumeric) {
                const currentVal = parseFloat(arr[i]);
                comparisonResult = currentVal > x;
            } else {
                comparisonResult = arr[i] > x;
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${comparisonResult ? 'active' : ''}">
                    <strong>Step ${currentStep}:</strong> Compare ${arr[i]} ${comparisonResult ? '>' : '≤'} ${x} - 
                    ${comparisonResult ? 'FOUND!' : 'Continue searching...'}
                </div>
            `;
            
            setTimeout(() => {
                if (comparisonResult) {
                    // Element found
                    foundIndex = i;
                    foundValue = arr[i];
                    
                    explanation.innerHTML = `<strong>Element Found!</strong> First element greater than ${x} is at index ${i}: ${arr[i]}`;
                    
                    // Highlight found element
                    currentElement.classList.remove('comparison-current');
                    currentElement.classList.add('comparison-found');
                    
                    // Highlight previous checked elements
                    for (let j = 0; j < i; j++) {
                        elements[j].querySelector('.element-value').classList.add('comparison-checked');
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Success:</strong> Found ${arr[i]} at index ${i} (first element > ${x})
                        </div>
                    `;
                    
                    resultElement.innerHTML = `Found: ${arr[i]} at index ${i}`;
                    resultElement.classList.add('text-success');
                    
                    continueButton.style.display = 'block';
                    continueButton.addEventListener('click', returnToOriginalAfterComparison);
                    
                    // Auto-return after 5 seconds
                    setTimeout(() => {
                        returnToOriginalAfterComparison();
                    }, 5000);
                    
                } else {
                    // Continue searching
                    currentElement.classList.remove('comparison-current');
                    currentElement.classList.add('comparison-checked');
                    
                    // Move to next element
                    executeComparisonStep(i + 1);
                }
            }, 1500);
            
        } else {
            // Find last element < x
            if (i < 0) {
                // Search completed - not found
                explanation.innerHTML = `<strong>Search Completed!</strong> No element found that is less than ${x}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> No element less than ${x} found in the array
                    </div>
                `;
                
                resultElement.innerHTML = `<span class="text-danger">Not Found</span>`;
                resultElement.classList.add('text-danger');
                
                // Highlight all elements as checked but not found
                const elements = arrayContainer.querySelectorAll('.array-element');
                elements.forEach(el => {
                    el.querySelector('.element-value').classList.add('comparison-checked');
                });
                
                continueButton.style.display = 'block';
                continueButton.addEventListener('click', returnToOriginalAfterComparison);
                
                // Auto-return after 5 seconds
                setTimeout(() => {
                    returnToOriginalAfterComparison();
                }, 5000);
                
                return;
            }
            
            currentStep++;
            explanation.innerHTML = `Step ${currentStep}: Checking element at index ${i} = ${arr[i]}`;
            
            // Highlight current element
            const elements = arrayContainer.querySelectorAll('.array-element');
            const currentElement = elements[i].querySelector('.element-value');
            currentElement.classList.add('comparison-current');
            
            // Compare values
            let comparisonResult;
            if (isNumeric) {
                const currentVal = parseFloat(arr[i]);
                comparisonResult = currentVal < x;
            } else {
                comparisonResult = arr[i] < x;
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${comparisonResult ? 'active' : ''}">
                    <strong>Step ${currentStep}:</strong> Compare ${arr[i]} ${comparisonResult ? '<' : '≥'} ${x} - 
                    ${comparisonResult ? 'FOUND!' : 'Continue searching...'}
                </div>
            `;
            
            setTimeout(() => {
                if (comparisonResult) {
                    // Element found
                    foundIndex = i;
                    foundValue = arr[i];
                    
                    explanation.innerHTML = `<strong>Element Found!</strong> Last element less than ${x} is at index ${i}: ${arr[i]}`;
                    
                    // Highlight found element
                    currentElement.classList.remove('comparison-current');
                    currentElement.classList.add('comparison-found');
                    
                    // Highlight remaining checked elements
                    for (let j = arr.length - 1; j > i; j--) {
                        elements[j].querySelector('.element-value').classList.add('comparison-checked');
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Success:</strong> Found ${arr[i]} at index ${i} (last element < ${x})
                        </div>
                    `;
                    
                    resultElement.innerHTML = `Found: ${arr[i]} at index ${i}`;
                    resultElement.classList.add('text-success');
                    
                    continueButton.style.display = 'block';
                    continueButton.addEventListener('click', returnToOriginalAfterComparison);
                    
                    // Auto-return after 5 seconds
                    setTimeout(() => {
                        returnToOriginalAfterComparison();
                    }, 5000);
                    
                } else {
                    // Continue searching
                    currentElement.classList.remove('comparison-current');
                    currentElement.classList.add('comparison-checked');
                    
                    // Move to previous element
                    executeComparisonStep(i - 1);
                }
            }, 1500);
        }
    }
    
    // Start search from appropriate end based on type
    if (type === 'greater') {
        // Start from beginning for first element > x
        executeComparisonStep(0);
    } else {
        // Start from end for last element < x
        executeComparisonStep(arr.length - 1);
    }
}

// NEW: Return to Original after Comparison Search
function returnToOriginalAfterComparison() {
    // Reset to original array
    myArray = [...originalArrayForComparison];
    originalArrayForComparison = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isComparisonRunning = false;
    
    // Clear inputs
    comparisonValue.value = '';
    comparisonValueLess.value = '';
    
    _oplog.info('Comparison search completed - returned to original array');
    _notify.success('Returned to original array after comparison search');
}
// NEW: Handle Statistical Operation
// Start statistical operation
function opsHandleStart(operation) {
    if (opsIsRunning) {
        _notify.warning('A statistical operation is already in progress');
        return;
    }

    opsCurrentOperation = operation;
    opsArrays = [];
    opsArrayNames = [];
    
    // Show input group
    opsInputGroup.style.display = 'block';
    opsTitle.textContent = operation === 'covariance' ? 'Covariance Operation' : 'Correlation Coefficient Operation';
    
    // Reset inputs
    opsArrayCountInput.value = '2';
    opsArrayDetailsContainer.innerHTML = '';
    opsPerformBtn.style.display = 'none';
    opsArrayCountInput.focus();

    _oplog.info(`Started ${operation} operation`);
}

// Confirm array count
function opsHandleConfirmCount() {
    const arrayCount = parseInt(opsArrayCountInput.value);
    
    if (isNaN(arrayCount) || arrayCount < 2 || arrayCount > 5) {
        _notify.danger('Please enter a valid number of arrays between 2 and 5');
        opsArrayCountInput.focus();
        return;
    }

    opsArrayDetailsContainer.innerHTML = '<h6>Array Details:</h6>';
    
    // Create input fields for each array
    for (let i = 0; i < arrayCount; i++) {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3';
        arrayGroup.innerHTML = `
            <label class="form-label">Array ${i + 1}</label>
            <div class="input-group mb-2">
                <span class="input-group-text">Name</span>
                <input type="text" class="form-control ops-array-name" 
                       placeholder="e.g., Temperature" data-index="${i}" 
                       value="${i === 0 ? 'Array_X' : i === 1 ? 'Array_Y' : `Array_${String.fromCharCode(65 + i)}`}">
            </div>
            <div class="input-group mb-2">
                <span class="input-group-text">Size</span>
                <input type="number" class="form-control ops-array-size" 
                       placeholder="Size" data-index="${i}" min="2" max="20" value="5">
            </div>
            <div class="ops-array-elements" id="opsArrayElements${i}"></div>
        `;
        opsArrayDetailsContainer.appendChild(arrayGroup);

        // Add event listeners
        const sizeInput = arrayGroup.querySelector('.ops-array-size');
        sizeInput.addEventListener('change', () => opsHandleSizeChange(i));
        sizeInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') opsHandleSizeChange(i);
        });

        const nameInput = arrayGroup.querySelector('.ops-array-name');
        nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') opsHandleSizeChange(i);
        });

        // Initialize elements
        opsHandleSizeChange(i);
    }

    opsPerformBtn.style.display = 'block';
    _notify.success(`Please enter details for ${arrayCount} arrays`);
}

// Handle array size change
function opsHandleSizeChange(index) {
    const sizeInput = document.querySelector(`.ops-array-size[data-index="${index}"]`);
    const size = parseInt(sizeInput.value);
    const elementsContainer = document.getElementById(`opsArrayElements${index}`);
    
    if (isNaN(size) || size < 2 || size > 20) {
        _notify.danger('Please enter a valid array size between 2 and 20');
        sizeInput.focus();
        return;
    }

    elementsContainer.innerHTML = '<div class="form-label">Elements:</div>';
    
    // Create input fields for array elements
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="number" class="form-control ops-array-element" 
                   placeholder="Enter number" data-array="${index}" data-index="${i}" 
                   step="any" value="${Math.floor(Math.random() * 100) + 1}">
        `;
        elementsContainer.appendChild(inputGroup);
    }

    // Add event listeners for element inputs
    const elementInputs = elementsContainer.querySelectorAll('.ops-array-element');
    elementInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.parentElement.nextElementSibling?.querySelector('.ops-array-element');
                if (nextInput) nextInput.focus();
            }
        });
    });
}

// Perform statistical operation
function opsHandleCalculate() {
    // Collect array names and elements
    opsArrayNames = [];
    opsArrays = [];
    
    const nameInputs = document.querySelectorAll('.ops-array-name');
    const arrayCount = nameInputs.length;
    
    let allValid = true;
    
    for (let i = 0; i < arrayCount; i++) {
        const name = nameInputs[i].value.trim() || `Array_${i + 1}`;
        opsArrayNames.push(name);
        
        const elements = [];
        const elementInputs = document.querySelectorAll(`.ops-array-element[data-array="${i}"]`);
        
        for (let j = 0; j < elementInputs.length; j++) {
            const value = parseFloat(elementInputs[j].value);
            if (isNaN(value)) {
                _notify.danger(`Please enter valid numbers for ${name}`);
                elementInputs[j].focus();
                allValid = false;
                break;
            }
            elements.push(value);
        }
        
        if (!allValid) break;
        
        // Check if all arrays have same length
        if (i > 0 && elements.length !== opsArrays[0].length) {
            _notify.danger('All arrays must have the same length for statistical operations');
            allValid = false;
            break;
        }
        
        opsArrays.push(elements);
    }
    
    if (!allValid) return;
    
    // Store original array
    opsOriginalArray = [...myArray];
    
    // Hide input group
    opsInputGroup.style.display = 'none';
    
    // Start visualization
    if (opsCurrentOperation === 'covariance') {
        opsPerformCovariance();
    } else {
        opsPerformCorrelation();
    }
}

// Cancel statistical operation
function opsHandleCancel() {
    opsInputGroup.style.display = 'none';
    opsArrayCountInput.value = '2';
    opsArrayDetailsContainer.innerHTML = '';
    opsPerformBtn.style.display = 'none';
    
    opsArrays = [];
    opsArrayNames = [];
    opsCurrentOperation = null;
    
    _oplog.info('Cancelled statistical operation');
    _notify.info('Statistical operation cancelled');
}

// Perform covariance calculation with visualization
function opsPerformCovariance() {
    opsIsRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Covariance Calculation</h5>
        
        <div class="array-group">
            <div class="array-label">Input Arrays</div>
            <div id="opsCovarianceArraysContainer" class="multiple-arrays-container"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Covariance Calculation Steps</div>
            <div id="opsCovarianceCalcContainer" class="calculation-container"></div>
        </div>
        
        <div class="statistical-explanation">
            <p class="mb-2"><strong>Covariance Formula:</strong> Measures how two variables change together</p>
            <p class="mb-0" id="opsCovarianceExplanation">Starting covariance calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="opsCovarianceStepsContainer">
            <h6 class="text-center">Covariance Calculation Steps</h6>
            <div class="steps-container" id="opsCovarianceSteps"></div>
        </div>
        
        <div class="stats-card mt-3" id="opsCovarianceResultContainer" style="display: none;">
            <div>Covariance Result</div>
            <div class="stats-value" id="opsCovarianceResultValue">0</div>
            <div id="opsCovarianceInterpretation"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="opsContinueAfterCovariance" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    opsRenderCovarianceArrays();
    opsCovarianceStepByStep();
}

// Render covariance arrays
function opsRenderCovarianceArrays() {
    const container = document.getElementById('opsCovarianceArraysContainer');
    container.innerHTML = '';
    
    opsArrays.forEach((array, index) => {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3';
        arrayGroup.innerHTML = `
            <div class="array-title">${opsArrayNames[index]}</div>
            <div class="original-array-container" id="opsCovarianceArray${index}"></div>
        `;
        container.appendChild(arrayGroup);
        
        opsRenderArrayInContainer(array, `opsCovarianceArray${index}`, opsArrayNames[index]);
    });
}

// Perform covariance step by step
function opsCovarianceStepByStep() {
    const explanation = document.getElementById('opsCovarianceExplanation');
    const stepsContainer = document.getElementById('opsCovarianceSteps');
    const calculationContainer = document.getElementById('opsCovarianceCalcContainer');
    const resultContainer = document.getElementById('opsCovarianceResultContainer');
    const resultValue = document.getElementById('opsCovarianceResultValue');
    const interpretation = document.getElementById('opsCovarianceInterpretation');
    const continueButton = document.getElementById('opsContinueAfterCovariance');
    
    const array1 = opsArrays[0];
    const array2 = opsArrays[1];
    const n = array1.length;
    
    let step = 0;
    let means = [];
    let deviations = [];
    let products = [];
    
    function performStep() {
        switch (step) {
            case 0:
                // Step 1: Calculate means
                explanation.innerHTML = 'Step 1: Calculate means of both arrays';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Calculate means (average) of both arrays
                    </div>
                `;
                
                means = opsArrays.map(array => {
                    const sum = array.reduce((a, b) => a + b, 0);
                    return sum / n;
                });
                
                calculationContainer.innerHTML = `
                    <div class="statistical-formula">
                        Mean(${opsArrayNames[0]}) = (${array1.join(' + ')}) / ${n} = ${means[0].toFixed(2)}<br>
                        Mean(${opsArrayNames[1]}) = (${array2.join(' + ')}) / ${n} = ${means[1].toFixed(2)}
                    </div>
                `;
                
                // Highlight means
                opsHighlightMeans('covariance');
                break;
                
            case 1:
                // Step 2: Calculate deviations
                explanation.innerHTML = 'Step 2: Calculate deviations from mean for each element';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Calculate deviations (element - mean) for both arrays
                    </div>
                `;
                
                deviations = opsArrays.map((array, idx) => 
                    array.map(val => val - means[idx])
                );
                
                calculationContainer.innerHTML += `
                    <div class="statistical-formula mt-3">
                        Deviation = Element - Mean<br>
                        ${opsArrayNames[0]} deviations: [${deviations[0].map(d => d.toFixed(2)).join(', ')}]<br>
                        ${opsArrayNames[1]} deviations: [${deviations[1].map(d => d.toFixed(2)).join(', ')}]
                    </div>
                `;
                
                // Highlight deviations
                opsHighlightDeviations();
                break;
                
            case 2:
                // Step 3: Calculate product of deviations
                explanation.innerHTML = 'Step 3: Calculate product of deviations for each pair';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Multiply deviations for each corresponding pair
                    </div>
                `;
                
                products = [];
                for (let i = 0; i < n; i++) {
                    products.push(deviations[0][i] * deviations[1][i]);
                }
                
                calculationContainer.innerHTML += `
                    <div class="statistical-formula mt-3">
                        Product of deviations:<br>
                        ${products.map((p, i) => `(${deviations[0][i].toFixed(2)} × ${deviations[1][i].toFixed(2)} = ${p.toFixed(2)})`).join(', ')}
                    </div>
                `;
                
                // Highlight products
                opsHighlightProducts();
                break;
                
            case 3:
                // Step 4: Calculate covariance
                explanation.innerHTML = 'Step 4: Calculate covariance (sum of products / n-1)';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> Sum all products and divide by (n-1)
                    </div>
                `;
                
                const sumProducts = products.reduce((a, b) => a + b, 0);
                const covariance = sumProducts / (n - 1);
                
                calculationContainer.innerHTML += `
                    <div class="statistical-formula mt-3">
                        Covariance = (${products.map(p => p.toFixed(2)).join(' + ')}) / (${n} - 1)<br>
                        = ${sumProducts.toFixed(2)} / ${n - 1} = ${covariance.toFixed(4)}
                    </div>
                `;
                
                // Show final result
                resultContainer.style.display = 'block';
                resultValue.textContent = covariance.toFixed(4);
                
                // Color coding
                if (covariance > 0) {
                    resultValue.className = 'stats-value stats-positive';
                } else if (covariance < 0) {
                    resultValue.className = 'stats-value stats-negative';
                } else {
                    resultValue.className = 'stats-value stats-zero';
                }
                
                // Interpretation
                const arrayName1 = opsArrayNames[0];
                const arrayName2 = opsArrayNames[1];
                let interpretationText = '';
                
                if (covariance > 0) {
                    interpretationText = `Covariance = ${covariance.toFixed(4)} → Positive number = they move together<br>`;
                    interpretationText += `→ When ${arrayName1} goes UP, ${arrayName2} also goes UP`;
                } else if (covariance < 0) {
                    interpretationText = `Covariance = ${covariance.toFixed(4)} → Negative number = they move opposite<br>`;
                    interpretationText += `→ When ${arrayName1} goes UP, ${arrayName2} goes DOWN`;
                } else {
                    interpretationText = `Covariance = ${covariance.toFixed(4)} → Zero = they are independent<br>`;
                    interpretationText += `→ No linear relationship between ${arrayName1} and ${arrayName2}`;
                }
                
                interpretation.innerHTML = interpretationText;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Covariance = <span class="${covariance > 0 ? 'stats-positive' : covariance < 0 ? 'stats-negative' : 'stats-zero'}">${covariance.toFixed(4)}</span><br>
                        ${interpretationText.replace(/<br>/g, ' - ')}
                    </div>
                `;
                
                continueButton.style.display = 'block';
                continueButton.addEventListener('click', opsReturnToOriginal);
                
                // Auto-return after 10 seconds
                setTimeout(() => {
                    opsReturnToOriginal();
                }, 10000);
                
                _oplog.success(`Covariance calculated: ${covariance.toFixed(4)} between ${arrayName1} and ${arrayName2}`);
                return;
        }
        
        step++;
        setTimeout(performStep, 3000);
    }
    
    performStep();
}

// Perform correlation calculation with visualization
function opsPerformCorrelation() {
    opsIsRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Correlation Coefficient Calculation</h5>
        
        <div class="array-group">
            <div class="array-label">Input Arrays</div>
            <div id="opsCorrelationArraysContainer" class="multiple-arrays-container"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Correlation Calculation Steps</div>
            <div id="opsCorrelationCalcContainer" class="calculation-container"></div>
        </div>
        
        <div class="statistical-explanation">
            <p class="mb-2"><strong>Correlation Formula:</strong> Measures strength and direction of linear relationship</p>
            <p class="mb-0" id="opsCorrelationExplanation">Starting correlation calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="opsCorrelationStepsContainer">
            <h6 class="text-center">Correlation Calculation Steps</h6>
            <div class="steps-container" id="opsCorrelationSteps"></div>
        </div>
        
        <div class="stats-card mt-3" id="opsCorrelationResultContainer" style="display: none;">
            <div>Correlation Coefficient</div>
            <div class="stats-value" id="opsCorrelationResultValue">0</div>
            <div id="opsCorrelationInterpretation"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="opsContinueAfterCorrelation" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    opsRenderCorrelationArrays();
    opsCorrelationStepByStep();
}

// Render correlation arrays
function opsRenderCorrelationArrays() {
    const container = document.getElementById('opsCorrelationArraysContainer');
    container.innerHTML = '';
    
    opsArrays.forEach((array, index) => {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3';
        arrayGroup.innerHTML = `
            <div class="array-title">${opsArrayNames[index]}</div>
            <div class="original-array-container" id="opsCorrelationArray${index}"></div>
        `;
        container.appendChild(arrayGroup);
        
        opsRenderArrayInContainer(array, `opsCorrelationArray${index}`, opsArrayNames[index]);
    });
}

// Perform correlation step by step
function opsCorrelationStepByStep() {
    const explanation = document.getElementById('opsCorrelationExplanation');
    const stepsContainer = document.getElementById('opsCorrelationSteps');
    const calculationContainer = document.getElementById('opsCorrelationCalcContainer');
    const resultContainer = document.getElementById('opsCorrelationResultContainer');
    const resultValue = document.getElementById('opsCorrelationResultValue');
    const interpretation = document.getElementById('opsCorrelationInterpretation');
    const continueButton = document.getElementById('opsContinueAfterCorrelation');
    
    const array1 = opsArrays[0];
    const array2 = opsArrays[1];
    const n = array1.length;
    
    let step = 0;
    let means = [];
    let stdDevs = [];
    let covariance = 0;
    
    function performStep() {
        switch (step) {
            case 0:
                // Step 1: Calculate means
                explanation.innerHTML = 'Step 1: Calculate means of both arrays';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Calculate means (average) of both arrays
                    </div>
                `;
                
                means = opsArrays.map(array => {
                    const sum = array.reduce((a, b) => a + b, 0);
                    return sum / n;
                });
                
                calculationContainer.innerHTML = `
                    <div class="statistical-formula">
                        Mean(${opsArrayNames[0]}) = (${array1.join(' + ')}) / ${n} = ${means[0].toFixed(2)}<br>
                        Mean(${opsArrayNames[1]}) = (${array2.join(' + ')}) / ${n} = ${means[1].toFixed(2)}
                    </div>
                `;
                
                // Highlight means
                opsHighlightMeans('correlation');
                break;
                
            case 1:
                // Step 2: Calculate standard deviations
                explanation.innerHTML = 'Step 2: Calculate standard deviations';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Calculate standard deviation for both arrays
                    </div>
                `;
                
                stdDevs = opsArrays.map((array, idx) => {
                    const variance = array.reduce((sum, val) => sum + Math.pow(val - means[idx], 2), 0) / (n - 1);
                    return Math.sqrt(variance);
                });
                
                calculationContainer.innerHTML += `
                    <div class="statistical-formula mt-3">
                        StdDev(${opsArrayNames[0]}) = √[Σ(xᵢ - mean)² / (n-1)] = ${stdDevs[0].toFixed(4)}<br>
                        StdDev(${opsArrayNames[1]}) = √[Σ(yᵢ - mean)² / (n-1)] = ${stdDevs[1].toFixed(4)}
                    </div>
                `;
                break;
                
            case 2:
                // Step 3: Calculate covariance
                explanation.innerHTML = 'Step 3: Calculate covariance';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Calculate covariance between arrays
                    </div>
                `;
                
                let sumProducts = 0;
                for (let i = 0; i < n; i++) {
                    sumProducts += (array1[i] - means[0]) * (array2[i] - means[1]);
                }
                covariance = sumProducts / (n - 1);
                
                calculationContainer.innerHTML += `
                    <div class="statistical-formula mt-3">
                        Covariance = Σ[(xᵢ - meanₓ)(yᵢ - meanᵧ)] / (n-1) = ${covariance.toFixed(4)}
                    </div>
                `;
                break;
                
            case 3:
                // Step 4: Calculate correlation coefficient
                explanation.innerHTML = 'Step 4: Calculate correlation coefficient';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> Correlation = Covariance / (StdDev₁ × StdDev₂)
                    </div>
                `;
                
                const correlation = covariance / (stdDevs[0] * stdDevs[1]);
                
                calculationContainer.innerHTML += `
                    <div class="statistical-formula mt-3">
                        Correlation = ${covariance.toFixed(4)} / (${stdDevs[0].toFixed(4)} × ${stdDevs[1].toFixed(4)})<br>
                        = ${covariance.toFixed(4)} / ${(stdDevs[0] * stdDevs[1]).toFixed(4)} = ${correlation.toFixed(4)}
                    </div>
                `;
                
                // Show final result
                resultContainer.style.display = 'block';
                resultValue.textContent = correlation.toFixed(4);
                
                // Color coding
                if (correlation > 0) {
                    resultValue.className = 'stats-value stats-positive';
                } else if (correlation < 0) {
                    resultValue.className = 'stats-value stats-negative';
                } else {
                    resultValue.className = 'stats-value stats-zero';
                }
                
                // Interpretation
                const arrayName1 = opsArrayNames[0];
                const arrayName2 = opsArrayNames[1];
                let interpretationText = '';
                
                if (correlation >= 0.8) {
                    interpretationText = `Correlation = ${correlation.toFixed(4)} → Very strong positive relationship<br>`;
                    interpretationText += `→ ${arrayName1} and ${arrayName2} are best friends — they move perfectly together!`;
                } else if (correlation >= 0.6) {
                    interpretationText = `Correlation = ${correlation.toFixed(4)} → Strong positive relationship<br>`;
                    interpretationText += `→ When ${arrayName1} changes, ${arrayName2} strongly follows the same direction`;
                } else if (correlation >= 0.3) {
                    interpretationText = `Correlation = ${correlation.toFixed(4)} → Moderate positive relationship<br>`;
                    interpretationText += `→ ${arrayName1} and ${arrayName2} tend to move together`;
                } else if (correlation > 0) {
                    interpretationText = `Correlation = ${correlation.toFixed(4)} → Weak positive relationship<br>`;
                    interpretationText += `→ ${arrayName1} and ${arrayName2} have a slight tendency to move together`;
                } else if (correlation === 0) {
                    interpretationText = `Correlation = ${correlation.toFixed(4)} → No relationship<br>`;
                    interpretationText += `→ No linear relationship between ${arrayName1} and ${arrayName2}`;
                } else if (correlation >= -0.3) {
                    interpretationText = `Correlation = ${correlation.toFixed(4)} → Weak negative relationship<br>`;
                    interpretationText += `→ ${arrayName1} and ${arrayName2} have a slight tendency to move opposite`;
                } else if (correlation >= -0.6) {
                    interpretationText = `Correlation = ${correlation.toFixed(4)} → Moderate negative relationship<br>`;
                    interpretationText += `→ When ${arrayName1} goes up, ${arrayName2} tends to go down`;
                } else if (correlation >= -0.8) {
                    interpretationText = `Correlation = ${correlation.toFixed(4)} → Strong negative relationship<br>`;
                    interpretationText += `→ ${arrayName1} and ${arrayName2} strongly move in opposite directions`;
                } else {
                    interpretationText = `Correlation = ${correlation.toFixed(4)} → Very strong negative relationship<br>`;
                    interpretationText += `→ Perfect opposites — when ${arrayName1} goes up, ${arrayName2} goes down consistently!`;
                }
                
                interpretation.innerHTML = interpretationText;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Correlation = <span class="${correlation > 0 ? 'stats-positive' : correlation < 0 ? 'stats-negative' : 'stats-zero'}">${correlation.toFixed(4)}</span><br>
                        ${interpretationText.replace(/<br>/g, ' - ')}
                    </div>
                `;
                
                continueButton.style.display = 'block';
                continueButton.addEventListener('click', opsReturnToOriginal);
                
                // Auto-return after 10 seconds
                setTimeout(() => {
                    opsReturnToOriginal();
                }, 10000);
                
                _oplog.success(`Correlation calculated: ${correlation.toFixed(4)} between ${arrayName1} and ${arrayName2}`);
                return;
        }
        
        step++;
        setTimeout(performStep, 3000);
    }
    
    performStep();
}

// Helper function to render arrays
function opsRenderArrayInContainer(array, containerId, arrayName) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    array.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value statistical-element" data-index="${index}">
                ${value}
            </div>
            <div class="element-index">${arrayName}[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}

// Highlight means in arrays
function opsHighlightMeans(operation) {
    const prefix = operation === 'covariance' ? 'opsCovariance' : 'opsCorrelation';
    
    opsArrays.forEach((array, arrayIndex) => {
        const mean = array.reduce((a, b) => a + b, 0) / array.length;
        const container = document.getElementById(`${prefix}Array${arrayIndex}`);
        const elements = container.querySelectorAll('.statistical-element');
        
        elements.forEach(element => {
            const value = parseFloat(element.textContent);
            if (Math.abs(value - mean) < 0.01) {
                element.classList.add('mean-highlight');
            }
        });
    });
}

// Highlight deviations
function opsHighlightDeviations() {
    opsArrays.forEach((array, arrayIndex) => {
        const container = document.getElementById(`opsCovarianceArray${arrayIndex}`);
        const elements = container.querySelectorAll('.statistical-element');
        
        elements.forEach((element) => {
            element.classList.add('deviation-highlight');
        });
    });
}

// Highlight products
function opsHighlightProducts() {
    const container1 = document.getElementById('opsCovarianceArray0');
    const container2 = document.getElementById('opsCovarianceArray1');
    const elements1 = container1.querySelectorAll('.statistical-element');
    const elements2 = container2.querySelectorAll('.statistical-element');
    
    elements1.forEach((element, index) => {
        element.classList.add('statistical-highlight');
        if (elements2[index]) {
            elements2[index].classList.add('statistical-highlight');
        }
    });
}

// Return to original array after statistical operations
function opsReturnToOriginal() {
    // Reset to original array
    myArray = [...opsOriginalArray];
    opsOriginalArray = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    opsIsRunning = false;
    opsCurrentOperation = null;
    opsArrays = [];
    opsArrayNames = [];
    
    // Clear input groups
    opsInputGroup.style.display = 'none';
    opsArrayCountInput.value = '2';
    opsArrayDetailsContainer.innerHTML = '';
    opsPerformBtn.style.display = 'none';
    
    _oplog.info('Statistical operation completed - returned to original array');
    _notify.success('Returned to original array after statistical operation');
}
// Find Mean Handler with Ops suffix
function handleFindMeanOps() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isStatisticalCalculationRunningOps) {
        _notify.warning('A statistical operation is already in progress');
        return;
    }
    
    // Check if array contains numbers
    let allNumbersOps = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseFloat(myArray[i]))) {
            allNumbersOps = false;
            break;
        }
    }
    
    if (!allNumbersOps) {
        _notify.danger('Mean calculation requires all array elements to be numbers');
        return;
    }
    
    isStatisticalCalculationRunningOps = true;
    
    // Store original array
    originalArrayForStatsOps = [...myArray];
    
    // Show mean calculation visualization
    showMeanCalculationOps();
}

// Find Median Handler with Ops suffix
function handleFindMedianOps() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isStatisticalCalculationRunningOps) {
        _notify.warning('A statistical operation is already in progress');
        return;
    }
    
    // Check if array contains numbers
    let allNumbersOps = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseFloat(myArray[i]))) {
            allNumbersOps = false;
            break;
        }
    }
    
    if (!allNumbersOps) {
        _notify.danger('Median calculation requires all array elements to be numbers');
        return;
    }
    
    isStatisticalCalculationRunningOps = true;
    
    // Store original array
    originalArrayForStatsOps = [...myArray];
    
    // Show median calculation visualization
    showMedianCalculationOps();
}

// Show Mean Calculation Visualization with Ops suffix
function showMeanCalculationOps() {
    const statsContainerOps = document.createElement('div');
    statsContainerOps.className = 'dual-operation-container';
    statsContainerOps.innerHTML = `
        <h5 class="text-center mb-3">Calculate Mean (Average)</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="statsArrayOps"></div>
        </div>
        
        <div class="stats-result-card-ops">
            <p class="mb-2"><strong>Mean Calculation Process:</strong> Sum of all elements divided by number of elements</p>
            <p class="mb-0" id="statsExplanationOps">Starting mean calculation...</p>
        </div>
        
        <div class="calculation-steps-ops mt-3" id="calculationStepsOps">
            <h6 class="text-center">Calculation Steps</h6>
            <div id="meanStepsOps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Mean (Average)</div>
            <div class="stats-value-ops" id="meanValueOps">Calculating...</div>
        </div>
        
        <div class="mt-3 text-center text-muted" id="autoReturnTimerOps">
            <small>Auto-returning to original array in <span id="countdownTimerOps">20</span> seconds</small>
        </div>
    `;
    
    const mainContainerOps = document.getElementById('arrayContainer');
    mainContainerOps.innerHTML = '';
    mainContainerOps.appendChild(statsContainerOps);
    
    renderArrayInContainer(originalArrayForStatsOps, 'statsArrayOps');
    
    performMeanCalculationOps();
}

// Perform Mean Calculation with Animation and Ops suffix
function performMeanCalculationOps() {
    const arrayContainerOps = document.getElementById('statsArrayOps');
    const explanationOps = document.getElementById('statsExplanationOps');
    const stepsContainerOps = document.getElementById('meanStepsOps');
    const meanValueOps = document.getElementById('meanValueOps');
    const countdownTimerOps = document.getElementById('countdownTimerOps');
    
    const arrOps = originalArrayForStatsOps.map(val => parseFloat(val));
    let sumOps = 0;
    let stepOps = 0;
    
    // Start countdown timer
    let timeLeftOps = 20;
    const countdownIntervalOps = setInterval(() => {
        timeLeftOps--;
        countdownTimerOps.textContent = timeLeftOps;
        
        if (timeLeftOps <= 0) {
            clearInterval(countdownIntervalOps);
            returnToOriginalAfterStatsOps();
        }
    }, 1000);
    
    function performMeanStepOps(i) {
        if (i >= arrOps.length) {
            // Calculation completed
            const meanOps = sumOps / arrOps.length;
            const meanRoundedOps = Math.round(meanOps * 100) / 100;
            
            explanationOps.innerHTML = `<strong>Mean Calculation Completed!</strong>`;
            
            stepsContainerOps.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${stepOps + 1}:</strong> Mean = Total Sum / Number of Elements = ${sumOps} / ${arrOps.length} = <strong>${meanRoundedOps}</strong>
                </div>
            `;
            
            meanValueOps.textContent = meanRoundedOps;
            meanValueOps.classList.add('highlight-ops');
            
            // Highlight all elements as they contributed to the mean
            const elementsOps = arrayContainerOps.querySelectorAll('.array-element');
            elementsOps.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('mean-element-ops');
                }, index * 200);
            });
            
            // Auto-return after 20 seconds (timer already running)
            return;
        }
        
        stepOps++;
        
        if (i === 0) {
            explanationOps.innerHTML = `Step ${stepOps}: Start with first element = ${arrOps[i]}`;
        } else {
            explanationOps.innerHTML = `Step ${stepOps}: Add element [${i}] = ${arrOps[i]} to running sum`;
        }
        
        // Highlight current element
        const elementsOps = arrayContainerOps.querySelectorAll('.array-element');
        const currentElementOps = elementsOps[i].querySelector('.element-value');
        currentElementOps.classList.add('statistical-highlight-ops');
        
        setTimeout(() => {
            // Add to sum
            const previousSumOps = sumOps;
            sumOps += arrOps[i];
            
            if (i === 0) {
                stepsContainerOps.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${stepOps}:</strong> Initialize sum = ${arrOps[i]}
                    </div>
                `;
            } else {
                stepsContainerOps.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${stepOps}:</strong> Sum = ${previousSumOps} + ${arrOps[i]} = <strong>${sumOps}</strong>
                    </div>
                `;
            }
            
            // Update mean value display with intermediate calculation
            const currentMeanOps = sumOps / (i + 1);
            const currentMeanRoundedOps = Math.round(currentMeanOps * 100) / 100;
            meanValueOps.textContent = `Calculating... (Current: ${currentMeanRoundedOps})`;
            
            // Remove highlight and mark as processed
            currentElementOps.classList.remove('statistical-highlight-ops');
            currentElementOps.classList.add('mean-element-ops');
            
            // Move to next element
            performMeanStepOps(i + 1);
        }, 1500);
    }
    
    // Start mean calculation
    performMeanStepOps(0);
}

// Show Median Calculation Visualization with Ops suffix
function showMedianCalculationOps() {
    const statsContainerOps = document.createElement('div');
    statsContainerOps.className = 'dual-operation-container';
    statsContainerOps.innerHTML = `
        <h5 class="text-center mb-3">Calculate Median</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="statsArrayOps"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Sorted Array (for Median)</div>
            <div class="transformed-array-container" id="sortedStatsArrayOps"></div>
        </div>
        
        <div class="stats-result-card-ops">
            <p class="mb-2"><strong>Median Calculation Process:</strong> Middle value of sorted array</p>
            <p class="mb-0" id="statsExplanationOps">Starting median calculation...</p>
        </div>
        
        <div class="calculation-steps-ops mt-3" id="calculationStepsOps">
            <h6 class="text-center">Calculation Steps</h6>
            <div id="medianStepsOps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Median</div>
            <div class="stats-value-ops" id="medianValueOps">Calculating...</div>
        </div>
        
        <div class="mt-3 text-center text-muted" id="autoReturnTimerOps">
            <small>Auto-returning to original array in <span id="countdownTimerOps">20</span> seconds</small>
        </div>
    `;
    
    const mainContainerOps = document.getElementById('arrayContainer');
    mainContainerOps.innerHTML = '';
    mainContainerOps.appendChild(statsContainerOps);
    
    renderArrayInContainer(originalArrayForStatsOps, 'statsArrayOps');
    renderArrayInContainer([...originalArrayForStatsOps], 'sortedStatsArrayOps');
    
    performMedianCalculationOps();
}

// Perform Median Calculation with Animation and Ops suffix
function performMedianCalculationOps() {
    const originalContainerOps = document.getElementById('statsArrayOps');
    const sortedContainerOps = document.getElementById('sortedStatsArrayOps');
    const explanationOps = document.getElementById('statsExplanationOps');
    const stepsContainerOps = document.getElementById('medianStepsOps');
    const medianValueOps = document.getElementById('medianValueOps');
    const countdownTimerOps = document.getElementById('countdownTimerOps');
    
    const arrOps = originalArrayForStatsOps.map(val => parseFloat(val));
    const sortedArrOps = [...arrOps].sort((a, b) => a - b);
    const nOps = sortedArrOps.length;
    let stepOps = 0;
    
    // Start countdown timer
    let timeLeftOps = 20;
    const countdownIntervalOps = setInterval(() => {
        timeLeftOps--;
        countdownTimerOps.textContent = timeLeftOps;
        
        if (timeLeftOps <= 0) {
            clearInterval(countdownIntervalOps);
            returnToOriginalAfterStatsOps();
        }
    }, 1000);
    
    function performMedianStepOps() {
        stepOps++;
        
        if (stepOps === 1) {
            // Step 1: Show original array
            explanationOps.innerHTML = `Step ${stepOps}: Original array needs to be sorted for median calculation`;
            stepsContainerOps.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${stepOps}:</strong> Original array: [${arrOps.join(', ')}]
                </div>
            `;
            
            // Highlight original array
            const originalElementsOps = originalContainerOps.querySelectorAll('.array-element');
            originalElementsOps.forEach(el => {
                el.querySelector('.element-value').classList.add('statistical-highlight-ops');
            });
            
            setTimeout(() => {
                performMedianStepOps();
            }, 2000);
            
        } else if (stepOps === 2) {
            // Step 2: Show sorted array
            explanationOps.innerHTML = `Step ${stepOps}: Array sorted in ascending order`;
            stepsContainerOps.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${stepOps}:</strong> Sorted array: [${sortedArrOps.join(', ')}]
                </div>
            `;
            
            // Update sorted array display
            renderArrayInContainer(sortedArrOps, 'sortedStatsArrayOps');
            
            // Highlight sorted array
            const sortedElementsOps = sortedContainerOps.querySelectorAll('.array-element');
            sortedElementsOps.forEach(el => {
                el.querySelector('.element-value').classList.add('statistical-highlight-ops');
            });
            
            setTimeout(() => {
                performMedianStepOps();
            }, 2000);
            
        } else if (stepOps === 3) {
            // Step 3: Calculate median based on array length
            explanationOps.innerHTML = `Step ${stepOps}: Calculate median (n = ${nOps} elements)`;
            
            let medianOps;
            let calculationOps;
            
            if (nOps % 2 === 1) {
                // Odd number of elements
                const midIndexOps = Math.floor(nOps / 2);
                medianOps = sortedArrOps[midIndexOps];
                calculationOps = `Median = element at position (n+1)/2 = element at index ${midIndexOps} = ${medianOps}`;
                
                stepsContainerOps.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${stepOps}:</strong> Odd number of elements (n = ${nOps})<br>
                        ${calculationOps}
                    </div>
                `;
                
                // Highlight the median element
                const sortedElementsOps = sortedContainerOps.querySelectorAll('.array-element');
                sortedElementsOps[midIndexOps].querySelector('.element-value').classList.add('median-element-ops');
                
            } else {
                // Even number of elements
                const midIndex1Ops = nOps / 2 - 1;
                const midIndex2Ops = nOps / 2;
                medianOps = (sortedArrOps[midIndex1Ops] + sortedArrOps[midIndex2Ops]) / 2;
                calculationOps = `Median = (element[${midIndex1Ops}] + element[${midIndex2Ops}]) / 2 = (${sortedArrOps[midIndex1Ops]} + ${sortedArrOps[midIndex2Ops]}) / 2 = ${medianOps}`;
                
                stepsContainerOps.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${stepOps}:</strong> Even number of elements (n = ${nOps})<br>
                        ${calculationOps}
                    </div>
                `;
                
                // Highlight the two middle elements
                const sortedElementsOps = sortedContainerOps.querySelectorAll('.array-element');
                sortedElementsOps[midIndex1Ops].querySelector('.element-value').classList.add('median-element-ops');
                sortedElementsOps[midIndex2Ops].querySelector('.element-value').classList.add('median-element-ops');
            }
            
            const medianRoundedOps = Math.round(medianOps * 100) / 100;
            medianValueOps.textContent = medianRoundedOps;
            medianValueOps.classList.add('highlight-ops');
            
            explanationOps.innerHTML = `<strong>Median Calculation Completed!</strong> ${calculationOps}`;
            
            // Auto-return after 20 seconds (timer already running)
            return;
        }
    }
    
    // Start median calculation
    performMedianStepOps();
}

// Return to Original after Statistical Operations with Ops suffix
function returnToOriginalAfterStatsOps() {
    // Reset to original array
    myArray = [...originalArrayForStatsOps];
    originalArrayForStatsOps = [];
    
    // Remove visualization and return to normal view
    const mainContainerOps = document.getElementById('arrayContainer');
    mainContainerOps.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isStatisticalCalculationRunningOps = false;
    
    _oplog.info('Statistical operation completed - returned to original array');
    _notify.success('Auto-returned to original array after statistical operation');
}
// Element-wise Operation Handler
function handleElementWiseOperationop(operation) {
    if (isElementWiseOperationRunningop) {
        _notify.warning('An element-wise operation is already in progress');
        return;
    }

    // Reset arrays based on operation type
    if (operation === 'max') {
        ElementmaxWiseFirstArrayop = [];
        ElementmaxWiseSecondArrayop = [];
        ElementmaxWiseFirstArraySizeop = 0;
        ElementmaxWiseSecondArraySizeop = 0;
    } else {
        ElementminWiseFirstArrayop = [];
        ElementminWiseSecondArrayop = [];
        ElementminWiseFirstArraySizeop = 0;
        ElementminWiseSecondArraySizeop = 0;
    }
    
    currentElementWiseOperationop = operation;
    
    // Show input group
    elementWiseGroupop.style.display = 'block';
    firstArraySizeElementWiseop.focus();
    
    // Hide perform button initially
    performElementWiseBtnop.style.display = 'none';
    
    // Update button text based on operation
    const operationName = operation === 'max' ? 'Maximum' : 'Minimum';
    performElementWiseBtnop.innerHTML = `<i class="fas fa-play me-2"></i>Perform Element-wise ${operationName}`;
    
    _oplog.info(`Started element-wise ${operationName} operation`);
}

// Confirm First Array Size for Element-wise
function handleConfirmFirstArraySizeElementWiseop() {
    const size = parseInt(firstArraySizeElementWiseop.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        firstArraySizeElementWiseop.focus();
        return;
    }
    
    // Store size based on current operation
    if (currentElementWiseOperationop === 'max') {
        ElementmaxWiseFirstArraySizeop = size;
        ElementmaxWiseFirstArrayop = [];
    } else {
        ElementminWiseFirstArraySizeop = size;
        ElementminWiseFirstArrayop = [];
    }
    
    // Create input fields for first array
    firstArrayInputsElementWiseop.innerHTML = '<label class="form-label">Enter elements for First Array:</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="number" class="form-control first-array-element-wiseop" 
                   placeholder="Enter number" data-index="${i}" step="any">
        `;
        firstArrayInputsElementWiseop.appendChild(inputGroup);
    }
    
    _notify.success(`First array size set to ${size}. Please enter ${size} numbers.`);
    _oplog.info(`First array size set to ${size} for element-wise operation`);
}

// Confirm Second Array Size for Element-wise
function handleConfirmSecondArraySizeElementWiseop() {
    const size = parseInt(secondArraySizeElementWiseop.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        secondArraySizeElementWiseop.focus();
        return;
    }
    
    // Check size consistency based on current operation
    let firstArraySize;
    if (currentElementWiseOperationop === 'max') {
        firstArraySize = ElementmaxWiseFirstArraySizeop;
    } else {
        firstArraySize = ElementminWiseFirstArraySizeop;
    }
    
    if (size !== firstArraySize) {
        _notify.danger(`Both arrays must have the same size. First array size is ${firstArraySize}`);
        return;
    }
    
    // Store size based on current operation
    if (currentElementWiseOperationop === 'max') {
        ElementmaxWiseSecondArraySizeop = size;
        ElementmaxWiseSecondArrayop = [];
    } else {
        ElementminWiseSecondArraySizeop = size;
        ElementminWiseSecondArrayop = [];
    }
    
    // Create input fields for second array
    secondArrayInputsElementWiseop.innerHTML = '<label class="form-label">Enter elements for Second Array:</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="number" class="form-control second-array-element-wiseop" 
                   placeholder="Enter number" data-index="${i}" step="any">
        `;
        secondArrayInputsElementWiseop.appendChild(inputGroup);
    }
    
    // Show perform button
    performElementWiseBtnop.style.display = 'block';
    
    _notify.success(`Second array size set to ${size}. Please enter ${size} numbers.`);
    _oplog.info(`Second array size set to ${size} for element-wise operation`);
}

// Perform Element-wise Operation
function handlePerformElementWiseop() {
    let currentFirstArray, currentSecondArray;
    
    // Get the correct arrays based on operation type
    if (currentElementWiseOperationop === 'max') {
        currentFirstArray = ElementmaxWiseFirstArrayop;
        currentSecondArray = ElementmaxWiseSecondArrayop;
    } else {
        currentFirstArray = ElementminWiseFirstArrayop;
        currentSecondArray = ElementminWiseSecondArrayop;
    }
    
    // Collect first array elements
    const firstArrayInputs = document.querySelectorAll('.first-array-element-wiseop');
    currentFirstArray.length = 0; // Clear array
    
    for (let i = 0; i < firstArrayInputs.length; i++) {
        const value = firstArrayInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all elements for first array. Missing element at position ${i}`);
            firstArrayInputs[i].focus();
            return;
        }
        if (isNaN(parseFloat(value))) {
            _notify.danger(`Please enter valid numbers only. Invalid value at position ${i}`);
            firstArrayInputs[i].focus();
            return;
        }
        currentFirstArray.push(parseFloat(value));
    }
    
    // Collect second array elements
    const secondArrayInputs = document.querySelectorAll('.second-array-element-wiseop');
    currentSecondArray.length = 0; // Clear array
    
    for (let i = 0; i < secondArrayInputs.length; i++) {
        const value = secondArrayInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all elements for second array. Missing element at position ${i}`);
            secondArrayInputs[i].focus();
            return;
        }
        if (isNaN(parseFloat(value))) {
            _notify.danger(`Please enter valid numbers only. Invalid value at position ${i}`);
            secondArrayInputs[i].focus();
            return;
        }
        currentSecondArray.push(parseFloat(value));
    }
    
    // Store original array
    originalArrayBeforeElementWiseop = [...myArray];
    
    // Hide input group
    elementWiseGroupop.style.display = 'none';
    
    // Start element-wise visualization
    showElementWiseVisualizationop();
}

// Cancel Element-wise Operation
function handleCancelElementWiseop() {
    elementWiseGroupop.style.display = 'none';
    firstArraySizeElementWiseop.value = '';
    secondArraySizeElementWiseop.value = '';
    firstArrayInputsElementWiseop.innerHTML = '';
    secondArrayInputsElementWiseop.innerHTML = '';
    performElementWiseBtnop.style.display = 'none';
    
    // Clear all arrays
    ElementmaxWiseFirstArrayop = [];
    ElementmaxWiseSecondArrayop = [];
    ElementminWiseFirstArrayop = [];
    ElementminWiseSecondArrayop = [];
    ElementmaxWiseFirstArraySizeop = 0;
    ElementmaxWiseSecondArraySizeop = 0;
    ElementminWiseFirstArraySizeop = 0;
    ElementminWiseSecondArraySizeop = 0;
    currentElementWiseOperationop = null;
    
    _oplog.info('Cancelled element-wise operation');
    _notify.info('Element-wise operation cancelled');
}

// Show Element-wise Visualization
function showElementWiseVisualizationop() {
    isElementWiseOperationRunningop = true;
    
    const operationName = currentElementWiseOperationop === 'max' ? 'Maximum' : 'Minimum';
    
    // Get the correct arrays based on operation type
    let currentFirstArray, currentSecondArray;
    if (currentElementWiseOperationop === 'max') {
        currentFirstArray = ElementmaxWiseFirstArrayop;
        currentSecondArray = ElementmaxWiseSecondArrayop;
    } else {
        currentFirstArray = ElementminWiseFirstArrayop;
        currentSecondArray = ElementminWiseSecondArrayop;
    }
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Element-wise ${operationName} of Two Arrays</h5>
        
        <div class="array-group">
            <div class="array-label">First Array</div>
            <div class="original-array-container" id="firstArrayElementWiseop"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Second Array</div>
            <div class="original-array-container" id="secondArrayElementWiseop"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Element-wise ${operationName} Result</div>
            <div class="transformed-array-container" id="resultArrayElementWiseop"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Element-wise ${operationName}:</strong> Comparing corresponding elements and taking the ${currentElementWiseOperationop === 'max' ? 'larger' : 'smaller'} value</p>
            <p class="mb-0" id="elementWiseExplanationop">Starting element-wise ${operationName.toLowerCase()} operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="elementWiseStepsContainerop">
            <h6 class="text-center">Element-wise ${operationName} Steps</h6>
            <div class="steps-container" id="elementWiseStepsop"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterElementWiseop" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display the input arrays
    renderArrayInContainer(currentFirstArray, 'firstArrayElementWiseop');
    renderArrayInContainer(currentSecondArray, 'secondArrayElementWiseop');
    renderArrayInContainer([], 'resultArrayElementWiseop');
    
    // Start element-wise animation
    performElementWiseAnimationop(currentFirstArray, currentSecondArray);
}

// Perform Element-wise Animation
function performElementWiseAnimationop(firstArray, secondArray) {
    const firstContainer = document.getElementById('firstArrayElementWiseop');
    const secondContainer = document.getElementById('secondArrayElementWiseop');
    const resultContainer = document.getElementById('resultArrayElementWiseop');
    const explanation = document.getElementById('elementWiseExplanationop');
    const stepsContainer = document.getElementById('elementWiseStepsop');
    const continueButton = document.getElementById('continueAfterElementWiseop');
    
    const operationName = currentElementWiseOperationop === 'max' ? 'Maximum' : 'Minimum';
    let resultArray = [];
    let currentIndex = 0;
    
    function performElementWiseStepop() {
        if (currentIndex >= firstArray.length) {
            // Operation completed
            explanation.innerHTML = `<strong>Element-wise ${operationName} Completed!</strong> All elements processed.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Element-wise ${operationName.toLowerCase()} operation completed. Result array: [${resultArray.join(', ')}]
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return to original after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterElementWiseop();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterElementWiseop);
            
            return;
        }
        
        const val1 = firstArray[currentIndex];
        const val2 = secondArray[currentIndex];
        
        // Update explanation
        explanation.innerHTML = `Comparing elements at index ${currentIndex}: ${val1} vs ${val2}`;
        
        // Highlight elements being compared
        const firstElements = firstContainer.querySelectorAll('.array-element');
        const secondElements = secondContainer.querySelectorAll('.array-element');
        
        firstElements[currentIndex].querySelector('.element-value').classList.add('element-wise-comparison');
        secondElements[currentIndex].querySelector('.element-value').classList.add('element-wise-comparison');
        
        // Determine result
        let resultValue;
        let sourceArray;
        
        if (currentElementWiseOperationop === 'max') {
            resultValue = Math.max(val1, val2);
            sourceArray = val1 >= val2 ? 'first' : 'second';
        } else {
            resultValue = Math.min(val1, val2);
            sourceArray = val1 <= val2 ? 'first' : 'second';
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> Compare [${currentIndex}]: ${val1} vs ${val2} - 
                ${operationName} = ${resultValue} (from ${sourceArray} array)
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Highlight the source element
            if (sourceArray === 'first') {
                firstElements[currentIndex].querySelector('.element-value').classList.add('element-wise-source');
            } else {
                secondElements[currentIndex].querySelector('.element-value').classList.add('element-wise-source');
            }
            
            setTimeout(() => {
                // Add result to result array
                resultArray.push(resultValue);
                
                // Update result array display
                renderArrayInContainer(resultArray, 'resultArrayElementWiseop');
                
                // Highlight the result element
                const resultElements = resultContainer.querySelectorAll('.array-element');
                const resultElement = resultElements[currentIndex].querySelector('.element-value');
                resultElement.classList.add(currentElementWiseOperationop === 'max' ? 'element-wise-max-element' : 'element-wise-min-element');
                
                // Remove comparison highlights
                firstElements[currentIndex].querySelector('.element-value').classList.remove('element-wise-comparison', 'element-wise-source');
                secondElements[currentIndex].querySelector('.element-value').classList.remove('element-wise-comparison', 'element-wise-source');
                
                // Move to next index
                currentIndex++;
                performElementWiseStepop();
            }, 1000);
        }, 1500);
    }
    
    // Start element-wise process
    performElementWiseStepop();
}

// Return to Original after Element-wise Operation
function returnToOriginalAfterElementWiseop() {
    // Reset to original array
    myArray = [...originalArrayBeforeElementWiseop];
    originalArrayBeforeElementWiseop = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isElementWiseOperationRunningop = false;
    
    // Clear all element-wise related data
    ElementmaxWiseFirstArrayop = [];
    ElementmaxWiseSecondArrayop = [];
    ElementminWiseFirstArrayop = [];
    ElementminWiseSecondArrayop = [];
    ElementmaxWiseFirstArraySizeop = 0;
    ElementmaxWiseSecondArraySizeop = 0;
    ElementminWiseFirstArraySizeop = 0;
    ElementminWiseSecondArraySizeop = 0;
    currentElementWiseOperationop = null;
    
    // Reset input groups
    elementWiseGroupop.style.display = 'none';
    firstArraySizeElementWiseop.value = '';
    secondArraySizeElementWiseop.value = '';
    firstArrayInputsElementWiseop.innerHTML = '';
    secondArrayInputsElementWiseop.innerHTML = '';
    performElementWiseBtnop.style.display = 'none';
    
    const operationName = currentElementWiseOperationop === 'max' ? 'maximum' : 'minimum';
    _oplog.info(`Element-wise ${operationName} operation completed - returned to original array`);
    _notify.success('Returned to original array after element-wise operation');
}
// NEW: Handle Logical Operation
function handleLogicalOperation(operation) {
    if (isLogicalOperationRunning) {
        _notify.warning('A logical operation is already in progress');
        return;
    }

    logicalOperationType = operation;
    logicalArrays = [];
    logicalArraysCount = 0;
    logicalArraysSizes = [];

    // Show input group
    logicalOperationsGroup.style.display = 'block';
    logicalArraysCountInput.focus();

    // Hide perform button initially
    performLogicalOperationBtn.style.display = 'none';

    _oplog.info(`Started element-wise logical ${operation} operation`);
    _notify.info(`Please configure arrays for logical ${operation} operation`);
}

// NEW: Confirm Arrays Count Handler
function handleConfirmArraysCount() {
    const count = parseInt(logicalArraysCountInput.value);

    if (isNaN(count) || count < 2 || count > 5) {
        _notify.danger('Please enter a valid number of arrays between 2 and 5');
        logicalArraysCountInput.focus();
        return;
    }

    logicalArraysCount = count;

    // Create size input fields for each array
    arraysSizeInputs.innerHTML = '<label class="form-label">Enter sizes for each array:</label>';
    for (let i = 0; i < count; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Array ${i + 1} Size</span>
            <input type="number" class="form-control logical-array-size" 
                   placeholder="Enter size" data-array="${i}" min="1" max="20">
        `;
        arraysSizeInputs.appendChild(inputGroup);
    }

    // Add event listeners for size inputs
    const sizeInputs = arraysSizeInputs.querySelectorAll('.logical-array-size');
    sizeInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('logical-array-size')) {
                    nextInput.focus();
                } else {
                    // All sizes entered, proceed to elements
                    handleConfirmArraysSizes();
                }
            }
        });
    });

    _notify.success(`Configured ${count} arrays. Please enter sizes for each array.`);
}

// NEW: Handle Confirm Arrays Sizes
function handleConfirmArraysSizes() {
    const sizeInputs = arraysSizeInputs.querySelectorAll('.logical-array-size');
    logicalArraysSizes = [];

    // Collect sizes
    for (let i = 0; i < sizeInputs.length; i++) {
        const size = parseInt(sizeInputs[i].value);
        if (isNaN(size) || size < 1 || size > 20) {
            _notify.danger(`Please enter a valid size for Array ${i + 1} (1-20)`);
            sizeInputs[i].focus();
            return;
        }
        logicalArraysSizes.push(size);
    }

    // Create element input fields
    arraysElementsInputs.innerHTML = '<label class="form-label">Enter elements for each array (0 or 1 for logical operations):</label>';
    
    for (let i = 0; i < logicalArraysCount; i++) {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3';
        arrayGroup.innerHTML = `<h6>Array ${i + 1} (Size: ${logicalArraysSizes[i]}):</h6>`;
        
        for (let j = 0; j < logicalArraysSizes[i]; j++) {
            const inputGroup = document.createElement('div');
            inputGroup.className = 'input-group mb-2';
            inputGroup.innerHTML = `
                <span class="input-group-text">Element ${j}</span>
                <input type="number" class="form-control logical-array-element" 
                       placeholder="Enter 0 or 1" data-array="${i}" data-index="${j}" min="0" max="1">
            `;
            arrayGroup.appendChild(inputGroup);
        }
        arraysElementsInputs.appendChild(arrayGroup);
    }

    // Add event listeners for element inputs
    const elementInputs = arraysElementsInputs.querySelectorAll('.logical-array-element');
    elementInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('logical-array-element')) {
                    nextInput.focus();
                }
            }
        });
    });

    // Show perform button
    performLogicalOperationBtn.style.display = 'block';
    performLogicalOperationBtn.innerHTML = `<i class="fas fa-play me-2"></i>Perform Logical ${logicalOperationType}`;

    _notify.success(`Sizes confirmed. Please enter elements (0 or 1) for each array.`);
}

// NEW: Perform Logical Operation Handler
function handlePerformLogicalOperation() {
    logicalArrays = [];

    // Collect elements for each array
    for (let i = 0; i < logicalArraysCount; i++) {
        const arrayElements = [];
        const elements = arraysElementsInputs.querySelectorAll(`.logical-array-element[data-array="${i}"]`);
        
        for (let j = 0; j < elements.length; j++) {
            const value = elements[j].value.trim();
            if (value === '') {
                _notify.danger(`Please enter all elements for Array ${i + 1}. Missing element at position ${j}`);
                elements[j].focus();
                return;
            }
            if (value !== '0' && value !== '1') {
                _notify.show(`Please enter only 0 or 1 for logical operations. Invalid value at Array ${i + 1}, position ${j}`, 'danger');
                elements[j].focus();
                return;
            }
            arrayElements.push(parseInt(value));
        }
        logicalArrays.push(arrayElements);
    }

    // Check if all arrays have the same size
    const firstSize = logicalArrays[0].length;
    for (let i = 1; i < logicalArrays.length; i++) {
        if (logicalArrays[i].length !== firstSize) {
            _notify.danger('All arrays must have the same size for element-wise operations');
            return;
        }
    }

    // Store original array
    originalArrayForLogical = [...myArray];

    // Hide input group
    logicalOperationsGroup.style.display = 'none';

    // Start logical operation visualization
    showLogicalOperationVisualization();
}

// NEW: Cancel Logical Operation Handler
function handleCancelLogicalOperation() {
    logicalOperationsGroup.style.display = 'none';
    logicalArraysCountInput.value = '';
    arraysSizeInputs.innerHTML = '';
    arraysElementsInputs.innerHTML = '';
    performLogicalOperationBtn.style.display = 'none';

    logicalArrays = [];
    logicalOperationType = '';
    logicalArraysCount = 0;
    logicalArraysSizes = [];

    _oplog.info('Cancelled logical operation');
    _notify.info('Logical operation cancelled');
}

// NEW: Show Logical Operation Visualization
function showLogicalOperationVisualization() {
    isLogicalOperationRunning = true;

    const container = document.createElement('div');
    container.className = 'logical-operation-container';
    container.innerHTML = `
        <h5 class="text-center mb-3">Element-wise Logical ${logicalOperationType} Operation</h5>
        
        <div id="logicalArraysDisplay" class="mb-4"></div>
        
        <div class="operation-arrow text-center mb-3">
            <i class="fas fa-arrow-down fa-2x"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Result Array (Logical ${logicalOperationType})</div>
            <div class="transformed-array-container" id="logicalResultArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Logical ${logicalOperationType} Operation:</strong> Performing element-wise ${logicalOperationType.toLowerCase()} operation</p>
            <p class="mb-0" id="logicalExplanation">Starting logical operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="logicalStepsContainer">
            <h6 class="text-center">Logical Operation Steps</h6>
            <div class="steps-container" id="logicalSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterLogical" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;

    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);

    // Display input arrays
    displayLogicalArrays();

    // Start logical operation animation
    performLogicalOperationAnimation();
}

// NEW: Display Logical Arrays
function displayLogicalArrays() {
    const arraysDisplay = document.getElementById('logicalArraysDisplay');
    arraysDisplay.innerHTML = '';

    logicalArrays.forEach((array, index) => {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'array-group mb-3';
        arrayGroup.innerHTML = `
            <div class="array-label">Input Array ${index + 1}</div>
            <div class="original-array-container" id="logicalArray${index}"></div>
        `;
        arraysDisplay.appendChild(arrayGroup);
        renderArrayInContainer(array.map(val => val.toString()), `logicalArray${index}`);
    });
}

// NEW: Perform Logical Operation Animation
function performLogicalOperationAnimation() {
    const explanation = document.getElementById('logicalExplanation');
    const stepsContainer = document.getElementById('logicalSteps');
    const continueButton = document.getElementById('continueAfterLogical');

    const arraySize = logicalArrays[0].length;
    let resultArray = [];
    let currentIndex = 0;

    function performLogicalStep() {
        if (currentIndex >= arraySize) {
            // Operation completed
            explanation.innerHTML = `<strong>Logical ${logicalOperationType} Operation Completed!</strong>`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Logical ${logicalOperationType} operation completed. Result: [${resultArray.join(', ')}]
                </div>
            `;

            // Highlight the result array
            const resultElements = document.querySelectorAll('#logicalResultArray .array-element');
            resultElements.forEach((el, index) => {
                setTimeout(() => {
                    const valueDiv = el.querySelector('.element-value');
                    valueDiv.classList.add('logical-operation-result');
                }, index * 200);
            });

            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterLogical();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterLogical);
            
            return;
        }

        // Show current step
        explanation.innerHTML = `Processing element at index ${currentIndex}`;

        // Highlight current elements in all arrays
        for (let i = 0; i < logicalArraysCount; i++) {
            const arrayContainer = document.getElementById(`logicalArray${i}`);
            const elements = arrayContainer.querySelectorAll('.array-element');
            if (elements[currentIndex]) {
                const valueDiv = elements[currentIndex].querySelector('.element-value');
                valueDiv.classList.add('logical-operation-current');
                
                // Color based on value
                if (logicalArrays[i][currentIndex] === 1) {
                    valueDiv.classList.add('logical-true');
                } else {
                    valueDiv.classList.add('logical-false');
                }
            }
        }

        // Perform logical operation
        let result;
        if (logicalOperationType === 'AND') {
            result = logicalArrays.reduce((acc, array) => acc && array[currentIndex], 1);
        } else { // OR
            result = logicalArrays.reduce((acc, array) => acc || array[currentIndex], 0);
        }

        resultArray.push(result);

        // Update result array display
        renderArrayInContainer(resultArray.map(val => val.toString()), 'logicalResultArray');

        // Add step explanation
        const currentValues = logicalArrays.map(array => array[currentIndex]);
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> 
                Values: [${currentValues.join(', ')}] → 
                ${logicalOperationType} = ${result}
                (${currentValues.join(` ${logicalOperationType.toLowerCase()} `)} = ${result})
            </div>
        `;

        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;

        setTimeout(() => {
            // Remove highlights
            for (let i = 0; i < logicalArraysCount; i++) {
                const arrayContainer = document.getElementById(`logicalArray${i}`);
                const elements = arrayContainer.querySelectorAll('.array-element');
                if (elements[currentIndex]) {
                    const valueDiv = elements[currentIndex].querySelector('.element-value');
                    valueDiv.classList.remove('logical-operation-current', 'logical-true', 'logical-false');
                }
            }

            // Highlight result
            const resultContainer = document.getElementById('logicalResultArray');
            const resultElements = resultContainer.querySelectorAll('.array-element');
            if (resultElements[currentIndex]) {
                const resultValueDiv = resultElements[currentIndex].querySelector('.element-value');
                if (result === 1) {
                    resultValueDiv.classList.add('logical-true');
                } else {
                    resultValueDiv.classList.add('logical-false');
                }
            }

            currentIndex++;
            performLogicalStep();
        }, 2000);
    }

    // Start logical operation process
    performLogicalStep();
}

// NEW: Return to Original after Logical Operation
function returnToOriginalAfterLogical() {
    // Reset to original array
    myArray = [...originalArrayForLogical];
    originalArrayForLogical = [];

    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();

    // Reset state
    isLogicalOperationRunning = false;

    // Clear all logical operation data
    logicalArrays = [];
    logicalOperationType = '';
    logicalArraysCount = 0;
    logicalArraysSizes = [];

    // Reset input groups
    logicalOperationsGroup.style.display = 'none';
    logicalArraysCountInput.value = '';
    arraysSizeInputs.innerHTML = '';
    arraysElementsInputs.innerHTML = '';
    performLogicalOperationBtn.style.display = 'none';

    _oplog.info(`Logical ${logicalOperationType} operation completed - returned to original array`);
    _notify.success(`Returned to original array after logical ${logicalOperationType} operation`);
}
// NEW: Calculate Standard Deviation Handler
function handleCalculateStdDev() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isStatsCalcRunning) {
        _notify.warning('A statistical operation is already in progress');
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
    
    isStatsCalcRunning = true;
    
    // Store original array
    statsOriginalArray = [...myArray];
    
    // Show standard deviation visualization
    showStandardDeviationVisualization();
}

// NEW: Calculate Variance Handler
function handleCalculateVariance() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isStatsCalcRunning) {
        _notify.warning('A statistical operation is already in progress');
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
    
    isStatsCalcRunning = true;
    
    // Store original array
    statsOriginalArray = [...myArray];
    
    // Show variance visualization
    showVarianceVisualization();
}

// NEW: Show Standard Deviation Visualization
function showStandardDeviationVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Standard Deviation Calculation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalStatsArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Statistical Calculation Process</div>
            <div class="transformed-array-container" id="transformedStatsArray"></div>
        </div>
        
        <div class="statistical-results">
            <p class="mb-2"><strong>Standard Deviation Formula:</strong></p>
            <div class="statistical-formula">
                σ = √[ Σ(xᵢ - μ)² / N ]
            </div>
            <p class="mb-0" id="statsExplanation">Starting standard deviation calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="statsStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="statsSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Standard Deviation (σ)</div>
            <div class="stats-value" id="stdDevValue">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterStats" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(statsOriginalArray, 'originalStatsArray');
    renderArrayInContainer([...statsOriginalArray], 'transformedStatsArray');
    
    performStandardDeviationCalculation();
}

// NEW: Show Variance Visualization
function showVarianceVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Variance Calculation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalStatsArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Statistical Calculation Process</div>
            <div class="transformed-array-container" id="transformedStatsArray"></div>
        </div>
        
        <div class="statistical-results">
            <p class="mb-2"><strong>Variance Formula:</strong></p>
            <div class="statistical-formula">
                σ² = Σ(xᵢ - μ)² / N
            </div>
            <p class="mb-0" id="statsExplanation">Starting variance calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="statsStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="statsSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Variance (σ²)</div>
            <div class="stats-value" id="varianceValue">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterStats" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(statsOriginalArray, 'originalStatsArray');
    renderArrayInContainer([...statsOriginalArray], 'transformedStatsArray');
    
    performVarianceCalculation();
}

// NEW: Perform Standard Deviation Calculation with Animation
function performStandardDeviationCalculation() {
    const originalContainer = document.getElementById('originalStatsArray');
    const transformedContainer = document.getElementById('transformedStatsArray');
    const explanation = document.getElementById('statsExplanation');
    const stepsContainer = document.getElementById('statsSteps');
    const stdDevValue = document.getElementById('stdDevValue');
    const continueButton = document.getElementById('continueAfterStats');
    
    const arr = statsOriginalArray.map(val => parseFloat(val));
    const n = arr.length;
    let step = 0;
    let mean = 0;
    let sumSquaredDeviations = 0;
    let variance = 0;
    let stdDev = 0;
    
    function performCalculationStep() {
        switch (step) {
            case 0:
                // Step 1: Calculate mean
                explanation.innerHTML = "Step 1: Calculate the mean (average) of all elements";
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Calculate mean = (Σxᵢ) / N
                    </div>
                `;
                
                // Highlight all elements for mean calculation
                const originalElements = originalContainer.querySelectorAll('.array-element');
                originalElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.querySelector('.element-value').classList.add('statistical-mean');
                    }, index * 200);
                });
                
                setTimeout(() => {
                    // Calculate mean
                    mean = arr.reduce((sum, val) => sum + val, 0) / n;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Mean Calculation:</strong> (${arr.join(' + ')}) / ${n} = ${mean.toFixed(2)}
                        </div>
                    `;
                    step++;
                    performCalculationStep();
                }, n * 200 + 500);
                break;
                
            case 1:
                // Step 2: Calculate squared deviations
                explanation.innerHTML = "Step 2: Calculate squared deviations from mean for each element";
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Calculate (xᵢ - μ)² for each element
                    </div>
                `;
                
                let currentIndex = 0;
                
                function processDeviation(index) {
                    if (index >= n) {
                        step++;
                        performCalculationStep();
                        return;
                    }
                    
                    explanation.innerHTML = `Step 2: Calculating deviation for element [${index}] = ${arr[index]}`;
                    
                    const elements = transformedContainer.querySelectorAll('.array-element');
                    const currentElement = elements[index].querySelector('.element-value');
                    currentElement.classList.add('statistical-deviation');
                    
                    setTimeout(() => {
                        const deviation = arr[index] - mean;
                        const squaredDeviation = deviation * deviation;
                        sumSquaredDeviations += squaredDeviation;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Element ${index}:</strong> (${arr[index]} - ${mean.toFixed(2)})² = ${squaredDeviation.toFixed(2)}
                            </div>
                        `;
                        
                        currentElement.classList.remove('statistical-deviation');
                        currentElement.classList.add('statistical-variance');
                        
                        processDeviation(index + 1);
                    }, 1000);
                }
                
                processDeviation(0);
                break;
                
            case 2:
                // Step 3: Calculate variance
                explanation.innerHTML = "Step 3: Calculate variance = Σ(xᵢ - μ)² / N";
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Variance = ${sumSquaredDeviations.toFixed(2)} / ${n}
                    </div>
                `;
                
                setTimeout(() => {
                    variance = sumSquaredDeviations / n;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Variance:</strong> ${variance.toFixed(2)}
                        </div>
                    `;
                    step++;
                    performCalculationStep();
                }, 1500);
                break;
                
            case 3:
                // Step 4: Calculate standard deviation
                explanation.innerHTML = "Step 4: Calculate standard deviation = √variance";
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> Standard Deviation = √${variance.toFixed(2)}
                    </div>
                `;
                
                setTimeout(() => {
                    stdDev = Math.sqrt(variance);
                    stdDevValue.textContent = stdDev.toFixed(4);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Standard Deviation:</strong> ${stdDev.toFixed(4)}
                        </div>
                    `;
                    
                    // Highlight final result
                    const elements = transformedContainer.querySelectorAll('.array-element');
                    elements.forEach(el => {
                        el.querySelector('.element-value').classList.add('statistical-stddev');
                    });
                    
                    explanation.innerHTML = `<strong>Calculation Complete!</strong> Standard Deviation = ${stdDev.toFixed(4)}`;
                    
                    continueButton.style.display = 'block';
                    
                    // Auto-return after 5 seconds
                    setTimeout(() => {
                        returnToOriginalAfterStats();
                    }, 5000);
                    
                    continueButton.addEventListener('click', returnToOriginalAfterStats);
                }, 1500);
                break;
        }
    }
    
    // Start calculation process
    performCalculationStep();
}

// NEW: Perform Variance Calculation with Animation
function performVarianceCalculation() {
    const originalContainer = document.getElementById('originalStatsArray');
    const transformedContainer = document.getElementById('transformedStatsArray');
    const explanation = document.getElementById('statsExplanation');
    const stepsContainer = document.getElementById('statsSteps');
    const varianceValue = document.getElementById('varianceValue');
    const continueButton = document.getElementById('continueAfterStats');
    
    const arr = statsOriginalArray.map(val => parseFloat(val));
    const n = arr.length;
    let step = 0;
    let mean = 0;
    let sumSquaredDeviations = 0;
    let variance = 0;
    
    function performCalculationStep() {
        switch (step) {
            case 0:
                // Step 1: Calculate mean
                explanation.innerHTML = "Step 1: Calculate the mean (average) of all elements";
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Calculate mean = (Σxᵢ) / N
                    </div>
                `;
                
                // Highlight all elements for mean calculation
                const originalElements = originalContainer.querySelectorAll('.array-element');
                originalElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.querySelector('.element-value').classList.add('statistical-mean');
                    }, index * 200);
                });
                
                setTimeout(() => {
                    // Calculate mean
                    mean = arr.reduce((sum, val) => sum + val, 0) / n;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Mean Calculation:</strong> (${arr.join(' + ')}) / ${n} = ${mean.toFixed(2)}
                        </div>
                    `;
                    step++;
                    performCalculationStep();
                }, n * 200 + 500);
                break;
                
            case 1:
                // Step 2: Calculate squared deviations
                explanation.innerHTML = "Step 2: Calculate squared deviations from mean for each element";
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Calculate (xᵢ - μ)² for each element
                    </div>
                `;
                
                let currentIndex = 0;
                
                function processDeviation(index) {
                    if (index >= n) {
                        step++;
                        performCalculationStep();
                        return;
                    }
                    
                    explanation.innerHTML = `Step 2: Calculating deviation for element [${index}] = ${arr[index]}`;
                    
                    const elements = transformedContainer.querySelectorAll('.array-element');
                    const currentElement = elements[index].querySelector('.element-value');
                    currentElement.classList.add('statistical-deviation');
                    
                    setTimeout(() => {
                        const deviation = arr[index] - mean;
                        const squaredDeviation = deviation * deviation;
                        sumSquaredDeviations += squaredDeviation;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Element ${index}:</strong> (${arr[index]} - ${mean.toFixed(2)})² = ${squaredDeviation.toFixed(2)}
                            </div>
                        `;
                        
                        currentElement.classList.remove('statistical-deviation');
                        currentElement.classList.add('statistical-variance');
                        
                        processDeviation(index + 1);
                    }, 1000);
                }
                
                processDeviation(0);
                break;
                
            case 2:
                // Step 3: Calculate variance
                explanation.innerHTML = "Step 3: Calculate variance = Σ(xᵢ - μ)² / N";
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Variance = ${sumSquaredDeviations.toFixed(2)} / ${n}
                    </div>
                `;
                
                setTimeout(() => {
                    variance = sumSquaredDeviations / n;
                    varianceValue.textContent = variance.toFixed(4);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Variance:</strong> ${variance.toFixed(4)}
                        </div>
                    `;
                    
                    // Highlight final result
                    const elements = transformedContainer.querySelectorAll('.array-element');
                    elements.forEach(el => {
                        el.querySelector('.element-value').classList.add('statistical-variance');
                    });
                    
                    explanation.innerHTML = `<strong>Calculation Complete!</strong> Variance = ${variance.toFixed(4)}`;
                    
                    continueButton.style.display = 'block';
                    
                    // Auto-return after 5 seconds
                    setTimeout(() => {
                        returnToOriginalAfterStats();
                    }, 5000);
                    
                    continueButton.addEventListener('click', returnToOriginalAfterStats);
                }, 1500);
                break;
        }
    }
    
    // Start calculation process
    performCalculationStep();
}

// NEW: Return to Original after Statistical Operations
function returnToOriginalAfterStats() {
    // Reset to original array
    myArray = [...statsOriginalArray];
    statsOriginalArray = []; // Clear the stored array
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isStatsCalcRunning = false;
    
    _oplog.info('Statistical calculation completed - returned to original array');
    _notify.success('Returned to original array after statistical calculation');
}
// NEW: Scalar Operations Handler
function handleScalarOperation(operation) {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isScalarOperationRunning) {
        _notify.warning('A scalar operation is already in progress');
        return;
    }
    
    // Get the scalar value based on the operation
    let scalarInput;
    switch(operation) {
        case 'add': scalarInput = scalarValue; break;
        case 'subtract': scalarInput = scalarValueSubtract; break;
        case 'multiply': scalarInput = scalarValueMultiply; break;
        case 'divide': scalarInput = scalarValueDivide; break;
    }
    
    const scalar = parseFloat(scalarInput.value);
    
    if (isNaN(scalar)) {
        _notify.danger('Please enter a valid scalar value');
        scalarInput.focus();
        return;
    }
    
    if (operation === 'divide' && scalar === 0) {
        _notify.danger('Cannot divide by zero');
        scalarInput.focus();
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
        _notify.danger('Scalar operations require all array elements to be numbers');
        return;
    }
    
    isScalarOperationRunning = true;
    
    // Store original array
    originalArrayForScalar = [...myArray];
    
    // Perform scalar operation visualization
    performScalarOperationVisualization(operation, scalar);
}
// NEW: Perform Scalar Operation Visualization
function performScalarOperationVisualization(operation, scalar) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    
    const operationNames = {
        'add': 'Add',
        'subtract': 'Subtract', 
        'multiply': 'Multiply',
        'divide': 'Divide'
    };
    
    const operationSymbols = {
        'add': '+',
        'subtract': '-',
        'multiply': '×',
        'divide': '÷'
    };
    
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Scalar Operation: ${operationNames[operation]} ${scalar}</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalScalarArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After ${operationNames[operation]} ${operationSymbols[operation]} ${scalar}</div>
            <div class="transformed-array-container" id="transformedScalarArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Scalar Operation:</strong> Applying ${operation} ${scalar} to every element</p>
            <p class="mb-0" id="scalarExplanation">Starting scalar operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="scalarStepsContainer">
            <h6 class="text-center">Scalar Operation Steps</h6>
            <div class="steps-container" id="scalarSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterScalar" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForScalar, 'originalScalarArray');
    renderArrayInContainer([...originalArrayForScalar], 'transformedScalarArray');
    
    performScalarOperationAnimation(operation, scalar);
}

// NEW: Perform Scalar Operation Animation
function performScalarOperationAnimation(operation, scalar) {
    const originalContainer = document.getElementById('originalScalarArray');
    const transformedContainer = document.getElementById('transformedScalarArray');
    const explanation = document.getElementById('scalarExplanation');
    const stepsContainer = document.getElementById('scalarSteps');
    const continueButton = document.getElementById('continueAfterScalar');
    
    const originalArray = [...originalArrayForScalar];
    let transformedArray = [...originalArray];
    let currentIndex = 0;
    
    function performScalarStep() {
        if (currentIndex >= originalArray.length) {
            // Operation completed
            explanation.innerHTML = `<strong>Scalar Operation Completed!</strong> Applied ${operation} ${scalar} to all elements.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Scalar operation completed on all ${originalArray.length} elements
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterScalar();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterScalar);
            
            return;
        }
        
        const originalValue = parseFloat(originalArray[currentIndex]);
        let newValue;
        
        switch(operation) {
            case 'add':
                newValue = originalValue + scalar;
                break;
            case 'subtract':
                newValue = originalValue - scalar;
                break;
            case 'multiply':
                newValue = originalValue * scalar;
                break;
            case 'divide':
                newValue = originalValue / scalar;
                break;
        }
        
        // Update explanation
        explanation.innerHTML = `Processing element [${currentIndex}]: ${originalValue} ${getOperationSymbol(operation)} ${scalar} = ${newValue.toFixed(2)}`;
        
        // Highlight current element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        const originalElement = originalElements[currentIndex].querySelector('.element-value');
        const transformedElement = transformedElements[currentIndex].querySelector('.element-value');
        
        originalElement.classList.add('transform-animation');
        transformedElement.classList.add('transform-animation');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> [${currentIndex}] ${originalValue} ${getOperationSymbol(operation)} ${scalar} = ${newValue.toFixed(2)}
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Update the transformed array value
            transformedArray[currentIndex] = newValue.toString();
            renderArrayInContainer(transformedArray, 'transformedScalarArray');
            
            // Remove highlights
            originalElement.classList.remove('transform-animation');
            
            // Move to next element
            currentIndex++;
            performScalarStep();
        }, 1000);
    }
    
    // Helper function to get operation symbol
    function getOperationSymbol(op) {
        switch(op) {
            case 'add': return '+';
            case 'subtract': return '-';
            case 'multiply': return '×';
            case 'divide': return '÷';
            default: return '?';
        }
    }
    
    // Start the scalar operation
    performScalarStep();
}

// NEW: Return to Original after Scalar Operation
function returnToOriginalAfterScalar() {
    // Reset to original array
    myArray = [...originalArrayForScalar];
    originalArrayForScalar = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isScalarOperationRunning = false;
    
    // Clear input fields
    scalarValue.value = '';
    scalarValueSubtract.value = '';
    scalarValueMultiply.value = '';
    scalarValueDivide.value = '';
    
    _oplog.info('Scalar operation completed - returned to original array');
    _notify.success('Returned to original array after scalar operation');
}
// NEW: Trigonometric Operations Handler
function handleTrigOperation(operation) {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isTrigOperationRunning) {
        _notify.warning('A trigonometric operation is already in progress');
        return;
    }
    
    // Check if array contains valid numbers for trigonometric operations
    let allValidNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (isNaN(num)) {
            allValidNumbers = false;
            break;
        }
    }
    
    if (!allValidNumbers) {
        _notify.danger('Trigonometric operations require all array elements to be valid numbers');
        return;
    }
    
    isTrigOperationRunning = true;
    currentTrigOperation = operation;
    
    // Store original array
    originalArrayForTrig = [...myArray];
    
    // Show trigonometric operation visualization
    showTrigVisualization(operation);
}
// NEW: Show Trigonometric Visualization
function showTrigVisualization(operation) {
    const operationNames = {
        'sin': 'Sine',
        'cos': 'Cosine', 
        'tan': 'Tangent'
    };
    
    const operationIcons = {
        'sin': 'fa-wave-square',
        'cos': 'fa-wave-circle',
        'tan': 'fa-chart-line'
    };
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">${operationNames[operation]} Operation (in Radians)</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array (Radians)</div>
            <div class="original-array-container" id="originalTrigArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas ${operationIcons[operation]}"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">${operationNames[operation]} Values</div>
            <div class="transformed-array-container" id="transformedTrigArray"></div>
        </div>
        
        <div class="trig-explanation">
            <p class="mb-2"><strong>${operationNames[operation]} Function:</strong> Calculating ${operation} for each element in radians</p>
            <p class="mb-0" id="trigExplanation">Starting ${operationNames[operation].toLowerCase()} calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="trigStepsContainer">
            <h6 class="text-center">${operationNames[operation]} Calculation Steps</h6>
            <div class="steps-container" id="trigSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterTrig" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForTrig, 'originalTrigArray');
    renderArrayInContainer([...originalArrayForTrig], 'transformedTrigArray');
    
    performTrigAnimation(operation);
}
// NEW: Perform Trigonometric Animation
function performTrigAnimation(operation) {
    const originalContainer = document.getElementById('originalTrigArray');
    const transformedContainer = document.getElementById('transformedTrigArray');
    const explanation = document.getElementById('trigExplanation');
    const stepsContainer = document.getElementById('trigSteps');
    const continueButton = document.getElementById('continueAfterTrig');
    
    const operationNames = {
        'sin': 'Sine',
        'cos': 'Cosine',
        'tan': 'Tangent'
    };
    
    const operationFunctions = {
        'sin': (x) => Math.sin(x),
        'cos': (x) => Math.cos(x),
        'tan': (x) => Math.tan(x)
    };
    
    const originalArray = originalArrayForTrig.map(val => parseFloat(val));
    let transformedArray = [...originalArray];
    let currentIndex = 0;
    
    function performTrigStep() {
        if (currentIndex >= originalArray.length) {
            // Operation completed
            explanation.innerHTML = `<strong>${operationNames[operation]} Operation Completed!</strong> All elements processed.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> ${operationNames[operation]} calculation completed for all ${originalArray.length} elements
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterTrig();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterTrig);
            
            return;
        }
        
        const currentValue = originalArray[currentIndex];
        const trigValue = operationFunctions[operation](currentValue);
        
        // Update explanation
        explanation.innerHTML = `Calculating ${operation}(${currentValue}) = ${trigValue.toFixed(4)}`;
        
        // Highlight current element in original array
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentOriginalElement = originalElements[currentIndex].querySelector('.element-value');
        currentOriginalElement.classList.add('trig-operation-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> ${operation}(${currentValue}) = ${trigValue.toFixed(4)}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Remove highlight from original element
            currentOriginalElement.classList.remove('trig-operation-current');
            currentOriginalElement.classList.add('trig-operation-original');
            
            // Update transformed array
            transformedArray[currentIndex] = trigValue.toFixed(4);
            renderArrayInContainer(transformedArray, 'transformedTrigArray');
            
            // Highlight the transformed element
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const currentTransformedElement = transformedElements[currentIndex].querySelector('.element-value');
            currentTransformedElement.classList.add('trig-operation-transformed');
            
            // Move to next element
            currentIndex++;
            performTrigStep();
        }, 2000);
    }
    
    // Start trigonometric operation
    performTrigStep();
}
// NEW: Return to Original after Trigonometric Operation
function returnToOriginalAfterTrig() {
    // Reset to original array
    myArray = [...originalArrayForTrig];
    originalArrayForTrig = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isTrigOperationRunning = false;
    currentTrigOperation = null;
    
    _oplog.info(`Trigonometric ${currentTrigOperation} operation completed - returned to original array`);
    _notify.success('Returned to original array after trigonometric operation');
}
// NEW: Find Range Handler
function handleFindRange() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isRangeOperationRunning) {
        _notify.warning('A range operation is already in progress');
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
        _notify.danger('Range calculation requires all array elements to be numbers');
        return;
    }
    
    isRangeOperationRunning = true;
    
    // Store original array
    originalArrayForRange = [...myArray];
    
    // Show range visualization
    showRangeVisualization();
}

// NEW: Show Range Visualization
function showRangeVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Range (Max - Min) Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalRangeArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Range Finding Process</div>
            <div class="transformed-array-container" id="transformedRangeArray"></div>
        </div>
        
        <div class="range-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Linear Scan - Find minimum and maximum elements</p>
            <p class="mb-0" id="rangeExplanation">Initializing range calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="rangeStepsContainer">
            <h6 class="text-center">Range Calculation Steps</h6>
            <div class="steps-container" id="rangeSteps"></div>
        </div>
        
        <div class="range-result mt-3" id="rangeResult" style="display: none;">
            <h6 class="text-center">Range Result</h6>
            <div class="stats-card">
                <div>Minimum Element</div>
                <div class="stats-value" id="minValue">-</div>
            </div>
            <div class="stats-card">
                <div>Maximum Element</div>
                <div class="stats-value" id="maxValue">-</div>
            </div>
            <div class="stats-card">
                <div>Range (Max - Min)</div>
                <div class="stats-value" id="rangeValue">-</div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterRange" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForRange, 'originalRangeArray');
    renderArrayInContainer([...originalArrayForRange], 'transformedRangeArray');
    
    performRangeCalculation();
}

// NEW: Perform Range Calculation with Animation
function performRangeCalculation() {
    const originalContainer = document.getElementById('originalRangeArray');
    const transformedContainer = document.getElementById('transformedRangeArray');
    const explanation = document.getElementById('rangeExplanation');
    const stepsContainer = document.getElementById('rangeSteps');
    const rangeResult = document.getElementById('rangeResult');
    const minValue = document.getElementById('minValue');
    const maxValue = document.getElementById('maxValue');
    const rangeValue = document.getElementById('rangeValue');
    const continueButton = document.getElementById('continueAfterRange');
    
    const arr = originalArrayForRange.map(val => parseFloat(val));
    let min = arr[0];
    let max = arr[0];
    let minIndex = 0;
    let maxIndex = 0;
    let currentIndex = 0;
    let step = 0;
    
    function performRangeStep() {
        if (currentIndex >= arr.length) {
            // Range calculation completed
            const range = max - min;
            
            explanation.innerHTML = `<strong>Range Calculation Completed!</strong> Range = ${max} - ${min} = ${range}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Range = ${max} (max) - ${min} (min) = ${range}
                </div>
            `;
            
            // Highlight the final min and max elements
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            
            // Highlight min element
            setTimeout(() => {
                transformedElements[minIndex].querySelector('.element-value').classList.add('range-min');
            }, 500);
            
            // Highlight max element
            setTimeout(() => {
                transformedElements[maxIndex].querySelector('.element-value').classList.add('range-max');
            }, 1500);
            
            // Show results
            rangeResult.style.display = 'block';
            minValue.textContent = `${min} (index ${minIndex})`;
            maxValue.textContent = `${max} (index ${maxIndex})`;
            rangeValue.textContent = range;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterRange();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterRange);
            
            return;
        }
        
        step++;
        const currentValue = arr[currentIndex];
        
        explanation.innerHTML = `Step ${step}: Checking element at index ${currentIndex} = ${currentValue}`;
        
        // Highlight current element being checked
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        const currentElement = transformedElements[currentIndex].querySelector('.element-value');
        currentElement.classList.add('range-current');
        
        let stepDescription = '';
        let isNewMin = false;
        let isNewMax = false;
        
        if (currentValue < min) {
            min = currentValue;
            minIndex = currentIndex;
            stepDescription = `New minimum found! Min = ${min} at index ${minIndex}`;
            isNewMin = true;
        } else if (currentValue > max) {
            max = currentValue;
            maxIndex = currentIndex;
            stepDescription = `New maximum found! Max = ${max} at index ${maxIndex}`;
            isNewMax = true;
        } else {
            stepDescription = `Current: Min = ${min}, Max = ${max}`;
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${isNewMin || isNewMax ? 'active' : ''}">
                <strong>Step ${step}:</strong> [${currentIndex}] = ${currentValue} - ${stepDescription}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Remove current highlight
            currentElement.classList.remove('range-current');
            
            // Highlight if this is new min or max
            if (isNewMin) {
                // Remove previous min highlight if exists
                if (currentIndex !== minIndex) {
                    const previousMinElement = transformedElements[minIndex]?.querySelector('.element-value');
                    if (previousMinElement) {
                        previousMinElement.classList.remove('range-min');
                    }
                }
                currentElement.classList.add('range-min');
            }
            
            if (isNewMax) {
                // Remove previous max highlight if exists
                if (currentIndex !== maxIndex) {
                    const previousMaxElement = transformedElements[maxIndex]?.querySelector('.element-value');
                    if (previousMaxElement) {
                        previousMaxElement.classList.remove('range-max');
                    }
                }
                currentElement.classList.add('range-max');
            }
            
            // Move to next element
            currentIndex++;
            performRangeStep();
        }, 2000);
    }
    
    // Show algorithm explanation first
    explanation.innerHTML = `
        <strong>Linear Scan Algorithm:</strong><br>
        1. Initialize min and max with first element<br>
        2. Iterate through each element<br>
        3. Update min if current element is smaller<br>
        4. Update max if current element is larger<br>
        5. Calculate range = max - min
    `;
    
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Algorithm:</strong> Linear Scan - Time Complexity: O(n), Space Complexity: O(1)
        </div>
        <div class="algorithm-step active">
            <strong>Step 0:</strong> Initialize min = ${min}, max = ${max} (first element)
        </div>
    `;
    
    // Start with second element (index 1)
    currentIndex = 1;
    setTimeout(() => {
        performRangeStep();
    }, 3000);
}

// NEW: Return to Original after Range Operation
function returnToOriginalAfterRange() {
    // Reset to original array
    myArray = [...originalArrayForRange];
    originalArrayForRange = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isRangeOperationRunning = false;
    
    _oplog.info('Range calculation completed - returned to original array');
    _notify.success('Returned to original array after range calculation');
}
// NEW: Mathematical Operations Handler
function handleMathOperation(operation) {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isMathOperationRunning) {
        _notify.warning('A mathematical operation is already in progress');
        return;
    }
    
    // Check if array contains valid numbers
    let allValidNumbers = true;
    let hasInvalidForLog = false;
    
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (isNaN(num)) {
            allValidNumbers = false;
            break;
        }
        // For log operations, check for non-positive numbers
        if ((operation === 'naturalLog' || operation === 'log10') && num <= 0) {
            hasInvalidForLog = true;
        }
    }
    
    if (!allValidNumbers) {
        _notify.danger('Mathematical operations require all array elements to be valid numbers');
        return;
    }
    
    if (hasInvalidForLog) {
        _notify.danger('Logarithm operations require all array elements to be positive numbers (> 0)');
        return;
    }
    
    isMathOperationRunning = true;
    currentMathOperation = operation;
    
    // Store original array
    originalArrayForMath = [...myArray];
    
    // Show mathematical operation visualization
    showMathOperationVisualization(operation);
}
// NEW: Show Mathematical Operation Visualization
function showMathOperationVisualization(operation) {
    const operationNames = {
        'exponential': 'Exponential (e^x)',
        'naturalLog': 'Natural Logarithm (ln x)',
        'log10': 'Base-10 Logarithm (log₁₀ x)'
    };
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">${operationNames[operation]} Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalMathArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Transformed Array</div>
            <div class="transformed-array-container" id="transformedMathArray"></div>
        </div>
        
        <div class="math-explanation">
            <p class="mb-2"><strong>Mathematical Operation:</strong> Applying ${operationNames[operation]} to each element</p>
            <p class="mb-0" id="mathExplanation">Starting ${operationNames[operation]} calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="mathStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="mathSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMath" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForMath, 'originalMathArray');
    renderArrayInContainer([...originalArrayForMath], 'transformedMathArray');
    
    performMathOperationAnimation(operation);
}
// NEW: Perform Mathematical Operation Animation
function performMathOperationAnimation(operation) {
    const originalContainer = document.getElementById('originalMathArray');
    const transformedContainer = document.getElementById('transformedMathArray');
    const explanation = document.getElementById('mathExplanation');
    const stepsContainer = document.getElementById('mathSteps');
    const continueButton = document.getElementById('continueAfterMath');
    
    const originalArray = originalArrayForMath.map(val => parseFloat(val));
    let transformedArray = [...originalArray];
    let currentIndex = 0;
    
    const operationNames = {
        'exponential': 'Exponential',
        'naturalLog': 'Natural Logarithm',
        'log10': 'Base-10 Logarithm'
    };
    
    const operationSymbols = {
        'exponential': 'e^',
        'naturalLog': 'ln(',
        'log10': 'log₁₀('
    };
    
    function performMathStep() {
        if (currentIndex >= originalArray.length) {
            // Operation completed
            explanation.innerHTML = `<strong>${operationNames[operation]} Operation Completed!</strong> All elements processed.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> ${operationNames[operation]} operation completed on all ${originalArray.length} elements
                </div>
            `;
            
            // Highlight all transformed elements
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('math-operation-result');
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterMath();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterMath);
            
            return;
        }
        
        const originalValue = originalArray[currentIndex];
        let result;
        let calculation;
        
        // Perform the mathematical operation
        switch (operation) {
            case 'exponential':
                result = Math.exp(originalValue);
                calculation = `e^${originalValue} = ${result.toFixed(4)}`;
                break;
            case 'naturalLog':
                result = Math.log(originalValue);
                calculation = `ln(${originalValue}) = ${result.toFixed(4)}`;
                break;
            case 'log10':
                result = Math.log10(originalValue);
                calculation = `log₁₀(${originalValue}) = ${result.toFixed(4)}`;
                break;
        }
        
        // Update explanation
        explanation.innerHTML = `Processing element [${currentIndex}]: ${calculation}`;
        
        // Highlight current element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentIndex].querySelector('.element-value');
        currentElement.classList.add('math-operation-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> ${operationSymbols[operation]}${originalValue}) = ${result.toFixed(4)}
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Update transformed array
            transformedArray[currentIndex] = result.toFixed(4);
            renderArrayInContainer(transformedArray, 'transformedMathArray');
            
            // Remove highlight from original and add to transformed
            currentElement.classList.remove('math-operation-current');
            
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const transformedElement = transformedElements[currentIndex].querySelector('.element-value');
            transformedElement.classList.add('math-operation-completed');
            
            // Move to next element
            currentIndex++;
            performMathStep();
        }, 1500);
    }
    
    // Add initial explanation
    stepsContainer.innerHTML = `
        <div class="algorithm-step active">
            <strong>Initialization:</strong> Starting ${operationNames[operation]} operation on array with ${originalArray.length} elements
        </div>
        <div class="algorithm-step">
            <strong>Formula:</strong> ${getMathFormula(operation)}
        </div>
    `;
    
    // Start the operation
    performMathStep();
}

// NEW: Get mathematical formula description
function getMathFormula(operation) {
    switch (operation) {
        case 'exponential':
            return 'f(x) = e^x, where e ≈ 2.71828 (Euler\'s number)';
        case 'naturalLog':
            return 'f(x) = ln(x), the natural logarithm (base e)';
        case 'log10':
            return 'f(x) = log₁₀(x), the base-10 logarithm';
        default:
            return '';
    }
}
// NEW: Return to Original after Math Operation
function returnToOriginalAfterMath() {
    // Reset to original array
    myArray = [...originalArrayForMath];
    originalArrayForMath = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMathOperationRunning = false;
    currentMathOperation = null;
    
    _oplog.info('Mathematical operation completed - returned to original array');
    _notify.success('Returned to original array after mathematical operation');
}
// Pancake Sorting Handler
