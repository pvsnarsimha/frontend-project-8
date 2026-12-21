// ============================================================
// MODULE: QUICKSORT / HEAPSORT / SPECIAL SORTS / STATS
// QuickSort, HeapSort, EvenOddSort, AbsoluteSort, PopFirst, ShiftRightInsert, Triplets, Quadruplets, then CheckMemoryAddress starts overlap with 25
// Lines in JS block: 22147–30098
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


function handleQuickSort() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - already sorted');
        return;
    }
    
    if (isQuickSortRunning) {
        _notify.warning('Quick sort is already in progress');
        return;
    }
    
    isQuickSortRunning = true;
    
    // Store original array
    originalArrayForQuickSort = [...myArray];
    
    // Show quick sort visualization
    showQuickSortVisualization();
}

// NEW: Heap Sort Handler
function handleHeapSort() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - already sorted');
        return;
    }
    
    if (isHeapSortRunning) {
        _notify.warning('Heap sort is already in progress');
        return;
    }
    
    isHeapSortRunning = true;
    
    // Store original array
    originalArrayForHeapSort = [...myArray];
    
    // Show heap sort visualization
    showHeapSortVisualization();
}
// NEW: Show Quick Sort Visualization
function showQuickSortVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Quick Sort Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalQuickSortArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Quick Sort Process</div>
            <div class="transformed-array-container" id="transformedQuickSortArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Quick Sort:</strong> Divide and conquer algorithm using pivots</p>
            <p class="mb-0" id="quickSortExplanation">Initializing quick sort...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="quickSortStepsContainer">
            <h6 class="text-center">Quick Sort Steps</h6>
            <div class="steps-container" id="quickSortSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterQuickSort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForQuickSort, 'originalQuickSortArray');
    renderArrayInContainer([...originalArrayForQuickSort], 'transformedQuickSortArray');
    
    performQuickSortAnimation();
}

// NEW: Show Heap Sort Visualization
function showHeapSortVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Heap Sort Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalHeapSortArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Heap Sort Process</div>
            <div class="transformed-array-container" id="transformedHeapSortArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Heap Sort:</strong> Build max heap and repeatedly extract maximum element</p>
            <p class="mb-0" id="heapSortExplanation">Initializing heap sort...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="heapSortStepsContainer">
            <h6 class="text-center">Heap Sort Steps</h6>
            <div class="steps-container" id="heapSortSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterHeapSort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForHeapSort, 'originalHeapSortArray');
    renderArrayInContainer([...originalArrayForHeapSort], 'transformedHeapSortArray');
    
    performHeapSortAnimation();
}
// NEW: Perform Quick Sort Animation
async function performQuickSortAnimation() {
    const originalContainer = document.getElementById('originalQuickSortArray');
    const transformedContainer = document.getElementById('transformedQuickSortArray');
    const explanation = document.getElementById('quickSortExplanation');
    const stepsContainer = document.getElementById('quickSortSteps');
    const continueButton = document.getElementById('continueAfterQuickSort');
    
    let array = [...originalArrayForQuickSort];
    let stepCount = 0;
    
    // Convert to numbers for comparison if possible
    const isNumeric = !array.some(item => isNaN(parseFloat(item)));
    
    async function quickSort(arr, low, high) {
        if (low < high) {
            stepCount++;
            explanation.innerHTML = `Step ${stepCount}: Partitioning subarray from index ${low} to ${high}`;
            
            // Highlight current subarray
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            for (let i = low; i <= high; i++) {
                transformedElements[i].querySelector('.element-value').classList.add('quick-sort-partition');
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${stepCount}:</strong> Partitioning subarray [${low}-${high}]
                </div>
            `;
            
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            const pivotIndex = await partition(arr, low, high);
            
            // Remove highlights
            for (let i = low; i <= high; i++) {
                transformedElements[i].querySelector('.element-value').classList.remove('quick-sort-partition');
            }
            
            await quickSort(arr, low, pivotIndex - 1);
            await quickSort(arr, pivotIndex + 1, high);
        } else if (low === high) {
            // Single element subarray is sorted
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements[low].querySelector('.element-value').classList.add('quick-sort-sorted');
        }
    }
    
    async function partition(arr, low, high) {
        // Choose last element as pivot
        const pivot = isNumeric ? parseFloat(arr[high]) : arr[high];
        let i = low - 1;
        
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        // Highlight pivot
        transformedElements[high].querySelector('.element-value').classList.add('quick-sort-pivot');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Partition:</strong> Pivot = ${arr[high]} at index ${high}
            </div>
        `;
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        for (let j = low; j < high; j++) {
            const currentVal = isNumeric ? parseFloat(arr[j]) : arr[j];
            const shouldSwap = isNumeric ? currentVal <= pivot : arr[j] <= pivot;
            
            // Highlight current element being compared
            transformedElements[j].querySelector('.element-value').classList.add('sorting-current');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Compare:</strong> arr[${j}]=${arr[j]} ${shouldSwap ? '≤' : '>'} pivot=${arr[high]}
                </div>
            `;
            
            await new Promise(resolve => setTimeout(resolve, 800));
            
            if (shouldSwap) {
                i++;
                
                if (i !== j) {
                    // Swap elements
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Swap:</strong> arr[${i}]=${arr[i]} ↔ arr[${j}]=${arr[j]}
                        </div>
                    `;
                    
                    // Highlight elements being swapped
                    transformedElements[i].querySelector('.element-value').classList.add('sorting-swap');
                    transformedElements[j].querySelector('.element-value').classList.add('sorting-swap');
                    
                    await new Promise(resolve => setTimeout(resolve, 500));
                    
                    [arr[i], arr[j]] = [arr[j], arr[i]];
                    renderArrayInContainer(arr, 'transformedQuickSortArray');
                    
                    await new Promise(resolve => setTimeout(resolve, 500));
                }
            }
            
            // Remove highlights
            transformedElements[j].querySelector('.element-value').classList.remove('sorting-current', 'sorting-swap');
            if (i >= 0) {
                transformedElements[i].querySelector('.element-value').classList.remove('sorting-swap');
            }
        }
        
        // Swap pivot with element at i+1
        if (i + 1 !== high) {
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final Swap:</strong> Moving pivot to correct position at index ${i + 1}
                </div>
            `;
            
            [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
            renderArrayInContainer(arr, 'transformedQuickSortArray');
        }
        
        // Remove pivot highlight and mark as sorted
        transformedElements[high].querySelector('.element-value').classList.remove('quick-sort-pivot');
        transformedElements[i + 1].querySelector('.element-value').classList.add('quick-sort-sorted');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Partition Complete:</strong> Pivot ${arr[i + 1]} at final position ${i + 1}
            </div>
        `;
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        return i + 1;
    }
    
    // Start quick sort
    await quickSort(array, 0, array.length - 1);
    
    // Algorithm completed
    explanation.innerHTML = `<strong>Quick Sort Completed!</strong> Array is now sorted.`;
    
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Final:</strong> Quick sort completed successfully!
        </div>
    `;
    
    continueButton.style.display = 'block';
    
    // Auto-return after 5 seconds
    setTimeout(() => {
        returnToOriginalAfterQuickSort();
    }, 5000);
    
    continueButton.addEventListener('click', returnToOriginalAfterQuickSort);
}

// NEW: Perform Heap Sort Animation
async function performHeapSortAnimation() {
    const originalContainer = document.getElementById('originalHeapSortArray');
    const transformedContainer = document.getElementById('transformedHeapSortArray');
    const explanation = document.getElementById('heapSortExplanation');
    const stepsContainer = document.getElementById('heapSortSteps');
    const continueButton = document.getElementById('continueAfterHeapSort');
    
    let array = [...originalArrayForHeapSort];
    let stepCount = 0;
    const n = array.length;
    
    // Convert to numbers for comparison if possible
    const isNumeric = !array.some(item => isNaN(parseFloat(item)));
    
    async function heapify(arr, n, i) {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        
        stepCount++;
        explanation.innerHTML = `Step ${stepCount}: Heapifying node at index ${i}`;
        
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        // Highlight current parent and children
        transformedElements[i].querySelector('.element-value').classList.add('heap-sort-parent');
        if (left < n) transformedElements[left].querySelector('.element-value').classList.add('heap-sort-child');
        if (right < n) transformedElements[right].querySelector('.element-value').classList.add('heap-sort-child');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${stepCount}:</strong> Heapifying node ${i} (value: ${arr[i]})
            </div>
        `;
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Check left child
        if (left < n) {
            const shouldSwap = isNumeric ? 
                parseFloat(arr[left]) > parseFloat(arr[largest]) : 
                arr[left] > arr[largest];
                
            if (shouldSwap) {
                largest = left;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Left Child:</strong> arr[${left}]=${arr[left]} > current largest
                    </div>
                `;
            }
        }
        
        // Check right child
        if (right < n) {
            const shouldSwap = isNumeric ? 
                parseFloat(arr[right]) > parseFloat(arr[largest]) : 
                arr[right] > arr[largest];
                
            if (shouldSwap) {
                largest = right;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Right Child:</strong> arr[${right}]=${arr[right]} > current largest
                    </div>
                `;
            }
        }
        
        // If largest is not root
        if (largest !== i) {
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Swap Needed:</strong> Swapping parent ${arr[i]} with child ${arr[largest]}
                </div>
            `;
            
            // Highlight swap
            transformedElements[i].querySelector('.element-value').classList.add('sorting-swap');
            transformedElements[largest].querySelector('.element-value').classList.add('sorting-swap');
            
            await new Promise(resolve => setTimeout(resolve, 800));
            
            [arr[i], arr[largest]] = [arr[largest], arr[i]];
            renderArrayInContainer(arr, 'transformedHeapSortArray');
            
            await new Promise(resolve => setTimeout(resolve, 800));
            
            // Recursively heapify the affected sub-tree
            await heapify(arr, n, largest);
        } else {
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Heapify Complete:</strong> Node ${i} satisfies heap property
                </div>
            `;
        }
        
        // Remove highlights and mark as heapified
        transformedElements[i].querySelector('.element-value').classList.remove('heap-sort-parent', 'sorting-swap');
        transformedElements[i].querySelector('.element-value').classList.add('heap-sort-heapified');
        if (left < n) transformedElements[left].querySelector('.element-value').classList.remove('heap-sort-child');
        if (right < n) transformedElements[right].querySelector('.element-value').classList.remove('heap-sort-child');
        
        await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    // Build max heap
    explanation.innerHTML = "Building max heap...";
    stepsContainer.innerHTML += `<div class="algorithm-step"><strong>Phase 1:</strong> Building Max Heap</div>`;
    
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        await heapify(array, n, i);
    }
    
    stepsContainer.innerHTML += `<div class="algorithm-step active"><strong>Max Heap Built:</strong> Heap construction complete</div>`;
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Extract elements from heap one by one
    explanation.innerHTML = "Extracting elements from heap...";
    stepsContainer.innerHTML += `<div class="algorithm-step"><strong>Phase 2:</strong> Sorting by Extraction</div>`;
    
    for (let i = n - 1; i > 0; i--) {
        stepCount++;
        explanation.innerHTML = `Step ${stepCount}: Moving current root to sorted position`;
        
        // Move current root to end
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Extract:</strong> Moving root ${array[0]} to sorted position ${i}
            </div>
        `;
        
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        transformedElements[0].querySelector('.element-value').classList.add('sorting-swap');
        transformedElements[i].querySelector('.element-value').classList.add('sorting-swap');
        
        await new Promise(resolve => setTimeout(resolve, 800));
        
        [array[0], array[i]] = [array[i], array[0]];
        renderArrayInContainer(array, 'transformedHeapSortArray');
        
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Mark the moved element as sorted
        transformedElements[i].querySelector('.element-value').classList.remove('sorting-swap');
        transformedElements[i].querySelector('.element-value').classList.add('quick-sort-sorted');
        
        // Call heapify on the reduced heap
        await heapify(array, i, 0);
    }
    
    // Mark first element as sorted
    const transformedElements = transformedContainer.querySelectorAll('.array-element');
    transformedElements[0].querySelector('.element-value').classList.add('quick-sort-sorted');
    
    // Algorithm completed
    explanation.innerHTML = `<strong>Heap Sort Completed!</strong> Array is now sorted.`;
    
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Final:</strong> Heap sort completed successfully!
        </div>
    `;
    
    continueButton.style.display = 'block';
    
    // Auto-return after 5 seconds
    setTimeout(() => {
        returnToOriginalAfterHeapSort();
    }, 5000);
    
    continueButton.addEventListener('click', returnToOriginalAfterHeapSort);
}
// NEW: Return to Original after Quick Sort
function returnToOriginalAfterQuickSort() {
    // Reset to original array
    myArray = [...originalArrayForQuickSort];
    originalArrayForQuickSort = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isQuickSortRunning = false;
    
    _oplog.info('Quick sort completed - returned to original array');
    _notify.success('Returned to original array after quick sort');
}

// NEW: Return to Original after Heap Sort
function returnToOriginalAfterHeapSort() {
    // Reset to original array
    myArray = [...originalArrayForHeapSort];
    originalArrayForHeapSort = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isHeapSortRunning = false;
    
    _oplog.info('Heap sort completed - returned to original array');
    _notify.success('Returned to original array after heap sort');
}
// NEW: Sort Even Before Odd Handler
function handleSortEvenBeforeOdd() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isEvenOddSortRunning) {
        _notify.warning('Even-odd sort is already in progress');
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
        _notify.danger('Even-odd sort requires all array elements to be numbers');
        return;
    }
    
    isEvenOddSortRunning = true;
    
    // Store original array
    originalArrayForSpecialSort = [...myArray];
    
    // Show even-odd sort visualization
    showEvenOddSortVisualization();
}
// NEW: Sort by Absolute Value Handler
function handleSortByAbsoluteValue() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isAbsoluteSortRunning) {
        _notify.warning('Absolute value sort is already in progress');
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
        _notify.danger('Absolute value sort requires all array elements to be numbers');
        return;
    }
    
    isAbsoluteSortRunning = true;
    
    // Store original array
    originalArrayForSpecialSort = [...myArray];
    
    // Show absolute value sort visualization
    showAbsoluteSortVisualization();
}

// NEW: Show Absolute Value Sort Visualization
function showAbsoluteSortVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Sort by Absolute Value</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSpecialArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Absolute Value Sorted Array</div>
            <div class="transformed-array-container" id="transformedSpecialArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Sort numbers by their absolute values (distance from zero)</p>
            <p class="mb-0" id="specialSortExplanation">Starting absolute value sort animation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="specialSortStepsContainer">
            <h6 class="text-center">Absolute Value Sort Steps</h6>
            <div class="steps-container" id="specialSortSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSpecialSort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSpecialSort, 'originalSpecialArray');
    renderArrayInContainer([...originalArrayForSpecialSort], 'transformedSpecialArray');
    
    performAbsoluteSortAnimation();
}

// NEW: Perform Absolute Value Sort Animation
function performAbsoluteSortAnimation() {
    const originalContainer = document.getElementById('originalSpecialArray');
    const transformedContainer = document.getElementById('transformedSpecialArray');
    const explanation = document.getElementById('specialSortExplanation');
    const stepsContainer = document.getElementById('specialSortSteps');
    const continueButton = document.getElementById('continueAfterSpecialSort');
    
    const arr = originalArrayForSpecialSort.map(val => parseFloat(val));
    let step = 0;
    
    // Create array with absolute values and original indices
    const elementsWithAbs = arr.map((value, index) => ({
        value: value,
        absValue: Math.abs(value),
        originalIndex: index
    }));
    
    function performAbsoluteStep(pass = 0, comparison = 0) {
        const n = elementsWithAbs.length;
        
        if (pass >= n - 1) {
            // Sorting completed
            explanation.innerHTML = `<strong>Absolute Value Sort Completed!</strong> Array sorted by absolute values.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Array sorted by absolute values (distance from zero)
                </div>
            `;
            
            // Highlight all elements
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                const value = parseFloat(el.querySelector('.element-value').textContent);
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('absolute-sorted');
                    if (value >= 0) {
                        el.querySelector('.element-value').classList.add('positive-value-sorted');
                    } else {
                        el.querySelector('.element-value').classList.add('negative-value-sorted');
                    }
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterSpecialSort();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSpecialSort);
            
            return;
        }
        
        if (comparison >= n - pass - 1) {
            // Pass completed
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Pass ${pass + 1} Complete:</strong> Largest absolute value bubbled to end
                </div>
            `;
            
            pass++;
            comparison = 0;
            performAbsoluteStep(pass, comparison);
            return;
        }
        
        step++;
        const i = comparison;
        const j = i + 1;
        
        explanation.innerHTML = `Step ${step}: Comparing |${elementsWithAbs[i].value}| and |${elementsWithAbs[j].value}|`;
        
        // Highlight elements being compared
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const elementI = originalElements[i].querySelector('.element-value');
        const elementJ = originalElements[j].querySelector('.element-value');
        
        elementI.classList.add('sorting-current');
        elementJ.classList.add('sorting-compared');
        
        // Compare absolute values
        const shouldSwap = elementsWithAbs[i].absValue > elementsWithAbs[j].absValue;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${shouldSwap ? 'active' : ''}">
                <strong>Step ${step}:</strong> |${elementsWithAbs[i].value}| = ${elementsWithAbs[i].absValue} 
                ${shouldSwap ? '>' : '<='} |${elementsWithAbs[j].value}| = ${elementsWithAbs[j].absValue}
                ${shouldSwap ? '→ SWAPPING' : '→ No swap needed'}
            </div>
        `;
        
        setTimeout(() => {
            if (shouldSwap) {
                // Perform swap
                explanation.innerHTML = `Step ${step}: Swapping based on absolute values`;
                
                [elementsWithAbs[i], elementsWithAbs[j]] = [elementsWithAbs[j], elementsWithAbs[i]];
                
                // Update array for display
                const currentArray = elementsWithAbs.map(item => item.value);
                renderArrayInContainer(currentArray, 'transformedSpecialArray');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Swap:</strong> Elements swapped based on absolute values
                    </div>
                `;
            }
            
            // Remove highlights
            elementI.classList.remove('sorting-current', 'sorting-compared');
            elementJ.classList.remove('sorting-current', 'sorting-compared');
            
            // Continue to next comparison
            comparison++;
            performAbsoluteStep(pass, comparison);
        }, 1500);
    }
    
    // Start absolute value sort process
    performAbsoluteStep();
}

// NEW: Show Even-Odd Sort Visualization
function showEvenOddSortVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Sort Even Numbers Before Odd Numbers</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSpecialArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Even-Odd Sorted Array</div>
            <div class="transformed-array-container" id="transformedSpecialArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Separate even numbers to the front, odd numbers to the back</p>
            <p class="mb-0" id="specialSortExplanation">Starting even-odd sort animation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="specialSortStepsContainer">
            <h6 class="text-center">Even-Odd Sort Steps</h6>
            <div class="steps-container" id="specialSortSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSpecialSort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSpecialSort, 'originalSpecialArray');
    renderArrayInContainer([...originalArrayForSpecialSort], 'transformedSpecialArray');
    
    performEvenOddSortAnimation();
}

// NEW: Show Absolute Value Sort Visualization
function showAbsoluteValueSortVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Sort by Absolute Value</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSpecialArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Absolute Value Sorted Array</div>
            <div class="transformed-array-container" id="transformedSpecialArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Absolute Value Sorting:</strong> Sorting numbers by their absolute values</p>
            <p class="mb-0" id="specialSortExplanation">Starting absolute value sort animation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="specialSortStepsContainer">
            <h6 class="text-center">Absolute Value Sorting Steps</h6>
            <div class="steps-container" id="specialSortSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSpecialSort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSpecialSort, 'originalSpecialArray');
    renderArrayInContainer([...originalArrayForSpecialSort], 'transformedSpecialArray');
    
    performAbsoluteValueSortAnimation();
}

// NEW: Perform Even-Odd Sort Animation
function performEvenOddSortAnimation() {
    const originalContainer = document.getElementById('originalSpecialArray');
    const transformedContainer = document.getElementById('transformedSpecialArray');
    const explanation = document.getElementById('specialSortExplanation');
    const stepsContainer = document.getElementById('specialSortSteps');
    const continueButton = document.getElementById('continueAfterSpecialSort');
    
    const arr = originalArrayForSpecialSort.map(val => parseFloat(val));
    let step = 0;
    let currentIndex = 0;
    let evenPointer = 0;
    
    function performEvenOddStep() {
        if (currentIndex >= arr.length) {
            // Sorting completed
            explanation.innerHTML = `<strong>Even-Odd Sort Completed!</strong> All even numbers moved to the front.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Even-odd sorting completed! ${evenPointer} even number(s) found.
                </div>
            `;
            
            // Highlight even and odd numbers differently
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                const value = parseFloat(el.querySelector('.element-value').textContent);
                setTimeout(() => {
                    if (value % 2 === 0) {
                        el.querySelector('.element-value').classList.add('even-number-sorted');
                    } else {
                        el.querySelector('.element-value').classList.add('odd-number-sorted');
                    }
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterSpecialSort();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSpecialSort);
            
            return;
        }
        
        step++;
        const currentValue = arr[currentIndex];
        const isEven = currentValue % 2 === 0;
        
        explanation.innerHTML = `Step ${step}: Checking element [${currentIndex}] = ${currentValue} - ${isEven ? 'EVEN' : 'ODD'}`;
        
        // Highlight current element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentIndex].querySelector('.element-value');
        currentElement.classList.add(isEven ? 'even-number' : 'odd-number');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${isEven ? 'active' : ''}">
                <strong>Step ${step}:</strong> [${currentIndex}] = ${currentValue} - ${isEven ? 'EVEN' : 'ODD'} number
                ${isEven ? `→ Moving to position ${evenPointer}` : '→ Staying in place'}
            </div>
        `;
        
        setTimeout(() => {
            if (isEven && currentIndex !== evenPointer) {
                // Move even number to the evenPointer position
                explanation.innerHTML = `Step ${step}: Moving even number ${currentValue} to position ${evenPointer}`;
                
                // Swap elements
                [arr[currentIndex], arr[evenPointer]] = [arr[evenPointer], arr[currentIndex]];
                
                // Update transformed array
                renderArrayInContainer(arr, 'transformedSpecialArray');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Move:</strong> Even number ${currentValue} moved from [${currentIndex}] to [${evenPointer}]
                    </div>
                `;
                
                evenPointer++;
                currentIndex++;
            } else if (isEven) {
                // Already in correct position
                evenPointer++;
                currentIndex++;
            } else {
                // Odd number, leave in place
                currentIndex++;
            }
            
            // Remove highlight
            currentElement.classList.remove('even-number', 'odd-number');
            
            // Continue to next step
            performEvenOddStep();
        }, 1500);
    }
    
    // Start even-odd sort process
    performEvenOddStep();
}

// NEW: Perform Absolute Value Sort Animation
function performAbsoluteSortAnimation() {
    const originalContainer = document.getElementById('originalSpecialArray');
    const transformedContainer = document.getElementById('transformedSpecialArray');
    const explanation = document.getElementById('specialSortExplanation');
    const stepsContainer = document.getElementById('specialSortSteps');
    const continueButton = document.getElementById('continueAfterSpecialSort');
    
    const arr = originalArrayForSpecialSort.map(val => parseFloat(val));
    let step = 0;
    
    // Create array with absolute values and original indices
    const elementsWithAbs = arr.map((value, index) => ({
        value: value,
        absValue: Math.abs(value),
        originalIndex: index
    }));
    
    function performAbsoluteStep(pass = 0, comparison = 0) {
        const n = elementsWithAbs.length;
        
        if (pass >= n - 1) {
            // Sorting completed
            explanation.innerHTML = `<strong>Absolute Value Sort Completed!</strong> Array sorted by absolute values.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Array sorted by absolute values (distance from zero)
                </div>
            `;
            
            // Highlight all elements
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                const value = parseFloat(el.querySelector('.element-value').textContent);
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('absolute-sorted');
                    if (value >= 0) {
                        el.querySelector('.element-value').classList.add('positive-value-sorted');
                    } else {
                        el.querySelector('.element-value').classList.add('negative-value-sorted');
                    }
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterSpecialSort();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSpecialSort);
            
            return;
        }
        
        if (comparison >= n - pass - 1) {
            // Pass completed
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Pass ${pass + 1} Complete:</strong> Largest absolute value bubbled to end
                </div>
            `;
            
            pass++;
            comparison = 0;
            performAbsoluteStep(pass, comparison);
            return;
        }
        
        step++;
        const i = comparison;
        const j = i + 1;
        
        explanation.innerHTML = `Step ${step}: Comparing |${elementsWithAbs[i].value}| and |${elementsWithAbs[j].value}|`;
        
        // Highlight elements being compared
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const elementI = originalElements[i].querySelector('.element-value');
        const elementJ = originalElements[j].querySelector('.element-value');
        
        elementI.classList.add('sorting-current');
        elementJ.classList.add('sorting-compared');
        
        // Compare absolute values
        const shouldSwap = elementsWithAbs[i].absValue > elementsWithAbs[j].absValue;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${shouldSwap ? 'active' : ''}">
                <strong>Step ${step}:</strong> |${elementsWithAbs[i].value}| = ${elementsWithAbs[i].absValue} 
                ${shouldSwap ? '>' : '<='} |${elementsWithAbs[j].value}| = ${elementsWithAbs[j].absValue}
                ${shouldSwap ? '→ SWAPPING' : '→ No swap needed'}
            </div>
        `;
        
        setTimeout(() => {
            if (shouldSwap) {
                // Perform swap
                explanation.innerHTML = `Step ${step}: Swapping based on absolute values`;
                
                [elementsWithAbs[i], elementsWithAbs[j]] = [elementsWithAbs[j], elementsWithAbs[i]];
                
                // Update array for display
                const currentArray = elementsWithAbs.map(item => item.value);
                renderArrayInContainer(currentArray, 'transformedSpecialArray');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Swap:</strong> Elements swapped based on absolute values
                    </div>
                `;
            }
            
            // Remove highlights
            elementI.classList.remove('sorting-current', 'sorting-compared');
            elementJ.classList.remove('sorting-current', 'sorting-compared');
            
            // Continue to next comparison
            comparison++;
            performAbsoluteStep(pass, comparison);
        }, 1500);
    }
    
    // Start absolute value sort process
    performAbsoluteStep();
}

// NEW: Return to Original after Special Sort
function returnToOriginalAfterSpecialSort() {
    // Reset to original array
    myArray = [...originalArrayForSpecialSort];
    originalArrayForSpecialSort = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset states
    isEvenOddSortRunning = false;
    isAbsoluteSortRunning = false;
    
    _oplog.info('Special sort completed - returned to original array');
    _notify.success('Returned to original array after special sort');
}
// NEW: Perform Absolute Value Sort Animation
function performAbsoluteSortAnimation() {
    const originalContainer = document.getElementById('originalSpecialArray');
    const transformedContainer = document.getElementById('transformedSpecialArray');
    const explanation = document.getElementById('specialSortExplanation');
    const stepsContainer = document.getElementById('specialSortSteps');
    const continueButton = document.getElementById('continueAfterSpecialSort');
    
    const arr = originalArrayForSpecialSort.map(val => parseFloat(val));
    let step = 0;
    
    // Create array with absolute values and original indices
    const elementsWithAbs = arr.map((value, index) => ({
        value: value,
        absValue: Math.abs(value),
        originalIndex: index
    }));
    
    function performAbsoluteStep(pass = 0, comparison = 0) {
        const n = elementsWithAbs.length;
        
        if (pass >= n - 1) {
            // Sorting completed
            explanation.innerHTML = `<strong>Absolute Value Sort Completed!</strong> Array sorted by absolute values.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Array sorted by absolute values (distance from zero)
                </div>
            `;
            
            // Highlight all elements
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                const value = parseFloat(el.querySelector('.element-value').textContent);
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('absolute-sorted');
                    if (value >= 0) {
                        el.querySelector('.element-value').classList.add('positive-value-sorted');
                    } else {
                        el.querySelector('.element-value').classList.add('negative-value-sorted');
                    }
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterSpecialSort();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSpecialSort);
            
            return;
        }
        
        if (comparison >= n - pass - 1) {
            // Pass completed
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Pass ${pass + 1} Complete:</strong> Largest absolute value bubbled to end
                </div>
            `;
            
            pass++;
            comparison = 0;
            performAbsoluteStep(pass, comparison);
            return;
        }
        
        step++;
        const i = comparison;
        const j = i + 1;
        
        explanation.innerHTML = `Step ${step}: Comparing |${elementsWithAbs[i].value}| and |${elementsWithAbs[j].value}|`;
        
        // Highlight elements being compared
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const elementI = originalElements[i].querySelector('.element-value');
        const elementJ = originalElements[j].querySelector('.element-value');
        
        elementI.classList.add('sorting-current');
        elementJ.classList.add('sorting-compared');
        
        // Compare absolute values
        const shouldSwap = elementsWithAbs[i].absValue > elementsWithAbs[j].absValue;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${shouldSwap ? 'active' : ''}">
                <strong>Step ${step}:</strong> |${elementsWithAbs[i].value}| = ${elementsWithAbs[i].absValue} 
                ${shouldSwap ? '>' : '<='} |${elementsWithAbs[j].value}| = ${elementsWithAbs[j].absValue}
                ${shouldSwap ? '→ SWAPPING' : '→ No swap needed'}
            </div>
        `;
        
        setTimeout(() => {
            if (shouldSwap) {
                // Perform swap
                explanation.innerHTML = `Step ${step}: Swapping based on absolute values`;
                
                [elementsWithAbs[i], elementsWithAbs[j]] = [elementsWithAbs[j], elementsWithAbs[i]];
                
                // Update array for display
                const currentArray = elementsWithAbs.map(item => item.value);
                renderArrayInContainer(currentArray, 'transformedSpecialArray');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Swap:</strong> Elements swapped based on absolute values
                    </div>
                `;
            }
            
            // Remove highlights
            elementI.classList.remove('sorting-current', 'sorting-compared');
            elementJ.classList.remove('sorting-current', 'sorting-compared');
            
            // Continue to next comparison
            comparison++;
            performAbsoluteStep(pass, comparison);
        }, 1500);
    }
    
    // Start absolute value sort process
    performAbsoluteStep();
}
// NEW: Return to Original after Special Sort
function returnToOriginalAfterSpecialSort() {
    // Reset to original array
    myArray = [...originalArrayForSpecialSort];
    originalArrayForSpecialSort = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset states
    isEvenOddSortRunning = false;
    isAbsoluteSortRunning = false;
    
    _oplog.info('Special sort completed - returned to original array');
    _notify.success('Returned to original array after special sort');
}
// NEW: Pop First Element Handler
function handlePopFirst() {
    if (myArray.length === 0) {
        // Show error message
        searchResults.innerHTML = `
            <p class="mb-1 text-danger"><strong>Error: No elements in array</strong></p>
            <p class="mb-0 text-danger">Array is empty. Please add elements first.</p>
        `;
        _notify.danger('Array is empty. Cannot pop first element.');
        _oplog.danger('Attempted to pop first element from empty array - failed');
        return;
    }
    
    const firstElement = myArray[0];
    
    // Highlight the first element before popping
    highlightElement(0, 'delete', () => {
        myArray.shift(); // Remove first element
        _render.refresh();
        updateStats();
        
        // Show success message
        searchResults.innerHTML = `
            <p class="mb-1 text-success"><strong>Success: First Element Popped</strong></p>
            <p class="mb-1">Popped Element: "${firstElement}"</p>
            <p class="mb-0">New array length: ${myArray.length}</p>
        `;
        
        _oplog.success(`Popped first element: "${firstElement}"`);
        _notify.success(`First element "${firstElement}" popped successfully`);
    });
}

// NEW: Shift Right for Insertion Handler
function handleShiftRightInsert() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Show input group
    shiftRightInsertGroup.style.display = 'block';
    insertShiftIndex.focus();
    
    _oplog.info('Started shift right for insertion operation');
}

// NEW: Confirm Shift Insert Handler
function handleConfirmShiftInsert() {
    const index = parseInt(insertShiftIndex.value);
    const value = insertShiftValue.value.trim();
    
    // Validation
    if (isNaN(index) || index < 0 || index > myArray.length) {
        _notify.danger(`Please enter a valid index between 0 and ${myArray.length}`);
        insertShiftIndex.focus();
        return;
    }
    
    if (value === '') {
        _notify.warning('Please enter a value to insert');
        insertShiftValue.focus();
        return;
    }
    
    // Store original array
    originalArrayForShiftInsert = [...myArray];
    
    // Hide input group
    shiftRightInsertGroup.style.display = 'none';
    insertShiftIndex.value = '';
    insertShiftValue.value = '';
    
    // Show shift right insertion visualization
    showShiftRightInsertVisualization(index, value);
}

// NEW: Cancel Shift Insert Handler
function handleCancelShiftInsert() {
    shiftRightInsertGroup.style.display = 'none';
    insertShiftIndex.value = '';
    insertShiftValue.value = '';
    _oplog.info('Cancelled shift right insertion operation');
}
// NEW: Show Shift Right Insert Visualization
function showShiftRightInsertVisualization(index, value) {
    isShiftInsertRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Shift Right for Insertion at Index ${index}</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalShiftInsertArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-right"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After Insertion with Shift</div>
            <div class="transformed-array-container" id="transformedShiftInsertArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Shift Right Process:</strong> Making space for new element at index ${index}</p>
            <p class="mb-0" id="shiftInsertExplanation">Starting shift right insertion...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="shiftInsertStepsContainer">
            <h6 class="text-center">Shift Right Insertion Steps</h6>
            <div class="steps-container" id="shiftInsertSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterShiftInsert" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForShiftInsert, 'originalShiftInsertArray');
    renderArrayInContainer([...originalArrayForShiftInsert], 'transformedShiftInsertArray');
    
    performShiftRightInsertAnimation(index, value);
}

// NEW: Perform Shift Right Insert Animation
function performShiftRightInsertAnimation(index, value) {
    const originalContainer = document.getElementById('originalShiftInsertArray');
    const transformedContainer = document.getElementById('transformedShiftInsertArray');
    const explanation = document.getElementById('shiftInsertExplanation');
    const stepsContainer = document.getElementById('shiftInsertSteps');
    const continueButton = document.getElementById('continueAfterShiftInsert');
    
    const array = [...originalArrayForShiftInsert];
    let currentStep = 0;
    
    function performShiftStep() {
        if (currentStep === 0) {
            // Step 1: Show original array
            explanation.innerHTML = `Step 1: Original array with ${array.length} elements`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Original array: [${array.join(', ')}]
                </div>
            `;
            currentStep++;
            setTimeout(performShiftStep, 1500);
            
        } else if (currentStep === 1) {
            // Step 2: Show where we're inserting
            explanation.innerHTML = `Step 2: Preparing to insert "${value}" at index ${index}`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 2:</strong> Will insert "${value}" at position ${index}
                </div>
            `;
            
            // Highlight the insertion point
            const originalElements = originalContainer.querySelectorAll('.array-element');
            if (index < originalElements.length) {
                originalElements[index].querySelector('.element-value').classList.add('warning-color');
            }
            
            currentStep++;
            setTimeout(performShiftStep, 2000);
            
        } else if (currentStep === 2) {
            // Step 3: Show shift right process
            explanation.innerHTML = `Step 3: Shifting elements from index ${index} to the right`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 3:</strong> Shifting elements right to make space
                </div>
            `;
            
            // Create new array with space for insertion
            const newArray = [...array];
            newArray.length += 1; // Increase array size
            
            // Shift elements to the right
            for (let i = newArray.length - 1; i > index; i--) {
                newArray[i] = newArray[i - 1];
            }
            
            // Update transformed array display
            renderArrayInContainer(newArray, 'transformedShiftInsertArray');
            
            // Highlight shifted elements
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            for (let i = index + 1; i < newArray.length; i++) {
                if (transformedElements[i]) {
                    transformedElements[i].querySelector('.element-value').classList.add('shift-highlight');
                }
            }
            
            currentStep++;
            setTimeout(performShiftStep, 2000);
            
        } else if (currentStep === 3) {
            // Step 4: Insert the new value
            explanation.innerHTML = `Step 4: Inserting "${value}" at index ${index}`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 4:</strong> Inserting new value "${value}" at position ${index}
                </div>
            `;
            
            // Create final array with inserted value
            const finalArray = [...array];
            finalArray.splice(index, 0, value); // Insert at specified index
            
            // Update transformed array display
            renderArrayInContainer(finalArray, 'transformedShiftInsertArray');
            
            // Highlight the inserted element
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            if (transformedElements[index]) {
                transformedElements[index].querySelector('.element-value').classList.add('create', 'bounce');
            }
            
            currentStep++;
            setTimeout(performShiftStep, 2000);
            
        } else if (currentStep === 4) {
            // Step 5: Show completion
            explanation.innerHTML = `<strong>Insertion Complete!</strong> Successfully inserted "${value}" at index ${index}`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 5:</strong> Insertion completed! Array length: ${array.length + 1}
                </div>
                <div class="algorithm-step active">
                    <strong>Result:</strong> New array: [${[...array].splice(index, 0, value) && [...array, value].join(', ')}]
                </div>
            `;
            
            // Update the actual array
            myArray.splice(index, 0, value);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterShiftInsert();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterShiftInsert);
        }
    }
    
    // Start the shift right process
    performShiftStep();
}

// NEW: Return to Original after Shift Insert
function returnToOriginalAfterShiftInsert() {
    // Reset to original array
    myArray = [...originalArrayForShiftInsert];
    originalArrayForShiftInsert = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isShiftInsertRunning = false;
    
    _oplog.info('Shift right insertion completed - returned to original array');
    _notify.success('Returned to original array after shift insertion');
}
// NEW: Find Triplets Handler
function handleFindTriplets() {
    const targetSum = parseInt(tripletSumInput.value);
    
    if (isNaN(targetSum)) {
        _notify.danger('Please enter a valid target sum');
        tripletSumInput.focus();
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
        _notify.danger('Triplet sum operations require all array elements to be numbers');
        return;
    }
    
    if (myArray.length < 3) {
        _notify.warning('Array must have at least 3 elements for triplet sum');
        return;
    }
    
    if (isTripletOperationRunning) {
        _notify.warning('A triplet operation is already in progress');
        return;
    }
    
    isTripletOperationRunning = true;
    
    // Store original array
    originalArrayForTriplet = [...myArray];
    
    // Perform triplet sum visualization
    performTripletSumVisualization(targetSum);
}

// NEW: Find Quadruplets Handler
function handleFindQuadruplets() {
    const targetSum = parseInt(quadrupletSumInput.value);
    
    if (isNaN(targetSum)) {
        _notify.danger('Please enter a valid target sum');
        quadrupletSumInput.focus();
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
        _notify.danger('Quadruplet sum operations require all array elements to be numbers');
        return;
    }
    
    if (myArray.length < 4) {
        _notify.warning('Array must have at least 4 elements for quadruplet sum');
        return;
    }
    
    if (isQuadrupletOperationRunning) {
        _notify.warning('A quadruplet operation is already in progress');
        return;
    }
    
    isQuadrupletOperationRunning = true;
    
    // Store original array
    originalArrayForQuadruplet = [...myArray];
    
    // Perform quadruplet sum visualization
    performQuadrupletSumVisualization(targetSum);
}

// NEW: Perform Triplet Sum Visualization
function performTripletSumVisualization(targetSum) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Triplet Sum (Target = ${targetSum})</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalTripletArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find all unique triplets that sum to ${targetSum}</p>
            <p class="mb-0" id="tripletExplanation">Initializing triplet search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="tripletStepsContainer">
            <h6 class="text-center">Triplet Search Steps</h6>
            <div class="steps-container" id="tripletSteps"></div>
        </div>
        
        <div class="triplet-results mt-3" id="tripletResults" style="display: none;">
            <h6 class="text-center">Found Triplets</h6>
            <div id="tripletsList" class="mt-2"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterTriplet" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForTriplet, 'originalTripletArray');
    
    executeTripletSumAlgorithm(targetSum);
}

// NEW: Execute Triplet Sum Algorithm with Animation
function executeTripletSumAlgorithm(targetSum) {
    const arrayContainer = document.getElementById('originalTripletArray');
    const explanation = document.getElementById('tripletExplanation');
    const stepsContainer = document.getElementById('tripletSteps');
    const tripletResults = document.getElementById('tripletResults');
    const tripletsList = document.getElementById('tripletsList');
    const continueButton = document.getElementById('continueAfterTriplet');
    
    const arr = originalArrayForTriplet.map(val => parseFloat(val));
    const sortedArr = [...arr].sort((a, b) => a - b);
    const triplets = [];
    let step = 0;
    
    function executeTripletStep(i) {
        if (i >= sortedArr.length - 2) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Triplet Search Completed!</strong> Found ${triplets.length} unique triplets.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Triplet search completed. Found ${triplets.length} unique triplets.
                </div>
            `;
            
            // Display results
            if (triplets.length > 0) {
                tripletResults.style.display = 'block';
                tripletsList.innerHTML = '';
                triplets.forEach((triplet, index) => {
                    const tripletElement = document.createElement('div');
                    tripletElement.className = 'triplet-item';
                    tripletElement.textContent = `[${triplet.join(', ')}]`;
                    tripletsList.appendChild(tripletElement);
                });
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterTriplet();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterTriplet);
            
            return;
        }
        
        // Skip duplicates
        if (i > 0 && sortedArr[i] === sortedArr[i - 1]) {
            executeTripletStep(i + 1);
            return;
        }
        
        step++;
        explanation.innerHTML = `Step ${step}: Fixing element at index ${i} = ${sortedArr[i]}`;
        
        // Highlight current fixed element
        const elements = arrayContainer.querySelectorAll('.array-element');
        const originalIndex = arr.indexOf(sortedArr[i]);
        elements[originalIndex].querySelector('.element-value').classList.add('triplet-current');
        
        let left = i + 1;
        let right = sortedArr.length - 1;
        let innerStep = 0;
        
        function executeInnerTripletStep() {
            if (left >= right) {
                // Move to next fixed element
                elements[originalIndex].querySelector('.element-value').classList.remove('triplet-current');
                executeTripletStep(i + 1);
                return;
            }
            
            innerStep++;
            const currentSum = sortedArr[i] + sortedArr[left] + sortedArr[right];
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}.${innerStep}:</strong> Checking [${i}]=${sortedArr[i]}, [${left}]=${sortedArr[left]}, [${right}]=${sortedArr[right]} → Sum = ${currentSum}
                </div>
            `;
            
            // Highlight current triplet being checked
            const leftOriginalIndex = arr.indexOf(sortedArr[left]);
            const rightOriginalIndex = arr.indexOf(sortedArr[right]);
            
            elements[leftOriginalIndex].querySelector('.element-value').classList.add('triplet-highlight');
            elements[rightOriginalIndex].querySelector('.element-value').classList.add('triplet-highlight');
            
            setTimeout(() => {
                if (currentSum === targetSum) {
                    // Found a triplet
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>FOUND TRIPLET:</strong> [${sortedArr[i]}, ${sortedArr[left]}, ${sortedArr[right]}] = ${targetSum}
                        </div>
                    `;
                    
                    triplets.push([sortedArr[i], sortedArr[left], sortedArr[right]]);
                    
                    // Highlight the found triplet
                    elements[originalIndex].querySelector('.element-value').classList.add('success-color');
                    elements[leftOriginalIndex].querySelector('.element-value').classList.add('success-color');
                    elements[rightOriginalIndex].querySelector('.element-value').classList.add('success-color');
                    
                    // Skip duplicates
                    while (left < right && sortedArr[left] === sortedArr[left + 1]) left++;
                    while (left < right && sortedArr[right] === sortedArr[right - 1]) right--;
                    
                    left++;
                    right--;
                } else if (currentSum < targetSum) {
                    left++;
                } else {
                    right--;
                }
                
                // Remove temporary highlights
                elements[leftOriginalIndex].querySelector('.element-value').classList.remove('triplet-highlight');
                elements[rightOriginalIndex].querySelector('.element-value').classList.remove('triplet-highlight');
                
                executeInnerTripletStep();
            }, 1500);
        }
        
        executeInnerTripletStep();
    }
    
    // Start triplet search
    executeTripletStep(0);
}

// NEW: Perform Quadruplet Sum Visualization
function performQuadrupletSumVisualization(targetSum) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Quadruplet Sum (Target = ${targetSum})</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalQuadrupletArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find all unique quadruplets that sum to ${targetSum}</p>
            <p class="mb-0" id="quadrupletExplanation">Initializing quadruplet search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="quadrupletStepsContainer">
            <h6 class="text-center">Quadruplet Search Steps</h6>
            <div class="steps-container" id="quadrupletSteps"></div>
        </div>
        
        <div class="quadruplet-results mt-3" id="quadrupletResults" style="display: none;">
            <h6 class="text-center">Found Quadruplets</h6>
            <div id="quadrupletsList" class="mt-2"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterQuadruplet" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForQuadruplet, 'originalQuadrupletArray');
    
    executeQuadrupletSumAlgorithm(targetSum);
}

// NEW: Execute Quadruplet Sum Algorithm with Animation
function executeQuadrupletSumAlgorithm(targetSum) {
    const arrayContainer = document.getElementById('originalQuadrupletArray');
    const explanation = document.getElementById('quadrupletExplanation');
    const stepsContainer = document.getElementById('quadrupletSteps');
    const quadrupletResults = document.getElementById('quadrupletResults');
    const quadrupletsList = document.getElementById('quadrupletsList');
    const continueButton = document.getElementById('continueAfterQuadruplet');
    
    const arr = originalArrayForQuadruplet.map(val => parseFloat(val));
    const sortedArr = [...arr].sort((a, b) => a - b);
    const quadruplets = [];
    let step = 0;
    
    function executeQuadrupletStep(i) {
        if (i >= sortedArr.length - 3) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Quadruplet Search Completed!</strong> Found ${quadruplets.length} unique quadruplets.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Quadruplet search completed. Found ${quadruplets.length} unique quadruplets.
                </div>
            `;
            
            // Display results
            if (quadruplets.length > 0) {
                quadrupletResults.style.display = 'block';
                quadrupletsList.innerHTML = '';
                quadruplets.forEach((quadruplet, index) => {
                    const quadrupletElement = document.createElement('div');
                    quadrupletElement.className = 'quadruplet-item';
                    quadrupletElement.textContent = `[${quadruplet.join(', ')}]`;
                    quadrupletsList.appendChild(quadrupletElement);
                });
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterQuadruplet();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterQuadruplet);
            
            return;
        }
        
        // Skip duplicates
        if (i > 0 && sortedArr[i] === sortedArr[i - 1]) {
            executeQuadrupletStep(i + 1);
            return;
        }
        
        step++;
        explanation.innerHTML = `Step ${step}: Fixing first element at index ${i} = ${sortedArr[i]}`;
        
        // Highlight current fixed element
        const elements = arrayContainer.querySelectorAll('.array-element');
        const originalIndex = arr.indexOf(sortedArr[i]);
        elements[originalIndex].querySelector('.element-value').classList.add('quadruplet-current');
        
        function executeInnerQuadrupletStep(j) {
            if (j >= sortedArr.length - 2) {
                // Move to next fixed element
                elements[originalIndex].querySelector('.element-value').classList.remove('quadruplet-current');
                executeQuadrupletStep(i + 1);
                return;
            }
            
            // Skip duplicates for second element
            if (j > i + 1 && sortedArr[j] === sortedArr[j - 1]) {
                executeInnerQuadrupletStep(j + 1);
                return;
            }
            
            const innerStep = step + '.' + (j - i);
            explanation.innerHTML = `Step ${innerStep}: Fixing elements at [${i}]=${sortedArr[i]}, [${j}]=${sortedArr[j]}`;
            
            // Highlight second fixed element
            const jOriginalIndex = arr.indexOf(sortedArr[j]);
            elements[jOriginalIndex].querySelector('.element-value').classList.add('quadruplet-current');
            
            let left = j + 1;
            let right = sortedArr.length - 1;
            let innerInnerStep = 0;
            
            function executeInnerInnerQuadrupletStep() {
                if (left >= right) {
                    // Move to next second element
                    elements[jOriginalIndex].querySelector('.element-value').classList.remove('quadruplet-current');
                    executeInnerQuadrupletStep(j + 1);
                    return;
                }
                
                innerInnerStep++;
                const currentSum = sortedArr[i] + sortedArr[j] + sortedArr[left] + sortedArr[right];
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${innerStep}.${innerInnerStep}:</strong> Checking [${i}]=${sortedArr[i]}, [${j}]=${sortedArr[j]}, [${left}]=${sortedArr[left]}, [${right}]=${sortedArr[right]} → Sum = ${currentSum}
                    </div>
                `;
                
                // Highlight current quadruplet being checked
                const leftOriginalIndex = arr.indexOf(sortedArr[left]);
                const rightOriginalIndex = arr.indexOf(sortedArr[right]);
                
                elements[leftOriginalIndex].querySelector('.element-value').classList.add('quadruplet-highlight');
                elements[rightOriginalIndex].querySelector('.element-value').classList.add('quadruplet-highlight');
                
                setTimeout(() => {
                    if (currentSum === targetSum) {
                        // Found a quadruplet
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>FOUND QUADRUPLET:</strong> [${sortedArr[i]}, ${sortedArr[j]}, ${sortedArr[left]}, ${sortedArr[right]}] = ${targetSum}
                            </div>
                        `;
                        
                        quadruplets.push([sortedArr[i], sortedArr[j], sortedArr[left], sortedArr[right]]);
                        
                        // Highlight the found quadruplet
                        elements[originalIndex].querySelector('.element-value').classList.add('success-color');
                        elements[jOriginalIndex].querySelector('.element-value').classList.add('success-color');
                        elements[leftOriginalIndex].querySelector('.element-value').classList.add('success-color');
                        elements[rightOriginalIndex].querySelector('.element-value').classList.add('success-color');
                        
                        // Skip duplicates
                        while (left < right && sortedArr[left] === sortedArr[left + 1]) left++;
                        while (left < right && sortedArr[right] === sortedArr[right - 1]) right--;
                        
                        left++;
                        right--;
                    } else if (currentSum < targetSum) {
                        left++;
                    } else {
                        right--;
                    }
                    
                    // Remove temporary highlights
                    elements[leftOriginalIndex].querySelector('.element-value').classList.remove('quadruplet-highlight');
                    elements[rightOriginalIndex].querySelector('.element-value').classList.remove('quadruplet-highlight');
                    
                    executeInnerInnerQuadrupletStep();
                }, 1500);
            }
            
            executeInnerInnerQuadrupletStep();
        }
        
        executeInnerQuadrupletStep(i + 1);
    }
    
    // Start quadruplet search
    executeQuadrupletStep(0);
}

// NEW: Return to Original after Triplet Operation
function returnToOriginalAfterTriplet() {
    // Reset to original array
    myArray = [...originalArrayForTriplet];
    originalArrayForTriplet = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isTripletOperationRunning = false;
    
    // Clear input
    tripletSumInput.value = '';
    
    _oplog.info('Triplet sum operation completed - returned to original array');
    _notify.success('Returned to original array after triplet sum operation');
}

// NEW: Return to Original after Quadruplet Operation
function returnToOriginalAfterQuadruplet() {
    // Reset to original array
    myArray = [...originalArrayForQuadruplet];
    originalArrayForQuadruplet = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isQuadrupletOperationRunning = false;
    
    // Clear input
    quadrupletSumInput.value = '';
    
    _oplog.info('Quadruplet sum operation completed - returned to original array');
    _notify.success('Returned to original array after quadruplet sum operation');
}
// NEW: Equilibrium Point Handler
function handleEquilibriumPoint() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isEquilibriumRunning) {
        _notify.warning('Equilibrium point search is already in progress');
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
        _notify.danger('Equilibrium point calculation requires all array elements to be numbers');
        return;
    }
    
    isEquilibriumRunning = true;
    
    // Store original array
    originalArrayForEquilibrium = [...myArray];
    
    // Show equilibrium point visualization
    showEquilibriumVisualization();
}
// NEW: Show Equilibrium Visualization
function showEquilibriumVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Equilibrium Point Detection</h5>
        
        <div class="array-group">
            <div class="array-label">Array</div>
            <div class="original-array-container" id="equilibriumArray"></div>
        </div>
        
        <div class="equilibrium-explanation">
            <p class="mb-2"><strong>Equilibrium Point:</strong> Find index where sum of left elements equals sum of right elements</p>
            <p class="mb-0" id="equilibriumExplanation">Initializing equilibrium point search...</p>
        </div>
        
        <div class="equilibrium-stats" id="equilibriumStats">
            <div class="equilibrium-stat">
                <div>Left Sum</div>
                <div class="equilibrium-stat-value" id="leftSumValue">0</div>
            </div>
            <div class="equilibrium-stat">
                <div>Right Sum</div>
                <div class="equilibrium-stat-value" id="rightSumValue">0</div>
            </div>
            <div class="equilibrium-stat">
                <div>Current Index</div>
                <div class="equilibrium-stat-value" id="currentIndexValue">-</div>
            </div>
        </div>
        
        <div class="algorithm-steps mt-3" id="equilibriumStepsContainer">
            <h6 class="text-center">Equilibrium Point Algorithm Steps</h6>
            <div class="steps-container" id="equilibriumSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterEquilibrium" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForEquilibrium, 'equilibriumArray');
    
    performEquilibriumAlgorithm();
}
// NEW: Perform Equilibrium Algorithm with Animation
function performEquilibriumAlgorithm() {
    const arrayContainer = document.getElementById('equilibriumArray');
    const explanation = document.getElementById('equilibriumExplanation');
    const stepsContainer = document.getElementById('equilibriumSteps');
    const leftSumValue = document.getElementById('leftSumValue');
    const rightSumValue = document.getElementById('rightSumValue');
    const currentIndexValue = document.getElementById('currentIndexValue');
    const continueButton = document.getElementById('continueAfterEquilibrium');
    
    const arr = originalArrayForEquilibrium.map(val => parseFloat(val));
    const n = arr.length;
    
    // Calculate total sum first
    const totalSum = arr.reduce((sum, val) => sum + val, 0);
    let leftSum = 0;
    let equilibriumFound = false;
    let equilibriumIndex = -1;
    let currentIndex = 0;
    
    function performEquilibriumStep() {
        if (currentIndex >= n) {
            // Algorithm completed
            if (!equilibriumFound) {
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> No equilibrium point found in the array.`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Final:</strong> No equilibrium point exists in the array
                    </div>
                `;
            } else {
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> Equilibrium point found at index ${equilibriumIndex} (1-based position: ${equilibriumIndex + 1})`;
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterEquilibrium();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterEquilibrium);
            
            return;
        }
        
        // Update current index display
        currentIndexValue.textContent = currentIndex;
        
        // Calculate right sum for current index
        const rightSum = totalSum - leftSum - arr[currentIndex];
        
        // Update sum displays
        leftSumValue.textContent = leftSum;
        rightSumValue.textContent = rightSum;
        
        // Highlight current elements
        const elements = arrayContainer.querySelectorAll('.array-element');
        
        // Reset all highlights first
        elements.forEach(el => {
            const valueDiv = el.querySelector('.element-value');
            valueDiv.classList.remove('equilibrium-left', 'equilibrium-right', 'equilibrium-point');
        });
        
        // Highlight left elements (0 to currentIndex-1)
        for (let i = 0; i < currentIndex; i++) {
            elements[i].querySelector('.element-value').classList.add('equilibrium-left');
        }
        
        // Highlight right elements (currentIndex+1 to n-1)
        for (let i = currentIndex + 1; i < n; i++) {
            elements[i].querySelector('.element-value').classList.add('equilibrium-right');
        }
        
        // Highlight current element
        elements[currentIndex].querySelector('.element-value').classList.add('equilibrium-point');
        
        // Update explanation
        explanation.innerHTML = `Checking index ${currentIndex}: Left Sum = ${leftSum}, Right Sum = ${rightSum}`;
        
        // Add step to steps container
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${leftSum === rightSum ? 'active' : ''}">
                <strong>Step ${currentIndex + 1}:</strong> Index ${currentIndex} - 
                Left Sum: ${leftSum}, Right Sum: ${rightSum} - 
                ${leftSum === rightSum ? 'EQUILIBRIUM FOUND!' : 'Not equal'}
            </div>
        `;
        
        // Scroll to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Check if equilibrium found
        if (leftSum === rightSum) {
            equilibriumFound = true;
            equilibriumIndex = currentIndex;
            
            // Special highlight for equilibrium point
            elements[currentIndex].querySelector('.element-value').classList.add('equilibrium-point');
            
            setTimeout(() => {
                explanation.innerHTML = `<strong>EQUILIBRIUM FOUND!</strong> At index ${currentIndex} (1-based position: ${currentIndex + 1})`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>SUCCESS:</strong> Equilibrium point found at position ${currentIndex + 1}!
                    </div>
                `;
                
                // Move to next step after showing success
                setTimeout(() => {
                    leftSum += arr[currentIndex];
                    currentIndex++;
                    performEquilibriumStep();
                }, 2000);
            }, 1500);
        } else {
            // Continue to next index
            setTimeout(() => {
                leftSum += arr[currentIndex];
                currentIndex++;
                performEquilibriumStep();
            }, 1500);
        }
    }
    
    // Add initial explanation
    stepsContainer.innerHTML += `
        <div class="algorithm-step">
            <strong>Algorithm:</strong> For each index i, check if sum(arr[0..i-1]) == sum(arr[i+1..n-1])
        </div>
        <div class="algorithm-step">
            <strong>Total Array Sum:</strong> ${totalSum}
        </div>
    `;
    
    // Start the algorithm
    performEquilibriumStep();
}
// NEW: Return to Original after Equilibrium
function returnToOriginalAfterEquilibrium() {
    // Reset to original array
    myArray = [...originalArrayForEquilibrium];
    originalArrayForEquilibrium = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isEquilibriumRunning = false;
    
    _oplog.info('Equilibrium point search completed - returned to original array');
    _notify.success('Returned to original array after equilibrium point search');
}
// NEW: Container With Most Water Handler
function handleContainerWithMostWater() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isWaterProblemRunning) {
        _notify.warning('A water problem is already in progress');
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
        _notify.danger('Water problems require all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForWater = [...myArray];
    
    // Show container with most water visualization
    showContainerWithMostWaterVisualization();
}

// NEW: Trapping Rain Water Handler
function handleTrappingRainWater() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isWaterProblemRunning) {
        _notify.warning('A water problem is already in progress');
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
        _notify.danger('Water problems require all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForWater = [...myArray];
    
    // Show trapping rain water visualization
    showTrappingRainWaterVisualization();
}
// ===================================================================
// WATER WORLD — redesigned Container With Most Water (LC 11)
//               and Trapping Rain Water (LC 42) visualizers
// ===================================================================
const __ww = {
    kind: 'cmw', data: [], speed: 1, mode: 'play', waiter: null, running: false, guess: null,
    solved: { cmw: {}, trw: {} },
    el(id) { return document.getElementById(id); },
    alive() { return !!document.getElementById('wwStage'); },
    sleep(ms) { return new Promise((res, rej) => setTimeout(() => __ww.alive() ? res() : rej('gone'), ms / __ww.speed)); },
    gate(ms) {
        if (!__ww.alive()) return Promise.reject('gone');
        if (__ww.mode === 'step') return new Promise(res => { __ww.waiter = res; const b = __ww.el('wwNext'); if (b) b.classList.add('glow'); });
        return __ww.sleep(ms);
    },
    challenges: {
        cmw: [
            { a: [1, 8, 6, 2, 5, 4, 8, 3, 7], t: 'LeetCode classic', h: 'The famous one!' },
            { a: [1, 1], t: 'Tiny pond', h: 'Only 2 walls' },
            { a: [4, 3, 2, 1, 4], t: 'Far apart', h: 'Width matters!' },
            { a: [1, 2, 1], t: 'Tall middle', h: 'Height isn\'t everything' },
            { a: [2, 3, 4, 5, 18, 17, 6], t: 'Twin towers', h: 'Two giants, side by side' }
        ],
        trw: [
            { a: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], t: 'LeetCode classic', h: 'The famous one!' },
            { a: [4, 2, 0, 3, 2, 5], t: 'Bumpy valley', h: 'Deep holes' },
            { a: [3, 0, 3], t: 'Single cup', h: 'Warm-up' },
            { a: [1, 2, 3, 4, 5], t: 'Staircase', h: 'Does water stay?' },
            { a: [5, 0, 0, 0, 5], t: 'Swimming pool', h: 'Fill it up! 🏊' }
        ]
    }
};

function __wwStyles() {
    if (document.getElementById('ww-styles')) return;
    const s = document.createElement('style');
    s.id = 'ww-styles';
    s.textContent = `
.ww{font-family:'Segoe UI',system-ui,sans-serif;color:#1e293b;max-width:960px;margin:0 auto;padding:6px}
.ww-hero{display:flex;gap:18px;align-items:center;color:#fff;border-radius:18px;padding:18px 22px;position:relative;overflow:hidden;box-shadow:0 10px 30px rgba(3,105,161,.35)}
.ww-hero.cmw{background:linear-gradient(135deg,#0c4a6e,#0369a1 55%,#0891b2)}
.ww-hero.trw{background:linear-gradient(135deg,#1e293b,#334155 50%,#0f766e)}
.ww-hero:after{content:'〰〰〰';position:absolute;bottom:-14px;left:0;right:0;font-size:46px;letter-spacing:4px;opacity:.12;white-space:nowrap}
.ww-face{font-size:54px;line-height:1;animation:wwBob 2.4s ease-in-out infinite;cursor:pointer;user-select:none;filter:drop-shadow(0 6px 8px rgba(0,0,0,.3))}
.ww-face.happy{animation:wwJump .7s ease 2}.ww-face.sad{animation:wwShake .5s ease 2}.ww-face.think{animation:wwTilt 1s ease-in-out infinite}
.ww-hero h4{margin:0;font-weight:800}
.ww-tag{background:#fde047;color:#0c4a6e;font-size:11px;font-weight:800;padding:3px 9px;border-radius:20px;margin-left:8px;vertical-align:middle}
.ww-bubble{margin-top:8px;background:#fff;color:#0c4a6e;padding:8px 14px;border-radius:14px;font-weight:600;font-size:14px;display:inline-block;position:relative;max-width:640px}
.ww-bubble:before{content:'';position:absolute;left:-8px;top:12px;border:8px solid transparent;border-right-color:#fff;border-left:0}
.ww-bubble.pop{animation:wwPop .35s ease}
.ww-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin:14px 0}
.ww-card{background:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 4px 14px rgba(15,23,42,.08);border:1px solid #e2e8f0}
.ww-card h6{font-weight:800;color:#0369a1;margin-bottom:6px}
.ww-card p{font-size:13px;margin:0 0 4px}
.ww-k{font-family:'JetBrains Mono',monospace;background:#e0f2fe;color:#075985;border-radius:6px;padding:1px 7px;font-weight:700;white-space:nowrap}
.ww-guess{background:linear-gradient(135deg,#f0f9ff,#ecfeff);border:2px dashed #7dd3fc;border-radius:16px;padding:14px 16px;margin-bottom:14px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center}
.ww-guess input{width:90px;border:2px solid #7dd3fc;border-radius:10px;padding:6px 10px;font-weight:800;font-size:16px;text-align:center}
.ww-ctrl{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;background:#fff;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,.08);margin-bottom:14px}
.ww-btn{border:none;border-radius:40px;padding:9px 18px;font-weight:700;color:#fff;cursor:pointer;transition:transform .15s;font-size:14px}
.ww-btn:hover:not(:disabled){transform:translateY(-2px)}.ww-btn:disabled{opacity:.5;cursor:not-allowed}
.ww-btn.p{background:linear-gradient(135deg,#0284c7,#0891b2)}.ww-btn.s{background:linear-gradient(135deg,#6366f1,#8b5cf6)}
.ww-btn.o{background:#fff;color:#0369a1;border:2px solid #bae6fd}
.ww-btn.glow{animation:wwGlow 1s ease-in-out infinite}
.ww-speed{display:flex;gap:4px;background:#f1f5f9;border-radius:30px;padding:3px}
.ww-speed button{border:none;background:transparent;border-radius:30px;padding:5px 11px;font-weight:700;font-size:12px;color:#475569;cursor:pointer}
.ww-speed button.on{background:#0284c7;color:#fff}
.ww-stagebox{border-radius:18px;padding:16px 18px 10px;margin-bottom:14px;box-shadow:0 8px 24px rgba(15,23,42,.15);overflow-x:auto;position:relative}
.ww-stagebox.cmw{background:linear-gradient(180deg,#fef9c3 0%,#e0f2fe 55%,#bae6fd 100%)}
.ww-stagebox.trw{background:linear-gradient(180deg,#94a3b8 0%,#cbd5e1 40%,#e2e8f0 100%)}
.ww-stage-t{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-weight:800;color:#0c4a6e;margin-bottom:6px}
.ww-legend{display:flex;gap:12px;font-size:12px;font-weight:600;color:#334155;flex-wrap:wrap}
.ww-legend i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:4px;vertical-align:-1px}
.ww-stage{position:relative;height:270px;margin:40px auto 0;border-bottom:4px solid #78350f}
.ww-col{position:absolute;bottom:0}
.ww-bar{position:absolute;bottom:0;left:15%;width:70%;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#a16207,#78350f);box-shadow:inset -4px 0 0 rgba(0,0,0,.15);transition:all .3s;z-index:3}
.ww-bar span{position:absolute;top:-20px;left:50%;transform:translateX(-50%);font-weight:800;font-size:12px;color:#422006}
.ww-bar.L{background:linear-gradient(180deg,#22d3ee,#0e7490);box-shadow:0 0 14px rgba(34,211,238,.8)}
.ww-bar.R{background:linear-gradient(180deg,#f472b6,#be185d);box-shadow:0 0 14px rgba(244,114,182,.8)}
.ww-bar.short{animation:wwShake .45s ease 2}
.ww-bar.gone{opacity:.35}
.ww-idx{position:absolute;bottom:-22px;left:0;right:0;text-align:center;font-size:11px;font-weight:700;color:#475569}
.ww-ptr{position:absolute;bottom:-52px;transform:translateX(-50%);font-weight:900;font-size:12px;padding:2px 8px;border-radius:10px;color:#fff;transition:left .45s ease;z-index:6;white-space:nowrap}
.ww-ptr.L{background:#0891b2}.ww-ptr.R{background:#db2777}
.ww-pool{position:absolute;bottom:0;background:linear-gradient(180deg,rgba(56,189,248,.75),rgba(2,132,199,.85));border-top:3px solid #e0f2fe;transition:all .5s ease;z-index:2;overflow:hidden}
.ww-pool:after{content:'';position:absolute;top:2px;left:-50%;width:200%;height:6px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.6) 0 12px,transparent 12px 24px);animation:wwWave 2s linear infinite}
.ww-pool .lab{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;font-size:15px;text-shadow:0 1px 3px rgba(0,0,0,.4);white-space:nowrap}
.ww-best{position:absolute;bottom:0;border:3px dashed #f59e0b;border-bottom:0;z-index:4;pointer-events:none;transition:all .4s}
.ww-best .tr{position:absolute;top:-24px;left:50%;transform:translateX(-50%);background:#f59e0b;color:#fff;font-weight:800;font-size:11px;padding:2px 8px;border-radius:10px;white-space:nowrap}
.ww-duck{position:absolute;font-size:26px;z-index:5;transition:all .5s ease;transform:translateX(-50%);animation:wwBob 1.6s ease-in-out infinite}
.ww-wat{position:absolute;left:15%;width:70%;background:linear-gradient(180deg,rgba(56,189,248,.85),rgba(14,116,144,.9));border-top:2px solid #e0f2fe;z-index:2;animation:wwFill .6s ease;border-radius:2px}
.ww-wat span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:900;font-size:12px}
.ww-drop{position:absolute;top:-30px;font-size:20px;z-index:8;transform:translateX(-50%);animation:wwRain .6s ease-in forwards}
.ww-maxline{position:absolute;height:0;border-top:3px dashed;z-index:4;transition:all .4s}
.ww-maxline.l{border-color:#0891b2}.ww-maxline.r{border-color:#db2777}
.ww-maxline span{position:absolute;top:-20px;font-size:10px;font-weight:800;white-space:nowrap}
.ww-maxline.l span{left:0;color:#0e7490}.ww-maxline.r span{right:0;color:#be185d}
.ww-calc{margin-top:64px;text-align:center;font-family:'JetBrains Mono',monospace;font-size:15px;min-height:30px;color:#0f172a}
.ww-calc .w{color:#7c3aed;font-weight:800}.ww-calc .h{color:#0891b2;font-weight:800}.ww-calc .a{color:#ea580c;font-weight:900;font-size:18px}
.ww-stats{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:6px}
.ww-stat{background:rgba(255,255,255,.85);border-radius:10px;padding:4px 12px;font-weight:700;font-size:13px}
.ww-stat b{font-family:'JetBrains Mono',monospace}
.ww-stat b.bump{display:inline-block;animation:wwPop .45s ease}
.ww-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:14px;margin-bottom:14px}
.ww-code{background:#0f172a;border-radius:14px;padding:12px 0;font-family:'JetBrains Mono','Courier New',monospace;font-size:12.5px;color:#e2e8f0}
.ww-code .hd{color:#94a3b8;font-size:11px;padding:0 14px 6px;font-weight:700;letter-spacing:.5px}
.ww-code .ln{padding:2px 14px;white-space:pre;border-left:3px solid transparent;transition:background .2s}
.ww-code .ln.on{background:rgba(56,189,248,.18);border-left-color:#38bdf8}
.ww-code .kw{color:#c084fc}.ww-code .fn{color:#60a5fa}.ww-code .nm{color:#fbbf24}.ww-code .cm{color:#64748b}
.ww-log{max-height:260px;overflow:auto;display:flex;flex-direction:column;gap:6px}
.ww-log div{padding:7px 10px;border-radius:9px;background:#f8fafc;font-size:13px;animation:wwSlide .3s ease;border-left:4px solid #cbd5e1}
.ww-log .b{border-left-color:#0ea5e9;background:#f0f9ff}.ww-log .g{border-left-color:#22c55e;background:#f0fdf4}.ww-log .y{border-left-color:#f59e0b;background:#fffbeb}.ww-log .p{border-left-color:#ec4899;background:#fdf2f8}
.ww-final{border-radius:16px;padding:18px;text-align:center;margin-bottom:14px;animation:wwPop .5s ease;background:linear-gradient(135deg,#f0f9ff,#ecfeff);border:2px solid #7dd3fc}
.ww-final h5{font-weight:800;color:#0369a1}
.ww-big{font-size:54px;font-weight:900;background:linear-gradient(135deg,#0284c7,#14b8a6);-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1.1}
.ww-verdict{margin-top:10px;font-weight:800;font-size:15px;padding:8px 14px;border-radius:12px;display:inline-block}
.ww-verdict.y{background:#dcfce7;color:#166534}.ww-verdict.n{background:#fef3c7;color:#92400e}
.ww-chal{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
.ww-ch{background:#fff;border:2px solid #bae6fd;border-radius:14px;padding:10px;text-align:center;cursor:pointer;transition:all .2s;position:relative}
.ww-ch:hover{transform:translateY(-4px) rotate(-1deg);border-color:#0284c7;box-shadow:0 8px 18px rgba(2,132,199,.25)}
.ww-ch .t{font-size:12px;font-weight:800;color:#334155}
.ww-ch .s{font-family:'JetBrains Mono',monospace;font-weight:800;font-size:12px;color:#0369a1;word-break:break-word;margin:4px 0}
.ww-ch .h{font-size:11px;color:#64748b}
.ww-ch.done:after{content:'✅';position:absolute;top:-10px;right:-8px;font-size:20px}
.ww-ch.cur{border-color:#14b8a6;background:#f0fdfa}
.ww-conf{position:fixed;top:-12px;width:9px;height:14px;z-index:9999;pointer-events:none;border-radius:2px;animation:wwConf linear forwards}
@keyframes wwBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.ww-duck{animation:none}
@keyframes wwJump{0%,100%{transform:translateY(0)}40%{transform:translateY(-22px) scale(1.15) rotate(-8deg)}}
@keyframes wwShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px) rotate(-3deg)}50%{transform:translateX(6px) rotate(3deg)}75%{transform:translateX(-3px)}}
@keyframes wwTilt{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
@keyframes wwPop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}
@keyframes wwSlide{from{transform:translateX(-10px);opacity:0}to{transform:none;opacity:1}}
@keyframes wwGlow{0%,100%{box-shadow:0 0 0 0 rgba(99,102,241,.6)}50%{box-shadow:0 0 0 8px rgba(99,102,241,0)}}
@keyframes wwWave{to{transform:translateX(24px)}}
@keyframes wwFill{from{transform:scaleY(0);transform-origin:bottom}to{transform:scaleY(1);transform-origin:bottom}}
@keyframes wwRain{0%{opacity:0;transform:translate(-50%,-20px)}20%{opacity:1}100%{opacity:0;transform:translate(-50%,200px)}}
@keyframes wwConf{to{transform:translateY(105vh) rotate(720deg);opacity:.8}}
@media(max-width:768px){.ww-row,.ww-grid{grid-template-columns:1fr}.ww-chal{grid-template-columns:repeat(2,1fr)}}
`;
    document.head.appendChild(s);
}

const __WW_CODE = {
    cmw: [
        '<span class="kw">def</span> <span class="fn">maxArea</span>(height):',
        '    l, r = <span class="nm">0</span>, <span class="fn">len</span>(height) - 1',
        '    best = <span class="nm">0</span>',
        '    <span class="kw">while</span> l &lt; r:',
        '        area = (r - l) * <span class="fn">min</span>(height[l], height[r])',
        '        best = <span class="fn">max</span>(best, area)',
        '        <span class="kw">if</span> height[l] &lt; height[r]:  <span class="cm"># shorter wall moves</span>',
        '            l += 1',
        '        <span class="kw">else</span>:',
        '            r -= 1',
        '    <span class="kw">return</span> best'
    ],
    trw: [
        '<span class="kw">def</span> <span class="fn">trap</span>(height):',
        '    l, r = <span class="nm">0</span>, <span class="fn">len</span>(height) - 1',
        '    left_max = right_max = water = <span class="nm">0</span>',
        '    <span class="kw">while</span> l &lt; r:',
        '        <span class="kw">if</span> height[l] &lt; height[r]:   <span class="cm"># left side is safer</span>',
        '            left_max = <span class="fn">max</span>(left_max, height[l])',
        '            water += left_max - height[l]',
        '            l += 1',
        '        <span class="kw">else</span>:',
        '            right_max = <span class="fn">max</span>(right_max, height[r])',
        '            water += right_max - height[r]',
        '            r -= 1',
        '    <span class="kw">return</span> water'
    ]
};

// ---------- small helpers ----------
function __wwLine(k) { document.querySelectorAll('.ww-code .ln').forEach((l, x) => l.classList.toggle('on', x === k)); }
function __wwFaceFor(mood) {
    const base = __ww.kind === 'cmw' ? '🦆' : '🌧️';
    return mood === 'sad' ? '😬' : mood === 'happy' ? (__ww.kind === 'cmw' ? '🥳' : '🌈') : mood === 'think' ? '🤔' : base;
}
function __wwSay(t, mood) {
    const b = __ww.el('wwBubble'), f = __ww.el('wwFace'); if (!b) return;
    b.innerHTML = t; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    f.className = 'ww-face' + (mood ? ' ' + mood : ''); f.textContent = __wwFaceFor(mood);
}
function __wwLog(h, c) {
    const l = __ww.el('wwLog'); if (!l) return;
    if (l.dataset.empty) { l.innerHTML = ''; delete l.dataset.empty; }
    l.insertAdjacentHTML('beforeend', `<div class="${c || ''}">${h}</div>`); l.scrollTop = l.scrollHeight;
}
function __wwConfetti(n) {
    const cols = ['#0ea5e9', '#14b8a6', '#f59e0b', '#ec4899', '#6366f1', '#22c55e'];
    for (let i = 0; i < n; i++) {
        const c = document.createElement('div'); c.className = 'ww-conf';
        c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length];
        c.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
        document.body.appendChild(c); setTimeout(() => c.remove(), 3800);
    }
}
function __wwStat(id, v) {
    const e = __ww.el(id); if (!e) return;
    e.textContent = v; e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump');
}
const __wwX = i => i * __ww.cw;              // left edge of column i
const __wwMid = i => i * __ww.cw + __ww.cw / 2; // centre of column i
const __wwH = v => v * __ww.unit;            // value -> px

function __wwSetPtr(which, i) {
    const p = __ww.el('wwPtr' + which); if (!p) return;
    p.style.left = __wwMid(i) + 'px'; p.style.display = 'block';
    document.querySelectorAll('.ww-bar.' + which).forEach(b => b.classList.remove(which));
    const bar = __ww.el('wwBar' + i); if (bar) bar.classList.add(which);
}

// ---------- shared page ----------
function __wwOpen(kind, data) {
    __wwStyles();
    __ww.kind = kind; __ww.data = data.map(Number);
    __ww.mode = 'play'; __ww.waiter = null; __ww.running = false; __ww.guess = null;
    isWaterProblemRunning = true;
    const h = __ww.data, n = h.length, maxH = Math.max(1, ...h);
    __ww.cw = Math.max(30, Math.min(70, Math.floor(860 / n)));
    __ww.unit = 220 / maxH;
    const isC = kind === 'cmw';
    const key = a => a.join(',');

    const c = document.createElement('div');
    c.className = 'water-container ww';
    c.innerHTML = `
      <div class="ww-hero ${kind}">
        <div class="ww-face" id="wwFace">${isC ? '🦆' : '🌧️'}</div>
        <div style="position:relative;z-index:1">
          <h4>${isC ? 'Container With Most Water' : 'Trapping Rain Water'} <span class="ww-tag">LeetCode ${isC ? 11 : 42}</span></h4>
          <div style="opacity:.85;font-size:13px">Heights: <b style="font-family:'JetBrains Mono',monospace;color:#fde047">[${h.join(', ')}]</b></div>
          <div class="ww-bubble" id="wwBubble">${isC
            ? 'Quack! I\'m <b>Duckie</b> 🦆 Pick <b>two walls</b> and build me the <b>BIGGEST pool</b> ever. Guess the answer, then press <b>Play</b>!'
            : 'Hi, I\'m <b>Drizzle</b> 🌧️ I\'m about to rain on this city! How much water gets <b>stuck between the buildings</b>? Guess first, then press <b>Play</b>!'}</div>
        </div>
      </div>

      <div class="ww-row">${isC ? `
        <div class="ww-card"><h6>📐 Pool size</h6>
          <p>Water fills up to the <b>shorter wall</b> — any higher and it spills! 💦</p>
          <p><span class="ww-k">area = width × min(h[l], h[r])</span></p></div>
        <div class="ww-card"><h6>👈👉 Two pointers</h6>
          <p>Start with the <b>widest</b> pool: <span class="ww-k">l = 0</span>, <span class="ww-k">r = n-1</span>.</p>
          <p>Then squeeze inward, one wall at a time.</p></div>
        <div class="ww-card"><h6>🤯 The big trick</h6>
          <p>Always move the <b>shorter</b> wall.</p>
          <p>It's the bottleneck: keeping it while getting narrower can <b>never</b> beat what we already have.</p></div>`
        : `
        <div class="ww-card"><h6>💧 Water on one spot</h6>
          <p>Water above bar <b>i</b> rises to the <b>lower</b> of the tallest walls on its left and right.</p>
          <p><span class="ww-k">water[i] = min(Lmax, Rmax) − h[i]</span></p></div>
        <div class="ww-card"><h6>👈👉 Two pointers</h6>
          <p>Walk in from both ends, keeping <span class="ww-k">left_max</span> and <span class="ww-k">right_max</span>.</p>
          <p>No extra arrays needed!</p></div>
        <div class="ww-card"><h6>🤯 The big trick</h6>
          <p>If <span class="ww-k">h[l] &lt; h[r]</span>, the right side has a wall at least as tall, so the <b>left</b> side's water depends only on <b>left_max</b>. Safe to fill it!</p></div>`}
      </div>

      <div class="ww-guess">
        <b style="color:#0369a1">🎯 Your prediction:</b> ${isC ? 'biggest pool area' : 'total trapped water'} =
        <input type="number" min="0" id="wwGuess" placeholder="?">
        <button class="ww-btn o" id="wwLock">🔒 Lock it in</button>
        <span id="wwGuessMsg" style="font-size:13px;color:#64748b">${isC ? 'Duckie is counting on you 🦆' : 'Drizzle bets you\'ll miss a puddle ☔'}</span>
      </div>

      <div class="ww-ctrl">
        <button class="ww-btn p" id="wwPlay">▶ Play</button>
        <button class="ww-btn s" id="wwNext">⏭ Step</button>
        <div class="ww-speed" id="wwSpeed"><button data-s="0.5">0.5×</button><button data-s="1" class="on">1×</button><button data-s="2">2×</button><button data-s="4">4×</button></div>
        <button class="ww-btn o" id="continueAfterWater">↩ Return to Array</button>
      </div>

      <div class="ww-stagebox ${kind}">
        <div class="ww-stage-t"><span>${isC ? '🏗️ Pool builder' : '🏙️ Rainy city'}</span>
          <span class="ww-legend">
            <span><i style="background:#0891b2"></i>left pointer</span><span><i style="background:#db2777"></i>right pointer</span>
            ${isC ? '<span><i style="border:2px dashed #f59e0b"></i>best so far</span>' : '<span><i style="background:#0ea5e9"></i>trapped water</span>'}
          </span></div>
        <div class="ww-stage" id="wwStage" style="width:${n * __ww.cw}px">
          ${h.map((v, i) => `<div class="ww-col" style="left:${__wwX(i)}px;width:${__ww.cw}px;height:100%">
              <div class="ww-bar" id="wwBar${i}" style="height:${Math.max(__wwH(v), 3)}px"><span>${v}</span></div>
              <div class="ww-idx">${i}</div></div>`).join('')}
          <div class="ww-ptr L" id="wwPtrL" style="display:none">l 👈</div>
          <div class="ww-ptr R" id="wwPtrR" style="display:none">👉 r</div>
        </div>
        <div class="ww-calc" id="wwCalc">${isC ? 'Pick two walls… 🤔' : 'Clouds are gathering… ☁️'}</div>
        <div class="ww-stats">${isC
            ? '<div class="ww-stat">🏆 best = <b id="wwBest">0</b></div><div class="ww-stat">🔄 checks = <b id="wwChecks">0</b></div>'
            : '<div class="ww-stat" style="color:#0e7490">left_max = <b id="wwLmax">0</b></div><div class="ww-stat" style="color:#be185d">right_max = <b id="wwRmax">0</b></div><div class="ww-stat">💧 water = <b id="wwWater">0</b></div>'}
        </div>
      </div>

      <div class="ww-grid">
        <div class="ww-code"><div class="hd">PYTHON · SYNCED WITH ${isC ? 'DUCKIE' : 'DRIZZLE'}</div>
          ${__WW_CODE[kind].map(l => `<div class="ln">${l}</div>`).join('')}</div>
        <div class="ww-card"><h6>📒 What's happening</h6>
          <div class="ww-log" id="wwLog" data-empty="1"><div style="border:0;background:none;color:#94a3b8;font-style:italic">Step-by-step notes appear here…</div></div></div>
      </div>

      <div id="wwFinal"></div>

      <div class="ww-card" style="margin-bottom:14px">
        <h6>🔥 Challenge Zone — try 5 more!</h6>
        <div style="font-size:13px;color:#475569;margin-bottom:10px">Pick one, predict the answer, then press Play. Collect all five ✅!</div>
        <div class="ww-chal">${__ww.challenges[kind].map((ch, k) => `
          <div class="ww-ch ${__ww.solved[kind][key(ch.a)] ? 'done' : ''} ${key(ch.a) === key(h) ? 'cur' : ''}" data-k="${k}">
            <div class="t">#${k + 1} ${ch.t}</div><div class="s">[${ch.a.join(',')}]</div><div class="h">${ch.h}</div></div>`).join('')}</div>
        <div id="wwBadge" style="text-align:center;margin-top:10px;font-weight:800;color:#0369a1"></div>
      </div>`;

    const main = document.getElementById('arrayContainer');
    main.innerHTML = '';
    main.appendChild(c);
    __wwBadge();

    __ww.el('wwLock').addEventListener('click', () => {
        const v = parseInt(__ww.el('wwGuess').value);
        if (isNaN(v) || v < 0) { __ww.el('wwGuessMsg').textContent = 'Type a number first!'; return; }
        __ww.guess = v; __ww.el('wwGuess').disabled = true; __ww.el('wwLock').disabled = true;
        __ww.el('wwGuessMsg').innerHTML = `Locked: <b>${v}</b> 🔒 Now press <b>Play</b>!`;
        __wwSay(`Ooh, <b>${v}</b>? Brave! Let's find out… 👀`, 'think');
    });
    const run = () => isC ? performContainerWithMostWaterAnimation() : performTrappingRainWaterAnimation();
    __ww.el('wwPlay').addEventListener('click', () => {
        __ww.mode = 'play';
        if (__ww.waiter) { const w = __ww.waiter; __ww.waiter = null; __ww.el('wwNext').classList.remove('glow'); w(); }
        if (!__ww.running) run();
    });
    __ww.el('wwNext').addEventListener('click', () => {
        __ww.mode = 'step';
        if (__ww.waiter) { const w = __ww.waiter; __ww.waiter = null; __ww.el('wwNext').classList.remove('glow'); w(); }
        else if (!__ww.running) run();
    });
    __ww.el('continueAfterWater').addEventListener('click', returnToOriginalAfterWater);
    __ww.el('wwFace').addEventListener('click', () => __wwSay((isC
        ? ['Quack! 🦆', 'Short wall = bottleneck. Move it! 👋', 'Wide AND tall — that\'s my dream pool 🏊', 'Brute force checks every pair: O(n²). We do O(n) 😎']
        : ['Pitter-patter ☔', 'Water needs walls on BOTH sides 🧱💧🧱', 'Edges never hold water — it spills off! 💦', 'O(n) time, O(1) space. Fancy! ✨'])[Math.floor(Math.random() * 4)], 'happy'));
    __ww.el('wwSpeed').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        __ww.speed = parseFloat(b.dataset.s);
        __ww.el('wwSpeed').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    }));
    c.querySelectorAll('.ww-ch').forEach(card => card.addEventListener('click', () => {
        __wwOpen(kind, __ww.challenges[kind][+card.dataset.k].a);
        document.getElementById('arrayContainer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
}

function __wwBadge() {
    const b = __ww.el('wwBadge'); if (!b) return;
    const list = __ww.challenges[__ww.kind], k = list.filter(ch => __ww.solved[__ww.kind][ch.a.join(',')]).length;
    b.innerHTML = k === 5 ? (__ww.kind === 'cmw' ? '🏅 POOL TYCOON — all 5 cracked!' : '🏅 RAIN MASTER — all 5 cracked!') : `Challenges done: ${k} / 5`;
}

function __wwFinish(ans, extraHtml) {
    const fin = __ww.el('wwFinal'); if (!fin) return;
    const isC = __ww.kind === 'cmw';
    ['wwPlay', 'wwNext'].forEach(id => { const b = __ww.el(id); if (b) b.disabled = true; });
    __ww.el('wwPlay').textContent = '✔ Done';
    let verdict = '';
    if (__ww.guess !== null) verdict = __ww.guess === ans
        ? `<div class="ww-verdict y">🎯 You guessed ${__ww.guess} — SPOT ON! ${isC ? 'Duckie salutes you 🦆🫡' : 'Drizzle is impressed 🌈'}</div>`
        : `<div class="ww-verdict n">You guessed ${__ww.guess}, the answer is ${ans}. ${__ww.guess < ans ? 'More water than you thought!' : 'Some of it spilled away! 💦'} Try another challenge 👇</div>`;
    fin.innerHTML = `
      <div class="ww-final">
        <h5>${isC ? '🏊 Biggest pool found!' : (ans > 0 ? '🌈 The rain has stopped!' : '☀️ Not a single puddle!')}</h5>
        <div class="ww-big">${ans}</div>
        <div style="color:#475569">${isC ? 'square units of water' : 'units of trapped water'}</div>
        ${extraHtml || ''}
        ${verdict}
        <div style="font-size:12.5px;color:#475569;margin-top:10px">⏱ Time: O(n) · 💾 Space: O(1) — one pass with two pointers!</div>
      </div>`;
    const key = __ww.data.join(',');
    if (__ww.challenges[__ww.kind].some(c => c.a.join(',') === key)) {
        __ww.solved[__ww.kind][key] = true;
        document.querySelectorAll('.ww-ch').forEach(card => {
            if (__ww.solved[__ww.kind][__ww.challenges[__ww.kind][+card.dataset.k].a.join(',')]) card.classList.add('done');
        });
        __wwBadge();
        if (__ww.challenges[__ww.kind].every(c => __ww.solved[__ww.kind][c.a.join(',')])) __wwConfetti(120);
    }
    __wwConfetti(50);
    fin.scrollIntoView({ behavior: 'smooth', block: 'center' });
    _notify.success(`${isC ? 'Max area' : 'Trapped water'}: ${ans}`);
}

// NEW: Show Container With Most Water Visualization (redesigned)
function showContainerWithMostWaterVisualization() { __wwOpen('cmw', originalArrayForWater.map(parseFloat)); }
// NEW: Show Trapping Rain Water Visualization (redesigned)
function showTrappingRainWaterVisualization() { __wwOpen('trw', originalArrayForWater.map(parseFloat)); }

// Kept for compatibility with any other caller
function renderWaterBars(array, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    const maxHeight = Math.max(...array.map(val => parseFloat(val)));
    const scale = 150 / (maxHeight || 1);
    array.forEach((value, index) => {
        const d = document.createElement('div');
        d.className = 'array-element';
        d.innerHTML = `<div class="water-bar" style="height:${parseFloat(value) * scale}px;width:40px"></div><div class="element-index">${index}</div>`;
        container.appendChild(d);
    });
}

function __wwLockGuessIfEmpty() {
    if (__ww.guess === null && __ww.el('wwLock')) {
        __ww.el('wwLock').disabled = true; __ww.el('wwGuess').disabled = true;
        __ww.el('wwGuessMsg').textContent = 'No guess this time — try predicting on the next one! 😉';
    }
}

// NEW: Perform Container With Most Water Animation (redesigned)
async function performContainerWithMostWaterAnimation() {
    if (__ww.running) return;
    __ww.running = true; __wwLockGuessIfEmpty();
    __ww.el('wwPlay').textContent = '▶ Building…';
    const h = __ww.data, n = h.length, stage = __ww.el('wwStage');
    let l = 0, r = n - 1, best = 0, bestL = -1, bestR = -1, checks = 0;
    try {
        if (n < 2) {
            __wwSay('Only one wall? That\'s not a pool, that\'s a lonely stick 🪵', 'sad');
            __wwFinish(0); __ww.running = false; return;
        }
        const pool = document.createElement('div'); pool.className = 'ww-pool'; pool.innerHTML = '<div class="lab"></div>';
        pool.style.width = '0px'; stage.appendChild(pool);
        const ghost = document.createElement('div'); ghost.className = 'ww-best'; ghost.style.display = 'none'; ghost.innerHTML = '<div class="tr">🏆 best</div>'; stage.appendChild(ghost);
        const duck = document.createElement('div'); duck.className = 'ww-duck'; duck.textContent = '🦆'; duck.style.display = 'none'; stage.appendChild(duck);

        __wwLine(1); __wwSetPtr('L', l); __wwSetPtr('R', r);
        __wwSay('Let\'s start with the <b>widest</b> pool possible: first wall and last wall! 📏', 'think');
        __wwLog(`Start: l = 0, r = ${n - 1} (widest possible pool)`, 'b');
        await __ww.gate(900);

        while (l < r) {
            __wwLine(3); await __ww.sleep(200);
            const w = r - l, mh = Math.min(h[l], h[r]), area = w * mh;
            checks++; __wwStat('wwChecks', checks);
            __wwLine(4);
            pool.style.left = __wwMid(l) + 'px'; pool.style.width = (__wwMid(r) - __wwMid(l)) + 'px';
            pool.style.height = Math.max(__wwH(mh), 0) + 'px';
            pool.querySelector('.lab').textContent = mh > 0 ? `${area}` : '';
            duck.style.display = mh > 0 ? 'block' : 'none';
            duck.style.left = ((__wwMid(l) + __wwMid(r)) / 2) + 'px';
            duck.style.bottom = (__wwH(mh) - 6) + 'px';
            __ww.el('wwCalc').innerHTML = `area = <span class="w">(${r} − ${l})</span> × <span class="h">min(${h[l]}, ${h[r]})</span> = <span class="w">${w}</span> × <span class="h">${mh}</span> = <span class="a">${area}</span>`;
            __wwSay(`Walls <b>${l}</b> & <b>${r}</b>: width ${w} × height ${mh} = <b>${area}</b> 🏊`, 'think');
            await __ww.gate(1000);

            __wwLine(5);
            if (area > best) {
                best = area; bestL = l; bestR = r; __wwStat('wwBest', best);
                ghost.style.display = 'block'; ghost.style.left = __wwMid(l) + 'px';
                ghost.style.width = (__wwMid(r) - __wwMid(l)) + 'px'; ghost.style.height = __wwH(mh) + 'px';
                ghost.querySelector('.tr').textContent = `🏆 best = ${best}`;
                __wwSay(`NEW RECORD! <b>${best}</b> units! Splash party! 🎉`, 'happy');
                __wwLog(`🏆 [${l}, ${r}] area ${area} → new best!`, 'g');
            } else {
                __wwLog(`[${l}, ${r}] area ${area} — not better than ${best}`, '');
            }
            await __ww.gate(800);

            __wwLine(6);
            if (h[l] < h[r]) {
                __ww.el('wwBar' + l).classList.add('short');
                __wwSay(`Wall ${l} (height ${h[l]}) is the <b>shorty</b>. It's holding us back — bye bye! 👋`, 'sad');
                __wwLog(`h[${l}] = ${h[l]} &lt; h[${r}] = ${h[r]} → move l right`, 'y');
                await __ww.gate(800);
                __wwLine(7);
                __ww.el('wwBar' + l).classList.remove('short', 'L'); __ww.el('wwBar' + l).classList.add('gone');
                l++;
                if (l < r) __wwSetPtr('L', l);
            } else {
                __ww.el('wwBar' + r).classList.add('short');
                __wwSay(`Wall ${r} (height ${h[r]}) is ${h[l] === h[r] ? 'just as short — either can go' : 'the <b>shorty</b>'}. Moving it! 👋`, 'sad');
                __wwLog(`h[${l}] = ${h[l]} ≥ h[${r}] = ${h[r]} → move r left`, 'p');
                await __ww.gate(800);
                __wwLine(9);
                __ww.el('wwBar' + r).classList.remove('short', 'R'); __ww.el('wwBar' + r).classList.add('gone');
                r--;
                if (l < r) __wwSetPtr('R', r);
            }
        }
        __wwLine(10);
        // show the winning pool
        document.querySelectorAll('.ww-bar').forEach(b => b.classList.remove('gone', 'L', 'R'));
        if (bestL >= 0) {
            __wwSetPtr('L', bestL); __wwSetPtr('R', bestR);
            const mh = Math.min(h[bestL], h[bestR]);
            pool.style.left = __wwMid(bestL) + 'px'; pool.style.width = (__wwMid(bestR) - __wwMid(bestL)) + 'px';
            pool.style.height = __wwH(mh) + 'px'; pool.querySelector('.lab').textContent = `${best}`;
            duck.style.left = ((__wwMid(bestL) + __wwMid(bestR)) / 2) + 'px'; duck.style.bottom = (__wwH(mh) - 6) + 'px';
            duck.style.display = mh > 0 ? 'block' : 'none';
            __ww.el('wwCalc').innerHTML = `best = <span class="w">(${bestR} − ${bestL})</span> × <span class="h">${mh}</span> = <span class="a">${best}</span>`;
        }
        __wwSay(`My dream pool: walls <b>${bestL}</b> & <b>${bestR}</b> = <b>${best}</b> units. Only ${checks} checks instead of ${n * (n - 1) / 2}! 🥳`, 'happy');
        __wwFinish(best, bestL >= 0 ? `<div style="margin-top:6px;color:#334155">Walls at index <b>${bestL}</b> (h=${h[bestL]}) and <b>${bestR}</b> (h=${h[bestR]}) · checked <b>${checks}</b> pairs vs <b>${n * (n - 1) / 2}</b> by brute force</div>` : '');
    } catch (e) { /* closed mid-way */ }
    __ww.running = false;
}

// NEW: Perform Trapping Rain Water Animation (redesigned)
async function performTrappingRainWaterAnimation() {
    if (__ww.running) return;
    __ww.running = true; __wwLockGuessIfEmpty();
    __ww.el('wwPlay').textContent = '▶ Raining…';
    const h = __ww.data, n = h.length, stage = __ww.el('wwStage');
    let l = 0, r = n - 1, lmax = 0, rmax = 0, water = 0;
    const perCol = new Array(n).fill(0);
    try {
        const lline = document.createElement('div'); lline.className = 'ww-maxline l'; lline.innerHTML = '<span>left_max</span>'; lline.style.display = 'none'; stage.appendChild(lline);
        const rline = document.createElement('div'); rline.className = 'ww-maxline r'; rline.innerHTML = '<span>right_max</span>'; rline.style.display = 'none'; stage.appendChild(rline);
        const drawLines = () => {
            if (lmax > 0) { lline.style.display = 'block'; lline.style.left = '0px'; lline.style.width = (__wwX(l) + __ww.cw) + 'px'; lline.style.bottom = __wwH(lmax) + 'px'; lline.querySelector('span').textContent = `left_max = ${lmax}`; }
            if (rmax > 0) { rline.style.display = 'block'; rline.style.left = __wwX(r) + 'px'; rline.style.width = (__wwX(n) - __wwX(r)) + 'px'; rline.style.bottom = __wwH(rmax) + 'px'; rline.querySelector('span').textContent = `right_max = ${rmax}`; }
        };
        const fillCol = async (i, amt) => {
            const col = __ww.el('wwBar' + i).parentElement;
            for (let k = 0; k < Math.min(3, Math.max(1, amt)); k++) {
                const d = document.createElement('div'); d.className = 'ww-drop'; d.textContent = '💧';
                d.style.left = '50%'; d.style.animationDelay = (k * 0.12) + 's';
                col.appendChild(d); setTimeout(() => d.remove(), 1000);
            }
            await __ww.sleep(500);
            if (amt > 0) {
                const w = document.createElement('div'); w.className = 'ww-wat';
                w.style.bottom = __wwH(h[i]) + 'px'; w.style.height = __wwH(amt) + 'px';
                w.innerHTML = `<span>${amt}</span>`;
                col.appendChild(w);
            }
        };

        __wwLine(1); __wwSetPtr('L', l); __wwSetPtr('R', r);
        __wwSay('Here comes the rain! ☔ I\'ll walk in from both ends with two pointers.', 'think');
        __wwLog(`Start: l = 0, r = ${n - 1}, left_max = right_max = water = 0`, 'b');
        await __ww.gate(900);

        while (l < r) {
            __wwLine(3); await __ww.sleep(200);
            __wwLine(4);
            __ww.el('wwCalc').innerHTML = `h[l] = <span class="h">${h[l]}</span> ${h[l] < h[r] ? '&lt;' : '≥'} h[r] = <span class="w">${h[r]}</span> → work on the <b>${h[l] < h[r] ? 'LEFT' : 'RIGHT'}</b> side`;
            if (h[l] < h[r]) {
                __wwSay(`Right wall (${h[r]}) is taller, so the <b>left</b> side can't leak to the right. Checking bar <b>${l}</b>…`, 'think');
                await __ww.gate(900);
                __wwLine(5);
                if (h[l] >= lmax) {
                    lmax = h[l]; __wwStat('wwLmax', lmax); drawLines();
                    __wwLog(`bar ${l} (h=${h[l]}) is a new left wall → left_max = ${lmax}, no water here`, 'b');
                    __wwSay(`Bar ${l} is the tallest so far on the left — it's a <b>wall</b>, not a bucket 🧱`);
                    await __ww.gate(800);
                } else {
                    drawLines();
                    __wwLine(6);
                    const amt = lmax - h[l];
                    __ww.el('wwCalc').innerHTML = `water[${l}] = <span class="h">left_max ${lmax}</span> − <span class="w">h ${h[l]}</span> = <span class="a">${amt}</span>`;
                    await fillCol(l, amt);
                    water += amt; perCol[l] = amt; __wwStat('wwWater', water);
                    __wwSay(`Splash! <b>${amt}</b> unit${amt > 1 ? 's' : ''} trapped above bar ${l} 💧`, 'happy');
                    __wwLog(`💧 bar ${l}: ${lmax} − ${h[l]} = <b>${amt}</b> (total ${water})`, 'g');
                    await __ww.gate(800);
                }
                __wwLine(7);
                l++; __wwSetPtr('L', l);
            } else {
                __wwSay(`Left wall (${h[l]}) is at least as tall, so the <b>right</b> side is safe. Checking bar <b>${r}</b>…`, 'think');
                await __ww.gate(900);
                __wwLine(9);
                if (h[r] >= rmax) {
                    rmax = h[r]; __wwStat('wwRmax', rmax); drawLines();
                    __wwLog(`bar ${r} (h=${h[r]}) is a new right wall → right_max = ${rmax}, no water here`, 'p');
                    __wwSay(`Bar ${r} is the tallest so far on the right — another <b>wall</b> 🧱`);
                    await __ww.gate(800);
                } else {
                    drawLines();
                    __wwLine(10);
                    const amt = rmax - h[r];
                    __ww.el('wwCalc').innerHTML = `water[${r}] = <span class="w">right_max ${rmax}</span> − <span class="h">h ${h[r]}</span> = <span class="a">${amt}</span>`;
                    await fillCol(r, amt);
                    water += amt; perCol[r] = amt; __wwStat('wwWater', water);
                    __wwSay(`Splash! <b>${amt}</b> unit${amt > 1 ? 's' : ''} trapped above bar ${r} 💧`, 'happy');
                    __wwLog(`💧 bar ${r}: ${rmax} − ${h[r]} = <b>${amt}</b> (total ${water})`, 'g');
                    await __ww.gate(800);
                }
                __wwLine(11);
                r--; __wwSetPtr('R', r);
            }
        }
        __wwLine(12);
        __ww.el('wwCalc').innerHTML = `pointers met at bar ${l} → total water = <span class="a">${water}</span>`;
        __wwSay(water > 0 ? `Rain's over! <b>${water}</b> units of water are stuck in the city 🌈` : 'No puddles at all! The water just slid away ☀️', water > 0 ? 'happy' : 'sad');
        const parts = perCol.map((v, i) => v ? `bar ${i}: ${v}` : null).filter(Boolean);
        __wwFinish(water, parts.length ? `<div style="margin-top:6px;color:#334155;font-size:13px">${parts.join(' · ')}</div>` : '<div style="margin-top:6px;color:#334155">Water needs a taller wall on <b>both</b> sides — this shape never has one.</div>');
    } catch (e) { /* closed mid-way */ }
    __ww.running = false;
}

// NEW: Return to Original after Water Problems
function returnToOriginalAfterWater() {
    // Reset to original array
    myArray = [...originalArrayForWater];
    originalArrayForWater = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isWaterProblemRunning = false;
    
    _oplog.info('Water problem completed - returned to original array');
    _notify.success('Returned to original array after water problem');
}
// NEW: Two Sum Handler
function handleTwoSum() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isTwoSumRunning) {
        _notify.warning('Two Sum operation is already in progress');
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
        _notify.danger('Two Sum problem requires all array elements to be numbers');
        return;
    }
    
    // Show input group
    twoSumInputGroup.style.display = 'block';
    twoSumTargetInput.focus();
    
    _oplog.info('Started Two Sum problem');
}

// NEW: Confirm Two Sum Handler
function handleConfirmTwoSum() {
    const target = parseFloat(twoSumTargetInput.value);
    
    if (isNaN(target)) {
        _notify.danger('Please enter a valid target sum');
        twoSumTargetInput.focus();
        return;
    }
    
    twoSumTarget = target;
    
    // Store original array
    originalArrayForTwoSum = [...myArray];
    
    // Hide input group
    twoSumInputGroup.style.display = 'none';
    twoSumTargetInput.value = '';
    
    // Start Two Sum visualization
    showTwoSumVisualization();
}

// NEW: Cancel Two Sum Handler
function handleCancelTwoSum() {
    twoSumInputGroup.style.display = 'none';
    twoSumTargetInput.value = '';
    
    _oplog.info('Cancelled Two Sum operation');
    _notify.info('Two Sum operation cancelled');
}

// NEW: Show Two Sum Visualization
function showTwoSumVisualization() {
    isTwoSumRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Two Sum Problem - Target: ${twoSumTarget}</h5>
        
        <div class="array-group">
            <div class="array-label">Array</div>
            <div class="original-array-container" id="twoSumArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Two Sum Problem:</strong> Find all pairs of indices where array[i] + array[j] = ${twoSumTarget}</p>
            <p class="mb-0" id="twoSumExplanation">Initializing Two Sum algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="twoSumStepsContainer">
            <h6 class="text-center">Two Sum Algorithm Steps</h6>
            <div class="steps-container" id="twoSumSteps"></div>
        </div>
        
        <div class="two-sum-results mt-3" id="twoSumResults" style="display: none;">
            <h6 class="text-center">Two Sum Results</h6>
            <div id="twoSumPairsList" class="text-center"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterTwoSum" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForTwoSum, 'twoSumArray');
    
    performTwoSumAlgorithm();
}
// NEW: Perform Two Sum Algorithm with Animation
function performTwoSumAlgorithm() {
    const arrayContainer = document.getElementById('twoSumArray');
    const explanation = document.getElementById('twoSumExplanation');
    const stepsContainer = document.getElementById('twoSumSteps');
    const resultsContainer = document.getElementById('twoSumResults');
    const pairsList = document.getElementById('twoSumPairsList');
    const continueButton = document.getElementById('continueAfterTwoSum');
    
    const arr = originalArrayForTwoSum.map(val => parseFloat(val));
    const pairs = [];
    let step = 0;
    
    function executeTwoSumStep(i, j) {
        if (i >= arr.length - 1) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Two Sum Algorithm Completed!</strong> Found ${pairs.length} pair(s).`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Two Sum algorithm completed. Found ${pairs.length} pair(s) that sum to ${twoSumTarget}.
                </div>
            `;
            
            // Display results
            if (pairs.length > 0) {
                resultsContainer.style.display = 'block';
                pairsList.innerHTML = '<p><strong>Output:</strong></p>';
                pairs.forEach(pair => {
                    const pairElement = document.createElement('div');
                    pairElement.className = 'two-sum-pair';
                    pairElement.textContent = `[${pair[0]}, ${pair[1]}]`;
                    pairElement.title = `Values: ${arr[pair[0]]} + ${arr[pair[1]]} = ${twoSumTarget}`;
                    pairsList.appendChild(pairElement);
                });
            } else {
                pairsList.innerHTML = '<p class="text-warning">No pairs found that sum to the target.</p>';
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterTwoSum();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterTwoSum);
            
            return;
        }
        
        if (j >= arr.length) {
            // Move to next i
            executeTwoSumStep(i + 1, i + 2);
            return;
        }
        
        step++;
        explanation.innerHTML = `Step ${step}: Checking indices [${i}, ${j}] - Values: ${arr[i]} + ${arr[j]}`;
        
        // Highlight current elements being checked
        const elements = arrayContainer.querySelectorAll('.array-element');
        const elementI = elements[i].querySelector('.element-value');
        const elementJ = elements[j].querySelector('.element-value');
        
        elementI.classList.add('two-sum-current');
        elementJ.classList.add('two-sum-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Checking [${i}]=${arr[i]} and [${j}]=${arr[j]} - Sum = ${arr[i] + arr[j]}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            if (arr[i] + arr[j] === twoSumTarget) {
                // Found a pair
                explanation.innerHTML = `Step ${step}: FOUND! [${i}, ${j}] - ${arr[i]} + ${arr[j]} = ${twoSumTarget}`;
                
                elementI.classList.remove('two-sum-current');
                elementJ.classList.remove('two-sum-current');
                elementI.classList.add('two-sum-found');
                elementJ.classList.add('two-sum-found');
                
                pairs.push([i, j]);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>FOUND PAIR:</strong> [${i}, ${j}] - ${arr[i]} + ${arr[j]} = ${twoSumTarget}
                    </div>
                `;
                
                // Continue with next j
                setTimeout(() => {
                    elementI.classList.remove('two-sum-found');
                    elementJ.classList.remove('two-sum-found');
                    elementI.classList.add('two-sum-checked');
                    elementJ.classList.add('two-sum-checked');
                    
                    executeTwoSumStep(i, j + 1);
                }, 2000);
                
            } else {
                // Not a pair
                elementI.classList.remove('two-sum-current');
                elementJ.classList.remove('two-sum-current');
                elementI.classList.add('two-sum-checked');
                elementJ.classList.add('two-sum-checked');
                
                executeTwoSumStep(i, j + 1);
            }
        }, 1500);
    }
    
    // Start Two Sum algorithm
    executeTwoSumStep(0, 1);
}
// NEW: Return to Original after Two Sum
function returnToOriginalAfterTwoSum() {
    // Reset to original array
    myArray = [...originalArrayForTwoSum];
    originalArrayForTwoSum = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isTwoSumRunning = false;
    
    _oplog.info('Two Sum problem completed - returned to original array');
    _notify.success('Returned to original array after Two Sum problem');
}
// NEW: Find GCD Handler
function handleFindGCD() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isGcdOperationRunning) {
        _notify.warning('GCD operation is already in progress');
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
        _notify.danger('GCD calculation requires all array elements to be numbers');
        return;
    }
    
    // Check for non-negative integers
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (num < 0 || !Number.isInteger(num)) {
            _notify.danger('GCD calculation requires non-negative integers');
            return;
        }
    }
    
    isGcdOperationRunning = true;
    
    // Store original array
    originalArrayForGcdLcm = [...myArray];
    
    // Perform GCD visualization
    performGCDVisualization();
}

// NEW: Find LCM Handler
function handleFindLCM() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isLcmOperationRunning) {
        _notify.warning('LCM operation is already in progress');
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
        _notify.danger('LCM calculation requires all array elements to be numbers');
        return;
    }
    
    // Check for positive integers
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (num <= 0 || !Number.isInteger(num)) {
            _notify.danger('LCM calculation requires positive integers');
            return;
        }
    }
    
    isLcmOperationRunning = true;
    
    // Store original array
    originalArrayForGcdLcm = [...myArray];
    
    // Perform LCM visualization
    performLCMVisualization();
}
// NEW: Perform GCD Visualization
function performGCDVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find GCD (Greatest Common Divisor) of Array</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalGcdArray"></div>
        </div>
        
        <div class="gcd-lcm-explanation">
            <p class="mb-2"><strong>GCD Algorithm:</strong> Finding the largest number that divides all elements</p>
            <p class="mb-0" id="gcdExplanation">Starting GCD calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="gcdStepsContainer">
            <h6 class="text-center">GCD Calculation Steps</h6>
            <div class="steps-container" id="gcdSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>GCD of Array</div>
            <div class="stats-value" id="gcdResultValue">Calculating...</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterGcd" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForGcdLcm, 'originalGcdArray');
    
    executeGCDAlgorithm();
}

// NEW: Perform LCM Visualization
function performLCMVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find LCM (Least Common Multiple) of Array</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalLcmArray"></div>
        </div>
        
        <div class="gcd-lcm-explanation">
            <p class="mb-2"><strong>LCM Algorithm:</strong> Finding the smallest number divisible by all elements</p>
            <p class="mb-0" id="lcmExplanation">Starting LCM calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="lcmStepsContainer">
            <h6 class="text-center">LCM Calculation Steps</h6>
            <div class="steps-container" id="lcmSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>LCM of Array</div>
            <div class="stats-value" id="lcmResultValue">Calculating...</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterLcm" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForGcdLcm, 'originalLcmArray');
    
    executeLCMAlgorithm();
}
// NEW: Execute GCD Algorithm with Animation
function executeGCDAlgorithm() {
    const arrayContainer = document.getElementById('originalGcdArray');
    const explanation = document.getElementById('gcdExplanation');
    const stepsContainer = document.getElementById('gcdSteps');
    const gcdResultValue = document.getElementById('gcdResultValue');
    const continueButton = document.getElementById('continueAfterGcd');
    
    const arr = originalArrayForGcdLcm.map(val => parseInt(val));
    let step = 0;
    
    function calculateGCD(a, b) {
        if (b === 0) return a;
        return calculateGCD(b, a % b);
    }
    
    function executeGCDStep(currentGCD, nextIndex) {
        if (nextIndex >= arr.length) {
            // GCD calculation completed
            explanation.innerHTML = `<strong>GCD Calculation Completed!</strong>`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> GCD of array [${originalArrayForGcdLcm.join(', ')}] is ${currentGCD}
                </div>
            `;
            
            // Highlight all elements and show result
            const elements = arrayContainer.querySelectorAll('.array-element');
            elements.forEach((el, index) => {
                setTimeout(() => {
                    const valueDiv = el.querySelector('.element-value');
                    valueDiv.classList.add('gcd-highlight');
                    
                    // Show which elements are divisible by GCD
                    if (arr[index] % currentGCD === 0) {
                        setTimeout(() => {
                            valueDiv.classList.add('gcd-lcm-result');
                        }, 500);
                    }
                }, index * 300);
            });
            
            gcdResultValue.textContent = currentGCD;
            gcdResultValue.classList.add('gcd-lcm-result');
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterGcdLcm();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterGcdLcm);
            
            return;
        }
        
        step++;
        const nextNum = arr[nextIndex];
        
        explanation.innerHTML = `Step ${step}: Calculating GCD(${currentGCD}, ${nextNum})`;
        
        // Highlight current numbers being compared
        const elements = arrayContainer.querySelectorAll('.array-element');
        
        // Highlight all previous elements that contributed to current GCD
        for (let i = 0; i < nextIndex; i++) {
            elements[i].querySelector('.element-value').classList.add('gcd-highlight');
        }
        
        // Highlight the next number
        elements[nextIndex].querySelector('.element-value').classList.add('gcd-highlight');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> GCD(${currentGCD}, ${nextNum}) = 
            </div>
        `;
        
        setTimeout(() => {
            const newGCD = calculateGCD(currentGCD, nextNum);
            
            stepsContainer.innerHTML = stepsContainer.innerHTML.replace(
                `GCD(${currentGCD}, ${nextNum}) = `,
                `GCD(${currentGCD}, ${nextNum}) = ${newGCD}`
            );
            
            explanation.innerHTML = `Step ${step}: GCD(${currentGCD}, ${nextNum}) = ${newGCD}`;
            
            // Remove highlights for next step
            elements[nextIndex].querySelector('.element-value').classList.remove('gcd-highlight');
            
            // Continue with next number
            setTimeout(() => {
                executeGCDStep(newGCD, nextIndex + 1);
            }, 1500);
            
        }, 1000);
    }
    
    // Start with first element
    explanation.innerHTML = `Starting with first element: ${arr[0]}`;
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Initial:</strong> Start with first element = ${arr[0]}
        </div>
    `;
    
    const elements = arrayContainer.querySelectorAll('.array-element');
    elements[0].querySelector('.element-value').classList.add('gcd-highlight');
    
    setTimeout(() => {
        executeGCDStep(arr[0], 1);
    }, 1000);
}

// NEW: Execute LCM Algorithm with Animation
function executeLCMAlgorithm() {
    const arrayContainer = document.getElementById('originalLcmArray');
    const explanation = document.getElementById('lcmExplanation');
    const stepsContainer = document.getElementById('lcmSteps');
    const lcmResultValue = document.getElementById('lcmResultValue');
    const continueButton = document.getElementById('continueAfterLcm');
    
    const arr = originalArrayForGcdLcm.map(val => parseInt(val));
    let step = 0;
    
    function calculateGCD(a, b) {
        if (b === 0) return a;
        return calculateGCD(b, a % b);
    }
    
    function calculateLCM(a, b) {
        return (a * b) / calculateGCD(a, b);
    }
    
    function executeLCMStep(currentLCM, nextIndex) {
        if (nextIndex >= arr.length) {
            // LCM calculation completed
            explanation.innerHTML = `<strong>LCM Calculation Completed!</strong>`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> LCM of array [${originalArrayForGcdLcm.join(', ')}] is ${currentLCM}
                </div>
            `;
            
            // Highlight all elements and show result
            const elements = arrayContainer.querySelectorAll('.array-element');
            elements.forEach((el, index) => {
                setTimeout(() => {
                    const valueDiv = el.querySelector('.element-value');
                    valueDiv.classList.add('lcm-highlight');
                    
                    // Show that LCM is multiple of each element
                    if (currentLCM % arr[index] === 0) {
                        setTimeout(() => {
                            valueDiv.classList.add('gcd-lcm-result');
                        }, 500);
                    }
                }, index * 300);
            });
            
            lcmResultValue.textContent = currentLCM;
            lcmResultValue.classList.add('gcd-lcm-result');
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterGcdLcm();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterGcdLcm);
            
            return;
        }
        
        step++;
        const nextNum = arr[nextIndex];
        
        explanation.innerHTML = `Step ${step}: Calculating LCM(${currentLCM}, ${nextNum})`;
        
        // Highlight current numbers being compared
        const elements = arrayContainer.querySelectorAll('.array-element');
        
        // Highlight all previous elements that contributed to current LCM
        for (let i = 0; i < nextIndex; i++) {
            elements[i].querySelector('.element-value').classList.add('lcm-highlight');
        }
        
        // Highlight the next number
        elements[nextIndex].querySelector('.element-value').classList.add('lcm-highlight');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> LCM(${currentLCM}, ${nextNum}) = 
            </div>
        `;
        
        setTimeout(() => {
            const newLCM = calculateLCM(currentLCM, nextNum);
            
            stepsContainer.innerHTML = stepsContainer.innerHTML.replace(
                `LCM(${currentLCM}, ${nextNum}) = `,
                `LCM(${currentLCM}, ${nextNum}) = ${newLCM}`
            );
            
            explanation.innerHTML = `Step ${step}: LCM(${currentLCM}, ${nextNum}) = ${newLCM}`;
            
            // Show calculation details
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Calculation:</strong> (${currentLCM} × ${nextNum}) ÷ GCD(${currentLCM}, ${nextNum}) = ${newLCM}
                </div>
            `;
            
            // Remove highlights for next step
            elements[nextIndex].querySelector('.element-value').classList.remove('lcm-highlight');
            
            // Continue with next number
            setTimeout(() => {
                executeLCMStep(newLCM, nextIndex + 1);
            }, 2000);
            
        }, 1000);
    }
    
    // Start with first element
    explanation.innerHTML = `Starting with first element: ${arr[0]}`;
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Initial:</strong> Start with first element = ${arr[0]}
        </div>
    `;
    
    const elements = arrayContainer.querySelectorAll('.array-element');
    elements[0].querySelector('.element-value').classList.add('lcm-highlight');
    
    setTimeout(() => {
        executeLCMStep(arr[0], 1);
    }, 1000);
}
// NEW: Return to Original after GCD/LCM Operations
function returnToOriginalAfterGcdLcm() {
    // Reset to original array
    myArray = [...originalArrayForGcdLcm];
    originalArrayForGcdLcm = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset states
    isGcdOperationRunning = false;
    isLcmOperationRunning = false;
    
    _oplog.info('GCD/LCM operation completed - returned to original array');
    _notify.success('Returned to original array after mathematical operation');
}
// NEW: Prime Sieve Handler
function handlePrimeSieve() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isPrimeSieveRunning) {
        _notify.warning('Prime sieve operation is already in progress');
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
        _notify.danger('Prime sieve requires all array elements to be numbers');
        return;
    }
    
    // Check for positive integers
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (num < 0 || !Number.isInteger(num)) {
            _notify.danger('Prime sieve requires positive integers');
            return;
        }
    }
    
    isPrimeSieveRunning = true;
    
    // Store original array
    originalArrayForPrimeSieve = [...myArray];
    
    // Perform prime sieve visualization
    performPrimeSieveVisualization();
}
// NEW: Perform Prime Sieve Visualization
function performPrimeSieveVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Prime Sieve - Identify Prime Numbers</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalPrimeArray"></div>
        </div>
        
        <div class="prime-sieve-explanation">
            <p class="mb-2"><strong>Sieve Algorithm:</strong> Identifying prime numbers (green) and composite numbers (red)</p>
            <p class="mb-0" id="sieveExplanation">Starting prime sieve analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="sieveStepsContainer">
            <h6 class="text-center">Sieve Process Steps</h6>
            <div class="steps-container" id="sieveSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Prime Numbers Found</div>
            <div class="stats-value" id="primesCount">0</div>
        </div>
        
        <div class="primes-list" id="primesListContainer" style="display: none;">
            <h6 class="text-center mb-3">Prime Numbers in Array</h6>
            <div id="primesList"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSieve" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPrimeSieve, 'originalPrimeArray');
    
    executePrimeSieveAlgorithm();
}
// NEW: Execute Prime Sieve Algorithm with Animation
function executePrimeSieveAlgorithm() {
    const arrayContainer = document.getElementById('originalPrimeArray');
    const explanation = document.getElementById('sieveExplanation');
    const stepsContainer = document.getElementById('sieveSteps');
    const primesCount = document.getElementById('primesCount');
    const primesListContainer = document.getElementById('primesListContainer');
    const primesList = document.getElementById('primesList');
    const continueButton = document.getElementById('continueAfterSieve');
    
    const arr = originalArrayForPrimeSieve.map(val => parseInt(val));
    let step = 0;
    let primes = [];
    
    // Helper function to check if a number is prime
    function isPrime(num) {
        if (num <= 1) return false;
        if (num <= 3) return true;
        if (num % 2 === 0 || num % 3 === 0) return false;
        
        for (let i = 5; i * i <= num; i += 6) {
            if (num % i === 0 || num % (i + 2) === 0) return false;
        }
        return true;
    }
    
    function executeSieveStep(index) {
        if (index >= arr.length) {
            // Sieve completed
            explanation.innerHTML = `<strong>Prime Sieve Completed!</strong> Found ${primes.length} prime numbers.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Analysis complete. Found ${primes.length} prime numbers in the array.
                </div>
            `;
            
            // Show primes list
            primesListContainer.style.display = 'block';
            primesList.innerHTML = '';
            primes.forEach(prime => {
                const primeElement = document.createElement('span');
                primeElement.className = 'prime-item';
                primeElement.textContent = prime;
                primeElement.style.animationDelay = `${primes.indexOf(prime) * 100}ms`;
                primesList.appendChild(primeElement);
            });
            
            primesCount.textContent = primes.length;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterPrimeSieve();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPrimeSieve);
            
            return;
        }
        
        step++;
        const currentNum = arr[index];
        
        explanation.innerHTML = `Step ${step}: Checking if ${currentNum} is prime`;
        
        // Highlight current number being checked
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[index].querySelector('.element-value');
        currentElement.classList.add('sieve-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Checking number ${currentNum}...
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Check if the number is prime
            const primeCheck = isPrime(currentNum);
            
            if (primeCheck) {
                // It's a prime number
                currentElement.classList.remove('sieve-current');
                currentElement.classList.add('prime-number');
                primes.push(currentNum);
                
                stepsContainer.innerHTML = stepsContainer.innerHTML.replace(
                    `Checking number ${currentNum}...`,
                    `✓ ${currentNum} is a PRIME number`
                );
                
                explanation.innerHTML = `Step ${step}: ${currentNum} is a PRIME number ✓`;
                
            } else {
                // It's a composite number
                currentElement.classList.remove('sieve-current');
                currentElement.classList.add('composite-number');
                
                stepsContainer.innerHTML = stepsContainer.innerHTML.replace(
                    `Checking number ${currentNum}...`,
                    `✗ ${currentNum} is a COMPOSITE number`
                );
                
                explanation.innerHTML = `Step ${step}: ${currentNum} is a COMPOSITE number ✗`;
            }
            
            // Update primes count
            primesCount.textContent = primes.length;
            
            // Show special cases
            if (currentNum === 0 || currentNum === 1) {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Note:</strong> ${currentNum} is neither prime nor composite
                    </div>
                `;
            }
            
            // Move to next number
            setTimeout(() => {
                executeSieveStep(index + 1);
            }, 1500);
            
        }, 1000);
    }
    
    // Start the sieve process
    explanation.innerHTML = `Starting prime sieve analysis for ${arr.length} numbers...`;
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Initial:</strong> Beginning prime number analysis for array: [${arr.join(', ')}]
        </div>
    `;
    
    // Initial highlight of all elements
    const elements = arrayContainer.querySelectorAll('.array-element');
    elements.forEach((el, idx) => {
        setTimeout(() => {
            el.querySelector('.element-value').classList.add('sieve-multiple');
        }, idx * 100);
    });
    
    setTimeout(() => {
        // Remove initial highlights and start checking
        elements.forEach(el => {
            el.querySelector('.element-value').classList.remove('sieve-multiple');
        });
        executeSieveStep(0);
    }, 1000);
}
// NEW: Enhanced Prime Sieve with Sieve of Eratosthenes
function performEnhancedPrimeSieve() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Sieve of Eratosthenes - Prime Number Identification</h5>
        
        <div class="array-group">
            <div class="array-label">Number Array</div>
            <div class="original-array-container" id="enhancedPrimeArray"></div>
        </div>
        
        <div class="prime-sieve-explanation">
            <p class="mb-2"><strong>Sieve of Eratosthenes:</strong> Classical algorithm for finding all primes up to a given limit</p>
            <p class="mb-0" id="enhancedSieveExplanation">Initializing sieve algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="enhancedSieveStepsContainer">
            <h6 class="text-center">Sieve Algorithm Steps</h6>
            <div class="steps-container" id="enhancedSieveSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Prime Numbers Found</div>
            <div class="stats-value" id="enhancedPrimesCount">0</div>
        </div>
        
        <div class="primes-list" id="enhancedPrimesListContainer" style="display: none;">
            <h6 class="text-center mb-3">Prime Numbers Identified</h6>
            <div id="enhancedPrimesList"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterEnhancedSieve" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPrimeSieve, 'enhancedPrimeArray');
    
    executeEnhancedSieveAlgorithm();
}

// NEW: Execute Enhanced Sieve Algorithm
function executeEnhancedSieveAlgorithm() {
    const arrayContainer = document.getElementById('enhancedPrimeArray');
    const explanation = document.getElementById('enhancedSieveExplanation');
    const stepsContainer = document.getElementById('enhancedSieveSteps');
    const primesCount = document.getElementById('enhancedPrimesCount');
    const primesListContainer = document.getElementById('enhancedPrimesListContainer');
    const primesList = document.getElementById('enhancedPrimesList');
    const continueButton = document.getElementById('continueAfterEnhancedSieve');
    
    const arr = originalArrayForPrimeSieve.map(val => parseInt(val));
    const maxNum = Math.max(...arr);
    let step = 0;
    let primes = [];
    
    // Create a sieve array
    let sieve = Array(maxNum + 1).fill(true);
    sieve[0] = sieve[1] = false;
    
    function executeEnhancedStep(p) {
        if (p * p > maxNum) {
            // Mark remaining primes in the original array
            markPrimesInOriginalArray();
            return;
        }
        
        if (sieve[p]) {
            step++;
            explanation.innerHTML = `Step ${step}: ${p} is prime - marking its multiples`;
            
            // Highlight current prime
            const elements = arrayContainer.querySelectorAll('.array-element');
            elements.forEach((el, index) => {
                if (arr[index] === p) {
                    el.querySelector('.element-value').classList.add('prime-number');
                }
            });
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> ${p} is prime → Marking multiples: 
                </div>
            `;
            
            let multiples = [];
            // Mark multiples of p
            for (let i = p * p; i <= maxNum; i += p) {
                if (sieve[i]) {
                    sieve[i] = false;
                    multiples.push(i);
                    
                    // Highlight multiples in the array
                    elements.forEach((el, index) => {
                        if (arr[index] === i) {
                            setTimeout(() => {
                                el.querySelector('.element-value').classList.add('composite-number');
                            }, multiples.length * 200);
                        }
                    });
                }
            }
            
            stepsContainer.innerHTML = stepsContainer.innerHTML.replace(
                'Marking multiples: ',
                `Marking multiples: ${multiples.join(', ')}`
            );
            
            setTimeout(() => {
                executeEnhancedStep(p + 1);
            }, 1000 + multiples.length * 200);
            
        } else {
            executeEnhancedStep(p + 1);
        }
    }
    
    function markPrimesInOriginalArray() {
        // Final marking of all numbers in the original array
        const elements = arrayContainer.querySelectorAll('.array-element');
        let finalPrimes = [];
        
        elements.forEach((el, index) => {
            const num = arr[index];
            setTimeout(() => {
                if (sieve[num]) {
                    el.querySelector('.element-value').classList.add('prime-number');
                    finalPrimes.push(num);
                } else if (num > 1) {
                    el.querySelector('.element-value').classList.add('composite-number');
                }
            }, index * 200);
        });
        
        setTimeout(() => {
            // Sieve completed
            explanation.innerHTML = `<strong>Sieve of Eratosthenes Completed!</strong> Found ${finalPrimes.length} prime numbers.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Algorithm complete. Identified all prime numbers using Sieve of Eratosthenes.
                </div>
            `;
            
            // Show primes list
            primesListContainer.style.display = 'block';
            primesList.innerHTML = '';
            finalPrimes.forEach(prime => {
                const primeElement = document.createElement('span');
                primeElement.className = 'prime-item';
                primeElement.textContent = prime;
                primesList.appendChild(primeElement);
            });
            
            primesCount.textContent = finalPrimes.length;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterPrimeSieve();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPrimeSieve);
        }, arr.length * 200 + 1000);
    }
    
    // Start the enhanced sieve process
    explanation.innerHTML = `Starting Sieve of Eratosthenes for numbers up to ${maxNum}...`;
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Algorithm:</strong> Sieve of Eratosthenes - Classical prime finding algorithm
        </div>
    `;
    
    setTimeout(() => {
        executeEnhancedStep(2);
    }, 1000);
}
// NEW: Function to return to original array after prime sieve
function returnToOriginalAfterPrimeSieve() {
    if (!isPrimeSieveRunning) {
        return;
    }
    
    // Reset the array to original state
    myArray = [...originalArrayForPrimeSieve];
    
    // Reset the flag
    isPrimeSieveRunning = false;
    
    // Clear original array storage
    originalArrayForPrimeSieve = [];
    
    // Clear the array container and render original array
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    
    // Recreate the array display with the original array
    _render.refresh();
    
    // Show notification
    _notify.success('Returned to original array after prime sieve operation');
    
    // Re-enable the prime sieve button
    primeSieveBtn.disabled = false;
    
    // Reset button text if it was changed
    primeSieveBtn.innerHTML = '<i class="fas fa-filter me-2"></i>Prime Sieve (Identify Primes)';
}
// NEW: Longest Substring Without Repeating Characters Handler
function handleFindLongestSubstring() {
    const inputString = substringInput.value.trim();
    
    if (inputString === '') {
        _notify.warning('Please enter a string to analyze');
        substringInput.focus();
        return;
    }
    
    if (isLongestSubstringRunning) {
        _notify.warning('Longest substring operation is already in progress');
        return;
    }
    
    isLongestSubstringRunning = true;
    
    // Store original array
    originalArrayForSubstring = [...myArray];
    
    // Convert string to character array for visualization
    const charArray = inputString.split('');
    
    // Show longest substring visualization
    showLongestSubstringVisualization(inputString, charArray);
}

// NEW: Show Longest Substring Visualization
function showLongestSubstringVisualization(inputString, charArray) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Longest Substring Without Repeating Characters</h5>
        
        <div class="array-group">
            <div class="array-label">Input String: "${inputString}"</div>
            <div class="char-array-container" id="charArrayDisplay"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Sliding Window Process</div>
            <div id="slidingWindowContainer"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Sliding window with character frequency tracking</p>
            <p class="mb-0" id="substringExplanation">Initializing sliding window algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="substringStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="substringSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Longest Substring Length</div>
            <div class="stats-value" id="currentMaxLength">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Current Longest Substring</div>
            <div class="stats-value" id="currentLongestSubstring">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSubstring" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Render character array
    renderCharArray(charArray, 'charArrayDisplay');
    
    // Start the algorithm animation
    performLongestSubstringAlgorithm(inputString, charArray);
}

// NEW: Render Character Array
function renderCharArray(charArray, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    charArray.forEach((char, index) => {
        const charElement = document.createElement('div');
        charElement.className = 'char-element';
        charElement.innerHTML = `
            <div class="char-value" data-index="${index}">${char}</div>
            <div class="char-index">[${index}]</div>
        `;
        container.appendChild(charElement);
    });
}

// NEW: Perform Longest Substring Algorithm with Animation
function performLongestSubstringAlgorithm(inputString, charArray) {
    const charContainer = document.getElementById('charArrayDisplay');
    const slidingWindowContainer = document.getElementById('slidingWindowContainer');
    const explanation = document.getElementById('substringExplanation');
    const stepsContainer = document.getElementById('substringSteps');
    const currentMaxLength = document.getElementById('currentMaxLength');
    const currentLongestSubstring = document.getElementById('currentLongestSubstring');
    const continueButton = document.getElementById('continueAfterSubstring');
    
    let maxLength = 0;
    let start = 0;
    let charMap = new Map();
    let currentSubstring = '';
    let step = 0;
    let maxStart = 0;
    let maxEnd = 0;
    
    function performAlgorithmStep(end) {
        if (end >= charArray.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Longest substring found.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Longest substring without repeating characters: "${inputString.substring(maxStart, maxEnd + 1)}" (length: ${maxLength})
                </div>
            `;
            
            // Highlight the final longest substring in the character array
            const charElements = charContainer.querySelectorAll('.char-value');
            for (let i = maxStart; i <= maxEnd; i++) {
                setTimeout(() => {
                    charElements[i].classList.add('substring-max');
                }, (i - maxStart) * 200);
            }
            
            // Show final results
            longestSubstringResults.style.display = 'block';
            longestSubstringLength.textContent = maxLength;
            longestSubstringValue.textContent = `"${inputString.substring(maxStart, maxEnd + 1)}"`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterSubstring();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSubstring);
            
            return;
        }
        
        step++;
        const currentChar = charArray[end];
        
        // Update explanation
        explanation.innerHTML = `Step ${step}: Processing character at index ${end} = "${currentChar}"`;
        
        // Highlight current character
        const charElements = charContainer.querySelectorAll('.char-value');
        charElements[end].classList.add('substring-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Processing index ${end} = "${currentChar}"
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            if (charMap.has(currentChar) && charMap.get(currentChar) >= start) {
                // Duplicate character found
                const duplicateIndex = charMap.get(currentChar);
                explanation.innerHTML = `Step ${step}: Duplicate character "${currentChar}" found at index ${duplicateIndex}`;
                
                // Highlight duplicate character
                charElements[duplicateIndex].classList.add('substring-duplicate');
                charElements[end].classList.add('substring-duplicate');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}:</strong> Duplicate "${currentChar}" found! Moving start from ${start} to ${duplicateIndex + 1}
                    </div>
                `;
                
                setTimeout(() => {
                    // Remove duplicate highlights
                    charElements[duplicateIndex].classList.remove('substring-duplicate');
                    charElements[end].classList.remove('substring-duplicate');
                    
                    // Move start pointer
                    start = charMap.get(currentChar) + 1;
                    
                    // Update current substring
                    currentSubstring = inputString.substring(start, end + 1);
                    
                    // Update sliding window visualization
                    updateSlidingWindowVisualization(start, end, currentSubstring);
                    
                    // Continue algorithm
                    charMap.set(currentChar, end);
                    checkMaxLength(end);
                }, 1500);
                
            } else {
                // No duplicate, extend window
                currentSubstring = inputString.substring(start, end + 1);
                explanation.innerHTML = `Step ${step}: No duplicate. Current substring: "${currentSubstring}"`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}:</strong> No duplicate. Window extended to: "${currentSubstring}"
                    </div>
                `;
                
                // Update sliding window visualization
                updateSlidingWindowVisualization(start, end, currentSubstring);
                
                // Add character to map and check max length
                charMap.set(currentChar, end);
                checkMaxLength(end);
            }
            
            function checkMaxLength(end) {
                const currentLength = end - start + 1;
                
                if (currentLength > maxLength) {
                    maxLength = currentLength;
                    maxStart = start;
                    maxEnd = end;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>New Maximum!</strong> Length: ${maxLength}, Substring: "${inputString.substring(start, end + 1)}"
                        </div>
                    `;
                    
                    // Highlight the new maximum substring
                    const allCharElements = charContainer.querySelectorAll('.char-value');
                    for (let i = start; i <= end; i++) {
                        allCharElements[i].classList.add('substring-max');
                    }
                    
                    // Remove max highlight from previous substrings after a delay
                    setTimeout(() => {
                        for (let i = 0; i < allCharElements.length; i++) {
                            if (i < start || i > end) {
                                allCharElements[i].classList.remove('substring-max');
                            }
                        }
                    }, 1000);
                }
                
                // Update current stats
                currentMaxLength.textContent = maxLength;
                currentLongestSubstring.textContent = `"${inputString.substring(maxStart, maxEnd + 1)}"`;
                
                // Remove current highlight and continue
                charElements[end].classList.remove('substring-current');
                
                // Continue to next character
                setTimeout(() => {
                    performAlgorithmStep(end + 1);
                }, 1000);
            }
        }, 1000);
    }
    
    // Start algorithm
    performAlgorithmStep(0);
}

// NEW: Update Sliding Window Visualization
function updateSlidingWindowVisualization(start, end, currentSubstring) {
    const slidingWindowContainer = document.getElementById('slidingWindowContainer');
    
    const windowElement = document.createElement('div');
    windowElement.className = 'substring-window';
    windowElement.innerHTML = `
        <div class="substring-window-label">Window [${start}-${end}]</div>
        <div class="char-array-container">
            ${currentSubstring.split('').map((char, index) => `
                <div class="char-element">
                    <div class="char-value substring-included">${char}</div>
                    <div class="char-index">[${start + index}]</div>
                </div>
            `).join('')}
        </div>
        <div class="text-center mt-2">
            <small>Current Substring: "${currentSubstring}" (Length: ${end - start + 1})</small>
        </div>
    `;
    
    // Clear previous window and add new one
    slidingWindowContainer.innerHTML = '';
    slidingWindowContainer.appendChild(windowElement);
}

// NEW: Return to Original after Substring Operation
function returnToOriginalAfterSubstring() {
    // Reset to original array
    myArray = [...originalArrayForSubstring];
    originalArrayForSubstring = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isLongestSubstringRunning = false;
    
    // Clear input and hide results
    substringInput.value = '';
    longestSubstringResults.style.display = 'none';
    
    _oplog.info('Longest substring operation completed - returned to original array');
    _notify.success('Returned to original array after longest substring operation');
}
// NEW: Subarray Product Less Than K Handler
function handleSubarrayProduct() {
    const k = parseFloat(subarrayProductK.value);
    
    if (isNaN(k) || k <= 0) {
        _notify.danger('Please enter a valid positive k value');
        subarrayProductK.focus();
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
        _notify.danger('Subarray product operations require all array elements to be numbers');
        return;
    }
    
    if (isSubarrayProductRunning) {
        _notify.warning('A subarray product operation is already in progress');
        return;
    }
    
    isSubarrayProductRunning = true;
    
    // Store original array
    originalArrayForProduct = [...myArray];
    
    // Perform subarray product visualization
    performSubarrayProductVisualization(k);
}
// NEW: Perform Subarray Product Visualization
function performSubarrayProductVisualization(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Subarray Product Less Than ${k}</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalProductArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Subarray Product Analysis</div>
            <div class="transformed-array-container" id="transformedProductArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find all contiguous subarrays with product less than ${k}</p>
            <p class="mb-0" id="productExplanation">Initializing subarray product analysis...</p>
        </div>
        
        <!-- Valid Subarrays Count and List - Placed between analysis and steps -->
        <div class="stats-card mt-3">
            <div>Valid Subarrays Count</div>
            <div class="stats-value" id="validSubarraysCount">0</div>
        </div>
        
        <div class="subarrays-results mt-3" id="productSubarraysResults">
            <h6 class="text-center">Valid Subarrays (Product < ${k})</h6>
            <div id="productSubarraysList" class="mt-2 text-center">No valid subarrays found yet...</div>
        </div>
        
        <div class="algorithm-steps mt-3" id="productStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="productSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterProduct" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForProduct, 'originalProductArray');
    renderArrayInContainer([...originalArrayForProduct], 'transformedProductArray');
    
    executeSubarrayProductAlgorithm(k);
}
// NEW: Execute Subarray Product Algorithm with Animation
// NEW: Execute Subarray Product Algorithm with Animation
function executeSubarrayProductAlgorithm(k) {
    const arrayContainer = document.getElementById('transformedProductArray');
    const originalContainer = document.getElementById('originalProductArray');
    const explanation = document.getElementById('productExplanation');
    const stepsContainer = document.getElementById('productSteps');
    const validSubarraysCount = document.getElementById('validSubarraysCount');
    const productSubarraysResults = document.getElementById('productSubarraysResults');
    const productSubarraysList = document.getElementById('productSubarraysList');
    const continueButton = document.getElementById('continueAfterProduct');
    
    const arr = originalArrayForProduct.map(val => parseFloat(val));
    let validSubarrays = [];
    let step = 0;
    let totalValid = 0;
    
    // Algorithm: Sliding window approach for subarray product less than k
    function executeProductStep(left, right, currentProduct) {
        if (left >= arr.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Found ${totalValid} subarrays with product < ${k}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total ${totalValid} valid subarrays found with product less than ${k}
                </div>
            `;
            
            validSubarraysCount.textContent = totalValid;
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterProduct();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterProduct);
            
            return;
        }
        
        step++;
        
        if (right >= arr.length) {
            // Move to next starting position
            executeProductStep(left + 1, left + 1, 1);
            return;
        }
        
        // Calculate current product
        let newProduct = currentProduct * arr[right];
        
        // Update explanation
        explanation.innerHTML = `Checking subarray [${left}-${right}]: product = ${newProduct.toFixed(2)}`;
        
        // Highlight current window
        const elements = arrayContainer.querySelectorAll('.array-element');
        const originalElements = originalContainer.querySelectorAll('.array-element');
        
        // Clear previous highlights
        elements.forEach(el => {
            const valueDiv = el.querySelector('.element-value');
            valueDiv.classList.remove('product-window-current', 'product-window-included', 
                                   'product-window-valid', 'product-window-invalid');
        });
        
        // Highlight current window
        for (let i = left; i <= right; i++) {
            if (i < elements.length) {
                const valueDiv = elements[i].querySelector('.element-value');
                const originalValueDiv = originalElements[i].querySelector('.element-value');
                
                valueDiv.classList.add('product-window-included');
                originalValueDiv.classList.add('product-window-included');
            }
        }
        
        // Highlight current right pointer
        if (right < elements.length) {
            const rightElement = elements[right].querySelector('.element-value');
            const originalRightElement = originalElements[right].querySelector('.element-value');
            
            rightElement.classList.add('product-window-current');
            originalRightElement.classList.add('product-window-current');
        }
        
        // Check if product is valid
        if (newProduct < k) {
            // Valid subarray found
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Subarray [${left}-${right}] product = ${newProduct.toFixed(2)} < ${k} ✓ VALID
                </div>
            `;
            
            // Highlight as valid
            for (let i = left; i <= right; i++) {
                if (i < elements.length) {
                    const valueDiv = elements[i].querySelector('.element-value');
                    const originalValueDiv = originalElements[i].querySelector('.element-value');
                    
                    valueDiv.classList.add('product-window-valid');
                    originalValueDiv.classList.add('product-window-valid');
                }
            }
            
            // Add to valid subarrays
            validSubarrays.push({
                start: left,
                end: right,
                values: arr.slice(left, right + 1),
                product: newProduct
            });
            totalValid++;
            validSubarraysCount.textContent = totalValid;
            
            // Update valid subarrays display in real-time
            updateValidSubarraysDisplay();
            
            // Continue expanding window
            setTimeout(() => {
                executeProductStep(left, right + 1, newProduct);
            }, 1500);
            
        } else {
            // Invalid subarray
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> Subarray [${left}-${right}] product = ${newProduct.toFixed(2)} ≥ ${k} ✗ INVALID
                </div>
            `;
            
            // Highlight as invalid
            for (let i = left; i <= right; i++) {
                if (i < elements.length) {
                    const valueDiv = elements[i].querySelector('.element-value');
                    const originalValueDiv = originalElements[i].querySelector('.element-value');
                    
                    valueDiv.classList.add('product-window-invalid');
                    originalValueDiv.classList.add('product-window-invalid');
                }
            }
            
            // Move to next starting position
            setTimeout(() => {
                executeProductStep(left + 1, left + 1, 1);
            }, 1500);
        }
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }
    
    // Function to update valid subarrays display in real-time
    function updateValidSubarraysDisplay() {
        if (validSubarrays.length > 0) {
            productSubarraysResults.style.display = 'block';
            productSubarraysList.innerHTML = '';
            
            validSubarrays.forEach((subarray, index) => {
                const subarrayItem = document.createElement('span');
                subarrayItem.className = 'product-subarray-item';
                subarrayItem.textContent = `[${subarray.values.join(', ')}]`;
                subarrayItem.title = `Product: ${subarray.product.toFixed(2)}, Indices: ${subarray.start}-${subarray.end}`;
                productSubarraysList.appendChild(subarrayItem);
                
                // Add space between items
                if (index < validSubarrays.length - 1) {
                    productSubarraysList.appendChild(document.createTextNode(' '));
                }
            });
        }
    }
    
    // Initialize the display
    productSubarraysResults.style.display = 'block';
    productSubarraysList.innerHTML = 'No valid subarrays found yet...';
    validSubarraysCount.textContent = '0';
    
    // Start algorithm execution
    executeProductStep(0, 0, 1);
}

// NEW: Return to Original after Product Operation
function returnToOriginalAfterProduct() {
    // Reset to original array
    myArray = [...originalArrayForProduct];
    originalArrayForProduct = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSubarrayProductRunning = false;
    
    // Clear input
    subarrayProductK.value = '';
    
    _oplog.info('Subarray product operation completed - returned to original array');
    _notify.success('Returned to original array after subarray product operation');
}
// NEW: Leader in Array Handler
function handleLeaderInArray() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isLeaderOperationRunning) {
        _notify.warning('Leader operation is already in progress');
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
        _notify.danger('Leader operation requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForLeader = [...myArray];
    
    // Show leader visualization
    showLeaderVisualization();
}
// NEW: Show Leader Visualization
function showLeaderVisualization() {
    isLeaderOperationRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Leader in Array Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalLeaderArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Leader Detection Process</div>
            <div class="transformed-array-container" id="transformedLeaderArray"></div>
        </div>

        <!-- Leader Positions Display - Added between Process and Steps -->
        <div class="array-group mt-4">
            <div class="array-label">Leader Positions</div>
            <div class="subarrays-container" id="leaderPositionsContainer">
                <div class="text-center text-muted" id="leaderPositionsPlaceholder">
                    Leaders will be displayed here as they are found...
                </div>
                <div class="d-flex flex-wrap justify-content-center mt-2" id="leaderPositionsDisplay"></div>
            </div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Leader Definition:</strong> An element is a leader if it's greater than all elements to its right</p>
            <p class="mb-0" id="leaderExplanation">Starting leader detection algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="leaderStepsContainer">
            <h6 class="text-center">Leader Detection Steps</h6>
            <div class="steps-container" id="leaderSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Leaders Found</div>
            <div class="stats-value" id="leadersFoundValue">0</div>
        </div>
        
        <div class="table-container mt-3" id="leaderTableContainer" style="display: none;">
            <h6 class="text-center">Leader Positions Table</h6>
            <table class="leader-table">
                <thead>
                    <tr>
                        <th>Element</th>
                        <th>Index</th>
                        <th>Is Leader</th>
                        <th>Reason</th>
                    </tr>
                </thead>
                <tbody id="leaderTableBody">
                </tbody>
            </table>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterLeader" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForLeader, 'originalLeaderArray');
    renderArrayInContainer([...originalArrayForLeader], 'transformedLeaderArray');
    
    performLeaderDetectionAnimation();
}
// NEW: Perform Leader Detection Animation
function performLeaderDetectionAnimation() {
    const originalContainer = document.getElementById('originalLeaderArray');
    const transformedContainer = document.getElementById('transformedLeaderArray');
    const explanation = document.getElementById('leaderExplanation');
    const stepsContainer = document.getElementById('leaderSteps');
    const leadersFoundValue = document.getElementById('leadersFoundValue');
    const leaderTableContainer = document.getElementById('leaderTableContainer');
    const leaderTableBody = document.getElementById('leaderTableBody');
    const leaderPositionsDisplay = document.getElementById('leaderPositionsDisplay');
    const leaderPositionsPlaceholder = document.getElementById('leaderPositionsPlaceholder');
    const continueButton = document.getElementById('continueAfterLeader');
    
    const arr = originalArrayForLeader.map(val => parseFloat(val));
    const leaders = [];
    const leaderIndices = []; // Store both value and index
    let maxFromRight = -Infinity;
    let step = 0;
    let currentIndex = arr.length - 1;
    
    // Initialize table
    leaderTableBody.innerHTML = '';
    for (let i = 0; i < arr.length; i++) {
        leaderTableBody.innerHTML += `
            <tr>
                <td>${arr[i]}</td>
                <td>${i}</td>
                <td>Checking...</td>
                <td>-</td>
            </tr>
        `;
    }
    
    // Function to update leader positions display
    function updateLeaderPositionsDisplay() {
        if (leaders.length === 0) {
            leaderPositionsPlaceholder.style.display = 'block';
            leaderPositionsDisplay.innerHTML = '';
            return;
        }
        
        leaderPositionsPlaceholder.style.display = 'none';
        leaderPositionsDisplay.innerHTML = '';
        
        // Display leaders in the order they were found (from right to left)
        leaders.forEach((leader, index) => {
            const leaderIndex = arr.indexOf(leader);
            const leaderElement = document.createElement('div');
            leaderElement.className = 'array-element mx-2';
            leaderElement.innerHTML = `
                <div class="element-value leader-element" style="animation-delay: ${index * 0.2}s">
                    ${leader}
                </div>
                <div class="element-index">Index: ${leaderIndex}</div>
            `;
            leaderPositionsDisplay.appendChild(leaderElement);
        });
    }
    
    function performLeaderStep() {
        if (currentIndex < 0) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Leader Detection Completed!</strong> Found ${leaders.length} leaders.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Leaders found: [${leaders.reverse().join(', ')}]
                </div>
            `;
            
            // Update final leader positions display
            updateLeaderPositionsDisplay();
            
            // Show final table
            leaderTableContainer.style.display = 'block';
            
            // Highlight all leaders in final display
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            leaders.forEach((leader, index) => {
                const leaderIndex = arr.indexOf(leader);
                setTimeout(() => {
                    transformedElements[leaderIndex].querySelector('.element-value').classList.add('leader-element');
                }, index * 500);
            });
            
            leadersFoundValue.textContent = leaders.length;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterLeader();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterLeader);
            
            return;
        }
        
        step++;
        const currentElement = arr[currentIndex];
        
        explanation.innerHTML = `Step ${step}: Checking element at index ${currentIndex} = ${currentElement}`;
        
        // Highlight current element
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        const currentElementDiv = transformedElements[currentIndex].querySelector('.element-value');
        currentElementDiv.classList.add('leader-candidate');
        
        // Update table
        const tableRows = leaderTableBody.querySelectorAll('tr');
        tableRows[currentIndex].cells[2].textContent = 'Checking...';
        tableRows[currentIndex].cells[3].textContent = `Comparing with maxFromRight (${maxFromRight})`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Checking arr[${currentIndex}] = ${currentElement}, maxFromRight = ${maxFromRight === -Infinity ? '-∞' : maxFromRight}
            </div>
        `;
        
        setTimeout(() => {
            if (currentElement >= maxFromRight) {
                // Current element is a leader
                leaders.push(currentElement);
                leaderIndices.push({value: currentElement, index: currentIndex});
                maxFromRight = currentElement;
                
                explanation.innerHTML = `Step ${step}: Element ${currentElement} at index ${currentIndex} is a LEADER!`;
                
                currentElementDiv.classList.remove('leader-candidate');
                currentElementDiv.classList.add('leader-element');
                
                // Update table
                tableRows[currentIndex].cells[2].textContent = 'YES';
                tableRows[currentIndex].cells[2].className = 'leader-position';
                tableRows[currentIndex].cells[3].textContent = `Greater than all elements to the right (maxFromRight = ${maxFromRight})`;
                
                // Update leader positions display
                updateLeaderPositionsDisplay();
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Leader Found!</strong> arr[${currentIndex}] = ${currentElement} is a leader. New maxFromRight = ${maxFromRight}
                    </div>
                `;
                
            } else {
                // Current element is not a leader
                explanation.innerHTML = `Step ${step}: Element ${currentElement} at index ${currentIndex} is NOT a leader`;
                
                currentElementDiv.classList.remove('leader-candidate');
                currentElementDiv.classList.add('non-leader');
                
                // Update table
                tableRows[currentIndex].cells[2].textContent = 'NO';
                tableRows[currentIndex].cells[3].textContent = `Not greater than maxFromRight (${maxFromRight})`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Not a Leader:</strong> arr[${currentIndex}] = ${currentElement} ≤ maxFromRight (${maxFromRight})
                    </div>
                `;
            }
            
            leadersFoundValue.textContent = leaders.length;
            
            // Move to next element (from right to left)
            currentIndex--;
            
            // Continue to next step
            setTimeout(performLeaderStep, 2000);
        }, 1500);
    }
    
    // Start from the rightmost element
    performLeaderStep();
}
// NEW: Return to Original after Leader Operation
function returnToOriginalAfterLeader() {
    // Reset to original array
    myArray = [...originalArrayForLeader];
    originalArrayForLeader = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isLeaderOperationRunning = false;
    
    _oplog.info('Leader detection completed - returned to original array');
    _notify.success('Returned to original array after leader detection');
}
// NEW: Jump Game Handler
function handleJumpGame() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isJumpGameRunning) {
        _notify.warning('Jump Game is already in progress');
        return;
    }
    
    // Check if array contains numbers
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseInt(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('Jump Game requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForJumpGame = [...myArray];
    
    // Show Jump Game visualization
    showJumpGameVisualization();
}

// NEW: Show Jump Game Visualization
function showJumpGameVisualization() {
    isJumpGameRunning = true;
    
    const jumpGameContainer = document.createElement('div');
    jumpGameContainer.className = 'dual-operation-container';
    jumpGameContainer.innerHTML = `
        <h5 class="text-center mb-3">Jump Game - Can Reach Final Position?</h5>
        
        <div class="array-group">
            <div class="array-label">Jump Array (Maximum jump length at each position)</div>
            <div class="original-array-container" id="jumpGameArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Problem:</strong> Starting at index 0, can you reach the last index?</p>
            <p class="mb-0" id="jumpGameExplanation">Initializing Jump Game analysis...</p>
        </div>
        
        <div class="table-container">
            <table class="jump-game-table" id="jumpGameTable">
                <thead>
                    <tr>
                        <th>Step</th>
                        <th>Current Position</th>
                        <th>Max Reach</th>
                        <th>Can Reach End?</th>
                        <th>Next Possible Positions</th>
                    </tr>
                </thead>
                <tbody id="jumpGameTableBody">
                </tbody>
            </table>
        </div>
        
        <div class="jump-game-result" id="jumpGameResult" style="display: none;">
            <!-- Result will be displayed here -->
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterJumpGame" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(jumpGameContainer);
    
    renderArrayInContainer(originalArrayForJumpGame, 'jumpGameArray');
    
    performJumpGameAnalysis();
}

// NEW: Perform Jump Game Analysis with Animation
function performJumpGameAnalysis() {
    const arrayContainer = document.getElementById('jumpGameArray');
    const explanation = document.getElementById('jumpGameExplanation');
    const tableBody = document.getElementById('jumpGameTableBody');
    const resultDiv = document.getElementById('jumpGameResult');
    const continueButton = document.getElementById('continueAfterJumpGame');
    
    const nums = originalArrayForJumpGame.map(val => parseInt(val));
    const n = nums.length;
    let maxReach = 0;
    let step = 0;
    let canReachEnd = false;
    
    function performJumpStep(i) {
        if (i >= n) {
            // Analysis completed
            const finalResult = maxReach >= n - 1;
            canReachEnd = finalResult;
            
            explanation.innerHTML = `<strong>Jump Game Analysis Completed!</strong>`;
            
            // Add final result to table
            tableBody.innerHTML += `
                <tr>
                    <td>Final</td>
                    <td>-</td>
                    <td>${maxReach}</td>
                    <td class="${finalResult ? 'jump-game-reachable-cell' : 'jump-game-unreachable-cell'}">
                        ${finalResult ? 'YES' : 'NO'}
                    </td>
                    <td>-</td>
                </tr>
            `;
            
            // Show final result
            if (finalResult) {
                resultDiv.innerHTML = `
                    <div class="jump-game-success">
                        <i class="fas fa-check-circle me-2"></i>
                        REACHING FINAL POSITION: <span style="color: var(--success-color);">POSSIBLE</span>
                        <p class="mt-2 mb-0" style="font-size: 0.9rem;">Successfully reached the last index!</p>
                    </div>
                `;
                
                // Highlight the path or show success animation
                const elements = arrayContainer.querySelectorAll('.array-element');
                elements[n - 1].querySelector('.element-value').classList.add('jump-game-possible');
                
            } else {
                resultDiv.innerHTML = `
                    <div class="jump-game-failure">
                        <i class="fas fa-times-circle me-2"></i>
                        REACHING FINAL POSITION: <span style="color: var(--danger-color);">NOT POSSIBLE</span>
                        <p class="mt-2 mb-0" style="font-size: 0.9rem;">Cannot reach the last index from first index</p>
                    </div>
                `;
                
                // Highlight the unreachable state
                const elements = arrayContainer.querySelectorAll('.array-element');
                elements[n - 1].querySelector('.element-value').classList.add('jump-game-unreachable');
            }
            
            resultDiv.style.display = 'block';
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterJumpGame();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterJumpGame);
            
            return;
        }
        
        step++;
        
        // Update explanation
        explanation.innerHTML = `Step ${step}: At position ${i}, max reach = ${maxReach}`;
        
        // Highlight current position
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[i].querySelector('.element-value');
        currentElement.classList.add('jump-game-current');
        
        // Calculate next possible positions
        const currentJump = nums[i];
        const nextPositions = [];
        for (let j = 1; j <= currentJump; j++) {
            if (i + j < n) {
                nextPositions.push(i + j);
            }
        }
        
        // Update max reach
        const newMaxReach = Math.max(maxReach, i + nums[i]);
        const maxReachUpdated = newMaxReach > maxReach;
        
        // Add to table
        tableBody.innerHTML += `
            <tr class="${maxReachUpdated ? 'jump-game-current-cell' : ''}">
                <td>${step}</td>
                <td>${i} (jump: ${nums[i]})</td>
                <td>${newMaxReach}</td>
                <td class="${newMaxReach >= n - 1 ? 'jump-game-reachable-cell' : ''}">
                    ${newMaxReach >= n - 1 ? 'YES' : 'NO'}
                </td>
                <td>${nextPositions.length > 0 ? nextPositions.join(', ') : 'None'}</td>
            </tr>
        `;
        
        // Scroll table to bottom
        const tableContainer = tableBody.parentElement.parentElement;
        tableContainer.scrollTop = tableContainer.scrollHeight;
        
        // Highlight reachable positions
        setTimeout(() => {
            for (let j = i + 1; j <= Math.min(i + currentJump, n - 1); j++) {
                elements[j].querySelector('.element-value').classList.add('jump-game-reachable');
            }
            
            setTimeout(() => {
                // Remove current highlight
                currentElement.classList.remove('jump-game-current');
                
                // Update max reach
                maxReach = newMaxReach;
                
                // Move to next position
                if (i < maxReach && i < n - 1) {
                    performJumpStep(i + 1);
                } else {
                    performJumpStep(n); // End analysis
                }
            }, 1500);
        }, 1000);
    }
    
    // Clear table
    tableBody.innerHTML = '';
    
    // Start analysis from position 0
    performJumpStep(0);
}

// NEW: Return to Original after Jump Game
function returnToOriginalAfterJumpGame() {
    // Reset to original array
    myArray = [...originalArrayForJumpGame];
    originalArrayForJumpGame = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isJumpGameRunning = false;
    
    _oplog.info('Jump Game analysis completed - returned to original array');
    _notify.success('Returned to original array after Jump Game analysis');
}
// NEW: Best Time to Buy and Sell Stock Handler
function handleBestTimeStock() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isStockOperationRunning) {
        _notify.warning('Stock operation is already in progress');
        return;
    }
    
    // Check if array contains valid numbers (stock prices)
    let allValidNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (isNaN(num) || num < 0) {
            allValidNumbers = false;
            break;
        }
    }
    
    if (!allValidNumbers) {
        _notify.danger('Stock prices must be valid positive numbers');
        return;
    }
    
    if (myArray.length < 2) {
        _notify.warning('Need at least 2 days of stock prices');
        return;
    }
    
    isStockOperationRunning = true;
    
    // Store original array
    originalArrayForStock = [...myArray];
    
    // Show stock problem visualization
    showStockProblemVisualization();
}
// NEW: Show Stock Problem Visualization
function showStockProblemVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Best Time to Buy and Sell Stock</h5>
        
        <!-- Results at the TOP -->
        <div class="row mb-4" id="stockResultsTop" style="display: none;">
            <div class="col-md-4">
                <div class="stats-card">
                    <div><i class="fas fa-shopping-cart me-2"></i>Buy Day</div>
                    <div class="stats-value" id="buyDayValueTop">-</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div><i class="fas fa-cash-register me-2"></i>Sell Day</div>
                    <div class="stats-value" id="sellDayValueTop">-</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div><i class="fas fa-chart-line me-2"></i>Maximum Profit</div>
                    <div class="stats-value text-success" id="maxProfitValueTop">0</div>
                </div>
            </div>
        </div>
        
        <div class="profit-highlight text-center mb-4" id="profitSummaryTop" style="display: none;">
            <h4 class="mb-1">Maximum Profit: <span class="text-success" id="profitAmountTop">0</span></h4>
            <p class="mb-0">Buy on Day <span id="buyDaySummary">-</span>, Sell on Day <span id="sellDaySummary">-</span></p>
        </div>
        
        <div class="array-group">
            <div class="array-label">Stock Prices (Day 0 to ${myArray.length-1})</div>
            <div class="original-array-container" id="stockPricesArray"></div>
        </div>
        
        <div class="stock-explanation">
            <p class="mb-2"><strong>Problem:</strong> Find the maximum profit from buying and selling stocks</p>
            <p class="mb-0" id="stockExplanation">Initializing stock analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="stockStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="stockSteps"></div>
        </div>
        
        <!-- Original stats cards (kept for reference but will be hidden when top results show) -->
        <div class="row mt-3" id="originalStatsCards">
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Buy Day</div>
                    <div class="stats-value" id="buyDayValue">-</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Sell Day</div>
                    <div class="stats-value" id="sellDayValue">-</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Maximum Profit</div>
                    <div class="stats-value" id="maxProfitValue">0</div>
                </div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterStock" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForStock, 'stockPricesArray');
    
    performStockAlgorithmAnimation();
}
// NEW: Perform Stock Algorithm Animation
function performStockAlgorithmAnimation() {
    const arrayContainer = document.getElementById('stockPricesArray');
    const explanation = document.getElementById('stockExplanation');
    const stepsContainer = document.getElementById('stockSteps');
    
    // Original stats cards
    const buyDayValue = document.getElementById('buyDayValue');
    const sellDayValue = document.getElementById('sellDayValue');
    const maxProfitValue = document.getElementById('maxProfitValue');
    
    // Top position elements
    const stockResultsTop = document.getElementById('stockResultsTop');
    const buyDayValueTop = document.getElementById('buyDayValueTop');
    const sellDayValueTop = document.getElementById('sellDayValueTop');
    const maxProfitValueTop = document.getElementById('maxProfitValueTop');
    const profitSummaryTop = document.getElementById('profitSummaryTop');
    const profitAmountTop = document.getElementById('profitAmountTop');
    const buyDaySummary = document.getElementById('buyDaySummary');
    const sellDaySummary = document.getElementById('sellDaySummary');
    
    const continueButton = document.getElementById('continueAfterStock');
    
    const prices = originalArrayForStock.map(val => parseFloat(val));
    let minPrice = Infinity;
    let maxProfit = 0;
    let buyDay = 0;
    let sellDay = 0;
    let currentMinDay = 0;
    let step = 0;
    
    function performStockStep(day) {
        if (day >= prices.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Maximum profit calculated.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Buy on day ${buyDay} (price ${prices[buyDay]}), Sell on day ${sellDay} (price ${prices[sellDay]})
                </div>
                <div class="algorithm-step active">
                    <strong>Profit:</strong> ${prices[sellDay]} - ${prices[buyDay]} = ${maxProfit}
                </div>
            `;
            
            // Show top results
            setTimeout(() => {
                stockResultsTop.style.display = 'flex';
                profitSummaryTop.style.display = 'block';
                
                // Update top position values
                buyDayValueTop.textContent = `Day ${buyDay} (Price: ${prices[buyDay]})`;
                sellDayValueTop.textContent = `Day ${sellDay} (Price: ${prices[sellDay]})`;
                maxProfitValueTop.textContent = maxProfit;
                
                profitAmountTop.textContent = maxProfit;
                buyDaySummary.textContent = buyDay;
                sellDaySummary.textContent = sellDay;
                
                // Update original stats cards as well
                buyDayValue.textContent = `Day ${buyDay} (Price: ${prices[buyDay]})`;
                sellDayValue.textContent = `Day ${sellDay} (Price: ${prices[sellDay]})`;
                maxProfitValue.textContent = maxProfit;
            }, 500);
            
            // Highlight final buy and sell days
            const elements = arrayContainer.querySelectorAll('.array-element');
            
            // Highlight buy day
            setTimeout(() => {
                elements[buyDay].querySelector('.element-value').classList.add('buy-day');
            }, 1000);
            
            // Highlight sell day
            setTimeout(() => {
                elements[sellDay].querySelector('.element-value').classList.add('sell-day');
            }, 1500);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 8 seconds
            setTimeout(() => {
                returnToOriginalAfterStock();
            }, 8000);
            
            continueButton.addEventListener('click', returnToOriginalAfterStock);
            
            return;
        }
        
        step++;
        const currentPrice = prices[day];
        
        // Update explanation
        explanation.innerHTML = `Day ${day}: Current price = ${currentPrice}`;
        
        // Highlight current day
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[day].querySelector('.element-value');
        currentElement.classList.add('profit-calculation');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Day ${day}, Price = ${currentPrice}
            </div>
        `;
        
        setTimeout(() => {
            // Check if this is a new minimum price
            if (currentPrice < minPrice) {
                minPrice = currentPrice;
                currentMinDay = day;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>New Minimum:</strong> Day ${day} is new lowest price (${currentPrice})
                    </div>
                `;
                
                // Highlight as new minimum
                currentElement.classList.remove('profit-calculation');
                currentElement.classList.add('current-min');
                
                // Remove previous minimum highlight if any
                if (day > 0) {
                    elements[currentMinDay - 1]?.querySelector('.element-value')?.classList.remove('current-min');
                }
                
            } else {
                // Calculate potential profit
                const potentialProfit = currentPrice - minPrice;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Profit Check:</strong> Current price ${currentPrice} - Min price ${minPrice} = ${potentialProfit}
                    </div>
                `;
                
                if (potentialProfit > maxProfit) {
                    maxProfit = potentialProfit;
                    buyDay = currentMinDay;
                    sellDay = day;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>New Maximum Profit!</strong> ${potentialProfit} (Buy: Day ${buyDay}, Sell: Day ${day})
                        </div>
                    `;
                    
                    // Update display values in real-time (both top and original)
                    buyDayValue.textContent = `Day ${buyDay} (Price: ${prices[buyDay]})`;
                    sellDayValue.textContent = `Day ${day} (Price: ${currentPrice})`;
                    maxProfitValue.textContent = maxProfit;
                    
                    // Update top values if they're visible
                    if (stockResultsTop.style.display === 'flex') {
                        buyDayValueTop.textContent = `Day ${buyDay} (Price: ${prices[buyDay]})`;
                        sellDayValueTop.textContent = `Day ${day} (Price: ${currentPrice})`;
                        maxProfitValueTop.textContent = maxProfit;
                        profitAmountTop.textContent = maxProfit;
                        buyDaySummary.textContent = buyDay;
                        sellDaySummary.textContent = day;
                    }
                    
                    // Highlight buy and sell days temporarily
                    if (buyDay !== day) {
                        elements[buyDay].querySelector('.element-value').classList.add('buy-day');
                        currentElement.classList.add('sell-day');
                        
                        // Remove temporary highlights after delay
                        setTimeout(() => {
                            elements[buyDay].querySelector('.element-value').classList.remove('buy-day');
                            currentElement.classList.remove('sell-day');
                        }, 1000);
                    }
                }
                
                currentElement.classList.remove('profit-calculation');
            }
            
            // Scroll to bottom of steps
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Move to next day
            performStockStep(day + 1);
        }, 2000);
    }
    
    // Start algorithm execution
    performStockStep(0);
}

// NEW: Return to Original after Stock Operation
function returnToOriginalAfterStock() {
    // Reset to original array
    myArray = [...originalArrayForStock];
    originalArrayForStock = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isStockOperationRunning = false;
    
    _oplog.info('Best Time to Buy/Sell Stock analysis completed');
    _notify.success('Returned to original array after stock analysis');
}
// NEW: Find Subarray with Sum Closest to Zero Handler
function handleFindSubarrayNearZero() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isNearZeroRunning) {
        _notify.warning('Near zero subarray search is already in progress');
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
        _notify.danger('This operation requires all array elements to be numbers');
        return;
    }
    
    isNearZeroRunning = true;
    
    // Store original array
    originalArrayForNearZero = [...myArray];
    
    // Show near zero subarray visualization
    showNearZeroSubarrayVisualization();
}

// NEW: Show Near Zero Subarray Visualization
function showNearZeroSubarrayVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Subarray with Sum Closest to Zero</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalNearZeroArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Subarray Search Process</div>
            <div class="transformed-array-container" id="transformedNearZeroArray"></div>
        </div>

        <!-- Subarrays Results Section - Moved between process and algorithm steps -->
        <div class="near-zero-results mt-3" id="nearZeroResults">
            <h6 class="text-center">Subarrays with Sum Near Zero</h6>
            <div class="row">
                <div class="col-md-6">
                    <div class="stats-card">
                        <div>Total Subarrays Found</div>
                        <div class="stats-value" id="nearZeroCount">0</div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="stats-card">
                        <div>Best Subarray (Closest to Zero)</div>
                        <div class="stats-value" id="bestSubarrayInfo">-</div>
                    </div>
                </div>
            </div>
            <div class="mt-3">
                <h6 class="text-center mb-3">All Subarrays Found:</h6>
                <div id="nearZeroSubarraysList" class="text-center" style="max-height: 200px; overflow-y: auto; padding: 10px; background: rgba(255,255,255,0.05); border-radius: 10px;"></div>
            </div>
        </div>
        
        <div class="algorithm-explanation mt-3">
            <p class="mb-2"><strong>Algorithm:</strong> Find contiguous subarray with sum closest to zero</p>
            <p class="mb-0" id="nearZeroExplanation">Initializing subarray search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="nearZeroStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="nearZeroSteps" style="max-height: 300px; overflow-y: auto;"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterNearZero" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForNearZero, 'originalNearZeroArray');
    renderArrayInContainer([...originalArrayForNearZero], 'transformedNearZeroArray');
    
    performNearZeroSubarraySearch();
}

// NEW: Perform Near Zero Subarray Search with Animation
function performNearZeroSubarraySearch() {
    const originalContainer = document.getElementById('originalNearZeroArray');
    const transformedContainer = document.getElementById('transformedNearZeroArray');
    const explanation = document.getElementById('nearZeroExplanation');
    const stepsContainer = document.getElementById('nearZeroSteps');
    const resultsContainer = document.getElementById('nearZeroResults');
    const nearZeroCount = document.getElementById('nearZeroCount');
    const bestSubarrayInfo = document.getElementById('bestSubarrayInfo');
    const nearZeroSubarraysList = document.getElementById('nearZeroSubarraysList');
    const continueButton = document.getElementById('continueAfterNearZero');
    
    const arr = originalArrayForNearZero.map(val => parseFloat(val));
    const n = arr.length;
    let prefixSum = [];
    let cumulativeSum = 0;
    let step = 0;
    let subarrays = [];
    let bestSubarray = null;
    let minDiff = Infinity;
    
    // Initialize results display
    nearZeroCount.textContent = '0';
    bestSubarrayInfo.textContent = 'Searching...';
    nearZeroSubarraysList.innerHTML = '<div class="text-muted">No subarrays found yet...</div>';
    
    // Calculate prefix sums
    explanation.innerHTML = 'Step 1: Calculating prefix sums...';
    stepsContainer.innerHTML = `
        <div class="algorithm-step active">
            <strong>Step 1:</strong> Calculate prefix sums for efficient subarray sum calculation
        </div>
    `;
    
    function performSearchStep() {
        if (step === 0) {
            // Calculate prefix sums with animation
            prefixSum = [{ sum: 0, index: -1 }];
            cumulativeSum = 0;
            
            function calculatePrefixStep(i) {
                if (i >= n) {
                    step++;
                    performSearchStep();
                    return;
                }
                
                cumulativeSum += arr[i];
                prefixSum.push({ sum: cumulativeSum, index: i });
                
                explanation.innerHTML = `Step 1: Calculating prefix sum up to index ${i} = ${cumulativeSum.toFixed(2)}`;
                
                // Highlight current element
                const elements = transformedContainer.querySelectorAll('.array-element');
                const currentElement = elements[i].querySelector('.element-value');
                currentElement.classList.add('prefix-highlight');
                
                setTimeout(() => {
                    currentElement.classList.remove('prefix-highlight');
                    calculatePrefixStep(i + 1);
                }, 800);
            }
            
            calculatePrefixStep(0);
            
        } else if (step === 1) {
            // Sort prefix sums to find closest pairs
            explanation.innerHTML = 'Step 2: Sorting prefix sums to find closest pairs...';
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 2:</strong> Sort prefix sums array to find pairs with minimum difference
                </div>
            `;
            
            // Sort prefix sums
            prefixSum.sort((a, b) => a.sum - b.sum);
            
            setTimeout(() => {
                step++;
                performSearchStep();
            }, 1500);
            
        } else if (step === 2) {
            // Find closest pairs and corresponding subarrays
            explanation.innerHTML = 'Step 3: Finding subarrays with sums closest to zero...';
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 3:</strong> Iterate through sorted prefix sums to find minimum differences
                </div>
            `;
            
            let pairIndex = 0;
            let foundSubarraysCount = 0;
            
            function findClosestPairs(i) {
                if (i >= prefixSum.length - 1) {
                    step++;
                    performSearchStep();
                    return;
                }
                
                const diff = Math.abs(prefixSum[i + 1].sum - prefixSum[i].sum);
                const startIdx = Math.min(prefixSum[i].index, prefixSum[i + 1].index) + 1;
                const endIdx = Math.max(prefixSum[i].index, prefixSum[i + 1].index);
                
                if (startIdx <= endIdx) {
                    const subarray = arr.slice(startIdx, endIdx + 1);
                    const subarraySum = subarray.reduce((a, b) => a + b, 0);
                    
                    subarrays.push({
                        start: startIdx,
                        end: endIdx,
                        sum: subarraySum,
                        diff: Math.abs(subarraySum),
                        elements: subarray
                    });
                    
                    foundSubarraysCount++;
                    
                    // Update best subarray if this is closer to zero
                    if (Math.abs(subarraySum) < minDiff) {
                        minDiff = Math.abs(subarraySum);
                        bestSubarray = { 
                            start: startIdx, 
                            end: endIdx, 
                            sum: subarraySum,
                            elements: subarray
                        };
                    }
                    
                    // Update results display in real-time
                    nearZeroCount.textContent = foundSubarraysCount;
                    
                    // Update best subarray info
                    if (bestSubarray) {
                        bestSubarrayInfo.textContent = `[${bestSubarray.start}-${bestSubarray.end}] = ${bestSubarray.sum.toFixed(2)}`;
                    }
                    
                    // Update subarrays list
                    updateSubarraysList();
                    
                    explanation.innerHTML = `Step 3: Found subarray [${startIdx}-${endIdx}] with sum = ${subarraySum.toFixed(2)}`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step ${Math.abs(subarraySum) === minDiff ? 'active' : ''}">
                            <strong>Pair ${i + 1}:</strong> Subarray [${startIdx}-${endIdx}] = [${subarray.join(', ')}], Sum = ${subarraySum.toFixed(2)}
                        </div>
                    `;
                    
                    // Highlight the subarray
                    const elements = transformedContainer.querySelectorAll('.array-element');
                    for (let j = startIdx; j <= endIdx; j++) {
                        setTimeout(() => {
                            elements[j].querySelector('.element-value').classList.add('subarray-candidate');
                        }, (j - startIdx) * 200);
                    }
                    
                    // Scroll steps container
                    stepsContainer.scrollTop = stepsContainer.scrollHeight;
                }
                
                pairIndex++;
                setTimeout(() => findClosestPairs(i + 1), 1000);
            }
            
            // Function to update the subarrays list display
            function updateSubarraysList() {
                nearZeroSubarraysList.innerHTML = '';
                
                // Display all found subarrays
                subarrays.forEach((sub, index) => {
                    const subarrayItem = document.createElement('div');
                    subarrayItem.className = `near-zero-item ${sub.diff === minDiff ? 'near-zero-best' : ''}`;
                    subarrayItem.style.margin = '5px';
                    subarrayItem.style.padding = '8px 12px';
                    subarrayItem.style.borderRadius = '5px';
                    subarrayItem.style.display = 'inline-block';
                    subarrayItem.style.fontSize = '0.9rem';
                    
                    subarrayItem.innerHTML = `
                        <strong>[${sub.start}-${sub.end}]</strong>: [${sub.elements.join(', ')}] = <strong>${sub.sum.toFixed(2)}</strong>
                    `;
                    
                    nearZeroSubarraysList.appendChild(subarrayItem);
                    
                    // Add space between items
                    if (index < subarrays.length - 1) {
                        nearZeroSubarraysList.appendChild(document.createTextNode(' '));
                    }
                });
                
                // Scroll to bottom of subarrays list
                nearZeroSubarraysList.scrollTop = nearZeroSubarraysList.scrollHeight;
            }
            
            findClosestPairs(0);
            
        } else {
            // Algorithm completed
            explanation.innerHTML = `<strong>Search Completed!</strong> Found ${subarrays.length} subarrays with sums near zero.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Best subarray found with sum closest to zero = ${bestSubarray.sum.toFixed(2)}
                </div>
                <div class="algorithm-step active">
                    <strong>Total Subarrays:</strong> ${subarrays.length} subarrays analyzed
                </div>
            `;
            
            // Final update of results
            nearZeroCount.textContent = subarrays.length;
            bestSubarrayInfo.textContent = `[${bestSubarray.start}-${bestSubarray.end}] = ${bestSubarray.sum.toFixed(2)}`;
            
            // Highlight the best subarray in the array
            const elements = transformedContainer.querySelectorAll('.array-element');
            for (let j = bestSubarray.start; j <= bestSubarray.end; j++) {
                setTimeout(() => {
                    elements[j].querySelector('.element-value').classList.add('subarray-near-zero');
                }, (j - bestSubarray.start) * 200);
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterNearZero();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterNearZero);
        }
    }
    
    // Start the search process
    performSearchStep();
}

// NEW: Return to Original after Near Zero Search
function returnToOriginalAfterNearZero() {
    // Reset to original array
    myArray = [...originalArrayForNearZero];
    originalArrayForNearZero = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isNearZeroRunning = false;
    
    _oplog.info('Near zero subarray search completed - returned to original array');
    _notify.success('Returned to original array after near zero subarray search');
}
// NEW: Minimum Window Substring Handler
function handleMinWindowSubstring() {
    if (isMinWindowRunning) {
        _notify.warning('Minimum window operation is already in progress');
        return;
    }

    // Show input group
    minWindowGroup.style.display = 'block';
    mainStringInput.focus();
    
    // Clear previous inputs
    mainStringInput.value = '';
    targetStringInput.value = '';
    
    _oplog.info('Started minimum window substring operation');
}

// NEW: Perform Minimum Window Handler
function handlePerformMinWindow() {
    mainString = mainStringInput.value.trim();
    targetString = targetStringInput.value.trim();
    
    if (mainString === '') {
        _notify.danger('Please enter the main string');
        mainStringInput.focus();
        return;
    }
    
    if (targetString === '') {
        _notify.danger('Please enter the target string');
        targetStringInput.focus();
        return;
    }
    
    if (targetString.length > mainString.length) {
        _notify.danger('Target string cannot be longer than main string');
        return;
    }
    
    // Store original array
    originalArrayForMinWindow = [...myArray];
    
    // Hide input group
    minWindowGroup.style.display = 'none';
    
    // Start minimum window visualization
    showMinWindowVisualization();
}

// NEW: Cancel Minimum Window Handler
function handleCancelMinWindow() {
    minWindowGroup.style.display = 'none';
    mainStringInput.value = '';
    targetStringInput.value = '';
    
    mainString = "";
    targetString = "";
    
    _oplog.info('Cancelled minimum window operation');
    _notify.info('Minimum window operation cancelled');
}

// NEW: Show Minimum Window Visualization
function showMinWindowVisualization() {
    isMinWindowRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Minimum Window Substring Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Main String: "${mainString}"</div>
            <div class="char-array-container" id="mainStringArray"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Target String: "${targetString}"</div>
            <div class="char-array-container" id="targetStringArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Sliding Window Process</div>
            <div class="char-array-container" id="windowProcessArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find minimum window in main string that contains all characters of target string</p>
            <p class="mb-0" id="minWindowExplanation">Initializing sliding window algorithm...</p>
        </div>
        
        <div class="frequency-display" id="frequencyDisplay">
            <h6>Character Frequency Requirements</h6>
            <div id="frequencyContent"></div>
        </div>
        
        <div class="algorithm-steps mt-3" id="minWindowStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="minWindowSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Minimum Window Found</div>
            <div class="stats-value" id="minWindowResult">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMinWindow" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display the strings as character arrays
    renderCharArray(mainString.split(''), 'mainStringArray');
    renderCharArray(targetString.split(''), 'targetStringArray');
    renderCharArray(mainString.split(''), 'windowProcessArray');
    
    // Start the algorithm animation
    performMinWindowAlgorithm();
}

// NEW: Render Character Array
function renderCharArray(charArray, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    charArray.forEach((char, index) => {
        const charElement = document.createElement('div');
        charElement.className = 'char-element';
        charElement.innerHTML = `
            <div class="char-value">${char}</div>
            <div class="char-index">${index}</div>
        `;
        container.appendChild(charElement);
    });
}

// NEW: Perform Minimum Window Algorithm with Animation
function performMinWindowAlgorithm() {
    const mainArrayContainer = document.getElementById('mainStringArray');
    const targetArrayContainer = document.getElementById('targetStringArray');
    const windowContainer = document.getElementById('windowProcessArray');
    const explanation = document.getElementById('minWindowExplanation');
    const stepsContainer = document.getElementById('minWindowSteps');
    const frequencyContent = document.getElementById('frequencyContent');
    const minWindowResult = document.getElementById('minWindowResult');
    const continueButton = document.getElementById('continueAfterMinWindow');
    
    const s = mainString;
    const t = targetString;
    let minWindow = "";
    let step = 0;
    
    // Calculate frequency requirements for target string
    const targetFreq = {};
    for (let char of t) {
        targetFreq[char] = (targetFreq[char] || 0) + 1;
    }
    
    // Display frequency requirements
    frequencyContent.innerHTML = '';
    for (let char in targetFreq) {
        const freqItem = document.createElement('span');
        freqItem.className = 'frequency-item';
        freqItem.textContent = `${char}: ${targetFreq[char]}`;
        frequencyContent.appendChild(freqItem);
    }
    
    let requiredChars = Object.keys(targetFreq).length;
    let left = 0, right = 0;
    let formed = 0;
    const windowFreq = {};
    let result = [0, s.length + 1]; // [start, end]
    
    function performAlgorithmStep() {
        if (right > s.length) {
            // Algorithm completed
            if (result[1] > s.length) {
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> No window found containing all characters.`;
                minWindowResult.textContent = "No solution found";
            } else {
                minWindow = s.substring(result[0], result[1] + 1);
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> Minimum window found: "${minWindow}"`;
                minWindowResult.textContent = `"${minWindow}" (indices ${result[0]}-${result[1]})`;
                
                // Highlight the minimum window
                const windowElements = windowContainer.querySelectorAll('.char-element');
                for (let i = result[0]; i <= result[1]; i++) {
                    setTimeout(() => {
                        windowElements[i].querySelector('.char-value').classList.add('window-minimum');
                    }, (i - result[0]) * 200);
                }
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> ${minWindow ? `Minimum window: "${minWindow}"` : 'No solution found'}
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterMinWindow();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterMinWindow);
            
            return;
        }
        
        step++;
        
        if (formed < requiredChars) {
            // Expand window to the right
            if (right < s.length) {
                const char = s[right];
                explanation.innerHTML = `Step ${step}: Expanding window - adding character '${char}' at position ${right}`;
                
                // Highlight current right pointer
                const windowElements = windowContainer.querySelectorAll('.char-element');
                if (right < windowElements.length) {
                    windowElements[right].querySelector('.char-value').classList.add('window-current');
                }
                
                // Update window frequency
                windowFreq[char] = (windowFreq[char] || 0) + 1;
                
                // Check if this character satisfies requirement
                if (targetFreq[char] && windowFreq[char] === targetFreq[char]) {
                    formed++;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}:</strong> Added '${char}' - Now have required count of '${char}' (${windowFreq[char]})
                        </div>
                    `;
                    
                    // Highlight as satisfied
                    if (right < windowElements.length) {
                        windowElements[right].querySelector('.char-value').classList.add('window-satisfied');
                    }
                } else {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}:</strong> Added '${char}' - Current count: ${windowFreq[char]}, Required: ${targetFreq[char] || 0}
                        </div>
                    `;
                    
                    // Highlight as included
                    if (right < windowElements.length) {
                        windowElements[right].querySelector('.char-value').classList.add('window-included');
                    }
                }
                
                setTimeout(() => {
                    // Remove temporary highlight
                    if (right < windowElements.length) {
                        windowElements[right].querySelector('.char-value').classList.remove('window-current');
                    }
                    
                    right++;
                    performAlgorithmStep();
                }, 1500);
            } else {
                right++;
                performAlgorithmStep();
            }
        } else {
            // Contract window from left
            const char = s[left];
            explanation.innerHTML = `Step ${step}: Contracting window - removing character '${char}' from position ${left}`;
            
            // Highlight current left pointer
            const windowElements = windowContainer.querySelectorAll('.char-element');
            if (left < windowElements.length) {
                windowElements[left].querySelector('.char-value').classList.add('window-current');
            }
            
            // Update result if current window is smaller
            if (right - left < result[1] - result[0] + 1) {
                result[0] = left;
                result[1] = right - 1;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}:</strong> New minimum window found: indices ${left}-${right-1}
                    </div>
                `;
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}:</strong> Removing '${char}' from left, current window: ${left}-${right-1}
                    </div>
                `;
            }
            
            // Update window frequency
            windowFreq[char]--;
            if (targetFreq[char] && windowFreq[char] < targetFreq[char]) {
                formed--;
            }
            
            setTimeout(() => {
                // Remove temporary highlight
                if (left < windowElements.length) {
                    windowElements[left].querySelector('.char-value').classList.remove('window-current', 'window-included', 'window-satisfied');
                }
                
                left++;
                performAlgorithmStep();
            }, 1500);
        }
    }
    
    // Start algorithm execution
    performAlgorithmStep();
}

// NEW: Return to Original after Minimum Window
function returnToOriginalAfterMinWindow() {
    // Reset to original array
    myArray = [...originalArrayForMinWindow];
    originalArrayForMinWindow = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMinWindowRunning = false;
    
    // Clear inputs
    mainStringInput.value = '';
    targetStringInput.value = '';
    mainString = "";
    targetString = "";
    
    _oplog.info('Minimum window operation completed - returned to original array');
    _notify.success('Returned to original array after minimum window operation');
}
// NEW: K Consecutive Elements Handler
function handleKConsecutive(operation) {
    const k = parseInt(kConsecutiveSize.value);
    
    if (isNaN(k) || k < 1 || k > myArray.length) {
        _notify.danger(`Please enter a valid k value between 1 and ${myArray.length}`);
        kConsecutiveSize.focus();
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
        _notify.danger('K consecutive sum operations require all array elements to be numbers');
        return;
    }
    
    if (isKConsecutiveRunning) {
        _notify.warning('A k consecutive operation is already in progress');
        return;
    }
    
    isKConsecutiveRunning = true;
    
    // Store original array
    originalArrayForKConsecutive = [...myArray];
    
    // Perform k consecutive visualization
    performKConsecutiveVisualization(k, operation);
}

// NEW: Perform K Consecutive Visualization
function performKConsecutiveVisualization(k, operation) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">${operation === 'max' ? 'Maximum' : 'Minimum'} Sum of ${k} Consecutive Elements</h5>
        
        <div class="array-group">
            <div class="array-label">Array</div>
            <div class="original-array-container" id="kConsecutiveArray"></div>
        </div>
        
        <div class="k-consecutive-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find ${operation === 'max' ? 'maximum' : 'minimum'} sum of any ${k} consecutive elements</p>
            <p class="mb-0" id="kConsecutiveExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="kConsecutiveStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="kConsecutiveSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>${operation === 'max' ? 'Maximum' : 'Minimum'} Sum Found</div>
            <div class="stats-value" id="kConsecutiveSumValue">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Subarray Indices</div>
            <div class="stats-value" id="kConsecutiveIndices">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Subarray Elements</div>
            <div class="stats-value" id="kConsecutiveElements">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterKConsecutive" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForKConsecutive, 'kConsecutiveArray');
    
    executeKConsecutiveAlgorithm(k, operation);
}

// NEW: Execute K Consecutive Algorithm with Animation
function executeKConsecutiveAlgorithm(k, operation) {
    const arrayContainer = document.getElementById('kConsecutiveArray');
    const explanation = document.getElementById('kConsecutiveExplanation');
    const stepsContainer = document.getElementById('kConsecutiveSteps');
    const sumValue = document.getElementById('kConsecutiveSumValue');
    const indicesValue = document.getElementById('kConsecutiveIndices');
    const elementsValue = document.getElementById('kConsecutiveElements');
    const continueButton = document.getElementById('continueAfterKConsecutive');
    
    const arr = originalArrayForKConsecutive.map(val => parseFloat(val));
    let bestSum = operation === 'max' ? -Infinity : Infinity;
    let bestStart = 0;
    let bestEnd = k - 1;
    let currentSum = 0;
    let step = 0;
    
    function executeStep(start) {
        if (start > arr.length - k) {
            // Algorithm completed
            const bestSubarray = arr.slice(bestStart, bestEnd + 1);
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> ${operation === 'max' ? 'Maximum' : 'Minimum'} sum = ${bestSum}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> ${operation === 'max' ? 'Maximum' : 'Minimum'} sum of ${k} consecutive elements = ${bestSum} at indices [${bestStart}-${bestEnd}]
                </div>
            `;
            
            // Highlight the best subarray
            const elements = arrayContainer.querySelectorAll('.array-element');
            for (let j = bestStart; j <= bestEnd; j++) {
                setTimeout(() => {
                    const valueDiv = elements[j].querySelector('.element-value');
                    valueDiv.classList.add(operation === 'max' ? 'k-consecutive-max' : 'k-consecutive-min');
                }, (j - bestStart) * 200);
            }
            
            sumValue.textContent = bestSum;
            indicesValue.textContent = `${bestStart} to ${bestEnd}`;
            elementsValue.textContent = `[${bestSubarray.join(', ')}]`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterKConsecutive();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterKConsecutive);
            
            return;
        }
        
        const end = start + k - 1;
        step++;
        
        if (start === 0) {
            // First window - calculate initial sum
            explanation.innerHTML = `Calculating sum of first window (indices ${start} to ${end})`;
            
            // Highlight the first window
            const elements = arrayContainer.querySelectorAll('.array-element');
            for (let i = start; i <= end; i++) {
                setTimeout(() => {
                    elements[i].querySelector('.element-value').classList.add('k-consecutive-included');
                }, (i - start) * 200);
            }
            
            setTimeout(() => {
                for (let i = start; i <= end; i++) {
                    currentSum += arr[i];
                }
                bestSum = currentSum;
                bestStart = start;
                bestEnd = end;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}:</strong> First window sum = ${currentSum} (indices ${start}-${end})
                    </div>
                `;
                
                sumValue.textContent = bestSum;
                indicesValue.textContent = `${bestStart} to ${bestEnd}`;
                elementsValue.textContent = `[${arr.slice(bestStart, bestEnd + 1).join(', ')}]`;
                
                executeStep(start + 1);
            }, k * 200 + 500);
            
        } else {
            // Slide the window
            explanation.innerHTML = `Sliding window: Removing [${start-1}]=${arr[start-1]}, Adding [${end}]=${arr[end]}`;
            
            const elements = arrayContainer.querySelectorAll('.array-element');
            
            // Remove left element highlight
            const leftElement = elements[start - 1].querySelector('.element-value');
            leftElement.classList.remove('k-consecutive-included');
            leftElement.classList.add('k-consecutive-current');
            
            // Add right element highlight
            const rightElement = elements[end].querySelector('.element-value');
            rightElement.classList.add('k-consecutive-current');
            
            setTimeout(() => {
                // Update sum
                currentSum += arr[end] - arr[start - 1];
                
                // Remove temporary highlights and update window
                leftElement.classList.remove('k-consecutive-current');
                rightElement.classList.remove('k-consecutive-current');
                rightElement.classList.add('k-consecutive-included');
                
                // Update all window elements
                for (let j = start; j <= end; j++) {
                    elements[j].querySelector('.element-value').classList.add('k-consecutive-included');
                }
                
                // Check if this is new best
                const isNewBest = operation === 'max' ? currentSum > bestSum : currentSum < bestSum;
                
                if (isNewBest) {
                    bestSum = currentSum;
                    bestStart = start;
                    bestEnd = end;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}:</strong> New ${operation === 'max' ? 'maximum' : 'minimum'} sum = ${bestSum} (indices ${start}-${end})
                        </div>
                    `;
                } else {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}:</strong> Current sum = ${currentSum}, ${operation === 'max' ? 'Maximum' : 'Minimum'} sum = ${bestSum}
                        </div>
                    `;
                }
                
                sumValue.textContent = bestSum;
                indicesValue.textContent = `${bestStart} to ${bestEnd}`;
                elementsValue.textContent = `[${arr.slice(bestStart, bestEnd + 1).join(', ')}]`;
                
                executeStep(start + 1);
            }, 1000);
        }
    }
    
    // Start execution
    executeStep(0);
}

// NEW: Return to Original after K Consecutive Operations
function returnToOriginalAfterKConsecutive() {
    // Reset to original array
    myArray = [...originalArrayForKConsecutive];
    originalArrayForKConsecutive = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isKConsecutiveRunning = false;
    
    // Clear input
    kConsecutiveSize.value = '';
    
    _oplog.info('K consecutive sum operation completed - returned to original array');
    _notify.success('Returned to original array after k consecutive sum operation');
}
// NEW: Rearrange Array (Min, Max) Alternately Handler
function handleRearrangeMinMax() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isRearrangeMinMaxRunning) {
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
    
    isRearrangeMinMaxRunning = true;
    
    // Store original array
    originalArrayForMinMax = [...myArray];
    
    // Show rearrange visualization
    showRearrangeMinMaxVisualization();
}
// NEW: Show Rearrange MinMax Visualization
function showRearrangeMinMaxVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Rearrange Array Alternately (Max, Min, 2nd Max, 2nd Min, ...)</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array ${isCurrentlySorted ? '(Already Sorted)' : '(Will Be Sorted First)'}</div>
            <div class="original-array-container" id="originalMinMaxArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-random"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Rearranged Array</div>
            <div class="transformed-array-container" id="transformedMinMaxArray"></div>
        </div>
        
        <div class="rearrange-minmax-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Rearrange sorted array as: max, min, 2nd max, 2nd min, ...</p>
            <p class="mb-0" id="minMaxExplanation">Starting rearrangement process...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="minMaxStepsContainer">
            <h6 class="text-center">Rearrangement Steps</h6>
            <div class="steps-container" id="minMaxSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMinMax" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForMinMax, 'originalMinMaxArray');
    renderArrayInContainer([...originalArrayForMinMax], 'transformedMinMaxArray');
    
    performRearrangeMinMaxAnimation();
}
// NEW: Perform Rearrange MinMax Animation
function performRearrangeMinMaxAnimation() {
    const originalContainer = document.getElementById('originalMinMaxArray');
    const transformedContainer = document.getElementById('transformedMinMaxArray');
    const explanation = document.getElementById('minMaxExplanation');
    const stepsContainer = document.getElementById('minMaxSteps');
    const continueButton = document.getElementById('continueAfterMinMax');
    
    let array = [...originalArrayForMinMax].map(val => parseFloat(val));
    const n = array.length;
    let step = 0;
    
    // First, sort the array if needed
    function sortArrayIfNeeded() {
        // Check if array is already sorted
        let isSorted = true;
        for (let i = 1; i < array.length; i++) {
            if (array[i] < array[i-1]) {
                isSorted = false;
                break;
            }
        }
        
        if (!isSorted) {
            explanation.innerHTML = 'Array is not sorted. Sorting array first...';
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Array not sorted. Sorting in ascending order...
                </div>
            `;
            
            setTimeout(() => {
                array.sort((a, b) => a - b);
                renderArrayInContainer(array, 'originalMinMaxArray');
                renderArrayInContainer([...array], 'transformedMinMaxArray');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1 Complete:</strong> Array sorted: [${array.join(', ')}]
                    </div>
                `;
                
                startRearrangement();
            }, 2000);
        } else {
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step 1:</strong> Array is already sorted: [${array.join(', ')}]
                </div>
            `;
            startRearrangement();
        }
    }
    
    function startRearrangement() {
        explanation.innerHTML = 'Starting alternate rearrangement: max, min, 2nd max, 2nd min, ...';
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 2:</strong> Begin rearrangement process
            </div>
        `;
        
        const result = new Array(n);
        let left = 0;
        let right = n - 1;
        let index = 0;
        
        function rearrangeStep() {
            if (left > right) {
                // Rearrangement completed
                explanation.innerHTML = `<strong>Rearrangement Completed!</strong> Array rearranged alternately.`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Rearrangement completed! Result: [${result.join(', ')}]
                    </div>
                `;
                
                // Highlight the final rearranged array
                const transformedElements = transformedContainer.querySelectorAll('.array-element');
                transformedElements.forEach((el, idx) => {
                    setTimeout(() => {
                        const valueDiv = el.querySelector('.element-value');
                        if (idx % 2 === 0) {
                            valueDiv.classList.add('rearrange-max'); // Even positions are max elements
                        } else {
                            valueDiv.classList.add('rearrange-min'); // Odd positions are min elements
                        }
                    }, idx * 200);
                });
                
                continueButton.style.display = 'block';
                
                // Auto-return to original after 8 seconds
                setTimeout(() => {
                    returnToOriginalAfterMinMax();
                }, 8000);
                
                continueButton.addEventListener('click', returnToOriginalAfterMinMax);
                
                return;
            }
            
            step++;
            
            if (index % 2 === 0) {
                // Even position - take max from right
                explanation.innerHTML = `Step ${step + 2}: Position ${index} - Taking max element [${right}]=${array[right]}`;
                
                // Highlight the current max element
                const originalElements = originalContainer.querySelectorAll('.array-element');
                const maxElement = originalElements[right].querySelector('.element-value');
                maxElement.classList.add('rearrange-current');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step + 2}:</strong> Position ${index} → Max element [${right}]=${array[right]}
                    </div>
                `;
                
                setTimeout(() => {
                    result[index] = array[right];
                    right--;
                    
                    // Update transformed array
                    renderArrayInContainer(result.filter(val => val !== undefined), 'transformedMinMaxArray');
                    
                    // Remove highlight
                    maxElement.classList.remove('rearrange-current');
                    
                    // Highlight the placed element
                    const transformedElements = transformedContainer.querySelectorAll('.array-element');
                    if (transformedElements[index]) {
                        transformedElements[index].querySelector('.element-value').classList.add('rearrange-max');
                    }
                    
                    index++;
                    rearrangeStep();
                }, 1500);
                
            } else {
                // Odd position - take min from left
                explanation.innerHTML = `Step ${step + 2}: Position ${index} - Taking min element [${left}]=${array[left]}`;
                
                // Highlight the current min element
                const originalElements = originalContainer.querySelectorAll('.array-element');
                const minElement = originalElements[left].querySelector('.element-value');
                minElement.classList.add('rearrange-current');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step + 2}:</strong> Position ${index} → Min element [${left}]=${array[left]}
                    </div>
                `;
                
                setTimeout(() => {
                    result[index] = array[left];
                    left++;
                    
                    // Update transformed array
                    renderArrayInContainer(result.filter(val => val !== undefined), 'transformedMinMaxArray');
                    
                    // Remove highlight
                    minElement.classList.remove('rearrange-current');
                    
                    // Highlight the placed element
                    const transformedElements = transformedContainer.querySelectorAll('.array-element');
                    if (transformedElements[index]) {
                        transformedElements[index].querySelector('.element-value').classList.add('rearrange-min');
                    }
                    
                    index++;
                    rearrangeStep();
                }, 1500);
            }
        }
        
        // Start rearrangement
        rearrangeStep();
    }
    
    // Start the process
    sortArrayIfNeeded();
}
// NEW: Return to Original after MinMax Rearrangement
function returnToOriginalAfterMinMax() {
    // Reset to original array
    myArray = [...originalArrayForMinMax];
    originalArrayForMinMax = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isRearrangeMinMaxRunning = false;
    
    _oplog.info('Min-Max rearrangement completed - returned to original array');
    _notify.success('Returned to original array after rearrangement');
}
// NEW: Next Permutation Handler
function handleNextPermutation() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isNextPermutationRunning) {
        _notify.warning('Next permutation operation is already in progress');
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
        _notify.danger('Next permutation requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForPermutation = [...myArray];
    
    // Show next permutation visualization
    showNextPermutationVisualization();
}

// NEW: Show Next Permutation Visualization
function showNextPermutationVisualization() {
    isNextPermutationRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Next Permutation Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalPermutationArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Next Permutation</div>
            <div class="transformed-array-container" id="transformedPermutationArray"></div>
        </div>
        
        <div class="permutation-explanation">
            <p class="mb-2"><strong>Next Permutation:</strong> Find lexicographically next greater permutation</p>
            <p class="mb-0" id="permutationExplanation">Starting next permutation algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="permutationStepsContainer">
            <h6 class="text-center">Next Permutation Steps</h6>
            <div class="steps-container" id="permutationSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPermutation" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPermutation, 'originalPermutationArray');
    renderArrayInContainer([...originalArrayForPermutation], 'transformedPermutationArray');
    
    performNextPermutationAnimation();
}

// NEW: Perform Next Permutation Animation
function performNextPermutationAnimation() {
    const originalContainer = document.getElementById('originalPermutationArray');
    const transformedContainer = document.getElementById('transformedPermutationArray');
    const explanation = document.getElementById('permutationExplanation');
    const stepsContainer = document.getElementById('permutationSteps');
    const continueButton = document.getElementById('continueAfterPermutation');
    
    const arr = originalArrayForPermutation.map(val => parseFloat(val));
    const n = arr.length;
    let step = 0;
    let found = false;
    
    function performPermutationStep() {
        if (step === 0) {
            // Step 1: Find the first decreasing element from the right
            explanation.innerHTML = "Step 1: Find first index where arr[i] < arr[i+1] (from right)";
            
            let i = n - 2;
            let pivotIndex = -1;
            
            function findPivot() {
                if (i < 0) {
                    // No pivot found - array is in descending order
                    explanation.innerHTML = "No pivot found - array is in descending order. Reversing entire array.";
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 1:</strong> No decreasing element found - array is in descending order
                        </div>
                    `;
                    step = 3; // Skip to reverse step
                    performPermutationStep();
                    return;
                }
                
                // Highlight current comparison
                const elements = transformedContainer.querySelectorAll('.array-element');
                if (i + 1 < elements.length) {
                    elements[i].querySelector('.element-value').classList.add('permutation-pivot');
                    elements[i + 1].querySelector('.element-value').classList.add('sorting-compared');
                }
                
                explanation.innerHTML = `Comparing [${i}]=${arr[i]} and [${i+1}]=${arr[i+1]}`;
                
                setTimeout(() => {
                    if (arr[i] < arr[i + 1]) {
                        pivotIndex = i;
                        explanation.innerHTML = `Pivot found at index ${i} (${arr[i]} < ${arr[i+1]})`;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Step 1:</strong> Pivot found at index ${i} (${arr[i]} < ${arr[i+1]})
                            </div>
                        `;
                        
                        // Highlight the pivot
                        elements[i].querySelector('.element-value').classList.remove('permutation-pivot');
                        elements[i].querySelector('.element-value').classList.add('permutation-pivot');
                        elements[i + 1].querySelector('.element-value').classList.remove('sorting-compared');
                        
                        step++;
                        performPermutationStep(pivotIndex);
                    } else {
                        // Remove highlights and continue searching
                        elements[i].querySelector('.element-value').classList.remove('permutation-pivot');
                        elements[i + 1].querySelector('.element-value').classList.remove('sorting-compared');
                        
                        i--;
                        findPivot();
                    }
                }, 1500);
            }
            
            findPivot();
            
        } else if (step === 1) {
            const pivotIndex = arguments[0];
            
            // Step 2: Find the smallest element greater than pivot from the right
            explanation.innerHTML = `Step 2: Find smallest element > ${arr[pivotIndex]} from right`;
            
            let j = n - 1;
            let swapIndex = -1;
            
            function findSwapCandidate() {
                if (j <= pivotIndex) {
                    step++;
                    performPermutationStep(pivotIndex, pivotIndex); // No swap candidate found
                    return;
                }
                
                // Highlight current candidate
                const elements = transformedContainer.querySelectorAll('.array-element');
                elements[j].querySelector('.element-value').classList.add('sorting-compared');
                
                explanation.innerHTML = `Comparing [${j}]=${arr[j]} with pivot ${arr[pivotIndex]}`;
                
                setTimeout(() => {
                    if (arr[j] > arr[pivotIndex]) {
                        swapIndex = j;
                        explanation.innerHTML = `Swap candidate found at index ${j} (${arr[j]} > ${arr[pivotIndex]})`;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Step 2:</strong> Swap candidate found at index ${j} (${arr[j]} > ${arr[pivotIndex]})
                            </div>
                        `;
                        
                        // Highlight the swap candidate
                        elements[j].querySelector('.element-value').classList.remove('sorting-compared');
                        elements[j].querySelector('.element-value').classList.add('permutation-swap');
                        
                        step++;
                        performPermutationStep(pivotIndex, swapIndex);
                    } else {
                        // Remove highlight and continue searching
                        elements[j].querySelector('.element-value').classList.remove('sorting-compared');
                        
                        j--;
                        findSwapCandidate();
                    }
                }, 1500);
            }
            
            findSwapCandidate();
            
        } else if (step === 2) {
            const pivotIndex = arguments[0];
            const swapIndex = arguments[1];
            
            // Step 3: Swap pivot and swap candidate
            explanation.innerHTML = `Step 3: Swap pivot [${pivotIndex}]=${arr[pivotIndex]} with [${swapIndex}]=${arr[swapIndex]}`;
            
            const elements = transformedContainer.querySelectorAll('.array-element');
            const pivotElement = elements[pivotIndex].querySelector('.element-value');
            const swapElement = elements[swapIndex].querySelector('.element-value');
            
            pivotElement.classList.add('permutation-swap');
            swapElement.classList.add('permutation-swap');
            
            // Calculate swap distance for animation
            const rectPivot = elements[pivotIndex].getBoundingClientRect();
            const rectSwap = elements[swapIndex].getBoundingClientRect();
            const swapDistance = rectSwap.left - rectPivot.left;
            
            pivotElement.style.setProperty('--swap-distance', `${swapDistance}px`);
            swapElement.style.setProperty('--swap-distance', `-${swapDistance}px`);
            
            setTimeout(() => {
                pivotElement.classList.add('swap-animation');
                swapElement.classList.add('swap-animation');
                
                setTimeout(() => {
                    // Perform the swap
                    [arr[pivotIndex], arr[swapIndex]] = [arr[swapIndex], arr[pivotIndex]];
                    
                    // Update transformed array display
                    renderArrayInContainer(arr, 'transformedPermutationArray');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 3:</strong> Swapped elements at indices ${pivotIndex} and ${swapIndex}
                        </div>
                    `;
                    
                    // Remove highlights
                    pivotElement.classList.remove('permutation-swap', 'swap-animation');
                    swapElement.classList.remove('permutation-swap', 'swap-animation');
                    
                    step++;
                    performPermutationStep(pivotIndex);
                }, 1000);
            }, 500);
            
        } else if (step === 3) {
            const pivotIndex = arguments[0] !== undefined ? arguments[0] : -1;
            
            // Step 4: Reverse the suffix (elements after pivot)
            if (pivotIndex === -1) {
                // Entire array needs to be reversed (no next permutation case)
                explanation.innerHTML = "Step 4: Reverse entire array (no next permutation exists)";
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> Reversing entire array (lowest possible order)
                    </div>
                `;
                
                // Reverse the entire array with animation
                reverseSuffixWithAnimation(0, n - 1, true);
                
            } else {
                explanation.innerHTML = `Step 4: Reverse suffix after pivot (indices ${pivotIndex + 1} to ${n - 1})`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> Reversing elements from index ${pivotIndex + 1} to ${n - 1}
                    </div>
                `;
                
                // Reverse the suffix with animation
                reverseSuffixWithAnimation(pivotIndex + 1, n - 1, false);
            }
        }
    }
    
    // Helper function to reverse suffix with animation
    function reverseSuffixWithAnimation(left, right, isFullReverse) {
        const elements = transformedContainer.querySelectorAll('.array-element');
        let currentLeft = left;
        let currentRight = right;
        
        function reverseStep() {
            if (currentLeft >= currentRight) {
                // Reverse completed
                explanation.innerHTML = `<strong>Next Permutation Found!</strong> ${isFullReverse ? 'Array reversed to lowest order' : 'Next permutation generated'}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Next permutation algorithm completed successfully
                    </div>
                `;
                
                // Highlight the final array
                const finalElements = transformedContainer.querySelectorAll('.array-element');
                finalElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.querySelector('.element-value').classList.add('create', 'bounce');
                    }, index * 100);
                });
                
                continueButton.style.display = 'block';
                
                // Auto-return after 30 seconds
                setTimeout(() => {
                    returnToOriginalAfterPermutation(arr);
                }, 30000);
                
                continueButton.addEventListener('click', () => {
                    returnToOriginalAfterPermutation(arr);
                });
                
                return;
            }
            
            // Highlight elements being swapped
            const leftElement = elements[currentLeft].querySelector('.element-value');
            const rightElement = elements[currentRight].querySelector('.element-value');
            
            leftElement.classList.add('permutation-reverse');
            rightElement.classList.add('permutation-reverse');
            
            explanation.innerHTML = `Reversing: swapping [${currentLeft}]=${arr[currentLeft]} and [${currentRight}]=${arr[currentRight]}`;
            
            setTimeout(() => {
                // Calculate swap distance for animation
                const rectLeft = elements[currentLeft].getBoundingClientRect();
                const rectRight = elements[currentRight].getBoundingClientRect();
                const swapDistance = rectRight.left - rectLeft.left;
                
                leftElement.style.setProperty('--swap-distance', `${swapDistance}px`);
                rightElement.style.setProperty('--swap-distance', `-${swapDistance}px`);
                
                leftElement.classList.add('swap-animation');
                rightElement.classList.add('swap-animation');
                
                setTimeout(() => {
                    // Perform the swap
                    [arr[currentLeft], arr[currentRight]] = [arr[currentRight], arr[currentLeft]];
                    
                    // Update transformed array display
                    renderArrayInContainer(arr, 'transformedPermutationArray');
                    
                    // Remove highlights
                    leftElement.classList.remove('permutation-reverse', 'swap-animation');
                    rightElement.classList.remove('permutation-reverse', 'swap-animation');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Reverse Step:</strong> Swapped [${currentLeft}] and [${currentRight}]
                        </div>
                    `;
                    
                    currentLeft++;
                    currentRight--;
                    reverseStep();
                }, 1000);
            }, 500);
        }
        
        reverseStep();
    }
    
    // Start the permutation process
    performPermutationStep();
}

// NEW: Return to Original after Permutation
function returnToOriginalAfterPermutation(nextPermutation) {
    // Apply the next permutation to the actual array
    myArray = nextPermutation.map(val => val.toString());
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isNextPermutationRunning = false;
    
    _oplog.info('Next permutation operation completed');
    _notify.success('Next permutation applied successfully');
    
    // Auto-reset to original after 10 seconds
    setTimeout(() => {
        resetToOriginalAfterPermutation();
    }, 10000);
}

// NEW: Reset to original array after permutation
function resetToOriginalAfterPermutation() {
    if (originalArrayForPermutation.length === 0) {
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayForPermutation];
    originalArrayForPermutation = [];
    
    _render.refresh();
    updateStats();
    
    _oplog.info('Reset to original array after permutation');
    _notify.info('Automatically reset to original array');
}
// NEW: Longest Consecutive Sequence Handler
function handleLongestConsecutiveSequence() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isConsecutiveOperationRunning) {
        _notify.warning('A consecutive sequence operation is already in progress');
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
        _notify.danger('Longest consecutive sequence requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForConsecutive = [...myArray];
    
    // Perform longest consecutive sequence visualization
    performLongestConsecutiveSequence();
}

// NEW: Maximum Consecutive Ones Handler
function handleMaxConsecutiveOnes() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isConsecutiveOperationRunning) {
        _notify.warning('A consecutive sequence operation is already in progress');
        return;
    }
    
    // Check if array contains only 0s and 1s
    let isBinaryArray = true;
    for (let i = 0; i < myArray.length; i++) {
        const value = myArray[i].toString();
        if (value !== '0' && value !== '1') {
            isBinaryArray = false;
            break;
        }
    }
    
    if (!isBinaryArray) {
        _notify.danger('Maximum consecutive 1s operation requires a binary array (only 0s and 1s)');
        return;
    }
    
    // Store original array
    originalArrayForConsecutive = [...myArray];
    
    // Perform maximum consecutive ones visualization
    performMaxConsecutiveOnes();
}

// NEW: Perform Longest Consecutive Sequence
function performLongestConsecutiveSequence() {
    isConsecutiveOperationRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Longest Consecutive Sequence</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalConsecutiveArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Longest Consecutive Sequence</div>
            <div class="transformed-array-container" id="consecutiveSequenceArray"></div>
        </div>
        
        <div class="consecutive-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find the longest sequence of consecutive numbers</p>
            <p class="mb-0" id="consecutiveExplanation">Starting longest consecutive sequence search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="consecutiveStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="consecutiveSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Longest Consecutive Sequence Length</div>
            <div class="stats-value" id="consecutiveLengthValue">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Sequence Values</div>
            <div class="stats-value" id="consecutiveValues">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterConsecutive" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForConsecutive, 'originalConsecutiveArray');
    renderArrayInContainer([], 'consecutiveSequenceArray');
    
    executeLongestConsecutiveSequence();
}

// NEW: Execute Longest Consecutive Sequence Algorithm
function executeLongestConsecutiveSequence() {
    const originalContainer = document.getElementById('originalConsecutiveArray');
    const sequenceContainer = document.getElementById('consecutiveSequenceArray');
    const explanation = document.getElementById('consecutiveExplanation');
    const stepsContainer = document.getElementById('consecutiveSteps');
    const consecutiveLengthValue = document.getElementById('consecutiveLengthValue');
    const consecutiveValues = document.getElementById('consecutiveValues');
    const continueButton = document.getElementById('continueAfterConsecutive');
    
    const arr = originalArrayForConsecutive.map(val => parseInt(val));
    const numSet = new Set(arr);
    let longestSequence = [];
    let currentSequence = [];
    let step = 0;
    
    function executeStep() {
        if (step >= arr.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Longest consecutive sequence found.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Longest consecutive sequence length = ${longestSequence.length}
                </div>
            `;
            
            // Display the longest sequence
            renderArrayInContainer(longestSequence, 'consecutiveSequenceArray');
            
            // Highlight the longest sequence in the original array
            const originalElements = originalContainer.querySelectorAll('.array-element');
            arr.forEach((value, index) => {
                if (longestSequence.includes(value)) {
                    setTimeout(() => {
                        originalElements[index].querySelector('.element-value').classList.add('consecutive-max');
                    }, (index % longestSequence.length) * 200);
                }
            });
            
            consecutiveLengthValue.textContent = longestSequence.length;
            consecutiveValues.textContent = `[${longestSequence.join(', ')}]`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterConsecutive();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterConsecutive);
            
            return;
        }
        
        const currentNum = arr[step];
        
        // Skip if this number is part of a longer sequence we've already checked
        if (numSet.has(currentNum - 1)) {
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> Number ${currentNum} skipped (${currentNum - 1} exists, so it's not the start of a sequence)
                </div>
            `;
            
            // Highlight current number briefly
            const originalElements = originalContainer.querySelectorAll('.array-element');
            const currentElement = originalElements[step].querySelector('.element-value');
            currentElement.classList.add('consecutive-current');
            
            setTimeout(() => {
                currentElement.classList.remove('consecutive-current');
                step++;
                executeStep();
            }, 1000);
            
            return;
        }
        
        explanation.innerHTML = `Step ${step + 1}: Checking sequence starting from ${currentNum}`;
        
        // Highlight current starting number
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const startElement = originalElements[step].querySelector('.element-value');
        startElement.classList.add('consecutive-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step + 1}:</strong> Found potential sequence start at ${currentNum}
            </div>
        `;
        
        setTimeout(() => {
            // Build the sequence
            currentSequence = [currentNum];
            let nextNum = currentNum + 1;
            let sequenceStep = 0;
            
            function buildSequence() {
                if (numSet.has(nextNum)) {
                    currentSequence.push(nextNum);
                    
                    // Highlight the current sequence number
                    const nextIndex = arr.indexOf(nextNum);
                    if (nextIndex !== -1) {
                        const nextElement = originalElements[nextIndex].querySelector('.element-value');
                        nextElement.classList.add('consecutive-sequence');
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Sequence ${step + 1}.${sequenceStep + 1}:</strong> Added ${nextNum} to sequence. Current: [${currentSequence.join(', ')}]
                        </div>
                    `;
                    
                    nextNum++;
                    sequenceStep++;
                    
                    setTimeout(buildSequence, 800);
                } else {
                    // Sequence complete
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Sequence ${step + 1} Complete:</strong> Sequence [${currentSequence.join(', ')}] (length: ${currentSequence.length})
                        </div>
                    `;
                    
                    // Update longest sequence if current is longer
                    if (currentSequence.length > longestSequence.length) {
                        longestSequence = [...currentSequence];
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>New Longest Sequence!</strong> Length: ${longestSequence.length}
                            </div>
                        `;
                        
                        consecutiveLengthValue.textContent = longestSequence.length;
                        consecutiveValues.textContent = `[${longestSequence.join(', ')}]`;
                        
                        // Update sequence display
                        renderArrayInContainer(longestSequence, 'consecutiveSequenceArray');
                        
                        // Highlight the new longest sequence
                        const sequenceElements = sequenceContainer.querySelectorAll('.array-element');
                        sequenceElements.forEach((el, idx) => {
                            setTimeout(() => {
                                el.querySelector('.element-value').classList.add('consecutive-max');
                            }, idx * 200);
                        });
                    }
                    
                    // Remove highlights from start element
                    startElement.classList.remove('consecutive-current');
                    
                    // Move to next number
                    step++;
                    executeStep();
                }
            }
            
            buildSequence();
        }, 1500);
    }
    
    // Start execution
    executeStep();
}

// NEW: Perform Maximum Consecutive Ones
function performMaxConsecutiveOnes() {
    isConsecutiveOperationRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Maximum Consecutive 1s in Binary Array</h5>
        
        <div class="array-group">
            <div class="array-label">Binary Array</div>
            <div class="original-array-container" id="originalConsecutiveArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Maximum Consecutive 1s Sequence</div>
            <div class="transformed-array-container" id="consecutiveSequenceArray"></div>
        </div>
        
        <div class="consecutive-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find the longest sequence of consecutive 1s</p>
            <p class="mb-0" id="consecutiveExplanation">Starting maximum consecutive 1s search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="consecutiveStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="consecutiveSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Consecutive 1s Length</div>
            <div class="stats-value" id="consecutiveLengthValue">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Sequence Positions</div>
            <div class="stats-value" id="consecutiveValues">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterConsecutive" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForConsecutive, 'originalConsecutiveArray');
    renderArrayInContainer([], 'consecutiveSequenceArray');
    
    executeMaxConsecutiveOnes();
}

// NEW: Execute Maximum Consecutive Ones Algorithm
function executeMaxConsecutiveOnes() {
    const originalContainer = document.getElementById('originalConsecutiveArray');
    const sequenceContainer = document.getElementById('consecutiveSequenceArray');
    const explanation = document.getElementById('consecutiveExplanation');
    const stepsContainer = document.getElementById('consecutiveSteps');
    const consecutiveLengthValue = document.getElementById('consecutiveLengthValue');
    const consecutiveValues = document.getElementById('consecutiveValues');
    const continueButton = document.getElementById('continueAfterConsecutive');
    
    const arr = originalArrayForConsecutive.map(val => parseInt(val));
    let maxCount = 0;
    let currentCount = 0;
    let maxStart = -1;
    let currentStart = -1;
    let step = 0;
    
    function executeStep() {
        if (step >= arr.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Maximum consecutive 1s found.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Maximum consecutive 1s = ${maxCount}
                </div>
            `;
            
            // Display the sequence of 1s
            const onesSequence = Array(maxCount).fill('1');
            renderArrayInContainer(onesSequence, 'consecutiveSequenceArray');
            
            // Highlight the maximum sequence in the original array
            const originalElements = originalContainer.querySelectorAll('.array-element');
            for (let i = maxStart; i < maxStart + maxCount; i++) {
                setTimeout(() => {
                    originalElements[i].querySelector('.element-value').classList.add('consecutive-max');
                }, (i - maxStart) * 200);
            }
            
            consecutiveLengthValue.textContent = maxCount;
            consecutiveValues.textContent = `Positions ${maxStart} to ${maxStart + maxCount - 1}`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterConsecutive();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterConsecutive);
            
            return;
        }
        
        const currentValue = arr[step];
        
        explanation.innerHTML = `Step ${step + 1}: Checking position ${step}, value = ${currentValue}`;
        
        // Highlight current element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[step].querySelector('.element-value');
        
        if (currentValue === 1) {
            currentElement.classList.add('consecutive-current');
            
            if (currentCount === 0) {
                currentStart = step;
            }
            currentCount++;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step + 1}:</strong> Found 1 at position ${step}. Current consecutive count = ${currentCount}
                </div>
            `;
            
            // Update max if needed
            if (currentCount > maxCount) {
                maxCount = currentCount;
                maxStart = currentStart;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>New Maximum!</strong> Consecutive 1s count = ${maxCount}
                    </div>
                `;
                
                consecutiveLengthValue.textContent = maxCount;
                consecutiveValues.textContent = `Positions ${maxStart} to ${maxStart + maxCount - 1}`;
            }
            
        } else {
            currentElement.classList.add('consecutive-sequence');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> Found 0 at position ${step}. Resetting consecutive count
                </div>
            `;
            
            currentCount = 0;
            currentStart = -1;
            
            setTimeout(() => {
                currentElement.classList.remove('consecutive-sequence');
            }, 500);
        }
        
        setTimeout(() => {
            currentElement.classList.remove('consecutive-current');
            step++;
            executeStep();
        }, 1000);
    }
    
    // Start execution
    executeStep();
}

// NEW: Return to Original after Consecutive Operations
function returnToOriginalAfterConsecutive() {
    // Reset to original array
    myArray = [...originalArrayForConsecutive];
    originalArrayForConsecutive = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isConsecutiveOperationRunning = false;
    
    _oplog.info('Consecutive sequence operation completed - returned to original array');
    _notify.success('Returned to original array after consecutive sequence operation');
}
// NEW: Merge Intervals Handler
function handleMergeIntervals() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }

    if (isMergeIntervalsRunning) {
        _notify.warning('Merge intervals operation is already in progress');
        return;
    }

    // Check if array contains valid intervals (pairs of numbers)
    let validIntervals = true;
    let intervals = [];
    
    try {
        // Try to parse array as intervals
        if (myArray.length % 2 !== 0) {
            throw new Error('Array length must be even for intervals');
        }
        
        for (let i = 0; i < myArray.length; i += 2) {
            const start = parseFloat(myArray[i]);
            const end = parseFloat(myArray[i + 1]);
            
            if (isNaN(start) || isNaN(end)) {
                throw new Error('All interval values must be numbers');
            }
            
            if (start > end) {
                throw new Error('Interval start cannot be greater than end');
            }
            
            intervals.push([start, end]);
        }
    } catch (error) {
        _notify.show(`Invalid intervals format: ${error.message}. Please provide pairs of numbers [start, end, start, end, ...]`, 'danger');
        return;
    }

    isMergeIntervalsRunning = true;
    
    // Store original array
    originalArrayForMergeIntervals = [...myArray];
    
    // Show merge intervals visualization
    showMergeIntervalsVisualization(intervals);
}

// NEW: Show Merge Intervals Visualization
function showMergeIntervalsVisualization(intervals) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Merge Intervals Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Intervals</div>
            <div class="original-array-container" id="originalIntervalsArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Merged Intervals</div>
            <div class="transformed-array-container" id="mergedIntervalsArray"></div>
        </div>
        
        <div class="interval-visualization" id="intervalVisualization">
            <h6 class="text-center">Interval Visualization</h6>
            <div id="intervalLinesContainer"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Merge Intervals:</strong> Combine overlapping intervals into single intervals</p>
            <p class="mb-0" id="mergeIntervalsExplanation">Starting merge intervals algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="mergeIntervalsStepsContainer">
            <h6 class="text-center">Merge Intervals Steps</h6>
            <div class="steps-container" id="mergeIntervalsSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMergeIntervals" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;

    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);

    // Display original intervals
    renderIntervalsArray(intervals, 'originalIntervalsArray');
    
    // Create visualization lines
    createIntervalVisualization(intervals);
    
    // Start merge intervals animation
    performMergeIntervalsAnimation(intervals);
}

// NEW: Render Intervals Array
function renderIntervalsArray(intervals, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    intervals.forEach((interval, index) => {
        const intervalElement = document.createElement('div');
        intervalElement.className = 'array-element';
        intervalElement.innerHTML = `
            <div class="element-value interval-item" data-interval-index="${index}">
                [${interval[0]}, ${interval[1]}]
            </div>
            <div class="element-index">Interval ${index}</div>
        `;
        container.appendChild(intervalElement);
    });
}

// NEW: Create Interval Visualization
function createIntervalVisualization(intervals) {
    const container = document.getElementById('intervalLinesContainer');
    container.innerHTML = '';
    
    // Find min and max values for scaling
    let minVal = Infinity;
    let maxVal = -Infinity;
    
    intervals.forEach(interval => {
        minVal = Math.min(minVal, interval[0]);
        maxVal = Math.max(maxVal, interval[1]);
    });
    
    const range = maxVal - minVal || 1;
    
    intervals.forEach((interval, index) => {
        const line = document.createElement('div');
        line.className = 'interval-line';
        
        const startPos = ((interval[0] - minVal) / range) * 100;
        const endPos = ((interval[1] - minVal) / range) * 100;
        const width = endPos - startPos;
        
        line.innerHTML = `
            <div class="interval-label">Interval ${index}</div>
            <div class="interval-range">
                <div class="interval-segment original" 
                     style="left: ${startPos}%; width: ${width}%;"
                     data-interval-index="${index}">
                </div>
            </div>
            <div class="interval-values">[${interval[0]}, ${interval[1]}]</div>
        `;
        
        container.appendChild(line);
    });
}

// NEW: Perform Merge Intervals Animation
function performMergeIntervalsAnimation(intervals) {
    const originalContainer = document.getElementById('originalIntervalsArray');
    const mergedContainer = document.getElementById('mergedIntervalsArray');
    const explanation = document.getElementById('mergeIntervalsExplanation');
    const stepsContainer = document.getElementById('mergeIntervalsSteps');
    const continueButton = document.getElementById('continueAfterMergeIntervals');
    const visualizationContainer = document.getElementById('intervalLinesContainer');
    
    // Sort intervals by start time
    const sortedIntervals = [...intervals].sort((a, b) => a[0] - b[0]);
    let merged = [];
    let currentStep = 0;
    
    function performMergeStep(i) {
        if (i >= sortedIntervals.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Merge Intervals Completed!</strong> Found ${merged.length} merged intervals.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Algorithm completed. ${merged.length} merged intervals found.
                </div>
            `;
            
            // Display final merged intervals
            renderIntervalsArray(merged, 'mergedIntervalsArray');
            
            // Highlight final merged intervals
            setTimeout(() => {
                const mergedElements = mergedContainer.querySelectorAll('.array-element');
                mergedElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.querySelector('.element-value').classList.add('interval-merged');
                    }, index * 300);
                });
            }, 500);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterMergeIntervals();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterMergeIntervals);
            
            return;
        }
        
        currentStep++;
        
        if (i === 0) {
            // First interval
            explanation.innerHTML = `Step ${currentStep}: Start with first interval [${sortedIntervals[i][0]}, ${sortedIntervals[i][1]}]`;
            
            // Highlight first interval
            highlightInterval(originalContainer, i, 'interval-start');
            highlightVisualizationSegment(i, 'interval-start');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${currentStep}:</strong> Start with first interval [${sortedIntervals[i][0]}, ${sortedIntervals[i][1]}]
                </div>
            `;
            
            merged.push([...sortedIntervals[i]]);
            
            setTimeout(() => {
                performMergeStep(i + 1);
            }, 2000);
            
        } else {
            const currentInterval = sortedIntervals[i];
            const lastMerged = merged[merged.length - 1];
            
            explanation.innerHTML = `Step ${currentStep}: Compare [${lastMerged[0]}, ${lastMerged[1]}] with [${currentInterval[0]}, ${currentInterval[1]}]`;
            
            // Highlight both intervals being compared
            highlightInterval(originalContainer, i, 'interval-start');
            highlightVisualizationSegment(i, 'interval-start');
            
            // Find and highlight the last merged interval in original array
            const originalIndex = intervals.findIndex(interval => 
                interval[0] === lastMerged[0] && interval[1] === lastMerged[1]);
            if (originalIndex !== -1) {
                highlightInterval(originalContainer, originalIndex, 'interval-end');
                highlightVisualizationSegment(originalIndex, 'interval-end');
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${currentStep}:</strong> Comparing [${lastMerged[0]}, ${lastMerged[1]}] with [${currentInterval[0]}, ${currentInterval[1]}]
                </div>
            `;
            
            setTimeout(() => {
                if (currentInterval[0] <= lastMerged[1]) {
                    // Overlapping intervals - merge them
                    explanation.innerHTML = `Step ${currentStep}: Intervals OVERLAP! Merging into [${lastMerged[0]}, ${Math.max(lastMerged[1], currentInterval[1])}]`;
                    
                    // Highlight overlap
                    highlightInterval(originalContainer, i, 'interval-overlap');
                    highlightVisualizationSegment(i, 'interval-overlap');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${currentStep}:</strong> Intervals overlap! Merging into [${lastMerged[0]}, ${Math.max(lastMerged[1], currentInterval[1])}]
                        </div>
                    `;
                    
                    // Update the merged interval
                    lastMerged[1] = Math.max(lastMerged[1], currentInterval[1]);
                    
                    // Update visualization for merged interval
                    updateMergedVisualization(merged);
                    
                } else {
                    // Non-overlapping interval
                    explanation.innerHTML = `Step ${currentStep}: No overlap. Adding new interval [${currentInterval[0]}, ${currentInterval[1]}]`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${currentStep}:</strong> No overlap. Adding new interval to merged list
                        </div>
                    `;
                    
                    merged.push([...currentInterval]);
                }
                
                // Update merged intervals display
                renderIntervalsArray(merged, 'mergedIntervalsArray');
                
                // Scroll steps container
                stepsContainer.scrollTop = stepsContainer.scrollHeight;
                
                setTimeout(() => {
                    performMergeStep(i + 1);
                }, 2500);
            }, 2000);
        }
    }
    
    // Start merge intervals process
    performMergeStep(0);
}

// NEW: Helper function to highlight intervals
function highlightInterval(container, index, className) {
    const elements = container.querySelectorAll('.array-element');
    if (elements[index]) {
        const valueElement = elements[index].querySelector('.element-value');
        valueElement.classList.add(className);
        
        // Remove highlight after animation
        setTimeout(() => {
            valueElement.classList.remove(className);
        }, 2000);
    }
}

// NEW: Helper function to highlight visualization segments
function highlightVisualizationSegment(index, className) {
    const segments = document.querySelectorAll(`.interval-segment[data-interval-index="${index}"]`);
    segments.forEach(segment => {
        segment.classList.add(className);
        
        // Remove highlight after animation
        setTimeout(() => {
            segment.classList.remove(className);
        }, 2000);
    });
}

// NEW: Update merged visualization
function updateMergedVisualization(merged) {
    const visualizationContainer = document.getElementById('intervalLinesContainer');
    
    // Clear existing merged visualization
    const existingMerged = visualizationContainer.querySelectorAll('.interval-segment.merged');
    existingMerged.forEach(segment => segment.remove());
    
    // Find min and max values for scaling
    let minVal = Infinity;
    let maxVal = -Infinity;
    
    merged.forEach(interval => {
        minVal = Math.min(minVal, interval[0]);
        maxVal = Math.max(maxVal, interval[1]);
    });
    
    const range = maxVal - minVal || 1;
    
    // Add merged intervals to visualization
    merged.forEach((interval, index) => {
        const startPos = ((interval[0] - minVal) / range) * 100;
        const endPos = ((interval[1] - minVal) / range) * 100;
        const width = endPos - startPos;
        
        const mergedSegment = document.createElement('div');
        mergedSegment.className = 'interval-segment merged';
        mergedSegment.style.cssText = `left: ${startPos}%; width: ${width}%;`;
        mergedSegment.setAttribute('data-merged-index', index);
        
        visualizationContainer.appendChild(mergedSegment);
    });
}

// NEW: Return to Original after Merge Intervals
function returnToOriginalAfterMergeIntervals() {
    // Reset to original array
    myArray = [...originalArrayForMergeIntervals];
    originalArrayForMergeIntervals = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMergeIntervalsRunning = false;
    
    _oplog.info('Merge intervals completed - returned to original array');
    _notify.success('Returned to original array after merge intervals');
}


// =============================================
// UNION & INTERSECTION FUNCTIONS
// =============================================

