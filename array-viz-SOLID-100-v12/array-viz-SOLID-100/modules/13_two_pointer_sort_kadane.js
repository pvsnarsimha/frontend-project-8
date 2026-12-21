// ============================================================
// MODULE: TWO POINTER SORT & KADANE
// TwoPointerSort, KadaneAlgorithm, animations
// Lines in JS block: 11603–12126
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


function handleTwoPointerSort() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isTwoPointerSortRunning) {
        _notify.warning('Two-pointer sort is already in progress');
        return;
    }
    
    // Store original array
    originalArrayForTwoPointerSort = [...myArray];
    
    // Show two-pointer sort visualization
    showTwoPointerSortVisualization();
}

// NEW: Show Two-Pointer Sort Visualization
function showTwoPointerSortVisualization() {
    isTwoPointerSortRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Two-Pointer Sorting Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalTwoPointerArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Two-Pointer Sorting Process</div>
            <div class="transformed-array-container" id="transformedTwoPointerArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Two-Pointer Sorting:</strong> Using left and right pointers to sort the array efficiently</p>
            <p class="mb-0" id="twoPointerSortExplanation">Initializing two-pointer sort...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="twoPointerSortStepsContainer">
            <h6 class="text-center">Two-Pointer Sort Steps</h6>
            <div class="steps-container" id="twoPointerSortSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterTwoPointerSort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForTwoPointerSort, 'originalTwoPointerArray');
    renderArrayInContainer([...originalArrayForTwoPointerSort], 'transformedTwoPointerArray');
    
    performTwoPointerSortAnimation();
}

// NEW: Perform Two-Pointer Sort Animation
function performTwoPointerSortAnimation() {
    const originalContainer = document.getElementById('originalTwoPointerArray');
    const transformedContainer = document.getElementById('transformedTwoPointerArray');
    const explanation = document.getElementById('twoPointerSortExplanation');
    const stepsContainer = document.getElementById('twoPointerSortSteps');
    const continueButton = document.getElementById('continueAfterTwoPointerSort');
    
    let array = [...originalArrayForTwoPointerSort];
    const n = array.length;
    let left = 0;
    let right = n - 1;
    let step = 0;
    let sorted = false;
    
    // Convert to numbers if possible for comparison
    const isNumeric = !array.some(item => isNaN(parseFloat(item)));
    
    function performSortStep() {
        if (left >= right) {
            // Sorting completed
            explanation.innerHTML = `<strong>Two-Pointer Sort Completed!</strong> Array is now sorted.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Array completely sorted using two-pointer approach
                </div>
            `;
            
            // Highlight all elements as sorted
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('two-pointer-sort-sorted');
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterTwoPointerSort();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterTwoPointerSort);
            
            return;
        }
        
        step++;
        explanation.innerHTML = `Step ${step}: Left pointer at ${left}, Right pointer at ${right}`;
        
        // Highlight current pointers
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        const leftElement = transformedElements[left].querySelector('.element-value');
        const rightElement = transformedElements[right].querySelector('.element-value');
        
        leftElement.classList.add('two-pointer-sort-left');
        rightElement.classList.add('two-pointer-sort-right');
        
        // Compare and potentially swap
        let leftVal = isNumeric ? parseFloat(array[left]) : array[left];
        let rightVal = isNumeric ? parseFloat(array[right]) : array[right];
        
        let shouldSwap = false;
        let comparison = '';
        
        if (isNumeric) {
            shouldSwap = leftVal > rightVal;
            comparison = `${leftVal} ${shouldSwap ? '>' : '<='} ${rightVal}`;
        } else {
            shouldSwap = array[left] > array[right];
            comparison = `"${array[left]}" ${shouldSwap ? '>' : '<='} "${array[right]}"`;
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${shouldSwap ? 'active' : ''}">
                <strong>Step ${step}:</strong> Compare [${left}]=${array[left]} and [${right}]=${array[right]} - 
                ${comparison} - ${shouldSwap ? 'SWAPPING' : 'No swap needed'}
            </div>
        `;
        
        setTimeout(() => {
            if (shouldSwap) {
                // Perform swap
                explanation.innerHTML = `Step ${step}: Swapping elements at indices ${left} and ${right}`;
                
                leftElement.classList.remove('two-pointer-sort-left');
                rightElement.classList.remove('two-pointer-sort-right');
                leftElement.classList.add('two-pointer-sort-swap');
                rightElement.classList.add('two-pointer-sort-swap');
                
                // Calculate swap distance for animation
                const rectLeft = transformedElements[left].getBoundingClientRect();
                const rectRight = transformedElements[right].getBoundingClientRect();
                const swapDistance = rectRight.left - rectLeft.left;
                
                leftElement.style.setProperty('--swap-distance', `${swapDistance}px`);
                rightElement.style.setProperty('--swap-distance', `-${swapDistance}px`);
                
                setTimeout(() => {
                    leftElement.classList.add('swap-animation');
                    rightElement.classList.add('swap-animation');
                    
                    setTimeout(() => {
                        // Swap the elements
                        [array[left], array[right]] = [array[right], array[left]];
                        
                        // Update transformed array display
                        renderArrayInContainer(array, 'transformedTwoPointerArray');
                        
                        // Remove highlights
                        leftElement.classList.remove('two-pointer-sort-swap', 'swap-animation');
                        rightElement.classList.remove('two-pointer-sort-swap', 'swap-animation');
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Swap ${step}:</strong> Elements swapped successfully
                            </div>
                        `;
                        
                        // Move pointers
                        left++;
                        right--;
                        
                        // Continue sorting
                        performSortStep();
                    }, 1000);
                }, 500);
            } else {
                // No swap needed
                leftElement.classList.remove('two-pointer-sort-left');
                rightElement.classList.remove('two-pointer-sort-right');
                
                // Move pointers based on values
                if (isNumeric) {
                    if (leftVal <= rightVal) {
                        left++;
                    } else {
                        right--;
                    }
                } else {
                    if (array[left] <= array[right]) {
                        left++;
                    } else {
                        right--;
                    }
                }
                
                performSortStep();
            }
        }, 1500);
    }
    
    // Start two-pointer sort process
    performSortStep();
}

// NEW: Return to Original after Two-Pointer Sort
function returnToOriginalAfterTwoPointerSort() {
    // Reset to original array
    myArray = [...originalArrayForTwoPointerSort];
    originalArrayForTwoPointerSort = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isTwoPointerSortRunning = false;
    
    _oplog.info('Two-pointer sort completed - returned to original array');
    _notify.success('Returned to original array after two-pointer sort');
}
// NEW: Kadane's Algorithm Handler
function handleKadaneAlgorithm() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isKadaneAlgorithmRunning) {
        _notify.warning('Kadane\'s algorithm is already in progress');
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
        _notify.danger('Kadane\'s algorithm requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForKadane = [...myArray];
    
    // Show Kadane's algorithm visualization
    showKadaneAlgorithmVisualization();
}

// NEW: Show Kadane's Algorithm Visualization
function showKadaneAlgorithmVisualization() {
    isKadaneAlgorithmRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Kadane's Algorithm - Maximum Subarray Sum</h5>
        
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
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterKadane" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForKadane, 'originalKadaneArray');
    renderArrayInContainer([...originalArrayForKadane], 'transformedKadaneArray');
    
    performKadaneAlgorithmAnimation();
}

// NEW: Perform Kadane's Algorithm Animation
function performKadaneAlgorithmAnimation() {
    const originalContainer = document.getElementById('originalKadaneArray');
    const transformedContainer = document.getElementById('transformedKadaneArray');
    const explanation = document.getElementById('kadaneExplanation');
    const stepsContainer = document.getElementById('kadaneSteps');
    const maxSubarraySumValue = document.getElementById('maxSubarraySumValue');
    const maxSubarrayIndices = document.getElementById('maxSubarrayIndices');
    const continueButton = document.getElementById('continueAfterKadane');
    
    const arr = originalArrayForKadane.map(val => parseFloat(val));
    let maxEndingHere = arr[0];
    let maxSoFar = arr[0];
    let start = 0;
    let end = 0;
    let tempStart = 0;
    let step = 0;
    let isAnimating = false;
    
    // Helper function to add a step with proper timing
    function addStep(message, isUpdate = false) {
        step++;
        const stepClass = isUpdate ? 'algorithm-step update' : 'algorithm-step';
        stepsContainer.innerHTML += `
            <div class="${stepClass}">
                <strong>${isUpdate ? 'Update' : 'Step ' + step}:</strong> ${message}
            </div>
        `;
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }
    
    // Helper function to animate with promises for better sequencing
    function animateStep(i) {
        return new Promise((resolve) => {
            if (i >= arr.length) {
                // Algorithm completed
                explanation.innerHTML = `<strong>Kadane's Algorithm Completed!</strong> Maximum subarray sum found.`;
                
                addStep(`Final: Maximum subarray sum = ${maxSoFar} from indices ${start} to ${end}`, true);
                
                // Highlight the maximum subarray
                const transformedElements = transformedContainer.querySelectorAll('.array-element');
                let delay = 0;
                for (let j = start; j <= end; j++) {
                    setTimeout(() => {
                        transformedElements[j].querySelector('.element-value').classList.add('kadane-max-subarray');
                    }, delay * 200);
                    delay++;
                }
                
                maxSubarraySumValue.textContent = maxSoFar;
                maxSubarrayIndices.textContent = `${start} to ${end} ([${arr.slice(start, end + 1).join(', ')}])`;
                
                setTimeout(() => {
                    continueButton.style.display = 'block';
                    continueButton.addEventListener('click', returnToOriginalAfterKadane);
                    
                    // Auto-return after 30 seconds
                    setTimeout(() => {
                        if (isKadaneAlgorithmRunning) {
                            returnToOriginalAfterKadane();
                        }
                    }, 30000);
                    
                    resolve();
                }, (end - start + 1) * 200);
                
                return;
            }
            
            // Highlight current element
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements[i].querySelector('.element-value').classList.add('kadane-current');
            
            if (i === 0) {
                // First element
                explanation.innerHTML = `Step ${step + 1}: Initialize with first element = ${arr[i]}`;
                
                addStep(`Initialize maxEndingHere = ${arr[i]}, maxSoFar = ${arr[i]}`);
                
                maxSubarraySumValue.textContent = maxSoFar;
                maxSubarrayIndices.textContent = `${start} to ${end}`;
                
                setTimeout(() => {
                    transformedElements[i].querySelector('.element-value').classList.remove('kadane-current');
                    transformedElements[i].querySelector('.element-value').classList.add('kadane-included');
                    resolve();
                }, 1500);
                
            } else {
                explanation.innerHTML = `Step ${step + 1}: Processing element at index ${i} = ${arr[i]}`;
                
                setTimeout(() => {
                    // Calculate new maxEndingHere
                    const newMaxEndingHere = Math.max(arr[i], maxEndingHere + arr[i]);
                    const decision = newMaxEndingHere === arr[i] ? 'start new subarray' : 'extend current subarray';
                    
                    addStep(`maxEndingHere = max(${arr[i]}, ${maxEndingHere} + ${arr[i]}) = ${newMaxEndingHere} (${decision})`);
                    
                    setTimeout(() => {
                        if (newMaxEndingHere === arr[i]) {
                            // Start new subarray
                            tempStart = i;
                            explanation.innerHTML = `Step ${step}: Starting new subarray at index ${i}`;
                            
                            // Clear previous inclusions
                            for (let j = 0; j < transformedElements.length; j++) {
                                transformedElements[j].querySelector('.element-value').classList.remove('kadane-included');
                            }
                            
                        } else {
                            // Extend current subarray
                            explanation.innerHTML = `Step ${step}: Extending current subarray to include index ${i}`;
                        }
                        
                        maxEndingHere = newMaxEndingHere;
                        
                        // Highlight elements in current subarray
                        for (let j = tempStart; j <= i; j++) {
                            transformedElements[j].querySelector('.element-value').classList.add('kadane-included');
                        }
                        
                        // Update maxSoFar if needed
                        if (maxEndingHere > maxSoFar) {
                            maxSoFar = maxEndingHere;
                            start = tempStart;
                            end = i;
                            
                            addStep(`New maximum found! maxSoFar = ${maxSoFar} (indices ${start}-${end})`, true);
                            
                            explanation.innerHTML = `Step ${step}: New maximum subarray sum found = ${maxSoFar}`;
                            
                            // Clear previous max subarray highlights
                            const allElements = transformedContainer.querySelectorAll('.array-element');
                            for (let j = 0; j < allElements.length; j++) {
                                allElements[j].querySelector('.element-value').classList.remove('kadane-max-subarray');
                            }
                            
                            // Highlight the new maximum subarray
                            for (let j = start; j <= end; j++) {
                                transformedElements[j].querySelector('.element-value').classList.add('kadane-max-subarray');
                            }
                        }
                        
                        maxSubarraySumValue.textContent = maxSoFar;
                        maxSubarrayIndices.textContent = `${start} to ${end}`;
                        
                        // Remove current highlight
                        transformedElements[i].querySelector('.element-value').classList.remove('kadane-current');
                        
                        setTimeout(() => {
                            resolve();
                        }, 1500);
                        
                    }, 1000);
                    
                }, 1000);
            }
        });
    }
    
    // Main animation sequence using async/await for proper sequencing
    async function runKadaneAnimation() {
        for (let i = 0; i <= arr.length; i++) {
            await animateStep(i);
        }
    }
    
    // Start Kadane's algorithm
    runKadaneAnimation();
}

// NEW: Return to Original after Kadane's Algorithm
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
    
    _oplog.info('Kadane\'s algorithm completed - returned to original array');
    _notify.success('Returned to original array after Kadane\'s algorithm');
}
// NEW: Move Zeros Handler
