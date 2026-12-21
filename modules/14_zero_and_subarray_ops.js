// ============================================================
// MODULE: ZERO MOVEMENT & SUBARRAY OPS
// MoveZeros, CountSubarrays, GenerateSubarrays
// Lines in JS block: 12127–12595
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


function handleMoveZeros(direction) {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isZeroMovementRunning) {
        _notify.warning('A zero movement operation is already in progress');
        return;
    }
    
    // Store original array
    originalArrayForZeroMovement = [...myArray];
    
    // Show zero movement visualization
    showZeroMovementVisualization(direction);
}

// NEW: Show Zero Movement Visualization
function showZeroMovementVisualization(direction) {
    isZeroMovementRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Move Zeros to ${direction === 'end' ? 'End' : 'Front'}</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalZeroArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After Moving Zeros</div>
            <div class="transformed-array-container" id="transformedZeroArray"></div>
        </div>
        
        <div class="zero-movement-explanation">
            <p class="mb-2"><strong>Zero Movement:</strong> Moving all zero elements to the ${direction === 'end' ? 'end' : 'front'} while maintaining relative order of non-zero elements</p>
            <p class="mb-0" id="zeroMovementExplanation">Initializing zero movement...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="zeroMovementStepsContainer">
            <h6 class="text-center">Zero Movement Steps</h6>
            <div class="steps-container" id="zeroMovementSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterZeroMovement" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForZeroMovement, 'originalZeroArray');
    renderArrayInContainer([...originalArrayForZeroMovement], 'transformedZeroArray');
    
    performZeroMovementAnimation(direction);
}

// NEW: Perform Zero Movement Animation
function performZeroMovementAnimation(direction) {
    const originalContainer = document.getElementById('originalZeroArray');
    const transformedContainer = document.getElementById('transformedZeroArray');
    const explanation = document.getElementById('zeroMovementExplanation');
    const stepsContainer = document.getElementById('zeroMovementSteps');
    const continueButton = document.getElementById('continueAfterZeroMovement');
    
    let array = [...originalArrayForZeroMovement];
    let step = 0;
    
    // Count zeros
    const zeroCount = array.filter(val => val === '0' || val === 0).length;
    
    function performZeroMovementStep() {
        if (step === 0) {
            // Initial step - identify zeros
            explanation.innerHTML = `Step ${step + 1}: Identifying zero elements in the array`;
            
            // Highlight all zero elements
            const originalElements = originalContainer.querySelectorAll('.array-element');
            array.forEach((val, index) => {
                if (val === '0' || val === 0) {
                    const element = originalElements[index].querySelector('.element-value');
                    element.classList.add('zero-element');
                }
            });
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step + 1}:</strong> Found ${zeroCount} zero element(s) in the array
                </div>
            `;
            
            step++;
            setTimeout(performZeroMovementStep, 1500);
            
        } else if (step === 1) {
            // Show the movement strategy
            explanation.innerHTML = `Step ${step + 1}: Strategy - Move all zeros to the ${direction === 'end' ? 'end' : 'front'} while maintaining order of non-zero elements`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step + 1}:</strong> Using two-pointer approach to move zeros
                </div>
            `;
            
            step++;
            setTimeout(performZeroMovementStep, 1500);
            
        } else {
            // Perform the actual zero movement
            if (direction === 'end') {
                moveZerosToEndWithAnimation();
            } else {
                moveZerosToFrontWithAnimation();
            }
        }
    }
    
    // NEW: Move Zeros to End with Animation
    function moveZerosToEndWithAnimation() {
        let writePointer = 0;
        let zeroPointer = array.length - 1;
        let currentIndex = 0;
        
        function moveNextZero() {
            if (currentIndex >= array.length) {
                // Movement completed
                explanation.innerHTML = `<strong>Zero Movement Completed!</strong> All ${zeroCount} zero(s) moved to the end`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> All zeros moved to the end successfully
                    </div>
                `;
                
                // Highlight the final result
                const transformedElements = transformedContainer.querySelectorAll('.array-element');
                for (let i = array.length - zeroCount; i < array.length; i++) {
                    transformedElements[i].querySelector('.element-value').classList.add('zero-element');
                }
                
                continueButton.style.display = 'block';
                
                // Auto-return after 5 seconds
                setTimeout(() => {
                    returnToOriginalAfterZeroMovement();
                }, 5000);
                
                continueButton.addEventListener('click', returnToOriginalAfterZeroMovement);
                
                return;
            }
            
            const currentValue = array[currentIndex];
            const isZero = currentValue === '0' || currentValue === 0;
            
            explanation.innerHTML = `Step ${step + 1}: Processing element at index ${currentIndex} = "${currentValue}"`;
            
            // Highlight current element
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const currentElement = transformedElements[currentIndex].querySelector('.element-value');
            currentElement.classList.add('zero-movement-current');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${!isZero ? 'active' : ''}">
                    <strong>Step ${step + 1}:</strong> [${currentIndex}]="${currentValue}" - ${isZero ? 'Zero found, will move to end' : 'Non-zero, keeping in position'}
                </div>
            `;
            
            setTimeout(() => {
                currentElement.classList.remove('zero-movement-current');
                
                if (!isZero) {
                    // Non-zero element - keep it in position
                    if (writePointer !== currentIndex) {
                        // Move non-zero element to writePointer position
                        array[writePointer] = array[currentIndex];
                        array[currentIndex] = '0'; // Temporarily mark as zero for visualization
                        
                        // Update transformed array
                        renderArrayInContainer([...array], 'transformedZeroArray');
                        
                        // Highlight the movement
                        const newElement = transformedContainer.querySelectorAll('.array-element')[writePointer].querySelector('.element-value');
                        newElement.classList.add('zero-movement-target');
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Move:</strong> Moved non-zero element "${currentValue}" from [${currentIndex}] to [${writePointer}]
                            </div>
                        `;
                        
                        writePointer++;
                    } else {
                        writePointer++;
                    }
                } else {
                    // Zero element - it will naturally move to end as we shift non-zeros left
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Zero:</strong> Zero element at [${currentIndex}] will be moved to end
                        </div>
                    `;
                }
                
                currentIndex++;
                step++;
                
                // Continue to next element
                moveNextZero();
            }, 1500);
        }
        
        // Start moving zeros to end
        moveNextZero();
    }
    
    // NEW: Move Zeros to Front with Animation
    function moveZerosToFrontWithAnimation() {
        let writePointer = array.length - 1;
        let currentIndex = array.length - 1;
        
        function moveNextZero() {
            if (currentIndex < 0) {
                // Movement completed
                explanation.innerHTML = `<strong>Zero Movement Completed!</strong> All ${zeroCount} zero(s) moved to the front`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> All zeros moved to the front successfully
                    </div>
                `;
                
                // Highlight the final result
                const transformedElements = transformedContainer.querySelectorAll('.array-element');
                for (let i = 0; i < zeroCount; i++) {
                    transformedElements[i].querySelector('.element-value').classList.add('zero-element');
                }
                
                continueButton.style.display = 'block';
                
                // Auto-return after 5 seconds
                setTimeout(() => {
                    returnToOriginalAfterZeroMovement();
                }, 5000);
                
                continueButton.addEventListener('click', returnToOriginalAfterZeroMovement);
                
                return;
            }
            
            const currentValue = array[currentIndex];
            const isZero = currentValue === '0' || currentValue === 0;
            
            explanation.innerHTML = `Step ${step + 1}: Processing element at index ${currentIndex} = "${currentValue}"`;
            
            // Highlight current element
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            const currentElement = transformedElements[currentIndex].querySelector('.element-value');
            currentElement.classList.add('zero-movement-current');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${!isZero ? 'active' : ''}">
                    <strong>Step ${step + 1}:</strong> [${currentIndex}]="${currentValue}" - ${isZero ? 'Zero found, will move to front' : 'Non-zero, keeping in position'}
                </div>
            `;
            
            setTimeout(() => {
                currentElement.classList.remove('zero-movement-current');
                
                if (!isZero) {
                    // Non-zero element - move it to the writePointer position
                    if (writePointer !== currentIndex) {
                        array[writePointer] = array[currentIndex];
                        array[currentIndex] = '0'; // Temporarily mark as zero for visualization
                        
                        // Update transformed array
                        renderArrayInContainer([...array], 'transformedZeroArray');
                        
                        // Highlight the movement
                        const newElement = transformedContainer.querySelectorAll('.array-element')[writePointer].querySelector('.element-value');
                        newElement.classList.add('zero-movement-target');
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Move:</strong> Moved non-zero element "${currentValue}" from [${currentIndex}] to [${writePointer}]
                            </div>
                        `;
                        
                        writePointer--;
                    } else {
                        writePointer--;
                    }
                } else {
                    // Zero element - it will naturally move to front as we shift non-zeros right
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Zero:</strong> Zero element at [${currentIndex}] will be moved to front
                        </div>
                    `;
                }
                
                currentIndex--;
                step++;
                
                // Continue to next element
                moveNextZero();
            }, 1500);
        }
        
        // Start moving zeros to front
        moveNextZero();
    }
    
    // Start zero movement process
    performZeroMovementStep();
}

// NEW: Return to Original after Zero Movement
function returnToOriginalAfterZeroMovement() {
    // Reset to original array
    myArray = [...originalArrayForZeroMovement];
    originalArrayForZeroMovement = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isZeroMovementRunning = false;
    
    _oplog.info('Zero movement completed - returned to original array');
    _notify.success('Returned to original array after zero movement');
}
// NEW: Count Subarrays Handler
function handleCountSubarrays() {
    const input = subarrayInput.value.trim();
    
    if (input === '') {
        // Use current array if no input provided
        if (myArray.length === 0) {
            _notify.warning('Please enter array values or add elements to the array');
            return;
        }
        processSubarrayCalculation(myArray);
        return;
    }
    
    // Parse input string (comma-separated values)
    const inputArray = input.split(',').map(item => item.trim()).filter(item => item !== '');
    
    if (inputArray.length === 0) {
        _notify.danger('Please enter valid array values');
        subarrayInput.focus();
        return;
    }
    
    processSubarrayCalculation(inputArray);
}

// NEW: Generate Subarrays Handler
function handleGenerateSubarrays() {
    const input = subarrayInput.value.trim();
    let targetArray;
    
    if (input === '') {
        // Use current array if no input provided
        if (myArray.length === 0) {
            _notify.warning('Please enter array values or add elements to the array');
            return;
        }
        targetArray = myArray;
    } else {
        // Parse input string
        targetArray = input.split(',').map(item => item.trim()).filter(item => item !== '');
    }
    
    if (targetArray.length === 0) {
        _notify.danger('Please enter valid array values');
        return;
    }
    
    generateAllSubarrays(targetArray);
}

// NEW: Process subarray calculation
function processSubarrayCalculation(array) {
    const totalSubarrays = calculateTotalSubarrays(array.length);
    
    // Show results section
    subarraysResults.style.display = 'block';
    subarrayCount.textContent = totalSubarrays;
    
    // Update input field to show the array being used
    subarrayInput.value = array.join(', ');
    
    _oplog.log(`Calculated subarrays for [${array.join(', ')}] - total: ${totalSubarrays}`, 'info');
    _notify.success(`Total subarrays: ${totalSubarrays}`);
}

// NEW: Generate and display all subarrays
function generateAllSubarrays(array) {
    const allSubarrays = getAllSubarrays(array);
    const totalSubarrays = allSubarrays.length;
    
    // Show results section
    subarraysResults.style.display = 'block';
    subarrayCount.textContent = totalSubarrays;
    
    // Display all subarrays
    let subarraysHTML = '<div class="subarrays-container" style="max-height: 300px; overflow-y: auto;">';
    subarraysHTML += '<p><strong>All Subarrays:</strong></p>';
    subarraysHTML += '<div class="d-flex flex-wrap gap-2">';
    
    allSubarrays.forEach((subarray, index) => {
        subarraysHTML += `
            <div class="subarray-item bg-primary rounded px-2 py-1 small">
                [${subarray.join(', ')}]
            </div>
        `;
    });
    
    subarraysHTML += '</div></div>';
    subarraysList.innerHTML = subarraysHTML;
    
    // Update input field to show the array being used
    subarrayInput.value = array.join(', ');
    
    _oplog.log(`Generated ${totalSubarrays} subarrays for [${array.join(', ')}]`, 'success');
    _notify.success(`Generated ${totalSubarrays} subarrays`);
}

// NEW: Calculate total number of subarrays
function calculateTotalSubarrays(n) {
    // Formula: n*(n+1)/2
    return n * (n + 1) / 2;
}

// NEW: Generate all possible subarrays
function getAllSubarrays(array) {
    const subarrays = [];
    const n = array.length;
    
    // Pick starting point
    for (let i = 0; i < n; i++) {
        // Pick ending point
        for (let j = i; j < n; j++) {
            // Get subarray from i to j
            const subarray = [];
            for (let k = i; k <= j; k++) {
                subarray.push(array[k]);
            }
            subarrays.push(subarray);
        }
    }
    
    return subarrays;
}
// NEW: Rearrange Positive and Negative Values Handler
