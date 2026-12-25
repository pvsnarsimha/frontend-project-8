// ============================================================
// MODULE: MAX RECTANGLE / LRU / LFU / MEDIAN / CALENDAR
// MaxRectangle, LRUCache, LFUCache, FindMedianStream, SlidingWindowMedian, Calendar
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
// NEW: LRU Cache Handler
function handleLRUCache() {
    if (isLRUCacheRunning) {
        _notify.warning('LRU Cache simulation is already running');
        return;
    }
    
    // Store original array
    originalArrayForLRU = [...myArray];
    isLRUCacheRunning = true;
    
    // Show LRU Cache interface
    showLRUCacheInterface();
}

// NEW: Show LRU Cache Interface
function showLRUCacheInterface() {
    const lruContainer = document.createElement('div');
    lruContainer.className = 'lru-cache-container';
    lruContainer.innerHTML = `
        <div class="lru-cache-header">
            <h4 class="mb-0">LRU Cache Simulation</h4>
            <div class="lru-cache-stats">
                <div class="lru-stat-card">
                    <div class="lru-stat-label">Capacity</div>
                    <div class="lru-stat-value" id="lruCapacity">${lruCapacity}</div>
                </div>
                <div class="lru-stat-card">
                    <div class="lru-stat-label">Size</div>
                    <div class="lru-stat-value" id="lruSize">0</div>
                </div>
                <div class="lru-stat-card">
                    <div class="lru-stat-label">Hits</div>
                    <div class="lru-stat-value" id="lruHits">0</div>
                </div>
                <div class="lru-stat-card">
                    <div class="lru-stat-label">Misses</div>
                    <div class="lru-stat-value" id="lruMisses">0</div>
                </div>
            </div>
        </div>
        
        <div class="lru-cache-visualization">
            <div class="lru-cache-sections">
                <div class="lru-section">
                    <div class="lru-section-title">Cache Array (Order: LRU → MRU)</div>
                    <div class="lru-array-container" id="lruArrayContainer">
                        <div class="lru-cache-empty" id="lruArrayEmpty">
                            <i class="fas fa-layer-group"></i>
                            <p>Cache is empty</p>
                        </div>
                    </div>
                </div>
                
                <div class="lru-section">
                    <div class="lru-section-title">HashMap (Key → Index)</div>
                    <div class="lru-hashmap-container" id="lruHashMapContainer">
                        <div class="lru-cache-empty" id="lruHashMapEmpty">
                            <i class="fas fa-database"></i>
                            <p>HashMap is empty</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="lru-cache-operations">
                <div class="lru-capacity-selector">
                    <label>Set Capacity:</label>
                    <input type="number" class="lru-capacity-input" id="lruCapacityInput" 
                           value="${lruCapacity}" min="1" max="10">
                    <button class="lru-operation-btn" id="setCapacityBtn">
                        <i class="fas fa-check"></i> Set
                    </button>
                </div>
                
                <div class="lru-cache-operations">
                    <input type="text" class="lru-operation-input" id="lruKeyInput" 
                           placeholder="Enter key (e.g., A)">
                    <input type="text" class="lru-operation-input" id="lruValueInput" 
                           placeholder="Enter value (e.g., value_A)">
                    <button class="lru-operation-btn" id="lruPutBtn">
                        <i class="fas fa-plus-circle"></i> PUT
                    </button>
                    <button class="lru-operation-btn" id="lruGetBtn">
                        <i class="fas fa-search"></i> GET
                    </button>
                </div>
            </div>
            
            <div class="lru-log">
                <div class="lru-log-title">Operation Log</div>
                <div id="lruOperationLog">
                    <div class="lru-log-entry">
                        LRU Cache initialized with capacity ${lruCapacity}
                    </div>
                </div>
            </div>
            
            <div class="text-center mt-3">
                <button class="btn btn-outline-light" id="resetLRUBtn">
                    <i class="fas fa-undo me-2"></i>Reset LRU Cache
                </button>
                <button class="btn btn-outline-light ms-2" id="exitLRUBtn">
                    <i class="fas fa-times me-2"></i>Exit Simulation
                </button>
                <div class="text-muted mt-2">
                    <small>Press <kbd>Shift+R</kbd> to reset to original array</small>
                </div>
            </div>
        </div>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(lruContainer);
    
    // Initialize LRU Cache
    initializeLRUCache();
    
    // Add event listeners for LRU operations
    document.getElementById('setCapacityBtn').addEventListener('click', handleSetCapacity);
    document.getElementById('lruPutBtn').addEventListener('click', handleLRUPut);
    document.getElementById('lruGetBtn').addEventListener('click', handleLRUGet);
    document.getElementById('resetLRUBtn').addEventListener('click', handleResetLRU);
    document.getElementById('exitLRUBtn').addEventListener('click', handleExitLRU);
    
    // Add Enter key support
    document.getElementById('lruCapacityInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSetCapacity();
    });
    document.getElementById('lruKeyInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLRUPut();
    });
    document.getElementById('lruValueInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLRUPut();
    });
}

// NEW: LRU Cache Class
class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = []; // Array stores keys in order: [LRU, ..., MRU]
        this.map = new Map(); // HashMap: key -> {value, index}
        this.hits = 0;
        this.misses = 0;
        this.operations = 0;
    }
    
    // Update visualization
    updateVisualization() {
        this.renderArray();
        this.renderHashMap();
        this.updateStats();
    }
    
    // Render cache array
    renderArray() {
        const container = document.getElementById('lruArrayContainer');
        const emptyState = document.getElementById('lruArrayEmpty');
        
        if (this.cache.length === 0) {
            if (emptyState) emptyState.style.display = 'flex';
            return;
        }
        
        if (emptyState) emptyState.style.display = 'none';
        
        container.innerHTML = '';
        
        this.cache.forEach((key, index) => {
            const entry = this.map.get(key);
            const element = document.createElement('div');
            element.className = 'lru-array-element';
            element.innerHTML = `
                <div class="lru-array-value" data-key="${key}" id="array-${key}">
                    <div class="lru-array-key">${key}</div>
                    <div class="lru-array-data">${entry ? entry.value : 'N/A'}</div>
                </div>
                <div class="lru-array-index">Index: ${index}</div>
            `;
            container.appendChild(element);
        });
    }
    
    // Render hashmap
    renderHashMap() {
        const container = document.getElementById('lruHashMapContainer');
        const emptyState = document.getElementById('lruHashMapEmpty');
        
        if (this.map.size === 0) {
            if (emptyState) emptyState.style.display = 'flex';
            return;
        }
        
        if (emptyState) emptyState.style.display = 'none';
        
        container.innerHTML = '';
        
        this.map.forEach((entry, key) => {
            const element = document.createElement('div');
            element.className = 'lru-hashmap-entry';
            element.innerHTML = `
                <div class="lru-hashmap-key">${key}</div>
                <div class="lru-hashmap-value">${entry.value}</div>
                <div class="lru-hashmap-index">Index: ${entry.index}</div>
            `;
            container.appendChild(element);
        });
    }
    
    // Update statistics
    updateStats() {
        document.getElementById('lruCapacity').textContent = this.capacity;
        document.getElementById('lruSize').textContent = this.cache.length;
        document.getElementById('lruHits').textContent = this.hits;
        document.getElementById('lruMisses').textContent = this.misses;
    }
    
    // Add log entry
    addLog(message, type = 'info') {
        const logContainer = document.getElementById('lruOperationLog');
        const logEntry = document.createElement('div');
        logEntry.className = `lru-log-entry lru-log-${type}`;
        logEntry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
        
        logContainer.appendChild(logEntry);
        logContainer.scrollTop = logContainer.scrollHeight;
    }
    
    // Animate element access
    animateAccess(key, animationType) {
        const element = document.getElementById(`array-${key}`);
        if (element) {
            element.classList.add(animationType);
            setTimeout(() => {
                element.classList.remove(animationType);
            }, 1000);
        }
    }
    
    // PUT operation
    put(key, value) {
        this.operations++;
        
        if (this.map.has(key)) {
            // Key exists - update value and move to MRU position
            const entry = this.map.get(key);
            entry.value = value;
            
            // Remove from current position
            const index = entry.index;
            this.cache.splice(index, 1);
            
            // Add to end (MRU position)
            this.cache.push(key);
            
            // Update indices
            this.updateIndices();
            
            this.addLog(`Updated key "${key}" with value "${value}" (moved to MRU)`, 'success');
            this.animateAccess(key, 'lru-access-animation');
        } else {
            // New key
            if (this.cache.length >= this.capacity) {
                // Evict LRU
                const lruKey = this.cache[0];
                this.cache.shift();
                this.map.delete(lruKey);
                
                this.addLog(`Evicted LRU key "${lruKey}" (capacity reached)`, 'warning');
                
                // Animate eviction
                const evictedElement = document.getElementById(`array-${lruKey}`);
                if (evictedElement) {
                    evictedElement.classList.add('lru-evict-animation');
                    setTimeout(() => {
                        if (evictedElement.parentNode) {
                            evictedElement.parentNode.remove();
                        }
                    }, 1000);
                }
            }
            
            // Add new key at MRU position
            this.cache.push(key);
            this.map.set(key, { value, index: this.cache.length - 1 });
            
            this.addLog(`Inserted key "${key}" with value "${value}"`, 'success');
            this.animateAccess(key, 'lru-insert-animation');
        }
        
        this.updateVisualization();
    }
    
    // GET operation
    // Update the GET operation in LRU Cache class
get(key) {
    this.operations++;
    
    if (!this.map.has(key)) {
        this.misses++;
        this.addLog(`GET "${key}" - MISS (key not found)`, 'danger');
        this.updateVisualization();
        return null;
    }
    
    this.hits++;
    
    // Move to MRU position
    const entry = this.map.get(key);
    const value = entry.value;
    
    // Remove from current position
    const index = entry.index;
    this.cache.splice(index, 1);
    
    // Add to end (MRU position)
    this.cache.push(key);
    
    // Update indices
    this.updateIndices();
    
    this.addLog(`GET "${key}" - HIT (value: "${value}")`, 'success');
    this.updateVisualization();
    
    return value;
}
    
    // Update indices after array modification
    updateIndices() {
        this.cache.forEach((key, index) => {
            if (this.map.has(key)) {
                this.map.get(key).index = index;
            }
        });
    }
}

// NEW: Initialize LRU Cache
function initializeLRUCache() {
    lruCache = new LRUCache(lruCapacity);
    lruCache.updateVisualization();
}

// NEW: Handle Set Capacity
function handleSetCapacity() {
    const capacityInput = document.getElementById('lruCapacityInput');
    const newCapacity = parseInt(capacityInput.value);
    
    if (isNaN(newCapacity) || newCapacity < 1 || newCapacity > 10) {
        _notify.danger('Please enter a valid capacity between 1 and 10');
        return;
    }
    
    lruCapacity = newCapacity;
    lruCache.capacity = newCapacity;
    
    // If cache size exceeds new capacity, evict LRU elements
    while (lruCache.cache.length > lruCache.capacity) {
        const lruKey = lruCache.cache[0];
        lruCache.cache.shift();
        lruCache.map.delete(lruKey);
        lruCache.addLog(`Evicted "${lruKey}" due to capacity reduction`, 'warning');
    }
    
    lruCache.updateIndices();
    lruCache.updateVisualization();
    lruCache.addLog(`Capacity changed to ${newCapacity}`, 'info');
    
    _notify.success(`LRU Cache capacity set to ${newCapacity}`);
}

// NEW: Handle LRU Put
// NEW: Handle LRU Put with better feedback
function handleLRUPut() {
    const keyInput = document.getElementById('lruKeyInput');
    const valueInput = document.getElementById('lruValueInput');
    
    const key = keyInput.value.trim().toUpperCase();
    const value = valueInput.value.trim();
    
    if (key === '' || value === '') {
        _notify.warning('Please enter both key and value');
        return;
    }
    
    lruCache.put(key, value);
    
    // Show operation feedback
    const operationsContainer = document.querySelector('.lru-cache-operations');
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = 'get-feedback get-feedback-success';
    feedbackDiv.style.cssText = `
        width: 100%;
        margin: 10px 0;
        padding: 15px;
        border-radius: 10px;
        font-size: 1.1rem;
        text-align: center;
        animation: fadeIn 0.5s ease;
        background: linear-gradient(135deg, var(--info-color), #3498db);
    `;
    feedbackDiv.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; gap: 10px;">
            <i class="fas fa-plus-circle" style="font-size: 1.5rem;"></i>
            <div>
                <strong style="font-size: 1.2rem;">✓ INSERTED</strong><br>
                <span>Key: <code style="background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 4px;">${key}</code></span>
                <span> = Value: <code style="background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 4px;">${value}</code></span>
            </div>
        </div>
    `;
    
    // Remove any existing feedback
    const existingFeedback = operationsContainer.querySelector('.get-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    operationsContainer.appendChild(feedbackDiv);
    
    // Auto-remove feedback after 3 seconds
    setTimeout(() => {
        if (feedbackDiv.parentNode) {
            feedbackDiv.style.opacity = '0';
            feedbackDiv.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                if (feedbackDiv.parentNode) {
                    feedbackDiv.remove();
                }
            }, 500);
        }
    }, 3000);
    
    // Clear inputs
    keyInput.value = '';
    valueInput.value = '';
    keyInput.focus();
    
    // Also show main notification
    _notify.success(`PUT "${key}" = "${value}" completed`);
}

// NEW: Handle LRU Get
// NEW: Handle LRU Get with enhanced feedback
function handleLRUGet() {
    const keyInput = document.getElementById('lruKeyInput');
    const key = keyInput.value.trim().toUpperCase();
    
    if (key === '') {
        _notify.warning('Please enter a key to get');
        return;
    }
    
    const value = lruCache.get(key);
    
    // Get the operations container to show feedback
    const operationsContainer = document.querySelector('.lru-cache-operations');
    
    // Create a prominent feedback message
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = `get-feedback ${value !== null ? 'get-feedback-success' : 'get-feedback-error'}`;
    feedbackDiv.style.cssText = `
        width: 100%;
        margin: 10px 0;
        padding: 15px;
        border-radius: 10px;
        font-size: 1.1rem;
        text-align: center;
        animation: fadeIn 0.5s ease;
    `;
    
    if (value !== null) {
        feedbackDiv.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; gap: 10px;">
                <i class="fas fa-check-circle" style="font-size: 1.5rem;"></i>
                <div>
                    <strong style="font-size: 1.2rem;">✓ FOUND</strong><br>
                    <span>Key: <code style="background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 4px;">${key}</code></span>
                    <span> → Value: <code style="background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 4px;">${value}</code></span>
                </div>
            </div>
        `;
    } else {
        feedbackDiv.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; gap: 10px;">
                <i class="fas fa-times-circle" style="font-size: 1.5rem;"></i>
                <div>
                    <strong style="font-size: 1.2rem;">✗ NOT FOUND</strong><br>
                    <span>Key: <code style="background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 4px;">${key}</code> is not in cache</span>
                </div>
            </div>
        `;
    }
    
    // Remove any existing feedback
    const existingFeedback = operationsContainer.querySelector('.get-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    operationsContainer.appendChild(feedbackDiv);
    
    // Auto-remove feedback after 4 seconds
    setTimeout(() => {
        if (feedbackDiv.parentNode) {
            feedbackDiv.style.opacity = '0';
            feedbackDiv.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                if (feedbackDiv.parentNode) {
                    feedbackDiv.remove();
                }
            }, 500);
        }
    }, 4000);
    
    if (value === null) {
        // Value not found - keep key in input for retry with selection
        keyInput.focus();
        keyInput.select();
        
        // Also show main notification
        _notify.danger(`GET "${key}" - MISS (key not found)`);
    } else {
        // Value found - clear input
        keyInput.value = '';
        keyInput.focus();
        
        // Also show main notification
        _notify.success(`GET "${key}" = "${value}" (HIT)`);
        
        // Trigger enhanced hit animation
        triggerEnhancedHitAnimation(key, value);
    }
}
// NEW: Enhanced hit animation
function triggerEnhancedHitAnimation(key, value) {
    // Animate array element
    const arrayElement = document.getElementById(`array-${key}`);
    if (arrayElement) {
        // Add hit animation class
        arrayElement.classList.add('lru-hit-animation');
        
        // Temporarily increase size and add glow
        arrayElement.style.transition = 'all 0.3s ease';
        
        // After animation completes, remove class
        setTimeout(() => {
            arrayElement.classList.remove('lru-hit-animation');
            arrayElement.style.transition = '';
        }, 1800);
    }
    
    // Also highlight hashmap entry
    highlightHashMapEntry(key);
}

// NEW: Highlight hashmap entry
function highlightHashMapEntry(key) {
    // Find all hashmap entries
    const hashmapEntries = document.querySelectorAll('.lru-hashmap-entry');
    hashmapEntries.forEach(entry => {
        const keyElement = entry.querySelector('.lru-hashmap-key');
        if (keyElement && keyElement.textContent.trim() === key) {
            // Add highlight effect
            entry.style.backgroundColor = 'var(--success-color)';
            entry.style.boxShadow = '0 0 20px var(--success-color)';
            entry.style.transform = 'scale(1.05)';
            entry.style.transition = 'all 0.3s ease';
            
            // Remove highlight after 1.5 seconds
            setTimeout(() => {
                entry.style.backgroundColor = '';
                entry.style.boxShadow = '';
                entry.style.transform = '';
                entry.style.transition = '';
            }, 1500);
        }
    });
}
// NEW: Handle Reset LRU
function handleResetLRU() {
    initializeLRUCache();
    lruCache.addLog('LRU Cache reset to initial state', 'info');
    _notify.success('LRU Cache reset successfully');
}

// NEW: Handle Exit LRU
function handleExitLRU() {
    resetAfterLRUCache();
}

// NEW: Reset after LRU Cache
function resetAfterLRUCache() {
    // Reset to original array
    myArray = [...originalArrayForLRU];
    originalArrayForLRU = [];
    
    // Remove LRU visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isLRUCacheRunning = false;
    lruCache = null;
    
    // Show notification
    _notify.success('Returned to original array from LRU Cache simulation');
    _oplog.info('LRU Cache simulation completed');
}
// NEW: LFU Cache Class (updated to handle both string and number keys)
// NEW: LFU Cache Class (Updated)
class LFUCacheVisualizer {
    constructor(capacity = 3) {
        this.capacity = capacity;
        this.cache = new Map(); // key -> {value, frequency}
        this.freqMap = new Map(); // frequency -> Set of keys
        this.minFreq = 0;
        this.history = [];
        this.operations = 0;
    }
    
    logOperation(message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        this.history.push({
            message: `${timestamp}: ${message}`,
            type: type,
            operation: this.operations++
        });
        return this.history[this.history.length - 1];
    }
    
    get(key) {
        const log = this._oplog.info(`GET(${key})`, 'get');
        
        if (!this.cache.has(key)) {
            log.message += ' → KEY NOT FOUND';
            return null;
        }
        
        const node = this.cache.get(key);
        const oldFreq = node.frequency;
        
        // Remove from old frequency bucket
        const oldBucket = this.freqMap.get(oldFreq);
        oldBucket.delete(key);
        if (oldBucket.size === 0) {
            this.freqMap.delete(oldFreq);
            if (this.minFreq === oldFreq) {
                this.minFreq = oldFreq + 1;
            }
        }
        
        // Update frequency
        node.frequency++;
        this.cache.set(key, node);
        
        // Add to new frequency bucket
        const newFreq = node.frequency;
        if (!this.freqMap.has(newFreq)) {
            this.freqMap.set(newFreq, new Set());
        }
        this.freqMap.get(newFreq).add(key);
        
        log.message += ` → FOUND value=${node.value}, frequency=${oldFreq}→${newFreq}`;
        return node.value;
    }
    
    put(key, value) {
        const log = this._oplog.log(`PUT(${key}, ${value})`, 'put');
        
        if (this.capacity === 0) {
            log.message += ' → CACHE CAPACITY IS 0';
            return;
        }
        
        if (this.cache.has(key)) {
            // Update existing key
            const node = this.cache.get(key);
            const oldFreq = node.frequency;
            
            // Remove from old frequency bucket
            const oldBucket = this.freqMap.get(oldFreq);
            oldBucket.delete(key);
            if (oldBucket.size === 0) {
                this.freqMap.delete(oldFreq);
                if (this.minFreq === oldFreq) {
                    this.minFreq = oldFreq + 1;
                }
            }
            
            // Update value and frequency
            node.value = value;
            node.frequency++;
            
            // Add to new frequency bucket
            const newFreq = node.frequency;
            if (!this.freqMap.has(newFreq)) {
                this.freqMap.set(newFreq, new Set());
            }
            this.freqMap.get(newFreq).add(key);
            
            this.cache.set(key, node);
            log.message += ` → UPDATED, frequency=${oldFreq}→${newFreq}`;
            log.type = 'update';
            return;
        }
        
        // Check if cache is full
        if (this.cache.size >= this.capacity) {
            // Evict LFU element
            const lfuKeys = this.freqMap.get(this.minFreq);
            const lfuKey = lfuKeys.values().next().value;
            
            lfuKeys.delete(lfuKey);
            if (lfuKeys.size === 0) {
                this.freqMap.delete(this.minFreq);
            }
            
            this.cache.delete(lfuKey);
            this._oplog.info(`EVICTED key=${lfuKey} (frequency=${this.minFreq})`, 'evict');
            log.message += ` → EVICTED ${lfuKey}`;
        }
        
        // Add new element
        const newNode = { value: value, frequency: 1 };
        this.cache.set(key, newNode);
        
        if (!this.freqMap.has(1)) {
            this.freqMap.set(1, new Set());
        }
        this.freqMap.get(1).add(key);
        this.minFreq = 1;
        
        log.message += ` → ADDED, frequency=1`;
    }
    
    getState() {
        const buckets = {};
        for (let [freq, keys] of this.freqMap) {
            buckets[freq] = Array.from(keys).map(key => ({
                key: key,
                value: this.cache.get(key).value,
                frequency: this.cache.get(key).frequency
            }));
        }
        
        const hashmap = {};
        for (let [key, node] of this.cache) {
            hashmap[key] = {
                value: node.value,
                frequency: node.frequency
            };
        }
        
        return {
            capacity: this.capacity,
            size: this.cache.size,
            minFreq: this.minFreq,
            buckets: buckets,
            hashmap: hashmap,
            history: [...this.history]
        };
    }
    
    reset() {
        this.cache.clear();
        this.freqMap.clear();
        this.minFreq = 0;
        this.history = [];
        this.operations = 0;
    }
    
    // NEW: Change capacity dynamically
    setCapacity(newCapacity) {
        if (newCapacity < 0) return;
        
        const oldCapacity = this.capacity;
        this.capacity = newCapacity;
        
        // If new capacity is smaller, evict excess items
        if (this.cache.size > newCapacity) {
            const evictCount = this.cache.size - newCapacity;
            for (let i = 0; i < evictCount; i++) {
                // Evict LFU elements
                const lfuKeys = this.freqMap.get(this.minFreq);
                if (lfuKeys && lfuKeys.size > 0) {
                    const lfuKey = lfuKeys.values().next().value;
                    
                    lfuKeys.delete(lfuKey);
                    if (lfuKeys.size === 0) {
                        this.freqMap.delete(this.minFreq);
                        // Find new min frequency
                        if (this.freqMap.size > 0) {
                            this.minFreq = Math.min(...Array.from(this.freqMap.keys()));
                        } else {
                            this.minFreq = 0;
                        }
                    }
                    
                    this.cache.delete(lfuKey);
                    this._oplog.log(`CAPACITY CHANGE: Evicted key=${lfuKey}`, 'evict');
                }
            }
        }
        
        this._oplog.info(`Capacity changed: ${oldCapacity} → ${newCapacity}`);
    }
}
// NEW: LFU Cache Handler - Now asks for capacity
// NEW: LFU Cache Handler (Updated)
function handleLFUCache() {
    if (isLFURunning) {
        _notify.warning('LFU Cache visualization is already running');
        return;
    }
    
    // Get capacity from input
    const capacityInput = document.getElementById('lfuCapacityInput');
    let capacity = parseInt(capacityInput.value);
    
    // Validate capacity
    if (isNaN(capacity) || capacity < 1) {
        _notify.danger('Please enter a valid capacity (minimum 1)');
        capacityInput.focus();
        return;
    }
    
    if (capacity > 20) {
        _notify.warning('Capacity too large. Maximum is 20.');
        capacity = 20;
        capacityInput.value = 20;
    }
    
    isLFURunning = true;
    
    // Store original array
    originalArrayForLFU = [...myArray];
    
    // Initialize LFU Cache with user-defined capacity
    lfuCache = new LFUCacheVisualizer(capacity);
    lfuHistory = [];
    
    // Show LFU Cache visualization
    showLFUVisualization(capacity);
}

// NEW: Show LFU Cache Visualization (updated to accept capacity)
// NEW: Show LFU Cache Visualization (Updated)
function showLFUVisualization(capacity) {
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    
    const lfuContainer = document.createElement('div');
    lfuContainer.className = 'lfu-container glass-card';
    lfuContainer.innerHTML = `
        <div class="lfu-header">
            <i class="fas fa-database me-2"></i>LFU Cache Visualization (Capacity: ${capacity})
        </div>
        
        <div class="lfu-stats">
            <div class="lfu-stat-card">
                <div>Cache Size</div>
                <div class="lfu-stat-value" id="lfuSize">0 / ${capacity}</div>
            </div>
            <div class="lfu-stat-card">
                <div>Min Frequency</div>
                <div class="lfu-stat-value" id="lfuMinFreq">0</div>
            </div>
            <div class="lfu-stat-card">
                <div>Current Capacity</div>
                <div class="lfu-stat-value" id="lfuCapacity">${capacity}</div>
            </div>
            <div class="lfu-stat-card">
                <div>Total Operations</div>
                <div class="lfu-stat-value" id="lfuOps">0</div>
            </div>
        </div>
        
        <div class="lfu-visualization">
            <div class="lfu-section">
                <div class="lfu-section-title">
                    <i class="fas fa-layer-group me-2"></i>Frequency Buckets
                </div>
                <div class="bucket-container" id="lfuBuckets">
                    <!-- Buckets will be dynamically added here -->
                    <div class="bucket">
                        <div class="bucket-header">
                            <span>Frequency 1</span>
                            <span>Items: 0</span>
                        </div>
                        <div class="bucket-items">
                            <div class="bucket-empty">Empty</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="lfu-section">
                <div class="lfu-section-title">
                    <i class="fas fa-table me-2"></i>HashMap
                </div>
                <div class="hashmap-container" id="lfuHashMap">
                    <!-- Hashmap entries will be dynamically added here -->
                    <div class="hashmap-empty">Empty</div>
                </div>
            </div>
        </div>
        
        <div class="lfu-controls">
            <div class="lfu-input-group">
                <input type="text" class="form-control" id="lfuKeyInput" placeholder="Key (e.g., A, 1, X2)" maxlength="10">
                <input type="text" class="form-control" id="lfuValueInput" placeholder="Value">
                <button class="btn btn-glow" id="lfuPutBtn">
                    <i class="fas fa-plus me-1"></i>PUT
                </button>
            </div>
            
            <div class="lfu-input-group">
                <input type="text" class="form-control" id="lfuGetKeyInput" placeholder="Key to GET">
                <button class="btn btn-glow" id="lfuGetBtn">
                    <i class="fas fa-search me-1"></i>GET
                </button>
            </div>
            
            <div class="lfu-input-group">
                <input type="number" class="form-control" id="lfuNewCapacity" placeholder="New Capacity" min="1" max="20">
                <button class="btn btn-glow" id="lfuChangeCapacityBtn">
                    <i class="fas fa-exchange-alt me-1"></i>Change Capacity
                </button>
            </div>
        </div>
        
        <div class="lfu-controls mt-2">
            <button class="btn btn-outline-light" id="lfuResetBtn">
                <i class="fas fa-redo me-1"></i>Reset Cache
            </button>
            
            <button class="btn btn-outline-light" id="lfuBackBtn">
                <i class="fas fa-arrow-left me-1"></i>Back to Array
            </button>
            
            <button class="btn btn-outline-light" id="lfuDemoBtn">
                <i class="fas fa-play me-1"></i>Demo Sequence
            </button>
        </div>
        
        <div class="lfu-section-title mt-4">
            <i class="fas fa-history me-2"></i>Operation Log
        </div>
        <div class="lfu-operation-log" id="lfuOperationLog">
            <!-- Operation logs will appear here -->
            <div class="lfu-log-entry">Cache initialized with capacity ${capacity}</div>
        </div>
        
        <div class="mt-3 text-center text-muted">
            <small><i class="fas fa-info-circle me-1"></i>Keys can be letters, numbers, or alphanumeric. Press Left Shift + R to reset to original array.</small>
        </div>
    `;
    
    mainContainer.appendChild(lfuContainer);
    
    // Initialize LFU Cache display
    updateLFUDisplay();
    
    // Add event listeners for LFU controls
    document.getElementById('lfuPutBtn').addEventListener('click', handleLFUPut);
    document.getElementById('lfuGetBtn').addEventListener('click', handleLFUGet);
    document.getElementById('lfuResetBtn').addEventListener('click', handleLFUReset);
    document.getElementById('lfuBackBtn').addEventListener('click', handleLFUBack);
    document.getElementById('lfuChangeCapacityBtn').addEventListener('click', handleLFUChangeCapacity);
    document.getElementById('lfuDemoBtn').addEventListener('click', handleLFUDemo);
    
    // Add Enter key support for inputs
    document.getElementById('lfuKeyInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLFUPut();
    });
    document.getElementById('lfuValueInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLFUPut();
    });
    document.getElementById('lfuGetKeyInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLFUGet();
    });
    document.getElementById('lfuNewCapacity').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLFUChangeCapacity();
    });
    
    _oplog.info(`Started LFU Cache visualization with capacity ${capacity}`);
}
// NEW: Handle LFU Change Capacity
function handleLFUChangeCapacity() {
    if (!lfuCache) return;
    
    const newCapacityInput = document.getElementById('lfuNewCapacity');
    const newCapacity = parseInt(newCapacityInput.value);
    
    if (isNaN(newCapacity) || newCapacity < 1) {
        _notify.warning('Please enter a valid capacity (minimum 1)');
        newCapacityInput.focus();
        return;
    }
    
    if (newCapacity > 20) {
        _notify.warning('Maximum capacity is 20');
        newCapacityInput.value = 20;
        newCapacityInput.focus();
        return;
    }
    
    // Change capacity
    lfuCache.setCapacity(newCapacity);
    
    // Update display
    const state = lfuCache.getState();
    updateLFUDisplay(state);
    
    // Update capacity display
    document.getElementById('lfuCapacity').textContent = newCapacity;
    document.getElementById('lfuSize').textContent = `${state.size} / ${newCapacity}`;
    
    // Update header
    const header = document.querySelector('.lfu-header');
    header.innerHTML = `<i class="fas fa-database me-2"></i>LFU Cache Visualization (Capacity: ${newCapacity})`;
    
    // Clear input
    newCapacityInput.value = '';
    
    _notify.success(`Capacity changed to ${newCapacity}`);
}

// NEW: Handle LFU Demo Sequence
function handleLFUDemo() {
    if (!lfuCache) return;
    
    const capacity = lfuCache.capacity;
    
    // Clear cache first
    lfuCache.reset();
    
    // Demo sequence based on capacity
    const demoKeys = ['A', 'B', 'C', 'D', 'E', 'F'];
    const demoValues = ['Value_A', 'Value_B', 'Value_C', 'Value_D', 'Value_E', 'Value_F'];
    
    // Perform demo operations
    let step = 0;
    
    function performDemoStep() {
        if (step >= 8) {
            _notify.success('Demo sequence completed');
            return;
        }
        
        setTimeout(() => {
            switch(step) {
                case 0:
                    // PUT first 3 items
                    for (let i = 0; i < Math.min(3, capacity); i++) {
                        lfuCache.put(demoKeys[i], demoValues[i]);
                    }
                    updateLFUDisplay(lfuCache.getState());
                    break;
                    
                case 1:
                    // GET A multiple times to increase its frequency
                    lfuCache.get('A');
                    updateLFUDisplay(lfuCache.getState());
                    highlightLFUElement('A', 'found');
                    break;
                    
                case 2:
                    // GET A again
                    lfuCache.get('A');
                    updateLFUDisplay(lfuCache.getState());
                    highlightLFUElement('A', 'found');
                    break;
                    
                case 3:
                    // GET B
                    lfuCache.get('B');
                    updateLFUDisplay(lfuCache.getState());
                    highlightLFUElement('B', 'found');
                    break;
                    
                case 4:
                    // PUT D (may cause eviction if capacity < 4)
                    lfuCache.put('D', 'Value_D');
                    updateLFUDisplay(lfuCache.getState());
                    highlightLFUElement('D', 'put');
                    break;
                    
                case 5:
                    // GET non-existent key
                    lfuCache.get('X');
                    updateLFUDisplay(lfuCache.getState());
                    break;
                    
                case 6:
                    // PUT E (may cause eviction)
                    lfuCache.put('E', 'Value_E');
                    updateLFUDisplay(lfuCache.getState());
                    highlightLFUElement('E', 'put');
                    break;
                    
                case 7:
                    // GET D
                    lfuCache.get('D');
                    updateLFUDisplay(lfuCache.getState());
                    highlightLFUElement('D', 'found');
                    break;
            }
            
            step++;
            performDemoStep();
        }, 1500);
    }
    
    performDemoStep();
}
// NEW: Update LFU Display
// NEW: Update LFU Display (Updated)
function updateLFUDisplay(state = null) {
    if (!state && lfuCache) {
        state = lfuCache.getState();
    }
    
    if (!state) return;
    
    // Update stats
    document.getElementById('lfuSize').textContent = `${state.size} / ${state.capacity}`;
    document.getElementById('lfuMinFreq').textContent = state.minFreq;
    document.getElementById('lfuOps').textContent = state.history.length;
    
    // Update buckets display
    const bucketsContainer = document.getElementById('lfuBuckets');
    bucketsContainer.innerHTML = '';
    
    // Sort frequencies
    const frequencies = Object.keys(state.buckets).map(f => parseInt(f)).sort((a, b) => a - b);
    
    if (frequencies.length === 0) {
        bucketsContainer.innerHTML = `
            <div class="bucket">
                <div class="bucket-header">
                    <span>No frequency buckets</span>
                    <span>Items: 0</span>
                </div>
                <div class="bucket-items">
                    <div class="bucket-empty">Cache is empty</div>
                </div>
            </div>
        `;
    } else {
        frequencies.forEach(freq => {
            const bucketItems = state.buckets[freq];
            const bucketHtml = `
                <div class="bucket">
                    <div class="bucket-header">
                        <span>Frequency ${freq}</span>
                        <span>Items: ${bucketItems.length}</span>
                    </div>
                    <div class="bucket-items">
                        ${bucketItems.map(item => `
                            <div class="bucket-item" data-key="${item.key}">
                                <div class="item-key">${item.key}</div>
                                <div class="item-value">${item.value}</div>
                                <div class="item-freq">${item.frequency}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            bucketsContainer.innerHTML += bucketHtml;
        });
    }
    
    // Update hashmap display
    const hashmapContainer = document.getElementById('lfuHashMap');
    const hashmapEntries = Object.entries(state.hashmap);
    
    if (hashmapEntries.length === 0) {
        hashmapContainer.innerHTML = '<div class="hashmap-empty">Empty</div>';
    } else {
        hashmapContainer.innerHTML = hashmapEntries.map(([key, data]) => `
            <div class="hashmap-entry">
                <span class="hashmap-key">${key} →</span>
                <span class="hashmap-value">(value: ${data.value}, freq: ${data.frequency})</span>
            </div>
        `).join('');
    }
    
    // Update operation log
    const logContainer = document.getElementById('lfuOperationLog');
    logContainer.innerHTML = state.history.slice(-10).reverse().map(log => `
        <div class="lfu-log-entry ${log.type === 'get' ? 'lfu-log-get' : 
                                     log.type === 'put' ? 'lfu-log-put' :
                                     log.type === 'evict' ? 'lfu-log-evict' : 'lfu-log-update'}">
            ${log.message}
        </div>
    `).join('');
    
    // Scroll log to top
    logContainer.scrollTop = 0;
}

// NEW: Handle LFU Put Operation (updated to accept any key)
// NEW: Handle LFU Put Operation (Updated)
function handleLFUPut() {
    if (!lfuCache) return;
    
    const keyInput = document.getElementById('lfuKeyInput');
    const valueInput = document.getElementById('lfuValueInput');
    
    const key = keyInput.value.trim();
    const value = valueInput.value.trim();
    
    if (!key) {
        _notify.warning('Please enter a key');
        keyInput.focus();
        return;
    }
    
    if (!value) {
        _notify.warning('Please enter a value');
        valueInput.focus();
        return;
    }
    
    // Check if key is valid (alphanumeric, max 10 chars)
    if (!/^[a-zA-Z0-9]{1,10}$/.test(key)) {
        _notify.warning('Key must be 1-10 alphanumeric characters');
        keyInput.focus();
        return;
    }
    
    // Perform PUT operation
    lfuCache.put(key, value);
    
    // Update display
    const state = lfuCache.getState();
    updateLFUDisplay(state);
    
    // Clear inputs
    valueInput.value = '';
    keyInput.focus();
    
    // Highlight the added/updated element
    highlightLFUElement(key, 'put');
}

// NEW: Handle LFU Get Operation (Updated)
function handleLFUGet() {
    if (!lfuCache) return;
    
    const keyInput = document.getElementById('lfuGetKeyInput');
    const key = keyInput.value.trim();
    
    if (!key) {
        _notify.warning('Please enter a key to GET');
        keyInput.focus();
        return;
    }
    
    // Check if key is valid (alphanumeric)
    if (!/^[a-zA-Z0-9]{1,10}$/.test(key)) {
        _notify.warning('Key must be 1-10 alphanumeric characters');
        keyInput.focus();
        return;
    }
    
    // Perform GET operation
    const result = lfuCache.get(key);
    const state = lfuCache.getState();
    
    // Update display
    updateLFUDisplay(state);
    
    // Clear input
    keyInput.value = '';
    keyInput.focus();
    
    // Highlight the element
    if (result !== null) {
        highlightLFUElement(key, 'found');
        _notify.success(`Key "${key}" found with value: ${result}`);
    } else {
        // Show red highlight for not found
        const allItems = document.querySelectorAll('.bucket-item');
        let found = false;
        
        allItems.forEach(item => {
            if (item.dataset.key === key) {
                item.classList.add('not-found', 'lfu-highlight');
                found = true;
                setTimeout(() => {
                    item.classList.remove('lfu-highlight');
                }, 1000);
            }
        });
        
        if (!found) {
            // Create temporary not-found indicator
            const bucketsContainer = document.getElementById('lfuBuckets');
            const tempDiv = document.createElement('div');
            tempDiv.className = 'bucket-item not-found lfu-highlight';
            tempDiv.style.position = 'absolute';
            tempDiv.style.top = '50%';
            tempDiv.style.left = '50%';
            tempDiv.style.transform = 'translate(-50%, -50%)';
            tempDiv.style.zIndex = '1000';
            tempDiv.innerHTML = `
                <div class="item-key">${key}</div>
                <div class="item-value">NOT FOUND</div>
            `;
            bucketsContainer.appendChild(tempDiv);
            
            setTimeout(() => {
                tempDiv.remove();
            }, 1500);
        }
        
        _notify.warning(`Key "${key}" not found in cache`);
    }
}

// NEW: Highlight LFU Element (updated)
function highlightLFUElement(key, type) {
    const bucketItems = document.querySelectorAll('.bucket-item');
    
    bucketItems.forEach(item => {
        if (item.dataset.key === key) {
            item.classList.remove('found', 'not-found', 'lfu-highlight', 'lfu-element');
            
            if (type === 'found') {
                item.classList.add('found', 'lfu-highlight');
            } else if (type === 'not-found') {
                item.classList.add('not-found');
            } else if (type === 'put') {
                item.classList.add('lfu-element', 'lfu-highlight');
            }
            
            // Remove highlight after animation
            setTimeout(() => {
                item.classList.remove('lfu-highlight');
                if (type !== 'not-found') {
                    item.classList.remove('found', 'lfu-element');
                }
            }, 1000);
        }
    });
}

// NEW: Handle LFU Reset
function handleLFUReset() {
    if (!lfuCache) return;
    
    lfuCache.reset();
    updateLFUDisplay(lfuCache.getState());
    _notify.info('LFU Cache reset successfully');
}

// NEW: Handle LFU Back
function handleLFUBack() {
    // Return to original array
    myArray = [...originalArrayForLFU];
    
    // Remove LFU visualization
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isLFURunning = false;
    lfuCache = null;
    originalArrayForLFU = [];
    
    _oplog.info('Returned from LFU Cache visualization to array');
    _notify.success('Returned to array view');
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
    
    if (isNaN(num) || num < 1 || num > 20) {
        _notify.danger('Please enter a valid number between 1 and 20');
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
                   placeholder="Start time" data-index="${i}" min="0" max="100">
            <input type="number" class="form-control calendar-event-end" 
                   placeholder="End time" data-index="${i}" min="0" max="100">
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
        
        if (start < 0 || end > 100) {
            _notify.show(`For Event ${i + 1}, times must be between 0 and 100`, 'danger');
            startInputs[i].focus();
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
    b.style.left = s + '%';
    b.style.width = (e - s) + '%';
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
    for (let i = 0; i <= 100; i += 5) {
        const t = document.createElement('div');
        t.className = 'mc-tick' + (i % 10 === 0 ? ' major' : '');
        t.style.left = i + '%';
        track.appendChild(t);
        if (i % 10 === 0) {
            const s = document.createElement('span');
            s.style.left = i + '%'; s.textContent = i;
            scale.appendChild(s);
        }
    }
}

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
        zone.className = 'mc-overlap'; zone.style.left = os + '%'; zone.style.width = (oe - os) + '%';
        track.appendChild(zone);
        const boom = document.createElement('div');
        boom.className = 'mc-boom'; boom.style.left = ((os + oe) / 2) + '%'; boom.textContent = '💥';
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
