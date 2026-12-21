// ============================================================
// MODULE: PROGRESSION & KTH
// CreateAP, CreateGP, handleKthOperation, arithmetic/geometric progression
// Lines in JS block: 15915–16687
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


function handleCreateAP() {
    const firstTerm = parseFloat(apFirstTerm.value);
    const commonDiff = parseFloat(apCommonDiff.value);
    const numTerms = parseInt(apNumTerms.value);
    
    // Validation
    if (isNaN(firstTerm)) {
        _notify.warning('Please enter a valid first term');
        apFirstTerm.focus();
        return;
    }
    
    if (isNaN(commonDiff)) {
        _notify.warning('Please enter a valid common difference');
        apCommonDiff.focus();
        return;
    }
    
    if (isNaN(numTerms) || numTerms < 1 || numTerms > 50) {
        _notify.warning('Please enter a valid number of terms (1-50)');
        apNumTerms.focus();
        return;
    }
    
    // Create AP array with animation
    createArithmeticProgression(firstTerm, commonDiff, numTerms);
}

// NEW: Create Geometric Progression Handler
function handleCreateGP() {
    const firstTerm = parseFloat(gpFirstTerm.value);
    const commonRatio = parseFloat(gpCommonRatio.value);
    const numTerms = parseInt(gpNumTerms.value);
    
    // Validation
    if (isNaN(firstTerm) || firstTerm < 1) {
        _notify.warning('Please enter a valid first term (≥1)');
        gpFirstTerm.focus();
        return;
    }
    
    if (isNaN(commonRatio)) {
        _notify.warning('Please enter a valid common ratio');
        gpCommonRatio.focus();
        return;
    }
    
    if (isNaN(numTerms) || numTerms < 1 || numTerms > 50) {
        _notify.warning('Please enter a valid number of terms (1-50)');
        gpNumTerms.focus();
        return;
    }
    
    // Create GP array with animation
    createGeometricProgression(firstTerm, commonRatio, numTerms);
}

// NEW: Create Arithmetic Progression with Animation
function createArithmeticProgression(firstTerm, commonDiff, numTerms) {
    // Create dual visualization container
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Arithmetic Progression Creation</h5>
        
        <div class="progression-formula-display">
            <strong>Formula:</strong> aₙ = a + (n-1)d<br>
            <strong>Where:</strong> a = ${firstTerm}, d = ${commonDiff}, n = ${numTerms}
        </div>
        
        <div class="array-group">
            <div class="array-label">Arithmetic Progression Generation</div>
            <div class="transformed-array-container" id="apArrayContainer"></div>
        </div>
        
        <div class="progression-explanation">
            <p class="mb-2" id="apExplanation">Starting AP generation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="apStepsContainer">
            <h6 class="text-center">AP Generation Steps</h6>
            <div class="steps-container" id="apSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterAP" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    const explanation = document.getElementById('apExplanation');
    const stepsContainer = document.getElementById('apSteps');
    const continueButton = document.getElementById('continueAfterAP');
    
    // Generate AP step by step
    const apArray = [];
    let currentTerm = 0;
    
    function generateNextTerm() {
        if (currentTerm >= numTerms) {
            // AP generation completed
            explanation.innerHTML = `<strong>AP Generation Complete!</strong> Created ${numTerms} terms: [${apArray.join(', ')}]`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Arithmetic Progression created successfully!
                </div>
            `;
            
            // Update the actual array
            myArray = [...apArray];
            updateStats();
            
            continueButton.style.display = 'block';
            
            // Auto-return to original after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterProgression();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterProgression);
            
            return;
        }
        
        // Calculate current term
        const termValue = firstTerm + (currentTerm * commonDiff);
        apArray.push(termValue.toString());
        
        // Update steps
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Term ${currentTerm + 1}:</strong> aₙ = ${firstTerm} + (${currentTerm} × ${commonDiff}) = ${termValue}
            </div>
        `;
        
        // Update explanation
        explanation.innerHTML = `Generating term ${currentTerm + 1}: ${firstTerm} + (${currentTerm} × ${commonDiff}) = ${termValue}`;
        
        // Render current AP array
        renderArrayInContainer(apArray, 'apArrayContainer', true, 'ap');
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Highlight the newly added term
        const container = document.getElementById('apArrayContainer');
        const elements = container.querySelectorAll('.array-element');
        if (elements.length > 0) {
            const newElement = elements[elements.length - 1].querySelector('.element-value');
            newElement.classList.add('ap-term');
            
            // Remove highlight after animation
            setTimeout(() => {
                newElement.classList.remove('ap-term');
            }, 1500);
        }
        
        currentTerm++;
        
        // Generate next term after delay
        setTimeout(generateNextTerm, 2000);
    }
    
    // Start AP generation
    generateNextTerm();
    
    _oplog.log(`Created Arithmetic Progression: first term=${firstTerm}, common difference=${commonDiff}, terms=${numTerms}`, 'success');
}

// NEW: Create Geometric Progression with Animation
function createGeometricProgression(firstTerm, commonRatio, numTerms) {
    // Create dual visualization container
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Geometric Progression Creation</h5>
        
        <div class="progression-formula-display">
            <strong>Formula:</strong> aₙ = a × rⁿ⁻¹<br>
            <strong>Where:</strong> a = ${firstTerm}, r = ${commonRatio}, n = ${numTerms}
        </div>
        
        <div class="array-group">
            <div class="array-label">Geometric Progression Generation</div>
            <div class="transformed-array-container" id="gpArrayContainer"></div>
        </div>
        
        <div class="progression-explanation">
            <p class="mb-2" id="gpExplanation">Starting GP generation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="gpStepsContainer">
            <h6 class="text-center">GP Generation Steps</h6>
            <div class="steps-container" id="gpSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterGP" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    const explanation = document.getElementById('gpExplanation');
    const stepsContainer = document.getElementById('gpSteps');
    const continueButton = document.getElementById('continueAfterGP');
    
    // Generate GP step by step
    const gpArray = [];
    let currentTerm = 0;
    
    function generateNextTerm() {
        if (currentTerm >= numTerms) {
            // GP generation completed
            explanation.innerHTML = `<strong>GP Generation Complete!</strong> Created ${numTerms} terms: [${gpArray.join(', ')}]`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Geometric Progression created successfully!
                </div>
            `;
            
            // Update the actual array
            myArray = [...gpArray];
            updateStats();
            
            continueButton.style.display = 'block';
            
            // Auto-return to original after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterProgression();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterProgression);
            
            return;
        }
        
        // Calculate current term
        const termValue = firstTerm * Math.pow(commonRatio, currentTerm);
        gpArray.push(termValue.toString());
        
        // Update steps
        let stepExplanation = `Term ${currentTerm + 1}: `;
        if (currentTerm === 0) {
            stepExplanation += `${firstTerm} (first term)`;
        } else {
            stepExplanation += `${firstTerm} × ${commonRatio}${currentTerm > 1 ? `^${currentTerm}` : ''} = ${termValue}`;
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Term ${currentTerm + 1}:</strong> ${stepExplanation}
            </div>
        `;
        
        // Update explanation
        explanation.innerHTML = stepExplanation;
        
        // Render current GP array
        renderArrayInContainer(gpArray, 'gpArrayContainer', true, 'gp');
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Highlight the newly added term
        const container = document.getElementById('gpArrayContainer');
        const elements = container.querySelectorAll('.array-element');
        if (elements.length > 0) {
            const newElement = elements[elements.length - 1].querySelector('.element-value');
            newElement.classList.add('gp-term');
            
            // Remove highlight after animation
            setTimeout(() => {
                newElement.classList.remove('gp-term');
            }, 1500);
        }
        
        currentTerm++;
        
        // Generate next term after delay
        setTimeout(generateNextTerm, 2000);
    }
    
    // Start GP generation
    generateNextTerm();
    
    _oplog.log(`Created Geometric Progression: first term=${firstTerm}, common ratio=${commonRatio}, terms=${numTerms}`, 'success');
}

// NEW: Return to Original Array after Progression
function returnToOriginalAfterProgression() {
    if (originalArrayBeforeProgression.length === 0) {
        _notify.info('No original array to return to');
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayBeforeProgression];
    originalArrayBeforeProgression = [];
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset progression state
    resetProgressionState();
    
    // Show original positions with animation
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
    
    _oplog.info('Returned to original array after progression operation');
    _notify.success('Returned to original array successfully');
}

// NEW: Cancel Progression Operation
function handleCancelProgression() {
    resetProgressionState();
    _notify.info('Progression operation cancelled');
}

// NEW: Reset Progression State
function resetProgressionState() {
    // Hide input groups
    apInputGroup.style.display = 'none';
    gpInputGroup.style.display = 'none';
    cancelProgressionGroup.style.display = 'none';
    
    // Clear inputs
    apFirstTerm.value = '';
    apCommonDiff.value = '';
    apNumTerms.value = '';
    gpFirstTerm.value = '';
    gpCommonRatio.value = '';
    gpNumTerms.value = '';
    
    // Reset state
    isProgressionOperation = false;
    currentProgressionType = null;
    
    // If we're in the middle of a progression visualization, return to normal view
    if (originalArrayBeforeProgression.length > 0) {
        returnToOriginalAfterProgression();
    }
}
// NEW: Kth Element Operation Handler
function handleKthOperation(type) {
    if (isKthOperationRunning) {
        _notify.warning('A kth element operation is already in progress');
        return;
    }
    
    const k = parseInt(kthElementInput.value);
    
    // Validation
    if (isNaN(k) || k < 1) {
        _notify.danger('Please enter a valid k value (≥ 1)');
        kthElementInput.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (k > myArray.length) {
        searchResults.innerHTML = `
            <div class="alert alert-danger">
                <strong>Error:</strong> Please enter k between 1 and ${myArray.length} (array length)
            </div>
        `;
        _notify.danger(`k must be between 1 and ${myArray.length}`);
        kthElementInput.focus();
        return;
    }
    
    isKthOperationRunning = true;
    kthOperationType = type;
    kthValue = k;
    
    // Store original array
    originalArrayForKth = [...myArray];
    
    // Disable buttons during operation
    kthSmallestBtn.disabled = true;
    kthLargestBtn.disabled = true;
    
    // Reset search results
    searchResults.innerHTML = '<p class="text-center mb-0">Starting kth element search...</p>';
    
    // Perform kth element operation
    if (type === 'smallest') {
        performKthSmallest();
    } else {
        performKthLargest();
    }
}

// NEW: Get Ordinal Suffix
function getOrdinalSuffix(k) {
    if (k % 10 === 1 && k % 100 !== 11) return 'st';
    if (k % 10 === 2 && k % 100 !== 12) return 'nd';
    if (k % 10 === 3 && k % 100 !== 13) return 'rd';
    return 'th';
}

// NEW: Perform Kth Smallest Operation
function performKthSmallest() {
    const k = kthValue;
    const ordinal = getOrdinalSuffix(k);
    
    // Check if array needs sorting
    if (!isArraySorted(myArray)) {
        _notify.warning('Array is not sorted. Auto-sorting for kth smallest...');
        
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
        
        // Highlight that array was sorted
        setTimeout(() => {
            myArray.forEach((_, index) => {
                highlightElement(index, 'update');
            });
            
            // Start kth smallest after sorting animation
            setTimeout(() => {
                findKthSmallestSorted();
            }, 1000);
        }, 500);
        
    } else {
        // Array is already sorted
        findKthSmallestSorted();
    }
}

// NEW: Find Kth Smallest in Sorted Array
function findKthSmallestSorted() {
    const k = kthValue;
    const ordinal = getOrdinalSuffix(k);
    
    // Create visualization container
    const container = document.createElement('div');
    container.className = 'kth-explanation';
    container.innerHTML = `
        <h5>Finding ${k}${ordinal} Smallest Element in Sorted Array</h5>
        <p class="mb-2">In a sorted array, the kth smallest element is simply the element at index k-1</p>
        <div class="algorithm-steps" id="kthSteps"></div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    const oldContent = mainContainer.innerHTML;
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    // Show the array visualization
    const arrayVis = document.createElement('div');
    arrayVis.className = 'array-container';
    arrayVis.id = 'kthArrayVisualization';
    mainContainer.appendChild(arrayVis);
    
    renderArrayInContainer(myArray, 'kthArrayVisualization');
    
    const stepsContainer = document.getElementById('kthSteps');
    
    // Step 1: Explain the approach
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 1:</strong> Array is sorted in ascending order
        </div>
        <div class="algorithm-step">
            <strong>Step 2:</strong> In sorted array, kth smallest element = element at position (k-1)
        </div>
        <div class="algorithm-step">
            <strong>Step 3:</strong> Finding element at index ${k-1}
        </div>
    `;
    
    // Highlight the kth smallest element
    setTimeout(() => {
        const elements = document.querySelectorAll('#kthArrayVisualization .array-element');
        const targetIndex = k - 1;
        
        // Highlight all elements up to the target
        for (let i = 0; i <= targetIndex; i++) {
            setTimeout(() => {
                const valueDiv = elements[i].querySelector('.element-value');
                
                if (i === targetIndex) {
                    valueDiv.classList.add('kth-target');
                    
                    // Final step
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 4:</strong> Found! ${k}${ordinal} smallest element = "${myArray[targetIndex]}" at index ${targetIndex}
                        </div>
                    `;
                    
                    // Display result
                    searchResults.innerHTML = `
                        <div class="alert alert-success">
                            <strong>Success!</strong> ${k}${ordinal} smallest element is <strong>"${myArray[targetIndex]}"</strong> at index ${targetIndex}
                        </div>
                    `;
                    
                    _oplog.success(`Found ${k}${ordinal} smallest element: "${myArray[targetIndex]}"`);
                    
                    // Auto-return after delay
                    setTimeout(() => {
                        returnToOriginalAfterKthOperation();
                    }, 4000);
                    
                } else {
                    valueDiv.classList.add('kth-compared');
                }
            }, i * 800);
        }
    }, 1500);
}

// NEW: Perform Kth Largest Operation
function performKthLargest() {
    const k = kthValue;
    const ordinal = getOrdinalSuffix(k);
    
    // Create visualization container
    const container = document.createElement('div');
    container.className = 'kth-explanation';
    container.innerHTML = `
        <h5>Finding ${k}${ordinal} Largest Element in Unsorted Array</h5>
        <p class="mb-2">Using selection algorithm to find kth largest without fully sorting the array</p>
        <div class="algorithm-steps" id="kthSteps"></div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    const oldContent = mainContainer.innerHTML;
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    // Show the array visualization
    const arrayVis = document.createElement('div');
    arrayVis.className = 'array-container';
    arrayVis.id = 'kthArrayVisualization';
    mainContainer.appendChild(arrayVis);
    
    renderArrayInContainer(myArray, 'kthArrayVisualization');
    
    // Perform kth largest using selection algorithm
    findKthLargestSelection();
}

// NEW: Find Kth Largest using Selection Algorithm
function findKthLargestSelection() {
    const k = kthValue;
    const ordinal = getOrdinalSuffix(k);
    const stepsContainer = document.getElementById('kthSteps');
    const arrayCopy = [...myArray];
    
    // Convert to numbers if possible
    const isNumeric = !arrayCopy.some(item => isNaN(parseFloat(item)));
    
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 1:</strong> kth largest = (n-k+1)th smallest element
        </div>
        <div class="algorithm-step">
            <strong>Step 2:</strong> Using selection algorithm to find element
        </div>
    `;
    
    // Implementation of quickselect algorithm
    performQuickSelect(arrayCopy, 0, arrayCopy.length - 1, arrayCopy.length - k, 0);
}

// NEW: QuickSelect Algorithm with Visualization
function performQuickSelect(arr, left, right, k, depth) {
    const stepsContainer = document.getElementById('kthSteps');
    const currentK = kthValue;
    const ordinal = getOrdinalSuffix(currentK);
    
    if (left === right) {
        // Base case: found the kth largest
        const resultIndex = findOriginalIndex(arr[left]);
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${depth + 3}:</strong> Found! ${currentK}${ordinal} largest element = "${arr[left]}"
            </div>
        `;
        
        // Highlight the result
        setTimeout(() => {
            const elements = document.querySelectorAll('#kthArrayVisualization .array-element');
            const valueDiv = elements[resultIndex].querySelector('.element-value');
            valueDiv.classList.add('kth-target');
            
            // Display result
            searchResults.innerHTML = `
                <div class="alert alert-success">
                    <strong>Success!</strong> ${currentK}${ordinal} largest element is <strong>"${arr[left]}"</strong>
                </div>
            `;
            
            _oplog.success(`Found ${currentK}${ordinal} largest element: "${arr[left]}"`);
            
            // Auto-return after delay
            setTimeout(() => {
                returnToOriginalAfterKthOperation();
            }, 4000);
        }, 1000);
        
        return;
    }
    
    // Choose random pivot
    const pivotIndex = Math.floor(Math.random() * (right - left + 1)) + left;
    const pivotValue = arr[pivotIndex];
    const pivotOriginalIndex = findOriginalIndex(pivotValue);
    
    // Highlight pivot
    setTimeout(() => {
        const elements = document.querySelectorAll('#kthArrayVisualization .array-element');
        const pivotDiv = elements[pivotOriginalIndex].querySelector('.element-value');
        pivotDiv.classList.add('kth-partition');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${depth + 3}:</strong> Selected pivot = "${pivotValue}" at index ${pivotOriginalIndex}
            </div>
        `;
        
        // Partition the array
        setTimeout(() => {
            const partitionIndex = partition(arr, left, right, pivotIndex, depth);
            pivotDiv.classList.remove('kth-partition');
            
            if (k === partitionIndex) {
                // Found the kth element
                const resultIndex = findOriginalIndex(arr[k]);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${depth + 4}:</strong> Partition index equals k - element found!
                    </div>
                `;
                
                // Highlight the result
                const resultDiv = elements[resultIndex].querySelector('.element-value');
                resultDiv.classList.add('kth-target');
                
                // Display result
                searchResults.innerHTML = `
                    <div class="alert alert-success">
                        <strong>Success!</strong> ${currentK}${ordinal} largest element is <strong>"${arr[k]}"</strong>
                    </div>
                `;
                
                _oplog.success(`Found ${currentK}${ordinal} largest element: "${arr[k]}"`);
                
                // Auto-return after delay
                setTimeout(() => {
                    returnToOriginalAfterKthOperation();
                }, 4000);
                
            } else if (k < partitionIndex) {
                // Search left side
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${depth + 4}:</strong> k < partition index, searching left subarray
                    </div>
                `;
                
                performQuickSelect(arr, left, partitionIndex - 1, k, depth + 1);
            } else {
                // Search right side
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${depth + 4}:</strong> k > partition index, searching right subarray
                    </div>
                `;
                
                performQuickSelect(arr, partitionIndex + 1, right, k, depth + 1);
            }
        }, 1500);
    }, 1000);
}

// NEW: Partition Function for QuickSelect
function partition(arr, left, right, pivotIndex, depth) {
    const pivotValue = arr[pivotIndex];
    const stepsContainer = document.getElementById('kthSteps');
    
    // Move pivot to end
    [arr[pivotIndex], arr[right]] = [arr[right], arr[pivotIndex]];
    
    let storeIndex = left;
    
    stepsContainer.innerHTML += `
        <div class="algorithm-step">
            <strong>Partition ${depth + 1}:</strong> Moving elements ≤ "${pivotValue}" to left
        </div>
    `;
    
    for (let i = left; i < right; i++) {
        const shouldSwap = parseFloat(arr[i]) <= parseFloat(pivotValue);
        
        if (shouldSwap) {
            [arr[storeIndex], arr[i]] = [arr[i], arr[storeIndex]];
            storeIndex++;
        }
    }
    
    // Move pivot to its final place
    [arr[storeIndex], arr[right]] = [arr[right], arr[storeIndex]];
    
    return storeIndex;
}

// NEW: Find Original Index of Element
function findOriginalIndex(value) {
    for (let i = 0; i < originalArrayForKth.length; i++) {
        if (originalArrayForKth[i] === value) {
            return i;
        }
    }
    return -1;
}

// NEW: Return to Original after Kth Operation
function returnToOriginalAfterKthOperation() {
    // Reset to original array
    myArray = [...originalArrayForKth];
    originalArrayForKth = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isKthOperationRunning = false;
    kthOperationType = null;
    kthSmallestBtn.disabled = false;
    kthLargestBtn.disabled = false;
    kthElementInput.value = '';
    
    // Show completion message
    _notify.success('Returned to original array after kth element operation');
}
// NEW: Selection Sort Handler
