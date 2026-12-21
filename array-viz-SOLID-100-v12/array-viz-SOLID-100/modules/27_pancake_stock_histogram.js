// ============================================================
// MODULE: PANCAKE SORT / STOCK SPAN / MAX PAIR / HISTOGRAM / FRUIT IN BASKETS
// PancakeSort, StockSpan, MaxPairAndOr, LargestRectangleHistogram, FruitIntoBaskets
// Lines in JS block: 36371–38908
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


function handlePancakeSort() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isPancakeSortRunning) {
        _notify.warning('Pancake sort is already in progress');
        return;
    }
    
    isPancakeSortRunning = true;
    
    // Store original array
    originalArrayForPancakeSort = [...myArray];
    
    // Show pancake sort visualization
    showPancakeSortVisualization();
}

// Show Pancake Sort Visualization
function showPancakeSortVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Pancake Sorting Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalPancakeArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Pancake Sorting Process</div>
            <div class="transformed-array-container" id="transformedPancakeArray"></div>
        </div>
        
        <div class="pancake-explanation">
            <p class="mb-2"><strong>Pancake Sorting:</strong> Sort array using only prefix reversals (flips)</p>
            <p class="mb-0" id="pancakeExplanation">Initializing pancake sort...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="pancakeStepsContainer">
            <h6 class="text-center">Pancake Sort Steps</h6>
            <div class="steps-container" id="pancakeSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPancake" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPancakeSort, 'originalPancakeArray');
    renderArrayInContainer([...originalArrayForPancakeSort], 'transformedPancakeArray');
    
    performPancakeSortAnimation();
}

// Perform Pancake Sort Animation
function performPancakeSortAnimation() {
    const originalContainer = document.getElementById('originalPancakeArray');
    const transformedContainer = document.getElementById('transformedPancakeArray');
    const explanation = document.getElementById('pancakeExplanation');
    const stepsContainer = document.getElementById('pancakeSteps');
    const continueButton = document.getElementById('continueAfterPancake');
    
    let array = [...originalArrayForPancakeSort];
    const n = array.length;
    let currentSize = n;
    let step = 0;
    
    // Convert to numbers for comparison
    const isNumeric = !array.some(item => isNaN(parseFloat(item)));
    
    function performPancakeStep() {
        if (currentSize <= 1) {
            // Sorting completed
            explanation.innerHTML = `<strong>Pancake Sort Completed!</strong> Array sorted using prefix flips.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Array completely sorted using pancake sort algorithm
                </div>
            `;
            
            // Highlight all elements as sorted
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('pancake-sorted');
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterPancakeSort();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPancakeSort);
            
            return;
        }
        
        step++;
        
        // Find the index of the maximum element in the current unsorted portion
        let maxIndex = 0;
        let maxValue = isNumeric ? parseFloat(array[0]) : array[0];
        
        for (let i = 1; i < currentSize; i++) {
            const currentValue = isNumeric ? parseFloat(array[i]) : array[i];
            if (currentValue > maxValue) {
                maxValue = currentValue;
                maxIndex = i;
            }
        }
        
        explanation.innerHTML = `Step ${step}: Find maximum element in unsorted portion (indices 0 to ${currentSize - 1})`;
        
        // Highlight the current unsorted portion and maximum element
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        // Highlight unsorted portion
        for (let i = 0; i < currentSize; i++) {
            transformedElements[i].querySelector('.element-value').classList.add('pancake-current');
        }
        
        // Highlight maximum element
        const maxElement = transformedElements[maxIndex].querySelector('.element-value');
        maxElement.classList.add('pancake-max');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Found maximum element "${array[maxIndex]}" at index ${maxIndex} in unsorted portion [0-${currentSize - 1}]
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            if (maxIndex !== currentSize - 1) {
                // If maximum is not already at the end, we need to flip
                if (maxIndex !== 0) {
                    // Flip to bring maximum to the beginning
                    step++;
                    explanation.innerHTML = `Step ${step}: Flip prefix (0 to ${maxIndex}) to bring maximum to front`;
                    
                    // Highlight the flip range
                    for (let i = 0; i <= maxIndex; i++) {
                        transformedElements[i].querySelector('.element-value').classList.add('pancake-flip-range');
                        transformedElements[i].querySelector('.element-value').classList.add('pancake-flip-animation');
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}:</strong> Flipping prefix from index 0 to ${maxIndex} to bring "${array[maxIndex]}" to front
                        </div>
                    `;
                    
                    setTimeout(() => {
                        // Perform the flip
                        for (let i = 0; i <= Math.floor(maxIndex / 2); i++) {
                            [array[i], array[maxIndex - i]] = [array[maxIndex - i], array[i]];
                        }
                        
                        // Update transformed array display
                        renderArrayInContainer(array, 'transformedPancakeArray');
                        
                        // Remove temporary highlights
                        const updatedElements = transformedContainer.querySelectorAll('.array-element');
                        for (let i = 0; i <= maxIndex; i++) {
                            updatedElements[i].querySelector('.element-value').classList.remove('pancake-flip-range', 'pancake-flip-animation');
                        }
                        
                        // Re-highlight unsorted portion
                        for (let i = 0; i < currentSize; i++) {
                            updatedElements[i].querySelector('.element-value').classList.add('pancake-current');
                        }
                        
                        // Now flip the entire unsorted portion to move maximum to the end
                        step++;
                        explanation.innerHTML = `Step ${step}: Flip entire unsorted portion (0 to ${currentSize - 1}) to move maximum to correct position`;
                        
                        // Highlight the flip range
                        for (let i = 0; i < currentSize; i++) {
                            updatedElements[i].querySelector('.element-value').classList.add('pancake-flip-range');
                            updatedElements[i].querySelector('.element-value').classList.add('pancake-flip-animation');
                        }
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Step ${step}:</strong> Flipping entire unsorted portion from index 0 to ${currentSize - 1} to move "${array[0]}" to its correct position
                            </div>
                        `;
                        
                        setTimeout(() => {
                            // Perform the flip
                            for (let i = 0; i < Math.floor(currentSize / 2); i++) {
                                [array[i], array[currentSize - 1 - i]] = [array[currentSize - 1 - i], array[i]];
                            }
                            
                            // Update transformed array display
                            renderArrayInContainer(array, 'transformedPancakeArray');
                            
                            // Mark the element at the end as sorted
                            const finalElements = transformedContainer.querySelectorAll('.array-element');
                            finalElements[currentSize - 1].querySelector('.element-value').classList.add('pancake-sorted');
                            
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step">
                                    <strong>Success:</strong> Maximum element "${array[currentSize - 1]}" now at correct position ${currentSize - 1}
                                </div>
                            `;
                            
                            // Reduce the unsorted portion size
                            currentSize--;
                            
                            // Continue to next step
                            performPancakeStep();
                        }, 1500);
                    }, 1500);
                } else {
                    // Maximum is already at the beginning, just flip the entire unsorted portion
                    step++;
                    explanation.innerHTML = `Step ${step}: Maximum is already at front, flip entire unsorted portion (0 to ${currentSize - 1})`;
                    
                    // Highlight the flip range
                    for (let i = 0; i < currentSize; i++) {
                        transformedElements[i].querySelector('.element-value').classList.add('pancake-flip-range');
                        transformedElements[i].querySelector('.element-value').classList.add('pancake-flip-animation');
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}:</strong> Maximum is already at front, flipping entire unsorted portion from index 0 to ${currentSize - 1}
                        </div>
                    `;
                    
                    setTimeout(() => {
                        // Perform the flip
                        for (let i = 0; i < Math.floor(currentSize / 2); i++) {
                            [array[i], array[currentSize - 1 - i]] = [array[currentSize - 1 - i], array[i]];
                        }
                        
                        // Update transformed array display
                        renderArrayInContainer(array, 'transformedPancakeArray');
                        
                        // Mark the element at the end as sorted
                        const finalElements = transformedContainer.querySelectorAll('.array-element');
                        finalElements[currentSize - 1].querySelector('.element-value').classList.add('pancake-sorted');
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Success:</strong> Element "${array[currentSize - 1]}" now at correct position ${currentSize - 1}
                            </div>
                        `;
                        
                        // Reduce the unsorted portion size
                        currentSize--;
                        
                        // Continue to next step
                        performPancakeStep();
                    }, 1500);
                }
            } else {
                // Maximum is already at the correct position
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Skip:</strong> Maximum element "${array[maxIndex]}" is already at correct position ${currentSize - 1}
                    </div>
                `;
                
                // Mark as sorted
                transformedElements[currentSize - 1].querySelector('.element-value').classList.add('pancake-sorted');
                
                // Reduce the unsorted portion size
                currentSize--;
                
                // Continue to next step
                performPancakeStep();
            }
        }, 10000);
    }
    
    // Start pancake sort process
    performPancakeStep();
}

// Return to Original after Pancake Sort
function returnToOriginalAfterPancakeSort() {
    // Reset to original array
    myArray = [...originalArrayForPancakeSort];
    originalArrayForPancakeSort = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPancakeSortRunning = false;
    
    _oplog.info('Pancake sort completed - returned to original array');
    _notify.success('Returned to original array after pancake sort');
}
// NEW: Stock Span Problem Handler
function handleStockSpan() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isStockSpanRunning) {
        _notify.warning('Stock span calculation is already in progress');
        return;
    }
    
    // Check if array contains numbers (prices)
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseFloat(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('Stock span problem requires all array elements to be numbers (stock prices)');
        return;
    }
    
    isStockSpanRunning = true;
    
    // Store original array
    originalArrayForStockSpan = [...myArray];
    
    // Show stock span visualization
    showStockSpanVisualization();
}
// NEW: Show Stock Span Visualization
function showStockSpanVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Stock Span Problem - Monotonic Stack Approach</h5>
        
        <div class="array-group">
            <div class="array-label">Stock Prices Array</div>
            <div class="original-array-container" id="stockPricesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Span Values</div>
            <div class="transformed-array-container" id="spanValuesArray"></div>
        </div>
        
        <div class="monotonic-stack-container">
            <div class="array-label">Monotonic Stack (Decreasing Order)</div>
            <div id="stackVisualization" class="mt-2"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Stock Span Problem:</strong> For each day, find how many consecutive days the price was less than or equal to current day</p>
            <p class="mb-0" id="stockSpanExplanation">Initializing stock span calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="stockSpanStepsContainer">
            <h6 class="text-center">Stock Span Calculation Steps</h6>
            <div class="steps-container" id="stockSpanSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterStockSpan" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderStockSpanArrays();
    performStockSpanAnimation();
}
// NEW: Render Stock Span Arrays
function renderStockSpanArrays() {
    const pricesArray = document.getElementById('stockPricesArray');
    const spanArray = document.getElementById('spanValuesArray');
    
    pricesArray.innerHTML = '';
    spanArray.innerHTML = '';
    
    originalArrayForStockSpan.forEach((price, index) => {
        // Price element
        const priceElement = document.createElement('div');
        priceElement.className = 'array-element';
        priceElement.innerHTML = `
            <div class="element-value">${price}</div>
            <div class="element-index">Day ${index}</div>
        `;
        pricesArray.appendChild(priceElement);
        
        // Span element (initially empty)
        const spanElement = document.createElement('div');
        spanElement.className = 'array-element';
        spanElement.innerHTML = `
            <div class="element-value">?</div>
            <div class="element-index">Span ${index}</div>
        `;
        spanArray.appendChild(spanElement);
    });
}

// NEW: Perform Stock Span Animation
function performStockSpanAnimation() {
    const pricesArray = document.getElementById('stockPricesArray');
    const spanArray = document.getElementById('spanValuesArray');
    const stackVisualization = document.getElementById('stackVisualization');
    const explanation = document.getElementById('stockSpanExplanation');
    const stepsContainer = document.getElementById('stockSpanSteps');
    const continueButton = document.getElementById('continueAfterStockSpan');
    
    const prices = originalArrayForStockSpan.map(val => parseFloat(val));
    const spans = new Array(prices.length).fill(0);
    const stack = [];
    let currentDay = 0;
    let step = 0;
    
    function performSpanStep() {
        if (currentDay >= prices.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Stock Span Calculation Completed!</strong> All span values calculated.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Stock span calculation completed for all ${prices.length} days
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterStockSpan();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterStockSpan);
            
            return;
        }
        
        step++;
        explanation.innerHTML = `Day ${currentDay}: Processing price ${prices[currentDay]}`;
        
        // Highlight current price
        const priceElements = pricesArray.querySelectorAll('.array-element');
        const currentPriceElement = priceElements[currentDay].querySelector('.element-value');
        currentPriceElement.classList.add('stock-span-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Processing Day ${currentDay}, Price = ${prices[currentDay]}
            </div>
        `;
        
        setTimeout(() => {
            // Pop from stack while stack is not empty and top is less than current price
            let spanValue = 1;
            
            function processStack() {
                if (stack.length === 0) {
                    spans[currentDay] = currentDay + 1;
                    updateStackVisualization();
                    updateSpanDisplay();
                    moveToNextDay();
                    return;
                }
                
                const topIndex = stack[stack.length - 1];
                const topPrice = prices[topIndex];
                
                // Highlight comparison
                const topPriceElement = priceElements[topIndex].querySelector('.element-value');
                topPriceElement.classList.add('stock-span-compared');
                
                explanation.innerHTML = `Day ${currentDay}: Comparing with Day ${topIndex} (Price: ${topPrice})`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}.${stack.length}:</strong> Compare with Day ${topIndex} (Price: ${topPrice})
                    </div>
                `;
                
                setTimeout(() => {
                    if (topPrice <= prices[currentDay]) {
                        // Pop from stack
                        stack.pop();
                        topPriceElement.classList.remove('stock-span-compared');
                        topPriceElement.classList.add('stock-span-greater');
                        
                        explanation.innerHTML = `Day ${currentDay}: Price ${topPrice} ≤ ${prices[currentDay]}, popping from stack`;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Step ${step}.${stack.length}:</strong> Popping Day ${topIndex} from stack
                            </div>
                        `;
                        
                        setTimeout(() => {
                            topPriceElement.classList.remove('stock-span-greater');
                            updateStackVisualization();
                            processStack();
                        }, 1000);
                    } else {
                        // Found greater price
                        spans[currentDay] = currentDay - topIndex;
                        topPriceElement.classList.remove('stock-span-compared');
                        
                        explanation.innerHTML = `Day ${currentDay}: Found greater price at Day ${topIndex}`;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Step ${step}.${stack.length}:</strong> Found greater price, span = ${currentDay} - ${topIndex} = ${spans[currentDay]}
                            </div>
                        `;
                        
                        setTimeout(() => {
                            updateSpanDisplay();
                            moveToNextDay();
                        }, 1000);
                    }
                }, 1500);
            }
            
            function moveToNextDay() {
                // Push current day to stack
                stack.push(currentDay);
                currentPriceElement.classList.remove('stock-span-current');
                currentPriceElement.classList.add('stock-span-result');
                
                explanation.innerHTML = `Day ${currentDay}: Span = ${spans[currentDay]}, pushing to stack`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}:</strong> Day ${currentDay} completed, span = ${spans[currentDay]}
                    </div>
                `;
                
                setTimeout(() => {
                    currentPriceElement.classList.remove('stock-span-result');
                    currentDay++;
                    updateStackVisualization();
                    performSpanStep();
                }, 1000);
            }
            
            function updateSpanDisplay() {
                const spanElements = spanArray.querySelectorAll('.array-element');
                const currentSpanElement = spanElements[currentDay].querySelector('.element-value');
                currentSpanElement.textContent = spans[currentDay];
                currentSpanElement.classList.add('stock-span-result');
                
                setTimeout(() => {
                    currentSpanElement.classList.remove('stock-span-result');
                }, 500);
            }
            
            function updateStackVisualization() {
                stackVisualization.innerHTML = '';
                stack.forEach(dayIndex => {
                    const stackItem = document.createElement('div');
                    stackItem.className = 'stack-item';
                    stackItem.textContent = `Day ${dayIndex}: ${prices[dayIndex]}`;
                    if (dayIndex === currentDay) {
                        stackItem.classList.add('active');
                    }
                    stackVisualization.appendChild(stackItem);
                });
            }
            
            // Start processing stack
            processStack();
            
        }, 1000);
    }
    
    // Start stock span calculation
    performSpanStep();
}

// NEW: Return to Original after Stock Span
function returnToOriginalAfterStockSpan() {
    // Reset to original array
    myArray = [...originalArrayForStockSpan];
    originalArrayForStockSpan = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isStockSpanRunning = false;
    
    _oplog.info('Stock span calculation completed - returned to original array');
    _notify.success('Returned to original array after stock span calculation');
}
// NEW: Max Pair AND/OR Handler
function handleMaxPairAndOr() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isMaxPairAndOrRunning) {
        _notify.warning('Max pair AND/OR operation is already in progress');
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
        _notify.danger('AND/OR operations require all array elements to be integers');
        return;
    }
    
    isMaxPairAndOrRunning = true;
    
    // Store original array
    originalArrayForMaxPair = [...myArray];
    
    // Show AND/OR pair visualization
    showMaxPairAndOrVisualization();
}

// NEW: Show Max Pair AND/OR Visualization
function showMaxPairAndOrVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Maximum AND/OR Pair Operations</h5>
        
        <!-- Results Section at the Top -->
        <div class="logical-results mb-4" id="logicalResults" style="display: none;">
            <h6 class="text-center mb-3">Results</h6>
            <div class="row">
                <div class="col-md-6">
                    <div class="stats-card">
                        <div>Maximum AND Pair</div>
                        <div class="stats-value" id="andPairIndices">-</div>
                        <div class="stats-value" id="andPairValues">-</div>
                        <div class="stats-value" id="andPairBinary">-</div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="stats-card">
                        <div>Maximum OR Pair</div>
                        <div class="stats-value" id="orPairIndices">-</div>
                        <div class="stats-value" id="orPairValues">-</div>
                        <div class="stats-value" id="orPairBinary">-</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalMaxPairArray"></div>
        </div>
        
        <div class="operation-explanation mt-3">
            <p class="mb-2"><strong>Logical Operations:</strong> Finding pairs with maximum AND and OR values</p>
            <p class="mb-0" id="maxPairExplanation">Initializing AND/OR pair search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="maxPairStepsContainer">
            <h6 class="text-center">AND/OR Pair Search Steps</h6>
            <div class="steps-container" id="maxPairSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMaxPair" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForMaxPair, 'originalMaxPairArray');
    
    performMaxPairAndOrAnimation();
}

// NEW: Perform Max Pair AND/OR Animation
function performMaxPairAndOrAnimation() {
    const arrayContainer = document.getElementById('originalMaxPairArray');
    const explanation = document.getElementById('maxPairExplanation');
    const stepsContainer = document.getElementById('maxPairSteps');
    const logicalResults = document.getElementById('logicalResults');
    const continueButton = document.getElementById('continueAfterMaxPair');
    
    // Result elements
    const andPairIndices = document.getElementById('andPairIndices');
    const andPairValues = document.getElementById('andPairValues');
    const andPairBinary = document.getElementById('andPairBinary');
    const orPairIndices = document.getElementById('orPairIndices');
    const orPairValues = document.getElementById('orPairValues');
    const orPairBinary = document.getElementById('orPairBinary');
    
    const arr = originalArrayForMaxPair.map(val => parseInt(val));
    let maxAndValue = -Infinity;
    let maxOrValue = -Infinity;
    let maxAndPair = [-1, -1];
    let maxOrPair = [-1, -1];
    let step = 0;
    let i = 0, j = 1;
    
    // Initialize results display
    logicalResults.style.display = 'block';
    andPairIndices.textContent = 'Searching...';
    andPairValues.textContent = '-';
    andPairBinary.textContent = '-';
    orPairIndices.textContent = 'Searching...';
    orPairValues.textContent = '-';
    orPairBinary.textContent = '-';
    
    function performAndOrStep() {
        if (i >= arr.length - 1) {
            // Algorithm completed
            explanation.innerHTML = `<strong>AND/OR Pair Search Completed!</strong> Found maximum AND and OR pairs.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Maximum AND pair: [${maxAndPair[0]},${maxAndPair[1]}] = ${maxAndValue}<br>
                    Maximum OR pair: [${maxOrPair[0]},${maxOrPair[1]}] = ${maxOrValue}
                </div>
            `;
            
            // Update final results
            updateResultsDisplay();
            
            // Highlight the results
            const elements = arrayContainer.querySelectorAll('.array-element');
            
            // Highlight AND pair
            setTimeout(() => {
                elements[maxAndPair[0]].querySelector('.element-value').classList.add('max-and-pair');
                elements[maxAndPair[1]].querySelector('.element-value').classList.add('max-and-pair');
            }, 500);
            
            // Highlight OR pair
            setTimeout(() => {
                elements[maxOrPair[0]].querySelector('.element-value').classList.add('max-or-pair');
                elements[maxOrPair[1]].querySelector('.element-value').classList.add('max-or-pair');
            }, 1500);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 8 seconds
            setTimeout(() => {
                returnToOriginalAfterMaxPair();
            }, 8000);
            
            continueButton.addEventListener('click', returnToOriginalAfterMaxPair);
            
            return;
        }
        
        if (j >= arr.length) {
            // Move to next i
            i++;
            j = i + 1;
            performAndOrStep();
            return;
        }
        
        step++;
        
        // Update explanation
        explanation.innerHTML = `Step ${step}: Checking pair [${i},${j}] = (${arr[i]}, ${arr[j]})`;
        
        // Highlight current pair
        const elements = arrayContainer.querySelectorAll('.array-element');
        const elementI = elements[i].querySelector('.element-value');
        const elementJ = elements[j].querySelector('.element-value');
        
        elementI.classList.add('and-pair-current');
        elementJ.classList.add('and-pair-current');
        
        // Calculate AND and OR values
        const andValue = arr[i] & arr[j];
        const orValue = arr[i] | arr[j];
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Pair [${i},${j}] = (${arr[i]}, ${arr[j]})<br>
                AND: ${arr[i]} & ${arr[j]} = ${andValue}<br>
                OR: ${arr[i]} | ${arr[j]} = ${orValue}
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Remove current highlights
            elementI.classList.remove('and-pair-current');
            elementJ.classList.remove('and-pair-current');
            
            // Update maximum values
            let updatedAnd = false;
            let updatedOr = false;
            
            if (andValue > maxAndValue) {
                maxAndValue = andValue;
                maxAndPair = [i, j];
                updatedAnd = true;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>New Max AND:</strong> [${i},${j}] = ${andValue}
                    </div>
                `;
                
                // Update results display
                updateResultsDisplay();
                
                // Briefly highlight new max AND pair
                elementI.classList.add('max-and-pair');
                elementJ.classList.add('max-and-pair');
                setTimeout(() => {
                    elementI.classList.remove('max-and-pair');
                    elementJ.classList.remove('max-and-pair');
                }, 1000);
            }
            
            if (orValue > maxOrValue) {
                maxOrValue = orValue;
                maxOrPair = [i, j];
                updatedOr = true;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>New Max OR:</strong> [${i},${j}] = ${orValue}
                    </div>
                `;
                
                // Update results display
                updateResultsDisplay();
                
                // Briefly highlight new max OR pair
                elementI.classList.add('max-or-pair');
                elementJ.classList.add('max-or-pair');
                setTimeout(() => {
                    elementI.classList.remove('max-or-pair');
                    elementJ.classList.remove('max-or-pair');
                }, 1000);
            }
            
            // Move to next pair
            j++;
            performAndOrStep();
        }, 1500);
    }
    
    // Helper function to update results display
    function updateResultsDisplay() {
        // Update AND pair results
        if (maxAndPair[0] !== -1 && maxAndPair[1] !== -1) {
            andPairIndices.textContent = `Indices: [${maxAndPair[0]}, ${maxAndPair[1]}]`;
            andPairValues.textContent = `Values: ${arr[maxAndPair[0]]} & ${arr[maxAndPair[1]]} = ${maxAndValue}`;
            andPairBinary.textContent = `Binary: ${arr[maxAndPair[0]].toString(2)} & ${arr[maxAndPair[1]].toString(2)} = ${maxAndValue.toString(2)}`;
        }
        
        // Update OR pair results
        if (maxOrPair[0] !== -1 && maxOrPair[1] !== -1) {
            orPairIndices.textContent = `Indices: [${maxOrPair[0]}, ${maxOrPair[1]}]`;
            orPairValues.textContent = `Values: ${arr[maxOrPair[0]]} | ${arr[maxOrPair[1]]} = ${maxOrValue}`;
            orPairBinary.textContent = `Binary: ${arr[maxOrPair[0]].toString(2)} | ${arr[maxOrPair[1]].toString(2)} = ${maxOrValue.toString(2)}`;
        }
    }
    
    // Start the algorithm
    performAndOrStep();
}

// NEW: Return to Original after Max Pair Operation
function returnToOriginalAfterMaxPair() {
    // Reset to original array
    myArray = [...originalArrayForMaxPair];
    originalArrayForMaxPair = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMaxPairAndOrRunning = false;
    
    _oplog.info('Max pair AND/OR operation completed - returned to original array');
    _notify.success('Returned to original array after AND/OR pair search');
}
// NEW: Largest Rectangle in Histogram Handler
function handleLargestRectangleHistogram() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isHistogramRunning) {
        _notify.warning('Histogram operation is already in progress');
        return;
    }
    
    // Check if array contains positive numbers
    let allPositiveNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (isNaN(num) || num < 0) {
            allPositiveNumbers = false;
            break;
        }
    }
    
    if (!allPositiveNumbers) {
        _notify.danger('Histogram requires all array elements to be non-negative numbers');
        return;
    }
    
    // Store original array
    originalArrayForHistogram = [...myArray];
    
    // Show histogram visualization
    showHistogramVisualization();
}

// NEW: Show Histogram Visualization
function showHistogramVisualization() {
    isHistogramRunning = true;
    
    const histogramContainer = document.createElement('div');
    histogramContainer.className = 'glass-card';
    histogramContainer.innerHTML = `
        <h4 class="text-center mb-4">Largest Rectangle in Histogram</h4>
        
        <div class="histogram-container" id="histogramBarsContainer">
            <!-- Histogram bars will be rendered here -->
        </div>
        
        <div class="row mt-4">
            <div class="col-md-6">
                <div class="stack-visualization">
                    <h6>Stack Status</h6>
                    <div id="stackContainer"></div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="area-calculation">
                    <h6>Current Calculation</h6>
                    <div id="currentCalculation"></div>
                    <div class="area-formula" id="areaFormula">
                        Area = height × width<br>
                        width = right - left - 1
                    </div>
                </div>
            </div>
        </div>
        
        <div class="algorithm-steps mt-3">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="histogramSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Area Found</div>
            <div class="stats-value" id="maxAreaValue">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Maximum Rectangle Indices</div>
            <div class="stats-value" id="maxAreaIndices">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3 w-100" id="continueAfterHistogram" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(histogramContainer);
    
    renderHistogramBars();
    performLargestRectangleAlgorithm();
}

// NEW: Render Histogram Bars
function renderHistogramBars() {
    const container = document.getElementById('histogramBarsContainer');
    container.innerHTML = '';
    
    const heights = originalArrayForHistogram.map(val => parseFloat(val));
    const maxHeight = Math.max(...heights);
    
    heights.forEach((height, index) => {
        const barContainer = document.createElement('div');
        barContainer.className = 'histogram-bar-container';
        
        const barHeight = (height / maxHeight) * 300;
        const bar = document.createElement('div');
        bar.className = 'element-value histogram-bar';
        bar.style.height = `${barHeight}px`;
        bar.style.setProperty('--bar-height', `${barHeight}px`);
        bar.textContent = height;
        bar.setAttribute('data-index', index);
        bar.setAttribute('data-height', height);
        
        const label = document.createElement('div');
        label.className = 'histogram-bar-label';
        label.textContent = `Index ${index}`;
        
        barContainer.appendChild(bar);
        barContainer.appendChild(label);
        container.appendChild(barContainer);
    });
}

// NEW: Perform Largest Rectangle Algorithm with Animation
function performLargestRectangleAlgorithm() {
    const heights = originalArrayForHistogram.map(val => parseFloat(val));
    const stack = [];
    let maxArea = 0;
    let maxStart = -1;
    let maxEnd = -1;
    let maxHeight = 0;
    let step = 0;
    let i = 0;
    
    const stepsContainer = document.getElementById('histogramSteps');
    const stackContainer = document.getElementById('stackContainer');
    const currentCalculation = document.getElementById('currentCalculation');
    const maxAreaValue = document.getElementById('maxAreaValue');
    const maxAreaIndices = document.getElementById('maxAreaIndices');
    const continueButton = document.getElementById('continueAfterHistogram');
    
    function updateStackVisualization() {
        stackContainer.innerHTML = '';
        stack.forEach((item, idx) => {
            const stackItem = document.createElement('div');
            stackItem.className = `stack-item ${idx === stack.length - 1 ? 'active' : ''}`;
            stackItem.textContent = `Index: ${item.index}, Height: ${heights[item.index]}`;
            stackContainer.appendChild(stackItem);
        });
        
        if (stack.length === 0) {
            const emptyMsg = document.createElement('div');
            emptyMsg.className = 'text-muted text-center';
            emptyMsg.textContent = 'Stack is empty';
            stackContainer.appendChild(emptyMsg);
        }
    }
    
    function highlightBar(index, className) {
        const bars = document.querySelectorAll('.histogram-bar');
        if (bars[index]) {
            bars[index].classList.add(className);
        }
    }
    
    function removeBarHighlight(index, className) {
        const bars = document.querySelectorAll('.histogram-bar');
        if (bars[index]) {
            bars[index].classList.remove(className);
        }
    }
    
    function removeAllHighlights() {
        const bars = document.querySelectorAll('.histogram-bar');
        bars.forEach(bar => {
            bar.classList.remove('histogram-current', 'histogram-in-stack', 'histogram-max-area', 
                               'histogram-left-boundary', 'histogram-right-boundary');
        });
    }
    
    function showAreaCalculation(index, height, left, right, area) {
        const formula = document.getElementById('areaFormula');
        formula.innerHTML = `
            Area = height × width<br>
            = ${height} × (${right} - ${left} - 1)<br>
            = ${height} × ${right - left - 1}<br>
            = ${area}
        `;
        
        // Highlight the area being calculated
        removeAllHighlights();
        highlightBar(index, 'histogram-current');
        
        for (let j = left + 1; j < right; j++) {
            if (j !== index) {
                highlightBar(j, 'histogram-in-stack');
            }
        }
        
        if (left >= 0) highlightBar(left, 'histogram-left-boundary');
        if (right < heights.length) highlightBar(right, 'histogram-right-boundary');
        
        // Show area visualization
        showAreaVisualization(left + 1, right - 1, height, area);
    }
    
    function showAreaVisualization(start, end, height, area) {
        // Remove existing area displays
        const existingAreas = document.querySelectorAll('.histogram-area-display');
        existingAreas.forEach(area => area.remove());
        
        if (start <= end) {
            const bars = document.querySelectorAll('.histogram-bar-container');
            const startRect = bars[start].getBoundingClientRect();
            const endRect = bars[end].getBoundingClientRect();
            const containerRect = document.getElementById('histogramBarsContainer').getBoundingClientRect();
            
            const areaDisplay = document.createElement('div');
            areaDisplay.className = 'histogram-area-display';
            areaDisplay.style.left = `${startRect.left - containerRect.left}px`;
            areaDisplay.style.top = `${containerRect.top - containerRect.top}px`;
            areaDisplay.style.width = `${endRect.right - startRect.left}px`;
            areaDisplay.textContent = `Area: ${area}`;
            
            document.getElementById('histogramBarsContainer').appendChild(areaDisplay);
        }
    }
    
    function performAlgorithmStep() {
        if (i <= heights.length) {
            const currentHeight = i < heights.length ? heights[i] : 0;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${i < heights.length ? 'active' : ''}">
                    <strong>Step ${step + 1}:</strong> 
                    ${i < heights.length ? 
                        `Processing index ${i}, height = ${currentHeight}` : 
                        'Processing remaining elements in stack'}
                </div>
            `;
            
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Highlight current bar
            if (i < heights.length) {
                removeAllHighlights();
                highlightBar(i, 'histogram-current');
                
                // Highlight stack elements
                stack.forEach(item => {
                    highlightBar(item.index, 'histogram-in-stack');
                });
            }
            
            setTimeout(() => {
                if (stack.length === 0 || (i < heights.length && heights[stack[stack.length - 1].index] <= currentHeight)) {
                    if (i < heights.length) {
                        stack.push({ index: i, height: currentHeight });
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Action:</strong> Pushed index ${i} to stack (height ${currentHeight})
                            </div>
                        `;
                        i++;
                        step++;
                        updateStackVisualization();
                        performAlgorithmStep();
                    } else {
                        i++;
                        performAlgorithmStep();
                    }
                } else {
                    // Pop from stack and calculate area
                    const top = stack.pop();
                    const height = heights[top.index];
                    const left = stack.length === 0 ? -1 : stack[stack.length - 1].index;
                    const right = i;
                    const width = right - left - 1;
                    const area = height * width;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Calculation:</strong> 
                            Popped index ${top.index}, height = ${height}<br>
                            Left boundary = ${left}, Right boundary = ${right}<br>
                            Width = ${right} - ${left} - 1 = ${width}<br>
                            Area = ${height} × ${width} = ${area}
                        </div>
                    `;
                    
                    showAreaCalculation(top.index, height, left, right, area);
                    
                    if (area > maxArea) {
                        maxArea = area;
                        maxStart = left + 1;
                        maxEnd = right - 1;
                        maxHeight = height;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>New Maximum!</strong> 
                                Area ${area} > previous max ${maxArea - area + area}
                            </div>
                        `;
                        
                        maxAreaValue.textContent = maxArea;
                        maxAreaIndices.textContent = `Indices ${maxStart}-${maxEnd}, Height ${maxHeight}`;
                        
                        // Highlight the new maximum area
                        removeAllHighlights();
                        for (let j = maxStart; j <= maxEnd; j++) {
                            highlightBar(j, 'histogram-max-area');
                        }
                    }
                    
                    updateStackVisualization();
                    step++;
                    
                    setTimeout(() => {
                        performAlgorithmStep();
                    }, 2000);
                }
            }, 1500);
        } else {
            // Algorithm completed
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Algorithm Completed!</strong> 
                    Maximum rectangular area = ${maxArea}
                </div>
            `;
            
            // Final highlight of maximum area
            removeAllHighlights();
            for (let j = maxStart; j <= maxEnd; j++) {
                highlightBar(j, 'histogram-max-area');
            }
            
            showAreaVisualization(maxStart, maxEnd, maxHeight, maxArea);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterHistogram();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterHistogram);
        }
    }
    
    // Start algorithm
    updateStackVisualization();
    performAlgorithmStep();
}

// NEW: Return to Original after Histogram
function returnToOriginalAfterHistogram() {
    // Reset to original array
    myArray = [...originalArrayForHistogram];
    originalArrayForHistogram = [];
    
    // Remove histogram visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isHistogramRunning = false;
    
    _oplog.info('Largest rectangle in histogram completed - returned to original array');
    _notify.success('Returned to original array after histogram operation');
}
// NEW: Fruit Into Baskets Handler
function handleFruitIntoBaskets() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isFruitBasketRunning) {
        _notify.warning('Fruit into baskets operation is already in progress');
        return;
    }
    
    // Check if array contains valid fruit types (numbers)
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseInt(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('Fruit into baskets requires all elements to be numbers (fruit types)');
        return;
    }
    
    isFruitBasketRunning = true;
    
    // Store original array
    originalArrayForFruitBasket = [...myArray];
    
    // Show fruit basket visualization
    showFruitBasketVisualization();
}
// NEW: Show Fruit Basket Visualization
function showFruitBasketVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Fruit Into Baskets Problem</h5>
        
        <div class="array-group">
            <div class="array-label">Fruit Trees Array</div>
            <div class="original-array-container" id="fruitBasketArray"></div>
        </div>
        
        <div class="basket-explanation">
            <p class="mb-2"><strong>Problem:</strong> Find maximum consecutive fruits you can pick with 2 baskets</p>
            <p class="mb-0" id="basketExplanation">Initializing sliding window with two baskets...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="basketStepsContainer">
            <h6 class="text-center">Sliding Window Steps</h6>
            <div class="steps-container" id="basketSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Current Basket Fruits</div>
            <div class="stats-value" id="currentBasketFruits">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Maximum Fruits Found</div>
            <div class="stats-value" id="maxFruitsValue">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Current Window</div>
            <div class="stats-value" id="currentWindow">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterBasket" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForFruitBasket, 'fruitBasketArray');
    
    performFruitBasketAlgorithm();
}
// NEW: Perform Fruit Basket Algorithm with Animation
function performFruitBasketAlgorithm() {
    const arrayContainer = document.getElementById('fruitBasketArray');
    const explanation = document.getElementById('basketExplanation');
    const stepsContainer = document.getElementById('basketSteps');
    const currentBasketFruits = document.getElementById('currentBasketFruits');
    const maxFruitsValue = document.getElementById('maxFruitsValue');
    const currentWindow = document.getElementById('currentWindow');
    const continueButton = document.getElementById('continueAfterBasket');
    
    const fruits = originalArrayForFruitBasket.map(val => parseInt(val));
    let left = 0;
    let maxFruits = 0;
    let basket = new Map(); // fruit type -> count
    let step = 0;
    
    function executeBasketStep(right) {
        if (right >= fruits.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Maximum fruits = ${maxFruits}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Maximum fruits you can pick = ${maxFruits}
                </div>
            `;
            
            // Highlight the final maximum window
            const elements = arrayContainer.querySelectorAll('.array-element');
            for (let i = left; i < fruits.length; i++) {
                if (i - left < maxFruits) {
                    setTimeout(() => {
                        elements[i].querySelector('.element-value').classList.add('basket-max');
                    }, (i - left) * 200);
                }
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterBasket();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterBasket);
            
            return;
        }
        
        step++;
        
        // Add current fruit to basket
        const currentFruit = fruits[right];
        basket.set(currentFruit, (basket.get(currentFruit) || 0) + 1);
        
        explanation.innerHTML = `Step ${step}: Adding fruit type ${currentFruit} at index ${right}`;
        
        // Highlight current fruit being added
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[right].querySelector('.element-value');
        currentElement.classList.add('basket-current');
        
        // Update basket display
        const basketTypes = Array.from(basket.keys()).join(', ');
        const basketCounts = Array.from(basket.values()).join(', ');
        currentBasketFruits.textContent = `Types: [${basketTypes}], Counts: [${basketCounts}]`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Added fruit ${currentFruit} at index ${right}
            </div>
        `;
        
        setTimeout(() => {
            currentElement.classList.remove('basket-current');
            currentElement.classList.add('basket-fruit');
            
            // If basket has more than 2 types, shrink from left
            if (basket.size > 2) {
                explanation.innerHTML = `Step ${step}: Too many fruit types (${basket.size}), removing from left`;
                
                const shrinkStep = () => {
                    if (basket.size > 2 && left <= right) {
                        const leftFruit = fruits[left];
                        basket.set(leftFruit, basket.get(leftFruit) - 1);
                        
                        if (basket.get(leftFruit) === 0) {
                            basket.delete(leftFruit);
                        }
                        
                        // Highlight removal
                        const leftElement = elements[left].querySelector('.element-value');
                        leftElement.classList.add('basket-removed');
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Step ${step}.${left}:</strong> Removed fruit ${leftFruit} from index ${left}
                            </div>
                        `;
                        
                        setTimeout(() => {
                            leftElement.classList.remove('basket-removed', 'basket-fruit');
                            left++;
                            
                            // Update current window display
                            currentWindow.textContent = `[${left}, ${right}]`;
                            
                            shrinkStep();
                        }, 800);
                    } else {
                        // Continue with next right pointer
                        updateMaxAndContinue(right);
                    }
                };
                
                shrinkStep();
            } else {
                updateMaxAndContinue(right);
            }
            
            function updateMaxAndContinue(right) {
                // Update max fruits
                const currentLength = right - left + 1;
                if (currentLength > maxFruits) {
                    maxFruits = currentLength;
                    
                    // Highlight the new maximum window
                    for (let i = left; i <= right; i++) {
                        elements[i].querySelector('.element-value').classList.add('basket-max');
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}:</strong> New maximum! Fruits = ${maxFruits} (indices ${left}-${right})
                        </div>
                    `;
                }
                
                maxFruitsValue.textContent = maxFruits;
                currentWindow.textContent = `[${left}, ${right}]`;
                
                // Scroll steps container
                stepsContainer.scrollTop = stepsContainer.scrollHeight;
                
                // Move to next right pointer
                setTimeout(() => {
                    executeBasketStep(right + 1);
                }, 1000);
            }
        }, 800);
    }
    
    // Start algorithm execution
    executeBasketStep(0);
}
// NEW: Return to Original after Fruit Basket
function returnToOriginalAfterBasket() {
    // Reset to original array
    myArray = [...originalArrayForFruitBasket];
    originalArrayForFruitBasket = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isFruitBasketRunning = false;
    
    _oplog.info('Fruit into baskets operation completed - returned to original array');
    _notify.success('Returned to original array after fruit basket operation');
}
// NEW: Element-wise Operation Handler
function handleElementWiseOperation(operation) {
    if (isElementWiseOpRunning) {
        _notify.warning('An element-wise operation is already in progress');
        return;
    }

    // Reset arrays
    elemWiseFirstArray = [];
    elemWiseSecondArray = [];
    elemWiseFirstSize = 0;
    elemWiseSecondSize = 0;
    currentElementWiseOp = operation;
    
    // Show input group
    elementWiseOperationGroup.style.display = 'block';
    elementWiseFirstArraySizeInput.focus();
    
    // Hide perform operation button initially
    performElementWiseOperationBtn.style.display = 'none';
    
    // Set button text based on operation
    const operationNames = {
        'add': 'Addition',
        'subtract': 'Subtraction', 
        'multiply': 'Multiplication',
        'divide': 'Division',
        'modulus': 'Modulus'
    };
    
    performElementWiseOperationBtn.innerHTML = 
        `<i class="fas fa-play me-2"></i>Perform ${operationNames[operation]} Operation`;
    
    _oplog.info(`Started element-wise ${operationNames[operation]} operation`);
}

// NEW: Confirm Element-wise First Array Size Handler
function handleConfirmElementWiseFirstArraySize() {
    const size = parseInt(elementWiseFirstArraySizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        elementWiseFirstArraySizeInput.focus();
        return;
    }
    
    elemWiseFirstSize = size;
    elemWiseFirstArray = [];
    
    // Create input fields for first array
    elementWiseFirstArrayInputs.innerHTML = '<label class="form-label">Enter numeric elements for First Array:</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="number" class="form-control element-wise-first-array-element" 
                   placeholder="Enter number" data-index="${i}" step="any">
        `;
        elementWiseFirstArrayInputs.appendChild(inputGroup);
    }
    
    _notify.success(`First array size set to ${size}. Please enter ${size} numeric elements.`);
    _oplog.info(`First array size set to ${size} for element-wise operation`);
}

// NEW: Confirm Element-wise Second Array Size Handler
function handleConfirmElementWiseSecondArraySize() {
    const size = parseInt(elementWiseSecondArraySizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        elementWiseSecondArraySizeInput.focus();
        return;
    }
    
    if (size !== elemWiseFirstSize) {
        _notify.danger(`Second array size must match first array size (${elemWiseFirstSize})`);
        return;
    }
    
    elemWiseSecondSize = size;
    elemWiseSecondArray = [];
    
    // Create input fields for second array
    elementWiseSecondArrayInputs.innerHTML = '<label class="form-label">Enter numeric elements for Second Array:</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="number" class="form-control element-wise-second-array-element" 
                   placeholder="Enter number" data-index="${i}" step="any">
        `;
        elementWiseSecondArrayInputs.appendChild(inputGroup);
    }
    
    // Show perform operation button
    performElementWiseOperationBtn.style.display = 'block';
    
    _notify.success(`Second array size set to ${size}. Please enter ${size} numeric elements.`);
    _oplog.info(`Second array size set to ${size} for element-wise operation`);
}

// NEW: Perform Element-wise Operation Handler
function handlePerformElementWiseOperation() {
    // Collect first array elements
    const firstArrayInputs = document.querySelectorAll('.element-wise-first-array-element');
    elemWiseFirstArray = [];
    
    for (let i = 0; i < firstArrayInputs.length; i++) {
        const value = firstArrayInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all elements for first array. Missing element at position ${i}`);
            firstArrayInputs[i].focus();
            return;
        }
        if (isNaN(parseFloat(value))) {
            _notify.danger(`Please enter valid numbers only. Invalid value at position ${i}`);
            firstArrayInputs[i].focus();
            return;
        }
        elemWiseFirstArray.push(parseFloat(value));
    }
    
    // Collect second array elements
    const secondArrayInputs = document.querySelectorAll('.element-wise-second-array-element');
    elemWiseSecondArray = [];
    
    for (let i = 0; i < secondArrayInputs.length; i++) {
        const value = secondArrayInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all elements for second array. Missing element at position ${i}`);
            secondArrayInputs[i].focus();
            return;
        }
        if (isNaN(parseFloat(value))) {
            _notify.danger(`Please enter valid numbers only. Invalid value at position ${i}`);
            secondArrayInputs[i].focus();
            return;
        }
        elemWiseSecondArray.push(parseFloat(value));
    }
    
    // Store original array
    originalArrayBeforeElemWise = [...myArray];
    
    // Hide input group
    elementWiseOperationGroup.style.display = 'none';
    
    // Start element-wise operation visualization
    showElementWiseOperationVisualization();
}

// NEW: Cancel Element-wise Operation Handler
function handleCancelElementWiseOperation() {
    elementWiseOperationGroup.style.display = 'none';
    elementWiseFirstArraySizeInput.value = '';
    elementWiseSecondArraySizeInput.value = '';
    elementWiseFirstArrayInputs.innerHTML = '';
    elementWiseSecondArrayInputs.innerHTML = '';
    performElementWiseOperationBtn.style.display = 'none';
    
    elemWiseFirstArray = [];
    elemWiseSecondArray = [];
    elemWiseFirstSize = 0;
    elemWiseSecondSize = 0;
    currentElementWiseOp = null;
    
    _oplog.info('Cancelled element-wise operation');
    _notify.info('Element-wise operation cancelled');
}

// NEW: Show Element-wise Operation Visualization
function showElementWiseOperationVisualization() {
    isElementWiseOpRunning = true;
    
    const operationNames = {
        'add': 'Addition',
        'subtract': 'Subtraction',
        'multiply': 'Multiplication (Hadamard)',
        'divide': 'Division',
        'modulus': 'Modulus'
    };
    
    const operationSymbols = {
        'add': '+',
        'subtract': '-',
        'multiply': '×',
        'divide': '÷',
        'modulus': '%'
    };
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'element-wise-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Element-wise ${operationNames[currentElementWiseOp]}</h5>
        
        <div class="element-wise-array-group">
            <div class="array-label">First Array (A)</div>
            <div class="original-array-container" id="elementWiseFirstArrayDisplay"></div>
        </div>
        
        <div class="element-wise-arrow">
            <i class="fas fa-${operationSymbols[currentElementWiseOp]}"></i>
        </div>
        
        <div class="element-wise-array-group">
            <div class="array-label">Second Array (B)</div>
            <div class="original-array-container" id="elementWiseSecondArrayDisplay"></div>
        </div>
        
        <div class="element-wise-arrow">
            <i class="fas fa-equals"></i>
        </div>
        
        <div class="element-wise-array-group">
            <div class="array-label">Result Array (A ${operationSymbols[currentElementWiseOp]} B)</div>
            <div class="transformed-array-container" id="elementWiseResultArrayDisplay"></div>
        </div>
        
        <div class="element-wise-explanation">
            <p class="mb-2"><strong>Element-wise ${operationNames[currentElementWiseOp]}:</strong> Performing operation on corresponding elements</p>
            <p class="mb-0" id="elementWiseExplanation">Starting element-wise operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="elementWiseStepsContainer">
            <h6 class="text-center">Element-wise Operation Steps</h6>
            <div class="steps-container" id="elementWiseSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterElementWise" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display the input arrays
    renderArrayInContainer(elemWiseFirstArray, 'elementWiseFirstArrayDisplay');
    renderArrayInContainer(elemWiseSecondArray, 'elementWiseSecondArrayDisplay');
    renderArrayInContainer([], 'elementWiseResultArrayDisplay');
    
    // Start element-wise operation animation
    performElementWiseOperationAnimation();
}

// NEW: Perform Element-wise Operation Animation
function performElementWiseOperationAnimation() {
    const firstContainer = document.getElementById('elementWiseFirstArrayDisplay');
    const secondContainer = document.getElementById('elementWiseSecondArrayDisplay');
    const resultContainer = document.getElementById('elementWiseResultArrayDisplay');
    const explanation = document.getElementById('elementWiseExplanation');
    const stepsContainer = document.getElementById('elementWiseSteps');
    const continueButton = document.getElementById('continueAfterElementWise');
    
    const operationNames = {
        'add': 'addition',
        'subtract': 'subtraction',
        'multiply': 'multiplication',
        'divide': 'division',
        'modulus': 'modulus'
    };
    
    const operationSymbols = {
        'add': '+',
        'subtract': '-',
        'multiply': '×',
        'divide': '÷',
        'modulus': '%'
    };
    
    let resultArray = [];
    let currentIndex = 0;
    
    function performElementWiseStep() {
        if (currentIndex >= elemWiseFirstArray.length) {
            // Operation completed
            explanation.innerHTML = `<strong>Element-wise ${operationNames[currentElementWiseOp]} Completed!</strong> All elements processed.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Element-wise ${operationNames[currentElementWiseOp]} completed! Result: [${resultArray.join(', ')}]
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterElementWise();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterElementWise);
            
            return;
        }
        
        const step = currentIndex + 1;
        const a = elemWiseFirstArray[currentIndex];
        const b = elemWiseSecondArray[currentIndex];
        
        explanation.innerHTML = `Step ${step}: Processing element at index ${currentIndex}`;
        
        // Highlight current elements being processed
        const firstElements = firstContainer.querySelectorAll('.array-element');
        const secondElements = secondContainer.querySelectorAll('.array-element');
        
        if (currentIndex < firstElements.length) {
            firstElements[currentIndex].querySelector('.element-value').classList.add('element-wise-highlight');
        }
        if (currentIndex < secondElements.length) {
            secondElements[currentIndex].querySelector('.element-value').classList.add('element-wise-highlight');
        }
        
        // Calculate result based on operation
        let result;
        let operationText;
        
        switch (currentElementWiseOp) {
            case 'add':
                result = a + b;
                operationText = `${a} + ${b} = ${result}`;
                break;
            case 'subtract':
                result = a - b;
                operationText = `${a} - ${b} = ${result}`;
                break;
            case 'multiply':
                result = a * b;
                operationText = `${a} × ${b} = ${result}`;
                break;
            case 'divide':
                if (b === 0) {
                    result = 'Undefined (division by zero)';
                    operationText = `${a} ÷ ${b} = Undefined`;
                } else {
                    result = a / b;
                    operationText = `${a} ÷ ${b} = ${result.toFixed(2)}`;
                }
                break;
            case 'modulus':
                if (b === 0) {
                    result = 'Undefined (modulus by zero)';
                    operationText = `${a} % ${b} = Undefined`;
                } else {
                    result = a % b;
                    operationText = `${a} % ${b} = ${result}`;
                }
                break;
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> A[${currentIndex}] ${operationSymbols[currentElementWiseOp]} B[${currentIndex}] = ${operationText}
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Remove highlights from input arrays
            if (currentIndex < firstElements.length) {
                firstElements[currentIndex].querySelector('.element-value').classList.remove('element-wise-highlight');
            }
            if (currentIndex < secondElements.length) {
                secondElements[currentIndex].querySelector('.element-value').classList.remove('element-wise-highlight');
            }
            
            // Add result to result array
            if (typeof result === 'number') {
                resultArray.push(result);
            } else {
                resultArray.push(result);
            }
            
            // Update result array display
            renderArrayInContainer(resultArray, 'elementWiseResultArrayDisplay');
            
            // Highlight the new result element
            const resultElements = resultContainer.querySelectorAll('.array-element');
            if (currentIndex < resultElements.length) {
                resultElements[currentIndex].querySelector('.element-value').classList.add('element-wise-result');
            }
            
            currentIndex++;
            performElementWiseStep();
        }, 1500);
    }
    
    // Start element-wise operation process
    performElementWiseStep();
}

// NEW: Return to Original after Element-wise Operation
function returnToOriginalAfterElementWise() {
    // Reset to original array
    myArray = [...originalArrayBeforeElemWise];
    originalArrayBeforeElemWise = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isElementWiseOpRunning = false;
    
    // Clear all element-wise operation data
    elemWiseFirstArray = [];
    elemWiseSecondArray = [];
    elemWiseFirstSize = 0;
    elemWiseSecondSize = 0;
    currentElementWiseOp = null;
    
    // Reset input groups
    elementWiseOperationGroup.style.display = 'none';
    elementWiseFirstArraySizeInput.value = '';
    elementWiseSecondArraySizeInput.value = '';
    elementWiseFirstArrayInputs.innerHTML = '';
    elementWiseSecondArrayInputs.innerHTML = '';
    performElementWiseOperationBtn.style.display = 'none';
    
    _oplog.info('Element-wise operation completed - returned to original array');
    _notify.success('Returned to original array after element-wise operation');
}
// NEW: Logical NOT Handler
function handleLogicalNot() {
    if (isLogicalOpRunning) {
        _notify.warning('A logical operation is already in progress');
        return;
    }

    // Reset and show NOT input group
    logicalNotGroup.style.display = 'block';
    logicalXorGroup.style.display = 'none';
    logicalNotSize.focus();
    
    _oplog.info('Started element-wise logical NOT operation');
}

// NEW: Logical XOR Handler
function handleLogicalXor() {
    if (isLogicalOpRunning) {
        _notify.warning('A logical operation is already in progress');
        return;
    }

    // Reset and show XOR input group
    logicalXorGroup.style.display = 'block';
    logicalNotGroup.style.display = 'none';
    logicalXorArrayCount.focus();
    
    _oplog.info('Started element-wise logical XOR operation');
}

// NEW: Confirm Logical NOT Size Handler
function handleConfirmLogicalNotSize() {
    const size = parseInt(logicalNotSize.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        logicalNotSize.focus();
        return;
    }
    
    // Create input fields for array elements
    logicalNotInputs.innerHTML = '<label class="form-label">Enter binary elements (0 or 1):</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="number" class="form-control logical-not-element" 
                   placeholder="Enter 0 or 1" min="0" max="1" data-index="${i}">
        `;
        logicalNotInputs.appendChild(inputGroup);
    }
    
    // Add perform button
    const performBtn = document.createElement('button');
    performBtn.className = 'btn btn-glow w-100 mt-2';
    performBtn.innerHTML = '<i class="fas fa-play me-2"></i>Perform Logical NOT Operation';
    performBtn.addEventListener('click', handlePerformLogicalNot);
    logicalNotInputs.appendChild(performBtn);
    
    _notify.success(`Array size set to ${size}. Please enter ${size} binary elements.`);
}

// NEW: Confirm Logical XOR Array Count Handler
function handleConfirmLogicalXorArrayCount() {
    const arrayCount = parseInt(logicalXorArrayCount.value);
    
    if (isNaN(arrayCount) || arrayCount < 2 || arrayCount > 5) {
        _notify.danger('Please enter a valid number of arrays between 2 and 5');
        logicalXorArrayCount.focus();
        return;
    }
    
    // Create input fields for array sizes
    logicalXorSizeInputs.innerHTML = '<label class="form-label">Enter sizes for each array:</label>';
    for (let i = 0; i < arrayCount; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Array ${i+1} Size</span>
            <input type="number" class="form-control logical-xor-size" 
                   placeholder="Enter size" min="1" max="20" data-index="${i}">
        `;
        logicalXorSizeInputs.appendChild(inputGroup);
    }
    
    // Add confirm sizes button
    const confirmSizesBtn = document.createElement('button');
    confirmSizesBtn.className = 'btn btn-glow w-100 mt-2';
    confirmSizesBtn.innerHTML = '<i class="fas fa-check me-2"></i>Confirm Array Sizes';
    confirmSizesBtn.addEventListener('click', handleConfirmLogicalXorSizes);
    logicalXorSizeInputs.appendChild(confirmSizesBtn);
    
    _notify.success(`Number of arrays set to ${arrayCount}. Please enter sizes for each array.`);
}

// NEW: Confirm Logical XOR Sizes Handler
function handleConfirmLogicalXorSizes() {
    const arrayCount = parseInt(logicalXorArrayCount.value);
    const sizeInputs = document.querySelectorAll('.logical-xor-size');
    
    logicalOpArrays = [];
    let allSizesValid = true;
    
    for (let i = 0; i < arrayCount; i++) {
        const size = parseInt(sizeInputs[i].value);
        if (isNaN(size) || size < 1 || size > 20) {
            _notify.danger(`Please enter a valid size for Array ${i+1}`);
            sizeInputs[i].focus();
            allSizesValid = false;
            break;
        }
        logicalOpArrays.push({ size: size, elements: [] });
    }
    
    if (!allSizesValid) return;
    
    // Create input fields for array elements
    logicalXorElementInputs.innerHTML = '<label class="form-label">Enter binary elements (0 or 1) for each array:</label>';
    
    for (let i = 0; i < arrayCount; i++) {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'mb-3';
        arrayGroup.innerHTML = `<h6>Array ${i+1} (Size: ${logicalOpArrays[i].size})</h6>`;
        
        for (let j = 0; j < logicalOpArrays[i].size; j++) {
            const inputGroup = document.createElement('div');
            inputGroup.className = 'input-group mb-2';
            inputGroup.innerHTML = `
                <span class="input-group-text">Element ${j}</span>
                <input type="number" class="form-control logical-xor-element" 
                       placeholder="Enter 0 or 1" min="0" max="1" 
                       data-array="${i}" data-index="${j}">
            `;
            arrayGroup.appendChild(inputGroup);
        }
        logicalXorElementInputs.appendChild(arrayGroup);
    }
    
    // Add perform button
    const performBtn = document.createElement('button');
    performBtn.className = 'btn btn-glow w-100 mt-2';
    performBtn.innerHTML = '<i class="fas fa-play me-2"></i>Perform Logical XOR Operation';
    performBtn.addEventListener('click', handlePerformLogicalXor);
    logicalXorElementInputs.appendChild(performBtn);
    
    _notify.success('Array sizes confirmed. Please enter binary elements for each array.');
}

// NEW: Perform Logical NOT Operation
function handlePerformLogicalNot() {
    const elementInputs = document.querySelectorAll('.logical-not-element');
    const inputArray = [];
    
    // Collect and validate elements
    for (let i = 0; i < elementInputs.length; i++) {
        const value = parseInt(elementInputs[i].value);
        if (isNaN(value) || (value !== 0 && value !== 1)) {
            _notify.danger(`Please enter valid binary value (0 or 1) for element ${i}`);
            elementInputs[i].focus();
            return;
        }
        inputArray.push(value);
    }
    
    // Store original array
    originalArrayForLogicalOps = [...inputArray];
    logicalOpType = 'NOT';
    
    // Hide input group
    logicalNotGroup.style.display = 'none';
    
    // Start NOT operation visualization
    showLogicalNotVisualization(inputArray);
}

// NEW: Perform Logical XOR Operation
function handlePerformLogicalXor() {
    const arrayCount = logicalOpArrays.length;
    const elementInputs = document.querySelectorAll('.logical-xor-element');
    
    // Reset arrays
    for (let i = 0; i < arrayCount; i++) {
        logicalOpArrays[i].elements = [];
    }
    
    // Collect and validate elements
    for (let i = 0; i < elementInputs.length; i++) {
        const arrayIndex = parseInt(elementInputs[i].getAttribute('data-array'));
        const elementIndex = parseInt(elementInputs[i].getAttribute('data-index'));
        const value = parseInt(elementInputs[i].value);
        
        if (isNaN(value) || (value !== 0 && value !== 1)) {
            _notify.info(`Please enter valid binary value (0 or 1) for Array ${arrayIndex+1}, Element ${elementIndex}`, 'danger');
            elementInputs[i].focus();
            return;
        }
        logicalOpArrays[arrayIndex].elements.push(value);
    }
    
    // Check if all arrays have the same size
    const firstSize = logicalOpArrays[0].elements.length;
    for (let i = 1; i < arrayCount; i++) {
        if (logicalOpArrays[i].elements.length !== firstSize) {
            _notify.danger('All arrays must have the same size for XOR operation');
            return;
        }
    }
    
    logicalOpType = 'XOR';
    
    // Hide input group
    logicalXorGroup.style.display = 'none';
    
    // Start XOR operation visualization
    showLogicalXorVisualization();
}

// NEW: Cancel Logical NOT Handler
function handleCancelLogicalNot() {
    logicalNotGroup.style.display = 'none';
    logicalNotSize.value = '';
    logicalNotInputs.innerHTML = '';
    
    _oplog.info('Cancelled logical NOT operation');
}

// NEW: Cancel Logical XOR Handler
function handleCancelLogicalXor() {
    logicalXorGroup.style.display = 'none';
    logicalXorArrayCount.value = '';
    logicalXorSizeInputs.innerHTML = '';
    logicalXorElementInputs.innerHTML = '';
    logicalOpArrays = [];
    
    _oplog.info('Cancelled logical XOR operation');
}
// NEW: Show Logical NOT Visualization
function showLogicalNotVisualization(inputArray) {
    isLogicalOpRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Element-wise Logical NOT Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Binary Array</div>
            <div class="original-array-container" id="originalLogicalArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">After Logical NOT Operation</div>
            <div class="transformed-array-container" id="transformedLogicalArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Logical NOT Operation:</strong> Each element is inverted (0→1, 1→0)</p>
            <p class="mb-0" id="logicalExplanation">Starting logical NOT operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="logicalStepsContainer">
            <h6 class="text-center">Logical NOT Steps</h6>
            <div class="steps-container" id="logicalSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterLogical" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original View
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(inputArray, 'originalLogicalArray');
    renderArrayInContainer([...inputArray], 'transformedLogicalArray');
    
    performLogicalNotAnimation(inputArray);
}

// NEW: Perform Logical NOT Animation
function performLogicalNotAnimation(inputArray) {
    const originalContainer = document.getElementById('originalLogicalArray');
    const transformedContainer = document.getElementById('transformedLogicalArray');
    const explanation = document.getElementById('logicalExplanation');
    const stepsContainer = document.getElementById('logicalSteps');
    const continueButton = document.getElementById('continueAfterLogical');
    
    const resultArray = [...inputArray];
    let currentIndex = 0;
    
    function performNotStep() {
        if (currentIndex >= inputArray.length) {
            // Operation completed
            explanation.innerHTML = `<strong>Logical NOT Operation Completed!</strong> All elements inverted successfully.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Logical NOT operation completed on all ${inputArray.length} elements
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterLogical();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterLogical);
            
            return;
        }
        
        const originalValue = inputArray[currentIndex];
        const notValue = originalValue === 0 ? 1 : 0;
        
        explanation.innerHTML = `Processing element [${currentIndex}]: ${originalValue} → ${notValue}`;
        
        // Highlight current element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        const originalElement = originalElements[currentIndex].querySelector('.element-value');
        const transformedElement = transformedElements[currentIndex].querySelector('.element-value');
        
        originalElement.classList.add('logical-not-current');
        transformedElement.classList.add('logical-not-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> NOT(${originalValue}) = ${notValue}
            </div>
        `;
        
        setTimeout(() => {
            // Apply NOT operation
            resultArray[currentIndex] = notValue;
            
            // Update transformed array display
            renderArrayInContainer(resultArray, 'transformedLogicalArray');
            
            // Remove highlight and add completion effect
            originalElement.classList.remove('logical-not-current');
            transformedElement.classList.remove('logical-not-current');
            transformedElements[currentIndex].querySelector('.element-value').classList.add('create', 'bounce');
            
            currentIndex++;
            performNotStep();
        }, 1500);
    }
    
    // Start NOT operation
    performNotStep();
}

// NEW: Show Logical XOR Visualization
function showLogicalXorVisualization() {
    isLogicalOpRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Element-wise Logical XOR Operation</h5>
        
        <div id="logicalXorArraysContainer"></div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">XOR Result Array</div>
            <div class="transformed-array-container" id="logicalXorResultArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Logical XOR Operation:</strong> Output is 1 when inputs differ, 0 when same</p>
            <p class="mb-0" id="logicalXorExplanation">Starting logical XOR operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="logicalXorStepsContainer">
            <h6 class="text-center">Logical XOR Steps</h6>
            <div class="steps-container" id="logicalXorSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterLogicalXor" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original View
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display input arrays
    const arraysContainer = document.getElementById('logicalXorArraysContainer');
    for (let i = 0; i < logicalOpArrays.length; i++) {
        const arrayGroup = document.createElement('div');
        arrayGroup.className = 'array-group';
        arrayGroup.innerHTML = `
            <div class="array-label">Array ${i+1}</div>
            <div class="original-array-container" id="logicalXorArray${i}"></div>
        `;
        arraysContainer.appendChild(arrayGroup);
        renderArrayInContainer(logicalOpArrays[i].elements, `logicalXorArray${i}`);
    }
    
    // Initialize result array with zeros
    const arraySize = logicalOpArrays[0].elements.length;
    logicalOpResultArray = Array(arraySize).fill(0);
    renderArrayInContainer(logicalOpResultArray, 'logicalXorResultArray');
    
    performLogicalXorAnimation();
}

// NEW: Perform Logical XOR Animation
function performLogicalXorAnimation() {
    const explanation = document.getElementById('logicalXorExplanation');
    const stepsContainer = document.getElementById('logicalXorSteps');
    const continueButton = document.getElementById('continueAfterLogicalXor');
    
    const arraySize = logicalOpArrays[0].elements.length;
    const arrayCount = logicalOpArrays.length;
    let currentElement = 0;
    
    function performXorStep() {
        if (currentElement >= arraySize) {
            // Operation completed
            explanation.innerHTML = `<strong>Logical XOR Operation Completed!</strong> All elements processed successfully.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> XOR operation completed on all ${arraySize} elements across ${arrayCount} arrays
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterLogical();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterLogical);
            
            return;
        }
        
        explanation.innerHTML = `Processing element position ${currentElement} across all arrays`;
        
        // Highlight current element in all arrays
        for (let i = 0; i < arrayCount; i++) {
            const arrayContainer = document.getElementById(`logicalXorArray${i}`);
            const elements = arrayContainer.querySelectorAll('.array-element');
            if (elements[currentElement]) {
                elements[currentElement].querySelector('.element-value').classList.add('logical-xor-current');
            }
        }
        
        // Calculate XOR step by step
        let xorResult = logicalOpArrays[0].elements[currentElement];
        let calculationSteps = `XOR calculation: ${logicalOpArrays[0].elements[currentElement]}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Element ${currentElement}:</strong> Starting XOR calculation...
            </div>
        `;
        
        setTimeout(() => {
            for (let i = 1; i < arrayCount; i++) {
                const currentValue = logicalOpArrays[i].elements[currentElement];
                const previousResult = xorResult;
                xorResult = (previousResult !== currentValue) ? 1 : 0;
                
                calculationSteps += ` XOR ${currentValue} = ${xorResult}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step:</strong> ${calculationSteps}
                    </div>
                `;
                
                // Update result array
                logicalOpResultArray[currentElement] = xorResult;
                renderArrayInContainer(logicalOpResultArray, 'logicalXorResultArray');
                
                // Highlight result element
                const resultContainer = document.getElementById('logicalXorResultArray');
                const resultElements = resultContainer.querySelectorAll('.array-element');
                if (resultElements[currentElement]) {
                    resultElements[currentElement].querySelector('.element-value').classList.add('create', 'bounce');
                }
            }
            
            // Remove highlights
            for (let i = 0; i < arrayCount; i++) {
                const arrayContainer = document.getElementById(`logicalXorArray${i}`);
                const elements = arrayContainer.querySelectorAll('.array-element');
                if (elements[currentElement]) {
                    elements[currentElement].querySelector('.element-value').classList.remove('logical-xor-current');
                }
            }
            
            currentElement++;
            performXorStep();
        }, 1000);
    }
    
    // Start XOR operation
    performXorStep();
}

// NEW: Return to Original after Logical Operations
function returnToOriginalAfterLogical() {
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isLogicalOpRunning = false;
    originalArrayForLogicalOps = [];
    logicalOpType = null;
    logicalOpArrays = [];
    logicalOpResultArray = [];
    
    // Clear all input groups
    logicalNotGroup.style.display = 'none';
    logicalXorGroup.style.display = 'none';
    logicalNotSize.value = '';
    logicalNotInputs.innerHTML = '';
    logicalXorArrayCount.value = '';
    logicalXorSizeInputs.innerHTML = '';
    logicalXorElementInputs.innerHTML = '';
    
    _oplog.info('Logical operation completed - returned to original view');
    _notify.success('Returned to original view after logical operation');
}
// Updated handler to use the simpler implementation
