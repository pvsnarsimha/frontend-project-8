// ============================================================
// MODULE: SUBARRAY SUM
// handleFindSubarraySum, handleGenerateAllSubarraysWithSum, animateSubarraySumResults
// Lines in JS block: 6836–7145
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


function handleFindSubarraySum() {
    const targetSum = parseFloat(subarraySumInput.value);
    
    if (isNaN(targetSum)) {
        _notify.warning('Please enter a valid target sum');
        subarraySumInput.focus();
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
        _notify.danger('Subarray sum calculation requires all array elements to be numbers');
        return;
    }
    
    // Find subarrays with given sum
    subarraySumResults = findSubarraysWithSum(targetSum);
    
    if (subarraySumResults.length === 0) {
        searchResults.innerHTML = `
            <div class="subarray-sum-results">
                <p class="mb-1"><strong>No Subarrays Found</strong></p>
                <p class="mb-1">Target Sum: ${targetSum}</p>
                <p class="mb-0 text-danger">No subarrays found with the given sum</p>
            </div>
        `;
        _oplog.warning(`No subarrays found with sum ${targetSum}`);
        return;
    }
    
    // Display results
    displaySubarraySumResults(targetSum);
    
    // Animate the found subarrays
    animateSubarraySumResults();
}

// NEW: Generate All Subarrays with Sum Handler
function handleGenerateAllSubarraysWithSum() {
    const targetSum = parseFloat(subarraySumInput.value);
    
    if (isNaN(targetSum)) {
        _notify.warning('Please enter a valid target sum');
        subarraySumInput.focus();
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
        _notify.danger('Subarray sum calculation requires all array elements to be numbers');
        return;
    }
    
    // Find all subarrays with given sum
    subarraySumResults = findSubarraysWithSum(targetSum);
    
    if (subarraySumResults.length === 0) {
        searchResults.innerHTML = `
            <div class="subarray-sum-results">
                <p class="mb-1"><strong>No Subarrays Found</strong></p>
                <p class="mb-1">Target Sum: ${targetSum}</p>
                <p class="mb-0 text-danger">No subarrays found with the given sum</p>
            </div>
        `;
        _oplog.warning(`No subarrays found with sum ${targetSum}`);
        return;
    }
    
    // Generate and display all subarrays with the sum
    generateAllSubarraysWithSum(targetSum);
}

// NEW: Find Subarrays with Given Sum Algorithm
function findSubarraysWithSum(targetSum) {
    const results = [];
    const n = myArray.length;
    
    // Convert array to numbers
    const numArray = myArray.map(val => parseFloat(val));
    
    // Find all subarrays with sum equal to target
    for (let start = 0; start < n; start++) {
        let currentSum = 0;
        for (let end = start; end < n; end++) {
            currentSum += numArray[end];
            
            if (currentSum === targetSum) {
                results.push({
                    start: start,
                    end: end,
                    sum: currentSum,
                    elements: myArray.slice(start, end + 1)
                });
            }
            
            // If we exceed the target sum, break inner loop (for positive numbers)
            // if (currentSum > targetSum && numArray[start] > 0) {
            //     break;
            // }
        }
    }
    
    return results;
}

// NEW: Display Subarray Sum Results
function displaySubarraySumResults(targetSum) {
    const totalSubarrays = subarraySumResults.length;
    
    searchResults.innerHTML = `
        <div class="subarray-sum-results">
            <p class="mb-1"><strong>Subarrays with Sum ${targetSum}</strong></p>
            <p class="mb-1">Total Subarrays Found: ${totalSubarrays}</p>
            <p class="mb-1">Array: [${myArray.join(', ')}]</p>
            <div class="mt-3">
                <h6>Found Subarrays:</h6>
                <div class="d-flex flex-wrap gap-2" id="subarraySumList"></div>
            </div>
        </div>
    `;
    
    const subarraySumList = document.getElementById('subarraySumList');
    
    // Display first few subarrays (limit to 10 for performance)
    const displayLimit = Math.min(totalSubarrays, 10);
    for (let i = 0; i < displayLimit; i++) {
        const subarray = subarraySumResults[i];
        const subarrayElement = document.createElement('div');
        subarrayElement.className = 'subarray-sum-item';
        subarrayElement.innerHTML = `
            [${subarray.elements.join(', ')}]<br>
            <small>Indices: ${subarray.start} to ${subarray.end}</small>
        `;
        subarraySumList.appendChild(subarrayElement);
    }
    
    if (totalSubarrays > displayLimit) {
        const moreElement = document.createElement('div');
        moreElement.className = 'text-info mt-2';
        moreElement.textContent = `... and ${totalSubarrays - displayLimit} more subarrays`;
        subarraySumList.appendChild(moreElement);
    }
    
    _oplog.success(`Found ${totalSubarrays} subarray(s) with sum ${targetSum}`);
    _notify.success(`Found ${totalSubarrays} subarray(s) with sum ${targetSum}`);
}

// NEW: Animate Subarray Sum Results
function animateSubarraySumResults() {
    let currentSubarrayIndex = 0;
    
    function animateNextSubarray() {
        if (currentSubarrayIndex >= subarraySumResults.length) {
            // All subarrays animated
            setTimeout(() => {
                // Reset all highlights
                const elements = document.querySelectorAll('.array-element');
                elements.forEach(el => {
                    const valueDiv = el.querySelector('.element-value');
                    valueDiv.classList.remove('subarray-sum-match');
                });
            }, 2000);
            return;
        }
        
        const subarray = subarraySumResults[currentSubarrayIndex];
        
        // Highlight elements in current subarray
        for (let i = subarray.start; i <= subarray.end; i++) {
            setTimeout(() => {
                const elements = document.querySelectorAll('.array-element');
                const valueDiv = elements[i].querySelector('.element-value');
                valueDiv.classList.add('subarray-sum-match');
                
                // Remove highlight after animation
                setTimeout(() => {
                    valueDiv.classList.remove('subarray-sum-match');
                }, 1500);
            }, (i - subarray.start) * 200);
        }
        
        // Move to next subarray after delay
        setTimeout(() => {
            currentSubarrayIndex++;
            animateNextSubarray();
        }, (subarray.end - subarray.start + 2) * 200);
    }
    
    // Start animation
    animateNextSubarray();
}

// NEW: Generate All Subarrays with Sum
function generateAllSubarraysWithSum(targetSum) {
    const totalSubarrays = subarraySumResults.length;
    
    searchResults.innerHTML = `
        <div class="subarray-sum-results">
            <p class="mb-1"><strong>All Subarrays with Sum ${targetSum}</strong></p>
            <p class="mb-1">Total Subarrays Found: ${totalSubarrays}</p>
            <p class="mb-1">Array: [${myArray.join(', ')}]</p>
            <div class="mt-3">
                <h6>All Subarrays with Sum ${targetSum}:</h6>
                <div class="subarrays-container" style="max-height: 400px; overflow-y: auto;">
                    <div class="d-flex flex-wrap gap-2" id="allSubarraysSumList"></div>
                </div>
            </div>
        </div>
    `;
    
    const allSubarraysSumList = document.getElementById('allSubarraysSumList');
    
    // Display all subarrays
    subarraySumResults.forEach((subarray, index) => {
        const subarrayElement = document.createElement('div');
        subarrayElement.className = 'subarray-sum-item';
        subarrayElement.innerHTML = `
            <strong>Subarray ${index + 1}:</strong> [${subarray.elements.join(', ')}]<br>
            <small>Indices: ${subarray.start} to ${subarray.end} | Sum: ${subarray.sum}</small>
        `;
        allSubarraysSumList.appendChild(subarrayElement);
    });
    
    _oplog.success(`Generated all ${totalSubarrays} subarrays with sum ${targetSum}`);
    _notify.success(`Generated all ${totalSubarrays} subarrays with sum ${targetSum}`);
    
    // Auto-animate after displaying all
    setTimeout(() => {
        animateSubarraySumResults();
    }, 1000);
}

// NEW: Helper function to render array in specific container
function renderArrayInContainer(array, containerId, animate = false, type = '') {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    array.forEach((value, index) => {
        const element = document.createElement('div');
        element.className = 'array-element';
        
        const valueDiv = document.createElement('div');
        valueDiv.className = 'element-value';
        valueDiv.textContent = value;
        
        const indexDiv = document.createElement('div');
        indexDiv.className = 'element-index';
        indexDiv.textContent = `[${index}]`;
        
        element.appendChild(valueDiv);
        element.appendChild(indexDiv);
        container.appendChild(element);
          if (animate) {
            setTimeout(() => {
                valueDiv.classList.add('slide-in');
                setTimeout(() => {
                    valueDiv.classList.remove('slide-in');
                }, 1000);
            }, index * 100);
        }
        // Add animation if requested
        if (animate) {
            setTimeout(() => {
                valueDiv.classList.add('slide-in');
                if (type === 'cumulative') {
                    valueDiv.classList.add('cumulative-highlight');
                } else if (type === 'prefix') {
                    valueDiv.classList.add('prefix-highlight');
                }
                if (type === 'ap') {
    valueDiv.classList.add('ap-term');
} else if (type === 'gp') {
    valueDiv.classList.add('gp-term');
}

                // Remove highlight after animation
                setTimeout(() => {
                    valueDiv.classList.remove('cumulative-highlight', 'prefix-highlight');
                }, 2000);
            }, index * 200);
        }
    });
}
// NEW: Stable Sort Handler
