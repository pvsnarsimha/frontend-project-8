// ============================================================
// MODULE: HOUSE ROBBER / MAX SUBARRAY ON DELETION / MAX PAIR CHAIN / ARITHMETIC SLICES
// HouseRobber, MaxSubarrayOneDeletion, MaxPairChain, ArithmeticSlices with DP table visualizations
// Lines in JS block: 81925–84871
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


function handleHouseRobber() {
    if (isHouseRobberRunning) {
        _notify.warning('House Robber operation is already in progress');
        return;
    }
    
    // Show input group
    houseRobberGroup.style.display = 'block';
    houseValues.focus();
    
    // Set example value
    houseValues.value = '1,2,4,8,16';
    
    _oplog.info('Started House Robber problem');
}

// NEW: Confirm House Robber Handler
function handleConfirmHouseRobber() {
    const input = houseValues.value.trim();
    
    if (input === '') {
        _notify.warning('Please enter house values or use current array');
        houseValues.focus();
        return;
    }
    
    // Parse input values
    const values = input.split(',').map(item => {
        const trimmed = item.trim();
        return isNaN(parseFloat(trimmed)) ? trimmed : parseFloat(trimmed);
    }).filter(item => !isNaN(item));
    
    if (values.length === 0) {
        _notify.danger('Please enter valid numeric house values');
        houseValues.focus();
        return;
    }
    
    if (values.length > 20) {
        _notify.warning('Maximum 20 houses allowed for visualization');
        return;
    }
    
    // Store original array
    originalArrayForRobber = [...myArray];
    
    // Set house values as current array
    myArray = values.map(v => v.toString());
    
    // Hide input group
    houseRobberGroup.style.display = 'none';
    houseValues.value = '';
    
    // Start House Robber visualization
    showHouseRobberVisualization();
}

// NEW: Use Current Array Handler
function handleUseCurrentArray() {
    if (myArray.length === 0) {
        _notify.warning('Current array is empty. Please add elements first.');
        return;
    }
    
    // Check if all elements are numbers
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseFloat(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('House Robber requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForRobber = [...myArray];
    
    // Hide input group
    houseRobberGroup.style.display = 'none';
    houseValues.value = '';
    
    // Start House Robber visualization
    showHouseRobberVisualization();
}

// NEW: Generate Random Houses Handler
function handleGenerateRandomHouses() {
    // Generate random houses (5-10 houses, values 1-50)
    const numHouses = Math.floor(Math.random() * 6) + 5; // 5-10 houses
    const randomHouses = [];
    
    for (let i = 0; i < numHouses; i++) {
        randomHouses.push(Math.floor(Math.random() * 50) + 1);
    }
    
    // Update input field
    houseValues.value = randomHouses.join(', ');
    
    _notify.success(`Generated ${numHouses} random houses`);
    _oplog.log(`Generated random houses: ${randomHouses.join(', ')}`, 'info');
}

// NEW: Cancel House Robber Handler
function handleCancelHouseRobber() {
    houseRobberGroup.style.display = 'none';
    houseValues.value = '';
    
    _oplog.info('Cancelled House Robber operation');
    _notify.info('House Robber operation cancelled');
}

// NEW: Show House Robber Visualization
function showHouseRobberVisualization() {
    isHouseRobberRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
// In showHouseRobberVisualization function, replace the DP table section with:
dualContainer.innerHTML = `
    <h5 class="text-center mb-4">🏠 House Robber Problem - Maximum Sum of Non-Adjacent Elements</h5>
    
    <div class="array-group mb-4">
        <div class="array-label">🏘️ Houses (Values)</div>
        <div class="original-array-container" id="originalHousesArray"></div>
    </div>
    
    <div class="operation-arrow mb-3">
        <i class="fas fa-arrow-down fa-2x"></i>
    </div>
    
    <!-- Properly Structured DP Table -->
    <div class="array-group mb-4">
        <div class="array-label">📊 Dynamic Programming Table</div>
        <div class="table-responsive" style="max-height: 500px; overflow-y: auto;">
            <table class="table table-dark table-bordered table-hover" id="dpTable" style="min-width: 800px;">
                <thead class="table-secondary" style="position: sticky; top: 0; z-index: 10;">
                    <tr class="text-center">
                        <th style="width: 10%; min-width: 90px;">House i</th>
                        <th style="width: 10%; min-width: 90px;">Value v[i]</th>
                        <th style="width: 25%; min-width: 200px;">
                            <div>Option 1: Skip House i</div>
                            <small class="text-muted">Formula: DP[i-1]</small>
                        </th>
                        <th style="width: 25%; min-width: 250px;">
                            <div>Option 2: Rob House i</div>
                            <small class="text-muted">Formula: v[i] + DP[i-2]</small>
                        </th>
                        <th style="width: 20%; min-width: 180px;">
                            <div>DP[i] = max(Option1, Option2)</div>
                            <small class="text-muted">Best up to house i</small>
                        </th>
                        <th style="width: 10%; min-width: 100px;">Decision</th>
                    </tr>
                </thead>
                <tbody id="dpTableBody">
                    <!-- Data will be added dynamically -->
                </tbody>
                <tfoot id="dpTableFooter" style="display: none;">
                    <tr class="table-success">
                        <td colspan="4" class="text-end fw-bold">🏆 Maximum Amount:</td>
                        <td class="text-center fw-bold fs-5" id="maxAmount">$0</td>
                        <td class="text-center">✓ Final</td>
                    </tr>
                </tfoot>
            </table>
        </div>
    </div>
    
    <div class="alert alert-info mb-3">
        <strong>📐 Formula Explanation:</strong>
        <ul class="mb-0 mt-2">
            <li><strong>Base Case 1:</strong> DP[0] = v[0] (Only one house, must rob it)</li>
            <li><strong>Base Case 2:</strong> DP[1] = max(v[0], v[1]) (Choose best of first two)</li>
            <li><strong>Recurrence Relation:</strong> DP[i] = max(DP[i-1], v[i] + DP[i-2]) for i ≥ 2</li>
            <li><strong>Meaning:</strong> Either skip current house (take previous best) or rob it (add value to best from i-2)</li>
        </ul>
    </div>
    
    <div class="decision-explanation alert alert-secondary">
        <p class="mb-2"><strong>🎯 Decision Process:</strong></p>
        <div class="row">
            <div class="col-md-6">
                <div class="card bg-dark border-warning mb-2">
                    <div class="card-body p-2">
                        <strong>📌 Option 1 (Skip house i):</strong>
                        <p class="mb-0 small">Keep best from first i-1 houses = DP[i-1]</p>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card bg-dark border-success mb-2">
                    <div class="card-body p-2">
                        <strong>💰 Option 2 (Rob house i):</strong>
                        <p class="mb-0 small">Value[i] + best from houses 0 to i-2 = v[i] + DP[i-2]</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <div class="card bg-dark border-info mb-3" id="currentDecisionCard" style="display: none;">
        <div class="card-header bg-info text-dark">
            <strong>⚡ Current Step Decision</strong>
        </div>
        <div class="card-body" id="currentDecision">
            <!-- Options will be dynamically added here -->
        </div>
    </div>
    
    <div class="algorithm-steps mt-4">
        <h6 class="text-center mb-3">📝 Algorithm Steps Trace</h6>
        <div class="steps-container" id="robberSteps" style="max-height: 300px; overflow-y: auto;"></div>
    </div>
    
    <div class="robber-results mt-4" id="robberResults" style="display: none;">
        <div class="card bg-success bg-opacity-25 border-success">
            <div class="card-header bg-success text-white">
                <strong>🏆 Final Results</strong>
            </div>
            <div class="card-body" id="robberSummary"></div>
            <div id="backtrackingSteps" class="mt-3"></div>
        </div>
    </div>
    
    <button class="btn btn-outline-light mt-3 w-100" id="continueAfterRobber" style="display: none;">
        <i class="fas fa-undo me-2"></i>Return to Original Array (Auto in 20s)
    </button>
`;
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Render houses array
    renderArrayInContainer(myArray, 'originalHousesArray', true);
    
    // Start House Robber algorithm
    performHouseRobberAlgorithm();
}

// NEW: Modified renderArrayInContainer to support house robber
function renderArrayInContainer(array, containerId, isHouseRobber = false) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (array.length === 0) {
        const emptyState = document.createElement('div');
        emptyState.className = 'array-empty-state';
        emptyState.innerHTML = `
            <i class="fas fa-layer-group"></i>
            <h4>Array is Empty</h4>
            <p>Add some elements to get started!</p>
        `;
        container.appendChild(emptyState);
        return;
    }
    
    array.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.setAttribute('data-index', index);
        
        const valueDiv = document.createElement('div');
        valueDiv.className = 'element-value';
        valueDiv.textContent = value;
        
        if (isHouseRobber) {
            valueDiv.classList.add('house-value');
            valueDiv.setAttribute('data-house-index', index);
        }
        
        const indexDiv = document.createElement('div');
        indexDiv.className = 'element-index';
        indexDiv.textContent = `House ${index}`;
        
        arrayElement.appendChild(valueDiv);
        arrayElement.appendChild(indexDiv);
        container.appendChild(arrayElement);
    });
}

// NEW: Perform House Robber Algorithm
function performHouseRobberAlgorithm() {
    const housesContainer = document.getElementById('originalHousesArray');
    const dpTableBody = document.getElementById('dpTableBody');
    const currentDecisionCard = document.getElementById('currentDecisionCard');
    const currentDecision = document.getElementById('currentDecision');
    const robberSteps = document.getElementById('robberSteps');
    const robberResults = document.getElementById('robberResults');
    const robberSummary = document.getElementById('robberSummary');
    const backtrackingSteps = document.getElementById('backtrackingSteps');
    const continueButton = document.getElementById('continueAfterRobber');
    const dpTableFooter = document.getElementById('dpTableFooter');
    const maxAmountSpan = document.getElementById('maxAmount');
    
    const houses = myArray.map(val => parseFloat(val));
    const n = houses.length;
    
    // Initialize DP array
    robberDP = new Array(n).fill(0);
    robberHouses = [];
    
    let step = 0;
    let currentHouse = 0;
    
    function performRobberStep() {
        if (currentHouse >= n) {
            // Algorithm completed
            robberSteps.innerHTML += `
                <div class="backtrack-step final alert alert-success">
                    <strong>✅ Algorithm Complete!</strong> Maximum amount = <strong>$${robberDP[n-1]}</strong>
                </div>
            `;
            
            // Show footer with max amount
            dpTableFooter.style.display = 'table-footer-group';
            if (maxAmountSpan) maxAmountSpan.textContent = `$${robberDP[n-1]}`;
            
            // Show results section
            robberResults.style.display = 'block';
            
            // Perform backtracking
            performBacktracking();
            return;
        }
        
        step++;
        const houseValue = houses[currentHouse];
        
        // Update steps
        robberSteps.innerHTML += `
            <div class="backtrack-step alert alert-primary">
                <strong>Step ${step}: Processing House ${currentHouse}</strong><br>
                Value: <strong>$${houseValue}</strong>
            </div>
        `;
        
        // Clear current decision
        currentDecision.innerHTML = '';
        currentDecisionCard.style.display = 'block';
        
        if (currentHouse === 0) {
            // First house - must rob it
            robberDP[0] = houseValue;
            
            // Highlight house
            highlightHouse(currentHouse, 'rob');
            
            // Update DP table
            updateDPTable(currentHouse, houseValue, '-', houseValue, robberDP[0], 'rob');
            
            // Show decision with formula
            currentDecision.innerHTML = `
                <div class="row">
                    <div class="col-md-12">
                        <div class="alert alert-success mb-0">
                            <strong>🎯 Formula Applied:</strong> DP[0] = v[0] = ${houseValue}<br>
                            <strong>Decision:</strong> Rob House 0 since it's the only option
                        </div>
                    </div>
                </div>
            `;
            
            robberSteps.innerHTML += `
                <div class="backtrack-step">
                    📐 <strong>Calculation:</strong> DP[0] = v[0] = $${houseValue}
                </div>
            `;
            
            setTimeout(() => {
                currentHouse++;
                performRobberStep();
            }, 2000);
            
        } else if (currentHouse === 1) {
            // Second house - choose max of first two houses
            const option1 = robberDP[0]; // Skip house 1
            const option2 = houseValue;  // Rob house 1
            robberDP[1] = Math.max(option1, option2);
            const decision = option1 >= option2 ? 'skip' : 'rob';
            
            // Highlight appropriate house
            if (option1 >= option2) {
                highlightHouse(0, 'rob');
                highlightHouse(1, 'skip');
            } else {
                highlightHouse(0, 'skip');
                highlightHouse(1, 'rob');
            }
            
            // Update DP table
            updateDPTable(currentHouse, houseValue, option1, option2, robberDP[1], decision);
            
            // Show decision with formula
            currentDecision.innerHTML = `
                <div class="row">
                    <div class="col-md-6 mb-2">
                        <div class="card ${option1 >= option2 ? 'border-success bg-success bg-opacity-25' : 'border-secondary'}">
                            <div class="card-body">
                                <h6>Option 1: Skip House 1</h6>
                                <p class="mb-0">DP[0] = <strong>$${option1}</strong></p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6 mb-2">
                        <div class="card ${option2 > option1 ? 'border-success bg-success bg-opacity-25' : 'border-secondary'}">
                            <div class="card-body">
                                <h6>Option 2: Rob House 1</h6>
                                <p class="mb-0">v[1] = <strong>$${option2}</strong></p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-12 mt-2">
                        <div class="alert alert-info">
                            <strong>📐 Formula:</strong> DP[1] = max(DP[0], v[1]) = max($${option1}, $${option2}) = <strong>$${robberDP[1]}</strong>
                        </div>
                    </div>
                </div>
            `;
            
            robberSteps.innerHTML += `
                <div class="backtrack-step">
                    📐 <strong>Calculation:</strong> DP[1] = max(DP[0]=$${option1}, v[1]=$${option2}) = $${robberDP[1]}
                </div>
            `;
            
            setTimeout(() => {
                currentHouse++;
                performRobberStep();
            }, 2500);
            
        } else {
            // General case (i >= 2)
            const option1 = robberDP[currentHouse - 1];  // Skip current house
            const option2 = houseValue + robberDP[currentHouse - 2];  // Rob current house
            robberDP[currentHouse] = Math.max(option1, option2);
            const decision = option1 >= option2 ? 'skip' : 'rob';
            
            // Highlight houses
            highlightHouse(currentHouse, decision);
            
            // Update DP table
            updateDPTable(currentHouse, houseValue, option1, option2, robberDP[currentHouse], decision);
            
            // Show decision with formula and detailed explanation
            const formulaText = `DP[${currentHouse}] = max(DP[${currentHouse-1}], v[${currentHouse}] + DP[${currentHouse-2}])`;
            
            currentDecision.innerHTML = `
                <div class="row">
                    <div class="col-md-6 mb-2">
                        <div class="card ${option1 >= option2 ? 'border-success bg-success bg-opacity-25' : 'border-secondary'}">
                            <div class="card-body">
                                <h6>📌 Option 1: Skip House ${currentHouse}</h6>
                                <p class="mb-1">Keep DP[${currentHouse-1}]</p>
                                <p class="mb-0 text-success fw-bold">= $${option1}</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6 mb-2">
                        <div class="card ${option2 > option1 ? 'border-success bg-success bg-opacity-25' : 'border-secondary'}">
                            <div class="card-body">
                                <h6>💰 Option 2: Rob House ${currentHouse}</h6>
                                <p class="mb-1">v[${currentHouse}] + DP[${currentHouse-2}]</p>
                                <p class="mb-0">$${houseValue} + $${robberDP[currentHouse-2]} = <span class="text-success fw-bold">$${option2}</span></p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-12 mt-2">
                        <div class="alert alert-info">
                            <strong>📐 Formula Applied:</strong> ${formulaText}<br>
                            <strong>Calculation:</strong> max($${option1}, $${option2}) = <strong class="text-success">$${robberDP[currentHouse]}</strong><br>
                            <strong>Decision:</strong> ${option1 >= option2 ? 'Skip' : 'Rob'} House ${currentHouse}
                        </div>
                    </div>
                </div>
            `;
            
            robberSteps.innerHTML += `
                <div class="backtrack-step">
                    📐 <strong>Calculation for House ${currentHouse}:</strong><br>
                    ${formulaText}<br>
                    = max($${option1}, $${option2}) = <strong>$${robberDP[currentHouse]}</strong><br>
                    → ${option1 >= option2 ? 'Skipped' : 'Robbed'} House ${currentHouse}
                </div>
            `;
            
            setTimeout(() => {
                currentHouse++;
                performRobberStep();
            }, 2500);
        }
        
        // Scroll to bottom of steps
        robberSteps.scrollTop = robberSteps.scrollHeight;
    }
    
    // NEW: Update DP Table with Bootstrap styling
// NEW: Update DP Table with proper structure
function updateDPTable(houseIndex, houseValue, option1, option2, dpValue, decision) {
    const row = document.createElement('tr');
    row.id = `dp-row-${houseIndex}`;
    
    // Style based on decision
    let decisionBadge = '';
    if (decision === 'rob') {
        decisionBadge = '<span class="badge bg-success">💰 Rob</span>';
    } else if (decision === 'skip') {
        decisionBadge = '<span class="badge bg-warning text-dark">⏭️ Skip</span>';
    }
    
    // Properly format option displays based on house index
    let option1Display = '';
    let option2Display = '';
    let formulaDisplay = '';
    
    if (houseIndex === 0) {
        option1Display = '<span class="text-muted">—</span>';
        option2Display = `<span class="text-success">v[0] = <strong>$${houseValue}</strong></span>`;
        formulaDisplay = `DP[0] = v[0] = $${houseValue}`;
    } else if (houseIndex === 1) {
        option1Display = `<span>DP[0] = <strong>$${option1}</strong></span>`;
        option2Display = `<span>v[1] = <strong>$${option2}</strong></span>`;
        formulaDisplay = `DP[1] = max(DP[0], v[1]) = max($${option1}, $${option2}) = $${dpValue}`;
    } else {
        option1Display = `<span>DP[${houseIndex-1}] = <strong>$${option1}</strong></span>`;
        option2Display = `<span>v[${houseIndex}]($${houseValue}) + DP[${houseIndex-2}]($${robberDP[houseIndex-2]}) = <strong>$${option2}</strong></span>`;
        formulaDisplay = `DP[${houseIndex}] = max(DP[${houseIndex-1}], v[${houseIndex}] + DP[${houseIndex-2}]) = max($${option1}, $${option2}) = $${dpValue}`;
    }
    
    row.innerHTML = `
        <td class="text-center align-middle" style="background-color: #2c3e50;">
            <strong>House ${houseIndex}</strong>
        </td>
        <td class="text-center align-middle">
            <span class="badge bg-primary fs-6">$${houseValue}</span>
        </td>
        <td class="text-center align-middle ${option1 >= option2 && houseIndex > 0 ? 'bg-success bg-opacity-25' : ''}">
            ${option1Display}
            ${houseIndex > 0 ? `<div class="small text-muted mt-1">📌 Keep previous best</div>` : ''}
        </td>
        <td class="text-center align-middle ${option2 > option1 && houseIndex > 0 ? 'bg-success bg-opacity-25' : ''}">
            ${option2Display}
            ${houseIndex > 0 ? `<div class="small text-muted mt-1">💰 Rob current + best from 2 before</div>` : ''}
        </td>
        <td class="text-center align-middle bg-info bg-opacity-25">
            <strong class="text-info fs-6">$${dpValue}</strong>
            <div class="small text-muted mt-1">${formulaDisplay}</div>
        </td>
        <td class="text-center align-middle">
            ${decisionBadge}
            ${decision === 'rob' && houseIndex > 0 ? '<div class="small mt-1">Selected robbery</div>' : ''}
            ${decision === 'skip' && houseIndex > 0 ? '<div class="small mt-1">Skipped this house</div>' : ''}
        </td>
    `;
    
    // Add animation class
    row.style.transition = 'all 0.3s ease';
    dpTableBody.appendChild(row);
    
    // Scroll to the new row
    setTimeout(() => {
        row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        row.classList.add('table-active');
        setTimeout(() => {
            row.classList.remove('table-active');
        }, 2000);
    }, 100);
}    
    // NEW: Highlight House
    function highlightHouse(index, action) {
        const housesElements = housesContainer.querySelectorAll('.array-element');
        if (index < housesElements.length) {
            const valueDiv = housesElements[index].querySelector('.element-value');
            
            // Remove previous classes and arrows
            valueDiv.classList.remove('robbed-house', 'skipped-house');
            const existingArrow = housesElements[index].querySelector('.house-arrow');
            if (existingArrow) existingArrow.remove();
            
            // Add arrow and label for robbed houses
            if (action === 'rob') {
                valueDiv.classList.add('robbed-house');
                
                // Add arrow
                const arrow = document.createElement('div');
                arrow.className = 'house-arrow';
                arrow.innerHTML = '💰<br><small>robbed</small>';
                housesElements[index].appendChild(arrow);
                
            } else if (action === 'skip') {
                valueDiv.classList.add('skipped-house');
                
                // Add X mark for skipped
                const skipMark = document.createElement('div');
                skipMark.className = 'house-arrow';
                skipMark.innerHTML = '❌<br><small>skipped</small>';
                housesElements[index].appendChild(skipMark);
            }
        }
    }
    
    // NEW: Perform Backtracking
    function performBacktracking() {
        backtrackingSteps.innerHTML = `
            <div class="alert alert-warning">
                <strong>🔍 Backtracking to Find Robbed Houses</strong>
            </div>
        `;
        
        let i = n - 1;
        let backtrackSteps = [];
        
        function performBacktrackStep() {
            if (i < 0) {
                // Backtracking completed
                backtrackingSteps.innerHTML += `
                    <div class="alert alert-success mt-2">
                        <strong>✅ Backtracking Complete!</strong>
                    </div>
                `;
                
                // Display final summary
                displayFinalSummary();
                return;
            }
            
            if (i === 0) {
                // First house
                if (robberDP[0] > 0) {
                    robberHouses.push(0);
                    backtrackingSteps.innerHTML += `
                        <div class="alert alert-success">
                            <strong>House 0:</strong> DP[0] = $${robberDP[0]} > 0 → <span class="badge bg-success">Robbed</span> house 0 ($${houses[0]})
                        </div>
                    `;
                }
                i = -1;
            } else if (robberDP[i] === robberDP[i-1]) {
                // We skipped this house
                backtrackingSteps.innerHTML += `
                    <div class="alert alert-warning">
                        <strong>House ${i}:</strong> DP[${i}] = DP[${i-1}] = $${robberDP[i]} → <span class="badge bg-warning text-dark">Skipped</span> house ${i}
                    </div>
                `;
                i--;
            } else {
                // We robbed this house
                robberHouses.push(i);
                backtrackingSteps.innerHTML += `
                    <div class="alert alert-success">
                        <strong>House ${i}:</strong> DP[${i}] ≠ DP[${i-1}] → <span class="badge bg-success">Robbed</span> house ${i} ($${houses[i]})
                    </div>
                `;
                i -= 2;
            }
            
            // Highlight current backtracking step
            highlightBacktrackStep(i + 1);
            
            setTimeout(performBacktrackStep, 1500);
        }
        
        // Start backtracking
        setTimeout(performBacktrackStep, 1000);
    }
    
    // NEW: Highlight Backtrack Step
    function highlightBacktrackStep(houseIndex) {
        const housesElements = housesContainer.querySelectorAll('.array-element');
        housesElements.forEach((element, idx) => {
            const valueDiv = element.querySelector('.element-value');
            valueDiv.classList.remove('dp-cell-highlight');
            
            if (idx === houseIndex) {
                valueDiv.classList.add('dp-cell-highlight');
            }
        });
    }
    
    // NEW: Display Final Summary
    function displayFinalSummary() {
        // Sort robbed houses in ascending order
        robberHouses.sort((a, b) => a - b);
        
        const totalValue = robberHouses.reduce((sum, idx) => sum + houses[idx], 0);
        
        // Create visual representation
        let visualHTML = '<div class="mt-3"><strong>Visual Representation:</strong></div><div class="row mt-2">';
        for (let j = 0; j < n; j++) {
            const isRobbed = robberHouses.includes(j);
            const icon = isRobbed ? '✅' : '❌';
            const status = isRobbed ? 'Robbed' : 'Skipped';
            const cardClass = isRobbed ? 'bg-success' : 'bg-secondary';
            
            visualHTML += `
                <div class="col-md-3 col-sm-6 mb-2">
                    <div class="card ${cardClass} bg-opacity-25">
                        <div class="card-body text-center p-2">
                            <h6>House ${j}</h6>
                            <span class="badge bg-primary">$${houses[j]}</span><br>
                            <span class="mt-1">${icon} ${status}</span>
                        </div>
                    </div>
                </div>
            `;
        }
        visualHTML += '</div>';
        
        robberSummary.innerHTML = `
            <h5 class="mb-3 text-center">🏆 FINAL RESULT</h5>
            <div class="row mb-3">
                <div class="col-md-6">
                    <div class="card bg-info bg-opacity-25">
                        <div class="card-body text-center">
                            <h6>Maximum Amount</h6>
                            <h3 class="text-success fw-bold">$${robberDP[n-1]}</h3>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card bg-info bg-opacity-25">
                        <div class="card-body text-center">
                            <h6>Houses Robbed</h6>
                            <h5>[${robberHouses.join(', ')}]</h5>
                        </div>
                    </div>
                </div>
            </div>
            <div class="alert alert-success">
                <strong>💰 Values Robbed:</strong> [${robberHouses.map(idx => houses[idx]).join(', ')}]<br>
                <strong>🏦 Total Value:</strong> $${totalValue}
            </div>
            ${visualHTML}
        `;
        
        // Show continue button
        continueButton.style.display = 'block';
        
        // Auto-return after 20 seconds
        const autoReturnTimer = setTimeout(() => {
            returnToOriginalAfterRobber();
        }, 20000);
        
        continueButton.addEventListener('click', () => {
            clearTimeout(autoReturnTimer);
            returnToOriginalAfterRobber();
        });
        
        _oplog.success(`House Robber completed: Maximum amount = $${robberDP[n-1]}`);
    }
    
    // Start the algorithm
    performRobberStep();
}

// NEW: Return to Original after House Robber
function returnToOriginalAfterRobber() {
    // Reset to original array
    myArray = [...originalArrayForRobber];
    originalArrayForRobber = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isHouseRobberRunning = false;
    robberHouses = [];
    robberDP = [];
    
    // Reset input group
    houseRobberGroup.style.display = 'none';
    houseValues.value = '';
    
    _oplog.info('House Robber completed - returned to original array');
    _notify.success('Returned to original array after House Robber');
}
// NEW: Maximum Subarray Sum with One Deletion Handler
function handleMaxSubarrayOneDeletion() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isMaxSubarrayOneDeletionRunning) {
        _notify.warning('Maximum subarray sum operation is already in progress');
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
        _notify.danger('Maximum subarray sum operation requires all array elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForMaxSubarray = [...myArray];
    isMaxSubarrayOneDeletionRunning = true;
    
    // Show visualization
    showMaxSubarrayOneDeletionVisualization();
}

// NEW: Show Maximum Subarray Sum with One Deletion Visualization
function showMaxSubarrayOneDeletionVisualization() {
    const container = document.createElement('div');
    container.className = 'dual-operation-container';
    container.innerHTML = `
        <div class="leetcode-title">LeetCode 1186: Maximum Subarray Sum with One Deletion</div>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalMaxSubarrayArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Problem:</strong> Find maximum sum of contiguous subarray allowing at most one element deletion</p>
            <p class="mb-0" id="maxSubarrayExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="maxSubarrayStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="maxSubarraySteps" style="max-height: 200px; overflow-y: auto;"></div>
        </div>
        
        <div class="row mt-3">
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Forward DP Array</div>
                    <div class="stats-value" id="forwardDPValue">-</div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Backward DP Array</div>
                    <div class="stats-value" id="backwardDPValue">-</div>
                </div>
            </div>
        </div>
        
        <div class="row mt-2">
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Maximum Sum</div>
                    <div class="stats-value" id="maxSumResult">0</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Optimal Subarray</div>
                    <div class="stats-value" id="optimalIndices">-</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Deleted Element</div>
                    <div class="stats-value" id="deletedIndex">None</div>
                </div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMaxSubarray" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    renderArrayInContainer(originalArrayForMaxSubarray, 'originalMaxSubarrayArray');
    
    // Use setTimeout to ensure DOM is rendered before animation starts
    setTimeout(() => {
        performMaxSubarrayOneDeletionAnimation();
    }, 100);
}

// NEW: Perform Maximum Subarray Sum with One Deletion Animation
function performMaxSubarrayOneDeletionAnimation() {
    const arrayContainer = document.getElementById('originalMaxSubarrayArray');
    const explanation = document.getElementById('maxSubarrayExplanation');
    const stepsContainer = document.getElementById('maxSubarraySteps');
    const forwardDPValue = document.getElementById('forwardDPValue');
    const backwardDPValue = document.getElementById('backwardDPValue');
    const maxSumResult = document.getElementById('maxSumResult');
    const optimalIndices = document.getElementById('optimalIndices');
    const deletedIndex = document.getElementById('deletedIndex');
    const continueButton = document.getElementById('continueAfterMaxSubarray');
    
    // Get array elements safely
    const elements = arrayContainer ? arrayContainer.querySelectorAll('.array-element') : [];
    
    if (elements.length === 0) {
        _notify.danger('Error: Array elements not found');
        isMaxSubarrayOneDeletionRunning = false;
        return;
    }
    
    const arr = originalArrayForMaxSubarray.map(val => parseFloat(val));
    const n = arr.length;
    let forward = new Array(n).fill(0);
    let backward = new Array(n).fill(0);
    
    // Clear any existing highlights
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        if (valueDiv) {
            valueDiv.className = 'element-value';
        }
    });
    
    // Handle small arrays
    if (n === 1) {
        explanation.innerHTML = `<strong>Single element array:</strong> Maximum sum = ${arr[0]}`;
        stepsContainer.innerHTML = `
            <div class="algorithm-step active">
                <strong>Step 1:</strong> Single element array - maximum sum is the element itself
            </div>
        `;
        maxSumResult.textContent = arr[0];
        optimalIndices.textContent = '0 to 0';
        deletedIndex.textContent = 'None';
        
        // Highlight the single element
        if (elements[0]) {
            const valueDiv = elements[0].querySelector('.element-value');
            if (valueDiv) {
                valueDiv.classList.add('max-subarray-highlight');
            }
        }
        
        completeMaxSubarrayOperation(arr[0], 0, 0, -1);
        return;
    }
    
    let forwardIndex = 0;
    let backwardIndex = n - 1;
    
    function highlightElement(index, className, duration = 800) {
        if (index < 0 || index >= elements.length || !elements[index]) {
            return;
        }
        
        const element = elements[index].querySelector('.element-value');
        if (!element) {
            return;
        }
        
        element.classList.add(className);
        
        if (duration > 0) {
            setTimeout(() => {
                if (element) {
                    element.classList.remove(className);
                }
            }, duration);
        }
    }
    
    function highlightSubarray(start, end, className, duration = 1500) {
        if (start < 0 || end >= elements.length || start > end) {
            return;
        }
        
        for (let i = start; i <= end; i++) {
            setTimeout(() => {
                if (i >= 0 && i < elements.length && elements[i]) {
                    const element = elements[i].querySelector('.element-value');
                    if (element) {
                        element.classList.add(className);
                    }
                }
            }, (i - start) * 200);
        }
        
        if (duration > 0) {
            setTimeout(() => {
                for (let i = start; i <= end; i++) {
                    if (i >= 0 && i < elements.length && elements[i]) {
                        const element = elements[i].querySelector('.element-value');
                        if (element) {
                            element.classList.remove(className);
                        }
                    }
                }
            }, duration);
        }
    }
    
    function addStep(message, isActive = true) {
        const stepDiv = document.createElement('div');
        stepDiv.className = `algorithm-step ${isActive ? 'active' : ''}`;
        stepDiv.innerHTML = `<strong>Step ${stepsContainer.children.length + 1}:</strong> ${message}`;
        stepsContainer.appendChild(stepDiv);
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }
    
    function performForwardStep() {
        if (forwardIndex >= n) {
            // Forward calculation complete
            forwardDPValue.textContent = `[${forward.join(', ')}]`;
            addStep(`Forward DP calculation complete: [${forward.join(', ')}]`, true);
            explanation.innerHTML = 'Forward DP array calculated. Starting backward DP calculation...';
            
            // Start backward calculation
            setTimeout(performBackwardStep, 1500);
            return;
        }
        
        if (forwardIndex === 0) {
            forward[0] = arr[0];
            explanation.innerHTML = `Calculating forward[0] = arr[0] = ${arr[0]}`;
            addStep(`forward[0] = arr[0] = ${arr[0]}`, true);
            
            highlightElement(0, 'forward-sum-highlight');
            
            forwardIndex++;
            setTimeout(performForwardStep, 1500);
        } else {
            const prev = forward[forwardIndex - 1];
            const candidate = prev + arr[forwardIndex];
            forward[forwardIndex] = Math.max(arr[forwardIndex], candidate);
            
            explanation.innerHTML = `Calculating forward[${forwardIndex}] = max(arr[${forwardIndex}]=${arr[forwardIndex]}, forward[${forwardIndex-1}]+arr[${forwardIndex}]=${candidate}) = ${forward[forwardIndex]}`;
            addStep(`forward[${forwardIndex}] = max(${arr[forwardIndex]}, ${candidate}) = ${forward[forwardIndex]}`, true);
            
            // Highlight current and previous elements
            highlightElement(forwardIndex - 1, 'forward-sum-highlight', 1200);
            setTimeout(() => {
                highlightElement(forwardIndex, 'forward-sum-highlight', 800);
            }, 400);
            
            forwardIndex++;
            setTimeout(performForwardStep, 1800);
        }
    }
    
    function performBackwardStep() {
        if (backwardIndex < 0) {
            // Backward calculation complete
            backwardDPValue.textContent = `[${backward.join(', ')}]`;
            addStep(`Backward DP calculation complete: [${backward.join(', ')}]`, true);
            explanation.innerHTML = 'Both DP arrays calculated. Finding maximum subarray...';
            
            // Start finding maximum
            setTimeout(findMaximumSubarray, 1500);
            return;
        }
        
        if (backwardIndex === n - 1) {
            backward[n - 1] = arr[n - 1];
            explanation.innerHTML = `Calculating backward[${n-1}] = arr[${n-1}] = ${arr[n-1]}`;
            addStep(`backward[${n-1}] = arr[${n-1}] = ${arr[n-1]}`, true);
            
            highlightElement(n - 1, 'backward-sum-highlight');
            
            backwardIndex--;
            setTimeout(performBackwardStep, 1500);
        } else {
            const next = backward[backwardIndex + 1];
            const candidate = next + arr[backwardIndex];
            backward[backwardIndex] = Math.max(arr[backwardIndex], candidate);
            
            explanation.innerHTML = `Calculating backward[${backwardIndex}] = max(arr[${backwardIndex}]=${arr[backwardIndex]}, backward[${backwardIndex+1}]+arr[${backwardIndex}]=${candidate}) = ${backward[backwardIndex]}`;
            addStep(`backward[${backwardIndex}] = max(${arr[backwardIndex]}, ${candidate}) = ${backward[backwardIndex]}`, true);
            
            // Highlight current and next elements
            highlightElement(backwardIndex + 1, 'backward-sum-highlight', 1200);
            setTimeout(() => {
                highlightElement(backwardIndex, 'backward-sum-highlight', 800);
            }, 400);
            
            backwardIndex--;
            setTimeout(performBackwardStep, 1800);
        }
    }
    
    function findMaximumSubarray() {
        // Clear all highlights first
        elements.forEach(el => {
            const valueDiv = el.querySelector('.element-value');
            if (valueDiv) {
                valueDiv.className = 'element-value';
            }
        });
        
        // Step 1: Find maximum with no deletion
        explanation.innerHTML = 'Step 1: Finding maximum subarray with NO deletion...';
        
        let maxNoDeletion = forward[0];
        let maxNoDeletionIdx = 0;
        for (let i = 1; i < n; i++) {
            if (forward[i] > maxNoDeletion) {
                maxNoDeletion = forward[i];
                maxNoDeletionIdx = i;
            }
        }
        
        // Find the actual subarray for maxNoDeletion
        let start = maxNoDeletionIdx;
        let currentSum = arr[start];
        while (start > 0 && forward[start] === currentSum && forward[start-1] > 0) {
            start--;
            currentSum += arr[start];
        }
        
        addStep(`Maximum with NO deletion: ${maxNoDeletion} (indices ${start} to ${maxNoDeletionIdx})`, true);
        
        // Highlight the no-deletion subarray
        highlightSubarray(start, maxNoDeletionIdx, 'max-subarray-highlight', 2500);
        
        setTimeout(() => {
            // Step 2: Find maximum with one deletion
            explanation.innerHTML = 'Step 2: Finding maximum subarray with ONE deletion...';
            
            let maxWithDeletion = -Infinity;
            let bestDeleteIdx = -1;
            let bestLeftIdx = -1;
            let bestRightIdx = -1;
            
            // Check each possible deletion
            for (let i = 0; i < n; i++) {
                let leftMax = (i > 0) ? forward[i-1] : 0;
                let rightMax = (i < n-1) ? backward[i+1] : 0;
                let deletionSum = leftMax + rightMax;
                
                if (deletionSum > maxWithDeletion) {
                    maxWithDeletion = deletionSum;
                    bestDeleteIdx = i;
                    
                    // Find left subarray
                    bestLeftIdx = (i > 0) ? i-1 : -1;
                    if (bestLeftIdx !== -1) {
                        while (bestLeftIdx > 0 && forward[bestLeftIdx] === arr[bestLeftIdx] + forward[bestLeftIdx-1]) {
                            bestLeftIdx--;
                        }
                    }
                    
                    // Find right subarray
                    bestRightIdx = (i < n-1) ? i+1 : -1;
                    if (bestRightIdx !== -1) {
                        while (bestRightIdx < n-1 && backward[bestRightIdx] === arr[bestRightIdx] + backward[bestRightIdx+1]) {
                            bestRightIdx++;
                        }
                    }
                }
            }
            
            // Show element value with deletion
            const deleteValue = bestDeleteIdx !== -1 ? arr[bestDeleteIdx] : null;
            const deleteDisplay = bestDeleteIdx !== -1 ? `(delete ${deleteValue} at index ${bestDeleteIdx})` : '';
            addStep(`Maximum with ONE deletion: ${maxWithDeletion} ${deleteDisplay}`, true);
            
            // Clear highlights and show deletion subarray
            setTimeout(() => {
                elements.forEach(el => {
                    const valueDiv = el.querySelector('.element-value');
                    if (valueDiv) {
                        valueDiv.className = 'element-value';
                    }
                });
                
                if (bestDeleteIdx !== -1 && bestDeleteIdx < elements.length) {
                    // Highlight deleted element
                    highlightElement(bestDeleteIdx, 'deletion-highlight', 2000);
                    
                    // Highlight left subarray
                    if (bestLeftIdx !== -1 && bestLeftIdx < bestDeleteIdx) {
                        highlightSubarray(bestLeftIdx, bestDeleteIdx - 1, 'max-subarray-highlight', 0);
                    }
                    
                    // Highlight right subarray
                    if (bestRightIdx !== -1 && bestRightIdx > bestDeleteIdx) {
                        setTimeout(() => {
                            highlightSubarray(bestDeleteIdx + 1, bestRightIdx, 'max-subarray-highlight', 0);
                        }, 800);
                    }
                }
                
                setTimeout(() => {
                    // Step 3: Compare both options
                    explanation.innerHTML = 'Step 3: Comparing both options...';
                    
                    const finalMax = Math.max(maxNoDeletion, maxWithDeletion);
                    let finalStart, finalEnd, finalDeleteIdx;
                    
                    if (finalMax === maxNoDeletion && maxNoDeletion >= maxWithDeletion) {
                        // No deletion is better or equal
                        finalStart = start;
                        finalEnd = maxNoDeletionIdx;
                        finalDeleteIdx = -1;
                        addStep(`NO deletion is better: ${maxNoDeletion} >= ${maxWithDeletion}`, true);
                    } else {
                        // Deletion is better
                        finalStart = bestLeftIdx;
                        finalEnd = bestRightIdx;
                        finalDeleteIdx = bestDeleteIdx;
                        addStep(`ONE deletion is better: ${maxWithDeletion} > ${maxNoDeletion}`, true);
                    }
                    
                    // Clear all highlights
                    elements.forEach(el => {
                        const valueDiv = el.querySelector('.element-value');
                        if (valueDiv) {
                            valueDiv.className = 'element-value';
                        }
                    });
                    
                    // Show final result
                    setTimeout(() => {
                        explanation.innerHTML = `<strong>Final Result:</strong> Maximum sum = ${finalMax}`;
                        
                        if (finalDeleteIdx !== -1 && finalDeleteIdx < elements.length) {
                            const deleteVal = arr[finalDeleteIdx];
                            addStep(`Optimal solution: Delete ${deleteVal} at index ${finalDeleteIdx}, take subarray [${finalStart}, ${finalEnd}]`, true);
                            
                            // Highlight deleted element
                            highlightElement(finalDeleteIdx, 'deletion-highlight', 0);
                            
                            // Highlight final subarray (excluding deleted element)
                            let highlightDelay = 0;
                            for (let i = finalStart; i <= finalEnd; i++) {
                                if (i !== finalDeleteIdx && i >= 0 && i < elements.length) {
                                    setTimeout(() => {
                                        const element = elements[i].querySelector('.element-value');
                                        if (element) {
                                            element.classList.add('max-subarray-highlight');
                                        }
                                    }, highlightDelay * 300);
                                    highlightDelay++;
                                }
                            }
                        } else {
                            addStep(`Optimal solution: No deletion needed, subarray [${finalStart}, ${finalEnd}]`, true);
                            highlightSubarray(finalStart, finalEnd, 'max-subarray-highlight', 0);
                        }
                        
                        // Update result display
                        maxSumResult.textContent = finalMax;
                        optimalIndices.textContent = `${finalStart} to ${finalEnd}`;
                        deletedIndex.textContent = finalDeleteIdx === -1 ? 'None' : `${arr[finalDeleteIdx]} at index ${finalDeleteIdx}`;
                        
                        completeMaxSubarrayOperation(finalMax, finalStart, finalEnd, finalDeleteIdx);
                    }, 1500);
                }, 2500);
            }, 1500);
        }, 3000);
    }
    
    // Start the algorithm
    setTimeout(performForwardStep, 1000);
}

// NEW: Complete Maximum Subarray Operation
function completeMaxSubarrayOperation(maxSum, start, end, deleteIdx) {
    const continueButton = document.getElementById('continueAfterMaxSubarray');
    const explanation = document.getElementById('maxSubarrayExplanation');
    const arr = originalArrayForMaxSubarray.map(val => parseFloat(val));
    
    // Show element value with deletion in completion message
    const deleteDisplay = deleteIdx !== -1 ? `(deleted ${arr[deleteIdx]} at index ${deleteIdx})` : '(no deletion)';
    explanation.innerHTML = `<strong>Algorithm Completed!</strong> Maximum sum = ${maxSum} ${deleteDisplay}`;
    
    if (continueButton) {
        continueButton.style.display = 'block';
        
        // Auto-return after 20 seconds
        const autoReturnTimer = setTimeout(() => {
            returnToOriginalAfterMaxSubarray();
        }, 20000);
        
        continueButton.addEventListener('click', () => {
            clearTimeout(autoReturnTimer);
            returnToOriginalAfterMaxSubarray();
        });
    }
}

// NEW: Return to Original after Maximum Subarray Operation
function returnToOriginalAfterMaxSubarray() {
    // Reset to original array
    myArray = [...originalArrayForMaxSubarray];
    originalArrayForMaxSubarray = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMaxSubarrayOneDeletionRunning = false;
    
    _oplog.info('Maximum subarray sum with one deletion operation completed');
    _notify.success('Returned to original array after maximum subarray sum operation');
}
// NEW: Maximum Length of Pair Chain Handler
function handleMaxPairChain() {
    if (isPairChainRunning) {
        _notify.warning('Pair chain operation is already in progress');
        return;
    }
    
    // Reset arrays
    pairArray = [];
    pairChainResults = [];
    
    // Show input group
    pairInputGroup.style.display = 'block';
    pairCountInput.focus();
    
    // Hide perform button initially
    performPairChainBtn.style.display = 'none';
    
    _oplog.info('Started maximum pair chain length operation');
    _notify.info('Enter the number of pairs you want to analyze');
}

// NEW: Confirm Pair Count Handler
function handleConfirmPairCount() {
    const count = parseInt(pairCountInput.value);
    
    if (isNaN(count) || count < 1 || count > 20) {
        _notify.danger('Please enter a valid number between 1 and 20');
        pairCountInput.focus();
        return;
    }
    
    // Create input fields for pairs
    pairsInputs.innerHTML = '<label class="form-label">Enter Pairs in format [a,b]:</label>';
    for (let i = 0; i < count; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Pair ${i + 1}</span>
            <input type="text" class="form-control pair-input" 
                   placeholder="[a,b] e.g., [1,2]" data-index="${i}">
        `;
        pairsInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for pair inputs
    const pairInputs = pairsInputs.querySelectorAll('.pair-input');
    pairInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('pair-input')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Show perform button
    performPairChainBtn.style.display = 'block';
    
    _notify.show(`Enter ${count} pairs in the format [a, b] (e.g., [1,2])`, 'success');
    _oplog.info(`Number of pairs set to ${count}`);
}

// NEW: Perform Pair Chain Handler
// NEW: Maximum Length of Pair Chain Handler
function handleMaxPairChain() {
    if (isPairChainRunning) {
        _notify.warning('Pair chain operation is already in progress');
        return;
    }
    
    // Reset arrays
    pairArray = [];
    pairChainResults = [];
    
    // Show input group
    pairInputGroup.style.display = 'block';
    pairCountInput.focus();
    
    // Hide perform button initially
    performPairChainBtn.style.display = 'none';
    
    _oplog.info('Started maximum pair chain length operation');
    _notify.info('Enter the number of pairs you want to analyze. Negative numbers are allowed.');
}

// NEW: Confirm Pair Count Handler
function handleConfirmPairCount() {
    const count = parseInt(pairCountInput.value);
    
    if (isNaN(count) || count < 1 || count > 20) {
        _notify.danger('Please enter a valid number between 1 and 20');
        pairCountInput.focus();
        return;
    }
    
    // Create input fields for pairs
    pairsInputs.innerHTML = '<label class="form-label">Enter Pairs in format [a,b]:</label>';
    for (let i = 0; i < count; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Pair ${i + 1}</span>
            <input type="text" class="form-control pair-input" 
                   placeholder="[a,b] e.g., [-1,2] or [1,2]" data-index="${i}">
        `;
        pairsInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for pair inputs
    const pairInputs = pairsInputs.querySelectorAll('.pair-input');
    pairInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('pair-input')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Show perform button
    performPairChainBtn.style.display = 'block';
    
    _notify.show(`Enter ${count} pairs in the format [a, b] (e.g., [-1,2] or [1,2]) - Negative numbers allowed`, 'success');
    _oplog.info(`Number of pairs set to ${count}`);
}

// NEW: Perform Pair Chain Handler
function handlePerformPairChain() {
    // Collect pair inputs
    const pairInputs = document.querySelectorAll('.pair-input');
    pairArray = [];
    
    for (let i = 0; i < pairInputs.length; i++) {
        const input = pairInputs[i].value.trim();
        if (input === '') {
            _notify.danger(`Please enter all pairs. Missing pair at position ${i + 1}`);
            pairInputs[i].focus();
            return;
        }
        
        // Parse pair input (format: [a,b]) - UPDATED TO ACCEPT NEGATIVE NUMBERS
        const match = input.match(/\[(-?\d+)\s*,\s*(-?\d+)\]/);
        if (!match) {
            _notify.show(`Invalid format for pair ${i + 1}. Use format [a, b] where a and b can be negative (e.g., [-1,2] or [1,2])`, 'danger');
            pairInputs[i].focus();
            return;
        }
        
        const a = parseInt(match[1]);
        const b = parseInt(match[2]);
        
        if (a >= b) {
            _notify.danger(`For pair ${i + 1}: a (${a}) must be less than b (${b})`);
            pairInputs[i].focus();
            return;
        }
        
        pairArray.push([a, b]);
    }
    
    if (pairArray.length === 0) {
        _notify.warning('No valid pairs entered');
        return;
    }
    
    // Store original array
    originalArrayForPairChain = [...myArray];
    
    // Hide input group
    pairInputGroup.style.display = 'none';
    
    // Start pair chain visualization
    showPairChainVisualization();
}

// NEW: Cancel Pair Chain Handler
function handleCancelPairChain() {
    pairInputGroup.style.display = 'none';
    pairCountInput.value = '';
    pairsInputs.innerHTML = '';
    performPairChainBtn.style.display = 'none';
    
    pairArray = [];
    pairChainResults = [];
    
    _oplog.info('Cancelled pair chain operation');
    _notify.info('Pair chain operation cancelled');
}

// NEW: Show Pair Chain Visualization
function showPairChainVisualization() {
    isPairChainRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Maximum Length of Pair Chain</h5>
        
        <div class="mb-3">
            <div class="array-label">Input Pairs</div>
            <div class="pair-container" id="pairContainer"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Dynamic Programming approach to find longest chain where b < c in [a,b] and [c,d]</p>
            <p class="mb-2"><strong>Note:</strong> Both a and b can be negative numbers. Only requirement: a < b</p>
            <p class="mb-0" id="pairChainExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="pairChainStepsContainer">
            <h6 class="text-center">Dynamic Programming Steps</h6>
            <div class="steps-container" id="pairChainSteps"></div>
        </div>
        
        <div class="table-container mt-3">
            <table class="pair-table">
                <thead>
                    <tr>
                        <th>Pair</th>
                        <th>DP Value</th>
                        <th>Chain</th>
                    </tr>
                </thead>
                <tbody id="dpTableBody"></tbody>
            </table>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Chain Length</div>
            <div class="stats-value" id="maxChainLength">0</div>
        </div>
        
        <div class="mb-3" id="chainVisualizationContainer" style="display: none;">
            <div class="array-label">Longest Chain Found</div>
            <div class="pair-chain-container" id="longestChainContainer"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPairChain" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display the input pairs
    renderPairs(pairArray);
    
    // Start DP algorithm animation
    performPairChainAlgorithm();
}

// NEW: Render Pairs Function
function renderPairs(pairs) {
    const container = document.getElementById('pairContainer');
    container.innerHTML = '';
    
    pairs.forEach((pair, index) => {
        const pairElement = document.createElement('div');
        pairElement.className = 'pair-element';
        pairElement.dataset.index = index;
        pairElement.innerHTML = `
            <div class="pair-value">[${pair[0]}, ${pair[1]}]</div>
            <div class="pair-index">Pair ${index}</div>
        `;
        container.appendChild(pairElement);
    });
}

// NEW: Perform Pair Chain Algorithm with Animation
function performPairChainAlgorithm() {
    const explanation = document.getElementById('pairChainExplanation');
    const stepsContainer = document.getElementById('pairChainSteps');
    const dpTableBody = document.getElementById('dpTableBody');
    const maxChainLength = document.getElementById('maxChainLength');
    const chainVisualizationContainer = document.getElementById('chainVisualizationContainer');
    const longestChainContainer = document.getElementById('longestChainContainer');
    const continueButton = document.getElementById('continueAfterPairChain');
    
    // Create a copy of pairs and sort by first element
    const pairs = [...pairArray];
    
    // Step 1: Sort pairs by first element
    explanation.innerHTML = 'Step 1: Sorting pairs by first element...';
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 1:</strong> Sorting pairs by first element (a)
        </div>
    `;
    
    // Highlight all pairs
    const pairElements = document.querySelectorAll('.pair-element');
    pairElements.forEach(el => {
        el.classList.add('pair-active');
    });
    
    setTimeout(() => {
        // Sort the pairs
        pairs.sort((a, b) => a[0] - b[0]);
        
        // Update display with sorted pairs
        renderPairs(pairs);
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 1 Complete:</strong> Pairs sorted: ${pairs.map(p => `[${p[0]},${p[1]}]`).join(', ')}
            </div>
        `;
        
        // Remove highlights
        pairElements.forEach(el => {
            el.classList.remove('pair-active');
        });
        
        // Initialize DP table
        const n = pairs.length;
        const dp = new Array(n).fill(1);
        const chains = new Array(n).fill([]);
        
        // Initialize table display
        dpTableBody.innerHTML = '';
        for (let i = 0; i < n; i++) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>[${pairs[i][0]}, ${pairs[i][1]}]</td>
                <td class="dp-cell-${i}">1</td>
                <td class="chain-cell-${i}">[${pairs[i][0]},${pairs[i][1]}]</td>
            `;
            dpTableBody.appendChild(row);
        }
        
        explanation.innerHTML = 'Step 2: Initialized DP array with all 1s';
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 2:</strong> Initialize DP array: dp = [${dp.join(', ')}]
            </div>
        `;
        
        // Highlight all DP cells
        for (let i = 0; i < n; i++) {
            const cell = document.querySelector(`.dp-cell-${i}`);
            cell.classList.add('dp-highlight');
        }
        
        setTimeout(() => {
            // Remove initial highlights
            for (let i = 0; i < n; i++) {
                const cell = document.querySelector(`.dp-cell-${i}`);
                cell.classList.remove('dp-highlight');
            }
            
            // Start DP computation
            performDPComputation(pairs, dp, chains, 0);
        }, 1500);
    }, 2000);
    
    // NEW: Perform DP Computation with Animation
    function performDPComputation(pairs, dp, chains, i) {
        if (i >= pairs.length) {
            // DP computation completed
            const maxLength = Math.max(...dp);
            const maxIndex = dp.indexOf(maxLength);
            
            explanation.innerHTML = `<strong>DP Computation Completed!</strong> Maximum chain length found.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final Step:</strong> DP computation completed. Maximum value = ${maxLength}
                </div>
            `;
            
            // Highlight the maximum value
            const maxCell = document.querySelector(`.dp-cell-${maxIndex}`);
            maxCell.classList.add('chain-highlight');
            
            maxChainLength.textContent = maxLength;
            
            // Show longest chain
            showLongestChain(pairs, dp, maxIndex);
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterPairChain();
            }, 20000);
            
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', returnToOriginalAfterPairChain);
            
            return;
        }
        
        if (i === 0) {
            // First element
            explanation.innerHTML = `Starting DP computation...`;
            setTimeout(() => {
                performDPComputation(pairs, dp, chains, i + 1);
            }, 1000);
            return;
        }
        
        explanation.innerHTML = `Computing dp[${i}] for pair [${pairs[i][0]},${pairs[i][1]}]`;
        
        // Highlight current pair
        const currentPairElement = document.querySelector(`.pair-element[data-index="${i}"]`);
        currentPairElement.classList.add('pair-chain-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${i + 2}:</strong> Computing dp[${i}] for pair [${pairs[i][0]},${pairs[i][1]}]
            </div>
        `;
        
        setTimeout(() => {
            let bestChain = [pairs[i]];
            let bestLength = 1;
            
            // Check all previous pairs
            performPreviousPairsCheck(pairs, dp, chains, i, 0, bestChain, bestLength);
        }, 1500);
    }
    
    // NEW: Check Previous Pairs with Animation
    function performPreviousPairsCheck(pairs, dp, chains, i, j, bestChain, bestLength) {
        if (j >= i) {
            // All previous pairs checked
            dp[i] = bestLength;
            chains[i] = bestChain;
            
            // Update DP table
            const dpCell = document.querySelector(`.dp-cell-${i}`);
            const chainCell = document.querySelector(`.chain-cell-${i}`);
            
            dpCell.textContent = bestLength;
            dpCell.classList.add('dp-highlight');
            
            chainCell.textContent = bestChain.map(p => `[${p[0]},${p[1]}]`).join(' → ');
            chainCell.classList.add('chain-highlight');
            
            explanation.innerHTML = `dp[${i}] = ${bestLength}, Chain: ${bestChain.map(p => `[${p[0]},${p[1]}]`).join(' → ')}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Result:</strong> dp[${i}] = ${bestLength} (Chain length)
                </div>
            `;
            
            // Remove current pair highlight
            const currentPairElement = document.querySelector(`.pair-element[data-index="${i}"]`);
            currentPairElement.classList.remove('pair-chain-current');
            
            setTimeout(() => {
                // Remove highlights
                dpCell.classList.remove('dp-highlight');
                chainCell.classList.remove('chain-highlight');
                
                // Move to next i
                performDPComputation(pairs, dp, chains, i + 1);
            }, 2000);
            
            return;
        }
        
        explanation.innerHTML = `Checking if pair [${pairs[j][0]},${pairs[j][1]}] can chain with [${pairs[i][0]},${pairs[i][1]}]`;
        
        // Highlight both pairs being compared
        const pairJElement = document.querySelector(`.pair-element[data-index="${j}"]`);
        const pairIElement = document.querySelector(`.pair-element[data-index="${i}"]`);
        
        pairJElement.classList.add('pair-chain-compatible');
        pairIElement.classList.add('pair-chain-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Check:</strong> Compare [${pairs[j][0]},${pairs[j][1]}] with [${pairs[i][0]},${pairs[i][1]}]
                - Checking if ${pairs[j][1]} < ${pairs[i][0]}
            </div>
        `;
        
        setTimeout(() => {
            // Check compatibility condition: b < c where [a,b] is pair j and [c,d] is pair i
            if (pairs[j][1] < pairs[i][0]) {
                // They can chain!
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>✓ Compatible:</strong> ${pairs[j][1]} < ${pairs[i][0]} - Can chain!
                        Current dp[${j}] = ${dp[j]}, New chain length would be ${dp[j] + 1}
                    </div>
                `;
                
                // Highlight compatible connection
                pairJElement.classList.remove('pair-chain-compatible');
                pairJElement.classList.add('pair-chain-included');
                
                if (dp[j] + 1 > bestLength) {
                    bestLength = dp[j] + 1;
                    bestChain = [...chains[j], pairs[i]];
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>New Best:</strong> Updated chain length to ${bestLength}
                        </div>
                    `;
                }
                
                setTimeout(() => {
                    pairJElement.classList.remove('pair-chain-included');
                    performPreviousPairsCheck(pairs, dp, chains, i, j + 1, bestChain, bestLength);
                }, 1500);
            } else {
                // Cannot chain
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>✗ Not Compatible:</strong> ${pairs[j][1]} >= ${pairs[i][0]} - Cannot chain
                    </div>
                `;
                
                pairJElement.classList.remove('pair-chain-compatible');
                
                setTimeout(() => {
                    performPreviousPairsCheck(pairs, dp, chains, i, j + 1, bestChain, bestLength);
                }, 1000);
            }
        }, 1500);
    }
}

// NEW: Show Longest Chain Visualization
function showLongestChain(pairs, dp, maxIndex) {
    const chainVisualizationContainer = document.getElementById('chainVisualizationContainer');
    const longestChainContainer = document.getElementById('longestChainContainer');
    
    // Find the longest chain by backtracking
    let maxLength = Math.max(...dp);
    let chain = [];
    
    // Backtrack to find the chain
    for (let i = maxIndex; i >= 0 && maxLength > 0; i--) {
        if (dp[i] === maxLength) {
            chain.unshift(pairs[i]);
            maxLength--;
        }
    }
    
    // Show the visualization container
    chainVisualizationContainer.style.display = 'block';
    
    // Display the chain
    longestChainContainer.innerHTML = '';
    
    chain.forEach((pair, index) => {
        const pairElement = document.createElement('div');
        pairElement.className = 'pair-element pair-chain-included';
        pairElement.innerHTML = `
            <div class="pair-value">[${pair[0]}, ${pair[1]}]</div>
            <div class="pair-index">Step ${index + 1}</div>
        `;
        longestChainContainer.appendChild(pairElement);
        
        // Add connector arrow if not the last element
        if (index < chain.length - 1) {
            const connector = document.createElement('div');
            connector.className = 'pair-connector';
            connector.innerHTML = '<i class="fas fa-arrow-right"></i>';
            longestChainContainer.appendChild(connector);
            
            // Add animated line
            const line = document.createElement('div');
            line.className = 'pair-chain-line';
            longestChainContainer.appendChild(line);
        }
    });
    
    const explanation = document.getElementById('pairChainExplanation');
    explanation.innerHTML = `<strong>Longest Chain Found:</strong> ${chain.length} pairs: ${chain.map(p => `[${p[0]},${p[1]}]`).join(' → ')}`;
}

// NEW: Return to Original after Pair Chain
function returnToOriginalAfterPairChain() {
    // Reset to original array
    myArray = [...originalArrayForPairChain];
    originalArrayForPairChain = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPairChainRunning = false;
    
    // Clear all pair-related data
    pairArray = [];
    pairChainResults = [];
    
    // Reset input groups
    pairInputGroup.style.display = 'none';
    pairCountInput.value = '';
    pairsInputs.innerHTML = '';
    performPairChainBtn.style.display = 'none';
    
    _oplog.info('Pair chain operation completed - returned to original array');
    _notify.success('Returned to original array after pair chain operation');
}
// Helper function to render array in specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = '<div class="array-empty-state">No elements to display</div>';
        return;
    }
    
    array.forEach((value, index) => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'array-element slide-in';
        elementDiv.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(elementDiv);
    });
}
// NEW: Arithmetic Slices Handler
function handleArithmeticSlices() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length < 3) {
        _notify.warning('Array must have at least 3 elements for arithmetic slices');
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
        _notify.danger('Arithmetic slices require all array elements to be numbers');
        return;
    }
    
    if (isArithmeticSlicesRunning) {
        _notify.warning('Arithmetic slices operation is already in progress');
        return;
    }
    
    isArithmeticSlicesRunning = true;
    
    // Store original array
    originalArrayForArithmetic = [...myArray];
    
    // Show arithmetic slices visualization
    showArithmeticSlicesVisualization();
}
// NEW: Show Arithmetic Slices Visualization
function showArithmeticSlicesVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Arithmetic Slices Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalArithmeticArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Arithmetic Slices:</strong> Find all contiguous subarrays with at least 3 elements where the difference between consecutive elements is constant</p>
            <p class="mb-0" id="arithmeticExplanation">Initializing arithmetic slices algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="arithmeticStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="arithmeticSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Arithmetic Slices Found</div>
            <div class="stats-value" id="arithmeticSlicesCount">0</div>
        </div>
        
        <div class="arithmetic-results mt-3" id="arithmeticResults" style="display: none;">
            <h6 class="text-center">Arithmetic Slices Found</h6>
            <div id="arithmeticSlicesList" class="mt-2"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterArithmetic" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForArithmetic, 'originalArithmeticArray');
    
    performArithmeticSlicesAlgorithm();
}
// NEW: Perform Arithmetic Slices Algorithm with Animation
function performArithmeticSlicesAlgorithm() {
    const arrayContainer = document.getElementById('originalArithmeticArray');
    const explanation = document.getElementById('arithmeticExplanation');
    const stepsContainer = document.getElementById('arithmeticSteps');
    const arithmeticSlicesCount = document.getElementById('arithmeticSlicesCount');
    const arithmeticResults = document.getElementById('arithmeticResults');
    const arithmeticSlicesList = document.getElementById('arithmeticSlicesList');
    const continueButton = document.getElementById('continueAfterArithmetic');
    
    const arr = originalArrayForArithmetic.map(val => parseFloat(val));
    const n = arr.length;
    let totalSlices = 0;
    let currentLength = 2; // Start with 2 elements
    let allSlices = [];
    let currentSliceStart = 0;
    let step = 0;
    
    // Clear results
    arithmeticSlicesList.innerHTML = '';
    
    function performAlgorithmStep(i) {
        if (i >= n) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Found ${totalSlices} arithmetic slices.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total arithmetic slices = ${totalSlices}
                </div>
            `;
            
            arithmeticSlicesCount.textContent = totalSlices;
            
            // Show all found slices
            if (totalSlices > 0) {
                arithmeticResults.style.display = 'block';
                
                // Group slices by length for better display
                const groupedSlices = {};
                allSlices.forEach(slice => {
                    const length = slice.end - slice.start + 1;
                    if (!groupedSlices[length]) {
                        groupedSlices[length] = [];
                    }
                    groupedSlices[length].push(slice);
                });
                
                // Display grouped slices
                Object.keys(groupedSlices).sort((a, b) => b - a).forEach(length => {
                    const slices = groupedSlices[length];
                    const sliceGroup = document.createElement('div');
                    sliceGroup.className = 'mb-3';
                    sliceGroup.innerHTML = `<strong>Length ${length} slices (${slices.length}):</strong>`;
                    
                    slices.forEach((slice, idx) => {
                        const sliceValues = arr.slice(slice.start, slice.end + 1);
                        const sliceElement = document.createElement('div');
                        sliceElement.className = 'arithmetic-slice-item d-inline-block';
                        sliceElement.textContent = `[${sliceValues.join(', ')}]`;
                        sliceElement.title = `Indices: ${slice.start} to ${slice.end}`;
                        sliceElement.style.cursor = 'pointer';
                        
                        // Add click to highlight the slice
                        sliceElement.addEventListener('click', () => {
                            highlightArithmeticSlice(slice.start, slice.end);
                        });
                        
                        sliceGroup.appendChild(sliceElement);
                        if (idx < slices.length - 1) {
                            sliceGroup.appendChild(document.createTextNode(' '));
                        }
                    });
                    
                    arithmeticSlicesList.appendChild(sliceGroup);
                });
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterArithmetic();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterArithmetic);
            
            return;
        }
        
        step++;
        
        if (i < 2) {
            // Initialize steps
            if (i === 0) {
                explanation.innerHTML = `Step ${step}: Initialize algorithm. Array has ${n} elements.`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}:</strong> Starting arithmetic slices detection
                    </div>
                `;
                
                // Highlight first two elements
                const elements = arrayContainer.querySelectorAll('.array-element');
                elements[0].querySelector('.element-value').classList.add('arithmetic-slice-start');
                elements[1].querySelector('.element-value').classList.add('arithmetic-slice-middle');
                
                setTimeout(() => {
                    performAlgorithmStep(i + 1);
                }, 1000);
                
            } else if (i === 1) {
                explanation.innerHTML = `Step ${step}: Need at least 3 elements for arithmetic slices.`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}:</strong> Minimum 3 elements required for arithmetic slices
                    </div>
                `;
                
                setTimeout(() => {
                    performAlgorithmStep(i + 1);
                }, 1000);
            }
            
            return;
        }
        
        // Check if current three elements form an arithmetic sequence
        const diff1 = arr[i-1] - arr[i-2];
        const diff2 = arr[i] - arr[i-1];
        const isArithmetic = diff1 === diff2;
        
        // Highlight the three elements being checked
        const elements = arrayContainer.querySelectorAll('.array-element');
        
        // Clear previous current highlights
        elements.forEach(el => {
            el.querySelector('.element-value').classList.remove('arithmetic-slice-current');
        });
        
        // Highlight current three elements
        for (let j = i-2; j <= i; j++) {
            const element = elements[j].querySelector('.element-value');
            if (j === i-2) element.classList.add('arithmetic-slice-start');
            if (j === i-1) element.classList.add('arithmetic-slice-middle');
            if (j === i) element.classList.add('arithmetic-slice-end');
        }
        
        elements[i].querySelector('.element-value').classList.add('arithmetic-slice-current');
        
        explanation.innerHTML = `Step ${step}: Checking indices ${i-2}, ${i-1}, ${i}: differences ${diff1} and ${diff2}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${isArithmetic ? 'active' : ''}">
                <strong>Step ${step}:</strong> Check arr[${i-2}]=${arr[i-2]}, arr[${i-1}]=${arr[i-1]}, arr[${i}]=${arr[i]}<br>
                Difference1: ${arr[i-1]} - ${arr[i-2]} = ${diff1}<br>
                Difference2: ${arr[i]} - ${arr[i-1]} = ${diff2}<br>
                ${isArithmetic ? '✓ Arithmetic sequence found!' : '✗ Not arithmetic'}
            </div>
        `;
        
        setTimeout(() => {
            if (isArithmetic) {
                // Extend the arithmetic sequence
                currentLength++;
                
                // For each new element added, it creates (currentLength - 2) new arithmetic slices
                const newSlices = currentLength - 2;
                totalSlices += newSlices;
                
                // Add all new slices to the list
                for (let start = i - currentLength + 1; start <= i - 2; start++) {
                    const slice = { start: start, end: i };
                    allSlices.push(slice);
                    
                    // Highlight the slice
                    highlightArithmeticSliceTemporarily(start, i);
                }
                
                explanation.innerHTML = `Step ${step}: Extended arithmetic sequence to length ${currentLength}. Added ${newSlices} new slices.`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Extended:</strong> Sequence length: ${currentLength}, New slices: ${newSlices}, Total: ${totalSlices}
                    </div>
                `;
                
                // Highlight that the difference matches
                elements[i-1].querySelector('.element-value').classList.add('arithmetic-difference-match');
                elements[i].querySelector('.element-value').classList.add('arithmetic-difference-match');
                
            } else {
                // Reset the sequence
                if (currentLength >= 3) {
                    explanation.innerHTML = `Step ${step}: Arithmetic sequence ended. Length was ${currentLength}.`;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Sequence ended:</strong> Previous sequence length was ${currentLength}
                        </div>
                    `;
                }
                
                currentLength = 2;
                currentSliceStart = i - 1;
                
                // Reset highlights
                for (let j = 0; j <= i; j++) {
                    const element = elements[j].querySelector('.element-value');
                    element.classList.remove('arithmetic-slice-start', 'arithmetic-slice-middle', 
                                          'arithmetic-slice-end', 'arithmetic-slice-current',
                                          'arithmetic-difference-match');
                }
                
                // Set new starting point
                elements[i-1].querySelector('.element-value').classList.add('arithmetic-slice-start');
                elements[i].querySelector('.element-value').classList.add('arithmetic-slice-middle');
            }
            
            arithmeticSlicesCount.textContent = totalSlices;
            
            // Continue to next element
            performAlgorithmStep(i + 1);
        }, 2000);
    }
    
    // Helper function to temporarily highlight a slice
    function highlightArithmeticSliceTemporarily(start, end) {
        const elements = arrayContainer.querySelectorAll('.array-element');
        
        for (let j = start; j <= end; j++) {
            elements[j].querySelector('.element-value').classList.add('arithmetic-slice-end');
        }
        
        setTimeout(() => {
            for (let j = start; j <= end; j++) {
                elements[j].querySelector('.element-value').classList.remove('arithmetic-slice-end');
            }
        }, 500);
    }
    
    // Helper function to highlight a slice on click
    function highlightArithmeticSlice(start, end) {
        const elements = arrayContainer.querySelectorAll('.array-element');
        
        // Clear all highlights first
        elements.forEach(el => {
            el.querySelector('.element-value').classList.remove('arithmetic-slice-start', 
                                                               'arithmetic-slice-middle',
                                                               'arithmetic-slice-end');
        });
        
        // Highlight the selected slice
        for (let j = start; j <= end; j++) {
            const element = elements[j].querySelector('.element-value');
            if (j === start) element.classList.add('arithmetic-slice-start');
            else if (j === end) element.classList.add('arithmetic-slice-end');
            else element.classList.add('arithmetic-slice-middle');
        }
        
        explanation.innerHTML = `Showing arithmetic slice [${start}..${end}]: [${arr.slice(start, end + 1).join(', ')}]`;
    }
    
    // Start the algorithm
    performAlgorithmStep(0);
}
// NEW: Return to Original after Arithmetic Slices
function returnToOriginalAfterArithmetic() {
    // Reset to original array
    myArray = [...originalArrayForArithmetic];
    originalArrayForArithmetic = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isArithmeticSlicesRunning = false;
    
    _oplog.info('Arithmetic slices operation completed - returned to original array');
    _notify.success('Returned to original array after arithmetic slices operation');
}
// Helper function to render array in a specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (array.length === 0) {
        const emptyState = document.createElement('div');
        emptyState.className = 'array-empty-state';
        emptyState.innerHTML = `
            <i class="fas fa-layer-group"></i>
            <h4>Array is Empty</h4>
            <p>No elements to display</p>
        `;
        container.appendChild(emptyState);
        return;
    }
    
    array.forEach((value, index) => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'array-element';
        
        const valueDiv = document.createElement('div');
        valueDiv.className = 'element-value';
        valueDiv.textContent = value;
        
        const indexDiv = document.createElement('div');
        indexDiv.className = 'element-index';
        indexDiv.textContent = `[${index}]`;
        
        elementDiv.appendChild(valueDiv);
        elementDiv.appendChild(indexDiv);
        container.appendChild(elementDiv);
    });
}
// Function to open grid paths input
function openGridPathsInput() {
    if (isGridPathsActive) {
        _notify.warning('Grid Paths operation is already running');
        return;
    }
    
    if (gridPathsInputGroup) {
        gridPathsInputGroup.style.display = 'block';
    }
    
    if (gridHeight) {
        gridHeight.focus();
    }
    
    _oplog.info('Grid Paths DP visualization started');
}

// Function to process grid paths input
function processGridPathsInput() {
    if (!gridHeight || !gridWidth) return;
    
    const height = parseInt(gridHeight.value);
    const width = parseInt(gridWidth.value);
    
    if (isNaN(height) || height < 1 || height > 10) {
        _notify.danger('Please enter valid grid height (1-10)');
        gridHeight.focus();
        return;
    }
    
    if (isNaN(width) || width < 1 || width > 10) {
        _notify.danger('Please enter valid grid width (1-10)');
        gridWidth.focus();
        return;
    }
    
    closeGridPathsInput();
    visualizeGridPaths(height, width);
}

// Function to close grid paths input
function closeGridPathsInput() {
    if (gridPathsInputGroup) {
        gridPathsInputGroup.style.display = 'none';
    }
    
    if (gridHeight) gridHeight.value = '';
    if (gridWidth) gridWidth.value = '';
    
    _oplog.info('Grid Paths operation cancelled');
}

// Main function to visualize grid paths
function visualizeGridPaths(rows, cols) {
    isGridPathsActive = true;
    
    const container = document.createElement('div');
    container.className = 'grid-paths-container';
    container.innerHTML = `
        <h4 class="text-center mb-4 title-animation" style="color: #ffd700; text-shadow: 0 2px 10px rgba(139, 69, 19, 0.7);">
            🧭 Grid Paths DP Visualization
        </h4>
        
        <div class="grid-stats-display">
            <div class="stat-card">
                <div class="stat-name">Grid Size</div>
                <div class="stat-value">${rows}×${cols}</div>
            </div>
            <div class="stat-card">
                <div class="stat-name">Current Row</div>
                <div class="stat-value" id="currentRowPos">0</div>
            </div>
            <div class="stat-card">
                <div class="stat-name">Current Column</div>
                <div class="stat-value" id="currentColPos">0</div>
            </div>
        </div>
        
        <div class="dp-info-box">
            <h5 style="color: #3498db;">📊 1D DP Array Method</h5>
            <p class="mb-2"><strong>dp[j]</strong> = paths to reach current row, column j</p>
            <p class="mb-2"><strong>Formula:</strong> dp[j] = dp[j] (top) + dp[j-1] (left)</p>
            <p class="mb-0" id="dpInfoText">Initializing DP array for first row...</p>
        </div>
        
        <div class="dp-array-visual" id="dpArrayVisual">
            <!-- DP array elements will be inserted here -->
        </div>
        
        <div class="grid-visual-container" id="gridVisual" style="grid-template-columns: repeat(${cols}, 1fr);">
            <!-- Grid cells will be inserted here -->
        </div>
        
        <div class="path-trace-box" id="pathTraceBox">
            <h6 style="color: #20c997;">🔄 Path Calculation Steps</h6>
            <div id="pathStepsList"></div>
        </div>
        
        <div class="dp-info-box mt-3" id="algorithmStepsBox">
            <h6 class="text-center" style="color: #ffd700;">📈 DP Algorithm Progress</h6>
            <div class="steps-container" id="algoStepsList"></div>
        </div>
        
        <div class="stat-card mt-3" style="max-width: 300px; margin: 0 auto;">
            <div class="stat-name">Total Unique Paths</div>
            <div class="stat-value" id="totalPathCount">0</div>
        </div>
        
        <button class="btn btn-sm btn-gold mt-3" id="autoBackBtn" style="background: linear-gradient(135deg, #8b4513, #d2691e);">
            <i class="fas fa-history me-1"></i>Return to Main Array (Auto in 20s)
        </button>
    `;
    
    const mainArea = document.getElementById('arrayContainer');
    if (!mainArea) return;
    
    mainArea.innerHTML = '';
    mainArea.appendChild(container);
    
    // Initialize visualizations
    setupDPArrayVisual(cols);
    setupGridVisual(rows, cols);
    
    // Start DP algorithm
    runDPAlgorithm(rows, cols);
    
    // Setup auto-return
    setupAutoReturn();
}

// Setup DP array visualization
function setupDPArrayVisual(cols) {
    const dpContainer = document.getElementById('dpArrayVisual');
    if (!dpContainer) return;
    
    dpContainer.innerHTML = '<h6 class="text-center w-100" style="color: #3498db;">📊 DP Array (1D Optimization)</h6>';
    
    for (let j = 0; j < cols; j++) {
        const dpElement = document.createElement('div');
        dpElement.className = 'dp-element-box';
        dpElement.id = `dpBox-${j}`;
        dpElement.innerHTML = `
            <div class="dp-label">dp[${j}]</div>
            <div class="dp-number" id="dpNum${j}">1</div>
        `;
        dpContainer.appendChild(dpElement);
    }
}

// Setup grid visualization
function setupGridVisual(rows, cols) {
    const gridContainer = document.getElementById('gridVisual');
    if (!gridContainer) return;
    
    gridContainer.innerHTML = '';
    
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const cell = document.createElement('div');
            cell.className = 'path-cell';
            cell.id = `gridCell-${i}-${j}`;
            
            if (i === 0 && j === 0) {
                cell.classList.add('start-point');
                cell.innerHTML = '🚀<br>START';
            } else if (i === rows - 1 && j === cols - 1) {
                cell.classList.add('end-point');
                cell.innerHTML = '🎯<br>END';
            } else if (i === 0 || j === 0) {
                cell.classList.add('path-count');
                cell.innerHTML = '1 way';
            } else {
                cell.innerHTML = `(${i},${j})`;
            }
            
            gridContainer.appendChild(cell);
        }
    }
}

// Run DP algorithm with animation
function runDPAlgorithm(rows, cols) {
    const dpArray = Array(cols).fill(1);
    const totalPathsElement = document.getElementById('totalPathCount');
    const currentRowElement = document.getElementById('currentRowPos');
    const currentColElement = document.getElementById('currentColPos');
    const dpInfoText = document.getElementById('dpInfoText');
    const pathStepsList = document.getElementById('pathStepsList');
    const algoStepsList = document.getElementById('algoStepsList');
    const autoBackBtn = document.getElementById('autoBackBtn');
    
    if (!totalPathsElement || !currentRowElement || !currentColElement || 
        !dpInfoText || !pathStepsList || !algoStepsList || !autoBackBtn) {
        console.error('Required DOM elements not found');
        return;
    }
    
    const stepInterval = 1200;
    let stepCounter = 0;
    
    // Initial display
    updateDPArrayDisplay(dpArray);
    totalPathsElement.textContent = dpArray[cols - 1];
    
    // Initial explanation
    dpInfoText.innerHTML = `<strong style="color: #ffd700;">Initial state (row 0):</strong> dp = [${dpArray.join(', ')}]`;
    algoStepsList.innerHTML = `
        <div class="path-step-item current-step">
            <strong>Step 0:</strong> Initialize DP array for first row
        </div>
        <div class="path-step-item">
            <strong>Step 0:</strong> dp[j] = 1 for all j (only right moves possible in first row)
        </div>
    `;
    
    // Highlight first row
    highlightGridRow(0, cols, 'top-cell');
    
    function executeDPStep(row, col) {
        // Clear any existing interval
        if (currentDPStepInterval) {
            clearTimeout(currentDPStepInterval);
        }
        
        if (row >= rows) {
            // Algorithm complete
            dpInfoText.innerHTML = `<strong style="color: #20c997;">🎉 Algorithm Complete!</strong> Total unique paths = ${dpArray[cols - 1]}`;
            
            if (algoStepsList) {
                algoStepsList.innerHTML += `
                    <div class="path-step-item current-step">
                        <strong>Final:</strong> Total paths to (${rows-1},${cols-1}) = ${dpArray[cols - 1]}
                    </div>
                `;
                
                // Show combinatorial verification
                const combResult = calculateCombination(rows + cols - 2, cols - 1);
                algoStepsList.innerHTML += `
                    <div class="path-step-item current-step">
                        <strong>Verification:</strong> C(${rows + cols - 2}, ${cols - 1}) = ${combResult}
                    </div>
                `;
            }
            
            // Highlight all paths
            highlightAllPathsVisual(rows, cols, dpArray);
            
            // Setup auto-back button
            if (autoBackBtn) {
                autoBackBtn.addEventListener('click', returnToMainArray);
            }
            
            return;
        }
        
        stepCounter++;
        
        if (row === 0) {
            // First row already initialized
            currentDPStepInterval = setTimeout(() => {
                currentRowElement.textContent = row + 1;
                executeDPStep(row + 1, 1);
            }, stepInterval);
            return;
        }
        
        if (col >= cols) {
            // Row complete
            dpInfoText.innerHTML = `<strong style="color: #3498db;">Row ${row} complete:</strong> dp = [${dpArray.join(', ')}]`;
            
            if (algoStepsList) {
                algoStepsList.innerHTML += `
                    <div class="path-step-item">
                        <strong>Row ${row} complete:</strong> DP array updated
                    </div>
                `;
            }
            
            highlightGridRow(row, cols, 'active-cell');
            
            currentDPStepInterval = setTimeout(() => {
                if (row + 1 < rows) {
                    currentRowElement.textContent = row + 1;
                    currentColElement.textContent = 0;
                    executeDPStep(row + 1, 1);
                } else {
                    executeDPStep(row + 1, 0);
                }
            }, stepInterval);
            
            return;
        }
        
        // Update current position
        currentRowElement.textContent = row;
        currentColElement.textContent = col;
        
        // Highlight current grid cell
        highlightCurrentCell(row, col);
        
        // Calculate and show DP update
        const fromTop = dpArray[col];
        const fromLeft = col > 0 ? dpArray[col - 1] : 0;
        const newValue = fromTop + fromLeft;
        
        dpInfoText.innerHTML = `
            <strong style="color: #8b4513;">Processing cell (${row},${col}):</strong><br>
            <div class="dp-equation-box">
                dp[${col}] = ${fromTop}(top) + ${fromLeft}(left) = <span style="color: #20c997;">${newValue}</span>
            </div>
        `;
        
        // Add to algorithm steps
        if (algoStepsList) {
            algoStepsList.innerHTML += `
                <div class="path-step-item current-step">
                    <strong>Step ${stepCounter}:</strong> dp[${col}] = ${fromTop}(top) + ${fromLeft}(left) = ${newValue}
                </div>
            `;
            
            // Scroll steps
            algoStepsList.scrollTop = algoStepsList.scrollHeight;
        }
        
        // Show path step
        showPathCalculation(row, col, fromTop, fromLeft, newValue);
        
        // Highlight DP elements
        highlightDPArrayElements(col, col - 1);
        
        currentDPStepInterval = setTimeout(() => {
            // Update DP array
            dpArray[col] = newValue;
            
            // Update visual displays
            updateDPArrayDisplay(dpArray);
            highlightUpdatedDPElement(col);
            totalPathsElement.textContent = dpArray[cols - 1];
            updateGridCellContent(row, col, newValue);
            
            // Move to next column
            currentDPStepInterval = setTimeout(() => {
                executeDPStep(row, col + 1);
            }, stepInterval);
            
        }, stepInterval);
    }
    
    // Start execution
    currentDPStepInterval = setTimeout(() => {
        executeDPStep(0, 0);
    }, 1000);
}

// Update DP array display
function updateDPArrayDisplay(dpValues) {
    for (let j = 0; j < dpValues.length; j++) {
        const dpElement = document.getElementById(`dpNum${j}`);
        if (dpElement) {
            dpElement.textContent = dpValues[j];
        }
    }
}

// Highlight grid row
function highlightGridRow(row, cols, styleClass) {
    for (let j = 0; j < cols; j++) {
        const cell = document.getElementById(`gridCell-${row}-${j}`);
        if (cell) {
            cell.classList.add(styleClass);
            setTimeout(() => {
                cell.classList.remove(styleClass);
            }, 1200);
        }
    }
}

// Highlight current cell
function highlightCurrentCell(row, col) {
    // Clear previous highlights
    document.querySelectorAll('.path-cell.active-cell').forEach(cell => {
        cell.classList.remove('active-cell');
    });
    
    const cell = document.getElementById(`gridCell-${row}-${col}`);
    if (cell) {
        cell.classList.add('active-cell');
        
        // Highlight top and left cells
        if (row > 0) {
            const topCell = document.getElementById(`gridCell-${row-1}-${col}`);
            if (topCell) topCell.classList.add('top-cell');
        }
        
        if (col > 0) {
            const leftCell = document.getElementById(`gridCell-${row}-${col-1}`);
            if (leftCell) leftCell.classList.add('side-cell');
        }
    }
}

// Update grid cell content
function updateGridCellContent(row, col, pathCount) {
    const cell = document.getElementById(`gridCell-${row}-${col}`);
    if (cell) {
        cell.innerHTML = `${pathCount}<br>ways`;
        cell.classList.add('path-count');
        
        // Remove temporary highlights
        if (row > 0) {
            const topCell = document.getElementById(`gridCell-${row-1}-${col}`);
            if (topCell) topCell.classList.remove('top-cell');
        }
        
        if (col > 0) {
            const leftCell = document.getElementById(`gridCell-${row}-${col-1}`);
            if (leftCell) leftCell.classList.remove('side-cell');
        }
    }
}

// Highlight DP array elements
function highlightDPArrayElements(currentIdx, leftIdx) {
    // Clear previous highlights
    document.querySelectorAll('.dp-element-box.active-dp').forEach(el => {
        el.classList.remove('active-dp');
    });
    
    document.querySelectorAll('.dp-element-box.updated-dp').forEach(el => {
        el.classList.remove('updated-dp');
    });
    
    // Highlight current element
    const currentElement = document.getElementById(`dpBox-${currentIdx}`);
    if (currentElement) {
        currentElement.classList.add('active-dp');
    }
    
    // Highlight left element
    if (leftIdx >= 0) {
        const leftElement = document.getElementById(`dpBox-${leftIdx}`);
        if (leftElement) {
            leftElement.classList.add('active-dp');
        }
    }
}

// Highlight updated DP element
function highlightUpdatedDPElement(idx) {
    const element = document.getElementById(`dpBox-${idx}`);
    if (element) {
        element.classList.remove('active-dp');
        element.classList.add('updated-dp');
        
        setTimeout(() => {
            element.classList.remove('updated-dp');
        }, 1200);
    }
}

// Show path calculation step
function showPathCalculation(row, col, topVal, leftVal, newVal) {
    const pathStepsList = document.getElementById('pathStepsList');
    if (!pathStepsList) return;
    
    const step = document.createElement('div');
    step.className = 'path-step-item current-step';
    
    let stepText = '';
    if (row === 0 && col === 0) {
        stepText = 'Starting position';
    } else if (row === 0 || col === 0) {
        stepText = 'Only 1 possible path';
    } else {
        stepText = `Paths to (${row},${col}): ${topVal} from top + ${leftVal} from left = ${newVal} total`;
    }
    
    step.innerHTML = `
        <strong>Cell (${row},${col}):</strong> ${stepText}
    `;
    
    pathStepsList.appendChild(step);
    
    // Scroll to bottom
    pathStepsList.scrollTop = pathStepsList.scrollHeight;
    
    // Keep only last 8 steps
    const steps = pathStepsList.querySelectorAll('.path-step-item');
    if (steps.length > 8) {
        steps[0].remove();
    }
}

// Highlight all paths visualization
function highlightAllPathsVisual(rows, cols, dpValues) {
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const cell = document.getElementById(`gridCell-${i}-${j}`);
            if (cell) {
                let pathCount = 1;
                if (i > 0 && j > 0) {
                    pathCount = dpValues[j];
                } else if (i > 0 || j > 0) {
                    pathCount = 1;
                }
                
                cell.innerHTML = `${pathCount}`;
                cell.classList.add('path-count');
                
                // Sequential animation
                setTimeout(() => {
                    cell.classList.add('float');
                }, (i * cols + j) * 120);
            }
        }
    }
}

// Calculate combination
function calculateCombination(n, k) {
    if (k > n) return 0;
    if (k === 0 || k === n) return 1;
    
    let result = 1;
    for (let i = 1; i <= k; i++) {
        result = result * (n - k + i) / i;
    }
    return Math.round(result);
}

// Setup auto-return timer
function setupAutoReturn() {
    // Clear existing timeout
    if (gridReturnTimeout) {
        clearTimeout(gridReturnTimeout);
    }
    
    // Set 20-second timeout
    gridReturnTimeout = setTimeout(() => {
        returnToMainArray();
    }, 20000);
}

// Return to main array
function returnToMainArray() {
    // Clear all timeouts
    if (currentDPStepInterval) {
        clearTimeout(currentDPStepInterval);
        currentDPStepInterval = null;
    }
    
    if (gridReturnTimeout) {
        clearTimeout(gridReturnTimeout);
        gridReturnTimeout = null;
    }
    
    if (gridPathsTimeout) {
        clearTimeout(gridPathsTimeout);
        gridPathsTimeout = null;
    }
    
    // Reset state
    isGridPathsActive = false;
    
    // Return to original array view
    const mainArea = document.getElementById('arrayContainer');
    if (mainArea) {
        mainArea.innerHTML = '';
        
        // Check if renderArray and updateStats functions exist
        if (typeof renderArray === 'function') {
            _render.refresh();
        }
        
        if (typeof updateStats === 'function') {
            updateStats();
        }
    }
    
    _oplog.success('Grid Paths visualization completed - returned to main array');
    _notify.success('Returned to main array after Grid Paths visualization');
}

// Cleanup function to stop any ongoing animations
function cleanupGridPaths() {
    if (currentDPStepInterval) {
        clearTimeout(currentDPStepInterval);
        currentDPStepInterval = null;
    }
    
    if (gridReturnTimeout) {
        clearTimeout(gridReturnTimeout);
        gridReturnTimeout = null;
    }
    
    if (gridPathsTimeout) {
        clearTimeout(gridPathsTimeout);
        gridPathsTimeout = null;
    }
    
    isGridPathsActive = false;
}
// NEW: Coin Change Handler
