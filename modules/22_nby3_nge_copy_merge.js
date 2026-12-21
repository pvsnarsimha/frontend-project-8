// ============================================================
// MODULE: N/3 ELEMENTS / NGE / SHALLOW COPY / IN-PLACE MERGE SORT / INSERT SORTED
// FindNBy3Elements, NextGreaterElement, ShallowCopy, InPlaceMergeSort, InsertSorted
// Lines in JS block: 17782–19611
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


function handleFindNBy3Elements() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isNBy3OperationRunning) {
        _notify.warning('An n/3 elements operation is already in progress');
        return;
    }
    
    isNBy3OperationRunning = true;
    findNBy3ElementsBtn.disabled = true;
    
    // Store original array
    originalArrayForNBy3 = [...myArray];
    
    // Show n/3 elements visualization
    showNBy3ElementsVisualization();
}

// NEW: Show N/3 Elements Visualization
function showNBy3ElementsVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Elements Appearing More Than n/3 Times</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array (n = ${myArray.length}, n/3 = ${Math.floor(myArray.length/3)})</div>
            <div class="original-array-container" id="originalN3Array"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Boyer-Moore Majority Vote Algorithm</div>
            <div class="transformed-array-container" id="transformedN3Array"></div>
        </div>
        
        <div class="n3-explanation">
            <p class="mb-2"><strong>Boyer-Moore Majority Vote Algorithm:</strong> Finds elements that appear more than n/3 times using O(1) space</p>
            <p class="mb-0" id="n3AlgorithmExplanation">Initializing algorithm with two candidates and counts...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="n3StepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="n3Steps"></div>
        </div>
        
        <div class="candidates-display mt-3" id="candidatesDisplay">
            <h6 class="text-center">Current Candidates</h6>
            <div class="d-flex justify-content-center gap-3" id="candidatesContainer"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterN3" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForNBy3, 'originalN3Array');
    renderArrayInContainer([...originalArrayForNBy3], 'transformedN3Array');
    
    performNBy3AlgorithmAnimation();
}

// NEW: Perform N/3 Algorithm Animation
function performNBy3AlgorithmAnimation() {
    const transformedContainer = document.getElementById('transformedN3Array');
    const n3Steps = document.getElementById('n3Steps');
    const n3AlgorithmExplanation = document.getElementById('n3AlgorithmExplanation');
    const candidatesContainer = document.getElementById('candidatesContainer');
    const continueButton = document.getElementById('continueAfterN3');
    
    let candidate1 = null, candidate2 = null;
    let count1 = 0, count2 = 0;
    let currentIndex = 0;
    let foundElements = [];
    
    // Initialize candidates display
    function updateCandidatesDisplay() {
        candidatesContainer.innerHTML = '';
        
        if (candidate1 !== null) {
            const candidate1Element = document.createElement('div');
            candidate1Element.className = 'stats-card';
            candidate1Element.innerHTML = `
                <div>Candidate 1</div>
                <div class="stats-value">${candidate1}</div>
                <div>Count: ${count1}</div>
            `;
            candidatesContainer.appendChild(candidate1Element);
        }
        
        if (candidate2 !== null) {
            const candidate2Element = document.createElement('div');
            candidate2Element.className = 'stats-card';
            candidate2Element.innerHTML = `
                <div>Candidate 2</div>
                <div class="stats-value">${candidate2}</div>
                <div>Count: ${count2}</div>
            `;
            candidatesContainer.appendChild(candidate2Element);
        }
    }
    
    // Perform one step of the algorithm
    function performStep() {
        if (currentIndex >= myArray.length) {
            // Algorithm completed - verify candidates
            n3Steps.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${currentIndex + 1}:</strong> Algorithm completed. Verifying candidates...
                </div>
            `;
            
            n3AlgorithmExplanation.textContent = 'Algorithm completed. Now verifying if candidates appear more than n/3 times...';
            
            setTimeout(() => {
                verifyCandidates();
            }, 1500);
            return;
        }
        
        const currentElement = myArray[currentIndex];
        const elements = transformedContainer.querySelectorAll('.array-element');
        const currentValueDiv = elements[currentIndex].querySelector('.element-value');
        
        // Highlight current element
        currentValueDiv.classList.add('n3-current');
        
        n3Steps.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> Processing element [${currentIndex}] = ${currentElement}
            </div>
        `;
        
        n3Steps.scrollTop = n3Steps.scrollHeight;
        
        setTimeout(() => {
            // Algorithm logic
            if (candidate1 !== null && candidate1 === currentElement) {
                count1++;
                currentValueDiv.classList.remove('n3-current');
                currentValueDiv.classList.add('n3-count-increase', 'n3-candidate-1');
                n3Steps.innerHTML += `
                    <div class="algorithm-step">
                        &nbsp;&nbsp;→ Matches candidate1 (${candidate1}), increasing count1 to ${count1}
                    </div>
                `;
                n3AlgorithmExplanation.textContent = `Element matches candidate1. Increasing count1 to ${count1}`;
            } else if (candidate2 !== null && candidate2 === currentElement) {
                count2++;
                currentValueDiv.classList.remove('n3-current');
                currentValueDiv.classList.add('n3-count-increase', 'n3-candidate-2');
                n3Steps.innerHTML += `
                    <div class="algorithm-step">
                        &nbsp;&nbsp;→ Matches candidate2 (${candidate2}), increasing count2 to ${count2}
                    </div>
                `;
                n3AlgorithmExplanation.textContent = `Element matches candidate2. Increasing count2 to ${count2}`;
            } else if (count1 === 0) {
                candidate1 = currentElement;
                count1 = 1;
                currentValueDiv.classList.remove('n3-current');
                currentValueDiv.classList.add('n3-candidate-1');
                n3Steps.innerHTML += `
                    <div class="algorithm-step">
                        &nbsp;&nbsp;→ count1 is 0, setting candidate1 to ${currentElement} with count1 = 1
                    </div>
                `;
                n3AlgorithmExplanation.textContent = `count1 is 0. Setting candidate1 to ${currentElement}`;
            } else if (count2 === 0) {
                candidate2 = currentElement;
                count2 = 1;
                currentValueDiv.classList.remove('n3-current');
                currentValueDiv.classList.add('n3-candidate-2');
                n3Steps.innerHTML += `
                    <div class="algorithm-step">
                        &nbsp;&nbsp;→ count2 is 0, setting candidate2 to ${currentElement} with count2 = 1
                    </div>
                `;
                n3AlgorithmExplanation.textContent = `count2 is 0. Setting candidate2 to ${currentElement}`;
            } else {
                count1--;
                count2--;
                currentValueDiv.classList.remove('n3-current');
                currentValueDiv.classList.add('n3-count-decrease');
                n3Steps.innerHTML += `
                    <div class="algorithm-step">
                        &nbsp;&nbsp;→ No match, decreasing both counts: count1=${count1}, count2=${count2}
                    </div>
                `;
                n3AlgorithmExplanation.textContent = `No match with candidates. Decreasing both counts: count1=${count1}, count2=${count2}`;
            }
            
            // Update candidates display
            updateCandidatesDisplay();
            
            n3Steps.scrollTop = n3Steps.scrollHeight;
            
            // Remove highlight after animation
            setTimeout(() => {
                currentValueDiv.classList.remove('n3-count-increase', 'n3-count-decrease', 'n3-candidate-1', 'n3-candidate-2');
                
                // Move to next element
                currentIndex++;
                performStep();
            }, 1500);
        }, 1000);
    }
    
    // Verify candidates after algorithm completion
    function verifyCandidates() {
        n3Steps.innerHTML += `
            <div class="algorithm-step active">
                <strong>Verification:</strong> Counting actual occurrences of candidates...
            </div>
        `;
        
        // Count actual occurrences
        let countCandidate1 = 0;
        let countCandidate2 = 0;
        
        for (let i = 0; i < myArray.length; i++) {
            if (candidate1 !== null && myArray[i] === candidate1) countCandidate1++;
            if (candidate2 !== null && myArray[i] === candidate2) countCandidate2++;
        }
        
        const threshold = Math.floor(myArray.length / 3);
        foundElements = [];
        
        if (candidate1 !== null && countCandidate1 > threshold) {
            foundElements.push(candidate1);
        }
        if (candidate2 !== null && countCandidate2 > threshold) {
            foundElements.push(candidate2);
        }
        
        // Highlight found elements
        const elements = transformedContainer.querySelectorAll('.array-element');
        for (let i = 0; i < myArray.length; i++) {
            if (foundElements.includes(myArray[i])) {
                const valueDiv = elements[i].querySelector('.element-value');
                valueDiv.classList.add('n3-found');
            }
        }
        
        // Display results
        if (foundElements.length > 0) {
            n3Steps.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Result:</strong> Found ${foundElements.length} element(s) appearing more than n/3 times: ${foundElements.join(', ')}
                </div>
            `;
            n3AlgorithmExplanation.textContent = `Found ${foundElements.length} element(s) appearing more than n/3 times: ${foundElements.join(', ')}`;
        } else {
            n3Steps.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Result:</strong> No elements found appearing more than n/3 times
                </div>
            `;
            n3AlgorithmExplanation.textContent = 'No elements found appearing more than n/3 times';
        }
        
        // Show continue button
        continueButton.style.display = 'block';
        
        // Auto-proceed after 5 seconds
        const autoProceedTimer = setTimeout(() => {
            proceedAfterN3();
        }, 5000);
        
        // Manual click handler
        continueButton.addEventListener('click', () => {
            clearTimeout(autoProceedTimer);
            proceedAfterN3();
        });
    }
    
    // Proceed after N/3 operation
    function proceedAfterN3() {
        // Reset to original array
        myArray = [...originalArrayForNBy3];
        isNBy3OperationRunning = false;
        findNBy3ElementsBtn.disabled = false;
        
        // Remove dual visualization and return to normal view
        const mainContainer = document.getElementById('arrayContainer');
        mainContainer.innerHTML = '';
        _render.refresh();
        updateStats();
        
        _oplog.log(`Completed n/3 elements search. Found: ${foundElements.length > 0 ? foundElements.join(', ') : 'none'}`, 'success');
        _notify.info(`Returned to original array after n/3 elements search`);
    }
    
    // Start the algorithm
    performStep();
}
// NEW: Next Greater Element Handler
function handleNextGreaterElement() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isNextGreaterElementRunning) {
        _notify.warning('Next Greater Element operation is already in progress');
        return;
    }
    
    isNextGreaterElementRunning = true;
    nextGreaterElementBtn.disabled = true;
    
    // Store original array
    originalArrayForNGE = [...myArray];
    
    // Reset all elements first
    const elements = document.querySelectorAll('.array-element');
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('nge-current', 'nge-processed', 'nge-found', 'nge-no-greater');
    });
    
    // Create dual visualization and start algorithm immediately
    showNextGreaterElementVisualization();
}

// NEW: Show Next Greater Element Visualization
function showNextGreaterElementVisualization() {
    // Create dual container for array and stack
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Next Greater Element Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalArrayNGE"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Result Array (Next Greater Elements)</div>
            <div class="transformed-array-container" id="resultArrayNGE"></div>
        </div>
        
        <div class="stack-container mt-3" id="stackContainerNGE">
            <div class="stack-label">Stack (stores indices)</div>
            <div class="stack-elements" id="stackElements"></div>
        </div>
        
        <div class="nge-explanation mt-3">
            <p class="mb-2"><strong>Algorithm Explanation:</strong></p>
            <p class="mb-1">• Stack stores indices of elements for which we haven't found next greater element yet</p>
            <p class="mb-1">• For each element, we check if it's greater than stack top element</p>
            <p class="mb-1">• If yes, we found next greater element for stack top</p>
            <p class="mb-0">• If no, we push current element index to stack</p>
        </div>
        
        <div class="calculation-steps mt-3" id="calculationStepsNGE">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="stepsContainerNGE"></div>
        </div>
        
        <div class="text-center mt-3">
            <div class="spinner-border text-primary" role="status" id="ngeSpinner">
                <span class="visually-hidden">Processing...</span>
            </div>
            <p class="mt-2 text-info">Algorithm in progress...</p>
        </div>
    `;
    
    // Replace the main array container with dual visualization
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Render original array
    renderArrayInContainer(originalArrayForNGE, 'originalArrayNGE');
    
    // Render empty result array
    const resultArray = new Array(originalArrayForNGE.length).fill(-1);
    renderArrayInContainer(resultArray.map(val => val === -1 ? '?' : val), 'resultArrayNGE');
    
    // Start algorithm immediately after a short delay to allow rendering
    setTimeout(() => {
        performNextGreaterElementAlgorithm();
    }, 500);
}

// NEW: Perform Next Greater Element Algorithm with Visualization
function performNextGreaterElementAlgorithm() {
    const stepsContainer = document.getElementById('stepsContainerNGE');
    const originalContainer = document.getElementById('originalArrayNGE');
    const resultContainer = document.getElementById('resultArrayNGE');
    const stackElements = document.getElementById('stackElements');
    
    const n = originalArrayForNGE.length;
    const result = new Array(n).fill(-1); // Initialize result with -1 (no greater element)
    const stack = []; // Stack to store indices
    let currentIndex = 0;
    let stepCounter = 1;
    
    // Function to update stack visualization
    function updateStackVisualization() {
        stackElements.innerHTML = '';
        
        if (stack.length === 0) {
            const emptyStack = document.createElement('div');
            emptyStack.className = 'stack-element';
            emptyStack.textContent = 'Empty';
            emptyStack.style.background = 'rgba(255,255,255,0.1)';
            stackElements.appendChild(emptyStack);
            return;
        }
        
        // Show stack from top to bottom
        for (let i = stack.length - 1; i >= 0; i--) {
            const stackIndex = stack[i];
            const stackValue = originalArrayForNGE[stackIndex];
            const stackElement = document.createElement('div');
            stackElement.className = 'stack-element';
            stackElement.textContent = `[${stackIndex}]: ${stackValue}`;
            stackElements.appendChild(stackElement);
        }
    }
    
    // Function to perform one algorithm step
    function performStep() {
        if (currentIndex >= n) {
            // Algorithm completed
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${stepCounter}:</strong> All array elements processed!
                </div>
            `;
            
            // Process remaining elements in stack
            processRemainingStack();
            return;
        }
        
        const currentValue = originalArrayForNGE[currentIndex];
        
        // Highlight current element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentIndex];
        const currentValueDiv = currentElement.querySelector('.element-value');
        currentValueDiv.classList.add('nge-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${stepCounter}:</strong> Processing index ${currentIndex} (value: ${currentValue})
            </div>
        `;
        
        stepCounter++;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Check stack and find next greater elements
        processStackWithCurrentElement();
    }
    
    // Function to process stack with current element
    function processStackWithCurrentElement() {
        const currentValue = parseFloat(originalArrayForNGE[currentIndex]);
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const resultElements = resultContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentIndex];
        const currentValueDiv = currentElement.querySelector('.element-value');
        
        setTimeout(() => {
            if (stack.length === 0) {
                // Stack is empty, just push current index
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${stepCounter}:</strong> Stack is empty, pushing index ${currentIndex} to stack
                    </div>
                `;
                
                stack.push(currentIndex);
                updateStackVisualization();
                currentValueDiv.classList.remove('nge-current');
                currentValueDiv.classList.add('nge-processed');
                
                stepCounter++;
                currentIndex++;
                setTimeout(performStep, 1000);
                return;
            }
            
            let stackTopIndex = stack[stack.length - 1];
            let stackTopValue = parseFloat(originalArrayForNGE[stackTopIndex]);
            
            // Highlight stack top element
            const stackTopElement = originalElements[stackTopIndex];
            const stackTopValueDiv = stackTopElement.querySelector('.element-value');
            stackTopValueDiv.classList.add('nge-processed');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${stepCounter}:</strong> Comparing current value ${currentValue} with stack top [${stackTopIndex}]: ${stackTopValue}
                </div>
            `;
            
            stepCounter++;
            
            if (currentValue > stackTopValue) {
                // Current element is greater than stack top - found next greater element
                setTimeout(() => {
                    result[stackTopIndex] = currentValue;
                    
                    // Update result array visualization
                    const resultValueDiv = resultElements[stackTopIndex].querySelector('.element-value');
                    resultValueDiv.textContent = currentValue;
                    resultValueDiv.classList.add('nge-found', 'transform-animation');
                    
                    // Highlight the found relationship
                    stackTopValueDiv.classList.remove('nge-processed');
                    stackTopValueDiv.classList.add('nge-found');
                    currentValueDiv.classList.add('nge-found');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${stepCounter}:</strong> Found! Next greater element for [${stackTopIndex}] is ${currentValue} at index ${currentIndex}
                        </div>
                    `;
                    
                    stepCounter++;
                    
                    // Pop from stack
                    stack.pop();
                    updateStackVisualization();
                    
                    // Remove highlights after a moment
                    setTimeout(() => {
                        stackTopValueDiv.classList.remove('nge-found');
                        currentValueDiv.classList.remove('nge-found', 'nge-current');
                        currentValueDiv.classList.add('nge-processed');
                        
                        // Continue processing stack with same current element
                        processStackWithCurrentElement();
                    }, 1000);
                }, 1000);
            } else {
                // Current element is not greater than stack top
                setTimeout(() => {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${stepCounter}:</strong> ${currentValue} ≤ ${stackTopValue}, pushing index ${currentIndex} to stack
                        </div>
                    `;
                    
                    stack.push(currentIndex);
                    updateStackVisualization();
                    
                    currentValueDiv.classList.remove('nge-current');
                    currentValueDiv.classList.add('nge-processed');
                    stackTopValueDiv.classList.remove('nge-processed');
                    
                    stepCounter++;
                    currentIndex++;
                    setTimeout(performStep, 1000);
                }, 1000);
            }
        }, 1000);
    }
    
    // Function to process remaining elements in stack
    function processRemainingStack() {
        if (stack.length === 0) {
            finishAlgorithm();
            return;
        }
        
        const stackTopIndex = stack[stack.length - 1];
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const resultElements = resultContainer.querySelectorAll('.array-element');
        const stackTopElement = originalElements[stackTopIndex];
        const stackTopValueDiv = stackTopElement.querySelector('.element-value');
        
        stackTopValueDiv.classList.add('nge-no-greater');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${stepCounter}:</strong> No next greater element for [${stackTopIndex}]: ${originalArrayForNGE[stackTopIndex]} (setting to -1)
            </div>
        `;
        
        result[stackTopIndex] = -1;
        const resultValueDiv = resultElements[stackTopIndex].querySelector('.element-value');
        resultValueDiv.textContent = '-1';
        resultValueDiv.classList.add('nge-no-greater', 'transform-animation');
        
        stepCounter++;
        
        stack.pop();
        updateStackVisualization();
        
        setTimeout(() => {
            stackTopValueDiv.classList.remove('nge-no-greater');
            processRemainingStack();
        }, 1000);
    }
    
    // Function to finish algorithm
    function finishAlgorithm() {
        // Hide the spinner
        const spinner = document.getElementById('ngeSpinner');
        if (spinner) {
            spinner.style.display = 'none';
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${stepCounter}:</strong> Algorithm finished successfully!
            </div>
        `;
        
        // Show final result
        setTimeout(() => {
            const resultString = result.map((val, idx) => 
                `NGE[${idx}] = ${val}`
            ).join(', ');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active success-color text-white p-2 rounded">
                    <strong>Final Result:</strong> ${resultString}
                </div>
            `;
            
            // Add auto-reset message
            stepsContainer.innerHTML += `
                <div class="algorithm-step active info-color text-white p-2 rounded mt-2">
                    <strong>Note:</strong> Will return to original array view in 5 seconds...
                </div>
            `;
            
            _oplog.success('Next Greater Element algorithm completed');
            
            // Reset after delay
            setTimeout(() => {
                resetNextGreaterElementState();
            }, 5000);
        }, 1500);
    }
    
    // Initialize stack visualization and start algorithm
    updateStackVisualization();
    performStep();
}

// NEW: Reset Next Greater Element State
function resetNextGreaterElementState() {
    isNextGreaterElementRunning = false;
    nextGreaterElementBtn.disabled = false;
    
    // Return to normal array view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    
    _oplog.info('Next Greater Element visualization completed');
}
// NEW: Shallow Copy Handler
function handleShallowCopy() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    const count = parseInt(shallowCopyCount.value);
    const n = myArray.length;
    
    // Validation
    if (isNaN(count) || count < 1 || count > n) {
        _notify.danger(`Please enter a valid number between 1 and ${n}`);
        shallowCopyCount.focus();
        return;
    }
    
    // Show input group for modifications
    shallowCopyInputGroup.style.display = 'block';
    shallowCopyInputs.innerHTML = '';
    shallowCopyModifications = [];
    
    // Create input fields for each modification
    for (let i = 0; i < count; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Index ${i}</span>
            <input type="number" class="form-control shallow-copy-index" 
                   placeholder="Index (0 to ${n-1})" min="0" max="${n-1}" 
                   data-modification-index="${i}">
            <input type="text" class="form-control shallow-copy-value" 
                   placeholder="New value" data-modification-index="${i}">
        `;
        shallowCopyInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for inputs
    const indexInputs = shallowCopyInputs.querySelectorAll('.shallow-copy-index');
    const valueInputs = shallowCopyInputs.querySelectorAll('.shallow-copy-value');
    
    indexInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput) nextInput.focus();
            }
        });
    });
    
    valueInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const modIndex = parseInt(input.dataset.modificationIndex);
                const nextGroup = input.closest('.input-group').nextElementSibling;
                if (nextGroup) {
                    nextGroup.querySelector('.shallow-copy-index').focus();
                } else {
                    confirmShallowCopyBtn.focus();
                }
            }
        });
    });
    
    _oplog.info(`Started shallow copy operation with ${count} modifications`);
}

// NEW: Confirm Shallow Copy Handler
function handleConfirmShallowCopy() {
    const indexInputs = shallowCopyInputs.querySelectorAll('.shallow-copy-index');
    const valueInputs = shallowCopyInputs.querySelectorAll('.shallow-copy-value');
    
    shallowCopyModifications = [];
    
    // Validate all inputs
    for (let i = 0; i < indexInputs.length; i++) {
        const index = parseInt(indexInputs[i].value);
        const value = valueInputs[i].value.trim();
        
        if (isNaN(index) || index < 0 || index >= myArray.length) {
            _notify.danger(`Please enter a valid index between 0 and ${myArray.length-1} for modification ${i+1}`);
            indexInputs[i].focus();
            return;
        }
        
        if (value === '') {
            _notify.warning(`Please enter a value for modification ${i+1}`);
            valueInputs[i].focus();
            return;
        }
        
        shallowCopyModifications.push({ index, value });
    }
    
    // Check for duplicate indices
    const indices = shallowCopyModifications.map(mod => mod.index);
    const uniqueIndices = new Set(indices);
    if (uniqueIndices.size !== indices.length) {
        _notify.danger('Duplicate indices found. Please use different indices for each modification.');
        return;
    }
    
    // Hide input group
    shallowCopyInputGroup.style.display = 'none';
    shallowCopyCount.value = '';
    
    // Store original array
    originalArrayForShallowCopy = [...myArray];
    
    // Show shallow copy visualization
    showShallowCopyVisualization();
}

// NEW: Cancel Shallow Copy Handler
function handleCancelShallowCopy() {
    shallowCopyInputGroup.style.display = 'none';
    shallowCopyCount.value = '';
    shallowCopyInputs.innerHTML = '';
    shallowCopyModifications = [];
    
    _oplog.info('Cancelled shallow copy operation');
    _notify.info('Shallow copy operation cancelled');
}

// NEW: Show Shallow Copy Visualization
function showShallowCopyVisualization() {
    isShallowCopyRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Shallow Copy Demonstration</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array (Reference)</div>
            <div class="original-array-container" id="originalShallowArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-copy"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Shallow Copied Array (Same Reference)</div>
            <div class="transformed-array-container" id="shallowCopiedArray"></div>
        </div>
        
        <div class="shallow-copy-explanation">
            <p class="mb-2"><strong>Shallow Copy Concept:</strong> Both arrays reference the same objects in memory</p>
            <p class="mb-0" id="shallowCopyExplanation">Starting shallow copy demonstration...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="shallowCopyStepsContainer">
            <h6 class="text-center">Shallow Copy Operation Steps</h6>
            <div class="steps-container" id="shallowCopySteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterShallowCopy" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // For shallow copy demonstration, we'll use object references
    // Create an array with objects to demonstrate reference sharing
    const arrayWithObjects = originalArrayForShallowCopy.map((value, index) => ({
        id: index,
        value: value,
        display: value // Changed from `Obj${index}(${value})` to just `value`
    }));
    
    // Store the object array for the demonstration
    window.shallowCopyDemoArray = arrayWithObjects;
    
    // Render both arrays with object display
    renderObjectArrayInContainer(arrayWithObjects, 'originalShallowArray');
    renderObjectArrayInContainer([...arrayWithObjects], 'shallowCopiedArray');
    
    // Perform shallow copy demonstration
    performShallowCopyDemonstration(arrayWithObjects);
}
// NEW: Render Object Array in Container (for shallow copy demo)
function renderObjectArrayInContainer(objectArray, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    objectArray.forEach((obj, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value shallow-copy-original" data-index="${index}" data-object-id="${obj.id}">
                ${obj.value} <!-- Changed from obj.display to obj.value -->
            </div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}
// NEW: Perform Shallow Copy Demonstration
function performShallowCopyDemonstration(originalArray) {
    const originalContainer = document.getElementById('originalShallowArray');
    const shallowContainer = document.getElementById('shallowCopiedArray');
    const explanation = document.getElementById('shallowCopyExplanation');
    const stepsContainer = document.getElementById('shallowCopySteps');
    const continueButton = document.getElementById('continueAfterShallowCopy');
    
    // Create shallow copy (both arrays reference same objects)
    const shallowCopyArray = originalArray; // This is the key - same reference!
    
    let currentStep = 0;
    
    function performShallowCopyStep() {
        switch (currentStep) {
            case 0:
                // Step 1: Show original array with objects
                explanation.innerHTML = 'Step 1: Original array created with objects';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Original array created with object references
                    </div>
                `;
                
                // Highlight all elements as original
                const allElements = document.querySelectorAll('.element-value');
                allElements.forEach(el => {
                    el.classList.add('shallow-copy-original');
                });
                break;
                
            case 1:
                // Step 2: Demonstrate shallow copy assignment
                explanation.innerHTML = 'Step 2: Shallow copy created - let shallowCopy = originalArray';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Shallow copy shares same object references
                    </div>
                `;
                
                // Highlight both arrays to show they share references
                const originalElements = originalContainer.querySelectorAll('.array-element');
                const shallowElements = shallowContainer.querySelectorAll('.array-element');
                
                originalElements.forEach((el, index) => {
                    const valueDiv = el.querySelector('.element-value');
                    valueDiv.classList.remove('shallow-copy-original');
                    valueDiv.classList.add('shallow-copy-reference');
                });
                
                shallowElements.forEach((el, index) => {
                    const valueDiv = el.querySelector('.element-value');
                    valueDiv.classList.remove('shallow-copy-original');
                    valueDiv.classList.add('shallow-copy-reference');
                });
                break;
                
            case 2:
                // Step 3: Show modification through shallow copy
                explanation.innerHTML = 'Step 3: Modifying objects through shallow copy array';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> Modifying objects affects both arrays (same references)
                    </div>
                `;
                
                // Process each modification
                processModificationsSequentially(0);
                return; // Don't increment step yet
                
            case 3:
                // Step 4: Show that original array is also affected
                explanation.innerHTML = '<strong>Shallow Copy Demonstration Complete!</strong> Both arrays show changes because they share object references.';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> Shallow copy demonstration completed! Both arrays affected by modifications.
                    </div>
                `;
                
                // Show final comparison
const finalOriginal = originalArray.map(obj => obj.value).join(', '); // Changed from obj.display to obj.value
const finalShallow = shallowCopyArray.map(obj => obj.value).join(', '); // Changed from obj.display to obj.value

stepsContainer.innerHTML += `
    <div class="algorithm-step active">
        <strong>Result:</strong> 
        Original: [${finalOriginal}] | 
        Shallow Copy: [${finalShallow}]
    </div>
    <div class="algorithm-step active">
        <strong>Conclusion:</strong> Both arrays are identical because they reference the same objects!
    </div>
                `;
                
                continueButton.style.display = 'block';
                
                // Auto-return after 5 seconds
                setTimeout(() => {
                    returnToOriginalAfterShallowCopy();
                }, 5000);
                
                continueButton.addEventListener('click', returnToOriginalAfterShallowCopy);
                return;
        }
        
        currentStep++;
        setTimeout(performShallowCopyStep, 2000);
    }
    
    // Helper function to process modifications sequentially with animations
    function processModificationsSequentially(modIndex) {
        if (modIndex >= shallowCopyModifications.length) {
            currentStep++;
            performShallowCopyStep();
            return;
        }
        
        const modification = shallowCopyModifications[modIndex];
        const { index, value } = modification;
        
        explanation.innerHTML = `Modification ${modIndex + 1}: Changing object at index ${index} to "${value}"`;
        
        // Highlight the element being modified in both arrays
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const shallowElements = shallowContainer.querySelectorAll('.array-element');
        
        const originalElement = originalElements[index].querySelector('.element-value');
        const shallowElement = shallowElements[index].querySelector('.element-value');
        
        originalElement.classList.remove('shallow-copy-reference');
        shallowElement.classList.remove('shallow-copy-reference');
        originalElement.classList.add('shallow-copy-modified');
        shallowElement.classList.add('shallow-copy-modified');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Modification ${modIndex + 1}:</strong> Changing shallowCopy[${index}] to "${value}"
            </div>
        `;
        
        setTimeout(() => {
            // Modify the object (this affects both arrays since they share references)
            const objectToModify = originalArray[index];
            objectToModify.value = value;
            objectToModify.display = value;
            
            // Update both array displays
            renderObjectArrayInContainer(originalArray, 'originalShallowArray');
            renderObjectArrayInContainer(shallowCopyArray, 'shallowCopiedArray');
            
            // Highlight both arrays to show they're both affected
            const updatedOriginalElements = originalContainer.querySelectorAll('.array-element');
            const updatedShallowElements = shallowContainer.querySelectorAll('.array-element');
            
            updatedOriginalElements.forEach(el => {
                el.querySelector('.element-value').classList.add('shallow-copy-affected');
            });
            
            updatedShallowElements.forEach(el => {
                el.querySelector('.element-value').classList.add('shallow-copy-affected');
            });
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Effect:</strong> Both arrays updated! Original array also shows the change.
                </div>
            `;
            
            // Process next modification after delay
            setTimeout(() => {
                processModificationsSequentially(modIndex + 1);
            }, 2000);
        }, 1500);
    }
    
    // Start the demonstration
    performShallowCopyStep();
}
// NEW: Return to Original after Shallow Copy
function returnToOriginalAfterShallowCopy() {
    // Reset to original array
    myArray = [...originalArrayForShallowCopy];
    originalArrayForShallowCopy = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isShallowCopyRunning = false;
    
    // Clear any demo data
    window.shallowCopyDemoArray = null;
    
    _oplog.info('Shallow copy demonstration completed - returned to original array');
    _notify.success('Returned to original array after shallow copy demonstration');
}
// NEW: In-Place Merge Sort Handler
function handleInPlaceMergeSort() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length === 1) {
        _notify.info('Array has only one element - already sorted');
        return;
    }
    
    if (isInPlaceMergeSortRunning) {
        _notify.warning('In-place merge sort is already in progress');
        return;
    }
    
    isInPlaceMergeSortRunning = true;
    inPlaceMergeSortBtn.disabled = true;
    
    // Store original array
    originalArrayForInPlaceMerge = [...myArray];
    
    // Show in-place merge sort visualization
    showInPlaceMergeSortVisualization();
}
// NEW: Show In-Place Merge Sort Visualization
function showInPlaceMergeSortVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">In-Place Merge Sort Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalInPlaceMergeArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">In-Place Sorting Process</div>
            <div class="transformed-array-container" id="transformedInPlaceMergeArray"></div>
        </div>
        
        <div class="inplace-merge-explanation">
            <p class="mb-2"><strong>In-Place Merge Sort:</strong> Sorts array without using extra space, modifying original array directly</p>
            <p class="mb-0" id="inPlaceMergeExplanation">Starting in-place merge sort...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="inPlaceMergeStepsContainer">
            <h6 class="text-center">In-Place Merge Sort Steps</h6>
            <div class="steps-container" id="inPlaceMergeSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterInPlaceMerge" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForInPlaceMerge, 'originalInPlaceMergeArray');
    renderArrayInContainer([...originalArrayForInPlaceMerge], 'transformedInPlaceMergeArray');
    
    performInPlaceMergeSortAnimation();
}
// NEW: Perform In-Place Merge Sort Animation
function performInPlaceMergeSortAnimation() {
    const originalContainer = document.getElementById('originalInPlaceMergeArray');
    const transformedContainer = document.getElementById('transformedInPlaceMergeArray');
    const explanation = document.getElementById('inPlaceMergeExplanation');
    const stepsContainer = document.getElementById('inPlaceMergeSteps');
    const continueButton = document.getElementById('continueAfterInPlaceMerge');
    
    let array = [...originalArrayForInPlaceMerge];
    const n = array.length;
    let stepCounter = 0;
    
    // Convert to numbers for comparison if possible
    const isNumeric = !array.some(item => isNaN(parseFloat(item)));
    
    async function inPlaceMergeSort(start, end) {
        if (start >= end) return;
        
        const mid = Math.floor((start + end) / 2);
        
        // Update explanation for division
        explanation.innerHTML = `Dividing: Sorting subarray [${start}-${end}], Midpoint = ${mid}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${++stepCounter}:</strong> Divide - Sorting subarray [${start}-${end}], Midpoint = ${mid}
            </div>
        `;
        
        // Highlight current subarray being processed
        await highlightSubarray(transformedContainer, start, end, 'inplace-merge-current');
        
        // Recursively sort left half
        await inPlaceMergeSort(start, mid);
        
        // Recursively sort right half
        await inPlaceMergeSort(mid + 1, end);
        
        // Merge the two halves in-place
        await inPlaceMerge(start, mid, end);
    }
    
    async function inPlaceMerge(start, mid, end) {
        explanation.innerHTML = `Merging: Combining sorted halves [${start}-${mid}] and [${mid+1}-${end}]`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${++stepCounter}:</strong> Merge - Combining [${start}-${mid}] and [${mid+1}-${end}]
            </div>
        `;
        
        let i = start;
        let j = mid + 1;
        
        // Highlight the two halves being merged
        await highlightSubarray(transformedContainer, start, mid, 'inplace-merge-left');
        await highlightSubarray(transformedContainer, mid + 1, end, 'inplace-merge-right');
        
        while (i <= mid && j <= end) {
            // Compare elements
            explanation.innerHTML = `Comparing: array[${i}] = ${array[i]} vs array[${j}] = ${array[j]}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${++stepCounter}:</strong> Compare array[${i}]="${array[i]}" and array[${j}]="${array[j]}"
                </div>
            `;
            
            // Highlight elements being compared
            await highlightElements(transformedContainer, [i, j], 'inplace-merge-compared');
            
            let shouldSwap = false;
            if (isNumeric) {
                shouldSwap = parseFloat(array[i]) > parseFloat(array[j]);
            } else {
                shouldSwap = array[i] > array[j];
            }
            
            if (shouldSwap) {
                // Swap elements
                explanation.innerHTML = `Swapping: ${array[i]} and ${array[j]} (out of order)`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${++stepCounter}:</strong> Swap needed - ${array[i]} > ${array[j]}
                    </div>
                `;
                
                await swapElements(transformedContainer, i, j);
                [array[i], array[j]] = [array[j], array[i]];
                
                // After swap, we need to maintain the sorted order in the left half
                let k = j;
                while (k > i + 1) {
                    explanation.innerHTML = `Maintaining order: Checking array[${k-1}] and array[${k}]`;
                    
                    await highlightElements(transformedContainer, [k-1, k], 'inplace-merge-compared');
                    
                    let shouldSwapInner = false;
                    if (isNumeric) {
                        shouldSwapInner = parseFloat(array[k-1]) > parseFloat(array[k]);
                    } else {
                        shouldSwapInner = array[k-1] > array[k];
                    }
                    
                    if (shouldSwapInner) {
                        await swapElements(transformedContainer, k-1, k);
                        [array[k-1], array[k]] = [array[k], array[k-1]];
                        k--;
                    } else {
                        break;
                    }
                }
                
                j++;
                if (j > end) break;
            } else {
                i++;
            }
            
            // Update the display
            renderArrayInContainer(array, 'transformedInPlaceMergeArray');
            
            // Small delay for animation
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
        
        // Mark subarray as sorted
        await highlightSubarray(transformedContainer, start, end, 'inplace-merge-sorted');
        
        explanation.innerHTML = `Subarray [${start}-${end}] successfully merged and sorted`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${++stepCounter}:</strong> Subarray [${start}-${end}] merged successfully
            </div>
        `;
    }
    
    // Helper function to highlight a subarray
    async function highlightSubarray(container, start, end, className) {
        const elements = container.querySelectorAll('.array-element');
        for (let i = start; i <= end; i++) {
            if (i < elements.length) {
                elements[i].querySelector('.element-value').classList.add(className);
            }
        }
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Remove highlight after delay
        for (let i = start; i <= end; i++) {
            if (i < elements.length) {
                elements[i].querySelector('.element-value').classList.remove(className);
            }
        }
    }
    
    // Helper function to highlight specific elements
    async function highlightElements(container, indices, className) {
        const elements = container.querySelectorAll('.array-element');
        indices.forEach(index => {
            if (index < elements.length) {
                elements[index].querySelector('.element-value').classList.add(className);
            }
        });
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Remove highlight
        indices.forEach(index => {
            if (index < elements.length) {
                elements[index].querySelector('.element-value').classList.remove(className);
            }
        });
    }
    
    // Helper function to swap elements with animation
    async function swapElements(container, i, j) {
        const elements = container.querySelectorAll('.array-element');
        const elementI = elements[i].querySelector('.element-value');
        const elementJ = elements[j].querySelector('.element-value');
        
        elementI.classList.add('inplace-merge-swapped');
        elementJ.classList.add('inplace-merge-swapped');
        
        // Calculate swap distance for animation
        const rectI = elements[i].getBoundingClientRect();
        const rectJ = elements[j].getBoundingClientRect();
        const swapDistance = rectJ.left - rectI.left;
        
        elementI.style.setProperty('--swap-distance', `${swapDistance}px`);
        elementJ.style.setProperty('--swap-distance', `-${swapDistance}px`);
        
        elementI.classList.add('swap-animation');
        elementJ.classList.add('swap-animation');
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        elementI.classList.remove('inplace-merge-swapped', 'swap-animation');
        elementJ.classList.remove('inplace-merge-swapped', 'swap-animation');
    }
    
    // Start the in-place merge sort
    inPlaceMergeSort(0, n - 1).then(() => {
        // Sorting completed
        explanation.innerHTML = `<strong>In-Place Merge Sort Completed!</strong> Array sorted successfully without extra space.`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final:</strong> In-place merge sort completed! Total steps: ${stepCounter}
            </div>
        `;
        
        // Highlight the entire sorted array
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        transformedElements.forEach((el, index) => {
            setTimeout(() => {
                el.querySelector('.element-value').classList.add('inplace-merge-sorted');
            }, index * 100);
        });
        
        continueButton.style.display = 'block';
        
        // Auto-return to original after 30 seconds
        setTimeout(() => {
            returnToOriginalAfterInPlaceMerge();
        }, 30000);
        
        continueButton.addEventListener('click', returnToOriginalAfterInPlaceMerge);
    });
}
// NEW: Return to Original after In-Place Merge Sort
function returnToOriginalAfterInPlaceMerge() {
    // Reset to original array
    myArray = [...originalArrayForInPlaceMerge];
    originalArrayForInPlaceMerge = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isInPlaceMergeSortRunning = false;
    inPlaceMergeSortBtn.disabled = false;
    
    _oplog.info('In-place merge sort completed - returned to original array');
    _notify.success('Returned to original array after in-place merge sort');
}
// NEW: Insert Sorted Handler
function handleInsertSorted() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isInsertSortedRunning) {
        _notify.warning('Insert sorted operation is already in progress');
        return;
    }
    
    // Show input group
    insertSortedGroup.style.display = 'block';
    insertSortedCountInput.focus();
    
    // Reset inputs
    insertSortedCountInput.value = '';
    insertSortedInputs.innerHTML = '';
    performInsertSortedBtn.style.display = 'none';
    insertSortedElements = [];
    
    _oplog.info('Started insert sorted operation');
}

// NEW: Confirm Insert Sorted Count Handler
function handleConfirmInsertSortedCount() {
    const count = parseInt(insertSortedCountInput.value);
    
    if (isNaN(count) || count < 1 || count > 10) {
        _notify.danger('Please enter a valid number between 1 and 10');
        insertSortedCountInput.focus();
        return;
    }
    
    insertSortedCount = count;
    insertSortedElements = [];
    
    // Create input fields for elements to insert
    insertSortedInputs.innerHTML = '<label class="form-label">Enter elements to insert (in any order):</label>';
    for (let i = 0; i < count; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i + 1}</span>
            <input type="text" class="form-control insert-sorted-element" 
                   placeholder="Enter value" data-index="${i}">
        `;
        insertSortedInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for input fields
    const elementInputs = insertSortedInputs.querySelectorAll('.insert-sorted-element');
    elementInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('insert-sorted-element')) {
                    nextInput.focus();
                } else {
                    performInsertSortedBtn.focus();
                }
            }
        });
    });
    
    // Show perform button
    performInsertSortedBtn.style.display = 'block';
    
    _notify.success(`Please enter ${count} elements to insert`);
    _oplog.info(`Insert sorted count set to ${count}`);
}

// NEW: Perform Insert Sorted Handler
function handlePerformInsertSorted() {
    // Collect elements to insert
    const elementInputs = document.querySelectorAll('.insert-sorted-element');
    insertSortedElements = [];
    
    for (let i = 0; i < elementInputs.length; i++) {
        const value = elementInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all elements. Missing element at position ${i + 1}`);
            elementInputs[i].focus();
            return;
        }
        insertSortedElements.push(value);
    }
    
    // Validate that we have exactly the requested number of elements
    if (insertSortedElements.length !== insertSortedCount) {
        _notify.danger(`Please enter exactly ${insertSortedCount} elements`);
        return;
    }
    
    // Store original array
    originalArrayForInsertSorted = [...myArray];
    
    // Hide input group
    insertSortedGroup.style.display = 'none';
    
    // Start insert sorted visualization
    showInsertSortedVisualization();
}

// NEW: Cancel Insert Sorted Handler
function handleCancelInsertSorted() {
    insertSortedGroup.style.display = 'none';
    insertSortedCountInput.value = '';
    insertSortedInputs.innerHTML = '';
    performInsertSortedBtn.style.display = 'none';
    
    insertSortedElements = [];
    insertSortedCount = 0;
    
    _oplog.info('Cancelled insert sorted operation');
    _notify.info('Insert sorted operation cancelled');
}

// NEW: Show Insert Sorted Visualization
function showInsertSortedVisualization() {
    isInsertSortedRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Insert Sorted (Maintain Order)</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalInsertSortedArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After Insert Sorted Operation</div>
            <div class="transformed-array-container" id="transformedInsertSortedArray"></div>
        </div>
        
        <div class="insert-sorted-explanation">
            <p class="mb-2"><strong>Insert Sorted Process:</strong> Inserting elements while maintaining sorted order</p>
            <p class="mb-0" id="insertSortedExplanation">Starting insert sorted operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="insertSortedStepsContainer">
            <h6 class="text-center">Insert Sorted Steps</h6>
            <div class="steps-container" id="insertSortedSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterInsertSorted" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForInsertSorted, 'originalInsertSortedArray');
    renderArrayInContainer([...originalArrayForInsertSorted], 'transformedInsertSortedArray');
    
    performInsertSortedAnimation();
}

// NEW: Perform Insert Sorted Animation
function performInsertSortedAnimation() {
    const originalContainer = document.getElementById('originalInsertSortedArray');
    const transformedContainer = document.getElementById('transformedInsertSortedArray');
    const explanation = document.getElementById('insertSortedExplanation');
    const stepsContainer = document.getElementById('insertSortedSteps');
    const continueButton = document.getElementById('continueAfterInsertSorted');
    
    let currentArray = [...originalArrayForInsertSorted];
    const elementsToInsert = [...insertSortedElements];
    let currentElementIndex = 0;
    let totalSteps = 0;
    
    // Check if array needs to be sorted first
    const isNumeric = !currentArray.some(item => isNaN(parseFloat(item)));
    let isSorted = true;
    
    // Check if array is already sorted
    for (let i = 1; i < currentArray.length; i++) {
        let prevVal = isNumeric ? parseFloat(currentArray[i-1]) : currentArray[i-1];
        let currVal = isNumeric ? parseFloat(currentArray[i]) : currentArray[i];
        
        if ((isNumeric && prevVal > currVal) || (!isNumeric && prevVal > currVal)) {
            isSorted = false;
            break;
        }
    }
    
    function performInsertStep() {
        if (currentElementIndex >= elementsToInsert.length) {
            // All elements inserted
            explanation.innerHTML = `<strong>Insert Sorted Completed!</strong> All ${elementsToInsert.length} elements inserted while maintaining order.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Insert sorted operation completed successfully
                </div>
            `;
            
            // Highlight all new elements
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            setTimeout(() => {
                for (let i = 0; i < transformedElements.length; i++) {
                    if (currentArray.includes(elementsToInsert.find(el => el === currentArray[i]))) {
                        transformedElements[i].querySelector('.element-value').classList.add('create', 'bounce');
                    }
                }
            }, 500);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterInsertSorted();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterInsertSorted);
            
            return;
        }
        
        totalSteps++;
        const elementToInsert = elementsToInsert[currentElementIndex];
        
        if (!isSorted && currentElementIndex === 0) {
            // First element and array is not sorted - sort the array first
            explanation.innerHTML = `Step ${totalSteps}: Array is not sorted. Sorting array first...`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${totalSteps}:</strong> Array not sorted - performing sort first
                </div>
            `;
            
            // Sort the array
            if (isNumeric) {
                currentArray.sort((a, b) => parseFloat(a) - parseFloat(b));
            } else {
                currentArray.sort();
            }
            
            // Update transformed array
            setTimeout(() => {
                renderArrayInContainer(currentArray, 'transformedInsertSortedArray');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Sort Complete:</strong> Array is now sorted
                    </div>
                `;
                
                isSorted = true;
                performInsertStep();
            }, 2000);
            
            return;
        }
        
        explanation.innerHTML = `Step ${totalSteps}: Finding position to insert "${elementToInsert}"`;
        
        // Show the element to insert
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${totalSteps}:</strong> Inserting element: "${elementToInsert}"
            </div>
        `;
        
        // Create a visual representation of the element to insert
        const newElementDiv = document.createElement('div');
        newElementDiv.className = 'array-element';
        newElementDiv.innerHTML = `
            <div class="element-value insert-sorted-new-element">${elementToInsert}</div>
            <div class="element-index">New Element</div>
        `;
        
        const explanationDiv = document.querySelector('.insert-sorted-explanation');
        explanationDiv.appendChild(newElementDiv);
        
        // Find insertion position
        let insertPosition = currentArray.length;
        
        function findInsertionPosition(index) {
            if (index >= currentArray.length) {
                // Insert at end
                insertPosition = currentArray.length;
                performInsertion();
                return;
            }
            
            explanation.innerHTML = `Step ${totalSteps}.${index + 1}: Comparing "${elementToInsert}" with [${index}]="${currentArray[index]}"`;
            
            // Highlight current comparison
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            if (index < transformedElements.length) {
                transformedElements[index].querySelector('.element-value').classList.add('insert-sorted-compared');
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${totalSteps}.${index + 1}:</strong> Compare "${elementToInsert}" with [${index}]="${currentArray[index]}"
                </div>
            `;
            
            // Compare values
            let shouldInsertBefore = false;
            if (isNumeric) {
                const insertVal = parseFloat(elementToInsert);
                const currentVal = parseFloat(currentArray[index]);
                shouldInsertBefore = insertVal <= currentVal;
            } else {
                shouldInsertBefore = elementToInsert <= currentArray[index];
            }
            
            setTimeout(() => {
                // Remove highlight
                if (index < transformedElements.length) {
                    transformedElements[index].querySelector('.element-value').classList.remove('insert-sorted-compared');
                }
                
                if (shouldInsertBefore) {
                    insertPosition = index;
                    performInsertion();
                } else {
                    findInsertionPosition(index + 1);
                }
            }, 1500);
        }
        
        function performInsertion() {
            explanation.innerHTML = `Step ${totalSteps}.Final: Inserting "${elementToInsert}" at position ${insertPosition}`;
            
            // Highlight insertion position
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            if (insertPosition < transformedElements.length) {
                transformedElements[insertPosition].querySelector('.element-value').classList.add('insert-sorted-position');
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${totalSteps}.Final:</strong> Inserting at position ${insertPosition}
                </div>
            `;
            
            setTimeout(() => {
                // Remove the new element visual
                newElementDiv.remove();
                
                // Perform insertion
                currentArray.splice(insertPosition, 0, elementToInsert);
                
                // Update transformed array
                renderArrayInContainer(currentArray, 'transformedInsertSortedArray');
                
                // Highlight the newly inserted element
                const updatedElements = transformedContainer.querySelectorAll('.array-element');
                updatedElements[insertPosition].querySelector('.element-value').classList.add('create', 'bounce');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Inserted:</strong> "${elementToInsert}" successfully inserted at position ${insertPosition}
                    </div>
                `;
                
                // Move to next element
                currentElementIndex++;
                performInsertStep();
            }, 2000);
        }
        
        // Start finding insertion position
        findInsertionPosition(0);
    }
    
    // Start insert sorted process
    performInsertStep();
}

// NEW: Return to Original after Insert Sorted
function returnToOriginalAfterInsertSorted() {
    // Reset to original array
    myArray = [...originalArrayForInsertSorted];
    originalArrayForInsertSorted = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isInsertSortedRunning = false;
    
    // Clear all insert sorted data
    insertSortedElements = [];
    insertSortedCount = 0;
    
    _oplog.info('Insert sorted operation completed - returned to original array');
    _notify.success('Returned to original array after insert sorted operation');
}
// Helper function to render array in specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = `
            <div class="array-empty-state">
                <i class="fas fa-layer-group"></i>
                <h4>Array is Empty</h4>
                <p>Add some elements to get started!</p>
            </div>
        `;
        return;
    }
    
    array.forEach((value, index) => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'array-element';
        elementDiv.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(elementDiv);
    });
}
// NEW: Generate Random Array Handler
