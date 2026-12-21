// ============================================================
// MODULE: BINARY SEARCH
// handleBinarySearch, visualization, animation, halves, comparison table, reset
// Lines in JS block: 4590–5557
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


function handleBinarySearch() {
    if (isBinarySearchRunning) {
        _notify.warning('A binary search is already in progress');
        return;
    }
    
    const element = binarySearchElement.value.trim();
    if (element === '') {
        _notify.warning('Please enter an element to search');
        binarySearchElement.focus();
        return;
    }
    
    if (!myArray || myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    isBinarySearchRunning = true;
    binarySearchBtn.disabled = true;
    
    // Store original array for auto-reset
    window.binarySearchOriginalArray = [...myArray];
    
    // Create a fresh copy of the array for the demonstration
    let workingArray = [...myArray];
    
    // Convert search element to number if array contains numbers
    let searchValue = element;
    if (myArray.every(item => typeof item === 'number' || !isNaN(item))) {
        searchValue = !isNaN(element) ? Number(element) : element;
    }
    
    // Check if array needs sorting
    if (!isArraySorted(workingArray)) {
        _notify.warning('Array is not sorted. Auto-sorting for binary search...');
        
        // Sort the array
        workingArray.sort((a, b) => {
            const numA = parseFloat(a);
            const numB = parseFloat(b);
            if (!isNaN(numA) && !isNaN(numB)) {
                return numA - numB;
            }
            return a.toString().localeCompare(b.toString());
        });
        
        // Update the main array with sorted version
        myArray = [...workingArray];
        _render.refresh();
        
        // Highlight that array was sorted
        setTimeout(() => {
            myArray.forEach((_, index) => {
                highlightElement(index, 'update');
            });
            
            // Start binary search after sorting animation
            setTimeout(() => {
                showBinarySearchVisualization(searchValue, workingArray);
            }, 1000);
        }, 500);
        
    } else {
        // Array is already sorted, proceed
        showBinarySearchVisualization(searchValue, workingArray);
    }
}

// NEW: Check if array is sorted
function isArraySorted(arr) {
    for (let i = 1; i < arr.length; i++) {
        const current = parseFloat(arr[i]);
        const prev = parseFloat(arr[i-1]);
        
        if (!isNaN(current) && !isNaN(prev)) {
            if (current < prev) return false;
        } else {
            if (arr[i] < arr[i-1]) return false;
        }
    }
    return true;
}

// NEW: Show Binary Search Visualization with Split Halves and Comparison Tracking
function showBinarySearchVisualization(target, sortedArray) {
    // Create dual container for binary search visualization
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Binary Search Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array (Sorted)</div>
            <div class="original-array-container" id="originalBinaryArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Binary Search Process</div>
            <div class="transformed-array-container" id="processBinaryArray"></div>
        </div>
        
        <!-- Comparison Details Panel -->
        <div class="comparison-details-panel mt-3" style="background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); border-radius: 10px; padding: 15px; margin: 10px 0;">
            <h6 class="text-center mb-3">
                <i class="fas fa-search me-2"></i>Current Comparison Details
            </h6>
            <div class="row text-center">
                <div class="col-3">
                    <div style="background: #00000044; padding: 10px; border-radius: 8px;">
                        <small style="color: #87CEEB;">📌 LOW (Left Index)</small>
                        <h3 id="currentLow" style="color: #87CEEB; margin: 5px 0;">-</h3>
                    </div>
                </div>
                <div class="col-3">
                    <div style="background: #00000044; padding: 10px; border-radius: 8px;">
                        <small style="color: #FFD700;">📌 HIGH (Right Index)</small>
                        <h3 id="currentHigh" style="color: #FFD700; margin: 5px 0;">-</h3>
                    </div>
                </div>
                <div class="col-3">
                    <div style="background: #00000044; padding: 10px; border-radius: 8px;">
                        <small style="color: #FF8C00;">🎯 MID Index</small>
                        <h3 id="currentMid" style="color: #FF8C00; margin: 5px 0;">-</h3>
                    </div>
                </div>
                <div class="col-3">
                    <div style="background: #00000044; padding: 10px; border-radius: 8px;">
                        <small style="color: #00FF00;">💎 MID Value</small>
                        <h3 id="currentMidValue" style="color: #00FF00; margin: 5px 0;">-</h3>
                    </div>
                </div>
            </div>
            <div class="text-center mt-2">
                <strong>🎯 Target:</strong> <span id="comparisonTarget" style="color: #FFD700; font-size: 1.2rem;">${target}</span>
                &nbsp;&nbsp;|&nbsp;&nbsp;
                <strong>📊 Comparisons:</strong> <span id="totalComparisons" style="color: #00FF00; font-size: 1.2rem;">0</span>
                &nbsp;&nbsp;|&nbsp;&nbsp;
                <strong>⚡ Status:</strong> <span id="searchStatus" style="color: #87CEEB;">Ready</span>
            </div>
        </div>
        
        <!-- Split Halves Visualization -->
        <div class="binary-halves-container" id="binaryHalvesContainer" style="display: flex; gap: 20px; margin: 20px 0; min-height: 200px;">
            <div class="half-box" style="flex: 1; text-align: center; background: linear-gradient(135deg, #1a2980 0%, #26d0ce 100%); border-radius: 10px; padding: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.3);">
                <div class="array-label" style="color: white; margin-bottom: 15px; font-size: 1.1rem;">
                    <i class="fas fa-arrow-left me-2"></i>LEFT HALF (Smaller Values)
                </div>
                <div class="array-container" id="firstHalfContainer" style="justify-content: center; min-height: 120px; flex-wrap: wrap;"></div>
                <div class="range-info mt-2" id="leftRangeInfo" style="color: #ddd; font-size: 0.85rem;"></div>
            </div>
            <div class="half-box" style="flex: 1; text-align: center; background: linear-gradient(135deg, #f12711 0%, #f5af19 100%); border-radius: 10px; padding: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.3);">
                <div class="array-label" style="color: white; margin-bottom: 15px; font-size: 1.1rem;">
                    <i class="fas fa-arrow-right me-2"></i>RIGHT HALF (Larger Values)
                </div>
                <div class="array-container" id="secondHalfContainer" style="justify-content: center; min-height: 120px; flex-wrap: wrap;"></div>
                <div class="range-info mt-2" id="rightRangeInfo" style="color: #ddd; font-size: 0.85rem;"></div>
            </div>
        </div>
        
        <div class="search-results-header mt-3" id="binarySearchResultsHeader" style="display: none;">
            <h6 class="text-center">Search Results</h6>
        </div>
        
        <div class="algorithm-explanation mt-3" id="binarySearchExplanationContainer">
            <h6>Binary Search Algorithm</h6>
            <p>Binary search works on sorted arrays by repeatedly dividing the search interval in half.</p>
            
            <div class="code-snippet">
                function binarySearch(arr, target) {<br>
                &nbsp;&nbsp;let left = 0, right = arr.length - 1;<br>
                &nbsp;&nbsp;let comparisons = 0;<br>
                &nbsp;&nbsp;while (left <= right) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;comparisons++;<br>
                &nbsp;&nbsp;&nbsp;&nbsp;let mid = Math.floor((left + right) / 2);<br>
                &nbsp;&nbsp;&nbsp;&nbsp;console.log("Comparison " + comparisons + ": left=" + left + ", mid=" + mid + ", right=" + right + ", value=" + arr[mid]);<br>
                &nbsp;&nbsp;&nbsp;&nbsp;if (arr[mid] === target) return {index: mid, comparisons};<br>
                &nbsp;&nbsp;&nbsp;&nbsp;else if (arr[mid] < target) left = mid + 1;<br>
                &nbsp;&nbsp;&nbsp;&nbsp;else right = mid - 1;<br>
                &nbsp;&nbsp;}<br>
                &nbsp;&nbsp;return {index: -1, comparisons};<br>
                }
            </div>
            
            <div id="binarySearchAlgorithmSteps">
                <div class="algorithm-step">
                    <strong>Step 1:</strong> Set left=0, right=array.length-1
                </div>
                <div class="algorithm-step">
                    <strong>Step 2:</strong> Calculate mid = (left + right) / 2
                </div>
                <div class="algorithm-step">
                    <strong>Step 3:</strong> Compare element at mid with target
                </div>
                <div class="algorithm-step">
                    <strong>Step 4:</strong> If match found, return mid index
                </div>
                <div class="algorithm-step">
                    <strong>Step 5:</strong> If target > mid, search right half
                </div>
                <div class="algorithm-step">
                    <strong>Step 6:</strong> If target < mid, search left half
                </div>
                <div class="algorithm-step">
                    <strong>Step 7:</strong> Repeat until found or search space exhausted
                </div>
            </div>
        </div>
        
        <div class="algorithm-steps mt-3" id="binarySearchStepsContainer">
            <h6 class="text-center">📋 Binary Search Comparison Log</h6>
            <div class="steps-container" id="binarySearchSteps" style="max-height: 400px; overflow-y: auto;"></div>
        </div>
        
        <div class="stats-card mt-3" id="binarySearchStats" style="display: none;">
            <div>Total Comparisons</div>
            <div class="stats-value" id="comparisonsCount">0</div>
        </div>
        
        <div class="auto-return-notice mt-3">
            <p class="text-center text-info">
                <i class="fas fa-info-circle me-2"></i>
                Will automatically return to original array in <span id="autoReturnTimer">20</span> seconds...
            </p>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterBinarySearch" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array Now
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Store original array for reset
    window.originalBinaryArray = [...sortedArray];
    
    // Render the sorted array in both containers
    renderArrayInContainer(window.originalBinaryArray, 'originalBinaryArray');
    renderArrayInContainer([...window.originalBinaryArray], 'processBinaryArray');
    
    // Start countdown timer
    startBinarySearchCountdown();
    
    // Start binary search animation
    performBinarySearchAnimation(target, window.originalBinaryArray);
}

// NEW: Start Auto-Return Countdown
function startBinarySearchCountdown() {
    let timeLeft = 20;
    const timerElement = document.getElementById('autoReturnTimer');
    
    window.binarySearchCountdownInterval = setInterval(() => {
        timeLeft--;
        if (timerElement) {
            timerElement.textContent = timeLeft;
        }
        
        if (timeLeft <= 0) {
            clearInterval(window.binarySearchCountdownInterval);
            resetAfterBinarySearch();
        }
    }, 1000);
}

// NEW: Perform Binary Search with Full Animation and Detailed Comparison Tracking
function performBinarySearchAnimation(target, sortedArray) {
    const originalContainer = document.getElementById('originalBinaryArray');
    const processContainer = document.getElementById('processBinaryArray');
    const firstHalfContainer = document.getElementById('firstHalfContainer');
    const secondHalfContainer = document.getElementById('secondHalfContainer');
    const stepsContainer = document.getElementById('binarySearchSteps');
    const comparisonsCount = document.getElementById('comparisonsCount');
    const resultsHeader = document.getElementById('binarySearchResultsHeader');
    const statsCard = document.getElementById('binarySearchStats');
    const continueButton = document.getElementById('continueAfterBinarySearch');
    
    const arr = [...sortedArray];
    let left = 0;
    let right = arr.length - 1;
    let comparisons = 0;
    let found = false;
    let foundIndex = -1;
    let allComparisons = [];
    
    // Convert target appropriately
    let searchValue = target;
    if (arr.every(item => typeof item === 'number' || !isNaN(parseFloat(item)))) {
        searchValue = !isNaN(parseFloat(target)) ? parseFloat(target) : target;
    }
    
    // Clear steps container
    stepsContainer.innerHTML = '';
    
    // Add header for comparison table
    stepsContainer.innerHTML += `
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 12px; border-radius: 8px; margin-bottom: 15px; text-align: center;">
            <strong style="color: white; font-size: 1.1rem;">🔍 Binary Search Comparison Tracker</strong>
            <small style="color: #ddd; display: block; margin-top: 5px;">Each comparison shows LOW, HIGH, MID indices and values</small>
        </div>
        <div style="display: grid; grid-template-columns: 100px 100px 100px 100px 120px 180px 1fr; gap: 10px; padding: 12px; background: #2d2d2d; border-radius: 8px; margin-bottom: 10px; font-weight: bold; font-size: 0.9rem; border-bottom: 2px solid #FFD700;">
            <div>🔢 Comparison #</div>
            <div>⬅️ LOW Index</div>
            <div>➡️ HIGH Index</div>
            <div>🎯 MID Index</div>
            <div>💎 MID Value</div>
            <div>⚖️ Target vs MID</div>
            <div>📌 Decision</div>
        </div>
    `;
    
    // Update comparison tracking UI with LOW, HIGH, MID values
    function updateComparisonUI(comparisonNum, leftIdx, rightIdx, midIdx, currentValue, comparisonResult) {
        const totalComparisonsSpan = document.getElementById('totalComparisons');
        const searchStatusSpan = document.getElementById('searchStatus');
        const currentLowSpan = document.getElementById('currentLow');
        const currentHighSpan = document.getElementById('currentHigh');
        const currentMidSpan = document.getElementById('currentMid');
        const currentMidValueSpan = document.getElementById('currentMidValue');
        
        if (totalComparisonsSpan) {
            totalComparisonsSpan.textContent = comparisonNum;
            totalComparisonsSpan.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                totalComparisonsSpan.style.animation = '';
            }, 500);
        }
        
        // Update current comparison details - SHOWING LOW, HIGH, MID
        if (currentLowSpan) currentLowSpan.textContent = leftIdx;
        if (currentHighSpan) currentHighSpan.textContent = rightIdx;
        if (currentMidSpan) currentMidSpan.textContent = midIdx;
        if (currentMidValueSpan) currentMidValueSpan.textContent = currentValue;
        
        if (searchStatusSpan) {
            if (comparisonResult === 'found') {
                searchStatusSpan.innerHTML = '<span style="color: #00FF00; font-weight: bold;">✓ MATCH FOUND! ✓</span>';
            } else if (comparisonResult === 'greater') {
                searchStatusSpan.innerHTML = '<span style="color: #FF8C00;">Target > MID → Search RIGHT HALF</span>';
            } else if (comparisonResult === 'less') {
                searchStatusSpan.innerHTML = '<span style="color: #87CEEB;">Target < MID → Search LEFT HALF</span>';
            }
        }
        
        // Add to all comparisons array
        allComparisons.push({
            comparisonNum: comparisonNum,
            left: leftIdx,
            right: rightIdx,
            mid: midIdx,
            midValue: currentValue,
            target: target,
            result: comparisonResult
        });
    }
    
    // Function to update the split halves visualization
    function updateHalvesVisualization(l, r, mid) {
        if (!firstHalfContainer || !secondHalfContainer) return;
        
        firstHalfContainer.innerHTML = '';
        secondHalfContainer.innerHTML = '';
        
        if (l > r) {
            firstHalfContainer.innerHTML = '<div class="text-center text-muted p-3">Empty search space</div>';
            secondHalfContainer.innerHTML = '<div class="text-center text-muted p-3">Empty search space</div>';
            document.getElementById('leftRangeInfo').innerHTML = '';
            document.getElementById('rightRangeInfo').innerHTML = '';
            return;
        }
        
        // Calculate the split point
        const splitPoint = Math.floor((l + r) / 2);
        
        // LEFT HALF: indices l to splitPoint
        let leftElements = [];
        for (let i = l; i <= splitPoint; i++) {
            leftElements.push(arr[i]);
            const elementDiv = document.createElement('div');
            elementDiv.className = 'array-element';
            elementDiv.style.margin = '0 5px 10px 5px';
            
            const valueDiv = document.createElement('div');
            valueDiv.className = `element-value ${i === mid ? 'binary-search-mid' : ''}`;
            valueDiv.style.background = i === mid ? '#FF8C00' : '#4a90e2';
            valueDiv.style.transform = i === mid ? 'scale(1.15)' : 'scale(1)';
            valueDiv.style.transition = 'all 0.3s ease';
            valueDiv.textContent = arr[i];
            
            const indexDiv = document.createElement('div');
            indexDiv.className = 'element-index';
            indexDiv.style.color = i === mid ? '#FFD700' : '#87CEEB';
            indexDiv.textContent = `[${i}]`;
            
            elementDiv.appendChild(valueDiv);
            elementDiv.appendChild(indexDiv);
            firstHalfContainer.appendChild(elementDiv);
        }
        
        // RIGHT HALF: indices splitPoint+1 to r
        let rightElements = [];
        for (let i = splitPoint + 1; i <= r; i++) {
            rightElements.push(arr[i]);
            const elementDiv = document.createElement('div');
            elementDiv.className = 'array-element';
            elementDiv.style.margin = '0 5px 10px 5px';
            
            const valueDiv = document.createElement('div');
            valueDiv.className = 'element-value';
            valueDiv.style.background = '#e67e22';
            valueDiv.textContent = arr[i];
            
            const indexDiv = document.createElement('div');
            indexDiv.className = 'element-index';
            indexDiv.style.color = '#FF8C00';
            indexDiv.textContent = `[${i}]`;
            
            elementDiv.appendChild(valueDiv);
            elementDiv.appendChild(indexDiv);
            secondHalfContainer.appendChild(elementDiv);
        }
        
        // Update range info
        document.getElementById('leftRangeInfo').innerHTML = `Indices [${l}...${splitPoint}] | Values: ${leftElements.join(', ')}`;
        document.getElementById('rightRangeInfo').innerHTML = `Indices [${splitPoint+1}...${r}] | Values: ${rightElements.join(', ')}`;
    }
    
    // Add a comparison row to the steps container
    function addComparisonRow(comparisonNum, leftIdx, rightIdx, midIdx, midValue, targetVal, result) {
        const rowColor = comparisonNum % 2 === 0 ? '#2a2a2a' : '#252525';
        let resultColor, resultText, decision;
        
        if (result === 'found') {
            resultColor = '#00FF00';
            resultText = `✅ ${targetVal} == ${midValue}`;
            decision = '✓ FOUND! ✓';
        } else if (result === 'greater') {
            resultColor = '#FF8C00';
            resultText = `📈 ${targetVal} > ${midValue}`;
            decision = '➡️ Search RIGHT HALF';
        } else {
            resultColor = '#87CEEB';
            resultText = `📉 ${targetVal} < ${midValue}`;
            decision = '⬅️ Search LEFT HALF';
        }
        
        stepsContainer.innerHTML += `
            <div style="display: grid; grid-template-columns: 100px 100px 100px 100px 120px 180px 1fr; gap: 10px; padding: 12px 10px; background: ${rowColor}; border-radius: 6px; margin-bottom: 8px; font-size: 0.9rem; border-left: 4px solid ${resultColor}; transition: all 0.3s ease;">
                <div><strong style="color: #FFD700; font-size: 1.1rem;">#${comparisonNum}</strong></div>
                <div><span style="color: #87CEEB; font-weight: bold; font-size: 1.05rem;">${leftIdx}</span></div>
                <div><span style="color: #87CEEB; font-weight: bold; font-size: 1.05rem;">${rightIdx}</span></div>
                <div><span style="color: #FF8C00; font-weight: bold; font-size: 1.05rem;">${midIdx}</span></div>
                <div><strong style="font-size: 1.05rem;">${midValue}</strong></div>
                <div><span style="color: ${resultColor}; font-weight: bold;">${resultText}</span></div>
                <div><strong style="color: ${resultColor};">${decision}</strong></div>
            </div>
        `;
        
        // Auto-scroll
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }
    
    // Display comparison summary at the end
    function displayComparisonSummary() {
        if (allComparisons.length === 0) return;
        
        let summaryHTML = `
            <div style="background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); padding: 15px; border-radius: 8px; margin-top: 20px;">
                <h6 style="color: white; text-align: center;">📊 Complete Binary Search Comparison Summary</h6>
                <div style="overflow-x: auto;">
                    <table style="width: 100%; margin-top: 10px; border-collapse: collapse;">
                        <thead>
                            <tr style="background: #00000066; color: #FFD700;">
                                <th style="padding: 10px; border: 1px solid #555;">Comparison #</th>
                                <th style="padding: 10px; border: 1px solid #555;">LOW Index</th>
                                <th style="padding: 10px; border: 1px solid #555;">HIGH Index</th>
                                <th style="padding: 10px; border: 1px solid #555;">MID Index</th>
                                <th style="padding: 10px; border: 1px solid #555;">MID Value</th>
                                <th style="padding: 10px; border: 1px solid #555;">Target vs MID</th>
                                <th style="padding: 10px; border: 1px solid #555;">Result</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        allComparisons.forEach(cmp => {
            const resultColor = cmp.result === 'found' ? '#00FF00' : (cmp.result === 'greater' ? '#FF8C00' : '#87CEEB');
            const resultText = cmp.result === 'found' ? '✅ FOUND' : (cmp.result === 'greater' ? '📈 Target > MID' : '📉 Target < MID');
            
            summaryHTML += `
                <tr style="border-bottom: 1px solid #555; background: ${cmp.comparisonNum % 2 === 0 ? '#2a2a2a' : '#252525'}">
                    <td style="padding: 8px; border: 1px solid #555; text-align: center;"><strong style="color: #FFD700;">${cmp.comparisonNum}</strong></td>
                    <td style="padding: 8px; border: 1px solid #555; text-align: center; color: #87CEEB;">${cmp.left}</td>
                    <td style="padding: 8px; border: 1px solid #555; text-align: center; color: #87CEEB;">${cmp.right}</td>
                    <td style="padding: 8px; border: 1px solid #555; text-align: center; color: #FF8C00;">${cmp.mid}</td>
                    <td style="padding: 8px; border: 1px solid #555; text-align: center;"><strong>${cmp.midValue}</strong></td>
                    <td style="padding: 8px; border: 1px solid #555; text-align: center; color: ${resultColor};">${cmp.target} vs ${cmp.midValue}</td>
                    <td style="padding: 8px; border: 1px solid #555; text-align: center; color: ${resultColor}; font-weight: bold;">${resultText}</td>
                </tr>
            `;
        });
        
        summaryHTML += `
                        </tbody>
                    </table>
                </div>
                <div class="text-center mt-3" style="color: #FFD700;">
                    <strong>📈 Total Comparisons: ${allComparisons.length}</strong>
                    &nbsp;&nbsp;|&nbsp;&nbsp;
                    <strong>⚡ Time Complexity: O(log n)</strong>
                    &nbsp;&nbsp;|&nbsp;&nbsp;
                    <strong>🎯 Target: ${target}</strong>
                </div>
            </div>
        `;
        
        stepsContainer.innerHTML += summaryHTML;
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }
    
    // Main search function with animation
    function searchStep(l, r) {
        if (l > r) {
            // Element not found
            stepsContainer.innerHTML += `
                <div style="background: #dc354522; padding: 15px; border-radius: 8px; margin-top: 15px; border-left: 4px solid #dc3545;">
                    <strong style="color: #dc3545;">❌ SEARCH COMPLETE - NOT FOUND ❌</strong><br>
                    <small>📊 Total comparisons made: ${comparisons}</small><br>
                    <small>📈 Maximum possible comparisons: ${Math.ceil(Math.log2(arr.length))}</small><br>
                    <small>💡 Element "${target}" does not exist in the array</small>
                </div>
            `;
            
            // Display summary table
            displayComparisonSummary();
            
            // Update UI
            const searchStatusSpan = document.getElementById('searchStatus');
            if (searchStatusSpan) {
                searchStatusSpan.innerHTML = '<span style="color: #FF6B6B;">❌ Not Found ❌</span>';
            }
            
            document.getElementById('binarySearchExplanationContainer').innerHTML += `
                <div class="alert alert-danger mt-3">
                    <strong>✗ Not Found:</strong> "${target}" does not exist in the array<br>
                    <strong>📊 Total Comparisons:</strong> ${comparisons}<br>
                    <strong>📈 Maximum Possible Comparisons:</strong> ${Math.ceil(Math.log2(arr.length))}
                </div>
            `;
            
            if (statsCard) statsCard.style.display = 'block';
            if (resultsHeader) resultsHeader.style.display = 'block';
            comparisonsCount.textContent = comparisons;
            
            const searchResultsDiv = document.getElementById('searchResults');
            if (searchResultsDiv) {
                searchResultsDiv.innerHTML = `
                    <div class="alert alert-danger">
                        <strong>✗ Not Found:</strong> Element "${target}" not found in the array<br>
                        <strong>Total Comparisons Made:</strong> ${comparisons}<br>
                        <strong>Time Complexity:</strong> O(log n) - ${comparisons} comparisons
                    </div>
                `;
            }
            
            blinkAllElementsForBinarySearch('error', 2000);
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', resetAfterBinarySearch);
            
            _oplog.info(`Binary search for "${target}" - not found after ${comparisons} comparisons`);
            _notify.danger(`Element "${target}" not found after ${comparisons} comparisons`);
            
            return;
        }
        
        const mid = Math.floor((l + r) / 2);
        const currentValue = arr[mid];
        comparisons++;
        
        // Determine comparison result
        let comparisonResult = '';
        if (currentValue == searchValue) {
            comparisonResult = 'found';
        } else if (searchValue > currentValue) {
            comparisonResult = 'greater';
        } else {
            comparisonResult = 'less';
        }
        
        // Update UI with LOW, HIGH, MID values
        updateComparisonUI(comparisons, l, r, mid, currentValue, comparisonResult);
        
        // Add row to comparison log
        addComparisonRow(comparisons, l, r, mid, currentValue, searchValue, comparisonResult);
        
        // Update stats
        if (statsCard) statsCard.style.display = 'block';
        if (resultsHeader) resultsHeader.style.display = 'block';
        comparisonsCount.textContent = comparisons;
        
        // Update split halves visualization
        updateHalvesVisualization(l, r, mid);
        
        // Highlight elements
        const processElements = processContainer.querySelectorAll('.array-element');
        const originalElements = originalContainer.querySelectorAll('.array-element');
        
        processElements.forEach(el => {
            const valueDiv = el.querySelector('.element-value');
            valueDiv.classList.remove('binary-search-current', 'binary-search-checked', 'binary-search-found');
            valueDiv.style.backgroundColor = '';
            valueDiv.style.transform = '';
        });
        
        // Highlight search range
        for (let i = l; i <= r; i++) {
            if (processElements[i]) {
                const valueDiv = processElements[i].querySelector('.element-value');
                valueDiv.classList.add('binary-search-checked');
                valueDiv.style.backgroundColor = '#4a4a4a';
            }
        }
        
        // Highlight mid element
        if (processElements[mid]) {
            const currentValueDiv = processElements[mid].querySelector('.element-value');
            currentValueDiv.classList.remove('binary-search-checked');
            currentValueDiv.classList.add('binary-search-current');
            currentValueDiv.style.backgroundColor = '#FF8C00';
            currentValueDiv.style.transform = 'scale(1.15)';
            currentValueDiv.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                if (currentValueDiv) currentValueDiv.style.animation = '';
            }, 500);
        }
        
        if (originalElements[mid]) {
            const originalValueDiv = originalElements[mid].querySelector('.element-value');
            originalValueDiv.style.backgroundColor = '#FF8C00';
            originalValueDiv.style.transform = 'scale(1.15)';
        }
        
        // Update search results area
        const searchResultsDiv = document.getElementById('searchResults');
        if (searchResultsDiv) {
            const maxComparisons = Math.ceil(Math.log2(arr.length));
            searchResultsDiv.innerHTML = `
                <div class="alert alert-info">
                    <strong>🔍 Comparison #${comparisons}:</strong><br>
                    <strong>LOW = ${l}</strong> | <strong>HIGH = ${r}</strong> | <strong>MID = ${mid}</strong><br>
                    <strong>MID Value:</strong> "${currentValue}" | <strong>Target:</strong> "${searchValue}"<br>
                    <strong>Result:</strong> ${currentValue == searchValue ? '✅ EQUAL - Found!' : (searchValue > currentValue ? '📈 Target > MID - Search RIGHT HALF' : '📉 Target < MID - Search LEFT HALF')}<br>
                    <strong>Comparisons:</strong> ${comparisons} / ${maxComparisons} (max)
                </div>
            `;
        }
        
        setTimeout(() => {
            if (currentValue == searchValue) {
                // FOUND!
                stepsContainer.innerHTML += `
                    <div style="background: #28a74522; padding: 15px; border-radius: 8px; margin-top: 15px; border-left: 4px solid #28a745;">
                        <strong style="color: #28a745;">🎉 SEARCH SUCCESSFUL! 🎉</strong><br>
                        <strong>Element "${target}" found at index ${mid}</strong><br>
                        <small>✓ Total comparisons made: ${comparisons}</small><br>
                        <small>✓ Search efficiency: ${Math.round((1 - comparisons/Math.ceil(Math.log2(arr.length))) * 100)}% of max comparisons</small>
                    </div>
                `;
                
                // Display summary table
                displayComparisonSummary();
                
                const searchStatusSpan = document.getElementById('searchStatus');
                if (searchStatusSpan) {
                    searchStatusSpan.innerHTML = '<span style="color: #00FF00; font-size: 1.1rem; font-weight: bold;">✓ FOUND at index ' + mid + '! ✓</span>';
                }
                
                if (processElements[mid]) {
                    const valueDiv = processElements[mid].querySelector('.element-value');
                    valueDiv.classList.remove('binary-search-current', 'binary-search-checked');
                    valueDiv.classList.add('binary-search-found');
                    valueDiv.style.backgroundColor = '#28a745';
                    valueDiv.style.transform = 'scale(1.2)';
                    valueDiv.style.boxShadow = '0 0 20px #28a745';
                }
                if (originalElements[mid]) {
                    const originalValueDiv = originalElements[mid].querySelector('.element-value');
                    originalValueDiv.style.backgroundColor = '#28a745';
                    originalValueDiv.style.transform = 'scale(1.2)';
                    originalValueDiv.style.boxShadow = '0 0 20px #28a745';
                }
                
                if (searchResultsDiv) {
                    searchResultsDiv.innerHTML = `
                        <div class="alert alert-success">
                            <strong>✓ Found!</strong> Element "${target}" found at index ${mid}<br>
                            <strong>Total comparisons made:</strong> ${comparisons}<br>
                            <strong>Time complexity:</strong> O(log n) - logarithmic time<br>
                            <strong>Efficiency:</strong> ${Math.round((1 - comparisons/Math.ceil(Math.log2(arr.length))) * 100)}% of max comparisons used
                        </div>
                    `;
                }
                
                blinkFoundElementForBinarySearch(mid, 3000);
                _notify.success(`Element "${target}" found at index ${mid} after ${comparisons} comparisons`);
                _oplog.success(`Binary search found "${target}" at index ${mid} after ${comparisons} comparisons`);
                
                continueButton.style.display = 'block';
                continueButton.addEventListener('click', resetAfterBinarySearch);
                
            } else {
                // Continue search
                let newLeft = l, newRight = r;
                
                if (searchValue > currentValue) {
                    newLeft = mid + 1;
                    const secondHalfBox = document.querySelector('.half-box:last-child');
                    if (secondHalfBox) {
                        secondHalfBox.style.boxShadow = '0 0 25px rgba(255, 140, 0, 0.8)';
                        secondHalfBox.style.transform = 'scale(1.02)';
                        setTimeout(() => {
                            secondHalfBox.style.boxShadow = '';
                            secondHalfBox.style.transform = '';
                        }, 1500);
                    }
                } else {
                    newRight = mid - 1;
                    const firstHalfBox = document.querySelector('.half-box:first-child');
                    if (firstHalfBox) {
                        firstHalfBox.style.boxShadow = '0 0 25px rgba(135, 206, 235, 0.8)';
                        firstHalfBox.style.transform = 'scale(1.02)';
                        setTimeout(() => {
                            firstHalfBox.style.boxShadow = '';
                            firstHalfBox.style.transform = '';
                        }, 1500);
                    }
                }
                
                if (processElements[mid]) {
                    const valueDiv = processElements[mid].querySelector('.element-value');
                    valueDiv.classList.remove('binary-search-current');
                    valueDiv.classList.add('binary-search-checked');
                }
                
                setTimeout(() => {
                    searchStep(newLeft, newRight);
                }, 1500);
            }
        }, 1000);
    }
    
    // Start the search
    searchStep(0, arr.length - 1);
}

// NEW: Blink found element for binary search
function blinkFoundElementForBinarySearch(index, duration) {
    const processContainer = document.getElementById('processBinaryArray');
    const originalContainer = document.getElementById('originalBinaryArray');
    
    if (!processContainer || !originalContainer) return;
    
    const processElements = processContainer.querySelectorAll('.array-element');
    const originalElements = originalContainer.querySelectorAll('.array-element');
    
    if (!processElements[index] || !originalElements[index]) return;
    
    const processValueDiv = processElements[index].querySelector('.element-value');
    const originalValueDiv = originalElements[index].querySelector('.element-value');
    
    let blinkCount = 0;
    const maxBlinks = 8;
    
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

// NEW: Blink all elements for binary search (not found)
function blinkAllElementsForBinarySearch(type, duration) {
    const processContainer = document.getElementById('processBinaryArray');
    const originalContainer = document.getElementById('originalBinaryArray');
    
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

// NEW: Reset after Binary Search
function resetAfterBinarySearch() {
    // Clear countdown interval
    if (window.binarySearchCountdownInterval) {
        clearInterval(window.binarySearchCountdownInterval);
    }
    
    // Reset to original array
    if (window.binarySearchOriginalArray && window.binarySearchOriginalArray.length > 0) {
        myArray = [...window.binarySearchOriginalArray];
        window.binarySearchOriginalArray = [];
    } else if (window.originalBinaryArray && window.originalBinaryArray.length > 0) {
        myArray = [...window.originalBinaryArray];
        window.originalBinaryArray = [];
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
    isBinarySearchRunning = false;
    binarySearchBtn.disabled = false;
    binarySearchElement.value = '';
    
    // Remove any remaining visualization containers
    const visContainer = document.getElementById('binarySearchHalfContainer');
    if (visContainer) {
        visContainer.remove();
    }
    
    _oplog.info('Binary search completed - returned to original array');
    _notify.success('Returned to original array after binary search');
}

// Add CSS animation for pulse effect
const BinaryStyle = document.createElement('style');
BinaryStyle.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.15); opacity: 0.8; }
        100% { transform: scale(1); opacity: 1; }
    }
    
    .comparison-details-panel {
        animation: slideIn 0.5s ease;
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .binary-search-current {
        transition: all 0.3s ease;
    }
    
    .binary-search-checked {
        opacity: 0.7;
    }
    
    .half-box {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(BinaryStyle);
// NEW: Check Element Existence Handler
