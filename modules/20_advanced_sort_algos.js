// ============================================================
// MODULE: ADVANCED SORT ALGORITHMS
// SelectionSort, InsertionSort, step-by-step visualization
// Lines in JS block: 16688–17309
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


function handleSelectionSort() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - already sorted');
        return;
    }
    
    if (isSelectionSortRunning) {
        _notify.warning('A selection sort operation is already in progress');
        return;
    }
    
    isSelectionSortRunning = true;
    selectionSortBtn.disabled = true;
    
    // Store original array
    originalArrayForSelectionSort = [...myArray];
    
    // Show selection sort visualization
    showSelectionSortVisualization();
}

// NEW: Insertion Sort Handler
function handleInsertionSort() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - already sorted');
        return;
    }
    
    if (isInsertionSortRunning) {
        _notify.warning('An insertion sort operation is already in progress');
        return;
    }
    
    isInsertionSortRunning = true;
    insertionSortBtn.disabled = true;
    
    // Store original array
    originalArrayForInsertionSort = [...myArray];
    
    // Show insertion sort visualization
    showInsertionSortVisualization();
}

// NEW: Show Selection Sort Visualization
function showSelectionSortVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Selection Sort Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSelectionArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Selection Sort Progress</div>
            <div class="transformed-array-container" id="transformedSelectionArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Selection Sort:</strong> Repeatedly find the minimum element and place it at the beginning</p>
            <p class="mb-0" id="selectionSortExplanation">Starting selection sort animation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="selectionSortStepsContainer">
            <h6 class="text-center">Selection Sort Steps</h6>
            <div class="steps-container" id="selectionSortSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSelectionSort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSelectionSort, 'originalSelectionArray');
    renderArrayInContainer([...originalArrayForSelectionSort], 'transformedSelectionArray');
    
    performSelectionSortAnimation();
}

// NEW: Show Insertion Sort Visualization
function showInsertionSortVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Insertion Sort Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalInsertionArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Insertion Sort Progress</div>
            <div class="transformed-array-container" id="transformedInsertionArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Insertion Sort:</strong> Build the sorted array one element at a time by inserting each element in its correct position</p>
            <p class="mb-0" id="insertionSortExplanation">Starting insertion sort animation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="insertionSortStepsContainer">
            <h6 class="text-center">Insertion Sort Steps</h6>
            <div class="steps-container" id="insertionSortSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterInsertionSort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForInsertionSort, 'originalInsertionArray');
    renderArrayInContainer([...originalArrayForInsertionSort], 'transformedInsertionArray');
    
    performInsertionSortAnimation();
}

// NEW: Perform Selection Sort Animation
function performSelectionSortAnimation() {
    const originalContainer = document.getElementById('originalSelectionArray');
    const transformedContainer = document.getElementById('transformedSelectionArray');
    const explanation = document.getElementById('selectionSortExplanation');
    const stepsContainer = document.getElementById('selectionSortSteps');
    const continueButton = document.getElementById('continueAfterSelectionSort');
    
    const array = [...originalArrayForSelectionSort];
    const n = array.length;
    let sortedArray = [...array];
    let currentPass = 0;
    let currentComparison = 0;
    let minIndex = 0;
    let totalSwaps = 0;
    
    // Convert array to numbers for comparison if possible
    const isNumeric = !array.some(item => isNaN(parseFloat(item)));
    
    function performSelectionSortStep() {
        if (currentPass >= n - 1) {
            // Sorting completed
            explanation.innerHTML = `<strong>Selection Sort Completed!</strong> Array sorted in ${n-1} passes with ${totalSwaps} swaps`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Selection sort completed! The array is now fully sorted.
                </div>
            `;
            
            // Highlight all elements as sorted
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                const valueDiv = el.querySelector('.element-value');
                setTimeout(() => {
                    valueDiv.classList.add('selection-sorted');
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return to original after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterSelectionSort();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSelectionSort);
            
            return;
        }
        
        if (currentComparison === 0) {
            // Start of a new pass
            minIndex = currentPass;
            explanation.innerHTML = `Pass ${currentPass + 1}: Finding minimum element in unsorted portion (indices ${currentPass} to ${n-1})`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Pass ${currentPass + 1}:</strong> Finding minimum element in unsorted portion
                </div>
            `;
            
            // Highlight current pass boundary
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            for (let i = 0; i < n; i++) {
                const valueDiv = transformedElements[i].querySelector('.element-value');
                valueDiv.classList.remove('selection-current', 'selection-min', 'selection-compared', 'selection-swap');
                
                if (i < currentPass) {
                    valueDiv.classList.add('selection-sorted');
                } else if (i === currentPass) {
                    valueDiv.classList.add('selection-current');
                }
            }
            
            currentComparison = currentPass + 1;
            performSelectionSortStep();
            return;
        }
        
        if (currentComparison >= n) {
            // Found minimum element for this pass
            explanation.innerHTML = `Pass ${currentPass + 1}: Minimum element found at index ${minIndex} (value: ${sortedArray[minIndex]})`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Pass ${currentPass + 1}:</strong> Minimum element found at index ${minIndex} (${sortedArray[minIndex]})
                </div>
            `;
            
            // Highlight the minimum element
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const minElement = transformedElements[minIndex].querySelector('.element-value');
            minElement.classList.remove('selection-compared');
            minElement.classList.add('selection-min');
            
            // Check if swap is needed
            if (minIndex !== currentPass) {
                explanation.innerHTML = `Pass ${currentPass + 1}: Swapping elements at indices ${currentPass} and ${minIndex}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Pass ${currentPass + 1}:</strong> Swapping ${sortedArray[currentPass]} (index ${currentPass}) with ${sortedArray[minIndex]} (index ${minIndex})
                    </div>
                `;
                
                // Animate the swap
                const currentElement = transformedElements[currentPass].querySelector('.element-value');
                minElement.classList.add('selection-swap');
                currentElement.classList.add('selection-swap');
                
                setTimeout(() => {
                    // Perform the swap
                    [sortedArray[currentPass], sortedArray[minIndex]] = [sortedArray[minIndex], sortedArray[currentPass]];
                    totalSwaps++;
                    
                    // Update the display
                    renderArrayInContainer(sortedArray, 'transformedSelectionArray');
                    
                    // Highlight the swapped elements
                    const newTransformedElements = transformedContainer.querySelectorAll('.array-element');
                    newTransformedElements[currentPass].querySelector('.element-value').classList.add('selection-sorted');
                    
                    currentPass++;
                    currentComparison = 0;
                    performSelectionSortStep();
                }, 1500);
            } else {
                // No swap needed
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Pass ${currentPass + 1}:</strong> Minimum element already at correct position, no swap needed
                    </div>
                `;
                
                const transformedElements = transformedContainer.querySelectorAll('.array-element');
                transformedElements[currentPass].querySelector('.element-value').classList.add('selection-sorted');
                
                currentPass++;
                currentComparison = 0;
                setTimeout(performSelectionSortStep, 1000);
            }
            
            return;
        }
        
        // Compare current element with minimum
        explanation.innerHTML = `Pass ${currentPass + 1}: Comparing element at index ${currentComparison} (${sortedArray[currentComparison]}) with current minimum at index ${minIndex} (${sortedArray[minIndex]})`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Pass ${currentPass + 1}:</strong> Comparing [${currentComparison}]="${sortedArray[currentComparison]}" with current minimum [${minIndex}]="${sortedArray[minIndex]}"
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Highlight elements being compared
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        const currentElement = transformedElements[currentComparison].querySelector('.element-value');
        const minElement = transformedElements[minIndex].querySelector('.element-value');
        
        currentElement.classList.add('selection-compared');
        minElement.classList.add('selection-min');
        
        // Compare values
        let isNewMin = false;
        if (isNumeric) {
            isNewMin = parseFloat(sortedArray[currentComparison]) < parseFloat(sortedArray[minIndex]);
        } else {
            isNewMin = sortedArray[currentComparison] < sortedArray[minIndex];
        }
        
        if (isNewMin) {
            explanation.innerHTML = `Pass ${currentPass + 1}: New minimum found at index ${currentComparison} (${sortedArray[currentComparison]})`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Pass ${currentPass + 1}:</strong> New minimum found! Updating minimum index to ${currentComparison}
                </div>
            `;
            
            minIndex = currentComparison;
        }
        
        setTimeout(() => {
            // Remove comparison highlights
            currentElement.classList.remove('selection-compared');
            minElement.classList.remove('selection-min');
            
            currentComparison++;
            performSelectionSortStep();
        }, 1500);
    }
    
    // Start selection sort process
    performSelectionSortStep();
}
// NEW: Insertion Sort Handler
function handleInsertionSort() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - already sorted');
        return;
    }
    
    if (isInsertionSortRunning) {
        _notify.warning('An insertion sort operation is already in progress');
        return;
    }
    
    isInsertionSortRunning = true;
    insertionSortBtn.disabled = true;
    
    // Store original array
    originalArrayForInsertionSort = [...myArray];
    
    // Show insertion sort visualization
    showInsertionSortVisualization();
}

// NEW: Show Insertion Sort Visualization
function showInsertionSortVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Insertion Sort Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalInsertionArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Insertion Sort Progress</div>
            <div class="transformed-array-container" id="transformedInsertionArray"></div>
        </div>
        
        <div class="sorting-explanation">
            <p class="mb-2"><strong>Insertion Sort:</strong> Builds the sorted array one element at a time</p>
            <p class="mb-0" id="insertionSortExplanation">Starting insertion sort...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="insertionSortStepsContainer">
            <h6 class="text-center">Insertion Sort Steps</h6>
            <div class="steps-container" id="insertionSortSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterInsertionSort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForInsertionSort, 'originalInsertionArray');
    renderArrayInContainer([...originalArrayForInsertionSort], 'transformedInsertionArray');
    
    performInsertionSortAnimation();
}

// NEW: Perform Insertion Sort Animation
function performInsertionSortAnimation() {
    const originalContainer = document.getElementById('originalInsertionArray');
    const transformedContainer = document.getElementById('transformedInsertionArray');
    const explanation = document.getElementById('insertionSortExplanation');
    const stepsContainer = document.getElementById('insertionSortSteps');
    const continueButton = document.getElementById('continueAfterInsertionSort');
    
    const array = [...originalArrayForInsertionSort];
    const n = array.length;
    let currentIndex = 1; // Start from second element
    
    function performInsertionStep() {
        if (currentIndex >= n) {
            // Sorting completed
            explanation.innerHTML = `<strong>Insertion Sort Completed!</strong> Array is now fully sorted.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Insertion sort completed! Array is now sorted.
                </div>
            `;
            
            // Highlight all elements as sorted
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                const valueDiv = el.querySelector('.element-value');
                setTimeout(() => {
                    valueDiv.classList.add('insertion-sorted');
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return to original after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterInsertionSort();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterInsertionSort);
            
            return;
        }
        
        const key = array[currentIndex];
        let j = currentIndex - 1;
        
        explanation.innerHTML = `Processing element at index ${currentIndex}: "${key}"`;
        
        // Highlight current key element
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        const keyElement = transformedElements[currentIndex].querySelector('.element-value');
        keyElement.classList.add('insertion-key');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex}:</strong> Processing element [${currentIndex}] = "${key}"
            </div>
        `;
        
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Start shifting elements
        performShiftStep(currentIndex, j, key);
    }
    
    function performShiftStep(currentIdx, compareIdx, keyValue) {
        if (compareIdx < 0) {
            // Found the position to insert
            array[compareIdx + 1] = keyValue;
            updateTransformedArray();
            
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const insertedElement = transformedElements[compareIdx + 1].querySelector('.element-value');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Insert:</strong> Inserting "${keyValue}" at position ${compareIdx + 1}
                </div>
            `;
            
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            insertedElement.classList.add('insertion-sorted');
            
            currentIndex++;
            setTimeout(performInsertionStep, 1000);
            return;
        }
        
        const compareValue = array[compareIdx];
        const shouldShift = parseFloat(compareValue) > parseFloat(keyValue);
        
        if (shouldShift) {
            // Shift element to the right
            explanation.innerHTML = `Shifting element "${compareValue}" from index ${compareIdx} to ${compareIdx + 1}`;
            
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const shiftElement = transformedElements[compareIdx].querySelector('.element-value');
            shiftElement.classList.add('insertion-shift');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Shift:</strong> "${compareValue}" > "${keyValue}", shifting right
                </div>
            `;
            
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            setTimeout(() => {
                array[compareIdx + 1] = array[compareIdx];
                updateTransformedArray();
                
                shiftElement.classList.remove('insertion-shift');
                
                performShiftStep(currentIdx, compareIdx - 1, keyValue);
            }, 1000);
        } else {
            // Found the position to insert
            array[compareIdx + 1] = keyValue;
            updateTransformedArray();
            
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const insertedElement = transformedElements[compareIdx + 1].querySelector('.element-value');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Insert:</strong> "${compareValue}" ≤ "${keyValue}", inserting at position ${compareIdx + 1}
                </div>
            `;
            
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            insertedElement.classList.add('insertion-sorted');
            
            currentIndex++;
            setTimeout(performInsertionStep, 1000);
        }
    }
    
    function updateTransformedArray() {
        renderArrayInContainer([...array], 'transformedInsertionArray');
    }
    
    function returnToOriginalAfterInsertionSort() {
        // Reset to original array
        myArray = [...originalArrayForInsertionSort];
        originalArrayForInsertionSort = [];
        isInsertionSortRunning = false;
        insertionSortBtn.disabled = false;
        
        // Return to normal view
        const mainContainer = document.getElementById('arrayContainer');
        mainContainer.innerHTML = '';
        _render.refresh();
        updateStats();
        
        _oplog.info('Insertion sort completed - returned to original array');
        _notify.success('Returned to original array after insertion sort');
    }
    
    // Start the insertion sort
    performInsertionStep();
}

// NEW: Return to Original after Selection Sort
function returnToOriginalAfterSelectionSort() {
    // Reset to original array
    myArray = [...originalArrayForSelectionSort];
    originalArrayForSelectionSort = [];
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSelectionSortRunning = false;
    selectionSortBtn.disabled = false;
    
    _oplog.info('Selection sort demonstration completed - returned to original array');
    _notify.success('Returned to original array after selection sort demonstration');
}

// NEW: Return to Original after Insertion Sort
function returnToOriginalAfterInsertionSort() {
    // Reset to original array
    myArray = [...originalArrayForInsertionSort];
    originalArrayForInsertionSort = [];
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isInsertionSortRunning = false;
    insertionSortBtn.disabled = false;
    
    _oplog.info('Insertion sort demonstration completed - returned to original array');
    _notify.success('Returned to original array after insertion sort demonstration');
}
// NEW: Handle Cyclic Shift Operation
