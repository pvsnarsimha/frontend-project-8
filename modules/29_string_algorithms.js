// ============================================================
// MODULE: STRING ALGORITHMS
// WordConcat, CountSmaller, UglyNumbers, PerfectNumbers, Armstrong, PascalTriangle, RandomPick, ConsecutiveSeq, ConvertToEnglish, DigitOne, AddDigits, HappyNumber, ExcelColumn
// Lines in JS block: 55177–59795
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


function handleStartWordConcatSearch() {
    if (isWordConcatSearchActive) {
        _notify.warning('Word concatenation search is already running');
        return;
    }
    
    // Show input section
    wordConcatInputSection.style.display = 'block';
    textStringInputField.focus();
    
    _oplog.info('Started word concatenation substring search operation');
}

// NEW: Run Word Concatenation Search Handler
function handleRunWordConcatSearch() {
    const inputTextString = textStringInputField.value.trim();
    const wordsInputText = searchWordsInputField.value.trim();
    
    if (inputTextString === '') {
        _notify.danger('Please enter a text string');
        textStringInputField.focus();
        return;
    }
    
    if (wordsInputText === '') {
        _notify.danger('Please enter search words');
        searchWordsInputField.focus();
        return;
    }
    
    const searchWordsArray = wordsInputText.split(',').map(word => word.trim()).filter(word => word !== '');
    
    if (searchWordsArray.length === 0) {
        _notify.danger('Please enter valid words separated by commas');
        searchWordsInputField.focus();
        return;
    }
    
    // Check if all words have same length
    const firstWordLength = searchWordsArray[0].length;
    if (!searchWordsArray.every(word => word.length === firstWordLength)) {
        _notify.danger('All search words must have the same length');
        searchWordsInputField.focus();
        return;
    }
    
    // Store original array
    originalArrayBeforeWordConcat = [...myArray];
    
    // Hide input section
    wordConcatInputSection.style.display = 'none';
    
    // Start word concatenation visualization
    showWordConcatVisualization(inputTextString, searchWordsArray);
}

// NEW: Stop Word Concatenation Search Handler
function handleStopWordConcatSearch() {
    wordConcatInputSection.style.display = 'none';
    textStringInputField.value = '';
    searchWordsInputField.value = '';
    
    _oplog.info('Cancelled word concatenation search operation');
    _notify.info('Word concatenation search cancelled');
}
// NEW: Show Word Concatenation Visualization
function showWordConcatVisualization(textString, wordsArray) {
    isWordConcatSearchActive = true;
    
    const visualizationContainer = document.createElement('div');
    visualizationContainer.className = 'dual-operation-container';
    visualizationContainer.innerHTML = `
        <h5 class="text-center mb-3">Substring with Concatenation of All Words</h5>
        
        <div class="array-group">
            <div class="array-label">Input Text String (Length: ${textString.length})</div>
            <div class="original-array-container" id="textStringVisualization"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Search Words (${wordsArray.length} words)</div>
            <div class="original-array-container" id="wordsArrayVisualization"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Found Starting Positions</div>
            <div class="transformed-array-container" id="concatResultsVisualization"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find starting indices where substring contains all words in any order</p>
            <p class="mb-0" id="wordConcatAlgorithmExplanation">Initializing word concatenation search algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="wordConcatStepsArea">
            <h6 class="text-center">Algorithm Execution Steps</h6>
            <div class="steps-container" id="wordConcatStepsContainer"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Found Starting Indices</div>
            <div class="stats-value" id="foundPositionsDisplay">[]</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Total Valid Substrings</div>
            <div class="stats-value" id="totalSubstringsCount">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="finishWordConcatBtn" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(visualizationContainer);
    
    // Display the input text as individual characters
    renderTextAsCharacterGrid(textString, 'textStringVisualization');
    
    // Display words
    renderArrayInContainer(wordsArray, 'wordsArrayVisualization');
    
    // Initialize results display
    renderArrayInContainer([], 'concatResultsVisualization');
    
    // Start algorithm animation
    executeWordConcatAlgorithm(textString, wordsArray);
}

// NEW: Render Text as Character Grid for visualization
function renderTextAsCharacterGrid(text, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    for (let i = 0; i < text.length; i++) {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value">${text[i]}</div>
            <div class="element-index">${i}</div>
        `;
        container.appendChild(arrayElement);
    }
}
// NEW: Execute Word Concatenation Algorithm
function executeWordConcatAlgorithm(sourceText, targetWords) {
    const textContainer = document.getElementById('textStringVisualization');
    const resultsContainer = document.getElementById('concatResultsVisualization');
    const explanation = document.getElementById('wordConcatAlgorithmExplanation');
    const stepsContainer = document.getElementById('wordConcatStepsContainer');
    const foundPositionsDisplay = document.getElementById('foundPositionsDisplay');
    const totalSubstringsCount = document.getElementById('totalSubstringsCount');
    const finishButton = document.getElementById('finishWordConcatBtn');
    
    const singleWordLength = targetWords[0].length;
    const totalWordsCount = targetWords.length;
    const concatenationLength = singleWordLength * totalWordsCount;
    const wordFrequencyMap = new Map();
    const foundStartPositions = [];
    
    // Initialize word frequency counter
    targetWords.forEach(word => {
        wordFrequencyMap.set(word, (wordFrequencyMap.get(word) || 0) + 1);
    });
    
    let algorithmStep = 0;
    let currentSearchPosition = 0;
    
    function processSearchWindow(windowStart) {
        if (windowStart > sourceText.length - concatenationLength) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Found ${foundStartPositions.length} valid starting positions.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final Result:</strong> Valid starting indices: [${foundStartPositions.join(', ')}]
                </div>
            `;
            
            // Display results
            renderArrayInContainer(foundStartPositions.map(pos => `Position ${pos}`), 'concatResultsVisualization');
            
            // Highlight found positions in the text
            const textElements = textContainer.querySelectorAll('.array-element');
            foundStartPositions.forEach((position, index) => {
                setTimeout(() => {
                    for (let j = position; j < position + concatenationLength; j++) {
                        if (j < textElements.length) {
                            textElements[j].querySelector('.element-value').classList.add('success-color');
                        }
                    }
                }, index * 300);
            });
            
            foundPositionsDisplay.textContent = `[${foundStartPositions.join(', ')}]`;
            totalSubstringsCount.textContent = foundStartPositions.length;
            finishButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                resetAfterWordConcatSearch();
            }, 10000);
            
            finishButton.addEventListener('click', resetAfterWordConcatSearch);
            
            return;
        }
        
        algorithmStep++;
        currentSearchPosition = windowStart;
        
        explanation.innerHTML = `Examining window starting at position ${windowStart}: "${sourceText.substring(windowStart, windowStart + Math.min(10, sourceText.length - windowStart))}..."`;
        
        // Highlight current window in the text
        const textElements = textContainer.querySelectorAll('.array-element');
        
        // Remove previous highlights
        textElements.forEach(el => {
            el.querySelector('.element-value').classList.remove('window-current', 'window-checking', 'success-color', 'danger-color', 'info-color');
        });
        
        // Highlight current search window
        for (let j = windowStart; j < windowStart + concatenationLength && j < sourceText.length; j++) {
            textElements[j].querySelector('.element-value').classList.add('window-current');
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${algorithmStep}:</strong> Checking window starting at position ${windowStart}
            </div>
        `;
        
        // Scroll to bottom of steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            const currentWordCounts = new Map();
            let isWindowValid = true;
            let wordValidationStep = 0;
            
            function validateCurrentWord(wordIndex) {
                if (wordIndex >= totalWordsCount) {
                    // All words matched successfully
                    foundStartPositions.push(windowStart);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${algorithmStep}.${wordValidationStep}:</strong> ✅ Valid word concatenation found at position ${windowStart}!
                        </div>
                    `;
                    
                    // Highlight the valid window
                    for (let k = windowStart; k < windowStart + concatenationLength; k++) {
                        textElements[k].querySelector('.element-value').classList.remove('window-current');
                        textElements[k].querySelector('.element-value').classList.add('success-color');
                    }
                    
                    foundPositionsDisplay.textContent = `[${foundStartPositions.join(', ')}]`;
                    totalSubstringsCount.textContent = foundStartPositions.length;
                    
                    // Move to next search position
                    setTimeout(() => {
                        processSearchWindow(windowStart + 1);
                    }, 2000);
                    
                    return;
                }
                
                wordValidationStep++;
                const currentWordStart = windowStart + wordIndex * singleWordLength;
                const extractedWord = sourceText.substring(currentWordStart, currentWordStart + singleWordLength);
                
                // Highlight current word being validated
                for (let k = currentWordStart; k < currentWordStart + singleWordLength; k++) {
                    textElements[k].querySelector('.element-value').classList.add('window-checking');
                }
                
                explanation.innerHTML = `Validating word at positions ${currentWordStart}-${currentWordStart + singleWordLength - 1}: "${extractedWord}"`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${algorithmStep}.${wordValidationStep}:</strong> Checking word "${extractedWord}" at position ${currentWordStart}
                    </div>
                `;
                
                // Scroll to bottom
                stepsContainer.scrollTop = stepsContainer.scrollHeight;
                
                setTimeout(() => {
                    if (!wordFrequencyMap.has(extractedWord)) {
                        // Invalid word - not in our target words
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Step ${algorithmStep}.${wordValidationStep}:</strong> ❌ "${extractedWord}" not in target word list
                            </div>
                        `;
                        
                        // Highlight invalid word
                        for (let k = currentWordStart; k < currentWordStart + singleWordLength; k++) {
                            textElements[k].querySelector('.element-value').classList.remove('window-checking');
                            textElements[k].querySelector('.element-value').classList.add('danger-color');
                        }
                        
                        isWindowValid = false;
                    } else {
                        currentWordCounts.set(extractedWord, (currentWordCounts.get(extractedWord) || 0) + 1);
                        
                        if (currentWordCounts.get(extractedWord) > wordFrequencyMap.get(extractedWord)) {
                            // Too many occurrences of this word
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step active">
                                    <strong>Step ${algorithmStep}.${wordValidationStep}:</strong> ❌ Too many "${extractedWord}" (${currentWordCounts.get(extractedWord)} > ${wordFrequencyMap.get(extractedWord)})
                                </div>
                            `;
                            
                            isWindowValid = false;
                        } else {
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step">
                                    <strong>Step ${algorithmStep}.${wordValidationStep}:</strong> ✅ "${extractedWord}" validated (${currentWordCounts.get(extractedWord)}/${wordFrequencyMap.get(extractedWord)})
                                </div>
                            `;
                        }
                    }
                    
                    // Remove temporary highlights
                    for (let k = currentWordStart; k < currentWordStart + singleWordLength; k++) {
                        textElements[k].querySelector('.element-value').classList.remove('window-checking');
                        if (isWindowValid) {
                            textElements[k].querySelector('.element-value').classList.add('info-color');
                        }
                    }
                    
                    if (!isWindowValid) {
                        // Invalid window found, move to next search position
                        setTimeout(() => {
                            processSearchWindow(windowStart + 1);
                        }, 1500);
                    } else {
                        // Validate next word in current window
                        setTimeout(() => {
                            validateCurrentWord(wordIndex + 1);
                        }, 1000);
                    }
                }, 1500);
            }
            
            // Start validating words in current window
            validateCurrentWord(0);
            
        }, 1500);
    }
    
    // Start algorithm execution from first position
    processSearchWindow(0);
}
// NEW: Reset after Word Concatenation Search
function resetAfterWordConcatSearch() {
    // Reset to original array
    myArray = [...originalArrayBeforeWordConcat];
    originalArrayBeforeWordConcat = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isWordConcatSearchActive = false;
    
    // Clear input fields
    textStringInputField.value = '';
    searchWordsInputField.value = '';
    
    _oplog.info('Word concatenation search completed - returned to original array');
    _notify.success('Returned to original array after word concatenation search');
}
// NEW: Count Smaller Numbers After Self Handler
function handleCountSmallerAfterSelf() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isSmallerCountRunning) {
        _notify.warning('Count operation is already in progress');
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
        _notify.danger('This operation requires all array elements to be numbers');
        return;
    }
    
    isSmallerCountRunning = true;
    
    // Store original array
    originalArrayForSmallerCount = [...myArray];
    
    // Show smaller count visualization
    showSmallerCountVisualization();
}
// NEW: Show Smaller Count Visualization
function showSmallerCountVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Count of Smaller Numbers After Self</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSmallerCountArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Counting Process</div>
            <div class="transformed-array-container" id="transformedSmallerCountArray"></div>
        </div>
        
        <!-- Results Table positioned below the counting process array -->
        <div class="array-group">
            <div class="array-label">Results Table</div>
            <div class="smaller-count-results-container">
                <div id="smallerCountResultsTable">
                    <p class="text-center text-muted">Results will appear here as the algorithm progresses...</p>
                </div>
            </div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> For each element, count how many elements to the right are smaller</p>
            <p class="mb-0" id="smallerCountExplanation">Initializing count operation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="smallerCountStepsContainer">
            <h6 class="text-center">Counting Steps</h6>
            <div class="steps-container" id="smallerCountSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSmallerCount" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSmallerCount, 'originalSmallerCountArray');
    renderArrayInContainer([...originalArrayForSmallerCount], 'transformedSmallerCountArray');
    
    performSmallerCountAnimation();
}

// NEW: Perform Smaller Count Animation
function performSmallerCountAnimation() {
    const originalContainer = document.getElementById('originalSmallerCountArray');
    const transformedContainer = document.getElementById('transformedSmallerCountArray');
    const explanation = document.getElementById('smallerCountExplanation');
    const stepsContainer = document.getElementById('smallerCountSteps');
    const resultsTable = document.getElementById('smallerCountResultsTable');
    const continueButton = document.getElementById('continueAfterSmallerCount');
    
    const arr = originalArrayForSmallerCount.map(val => parseFloat(val));
    const n = arr.length;
    const result = new Array(n).fill(0);
    let currentIndex = 0;
    let step = 0;
    
    // Initialize results table
    initializeResultsTable(arr, result);
    
    function performCountStep() {
        if (currentIndex >= n) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Counting Completed!</strong> All elements processed.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Counting completed for all elements
                </div>
            `;
            
            // Update final results table
            updateResultsTable(arr, result);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterSmallerCount();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSmallerCount);
            
            return;
        }
        
        step++;
        explanation.innerHTML = `Processing element at index ${currentIndex}: ${arr[currentIndex]}`;
        
        // Highlight current element
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        const currentElement = transformedElements[currentIndex].querySelector('.element-value');
        currentElement.classList.add('smaller-count-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Processing element [${currentIndex}] = ${arr[currentIndex]}
            </div>
        `;
        
        let count = 0;
        let comparisonStep = 0;
        
        function performComparison(j) {
            if (j >= n) {
                // All comparisons completed for current element
                result[currentIndex] = count;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}.${comparisonStep}:</strong> Total smaller elements after [${currentIndex}] = ${count}
                    </div>
                `;
                
                // Highlight the result
                currentElement.classList.remove('smaller-count-current');
                currentElement.classList.add('smaller-count-result');
                currentElement.textContent = `${arr[currentIndex]} (${count})`;
                
                // Update results table for this element
                updateResultsTableRow(currentIndex, arr, result);
                
                // Move to next element
                currentIndex++;
                setTimeout(performCountStep, 1000);
                return;
            }
            
            comparisonStep++;
            
            if (j <= currentIndex) {
                // Skip elements before or at current index
                performComparison(j + 1);
                return;
            }
            
            explanation.innerHTML = `Comparing [${currentIndex}]=${arr[currentIndex]} with [${j}]=${arr[j]}`;
            
            // Highlight compared element
            const comparedElement = transformedElements[j].querySelector('.element-value');
            comparedElement.classList.add('smaller-count-compared');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}.${comparisonStep}:</strong> Compare [${currentIndex}]=${arr[currentIndex]} with [${j}]=${arr[j]}
                </div>
            `;
            
            setTimeout(() => {
                if (arr[j] < arr[currentIndex]) {
                    // Found a smaller element
                    count++;
                    comparedElement.classList.remove('smaller-count-compared');
                    comparedElement.classList.add('smaller-count-smaller');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}.${comparisonStep}:</strong> [${j}]=${arr[j]} is SMALLER than [${currentIndex}]=${arr[currentIndex]} - Count: ${count}
                        </div>
                    `;
                    
                    setTimeout(() => {
                        comparedElement.classList.remove('smaller-count-smaller');
                        performComparison(j + 1);
                    }, 1000);
                } else {
                    // Element is not smaller
                    comparedElement.classList.remove('smaller-count-compared');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}.${comparisonStep}:</strong> [${j}]=${arr[j]} is NOT smaller than [${currentIndex}]=${arr[currentIndex]} - Count: ${count}
                        </div>
                    `;
                    
                    performComparison(j + 1);
                }
            }, 1000);
        }
        
        // Start comparisons for current element
        setTimeout(() => {
            performComparison(currentIndex + 1);
        }, 1000);
    }
    
    // Start counting process
    performCountStep();
}

// NEW: Initialize Results Table
function initializeResultsTable(arr, result) {
    const resultsTable = document.getElementById('smallerCountResultsTable');
    
    let tableHTML = `
        <table class="smaller-count-table">
            <thead>
                <tr>
                    <th>Index</th>
                    <th>Element Value</th>
                    <th>Count of Smaller Numbers After Self</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    for (let i = 0; i < arr.length; i++) {
        tableHTML += `
            <tr id="resultRow-${i}">
                <td>[${i}]</td>
                <td>${arr[i]}</td>
                <td id="resultCount-${i}">-</td>
            </tr>
        `;
    }
    
    tableHTML += `
            </tbody>
        </table>
    `;
    
    resultsTable.innerHTML = tableHTML;
}

// NEW: Update Results Table Row
function updateResultsTableRow(index, arr, result) {
    const resultCountCell = document.getElementById(`resultCount-${index}`);
    const resultRow = document.getElementById(`resultRow-${index}`);
    
    if (resultCountCell && resultRow) {
        resultCountCell.textContent = result[index];
        resultCountCell.classList.add('stats-value');
        resultRow.style.background = 'rgba(0, 184, 148, 0.1)';
        
        // Add animation effect
        setTimeout(() => {
            resultCountCell.classList.add('pulse');
            setTimeout(() => {
                resultCountCell.classList.remove('pulse');
            }, 500);
        }, 100);
    }
}

// NEW: Update Complete Results Table
function updateResultsTable(arr, result) {
    const resultsTable = document.getElementById('smallerCountResultsTable');
    
    let tableHTML = `
        <table class="smaller-count-table">
            <thead>
                <tr>
                    <th>Index</th>
                    <th>Element Value</th>
                    <th>Count of Smaller Numbers After Self</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    for (let i = 0; i < arr.length; i++) {
        tableHTML += `
            <tr style="background: rgba(0, 184, 148, 0.1);">
                <td>[${i}]</td>
                <td>${arr[i]}</td>
                <td class="stats-value">${result[i]}</td>
            </tr>
        `;
    }
    
    tableHTML += `
            </tbody>
        </table>
        <div class="text-center mt-3">
            <small class="text-success">
                <i class="fas fa-check-circle me-1"></i>
                All counts calculated successfully!
            </small>
        </div>
    `;
    
    resultsTable.innerHTML = tableHTML;
}

// NEW: Return to Original after Smaller Count
function returnToOriginalAfterSmallerCount() {
    // Reset to original array
    myArray = [...originalArrayForSmallerCount];
    originalArrayForSmallerCount = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSmallerCountRunning = false;
    
    _oplog.info('Count of smaller numbers after self completed - returned to original array');
    _notify.success('Returned to original array after count operation');
}
// NEW: Check Ugly Number Handler
function handleCheckUglyNumber() {
    const num = parseInt(uglyNumberInput.value);
    
    if (isNaN(num) || num < 1) {
        _notify.danger('Please enter a valid positive number');
        uglyNumberInput.focus();
        return;
    }
    
    if (isUglyNumberOperationRunning) {
        _notify.warning('An ugly number operation is already in progress');
        return;
    }
    
    isUglyNumberOperationRunning = true;
    
    // Show visualization
    showUglyNumberCheckVisualization(num);
}

// NEW: Find Nth Ugly Number Handler
function handleFindNthUglyNumber() {
    const n = parseInt(nthUglyNumberInput.value);
    
    if (isNaN(n) || n < 1 || n > 100) {
        _notify.danger('Please enter a valid n between 1 and 100');
        nthUglyNumberInput.focus();
        return;
    }
    
    if (isUglyNumberOperationRunning) {
        _notify.warning('An ugly number operation is already in progress');
        return;
    }
    
    isUglyNumberOperationRunning = true;
    
    // Show visualization
    showNthUglyNumberVisualization(n);
}

// NEW: Find Super Ugly Number Handler
function handleFindSuperUglyNumber() {
    const n = parseInt(superUglyNInput.value);
    const primesInput = superUglyPrimesInput.value.trim();
    
    if (isNaN(n) || n < 1 || n > 50) {
        _notify.danger('Please enter a valid n between 1 and 50');
        superUglyNInput.focus();
        return;
    }
    
    if (primesInput === '') {
        _notify.danger('Please enter prime numbers separated by commas');
        superUglyPrimesInput.focus();
        return;
    }
    
    // Parse primes
    const primes = primesInput.split(',').map(p => parseInt(p.trim())).filter(p => !isNaN(p) && p > 1);
    
    if (primes.length === 0) {
        _notify.show('Please enter valid prime numbers (e.g., 2,3,5,7)', 'danger');
        superUglyPrimesInput.focus();
        return;
    }
    
    if (isUglyNumberOperationRunning) {
        _notify.warning('An ugly number operation is already in progress');
        return;
    }
    
    isUglyNumberOperationRunning = true;
    
    // Show visualization
    showSuperUglyNumberVisualization(n, primes);
}

// ===================================================================
// UGLY NUMBERS — redesigned "Ugly Monster Factory" visualizers
//   Check Ugly (LC 263) · Nth Ugly (LC 264) · Super Ugly (LC 313)
// ===================================================================
const __ug = {
    kind: 'check', speed: 1, mode: 'play', waiter: null, running: false, guess: null,
    solved: { check: {}, nth: {}, super: {} },
    el(id) { return document.getElementById(id); },
    alive() { return !!document.getElementById('ugStage'); },
    sleep(ms) { return new Promise((res, rej) => setTimeout(() => __ug.alive() ? res() : rej('gone'), ms / __ug.speed)); },
    gate(ms) {
        if (!__ug.alive()) return Promise.reject('gone');
        if (__ug.mode === 'step') return new Promise(res => { __ug.waiter = res; const b = __ug.el('ugNext'); if (b) b.classList.add('glow'); });
        return __ug.sleep(ms);
    },
    challenges: {
        check: [
            { n: 6, t: 'Easy peasy', h: '2 × 3' },
            { n: 14, t: 'Sneaky 7', h: 'Something alien inside…' },
            { n: 1, t: 'The weird one', h: 'No factors at all?!' },
            { n: 125, t: 'Five fiver', h: '5 × 5 × 5' },
            { n: 210, t: 'Almost!', h: '2·3·5·… wait' }
        ],
        nth: [
            { n: 1, t: 'Baby step', h: 'The very first' },
            { n: 7, t: 'Lucky 7', h: 'Count them!' },
            { n: 10, t: 'LeetCode classic', h: 'Example 1' },
            { n: 11, t: 'Tie alert', h: 'Two robots agree!' },
            { n: 20, t: 'Marathon', h: 'Use 4× speed 🏃' }
        ],
        super: [
            { n: 12, p: [2, 7, 13, 19], t: 'LeetCode classic', h: 'Example 1' },
            { n: 1, p: [2, 3, 5], t: 'Trick question', h: 'Always the same!' },
            { n: 6, p: [3, 5], t: 'No twos!', h: 'Odd numbers only' },
            { n: 8, p: [2, 3], t: 'Two robots', h: '1,2,3,4,6…' },
            { n: 10, p: [2, 5, 7], t: 'Lucky seven', h: '7 joins the party' }
        ]
    },
    pcol: ['#f43f5e', '#f59e0b', '#10b981', '#0ea5e9', '#8b5cf6', '#ec4899', '#14b8a6', '#6366f1']
};

function __ugStyles() {
    if (document.getElementById('ug-styles')) return;
    const s = document.createElement('style');
    s.id = 'ug-styles';
    s.textContent = `
.ug{font-family:'Segoe UI',system-ui,sans-serif;color:#1e293b;max-width:960px;margin:0 auto;padding:6px}
.ug-hero{display:flex;gap:18px;align-items:center;color:#fff;border-radius:18px;padding:18px 22px;position:relative;overflow:hidden;background:linear-gradient(135deg,#14532d,#4d7c0f 50%,#a16207);box-shadow:0 10px 30px rgba(77,124,15,.35)}
.ug-hero:after{content:'2 3 5 × ÷ 2 3 5';position:absolute;right:-6px;bottom:-8px;font-size:40px;font-weight:900;opacity:.1;letter-spacing:6px;white-space:nowrap}
.ug-face{font-size:54px;line-height:1;animation:ugBob 2.4s ease-in-out infinite;cursor:pointer;user-select:none;filter:drop-shadow(0 6px 8px rgba(0,0,0,.35))}
.ug-face.happy{animation:ugJump .7s ease 2}.ug-face.sad{animation:ugShake .5s ease 2}.ug-face.think{animation:ugTilt 1s ease-in-out infinite}
.ug-hero h4{margin:0;font-weight:800}
.ug-tag{background:#fde047;color:#14532d;font-size:11px;font-weight:800;padding:3px 9px;border-radius:20px;margin-left:8px;vertical-align:middle}
.ug-bubble{margin-top:8px;background:#fff;color:#14532d;padding:8px 14px;border-radius:14px;font-weight:600;font-size:14px;display:inline-block;position:relative;max-width:640px}
.ug-bubble:before{content:'';position:absolute;left:-8px;top:12px;border:8px solid transparent;border-right-color:#fff;border-left:0}
.ug-bubble.pop{animation:ugPop .35s ease}
.ug-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin:14px 0}
.ug-card{background:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 4px 14px rgba(15,23,42,.08);border:1px solid #e2e8f0}
.ug-card h6{font-weight:800;color:#4d7c0f;margin-bottom:6px}
.ug-card p{font-size:13px;margin:0 0 4px}
.ug-k{font-family:'JetBrains Mono',monospace;background:#ecfccb;color:#3f6212;border-radius:6px;padding:1px 7px;font-weight:700;white-space:nowrap}
.ug-guess{background:linear-gradient(135deg,#f7fee7,#fefce8);border:2px dashed #bef264;border-radius:16px;padding:14px 16px;margin-bottom:14px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center}
.ug-guess input{width:90px;border:2px solid #bef264;border-radius:10px;padding:6px 10px;font-weight:800;font-size:16px;text-align:center}
.ug-gbtn{border:2px solid #bef264;background:#fff;border-radius:30px;padding:6px 14px;font-weight:800;cursor:pointer}
.ug-gbtn.on{background:#65a30d;color:#fff;border-color:#65a30d}
.ug-ctrl{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;background:#fff;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,.08);margin-bottom:14px}
.ug-btn{border:none;border-radius:40px;padding:9px 18px;font-weight:700;color:#fff;cursor:pointer;transition:transform .15s;font-size:14px}
.ug-btn:hover:not(:disabled){transform:translateY(-2px)}.ug-btn:disabled{opacity:.5;cursor:not-allowed}
.ug-btn.p{background:linear-gradient(135deg,#65a30d,#16a34a)}.ug-btn.s{background:linear-gradient(135deg,#6366f1,#8b5cf6)}
.ug-btn.f{background:linear-gradient(135deg,#f59e0b,#ea580c)}
.ug-btn.o{background:#fff;color:#4d7c0f;border:2px solid #d9f99d}
.ug-btn.glow{animation:ugGlow 1s ease-in-out infinite}
.ug-speed{display:flex;gap:4px;background:#f1f5f9;border-radius:30px;padding:3px}
.ug-speed button{border:none;background:transparent;border-radius:30px;padding:5px 11px;font-weight:700;font-size:12px;color:#475569;cursor:pointer}
.ug-speed button.on{background:#65a30d;color:#fff}
.ug-stage{border-radius:18px;padding:18px;margin-bottom:14px;background:radial-gradient(circle at 50% 0%,#365314,#1a2e05 80%);color:#ecfccb;box-shadow:0 8px 24px rgba(26,46,5,.35);overflow-x:auto}
.ug-stage-t{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-weight:800;margin-bottom:10px}
.ug-arena{display:flex;align-items:center;justify-content:center;gap:40px;flex-wrap:wrap;min-height:220px}
.ug-blasters{display:flex;flex-direction:column;gap:12px}
.ug-blaster{display:flex;align-items:center;gap:8px;background:#1a2e05;border:2px solid #4d7c0f;border-radius:14px;padding:6px 14px;font-weight:900;font-size:20px;transition:all .3s;min-width:150px}
.ug-blaster small{font-size:11px;color:#bef264;font-weight:700;margin-left:auto}
.ug-blaster.on{border-color:#facc15;background:#3f6212;box-shadow:0 0 18px rgba(250,204,21,.6);transform:translateX(8px)}
.ug-blaster.miss{border-color:#ef4444;animation:ugShake .4s ease}
.ug-monster{width:170px;height:170px;border-radius:50% 50% 46% 46%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,#a3e635,#4d7c0f 70%);box-shadow:0 10px 30px rgba(0,0,0,.4),inset -10px -14px 0 rgba(0,0,0,.15);position:relative;transition:transform .35s cubic-bezier(.34,1.56,.64,1),background .4s}
.ug-monster .eyes{font-size:26px;line-height:1}
.ug-monster .num{font-size:40px;font-weight:900;color:#fff;text-shadow:0 3px 6px rgba(0,0,0,.4);font-family:'JetBrains Mono',monospace}
.ug-monster.hit{animation:ugHit .45s ease}
.ug-monster.alien{background:radial-gradient(circle at 35% 30%,#c4b5fd,#6d28d9 70%)}
.ug-monster.one{background:radial-gradient(circle at 35% 30%,#fde047,#ca8a04 70%)}
.ug-zap{position:absolute;top:-34px;left:50%;transform:translateX(-50%);font-weight:900;font-size:22px;color:#facc15;animation:ugZap .8s ease forwards;white-space:nowrap;text-shadow:0 2px 6px rgba(0,0,0,.5)}
.ug-tree{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:14px;min-height:34px;align-items:center;font-family:'JetBrains Mono',monospace;font-weight:800}
.ug-tree span.f{padding:4px 10px;border-radius:10px;color:#fff;animation:ugPop .35s ease}
.ug-tree span.x{color:#a3e635}
.ug-calc{margin-top:12px;text-align:center;font-family:'JetBrains Mono',monospace;font-size:15px;min-height:26px}
.ug-calc .a{color:#facc15;font-weight:900;font-size:18px}
.ug-machines{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.ug-machine{background:#1a2e05;border:2px solid var(--c);border-radius:16px;padding:10px 12px;min-width:120px;text-align:center;transition:all .3s;position:relative}
.ug-machine .bot{font-size:30px;line-height:1}
.ug-machine .nm{font-weight:900;color:var(--c);font-size:15px}
.ug-machine .eq{font-family:'JetBrains Mono',monospace;font-size:13px;color:#d9f99d;margin-top:4px}
.ug-machine .cand{font-family:'JetBrains Mono',monospace;font-size:22px;font-weight:900;color:#fff}
.ug-machine.win{background:#3f6212;box-shadow:0 0 22px var(--c);transform:translateY(-8px) scale(1.06)}
.ug-machine.win .bot{animation:ugJump .6s ease}
.ug-machine.lose{opacity:.55}
.ug-machine .ding{position:absolute;top:-16px;right:-8px;background:#facc15;color:#1a2e05;font-weight:900;font-size:11px;padding:2px 8px;border-radius:10px;animation:ugPop .3s ease}
.ug-belt-l{font-size:11px;font-weight:700;color:#bef264;letter-spacing:.6px;text-transform:uppercase;margin:18px 0 6px;text-align:center}
.ug-belt{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:10px;border-radius:12px;background:repeating-linear-gradient(90deg,#27272a 0 14px,#3f3f46 14px 28px);min-height:72px}
.ug-item{width:52px;border-radius:10px;background:#ecfccb;color:#1a2e05;text-align:center;padding:4px 0 2px;position:relative;animation:ugDrop .5s cubic-bezier(.34,1.56,.64,1)}
.ug-item b{display:block;font-size:16px;font-family:'JetBrains Mono',monospace}
.ug-item small{font-size:9px;color:#4d7c0f;font-weight:700}
.ug-item.new{background:#facc15;box-shadow:0 0 14px rgba(250,204,21,.8)}
.ug-item.ans{background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;transform:scale(1.15)}
.ug-item.ans small{color:#fff}
.ug-ptrs{display:flex;gap:2px;justify-content:center;flex-wrap:wrap;margin-top:2px;min-height:14px}
.ug-ptrs i{font-style:normal;font-size:9px;font-weight:900;color:#fff;border-radius:6px;padding:0 4px}
.ug-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:14px;margin-bottom:14px}
.ug-code{background:#0f172a;border-radius:14px;padding:12px 0;font-family:'JetBrains Mono','Courier New',monospace;font-size:12.5px;color:#e2e8f0}
.ug-code .hd{color:#94a3b8;font-size:11px;padding:0 14px 6px;font-weight:700;letter-spacing:.5px}
.ug-code .ln{padding:2px 14px;white-space:pre;border-left:3px solid transparent;transition:background .2s}
.ug-code .ln.on{background:rgba(163,230,53,.16);border-left-color:#a3e635}
.ug-code .kw{color:#c084fc}.ug-code .fn{color:#60a5fa}.ug-code .nm{color:#fbbf24}.ug-code .cm{color:#64748b}
.ug-log{max-height:260px;overflow:auto;display:flex;flex-direction:column;gap:6px}
.ug-log div{padding:7px 10px;border-radius:9px;background:#f8fafc;font-size:13px;animation:ugSlide .3s ease;border-left:4px solid #cbd5e1}
.ug-log .g{border-left-color:#22c55e;background:#f0fdf4}.ug-log .r{border-left-color:#ef4444;background:#fef2f2}.ug-log .y{border-left-color:#f59e0b;background:#fffbeb}.ug-log .p{border-left-color:#8b5cf6;background:#f5f3ff}
.ug-final{width:100%;box-sizing:border-box;border-radius:16px;padding:18px;text-align:center;margin-bottom:14px;animation:ugPop .5s ease;border:2px solid}
.ug-final.y{background:linear-gradient(135deg,#f7fee7,#ecfccb);border-color:#a3e635}
.ug-final.n{background:linear-gradient(135deg,#f5f3ff,#ede9fe);border-color:#c4b5fd}
.ug-final h5{font-weight:800}
.ug-big{font-size:54px;font-weight:900;background:linear-gradient(135deg,#65a30d,#ca8a04);-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1.1}
.ug-verdict{margin-top:10px;font-weight:800;font-size:15px;padding:8px 14px;border-radius:12px;display:inline-block}
.ug-verdict.y{background:#dcfce7;color:#166534}.ug-verdict.n{background:#fef3c7;color:#92400e}
.ug-chal{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
.ug-ch{background:#fff;border:2px solid #d9f99d;border-radius:14px;padding:10px;text-align:center;cursor:pointer;transition:all .2s;position:relative}
.ug-ch:hover{transform:translateY(-4px) rotate(-1deg);border-color:#65a30d;box-shadow:0 8px 18px rgba(101,163,13,.25)}
.ug-ch .t{font-size:12px;font-weight:800;color:#334155}
.ug-ch .s{font-family:'JetBrains Mono',monospace;font-weight:900;font-size:14px;color:#4d7c0f;margin:4px 0;word-break:break-word}
.ug-ch .h{font-size:11px;color:#64748b}
.ug-ch.done:after{content:'✅';position:absolute;top:-10px;right:-8px;font-size:20px}
.ug-ch.cur{border-color:#ca8a04;background:#fefce8}
.ug-conf{position:fixed;top:-12px;width:9px;height:14px;z-index:9999;pointer-events:none;border-radius:2px;animation:ugConf linear forwards}
@keyframes ugBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes ugJump{0%,100%{transform:translateY(0)}40%{transform:translateY(-18px) scale(1.15) rotate(-8deg)}}
@keyframes ugShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px) rotate(-3deg)}50%{transform:translateX(7px) rotate(3deg)}75%{transform:translateX(-4px)}}
@keyframes ugTilt{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
@keyframes ugPop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}
@keyframes ugHit{0%{transform:scale(1)}30%{transform:scale(.8) rotate(-6deg)}60%{transform:scale(1.08) rotate(4deg)}100%{transform:scale(1)}}
@keyframes ugZap{0%{opacity:0;transform:translate(-50%,10px) scale(.5)}30%{opacity:1;transform:translate(-50%,0) scale(1.3)}100%{opacity:0;transform:translate(-50%,-30px)}}
@keyframes ugDrop{0%{transform:translateY(-40px) scale(.5);opacity:0}100%{transform:none;opacity:1}}
@keyframes ugSlide{from{transform:translateX(-10px);opacity:0}to{transform:none;opacity:1}}
@keyframes ugGlow{0%,100%{box-shadow:0 0 0 0 rgba(99,102,241,.6)}50%{box-shadow:0 0 0 8px rgba(99,102,241,0)}}
@keyframes ugConf{to{transform:translateY(105vh) rotate(720deg);opacity:.8}}
@media(max-width:768px){.ug-row,.ug-grid{grid-template-columns:1fr}.ug-chal{grid-template-columns:repeat(2,1fr)}}
`;
    document.head.appendChild(s);
}

const __UG_CODE = {
    check: [
        '<span class="kw">def</span> <span class="fn">isUgly</span>(n):',
        '    <span class="kw">if</span> n &lt;= <span class="nm">0</span>: <span class="kw">return</span> <span class="nm">False</span>',
        '    <span class="kw">for</span> p <span class="kw">in</span> (<span class="nm">2</span>, <span class="nm">3</span>, <span class="nm">5</span>):   <span class="cm"># the 3 blasters</span>',
        '        <span class="kw">while</span> n % p == <span class="nm">0</span>:',
        '            n //= p           <span class="cm"># ZAP!</span>',
        '    <span class="kw">return</span> n == <span class="nm">1</span>       <span class="cm"># nothing alien left?</span>'
    ],
    nth: [
        '<span class="kw">def</span> <span class="fn">nthUglyNumber</span>(n):',
        '    ugly = [<span class="nm">1</span>]',
        '    i2 = i3 = i5 = <span class="nm">0</span>',
        '    <span class="kw">while</span> <span class="fn">len</span>(ugly) &lt; n:',
        '        c2, c3, c5 = ugly[i2]*<span class="nm">2</span>, ugly[i3]*<span class="nm">3</span>, ugly[i5]*<span class="nm">5</span>',
        '        nxt = <span class="fn">min</span>(c2, c3, c5)   <span class="cm"># smallest wins</span>',
        '        ugly.append(nxt)',
        '        <span class="kw">if</span> nxt == c2: i2 += 1      <span class="cm"># every robot that</span>',
        '        <span class="kw">if</span> nxt == c3: i3 += 1      <span class="cm"># made nxt moves on</span>',
        '        <span class="kw">if</span> nxt == c5: i5 += 1',
        '    <span class="kw">return</span> ugly[-1]'
    ],
    super: [
        '<span class="kw">def</span> <span class="fn">nthSuperUglyNumber</span>(n, primes):',
        '    ugly = [<span class="nm">1</span>]',
        '    idx = [<span class="nm">0</span>] * <span class="fn">len</span>(primes)',
        '    <span class="kw">while</span> <span class="fn">len</span>(ugly) &lt; n:',
        '        cands = [ugly[idx[j]] * p <span class="kw">for</span> j, p <span class="kw">in</span> <span class="fn">enumerate</span>(primes)]',
        '        nxt = <span class="fn">min</span>(cands)',
        '        ugly.append(nxt)',
        '        <span class="kw">for</span> j <span class="kw">in</span> <span class="fn">range</span>(<span class="fn">len</span>(primes)):',
        '            <span class="kw">if</span> cands[j] == nxt: idx[j] += 1',
        '',
        '    <span class="kw">return</span> ugly[-1]'
    ]
};

// ---------- helpers ----------
function __ugLine(k) { document.querySelectorAll('.ug-code .ln').forEach((l, x) => l.classList.toggle('on', x === k)); }
function __ugSay(t, mood) {
    const b = __ug.el('ugBubble'), f = __ug.el('ugFace'); if (!b) return;
    b.innerHTML = t; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    f.className = 'ug-face' + (mood ? ' ' + mood : '');
    f.textContent = mood === 'sad' ? '👽' : mood === 'happy' ? '🤪' : mood === 'think' ? '🧐' : '👹';
}
function __ugLog(h, c) {
    const l = __ug.el('ugLog'); if (!l) return;
    if (l.dataset.empty) { l.innerHTML = ''; delete l.dataset.empty; }
    l.insertAdjacentHTML('beforeend', `<div class="${c || ''}">${h}</div>`); l.scrollTop = l.scrollHeight;
}
function __ugConfetti(n) {
    const cols = ['#a3e635', '#facc15', '#f43f5e', '#0ea5e9', '#8b5cf6', '#10b981'];
    for (let i = 0; i < n; i++) {
        const c = document.createElement('div'); c.className = 'ug-conf';
        c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length];
        c.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
        document.body.appendChild(c); setTimeout(() => c.remove(), 3800);
    }
}
function __ugKey(kind, ch) { return kind === 'super' ? `${ch.n}|${ch.p.join(',')}` : String(ch.n); }

// ---------- shared page shell ----------
function __ugOpen(kind, n, primes) {
    __ugStyles();
    __ug.kind = kind; __ug.n = n; __ug.primes = primes || [2, 3, 5];
    __ug.mode = 'play'; __ug.waiter = null; __ug.running = false; __ug.guess = null;
    isUglyNumberOperationRunning = true;
    const P = __ug.primes;
    const titles = { check: ['Check Ugly Number', 263], nth: ['Nth Ugly Number', 264], super: ['Super Ugly Number', 313] };
    const curKey = kind === 'super' ? `${n}|${P.join(',')}` : String(n);

    const intro = {
        check: `I'm <b>Uggo</b> 👹, king of the ugly monsters! A number is <b>UGLY</b> (our highest honour) if it's built only from <b>2s, 3s and 5s</b>. Is <b>${n}</b> one of us? Guess, then press <b>Play</b>!`,
        nth: `Welcome to my <b>Ugly Factory</b> 🏭! Three robots (×2, ×3, ×5) build ugly numbers in order. Which number comes out <b>${n}${__ugOrd(n)}</b>? Guess, then press <b>Play</b>!`,
        super: `Super factory mode! 🦾 Robots ${P.map(p => '×' + p).join(', ')} only. What's the <b>${n}${__ugOrd(n)}</b> number they build? Guess, then press <b>Play</b>!`
    }[kind];

    const cards = {
        check: `
          <div class="ug-card"><h6>👹 What's "ugly"?</h6><p>A positive number whose prime factors are <b>only</b> 2, 3 and 5.</p><p><span class="ug-k">30 = 2×3×5</span> ✅ &nbsp; <span class="ug-k">14 = 2×7</span> ❌</p></div>
          <div class="ug-card"><h6>🔫 Prime blasters</h6><p>Zap the number with ÷2 until it stops working, then ÷3, then ÷5.</p><p>Each zap makes the monster smaller!</p></div>
          <div class="ug-card"><h6>👽 The test</h6><p>If what's left is <b>1</b> → ugly! 🎉</p><p>Anything else is an <b>alien prime</b> (7, 11, 13…) hiding inside → not ugly.</p></div>`,
        nth: `
          <div class="ug-card"><h6>🐢 Slow way</h6><p>Check 1, 2, 3, 4… one by one with isUgly(). Works, but super slow for big n.</p></div>
          <div class="ug-card"><h6>🤖 Smart way</h6><p>Every ugly number is a <b>smaller</b> ugly number ×2, ×3 or ×5.</p><p>So build new ones from old ones!</p></div>
          <div class="ug-card"><h6>👆 Three pointers</h6><p>Each robot points at the number it will multiply next. The <b>smallest</b> product wins. Ties → all winners move (no duplicates!).</p></div>`,
        super: `
          <div class="ug-card"><h6>🦾 Super ugly?</h6><p>Same idea, but YOU choose the primes. With <span class="ug-k">[2,3,5]</span> it's the normal ugly numbers.</p></div>
          <div class="ug-card"><h6>🤖 k robots</h6><p>One robot per prime, each with its own pointer <span class="ug-k">idx[j]</span> into the list.</p></div>
          <div class="ug-card"><h6>⏱ Cost</h6><p>Each step looks at all k robots: <span class="ug-k">O(n·k)</span> time. (A heap makes it O(n log k).)</p></div>`
    }[kind];

    const guessHtml = kind === 'check'
        ? `<b style="color:#4d7c0f">🎯 Your prediction:</b> is ${n} ugly?
           <button class="ug-gbtn" data-g="1">👹 UGLY</button><button class="ug-gbtn" data-g="0">👽 NOT ugly</button>
           <span id="ugGuessMsg" style="font-size:13px;color:#64748b">Pick one, monster hunter!</span>`
        : `<b style="color:#4d7c0f">🎯 Your prediction:</b> the ${n}${__ugOrd(n)} number =
           <input type="number" min="1" id="ugGuess" placeholder="?"><button class="ug-btn o" id="ugLock">🔒 Lock it in</button>
           <span id="ugGuessMsg" style="font-size:13px;color:#64748b">Uggo bets you'll get it wrong 😜</span>`;

    const stage = kind === 'check' ? `
        <div class="ug-arena">
          <div class="ug-blasters">${[2, 3, 5].map((p, k) => `<div class="ug-blaster" id="ugBl${p}"><span>🔫</span><span style="color:${__ug.pcol[k]}">÷${p}</span><small id="ugBc${p}">0 zaps</small></div>`).join('')}</div>
          <div class="ug-monster" id="ugMon"><div class="eyes" id="ugEyes">👀</div><div class="num" id="ugNum">${n}</div></div>
        </div>
        <div class="ug-tree" id="ugTree"><span style="color:#bef264;font-weight:600">Factors will appear here…</span></div>
        <div class="ug-calc" id="ugCalc"></div>`
        : `
        <div class="ug-machines" id="ugMachines">${P.map((p, j) => `
          <div class="ug-machine" id="ugM${j}" style="--c:${__ug.pcol[j % __ug.pcol.length]}">
            <div class="bot">🤖</div><div class="nm">×${p} robot</div>
            <div class="eq" id="ugEq${j}">ugly[0] × ${p}</div><div class="cand" id="ugCa${j}">${p}</div>
          </div>`).join('')}</div>
        <div class="ug-calc" id="ugCalc"></div>
        <div class="ug-belt-l">🛤️ Conveyor belt: ugly numbers in order (pointer tags show where each robot is looking)</div>
        <div class="ug-belt" id="ugBelt"></div>`;

    const c = document.createElement('div');
    c.className = 'dual-operation-container ug';
    c.innerHTML = `
      <div class="ug-hero">
        <div class="ug-face" id="ugFace" title="Uggo the Ugly King">👹</div>
        <div style="position:relative;z-index:1">
          <h4>${titles[kind][0]} <span class="ug-tag">LeetCode ${titles[kind][1]}</span></h4>
          <div style="opacity:.85;font-size:13px">${kind === 'check' ? `Suspect: <b style="color:#fde047">${n}</b>` : kind === 'nth' ? `n = <b style="color:#fde047">${n}</b>` : `n = <b style="color:#fde047">${n}</b>, primes = <b style="color:#fde047">[${P.join(', ')}]</b>`}</div>
          <div class="ug-bubble" id="ugBubble">${intro}</div>
        </div>
      </div>
      <div class="ug-row">${cards}</div>
      <div class="ug-guess">${guessHtml}</div>
      <div class="ug-ctrl">
        <button class="ug-btn p" id="ugPlay">▶ Play</button>
        <button class="ug-btn s" id="ugNext">⏭ Step</button>
        <div class="ug-speed" id="ugSpeed"><button data-s="0.5">0.5×</button><button data-s="1" class="on">1×</button><button data-s="2">2×</button><button data-s="4">4×</button></div>
        ${kind !== 'check' ? '<button class="ug-btn f" id="ugFast">⏩ Finish fast</button>' : ''}
        <button class="ug-btn o" id="continueAfterUglyCheck">↩ Return</button>
      </div>
      <div class="ug-stage" id="ugStage">
        <div class="ug-stage-t"><span>${kind === 'check' ? '⚔️ Monster arena' : '🏭 Ugly factory floor'}</span><span style="font-size:12px;color:#bef264">${kind === 'check' ? 'Zap with 2, 3, 5 only' : 'Smallest product wins each round'}</span></div>
        ${stage}
      </div>
      <div class="ug-grid">
        <div class="ug-code"><div class="hd">PYTHON · SYNCED WITH UGGO</div>${__UG_CODE[kind].map(l => `<div class="ln">${l || ' '}</div>`).join('')}</div>
        <div class="ug-card"><h6>📒 What's happening</h6><div class="ug-log" id="ugLog" data-empty="1"><div style="border:0;background:none;color:#94a3b8;font-style:italic">Uggo's notes appear here…</div></div></div>
      </div>
      <div id="ugFinal" style="width:100%"></div>
      <div class="ug-card" style="margin-bottom:14px">
        <h6>🔥 Challenge Zone — try 5 more!</h6>
        <div style="font-size:13px;color:#475569;margin-bottom:10px">Pick one, predict, press Play. Collect all five ✅!</div>
        <div class="ug-chal">${__ug.challenges[kind].map((ch, k) => `
          <div class="ug-ch ${__ug.solved[kind][__ugKey(kind, ch)] ? 'done' : ''} ${__ugKey(kind, ch) === curKey ? 'cur' : ''}" data-k="${k}">
            <div class="t">#${k + 1} ${ch.t}</div>
            <div class="s">${kind === 'check' ? ch.n : kind === 'nth' ? 'n = ' + ch.n : `n=${ch.n}, [${ch.p.join(',')}]`}</div>
            <div class="h">${ch.h}</div></div>`).join('')}</div>
        <div id="ugBadge" style="text-align:center;margin-top:10px;font-weight:800;color:#4d7c0f"></div>
      </div>`;

    const main = document.getElementById('arrayContainer');
    main.innerHTML = '';
    main.appendChild(c);
    __ugBadge();
    if (kind !== 'check') __ugBeltInit();

    // guess
    if (kind === 'check') {
        c.querySelectorAll('.ug-gbtn').forEach(b => b.addEventListener('click', () => {
            if (__ug.running || __ug.el('ugFinal').innerHTML) return;
            __ug.guess = b.dataset.g === '1';
            c.querySelectorAll('.ug-gbtn').forEach(x => x.classList.toggle('on', x === b));
            __ug.el('ugGuessMsg').innerHTML = `Locked: <b>${__ug.guess ? 'UGLY' : 'NOT ugly'}</b> 🔒 Press <b>Play</b>!`;
            __ugSay(__ug.guess ? 'You think it\'s one of us? Let\'s ZAP and see! 🔫' : 'Calling it an alien?! Bold. Let\'s check 👀', 'think');
        }));
    } else {
        __ug.el('ugLock').addEventListener('click', () => {
            const v = parseInt(__ug.el('ugGuess').value);
            if (isNaN(v) || v < 1) { __ug.el('ugGuessMsg').textContent = 'Type a number first!'; return; }
            __ug.guess = v; __ug.el('ugGuess').disabled = true; __ug.el('ugLock').disabled = true;
            __ug.el('ugGuessMsg').innerHTML = `Locked: <b>${v}</b> 🔒 Press <b>Play</b>!`;
            __ugSay(`<b>${v}</b>? Hmm… my robots will decide! 🤖`, 'think');
        });
        __ug.el('ugFast').addEventListener('click', () => {
            __ug.speed = 25; __ug.mode = 'play';
            __ug.el('ugSpeed').querySelectorAll('button').forEach(x => x.classList.remove('on'));
            if (__ug.waiter) { const w = __ug.waiter; __ug.waiter = null; w(); }
            if (!__ug.running) __ugRun();
        });
    }
    __ug.el('ugPlay').addEventListener('click', () => {
        __ug.mode = 'play';
        if (__ug.waiter) { const w = __ug.waiter; __ug.waiter = null; __ug.el('ugNext').classList.remove('glow'); w(); }
        if (!__ug.running) __ugRun();
    });
    __ug.el('ugNext').addEventListener('click', () => {
        __ug.mode = 'step';
        if (__ug.waiter) { const w = __ug.waiter; __ug.waiter = null; __ug.el('ugNext').classList.remove('glow'); w(); }
        else if (!__ug.running) __ugRun();
    });
    __ug.el('continueAfterUglyCheck').addEventListener('click', returnToOperationsAfterUglyCheck);
    __ug.el('ugFace').addEventListener('click', () => __ugSay([
        'Being ugly is a COMPLIMENT here 😎', 'Primes 2, 3, 5 are my best friends 💚', '7 is an alien. Never trust a 7 👽',
        '1 counts as ugly — it has no alien factors at all!', 'Ugly numbers: 1, 2, 3, 4, 5, 6, 8, 9, 10, 12… where\'s 7? 👀'
    ][Math.floor(Math.random() * 5)], 'happy'));
    __ug.el('ugSpeed').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        __ug.speed = parseFloat(b.dataset.s);
        __ug.el('ugSpeed').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    }));
    c.querySelectorAll('.ug-ch').forEach(card => card.addEventListener('click', () => {
        const ch = __ug.challenges[kind][+card.dataset.k];
        __ugOpen(kind, ch.n, ch.p);
        document.getElementById('arrayContainer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
}

function __ugOrd(n) { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return s[(v - 20) % 10] || s[v] || s[0]; }
function __ugRun() { return __ug.kind === 'check' ? performUglyNumberCheckAnimation(__ug.n) : __ugFactoryRun(); }

function __ugBadge() {
    const b = __ug.el('ugBadge'); if (!b) return;
    const k = __ug.challenges[__ug.kind].filter(ch => __ug.solved[__ug.kind][__ugKey(__ug.kind, ch)]).length;
    const titles = { check: '🏅 MONSTER HUNTER', nth: '🏅 FACTORY BOSS', super: '🏅 SUPER ROBOT ENGINEER' };
    b.innerHTML = k === 5 ? `${titles[__ug.kind]} — all 5 cracked!` : `Challenges done: ${k} / 5`;
}

function __ugMarkSolved() {
    const kind = __ug.kind, key = kind === 'super' ? `${__ug.n}|${__ug.primes.join(',')}` : String(__ug.n);
    if (!__ug.challenges[kind].some(ch => __ugKey(kind, ch) === key)) return;
    __ug.solved[kind][key] = true;
    document.querySelectorAll('.ug-ch').forEach(card => {
        if (__ug.solved[kind][__ugKey(kind, __ug.challenges[kind][+card.dataset.k])]) card.classList.add('done');
    });
    __ugBadge();
    if (__ug.challenges[kind].every(ch => __ug.solved[kind][__ugKey(kind, ch)])) __ugConfetti(120);
}

function __ugDisableRun() {
    ['ugPlay', 'ugNext', 'ugFast'].forEach(id => { const b = __ug.el(id); if (b) b.disabled = true; });
    const p = __ug.el('ugPlay'); if (p) p.textContent = '✔ Done';
}

// NEW: Show Ugly Number Check Visualization (redesigned)
function showUglyNumberCheckVisualization(num) { __ugOpen('check', num); }

// NEW: Perform Ugly Number Check Animation (redesigned)
async function performUglyNumberCheckAnimation(num) {
    if (__ug.running) return;
    __ug.running = true;
    __ug.el('ugPlay').textContent = '▶ Zapping…';
    if (__ug.guess === null) __ug.el('ugGuessMsg').textContent = 'No guess this time — try one on the next monster! 😉';
    let n = num;
    const factors = [];
    const mon = __ug.el('ugMon'), numEl = __ug.el('ugNum'), tree = __ug.el('ugTree'), calc = __ug.el('ugCalc');
    const drawTree = () => {
        tree.innerHTML = `<span style="color:#ecfccb">${num} =</span> ` + (factors.length
            ? factors.map(f => `<span class="f" style="background:${__ug.pcol[[2, 3, 5].indexOf(f)]}">${f}</span>`).join('<span class="x">×</span>')
            : '') + (n !== 1 ? `${factors.length ? '<span class="x">×</span>' : ''}<span class="f" style="background:${n === num ? '#65a30d' : '#7c3aed'}">${n}</span>` : '');
    };
    try {
        __ugLine(1);
        __ugSay(`Suspect <b>${num}</b> enters the arena! Blasters ready… 🔫`, 'think');
        __ugLog(`n = ${num} is positive → let's start zapping`, 'y');
        drawTree();
        await __ug.gate(900);

        for (const p of [2, 3, 5]) {
            __ugLine(2);
            document.querySelectorAll('.ug-blaster').forEach(b => b.classList.remove('on', 'miss'));
            const bl = __ug.el('ugBl' + p); bl.classList.add('on');
            __ugSay(`Charging the <b>÷${p}</b> blaster! ⚡`, 'think');
            await __ug.gate(600);
            let zaps = 0;
            while (true) {
                __ugLine(3);
                calc.innerHTML = `${n} % ${p} = <span class="a">${n % p}</span> ${n % p === 0 ? '→ divisible! ZAP!' : '→ not divisible, blaster jams'}`;
                await __ug.gate(600);
                if (n % p !== 0) break;
                __ugLine(4);
                const before = n; n = n / p; zaps++; factors.push(p);
                __ug.el('ugBc' + p).textContent = `${zaps} zap${zaps > 1 ? 's' : ''}`;
                const z = document.createElement('div'); z.className = 'ug-zap'; z.textContent = `÷${p}! 💥`; mon.appendChild(z); setTimeout(() => z.remove(), 900);
                mon.classList.remove('hit'); void mon.offsetWidth; mon.classList.add('hit');
                numEl.textContent = n;
                mon.style.transform = `scale(${Math.max(0.55, 0.55 + 0.45 * Math.log(n + 1) / Math.log(num + 1))})`;
                drawTree();
                __ugSay(`ZAP! ${before} ÷ ${p} = <b>${n}</b>. The monster shrinks! 😆`, 'happy');
                __ugLog(`💥 ${before} ÷ ${p} = <b>${n}</b>`, 'g');
                await __ug.gate(800);
            }
            bl.classList.remove('on'); bl.classList.add('miss');
            __ugLog(`${n} isn't divisible by ${p} — move to the next blaster`, '');
            if (n === 1) break;
        }

        __ugLine(5);
        const ugly = n === 1;
        document.querySelectorAll('.ug-blaster').forEach(b => b.classList.remove('on', 'miss'));
        if (ugly) {
            mon.classList.add('one'); __ug.el('ugEyes').textContent = '😝'; mon.style.transform = 'scale(1)';
            calc.innerHTML = `n == 1 → <span class="a">True</span>`;
            __ugSay(`Only 1 is left! <b>${num}</b> is 100% UGLY — welcome to the family! 👹💚`, 'happy');
            __ugLog(`✅ Leftover is 1 → ${num} is UGLY`, 'g');
            __ugConfetti(50);
        } else {
            mon.classList.add('alien'); __ug.el('ugEyes').textContent = '👽'; mon.style.transform = 'scale(1)';
            calc.innerHTML = `n == 1? <b>${n}</b> ≠ 1 → <span class="a">False</span>`;
            __ugSay(`Uh-oh! An <b>alien prime ${n}</b> is hiding inside. No blaster can touch it. NOT ugly! 👽`, 'sad');
            __ugLog(`👽 Leftover ${n} is not 1 → ${num} is NOT ugly`, 'r');
        }
        const fin = __ug.el('ugFinal');
        let verdict = '';
        if (__ug.guess !== null) verdict = __ug.guess === ugly
            ? '<div class="ug-verdict y">🎯 You called it! Certified monster hunter 🏹</div>'
            : `<div class="ug-verdict n">Not this time! ${ugly ? 'It was ugly after all 👹' : 'An alien was hiding inside 👽'} Try another challenge 👇</div>`;
        fin.innerHTML = `
          <div class="ug-final ${ugly ? 'y' : 'n'}">
            <h5 style="color:${ugly ? '#3f6212' : '#5b21b6'}">${ugly ? '👹 UGLY! (that\'s a compliment)' : '👽 NOT UGLY — an alien prime sneaked in'}</h5>
            <div style="font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:800;margin:8px 0">${num} = ${[...factors, ...(n !== 1 ? [n] : [])].join(' × ') || '1'}</div>
            ${!ugly ? `<div style="color:#475569">Leftover <b>${n}</b> has a prime factor other than 2, 3, 5.</div>` : num === 1 ? '<div style="color:#475569">1 has no prime factors at all, so nothing "alien" — it counts as ugly!</div>' : ''}
            ${verdict}
            <div style="font-size:12.5px;color:#475569;margin-top:10px">⏱ Time: O(log n) · 💾 Space: O(1)</div>
          </div>`;
        __ugDisableRun(); __ugMarkSolved();
        fin.scrollIntoView({ behavior: 'smooth', block: 'center' });
        _notify[ugly ? 'success' : 'info'](`${num} is ${ugly ? '' : 'not '}an ugly number`);
    } catch (e) { /* closed */ }
    __ug.running = false;
}

// NEW: Show Nth Ugly Number Visualization (redesigned)
function showNthUglyNumberVisualization(n) { __ugOpen('nth', n, [2, 3, 5]); }
// NEW: Show Super Ugly Number Visualization (redesigned)
function showSuperUglyNumberVisualization(n, primes) { __ugOpen('super', n, primes); }
// Kept for compatibility
function performNthUglyNumberAnimation() { return __ugFactoryRun(); }
function performSuperUglyNumberAnimation() { return __ugFactoryRun(); }

function __ugBeltInit() { __ug.list = [1]; __ug.idx = __ug.primes.map(() => 0); __ugBeltDraw(0); }
function __ugBeltDraw(newIdx, ansIdx) {
    const belt = __ug.el('ugBelt'); if (!belt) return;
    const P = __ug.primes;
    belt.innerHTML = __ug.list.map((v, k) => {
        const tags = P.map((p, j) => __ug.idx[j] === k ? `<i style="background:${__ug.pcol[j % __ug.pcol.length]}">×${p}</i>` : '').join('');
        return `<div class="ug-item ${k === newIdx ? 'new' : ''} ${k === ansIdx ? 'ans' : ''}" style="${k === newIdx ? '' : 'animation:none'}">
                  <b>${v}</b><small>#${k + 1}</small><div class="ug-ptrs">${tags}</div></div>`;
    }).join('');
}

async function __ugFactoryRun() {
    if (__ug.running) return;
    __ug.running = true;
    __ug.el('ugPlay').textContent = '▶ Building…';
    if (__ug.guess === null && __ug.el('ugLock')) {
        __ug.el('ugLock').disabled = true; __ug.el('ugGuess').disabled = true;
        __ug.el('ugGuessMsg').textContent = 'No guess this time — try one on the next round! 😉';
    }
    const n = __ug.n, P = __ug.primes, isN = __ug.kind === 'nth';
    const L = (a, b) => __ugLine(isN ? a : b);   // line mapping nth vs super
    __ugBeltInit();
    const calc = __ug.el('ugCalc');
    try {
        L(1, 1);
        __ugSay('Every factory starts with <b>1</b> — the smallest ugly number of all! 🥚', 'think');
        __ugLog('ugly = [1], every robot points at index 0', 'y');
        await __ug.gate(900);

        while (__ug.list.length < n) {
            L(3, 3);
            // robots compute candidates
            L(4, 4);
            const cands = P.map((p, j) => __ug.list[__ug.idx[j]] * p);
            P.forEach((p, j) => {
                const m = __ug.el('ugM' + j); m.classList.remove('win', 'lose'); const d = m.querySelector('.ding'); if (d) d.remove();
                __ug.el('ugEq' + j).textContent = `ugly[${__ug.idx[j]}] × ${p} = ${__ug.list[__ug.idx[j]]} × ${p}`;
                __ug.el('ugCa' + j).textContent = cands[j];
            });
            __ugSay(`Robots, show me your numbers! ${cands.map((c, j) => `×${P[j]}→<b>${c}</b>`).join(' · ')}`, 'think');
            await __ug.gate(800);

            L(5, 5);
            const nxt = Math.min(...cands);
            const winners = P.map((p, j) => cands[j] === nxt ? j : -1).filter(j => j >= 0);
            P.forEach((p, j) => __ug.el('ugM' + j).classList.add(winners.includes(j) ? 'win' : 'lose'));
            calc.innerHTML = `min(${cands.join(', ')}) = <span class="a">${nxt}</span>`;
            await __ug.gate(600);

            L(6, 6);
            __ug.list.push(nxt);
            __ugBeltDraw(__ug.list.length - 1);
            L(isN ? 7 : 8, 8);
            winners.forEach(j => {
                __ug.idx[j]++;
                __ug.el('ugM' + j).insertAdjacentHTML('beforeend', '<div class="ding">DING!</div>');
            });
            __ugBeltDraw(__ug.list.length - 1);
            if (winners.length > 1) {
                __ugSay(`TIE! ${winners.map(j => '×' + P[j]).join(' and ')} both made <b>${nxt}</b>. They <b>all</b> move forward so ${nxt} isn't built twice! 🤝`, 'happy');
                __ugLog(`#${__ug.list.length}: <b>${nxt}</b> — tie between ${winners.map(j => '×' + P[j]).join(', ')} → all advance`, 'p');
            } else {
                __ugSay(`The ×${P[winners[0]]} robot wins with <b>${nxt}</b>! That's ugly number #${__ug.list.length} 🎉`, 'happy');
                __ugLog(`#${__ug.list.length}: <b>${nxt}</b> (from ×${P[winners[0]]})`, 'g');
            }
            await __ug.gate(900);
        }

        L(10, 10);
        P.forEach((p, j) => __ug.el('ugM' + j).classList.remove('win', 'lose'));
        const ans = __ug.list[n - 1];
        __ugBeltDraw(-1, n - 1);
        calc.innerHTML = `ugly[${n - 1}] = <span class="a">${ans}</span>`;
        __ugSay(`Factory closed! The <b>${n}${__ugOrd(n)}</b> ${isN ? '' : 'super '}ugly number is <b>${ans}</b> 🏆`, 'happy');
        const fin = __ug.el('ugFinal');
        let verdict = '';
        if (__ug.guess !== null) verdict = __ug.guess === ans
            ? '<div class="ug-verdict y">🎯 EXACTLY right! The robots salute you 🤖🫡</div>'
            : `<div class="ug-verdict n">You guessed ${__ug.guess}, the answer is ${ans}. ${__ug.guess < ans ? 'Ugly numbers spread out faster than you think!' : 'They\'re packed closer than you think!'} Try another 👇</div>`;
        fin.innerHTML = `
          <div class="ug-final y">
            <h5 style="color:#3f6212">🏭 ${n}${__ugOrd(n)} ${isN ? '' : 'super '}ugly number</h5>
            <div class="ug-big">${ans}</div>
            <div style="color:#475569;font-size:13px;margin-top:4px;word-break:break-word">Full list: ${__ug.list.join(', ')}</div>
            ${verdict}
            <div style="font-size:12.5px;color:#475569;margin-top:10px">⏱ Time: O(n${isN ? '' : '·k'}) · 💾 Space: O(n${isN ? '' : ' + k'})</div>
          </div>`;
        __ugDisableRun(); __ugMarkSolved(); __ugConfetti(50);
        fin.scrollIntoView({ behavior: 'smooth', block: 'center' });
        _notify.success(`${n}${__ugOrd(n)} ${isN ? '' : 'super '}ugly number: ${ans}`);
    } catch (e) { /* closed */ }
    __ug.running = false;
}

// Kept for compatibility (old helpers)
function renderUglySequence() {}
function renderSuperUglySequence() {}

// NEW: Helper function to get ordinal number
function getOrdinal(n) {
    const suffixes = ['th', 'st', 'nd', 'rd'];
    const value = n % 100;
    return n + (suffixes[(value - 20) % 10] || suffixes[value] || suffixes[0]);
}

// NEW: Return to operations after ugly number check
function returnToOperationsAfterUglyCheck() {
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isUglyNumberOperationRunning = false;
    
    // Clear inputs
    uglyNumberInput.value = '';
    nthUglyNumberInput.value = '';
    superUglyNInput.value = '';
    superUglyPrimesInput.value = '';
    
    _oplog.info('Ugly number operation completed');
    _notify.success('Returned to normal array view');
}
// NEW: Find Perfect Numbers Handler
function handleFindPerfectNumbers() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isPerfectNumberRunning) {
        _notify.warning('Perfect number detection is already in progress');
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
        _notify.danger('Perfect number detection requires all array elements to be integers');
        return;
    }
    
    isPerfectNumberRunning = true;
    
    // Store original array
    originalArrayForSpecialNumbers = [...myArray];
    
    // Show perfect number visualization
    showPerfectNumberVisualization();
}

// NEW: Find Armstrong Numbers Handler
function handleFindArmstrongNumbers() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isArmstrongNumberRunning) {
        _notify.warning('Armstrong number detection is already in progress');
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
        _notify.danger('Armstrong number detection requires all array elements to be integers');
        return;
    }
    
    isArmstrongNumberRunning = true;
    
    // Store original array
    originalArrayForSpecialNumbers = [...myArray];
    
    // Show Armstrong number visualization
    showArmstrongNumberVisualization();
}
// NEW: Show Perfect Number Visualization
function showPerfectNumberVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Perfect Number Detection</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalPerfectArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Perfect Numbers Found</div>
            <div class="transformed-array-container" id="perfectNumbersArray"></div>
        </div>
        
        <div class="perfect-explanation">
            <p class="mb-2"><strong>Perfect Number:</strong> A number that equals the sum of its proper divisors (excluding itself)</p>
            <p class="mb-0" id="perfectExplanation">Starting perfect number detection...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="perfectStepsContainer">
            <h6 class="text-center">Perfect Number Detection Steps</h6>
            <div class="steps-container" id="perfectSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Perfect Numbers Found</div>
            <div class="stats-value" id="perfectCount">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPerfect" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSpecialNumbers, 'originalPerfectArray');
    renderArrayInContainer([], 'perfectNumbersArray');
    
    performPerfectNumberDetection();
}

// NEW: Show Armstrong Number Visualization
function showArmstrongNumberVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Armstrong Number Detection</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalArmstrongArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Armstrong Numbers Found</div>
            <div class="transformed-array-container" id="armstrongNumbersArray"></div>
        </div>
        
        <div class="armstrong-explanation">
            <p class="mb-2"><strong>Armstrong Number:</strong> A number that equals the sum of its own digits each raised to the power of the number of digits</p>
            <p class="mb-0" id="armstrongExplanation">Starting Armstrong number detection...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="armstrongStepsContainer">
            <h6 class="text-center">Armstrong Number Detection Steps</h6>
            <div class="steps-container" id="armstrongSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Armstrong Numbers Found</div>
            <div class="stats-value" id="armstrongCount">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterArmstrong" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSpecialNumbers, 'originalArmstrongArray');
    renderArrayInContainer([], 'armstrongNumbersArray');
    
    performArmstrongNumberDetection();
}
// NEW: Helper function to check if a number is perfect
function isPerfectNumber(num) {
    if (num <= 1) return false;
    
    let sum = 1; // 1 is always a divisor
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            sum += i;
            if (i !== num / i) {
                sum += num / i;
            }
        }
    }
    return sum === num;
}

// NEW: Helper function to check if a number is Armstrong
function isArmstrongNumber(num) {
    const digits = num.toString().split('');
    const power = digits.length;
    const sum = digits.reduce((total, digit) => total + Math.pow(parseInt(digit), power), 0);
    return sum === num;
}

// NEW: Perform Perfect Number Detection with Animation
function performPerfectNumberDetection() {
    const originalContainer = document.getElementById('originalPerfectArray');
    const perfectContainer = document.getElementById('perfectNumbersArray');
    const explanation = document.getElementById('perfectExplanation');
    const stepsContainer = document.getElementById('perfectSteps');
    const perfectCount = document.getElementById('perfectCount');
    const continueButton = document.getElementById('continueAfterPerfect');
    
    const arr = originalArrayForSpecialNumbers.map(val => parseInt(val));
    let perfectNumbers = [];
    let currentIndex = 0;
    
    function checkNextNumber() {
        if (currentIndex >= arr.length) {
            // Detection completed
            explanation.innerHTML = `<strong>Perfect Number Detection Completed!</strong> Found ${perfectNumbers.length} perfect number(s).`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Perfect numbers found: ${perfectNumbers.length > 0 ? perfectNumbers.join(', ') : 'None'}
                </div>
            `;
            
            perfectCount.textContent = perfectNumbers.length;
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterSpecialNumbers();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSpecialNumbers);
            
            return;
        }
        
        const currentNumber = arr[currentIndex];
        explanation.innerHTML = `Checking if ${currentNumber} is a perfect number...`;
        
        // Highlight current number being checked
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentIndex].querySelector('.element-value');
        currentElement.classList.add('checking-perfect');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${currentIndex + 1}:</strong> Checking ${currentNumber} for perfect number property
            </div>
        `;
        
        // Check if perfect number
        setTimeout(() => {
            if (isPerfectNumber(currentNumber)) {
                perfectNumbers.push(currentNumber);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Found!</strong> ${currentNumber} is a perfect number! 
                        (Sum of proper divisors = ${currentNumber})
                    </div>
                `;
                
                // Highlight as perfect number
                currentElement.classList.remove('checking-perfect');
                currentElement.classList.add('perfect-number');
                
                // Add to perfect numbers array
                renderArrayInContainer(perfectNumbers, 'perfectNumbersArray');
                perfectCount.textContent = perfectNumbers.length;
                
                // Highlight the new perfect number in results
                const perfectElements = perfectContainer.querySelectorAll('.array-element');
                if (perfectElements.length > 0) {
                    const newPerfectElement = perfectElements[perfectElements.length - 1].querySelector('.element-value');
                    newPerfectElement.classList.add('perfect-number', 'bounce');
                }
                
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Not Perfect:</strong> ${currentNumber} is not a perfect number
                    </div>
                `;
                
                currentElement.classList.remove('checking-perfect');
            }
            
            // Scroll to bottom of steps
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            currentIndex++;
            setTimeout(checkNextNumber, 1500);
        }, 1000);
    }
    
    // Start detection process
    checkNextNumber();
}

// NEW: Perform Armstrong Number Detection with Animation
function performArmstrongNumberDetection() {
    const originalContainer = document.getElementById('originalArmstrongArray');
    const armstrongContainer = document.getElementById('armstrongNumbersArray');
    const explanation = document.getElementById('armstrongExplanation');
    const stepsContainer = document.getElementById('armstrongSteps');
    const armstrongCount = document.getElementById('armstrongCount');
    const continueButton = document.getElementById('continueAfterArmstrong');
    
    const arr = originalArrayForSpecialNumbers.map(val => parseInt(val));
    let armstrongNumbers = [];
    let currentIndex = 0;
    
    function checkNextNumber() {
        if (currentIndex >= arr.length) {
            // Detection completed
            explanation.innerHTML = `<strong>Armstrong Number Detection Completed!</strong> Found ${armstrongNumbers.length} Armstrong number(s).`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Armstrong numbers found: ${armstrongNumbers.length > 0 ? armstrongNumbers.join(', ') : 'None'}
                </div>
            `;
            
            armstrongCount.textContent = armstrongNumbers.length;
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterSpecialNumbers();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSpecialNumbers);
            
            return;
        }
        
        const currentNumber = arr[currentIndex];
        explanation.innerHTML = `Checking if ${currentNumber} is an Armstrong number...`;
        
        // Highlight current number being checked
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentIndex].querySelector('.element-value');
        currentElement.classList.add('checking-armstrong');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${currentIndex + 1}:</strong> Checking ${currentNumber} for Armstrong number property
            </div>
        `;
        
        // Check if Armstrong number
        setTimeout(() => {
            if (isArmstrongNumber(currentNumber)) {
                armstrongNumbers.push(currentNumber);
                
                const digits = currentNumber.toString().split('');
                const power = digits.length;
                const sum = digits.reduce((total, digit) => total + Math.pow(parseInt(digit), power), 0);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Found!</strong> ${currentNumber} is an Armstrong number! 
                        (${digits.join('^' + power + ' + ')}^${power} = ${sum})
                    </div>
                `;
                
                // Highlight as Armstrong number
                currentElement.classList.remove('checking-armstrong');
                currentElement.classList.add('armstrong-number');
                
                // Add to Armstrong numbers array
                renderArrayInContainer(armstrongNumbers, 'armstrongNumbersArray');
                armstrongCount.textContent = armstrongNumbers.length;
                
                // Highlight the new Armstrong number in results
                const armstrongElements = armstrongContainer.querySelectorAll('.array-element');
                if (armstrongElements.length > 0) {
                    const newArmstrongElement = armstrongElements[armstrongElements.length - 1].querySelector('.element-value');
                    newArmstrongElement.classList.add('armstrong-number', 'bounce');
                }
                
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Not Armstrong:</strong> ${currentNumber} is not an Armstrong number
                    </div>
                `;
                
                currentElement.classList.remove('checking-armstrong');
            }
            
            // Scroll to bottom of steps
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            currentIndex++;
            setTimeout(checkNextNumber, 1500);
        }, 1000);
    }
    
    // Start detection process
    checkNextNumber();
}

// NEW: Return to Original after Special Number Detection
function returnToOriginalAfterSpecialNumbers() {
    // Reset to original array
    myArray = [...originalArrayForSpecialNumbers];
    originalArrayForSpecialNumbers = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset states
    isPerfectNumberRunning = false;
    isArmstrongNumberRunning = false;
    
    _oplog.info('Special number detection completed - returned to original array');
    _notify.success('Returned to original array after special number detection');
}
// NEW: Pascal's Triangle - Specific Row Handler
function handlePascalSpecificRow() {
    const rowNum = parseInt(pascalRowNumber.value);
    
    if (isNaN(rowNum) || rowNum < 0 || rowNum > 20) {
        _notify.danger('Please enter a valid row number between 0 and 20');
        pascalRowNumber.focus();
        return;
    }
    
    if (isPascalOperationRunning) {
        _notify.warning('A Pascal operation is already in progress');
        return;
    }
    
    isPascalOperationRunning = true;
    
    // Store original array
    originalArrayForPascal = [...myArray];
    
    // Generate and display specific row
    showPascalSpecificRow(rowNum);
}

// NEW: Pascal's Triangle - Multiple Rows Handler
function handlePascalMultipleRows() {
    const numRows = parseInt(pascalNumRows.value);
    
    if (isNaN(numRows) || numRows < 1 || numRows > 10) {
        _notify.danger('Please enter a valid number of rows between 1 and 10');
        pascalNumRows.focus();
        return;
    }
    
    if (isPascalOperationRunning) {
        _notify.warning('A Pascal operation is already in progress');
        return;
    }
    
    isPascalOperationRunning = true;
    
    // Store original array
    originalArrayForPascal = [...myArray];
    
    // Generate and display multiple rows
    showPascalMultipleRows(numRows);
}

// NEW: Show Pascal's Triangle Specific Row
function showPascalSpecificRow(rowNum) {
    const pascalContainer = document.createElement('div');
    pascalContainer.className = 'dual-operation-container';
    pascalContainer.innerHTML = `
        <h5 class="text-center mb-3">Pascal's Triangle - Row ${rowNum}</h5>
        
        <div class="array-group">
            <div class="array-label">Row ${rowNum} of Pascal's Triangle</div>
            <div class="transformed-array-container" id="pascalRowContainer"></div>
        </div>
        
        <div class="pascal-explanation">
            <p class="mb-2"><strong>Pascal's Triangle Row Generation:</strong> Each element is computed using binomial coefficients</p>
            <p class="mb-0" id="pascalExplanation">Generating row ${rowNum}...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="pascalStepsContainer">
            <h6 class="text-center">Row Generation Steps</h6>
            <div class="steps-container" id="pascalSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPascal" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(pascalContainer);
    
    generatePascalRowWithAnimation(rowNum);
}

// NEW: Show Pascal's Triangle Multiple Rows
function showPascalMultipleRows(numRows) {
    const pascalContainer = document.createElement('div');
    pascalContainer.className = 'pascal-triangle-container';
    pascalContainer.innerHTML = `
        <h5 class="text-center mb-3">Pascal's Triangle - First ${numRows} Rows</h5>
        
        <div id="pascalTriangleContainer" class="mb-3"></div>
        
        <div class="pascal-explanation">
            <p class="mb-2"><strong>Pascal's Triangle:</strong> Each number is the sum of the two numbers directly above it</p>
            <p class="mb-0" id="pascalMultiExplanation">Generating ${numRows} rows...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="pascalMultiStepsContainer">
            <h6 class="text-center">Triangle Generation Steps</h6>
            <div class="steps-container" id="pascalMultiSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPascalMulti" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(pascalContainer);
    
    generatePascalTriangleWithAnimation(numRows);
}

// NEW: Generate Pascal's Triangle Row with Animation
function generatePascalRowWithAnimation(rowNum) {
    const rowContainer = document.getElementById('pascalRowContainer');
    const explanation = document.getElementById('pascalExplanation');
    const stepsContainer = document.getElementById('pascalSteps');
    const continueButton = document.getElementById('continueAfterPascal');
    
    const row = [];
    let currentStep = 0;
    
    function generateStep() {
        if (currentStep > rowNum) {
            // Generation completed
            explanation.innerHTML = `<strong>Row ${rowNum} Generated!</strong> Contains ${row.length} elements.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Row ${rowNum} of Pascal's Triangle: [${row.join(', ')}]
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterPascal();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPascal);
            
            return;
        }
        
        // Calculate binomial coefficient C(rowNum, currentStep)
        explanation.innerHTML = `Calculating element at position ${currentStep}: C(${rowNum}, ${currentStep})`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentStep + 1}:</strong> Computing C(${rowNum}, ${currentStep}) = ${rowNum}! / (${currentStep}! × ${rowNum - currentStep}!)
            </div>
        `;
        
        setTimeout(() => {
            // Calculate binomial coefficient
            const value = binomialCoefficient(rowNum, currentStep);
            row.push(value);
            
            // Update row display
            renderPascalRow(row, 'pascalRowContainer');
            
            // Highlight the new element
            const elements = rowContainer.querySelectorAll('.array-element');
            const newElement = elements[currentStep].querySelector('.element-value');
            newElement.classList.add('highlight');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Result:</strong> C(${rowNum}, ${currentStep}) = ${value}
                </div>
            `;
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            currentStep++;
            generateStep();
        }, 1500);
    }
    
    // Start generation
    generateStep();
}

// NEW: Generate Pascal's Triangle with Animation
function generatePascalTriangleWithAnimation(numRows) {
    const triangleContainer = document.getElementById('pascalTriangleContainer');
    const explanation = document.getElementById('pascalMultiExplanation');
    const stepsContainer = document.getElementById('pascalMultiSteps');
    const continueButton = document.getElementById('continueAfterPascalMulti');
    
    const triangle = [];
    let currentRow = 0;
    
    function generateRow() {
        if (currentRow >= numRows) {
            // Generation completed
            explanation.innerHTML = `<strong>Pascal's Triangle Generated!</strong> ${numRows} rows created.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Pascal's Triangle with ${numRows} rows completed
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterPascal();
            }, 5000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPascal);
            
            return;
        }
        
        explanation.innerHTML = `Generating row ${currentRow}...`;
        
        const row = [];
        for (let i = 0; i <= currentRow; i++) {
            if (i === 0 || i === currentRow) {
                row.push(1);
            } else {
                row.push(triangle[currentRow - 1][i - 1] + triangle[currentRow - 1][i]);
            }
        }
        
        triangle.push(row);
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Row ${currentRow}:</strong> [${row.join(', ')}]
            </div>
        `;
        
        // Update triangle display
        renderPascalTriangle(triangle);
        
        // Highlight the current row
        const rows = triangleContainer.querySelectorAll('.pascal-row');
        const currentRowElements = rows[currentRow].querySelectorAll('.pascal-element');
        
        currentRowElements.forEach(element => {
            element.classList.add('highlight');
        });
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        currentRow++;
        setTimeout(generateRow, 1000);
    }
    
    // Start generation
    generateRow();
}

// NEW: Render Pascal's Triangle Row
function renderPascalRow(row, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    row.forEach((value, index) => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'array-element';
        elementDiv.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(elementDiv);
    });
}

// NEW: Render Pascal's Triangle
function renderPascalTriangle(triangle) {
    const container = document.getElementById('pascalTriangleContainer');
    container.innerHTML = '';
    
    triangle.forEach((row, rowIndex) => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'pascal-row';
        
        row.forEach(value => {
            const elementDiv = document.createElement('div');
            elementDiv.className = 'pascal-element';
            elementDiv.textContent = value;
            rowDiv.appendChild(elementDiv);
        });
        
        container.appendChild(rowDiv);
    });
}

// NEW: Binomial Coefficient Calculation
function binomialCoefficient(n, k) {
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;
    
    let result = 1;
    for (let i = 1; i <= k; i++) {
        result = result * (n - i + 1) / i;
    }
    return result;
}

// NEW: Return to Original after Pascal Operations
function returnToOriginalAfterPascal() {
    // Reset to original array
    myArray = [...originalArrayForPascal];
    originalArrayForPascal = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPascalOperationRunning = false;
    
    // Clear inputs
    pascalRowNumber.value = '';
    pascalNumRows.value = '';
    
    _oplog.info('Pascal\'s Triangle operation completed - returned to original array');
    _notify.success('Returned to original array after Pascal\'s Triangle operation');
}
// NEW: Random Pick with Weight Handler
function handleRandomPickWithWeight() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isRandomPickRunning) {
        _notify.warning('Random pick operation is already in progress');
        return;
    }
    
    // Check if array contains numbers (weights)
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseFloat(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('Random Pick with Weight requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForRandomPick = [...myArray];
    
    // Show random pick visualization
    showRandomPickVisualization();
}

// NEW: Show Random Pick Visualization
function showRandomPickVisualization() {
    isRandomPickRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Random Pick with Weight - Cumulative Weights Method</h5>
        
        <div class="array-group">
            <div class="array-label">Original Weights Array</div>
            <div class="original-array-container" id="originalWeightsArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Cumulative Weights Array</div>
            <div class="transformed-array-container" id="cumulativeWeightsArray"></div>
        </div>
        
        <!-- Results Display Section -->
        <div class="results-display mt-4" id="randomPickResults" style="display: none;">
            <div class="row text-center">
                <div class="col-md-4">
                    <div class="stats-card">
                        <div>Random Number Generated</div>
                        <div class="stats-value" id="randomNumberValue">-</div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="stats-card">
                        <div>Selected Index</div>
                        <div class="stats-value" id="selectedIndexValue">-</div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="stats-card">
                        <div>Selected Element Value</div>
                        <div class="stats-value" id="selectedElementValue">-</div>
                    </div>
                </div>
            </div>
            
            <!-- Random Pick Visualization Array -->
            <div class="array-group mt-3">
                <div class="array-label">Random Pick Selection</div>
                <div class="transformed-array-container" id="randomPickArray"></div>
            </div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Random selection based on weights using cumulative distribution</p>
            <p class="mb-0" id="randomPickExplanation">Initializing random pick with weights...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="randomPickStepsContainer">
            <h6 class="text-center">Random Pick Steps</h6>
            <div class="steps-container" id="randomPickSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterRandomPick" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForRandomPick, 'originalWeightsArray');
    renderArrayInContainer([...originalArrayForRandomPick], 'cumulativeWeightsArray');
    
    // Initialize random pick array with weight values (initially normal state)
    renderArrayInContainer(originalArrayForRandomPick, 'randomPickArray');
    
    performRandomPickAnimation();
}

// NEW: Perform Random Pick Animation
function performRandomPickAnimation() {
    const originalContainer = document.getElementById('originalWeightsArray');
    const cumulativeContainer = document.getElementById('cumulativeWeightsArray');
    const randomPickContainer = document.getElementById('randomPickArray');
    const explanation = document.getElementById('randomPickExplanation');
    const stepsContainer = document.getElementById('randomPickSteps');
    const randomNumberValue = document.getElementById('randomNumberValue');
    const selectedElementValue = document.getElementById('selectedElementValue');
    const selectedIndexValue = document.getElementById('selectedIndexValue');
    const resultsDisplay = document.getElementById('randomPickResults');
    const continueButton = document.getElementById('continueAfterRandomPick');
    
    const weights = originalArrayForRandomPick.map(val => parseFloat(val));
    let cumulativeWeights = [];
    let totalWeight = 0;
    let step = 0;
    
    function performRandomPickStep() {
        switch (step) {
            case 0:
                // Step 1: Calculate cumulative weights
                explanation.innerHTML = "Step 1: Calculating cumulative weights...";
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Calculate cumulative weights from original weights
                    </div>
                `;
                
                // Highlight original weights
                const originalElements = originalContainer.querySelectorAll('.array-element');
                originalElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.querySelector('.element-value').classList.add('cumulative-highlight');
                    }, index * 300);
                });
                
                setTimeout(() => {
                    // Calculate cumulative weights
                    cumulativeWeights = [];
                    totalWeight = 0;
                    
                    for (let i = 0; i < weights.length; i++) {
                        totalWeight += weights[i];
                        cumulativeWeights.push(totalWeight);
                    }
                    
                    explanation.innerHTML = `Step 2: Cumulative weights calculated. Total weight = ${totalWeight}`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 2:</strong> Cumulative weights: [${cumulativeWeights.join(', ')}], Total weight = ${totalWeight}
                        </div>
                    `;
                    
                    // Update cumulative weights display
                    renderArrayInContainer(cumulativeWeights.map(w => w.toString()), 'cumulativeWeightsArray');
                    
                    // Highlight cumulative weights
                    const cumulativeElements = cumulativeContainer.querySelectorAll('.array-element');
                    cumulativeElements.forEach((el, index) => {
                        setTimeout(() => {
                            el.querySelector('.element-value').classList.add('prefix-highlight');
                        }, index * 300);
                    });
                    
                    step++;
                    performRandomPickStep();
                }, weights.length * 300 + 1000);
                break;
                
            case 1:
                // Step 3: Generate random number
                explanation.innerHTML = "Step 3: Generating random number between 0 and total weight...";
                
                setTimeout(() => {
                    const randomNum = Math.random() * totalWeight;
                    randomNumberValue.textContent = randomNum.toFixed(2);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 3:</strong> Generated random number: ${randomNum.toFixed(2)} (range: 0 to ${totalWeight})
                        </div>
                    `;
                    
                    // Show results display
                    resultsDisplay.style.display = 'block';
                    
                    explanation.innerHTML = `Step 4: Finding element where cumulative weight ≥ ${randomNum.toFixed(2)}`;
                    
                    step++;
                    performRandomPickStep();
                }, 1500);
                break;
                
            case 2:
                // Step 4: Find selected element
                const randomNum = parseFloat(randomNumberValue.textContent);
                let selectedIndex = -1;
                
                explanation.innerHTML = `Step 4: Searching for element where cumulative weight ≥ ${randomNum.toFixed(2)}`;
                
                // Linear search visualization
                function findSelectedElement(currentIndex) {
                    if (currentIndex >= cumulativeWeights.length) {
                        // Should not happen if randomNum < totalWeight
                        selectedIndex = cumulativeWeights.length - 1;
                        completeSelection();
                        return;
                    }
                    
                    // Highlight current cumulative weight being checked
                    const cumulativeElements = cumulativeContainer.querySelectorAll('.array-element');
                    if (currentIndex > 0) {
                        cumulativeElements[currentIndex - 1].querySelector('.element-value').classList.remove('linear-search-current');
                        cumulativeElements[currentIndex - 1].querySelector('.element-value').classList.add('linear-search-checked');
                    }
                    
                    cumulativeElements[currentIndex].querySelector('.element-value').classList.add('linear-search-current');
                    
                    explanation.innerHTML = `Checking index ${currentIndex}: cumulative weight = ${cumulativeWeights[currentIndex]}, target = ${randomNum.toFixed(2)}`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step 4.${currentIndex + 1}:</strong> Check index ${currentIndex}: cumulative[${currentIndex}] = ${cumulativeWeights[currentIndex]} ${cumulativeWeights[currentIndex] >= randomNum ? '≥' : '<'} ${randomNum.toFixed(2)}
                        </div>
                    `;
                    
                    setTimeout(() => {
                        if (cumulativeWeights[currentIndex] >= randomNum) {
                            selectedIndex = currentIndex;
                            completeSelection();
                        } else {
                            findSelectedElement(currentIndex + 1);
                        }
                    }, 1500);
                }
                
                function completeSelection() {
                    // Remove current highlight
                    const cumulativeElements = cumulativeContainer.querySelectorAll('.array-element');
                    if (selectedIndex > 0) {
                        cumulativeElements[selectedIndex - 1].querySelector('.element-value').classList.remove('linear-search-checked');
                    }
                    cumulativeElements[selectedIndex].querySelector('.element-value').classList.remove('linear-search-current');
                    
                    // Highlight selected element in cumulative array
                    cumulativeElements[selectedIndex].querySelector('.element-value').classList.add('linear-search-found');
                    
                    // Also highlight corresponding original element
                    const originalElements = originalContainer.querySelectorAll('.array-element');
                    originalElements[selectedIndex].querySelector('.element-value').classList.add('linear-search-found');
                    
                    // Update random pick array - show all weights but highlight the selected one
                    const randomPickElements = randomPickContainer.querySelectorAll('.array-element');
                    
                    // Highlight the selected element in random pick array
                    setTimeout(() => {
                        randomPickElements[selectedIndex].querySelector('.element-value').classList.add('linear-search-found', 'bounce');
                    }, 500);
                    
                    explanation.innerHTML = `<strong>Selection Complete!</strong> Element at index ${selectedIndex} selected with weight ${weights[selectedIndex]}`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 5:</strong> Found! Index ${selectedIndex} selected (cumulative[${selectedIndex}] = ${cumulativeWeights[selectedIndex]} ≥ ${randomNum.toFixed(2)})
                        </div>
                    `;
                    
                    // Update results display
                    selectedElementValue.textContent = weights[selectedIndex];
                    selectedIndexValue.textContent = selectedIndex;
                    
                    // Show probability information
                    const probability = (weights[selectedIndex] / totalWeight * 100).toFixed(2);
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Probability Analysis:</strong> 
                            <br>• Element ${selectedIndex} weight: ${weights[selectedIndex]}
                            <br>• Total weight: ${totalWeight}
                            <br>• Selection probability: ${probability}%
                            <br>• Random number: ${randomNum.toFixed(2)}
                        </div>
                    `;
                    
                    continueButton.style.display = 'block';
                    
                    // Auto-return after 10 seconds
                    setTimeout(() => {
                        returnToOriginalAfterRandomPick();
                    }, 10000);
                    
                    continueButton.addEventListener('click', returnToOriginalAfterRandomPick);
                }
                
                // Start the search
                findSelectedElement(0);
                break;
        }
    }
    
    // Start random pick process
    performRandomPickStep();
}

// NEW: Return to Original after Random Pick
function returnToOriginalAfterRandomPick() {
    // Reset to original array
    myArray = [...originalArrayForRandomPick];
    originalArrayForRandomPick = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isRandomPickRunning = false;
    
    _oplog.info('Random pick with weight completed - returned to original array');
    _notify.success('Returned to original array after random pick operation');
}
// NEW: Generate Random Point in Circle Handler
function handleGenerateRandomPoint() {
    if (myArray.length < 3) {
        _notify.danger('Array needs at least 3 elements for circle generation');
        return;
    }

    if (isRandomPointRunning) {
        _notify.warning('Random point generation is already in progress');
        return;
    }

    isRandomPointRunning = true;

    // Store original array
    originalArrayForRandomPoint = [...myArray];

    // Show circle visualization
    showCircleVisualization();
}

// NEW: Show Circle Visualization
function showCircleVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Generate Random Point in Circle</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalRandomPointArray"></div>
        </div>

        <div class="circle-visualization">
            <div class="circle-container" id="circleCanvas">
                <!-- Circle and points will be drawn here -->
            </div>
            
            <div class="circle-info">
                <p class="mb-2"><strong>Circle Parameters:</strong></p>
                <div class="coordinate-display">
                    <div class="coordinate-item" id="centerDisplay">Center: [?, ?]</div>
                    <div class="coordinate-item" id="radiusDisplay">Radius: ?</div>
                </div>
                <p class="mb-0" id="circleExplanation">Initializing circle generation...</p>
            </div>
        </div>

        <div class="algorithm-steps mt-3" id="circleStepsContainer">
            <h6 class="text-center">Random Point Generation Steps</h6>
            <div class="steps-container" id="circleSteps"></div>
        </div>

        <div class="stats-card mt-3">
            <div>Generated Point Coordinates</div>
            <div class="stats-value" id="generatedPointCoords">-</div>
        </div>

        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterRandomPoint" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;

    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);

    renderArrayInContainer(originalArrayForRandomPoint, 'originalRandomPointArray');
    performRandomPointGeneration();
}

// NEW: Perform Random Point Generation with Animation
function performRandomPointGeneration() {
    const arrayContainer = document.getElementById('originalRandomPointArray');
    const circleCanvas = document.getElementById('circleCanvas');
    const centerDisplay = document.getElementById('centerDisplay');
    const radiusDisplay = document.getElementById('radiusDisplay');
    const explanation = document.getElementById('circleExplanation');
    const stepsContainer = document.getElementById('circleSteps');
    const generatedPointCoords = document.getElementById('generatedPointCoords');
    const continueButton = document.getElementById('continueAfterRandomPoint');

    const arr = originalArrayForRandomPoint;
    let step = 0;

    // Extract center coordinates and radius from array
    const centerX = parseFloat(arr[0]) || 0;
    const centerY = parseFloat(arr[1]) || 0;
    const radius = parseFloat(arr[2]) || 1;

    // Set up circle visualization
    const circleSize = 300;
    const scale = circleSize / (2 * (radius + 1)); // Add padding

    function drawCircle() {
        // Clear previous drawings
        circleCanvas.innerHTML = '';

        // Draw center point
        const centerDot = document.createElement('div');
        centerDot.className = 'circle-center';
        centerDot.style.left = '50%';
        centerDot.style.top = '50%';
        circleCanvas.appendChild(centerDot);

        // Add center label
        const centerLabel = document.createElement('div');
        centerLabel.className = 'point-label';
        centerLabel.textContent = `Center (${centerX}, ${centerY})`;
        centerLabel.style.left = '50%';
        centerLabel.style.top = '50%';
        circleCanvas.appendChild(centerLabel);

        // Update displays
        centerDisplay.textContent = `Center: [${centerX}, ${centerY}]`;
        radiusDisplay.textContent = `Radius: ${radius}`;
    }

    function performGenerationStep() {
        switch (step) {
            case 0:
                // Step 1: Show array elements being used
                explanation.innerHTML = 'Step 1: Using array elements for circle parameters';
                
                // Highlight the array elements being used
                const elements = arrayContainer.querySelectorAll('.array-element');
                if (elements.length >= 3) {
                    elements[0].querySelector('.element-value').classList.add('info-color');
                    elements[1].querySelector('.element-value').classList.add('info-color');
                    elements[2].querySelector('.element-value').classList.add('warning-color');
                }

                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Using array[0]=${arr[0]} as center X, array[1]=${arr[1]} as center Y, array[2]=${arr[2]} as radius
                    </div>
                `;

                // Draw the circle
                drawCircle();
                break;

            case 1:
                // Step 2: Generate random angle
                explanation.innerHTML = 'Step 2: Generating random angle (0 to 2π)';
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step 2:</strong> Generating random angle θ between 0 and 2π radians
                    </div>
                `;

                // Show angle visualization
                setTimeout(() => {
                    const angle = Math.random() * 2 * Math.PI;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 2a:</strong> Generated angle θ = ${angle.toFixed(4)} radians
                        </div>
                    `;
                    step++;
                    performGenerationStep();
                }, 1500);
                return;

            case 2:
                // Step 3: Generate random distance
                explanation.innerHTML = 'Step 3: Generating random distance within radius';
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step 3:</strong> Generating random distance r using √(random(0,1)) × radius
                    </div>
                `;

                setTimeout(() => {
                    const randomValue = Math.random();
                    const distance = Math.sqrt(randomValue) * radius;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 3a:</strong> Random value = ${randomValue.toFixed(4)}, Distance r = √(${randomValue.toFixed(4)}) × ${radius} = ${distance.toFixed(4)}
                        </div>
                    `;
                    step++;
                    performGenerationStep();
                }, 1500);
                return;

            case 3:
                // Step 4: Calculate coordinates
                explanation.innerHTML = 'Step 4: Calculating point coordinates';
                
                const angle = Math.random() * 2 * Math.PI;
                const randomValue = Math.random();
                const distance = Math.sqrt(randomValue) * radius;
                
                const pointX = centerX + distance * Math.cos(angle);
                const pointY = centerY + distance * Math.sin(angle);

                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> Calculating coordinates:<br>
                        x = ${centerX} + ${distance.toFixed(4)} × cos(${angle.toFixed(4)}) = ${pointX.toFixed(4)}<br>
                        y = ${centerY} + ${distance.toFixed(4)} × sin(${angle.toFixed(4)}) = ${pointY.toFixed(4)}
                    </div>
                `;

                // Draw the generated point
                const pointDot = document.createElement('div');
                pointDot.className = 'random-point';
                pointDot.style.left = '50%';
                pointDot.style.top = '50%';
                pointDot.style.transform = `translate(-50%, -50%) translate(${(pointX - centerX) * scale}px, ${(centerY - pointY) * scale}px)`;
                circleCanvas.appendChild(pointDot);

                // Add point label
                const pointLabel = document.createElement('div');
                pointLabel.className = 'point-label';
                pointLabel.textContent = `Point (${pointX.toFixed(2)}, ${pointY.toFixed(2)})`;
                pointLabel.style.left = `calc(50% + ${(pointX - centerX) * scale}px)`;
                pointLabel.style.top = `calc(50% + ${(centerY - pointY) * scale}px)`;
                circleCanvas.appendChild(pointLabel);

                // Draw radius line
                const radiusLine = document.createElement('div');
                radiusLine.className = 'radius-line';
                radiusLine.style.left = '50%';
                radiusLine.style.top = '50%';
                radiusLine.style.width = `${distance * scale}px`;
                radiusLine.style.transform = `rotate(${-angle}rad)`;
                circleCanvas.appendChild(radiusLine);

                // Update generated coordinates display
                generatedPointCoords.textContent = `[${pointX.toFixed(4)}, ${pointY.toFixed(4)}]`;
                break;

            case 4:
                // Step 5: Completion
                explanation.innerHTML = '<strong>Random Point Generation Completed!</strong> Point successfully generated within circle.';
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Random point generated at coordinates [${generatedPointCoords.textContent}]
                    </div>
                `;

                continueButton.style.display = 'block';
                
                // Auto-return after 10 seconds
                setTimeout(() => {
                    returnToOriginalAfterRandomPoint();
                }, 10000);
                
                continueButton.addEventListener('click', returnToOriginalAfterRandomPoint);
                return;
        }

        step++;
        setTimeout(performGenerationStep, 2000);
    }

    // Start the generation process
    performGenerationStep();
}

// NEW: Return to Original after Random Point Generation
function returnToOriginalAfterRandomPoint() {
    // Reset to original array
    myArray = [...originalArrayForRandomPoint];
    originalArrayForRandomPoint = [];

    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();

    // Reset state
    isRandomPointRunning = false;

    _oplog.info('Random point generation completed - returned to original array');
    _notify.success('Returned to original array after random point generation');
}

// Helper function to render array in specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    if (array.length === 0) {
        container.innerHTML = '<div class="array-empty-state"><i class="fas fa-layer-group"></i><h4>Array is Empty</h4></div>';
        return;
    }

    array.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}
// NEW: Find Consecutive Sequences Handler
function handleFindConsecutiveSequences() {
    const targetSum = parseInt(consecutiveTargetSum.value);
    
    if (isNaN(targetSum)) {
        _notify.danger('Please enter a valid target sum');
        consecutiveTargetSum.focus();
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
        _notify.danger('This operation requires all array elements to be numbers');
        return;
    }
    
    if (isConsecutiveSequenceSearchRunning) {
        _notify.warning('Consecutive sequence search is already in progress');
        return;
    }
    
    isConsecutiveSequenceSearchRunning = true;
    
    // Store original array with unique name
    originalArrayForConsecutiveSearch = [...myArray];
    
    // Perform consecutive sequence visualization
    performConsecutiveSequenceVisualization(targetSum);
}

// NEW: Perform Consecutive Sequence Visualization
function performConsecutiveSequenceVisualization(targetSum) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Consecutive Sequences Summing to ${targetSum}</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalConsecutiveSearchArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find all sequences of consecutive numbers that sum to ${targetSum}</p>
            <p class="mb-0" id="consecutiveSearchExplanation">Initializing sequence search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="consecutiveSearchStepsContainer">
            <h6 class="text-center">Search Steps</h6>
            <div class="steps-container" id="consecutiveSearchSteps"></div>
        </div>
        
        <div class="subarrays-results mt-3" id="consecutiveSearchResults">
            <h6 class="text-center">Found Sequences</h6>
            <div class="stats-card">
                <div>Total Sequences Found</div>
                <div class="stats-value" id="consecutiveSequenceCount">0</div>
            </div>
            <div id="consecutiveSequencesList" class="mt-3"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterConsecutiveSearch" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForConsecutiveSearch, 'originalConsecutiveSearchArray');
    
    executeConsecutiveSequenceAlgorithm(targetSum);
}

// NEW: Execute Consecutive Sequence Algorithm with Animation
function executeConsecutiveSequenceAlgorithm(targetSum) {
    const arrayContainer = document.getElementById('originalConsecutiveSearchArray');
    const explanation = document.getElementById('consecutiveSearchExplanation');
    const stepsContainer = document.getElementById('consecutiveSearchSteps');
    const resultsContainer = document.getElementById('consecutiveSearchResults');
    const sequenceCount = document.getElementById('consecutiveSequenceCount');
    const sequencesList = document.getElementById('consecutiveSequencesList');
    const continueButton = document.getElementById('continueAfterConsecutiveSearch');
    
    const arr = originalArrayForConsecutiveSearch.map(val => parseFloat(val));
    const n = arr.length;
    let foundSequences = [];
    let step = 0;
    let currentStart = 0;
    let currentEnd = 0;
    
    // Initialize results display
    sequenceCount.textContent = '0';
    sequencesList.innerHTML = '<p class="text-center text-muted">No sequences found yet</p>';
    
    function executeStep() {
        if (currentStart >= n) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Search Completed!</strong> Found ${foundSequences.length} sequence(s) summing to ${targetSum}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Search completed. Found ${foundSequences.length} sequence(s)
                </div>
            `;
            
            // Update final results
            updateSequencesDisplay();
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterConsecutiveSearch();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterConsecutiveSearch);
            
            return;
        }
        
        step++;
        
        if (currentEnd >= n) {
            // Current start exhausted, move to next start
            currentStart++;
            currentEnd = currentStart;
            executeStep();
            return;
        }
        
        // Calculate current sum from currentStart to currentEnd
        let currentSum = 0;
        for (let i = currentStart; i <= currentEnd; i++) {
            currentSum += arr[i];
        }
        
        explanation.innerHTML = `Checking sequence [${currentStart}-${currentEnd}]: Sum = ${currentSum}`;
        
        // Highlight current window
        const elements = arrayContainer.querySelectorAll('.array-element');
        for (let i = currentStart; i <= currentEnd; i++) {
            elements[i].querySelector('.element-value').classList.add('window-current');
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${currentSum === targetSum ? 'active' : ''}">
                <strong>Step ${step}:</strong> Checking [${currentStart}-${currentEnd}] = ${arr.slice(currentStart, currentEnd + 1).join(' + ')} = ${currentSum}
                ${currentSum === targetSum ? ' - MATCH FOUND!' : ''}
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Remove current window highlights
            for (let i = currentStart; i <= currentEnd; i++) {
                elements[i].querySelector('.element-value').classList.remove('window-current');
            }
            
            if (currentSum === targetSum) {
                // Found a sequence
                const sequence = arr.slice(currentStart, currentEnd + 1);
                foundSequences.push({
                    start: currentStart,
                    end: currentEnd,
                    sequence: sequence
                });
                
                // Highlight the found sequence
                for (let i = currentStart; i <= currentEnd; i++) {
                    elements[i].querySelector('.element-value').classList.add('subarray-sum-match');
                }
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Sequence Found!</strong> [${currentStart}-${currentEnd}] = [${sequence.join(', ')}] sums to ${targetSum}
                    </div>
                `;
                
                // Update sequences display immediately when found
                updateSequencesDisplay();
                
                // Move to next start
                currentStart++;
                currentEnd = currentStart;
            } else if (currentSum < targetSum) {
                // Sum is less than target, extend window
                currentEnd++;
            } else {
                // Sum is greater than target, move start forward
                currentStart++;
                currentEnd = currentStart;
            }
            
            executeStep();
        }, 1500);
    }
    
    // Function to update sequences display
    function updateSequencesDisplay() {
        sequenceCount.textContent = foundSequences.length;
        
        if (foundSequences.length > 0) {
            sequencesList.innerHTML = '';
            foundSequences.forEach((seq, index) => {
                const sequenceDiv = document.createElement('div');
                sequenceDiv.className = 'subarray-sum-item mb-2 p-3';
                sequenceDiv.innerHTML = `
                    <div class="d-flex justify-content-between align-items-center">
                        <strong class="text-warning">Sequence ${index + 1}</strong>
                        <span class="badge bg-success">Sum: ${seq.sequence.reduce((a, b) => a + b, 0)}</span>
                    </div>
                    <div class="mt-2">
                        <strong>Indices:</strong> [${seq.start} - ${seq.end}]<br>
                        <strong>Values:</strong> [${seq.sequence.join(', ')}]<br>
                        <strong>Verification:</strong> ${seq.sequence.join(' + ')} = ${targetSum}
                    </div>
                `;
                sequencesList.appendChild(sequenceDiv);
            });
        } else {
            sequencesList.innerHTML = '<p class="text-center text-muted">No sequences found yet</p>';
        }
        
        // Scroll results into view
        resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    // Start execution
    executeStep();
}

// NEW: Return to Original after Consecutive Sequence Search
function returnToOriginalAfterConsecutiveSearch() {
    // Reset to original array
    myArray = [...originalArrayForConsecutiveSearch];
    originalArrayForConsecutiveSearch = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isConsecutiveSequenceSearchRunning = false;
    
    // Clear input
    consecutiveTargetSum.value = '';
    
    _oplog.info('Consecutive sequence search completed - returned to original array');
    _notify.success('Returned to original array after consecutive sequence search');
}
// NEW: Convert to English Words Handler
function handleConvertToEnglish() {
    const number = parseInt(numberInput.value);
    
    if (isNaN(number) || number < 0 || number > 999999999) {
        _notify.show('Please enter a valid number between 0 and 999, 999,999', 'danger');
        numberInput.focus();
        return;
    }
    
    if (isNumberOperationRunning) {
        _notify.warning('A number operation is already in progress');
        return;
    }
    
    isNumberOperationRunning = true;
    
    // Store original array
    originalArrayForNumberOps = [...myArray];
    
    // Show conversion visualization
    showEnglishConversionVisualization(number);
}

// NEW: Find Digit One Handler
function handleFindDigitOne() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isNumberOperationRunning) {
        _notify.warning('A number operation is already in progress');
        return;
    }
    
    isNumberOperationRunning = true;
    
    // Store original array
    originalArrayForNumberOps = [...myArray];
    
    // Show digit one visualization
    showDigitOneVisualization();
}

// NEW: Show English Conversion Visualization
function showEnglishConversionVisualization(number) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Convert Number to English Words</h5>
        
        <div class="array-group">
            <div class="array-label">Original Number</div>
            <div class="english-word-display" id="originalNumberDisplay">${number}</div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">English Words</div>
            <div class="english-word-display" id="englishWordsDisplay">Converting...</div>
        </div>
        
        <div class="number-operation-explanation">
            <p class="mb-2"><strong>Conversion Process:</strong> Converting numeric digits to English words</p>
            <p class="mb-0" id="conversionExplanation">Starting conversion process...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="conversionStepsContainer">
            <h6 class="text-center">Conversion Steps</h6>
            <div class="steps-container" id="conversionSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterConversion" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    performEnglishConversionAnimation(number);
}

// NEW: Perform English Conversion Animation
function performEnglishConversionAnimation(number) {
    const englishDisplay = document.getElementById('englishWordsDisplay');
    const explanation = document.getElementById('conversionExplanation');
    const stepsContainer = document.getElementById('conversionSteps');
    const continueButton = document.getElementById('continueAfterConversion');
    
    const steps = [];
    let currentStep = 0;
    
    function performConversionStep() {
        if (currentStep >= steps.length) {
            // Conversion completed
            const englishWords = numberToWords(number);
            englishDisplay.textContent = englishWords;
            
            explanation.innerHTML = `<strong>Conversion Completed!</strong> Number converted to English words.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> "${number}" = "${englishWords}"
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterNumberOperation();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterNumberOperation);
            
            return;
        }
        
        const step = steps[currentStep];
        explanation.innerHTML = step.explanation;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${step.active ? 'active' : ''}">
                <strong>Step ${currentStep + 1}:</strong> ${step.description}
            </div>
        `;
        
        // Scroll to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        currentStep++;
        setTimeout(performConversionStep, 1500);
    }
    
    // Generate conversion steps based on the number
    generateConversionSteps(number, steps);
    
    // Start conversion process
    performConversionStep();
}

// NEW: Generate Conversion Steps
function generateConversionSteps(number, steps) {
    if (number === 0) {
        steps.push({
            explanation: "Processing number: 0",
            description: "Zero is a special case",
            active: true
        });
        return;
    }
    
    const numStr = number.toString();
    const length = numStr.length;
    
    steps.push({
        explanation: `Processing number: ${number} (${length} digit${length > 1 ? 's' : ''})`,
        description: `Input number has ${length} digit${length > 1 ? 's' : ''}`,
        active: true
    });
    
    // Process based on number length
    if (length <= 3) {
        steps.push({
            explanation: "Processing hundreds, tens, and units",
            description: "Breaking down into hundreds, tens, and units places",
            active: true
        });
    } else if (length <= 6) {
        steps.push({
            explanation: "Processing thousands",
            description: "Breaking down into thousands and hundreds",
            active: true
        });
    } else {
        steps.push({
            explanation: "Processing millions",
            description: "Breaking down into millions, thousands, and hundreds",
            active: true
        });
    }
    
    steps.push({
        explanation: "Converting each segment to English words",
        description: "Mapping digits to their English equivalents",
        active: true
    });
    
    steps.push({
        explanation: "Combining all segments with proper formatting",
        description: "Adding spaces and proper punctuation",
        active: true
    });
}

// NEW: Number to Words Conversion Function
function numberToWords(num) {
    if (num === 0) return "Zero";
    
    const belowTwenty = [
        "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
        "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", 
        "Eighteen", "Nineteen"
    ];
    
    const tens = [
        "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
    ];
    
    const thousands = ["", "Thousand", "Million", "Billion"];
    
    function convertChunk(n) {
        if (n === 0) return "";
        if (n < 20) return belowTwenty[n];
        if (n < 100) {
            return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + belowTwenty[n % 10] : "");
        }
        return belowTwenty[Math.floor(n / 100)] + " Hundred" + (n % 100 !== 0 ? " " + convertChunk(n % 100) : "");
    }
    
    let result = "";
    let chunkIndex = 0;
    
    while (num > 0) {
        if (num % 1000 !== 0) {
            result = convertChunk(num % 1000) + (thousands[chunkIndex] ? " " + thousands[chunkIndex] : "") + (result ? " " + result : "");
        }
        num = Math.floor(num / 1000);
        chunkIndex++;
    }
    
    return result.trim();
}

// NEW: Show Digit One Visualization
function showDigitOneVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Digit '1' in Array Elements</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalDigitOneArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Digit '1' Analysis</div>
            <div class="transformed-array-container" id="transformedDigitOneArray"></div>
        </div>
        
        <div class="number-operation-explanation">
            <p class="mb-2"><strong>Analysis Process:</strong> Finding elements that contain digit '1'</p>
            <p class="mb-0" id="digitOneExplanation">Starting digit analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="digitOneStepsContainer">
            <h6 class="text-center">Digit Analysis Steps</h6>
            <div class="steps-container" id="digitOneSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Elements with Digit '1'</div>
            <div class="stats-value" id="digitOneCount">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterDigitOne" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForNumberOps, 'originalDigitOneArray');
    renderArrayInContainer([...originalArrayForNumberOps], 'transformedDigitOneArray');
    
    performDigitOneAnalysisAnimation();
}

// NEW: Perform Digit One Analysis Animation
function performDigitOneAnalysisAnimation() {
    const originalContainer = document.getElementById('originalDigitOneArray');
    const transformedContainer = document.getElementById('transformedDigitOneArray');
    const explanation = document.getElementById('digitOneExplanation');
    const stepsContainer = document.getElementById('digitOneSteps');
    const digitOneCount = document.getElementById('digitOneCount');
    const continueButton = document.getElementById('continueAfterDigitOne');
    
    const array = [...originalArrayForNumberOps];
    let totalOnes = 0;
    let currentIndex = 0;
    
    function performAnalysisStep() {
        if (currentIndex >= array.length) {
            // Analysis completed
            explanation.innerHTML = `<strong>Analysis Completed!</strong> Found ${totalOnes} element${totalOnes !== 1 ? 's' : ''} containing digit '1'.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total elements with digit '1': ${totalOnes}
                </div>
            `;
            
            digitOneCount.textContent = totalOnes;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterNumberOperation();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterNumberOperation);
            
            return;
        }
        
        const element = array[currentIndex];
        const elementStr = element.toString();
        
        explanation.innerHTML = `Checking element [${currentIndex}]: "${element}"`;
        
        // Highlight current element being checked
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        const originalElement = originalElements[currentIndex].querySelector('.element-value');
        const transformedElement = transformedElements[currentIndex].querySelector('.element-value');
        
        originalElement.classList.add('sorting-current');
        transformedElement.classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${currentIndex + 1}:</strong> Checking "${element}" for digit '1'
            </div>
        `;
        
        setTimeout(() => {
            // Check if element contains digit '1'
            const containsOne = elementStr.includes('1');
            const oneCount = (elementStr.match(/1/g) || []).length;
            
            if (containsOne) {
                totalOnes++;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Found:</strong> "${element}" contains digit '1' ${oneCount} time${oneCount !== 1 ? 's' : ''}
                    </div>
                `;
                
                // Highlight as containing digit one
                originalElement.classList.remove('sorting-current');
                transformedElement.classList.remove('sorting-current');
                originalElement.classList.add('contains-digit-one');
                transformedElement.classList.add('contains-digit-one');
                
                // If it's exactly "1", highlight differently
                if (element === '1') {
                    transformedElement.classList.add('digit-one-count');
                }
                
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>No Match:</strong> "${element}" does not contain digit '1'
                    </div>
                `;
                
                originalElement.classList.remove('sorting-current');
                transformedElement.classList.remove('sorting-current');
            }
            
            digitOneCount.textContent = totalOnes;
            
            // Scroll to bottom
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            currentIndex++;
            performAnalysisStep();
        }, 1500);
    }
    
    // Start analysis process
    performAnalysisStep();
}

// NEW: Return to Original after Number Operations
function returnToOriginalAfterNumberOperation() {
    // Reset to original array
    myArray = [...originalArrayForNumberOps];
    originalArrayForNumberOps = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isNumberOperationRunning = false;
    
    // Clear input
    numberInput.value = '';
    
    _oplog.info('Number operation completed - returned to original array');
    _notify.success('Returned to original array after number operation');
}
// NEW: Add Digits (Digital Root) Handler
function handleAddDigits() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isDigitalRootRunning) {
        _notify.warning('Digital root operation is already in progress');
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
        _notify.danger('Digital root operation requires all array elements to be numbers');
        return;
    }
    
    isDigitalRootRunning = true;
    
    // Store original array
    originalArrayForDigitalRoot = [...myArray];
    
    // Show digital root visualization
    showDigitalRootVisualization();
}
// NEW: Happy Number Handler
function handleHappyNumber() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isHappyNumberRunning) {
        _notify.warning('Happy number operation is already in progress');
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
        _notify.danger('Happy number operation requires all array elements to be numbers');
        return;
    }
    
    isHappyNumberRunning = true;
    
    // Store original array
    originalArrayForHappyNumber = [...myArray];
    
    // Show happy number visualization
    showHappyNumberVisualization();
}

// NEW: Show Digital Root Visualization
function showDigitalRootVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Add Digits (Digital Root) Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalDigitalRootArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Digital Root Results</div>
            <div class="transformed-array-container" id="transformedDigitalRootArray"></div>
        </div>
        
        <div class="digital-root-explanation">
            <p class="mb-2"><strong>Digital Root Algorithm:</strong> Repeatedly sum digits until single digit is obtained</p>
            <p class="mb-0" id="digitalRootExplanation">Starting digital root calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="digitalRootStepsContainer">
            <h6 class="text-center">Digital Root Calculation Steps</h6>
            <div class="steps-container" id="digitalRootSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterDigitalRoot" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForDigitalRoot, 'originalDigitalRootArray');
    renderArrayInContainer([...originalArrayForDigitalRoot], 'transformedDigitalRootArray');
    
    performDigitalRootAnimation();
}

// NEW: Perform Digital Root Animation
function performDigitalRootAnimation() {
    const originalContainer = document.getElementById('originalDigitalRootArray');
    const transformedContainer = document.getElementById('transformedDigitalRootArray');
    const explanation = document.getElementById('digitalRootExplanation');
    const stepsContainer = document.getElementById('digitalRootSteps');
    const continueButton = document.getElementById('continueAfterDigitalRoot');
    
    const originalArray = [...originalArrayForDigitalRoot];
    const digitalRootResults = [];
    let currentIndex = 0;
    
    // Helper function to calculate digital root
    function calculateDigitalRoot(num) {
        let current = Math.abs(parseInt(num));
        const steps = [];
        
        while (current > 9) {
            const digits = current.toString().split('').map(Number);
            const sum = digits.reduce((acc, digit) => acc + digit, 0);
            steps.push(`${current} → ${digits.join(' + ')} = ${sum}`);
            current = sum;
        }
        
        steps.push(`Final digital root: ${current}`);
        return { result: current, steps: steps };
    }
    
    function processNextElement() {
        if (currentIndex >= originalArray.length) {
            // All elements processed
            explanation.innerHTML = `<strong>Digital Root Operation Completed!</strong> All elements processed.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Digital root calculation completed for all elements
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterDigitalRoot();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterDigitalRoot);
            
            return;
        }
        
        const currentElement = originalArray[currentIndex];
        const num = parseFloat(currentElement);
        
        if (isNaN(num)) {
            // Skip non-numeric elements
            digitalRootResults.push('N/A');
            currentIndex++;
            processNextElement();
            return;
        }
        
        explanation.innerHTML = `Processing element [${currentIndex}]: ${currentElement}`;
        
        // Highlight current element in original array
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentOriginalElement = originalElements[currentIndex].querySelector('.element-value');
        currentOriginalElement.classList.add('digital-root-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Processing Element ${currentIndex}:</strong> ${currentElement}
            </div>
        `;
        
        setTimeout(() => {
            // Calculate digital root with step-by-step demonstration
            const digitalRootData = calculateDigitalRoot(num);
            digitalRootResults.push(digitalRootData.result.toString());
            
            // Show calculation steps
            digitalRootData.steps.forEach((step, stepIndex) => {
                setTimeout(() => {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step ${stepIndex === digitalRootData.steps.length - 1 ? 'active' : ''}">
                            <strong>Step ${stepIndex + 1}:</strong> ${step}
                        </div>
                    `;
                    stepsContainer.scrollTop = stepsContainer.scrollHeight;
                    
                    if (stepIndex === digitalRootData.steps.length - 1) {
                        // Final step - update transformed array
                        renderArrayInContainer(digitalRootResults, 'transformedDigitalRootArray');
                        
                        // Highlight the result
                        const transformedElements = transformedContainer.querySelectorAll('.array-element');
                        if (transformedElements[currentIndex]) {
                            const resultElement = transformedElements[currentIndex].querySelector('.element-value');
                            resultElement.classList.add('digital-root-result');
                        }
                        
                        // Remove highlight from original element
                        currentOriginalElement.classList.remove('digital-root-current');
                        
                        // Move to next element
                        currentIndex++;
                        setTimeout(processNextElement, 1500);
                    }
                }, stepIndex * 1000);
            });
        }, 1000);
    }
    
    // Start processing
    processNextElement();
}
// NEW: Show Happy Number Visualization
function showHappyNumberVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Happy Number Check Operation</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalHappyNumberArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Happy Numbers Found</div>
            <div class="transformed-array-container" id="transformedHappyNumberArray"></div>
        </div>
        
        <div class="happy-number-explanation">
            <p class="mb-2"><strong>Happy Number Algorithm:</strong> A number is happy if the process of summing squares of digits eventually reaches 1</p>
            <p class="mb-0" id="happyNumberExplanation">Starting happy number check...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="happyNumberStepsContainer">
            <h6 class="text-center">Happy Number Check Steps</h6>
            <div class="steps-container" id="happyNumberSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Happy Numbers Found</div>
            <div class="stats-value" id="happyNumberCount">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterHappyNumber" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForHappyNumber, 'originalHappyNumberArray');
    renderArrayInContainer([], 'transformedHappyNumberArray'); // Start with empty array for results
    
    performHappyNumberAnimation();
}

// NEW: Perform Happy Number Animation
function performHappyNumberAnimation() {
    const originalContainer = document.getElementById('originalHappyNumberArray');
    const transformedContainer = document.getElementById('transformedHappyNumberArray');
    const explanation = document.getElementById('happyNumberExplanation');
    const stepsContainer = document.getElementById('happyNumberSteps');
    const happyNumberCount = document.getElementById('happyNumberCount');
    const continueButton = document.getElementById('continueAfterHappyNumber');
    
    const originalArray = [...originalArrayForHappyNumber];
    const happyNumberResults = []; // This will only contain happy numbers from original array
    let currentIndex = 0;
    let totalHappyNumbers = 0;
    
    // Helper function to check if a number is happy
    function isHappyNumber(num) {
        let seen = new Set();
        let current = Math.abs(parseInt(num));
        const steps = [];
        
        while (current !== 1 && !seen.has(current)) {
            seen.add(current);
            const digits = current.toString().split('').map(Number);
            const sumOfSquares = digits.reduce((acc, digit) => acc + digit * digit, 0);
            steps.push(`${current} → ${digits.map(d => d + '²').join(' + ')} = ${sumOfSquares}`);
            current = sumOfSquares;
        }
        
        const isHappy = current === 1;
        steps.push(isHappy ? 'Reached 1 - This is a HAPPY NUMBER! 🎉' : 'Entered cycle - This is NOT a happy number');
        
        return { isHappy: isHappy, steps: steps };
    }
    
    function processNextElement() {
        if (currentIndex >= originalArray.length) {
            // All elements processed
            explanation.innerHTML = `<strong>Happy Number Check Completed!</strong> Found ${totalHappyNumbers} happy number(s).`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Happy number check completed. Total happy numbers found: ${totalHappyNumbers}
                </div>
            `;
            
            if (totalHappyNumbers === 0) {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Note:</strong> No happy numbers found in the array
                    </div>
                `;
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterHappyNumber();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterHappyNumber);
            
            return;
        }
        
        const currentElement = originalArray[currentIndex];
        const num = parseFloat(currentElement);
        
        if (isNaN(num)) {
            // Skip non-numeric elements
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Skipping Element ${currentIndex}:</strong> "${currentElement}" is not a number
                </div>
            `;
            currentIndex++;
            setTimeout(processNextElement, 1000);
            return;
        }
        
        explanation.innerHTML = `Checking if ${currentElement} is a happy number...`;
        
        // Highlight current element in original array
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentOriginalElement = originalElements[currentIndex].querySelector('.element-value');
        currentOriginalElement.classList.add('happy-process');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Checking Element ${currentIndex}:</strong> ${currentElement}
            </div>
        `;
        
        setTimeout(() => {
            // Check if number is happy with step-by-step demonstration
            const happyData = isHappyNumber(num);
            
            // Show calculation steps
            happyData.steps.forEach((step, stepIndex) => {
                setTimeout(() => {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step ${stepIndex === happyData.steps.length - 1 ? 'active' : ''}">
                            <strong>Step ${stepIndex + 1}:</strong> ${step}
                        </div>
                    `;
                    stepsContainer.scrollTop = stepsContainer.scrollHeight;
                    
                    if (stepIndex === happyData.steps.length - 1) {
                        // Final step - check if it's happy
                        if (happyData.isHappy) {
                            // Add the happy number to results
                            happyNumberResults.push(currentElement);
                            totalHappyNumbers++;
                            happyNumberCount.textContent = totalHappyNumbers;
                            
                            // Update transformed array with only happy numbers
                            renderArrayInContainer(happyNumberResults, 'transformedHappyNumberArray');
                            
                            // Highlight both the original element and the result
                            currentOriginalElement.classList.add('happy-number');
                            
                            const transformedElements = transformedContainer.querySelectorAll('.array-element');
                            if (transformedElements[happyNumberResults.length - 1]) {
                                const resultElement = transformedElements[happyNumberResults.length - 1].querySelector('.element-value');
                                resultElement.classList.add('happy-number', 'bounce');
                            }
                            
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step active">
                                    <strong>Result:</strong> ${currentElement} is a HAPPY NUMBER! Added to results. 🎉
                                </div>
                            `;
                        } else {
                            // Not a happy number - just show the result
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step">
                                    <strong>Result:</strong> ${currentElement} is not a happy number
                                </div>
                            `;
                        }
                        
                        // Remove process highlight from original element
                        currentOriginalElement.classList.remove('happy-process');
                        
                        // Move to next element
                        currentIndex++;
                        setTimeout(processNextElement, 1500);
                    }
                }, stepIndex * 1000);
            });
        }, 1000);
    }
    
    // Start processing
    processNextElement();
}

// NEW: Return to Original after Digital Root
function returnToOriginalAfterDigitalRoot() {
    // Reset to original array
    myArray = [...originalArrayForDigitalRoot];
    originalArrayForDigitalRoot = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isDigitalRootRunning = false;
    
    _oplog.info('Digital root operation completed - returned to original array');
    _notify.success('Returned to original array after digital root operation');
}

// NEW: Return to Original after Happy Number
function returnToOriginalAfterHappyNumber() {
    // Reset to original array
    myArray = [...originalArrayForHappyNumber];
    originalArrayForHappyNumber = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isHappyNumberRunning = false;
    
    _oplog.info('Happy number operation completed - returned to original array');
    _notify.success('Returned to original array after happy number operation');
}
// NEW: Excel Column Number Handler
function handleExcelColumnNumber() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isExcelConversionRunning) {
        _notify.warning('Excel conversion is already in progress');
        return;
    }
    
    // Validate that all elements are valid Excel column titles
    const invalidElements = [];
    for (let i = 0; i < myArray.length; i++) {
        const element = myArray[i].toString().trim().toUpperCase();
        if (!isValidExcelColumn(element)) {
            invalidElements.push({
                index: i,
                value: myArray[i],
                element: element
            });
        }
    }
    
    if (invalidElements.length > 0) {
        // Show detailed error message
        let errorMessage = 'Invalid Excel column titles found:<br>';
        invalidElements.forEach(invalid => {
            errorMessage += `• Index ${invalid.index}: "${invalid.value}" is not a valid Excel column<br>`;
        });
        errorMessage += '<br>Please enter only alphabetic characters (A-Z, AA-ZZ, etc.)';
        
        // Show error in search results
        searchResults.innerHTML = `
            <div class="alert alert-danger">
                <h6><i class="fas fa-exclamation-triangle me-2"></i>Invalid Input</h6>
                <p class="mb-0">${errorMessage}</p>
            </div>
        `;
        
        // Highlight invalid elements with animation
        invalidElements.forEach(invalid => {
            highlightElement(invalid.index, 'excel-error');
        });
        
        _oplog.danger('Excel conversion failed - invalid column titles detected');
        return;
    }
    
    // Store original array
    originalArrayForExcel = [...myArray];
    
    // Show Excel conversion visualization
    showExcelConversionVisualization();
}

// NEW: Validate Excel Column Title
function isValidExcelColumn(title) {
    if (typeof title !== 'string') return false;
    
    const trimmed = title.trim().toUpperCase();
    if (trimmed.length === 0) return false;
    
    // Check if all characters are uppercase letters A-Z
    for (let i = 0; i < trimmed.length; i++) {
        const char = trimmed.charAt(i);
        if (char < 'A' || char > 'Z') {
            return false;
        }
    }
    
    return true;
}

// NEW: Convert Excel Column to Number (Python implementation equivalent)
function excelColumnToNumber(columnTitle) {
    let result = 0;
    const upperTitle = columnTitle.toString().trim().toUpperCase();
    
    for (let i = 0; i < upperTitle.length; i++) {
        const char = upperTitle.charAt(i);
        const charValue = char.charCodeAt(0) - 'A'.charCodeAt(0) + 1;
        result = result * 26 + charValue;
    }
    
    return result;
}

// NEW: Show Excel Conversion Visualization
function showExcelConversionVisualization() {
    isExcelConversionRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Excel Column to Number Conversion</h5>
        
        <div class="array-group">
            <div class="array-label">Excel Column Titles</div>
            <div class="original-array-container" id="originalExcelArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Column Numbers</div>
            <div class="transformed-array-container" id="transformedExcelArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Conversion Formula:</strong> result = result × 26 + (char - 'A' + 1)</p>
            <p class="mb-0" id="excelExplanation">Starting Excel column conversion...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="excelStepsContainer">
            <h6 class="text-center">Conversion Steps</h6>
            <div class="steps-container" id="excelSteps"></div>
        </div>
        
        <div class="table-container mt-3">
            <table class="excel-table">
                <thead>
                    <tr>
                        <th>Excel Column</th>
                        <th>Calculation Steps</th>
                        <th>Result</th>
                    </tr>
                </thead>
                <tbody id="excelConversionTable">
                </tbody>
            </table>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterExcel" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForExcel, 'originalExcelArray');
    renderArrayInContainer([], 'transformedExcelArray');
    
    performExcelConversionAnimation();
}

// NEW: Perform Excel Conversion Animation
function performExcelConversionAnimation() {
    const originalContainer = document.getElementById('originalExcelArray');
    const transformedContainer = document.getElementById('transformedExcelArray');
    const explanation = document.getElementById('excelExplanation');
    const stepsContainer = document.getElementById('excelSteps');
    const conversionTable = document.getElementById('excelConversionTable');
    const continueButton = document.getElementById('continueAfterExcel');
    
    const excelColumns = [...originalArrayForExcel];
    const convertedNumbers = [];
    let currentIndex = 0;
    
    function performConversionStep() {
        if (currentIndex >= excelColumns.length) {
            // Conversion completed
            explanation.innerHTML = `<strong>Conversion Completed!</strong> All Excel columns converted to numbers.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> All ${excelColumns.length} Excel columns successfully converted
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterExcel();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterExcel);
            
            return;
        }
        
        const currentColumn = excelColumns[currentIndex].toString().trim().toUpperCase();
        explanation.innerHTML = `Converting column "${currentColumn}" to number...`;
        
        // Highlight current element being converted
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentIndex].querySelector('.element-value');
        currentElement.classList.add('excel-column');
        
        // Show detailed calculation steps
        const calculationSteps = calculateExcelColumnSteps(currentColumn);
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> Converting "${currentColumn}" to number
            </div>
        `;
        
        // Add to conversion table
        const tableRow = document.createElement('tr');
        tableRow.innerHTML = `
            <td><strong>${currentColumn}</strong></td>
            <td>
                <div class="excel-conversion-steps" id="steps-${currentIndex}"></div>
            </td>
            <td><strong id="result-${currentIndex}">Calculating...</strong></td>
        `;
        conversionTable.appendChild(tableRow);
        
        const stepsElement = document.getElementById(`steps-${currentIndex}`);
        const resultElement = document.getElementById(`result-${currentIndex}`);
        
        // Animate the calculation process
        animateExcelCalculation(currentColumn, calculationSteps, stepsElement, resultElement, currentIndex, () => {
            // Calculation complete for this column
            const finalResult = excelColumnToNumber(currentColumn);
            convertedNumbers.push(finalResult);
            
            // Update transformed array
            renderArrayInContainer(convertedNumbers, 'transformedExcelArray');
            
            // Highlight the converted number
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            if (transformedElements[currentIndex]) {
                transformedElements[currentIndex].querySelector('.element-value').classList.add('excel-number');
            }
            
            // Remove highlight from original element
            currentElement.classList.remove('excel-column');
            
            // Move to next column
            currentIndex++;
            setTimeout(performConversionStep, 1000);
        });
    }
    
    // Start conversion process
    performConversionStep();
}

// NEW: Calculate Detailed Steps for Excel Conversion
function calculateExcelColumnSteps(columnTitle) {
    const steps = [];
    let result = 0;
    const upperTitle = columnTitle.toUpperCase();
    
    for (let i = 0; i < upperTitle.length; i++) {
        const char = upperTitle.charAt(i);
        const charValue = char.charCodeAt(0) - 'A'.charCodeAt(0) + 1;
        const previousResult = result;
        result = result * 26 + charValue;
        
        steps.push({
            char: char,
            charValue: charValue,
            previousResult: previousResult,
            newResult: result,
            step: i + 1
        });
    }
    
    return steps;
}

// NEW: Animate Excel Calculation Steps
function animateExcelCalculation(columnTitle, steps, stepsElement, resultElement, index, callback) {
    let currentStep = 0;
    let finalResult = 0;
    
    function showNextStep() {
        if (currentStep >= steps.length) {
            // All steps completed
            resultElement.innerHTML = `<span class="text-success">${finalResult}</span>`;
            resultElement.classList.add('text-success', 'fw-bold');
            callback();
            return;
        }
        
        const step = steps[currentStep];
        finalResult = step.newResult;
        
        const stepHTML = `
            <div class="excel-conversion-step ${currentStep === steps.length - 1 ? 'active' : ''}">
                <strong>Step ${step.step}:</strong> '${step.char}' → ${step.charValue}<br>
                Calculation: ${step.previousResult} × 26 + ${step.charValue} = <strong>${step.newResult}</strong>
            </div>
        `;
        
        stepsElement.innerHTML += stepHTML;
        
        // Scroll to show the latest step
        stepsElement.scrollTop = stepsElement.scrollHeight;
        
        // Update result with animation
        resultElement.innerHTML = `<span class="text-warning">${step.newResult}</span>`;
        resultElement.classList.add('pulse');
        
        setTimeout(() => {
            resultElement.classList.remove('pulse');
            currentStep++;
            showNextStep();
        }, 1500);
    }
    
    // Start showing steps
    showNextStep();
}

// NEW: Return to Original after Excel Conversion
function returnToOriginalAfterExcel() {
    // Reset to original array
    myArray = [...originalArrayForExcel];
    originalArrayForExcel = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isExcelConversionRunning = false;
    
    _oplog.info('Excel column conversion completed - returned to original array');
    _notify.success('Returned to original array after Excel conversion');
}
// Helper function to render array in specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = `
            <div class="array-empty-state">
                <i class="fas fa-layer-group"></i>
                <h6>Empty</h6>
            </div>
        `;
        return;
    }
    
    array.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}
// NEW: Number to Column Title Handler
function handleNumberToColumnTitle() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isNumberToColumnRunning) {
        _notify.warning('Number to column conversion is already in progress');
        return;
    }
    
    // Validate that all elements are valid positive integers
    const invalidElements = [];
    for (let i = 0; i < myArray.length; i++) {
        const element = myArray[i];
        const num = parseInt(element);
        
        if (isNaN(num) || num < 1 || num > 2147483647 || !Number.isInteger(parseFloat(element))) {
            invalidElements.push({
                index: i,
                value: myArray[i],
                parsed: num
            });
        }
    }
    
    if (invalidElements.length > 0) {
        // Show detailed error message
        let errorMessage = 'Invalid numbers found:<br>';
        invalidElements.forEach(invalid => {
            let reason = '';
            if (isNaN(invalid.parsed)) {
                reason = 'not a number';
            } else if (invalid.parsed < 1) {
                reason = 'must be ≥ 1';
            } else if (invalid.parsed > 2147483647) {
                reason = 'must be ≤ 2147483647';
            } else if (!Number.isInteger(parseFloat(invalid.value))) {
                reason = 'must be integer';
            }
            
            errorMessage += `• Index ${invalid.index}: "${invalid.value}" - ${reason}<br>`;
        });
        errorMessage += '<br>Please enter only positive integers between 1 and 2147483647';
        
        // Show error in search results
        searchResults.innerHTML = `
            <div class="alert alert-danger">
                <h6><i class="fas fa-exclamation-triangle me-2"></i>Invalid Input</h6>
                <p class="mb-0">${errorMessage}</p>
            </div>
        `;
        
        // Highlight invalid elements with animation
        invalidElements.forEach(invalid => {
            highlightElement(invalid.index, 'excel-error');
        });
        
        _oplog.danger('Number to column conversion failed - invalid numbers detected');
        return;
    }
    
    // Store original array
    originalArrayForNumberToColumn = [...myArray];
    
    // Show Number to Column conversion visualization
    showNumberToColumnVisualization();
}

// NEW: Convert Number to Excel Column Title (Python implementation equivalent)
function numberToExcelColumn(columnNumber) {
    let result = "";
    let num = columnNumber;
    
    while (num > 0) {
        num -= 1; // Adjust for 1-based indexing
        result = String.fromCharCode('A'.charCodeAt(0) + (num % 26)) + result;
        num = Math.floor(num / 26);
    }
    
    return result;
}

// NEW: Show Number to Column Visualization
function showNumberToColumnVisualization() {
    isNumberToColumnRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Number to Excel Column Title Conversion</h5>
        
        <div class="array-group">
            <div class="array-label">Column Numbers</div>
            <div class="original-array-container" id="originalNumberArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Excel Column Titles</div>
            <div class="transformed-array-container" id="transformedNumberArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Conversion Algorithm:</strong> 
                <span class="code-snippet" style="display: inline-block; padding: 5px; margin: 0;">
                    while n > 0: n--; result = chr(65 + n % 26) + result; n //= 26
                </span>
            </p>
            <p class="mb-0" id="numberToColumnExplanation">Starting number to column conversion...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="numberToColumnStepsContainer">
            <h6 class="text-center">Conversion Steps</h6>
            <div class="steps-container" id="numberToColumnSteps"></div>
        </div>
        
        <div class="table-container mt-3">
            <table class="excel-table">
                <thead>
                    <tr>
                        <th>Input Number</th>
                        <th>Conversion Process</th>
                        <th>Excel Column</th>
                    </tr>
                </thead>
                <tbody id="numberToColumnTable">
                </tbody>
            </table>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterNumberToColumn" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForNumberToColumn, 'originalNumberArray');
    renderArrayInContainer([], 'transformedNumberArray');
    
    performNumberToColumnAnimation();
}

// NEW: Perform Number to Column Animation
function performNumberToColumnAnimation() {
    const originalContainer = document.getElementById('originalNumberArray');
    const transformedContainer = document.getElementById('transformedNumberArray');
    const explanation = document.getElementById('numberToColumnExplanation');
    const stepsContainer = document.getElementById('numberToColumnSteps');
    const conversionTable = document.getElementById('numberToColumnTable');
    const continueButton = document.getElementById('continueAfterNumberToColumn');
    
    const numbers = [...originalArrayForNumberToColumn].map(num => parseInt(num));
    const convertedColumns = [];
    let currentIndex = 0;
    
    function performConversionStep() {
        if (currentIndex >= numbers.length) {
            // Conversion completed
            explanation.innerHTML = `<strong>Conversion Completed!</strong> All numbers converted to Excel columns.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> All ${numbers.length} numbers successfully converted to Excel column titles
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterNumberToColumn();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterNumberToColumn);
            
            return;
        }
        
        const currentNumber = numbers[currentIndex];
        explanation.innerHTML = `Converting number ${currentNumber} to Excel column...`;
        
        // Highlight current element being converted
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentIndex].querySelector('.element-value');
        currentElement.classList.add('number-to-column');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentIndex + 1}:</strong> Converting number ${currentNumber} to Excel column
            </div>
        `;
        
        // Add to conversion table
        const tableRow = document.createElement('tr');
        tableRow.innerHTML = `
            <td><strong>${currentNumber}</strong></td>
            <td>
                <div class="conversion-process" id="process-${currentIndex}">
                    <div class="process-steps" id="steps-${currentIndex}"></div>
                </div>
            </td>
            <td><strong id="result-${currentIndex}">Calculating...</strong></td>
        `;
        conversionTable.appendChild(tableRow);
        
        const processElement = document.getElementById(`process-${currentIndex}`);
        const stepsElement = document.getElementById(`steps-${currentIndex}`);
        const resultElement = document.getElementById(`result-${currentIndex}`);
        
        // Animate the conversion process
        animateNumberToColumnConversion(currentNumber, processElement, stepsElement, resultElement, currentIndex, () => {
            // Conversion complete for this number
            const finalResult = numberToExcelColumn(currentNumber);
            convertedColumns.push(finalResult);
            
            // Update transformed array
            renderArrayInContainer(convertedColumns, 'transformedNumberArray');
            
            // Highlight the converted column
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            if (transformedElements[currentIndex]) {
                transformedElements[currentIndex].querySelector('.element-value').classList.add('column-title-result');
            }
            
            // Remove highlight from original element
            currentElement.classList.remove('number-to-column');
            
            // Move to next number
            currentIndex++;
            setTimeout(performConversionStep, 1000);
        });
    }
    
    // Start conversion process
    performConversionStep();
}

// NEW: Animate Number to Column Conversion Process
function animateNumberToColumnConversion(number, processElement, stepsElement, resultElement, index, callback) {
    let currentNumber = number;
    let steps = [];
    let result = "";
    let stepCount = 0;
    
    function performConversionStep() {
        if (currentNumber <= 0) {
            // Conversion completed
            resultElement.innerHTML = `<span class="text-success">"${result}"</span>`;
            resultElement.classList.add('text-success', 'fw-bold');
            
            // Show final summary
            stepsElement.innerHTML += `
                <div class="number-to-column-step active">
                    <strong>Final Result:</strong> "${result}"<br>
                    <em>Conversion completed in ${stepCount} steps</em>
                </div>
            `;
            
            callback();
            return;
        }
        
        stepCount++;
        const stepNumber = currentNumber;
        
        // Perform the conversion step
        currentNumber -= 1; // Adjust for 1-based indexing
        const remainder = currentNumber % 26;
        const char = String.fromCharCode('A'.charCodeAt(0) + remainder);
        result = char + result;
        const quotient = Math.floor(currentNumber / 26);
        
        steps.push({
            step: stepCount,
            currentNumber: stepNumber,
            adjustedNumber: currentNumber + 1,
            remainder: remainder,
            character: char,
            newResult: result,
            quotient: quotient
        });
        
        // Display current step
        const step = steps[steps.length - 1];
        const stepHTML = `
            <div class="number-to-column-step ${quotient <= 0 ? 'active' : ''}">
                <strong>Step ${step.step}:</strong><br>
                • Current number: ${step.currentNumber}<br>
                • Subtract 1: ${step.currentNumber} - 1 = ${step.adjustedNumber}<br>
                • Calculate remainder: ${step.adjustedNumber} % 26 = ${step.remainder}<br>
                • Convert to letter: ${step.remainder} → '${step.character}'<br>
                • Build result: "${step.newResult}"<br>
                • New number: ${step.adjustedNumber} // 26 = ${step.quotient}
            </div>
        `;
        
        stepsElement.innerHTML = stepHTML;
        
        // Update process visualization
        processElement.innerHTML = `
            <div class="process-step">
                <div class="bg-warning text-dark p-2 rounded">${step.currentNumber}</div>
                <div class="process-arrow"><i class="fas fa-arrow-right"></i></div>
                <div class="bg-info text-white p-2 rounded">${step.adjustedNumber}</div>
                <div class="process-arrow"><i class="fas fa-arrow-right"></i></div>
                <div class="bg-primary text-white p-2 rounded">${step.remainder} → '${step.character}'</div>
                <div class="process-arrow"><i class="fas fa-arrow-right"></i></div>
                <div class="bg-success text-white p-2 rounded">"${step.newResult}"</div>
            </div>
        `;
        
        // Update current number for next iteration
        currentNumber = quotient;
        
        // Update result with current progress
        resultElement.innerHTML = `<span class="text-warning">"${result}"</span>`;
        resultElement.classList.add('pulse');
        
        setTimeout(() => {
            resultElement.classList.remove('pulse');
            performConversionStep();
        }, 2000);
    }
    
    // Start conversion process
    performConversionStep();
}

// NEW: Return to Original after Number to Column Conversion
function returnToOriginalAfterNumberToColumn() {
    // Reset to original array
    myArray = [...originalArrayForNumberToColumn];
    originalArrayForNumberToColumn = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isNumberToColumnRunning = false;
    
    _oplog.info('Number to column conversion completed - returned to original array');
    _notify.success('Returned to original array after number to column conversion');
}
// Update the renderArrayInContainer function to handle different data types better
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = `
            <div class="array-empty-state">
                <i class="fas fa-layer-group"></i>
                <h6>Empty</h6>
            </div>
        `;
        return;
    }
    
    array.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        
        // Format the value for display
        let displayValue = value;
        if (typeof value === 'string' && value.length > 8) {
            displayValue = value.substring(0, 8) + '...';
        }
        
        arrayElement.innerHTML = `
            <div class="element-value">${displayValue}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}
// Stack Implementation Functions
