// ============================================================
// MODULE: PIVOT & ROTATED SEARCH
// FindPivot, RotatedSearch, isArraySortedAndRotated, BinaryPivotSearch
// Lines in JS block: 15220–15914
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


function handleFindPivot() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - pivot is the element itself');
        highlightElement(0, 'search');
        return;
    }
    
    if (isPivotSearchRunning) {
        _notify.warning('A pivot search is already in progress');
        return;
    }
    
    isPivotSearchRunning = true;
    findPivotBtn.disabled = true;
    
    // Store original array
    originalArrayForPivot = [...myArray];
    
    // Check if array is sorted and rotated
    if (!isArraySortedAndRotated(myArray)) {
        _notify.warning('Array is not rotated. Auto-rotating for pivot search...');
        performAutoRotation();
    } else {
        // Array is already rotated, proceed with pivot search
        performPivotSearch();
    }
}

// NEW: Check if array is sorted and rotated
function isArraySortedAndRotated(arr) {
    if (arr.length <= 1) return true;
    
    // Count how many times the array decreases (should be exactly 1 for a rotated sorted array)
    let decreaseCount = 0;
    for (let i = 1; i < arr.length; i++) {
        const current = parseFloat(arr[i]);
        const prev = parseFloat(arr[i-1]);
        
        if (!isNaN(current) && !isNaN(prev)) {
            if (current < prev) decreaseCount++;
        } else {
            if (arr[i] < arr[i-1]) decreaseCount++;
        }
    }
    
    // Check first and last elements
    const first = parseFloat(arr[0]);
    const last = parseFloat(arr[arr.length - 1]);
    
    if (!isNaN(first) && !isNaN(last)) {
        if (first < last) decreaseCount++;
    } else {
        if (arr[0] < arr[arr.length - 1]) decreaseCount++;
    }
    
    return decreaseCount === 1;
}

// NEW: Perform Auto Rotation
function performAutoRotation() {
    const rotationPoint = Math.floor(Math.random() * (myArray.length - 1)) + 1;
    
    // Create rotated array
    const rotatedArray = [
        ...myArray.slice(rotationPoint),
        ...myArray.slice(0, rotationPoint)
    ];
    
    // Show rotation animation
    showRotationAnimation(rotationPoint, rotatedArray);
}

// NEW: Show Rotation Animation
function showRotationAnimation(rotationPoint, rotatedArray) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Auto-Rotating Array for Pivot Search</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalRotationArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-sync-alt fa-spin"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Rotated Array</div>
            <div class="transformed-array-container" id="transformedRotationArray"></div>
        </div>
        
        <div class="pivot-explanation">
            <p class="mb-2"><strong>Rotation Point:</strong> Index ${rotationPoint}</p>
            <p class="mb-0" id="rotationExplanation">Rotating array for pivot search demonstration...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="rotationStepsContainer">
            <h6 class="text-center">Rotation Steps</h6>
            <div class="steps-container" id="rotationSteps"></div>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPivot, 'originalRotationArray');
    renderArrayInContainer(new Array(originalArrayForPivot.length).fill('?'), 'transformedRotationArray');
    
    performStepByStepRotation(rotationPoint, rotatedArray);
}

// NEW: Perform Step-by-Step Rotation
function performStepByStepRotation(rotationPoint, rotatedArray) {
    const originalContainer = document.getElementById('originalRotationArray');
    const transformedContainer = document.getElementById('transformedRotationArray');
    const explanation = document.getElementById('rotationExplanation');
    const stepsContainer = document.getElementById('rotationSteps');
    
    let currentStep = 0;
    
    function performRotationStep(index) {
        if (index >= rotatedArray.length) {
            // Rotation completed
            explanation.innerHTML = `<strong>Rotation Complete!</strong> Array rotated at index ${rotationPoint}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${currentStep}:</strong> Rotation completed! Array is now properly rotated.
                </div>
            `;
            
            // Update the actual array and proceed with pivot search
            setTimeout(() => {
                myArray = rotatedArray;
                removeDualVisualization();
                performPivotSearch();
            }, 2000);
            
            return;
        }
        
        // Calculate original index for this position in rotated array
        const originalIndex = (index < myArray.length - rotationPoint) ? 
            rotationPoint + index : 
            index - (myArray.length - rotationPoint);
        
        // Update step explanation
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentStep}:</strong> 
                Position [${index}] ← Original [${originalIndex}] = "${originalArrayForPivot[originalIndex]}"
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Highlight original element being moved
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const originalValueDiv = originalElements[originalIndex].querySelector('.element-value');
        originalValueDiv.classList.add('rotation-highlight');
        
        // After a delay, update the rotated array
        setTimeout(() => {
            // Update rotated array element
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const transformedValueDiv = transformedElements[index].querySelector('.element-value');
            transformedValueDiv.textContent = rotatedArray[index];
            transformedValueDiv.classList.add('rotation-highlight');
            
            // Remove highlight from original element
            originalValueDiv.classList.remove('rotation-highlight');
            
            // Remove highlight from transformed element after animation
            setTimeout(() => {
                transformedValueDiv.classList.remove('rotation-highlight');
            }, 1000);
            
            // Move to next step
            currentStep++;
            performRotationStep(index + 1);
        }, 1000);
    }
    
    // Start rotation process
    performRotationStep(0);
}

// NEW: Perform Pivot Search with Visualization
function performPivotSearch() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Pivot in Rotated Sorted Array</h5>
        
        <div class="array-group">
            <div class="array-label">Rotated Array</div>
            <div class="original-array-container" id="pivotSearchArray"></div>
        </div>
        
        <div class="pivot-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Binary Search for Pivot (Smallest Element)</p>
            <p class="mb-0" id="pivotExplanation">Starting pivot search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="pivotStepsContainer">
            <h6 class="text-center">Pivot Search Steps</h6>
            <div class="steps-container" id="pivotSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPivot" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(myArray, 'pivotSearchArray');
    
    performBinaryPivotSearch(0, myArray.length - 1);
}

// NEW: Perform Binary Pivot Search with Animation
function performBinaryPivotSearch(left, right) {
    const arrayContainer = document.getElementById('pivotSearchArray');
    const explanation = document.getElementById('pivotExplanation');
    const stepsContainer = document.getElementById('pivotSteps');
    const continueButton = document.getElementById('continueAfterPivot');
    
    // Convert array to numbers for comparison
    const numArray = myArray.map(val => parseFloat(val));
    const isNumeric = !numArray.some(isNaN);
    
    function searchPivot(low, high, stepCount) {
        if (low > high) {
            // Should not happen in a properly rotated sorted array
            explanation.innerHTML = `<strong>Error:</strong> Pivot not found. Array may not be properly rotated.`;
            resetPivotSearchState();
            return;
        }
        
        if (low === high) {
            // Pivot found
            const pivotIndex = low;
            const pivotValue = myArray[pivotIndex];
            
            // Highlight the pivot
            highlightPivotFound(pivotIndex, pivotValue);
            
            explanation.innerHTML = `<strong>Pivot Found!</strong> Smallest element at index ${pivotIndex}: ${pivotValue}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${stepCount}:</strong> 
                    Pivot FOUND! Index [${pivotIndex}] = "${pivotValue}" is the smallest element
                </div>
            `;
            
            _oplog.success(`Found pivot at index ${pivotIndex} with value "${pivotValue}"`);
            
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', returnToOriginalAfterPivot);
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterPivot();
            }, 5000);
            
            return;
        }
        
        const mid = Math.floor((low + high) / 2);
        
        // Update explanation
        explanation.innerHTML = `Searching: low=${low}, high=${high}, mid=${mid}`;
        
        // Highlight current search space
        highlightPivotSearchSpace(low, high, mid);
        
        // Add step to steps container
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${stepCount}:</strong> 
                low=[${low}]="${myArray[low]}", high=[${high}]="${myArray[high]}", mid=[${mid}]="${myArray[mid]}"
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Compare mid element with high element
        setTimeout(() => {
            let comparisonText = '';
            let newLow = low, newHigh = high;
            
            if (isNumeric) {
                if (numArray[mid] > numArray[high]) {
                    comparisonText = `mid(${numArray[mid]}) > high(${numArray[high]}) → pivot in right half`;
                    newLow = mid + 1;
                } else {
                    comparisonText = `mid(${numArray[mid]}) ≤ high(${numArray[high]}) → pivot in left half`;
                    newHigh = mid;
                }
            } else {
                if (myArray[mid] > myArray[high]) {
                    comparisonText = `mid("${myArray[mid]}") > high("${myArray[high]}") → pivot in right half`;
                    newLow = mid + 1;
                } else {
                    comparisonText = `mid("${myArray[mid]}") ≤ high("${myArray[high]}") → pivot in left half`;
                    newHigh = mid;
                }
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Comparison:</strong> ${comparisonText}
                </div>
            `;
            
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Continue search with new bounds
            setTimeout(() => {
                searchPivot(newLow, newHigh, stepCount + 1);
            }, 1500);
            
        }, 1500);
    }
    
    // Start pivot search
    searchPivot(left, right, 1);
}

// NEW: Highlight Pivot Search Space
function highlightPivotSearchSpace(low, high, mid) {
    const arrayContainer = document.getElementById('pivotSearchArray');
    const elements = arrayContainer.querySelectorAll('.array-element');
    
    // Reset all elements
    elements.forEach((el, index) => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('pivot-low', 'pivot-high', 'pivot-mid', 'pivot-found');
        
        if (index >= low && index <= high) {
            if (index === low) {
                valueDiv.classList.add('pivot-low');
            } else if (index === high) {
                valueDiv.classList.add('pivot-high');
            } else if (index === mid) {
                valueDiv.classList.add('pivot-mid');
            }
        }
    });
}

// NEW: Highlight Found Pivot
function highlightPivotFound(index, value) {
    const arrayContainer = document.getElementById('pivotSearchArray');
    const elements = arrayContainer.querySelectorAll('.array-element');
    const valueDiv = elements[index].querySelector('.element-value');
    
    valueDiv.classList.remove('pivot-low', 'pivot-high', 'pivot-mid');
    valueDiv.classList.add('pivot-found');
}

// NEW: Return to Original after Pivot Search
function returnToOriginalAfterPivot() {
    // Reset to original array
    if (originalArrayForPivot.length > 0) {
        myArray = [...originalArrayForPivot];
        originalArrayForPivot = [];
    }
    
    // Remove dual visualization and return to normal view
    removeDualVisualization();
    _render.refresh();
    updateStats();
    
    // Reset state
    isPivotSearchRunning = false;
    findPivotBtn.disabled = false;
    
    _oplog.info('Pivot search completed - returned to original array');
    _notify.success('Returned to original array after pivot search');
}

// NEW: Remove Dual Visualization (helper function)
function removeDualVisualization() {
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
}
// NEW: Search in Rotated Sorted Array Handler
function handleRotatedSearch() {
    if (isRotatedSearchRunning) {
        _notify.warning('A rotated search is already in progress');
        return;
    }
    
    const element = rotatedSearchElement.value.trim();
    if (element === '') {
        _notify.warning('Please enter an element to search');
        rotatedSearchElement.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    isRotatedSearchRunning = true;
    rotatedSearchBtn.disabled = true;
    
    // Store original array
    originalArrayForRotatedSearch = [...myArray];
    
    // Prepare array for rotated search (ensure it's sorted and rotated)
    prepareArrayForRotatedSearch(element);
}

// NEW: Prepare Array for Rotated Search
function prepareArrayForRotatedSearch(target) {
    // Check if array is already sorted
    if (!isArraySorted(myArray)) {
        _notify.warning('Array is not sorted. Auto-sorting and rotating for search...');
        
        // Sort the array
        myArray.sort((a, b) => {
            const numA = parseFloat(a);
            const numB = parseFloat(b);
            if (!isNaN(numA) && !isNaN(numB)) {
                return numA - numB;
            }
            return a.toString().localeCompare(b.toString());
        });
        
        _render.refresh();
        
        // Rotate the array after sorting
        setTimeout(() => {
            rotateArrayForSearch(target);
        }, 1000);
    } else {
        // Array is already sorted, just rotate it
        rotateArrayForSearch(target);
    }
}

// NEW: Rotate Array for Search
function rotateArrayForSearch(target) {
    const rotationPoint = Math.floor(Math.random() * (myArray.length - 1)) + 1;
    
    // Create rotated array
    rotatedArray = [
        ...myArray.slice(rotationPoint),
        ...myArray.slice(0, rotationPoint)
    ];
    
    // Update the displayed array
    myArray = [...rotatedArray];
    _render.refresh();
    
    // Highlight the rotation
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'update');
        });
        
        // Start the rotated search after rotation animation
        setTimeout(() => {
            performRotatedSearch(target, 0, myArray.length - 1);
        }, 1000);
    }, 500);
    
    _oplog.info(`Array rotated at pivot point ${rotationPoint} for rotated search demonstration`);
}

// NEW: Perform Rotated Search with Visualization
function performRotatedSearch(target, left, right) {
    if (left > right) {
        // Element not found
        searchResults.innerHTML = `<p class="text-center mb-0">Element "${target}" not found in the rotated array</p>`;
        _oplog.info(`Rotated search for "${target}" - not found`);
        
        resetRotatedSearchState();
        return;
    }
    
    const mid = Math.floor((left + right) / 2);
    const steps = document.querySelectorAll('#rotatedSearchSteps .algorithm-step');
    
    // Reset all steps
    steps.forEach(step => step.classList.remove('active'));
    
    // Update current step
    steps[0].classList.add('active'); // Step 1: Find mid index
    
    // Highlight current search space
    highlightRotatedSearchSpace(left, right, mid);
    
    // Update search results
    searchResults.innerHTML = `
        <div class="rotated-search-explanation">
            <p class="mb-1"><strong>Searching in Rotated Sorted Array</strong></p>
            <p class="mb-1">Target: "${target}"</p>
            <p class="mb-1">Search space: indices ${left} to ${right}</p>
            <p class="mb-1">Mid index: ${mid}, Value: "${myArray[mid]}"</p>
            <p class="mb-0" id="rotatedSearchDetail">Calculating which half is sorted...</p>
        </div>
    `;
    
    setTimeout(() => {
        if (myArray[mid] === target) {
            // Element found
            steps[1].classList.add('active'); // Step 2: Check if mid equals target
            
            highlightRotatedSearchFound(mid);
            
            searchResults.innerHTML = `
                <div class="rotated-search-explanation">
                    <p class="mb-1"><strong>Element Found!</strong></p>
                    <p class="mb-1">Target: "${target}"</p>
                    <p class="mb-1">Found at index: ${mid}</p>
                    <p class="mb-1">Value: "${myArray[mid]}"</p>
                    <p class="mb-0">Algorithm: Binary Search in Rotated Sorted Array</p>
                </div>
            `;
            
            _oplog.success(`Rotated search found "${target}" at index ${mid}`);
            
            setTimeout(() => {
                resetRotatedSearchState();
            }, 3000);
            
        } else {
            // Continue search
            steps[2].classList.add('active'); // Step 3: Determine which half is sorted
            
            const detailElement = document.getElementById('rotatedSearchDetail');
            
            // Determine which half is sorted
            if (myArray[left] <= myArray[mid]) {
                // Left half is sorted
                detailElement.innerHTML = `Left half [${left}-${mid}] is sorted: [${myArray[left]} ≤ ${myArray[mid]}]`;
                
                setTimeout(() => {
                    steps[3].classList.add('active'); // Step 4: Check if target in sorted half
                    
                    // Check if target is in left sorted half
                    if (myArray[left] <= target && target < myArray[mid]) {
                        detailElement.innerHTML = `Target "${target}" is in left sorted half [${left}-${mid-1}]`;
                        steps[4].classList.add('active'); // Step 5: Adjust boundaries
                        
                        setTimeout(() => {
                            performRotatedSearch(target, left, mid - 1);
                        }, 1500);
                    } else {
                        detailElement.innerHTML = `Target "${target}" is NOT in left sorted half, searching right half [${mid+1}-${right}]`;
                        steps[4].classList.add('active'); // Step 5: Adjust boundaries
                        
                        setTimeout(() => {
                            performRotatedSearch(target, mid + 1, right);
                        }, 1500);
                    }
                }, 1000);
            } else {
                // Right half is sorted
                detailElement.innerHTML = `Right half [${mid}-${right}] is sorted: [${myArray[mid]} ≤ ${myArray[right]}]`;
                
                setTimeout(() => {
                    steps[3].classList.add('active'); // Step 4: Check if target in sorted half
                    
                    // Check if target is in right sorted half
                    if (myArray[mid] < target && target <= myArray[right]) {
                        detailElement.innerHTML = `Target "${target}" is in right sorted half [${mid+1}-${right}]`;
                        steps[4].classList.add('active'); // Step 5: Adjust boundaries
                        
                        setTimeout(() => {
                            performRotatedSearch(target, mid + 1, right);
                        }, 1500);
                    } else {
                        detailElement.innerHTML = `Target "${target}" is NOT in right sorted half, searching left half [${left}-${mid-1}]`;
                        steps[4].classList.add('active'); // Step 5: Adjust boundaries
                        
                        setTimeout(() => {
                            performRotatedSearch(target, left, mid - 1);
                        }, 1500);
                    }
                }, 1000);
            }
            
            steps[5].classList.add('active'); // Step 6: Repeat
        }
    }, 1000);
}

// NEW: Helper function to highlight rotated search space
function highlightRotatedSearchSpace(left, right, mid) {
    const elements = document.querySelectorAll('.array-element');
    
    // Reset all elements
    elements.forEach((el, index) => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove(
            'rotated-search-current', 
            'rotated-search-boundary', 
            'rotated-search-mid',
            'rotated-search-found',
            'rotated-sorted-half'
        );
        
        if (index >= left && index <= right) {
            // In current search space
            if (index === mid) {
                valueDiv.classList.add('rotated-search-mid');
            } else if (index === left || index === right) {
                valueDiv.classList.add('rotated-search-boundary');
            } else {
                valueDiv.classList.add('rotated-search-current');
            }
        }
    });
}

// NEW: Helper function to highlight found element
function highlightRotatedSearchFound(index) {
    const elements = document.querySelectorAll('.array-element');
    const valueDiv = elements[index].querySelector('.element-value');
    valueDiv.classList.remove('rotated-search-mid', 'rotated-search-boundary', 'rotated-search-current');
    valueDiv.classList.add('rotated-search-found');
}

// NEW: Reset rotated search state
function resetRotatedSearchState() {
    isRotatedSearchRunning = false;
    rotatedSearchBtn.disabled = false;
    rotatedSearchElement.value = '';
    
    // Reset to original array
    if (originalArrayForRotatedSearch.length > 0) {
        myArray = [...originalArrayForRotatedSearch];
        originalArrayForRotatedSearch = [];
        _render.refresh();
        updateStats();
    }
    
    // Reset all rotated search highlights
    const elements = document.querySelectorAll('.array-element');
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove(
            'rotated-search-current', 
            'rotated-search-boundary', 
            'rotated-search-mid',
            'rotated-search-found',
            'rotated-sorted-half'
        );
    });
}
// NEW: Show Progression Input Group
function showProgressionInput(type) {
    if (isProgressionOperation) {
        _notify.warning('A progression operation is already in progress');
        return;
    }
    
    // Store original array
    originalArrayBeforeProgression = [...myArray];
    
    // Show appropriate input group
    if (type === 'ap') {
        apInputGroup.style.display = 'block';
        gpInputGroup.style.display = 'none';
        currentProgressionType = 'ap';
    } else {
        apInputGroup.style.display = 'none';
        gpInputGroup.style.display = 'block';
        currentProgressionType = 'gp';
    }
    
    cancelProgressionGroup.style.display = 'block';
    isProgressionOperation = true;
}
// NEW: Create Arithmetic Progression Handler
