// ============================================================
// MODULE: SORT & OCCURRENCE
// StableSort, SortSubarray, FindFirst/Last/AllOccurrences, DeleteOccurrences
// Lines in JS block: 7146–8420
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


function handleStableSort() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - already sorted');
        return;
    }
    
    if (isStableSortRunning) {
        _notify.warning('A stable sort operation is already in progress');
        return;
    }
    
    isStableSortRunning = true;
    stableSortBtn.disabled = true;
    
    // Store original array
    originalArrayForStableSort = [...myArray];
    
    // Show stable sort visualization
    showStableSortVisualization();
}
// NEW: Show Stable Sort Visualization
function showStableSortVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Stable Sort - Bubble Sort Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalStableArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Stable Sorted Array</div>
            <div class="transformed-array-container" id="transformedStableArray"></div>
        </div>
        
        <div class="stable-sort-explanation">
            <p class="mb-2"><strong>Stable Sort Property:</strong> Equal elements maintain their original relative order</p>
            <p class="mb-0" id="stableSortExplanation">Starting stable bubble sort...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="stableSortStepsContainer">
            <h6 class="text-center">Stable Sort Steps</h6>
            <div class="steps-container" id="stableSortSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterStableSort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForStableSort, 'originalStableArray');
    renderArrayInContainer([...originalArrayForStableSort], 'transformedStableArray');
    
    performStableSortAnimation();
}
// NEW: Perform Stable Sort Animation
function performStableSortAnimation() {
    const originalContainer = document.getElementById('originalStableArray');
    const transformedContainer = document.getElementById('transformedStableArray');
    const explanation = document.getElementById('stableSortExplanation');
    const stepsContainer = document.getElementById('stableSortSteps');
    const continueButton = document.getElementById('continueAfterStableSort');
    
    const array = [...originalArrayForStableSort];
    const n = array.length;
    let sortedArray = [...array];
    let currentPass = 1;
    let currentComparison = 0;
    let totalSwaps = 0;
    
    // Create array with original indices to track stability
    const elementsWithIndices = array.map((value, index) => ({
        value: value,
        originalIndex: index,
        displayValue: `${value}(${index})` // Show original index for demonstration
    }));
    
    let sortedElements = [...elementsWithIndices];
    
    function performStableSortStep() {
        if (currentPass > n - 1) {
            // Sorting completed
            explanation.innerHTML = `<strong>Stable Sort Completed!</strong> Array sorted with stability maintained. Total passes: ${n-1}, Total swaps: ${totalSwaps}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Stable sort completed! Equal elements maintained their original order.
                </div>
            `;
            
            // Highlight all elements as stable sorted
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                const valueDiv = el.querySelector('.element-value');
                setTimeout(() => {
                    valueDiv.classList.add('stable-sort-stable');
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return to original after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterStableSort();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterStableSort);
            
            return;
        }
        
        if (currentComparison >= n - currentPass) {
            // Pass completed
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Pass ${currentPass} Complete:</strong> Largest element bubbled to position ${n - currentPass}
                </div>
            `;
            
            // Highlight the last sorted element
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const sortedElement = transformedElements[n - currentPass].querySelector('.element-value');
            sortedElement.classList.add('stable-sort-stable');
            
            currentPass++;
            currentComparison = 0;
            performStableSortStep();
            return;
        }
        
        const i = currentComparison;
        const j = i + 1;
        
        // Update explanation with stability information
        explanation.innerHTML = `Pass ${currentPass}: Comparing elements at indices ${i} and ${j}. Checking stability...`;
        
        // Highlight elements being compared
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const elementI = originalElements[i].querySelector('.element-value');
        const elementJ = originalElements[j].querySelector('.element-value');
        
        elementI.classList.add('stable-sort-current');
        elementJ.classList.add('stable-sort-compared');
        
        // Compare values
        const valI = parseFloat(sortedElements[i].value);
        const valJ = parseFloat(sortedElements[j].value);
        
        let shouldSwap = false;
        let stabilityNote = '';
        
        if (!isNaN(valI) && !isNaN(valJ)) {
            shouldSwap = valI > valJ;
            if (valI === valJ) {
                stabilityNote = ' - Equal values, maintaining original order (STABILITY)';
            }
        } else {
            shouldSwap = sortedElements[i].value > sortedElements[j].value;
            if (sortedElements[i].value === sortedElements[j].value) {
                stabilityNote = ' - Equal values, maintaining original order (STABILITY)';
            }
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${shouldSwap ? 'active' : ''}">
                <strong>Step:</strong> Compare [${i}]="${sortedElements[i].displayValue}" and [${j}]="${sortedElements[j].displayValue}" - 
                ${shouldSwap ? 'SWAP needed' : 'No swap needed'}${stabilityNote}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            if (shouldSwap) {
                // Perform swap
                explanation.innerHTML = `Pass ${currentPass}: Swapping elements at indices ${i} and ${j} - Maintaining stability`;
                
                elementI.classList.remove('stable-sort-current');
                elementJ.classList.remove('stable-sort-compared');
                elementI.classList.add('stable-sort-swapped');
                elementJ.classList.add('stable-sort-swapped');
                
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
                        [sortedElements[i], sortedElements[j]] = [sortedElements[j], sortedElements[i]];
                        totalSwaps++;
                        
                        // Update transformed array display with original indices
                        const displayArray = sortedElements.map(item => item.displayValue);
                        renderArrayInContainer(displayArray, 'transformedStableArray');
                        
                        // Remove highlights
                        elementI.classList.remove('stable-sort-swapped', 'swap-animation');
                        elementJ.classList.remove('stable-sort-swapped', 'swap-animation');
                        
                        currentComparison++;
                        performStableSortStep();
                    }, 1000);
                }, 500);
            } else {
                // No swap needed - emphasize stability
                if (stabilityNote) {
                    explanation.innerHTML = `Pass ${currentPass}: Equal values detected - Maintaining original order (STABILITY PRESERVED)`;
                    
                    // Highlight both elements to show they're equal
                    elementI.classList.add('stable-sort-stable');
                    elementJ.classList.add('stable-sort-stable');
                    
                    setTimeout(() => {
                        elementI.classList.remove('stable-sort-stable');
                        elementJ.classList.remove('stable-sort-stable');
                    }, 1000);
                }
                
                elementI.classList.remove('stable-sort-current');
                elementJ.classList.remove('stable-sort-compared');
                
                currentComparison++;
                performStableSortStep();
            }
        }, 2000);
    }
    
    // Start stable sort process
    performStableSortStep();
}
// NEW: Return to Original after Stable Sort
function returnToOriginalAfterStableSort() {
    // Reset to original array
    myArray = [...originalArrayForStableSort];
    originalArrayForStableSort = [];
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isStableSortRunning = false;
    stableSortBtn.disabled = false;
    
    // Show original positions with animation
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'stable-sort-original-position');
        });
    }, 100);
    
    _oplog.info('Stable sort demonstration completed - returned to original array');
    _notify.success('Returned to original array after stable sort demonstration');
}
// UPDATED: Reset after transformation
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
// NEW: Reset transformation
function resetTransformation() {
    if (originalArrayForTransformation.length === 0) {
        _notify.info('No transformation to reset');
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayForTransformation];
    originalArrayForTransformation = [];
    currentTransformationType = null;
    
    _render.refresh();
    updateStats();
    
    // Hide the reset button
    document.getElementById('resetTransformationBtn').style.display = 'none';
    
    // Clear search results
    document.getElementById('searchResults').innerHTML = '<p class="text-center mb-0">Reset to original array</p>';
    
    // Highlight all elements to show reset
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
    
    _oplog.info('Reset to original array after transformation');
    _notify.success('Reset to original array successfully');
}
// NEW: Sort Subarray Handler
function handleSortSubarray() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isSubarraySortRunning) {
        _notify.warning('A subarray sort operation is already in progress');
        return;
    }
    
    const start = parseInt(sortSubarrayStart.value);
    const end = parseInt(sortSubarrayEnd.value);
    
    // Validation
    if (isNaN(start) || start < 0 || start >= myArray.length) {
        _notify.danger('Please enter a valid start index');
        sortSubarrayStart.focus();
        return;
    }
    
    if (isNaN(end) || end < 0 || end >= myArray.length) {
        _notify.danger('Please enter a valid end index');
        sortSubarrayEnd.focus();
        return;
    }
    
    if (start === end) {
        _notify.danger('Start and end indices cannot be the same');
        return;
    }
    
    if (start > end) {
        _notify.danger('Start index cannot be greater than end index');
        return;
    }
    
    if (end - start < 1) {
        _notify.warning('Subarray must have at least 2 elements to sort');
        return;
    }
    
    isSubarraySortRunning = true;
    subarraySortStart = start;
    subarraySortEnd = end;
    
    // Store original array
    originalArrayForSubarraySort = [...myArray];
    
    // Perform subarray sort visualization
    performSubarraySort(start, end);
}
// NEW: Perform Subarray Sort with Visualization
function performSubarraySort(start, end) {
    const subarrayLength = end - start + 1;
    
    // Create dual container for subarray sort
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Sort Subarray (Indices ${start} to ${end})</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSubarraySort"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After Subarray Sort</div>
            <div class="transformed-array-container" id="transformedSubarraySort"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Subarray Sort:</strong> Sorting elements from index ${start} to ${end} only</p>
            <p class="mb-0" id="subarraySortExplanation">Starting subarray sort animation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="subarraySortStepsContainer">
            <h6 class="text-center">Sorting Steps (Bubble Sort on Subarray)</h6>
            <div class="steps-container" id="subarraySortSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSubarraySort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSubarraySort, 'originalSubarraySort');
    renderArrayInContainer([...originalArrayForSubarraySort], 'transformedSubarraySort');
    
    performSubarraySortAnimation(start, end);
}
// NEW: Perform Subarray Sort Animation
function performSubarraySortAnimation(start, end) {
    const originalContainer = document.getElementById('originalSubarraySort');
    const transformedContainer = document.getElementById('transformedSubarraySort');
    const explanation = document.getElementById('subarraySortExplanation');
    const stepsContainer = document.getElementById('subarraySortSteps');
    const continueButton = document.getElementById('continueAfterSubarraySort');
    
    const array = [...originalArrayForSubarraySort];
    const subarrayLength = end - start + 1;
    let sortedArray = [...array];
    let currentPass = 1;
    let currentComparison = 0;
    let totalSwaps = 0;
    
    // Convert subarray to numbers for comparison if possible
    const isNumeric = !array.slice(start, end + 1).some(item => isNaN(parseFloat(item)));
    
    function performSubarraySortStep() {
        if (currentPass > subarrayLength - 1) {
            // Sorting completed
            explanation.innerHTML = `<strong>Subarray Sort Completed!</strong> Sorted indices ${start} to ${end}. Total passes: ${subarrayLength-1}, Total swaps: ${totalSwaps}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Subarray sort completed! Only the specified range was sorted.
                </div>
            `;
            
            // Highlight the sorted subarray
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            for (let i = start; i <= end; i++) {
                const valueDiv = transformedElements[i].querySelector('.element-value');
                setTimeout(() => {
                    valueDiv.classList.add('sorting-sorted');
                }, (i - start) * 100);
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return to original after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterSubarraySort();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSubarraySort);
            
            return;
        }
        
        if (currentComparison >= subarrayLength - currentPass) {
            // Pass completed
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Pass ${currentPass} Complete:</strong> Element bubbled to position ${end - currentPass + 1}
                </div>
            `;
            
            // Highlight the last sorted element in subarray
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const sortedElement = transformedElements[end - currentPass + 1].querySelector('.element-value');
            sortedElement.classList.add('sorting-sorted');
            
            currentPass++;
            currentComparison = 0;
            performSubarraySortStep();
            return;
        }
        
        const i = start + currentComparison;
        const j = i + 1;
        
        // Update explanation
        explanation.innerHTML = `Pass ${currentPass}: Comparing subarray elements at indices ${i} and ${j}`;
        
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
            shouldSwap = valI > valJ;
        } else {
            shouldSwap = sortedArray[i] > sortedArray[j];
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
                        renderArrayInContainer(sortedArray, 'transformedSubarraySort');
                        
                        // Remove highlights
                        elementI.classList.remove('sorting-swap', 'swap-animation');
                        elementJ.classList.remove('sorting-swap', 'swap-animation');
                        
                        currentComparison++;
                        performSubarraySortStep();
                    }, 1000);
                }, 500);
            } else {
                // No swap needed
                elementI.classList.remove('sorting-current');
                elementJ.classList.remove('sorting-compared');
                
                currentComparison++;
                performSubarraySortStep();
            }
        }, 1500);
    }
    
    // Start subarray sort process
    performSubarraySortStep();
}
// NEW: Return to Original after Subarray Sort
function returnToOriginalAfterSubarraySort() {
    // Reset to original array
    myArray = [...originalArrayForSubarraySort];
    originalArrayForSubarraySort = [];
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSubarraySortRunning = false;
    
    // Clear inputs
    sortSubarrayStart.value = '';
    sortSubarrayEnd.value = '';
    
    // Show original positions with animation
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
    
    _oplog.info('Subarray sort demonstration completed - returned to original array');
    _notify.success('Returned to original array after subarray sort demonstration');
}
// NEW: Find First Occurrence Handler
// NEW: Find First Occurrence Handler
function handleFindFirstOccurrence() {
    const element = occurrenceElement.value.trim();
    if (element === '') {
        _notify.warning('Please enter an element to find');
        occurrenceElement.focus();
        return;
    }
    
    if (!myArray || myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Step 1: Auto-scroll to show array elements
    autoScrollToArrayElements();
    
    // Convert search element to number if array contains numbers
    let searchValue = element;
    if (myArray.every(item => typeof item === 'number' || !isNaN(item))) {
        searchValue = !isNaN(element) ? Number(element) : element;
    }
    
    // Find first occurrence
    let firstIndex = -1;
    for (let i = 0; i < myArray.length; i++) {
        // Use loose equality to handle number-string comparisons
        if (myArray[i] == searchValue) {
            firstIndex = i;
            break;
        }
    }
    
    if (firstIndex === -1) {
        // First scroll to results area to show "not found" message
        setTimeout(() => {
            autoScrollToResults();
        }, 500);
        
        // Show message in results area
        searchResults.innerHTML = `<p class="text-center mb-0 text-danger">Element "${element}" not found in the array</p>`;
        _notify.danger(`Element "${element}" not found`);
        
        // Blink all elements in red for "not found"
        blinkAllElements('error', 10000);
        
        // Auto-scroll back to buttons after 10 seconds
        setTimeout(() => {
            occurrenceElement.value = '';
            searchResults.innerHTML = '';
            autoScrollToOccurrenceButtons('first');
        }, 10000);
        return;
    }
    
    // First scroll to array to show highlighted element
    setTimeout(() => {
        autoScrollToArrayElements();
        
        // Then after a brief pause, scroll to results
        setTimeout(() => {
            autoScrollToResults();
        }, 300);
    }, 500);
    
    // Display results
    searchResults.innerHTML = `
        <p class="mb-1 text-success"><strong>First Occurrence Found!</strong></p>
        <p class="mb-1">Element: "${element}"</p>
        <p class="mb-1">Index: [${firstIndex}]</p>
        <p class="mb-0">Value: "${myArray[firstIndex]}"</p>
    `;
    
    // Highlight the first occurrence with special animation
    highlightFirstOccurrence(firstIndex, element);
}

// NEW: Find Last Occurrence Handler
function handleFindLastOccurrence() {
    const element = occurrenceElementLast.value.trim();
    if (element === '') {
        _notify.warning('Please enter an element to find');
        occurrenceElementLast.focus();
        return;
    }
    
    if (!myArray || myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Step 1: Auto-scroll to show array elements
    autoScrollToArrayElements();
    
    // Convert search element to number if array contains numbers
    let searchValue = element;
    if (myArray.every(item => typeof item === 'number' || !isNaN(item))) {
        searchValue = !isNaN(element) ? Number(element) : element;
    }
    
    // Find last occurrence
    let lastIndex = -1;
    for (let i = myArray.length - 1; i >= 0; i--) {
        // Use loose equality to handle number-string comparisons
        if (myArray[i] == searchValue) {
            lastIndex = i;
            break;
        }
    }
    
    if (lastIndex === -1) {
        // First scroll to results area to show "not found" message
        setTimeout(() => {
            autoScrollToResults();
        }, 500);
        
        // Show message in results area
        searchResults.innerHTML = `<p class="text-center mb-0 text-danger">Element "${element}" not found in the array</p>`;
        _notify.danger(`Element "${element}" not found`);
        
        // Blink all elements in red for "not found"
        blinkAllElements('error', 10000);
        
        // Auto-scroll back to buttons after 10 seconds
        setTimeout(() => {
            occurrenceElementLast.value = '';
            searchResults.innerHTML = '';
            autoScrollToOccurrenceButtons('last');
        }, 10000);
        return;
    }
    
    // First scroll to array to show highlighted element
    setTimeout(() => {
        autoScrollToArrayElements();
        
        // Then after a brief pause, scroll to results
        setTimeout(() => {
            autoScrollToResults();
        }, 300);
    }, 500);
    
    // Display results
    searchResults.innerHTML = `
        <p class="mb-1 text-success"><strong>Last Occurrence Found!</strong></p>
        <p class="mb-1">Element: "${element}"</p>
        <p class="mb-1">Index: [${lastIndex}]</p>
        <p class="mb-0">Value: "${myArray[lastIndex]}"</p>
    `;
    
    // Highlight the last occurrence with special animation
    highlightLastOccurrence(lastIndex, element);
}

// NEW: Find All Occurrences Handler
function handleFindAllOccurrences() {
    const element = occurrenceElementAll.value.trim();
    if (element === '') {
        _notify.warning('Please enter an element to find');
        occurrenceElementAll.focus();
        return;
    }
    
    if (!myArray || myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Step 1: Auto-scroll to show array elements
    autoScrollToArrayElements();
    
    // Convert search element to number if array contains numbers
    let searchValue = element;
    if (myArray.every(item => typeof item === 'number' || !isNaN(item))) {
        searchValue = !isNaN(element) ? Number(element) : element;
    }
    
    // Find all occurrences
    const indices = [];
    for (let i = 0; i < myArray.length; i++) {
        // Use loose equality to handle number-string comparisons
        if (myArray[i] == searchValue) {
            indices.push(i);
        }
    }
    
    if (indices.length === 0) {
        // First scroll to results area to show "not found" message
        setTimeout(() => {
            autoScrollToResults();
        }, 500);
        
        // Show message in results area
        searchResults.innerHTML = `<p class="text-center mb-0 text-danger">Element "${element}" not found in the array</p>`;
        _notify.danger(`Element "${element}" not found`);
        
        // Blink all elements in red for "not found"
        blinkAllElements('error', 10000);
        
        // Auto-scroll back to buttons after 10 seconds
        setTimeout(() => {
            occurrenceElementAll.value = '';
            searchResults.innerHTML = '';
            autoScrollToOccurrenceButtons('all');
        }, 10000);
        return;
    }
    
    // First scroll to array to show highlighted elements
    setTimeout(() => {
        autoScrollToArrayElements();
        
        // Then after a brief pause, scroll to results
        setTimeout(() => {
            autoScrollToResults();
        }, 300);
    }, 500);
    
    // Display results
    searchResults.innerHTML = `
        <p class="mb-1 text-success"><strong>All Occurrences Found!</strong></p>
        <p class="mb-1">Element: "${element}"</p>
        <p class="mb-1">Total Occurrences: ${indices.length}</p>
        <p class="mb-1">Indices: ${indices.map(i => `[${i}]`).join(', ')}</p>
        <p class="mb-0">Values: "${indices.map(i => myArray[i]).join('", "')}"</p>
    `;
    
    // Highlight all occurrences with special animation
    highlightAllOccurrences(indices, element);
}

// Updated highlight functions with auto-scroll sequence
function highlightFirstOccurrence(index, element) {
    const elements = document.querySelectorAll('.array-element');
    
    // Reset all elements first
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('first-occurrence', 'search-highlight');
    });
    
    // Highlight the first occurrence
    const targetElement = elements[index];
    const valueDiv = targetElement.querySelector('.element-value');
    
    valueDiv.classList.add('first-occurrence', 'search-highlight');
    
    // Blink found element in green for 10 seconds
    blinkFoundElement(index, 10000);
    
    // Show green success notification
    _notify.success(`First occurrence of "${element}" found at index ${index}`);
    
    _oplog.success(`Found first occurrence of "${element}" at index ${index}`);
    
    // Auto-scroll back to buttons after 10 seconds
    setTimeout(() => {
        occurrenceElement.value = '';
        valueDiv.classList.remove('first-occurrence', 'search-highlight');
        
        // Clear results
        searchResults.innerHTML = '';
        
        // Auto-scroll back to occurrence buttons
        autoScrollToOccurrenceButtons('first');
    }, 10000);
}

function highlightLastOccurrence(index, element) {
    const elements = document.querySelectorAll('.array-element');
    
    // Reset all elements first
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('last-occurrence', 'search-highlight');
    });
    
    // Highlight the last occurrence
    const targetElement = elements[index];
    const valueDiv = targetElement.querySelector('.element-value');
    
    valueDiv.classList.add('last-occurrence', 'search-highlight');
    
    // Blink found element in green for 10 seconds
    blinkFoundElement(index, 10000);
    
    // Show green success notification
    _notify.success(`Last occurrence of "${element}" found at index ${index}`);
    
    _oplog.success(`Found last occurrence of "${element}" at index ${index}`);
    
    // Auto-scroll back to buttons after 10 seconds
    setTimeout(() => {
        occurrenceElementLast.value = '';
        valueDiv.classList.remove('last-occurrence', 'search-highlight');
        
        // Clear results
        searchResults.innerHTML = '';
        
        // Auto-scroll back to occurrence buttons
        autoScrollToOccurrenceButtons('last');
    }, 10000);
}

function highlightAllOccurrences(indices, element) {
    const elements = document.querySelectorAll('.array-element');
    
    // Reset all elements first
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('all-occurrence', 'search-highlight');
    });
    
    // Highlight all occurrences sequentially
    indices.forEach((index, i) => {
        setTimeout(() => {
            const targetElement = elements[index];
            const valueDiv = targetElement.querySelector('.element-value');
            valueDiv.classList.add('all-occurrence', 'search-highlight');
            
            // Pulse animation for each found element
            valueDiv.classList.add('pulse');
            setTimeout(() => {
                valueDiv.classList.remove('pulse');
            }, 600);
        }, i * 300);
    });
    
    // Blink all found elements in green for 10 seconds
    blinkMultipleFoundElements(indices, 10000);
    
    // Show green success notification
    _notify.success(`Found ${indices.length} occurrence(s) of "${element}"`);
    
    _oplog.info(`Found ${indices.length} occurrence(s) of "${element}" at indices: ${indices.join(', ')}`, 'success');
    
    // Auto-scroll back to buttons after 10 seconds
    setTimeout(() => {
        occurrenceElementAll.value = '';
        indices.forEach(index => {
            const valueDiv = elements[index].querySelector('.element-value');
            valueDiv.classList.remove('all-occurrence', 'search-highlight');
        });
        
        // Clear results
        searchResults.innerHTML = '';
        
        // Auto-scroll back to occurrence buttons
        autoScrollToOccurrenceButtons('all');
    }, 10000);
}

// Helper functions for auto-scroll
function autoScrollToArrayElements() {
    const arrayContainer = document.querySelector('.array-container');
    if (arrayContainer) {
        arrayContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }
}

function autoScrollToResults() {
    const resultsContainer = document.getElementById('searchResults');
    if (resultsContainer) {
        resultsContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }
}

function autoScrollToOccurrenceButtons(type = 'first') {
    let targetId = 'occurrenceElement';
    
    if (type === 'last') {
        targetId = 'occurrenceElementLast';
    } else if (type === 'all') {
        targetId = 'occurrenceElementAll';
    }
    
    const occurrenceInput = document.getElementById(targetId);
    
    if (occurrenceInput) {
        setTimeout(() => {
            occurrenceInput.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center',
                inline: 'center'
            });
            occurrenceInput.focus();
        }, 100);
    }
}

// Function to blink found element in green
function blinkFoundElement(index, duration) {
    const elements = document.querySelectorAll('.array-element');
    const foundElement = elements[index];
    const valueDiv = foundElement.querySelector('.element-value');
    
    let blinkCount = 0;
    const maxBlinks = 6; // Blink 6 times over duration
    
    const blinkInterval = setInterval(() => {
        if (blinkCount % 2 === 0) {
            valueDiv.style.backgroundColor = '#28a745'; // Green
            valueDiv.style.color = 'white';
            valueDiv.style.transform = 'scale(1.2)';
            valueDiv.style.boxShadow = '0 0 15px #28a745';
        } else {
            valueDiv.style.backgroundColor = '';
            valueDiv.style.color = '';
            valueDiv.style.transform = '';
            valueDiv.style.boxShadow = '';
        }
        
        blinkCount++;
        if (blinkCount >= maxBlinks) {
            clearInterval(blinkInterval);
            // Reset to normal after blinking
            setTimeout(() => {
                valueDiv.style.backgroundColor = '';
                valueDiv.style.color = '';
                valueDiv.style.transform = '';
                valueDiv.style.boxShadow = '';
            }, 100);
        }
    }, duration / maxBlinks);
}

// Function to blink multiple found elements in green
function blinkMultipleFoundElements(indices, duration) {
    const elements = document.querySelectorAll('.array-element');
    let blinkCount = 0;
    const maxBlinks = 6;
    
    const blinkInterval = setInterval(() => {
        indices.forEach(index => {
            const foundElement = elements[index];
            const valueDiv = foundElement.querySelector('.element-value');
            
            if (blinkCount % 2 === 0) {
                valueDiv.style.backgroundColor = '#28a745'; // Green
                valueDiv.style.color = 'white';
                valueDiv.style.transform = 'scale(1.2)';
                valueDiv.style.boxShadow = '0 0 15px #28a745';
            } else {
                valueDiv.style.backgroundColor = '';
                valueDiv.style.color = '';
                valueDiv.style.transform = '';
                valueDiv.style.boxShadow = '';
            }
        });
        
        blinkCount++;
        if (blinkCount >= maxBlinks) {
            clearInterval(blinkInterval);
            // Reset to normal after blinking
            setTimeout(() => {
                indices.forEach(index => {
                    const foundElement = elements[index];
                    const valueDiv = foundElement.querySelector('.element-value');
                    valueDiv.style.backgroundColor = '';
                    valueDiv.style.color = '';
                    valueDiv.style.transform = '';
                    valueDiv.style.boxShadow = '';
                });
            }, 100);
        }
    }, duration / maxBlinks);
}

// Function to blink all elements in red for "not found"
function blinkAllElements(type, duration) {
    const elements = document.querySelectorAll('.array-element');
    let blinkCount = 0;
    const maxBlinks = 6;
    
    const blinkInterval = setInterval(() => {
        elements.forEach((element) => {
            const valueDiv = element.querySelector('.element-value');
            if (blinkCount % 2 === 0) {
                valueDiv.style.backgroundColor = '#dc3545'; // Red
                valueDiv.style.color = 'white';
                valueDiv.style.transform = 'scale(1.1)';
                valueDiv.style.boxShadow = '0 0 10px #dc3545';
            } else {
                valueDiv.style.backgroundColor = '';
                valueDiv.style.color = '';
                valueDiv.style.transform = '';
                valueDiv.style.boxShadow = '';
            }
        });
        
        blinkCount++;
        if (blinkCount >= maxBlinks) {
            clearInterval(blinkInterval);
            // Reset to original styles
            setTimeout(() => {
                elements.forEach((element) => {
                    const valueDiv = element.querySelector('.element-value');
                    valueDiv.style.backgroundColor = '';
                    valueDiv.style.color = '';
                    valueDiv.style.transform = '';
                    valueDiv.style.boxShadow = '';
                });
            }, 100);
        }
    }, duration / maxBlinks);
}
// Improved sample data initialization
// [init block removed — handled by 39_init_and_listeners.js]
function handleDeleteFirstOccurrence() {
    const element = deleteFirstOccurrence.value.trim();
    if (element === '') {
        _notify.warning('Please enter an element to delete');
        deleteFirstOccurrence.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Better type detection that handles mixed arrays
    const isNumberInput = !isNaN(element) && element.trim() !== '';
    
    // Find first occurrence - try both number and string comparison
    let firstIndex = -1;
    
    for (let i = 0; i < myArray.length; i++) {
        // Try exact match first
        if (myArray[i] == element) { // Use loose comparison
            firstIndex = i;
            break;
        }
        // If input looks like a number, also try number comparison
        if (isNumberInput && Number(myArray[i]) === Number(element)) {
            firstIndex = i;
            break;
        }
    }
    
    if (firstIndex === -1) {
        _notify.danger(`Element "${element}" not found in the array`);
        return;
    }
    
    // Delete first occurrence with animation
    const deletedValue = myArray[firstIndex];
    highlightElement(firstIndex, 'delete', () => {
        myArray.splice(firstIndex, 1);
        _render.refresh();
        updateStats();
        deleteFirstOccurrence.value = '';
        _oplog.danger(`Deleted first occurrence of "${deletedValue}" at index ${firstIndex}`);
    });
}
// NEW: Delete All Occurrences Handler
function handleDeleteAllOccurrences() {
    const element = deleteAllOccurrences.value.trim();
    if (element === '') {
        _notify.warning('Please enter an element to delete');
        deleteAllOccurrences.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Better type detection
    const isNumberInput = !isNaN(element) && element.trim() !== '';
    
    // Find all occurrences
    const indices = [];
    
    for (let i = myArray.length - 1; i >= 0; i--) {
        // Try exact match first
        if (myArray[i] == element) { // Use loose comparison
            indices.push(i);
        }
        // If input looks like a number, also try number comparison
        else if (isNumberInput && Number(myArray[i]) === Number(element)) {
            indices.push(i);
        }
    }
    
    if (indices.length === 0) {
        _notify.danger(`Element "${element}" not found in the array`);
        return;
    }
    
    // Animate deletion of all matching elements
    let deletedCount = 0;
    indices.forEach((index, i) => {
        setTimeout(() => {
            highlightElement(index, 'delete', () => {
                myArray.splice(index, 1);
                deletedCount++;
                
                if (deletedCount === indices.length) {
                    _render.refresh();
                    updateStats();
                    deleteAllOccurrences.value = '';
                    _oplog.danger(`Deleted all ${indices.length} occurrence(s) of "${element}"`);
                }
            });
        }, i * 300);
    });
}
// Helper function to convert input based on array type
function getSearchElement(inputValue) {
    if (myArray.length === 0) return inputValue;
    
    const arrayContainsNumbers = typeof myArray[0] === 'number';
    return arrayContainsNumbers && !isNaN(inputValue) 
        ? Number(inputValue) 
        : inputValue;
}

// Then in your functions, use:
// const searchElement = getSearchElement(element.trim());
// NEW: Highlight transformed element
function highlightTransformedElement(index, type) {
    const elements = document.querySelectorAll('.array-element');
    if (index < elements.length) {
        const valueDiv = elements[index].querySelector('.element-value');
        valueDiv.classList.add('transformation-highlight');
        
        setTimeout(() => {
            valueDiv.classList.remove('transformation-highlight');
        }, 2000);
    }
}
// NEW: Remove Duplicates (In-Place) Handler
