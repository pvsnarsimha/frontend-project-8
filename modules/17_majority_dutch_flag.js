// ============================================================
// MODULE: MAJORITY & DUTCH FLAG
// FindMajorityElement, DutchNationalFlagSort, ShiftLeftAfterDelete, animations
// Lines in JS block: 14298–15219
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


function handleFindMajorityElement() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isMajoritySearchRunning) {
        _notify.warning('Majority element search is already in progress');
        return;
    }
    
    // Store original array
    originalArrayForMajority = [...myArray];
    
    // Show majority element visualization
    showMajorityElementVisualization();
}
// NEW: Show Majority Element Visualization
function showMajorityElementVisualization() {
    isMajoritySearchRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Boyer-Moore Voting Algorithm - Find Majority Element</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalMajorityArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Algorithm Process</div>
            <div class="transformed-array-container" id="processMajorityArray"></div>
        </div>
        
        <div class="majority-explanation">
            <p class="mb-2"><strong>Boyer-Moore Voting Algorithm:</strong> Finds element appearing more than n/2 times</p>
            <p class="mb-0" id="majorityExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="majorityStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="majoritySteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Current Candidate</div>
            <div class="stats-value" id="currentCandidate">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Current Count</div>
            <div class="stats-value" id="currentCount">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Majority Element</div>
            <div class="stats-value" id="majorityElement">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMajority" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForMajority, 'originalMajorityArray');
    renderArrayInContainer([...originalArrayForMajority], 'processMajorityArray');
    
    performMajorityAlgorithmAnimation();
}
// NEW: Perform Majority Algorithm Animation
function performMajorityAlgorithmAnimation() {
    const originalContainer = document.getElementById('originalMajorityArray');
    const processContainer = document.getElementById('processMajorityArray');
    const explanation = document.getElementById('majorityExplanation');
    const stepsContainer = document.getElementById('majoritySteps');
    const currentCandidate = document.getElementById('currentCandidate');
    const currentCount = document.getElementById('currentCount');
    const majorityElement = document.getElementById('majorityElement');
    const continueButton = document.getElementById('continueAfterMajority');
    
    const arr = [...originalArrayForMajority];
    let candidate = null;
    let count = 0;
    let step = 0;
    
    // Phase 1: Find candidate
    function performPhase1Step(i) {
        if (i >= arr.length) {
            // Phase 1 completed
            explanation.innerHTML = `<strong>Phase 1 Completed!</strong> Candidate found: ${candidate || 'None'}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Phase 1 Complete:</strong> Candidate = ${candidate || 'None'}, Final Count = ${count}
                </div>
            `;
            
            // Proceed to verification phase
            setTimeout(() => {
                performVerificationPhase();
            }, 2000);
            
            return;
        }
        
        step++;
        
        if (step === 1) {
            // First element
            explanation.innerHTML = `Step ${step}: Initialize with first element = "${arr[i]}"`;
            
            candidate = arr[i];
            count = 1;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Initialize candidate = "${candidate}", count = ${count}
                </div>
            `;
            
            updateDisplay();
            highlightCurrentElement(i, 'initialize');
            
        } else {
            explanation.innerHTML = `Step ${step}: Processing element [${i}] = "${arr[i]}"`;
            
            const processElements = processContainer.querySelectorAll('.array-element');
            const currentElement = processElements[i].querySelector('.element-value');
            
            if (count === 0) {
                // New candidate
                explanation.innerHTML = `Step ${step}: Count is 0, new candidate = "${arr[i]}"`;
                
                candidate = arr[i];
                count = 1;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}:</strong> Count was 0 → New candidate = "${candidate}", count = ${count}
                    </div>
                `;
                
                currentElement.classList.add('majority-candidate');
                
            } else if (arr[i] === candidate) {
                // Same candidate, increase count
                explanation.innerHTML = `Step ${step}: Same as candidate, increasing count`;
                
                count++;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}:</strong> Element matches candidate → count++ = ${count}
                    </div>
                `;
                
                currentElement.classList.add('majority-count-increase');
                
            } else {
                // Different element, decrease count
                explanation.innerHTML = `Step ${step}: Different from candidate, decreasing count`;
                
                count--;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}:</strong> Element different → count-- = ${count}
                    </div>
                `;
                
                currentElement.classList.add('majority-count-decrease');
            }
            
            updateDisplay();
            highlightCurrentElement(i, 'process');
        }
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Continue to next element after delay
        setTimeout(() => {
            performPhase1Step(i + 1);
        }, 2000);
    }
    
    // Phase 2: Verify candidate
    function performVerificationPhase() {
        if (candidate === null) {
            explanation.innerHTML = `<strong>No candidate found!</strong> Array has no majority element.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Verification:</strong> No candidate found → No majority element exists
                </div>
            `;
            
            majorityElement.textContent = 'None';
            completeAlgorithm();
            return;
        }
        
        explanation.innerHTML = `<strong>Phase 2:</strong> Verifying candidate "${candidate}"`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Phase 2:</strong> Verify if "${candidate}" appears more than n/2 times (${arr.length}/2 = ${Math.floor(arr.length/2)})
            </div>
        `;
        
        let actualCount = 0;
        let verificationStep = 0;
        
        function performVerificationStep(i) {
            if (i >= arr.length) {
                // Verification completed
                const isMajority = actualCount > Math.floor(arr.length / 2);
                
                if (isMajority) {
                    explanation.innerHTML = `<strong>Verification Complete!</strong> "${candidate}" is majority element (appears ${actualCount} times > ${Math.floor(arr.length/2)})`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Verification Result:</strong> "${candidate}" appears ${actualCount} times > ${Math.floor(arr.length/2)} → MAJORITY ELEMENT FOUND!
                        </div>
                    `;
                    
                    majorityElement.textContent = `${candidate} (${actualCount} occurrences)`;
                    highlightMajorityElements();
                    
                } else {
                    explanation.innerHTML = `<strong>Verification Complete!</strong> "${candidate}" is not majority element (appears ${actualCount} times ≤ ${Math.floor(arr.length/2)})`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Verification Result:</strong> "${candidate}" appears ${actualCount} times ≤ ${Math.floor(arr.length/2)} → NO MAJORITY ELEMENT
                        </div>
                    `;
                    
                    majorityElement.textContent = 'None';
                }
                
                completeAlgorithm();
                return;
            }
            
            verificationStep++;
            
            if (arr[i] === candidate) {
                actualCount++;
                
                explanation.innerHTML = `Verification Step ${verificationStep}: [${i}] = "${arr[i]}" matches candidate → count = ${actualCount}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step ${arr[i] === candidate ? 'active' : ''}">
                        <strong>Verification ${verificationStep}:</strong> [${i}] = "${arr[i]}" ${arr[i] === candidate ? 'MATCHES' : 'different'} → count = ${actualCount}
                    </div>
                `;
                
                const processElements = processContainer.querySelectorAll('.array-element');
                processElements[i].querySelector('.element-value').classList.add('majority-current');
            }
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Continue to next element after delay
            setTimeout(() => {
                performVerificationStep(i + 1);
            }, 1500);
        }
        
        performVerificationStep(0);
    }
    
    function highlightCurrentElement(index, phase) {
        const processElements = processContainer.querySelectorAll('.array-element');
        
        // Remove previous highlights
        processElements.forEach(el => {
            const valueDiv = el.querySelector('.element-value');
            valueDiv.classList.remove(
                'majority-current', 
                'majority-candidate', 
                'majority-count-increase', 
                'majority-count-decrease'
            );
        });
        
        // Highlight current element
        if (index < processElements.length) {
            const currentElement = processElements[index].querySelector('.element-value');
            currentElement.classList.add('majority-current');
        }
        
        // Highlight candidate elements
        if (candidate) {
            processElements.forEach((el, i) => {
                if (i <= index && arr[i] === candidate) {
                    el.querySelector('.element-value').classList.add('majority-candidate');
                }
            });
        }
    }
    
    function highlightMajorityElements() {
        const processElements = processContainer.querySelectorAll('.array-element');
        
        processElements.forEach((el, i) => {
            if (arr[i] === candidate) {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('majority-found');
                }, (i * 100));
            }
        });
    }
    
    function updateDisplay() {
        currentCandidate.textContent = candidate || '-';
        currentCount.textContent = count;
    }
    
    function completeAlgorithm() {
        continueButton.style.display = 'block';
        
        // Auto-return to original after 5 seconds
        setTimeout(() => {
            returnToOriginalAfterMajority();
        }, 5000);
        
        continueButton.addEventListener('click', returnToOriginalAfterMajority);
    }
    
    // Start phase 1
    performPhase1Step(0);
}
// NEW: Return to Original after Majority Search
function returnToOriginalAfterMajority() {
    // Reset to original array
    myArray = [...originalArrayForMajority];
    originalArrayForMajority = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMajoritySearchRunning = false;
    
    _oplog.info('Majority element search completed - returned to original array');
    _notify.success('Returned to original array after majority element search');
}
// NEW: Dutch National Flag Sort Handler
function handleDutchNationalFlagSort() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isDutchSortRunning) {
        _notify.warning('A Dutch National Flag sort is already in progress');
        return;
    }
    
    // Validate that array contains only 0s, 1s, and 2s
    let isValid = true;
    for (let i = 0; i < myArray.length; i++) {
        const value = myArray[i].toString().trim();
        if (value !== '0' && value !== '1' && value !== '2') {
            isValid = false;
            break;
        }
    }
    
    if (!isValid) {
        _notify.show('Please enter elements containing only 0s, 1s, and 2s', 'danger');
        return;
    }
    
    isDutchSortRunning = true;
    sortDutchNationalFlagBtn.disabled = true;
    
    // Store original array
    originalArrayForDutch = [...myArray];
    
    // Show Dutch National Flag visualization
    showDutchNationalFlagVisualization();
}
// NEW: Show Dutch National Flag Visualization
function showDutchNationalFlagVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Dutch National Flag Problem - Sort 0s, 1s, 2s</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array (0s, 1s, 2s)</div>
            <div class="original-array-container" id="originalDutchArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-flag"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Sorted Array (Three-Pointer Technique)</div>
            <div class="transformed-array-container" id="transformedDutchArray"></div>
        </div>
        
        <div class="dutch-explanation">
            <p class="mb-2"><strong>Dutch National Flag Algorithm:</strong> Sort array in single pass using three pointers (low, mid, high)</p>
            <p class="mb-0" id="dutchExplanation">Starting Dutch National Flag sort...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="dutchStepsContainer">
            <h6 class="text-center">Three-Pointer Technique Steps</h6>
            <div class="steps-container" id="dutchSteps"></div>
        </div>
        
        <div class="pointers-info mt-3" id="pointersInfo">
            <div class="row text-center">
                <div class="col-4">
                    <div class="pointer-item dutch-low p-2 rounded">Low Pointer</div>
                </div>
                <div class="col-4">
                    <div class="pointer-item dutch-mid p-2 rounded">Mid Pointer</div>
                </div>
                <div class="col-4">
                    <div class="pointer-item dutch-high p-2 rounded">High Pointer</div>
                </div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterDutchSort" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForDutch, 'originalDutchArray');
    renderArrayInContainer([...originalArrayForDutch], 'transformedDutchArray');
    
    performDutchNationalFlagSort();
}
// NEW: Perform Dutch National Flag Sort with Visualization
function performDutchNationalFlagSort() {
    const originalContainer = document.getElementById('originalDutchArray');
    const transformedContainer = document.getElementById('transformedDutchArray');
    const explanation = document.getElementById('dutchExplanation');
    const stepsContainer = document.getElementById('dutchSteps');
    const continueButton = document.getElementById('continueAfterDutchSort');
    
    const array = [...originalArrayForDutch].map(val => parseInt(val));
    let low = 0;
    let mid = 0;
    let high = array.length - 1;
    let stepCount = 0;
    
    function performDutchStep() {
        if (mid > high) {
            // Sorting completed
            explanation.innerHTML = `<strong>Dutch National Flag Sort Completed!</strong> Array sorted in single pass.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${++stepCount}:</strong> Sorting Complete! All elements are in correct positions.
                </div>
            `;
            
            // Highlight all elements as sorted
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                const valueDiv = el.querySelector('.element-value');
                setTimeout(() => {
                    valueDiv.classList.add('dutch-sorted');
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return to original after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterDutchSort();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterDutchSort);
            
            return;
        }
        
        stepCount++;
        const currentValue = array[mid];
        
        // Update pointers visualization
        updateDutchPointers(low, mid, high);
        
        switch (currentValue) {
            case 0:
                // Swap array[low] and array[mid], increment both
                explanation.innerHTML = `Step ${stepCount}: Found 0 at mid=${mid}. Swapping with low=${low}`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${stepCount}:</strong> array[${mid}] = 0 → Swap with array[${low}] → low++, mid++
                    </div>
                `;
                
                performDutchSwap(low, mid, () => {
                    // Perform the swap
                    [array[low], array[mid]] = [array[mid], array[low]];
                    low++;
                    mid++;
                    setTimeout(performDutchStep, 1500);
                });
                break;
                
            case 1:
                // Just increment mid
                explanation.innerHTML = `Step ${stepCount}: Found 1 at mid=${mid}. No swap needed, mid++`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${stepCount}:</strong> array[${mid}] = 1 → No swap needed → mid++
                    </div>
                `;
                
                // Highlight mid element as correct (1)
                const elements = transformedContainer.querySelectorAll('.array-element');
                const midElement = elements[mid].querySelector('.element-value');
                midElement.classList.add('dutch-mid');
                
                setTimeout(() => {
                    midElement.classList.remove('dutch-mid');
                    mid++;
                    performDutchStep();
                }, 1000);
                break;
                
            case 2:
                // Swap array[mid] and array[high], decrement high
                explanation.innerHTML = `Step ${stepCount}: Found 2 at mid=${mid}. Swapping with high=${high}`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${stepCount}:</strong> array[${mid}] = 2 → Swap with array[${high}] → high--
                    </div>
                `;
                
                performDutchSwap(mid, high, () => {
                    // Perform the swap
                    [array[mid], array[high]] = [array[high], array[mid]];
                    high--;
                    setTimeout(performDutchStep, 1500);
                });
                break;
        }
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }
    
    function performDutchSwap(i, j, callback) {
        const elements = transformedContainer.querySelectorAll('.array-element');
        const elementI = elements[i].querySelector('.element-value');
        const elementJ = elements[j].querySelector('.element-value');
        
        elementI.classList.add('dutch-swap');
        elementJ.classList.add('dutch-swap');
        
        // Calculate swap distance for animation
        const rectI = elements[i].getBoundingClientRect();
        const rectJ = elements[j].getBoundingClientRect();
        const swapDistance = rectJ.left - rectI.left;
        
        elementI.style.setProperty('--swap-distance', `${swapDistance}px`);
        elementJ.style.setProperty('--swap-distance', `-${swapDistance}px`);
        
        setTimeout(() => {
            elementI.classList.add('swap-animation');
            elementJ.classList.add('swap-animation');
            
            setTimeout(() => {
                // Update the transformed array display
                renderArrayInContainer(array.map(val => val.toString()), 'transformedDutchArray');
                
                // Remove swap highlights
                elementI.classList.remove('dutch-swap', 'swap-animation');
                elementJ.classList.remove('dutch-swap', 'swap-animation');
                
                callback();
            }, 1000);
        }, 500);
    }
    
    function updateDutchPointers(low, mid, high) {
        const elements = transformedContainer.querySelectorAll('.array-element');
        
        // Reset all pointer highlights
        elements.forEach(el => {
            const valueDiv = el.querySelector('.element-value');
            valueDiv.classList.remove('dutch-low', 'dutch-mid', 'dutch-high');
        });
        
        // Highlight current pointers
        if (low < elements.length) {
            elements[low].querySelector('.element-value').classList.add('dutch-low');
        }
        if (mid < elements.length) {
            elements[mid].querySelector('.element-value').classList.add('dutch-mid');
        }
        if (high < elements.length && high >= 0) {
            elements[high].querySelector('.element-value').classList.add('dutch-high');
        }
    }
    
    // Start the Dutch National Flag sort
    performDutchStep();
}
// NEW: Return to Original after Dutch National Flag Sort
function returnToOriginalAfterDutchSort() {
    // Reset to original array
    myArray = [...originalArrayForDutch];
    originalArrayForDutch = [];
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isDutchSortRunning = false;
    sortDutchNationalFlagBtn.disabled = false;
    
    // Show original positions with animation
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
    
    _oplog.info('Dutch National Flag sort demonstration completed - returned to original array');
    _notify.success('Returned to original array after Dutch National Flag sort');
}
// NEW: Shift Left After Deletion Handler
function handleShiftLeftAfterDelete() {
    const index = parseInt(shiftDeleteIndex.value);
    
    // Validation
    if (isNaN(index) || index < 0 || index >= myArray.length) {
        _notify.danger(`Please enter a valid index between 0 and ${myArray.length - 1}`);
        shiftDeleteIndex.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isShiftDeleteRunning) {
        _notify.warning('A shift delete operation is already in progress');
        return;
    }
    
    isShiftDeleteRunning = true;
    shiftLeftAfterDeleteBtn.disabled = true;
    
    // Store original array
    originalArrayBeforeShiftDelete = [...myArray];
    
    // Show shift delete visualization
    showShiftDeleteVisualization(index);
}
// NEW: Show Shift Delete Visualization
function showShiftDeleteVisualization(index) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Shift Left After Deletion</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalShiftDeleteArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After Deletion & Shift Left</div>
            <div class="transformed-array-container" id="transformedShiftDeleteArray"></div>
        </div>
        
        <div class="shift-delete-explanation">
            <p class="mb-2"><strong>Operation:</strong> Delete element at index ${index} and shift all subsequent elements left</p>
            <p class="mb-0" id="shiftDeleteExplanation">Starting shift left after deletion...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="shiftDeleteStepsContainer">
            <h6 class="text-center">Shift Left After Deletion Steps</h6>
            <div class="steps-container" id="shiftDeleteSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterShiftDelete" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayBeforeShiftDelete, 'originalShiftDeleteArray');
    renderArrayInContainer([...originalArrayBeforeShiftDelete], 'transformedShiftDeleteArray');
    
    performShiftDeleteAnimation(index);
}
// NEW: Perform Shift Delete Animation
function performShiftDeleteAnimation(index) {
    const originalContainer = document.getElementById('originalShiftDeleteArray');
    const transformedContainer = document.getElementById('transformedShiftDeleteArray');
    const explanation = document.getElementById('shiftDeleteExplanation');
    const stepsContainer = document.getElementById('shiftDeleteSteps');
    const continueButton = document.getElementById('continueAfterShiftDelete');
    
    const array = [...originalArrayBeforeShiftDelete];
    const deletedValue = array[index];
    let currentStep = 0;
    
    function performShiftDeleteStep() {
        if (currentStep === 0) {
            // Step 1: Highlight the element to be deleted
            explanation.innerHTML = `<strong>Step 1:</strong> Identify element at index ${index} for deletion`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Mark element at index ${index} ("${deletedValue}") for deletion
                </div>
            `;
            
            const originalElements = originalContainer.querySelectorAll('.array-element');
            const targetElement = originalElements[index].querySelector('.element-value');
            targetElement.classList.add('shift-delete-target');
            
            currentStep++;
            setTimeout(performShiftDeleteStep, 1500);
            
        } else if (currentStep === 1) {
            // Step 2: Show deletion and start shifting
            explanation.innerHTML = `<strong>Step 2:</strong> Delete element and begin shifting left`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 2:</strong> Remove element at index ${index} - creating gap
                </div>
            `;
            
            // Create new array with the element removed
            const newArray = [...array];
            newArray.splice(index, 1);
            
            // Update transformed array (show gap or placeholder)
            const tempArray = [...array];
            tempArray[index] = '❌'; // Show deletion marker
            renderArrayInContainer(tempArray, 'transformedShiftDeleteArray');
            
            // Highlight the deletion
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const deletedElement = transformedElements[index].querySelector('.element-value');
            deletedElement.classList.add('shift-delete-target');
            
            currentStep++;
            setTimeout(performShiftDeleteStep, 1500);
            
        } else if (currentStep === 2) {
            // Step 3: Animate shifting of each subsequent element
            explanation.innerHTML = `<strong>Step 3:</strong> Shifting elements left to fill the gap`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 3:</strong> Shift elements from index ${index + 1} to ${array.length - 1} left by one position
                </div>
            `;
            
            animateElementShifting(index, array, stepsContainer, explanation, () => {
                currentStep++;
                performShiftDeleteStep();
            });
            
        } else if (currentStep === 3) {
            // Step 4: Show final result
            explanation.innerHTML = `<strong>Step 4:</strong> Shift left completed - array size reduced by 1`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 4:</strong> Final array after deletion and shift left operation
                </div>
            `;
            
            // Show final array
            const finalArray = [...array];
            finalArray.splice(index, 1);
            renderArrayInContainer(finalArray, 'transformedShiftDeleteArray');
            
            // Highlight all shifted elements
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            for (let i = index; i < transformedElements.length; i++) {
                const valueDiv = transformedElements[i].querySelector('.element-value');
                setTimeout(() => {
                    valueDiv.classList.add('shift-left-completed');
                }, i * 100);
            }
            
            // Update the actual array
            myArray = finalArray;
            updateStats();
            
            _oplog.warning(`Deleted element at index ${index} ("${deletedValue}") and shifted left`);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterShiftDelete();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterShiftDelete);
        }
    }
    
    // Start the animation
    performShiftDeleteStep();
}
// NEW: Animate Element Shifting
function animateElementShifting(startIndex, originalArray, stepsContainer, explanation, callback) {
    const transformedContainer = document.getElementById('transformedShiftDeleteArray');
    const n = originalArray.length;
    
    let currentShiftIndex = startIndex + 1;
    
    function shiftNextElement() {
        if (currentShiftIndex >= n) {
            // All elements shifted
            callback();
            return;
        }
        
        explanation.innerHTML = `<strong>Step 3:</strong> Shifting element from index ${currentShiftIndex} to ${currentShiftIndex - 1}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Shift:</strong> Move element "${originalArray[currentShiftIndex]}" from index ${currentShiftIndex} to ${currentShiftIndex - 1}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Create temporary array showing current shift
        const tempArray = [...originalArray];
        for (let i = startIndex; i < currentShiftIndex; i++) {
            tempArray[i] = originalArray[i + 1];
        }
        tempArray[currentShiftIndex] = '___'; // Show empty slot
        
        renderArrayInContainer(tempArray, 'transformedShiftDeleteArray');
        
        // Highlight the moving element
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        if (currentShiftIndex - 1 < transformedElements.length) {
            const movingElement = transformedElements[currentShiftIndex - 1].querySelector('.element-value');
            movingElement.classList.add('shift-left-moving');
        }
        
        currentShiftIndex++;
        setTimeout(shiftNextElement, 1000);
    }
    
    shiftNextElement();
}
// NEW: Return to Original after Shift Delete
function returnToOriginalAfterShiftDelete() {
    // Reset to original array
    myArray = [...originalArrayBeforeShiftDelete];
    originalArrayBeforeShiftDelete = [];
    
    // Remove dual visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isShiftDeleteRunning = false;
    shiftLeftAfterDeleteBtn.disabled = false;
    shiftDeleteIndex.value = '';
    
    // Show original array with animation
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
    
    _oplog.info('Returned to original array after shift delete demonstration');
    _notify.success('Returned to original array');
}
// NEW: Find Pivot in Rotated Array Handler
