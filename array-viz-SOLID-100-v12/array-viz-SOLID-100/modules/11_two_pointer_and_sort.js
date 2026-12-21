// ============================================================
// MODULE: TWO POINTER & SORT
// TwoPointerTraversal, Sort asc/desc, CheckSorted, PartialSort, animations
// Lines in JS block: 10258–11147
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


function handleTwoPointerTraversal() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isTwoPointerRunning) {
        _notify.warning('Two-pointer traversal is already in progress');
        return;
    }
    
    if (myArray.length < 2) {
        _notify.warning('Array must have at least 2 elements for two-pointer traversal');
        return;
    }
    
    isTwoPointerRunning = true;
    twoPointerTraverseBtn.disabled = true;
    
    // Reset all elements first
    const elements = document.querySelectorAll('.array-element');
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('two-pointer-left', 'two-pointer-right', 'two-pointer-meet');
    });
    
    // Initialize pointers
    twoPointerLeft = 0;
    twoPointerRight = myArray.length - 1;
    
    // Update search results
    searchResults.innerHTML = `
        <div class="two-pointer-explanation">
            <p class="mb-1"><strong>Two-Pointer Traversal Started</strong></p>
            <p class="mb-1">Left Pointer: Index ${twoPointerLeft} | Right Pointer: Index ${twoPointerRight}</p>
            <p class="mb-0">Algorithm: Move pointers towards center until they meet</p>
        </div>
    `;
    
    // Start two-pointer traversal
    performTwoPointerTraversal();
}

// NEW: Perform Two-Pointer Traversal
function performTwoPointerTraversal() {
    if (twoPointerLeft > twoPointerRight || !isTwoPointerRunning) {
        // Traversal completed
        resetTwoPointerState();
        _oplog.success('Two-pointer traversal completed');
        _notify.success('Two-pointer traversal completed');
        return;
    }
    
    const elements = document.querySelectorAll('.array-element');
    
    // Reset previous highlights
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('two-pointer-left', 'two-pointer-right', 'two-pointer-meet');
    });
    
    // Check if pointers meet
    if (twoPointerLeft === twoPointerRight) {
        // Pointers meet at center
        const centerElement = elements[twoPointerLeft];
        const centerValueDiv = centerElement.querySelector('.element-value');
        centerValueDiv.classList.add('two-pointer-meet');
        
        searchResults.innerHTML = `
            <div class="two-pointer-explanation">
                <p class="mb-1"><strong>Pointers Met at Center!</strong></p>
                <p class="mb-1">Meeting Point: Index ${twoPointerLeft}</p>
                <p class="mb-1">Value: "${myArray[twoPointerLeft]}"</p>
                <p class="mb-0">Traversal completed successfully</p>
            </div>
        `;
        
        // Move to next step after delay
        setTimeout(() => {
            twoPointerLeft++;
            twoPointerRight--;
            performTwoPointerTraversal();
        }, 1500);
        
        return;
    }
    
    // Highlight current pointers
    const leftElement = elements[twoPointerLeft];
    const rightElement = elements[twoPointerRight];
    const leftValueDiv = leftElement.querySelector('.element-value');
    const rightValueDiv = rightElement.querySelector('.element-value');
    
    leftValueDiv.classList.add('two-pointer-left');
    rightValueDiv.classList.add('two-pointer-right');
    
    // Update search results
    searchResults.innerHTML = `
        <div class="two-pointer-explanation">
            <p class="mb-1"><strong>Two-Pointer Traversal in Progress</strong></p>
            <p class="mb-1">Left Pointer: Index ${twoPointerLeft} | Value: "${myArray[twoPointerLeft]}"</p>
            <p class="mb-1">Right Pointer: Index ${twoPointerRight} | Value: "${myArray[twoPointerRight]}"</p>
            <p class="mb-0">Distance between pointers: ${twoPointerRight - twoPointerLeft}</p>
        </div>
    `;
    
    // Move pointers after delay
    setTimeout(() => {
        twoPointerLeft++;
        twoPointerRight--;
        performTwoPointerTraversal();
    }, 1000);
}

// NEW: Reset Two-Pointer State
function resetTwoPointerState() {
    isTwoPointerRunning = false;
    twoPointerTraverseBtn.disabled = false;
    twoPointerLeft = 0;
    twoPointerRight = 0;
    
    // Reset all two-pointer highlights
    const elements = document.querySelectorAll('.array-element');
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('two-pointer-left', 'two-pointer-right', 'two-pointer-meet');
    });
    
    // Clear search results after a short delay
    setTimeout(() => {
        searchResults.innerHTML = '<p class="text-center mb-0">Two-pointer traversal completed</p>';
    }, 3000);
}
// NEW: Sort Array Handler
function handleSort(order) {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - already sorted');
        return;
    }
    
    if (isSortingRunning) {
        _notify.warning('A sorting operation is already in progress');
        return;
    }
    
    isSortingRunning = true;
    sortAscBtn.disabled = true;
    sortDescBtn.disabled = true;
    
    // Store original array
    originalArrayForSort = [...myArray];
    
    // Show sorting visualization
    showSortingVisualization(order);
}
// NEW: Show Sorting Visualization
function showSortingVisualization(order) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Sort Array ${order === 'asc' ? 'Ascending' : 'Descending'}</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalArrayOp"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Sorted Array</div>
            <div class="transformed-array-container" id="transformedArrayOp"></div>
        </div>
        
        <div class="sorting-explanation">
            <p class="mb-2"><strong>Sorting Algorithm:</strong> Bubble Sort (Step-by-Step)</p>
            <p class="mb-0" id="sortExplanation">Starting ${order === 'asc' ? 'ascending' : 'descending'} sort...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="algorithmStepsContainer">
            <h6 class="text-center">Sorting Steps</h6>
            <div class="steps-container" id="sortStepsContainer"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSort" style="display: none;">
            <i class="fas fa-play me-1"></i>Continue with Sorted Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSort, 'originalArrayOp');
    renderArrayInContainer([...originalArrayForSort], 'transformedArrayOp');
    
    performSortingAnimation(order);
}
// NEW: Perform Sorting Animation (Bubble Sort)
function performSortingAnimation(order) {
    const originalContainer = document.getElementById('originalArrayOp');
    const transformedContainer = document.getElementById('transformedArrayOp');
    const explanation = document.getElementById('sortExplanation');
    const stepsContainer = document.getElementById('sortStepsContainer');
    const continueButton = document.getElementById('continueAfterSort');
    
    const array = [...originalArrayForSort];
    const n = array.length;
    let sortedArray = [...array];
    let currentPass = 1;
    let currentComparison = 0;
    let totalSwaps = 0;
    
    // Convert to numbers for comparison if possible
    const isNumeric = !array.some(item => isNaN(parseFloat(item)));
    
    function performSortStep() {
        if (currentPass > n - 1) {
            // Sorting completed
            explanation.innerHTML = `<strong>Sorting Completed!</strong> Array sorted in ${order === 'asc' ? 'ascending' : 'descending'} order. Total passes: ${n-1}, Total swaps: ${totalSwaps}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Sorting completed! Array is now sorted.
                </div>
            `;
            
            // Highlight all elements as sorted
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                const valueDiv = el.querySelector('.element-value');
                setTimeout(() => {
                    valueDiv.classList.add('sorting-sorted');
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            const autoProceedTimer = setTimeout(() => {
                proceedWithSortedArray(order, sortedArray);
            }, 3000);
            
            continueButton.addEventListener('click', () => {
                clearTimeout(autoProceedTimer);
                proceedWithSortedArray(order, sortedArray);
            });
            
            return;
        }
        
        if (currentComparison >= n - currentPass) {
            // Pass completed
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Pass ${currentPass} Complete:</strong> Largest ${order === 'asc' ? '' : 'smallest'} element bubbled to position ${n - currentPass}
                </div>
            `;
            
            // Highlight the last sorted element
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const sortedElement = transformedElements[n - currentPass].querySelector('.element-value');
            sortedElement.classList.add('sorting-sorted');
            
            currentPass++;
            currentComparison = 0;
            performSortStep();
            return;
        }
        
        const i = currentComparison;
        const j = i + 1;
        
        // Update explanation
        explanation.innerHTML = `Pass ${currentPass}: Comparing elements at indices ${i} and ${j}`;
        
        // Highlight elements being compared
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const elementI = originalElements[i].querySelector('.element-value');
        const elementJ = originalElements[j].querySelector('.element-value');
        
        elementI.classList.add('sorting-current');
        elementJ.classList.add('sorting-compared');
        
        // Compare values
        let shouldSwap = false;
        if (isNumeric) {
            const valI = parseFloat(sortedArray[i]);
            const valJ = parseFloat(sortedArray[j]);
            shouldSwap = order === 'asc' ? valI > valJ : valI < valJ;
        } else {
            shouldSwap = order === 'asc' ? sortedArray[i] > sortedArray[j] : sortedArray[i] < sortedArray[j];
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${shouldSwap ? 'active' : ''}">
                <strong>Step:</strong> Compare [${i}]="${sortedArray[i]}" and [${j}]="${sortedArray[j]}" - 
                ${shouldSwap ? 'SWAP needed' : 'No swap needed'}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            if (shouldSwap) {
                // Perform swap
                explanation.innerHTML = `Pass ${currentPass}: Swapping elements at indices ${i} and ${j}`;
                
                elementI.classList.remove('sorting-current');
                elementJ.classList.remove('sorting-compared');
                elementI.classList.add('sorting-swap');
                elementJ.classList.add('sorting-swap');
                
                // Calculate swap distance for animation
                const rectI = originalElements[i].getBoundingClientRect();
                const rectJ = originalElements[j].getBoundingClientRect();
                const swapDistance = rectJ.left - rectI.left;
                
                elementI.style.setProperty('--swap-distance', `${swapDistance}px`);
                elementJ.style.setProperty('--swap-distance', `-${swapDistance}px`);
                
                setTimeout(() => {
                    elementI.classList.add('swap-animation');
                    elementJ.classList.add('swap-animation');
                    
                    setTimeout(() => {
                        // Swap the elements
                        [sortedArray[i], sortedArray[j]] = [sortedArray[j], sortedArray[i]];
                        totalSwaps++;
                        
                        // Update transformed array display
                        renderArrayInContainer(sortedArray, 'transformedArrayOp');
                        
                        // Remove highlights
                        elementI.classList.remove('sorting-swap', 'swap-animation');
                        elementJ.classList.remove('sorting-swap', 'swap-animation');
                        
                        currentComparison++;
                        performSortStep();
                    }, 1000);
                }, 500);
            } else {
                // No swap needed
                elementI.classList.remove('sorting-current');
                elementJ.classList.remove('sorting-compared');
                
                currentComparison++;
                performSortStep();
            }
        }, 1500);
    }
    
    // Start sorting process
    performSortStep();
}
// NEW: Proceed with Sorted Array
function proceedWithSortedArray(order, sortedArray) {
    // Apply the sorted array
    myArray = sortedArray;
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    _oplog.success(`Array sorted in ${order === 'asc' ? 'ascending' : 'descending'} order`);
    _notify.success(`Array sorted in ${order === 'asc' ? 'ascending' : 'descending'} order successfully`);
    
    // Reset sorting state
    isSortingRunning = false;
    sortAscBtn.disabled = false;
    sortDescBtn.disabled = false;
    
    // Auto-reset after 10 seconds
    setTimeout(() => {
        resetAfterSortOperation();
    }, 10000);
}

// NEW: Reset after Sort Operation
function resetAfterSortOperation() {
    if (originalArrayForSort.length === 0) {
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayForSort];
    originalArrayForSort = [];
    
    _render.refresh();
    updateStats();
    
    _oplog.info('Reset to original array after sorting');
    _notify.info('Automatically reset to original array');
}
// NEW: Check if Array is Sorted Handler
function handleCheckSorted() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isValidationRunning) {
        _notify.warning('A validation operation is already in progress');
        return;
    }
    
    isValidationRunning = true;
    checkSortedBtn.disabled = true;
    
    // Reset all elements first
    const elements = document.querySelectorAll('.array-element');
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('sorted-correct', 'sorted-incorrect');
    });
    
    // Check if array is sorted and show visualization
    checkArraySorted();
}

// NEW: Partial Sort Handler
function handlePartialSort() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isPartialSortRunning) {
        _notify.warning('A partial sort operation is already in progress');
        return;
    }
    
    // Show input for number of elements
    partialSortInputGroup.style.display = 'flex';
    partialSortCount.placeholder = `Enter K (1 to ${myArray.length})`;
    partialSortCount.max = myArray.length;
    partialSortCount.focus();
}

// NEW: Confirm Partial Sort Handler
function handleConfirmPartialSort() {
    const k = parseInt(partialSortCount.value);
    
    if (isNaN(k) || k < 1 || k > myArray.length) {
        _notify.danger(`Please enter a valid number between 1 and ${myArray.length}`);
        partialSortCount.focus();
        return;
    }
    
    // Hide input group
    partialSortInputGroup.style.display = 'none';
    partialSortCount.value = '';
    
    // Store original array
    originalArrayForPartialSort = [...myArray];
    
    // Perform partial sort visualization
    performPartialSort(k);
}

// NEW: Cancel Partial Sort Handler
function handleCancelPartialSort() {
    partialSortInputGroup.style.display = 'none';
    partialSortCount.value = '';
}
// NEW: Check Array Sorted with Visualization
function checkArraySorted() {
    const elements = document.querySelectorAll('.array-element');
    let isAscending = true;
    let isDescending = true;
    const incorrectPairs = [];
    
    // Check ascending order
    for (let i = 1; i < myArray.length; i++) {
        const prev = parseFloat(myArray[i-1]);
        const curr = parseFloat(myArray[i]);
        
        // Try numeric comparison first
        if (!isNaN(prev) && !isNaN(curr)) {
            if (prev > curr) {
                isAscending = false;
                incorrectPairs.push({index1: i-1, index2: i, reason: `Number ${prev} > ${curr}`});
            }
        } else {
            // String comparison
            if (myArray[i-1] > myArray[i]) {
                isAscending = false;
                incorrectPairs.push({index1: i-1, index2: i, reason: `String "${myArray[i-1]}" > "${myArray[i]}"`});
            }
        }
    }
    
    // Check descending order
    for (let i = 1; i < myArray.length; i++) {
        const prev = parseFloat(myArray[i-1]);
        const curr = parseFloat(myArray[i]);
        
        // Try numeric comparison first
        if (!isNaN(prev) && !isNaN(curr)) {
            if (prev < curr) {
                isDescending = false;
            }
        } else {
            // String comparison
            if (myArray[i-1] < myArray[i]) {
                isDescending = false;
            }
        }
    }
    
    // Show validation visualization
    showSortedValidation(isAscending, isDescending, incorrectPairs);
}

// NEW: Show Sorted Validation with Animation
function showSortedValidation(isAscending, isDescending, incorrectPairs) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    
    let resultMessage = '';
    let resultType = '';
    
    if (isAscending) {
        resultMessage = 'Array is sorted in ASCENDING order';
        resultType = 'success';
    } else if (isDescending) {
        resultMessage = 'Array is sorted in DESCENDING order';
        resultType = 'success';
    } else {
        resultMessage = 'Array is NOT sorted';
        resultType = 'danger';
    }
    
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Array Sorting Validation</h5>
        
        <div class="array-group">
            <div class="array-label">Array to Validate</div>
            <div class="original-array-container" id="validationArray"></div>
        </div>
        
        <div class="validation-explanation">
            <p class="mb-2"><strong>Validation Result:</strong> ${resultMessage}</p>
            <p class="mb-0" id="validationExplanation">Starting validation check...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="validationStepsContainer">
            <h6 class="text-center">Validation Steps</h6>
            <div class="steps-container" id="validationSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterValidation">
            <i class="fas fa-play me-1"></i>Continue
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(myArray, 'validationArray');
    
    performValidationAnimation(isAscending, isDescending, incorrectPairs, resultMessage);
}

// NEW: Perform Validation Animation
function performValidationAnimation(isAscending, isDescending, incorrectPairs, resultMessage) {
    const validationContainer = document.getElementById('validationArray');
    const explanation = document.getElementById('validationExplanation');
    const stepsContainer = document.getElementById('validationSteps');
    const continueButton = document.getElementById('continueAfterValidation');
    
    const elements = validationContainer.querySelectorAll('.array-element');
    let currentStep = 0;
    
    function performValidationStep() {
        if (currentStep >= myArray.length - 1) {
            // Validation completed
            explanation.innerHTML = `<strong>Validation Complete!</strong> ${resultMessage}`;
            
            // Highlight final result
            if (isAscending || isDescending) {
                // All elements are sorted - highlight all green
                elements.forEach((el, index) => {
                    const valueDiv = el.querySelector('.element-value');
                    setTimeout(() => {
                        valueDiv.classList.add('sorted-correct');
                    }, index * 200);
                });
            } else {
                // Highlight incorrect pairs in red
                incorrectPairs.forEach(pair => {
                    const valueDiv1 = elements[pair.index1].querySelector('.element-value');
                    const valueDiv2 = elements[pair.index2].querySelector('.element-value');
                    valueDiv1.classList.add('sorted-incorrect');
                    valueDiv2.classList.add('sorted-incorrect');
                });
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> ${resultMessage}
                </div>
            `;
            
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', resetAfterValidation);
            
            return;
        }
        
        const i = currentStep;
        const j = i + 1;
        
        // Update explanation
        explanation.innerHTML = `Checking elements at indices ${i} and ${j}: "${myArray[i]}" and "${myArray[j]}"`;
        
        // Highlight elements being compared
        const elementI = elements[i].querySelector('.element-value');
        const elementJ = elements[j].querySelector('.element-value');
        
        elementI.classList.add('sorting-current');
        elementJ.classList.add('sorting-compared');
        
        // Check if this pair is incorrect
        const isIncorrect = incorrectPairs.some(pair => 
            (pair.index1 === i && pair.index2 === j) || 
            (pair.index1 === j && pair.index2 === i)
        );
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${isIncorrect ? 'active' : ''}">
                <strong>Step ${currentStep + 1}:</strong> Compare [${i}]="${myArray[i]}" and [${j}]="${myArray[j]}" - 
                ${isIncorrect ? 'NOT in order' : 'in correct order'}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            if (isIncorrect) {
                // Mark as incorrect
                elementI.classList.remove('sorting-current', 'sorting-compared');
                elementI.classList.add('sorted-incorrect');
                elementJ.classList.add('sorted-incorrect');
            } else {
                // Mark as correct
                elementI.classList.remove('sorting-current', 'sorting-compared');
                elementI.classList.add('sorted-correct');
                elementJ.classList.add('sorted-correct');
            }
            
            currentStep++;
            performValidationStep();
        }, 1500);
    }
    
    // Start validation process
    performValidationStep();
}

// NEW: Reset after Validation
function resetAfterValidation() {
    isValidationRunning = false;
    checkSortedBtn.disabled = false;
    
    // Remove validation visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    
    _oplog.info('Array sorting validation completed');
}

// NEW: Perform Partial Sort
function performPartialSort(k) {
    if (isPartialSortRunning) {
        _notify.warning('A partial sort operation is already in progress');
        return;
    }
    
    isPartialSortRunning = true;
    partialSortBtn.disabled = true;
    
    // Show partial sort visualization
    showPartialSortVisualization(k);
}

// NEW: Show Partial Sort Visualization
function showPartialSortVisualization(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Partial Sort - First ${k} Elements</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalPartialArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After Partial Sort</div>
            <div class="transformed-array-container" id="transformedPartialArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Partial Sort:</strong> Sorting first ${k} elements in ascending order</p>
            <p class="mb-0" id="partialSortExplanation">Starting partial sort...</p>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPartialSort" style="display: none;">
            <i class="fas fa-play me-1"></i>Continue with Partially Sorted Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPartialSort, 'originalPartialArray');
    renderArrayInContainer([...originalArrayForPartialSort], 'transformedPartialArray');
    
    performPartialSortAnimation(k);
}

// NEW: Perform Partial Sort Animation
function performPartialSortAnimation(k) {
    const originalContainer = document.getElementById('originalPartialArray');
    const transformedContainer = document.getElementById('transformedPartialArray');
    const explanation = document.getElementById('partialSortExplanation');
    const continueButton = document.getElementById('continueAfterPartialSort');
    
    const array = [...originalArrayForPartialSort];
    let sortedArray = [...array];
    
    // Perform selection sort on first k elements
    function performPartialSortStep(i) {
        if (i >= k) {
            // Partial sort completed
            explanation.innerHTML = `<strong>Partial Sort Completed!</strong> First ${k} elements are now sorted`;
            
            // Highlight the sorted portion
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            for (let j = 0; j < k; j++) {
                const valueDiv = transformedElements[j].querySelector('.element-value');
                valueDiv.classList.add('partial-sorted');
            }
            
            continueButton.style.display = 'block';
            const autoProceedTimer = setTimeout(() => {
                proceedWithPartialSort(sortedArray);
            }, 3000);
            
            continueButton.addEventListener('click', () => {
                clearTimeout(autoProceedTimer);
                proceedWithPartialSort(sortedArray);
            });
            
            return;
        }
        
        // Find minimum in the remaining unsorted portion (within first k elements)
        let minIndex = i;
        
        explanation.innerHTML = `Finding minimum in remaining unsorted portion (indices ${i} to ${k-1})`;
        
        // Highlight current search for minimum
        const originalElements = originalContainer.querySelectorAll('.array-element');
        for (let j = i; j < k; j++) {
            setTimeout(() => {
                const valueDiv = originalElements[j].querySelector('.element-value');
                valueDiv.classList.add('sorting-compared');
                
                if (j === i) {
                    valueDiv.classList.add('sorting-current');
                }
            }, (j - i) * 300);
        }
        
        setTimeout(() => {
            // Actually find the minimum
            for (let j = i + 1; j < k; j++) {
                const currentVal = parseFloat(sortedArray[j]);
                const minVal = parseFloat(sortedArray[minIndex]);
                
                if (!isNaN(currentVal) && !isNaN(minVal)) {
                    if (currentVal < minVal) minIndex = j;
                } else {
                    if (sortedArray[j] < sortedArray[minIndex]) minIndex = j;
                }
            }
            
            // Swap if needed
            if (minIndex !== i) {
                explanation.innerHTML = `Swapping elements at indices ${i} and ${minIndex}`;
                
                // Highlight the swap
                const valueDivI = originalElements[i].querySelector('.element-value');
                const valueDivMin = originalElements[minIndex].querySelector('.element-value');
                
                valueDivI.classList.remove('sorting-current');
                valueDivMin.classList.remove('sorting-compared');
                valueDivI.classList.add('sorting-swap');
                valueDivMin.classList.add('sorting-swap');
                
                // Perform swap
                [sortedArray[i], sortedArray[minIndex]] = [sortedArray[minIndex], sortedArray[i]];
                
                // Update transformed array
                renderArrayInContainer(sortedArray, 'transformedPartialArray');
                
                // Remove highlights and move to next step
                setTimeout(() => {
                    valueDivI.classList.remove('sorting-swap');
                    valueDivMin.classList.remove('sorting-swap');
                    performPartialSortStep(i + 1);
                }, 1000);
            } else {
                // No swap needed, move to next step
                explanation.innerHTML = `No swap needed - element at index ${i} is already the minimum`;
                
                // Remove highlights
                for (let j = i; j < k; j++) {
                    const valueDiv = originalElements[j].querySelector('.element-value');
                    valueDiv.classList.remove('sorting-current', 'sorting-compared', 'sorting-swap');
                }
                
                performPartialSortStep(i + 1);
            }
        }, (k - i) * 300 + 500);
    }
    
    // Start partial sort process
    performPartialSortStep(0);
}

// NEW: Proceed with Partial Sort
function proceedWithPartialSort(sortedArray) {
    // Apply the partial sort to the actual array
    myArray = sortedArray;
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPartialSortRunning = false;
    partialSortBtn.disabled = false;
    
    _oplog.success(`Partially sorted first ${originalArrayForPartialSort.length} elements`);
    _notify.success(`Partially sorted first ${originalArrayForPartialSort.length} elements successfully`);
    
    // Auto-reset after 10 seconds
    setTimeout(() => {
        resetAfterPartialSort();
    }, 10000);
}

// NEW: Reset after Partial Sort
function resetAfterPartialSort() {
    if (originalArrayForPartialSort.length === 0) {
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayForPartialSort];
    originalArrayForPartialSort = [];
    
    _render.refresh();
    updateStats();
    
    _oplog.info('Reset to original array after partial sort');
    _notify.info('Automatically reset to original array');
}
// NEW: Fixed-size Sliding Window Handler
