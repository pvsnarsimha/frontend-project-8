// ============================================================
// MODULE: ARRAY MANIPULATION
// RemoveDuplicates, CloneArray, MergeSortedArrays, merge visualization & animation
// Lines in JS block: 8421–9231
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


function handleRemoveDuplicatesInPlace() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - no duplicates to remove');
        return;
    }
    
    // Create a copy for comparison
    const originalArrayCopy = [...myArray];
    
    // In-place duplicate removal using two pointers
    let writeIndex = 0;
    const seen = new Set();
    const removedIndices = [];
    
    // First pass: identify duplicates and prepare for removal
    for (let readIndex = 0; readIndex < myArray.length; readIndex++) {
        if (!seen.has(myArray[readIndex])) {
            seen.add(myArray[readIndex]);
            if (writeIndex !== readIndex) {
                removedIndices.push(readIndex);
            }
            writeIndex++;
        } else {
            removedIndices.push(readIndex);
        }
    }
    
    if (removedIndices.length === 0) {
        _notify.info('No duplicates found in the array');
        return;
    }
    
    // Animate removal of duplicates
    let removedCount = 0;
    removedIndices.forEach((index, i) => {
        setTimeout(() => {
            highlightElement(index, 'delete', () => {
                removedCount++;
                
                if (removedCount === removedIndices.length) {
                    // Actually perform the in-place removal
                    const newArray = [];
                    const uniqueSet = new Set();
                    
                    for (const item of originalArrayCopy) {
                        if (!uniqueSet.has(item)) {
                            uniqueSet.add(item);
                            newArray.push(item);
                        }
                    }
                    
                    myArray = newArray;
                    _render.refresh();
                    updateStats();
                    
                    _oplog.warning(`Removed ${removedIndices.length} duplicate(s) in-place`);
                    _notify.success(`Removed ${removedIndices.length} duplicate element(s)`);
                }
            });
        }, i * 200);
    });
}

// NEW: Remove Duplicates (Keep One) Handler
function handleRemoveDuplicatesKeepOne() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - no duplicates to remove');
        return;
    }
    
    // Create a copy for comparison
    const originalArrayCopy = [...myArray];
    
    // Keep one occurrence of each element
    const uniqueArray = [];
    const seen = new Set();
    const removedIndices = [];
    
    // Identify which indices will be removed
    for (let i = 0; i < myArray.length; i++) {
        if (!seen.has(myArray[i])) {
            seen.add(myArray[i]);
            uniqueArray.push(myArray[i]);
        } else {
            removedIndices.push(i);
        }
    }
    
    if (removedIndices.length === 0) {
        _notify.info('No duplicates found in the array');
        return;
    }
    
    // Animate removal of duplicates
    let removedCount = 0;
    removedIndices.forEach((index, i) => {
        setTimeout(() => {
            highlightElement(index, 'delete', () => {
                removedCount++;
                
                if (removedCount === removedIndices.length) {
                    // Update the array with unique elements only
                    myArray = uniqueArray;
                    _render.refresh();
                    updateStats();
                    
                    _oplog.log(`Removed duplicates, keeping one of each unique element (${removedIndices.length} removed)`, 'warning');
                    _notify.show(`Kept one of each element, removed ${removedIndices.length} duplicate(s)`, 'success');
                }
            });
        }, i * 200);
    });
}     
// NEW: Clone Array Handler
function handleCloneArray() {
    const index = parseInt(cloneIndex.value);
    const newValue = cloneElementValue.value.trim();
    
    // Validation
    if (isNaN(index) || index < 0 || index >= myArray.length) {
        _notify.danger(`Please enter a valid index between 0 and ${myArray.length - 1}`);
        cloneIndex.focus();
        return;
    }
    
    if (newValue === '') {
        _notify.warning('Please enter a new element value');
        cloneElementValue.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Show clone operation visualization
    showCloneVisualization(index, newValue);
}
// NEW: Show Clone Visualization
function showCloneVisualization(index, newValue) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Array Cloning Demonstration</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array (Reference)</div>
            <div class="original-array-container" id="originalArrayClone"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-copy"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Cloned Array (Deep Copy)</div>
            <div class="transformed-array-container" id="clonedArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Cloning Process:</strong> Creating a true copy that can be modified independently</p>
            <p class="mb-0" id="cloneExplanation">Starting clone demonstration...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="cloneStepsContainer">
            <h6 class="text-center">Clone Operation Steps</h6>
            <div class="steps-container" id="cloneSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterClone" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Store original array reference
    const originalArray = myArray;
    
    // Render both arrays
    renderArrayInContainer(originalArray, 'originalArrayClone');
    renderArrayInContainer([...originalArray], 'clonedArray');
    
    // Perform clone demonstration
    performCloneDemonstration(index, newValue, originalArray);
}
// NEW: Perform Clone Demonstration
function performCloneDemonstration(index, newValue, originalArray) {
    const originalContainer = document.getElementById('originalArrayClone');
    const clonedContainer = document.getElementById('clonedArray');
    const explanation = document.getElementById('cloneExplanation');
    const stepsContainer = document.getElementById('cloneSteps');
    const continueButton = document.getElementById('continueAfterClone');
    
    // Create a true clone (deep copy)
    const clonedArray = [...originalArray];
    
    let currentStep = 0;
    
    function performCloneStep() {
        switch (currentStep) {
            case 0:
                // Step 1: Show original array
                explanation.innerHTML = 'Step 1: Original array created';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Original array created: [${originalArray.join(', ')}]
                    </div>
                `;
                break;
                
            case 1:
                // Step 2: Demonstrate reference assignment (wrong way)
                explanation.innerHTML = 'Step 2: Reference assignment (wrong way) - let copy = original';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step 2:</strong> Reference assignment: Both variables point to same array
                    </div>
                `;
                
                // Highlight both arrays as same
                const originalElements = originalContainer.querySelectorAll('.array-element');
                const clonedElements = clonedContainer.querySelectorAll('.array-element');
                
                originalElements.forEach(el => {
                    el.querySelector('.element-value').classList.add('warning-color');
                });
                clonedElements.forEach(el => {
                    el.querySelector('.element-value').classList.add('warning-color');
                });
                break;
                
            case 2:
                // Step 3: Show proper cloning
                explanation.innerHTML = 'Step 3: Proper cloning using spread operator - let clone = [...original]';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Proper cloning creates independent copy
                    </div>
                `;
                
                // Remove warning highlights and show success
                const allElements = document.querySelectorAll('.element-value');
                allElements.forEach(el => {
                    el.classList.remove('warning-color');
                    el.classList.add('info-color');
                });
                break;
                
            case 3:
                // Step 4: Modify cloned array
                explanation.innerHTML = `Step 4: Modifying cloned array at index ${index} with value "${newValue}"`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> Modifying clone[index ${index}] = "${newValue}"
                    </div>
                `;
                
                // Highlight the element being modified in cloned array
                const clonedElementsMod = clonedContainer.querySelectorAll('.array-element');
                const elementToModify = clonedElementsMod[index].querySelector('.element-value');
                elementToModify.classList.add('update', 'pulse');
                
                // After delay, update the cloned array
                setTimeout(() => {
                    clonedArray[index] = newValue;
                    renderArrayInContainer(clonedArray, 'clonedArray');
                    
                    // Highlight the modified element
                    const updatedElements = clonedContainer.querySelectorAll('.array-element');
                    const updatedElement = updatedElements[index].querySelector('.element-value');
                    updatedElement.classList.add('create', 'bounce');
                    
                    explanation.innerHTML = `Step 5: Cloned array modified! Original remains unchanged.`;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 5:</strong> Clone modified successfully! Original array unchanged.
                        </div>
                    `;
                    
                    // Show comparison
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Result:</strong> 
                            Original: [${originalArray.join(', ')}] | 
                            Clone: [${clonedArray.join(', ')}]
                        </div>
                    `;
                    
                    currentStep++;
                    performCloneStep();
                }, 1500);
                return;
                
            case 4:
                // Step 5: Show that original is unchanged
                explanation.innerHTML = '<strong>Clone Demonstration Complete!</strong> Original array remains unchanged while clone is modified.';
                
                // Highlight the difference
                const originalElementsFinal = originalContainer.querySelectorAll('.array-element');
                const clonedElementsFinal = clonedContainer.querySelectorAll('.array-element');
                
                // Show original as unchanged (green)
                originalElementsFinal.forEach(el => {
                    el.querySelector('.element-value').classList.add('success-color');
                });
                
                // Show modified element in clone (yellow)
                clonedElementsFinal[index].querySelector('.element-value').classList.add('warning-color');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Clone operation successful! Arrays are independent.
                    </div>
                `;
                
                continueButton.style.display = 'block';
                continueButton.addEventListener('click', resetAfterClone);
                
                // Auto-reset after 5 seconds
                setTimeout(() => {
                    resetAfterClone();
                }, 5000);
                return;
        }
        
        currentStep++;
        setTimeout(performCloneStep, 2000);
    }
    
    // Start the demonstration
    performCloneStep();
}
// NEW: Reset after Clone Operation
function resetAfterClone() {
    // Clear inputs
    cloneIndex.value = '';
    cloneElementValue.value = '';
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    
    _oplog.info('Clone array demonstration completed');
    _notify.success('Returned to original array view');
}  
// NEW: Merge Two Sorted Arrays Handler
function handleMergeSortedArrays() {
    if (isMergeOperationRunning) {
        _notify.warning('A merge operation is already in progress');
        return;
    }

    // Reset arrays
    firstArray = [];
    secondArray = [];
    firstArraySize = 0;
    secondArraySize = 0;
    
    // Show input group
    mergeArraysGroup.style.display = 'block';
    firstArraySizeInput.focus();
    
    // Hide perform merge button initially
    performMergeBtn.style.display = 'none';
    
    _oplog.info('Started merge two sorted arrays operation');
}

// NEW: Confirm First Array Size Handler
function handleConfirmFirstArraySize() {
    const size = parseInt(firstArraySizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        firstArraySizeInput.focus();
        return;
    }
    
    firstArraySize = size;
    firstArray = [];
    
    // Create input fields for first array
    firstArrayInputs.innerHTML = '<label class="form-label">Enter elements for First Array:</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="text" class="form-control first-array-element" 
                   placeholder="Enter value" data-index="${i}">
        `;
        firstArrayInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for first array inputs
    const firstArrayElements = firstArrayInputs.querySelectorAll('.first-array-element');
    firstArrayElements.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                // Auto-focus next input or move to second array
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('first-array-element')) {
                    nextInput.focus();
                } else {
                    secondArraySizeInput.focus();
                }
            }
        });
    });
    
    _notify.success(`First array size set to ${size}. Please enter ${size} elements.`);
    _oplog.info(`First array size set to ${size}`);
}

// NEW: Confirm Second Array Size Handler
function handleConfirmSecondArraySize() {
    const size = parseInt(secondArraySizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        secondArraySizeInput.focus();
        return;
    }
    
    secondArraySize = size;
    secondArray = [];
    
    // Create input fields for second array
    secondArrayInputs.innerHTML = '<label class="form-label">Enter elements for Second Array:</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="text" class="form-control second-array-element" 
                   placeholder="Enter value" data-index="${i}">
        `;
        secondArrayInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for second array inputs
    const secondArrayElements = secondArrayInputs.querySelectorAll('.second-array-element');
    secondArrayElements.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('second-array-element')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Show perform merge button
    performMergeBtn.style.display = 'block';
    
    _notify.success(`Second array size set to ${size}. Please enter ${size} elements.`);
    _oplog.info(`Second array size set to ${size}`);
}

// NEW: Perform Merge Handler
function handlePerformMerge() {
    // Collect first array elements
    const firstArrayInputs = document.querySelectorAll('.first-array-element');
    firstArray = [];
    
    for (let i = 0; i < firstArrayInputs.length; i++) {
        const value = firstArrayInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all elements for first array. Missing element at position ${i}`);
            firstArrayInputs[i].focus();
            return;
        }
        firstArray.push(value);
    }
    
    // Collect second array elements
    const secondArrayInputs = document.querySelectorAll('.second-array-element');
    secondArray = [];
    
    for (let i = 0; i < secondArrayInputs.length; i++) {
        const value = secondArrayInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all elements for second array. Missing element at position ${i}`);
            secondArrayInputs[i].focus();
            return;
        }
        secondArray.push(value);
    }
    
    // Store original array
    originalArrayBeforeMerge = [...myArray];
    
    // Hide input group
    mergeArraysGroup.style.display = 'none';
    
    // Start merge visualization
    showMergeVisualization();
}

// NEW: Cancel Merge Handler
function handleCancelMerge() {
    mergeArraysGroup.style.display = 'none';
    firstArraySizeInput.value = '';
    secondArraySizeInput.value = '';
    firstArrayInputs.innerHTML = '';
    secondArrayInputs.innerHTML = '';
    performMergeBtn.style.display = 'none';
    
    firstArray = [];
    secondArray = [];
    firstArraySize = 0;
    secondArraySize = 0;
    
    _oplog.info('Cancelled merge operation');
    _notify.info('Merge operation cancelled');
}
// NEW: Show Merge Visualization
function showMergeVisualization() {
    isMergeOperationRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Merge Two Sorted Arrays</h5>
        
        <div class="array-group">
            <div class="array-label">First Array (Arr1)</div>
            <div class="original-array-container" id="firstArrayDisplay"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Second Array (Arr2)</div>
            <div class="original-array-container" id="secondArrayDisplay"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Merged Sorted Array</div>
            <div class="transformed-array-container" id="mergedArrayDisplay"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Merge Process:</strong> Merging two sorted arrays into one sorted array</p>
            <p class="mb-0" id="mergeExplanation">Starting merge operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="mergeStepsContainer">
            <h6 class="text-center">Merge Steps</h6>
            <div class="steps-container" id="mergeSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMerge" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display the input arrays
    renderArrayInContainer(firstArray, 'firstArrayDisplay');
    renderArrayInContainer(secondArray, 'secondArrayDisplay');
    renderArrayInContainer([], 'mergedArrayDisplay');
    
    // Start merge animation
    performMergeAnimation();
}

// NEW: Perform Merge Animation
function performMergeAnimation() {
    const firstContainer = document.getElementById('firstArrayDisplay');
    const secondContainer = document.getElementById('secondArrayDisplay');
    const mergedContainer = document.getElementById('mergedArrayDisplay');
    const explanation = document.getElementById('mergeExplanation');
    const stepsContainer = document.getElementById('mergeSteps');
    const continueButton = document.getElementById('continueAfterMerge');
    
    // Sort both arrays first (if not already sorted)
    const sortedFirstArray = [...firstArray].sort((a, b) => {
        const numA = parseFloat(a);
        const numB = parseFloat(b);
        if (!isNaN(numA) && !isNaN(numB)) {
            return numA - numB;
        }
        return a.toString().localeCompare(b.toString());
    });
    
    const sortedSecondArray = [...secondArray].sort((a, b) => {
        const numA = parseFloat(a);
        const numB = parseFloat(b);
        if (!isNaN(numA) && !isNaN(numB)) {
            return numA - numB;
        }
        return a.toString().localeCompare(b.toString());
    });
    
    let mergedArray = [];
    let i = 0, j = 0;
    let step = 0;
    
    function performMergeStep() {
        if (i >= sortedFirstArray.length && j >= sortedSecondArray.length) {
            // Merge completed
            explanation.innerHTML = `<strong>Merge Completed!</strong> Successfully merged two arrays into one sorted array.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Merge completed! Total elements: ${mergedArray.length}
                </div>
            `;
            
            // Highlight the merged array
            const mergedElements = mergedContainer.querySelectorAll('.array-element');
            mergedElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('create', 'bounce');
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return to original after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterMerge();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterMerge);
            
            return;
        }
        
        step++;
        
        if (i < sortedFirstArray.length && j < sortedSecondArray.length) {
            // Compare elements from both arrays
            const val1 = sortedFirstArray[i];
            const val2 = sortedSecondArray[j];
            
            const num1 = parseFloat(val1);
            const num2 = parseFloat(val2);
            
            let shouldTakeFirst = false;
            
            if (!isNaN(num1) && !isNaN(num2)) {
                shouldTakeFirst = num1 <= num2;
            } else {
                shouldTakeFirst = val1 <= val2;
            }
            
            explanation.innerHTML = `Step ${step}: Comparing Arr1[${i}]="${val1}" and Arr2[${j}]="${val2}"`;
            
            // Highlight elements being compared
            const firstElements = firstContainer.querySelectorAll('.array-element');
            const secondElements = secondContainer.querySelectorAll('.array-element');
            
            if (i < firstElements.length) {
                firstElements[i].querySelector('.element-value').classList.add('sorting-current');
            }
            if (j < secondElements.length) {
                secondElements[j].querySelector('.element-value').classList.add('sorting-compared');
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Compare Arr1[${i}]="${val1}" and Arr2[${j}]="${val2}" - 
                    Taking ${shouldTakeFirst ? 'Arr1' : 'Arr2'} element
                </div>
            `;
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            setTimeout(() => {
                // Remove highlights
                if (i < firstElements.length) {
                    firstElements[i].querySelector('.element-value').classList.remove('sorting-current');
                }
                if (j < secondElements.length) {
                    secondElements[j].querySelector('.element-value').classList.remove('sorting-compared');
                }
                
                // Take the smaller element
                if (shouldTakeFirst) {
                    mergedArray.push(val1);
                    i++;
                } else {
                    mergedArray.push(val2);
                    j++;
                }
                
                // Update merged array display
                renderArrayInContainer(mergedArray, 'mergedArrayDisplay');
                
                // Continue to next step
                performMergeStep();
            }, 1500);
            
        } else if (i < sortedFirstArray.length) {
            // Take remaining elements from first array
            explanation.innerHTML = `Step ${step}: Taking remaining element from Arr1[${i}]="${sortedFirstArray[i]}"`;
            
            const firstElements = firstContainer.querySelectorAll('.array-element');
            if (i < firstElements.length) {
                firstElements[i].querySelector('.element-value').classList.add('create');
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> Taking remaining element from Arr1[${i}]="${sortedFirstArray[i]}"
                </div>
            `;
            
            setTimeout(() => {
                if (i < firstElements.length) {
                    firstElements[i].querySelector('.element-value').classList.remove('create');
                }
                
                mergedArray.push(sortedFirstArray[i]);
                i++;
                
                renderArrayInContainer(mergedArray, 'mergedArrayDisplay');
                performMergeStep();
            }, 1000);
            
        } else {
            // Take remaining elements from second array
            explanation.innerHTML = `Step ${step}: Taking remaining element from Arr2[${j}]="${sortedSecondArray[j]}"`;
            
            const secondElements = secondContainer.querySelectorAll('.array-element');
            if (j < secondElements.length) {
                secondElements[j].querySelector('.element-value').classList.add('create');
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> Taking remaining element from Arr2[${j}]="${sortedSecondArray[j]}"
                </div>
            `;
            
            setTimeout(() => {
                if (j < secondElements.length) {
                    secondElements[j].querySelector('.element-value').classList.remove('create');
                }
                
                mergedArray.push(sortedSecondArray[j]);
                j++;
                
                renderArrayInContainer(mergedArray, 'mergedArrayDisplay');
                performMergeStep();
            }, 1000);
        }
    }
    
    // Start merge process
    performMergeStep();
}

// NEW: Return to Original after Merge
function returnToOriginalAfterMerge() {
    // Reset to original array
    myArray = [...originalArrayBeforeMerge];
    originalArrayBeforeMerge = [];
    
    // Remove merge visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMergeOperationRunning = false;
    
    // Clear all merge-related data
    firstArray = [];
    secondArray = [];
    firstArraySize = 0;
    secondArraySize = 0;
    
    // Reset input groups
    mergeArraysGroup.style.display = 'none';
    firstArraySizeInput.value = '';
    secondArraySizeInput.value = '';
    firstArrayInputs.innerHTML = '';
    secondArrayInputs.innerHTML = '';
    performMergeBtn.style.display = 'none';
    
    _oplog.info('Merge operation completed - returned to original array');
    _notify.success('Returned to original array after merge operation');
}

// NEW: Reverse Array Handler
