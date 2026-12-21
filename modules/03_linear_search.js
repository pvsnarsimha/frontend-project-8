// ============================================================
// MODULE: LINEAR SEARCH
// handleLinearSearch, visualization, animation, countdown, blink, reset
// Lines in JS block: 4055–4589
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


function handleLinearSearch() {
    if (isLinearSearchRunning) {
        _notify.warning('A linear search is already in progress');
        return;
    }
    
    const element = linearSearchElement.value.trim();
    if (element === '') {
        _notify.warning('Please enter an element to search');
        linearSearchElement.focus();
        return;
    }
    
    if (!myArray || myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    isLinearSearchRunning = true;
    linearSearchBtn.disabled = true;
    
    // Store original array for auto-reset
    originalArrayForLinearSearch = [...myArray];
    
    // Create visualization container for linear search
    showLinearSearchVisualization(element);
}

// NEW: Show Linear Search Visualization with Dual Array Display
function showLinearSearchVisualization(target) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Linear Search Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalLinearSearchArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Linear Search Process</div>
            <div class="transformed-array-container" id="processLinearSearchArray"></div>
        </div>
        
        <div class="search-results-header mt-3" id="linearSearchResultsHeader" style="display: none;">
            <h6 class="text-center">Search Results</h6>
        </div>
        
        <div class="algorithm-explanation mt-3" id="linearSearchExplanationContainer">
            <h6>Linear Search Algorithm</h6>
            <p>Linear search checks each element in the array sequentially until the target is found or the end is reached.</p>
            
            <div class="code-snippet">
                function linearSearch(arr, target) {<br>
                &nbsp;&nbsp;for (let i = 0; i < arr.length; i++) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;if (arr[i] === target) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;return i; // Found at index i<br>
                &nbsp;&nbsp;&nbsp;&nbsp;}<br>
                &nbsp;&nbsp;}<br>
                &nbsp;&nbsp;return -1; // Not found<br>
                }
            </div>
            
            <div id="linearSearchAlgorithmSteps">
                <div class="algorithm-step">
                    <strong>Step 1:</strong> Start from the first element (index 0)
                </div>
                <div class="algorithm-step">
                    <strong>Step 2:</strong> Compare current element with target
                </div>
                <div class="algorithm-step">
                    <strong>Step 3:</strong> If match found, return current index
                </div>
                <div class="algorithm-step">
                    <strong>Step 4:</strong> Move to next element and repeat Step 2
                </div>
                <div class="algorithm-step">
                    <strong>Step 5:</strong> If end of array reached, element not found
                </div>
            </div>
        </div>
        
        <div class="algorithm-steps mt-3" id="linearSearchStepsContainer">
            <h6 class="text-center">Linear Search Steps</h6>
            <div class="steps-container" id="linearSearchSteps"></div>
        </div>
        
        <div class="stats-card mt-3" id="linearSearchStats" style="display: none;">
            <div>Total Comparisons</div>
            <div class="stats-value" id="comparisonsCount">0</div>
        </div>
        
        <div class="auto-return-notice mt-3">
            <p class="text-center text-info">
                <i class="fas fa-info-circle me-2"></i>
                Will automatically return to original array in <span id="autoReturnTimer">20</span> seconds...
            </p>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterLinearSearch" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array Now
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Store original array in a variable accessible to animation
    window.originalArrayForLinearSearch = [...myArray];
    
    // Render both arrays
    renderArrayInContainer(window.originalArrayForLinearSearch, 'originalLinearSearchArray');
    renderArrayInContainer([...window.originalArrayForLinearSearch], 'processLinearSearchArray');
    
    // Start countdown timer
    startLinearSearchCountdown();
    
    // Start linear search animation
    performLinearSearchAnimation(target);
}

// NEW: Start Auto-Return Countdown
function startLinearSearchCountdown() {
    let timeLeft = 20;
    const timerElement = document.getElementById('autoReturnTimer');
    
    window.linearSearchCountdownInterval = setInterval(() => {
        timeLeft--;
        if (timerElement) {
            timerElement.textContent = timeLeft;
        }
        
        if (timeLeft <= 0) {
            clearInterval(window.linearSearchCountdownInterval);
            resetAfterLinearSearch();
        }
    }, 1000);
}

// NEW: Perform Linear Search with Full Animation
function performLinearSearchAnimation(target) {
    const originalContainer = document.getElementById('originalLinearSearchArray');
    const processContainer = document.getElementById('processLinearSearchArray');
    const stepsContainer = document.getElementById('linearSearchSteps');
    const comparisonsCount = document.getElementById('comparisonsCount');
    const resultsHeader = document.getElementById('linearSearchResultsHeader');
    const statsCard = document.getElementById('linearSearchStats');
    const continueButton = document.getElementById('continueAfterLinearSearch');
    
    const arr = [...window.originalArrayForLinearSearch];
    let currentIndex = 0;
    let comparisons = 0;
    let found = false;
    let foundIndex = -1;
    
    // Clear steps container
    stepsContainer.innerHTML = '';
    
    // Add initial step
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 0:</strong> Starting linear search for target: "${target}"
        </div>
    `;
    
    // Convert search value appropriately
    let searchValue = target;
    if (arr.every(item => typeof item === 'number' || !isNaN(parseFloat(item)))) {
        searchValue = !isNaN(parseFloat(target)) ? parseFloat(target) : target;
    }
    
    function performSearchStep() {
        if (currentIndex >= arr.length) {
            // Element not found - complete search
            const notFoundMessage = `Element "${target}" not found in the array`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${currentIndex + 1}:</strong> Reached end of array. ${notFoundMessage}
                </div>
                <div class="algorithm-step active">
                    <strong>Result:</strong> Search unsuccessful! Total comparisons: ${comparisons}
                </div>
            `;
            
            // Update display
            document.getElementById('linearSearchExplanationContainer').innerHTML += `
                <div class="alert alert-danger mt-3">
                    <strong>✗ Not Found:</strong> "${target}" does not exist in the array
                </div>
            `;
            
            if (statsCard) statsCard.style.display = 'block';
            if (resultsHeader) resultsHeader.style.display = 'block';
            comparisonsCount.textContent = comparisons;
            
            // Show result in search results area
            const searchResultsDiv = document.getElementById('searchResults');
            if (searchResultsDiv) {
                searchResultsDiv.innerHTML = `
                    <div class="alert alert-danger">
                        <strong>✗ Not Found:</strong> Element "${target}" not found in the array
                    </div>
                `;
            }
            
            // Blink all elements in red for "not found"
            blinkAllElementsForLinearSearch('error', 2000);
            
            // Show continue button
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', resetAfterLinearSearch);
            
            _oplog.info(`Linear search for "${target}" - not found after ${comparisons} comparisons`);
            _notify.danger(`Element "${target}" not found`);
            
            return;
        }
        
        const currentValue = arr[currentIndex];
        comparisons++;
        
        // Update comparison count display
        if (statsCard) statsCard.style.display = 'block';
        if (resultsHeader) resultsHeader.style.display = 'block';
        comparisonsCount.textContent = comparisons;
        
        // Step message
        const stepNumber = currentIndex + 1;
        const isMatch = currentValue == searchValue;
        
        // Highlight in process array
        const processElements = processContainer.querySelectorAll('.array-element');
        const originalElements = originalContainer.querySelectorAll('.array-element');
        
        // Mark previous elements as checked
        for (let i = 0; i < currentIndex; i++) {
            const prevProcessElement = processElements[i];
            const prevOriginalElement = originalElements[i];
            const prevValueDiv = prevProcessElement.querySelector('.element-value');
            const prevOriginalValueDiv = prevOriginalElement.querySelector('.element-value');
            
            prevValueDiv.classList.remove('linear-search-current', 'searching');
            prevValueDiv.classList.add('linear-search-checked');
            prevOriginalValueDiv.classList.add('linear-search-checked');
        }
        
        // Highlight current element
        const currentProcessElement = processElements[currentIndex];
        const currentOriginalElement = originalElements[currentIndex];
        const currentValueDiv = currentProcessElement.querySelector('.element-value');
        const currentOriginalValueDiv = currentOriginalElement.querySelector('.element-value');
        
        currentValueDiv.classList.remove('linear-search-checked');
        currentValueDiv.classList.add('linear-search-current', 'searching');
        currentOriginalValueDiv.classList.add('searching');
        
        // Add step to container
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${isMatch ? 'active' : ''}">
                <strong>Step ${stepNumber}:</strong> Checking index ${currentIndex}: "${currentValue}" ${isMatch ? '→ MATCH FOUND!' : '→ Not a match'}
            </div>
        `;
        
        // Scroll to show current step
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Update explanation area
        const explanationContainer = document.getElementById('linearSearchExplanationContainer');
        const stepDivs = explanationContainer.querySelectorAll('.algorithm-step');
        stepDivs.forEach(step => step.classList.remove('active'));
        
        if (currentIndex === 0) {
            stepDivs[0]?.classList.add('active');
        } else {
            stepDivs[3]?.classList.add('active');
        }
        stepDivs[1]?.classList.add('active');
        
        // Update search results area
        const searchResultsDiv = document.getElementById('searchResults');
        if (searchResultsDiv) {
            searchResultsDiv.innerHTML = `
                <div class="alert alert-info">
                    <strong>Searching:</strong> Checking index ${currentIndex}: "${currentValue}"<br>
                    <strong>Comparisons made:</strong> ${comparisons}
                </div>
            `;
        }
        
        if (isMatch) {
            // Element found!
            found = true;
            foundIndex = currentIndex;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>FOUND!</strong> Element "${target}" found at index ${currentIndex}!
                </div>
                <div class="algorithm-step active">
                    <strong>Result:</strong> Search successful! Total comparisons: ${comparisons}
                </div>
            `;
            
            // Highlight as found
            currentValueDiv.classList.remove('linear-search-current', 'searching');
            currentValueDiv.classList.add('linear-search-found');
            currentOriginalValueDiv.classList.add('linear-search-found');
            
            // Update explanation
            stepDivs[2]?.classList.add('active');
            
            // Update search results
            if (searchResultsDiv) {
                searchResultsDiv.innerHTML = `
                    <div class="alert alert-success">
                        <strong>✓ Found!</strong> Element "${target}" found at index ${currentIndex}<br>
                        <strong>Total comparisons:</strong> ${comparisons}<br>
                        <strong>Time complexity:</strong> O(n) - linear time
                    </div>
                `;
            }
            
            // Update explanation container
            explanationContainer.innerHTML = `
                <h6>Linear Search Algorithm - FOUND!</h6>
                <div class="alert alert-success">
                    <strong>✓ SUCCESS:</strong> Element "${target}" found at index ${currentIndex}<br>
                    <strong>Comparisons made:</strong> ${comparisons}
                </div>
                ${explanationContainer.innerHTML}
            `;
            
            // Blink found element
            blinkFoundElementForLinearSearch(currentIndex, 3000);
            
            // Show success notification
            _notify.success(`Element "${target}" found at index ${currentIndex}`);
            _oplog.success(`Linear search found "${target}" at index ${currentIndex} after ${comparisons} comparisons`);
            
            // Show continue button
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', resetAfterLinearSearch);
            
        } else {
            // Continue to next element
            setTimeout(() => {
                currentValueDiv.classList.remove('linear-search-current', 'searching');
                currentValueDiv.classList.add('linear-search-checked');
                currentOriginalValueDiv.classList.add('linear-search-checked');
                
                currentIndex++;
                performSearchStep();
            }, 800);
        }
    }
    
    // Start the search
    setTimeout(() => {
        performSearchStep();
    }, 1000);
}

// NEW: Blink found element for linear search
function blinkFoundElementForLinearSearch(index, duration) {
    const processContainer = document.getElementById('processLinearSearchArray');
    const originalContainer = document.getElementById('originalLinearSearchArray');
    
    if (!processContainer || !originalContainer) return;
    
    const processElements = processContainer.querySelectorAll('.array-element');
    const originalElements = originalContainer.querySelectorAll('.array-element');
    
    if (!processElements[index] || !originalElements[index]) return;
    
    const processValueDiv = processElements[index].querySelector('.element-value');
    const originalValueDiv = originalElements[index].querySelector('.element-value');
    
    let blinkCount = 0;
    const maxBlinks = 6;
    
    const blinkInterval = setInterval(() => {
        if (blinkCount % 2 === 0) {
            processValueDiv.style.backgroundColor = '#28a745';
            processValueDiv.style.color = 'white';
            processValueDiv.style.transform = 'scale(1.2)';
            processValueDiv.style.boxShadow = '0 0 15px #28a745';
            
            originalValueDiv.style.backgroundColor = '#28a745';
            originalValueDiv.style.color = 'white';
            originalValueDiv.style.transform = 'scale(1.2)';
            originalValueDiv.style.boxShadow = '0 0 15px #28a745';
        } else {
            processValueDiv.style.backgroundColor = '';
            processValueDiv.style.color = '';
            processValueDiv.style.transform = '';
            processValueDiv.style.boxShadow = '';
            
            originalValueDiv.style.backgroundColor = '';
            originalValueDiv.style.color = '';
            originalValueDiv.style.transform = '';
            originalValueDiv.style.boxShadow = '';
        }
        
        blinkCount++;
        if (blinkCount >= maxBlinks) {
            clearInterval(blinkInterval);
            setTimeout(() => {
                processValueDiv.style.backgroundColor = '';
                processValueDiv.style.color = '';
                processValueDiv.style.transform = '';
                processValueDiv.style.boxShadow = '';
                
                originalValueDiv.style.backgroundColor = '';
                originalValueDiv.style.color = '';
                originalValueDiv.style.transform = '';
                originalValueDiv.style.boxShadow = '';
            }, 100);
        }
    }, duration / maxBlinks);
}

// NEW: Blink all elements for linear search (not found)
function blinkAllElementsForLinearSearch(type, duration) {
    const processContainer = document.getElementById('processLinearSearchArray');
    const originalContainer = document.getElementById('originalLinearSearchArray');
    
    if (!processContainer || !originalContainer) return;
    
    const processElements = processContainer.querySelectorAll('.array-element');
    const originalElements = originalContainer.querySelectorAll('.array-element');
    
    let blinkCount = 0;
    const maxBlinks = 6;
    
    const blinkInterval = setInterval(() => {
        processElements.forEach((element) => {
            const valueDiv = element.querySelector('.element-value');
            if (blinkCount % 2 === 0) {
                valueDiv.style.backgroundColor = '#dc3545';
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
        
        originalElements.forEach((element) => {
            const valueDiv = element.querySelector('.element-value');
            if (blinkCount % 2 === 0) {
                valueDiv.style.backgroundColor = '#dc3545';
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
            setTimeout(() => {
                processElements.forEach((element) => {
                    const valueDiv = element.querySelector('.element-value');
                    valueDiv.style.backgroundColor = '';
                    valueDiv.style.color = '';
                    valueDiv.style.transform = '';
                    valueDiv.style.boxShadow = '';
                });
                originalElements.forEach((element) => {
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

// NEW: Reset after Linear Search
function resetAfterLinearSearch() {
    // Clear countdown interval
    if (window.linearSearchCountdownInterval) {
        clearInterval(window.linearSearchCountdownInterval);
    }
    
    // Reset to original array
    if (window.originalArrayForLinearSearch) {
        myArray = [...window.originalArrayForLinearSearch];
        window.originalArrayForLinearSearch = [];
    }
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset search results area
    const searchResultsDiv = document.getElementById('searchResults');
    if (searchResultsDiv) {
        searchResultsDiv.innerHTML = '<p class="text-center mb-0">Search results will appear here</p>';
    }
    
    // Reset state
    isLinearSearchRunning = false;
    linearSearchBtn.disabled = false;
    linearSearchElement.value = '';
    
    // Reset algorithm steps highlighting in original algorithm steps area
    const steps = document.getElementById('algorithmSteps');
    if (steps) {
        const stepElements = steps.querySelectorAll('.algorithm-step');
        stepElements.forEach(step => step.classList.remove('active'));
    }
    
    _oplog.info('Linear search completed - returned to original array');
    _notify.success('Returned to original array after linear search');
}
// NEW: Binary Search Handler
