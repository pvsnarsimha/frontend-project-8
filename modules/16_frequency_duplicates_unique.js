// ============================================================
// MODULE: FREQUENCY / DUPLICATES / UNIQUE
// CountElementFrequency, FindDuplicates, FirstNonRepeating, FindUniqueElements
// Lines in JS block: 13083–14297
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


function handleCountElementFrequency() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }

    if (isFrequencyCountRunning) {
        _notify.warning('Frequency count is already in progress');
        return;
    }

    isFrequencyCountRunning = true;
    originalArrayForFrequency = [...myArray];

    // Show frequency count visualization
    showFrequencyCountVisualization();
}

// NEW: Show Frequency Count Visualization
function showFrequencyCountVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Element Frequency Analysis</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalFrequencyArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-chart-bar"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Frequency Analysis Results</div>
            <div id="frequencyResultsContainer" class="mt-3" style="width: 100%;"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Frequency Analysis:</strong> Counting occurrences of each element in the array</p>
            <p class="mb-0" id="frequencyExplanation">Starting frequency analysis...</p>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterFrequency" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;

    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);

    renderArrayInContainer(originalArrayForFrequency, 'originalFrequencyArray');
    performFrequencyAnalysis();
}

// NEW: Perform Frequency Analysis with Animation
function performFrequencyAnalysis() {
    const originalContainer = document.getElementById('originalFrequencyArray');
    const resultsContainer = document.getElementById('frequencyResultsContainer');
    const explanation = document.getElementById('frequencyExplanation');
    const continueButton = document.getElementById('continueAfterFrequency');

    const frequencyMap = new Map();
    let currentIndex = 0;
    let totalElements = originalArrayForFrequency.length;
    let uniqueElements = 0;

    function processNextElement() {
        if (currentIndex >= totalElements) {
            // Analysis completed
            displayFrequencyResults(frequencyMap);
            explanation.innerHTML = `<strong>Frequency Analysis Completed!</strong> Found ${uniqueElements} unique elements out of ${totalElements} total elements.`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterFrequency();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterFrequency);
            
            return;
        }

        const currentElement = originalArrayForFrequency[currentIndex];
        explanation.innerHTML = `Processing element [${currentIndex}]: "${currentElement}"`;

        // Highlight current element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElementDiv = originalElements[currentIndex].querySelector('.element-value');
        currentElementDiv.classList.add('frequency-highlight');

        setTimeout(() => {
            // Update frequency count
            if (frequencyMap.has(currentElement)) {
                frequencyMap.set(currentElement, frequencyMap.get(currentElement) + 1);
                explanation.innerHTML = `Element "${currentElement}" count increased to ${frequencyMap.get(currentElement)}`;
            } else {
                frequencyMap.set(currentElement, 1);
                uniqueElements++;
                explanation.innerHTML = `New element found: "${currentElement}" (first occurrence)`;
            }

            // Remove highlight and move to next
            currentElementDiv.classList.remove('frequency-highlight');
            currentIndex++;
            
            // Update progress display
            if (currentIndex % 3 === 0 || currentIndex === totalElements) {
                displayIntermediateResults(frequencyMap, currentIndex, totalElements);
            }
            
            processNextElement();
        }, 800);
    }

    // Start processing
    processNextElement();
}

// NEW: Display Intermediate Results
function displayIntermediateResults(frequencyMap, currentIndex, totalElements) {
    const resultsContainer = document.getElementById('frequencyResultsContainer');
    const progress = Math.floor((currentIndex / totalElements) * 100);
    
    resultsContainer.innerHTML = `
        <div class="stats-highlight">
            Progress: ${progress}% (${currentIndex}/${totalElements} elements processed)
        </div>
        <div class="table-container">
            <table class="frequency-table table-animation">
                <thead>
                    <tr>
                        <th>Element</th>
                        <th>Frequency</th>
                        <th>Percentage</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${Array.from(frequencyMap.entries()).map(([element, count]) => `
                        <tr>
                            <td>${element}</td>
                            <td>${count}</td>
                            <td>${((count / currentIndex) * 100).toFixed(1)}%</td>
                            <td>
                                ${count > 1 ? 
                                    '<span class="text-warning">Duplicate</span>' : 
                                    '<span class="text-success">Unique</span>'
                                }
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// NEW: Display Final Frequency Results
function displayFrequencyResults(frequencyMap) {
    const resultsContainer = document.getElementById('frequencyResultsContainer');
    const totalElements = originalArrayForFrequency.length;
    const uniqueElements = frequencyMap.size;
    const duplicateElements = Array.from(frequencyMap.values()).filter(count => count > 1).length;
    
    // Sort by frequency (descending)
    const sortedFrequencies = Array.from(frequencyMap.entries())
        .sort((a, b) => b[1] - a[1]);
    
    const mostFrequent = sortedFrequencies[0];
    const leastFrequent = sortedFrequencies[sortedFrequencies.length - 1];
    
    resultsContainer.innerHTML = `
        <div class="row text-center mb-3">
            <div class="col-md-3">
                <div class="stats-card">
                    <div>Total Elements</div>
                    <div class="stats-value">${totalElements}</div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="stats-card">
                    <div>Unique Elements</div>
                    <div class="stats-value">${uniqueElements}</div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="stats-card">
                    <div>Duplicate Elements</div>
                    <div class="stats-value">${duplicateElements}</div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="stats-card">
                    <div>Most Frequent</div>
                    <div class="stats-value">${mostFrequent[0]} (${mostFrequent[1]})</div>
                </div>
            </div>
        </div>
        
        <div class="table-container">
            <table class="frequency-table table-animation">
                <thead>
                    <tr>
                        <th>Element</th>
                        <th>Frequency</th>
                        <th>Percentage</th>
                        <th>Status</th>
                        <th>Bar Chart</th>
                    </tr>
                </thead>
                <tbody>
                    ${sortedFrequencies.map(([element, count]) => {
                        const percentage = ((count / totalElements) * 100).toFixed(1);
                        const barWidth = (count / mostFrequent[1]) * 100;
                        const rowClass = count > 1 ? 'frequency-duplicate' : 'frequency-unique';
                        const statusText = count > 1 ? 
                            `<span class="text-warning"><i class="fas fa-clone me-1"></i>Duplicate (${count}x)</span>` : 
                            `<span class="text-success"><i class="fas fa-star me-1"></i>Unique</span>`;
                        
                        return `
                            <tr class="${rowClass}">
                                <td><strong>${element}</strong></td>
                                <td>${count}</td>
                                <td>${percentage}%</td>
                                <td>${statusText}</td>
                                <td>
                                    <div style="background: rgba(255,255,255,0.2); border-radius: 5px; height: 20px; width: 100%;">
                                        <div style="background: var(${count > 1 ? '--warning-color' : '--success-color'}); 
                                                    height: 100%; width: ${barWidth}%; border-radius: 5px; 
                                                    transition: width 1s ease;"></div>
                                    </div>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
        
        <div class="stats-highlight mt-3">
            <i class="fas fa-chart-pie me-2"></i>
            Analysis Summary: ${duplicateElements} duplicate element(s) found. 
            Most frequent: "${mostFrequent[0]}" (${mostFrequent[1]} occurrences)
        </div>
    `;
    
    // Animate the bar charts
    setTimeout(() => {
        const bars = resultsContainer.querySelectorAll('td div div');
        bars.forEach(bar => {
            bar.style.width = bar.style.width;
        });
    }, 100);
}

// NEW: Return to Original after Frequency Analysis
function returnToOriginalAfterFrequency() {
    // Reset to original array
    myArray = [...originalArrayForFrequency];
    originalArrayForFrequency = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isFrequencyCountRunning = false;
    
    _oplog.info('Frequency analysis completed - returned to original array');
    _notify.success('Returned to original array after frequency analysis');
}

// NEW: Find Duplicate Elements Handler
function handleFindDuplicates() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }

    if (isFindDuplicatesRunning) {
        _notify.warning('Duplicate search is already in progress');
        return;
    }

    isFindDuplicatesRunning = true;
    originalArrayForDuplicates = [...myArray];

    // Show duplicate elements visualization
    showDuplicatesVisualization();
}

// NEW: Show Duplicates Visualization
function showDuplicatesVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Duplicate Elements Detection</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalDuplicatesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-clone"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Duplicate Analysis Results</div>
            <div id="duplicatesResultsContainer" class="mt-3" style="width: 100%;"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Duplicate Detection:</strong> Finding and highlighting all duplicate elements</p>
            <p class="mb-0" id="duplicatesExplanation">Starting duplicate detection...</p>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterDuplicates" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;

    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);

    renderArrayInContainer(originalArrayForDuplicates, 'originalDuplicatesArray');
    performDuplicatesDetection();
}

// NEW: Perform Duplicates Detection with Animation
function performDuplicatesDetection() {
    const originalContainer = document.getElementById('originalDuplicatesArray');
    const resultsContainer = document.getElementById('duplicatesResultsContainer');
    const explanation = document.getElementById('duplicatesExplanation');
    const continueButton = document.getElementById('continueAfterDuplicates');

    const elementPositions = new Map();
    const duplicates = new Map();
    let currentIndex = 0;
    let totalElements = originalArrayForDuplicates.length;

    function processNextElement() {
        if (currentIndex >= totalElements) {
            // Detection completed
            displayDuplicatesResults(duplicates, elementPositions);
            explanation.innerHTML = `<strong>Duplicate Detection Completed!</strong> Found ${duplicates.size} duplicate element(s).`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterDuplicates();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterDuplicates);
            
            return;
        }

        const currentElement = originalArrayForDuplicates[currentIndex];
        explanation.innerHTML = `Checking element [${currentIndex}]: "${currentElement}" for duplicates`;

        // Highlight current element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElementDiv = originalElements[currentIndex].querySelector('.element-value');
        currentElementDiv.classList.add('duplicate-highlight');

        setTimeout(() => {
            // Check for duplicates
            if (elementPositions.has(currentElement)) {
                // This is a duplicate
                const positions = elementPositions.get(currentElement);
                positions.push(currentIndex);
                
                if (!duplicates.has(currentElement)) {
                    duplicates.set(currentElement, [...positions]);
                } else {
                    duplicates.set(currentElement, positions);
                }
                
                explanation.innerHTML = `Duplicate found! "${currentElement}" at positions: ${positions.join(', ')}`;
                
                // Highlight all occurrences of this duplicate
                positions.forEach(pos => {
                    if (pos !== currentIndex) {
                        originalElements[pos].querySelector('.element-value').classList.add('duplicate-highlight');
                    }
                });
                
            } else {
                // First occurrence
                elementPositions.set(currentElement, [currentIndex]);
                explanation.innerHTML = `First occurrence of "${currentElement}"`;
            }

            // Remove current highlight and move to next
            setTimeout(() => {
                currentElementDiv.classList.remove('duplicate-highlight');
                currentIndex++;
                
                // Update progress
                if (currentIndex % 2 === 0 || currentIndex === totalElements) {
                    displayIntermediateDuplicates(duplicates, currentIndex, totalElements);
                }
                
                processNextElement();
            }, 500);
            
        }, 1000);
    }

    // Start processing
    processNextElement();
}

// NEW: Display Intermediate Duplicates Results
function displayIntermediateDuplicates(duplicates, currentIndex, totalElements) {
    const resultsContainer = document.getElementById('duplicatesResultsContainer');
    const progress = Math.floor((currentIndex / totalElements) * 100);
    
    resultsContainer.innerHTML = `
        <div class="stats-highlight">
            Progress: ${progress}% (${currentIndex}/${totalElements} elements checked)
        </div>
        <div class="table-container">
            <table class="frequency-table table-animation">
                <thead>
                    <tr>
                        <th>Duplicate Element</th>
                        <th>Occurrences</th>
                        <th>Positions</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${Array.from(duplicates.entries()).map(([element, positions]) => `
                        <tr class="frequency-duplicate">
                            <td><strong>${element}</strong></td>
                            <td>${positions.length}</td>
                            <td>[${positions.join(', ')}]</td>
                            <td><span class="text-warning">Duplicate Found</span></td>
                        </tr>
                    `).join('')}
                    ${duplicates.size === 0 ? `
                        <tr>
                            <td colspan="4" class="text-center text-muted">No duplicates found yet...</td>
                        </tr>
                    ` : ''}
                </tbody>
            </table>
        </div>
    `;
}

// NEW: Display Final Duplicates Results
function displayDuplicatesResults(duplicates, elementPositions) {
    const resultsContainer = document.getElementById('duplicatesResultsContainer');
    const totalElements = originalArrayForDuplicates.length;
    const uniqueElements = elementPositions.size;
    const totalDuplicates = Array.from(duplicates.values()).reduce((sum, positions) => sum + positions.length, 0);
    const duplicateElements = duplicates.size;
    
    // Sort by number of occurrences (descending)
    const sortedDuplicates = Array.from(duplicates.entries())
        .sort((a, b) => b[1].length - a[1].length);
    
    resultsContainer.innerHTML = `
        <div class="row text-center mb-3">
            <div class="col-md-3">
                <div class="stats-card">
                    <div>Total Elements</div>
                    <div class="stats-value">${totalElements}</div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="stats-card">
                    <div>Unique Elements</div>
                    <div class="stats-value">${uniqueElements}</div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="stats-card">
                    <div>Duplicate Elements</div>
                    <div class="stats-value">${duplicateElements}</div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="stats-card">
                    <div>Total Occurrences</div>
                    <div class="stats-value">${totalDuplicates}</div>
                </div>
            </div>
        </div>
        
        <div class="table-container">
            <table class="frequency-table table-animation">
                <thead>
                    <tr>
                        <th>Duplicate Element</th>
                        <th>Total Occurrences</th>
                        <th>Positions in Array</th>
                        <th>Duplicate Type</th>
                        <th>Visual Map</th>
                    </tr>
                </thead>
                <tbody>
                    ${sortedDuplicates.map(([element, positions]) => {
                        const occurrenceCount = positions.length;
                        const isMultiple = occurrenceCount > 2;
                        const typeText = isMultiple ? 'Multiple Duplicates' : 'Pair Duplicate';
                        const typeIcon = isMultiple ? 'fa-clone' : 'fa-copy';
                        
                        // Create visual representation
                        const visualMap = originalArrayForDuplicates.map((val, idx) => 
                            positions.includes(idx) ? 
                                `<span class="text-warning"><i class="fas fa-circle"></i></span>` : 
                                `<span class="text-muted"><i class="far fa-circle"></i></span>`
                        ).join(' ');
                        
                        return `
                            <tr class="frequency-duplicate">
                                <td><strong>${element}</strong></td>
                                <td>
                                    <span class="badge bg-warning">${occurrenceCount} occurrences</span>
                                </td>
                                <td>[${positions.join(', ')}]</td>
                                <td>
                                    <span class="text-warning">
                                        <i class="fas ${typeIcon} me-1"></i>${typeText}
                                    </span>
                                </td>
                                <td>
                                    <div style="font-size: 0.8rem; letter-spacing: 2px;">
                                        ${visualMap}
                                    </div>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                    ${duplicates.size === 0 ? `
                        <tr class="frequency-unique">
                            <td colspan="5" class="text-center">
                                <i class="fas fa-check-circle text-success me-2"></i>
                                No duplicate elements found! All elements are unique.
                            </td>
                        </tr>
                    ` : ''}
                </tbody>
            </table>
        </div>
        
        ${duplicates.size > 0 ? `
            <div class="stats-highlight mt-3">
                <i class="fas fa-exclamation-triangle me-2"></i>
                Duplicate Analysis: Found ${duplicateElements} duplicate element(s) with ${totalDuplicates} total occurrences.
                ${sortedDuplicates[0] ? `Most duplicated: "${sortedDuplicates[0][0]}" (${sortedDuplicates[0][1].length} times)` : ''}
            </div>
        ` : `
            <div class="stats-highlight mt-3 bg-success">
                <i class="fas fa-check-circle me-2"></i>
                Excellent! No duplicate elements found. All ${uniqueElements} elements are unique.
            </div>
        `}
    `;
}

// NEW: Return to Original after Duplicates Detection
function returnToOriginalAfterDuplicates() {
    // Reset to original array
    myArray = [...originalArrayForDuplicates];
    originalArrayForDuplicates = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isFindDuplicatesRunning = false;
    
    _oplog.info('Duplicate detection completed - returned to original array');
    _notify.success('Returned to original array after duplicate detection');
}
// NEW: First Non-Repeating Element Handler
function handleFirstNonRepeating() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isNonRepeatingRunning) {
        _notify.warning('Non-repeating element search is already in progress');
        return;
    }
    
    isNonRepeatingRunning = true;
    
    // Store original array
    originalArrayForUniqueness = [...myArray];
    
    // Perform first non-repeating element search
    performFirstNonRepeatingSearch();
}

// NEW: Find Unique Elements Handler
// NEW: Find All Unique Elements Handler
function handleFindUniqueElements() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isUniqueElementsRunning) {
        _notify.warning('Unique elements analysis is already in progress');
        return;
    }
    
    isUniqueElementsRunning = true;
    
    // Store original array
    originalArrayForUniqueness = [...myArray];
    
    // Show unique elements visualization with table
    showUniqueElementsVisualization();
}
// NEW: Show Unique Elements Visualization with Table
function showUniqueElementsVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find All Unique Elements</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalUniqueArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Unique Elements Analysis</div>
            <div class="transformed-array-container" id="transformedUniqueArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Unique Elements Algorithm:</strong> Finding all elements that appear exactly once in the array</p>
            <p class="mb-0" id="uniqueExplanation">Starting unique elements analysis...</p>
        </div>

        <!-- ADD THIS TABLE CONTAINER -->
        <div class="table-container mt-3" id="uniqueElementsTableContainer" style="display: none;">
            <h6 class="text-center mb-3">Unique Elements Analysis Table</h6>
            <table class="unique-elements-table table-animation">
                <thead>
                    <tr>
                        <th>Element</th>
                        <th>Frequency</th>
                        <th>Status</th>
                        <th>First Occurrence</th>
                    </tr>
                </thead>
                <tbody id="uniqueElementsTableBody">
                    <!-- Table rows will be inserted here dynamically -->
                </tbody>
            </table>
        </div>
        
        <div class="algorithm-steps mt-3" id="uniqueStepsContainer">
            <h6 class="text-center">Analysis Steps</h6>
            <div class="steps-container" id="uniqueSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Unique Elements</div>
            <div class="stats-value" id="uniqueCountValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterUnique" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForUniqueness, 'originalUniqueArray');
    renderArrayInContainer([...originalArrayForUniqueness], 'transformedUniqueArray');
    
    performUniqueElementsAnalysis();
}
// NEW: Perform Unique Elements Analysis with Table
function performUniqueElementsAnalysis() {
    const originalContainer = document.getElementById('originalUniqueArray');
    const transformedContainer = document.getElementById('transformedUniqueArray');
    const explanation = document.getElementById('uniqueExplanation');
    const stepsContainer = document.getElementById('uniqueSteps');
    const uniqueCountValue = document.getElementById('uniqueCountValue');
    const continueButton = document.getElementById('continueAfterUnique');
    const tableContainer = document.getElementById('uniqueElementsTableContainer');
    const tableBody = document.getElementById('uniqueElementsTableBody');
    
    const arr = [...originalArrayForUniqueness];
    let frequencyMap = new Map();
    let step = 0;
    
    // First pass: Count frequencies
    explanation.innerHTML = "Step 1: Counting frequency of each element...";
    
    function performAnalysisStep() {
        if (step === 0) {
            // Count frequencies
            arr.forEach(element => {
                frequencyMap.set(element, (frequencyMap.get(element) || 0) + 1);
            });
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Frequency counting completed
                </div>
            `;
            
            step++;
            setTimeout(performAnalysisStep, 1000);
            
        } else if (step === 1) {
            // Show the frequency table
            explanation.innerHTML = "Step 2: Displaying frequency analysis table...";
            
            // Populate the table
            tableBody.innerHTML = '';
            let uniqueCount = 0;
            
            frequencyMap.forEach((frequency, element) => {
                const row = document.createElement('tr');
                const status = frequency === 1 ? 'Unique' : 'Duplicate';
                const statusClass = frequency === 1 ? 'frequency-unique' : 'frequency-duplicate';
                
                // Find first occurrence index
                const firstIndex = arr.indexOf(element);
                
                row.innerHTML = `
                    <td>${element}</td>
                    <td>${frequency}</td>
                    <td class="${statusClass}">${status}</td>
                    <td>Index ${firstIndex}</td>
                `;
                tableBody.appendChild(row);
                
                if (frequency === 1) {
                    uniqueCount++;
                }
            });
            
            // Show the table
            tableContainer.style.display = 'block';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 2:</strong> Frequency analysis table displayed
                </div>
            `;
            
            uniqueCountValue.textContent = uniqueCount;
            step++;
            setTimeout(performAnalysisStep, 2000);
            
        } else if (step === 2) {
            // Highlight unique elements in the array
            explanation.innerHTML = "Step 3: Highlighting unique elements in the array...";
            
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            let highlightedCount = 0;
            
            arr.forEach((element, index) => {
                if (frequencyMap.get(element) === 1) {
                    setTimeout(() => {
                        transformedElements[index].querySelector('.element-value').classList.add('unique-element');
                        highlightedCount++;
                        
                        if (highlightedCount === Array.from(frequencyMap).filter(([_, freq]) => freq === 1).length) {
                            step++;
                            setTimeout(performAnalysisStep, 1000);
                        }
                    }, index * 300);
                }
            });
            
        } else {
            // Analysis completed
            explanation.innerHTML = `<strong>Analysis Completed!</strong> Found ${uniqueCountValue.textContent} unique elements.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Unique elements analysis completed. ${uniqueCountValue.textContent} unique elements found.
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 30 seconds
            setTimeout(() => {
                returnToOriginalAfterUniqueAnalysis();
            }, 30000);
            
            continueButton.addEventListener('click', returnToOriginalAfterUniqueAnalysis);
        }
    }
    
    // Start analysis
    performAnalysisStep();
}

// NEW: Perform First Non-Repeating Element Search with Animation
function performFirstNonRepeatingSearch() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find First Non-Repeating Element</h5>
        
        <div class="array-group">
            <div class="array-label">Array Analysis</div>
            <div class="original-array-container" id="nonRepeatingArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find the first element that appears only once in the array</p>
            <p class="mb-0" id="nonRepeatingExplanation">Starting analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="nonRepeatingStepsContainer">
            <h6 class="text-center">Analysis Steps</h6>
            <div class="steps-container" id="nonRepeatingSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>First Non-Repeating Element</div>
            <div class="stats-value" id="firstNonRepeatingResult">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Found at Index</div>
            <div class="stats-value" id="firstNonRepeatingIndex">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterNonRepeating" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForUniqueness, 'nonRepeatingArray');
    
    executeFirstNonRepeatingAlgorithm();
}

// NEW: Execute First Non-Repeating Algorithm
function executeFirstNonRepeatingAlgorithm() {
    const arrayContainer = document.getElementById('nonRepeatingArray');
    const explanation = document.getElementById('nonRepeatingExplanation');
    const stepsContainer = document.getElementById('nonRepeatingSteps');
    const resultElement = document.getElementById('firstNonRepeatingResult');
    const resultIndex = document.getElementById('firstNonRepeatingIndex');
    const continueButton = document.getElementById('continueAfterNonRepeating');
    
    const arr = [...originalArrayForUniqueness];
    const frequency = new Map();
    let currentIndex = 0;
    let step = 0;
    let foundElement = null;
    let foundIndex = -1;
    
    function executeStep() {
        if (currentIndex >= arr.length) {
            // Analysis completed - find first non-repeating
            explanation.innerHTML = 'Frequency analysis completed. Finding first non-repeating element...';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> Frequency analysis completed. Finding first element with count = 1
                </div>
            `;
            
            // Find first non-repeating element
            for (let i = 0; i < arr.length; i++) {
                if (frequency.get(arr[i]) === 1) {
                    foundElement = arr[i];
                    foundIndex = i;
                    break;
                }
            }
            
            setTimeout(() => {
                if (foundElement !== null) {
                    explanation.innerHTML = `<strong>Found!</strong> First non-repeating element: "${foundElement}" at index ${foundIndex}`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Result:</strong> First non-repeating element found: "${foundElement}" at index ${foundIndex}
                        </div>
                    `;
                    
                    // Highlight the found element
                    const elements = arrayContainer.querySelectorAll('.array-element');
                    elements[foundIndex].querySelector('.element-value').classList.add('non-repeating');
                    
                    resultElement.textContent = foundElement;
                    resultIndex.textContent = foundIndex;
                    
                } else {
                    explanation.innerHTML = '<strong>No non-repeating element found!</strong> All elements repeat.';
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Result:</strong> No non-repeating element found - all elements repeat at least once
                        </div>
                    `;
                    
                    resultElement.textContent = 'None';
                    resultIndex.textContent = '-1';
                }
                
                continueButton.style.display = 'block';
                
                // Auto-return after 5 seconds
                setTimeout(() => {
                    returnToOriginalAfterUniqueness();
                }, 5000);
                
                continueButton.addEventListener('click', returnToOriginalAfterUniqueness);
                
            }, 1500);
            
            return;
        }
        
        step++;
        const currentElement = arr[currentIndex];
        
        explanation.innerHTML = `Step ${step}: Analyzing element at index ${currentIndex}: "${currentElement}"`;
        
        // Highlight current element
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentValueDiv = elements[currentIndex].querySelector('.element-value');
        currentValueDiv.classList.add('checked-element');
        
        // Update frequency
        const currentCount = frequency.get(currentElement) || 0;
        frequency.set(currentElement, currentCount + 1);
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Element "${currentElement}" at index ${currentIndex} - Count: ${currentCount + 1}
            </div>
        `;
        
        // Check if this element repeats
        if (currentCount > 0) {
            // Mark as repeating
            setTimeout(() => {
                currentValueDiv.classList.remove('checked-element');
                currentValueDiv.classList.add('repeating');
                
                // Also mark previous occurrences
                for (let i = 0; i < currentIndex; i++) {
                    if (arr[i] === currentElement) {
                        elements[i].querySelector('.element-value').classList.add('repeating');
                    }
                }
                
                currentIndex++;
                executeStep();
            }, 1000);
        } else {
            setTimeout(() => {
                currentValueDiv.classList.remove('checked-element');
                currentIndex++;
                executeStep();
            }, 1000);
        }
    }
    
    // Start execution
    executeStep();
}

// NEW: Perform Unique Elements Search with Animation
function performUniqueElementsSearch() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find All Unique Elements</h5>
        
        <div class="array-group">
            <div class="array-label">Array Analysis</div>
            <div class="original-array-container" id="uniqueElementsArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find all elements that appear exactly once in the array</p>
            <p class="mb-0" id="uniqueElementsExplanation">Starting frequency analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="uniqueElementsStepsContainer">
            <h6 class="text-center">Analysis Steps</h6>
            <div class="steps-container" id="uniqueElementsSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Unique Elements Found</div>
            <div class="stats-value" id="uniqueElementsCount">0</div>
        </div>
        
        <div class="table-container mt-3" id="uniqueElementsTableContainer" style="display: none;">
            <h6 class="text-center">Unique Elements</h6>
            <table class="unique-elements-table">
                <thead>
                    <tr>
                        <th>Element</th>
                        <th>Index</th>
                        <th>Frequency</th>
                    </tr>
                </thead>
                <tbody id="uniqueElementsTableBody">
                </tbody>
            </table>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterUniqueElements" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForUniqueness, 'uniqueElementsArray');
    
    executeUniqueElementsAlgorithm();
}

// NEW: Execute Unique Elements Algorithm
function executeUniqueElementsAlgorithm() {
    const arrayContainer = document.getElementById('uniqueElementsArray');
    const explanation = document.getElementById('uniqueElementsExplanation');
    const stepsContainer = document.getElementById('uniqueElementsSteps');
    const countElement = document.getElementById('uniqueElementsCount');
    const tableContainer = document.getElementById('uniqueElementsTableContainer');
    const tableBody = document.getElementById('uniqueElementsTableBody');
    const continueButton = document.getElementById('continueAfterUniqueElements');
    
    const arr = [...originalArrayForUniqueness];
    const frequency = new Map();
    const elementIndices = new Map(); // Store first occurrence index for each element
    let currentIndex = 0;
    let step = 0;
    const uniqueElements = [];
    
    function executeStep() {
        if (currentIndex >= arr.length) {
            // Analysis completed - find unique elements
            explanation.innerHTML = 'Frequency analysis completed. Identifying unique elements...';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> Frequency analysis completed. Finding elements with count = 1
                </div>
            `;
            
            // Find all unique elements
            for (let i = 0; i < arr.length; i++) {
                if (frequency.get(arr[i]) === 1) {
                    uniqueElements.push({
                        element: arr[i],
                        index: i,
                        frequency: 1
                    });
                }
            }
            
            setTimeout(() => {
                explanation.innerHTML = `<strong>Analysis Complete!</strong> Found ${uniqueElements.length} unique element(s)`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Result:</strong> Found ${uniqueElements.length} unique element(s) in the array
                    </div>
                `;
                
                // Highlight all unique elements in the array
                const elements = arrayContainer.querySelectorAll('.array-element');
                uniqueElements.forEach(unique => {
                    elements[unique.index].querySelector('.element-value').classList.add('unique-element');
                });
                
                countElement.textContent = uniqueElements.length;
                
                // Display results in table
                if (uniqueElements.length > 0) {
                    tableBody.innerHTML = '';
                    uniqueElements.forEach(unique => {
                        const row = document.createElement('tr');
                        row.innerHTML = `
                            <td>${unique.element}</td>
                            <td>${unique.index}</td>
                            <td>${unique.frequency}</td>
                        `;
                        tableBody.appendChild(row);
                    });
                    tableContainer.style.display = 'block';
                }
                
                continueButton.style.display = 'block';
                
                // Auto-return after 5 seconds
                setTimeout(() => {
                    returnToOriginalAfterUniqueness();
                }, 5000);
                
                continueButton.addEventListener('click', returnToOriginalAfterUniqueness);
                
            }, 1500);
            
            return;
        }
        
        step++;
        const currentElement = arr[currentIndex];
        
        explanation.innerHTML = `Step ${step}: Analyzing element at index ${currentIndex}: "${currentElement}"`;
        
        // Highlight current element
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentValueDiv = elements[currentIndex].querySelector('.element-value');
        currentValueDiv.classList.add('checked-element');
        
        // Update frequency and store first occurrence index
        const currentCount = frequency.get(currentElement) || 0;
        frequency.set(currentElement, currentCount + 1);
        
        if (currentCount === 0) {
            elementIndices.set(currentElement, currentIndex);
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Element "${currentElement}" at index ${currentIndex} - Count: ${currentCount + 1}
            </div>
        `;
        
        // Check if this element repeats
        if (currentCount > 0) {
            // Mark as repeating
            setTimeout(() => {
                currentValueDiv.classList.remove('checked-element');
                currentValueDiv.classList.add('repeating');
                
                // Also mark previous occurrences
                for (let i = 0; i < currentIndex; i++) {
                    if (arr[i] === currentElement) {
                        elements[i].querySelector('.element-value').classList.add('repeating');
                    }
                }
                
                currentIndex++;
                executeStep();
            }, 1000);
        } else {
            setTimeout(() => {
                currentValueDiv.classList.remove('checked-element');
                currentIndex++;
                executeStep();
            }, 1000);
        }
    }
    
    // Start execution
    executeStep();
}

// NEW: Return to Original after Uniqueness Operations
function returnToOriginalAfterUniqueness() {
    // Reset to original array
    myArray = [...originalArrayForUniqueness];
    originalArrayForUniqueness = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset states
    isNonRepeatingRunning = false;
    isUniqueElementsRunning = false;
    
    _oplog.info('Uniqueness operation completed - returned to original array');
    _notify.success('Returned to original array after uniqueness analysis');
}
// NEW: Find Majority Element Handler
