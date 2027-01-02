// ============================================================
// MODULE: MAX RECTANGLE / MEDIAN / CALENDAR
// MaxRectangle, FindMedianStream, SlidingWindowMedian, Calendar
// Lines in JS block: 87478–90739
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


function handleMaxRectangle() {
    const k = parseInt(maxRectangleSum.value);
    
    if (isNaN(k)) {
        _notify.danger('Please enter a valid target sum K');
        maxRectangleSum.focus();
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
        _notify.danger('This algorithm requires all array elements to be numbers');
        return;
    }
    
    if (isMaxRectangleRunning) {
        _notify.warning('Max rectangle operation is already in progress');
        return;
    }
    
    isMaxRectangleRunning = true;
    
    // Store original array
    originalArrayForMaxRectangle = [...myArray];
    
    // Perform max rectangle visualization
    performMaxRectangleVisualization(k);
}

// NEW: Perform Max Rectangle Visualization
function performMaxRectangleVisualization(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Maximum Subarray Sum No Larger Than ${k}</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalMaxRectangleArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Algorithm Process Visualization</div>
            <div class="transformed-array-container" id="transformedMaxRectangleArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find maximum subarray sum no larger than ${k}</p>
            <p class="mb-0" id="maxRectangleExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="maxRectangleStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="maxRectangleSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Sum Found</div>
            <div class="stats-value" id="maxRectangleSumValue">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Subarray Indices</div>
            <div class="stats-value" id="maxRectangleIndices">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Subarray Elements</div>
            <div class="stats-value" id="maxRectangleElements">-</div>
        </div>
        
        <div class="prefix-sum-table-container mt-3" style="display: none;">
            <h6 class="text-center">Prefix Sums Tracking</h6>
            <div class="table-container">
                <table class="table table-dark frequency-table" id="prefixSumTable">
                    <thead>
                        <tr>
                            <th>Index</th>
                            <th>Prefix Sum</th>
                            <th>Sorted Prefixes</th>
                        </tr>
                    </thead>
                    <tbody id="prefixSumTableBody"></tbody>
                </table>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMaxRectangle" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForMaxRectangle, 'originalMaxRectangleArray');
    renderArrayInContainer([...originalArrayForMaxRectangle], 'transformedMaxRectangleArray');
    
    executeMaxRectangleAlgorithm(k);
}

// NEW: Execute Max Rectangle Algorithm with Animation
function executeMaxRectangleAlgorithm(k) {
    const originalContainer = document.getElementById('originalMaxRectangleArray');
    const transformedContainer = document.getElementById('transformedMaxRectangleArray');
    const explanation = document.getElementById('maxRectangleExplanation');
    const stepsContainer = document.getElementById('maxRectangleSteps');
    const maxRectangleSumValue = document.getElementById('maxRectangleSumValue');
    const maxRectangleIndices = document.getElementById('maxRectangleIndices');
    const maxRectangleElements = document.getElementById('maxRectangleElements');
    const prefixSumTableContainer = document.querySelector('.prefix-sum-table-container');
    const prefixSumTableBody = document.getElementById('prefixSumTableBody');
    const continueButton = document.getElementById('continueAfterMaxRectangle');
    
    const arr = originalArrayForMaxRectangle.map(val => parseFloat(val));
    let prefixSum = 0;
    let maxSum = -Infinity;
    let sortedPrefixes = [0];
    let maxStart = 0;
    let maxEnd = 0;
    let currentStart = 0;
    let step = 0;
    
    // Show prefix sum table
    prefixSumTableContainer.style.display = 'block';
    updatePrefixSumTable(prefixSumTableBody, -1, 0, sortedPrefixes);
    
    function updatePrefixSumTable(tableBody, index, currentPrefix, sortedPrefixes) {
        tableBody.innerHTML = '';
        
        if (index === -1) {
            // Initial state
            tableBody.innerHTML = `
                <tr>
                    <td>-</td>
                    <td>-</td>
                    <td>[0]</td>
                </tr>
            `;
        } else {
            tableBody.innerHTML = `
                <tr>
                    <td>${index}</td>
                    <td>${currentPrefix}</td>
                    <td>[${sortedPrefixes.join(', ')}]</td>
                </tr>
            `;
        }
    }
    
    function performAlgorithmStep(i) {
        if (i >= arr.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Maximum subarray sum no larger than ${k} found.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Maximum sum = ${maxSum} from indices ${maxStart} to ${maxEnd}
                </div>
            `;
            
            // Highlight the maximum subarray
            const originalElements = originalContainer.querySelectorAll('.array-element');
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            
            for (let j = maxStart; j <= maxEnd; j++) {
                setTimeout(() => {
                    originalElements[j].querySelector('.element-value').classList.add('kadane-max-subarray');
                    transformedElements[j].querySelector('.element-value').classList.add('kadane-max-subarray');
                }, (j - maxStart) * 200);
            }
            
            maxRectangleSumValue.textContent = maxSum;
            maxRectangleIndices.textContent = `${maxStart} to ${maxEnd}`;
            maxRectangleElements.textContent = `[${arr.slice(maxStart, maxEnd + 1).join(', ')}]`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterMaxRectangle();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterMaxRectangle);
            
            return;
        }
        
        step++;
        
        // Highlight current element being processed
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        originalElements[i].querySelector('.element-value').classList.add('kadane-current');
        transformedElements[i].querySelector('.element-value').classList.add('kadane-current');
        
        // Step 1: Update prefix sum
        explanation.innerHTML = `Step ${step}: Processing element [${i}] = ${arr[i]}`;
        
        setTimeout(() => {
            // Add current number to running prefix sum
            prefixSum += arr[i];
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}.1:</strong> Prefix sum updated: ${prefixSum - arr[i]} + ${arr[i]} = ${prefixSum}
                </div>
            `;
            
            // Update prefix sum table
            updatePrefixSumTable(prefixSumTableBody, i, prefixSum, sortedPrefixes);
            
            // Step 2: Calculate target
            const target = prefixSum - k;
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}.2:</strong> Need old_prefix ≥ ${prefixSum} - ${k} = ${target}
                </div>
            `;
            
            // Step 3: Find smallest old_prefix ≥ target using binary search
            setTimeout(() => {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}.3:</strong> Searching in sorted_prefixes [${sortedPrefixes.join(', ')}] for value ≥ ${target}
                    </div>
                `;
                
                // Simulate binary search in sorted_prefixes
                performBinarySearchInPrefixes(i, target, prefixSum);
            }, 1000);
        }, 1000);
        
        function performBinarySearchInPrefixes(i, target, currentPrefix) {
            // Find index using binary search
            let left = 0;
            let right = sortedPrefixes.length - 1;
            let idx = sortedPrefixes.length; // Default to length if not found
            
            // Animate binary search
            function animateBinarySearchStep() {
                if (left > right) {
                    // Binary search completed
                    processSearchResult(idx, i, target, currentPrefix);
                    return;
                }
                
                const mid = Math.floor((left + right) / 2);
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}.3.${mid}:</strong> Checking sorted_prefixes[${mid}] = ${sortedPrefixes[mid]} ≥ ${target}?
                    </div>
                `;
                
                if (sortedPrefixes[mid] >= target) {
                    idx = mid;
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
                
                setTimeout(animateBinarySearchStep, 500);
            }
            
            animateBinarySearchStep();
        }
        
        function processSearchResult(idx, i, target, currentPrefix) {
            setTimeout(() => {
                if (idx < sortedPrefixes.length) {
                    const old_prefix = sortedPrefixes[idx];
                    const current_sum = currentPrefix - old_prefix;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}.4:</strong> Found old_prefix = ${old_prefix} at index ${idx}
                        </div>
                        <div class="algorithm-step">
                            <strong>Step ${step}.5:</strong> Subarray sum = ${currentPrefix} - ${old_prefix} = ${current_sum}
                        </div>
                    `;
                    
                    // Highlight the potential subarray
                    if (current_sum > maxSum) {
                        maxSum = current_sum;
                        
                        // Find start index for this subarray
                        // This is simplified - in real algorithm we'd track the index of each prefix
                        let tempStart = 0;
                        for (let j = 0; j <= i; j++) {
                            let tempSum = 0;
                            for (let m = j; m <= i; m++) {
                                tempSum += arr[m];
                            }
                            if (Math.abs(tempSum - current_sum) < 0.001) {
                                tempStart = j;
                                break;
                            }
                        }
                        
                        maxStart = tempStart;
                        maxEnd = i;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Step ${step}.6:</strong> New maximum found! Updated max_sum = ${maxSum} (indices ${maxStart}-${maxEnd})
                            </div>
                        `;
                        
                        // Highlight the new maximum subarray briefly
                        const transformedElements = transformedContainer.querySelectorAll('.array-element');
                        for (let j = maxStart; j <= maxEnd; j++) {
                            transformedElements[j].querySelector('.element-value').classList.add('kadane-included');
                        }
                        
                        setTimeout(() => {
                            for (let j = maxStart; j <= maxEnd; j++) {
                                transformedElements[j].querySelector('.element-value').classList.remove('kadane-included');
                            }
                        }, 1500);
                    }
                } else {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}.4:</strong> No suitable old_prefix found in sorted_prefixes
                        </div>
                    `;
                }
                
                // Step 7: Insert current prefix into sorted_prefixes
                setTimeout(() => {
                    // Insert in sorted order (simulating bisect.insort)
                    let insertIdx = sortedPrefixes.length;
                    for (let j = 0; j < sortedPrefixes.length; j++) {
                        if (currentPrefix <= sortedPrefixes[j]) {
                            insertIdx = j;
                            break;
                        }
                    }
                    
                    sortedPrefixes.splice(insertIdx, 0, currentPrefix);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}.7:</strong> Added ${currentPrefix} to sorted_prefixes: [${sortedPrefixes.join(', ')}]
                        </div>
                    `;
                    
                    // Update prefix sum table
                    updatePrefixSumTable(prefixSumTableBody, i, currentPrefix, sortedPrefixes);
                    
                    // Remove current element highlight
                    const originalElements = originalContainer.querySelectorAll('.array-element');
                    const transformedElements = transformedContainer.querySelectorAll('.array-element');
                    
                    originalElements[i].querySelector('.element-value').classList.remove('kadane-current');
                    transformedElements[i].querySelector('.element-value').classList.remove('kadane-current');
                    
                    // Update statistics
                    maxRectangleSumValue.textContent = maxSum === -Infinity ? '-' : maxSum;
                    if (maxSum !== -Infinity) {
                        maxRectangleIndices.textContent = `${maxStart} to ${maxEnd}`;
                        maxRectangleElements.textContent = `[${arr.slice(maxStart, maxEnd + 1).join(', ')}]`;
                    }
                    
                    // Move to next element
                    performAlgorithmStep(i + 1);
                }, 1000);
            }, 500);
        }
    }
    
    // Start algorithm
    performAlgorithmStep(0);
}

// NEW: Return to Original after Max Rectangle
function returnToOriginalAfterMaxRectangle() {
    // Reset to original array
    myArray = [...originalArrayForMaxRectangle];
    originalArrayForMaxRectangle = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMaxRectangleRunning = false;
    
    // Clear input
    maxRectangleSum.value = '';
    
    _oplog.info('Max rectangle operation completed - returned to original array');
    _notify.success('Returned to original array after max rectangle operation');
}
// NEW: Find Median from Data Stream Handler
function handleFindMedianStream() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isMedianOperationRunning) {
        _notify.warning('A median operation is already in progress');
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
        _notify.danger('Median operations require all array elements to be numbers');
        return;
    }
    
    isMedianOperationRunning = true;
    originalArrayForMedian = [...myArray];
    
    // Show median stream visualization
    showMedianStreamVisualization();
}

// NEW: Sliding Window Median Click Handler
function handleSlidingWindowMedianClick() {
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
        _notify.danger('Median operations require all array elements to be numbers');
        return;
    }
    
    // Show input for window size
    slidingWindowInputGroup.style.display = 'flex';
    slidingWindowK.focus();
    slidingWindowK.placeholder = `Enter k (1 to ${myArray.length})`;
    slidingWindowK.max = myArray.length;
}

// NEW: Confirm Sliding Window Handler
function handleConfirmSlidingWindow() {
    const k = parseInt(slidingWindowK.value);
    
    if (isNaN(k) || k < 1 || k > myArray.length) {
        _notify.danger(`Please enter a valid window size between 1 and ${myArray.length}`);
        slidingWindowK.focus();
        return;
    }
    
    if (isSlidingWindowMedianRunning) {
        _notify.warning('A sliding window median operation is already in progress');
        return;
    }
    
    kValue = k;
    isSlidingWindowMedianRunning = true;
    originalArrayForMedian = [...myArray];
    
    // Hide input group
    slidingWindowInputGroup.style.display = 'none';
    slidingWindowK.value = '';
    
    // Show sliding window median visualization
    showSlidingWindowMedianVisualization(k);
}

// NEW: Cancel Sliding Window Handler
function handleCancelSlidingWindow() {
    slidingWindowInputGroup.style.display = 'none';
    slidingWindowK.value = '';
}

// NEW: Show Median Stream Visualization
function showMedianStreamVisualization() {
    const visualizationContainer = document.createElement('div');
    visualizationContainer.className = 'median-visualization-container';
    visualizationContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Median from Data Stream</h5>
        
        <div class="array-group">
            <div class="array-label">Data Stream (Array Elements)</div>
            <div class="original-array-container" id="medianStreamArray"></div>
        </div>
        
        <div class="heaps-container">
            <div class="heap-box">
                <div class="heap-title">Max Heap (Left/Smaller Half)</div>
                <div class="heap-elements" id="maxHeapElements"></div>
            </div>
            
            <div class="heap-box">
                <div class="heap-title">Min Heap (Right/Larger Half)</div>
                <div class="heap-elements" id="minHeapElements"></div>
            </div>
        </div>
        
        <div class="median-value-display" id="currentMedianValue">
            Current Median: Calculating...
        </div>
        
        <div class="step-explanation">
            <div class="step-title" id="stepTitle">Algorithm Initialization</div>
            <div class="step-details" id="stepDetails">Using two-heaps approach to maintain median in O(log n) time</div>
        </div>
        
        <div class="algorithm-steps mt-3" id="medianStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="medianSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMedian" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(visualizationContainer);
    
    renderArrayInContainer(originalArrayForMedian, 'medianStreamArray');
    
    // Start median stream algorithm animation
    performMedianStreamAnimation();
}

// NEW: Perform Median Stream Animation
function performMedianStreamAnimation() {
    const streamArrayContainer = document.getElementById('medianStreamArray');
    const maxHeapContainer = document.getElementById('maxHeapElements');
    const minHeapContainer = document.getElementById('minHeapElements');
    const medianValue = document.getElementById('currentMedianValue');
    const stepTitle = document.getElementById('stepTitle');
    const stepDetails = document.getElementById('stepDetails');
    const stepsContainer = document.getElementById('medianSteps');
    const continueButton = document.getElementById('continueAfterMedian');
    
    const data = originalArrayForMedian.map(val => parseFloat(val));
    let maxHeap = [];  // Stores smaller half (as negatives for max heap)
    let minHeap = [];  // Stores larger half
    let currentStep = 0;
    let currentIndex = 0;
    
    function addNumberToHeaps(num, index) {
        currentStep++;
        
        // Step 1: Highlight current number being processed
        stepTitle.textContent = `Step ${currentStep}: Processing Element ${num}`;
        stepDetails.textContent = `Adding ${num} to the appropriate heap while maintaining balance`;
        
        const streamElements = streamArrayContainer.querySelectorAll('.array-element');
        streamElements[index].querySelector('.element-value').classList.add('median-element');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentStep}:</strong> Processing element ${num} (index ${index})
            </div>
        `;
        
        setTimeout(() => {
            // Step 2: Add to max heap first (smaller half)
            stepTitle.textContent = `Step ${currentStep}.1: Push to Max Heap`;
            stepDetails.textContent = `Always push to max heap first: maxHeap.push(${num})`;
            
            maxHeap.push(-num);
            maxHeap.sort((a, b) => a - b); // Simulate heap behavior for visualization
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${currentStep}.1:</strong> Pushed ${num} to max_heap (as -${num})
                </div>
            `;
            
            updateHeapVisualization();
            
            setTimeout(() => {
                // Step 3: Ensure maxHeap's largest <= minHeap's smallest
                if (maxHeap.length > 0 && minHeap.length > 0 && -maxHeap[0] > minHeap[0]) {
                    stepTitle.textContent = `Step ${currentStep}.2: Balance Heaps`;
                    stepDetails.textContent = `maxHeap[0] (${-maxHeap[0]}) > minHeap[0] (${minHeap[0]}), moving -${-maxHeap[0]} to minHeap`;
                    
                    const movedValue = -maxHeap.shift();
                    minHeap.push(movedValue);
                    minHeap.sort((a, b) => a - b);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${currentStep}.2:</strong> Moved ${movedValue} from max_heap to min_heap
                        </div>
                    `;
                    
                    updateHeapVisualization();
                    
                    setTimeout(() => {
                        checkAndBalanceHeaps();
                    }, 1500);
                } else {
                    checkAndBalanceHeaps();
                }
            }, 1500);
        }, 1500);
        
        function checkAndBalanceHeaps() {
            // Step 4: Balance sizes
            if (maxHeap.length > minHeap.length + 1) {
                stepTitle.textContent = `Step ${currentStep}.3: Rebalance Size`;
                stepDetails.textContent = `max_heap size (${maxHeap.length}) > min_heap size (${minHeap.length}) + 1, moving element`;
                
                const movedValue = -maxHeap.shift();
                minHeap.push(movedValue);
                minHeap.sort((a, b) => a - b);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${currentStep}.3:</strong> Rebalanced: Moved ${movedValue} from max_heap to min_heap
                    </div>
                `;
                
                updateHeapVisualization();
                
                setTimeout(() => {
                    calculateMedian();
                }, 1500);
            } else if (minHeap.length > maxHeap.length) {
                stepTitle.textContent = `Step ${currentStep}.3: Rebalance Size`;
                stepDetails.textContent = `min_heap size (${minHeap.length}) > max_heap size (${maxHeap.length}), moving element`;
                
                const movedValue = minHeap.shift();
                maxHeap.push(-movedValue);
                maxHeap.sort((a, b) => a - b);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${currentStep}.3:</strong> Rebalanced: Moved ${movedValue} from min_heap to max_heap
                    </div>
                `;
                
                updateHeapVisualization();
                
                setTimeout(() => {
                    calculateMedian();
                }, 1500);
            } else {
                calculateMedian();
            }
        }
        
        function calculateMedian() {
            // Step 5: Calculate and display median
            let median;
            if (maxHeap.length > minHeap.length) {
                median = -maxHeap[0];
                stepTitle.textContent = `Step ${currentStep}.4: Calculate Median`;
                stepDetails.textContent = `max_heap size > min_heap size, median = max_heap[0] = ${median}`;
            } else {
                median = (-maxHeap[0] + minHeap[0]) / 2;
                stepTitle.textContent = `Step ${currentStep}.4: Calculate Median`;
                stepDetails.textContent = `Equal heap sizes, median = (max_heap[0] + min_heap[0]) / 2 = (${-maxHeap[0]} + ${minHeap[0]}) / 2 = ${median}`;
            }
            
            medianValue.innerHTML = `Current Median: <strong>${median.toFixed(2)}</strong>`;
            medianValue.classList.add('pulse');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${currentStep}.4:</strong> Median after processing ${num}: ${median.toFixed(2)}
                </div>
            `;
            
            setTimeout(() => {
                medianValue.classList.remove('pulse');
                
                // Move to next number or complete
                if (currentIndex < data.length - 1) {
                    currentIndex++;
                    addNumberToHeaps(data[currentIndex], currentIndex);
                } else {
                    completeMedianStream();
                }
            }, 2000);
        }
    }
    
    function updateHeapVisualization() {
        // Update max heap visualization
        maxHeapContainer.innerHTML = '';
        maxHeap.forEach((val, idx) => {
            const elementDiv = document.createElement('div');
            elementDiv.className = 'element-value max-heap-element';
            elementDiv.textContent = `${-val}`;
            if (idx === 0) {
                elementDiv.classList.add('pulse');
            }
            maxHeapContainer.appendChild(elementDiv);
        });
        
        // Update min heap visualization
        minHeapContainer.innerHTML = '';
        minHeap.forEach((val, idx) => {
            const elementDiv = document.createElement('div');
            elementDiv.className = 'element-value min-heap-element';
            elementDiv.textContent = `${val}`;
            if (idx === 0) {
                elementDiv.classList.add('pulse');
            }
            minHeapContainer.appendChild(elementDiv);
        });
    }
    
    function completeMedianStream() {
        stepTitle.textContent = 'Algorithm Completed!';
        stepDetails.textContent = `Final median of the entire data stream: ${calculateFinalMedian()}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final Result:</strong> Median of all ${data.length} elements = ${calculateFinalMedian()}
            </div>
        `;
        
        medianValue.innerHTML = `Final Median: <strong>${calculateFinalMedian()}</strong>`;
        medianValue.classList.add('bounce');
        
        continueButton.style.display = 'block';
        
        // Auto-return after 20 seconds
        setTimeout(() => {
            returnToOriginalAfterMedian();
        }, 20000);
        
        continueButton.addEventListener('click', returnToOriginalAfterMedian);
    }
    
    function calculateFinalMedian() {
        if (maxHeap.length > minHeap.length) {
            return -maxHeap[0];
        } else {
            return ((-maxHeap[0] + minHeap[0]) / 2).toFixed(2);
        }
    }
    
    // Start the animation
    addNumberToHeaps(data[0], 0);
}

// NEW: Show Sliding Window Median Visualization
function showSlidingWindowMedianVisualization(k) {
    const visualizationContainer = document.createElement('div');
    visualizationContainer.className = 'median-visualization-container';
    visualizationContainer.innerHTML = `
        <h5 class="text-center mb-3">Sliding Window Median (k = ${k})</h5>
        
        <div class="window-container">
            <div class="array-label">Array with Sliding Window</div>
            <div class="original-array-container" id="slidingWindowArray"></div>
            <div class="window-indicator" id="windowIndicator">Window: [0 - ${k-1}]</div>
        </div>
        
        <div class="window-slider">
            <i class="fas fa-chevron-left"></i>
            <div class="array-label">Sliding Window</div>
            <i class="fas fa-chevron-right"></i>
        </div>
        
        <div class="heaps-container">
            <div class="heap-box">
                <div class="heap-title">Max Heap (Left/Smaller Half)</div>
                <div class="heap-elements" id="swMaxHeapElements"></div>
                <div class="heap-title mt-2">Invalid Elements</div>
                <div class="heap-elements" id="swMaxInvalidElements"></div>
            </div>
            
            <div class="heap-box">
                <div class="heap-title">Min Heap (Right/Larger Half)</div>
                <div class="heap-elements" id="swMinHeapElements"></div>
                <div class="heap-title mt-2">Invalid Elements</div>
                <div class="heap-elements" id="swMinInvalidElements"></div>
            </div>
        </div>
        
        <div class="median-value-display" id="swCurrentMedianValue">
            Window Median: Calculating...
        </div>
        
        <div class="step-explanation">
            <div class="step-title" id="swStepTitle">Initializing First Window</div>
            <div class="step-details" id="swStepDetails">Using two-heaps with lazy deletion for sliding window</div>
        </div>
        
        <div class="algorithm-steps mt-3" id="swStepsContainer">
            <h6 class="text-center">Sliding Window Steps</h6>
            <div class="steps-container" id="swSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSWMedian" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(visualizationContainer);
    
    renderArrayInContainer(originalArrayForMedian, 'slidingWindowArray');
    
    // Start sliding window median algorithm animation
    performSlidingWindowMedianAnimation(k);
}

// NEW: Perform Sliding Window Median Animation
function performSlidingWindowMedianAnimation(k) {
    const windowArrayContainer = document.getElementById('slidingWindowArray');
    const windowIndicator = document.getElementById('windowIndicator');
    const maxHeapContainer = document.getElementById('swMaxHeapElements');
    const minHeapContainer = document.getElementById('swMinHeapElements');
    const maxInvalidContainer = document.getElementById('swMaxInvalidElements');
    const minInvalidContainer = document.getElementById('swMinInvalidElements');
    const medianValue = document.getElementById('swCurrentMedianValue');
    const stepTitle = document.getElementById('swStepTitle');
    const stepDetails = document.getElementById('swStepDetails');
    const stepsContainer = document.getElementById('swSteps');
    const continueButton = document.getElementById('continueAfterSWMedian');
    
    const data = originalArrayForMedian.map(val => parseFloat(val));
    let maxHeap = [];      // Stores smaller half (as negatives)
    let minHeap = [];      // Stores larger half
    let toRemove = new Map();  // Track elements to remove lazily
    let maxHeapSize = 0;   // Actual size excluding invalid
    let minHeapSize = 0;   // Actual size excluding invalid
    let currentWindow = 0; // Current window start index
    let step = 0;
    let medians = [];
    
    function initializeFirstWindow() {
        stepTitle.textContent = 'Step 1: Initialize First Window';
        stepDetails.textContent = `Adding first ${k} elements to the heaps`;
        
        // Highlight the first window
        const windowElements = windowArrayContainer.querySelectorAll('.array-element');
        for (let i = 0; i < k; i++) {
            windowElements[i].querySelector('.element-value').classList.add('window-boundary');
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 1:</strong> Initializing first window [0 - ${k-1}]
            </div>
        `;
        
        // Add elements one by one with animation
        let elementIndex = 0;
        
        function addNextElement() {
            if (elementIndex >= k) {
                // All elements added, calculate first median
                setTimeout(() => {
                    rebalanceHeaps();
                    calculateWindowMedian(0);
                }, 1000);
                return;
            }
            
            const num = data[elementIndex];
            stepTitle.textContent = `Step 1.${elementIndex + 1}: Add ${num} to Heaps`;
            stepDetails.textContent = `Adding element ${num} at index ${elementIndex} to appropriate heap`;
            
            // Highlight current element
            const windowElements = windowArrayContainer.querySelectorAll('.array-element');
            windowElements[elementIndex].querySelector('.element-value').classList.add('median-element');
            
            setTimeout(() => {
                // Add to appropriate heap
                if (maxHeap.length === 0 || num <= -maxHeap[0]) {
                    maxHeap.push(-num);
                    maxHeap.sort((a, b) => a - b);
                    maxHeapSize++;
                    stepDetails.textContent = `${num} ≤ maxHeap[0], added to max_heap`;
                } else {
                    minHeap.push(num);
                    minHeap.sort((a, b) => a - b);
                    minHeapSize++;
                    stepDetails.textContent = `${num} > maxHeap[0], added to min_heap`;
                }
                
                updateSlidingWindowVisualization();
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step 1.${elementIndex + 1}:</strong> Added ${num} to ${num <= (maxHeap.length > 0 ? -maxHeap[0] : Infinity) ? 'max_heap' : 'min_heap'}
                    </div>
                `;
                
                elementIndex++;
                setTimeout(addNextElement, 1500);
            }, 1500);
        }
        
        addNextElement();
    }
    
    function rebalanceHeaps() {
        // Clean invalid elements from tops
        cleanTop(maxHeap, -1, 'max');
        cleanTop(minHeap, 1, 'min');
        
        // Balance sizes
        while (maxHeapSize > minHeapSize + 1) {
            const movedValue = -maxHeap.shift();
            minHeap.push(movedValue);
            minHeap.sort((a, b) => a - b);
            maxHeapSize--;
            minHeapSize++;
        }
        
        while (maxHeapSize < minHeapSize) {
            const movedValue = minHeap.shift();
            maxHeap.push(-movedValue);
            maxHeap.sort((a, b) => a - b);
            minHeapSize--;
            maxHeapSize++;
        }
        
        updateSlidingWindowVisualization();
    }
    
    function cleanTop(heap, factor, heapType) {
        while (heap.length > 0) {
            const num = heap[0] * factor;
            if (toRemove.has(num) && toRemove.get(num) > 0) {
                const removed = heap.shift() * factor;
                toRemove.set(removed, toRemove.get(removed) - 1);
                if (toRemove.get(removed) === 0) {
                    toRemove.delete(removed);
                }
            } else {
                break;
            }
        }
    }
    
    function calculateWindowMedian(windowStart) {
        step++;
        stepTitle.textContent = `Step ${step + 1}: Calculate Median for Window [${windowStart} - ${windowStart + k - 1}]`;
        
        // Clean tops before calculating median
        cleanTop(maxHeap, -1, 'max');
        cleanTop(minHeap, 1, 'min');
        
        let median;
        if (maxHeapSize > minHeapSize) {
            median = -maxHeap[0];
            stepDetails.textContent = `max_heap size > min_heap size, median = max_heap[0] = ${median}`;
        } else {
            median = (-maxHeap[0] + minHeap[0]) / 2;
            stepDetails.textContent = `Equal heap sizes, median = (max_heap[0] + minHeap[0]) / 2 = (${-maxHeap[0]} + ${minHeap[0]}) / 2 = ${median.toFixed(2)}`;
        }
        
        medians.push(median);
        
        medianValue.innerHTML = `Window [${windowStart}-${windowStart + k - 1}] Median: <strong>${typeof median === 'number' ? median.toFixed(2) : median}</strong>`;
        medianValue.classList.add('pulse');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step + 1}:</strong> Median for window [${windowStart}-${windowStart + k - 1}] = ${typeof median === 'number' ? median.toFixed(2) : median}
            </div>
        `;
        
        // Highlight median element(s) in array
        const windowElements = windowArrayContainer.querySelectorAll('.array-element');
        if (maxHeapSize > minHeapSize) {
            // Single median element
            for (let i = windowStart; i < windowStart + k; i++) {
                if (Math.abs(data[i] - median) < 0.0001) {
                    windowElements[i].querySelector('.element-value').classList.add('current-median');
                    break;
                }
            }
        }
        
        setTimeout(() => {
            medianValue.classList.remove('pulse');
            
            // Remove current window highlights
            for (let i = windowStart; i < windowStart + k; i++) {
                windowElements[i].querySelector('.element-value').classList.remove('current-median', 'window-boundary');
            }
            
            // Slide window or complete
            if (windowStart + k < data.length) {
                slideWindow(windowStart + 1);
            } else {
                completeSlidingWindowMedian();
            }
        }, 2000);
    }
    
    function slideWindow(newStart) {
        const oldElement = data[newStart - 1];
        const newElement = data[newStart + k - 1];
        
        step++;
        stepTitle.textContent = `Step ${step + 1}: Slide Window`;
        stepDetails.textContent = `Remove ${oldElement} (index ${newStart - 1}), Add ${newElement} (index ${newStart + k - 1})`;
        
        // Highlight elements being removed and added
        const windowElements = windowArrayContainer.querySelectorAll('.array-element');
        windowElements[newStart - 1].querySelector('.element-value').classList.add('invalid-element');
        windowElements[newStart + k - 1].querySelector('.element-value').classList.add('median-element');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step + 1}:</strong> Sliding window: Remove ${oldElement}, Add ${newElement}
            </div>
        `;
        
        setTimeout(() => {
            // Remove old element (lazy deletion)
            toRemove.set(oldElement, (toRemove.get(oldElement) || 0) + 1);
            if (oldElement <= -maxHeap[0]) {
                maxHeapSize--;
            } else {
                minHeapSize--;
            }
            
            // Add new element
            if (maxHeap.length === 0 || newElement <= -maxHeap[0]) {
                maxHeap.push(-newElement);
                maxHeap.sort((a, b) => a - b);
                maxHeapSize++;
            } else {
                minHeap.push(newElement);
                minHeap.sort((a, b) => a - b);
                minHeapSize++;
            }
            
            // Update window indicator
            windowIndicator.textContent = `Window: [${newStart} - ${newStart + k - 1}]`;
            
            // Highlight new window
            for (let i = newStart; i < newStart + k; i++) {
                windowElements[i].querySelector('.element-value').classList.add('window-boundary');
            }
            
            updateSlidingWindowVisualization();
            
            setTimeout(() => {
                rebalanceHeaps();
                calculateWindowMedian(newStart);
            }, 1500);
        }, 1500);
    }
    
    function updateSlidingWindowVisualization() {
        // Update max heap
        maxHeapContainer.innerHTML = '';
        maxHeap.forEach((val, idx) => {
            const elementDiv = document.createElement('div');
            const num = -val;
            elementDiv.className = 'element-value max-heap-element';
            elementDiv.textContent = `${num}`;
            if (toRemove.has(num) && toRemove.get(num) > 0) {
                elementDiv.classList.add('invalid-element');
            }
            if (idx === 0) {
                elementDiv.classList.add('pulse');
            }
            maxHeapContainer.appendChild(elementDiv);
        });
        
        // Update min heap
        minHeapContainer.innerHTML = '';
        minHeap.forEach((val, idx) => {
            const elementDiv = document.createElement('div');
            elementDiv.className = 'element-value min-heap-element';
            elementDiv.textContent = `${val}`;
            if (toRemove.has(val) && toRemove.get(val) > 0) {
                elementDiv.classList.add('invalid-element');
            }
            if (idx === 0) {
                elementDiv.classList.add('pulse');
            }
            minHeapContainer.appendChild(elementDiv);
        });
        
        // Update invalid elements
        maxInvalidContainer.innerHTML = '';
        minInvalidContainer.innerHTML = '';
        
        toRemove.forEach((count, num) => {
            if (count > 0) {
                const elementDiv = document.createElement('div');
                elementDiv.className = 'element-value invalid-element';
                elementDiv.textContent = `${num} (${count})`;
                
                // Determine which heap this invalid element belongs to
                if (maxHeap.some(val => -val === num)) {
                    maxInvalidContainer.appendChild(elementDiv);
                } else if (minHeap.some(val => val === num)) {
                    minInvalidContainer.appendChild(elementDiv);
                }
            }
        });
    }
    
    function completeSlidingWindowMedian() {
        stepTitle.textContent = 'Algorithm Completed!';
        stepDetails.textContent = `Calculated medians for ${medians.length} windows: ${medians.map(m => typeof m === 'number' ? m.toFixed(2) : m).join(', ')}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final Result:</strong> Medians for all windows = [${medians.map(m => typeof m === 'number' ? m.toFixed(2) : m).join(', ')}]
            </div>
        `;
        
        medianValue.innerHTML = `All Medians: <strong>[${medians.map(m => typeof m === 'number' ? m.toFixed(2) : m).join(', ')}]</strong>`;
        medianValue.classList.add('bounce');
        
        continueButton.style.display = 'block';
        
        // Auto-return after 20 seconds
        setTimeout(() => {
            returnToOriginalAfterMedian();
        }, 20000);
        
        continueButton.addEventListener('click', returnToOriginalAfterMedian);
    }
    
    // Start the sliding window median animation
    initializeFirstWindow();
}

// NEW: Return to Original after Median Operations
function returnToOriginalAfterMedian() {
    // Reset to original array
    myArray = [...originalArrayForMedian];
    originalArrayForMedian = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset states
    isMedianOperationRunning = false;
    isSlidingWindowMedianRunning = false;
    kValue = 0;
    
    // Hide input group if visible
    slidingWindowInputGroup.style.display = 'none';
    slidingWindowK.value = '';
    
    _oplog.info('Median algorithm completed - returned to original array');
    _notify.success('Returned to original array after median algorithm');
}
// NEW: Calendar Handler
function handleCalendar() {
    // Asking again starts over with fresh events
    if (isCalendarRunning) returnToOriginalAfterCalendar();
    if (isCalendarRunning) {
        _notify.warning('A calendar operation is already in progress');
        return;
    }

    // Reset calendar data
    calendarEvents = [];
    bookedEvents = [];
    currentCalendarStep = 0;
    
    // Show calendar input group
    calendarGroup.style.display = 'block';
    numEvents.focus();
    
    // Hide perform button initially
    performCalendarBtn.style.display = 'none';
    
    _oplog.info('Started My Calendar operation');
}

// NEW: Confirm Number of Events Handler
function handleConfirmNumEvents() {
    const num = parseInt(numEvents.value);
    
    if (isNaN(num) || num < 1 || num > 100) {
        _notify.danger('Please enter a valid number between 1 and 100');
        numEvents.focus();
        return;
    }
    
    // Create input fields for calendar events
    calendarEventsInputs.innerHTML = '<label class="form-label">Enter Events (start, end):</label>';
    for (let i = 0; i < num; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Event ${i + 1}</span>
            <input type="number" class="form-control calendar-event-start" 
                   placeholder="Start time" data-index="${i}">
            <input type="number" class="form-control calendar-event-end" 
                   placeholder="End time" data-index="${i}">
        `;
        calendarEventsInputs.appendChild(inputGroup);
    }
    
    // Show perform button
    performCalendarBtn.style.display = 'block';
    
    _notify.success(`Set to ${num} events. Please enter start and end times.`);
    _oplog.info(`Number of events set to ${num}`);
}

// NEW: Perform Calendar Handler
function handlePerformCalendar() {
    // Collect event data
    const startInputs = document.querySelectorAll('.calendar-event-start');
    const endInputs = document.querySelectorAll('.calendar-event-end');
    
    calendarEvents = [];
    
    for (let i = 0; i < startInputs.length; i++) {
        const start = parseInt(startInputs[i].value);
        const end = parseInt(endInputs[i].value);
        
        if (isNaN(start) || isNaN(end)) {
            _notify.danger(`Please enter valid times for Event ${i + 1}`);
            startInputs[i].focus();
            return;
        }
        
        if (start >= end) {
            _notify.show(`For Event ${i + 1}, end time must be greater than start time`, 'danger');
            endInputs[i].focus();
            return;
        }
        
        calendarEvents.push([start, end, i]); // Store with original index
    }
    
    if (calendarEvents.length === 0) {
        _notify.warning('Please enter at least one event');
        return;
    }
    
    // Store original array
    originalArrayBeforeCalendar = [...myArray];
    
    // Hide input group
    calendarGroup.style.display = 'none';
    
    // Start calendar visualization
    showCalendarVisualization();
}

// NEW: Cancel Calendar Handler
function handleCancelCalendar() {
    calendarGroup.style.display = 'none';
    numEvents.value = '';
    calendarEventsInputs.innerHTML = '';
    performCalendarBtn.style.display = 'none';
    
    calendarEvents = [];
    bookedEvents = [];
    
    _oplog.info('Cancelled calendar operation');
    _notify.info('Calendar operation cancelled');
}

// ===================================================================
// MY CALENDAR (LeetCode 729) — redesigned learning visualizer
// Mascot "Cal", drop-in event blocks, live overlap check, synced code
// ===================================================================
const __mc = {
    speed: 1,
    busy: false,
    auto: false,
    results: [],
    rejected: [],
    sleep(ms) { return new Promise(r => setTimeout(r, ms / __mc.speed)); },
    el(id) { return document.getElementById(id); },
    colors: ['#6366f1', '#0ea5e9', '#14b8a6', '#f59e0b', '#ec4899', '#8b5cf6', '#22c55e', '#f97316', '#06b6d4', '#a855f7']
};

function __mcInjectStyles() {
    if (document.getElementById('mc-styles')) return;
    const s = document.createElement('style');
    s.id = 'mc-styles';
    s.textContent = `
.mc-wrap{font-family:'Segoe UI',system-ui,sans-serif;color:#1e293b;max-width:960px;margin:0 auto;padding:6px}
.mc-hero{display:flex;align-items:center;gap:18px;background:linear-gradient(135deg,#1e1b4b,#3730a3 55%,#6d28d9);color:#fff;border-radius:18px;padding:18px 22px;box-shadow:0 10px 30px rgba(49,46,129,.35);position:relative;overflow:hidden}
.mc-hero:after{content:'';position:absolute;right:-60px;top:-60px;width:200px;height:200px;border-radius:50%;background:rgba(255,255,255,.07)}
.mc-mascot{font-size:52px;line-height:1;animation:mcFloat 2.6s ease-in-out infinite;filter:drop-shadow(0 6px 8px rgba(0,0,0,.3));cursor:pointer;user-select:none}
.mc-mascot.happy{animation:mcJump .7s ease 2}
.mc-mascot.sad{animation:mcShake .5s ease 2}
.mc-mascot.think{animation:mcTilt 1s ease-in-out infinite}
.mc-hero h4{margin:0;font-weight:800;letter-spacing:.3px}
.mc-tag{display:inline-block;background:#fbbf24;color:#1e1b4b;font-weight:800;font-size:11px;padding:3px 9px;border-radius:20px;margin-left:8px;vertical-align:middle}
.mc-bubble{margin-top:8px;background:#fff;color:#1e1b4b;padding:8px 14px;border-radius:14px;font-weight:600;font-size:14px;display:inline-block;position:relative;min-height:36px;transition:transform .2s}
.mc-bubble:before{content:'';position:absolute;left:-8px;top:12px;border:8px solid transparent;border-right-color:#fff;border-left:0}
.mc-bubble.pop{animation:mcPop .35s ease}
.mc-concept{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}
.mc-card{background:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 4px 14px rgba(15,23,42,.08);border:1px solid #e2e8f0}
.mc-card h6{font-weight:800;margin-bottom:6px;color:#3730a3}
.mc-rule{font-family:'JetBrains Mono','Courier New',monospace;background:#eef2ff;border-radius:8px;padding:6px 10px;display:inline-block;font-weight:700;color:#3730a3}
.mc-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:14px}
.mc-stat{background:#fff;border-radius:14px;padding:12px;text-align:center;box-shadow:0 4px 14px rgba(15,23,42,.08);border-top:4px solid var(--c)}
.mc-stat .ic{font-size:22px}
.mc-stat .v{font-size:28px;font-weight:800;color:var(--c);line-height:1.1}
.mc-stat .v.bump{animation:mcPop .4s ease}
.mc-stat .l{font-size:12px;color:#64748b;font-weight:600;text-transform:uppercase;letter-spacing:.5px}
.mc-progress{height:8px;background:#e2e8f0;border-radius:8px;overflow:hidden;margin-top:6px}
.mc-progress div{height:100%;background:linear-gradient(90deg,#6366f1,#a855f7);width:0;transition:width .5s}
.mc-stage{background:#fff;border-radius:16px;padding:16px 18px 10px;box-shadow:0 4px 14px rgba(15,23,42,.08);border:1px solid #e2e8f0;margin-bottom:14px}
.mc-stage-title{display:flex;justify-content:space-between;align-items:center;font-weight:800;color:#3730a3;margin-bottom:6px}
.mc-lane-label{font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.6px;margin:4px 0}
.mc-incoming{position:relative;height:46px;border:2px dashed #c7d2fe;border-radius:10px;background:repeating-linear-gradient(45deg,#f8fafc,#f8fafc 8px,#f1f5f9 8px,#f1f5f9 16px)}
.mc-track{position:relative;height:58px;border-radius:12px;background:linear-gradient(180deg,#f8fafc,#eef2ff);border:2px solid #c7d2fe;margin-top:6px;overflow:visible}
.mc-tick{position:absolute;bottom:0;width:1px;height:8px;background:#cbd5e1}
.mc-tick.major{height:14px;background:#94a3b8}
.mc-scale{position:relative;height:20px;margin-top:2px}
.mc-scale span{position:absolute;transform:translateX(-50%);font-size:11px;font-weight:700;color:#64748b}
.mc-block{position:absolute;top:7px;height:40px;border-radius:9px;color:#fff;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center;white-space:nowrap;overflow:visible;box-shadow:0 4px 10px rgba(0,0,0,.18);transition:box-shadow .3s,transform .3s;min-width:22px}
.mc-incoming .mc-block{top:1px}
.mc-block.drop-in{animation:mcDropIn .6s cubic-bezier(.34,1.56,.64,1)}
.mc-block.land{animation:mcLand .7s cubic-bezier(.34,1.56,.64,1)}
.mc-block.checking{box-shadow:0 0 0 4px #fbbf24,0 0 18px #fbbf24;transform:scale(1.05)}
.mc-block.clash{box-shadow:0 0 0 4px #ef4444,0 0 20px #ef4444;animation:mcShake .45s ease 2}
.mc-block.reject{background:#ef4444 !important;animation:mcShake .45s ease 2}
.mc-block.fly{animation:mcFly .9s ease forwards}
.mc-block .mc-range{position:absolute;top:-17px;font-size:10px;color:#475569;font-weight:700}
.mc-overlap{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(45deg,rgba(239,68,68,.35),rgba(239,68,68,.35) 6px,rgba(239,68,68,.12) 6px,rgba(239,68,68,.12) 12px);border-left:2px solid #ef4444;border-right:2px solid #ef4444;z-index:5;animation:mcFade .3s ease}
.mc-boom{position:absolute;top:-30px;font-size:22px;z-index:20;animation:mcBoom 1.1s ease forwards;transform:translateX(-50%)}
.mc-grid2{display:grid;grid-template-columns:1.1fr .9fr;gap:14px;margin-bottom:14px}
.mc-code{background:#0f172a;border-radius:14px;padding:12px 0;font-family:'JetBrains Mono','Courier New',monospace;font-size:13px;color:#e2e8f0;box-shadow:0 4px 14px rgba(15,23,42,.2)}
.mc-code .hd{color:#94a3b8;font-size:11px;padding:0 14px 6px;font-weight:700;letter-spacing:.5px}
.mc-code .ln{padding:2px 14px;white-space:pre;border-left:3px solid transparent;transition:background .25s}
.mc-code .ln.on{background:rgba(251,191,36,.18);border-left-color:#fbbf24}
.mc-code .kw{color:#c084fc}.mc-code .fn{color:#60a5fa}.mc-code .nm{color:#fbbf24}.mc-code .cm{color:#64748b}
.mc-check{min-height:150px}
.mc-check-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px;padding:8px 10px;border-radius:10px;background:#f8fafc;margin-bottom:6px;font-family:'JetBrains Mono','Courier New',monospace;font-size:13px;animation:mcSlide .35s ease}
.mc-chip{padding:2px 8px;border-radius:6px;font-weight:800;font-size:12px}
.mc-chip.t{background:#dcfce7;color:#15803d}.mc-chip.f{background:#fee2e2;color:#b91c1c}
.mc-verdict{margin-left:auto;font-weight:800;font-family:'Segoe UI',sans-serif}
.mc-verdict.ok{color:#15803d}.mc-verdict.bad{color:#b91c1c}
.mc-empty{color:#94a3b8;font-style:italic;font-size:13px;text-align:center;padding:20px 0}
.mc-events{display:flex;flex-direction:column;gap:6px;max-height:260px;overflow:auto}
.mc-ev{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;transition:all .3s}
.mc-ev.now{background:#fffbeb;border-color:#fbbf24;transform:translateX(4px)}
.mc-dot{width:12px;height:12px;border-radius:4px;flex:none}
.mc-ev b{font-size:13px}
.mc-ev .rg{font-family:'JetBrains Mono',monospace;font-size:12px;color:#475569}
.mc-pill{margin-left:auto;font-size:11px;font-weight:800;padding:3px 10px;border-radius:20px;background:#e2e8f0;color:#475569}
.mc-pill.wait{background:#e0e7ff;color:#4338ca}.mc-pill.run{background:#fef3c7;color:#b45309}
.mc-pill.ok{background:#dcfce7;color:#15803d}.mc-pill.bad{background:#fee2e2;color:#b91c1c}
.mc-output{font-family:'JetBrains Mono',monospace;background:#0f172a;color:#a7f3d0;padding:10px 14px;border-radius:10px;font-size:13px;margin-top:10px;word-break:break-word}
.mc-output .f{color:#fca5a5}
.mc-controls{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;background:#fff;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,.08);margin-bottom:14px}
.mc-btn{border:none;border-radius:40px;padding:9px 18px;font-weight:700;color:#fff;cursor:pointer;transition:transform .15s,box-shadow .2s;font-size:14px}
.mc-btn:hover:not(:disabled){transform:translateY(-2px)}
.mc-btn:disabled{opacity:.5;cursor:not-allowed}
.mc-btn.p{background:linear-gradient(135deg,#4f46e5,#7c3aed);box-shadow:0 4px 12px rgba(79,70,229,.35)}
.mc-btn.g{background:linear-gradient(135deg,#059669,#10b981);box-shadow:0 4px 12px rgba(16,185,129,.35)}
.mc-btn.o{background:#fff;color:#4f46e5;border:2px solid #c7d2fe}
.mc-speed{display:flex;gap:4px;background:#f1f5f9;border-radius:30px;padding:3px}
.mc-speed button{border:none;background:transparent;border-radius:30px;padding:5px 11px;font-weight:700;font-size:12px;color:#475569;cursor:pointer}
.mc-speed button.on{background:#4f46e5;color:#fff}
.mc-final{background:linear-gradient(135deg,#ecfdf5,#eef2ff);border:2px solid #a7f3d0;border-radius:16px;padding:16px;text-align:center;margin-bottom:14px;animation:mcPop .5s ease}
.mc-final h5{font-weight:800;color:#065f46}
.mc-final .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:8px}
.mc-final .chips span{padding:5px 12px;border-radius:20px;color:#fff;font-weight:700;font-family:'JetBrains Mono',monospace;font-size:13px;animation:mcPop .4s ease backwards}
.mc-confetti{position:fixed;top:-12px;width:9px;height:14px;z-index:9999;pointer-events:none;border-radius:2px;animation:mcConf linear forwards}
@keyframes mcFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes mcJump{0%,100%{transform:translateY(0) scale(1)}40%{transform:translateY(-22px) scale(1.15) rotate(-8deg)}70%{transform:translateY(0) scale(.95)}}
@keyframes mcShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px) rotate(-4deg)}40%{transform:translateX(8px) rotate(4deg)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}
@keyframes mcTilt{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
@keyframes mcPop{0%{transform:scale(.7);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
@keyframes mcDropIn{0%{transform:translateY(-60px);opacity:0}100%{transform:translateY(0);opacity:1}}
@keyframes mcLand{0%{transform:translateY(-62px)}60%{transform:translateY(4px)}100%{transform:translateY(0)}}
@keyframes mcFly{0%{transform:translateY(0) rotate(0);opacity:1}100%{transform:translateY(-90px) rotate(25deg) scale(.4);opacity:0}}
@keyframes mcFade{from{opacity:0}to{opacity:1}}
@keyframes mcBoom{0%{transform:translateX(-50%) scale(.3);opacity:0}30%{transform:translateX(-50%) scale(1.4);opacity:1}100%{transform:translateX(-50%) translateY(-20px) scale(1);opacity:0}}
@keyframes mcSlide{from{transform:translateX(-12px);opacity:0}to{transform:none;opacity:1}}
@keyframes mcConf{to{transform:translateY(105vh) rotate(720deg);opacity:.8}}
@media(max-width:768px){.mc-concept,.mc-grid2{grid-template-columns:1fr}.mc-stats{grid-template-columns:repeat(2,1fr)}}
`;
    document.head.appendChild(s);
}

const __MC_CODE = [
    '<span class="kw">class</span> <span class="fn">MyCalendar</span>:',
    '    <span class="kw">def</span> <span class="fn">__init__</span>(self):',
    '        self.booked = []',
    '    <span class="kw">def</span> <span class="fn">book</span>(self, start, end):',
    '        <span class="kw">for</span> s, e <span class="kw">in</span> self.booked:',
    '            <span class="kw">if</span> start &lt; e <span class="kw">and</span> end &gt; s:',
    '                <span class="kw">return</span> <span class="nm">False</span>  <span class="cm"># clash!</span>',
    '        self.booked.append((start, end))',
    '        <span class="kw">return</span> <span class="nm">True</span>'
];

function __mcLine(i) {
    document.querySelectorAll('.mc-code .ln').forEach((l, k) => l.classList.toggle('on', k === i));
}
function __mcSay(text, mood) {
    const b = __mc.el('mcBubble'), m = __mc.el('mcMascot');
    if (!b) return;
    b.innerHTML = text;
    b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    m.className = 'mc-mascot' + (mood ? ' ' + mood : '');
    m.textContent = mood === 'happy' ? '🥳' : mood === 'sad' ? '😵' : mood === 'think' ? '🤔' : '📅';
}
function __mcBump(id, val) {
    const v = __mc.el(id); if (!v) return;
    v.textContent = val; v.classList.remove('bump'); void v.offsetWidth; v.classList.add('bump');
}
function __mcConfetti(n) {
    const cols = ['#6366f1', '#f59e0b', '#10b981', '#ec4899', '#0ea5e9', '#a855f7'];
    for (let i = 0; i < n; i++) {
        const c = document.createElement('div');
        c.className = 'mc-confetti';
        c.style.left = Math.random() * 100 + 'vw';
        c.style.background = cols[i % cols.length];
        c.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
        c.style.animationDelay = Math.random() * .3 + 's';
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 3800);
    }
}
function __mcColor(i) { return __mc.colors[i % __mc.colors.length]; }
function __mcBlock(i, s, e) {
    const b = document.createElement('div');
    b.className = 'mc-block';
    b.style.left = __mcAt(s) + '%';
    b.style.width = __mcWide(e - s) + '%';
    b.style.background = `linear-gradient(135deg, ${__mcColor(i)}, ${__mcColor(i)}cc)`;
    b.innerHTML = `E${i + 1}<span class="mc-range">[${s},${e})</span>`;
    return b;
}

// NEW: Show Calendar Visualization (redesigned)
function showCalendarVisualization() {
    isCalendarRunning = true;
    __mcInjectStyles();
    __mc.results = []; __mc.rejected = []; __mc.busy = false; __mc.auto = false;
    __mc.gen = (__mc.gen || 0) + 1;

    const c = document.createElement('div');
    c.className = 'calendar-container mc-wrap';
    c.innerHTML = `
      <div class="mc-hero">
        <div class="mc-mascot" id="mcMascot" title="Hi, I'm Cal!">📅</div>
        <div style="position:relative;z-index:1">
          <h4>My Calendar <span class="mc-tag">LeetCode 729</span></h4>
          <div style="opacity:.85;font-size:13px">Book events one by one — no double booking allowed!</div>
          <div class="mc-bubble" id="mcBubble">Hi, I'm <b>Cal</b> 👋 I guard your schedule. Press <b>Book Next</b> and watch me check for clashes!</div>
        </div>
      </div>

      <div class="mc-concept">
        <div class="mc-card">
          <h6>🎯 The Problem</h6>
          <div style="font-size:13.5px">Each event is a half-open interval <b>[start, end)</b> — it includes <i>start</i> but not <i>end</i>.
          <code>book()</code> returns <b style="color:#15803d">true</b> if the event fits, or <b style="color:#b91c1c">false</b> if it overlaps a booked one.</div>
        </div>
        <div class="mc-card">
          <h6>🔍 The Overlap Rule</h6>
          <div class="mc-rule">start &lt; e &nbsp;and&nbsp; end &gt; s</div>
          <div style="font-size:12.5px;margin-top:6px;color:#475569">Two events clash when each one starts before the other ends.
          Touching is fine: <b>[5,10)</b> and <b>[10,15)</b> don't clash.</div>
        </div>
      </div>

      <div class="mc-stats">
        <div class="mc-stat" style="--c:#6366f1"><div class="ic">🗂️</div><div class="v" id="totalEventsCount">${calendarEvents.length}</div><div class="l">Total</div></div>
        <div class="mc-stat" style="--c:#10b981"><div class="ic">✅</div><div class="v" id="bookedEventsCount">0</div><div class="l">Booked</div></div>
        <div class="mc-stat" style="--c:#ef4444"><div class="ic">❌</div><div class="v" id="rejectedEventsCount">0</div><div class="l">Rejected</div></div>
        <div class="mc-stat" style="--c:#a855f7"><div class="ic">⏳</div><div class="v" id="mcProgTxt">0/${calendarEvents.length}</div><div class="l">Progress</div>
          <div class="mc-progress"><div id="mcProg"></div></div></div>
      </div>

      <div class="mc-controls">
        <button class="mc-btn p" id="startBookingBtn">▶ Book Next</button>
        <button class="mc-btn g" id="autoCompleteBtn">⚡ Auto Play</button>
        <div class="mc-speed" id="mcSpeed">
          <button data-s="0.5">0.5×</button><button data-s="1" class="on">1×</button><button data-s="2">2×</button><button data-s="4">4×</button>
        </div>
        <button class="mc-btn o" id="continueAfterCalendar">↩ Return to Array</button>
      </div>

      <div class="mc-stage">
        <div class="mc-stage-title"><span>🕒 Timeline (0 – 100)</span><span style="font-size:12px;color:#64748b;font-weight:600">Hatched red = overlap zone</span></div>
        <div class="mc-lane-label">Incoming request</div>
        <div class="mc-incoming" id="mcIncoming"></div>
        <div class="mc-lane-label" style="margin-top:22px">Booked calendar</div>
        <div class="mc-track" id="timelineTrack"></div>
        <div class="mc-scale" id="timelineScale"></div>
      </div>

      <div class="mc-grid2">
        <div class="mc-code"><div class="hd">PYTHON · SYNCED WITH ANIMATION</div>
          ${__MC_CODE.map(l => `<div class="ln">${l}</div>`).join('')}
        </div>
        <div class="mc-card mc-check">
          <h6>🧪 Live Overlap Check</h6>
          <div id="mcChecks"><div class="mc-empty">Checks against booked events will appear here.</div></div>
        </div>
      </div>

      <div class="mc-grid2">
        <div class="mc-card">
          <h6>📋 Event Queue</h6>
          <div class="mc-events" id="eventsListItems"></div>
        </div>
        <div class="mc-card">
          <h6>🧾 LeetCode Output</h6>
          <div style="font-size:12.5px;color:#475569">Return value of each <code>book()</code> call:</div>
          <div class="mc-output" id="mcOutput">[null]</div>
          <div class="mc-lane-label" style="margin-top:12px">Rejected tray</div>
          <div id="mcTray" style="display:flex;flex-wrap:wrap;gap:6px;min-height:28px"><span class="mc-empty" style="padding:4px 0">Empty — so far so good!</span></div>
        </div>
      </div>
      <div class="mc-card" style="margin-bottom:14px">
        <h6>📡 Step log</h6>
        <div class="mc-log" id="mcLog" style="max-height:340px;overflow-y:auto"></div>
      </div>
      <div id="mcFinalSlot"></div>
    `;

    const main = document.getElementById('arrayContainer');
    main.innerHTML = '';
    main.appendChild(c);

    initializeTimeline();
    renderEventsList();
    __mcLine(-1);

    __mc.el('startBookingBtn').addEventListener('click', startBookingProcess);
    __mc.el('autoCompleteBtn').addEventListener('click', autoCompleteBooking);
    __mc.el('continueAfterCalendar').addEventListener('click', returnToOriginalAfterCalendar);
    __mc.el('mcMascot').addEventListener('click', () => __mcSay(['Boop! 😄', 'Overlap = start < e and end > s 🧠', 'Touching edges is allowed 🤝', 'I never double-book! 😎'][Math.floor(Math.random() * 4)], 'happy'));
    __mc.el('mcSpeed').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        __mc.speed = parseFloat(b.dataset.s);
        __mc.el('mcSpeed').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    }));
}

function initializeTimeline() {
    const track = __mc.el('timelineTrack'), scale = __mc.el('timelineScale');
    track.innerHTML = ''; scale.innerHTML = '';
    // The ruler stretches to hold whatever times were typed (0-100 at least)
    const low = Math.min(0, ...calendarEvents.map(e => e[0]));
    const high = Math.max(100, ...calendarEvents.map(e => e[1]));
    __mc.low = low;
    __mc.span = high - low;
    for (let i = 0; i <= 20; i++) {
        const t = document.createElement('div');
        t.className = 'mc-tick' + (i % 2 === 0 ? ' major' : '');
        t.style.left = i * 5 + '%';
        track.appendChild(t);
        if (i % 2 === 0) {
            const s = document.createElement('span');
            s.style.left = i * 5 + '%'; s.textContent = Math.round(low + __mc.span * i / 20);
            scale.appendChild(s);
        }
    }
}

// Where a time sits on the ruler, and how wide a duration is
const __mcAt = t => (t - __mc.low) / __mc.span * 100;
const __mcWide = d => d / __mc.span * 100;

function renderEventsList() {
    const list = __mc.el('eventsListItems');
    list.innerHTML = calendarEvents.map((ev, i) => `
      <div class="mc-ev" id="event-item-${i}">
        <span class="mc-dot" style="background:${__mcColor(i)}"></span>
        <b>E${i + 1}</b><span class="rg">book(${ev[0]}, ${ev[1]}) · ${ev[1] - ev[0]} units</span>
        <span class="mc-pill wait event-status">Waiting</span>
      </div>`).join('');
}

function __mcSetPill(i, cls, txt) {
    const row = __mc.el(`event-item-${i}`); if (!row) return;
    const p = row.querySelector('.mc-pill');
    p.className = 'mc-pill event-status ' + cls; p.textContent = txt;
    document.querySelectorAll('.mc-ev').forEach(r => r.classList.remove('now'));
    if (cls === 'run') { row.classList.add('now'); row.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
}

function __mcUpdateProgress() {
    const done = currentCalendarStep, total = calendarEvents.length;
    __mc.el('mcProgTxt').textContent = `${done}/${total}`;
    __mc.el('mcProg').style.width = (done / total * 100) + '%';
    __mc.el('mcOutput').innerHTML = '[null' + __mc.results.map(r => r ? ', true' : ', <span class="f">false</span>').join('') + ']';
}

function __mcSetButtons(disabled) {
    ['startBookingBtn', 'autoCompleteBtn'].forEach(id => { const b = __mc.el(id); if (b) b.disabled = disabled; });
}

// Animate a single book() call
// One entry in the step log: a heading and the worked calculation
function __mcLog(title, work) {
    const log = __mc.el('mcLog'); if (!log) return;
    const item = document.createElement('div');
    item.style.cssText = 'margin-bottom:6px;padding:5px 10px;border-left:4px solid #8b5cf6;border-radius:8px;background:#f8fafc;font-size:12px';
    const head = document.createElement('b');
    head.style.color = '#6d28d9';
    head.textContent = title;
    const body = document.createElement('pre');
    body.style.cssText = 'margin:2px 0 0;white-space:pre-wrap;font-size:12px;color:#1e293b';
    body.textContent = work;
    item.append(head, body);
    log.appendChild(item);
    log.scrollTop = log.scrollHeight;
}

async function __mcBookOne() {
    const gen = __mc.gen;
    const pause = async ms => { await __mc.sleep(ms); if (gen !== __mc.gen) throw 'replaced'; };
    const i = currentCalendarStep;
    const [start, end] = calendarEvents[i];
    const incoming = __mc.el('mcIncoming'), track = __mc.el('timelineTrack'), checks = __mc.el('mcChecks');

    __mcSetPill(i, 'run', 'Checking…');
    __mcLine(3);
    __mcSay(`New request: <b>E${i + 1} = [${start}, ${end})</b>. Can it fit? 🤔`, 'think');

    incoming.innerHTML = '';
    const blk = __mcBlock(i, start, end);
    blk.classList.add('drop-in');
    incoming.appendChild(blk);
    checks.innerHTML = '';
    __mcLog(`E${i + 1} · line 4: for s, e in self.booked`, `book(${start}, ${end})\nbooked = [${bookedEvents.map(b => `[${b[0]}, ${b[1]})`).join(', ')}]`);
    await pause(900);

    let clash = null;
    if (bookedEvents.length === 0) {
        __mcLine(4);
        checks.innerHTML = '<div class="mc-empty">Calendar is empty — nothing to compare. Free slot! 🎈</div>';
        await pause(800);
    }
    for (const [s, e, bi] of bookedEvents) {
        __mcLine(4);
        const bBlk = __mc.el(`event-${bi}`);
        if (bBlk) bBlk.classList.add('checking');
        await pause(450);
        __mcLine(5);
        const a = start < e, b = end > s, hit = a && b;
        const row = document.createElement('div');
        row.className = 'mc-check-row';
        row.innerHTML = `vs <b>E${bi + 1}</b> [${s},${e}) :
          <span>${start} &lt; ${e}</span><span class="mc-chip ${a ? 't' : 'f'}">${a}</span>
          <span>and ${end} &gt; ${s}</span><span class="mc-chip ${b ? 't' : 'f'}">${b}</span>
          <span class="mc-verdict ${hit ? 'bad' : 'ok'}">${hit ? '💥 CLASH' : '✓ safe'}</span>`;
        checks.appendChild(row);
        __mcLog(`E${i + 1} vs E${bi + 1} · line 5: start < e and end > s`,
            `${start} < ${e} → ${a}\n${end} > ${s} → ${b}\n${a} and ${b} → ${hit ? 'CLASH' : 'no clash'}`);
        await pause(900);
        if (bBlk) bBlk.classList.remove('checking');
        if (hit) { clash = [s, e, bi]; if (bBlk) bBlk.classList.add('clash'); break; }
    }

    if (clash) {
        const [s, e, bi] = clash;
        __mcLine(6);
        const os = Math.max(start, s), oe = Math.min(end, e);
        __mcLog(`E${i + 1} rejected · line 6: return False`, `overlap = [max(${start}, ${s}), min(${end}, ${e})) = [${os}, ${oe})`);
        const zone = document.createElement('div');
        zone.className = 'mc-overlap'; zone.style.left = __mcAt(os) + '%'; zone.style.width = __mcWide(oe - os) + '%';
        track.appendChild(zone);
        const boom = document.createElement('div');
        boom.className = 'mc-boom'; boom.style.left = __mcAt((os + oe) / 2) + '%'; boom.textContent = '💥';
        track.appendChild(boom);
        blk.classList.remove('drop-in'); blk.classList.add('reject');
        __mcSay(`Ouch! E${i + 1} bumps into <b>E${bi + 1}</b> on [${os}, ${oe}). Rejected! 😅`, 'sad');
        await pause(1000);
        blk.classList.add('fly');
        await pause(800);
        zone.remove(); boom.remove();
        const old = __mc.el(`event-${bi}`); if (old) old.classList.remove('clash');
        incoming.innerHTML = '';
        __mc.results.push(false);
        __mc.rejected.push(i);
        const tray = __mc.el('mcTray');
        if (__mc.rejected.length === 1) tray.innerHTML = '';
        tray.insertAdjacentHTML('beforeend', `<span class="mc-chip f" style="animation:mcPop .4s">E${i + 1} [${start},${end})</span>`);
        __mcSetPill(i, 'bad', 'Rejected');
        __mcBump('rejectedEventsCount', __mc.rejected.length);
    } else {
        __mcLine(7);
        __mcSay(`No clash anywhere — <b>E${i + 1}</b> is booked! 🎉`, 'happy');
        incoming.innerHTML = '';
        const placed = __mcBlock(i, start, end);
        placed.id = `event-${i}`;
        placed.classList.add('land');
        track.appendChild(placed);
        bookedEvents.push([start, end, i]);
        __mcLog(`E${i + 1} booked · lines 7-8: append, return True`, `booked = [${bookedEvents.map(b => `[${b[0]}, ${b[1]})`).join(', ')}]`);
        __mcConfetti(18);
        await pause(600);
        __mcLine(8);
        __mc.results.push(true);
        __mcSetPill(i, 'ok', 'Booked');
        __mcBump('bookedEventsCount', bookedEvents.length);
        await pause(500);
    }
    currentCalendarStep++;
    __mcUpdateProgress();
}

async function startBookingProcess() {
    if (__mc.busy) return;
    if (currentCalendarStep >= calendarEvents.length) { _notify.info('All events have been processed'); return; }
    __mc.busy = true; __mcSetButtons(true);
    try { await __mcBookOne(); } catch (e) { __mc.busy = false; return; }
    __mc.busy = false; __mcSetButtons(false);
    const nb = __mc.el('startBookingBtn');
    if (nb) nb.textContent = currentCalendarStep < calendarEvents.length ? `▶ Book Next (${currentCalendarStep + 1}/${calendarEvents.length})` : '✔ Done';
    if (currentCalendarStep >= calendarEvents.length) showSortedEvents();
}

async function autoCompleteBooking() {
    if (__mc.busy) return;
    __mc.busy = true; __mcSetButtons(true);
    while (currentCalendarStep < calendarEvents.length && __mc.el('mcIncoming')) {
        try { await __mcBookOne(); } catch (e) { break; }
        await __mc.sleep(300);
    }
    __mc.busy = false;
    if (__mc.el('mcIncoming')) { __mcSetButtons(false); __mc.el('startBookingBtn').textContent = '✔ Done'; showSortedEvents(); }
}

// Kept for compatibility with older callers
function processNextBooking() { return startBookingProcess(); }
function checkEventOverlap() { return startBookingProcess(); }

function showSortedEvents() {
    const slot = __mc.el('mcFinalSlot');
    if (!slot || slot.innerHTML) return;
    __mcLine(-1);
    const sorted = [...bookedEvents].sort((a, b) => a[0] - b[0]);
    slot.innerHTML = `
      <div class="mc-final">
        <h5>🏆 All requests handled!</h5>
        <div style="color:#334155">Booked <b style="color:#15803d">${bookedEvents.length}</b> of ${calendarEvents.length} ·
        Rejected <b style="color:#b91c1c">${__mc.rejected.length}</b></div>
        <div class="mc-lane-label" style="margin-top:10px">Final calendar, sorted by start time</div>
        <div class="chips">${sorted.length ? sorted.map((ev, k) =>
            `<span style="background:${__mcColor(ev[2])};animation-delay:${k * 0.12}s">E${ev[2] + 1} [${ev[0]}, ${ev[1]})</span>`).join('')
            : '<span style="background:#94a3b8">No events booked</span>'}</div>
        <div style="font-size:12.5px;color:#475569;margin-top:10px">⏱ Time: O(n) per booking, O(n²) total · 💾 Space: O(n)</div>
      </div>`;
    __mcSay(`Done! ${bookedEvents.length} booked, ${__mc.rejected.length} rejected. Your calendar is clash-free 😎`, 'happy');
    __mcConfetti(50);
    _notify.success('All events processed!');
}

// NEW: Return to Original after Calendar
function returnToOriginalAfterCalendar() {
    __mc.gen = (__mc.gen || 0) + 1;
// Reset to original array
    myArray = [...originalArrayBeforeCalendar];
    originalArrayBeforeCalendar = [];
    
    // Remove calendar visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isCalendarRunning = false;
    calendarEvents = [];
    bookedEvents = [];
    currentCalendarStep = 0;
    
    // Reset input group
    calendarGroup.style.display = 'none';
    numEvents.value = '';
    calendarEventsInputs.innerHTML = '';
    performCalendarBtn.style.display = 'none';
    
    _oplog.info('Calendar operation completed - returned to original array');
    _notify.success('Returned to original array after calendar operation');
}
// Render the array visually
// Update the renderArray function
