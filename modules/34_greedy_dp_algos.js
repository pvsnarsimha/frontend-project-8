// ============================================================
// MODULE: GREEDY & DP ALGORITHMS
// GasStation, CandyDistribution, TaskScheduler, PartitionDisjoint/Array/Labels, SplitArray, KConsecutive, IncreasingSeq, BalancedStrings, NiceSubarrays, KDistinct, ThreeChars, TurbulentSubarray, ReversePairs, Inversions, SummaryRanges, FindRightInterval, MinArrows, TeemoAttacking, BuildingsOceanView, TargetArray, DecompressRLE, ArrayNesting, QueueReconstruction, CrawlerLog, SingleNumber, BitwiseOps, Superstring, GrayCode, SmallestDivisor, HIndex, CapacityToShip, KokoBananas, FirstBadVersion
// Lines in JS block: 68248–81924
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


function handleGasStationProblem() {
    if (isGasStationRunning) {
        _notify.warning('Gas station problem is already in progress');
        return;
    }

    // Reset data
    gasStationData = {
        gas: [],
        cost: [],
        stationCount: 0
    };

    // Show input group
    gasStationGroup.style.display = 'block';
    gasStationCount.focus();

    // Hide solve button initially
    solveGasStationBtn.style.display = 'none';

    _oplog.info('Started gas station circular route problem');
}

// NEW: Confirm Gas Station Count Handler
function handleConfirmGasStationCount() {
    const count = parseInt(gasStationCount.value);

    if (isNaN(count) || count < 1 || count > 20) {
        _notify.danger('Please enter a valid number between 1 and 20');
        gasStationCount.focus();
        return;
    }

    gasStationData.stationCount = count;
    gasStationData.gas = [];
    gasStationData.cost = [];

    // Create input fields for gas and cost
    gasStationInputs.innerHTML = `
        <label class="form-label">Enter Gas Available and Travel Cost for Each Station:</label>
        <div class="row">
            <div class="col-6"><strong>Station</strong></div>
            <div class="col-3"><strong>Gas Available</strong></div>
            <div class="col-3"><strong>Travel Cost</strong></div>
        </div>
    `;

    for (let i = 0; i < count; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'row mb-2';
        inputGroup.innerHTML = `
            <div class="col-6 d-flex align-items-center">
                Station ${i} → Station ${(i + 1) % count}
            </div>
            <div class="col-3">
                <input type="number" class="form-control gas-station-input" 
                       data-type="gas" data-index="${i}" placeholder="Gas" min="0">
            </div>
            <div class="col-3">
                <input type="number" class="form-control gas-station-input" 
                       data-type="cost" data-index="${i}" placeholder="Cost" min="0">
            </div>
        `;
        gasStationInputs.appendChild(inputGroup);
    }

    // Add event listeners for inputs
    const gasInputs = gasStationInputs.querySelectorAll('.gas-station-input');
    gasInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.parentElement.nextElementSibling?.querySelector('.gas-station-input');
                if (nextInput) {
                    nextInput.focus();
                } else {
                    solveGasStationBtn.focus();
                }
            }
        });
    });

    // Show solve button
    solveGasStationBtn.style.display = 'block';

    _notify.success(`Set ${count} gas stations. Please enter gas and cost values.`);
    _oplog.info(`Gas station count set to ${count}`);
}

// NEW: Solve Gas Station Problem Handler
function handleSolveGasStation() {
    // Collect gas and cost values
    const gasInputs = gasStationInputs.querySelectorAll('input[data-type="gas"]');
    const costInputs = gasStationInputs.querySelectorAll('input[data-type="cost"]');

    gasStationData.gas = [];
    gasStationData.cost = [];

    // Validate and collect gas values
    for (let i = 0; i < gasInputs.length; i++) {
        const gasValue = parseInt(gasInputs[i].value);
        if (isNaN(gasValue) || gasValue < 0) {
            _notify.danger(`Please enter valid gas value for station ${i}`);
            gasInputs[i].focus();
            return;
        }
        gasStationData.gas.push(gasValue);
    }

    // Validate and collect cost values
    for (let i = 0; i < costInputs.length; i++) {
        const costValue = parseInt(costInputs[i].value);
        if (isNaN(costValue) || costValue < 0) {
            _notify.danger(`Please enter valid cost value for station ${i}`);
            costInputs[i].focus();
            return;
        }
        gasStationData.cost.push(costValue);
    }

    // Store original array
    originalArrayForGasStation = [...myArray];

    // Hide input group
    gasStationGroup.style.display = 'none';

    // Start gas station visualization
    showGasStationVisualization();
}

// NEW: Cancel Gas Station Handler
function handleCancelGasStation() {
    gasStationGroup.style.display = 'none';
    gasStationCount.value = '';
    gasStationInputs.innerHTML = '';
    solveGasStationBtn.style.display = 'none';

    gasStationData = {
        gas: [],
        cost: [],
        stationCount: 0
    };

    _oplog.info('Cancelled gas station problem');
    _notify.info('Gas station operation cancelled');
}
// NEW: Show Gas Station Visualization
function showGasStationVisualization() {
    isGasStationRunning = true;

    const container = document.createElement('div');
    container.className = 'dual-operation-container';
    container.innerHTML = `
        <h5 class="text-center mb-3">Gas Station Circular Route Problem</h5>
        
        <div class="array-group">
            <div class="array-label">Gas Stations Configuration</div>
            <div class="original-array-container" id="gasStationDisplay"></div>
        </div>

        <div class="operation-explanation">
            <p class="mb-2"><strong>Problem:</strong> Can you travel around the circuit once starting from any station?</p>
            <p class="mb-0" id="gasStationExplanation">Initializing gas station analysis...</p>
        </div>

        <div class="algorithm-steps mt-3" id="gasStationStepsContainer">
            <h6 class="text-center">Gas Station Analysis Steps</h6>
            <div class="steps-container" id="gasStationSteps"></div>
        </div>

        <div class="table-container mt-3" id="gasStationTableContainer" style="display: none;">
            <h6 class="text-center">Detailed Station Analysis</h6>
            <table class="frequency-table">
                <thead>
                    <tr>
                        <th>Station</th>
                        <th>Gas</th>
                        <th>Cost</th>
                        <th>Net</th>
                        <th>Cumulative</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody id="gasStationTableBody"></tbody>
            </table>
        </div>

        <div class="stats-card mt-3" id="gasStationResult" style="display: none;">
            <div>Final Result</div>
            <div class="stats-value" id="gasStationResultValue">-</div>
        </div>

        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterGasStation" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;

    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);

    // Display gas stations
    renderGasStations();

    // Start gas station algorithm
    performGasStationAlgorithm();
}

// NEW: Render Gas Stations
function renderGasStations() {
    const container = document.getElementById('gasStationDisplay');
    container.innerHTML = '';

    const n = gasStationData.stationCount;

    for (let i = 0; i < n; i++) {
        const stationElement = document.createElement('div');
        stationElement.className = 'array-element';
        stationElement.innerHTML = `
            <div class="element-value station-gas">
                <div class="station-gas-value">${gasStationData.gas[i]}</div>
                <div class="station-cost-value">${gasStationData.cost[i]}</div>
            </div>
            <div class="element-index">Station ${i}</div>
            <div class="station-arrow">→ ${(i + 1) % n}</div>
        `;
        container.appendChild(stationElement);
    }
}

// NEW: Perform Gas Station Algorithm with Animation
function performGasStationAlgorithm() {
    const explanation = document.getElementById('gasStationExplanation');
    const stepsContainer = document.getElementById('gasStationSteps');
    const tableContainer = document.getElementById('gasStationTableContainer');
    const tableBody = document.getElementById('gasStationTableBody');
    const resultDiv = document.getElementById('gasStationResult');
    const resultValue = document.getElementById('gasStationResultValue');
    const continueButton = document.getElementById('continueAfterGasStation');

    const gas = gasStationData.gas;
    const cost = gasStationData.cost;
    const n = gasStationData.stationCount;

    let step = 0;
    let startIndex = 0;
    let currentGas = 0;
    let totalGas = gas.reduce((a, b) => a + b, 0);
    let totalCost = cost.reduce((a, b) => a + b, 0);

    function performAlgorithmStep() {
        if (step === 0) {
            // Step 1: Check total gas vs total cost
            explanation.innerHTML = `Step ${step + 1}: Checking total gas vs total cost`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> Total Gas = ${totalGas}, Total Cost = ${totalCost}
                </div>
            `;

            if (totalGas < totalCost) {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Result:</strong> ❌ Total gas (${totalGas}) < total cost (${totalCost}) - Circuit impossible
                    </div>
                `;
                
                resultValue.innerHTML = `❌ Cannot complete circuit<br>Total gas insufficient`;
                resultDiv.style.display = 'block';
                showFinalTable();
                return;
            }

            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Result:</strong> ✅ Total gas sufficient, proceeding with station analysis
                </div>
            `;

            step++;
            setTimeout(performAlgorithmStep, 2000);
            
        } else if (step === 1) {
            // Step 2: Find starting station using greedy approach
            explanation.innerHTML = `Step ${step + 1}: Finding optimal starting station using greedy approach`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step + 1}:</strong> Starting from station 0, tracking gas balance
                </div>
            `;

            performStationAnalysis();
        }
    }

    function performStationAnalysis() {
        let currentGas = 0;
        let startIndex = 0;
        let journeyDetails = [];

        function analyzeStation(i) {
            if (i >= n) {
                // Analysis completed
                if (startIndex < n) {
                    explanation.innerHTML = `✅ Found valid starting station: ${startIndex}`;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Final:</strong> Valid starting station found at index ${startIndex}
                        </div>
                    `;
                    
                    resultValue.innerHTML = `✅ Can complete circuit<br>Start from station ${startIndex}`;
                    verifyJourney(startIndex);
                } else {
                    explanation.innerHTML = `❌ No valid starting station found`;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Final:</strong> No valid starting station found
                        </div>
                    `;
                    
                    resultValue.innerHTML = `❌ Cannot complete circuit<br>No valid starting point`;
                    showFinalTable();
                }
                return;
            }

            const netGas = gas[i] - cost[i];
            currentGas += netGas;
            
            journeyDetails.push({
                station: i,
                gas: gas[i],
                cost: cost[i],
                net: netGas,
                cumulative: currentGas,
                status: currentGas >= 0 ? 'OK' : 'FAILED'
            });

            explanation.innerHTML = `Station ${i}: Gas=${gas[i]}, Cost=${cost[i]}, Net=${netGas}, Current=${currentGas}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${currentGas < 0 ? 'active' : ''}">
                    <strong>Station ${i}:</strong> Gas=${gas[i]}, Cost=${cost[i]}, Net=${netGas}, Current Gas=${currentGas}
                    ${currentGas < 0 ? ' ❌ Ran out of gas' : ' ✅ OK'}
                </div>
            `;

            // Highlight current station
            highlightGasStation(i, currentGas >= 0 ? 'success' : 'danger');

            if (currentGas < 0) {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Restart:</strong> Cannot proceed from station ${startIndex}, trying station ${i + 1}
                    </div>
                `;
                startIndex = i + 1;
                currentGas = 0;
            }

            setTimeout(() => {
                analyzeStation(i + 1);
            }, 2000);
        }

        analyzeStation(0);
    }

    function verifyJourney(startIndex) {
        explanation.innerHTML = `Verifying complete journey starting from station ${startIndex}`;
        
        let currentGas = 0;
        let verificationSteps = '';

        function verifyStep(i) {
            if (i >= n) {
                // Verification completed
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Verification:</strong> ✅ Journey completed successfully from station ${startIndex}
                    </div>
                `;
                
                resultDiv.style.display = 'block';
                showFinalTable(startIndex);
                return;
            }

            const currentStation = (startIndex + i) % n;
            const nextStation = (startIndex + i + 1) % n;
            
            currentGas += gas[currentStation];
            const required = cost[currentStation];

            verificationSteps += `
                <div class="algorithm-step ${currentGas >= required ? '' : 'active'}">
                    Station ${currentStation}: Gas=${gas[currentStation]}, Total=${currentGas}, Need=${required}
                    ${currentGas >= required ? ' ✅ Can travel' : ' ❌ Cannot travel'}
                </div>
            `;

            if (currentGas >= required) {
                currentGas -= required;
                stepsContainer.innerHTML = verificationSteps;
                
                setTimeout(() => {
                    verifyStep(i + 1);
                }, 1500);
            } else {
                stepsContainer.innerHTML = verificationSteps;
                resultValue.innerHTML = `❌ Verification failed<br>Cannot complete from station ${startIndex}`;
                showFinalTable();
            }
        }

        verifyStep(0);
    }

    function showFinalTable(startIndex = -1) {
        // Build detailed analysis table
        tableBody.innerHTML = '';
        let cumulative = 0;
        let minCumulative = Infinity;
        let minIndex = -1;

        for (let i = 0; i < n; i++) {
            const net = gas[i] - cost[i];
            cumulative += net;
            
            if (cumulative < minCumulative) {
                minCumulative = cumulative;
                minIndex = i;
            }

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${i}</td>
                <td>${gas[i]}</td>
                <td>${cost[i]}</td>
                <td>${net}</td>
                <td>${cumulative}</td>
                <td>${cumulative >= 0 ? '✅ OK' : '❌ LOW'}</td>
            `;
            if (i === startIndex) {
                row.classList.add('frequency-high-count');
            }
            tableBody.appendChild(row);
        }

        tableContainer.style.display = 'block';
        
        // Add optimal station note
        const optimalStation = (minIndex + 1) % n;
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Optimal Start:</strong> Station ${optimalStation} (following lowest cumulative point)
            </div>
        `;

        // Show continue button and auto-return after 20 seconds
        continueButton.style.display = 'block';
        
        setTimeout(() => {
            returnToOriginalAfterGasStation();
        }, 20000);
        
        continueButton.addEventListener('click', returnToOriginalAfterGasStation);
    }

    function highlightGasStation(index, status) {
        const stations = document.querySelectorAll('.station-gas');
        if (stations[index]) {
            stations[index].classList.remove('success-color', 'danger-color', 'warning-color');
            stations[index].classList.add(status === 'success' ? 'success-color' : 'danger-color');
        }
    }

    // Start algorithm
    performAlgorithmStep();
}

// NEW: Return to Original after Gas Station
function returnToOriginalAfterGasStation() {
    // Reset to original array
    myArray = [...originalArrayForGasStation];
    originalArrayForGasStation = [];

    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();

    // Reset state
    isGasStationRunning = false;

    // Clear all gas station data
    gasStationData = {
        gas: [],
        cost: [],
        stationCount: 0
    };

    // Reset input groups
    gasStationGroup.style.display = 'none';
    gasStationCount.value = '';
    gasStationInputs.innerHTML = '';
    solveGasStationBtn.style.display = 'none';

    _oplog.info('Gas station problem completed - returned to original array');
    _notify.success('Returned to original array after gas station problem');
}
// NEW: Candy Distribution Handler
function handleCandyDistribution() {
    if (isCandyDistributionRunning) {
        _notify.warning('Candy distribution is already in progress');
        return;
    }

    // Reset arrays
    candyRatings = [];
    candyArray = [];
    
    // Show input group
    candyInputGroup.style.display = 'block';
    candyArraySize.focus();
    
    // Hide perform button initially
    performCandyDistributionBtn.style.display = 'none';
    
    _oplog.info('Started candy distribution problem');
}

// NEW: Confirm Candy Size Handler
function handleConfirmCandySize() {
    const size = parseInt(candyArraySize.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        candyArraySize.focus();
        return;
    }
    
    // Create input fields for ratings
    candyArrayInputs.innerHTML = '<label class="form-label">Enter ratings for each child:</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Child ${i} Rating</span>
            <input type="number" class="form-control candy-rating-input" 
                   placeholder="Enter rating" data-index="${i}" min="0">
        `;
        candyArrayInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for rating inputs
    const ratingInputs = candyArrayInputs.querySelectorAll('.candy-rating-input');
    ratingInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('candy-rating-input')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Show perform button
    performCandyDistributionBtn.style.display = 'block';
    
    _notify.success(`Array size set to ${size}. Please enter ${size} ratings.`);
    _oplog.info(`Candy distribution array size set to ${size}`);
}

// NEW: Perform Candy Distribution Handler
function handlePerformCandyDistribution() {
    // Collect ratings
    const ratingInputs = document.querySelectorAll('.candy-rating-input');
    candyRatings = [];
    
    for (let i = 0; i < ratingInputs.length; i++) {
        const value = ratingInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all ratings. Missing rating at position ${i}`);
            ratingInputs[i].focus();
            return;
        }
        const rating = parseInt(value);
        if (isNaN(rating) || rating < 0) {
            _notify.danger(`Please enter valid positive ratings. Invalid at position ${i}`);
            ratingInputs[i].focus();
            return;
        }
        candyRatings.push(rating);
    }
    
    // Store original array
    originalArrayForCandy = [...myArray];
    
    // Hide input group
    candyInputGroup.style.display = 'none';
    
    // Start candy distribution visualization
    showCandyDistributionVisualization();
}

// NEW: Cancel Candy Handler
function handleCancelCandy() {
    candyInputGroup.style.display = 'none';
    candyArraySize.value = '';
    candyArrayInputs.innerHTML = '';
    performCandyDistributionBtn.style.display = 'none';
    
    candyRatings = [];
    candyArray = [];
    
    _oplog.info('Cancelled candy distribution operation');
    _notify.info('Candy distribution operation cancelled');
}

// NEW: Show Candy Distribution Visualization
function showCandyDistributionVisualization() {
    isCandyDistributionRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Candy Distribution Problem</h5>
        
        <div class="array-group">
            <div class="array-label">Children Ratings</div>
            <div class="original-array-container" id="ratingsArrayDisplay"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Candy Distribution Process</div>
            <div class="transformed-array-container" id="candyArrayDisplay"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Candy Distribution Algorithm:</strong> Each child must get at least 1 candy. Children with higher ratings get more candies than neighbors.</p>
            <p class="mb-0" id="candyExplanation">Initializing candy distribution...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="candyStepsContainer">
            <h6 class="text-center">Candy Distribution Steps</h6>
            <div class="steps-container" id="candySteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Minimum Candies Needed</div>
            <div class="stats-value" id="minCandiesValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterCandy" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display the ratings array
    renderRatingsArray(candyRatings, 'ratingsArrayDisplay');
    
    // Initialize candy array with 1 candy each
    const initialCandies = Array(candyRatings.length).fill(1);
    renderCandyArray(candyRatings, initialCandies, 'candyArrayDisplay');
    
    // Start candy distribution animation
    performCandyDistributionAnimation();
}

// NEW: Render Ratings Array
function renderRatingsArray(ratings, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    ratings.forEach((rating, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value candy-initial">
                <div class="candy-rating">${rating}</div>
                <div>Rating</div>
            </div>
            <div class="element-index">Child ${index}</div>
        `;
        container.appendChild(arrayElement);
    });
}

// NEW: Render Candy Array
function renderCandyArray(ratings, candies, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    ratings.forEach((rating, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value candy-initial">
                <div class="candy-rating">${rating}</div>
                <div class="candy-count">${candies[index]} 🍬</div>
            </div>
            <div class="element-index">Child ${index}</div>
        `;
        container.appendChild(arrayElement);
    });
}

// NEW: Perform Candy Distribution Animation
function performCandyDistributionAnimation() {
    const ratingsContainer = document.getElementById('ratingsArrayDisplay');
    const candyContainer = document.getElementById('candyArrayDisplay');
    const explanation = document.getElementById('candyExplanation');
    const stepsContainer = document.getElementById('candySteps');
    const minCandiesValue = document.getElementById('minCandiesValue');
    const continueButton = document.getElementById('continueAfterCandy');
    
    const ratings = [...candyRatings];
    const n = ratings.length;
    let candies = Array(n).fill(1);
    let step = 0;
    let totalCandies = 0;
    
    function performCandyStep() {
        if (step === 0) {
            // Step 1: Initialize all with 1 candy
            explanation.innerHTML = 'Step 1: Initialize all children with 1 candy';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Initialize all ${n} children with 1 candy each
                </div>
            `;
            
            // Highlight all elements
            const candyElements = candyContainer.querySelectorAll('.array-element');
            candyElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('candy-initial');
                }, index * 200);
            });
            
            minCandiesValue.textContent = n;
            step++;
            
            setTimeout(() => {
                performCandyStep();
            }, 2000);
            
        } else if (step === 1) {
            // Step 2: Left to right pass
            explanation.innerHTML = 'Step 2: Left to right pass - Give more candies to children with higher ratings than left neighbor';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 2:</strong> Left to right pass
                </div>
            `;
            
            performLeftToRightPass();
            
        } else if (step === 2) {
            // Step 3: Right to left pass
            explanation.innerHTML = 'Step 3: Right to left pass - Give more candies to children with higher ratings than right neighbor';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 3:</strong> Right to left pass
                </div>
            `;
            
            performRightToLeftPass();
            
        } else {
            // Algorithm completed
            totalCandies = candies.reduce((sum, candy) => sum + candy, 0);
            
            explanation.innerHTML = `<strong>Candy Distribution Completed!</strong> Minimum candies needed: ${totalCandies}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total candies needed = ${totalCandies}
                </div>
                <div class="algorithm-step active">
                    <strong>Distribution:</strong> ${candies.join(' + ')} = ${totalCandies}
                </div>
            `;
            
            // Highlight final candy distribution
            const candyElements = candyContainer.querySelectorAll('.array-element');
            candyElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('candy-final');
                }, index * 200);
            });
            
            minCandiesValue.textContent = totalCandies;
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterCandy();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterCandy);
        }
    }
    
    function performLeftToRightPass() {
        let i = 1;
        
        function processLeftToRight() {
            if (i >= n) {
                step++;
                setTimeout(() => {
                    performCandyStep();
                }, 1000);
                return;
            }
            
            explanation.innerHTML = `Left to right: Comparing child ${i} (rating: ${ratings[i]}) with child ${i-1} (rating: ${ratings[i-1]})`;
            
            // Highlight current comparison
            const candyElements = candyContainer.querySelectorAll('.array-element');
            const currentElement = candyElements[i].querySelector('.element-value');
            const leftElement = candyElements[i-1].querySelector('.element-value');
            
            currentElement.classList.add('candy-left-pass');
            leftElement.classList.add('candy-left-pass');
            
            setTimeout(() => {
                if (ratings[i] > ratings[i-1]) {
                    candies[i] = candies[i-1] + 1;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Left-Right ${i}:</strong> Rating[${i}] > Rating[${i-1}] → Candies[${i}] = ${candies[i]} (${candies[i-1]} + 1)
                        </div>
                    `;
                    
                    // Update display
                    renderCandyArray(ratings, candies, 'candyArrayDisplay');
                    
                    // Re-highlight
                    const updatedElements = candyContainer.querySelectorAll('.array-element');
                    updatedElements[i].querySelector('.element-value').classList.add('candy-left-pass');
                    updatedElements[i-1].querySelector('.element-value').classList.add('candy-left-pass');
                } else {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Left-Right ${i}:</strong> Rating[${i}] ≤ Rating[${i-1}] → No change
                        </div>
                    `;
                }
                
                // Remove highlights
                setTimeout(() => {
                    currentElement.classList.remove('candy-left-pass');
                    leftElement.classList.remove('candy-left-pass');
                    
                    i++;
                    processLeftToRight();
                }, 1500);
            }, 1000);
        }
        
        processLeftToRight();
    }
    
    function performRightToLeftPass() {
        let i = n - 2;
        
        function processRightToLeft() {
            if (i < 0) {
                step++;
                setTimeout(() => {
                    performCandyStep();
                }, 1000);
                return;
            }
            
            explanation.innerHTML = `Right to left: Comparing child ${i} (rating: ${ratings[i]}) with child ${i+1} (rating: ${ratings[i+1]})`;
            
            // Highlight current comparison
            const candyElements = candyContainer.querySelectorAll('.array-element');
            const currentElement = candyElements[i].querySelector('.element-value');
            const rightElement = candyElements[i+1].querySelector('.element-value');
            
            currentElement.classList.add('candy-right-pass');
            rightElement.classList.add('candy-right-pass');
            
            setTimeout(() => {
                if (ratings[i] > ratings[i+1]) {
                    candies[i] = Math.max(candies[i], candies[i+1] + 1);
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Right-Left ${i}:</strong> Rating[${i}] > Rating[${i+1}] → Candies[${i}] = max(${candies[i]}, ${candies[i+1]} + 1) = ${candies[i]}
                        </div>
                    `;
                    
                    // Update display
                    renderCandyArray(ratings, candies, 'candyArrayDisplay');
                    
                    // Re-highlight
                    const updatedElements = candyContainer.querySelectorAll('.array-element');
                    updatedElements[i].querySelector('.element-value').classList.add('candy-right-pass');
                    updatedElements[i+1].querySelector('.element-value').classList.add('candy-right-pass');
                } else {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Right-Left ${i}:</strong> Rating[${i}] ≤ Rating[${i+1}] → No change
                        </div>
                    `;
                }
                
                // Remove highlights
                setTimeout(() => {
                    currentElement.classList.remove('candy-right-pass');
                    rightElement.classList.remove('candy-right-pass');
                    
                    i--;
                    processRightToLeft();
                }, 1500);
            }, 1000);
        }
        
        processRightToLeft();
    }
    
    // Start candy distribution process
    performCandyStep();
}

// NEW: Return to Original after Candy Distribution
function returnToOriginalAfterCandy() {
    // Reset to original array
    myArray = [...originalArrayForCandy];
    originalArrayForCandy = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isCandyDistributionRunning = false;
    
    // Clear all candy-related data
    candyRatings = [];
    candyArray = [];
    
    // Reset input groups
    candyInputGroup.style.display = 'none';
    candyArraySize.value = '';
    candyArrayInputs.innerHTML = '';
    performCandyDistributionBtn.style.display = 'none';
    
    _oplog.info('Candy distribution completed - returned to original array');
    _notify.success('Returned to original array after candy distribution');
}
// NEW: Task Scheduler Handler
function handleTaskScheduler() {
    if (isTaskSchedulerRunning) {
        _notify.warning('Task scheduler is already running');
        return;
    }

    // Reset task scheduler data
    taskSchedulerTasks = [];
    taskSchedulerCooldown = 0;
    
    // Show input group
    taskSchedulerGroup.style.display = 'block';
    taskArraySize.focus();
    
    // Hide perform button initially
    performTaskSchedulingBtn.style.display = 'none';
    
    _oplog.info('Started task scheduler with cooldown period operation');
}

// NEW: Confirm Task Size Handler
function handleConfirmTaskSize() {
    const size = parseInt(taskArraySize.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        taskArraySize.focus();
        return;
    }
    
    // Create input fields for tasks
    taskInputs.innerHTML = '<label class="form-label">Enter tasks (single characters recommended):</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Task ${i + 1}</span>
            <input type="text" class="form-control task-element" 
                   placeholder="Enter task (e.g., A, B, C)" data-index="${i}" maxlength="1">
        `;
        taskInputs.appendChild(inputGroup);
    }
    
    // Show cooldown input and perform button
    performTaskSchedulingBtn.style.display = 'block';
    cooldownPeriod.focus();
    
    _notify.success(`Task count set to ${size}. Please enter ${size} tasks and cooldown period.`);
    _oplog.info(`Task count set to ${size}`);
}

// NEW: Perform Task Scheduling Handler
function handlePerformTaskScheduling() {
    const cooldown = parseInt(cooldownPeriod.value);
    
    if (isNaN(cooldown) || cooldown < 0) {
        _notify.danger('Please enter a valid cooldown period (≥ 0)');
        cooldownPeriod.focus();
        return;
    }
    
    // Collect tasks
    const taskInputs = document.querySelectorAll('.task-element');
    taskSchedulerTasks = [];
    
    for (let i = 0; i < taskInputs.length; i++) {
        const value = taskInputs[i].value.trim().toUpperCase();
        if (value === '') {
            _notify.danger(`Please enter all tasks. Missing task at position ${i + 1}`);
            taskInputs[i].focus();
            return;
        }
        taskSchedulerTasks.push(value);
    }
    
    taskSchedulerCooldown = cooldown;
    
    // Store original array
    originalArrayForTaskScheduler = [...myArray];
    
    // Hide input group
    taskSchedulerGroup.style.display = 'none';
    
    // Start task scheduling visualization
    showTaskSchedulingVisualization();
}

// NEW: Cancel Task Scheduling Handler
function handleCancelTaskScheduling() {
    taskSchedulerGroup.style.display = 'none';
    taskArraySize.value = '';
    cooldownPeriod.value = '';
    taskInputs.innerHTML = '';
    performTaskSchedulingBtn.style.display = 'none';
    
    taskSchedulerTasks = [];
    taskSchedulerCooldown = 0;
    
    _oplog.info('Cancelled task scheduling operation');
    _notify.info('Task scheduling operation cancelled');
}
// NEW: Show Task Scheduling Visualization
function showTaskSchedulingVisualization() {
    isTaskSchedulerRunning = true;
    
    const schedulerContainer = document.createElement('div');
    schedulerContainer.className = 'task-scheduler-container';
    schedulerContainer.innerHTML = `
        <h5 class="text-center mb-3">Task Scheduler with Cooldown Period</h5>
        
        <div class="array-group">
            <div class="array-label">Original Tasks</div>
            <div class="original-array-container" id="originalTasksDisplay"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Cooldown Period:</strong> ${taskSchedulerCooldown} time units between same tasks</p>
            <p class="mb-0" id="taskSchedulerExplanation">Initializing task scheduler...</p>
        </div>
        
        <div class="task-execution-timeline" id="executionTimeline">
            <!-- Execution timeline will be generated here -->
        </div>
        
        <div class="execution-stats">
            <p class="mb-2" id="currentStats">Ready to start execution...</p>
            <div class="stats-card">
                <div>Total Time Units Required</div>
                <div class="stats-value" id="totalTimeUnits">0</div>
            </div>
        </div>
        
        <div class="algorithm-steps mt-3" id="taskSchedulerStepsContainer">
            <h6 class="text-center">Task Scheduling Steps</h6>
            <div class="steps-container" id="taskSchedulerSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterTaskScheduling" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(schedulerContainer);
    
    // Display original tasks
    renderArrayInContainer(taskSchedulerTasks, 'originalTasksDisplay');
    
    // Start task scheduling animation
    performTaskSchedulingAnimation();
}

// NEW: Perform Task Scheduling Animation
function performTaskSchedulingAnimation() {
    const explanation = document.getElementById('taskSchedulerExplanation');
    const timeline = document.getElementById('executionTimeline');
    const currentStats = document.getElementById('currentStats');
    const totalTimeUnits = document.getElementById('totalTimeUnits');
    const stepsContainer = document.getElementById('taskSchedulerSteps');
    const continueButton = document.getElementById('continueAfterTaskScheduling');
    
    const tasks = [...taskSchedulerTasks];
    const cooldown = taskSchedulerCooldown;
    
    let executionSequence = [];
    let lastExecution = {};
    let currentTime = 0;
    let taskIndex = 0;
    let step = 0;
    
    function executeNextTask() {
        if (taskIndex >= tasks.length) {
            // All tasks completed
            explanation.innerHTML = `<strong>Task Scheduling Completed!</strong> All tasks executed successfully.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> All ${tasks.length} tasks completed in ${currentTime} time units
                </div>
            `;
            
            totalTimeUnits.textContent = currentTime;
            currentStats.innerHTML = `<strong>Final Result:</strong> ${tasks.length} tasks completed in ${currentTime} time units`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterTaskScheduling();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterTaskScheduling);
            
            return;
        }
        
        const currentTask = tasks[taskIndex];
        step++;
        
        // Check if task is in cooldown
        if (currentTask in lastExecution && currentTime <= lastExecution[currentTask] + cooldown) {
            // Task is in cooldown, need to wait
            const waitTime = lastExecution[currentTask] + cooldown - currentTime + 1;
            
            explanation.innerHTML = `Task '${currentTask}' is in cooldown. Waiting ${waitTime} time unit(s)...`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Task '${currentTask}' in cooldown. Inserting ${waitTime} IDLE slot(s)
                </div>
            `;
            
            // Add idle time slots
            for (let i = 0; i < waitTime; i++) {
                executionSequence.push({ time: currentTime, task: "IDLE", type: "idle" });
                createTimeSlot(currentTime, "IDLE", "idle");
                currentTime++;
                step++;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}:</strong> Time ${currentTime - 1}: IDLE (waiting for cooldown)
                    </div>
                `;
                
                // Update stats
                currentStats.innerHTML = `Time ${currentTime}: Waiting for cooldown...`;
                totalTimeUnits.textContent = currentTime;
            }
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // After waiting, execute the task
            setTimeout(() => {
                executeCurrentTask();
            }, waitTime * 1000);
            
        } else {
            // Task can be executed immediately
            executeCurrentTask();
        }
        
        function executeCurrentTask() {
            // Execute the task
            executionSequence.push({ time: currentTime, task: currentTask, type: "task" });
            
            explanation.innerHTML = `Time ${currentTime}: Executing task '${currentTask}'`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Time ${currentTime}: Executing task '${currentTask}'
                </div>
            `;
            
            // Create and highlight the time slot
            createTimeSlot(currentTime, currentTask, "executing");
            
            // Update last execution time
            lastExecution[currentTask] = currentTime;
            
            // Update stats
            currentStats.innerHTML = `Time ${currentTime}: Executing '${currentTask}' | Completed: ${taskIndex + 1}/${tasks.length} tasks`;
            totalTimeUnits.textContent = currentTime + 1;
            
            // Move to next time unit and task
            currentTime++;
            taskIndex++;
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Continue with next task after delay
            setTimeout(executeNextTask, 1500);
        }
    }
    
    function createTimeSlot(time, task, type) {
        const timeSlot = document.createElement('div');
        timeSlot.className = 'time-slot';
        timeSlot.innerHTML = `
            <div class="time-label">T=${time}</div>
            <div class="task-slot ${type === 'executing' ? 'task-executing' : type === 'idle' ? 'task-idle' : 'task-pending'}">
                ${task}
            </div>
            ${type === 'idle' ? '<div class="cooldown-indicator">IDLE</div>' : ''}
        `;
        
        timeline.appendChild(timeSlot);
        
        // Scroll timeline to show latest slot
        timeline.scrollLeft = timeline.scrollWidth;
    }
    
    // Start execution
    executeNextTask();
}

// NEW: Return to Original after Task Scheduling
function returnToOriginalAfterTaskScheduling() {
    // Reset to original array
    myArray = [...originalArrayForTaskScheduler];
    originalArrayForTaskScheduler = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isTaskSchedulerRunning = false;
    
    // Clear all task scheduler data
    taskSchedulerTasks = [];
    taskSchedulerCooldown = 0;
    
    // Reset input groups
    taskSchedulerGroup.style.display = 'none';
    taskArraySize.value = '';
    cooldownPeriod.value = '';
    taskInputs.innerHTML = '';
    performTaskSchedulingBtn.style.display = 'none';
    
    _oplog.info('Task scheduling completed - returned to original array');
    _notify.success('Returned to original array after task scheduling');
}
// NEW: Partition Array into Disjoint Intervals Handler
function handlePartitionDisjoint() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isPartitionRunning) {
        _notify.warning('Partition operation is already in progress');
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
        _notify.danger('Partition operation requires all array elements to be numbers');
        return;
    }
    
    if (myArray.length < 2) {
        _notify.warning('Array must have at least 2 elements for partitioning');
        return;
    }
    
    isPartitionRunning = true;
    
    // Store original array
    originalArrayForPartition = [...myArray];
    
    // Show partition visualization
    showPartitionVisualization();
}
// NEW: Show Partition Visualization
function showPartitionVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Partition Array into Disjoint Intervals</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalPartitionArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Partitioned Array</div>
            <div class="transformed-array-container" id="partitionedArray"></div>
        </div>
        
        <div class="partition-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Partition array such that every element in left ≤ every element in right</p>
            <p class="mb-0" id="partitionExplanation">Initializing partition algorithm...</p>
        </div>
        
        <div class="partition-results mt-3" id="partitionResults" style="display: none;">
            <h6 class="text-center">Partition Results</h6>
            <div class="stats-card">
                <div>Partition Index</div>
                <div class="stats-value" id="partitionIndexValue">-</div>
            </div>
            <div class="stats-card">
                <div>Left Subarray</div>
                <div class="stats-value" id="leftSubarrayValue">-</div>
            </div>
            <div class="stats-card">
                <div>Right Subarray</div>
                <div class="stats-value" id="rightSubarrayValue">-</div>
            </div>
        </div>
        
        <div class="algorithm-steps mt-3" id="partitionStepsContainer">
            <h6 class="text-center">Partition Steps</h6>
            <div class="steps-container" id="partitionSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPartition" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPartition, 'originalPartitionArray');
    renderArrayInContainer([...originalArrayForPartition], 'partitionedArray');
    
    performPartitionAnimation();
}

// NEW: Perform Partition Animation
function performPartitionAnimation() {
    const originalContainer = document.getElementById('originalPartitionArray');
    const partitionedContainer = document.getElementById('partitionedArray');
    const explanation = document.getElementById('partitionExplanation');
    const stepsContainer = document.getElementById('partitionSteps');
    const partitionResults = document.getElementById('partitionResults');
    const partitionIndexValue = document.getElementById('partitionIndexValue');
    const leftSubarrayValue = document.getElementById('leftSubarrayValue');
    const rightSubarrayValue = document.getElementById('rightSubarrayValue');
    const continueButton = document.getElementById('continueAfterPartition');
    
    const nums = originalArrayForPartition.map(val => parseFloat(val));
    const n = nums.length;
    
    // Step 1: Precompute the minimum from right side
    explanation.innerHTML = "Step 1: Precomputing minimum values from right side...";
    
    let rightMin = new Array(n);
    rightMin[n-1] = nums[n-1];
    
    let step = 0;
    
    function performPartitionStep() {
        if (step === 0) {
            // Initialize rightMin array
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step + 1}:</strong> Initialize rightMin[${n-1}] = ${nums[n-1]}
                </div>
            `;
            
            // Highlight last element
            const originalElements = originalContainer.querySelectorAll('.array-element');
            originalElements[n-1].querySelector('.element-value').classList.add('partition-current-right');
            
            setTimeout(() => {
                step++;
                performPartitionStep();
            }, 1500);
            
        } else if (step <= n-1) {
            // Compute rightMin for remaining positions
            const i = n - 1 - step;
            rightMin[i] = Math.min(nums[i+1], rightMin[i+1]);
            
            explanation.innerHTML = `Step 1: Computing rightMin[${i}] = min(${nums[i+1]}, ${rightMin[i+1]}) = ${rightMin[i]}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step + 1}:</strong> rightMin[${i}] = min(nums[${i+1}]=${nums[i+1]}, rightMin[${i+1}]=${rightMin[i+1]}) = ${rightMin[i]}
                </div>
            `;
            
            // Highlight current computation
            const originalElements = originalContainer.querySelectorAll('.array-element');
            originalElements[i+1].querySelector('.element-value').classList.add('partition-current-right');
            
            setTimeout(() => {
                originalElements[i+1].querySelector('.element-value').classList.remove('partition-current-right');
                step++;
                performPartitionStep();
            }, 1500);
            
        } else if (step === n) {
            // Step 2: Find partition point
            explanation.innerHTML = "Step 2: Finding partition point by tracking left maximum...";
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step + 1}:</strong> Starting partition search with leftMax = ${nums[0]}
                </div>
            `;
            
            let leftMax = nums[0];
            let partitionIndex = -1;
            
            // Highlight first element as initial leftMax
            const originalElements = originalContainer.querySelectorAll('.array-element');
            originalElements[0].querySelector('.element-value').classList.add('partition-current-left');
            
            setTimeout(() => {
                findPartitionPoint(0, leftMax, partitionIndex);
            }, 1500);
            
        }
    }
    
    function findPartitionPoint(i, leftMax, partitionIndex) {
        if (i >= n-1) {
            // Partition search completed
            if (partitionIndex === -1) {
                partitionIndex = n;
            }
            
            explanation.innerHTML = `<strong>Partition Found!</strong> Index = ${partitionIndex}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Partition index = ${partitionIndex}
                </div>
            `;
            
            // Display results
            const leftSubarray = nums.slice(0, partitionIndex);
            const rightSubarray = nums.slice(partitionIndex);
            
            partitionIndexValue.textContent = partitionIndex;
            leftSubarrayValue.textContent = `[${leftSubarray.join(', ')}]`;
            rightSubarrayValue.textContent = `[${rightSubarray.join(', ')}]`;
            partitionResults.style.display = 'block';
            
            // Highlight the partitioned arrays
            const partitionedElements = partitionedContainer.querySelectorAll('.array-element');
            
            // Highlight left subarray
            for (let j = 0; j < partitionIndex; j++) {
                setTimeout(() => {
                    partitionedElements[j].querySelector('.element-value').classList.add('partition-left');
                }, j * 200);
            }
            
            // Highlight right subarray
            for (let j = partitionIndex; j < n; j++) {
                setTimeout(() => {
                    partitionedElements[j].querySelector('.element-value').classList.add('partition-right');
                }, (j - partitionIndex) * 200 + partitionIndex * 200);
            }
            
            // Highlight partition boundary
            setTimeout(() => {
                if (partitionIndex > 0 && partitionIndex < n) {
                    partitionedElements[partitionIndex-1].querySelector('.element-value').classList.add('partition-boundary');
                }
            }, n * 200 + 500);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterPartition();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPartition);
            
            return;
        }
        
        step++;
        const currentStep = step;
        
        // Check if current position is valid partition
        if (leftMax <= rightMin[i]) {
            partitionIndex = i + 1;
            
            explanation.innerHTML = `Found partition! leftMax(${leftMax}) ≤ rightMin[${i}](${rightMin[i]})`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${currentStep + 1}:</strong> Partition found at index ${partitionIndex} (leftMax=${leftMax} ≤ rightMin[${i}]=${rightMin[i]})
                </div>
            `;
            
            // Highlight the partition point
            const originalElements = originalContainer.querySelectorAll('.array-element');
            originalElements[i].querySelector('.element-value').classList.add('partition-boundary');
            
            setTimeout(() => {
                findPartitionPoint(n, leftMax, partitionIndex); // Force completion
            }, 2000);
            
        } else {
            explanation.innerHTML = `Checking position ${i}: leftMax(${leftMax}) > rightMin[${i}](${rightMin[i]}) - Continue searching`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${currentStep + 1}:</strong> leftMax=${leftMax} > rightMin[${i}]=${rightMin[i]} - Continue search
                </div>
            `;
            
            // Update leftMax with next element
            leftMax = Math.max(leftMax, nums[i+1]);
            
            // Highlight the update
            const originalElements = originalContainer.querySelectorAll('.array-element');
            originalElements[i+1].querySelector('.element-value').classList.add('partition-current-left');
            
            setTimeout(() => {
                originalElements[i].querySelector('.element-value').classList.remove('partition-current-left');
                findPartitionPoint(i+1, leftMax, partitionIndex);
            }, 1500);
        }
    }
    
    // Start partition process
    performPartitionStep();
}

// NEW: Return to Original after Partition
function returnToOriginalAfterPartition() {
    // Reset to original array
    myArray = [...originalArrayForPartition];
    originalArrayForPartition = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPartitionRunning = false;
    
    _oplog.info('Partition operation completed - returned to original array');
    _notify.success('Returned to original array after partition operation');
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
// NEW: Partition Array Handler
function handlePartitionArray() {
    const k = parseInt(partitionKValue.value);
    const n = myArray.length;
    
    // Validation
    if (isNaN(k) || k < 1 || k > n) {
        _notify.danger(`Please enter a valid k value between 1 and ${n}`);
        partitionKValue.focus();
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
        _notify.danger('Partition operation requires all array elements to be numbers');
        return;
    }
    
    if (isPartitionMaxSumRunning) {
        _notify.warning('A partition operation is already in progress');
        return;
    }
    
    isPartitionMaxSumRunning = true;
    
    // Store original array
    originalArrayForPartitionMaxSum = [...myArray];
    
    // Perform partition visualization
    performPartitionVisualization(k);
}

// NEW: Perform Partition Visualization
function performPartitionVisualization(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Partition Array for Maximum Sum (k = ${k})</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalPartitionArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">DP Table Visualization</div>
            <div class="transformed-array-container" id="dpTableContainer"></div>
        </div>
        
        <div class="partition-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Partition array into subarrays of length ≤ k to maximize sum</p>
            <p class="mb-0" id="partitionExplanation">Initializing partition algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="partitionStepsContainer">
            <h6 class="text-center">Partition Algorithm Steps</h6>
            <div class="steps-container" id="partitionSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Partition Sum</div>
            <div class="stats-value" id="maxPartitionSumValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPartition" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPartitionMaxSum, 'originalPartitionArray');
    
    // Start partition algorithm animation
    executePartitionAlgorithm(k);
}

// NEW: Execute Partition Algorithm with Animation
function executePartitionAlgorithm(k) {
    const originalContainer = document.getElementById('originalPartitionArray');
    const dpTableContainer = document.getElementById('dpTableContainer');
    const explanation = document.getElementById('partitionExplanation');
    const stepsContainer = document.getElementById('partitionSteps');
    const maxPartitionSumValue = document.getElementById('maxPartitionSumValue');
    const continueButton = document.getElementById('continueAfterPartition');
    
    const arr = originalArrayForPartitionMaxSum.map(val => parseFloat(val));
    const n = arr.length;
    let dp = new Array(n + 1).fill(0);
    let step = 0;
    
    function executePartitionStep(i) {
        if (i > n) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Partition Algorithm Completed!</strong> Maximum sum = ${dp[n]}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Maximum partition sum = ${dp[n]}
                </div>
            `;
            
            maxPartitionSumValue.textContent = dp[n];
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterPartition();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPartition);
            
            return;
        }
        
        step++;
        
        if (i === 0) {
            // Initialize
            explanation.innerHTML = `Step ${step}: Initialize DP table with dp[0] = 0`;
            
            // Create initial DP table
            updateDPTable(dp, n, -1);
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Initialize dp[0] = 0
                </div>
            `;
            
            setTimeout(() => {
                executePartitionStep(1);
            }, 1500);
            
        } else {
            explanation.innerHTML = `Step ${step}: Calculating dp[${i}]`;
            
            let currentMax = 0;
            let bestValue = 0;
            
            // Highlight current position in array
            const originalElements = originalContainer.querySelectorAll('.array-element');
            if (i-1 < originalElements.length) {
                originalElements[i-1].querySelector('.element-value').classList.add('partition-highlight');
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Processing element at position ${i-1} (value = ${arr[i-1]})
                </div>
            `;
            
            function processSubarray(j) {
                if (j > Math.min(k, i)) {
                    // Finished processing all possible subarray lengths
                    dp[i] = bestValue;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}.${j}:</strong> Set dp[${i}] = ${bestValue}
                        </div>
                    `;
                    
                    // Update DP table
                    updateDPTable(dp, n, i);
                    
                    // Remove highlights
                    const allElements = originalContainer.querySelectorAll('.array-element');
                    allElements.forEach(el => {
                        el.querySelector('.element-value').classList.remove('partition-highlight', 'partition-max');
                    });
                    
                    setTimeout(() => {
                        executePartitionStep(i + 1);
                    }, 2000);
                    
                    return;
                }
                
                const currentIndex = i - j;
                currentMax = Math.max(currentMax, arr[currentIndex]);
                
                explanation.innerHTML = `Step ${step}.${j}: Checking subarray length ${j}, current max = ${currentMax}`;
                
                // Highlight the current subarray
                const originalElements = originalContainer.querySelectorAll('.array-element');
                for (let idx = currentIndex; idx < i; idx++) {
                    if (idx >= 0) {
                        const valueDiv = originalElements[idx].querySelector('.element-value');
                        valueDiv.classList.add('partition-highlight');
                        if (idx === currentIndex) {
                            valueDiv.classList.add('partition-max');
                        }
                    }
                }
                
                const candidate = dp[i - j] + currentMax * j;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step ${candidate > bestValue ? 'active' : ''}">
                        <strong>Step ${step}.${j}:</strong> dp[${i-j}] + ${currentMax} × ${j} = ${candidate}
                        ${candidate > bestValue ? ' (NEW BEST!)' : ''}
                    </div>
                `;
                
                if (candidate > bestValue) {
                    bestValue = candidate;
                }
                
                setTimeout(() => {
                    // Remove highlights for next iteration
                    const allElements = originalContainer.querySelectorAll('.array-element');
                    allElements.forEach(el => {
                        el.querySelector('.element-value').classList.remove('partition-highlight', 'partition-max');
                    });
                    
                    processSubarray(j + 1);
                }, 2000);
            }
            
            // Start processing subarrays for current position
            setTimeout(() => {
                processSubarray(1);
            }, 1500);
        }
    }
    
    // Start partition algorithm
    executePartitionStep(0);
}

// NEW: Update DP Table
function updateDPTable(dp, n, currentIndex) {
    const dpTableContainer = document.getElementById('dpTableContainer');
    
    let tableHTML = `
        <table class="dp-table">
            <thead>
                <tr>
                    <th>i</th>
    `;
    
    // Create header row
    for (let i = 0; i <= n; i++) {
        tableHTML += `<th>${i}</th>`;
    }
    
    tableHTML += `
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>dp[i]</strong></td>
    `;
    
    // Create data row
    for (let i = 0; i <= n; i++) {
        const isCurrent = i === currentIndex;
        const isHighlight = i <= currentIndex && dp[i] > 0;
        
        tableHTML += `
            <td class="${isCurrent ? 'dp-current' : ''} ${isHighlight ? 'dp-highlight' : ''}">
                ${dp[i]}
            </td>
        `;
    }
    
    tableHTML += `
                </tr>
            </tbody>
        </table>
    `;
    
    dpTableContainer.innerHTML = tableHTML;
}

// NEW: Return to Original after Partition
function returnToOriginalAfterPartition() {
    // Reset to original array
    myArray = [...originalArrayForPartitionMaxSum];
    originalArrayForPartitionMaxSum = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPartitionMaxSumRunning = false;
    
    // Clear input
    partitionKValue.value = '';
    
    _oplog.info('Partition operation completed - returned to original array');
    _notify.success('Returned to original array after partition operation');
}
// NEW: Partition Labels Operation Handler
function handlePartitionLabelsOperation() {
    const inputString = partitionLabelsStringInput.value.trim();
    
    if (inputString === '') {
        _notify.danger('Please enter a string to partition');
        partitionLabelsStringInput.focus();
        return;
    }
    
    if (isPartitionLabelsOperationRunning) {
        _notify.warning('Partition labels operation is already in progress');
        return;
    }
    
    // Store original array
    originalArrayBeforePartitionLabels = [...myArray];
    
    // Start partition labels visualization
    showPartitionLabelsOperationVisualization(inputString);
}
// NEW: Show Partition Labels Operation Visualization
function showPartitionLabelsOperationVisualization(inputString) {
    isPartitionLabelsOperationRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Partition Labels Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Input String: "${inputString}"</div>
            <div class="original-array-container" id="partitionLabelsStringArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Partitioning Process</div>
            <div class="transformed-array-container" id="partitionLabelsProcessArray"></div>
        </div>
        
        <div class="partition-labels-explanation">
            <p class="mb-2"><strong>Partition Labels Algorithm:</strong> Partition string where each character appears in only one partition</p>
            <p class="mb-0" id="partitionLabelsExplanation">Initializing partition algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="partitionLabelsStepsContainer">
            <h6 class="text-center">Partition Steps</h6>
            <div class="steps-container" id="partitionLabelsSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Partition Sizes</div>
            <div class="stats-value" id="partitionLabelsSizesResult">[]</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Actual Partitions</div>
            <div class="stats-value" id="partitionLabelsStringsResult">[]</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPartitionLabels" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Convert string to array for visualization
    const stringArray = inputString.split('').map((char, index) => `${char}(${index})`);
    renderArrayInContainer(stringArray, 'partitionLabelsStringArray');
    renderArrayInContainer([...stringArray], 'partitionLabelsProcessArray');
    
    // Start partition labels algorithm animation
    performPartitionLabelsAlgorithm(inputString);
}
// NEW: Perform Partition Labels Algorithm Animation
function performPartitionLabelsAlgorithm(inputString) {
    const originalContainer = document.getElementById('partitionLabelsStringArray');
    const processContainer = document.getElementById('partitionLabelsProcessArray');
    const explanation = document.getElementById('partitionLabelsExplanation');
    const stepsContainer = document.getElementById('partitionLabelsSteps');
    const partitionLabelsSizesResult = document.getElementById('partitionLabelsSizesResult');
    const partitionLabelsStringsResult = document.getElementById('partitionLabelsStringsResult');
    const continueButton = document.getElementById('continueAfterPartitionLabels');
    
    const inputStr = inputString;
    const lastOccurrenceMap = {};
    let partitionSizesList = [];
    let partitionStringsList = [];
    let partitionStartIndex = 0;
    let partitionEndIndex = 0;
    let algorithmStepCounter = 0;
    
    // Step 1: Find last occurrence of each character
    function findLastOccurrenceStep(currentIndex) {
        if (currentIndex >= inputStr.length) {
            explanation.innerHTML = 'Step 1 completed: Found last occurrence of all characters';
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1 Complete:</strong> Last occurrence mapping: ${JSON.stringify(lastOccurrenceMap)}
                </div>
            `;
            
            // Move to partitioning step
            setTimeout(() => {
                performPartitioningStep(0);
            }, 2000);
            return;
        }
        
        const currentChar = inputStr[currentIndex];
        lastOccurrenceMap[currentChar] = currentIndex;
        
        explanation.innerHTML = `Step 1: Last occurrence of '${currentChar}' is at index ${currentIndex}`;
        
        // Highlight current character
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[currentIndex].querySelector('.element-value');
        currentElement.classList.add('partition-labels-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step 1:</strong> Character '${currentChar}' last seen at index ${currentIndex}
            </div>
        `;
        
        setTimeout(() => {
            currentElement.classList.remove('partition-labels-current');
            currentElement.classList.add('partition-labels-included');
            
            findLastOccurrenceStep(currentIndex + 1);
        }, 1000);
    }
    
    // Step 2: Perform partitioning
    function performPartitioningStep(currentIndex) {
        if (currentIndex >= inputStr.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Partitioning Completed!</strong> String partitioned into ${partitionSizesList.length} segments.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Partitioning completed! Total partitions: ${partitionSizesList.length}
                </div>
            `;
            
            // Highlight all partitions
            const processElements = processContainer.querySelectorAll('.array-element');
            let currentPosition = 0;
            
            partitionSizesList.forEach((partitionSize, partitionIndex) => {
                const partitionEndPosition = currentPosition + partitionSize - 1;
                const partitionText = inputStr.substring(currentPosition, partitionEndPosition + 1);
                
                // Highlight each partition with delay
                setTimeout(() => {
                    for (let j = currentPosition; j <= partitionEndPosition; j++) {
                        processElements[j].querySelector('.element-value').classList.add('partition-labels-completed');
                    }
                    
                    // Add boundary after partition (except for last one)
                    if (partitionIndex < partitionSizesList.length - 1) {
                        processElements[partitionEndPosition].classList.add('partition-labels-boundary');
                    }
                }, partitionIndex * 500);
                
                currentPosition += partitionSize;
            });
            
            partitionLabelsSizesResult.textContent = JSON.stringify(partitionSizesList);
            partitionLabelsStringsResult.textContent = JSON.stringify(partitionStringsList);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterPartitionLabels();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPartitionLabels);
            
            return;
        }
        
        algorithmStepCounter++;
        const currentChar = inputStr[currentIndex];
        
        // Update partitionEndIndex to be the maximum of current partitionEndIndex and last occurrence of current char
        partitionEndIndex = Math.max(partitionEndIndex, lastOccurrenceMap[currentChar]);
        
        explanation.innerHTML = `Step 2: i=${currentIndex}, char='${currentChar}', current end=${partitionEndIndex}, last occurrence=${lastOccurrenceMap[currentChar]}`;
        
        // Highlight current processing
        const processElements = processContainer.querySelectorAll('.array-element');
        const currentElement = processElements[currentIndex].querySelector('.element-value');
        const endElement = processElements[partitionEndIndex].querySelector('.element-value');
        
        currentElement.classList.add('partition-labels-current');
        endElement.classList.add('partition-labels-boundary');
        
        // Highlight all characters in current window
        for (let j = partitionStartIndex; j <= partitionEndIndex; j++) {
            processElements[j].querySelector('.element-value').classList.add('partition-labels-included');
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${algorithmStepCounter}:</strong> i=${currentIndex}, char='${currentChar}' → end=max(${partitionEndIndex}, ${lastOccurrenceMap[currentChar]}) = ${partitionEndIndex}
            </div>
        `;
        
        // Check if we've reached the end of current partition
        if (currentIndex === partitionEndIndex) {
            setTimeout(() => {
                const currentPartitionSize = partitionEndIndex - partitionStartIndex + 1;
                const currentPartitionString = inputStr.substring(partitionStartIndex, partitionEndIndex + 1);
                
                partitionSizesList.push(currentPartitionSize);
                partitionStringsList.push(currentPartitionString);
                
                explanation.innerHTML = `Partition found! Size: ${currentPartitionSize}, String: "${currentPartitionString}"`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Partition ${partitionSizesList.length}:</strong> Size=${currentPartitionSize}, String="${currentPartitionString}"
                    </div>
                `;
                
                // Highlight the completed partition
                for (let j = partitionStartIndex; j <= partitionEndIndex; j++) {
                    processElements[j].querySelector('.element-value').classList.remove('partition-labels-included');
                    processElements[j].querySelector('.element-value').classList.add('partition-labels-completed');
                }
                
                // Add boundary
                if (currentIndex < inputStr.length - 1) {
                    processElements[partitionEndIndex].classList.add('partition-labels-boundary');
                }
                
                // Remove highlights
                currentElement.classList.remove('partition-labels-current');
                endElement.classList.remove('partition-labels-boundary');
                
                // Move partitionStartIndex to next position
                partitionStartIndex = currentIndex + 1;
                
                performPartitioningStep(currentIndex + 1);
            }, 2000);
        } else {
            setTimeout(() => {
                // Remove temporary highlights
                currentElement.classList.remove('partition-labels-current');
                endElement.classList.remove('partition-labels-boundary');
                
                performPartitioningStep(currentIndex + 1);
            }, 1500);
        }
    }
    
    // Start the algorithm
    findLastOccurrenceStep(0);
}
// NEW: Return to Original after Partition Labels
function returnToOriginalAfterPartitionLabels() {
    // Reset to original array
    myArray = [...originalArrayBeforePartitionLabels];
    originalArrayBeforePartitionLabels = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPartitionLabelsOperationRunning = false;
    
    // Clear input
    partitionLabelsStringInput.value = '';
    
    _oplog.info('Partition labels operation completed - returned to original array');
    _notify.success('Returned to original array after partition labels operation');
}
// NEW: Split Array Largest Sum Handler
function handleSplitArrayLargestSum() {
    const k = parseInt(splitArrayK.value);
    const n = myArray.length;
    
    if (isNaN(k) || k < 1 || k > n) {
        _notify.danger(`Please enter a valid k value between 1 and ${n}`);
        splitArrayK.focus();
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
        _notify.danger('Split Array Largest Sum requires all array elements to be numbers');
        return;
    }
    
    if (isSplitArrayRunning) {
        _notify.warning('Split array operation is already in progress');
        return;
    }
    
    isSplitArrayRunning = true;
    
    // Store original array
    originalArrayForSplit = [...myArray];
    
    // Perform split array visualization
    performSplitArrayVisualization(k);
}

// NEW: Perform Split Array Visualization
function performSplitArrayVisualization(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Split Array Largest Sum (k = ${k})</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSplitArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Binary Search & Split Process</div>
            <div class="transformed-array-container" id="transformedSplitArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Binary search to find minimal largest sum when splitting into ${k} subarrays</p>
            <p class="mb-0" id="splitExplanation">Initializing binary search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="splitStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="splitSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Minimal Largest Sum</div>
            <div class="stats-value" id="minLargestSumValue">-</div>
        </div>
        
        <div id="finalSubarrays" class="mt-3" style="display: none;">
            <h6 class="text-center">Final Subarrays</h6>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSplit" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSplit, 'originalSplitArray');
    renderArrayInContainer([...originalArrayForSplit], 'transformedSplitArray');
    
    executeSplitArrayAlgorithm(k);
}

// NEW: Execute Split Array Algorithm with Animation
function executeSplitArrayAlgorithm(k) {
    const arrayContainer = document.getElementById('transformedSplitArray');
    const explanation = document.getElementById('splitExplanation');
    const stepsContainer = document.getElementById('splitSteps');
    const minLargestSumValue = document.getElementById('minLargestSumValue');
    const finalSubarrays = document.getElementById('finalSubarrays');
    const continueButton = document.getElementById('continueAfterSplit');
    
    const nums = originalArrayForSplit.map(val => parseFloat(val));
    let step = 0;
    
    // Helper function to check if we can split with given max sum
    function canSplit(maxSum) {
        let currentSum = 0;
        let splitsNeeded = 1;
        const splitPoints = [0]; // Start of first subarray
        
        for (let i = 0; i < nums.length; i++) {
            if (currentSum + nums[i] <= maxSum) {
                currentSum += nums[i];
            } else {
                splitsNeeded++;
                currentSum = nums[i];
                splitPoints.push(i);
                if (splitsNeeded > k) {
                    return { canSplit: false, splitPoints };
                }
            }
        }
        splitPoints.push(nums.length); // End of last subarray
        return { canSplit: true, splitPoints };
    }
    
    // Binary search bounds
    let left = Math.max(...nums);
    let right = nums.reduce((sum, num) => sum + num, 0);
    let result = right;
    
    function performBinarySearchStep() {
        if (left > right) {
            // Binary search completed
            explanation.innerHTML = `<strong>Binary Search Completed!</strong> Minimal largest sum = ${result}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Binary search completed. Minimal largest sum = ${result}
                </div>
            `;
            
            minLargestSumValue.textContent = result;
            
            // Show final splitting
            showFinalSplitting(result);
            return;
        }
        
        const mid = Math.floor((left + right) / 2);
        step++;
        
        explanation.innerHTML = `Binary Search Step ${step}: Testing maxSum = ${mid} (range: ${left}-${right})`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Testing maxSum = ${mid}, Range = [${left}, ${right}]
            </div>
        `;
        
        // Highlight current mid value being tested
        const elements = arrayContainer.querySelectorAll('.array-element');
        elements.forEach(el => {
            el.querySelector('.element-value').classList.add('split-current');
        });
        
        setTimeout(() => {
            const { canSplit: canSplitResult, splitPoints } = canSplit(mid);
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${canSplitResult ? 'active' : ''}">
                    <strong>Test ${step}:</strong> maxSum = ${mid} → ${canSplitResult ? 'CAN split' : 'CANNOT split'}
                </div>
            `;
            
            if (canSplitResult) {
                explanation.innerHTML = `maxSum = ${mid} → CAN split (moving left)`;
                result = mid;
                right = mid - 1;
                
                // Show successful split visualization
                showSplitVisualization(splitPoints, mid, true);
            } else {
                explanation.innerHTML = `maxSum = ${mid} → CANNOT split (moving right)`;
                left = mid + 1;
                
                // Show failed split visualization
                showSplitVisualization(splitPoints, mid, false);
            }
            
            // Remove current highlights
            setTimeout(() => {
                elements.forEach(el => {
                    el.querySelector('.element-value').classList.remove('split-current');
                });
                
                // Continue binary search
                performBinarySearchStep();
            }, 2000);
        }, 1500);
    }
    
    function showSplitVisualization(splitPoints, maxSum, isSuccessful) {
        const elements = arrayContainer.querySelectorAll('.array-element');
        
        // Highlight subarrays with different colors
        for (let i = 0; i < splitPoints.length - 1; i++) {
            const start = splitPoints[i];
            const end = splitPoints[i + 1];
            let subarraySum = 0;
            
            for (let j = start; j < end; j++) {
                elements[j].querySelector('.element-value').classList.add('split-included');
                subarraySum += nums[j];
            }
            
            // Highlight boundary if this is the problematic subarray
            if (!isSuccessful && subarraySum > maxSum && i < splitPoints.length - 2) {
                for (let j = start; j < end; j++) {
                    elements[j].querySelector('.element-value').classList.add('split-boundary');
                }
            }
        }
    }
    
    function showFinalSplitting(finalMaxSum) {
        const { splitPoints } = canSplit(finalMaxSum);
        const elements = arrayContainer.querySelectorAll('.array-element');
        finalSubarrays.style.display = 'block';
        finalSubarrays.innerHTML = '<h6 class="text-center">Final Subarrays</h6>';
        
        // Clear previous highlights
        elements.forEach(el => {
            const valueDiv = el.querySelector('.element-value');
            valueDiv.classList.remove('split-included', 'split-boundary', 'split-current');
        });
        
        // Create and display final subarrays
        for (let i = 0; i < splitPoints.length - 1; i++) {
            const start = splitPoints[i];
            const end = splitPoints[i + 1];
            const subarray = nums.slice(start, end);
            const subarraySum = subarray.reduce((sum, num) => sum + num, 0);
            
            // Highlight this subarray
            for (let j = start; j < end; j++) {
                setTimeout(() => {
                    elements[j].querySelector('.element-value').classList.add('split-optimal');
                }, (j - start) * 200);
            }
            
            // Create subarray display
            const subarrayDiv = document.createElement('div');
            subarrayDiv.className = 'split-subarray';
            subarrayDiv.innerHTML = `
                <div class="subarray-label">Subarray ${i + 1}</div>
                <div class="original-array-container" id="subarray${i}"></div>
                <div class="subarray-sum">Sum: ${subarraySum}</div>
            `;
            finalSubarrays.appendChild(subarrayDiv);
            
            // Render this subarray
            renderArrayInContainer(subarray, `subarray${i}`);
        }
        
        explanation.innerHTML = `<strong>Final Result:</strong> Array split into ${k} subarrays with minimal largest sum = ${finalMaxSum}`;
        
        continueButton.style.display = 'block';
        
        // Auto-return after 20 seconds
        setTimeout(() => {
            returnToOriginalAfterSplit();
        }, 20000);
        
        continueButton.addEventListener('click', returnToOriginalAfterSplit);
    }
    
    // Start binary search
    explanation.innerHTML = `Starting binary search: left = ${left}, right = ${right}`;
    stepsContainer.innerHTML = `
        <div class="algorithm-step active">
            <strong>Initial:</strong> Binary search range = [${left}, ${right}]
        </div>
    `;
    
    setTimeout(() => {
        performBinarySearchStep();
    }, 1000);
}

// NEW: Return to Original after Split Operation
function returnToOriginalAfterSplit() {
    // Reset to original array
    myArray = [...originalArrayForSplit];
    originalArrayForSplit = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSplitArrayRunning = false;
    
    // Clear input
    splitArrayK.value = '';
    
    _oplog.info('Split array largest sum operation completed - returned to original array');
    _notify.success('Returned to original array after split operation');
}
// Helper function to render array in a specific container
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
// NEW: Split Array with Equal Sum Handler
function handleSplitEqualSum() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length < 3) {
        _notify.danger('Please add at least 3 elements to the array');
        return;
    }
    
    if (isSplitEqualSumRunning) {
        _notify.warning('Split operation is already in progress');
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
        _notify.danger('Split operation requires all array elements to be numbers');
        return;
    }
    
    isSplitEqualSumRunning = true;
    
    // Store original array
    originalArrayForEqualSplit = [...myArray];
    
    // Start split visualization
    showSplitEqualSumVisualization();
}

// NEW: Show Split Equal Sum Visualization
function showSplitEqualSumVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Split Array into Three Equal Sum Parts</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="splitArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find if array can be split into three contiguous parts with equal sum</p>
            <p class="mb-0" id="splitExplanation">Initializing split algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="splitStepsContainer">
            <h6 class="text-center">Split Algorithm Steps</h6>
            <div class="steps-container" id="splitSteps"></div>
        </div>
        
        <div id="splitResult" class="mt-3"></div>
        
        <div id="splitPartsContainer" class="split-parts-container" style="display: none;"></div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSplit" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForEqualSplit, 'splitArray');
    
    performSplitEqualSumAlgorithm();
}

// NEW: Perform Split Equal Sum Algorithm with Animation
function performSplitEqualSumAlgorithm() {
    const arrayContainer = document.getElementById('splitArray');
    const explanation = document.getElementById('splitExplanation');
    const stepsContainer = document.getElementById('splitSteps');
    const resultContainer = document.getElementById('splitResult');
    const partsContainer = document.getElementById('splitPartsContainer');
    const continueButton = document.getElementById('continueAfterSplit');
    
    const nums = originalArrayForEqualSplit.map(val => parseFloat(val));
    const totalSum = nums.reduce((a, b) => a + b, 0);
    let step = 0;
    
    function executeStep() {
        switch (step) {
            case 0:
                // Step 1: Calculate total sum
                explanation.innerHTML = `Step 1: Calculating total sum of the array`;
                
                // Highlight all elements
                const elements = arrayContainer.querySelectorAll('.array-element');
                elements.forEach((el, index) => {
                    setTimeout(() => {
                        el.querySelector('.element-value').classList.add('equal-sum-current');
                    }, index * 200);
                });
                
                setTimeout(() => {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 1:</strong> Total sum = ${totalSum} (${nums.join(' + ')})
                        </div>
                    `;
                    
                    // Remove highlights
                    elements.forEach(el => {
                        el.querySelector('.element-value').classList.remove('equal-sum-current');
                    });
                    
                    step++;
                    executeStep();
                }, nums.length * 200 + 500);
                break;
                
            case 1:
                // Step 2: Check if divisible by 3
                explanation.innerHTML = `Step 2: Checking if total sum is divisible by 3`;
                
                const divisibleBy3 = totalSum % 3 === 0;
                
                setTimeout(() => {
                    if (divisibleBy3) {
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Step 2:</strong> ${totalSum} ÷ 3 = ${totalSum / 3} (Divisible by 3 ✓)
                            </div>
                        `;
                    } else {
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Step 2:</strong> ${totalSum} ÷ 3 = ${(totalSum / 3).toFixed(2)} (Not divisible by 3 ✗)
                            </div>
                        `;
                        
                        // Show failure result
                        resultContainer.innerHTML = `
                            <div class="equal-sum-result-error">
                                <h6 class="text-danger"><i class="fas fa-times-circle me-2"></i>Equal Sum Split Not Possible</h6>
                                <p class="mb-0">Total sum ${totalSum} is not divisible by 3</p>
                            </div>
                        `;
                        
                        explanation.innerHTML = `<strong>Algorithm Failed:</strong> Total sum not divisible by 3`;
                        
                        // Show continue button
                        continueButton.style.display = 'block';
                        continueButton.addEventListener('click', returnToOriginalAfterEqualSplit);
                        
                        // Auto-return after 20 seconds
                        setTimeout(returnToOriginalAfterEqualSplit, 20000);
                        return;
                    }
                    
                    step++;
                    executeStep();
                }, 1500);
                break;
                
            case 2:
                // Step 3: Find first split point
                const targetSum = totalSum / 3;
                explanation.innerHTML = `Step 3: Finding first split point (target sum = ${targetSum})`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step 3:</strong> Searching for first split point where cumulative sum = ${targetSum}
                    </div>
                `;
                
                findFirstSplitPoint(targetSum, 0);
                break;
        }
    }
    
    function findFirstSplitPoint(targetSum, currentIndex) {
        if (currentIndex >= nums.length - 2) {
            // No first split point found
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step 3 Failed:</strong> No first split point found
                </div>
            `;
            
            resultContainer.innerHTML = `
                <div class="equal-sum-result-error">
                    <h6 class="text-danger"><i class="fas fa-times-circle me-2"></i>Equal Sum Split Not Possible</h6>
                    <p class="mb-0">Cannot find first split point with sum = ${targetSum}</p>
                </div>
            `;
            
            explanation.innerHTML = `<strong>Algorithm Failed:</strong> No first split point found`;
            
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', returnToOriginalAfterEqualSplit);
            setTimeout(returnToOriginalAfterEqualSplit, 20000);
            return;
        }
        
        const elements = arrayContainer.querySelectorAll('.array-element');
        
        // Highlight current element being processed
        if (currentIndex > 0) {
            elements[currentIndex - 1].querySelector('.element-value').classList.remove('equal-sum-current');
        }
        elements[currentIndex].querySelector('.element-value').classList.add('equal-sum-current');
        
        // Calculate cumulative sum up to current index
        let cumulativeSum = 0;
        for (let i = 0; i <= currentIndex; i++) {
            cumulativeSum += nums[i];
        }
        
        explanation.innerHTML = `Step 3: Checking index ${currentIndex}, cumulative sum = ${cumulativeSum}`;
        
        setTimeout(() => {
            if (cumulativeSum === targetSum) {
                // First split point found
                elements[currentIndex].querySelector('.element-value').classList.remove('equal-sum-current');
                elements[currentIndex].querySelector('.element-value').classList.add('equal-sum-split-point');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3 Success:</strong> First split point at index ${currentIndex} (sum = ${cumulativeSum})
                    </div>
                `;
                
                step++;
                findSecondSplitPoint(targetSum, currentIndex + 1, currentIndex);
            } else {
                // Continue searching
                currentIndex++;
                findFirstSplitPoint(targetSum, currentIndex);
            }
        }, 1000);
    }
    
    function findSecondSplitPoint(targetSum, currentIndex, firstSplit) {
        if (currentIndex >= nums.length - 1) {
            // No second split point found
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step 4 Failed:</strong> No second split point found
                </div>
            `;
            
            resultContainer.innerHTML = `
                <div class="equal-sum-result-error">
                    <h6 class="text-danger"><i class="fas fa-times-circle me-2"></i>Equal Sum Split Not Possible</h6>
                    <p class="mb-0">Cannot find second split point with sum = ${targetSum}</p>
                </div>
            `;
            
            explanation.innerHTML = `<strong>Algorithm Failed:</strong> No second split point found`;
            
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', returnToOriginalAfterEqualSplit);
            setTimeout(returnToOriginalAfterEqualSplit, 20000);
            return;
        }
        
        const elements = arrayContainer.querySelectorAll('.array-element');
        
        // Highlight current element being processed
        if (currentIndex > firstSplit + 1) {
            elements[currentIndex - 1].querySelector('.element-value').classList.remove('equal-sum-current');
        }
        elements[currentIndex].querySelector('.element-value').classList.add('equal-sum-current');
        
        // Calculate cumulative sum from firstSplit+1 to currentIndex
        let cumulativeSum = 0;
        for (let i = firstSplit + 1; i <= currentIndex; i++) {
            cumulativeSum += nums[i];
        }
        
        explanation.innerHTML = `Step 4: Finding second split point at index ${currentIndex}, cumulative sum = ${cumulativeSum}`;
        
        setTimeout(() => {
            if (cumulativeSum === targetSum) {
                // Second split point found
                elements[currentIndex].querySelector('.element-value').classList.remove('equal-sum-current');
                elements[currentIndex].querySelector('.element-value').classList.add('equal-sum-split-point');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4 Success:</strong> Second split point at index ${currentIndex} (sum = ${cumulativeSum})
                    </div>
                `;
                
                // Verify third part
                verifyThirdPart(targetSum, firstSplit, currentIndex);
            } else {
                // Continue searching
                currentIndex++;
                findSecondSplitPoint(targetSum, currentIndex, firstSplit);
            }
        }, 1000);
    }
    
    function verifyThirdPart(targetSum, firstSplit, secondSplit) {
        explanation.innerHTML = `Step 5: Verifying third part sum`;
        
        // Calculate third part sum
        let thirdSum = 0;
        for (let i = secondSplit + 1; i < nums.length; i++) {
            thirdSum += nums[i];
        }
        
        setTimeout(() => {
            if (thirdSum === targetSum) {
                // Success!
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 5 Success:</strong> Third part sum = ${thirdSum} ✓
                    </div>
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Array can be split into three equal sum parts!
                    </div>
                `;
                
                resultContainer.innerHTML = `
                    <div class="equal-sum-result-success">
                        <h6 class="text-success"><i class="fas fa-check-circle me-2"></i>Equal Sum Split Possible!</h6>
                        <p class="mb-0">Array successfully split into three parts with equal sum ${targetSum}</p>
                    </div>
                `;
                
                // Show the three parts
                showSplitParts(firstSplit, secondSplit);
                
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step 5 Failed:</strong> Third part sum = ${thirdSum} (expected ${targetSum}) ✗
                    </div>
                `;
                
                resultContainer.innerHTML = `
                    <div class="equal-sum-result-error">
                        <h6 class="text-danger"><i class="fas fa-times-circle me-2"></i>Equal Sum Split Not Possible</h6>
                        <p class="mb-0">Third part sum ${thirdSum} ≠ ${targetSum}</p>
                    </div>
                `;
            }
            
            explanation.innerHTML = `<strong>Algorithm Completed!</strong>`;
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', returnToOriginalAfterEqualSplit);
            setTimeout(returnToOriginalAfterEqualSplit, 20000);
        }, 1500);
    }
    
    function showSplitParts(firstSplit, secondSplit) {
        const part1 = nums.slice(0, firstSplit + 1);
        const part2 = nums.slice(firstSplit + 1, secondSplit + 1);
        const part3 = nums.slice(secondSplit + 1);
        
        partsContainer.style.display = 'flex';
        partsContainer.innerHTML = `
            <div class="split-part">
                <div class="split-part-title">Part 1 (Sum: ${part1.reduce((a, b) => a + b, 0)})</div>
                <div class="split-part-array">
                    ${part1.map(val => `<div class="split-part-element equal-sum-part1">${val}</div>`).join('')}
                </div>
            </div>
            <div class="split-part">
                <div class="split-part-title">Part 2 (Sum: ${part2.reduce((a, b) => a + b, 0)})</div>
                <div class="split-part-array">
                    ${part2.map(val => `<div class="split-part-element equal-sum-part2">${val}</div>`).join('')}
                </div>
            </div>
            <div class="split-part">
                <div class="split-part-title">Part 3 (Sum: ${part3.reduce((a, b) => a + b, 0)})</div>
                <div class="split-part-array">
                    ${part3.map(val => `<div class="split-part-element equal-sum-part3">${val}</div>`).join('')}
                </div>
            </div>
        `;
        
        // Also highlight the parts in the main array
        const elements = arrayContainer.querySelectorAll('.array-element');
        for (let i = 0; i <= firstSplit; i++) {
            elements[i].querySelector('.element-value').classList.add('equal-sum-part1');
        }
        for (let i = firstSplit + 1; i <= secondSplit; i++) {
            elements[i].querySelector('.element-value').classList.add('equal-sum-part2');
        }
        for (let i = secondSplit + 1; i < nums.length; i++) {
            elements[i].querySelector('.element-value').classList.add('equal-sum-part3');
        }
    }
    
    // Start the algorithm
    executeStep();
}

// NEW: Return to Original after Split Operation
function returnToOriginalAfterEqualSplit() {
    // Reset to original array
    myArray = [...originalArrayForEqualSplit];
    originalArrayForEqualSplit = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSplitEqualSumRunning = false;
    
    _oplog.info('Split equal sum operation completed - returned to original array');
    _notify.success('Returned to original array after split operation');
}
// NEW: Show sequence input group
function showSequenceInput(type) {
    if (isSequenceOperationRunning) {
        _notify.warning('A sequence operation is already in progress');
        return;
    }
    
    // Hide all input groups first
    document.getElementById('kConsecutiveInputGroup').style.display = 'none';
    document.getElementById('increasingSequencesInputGroup').style.display = 'none';
    document.getElementById('balancedStringsInputGroup').style.display = 'none';
    
    // Show the appropriate input group
    switch(type) {
        case 'consecutive':
            document.getElementById('kConsecutiveInputGroup').style.display = 'block';
            document.getElementById('kConsecutiveValue').focus();
            break;
        case 'increasing':
            document.getElementById('increasingSequencesInputGroup').style.display = 'block';
            document.getElementById('kIncreasingValue').focus();
            break;
        case 'balanced':
            document.getElementById('balancedStringsInputGroup').style.display = 'block';
            document.getElementById('balancedStringInput').focus();
            break;
    }
    
    currentSequenceOperation = type;
}

// NEW: Cancel sequence operation
function cancelSequenceOperation(type) {
    document.getElementById('kConsecutiveInputGroup').style.display = 'none';
    document.getElementById('increasingSequencesInputGroup').style.display = 'none';
    document.getElementById('balancedStringsInputGroup').style.display = 'none';
    
    document.getElementById('kConsecutiveValue').value = '';
    document.getElementById('kIncreasingValue').value = '';
    document.getElementById('balancedStringInput').value = '';
    
    currentSequenceOperation = null;
    _oplog.info('Cancelled sequence operation');
}

// NEW: Handle sequence operation
function handleSequenceOperation(type) {
    if (isSequenceOperationRunning) {
        _notify.warning('A sequence operation is already in progress');
        return;
    }
    
    switch(type) {
        case 'consecutive':
            handleDivideKConsecutive();
            break;
        case 'increasing':
            handleDivideIncreasingSequences();
            break;
        case 'balanced':
            handleSplitBalancedStrings();
            break;
    }
}

// NEW: Divide Array in Sets of K Consecutive Numbers
function handleDivideKConsecutive() {
    const k = parseInt(document.getElementById('kConsecutiveValue').value);
    
    if (isNaN(k) || k < 2) {
        _notify.danger('Please enter a valid k value (≥ 2)');
        document.getElementById('kConsecutiveValue').focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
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
        _notify.danger('This operation requires all array elements to be numbers');
        return;
    }
    
    isSequenceOperationRunning = true;
    originalArrayForSequence = [...myArray];
    
    // Hide input group
    document.getElementById('kConsecutiveInputGroup').style.display = 'none';
    
    // Start visualization
    showKConsecutiveVisualization(k);
}

// NEW: Show K Consecutive Visualization
function showKConsecutiveVisualization(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Divide Array in Sets of K Consecutive Numbers (k=${k})</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSequenceArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Sequence Division Process</div>
            <div class="transformed-array-container" id="transformedSequenceArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Divide array into sequences of ${k} consecutive numbers</p>
            <p class="mb-0" id="sequenceExplanation">Initializing sequence division...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="sequenceStepsContainer">
            <h6 class="text-center">Sequence Division Steps</h6>
            <div class="steps-container" id="sequenceSteps"></div>
        </div>
        
        <div class="sequences-container mt-3" id="sequencesContainer" style="display: none;">
            <h6 class="text-center">Formed Sequences</h6>
            <div id="sequencesList" class="text-center"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSequence" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSequence, 'originalSequenceArray');
    renderArrayInContainer([...originalArrayForSequence], 'transformedSequenceArray');
    
    performKConsecutiveAnimation(k);
}

// NEW: Perform K Consecutive Animation
function performKConsecutiveAnimation(k) {
    const originalContainer = document.getElementById('originalSequenceArray');
    const transformedContainer = document.getElementById('transformedSequenceArray');
    const explanation = document.getElementById('sequenceExplanation');
    const stepsContainer = document.getElementById('sequenceSteps');
    const sequencesContainer = document.getElementById('sequencesContainer');
    const sequencesList = document.getElementById('sequencesList');
    const continueButton = document.getElementById('continueAfterSequence');
    
    const nums = originalArrayForSequence.map(val => parseInt(val));
    const n = nums.length;
    
    // Check divisibility
    if (n % k !== 0) {
        explanation.innerHTML = `<strong>Cannot divide:</strong> ${n} elements not divisible by ${k}`;
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 1:</strong> Check divisibility - ${n} % ${k} = ${n % k} ≠ 0
            </div>
            <div class="algorithm-step active">
                <strong>Result:</strong> ❌ Cannot divide array into sequences of length ${k}
            </div>
        `;
        
        // Highlight error
        const elements = transformedContainer.querySelectorAll('.array-element');
        elements.forEach(el => {
            el.querySelector('.element-value').classList.add('sequence-error');
        });
        
        continueButton.style.display = 'block';
        continueButton.addEventListener('click', returnToOriginalAfterSequence);
        
        // Auto-return after 20 seconds
        setTimeout(returnToOriginalAfterSequence, 20000);
        return;
    }
    
    // Create frequency counter
    const count = {};
    nums.forEach(num => {
        count[num] = (count[num] || 0) + 1;
    });
    
    const sortedNums = Object.keys(count).map(Number).sort((a, b) => a - b);
    let sequences = [];
    let step = 0;
    let success = true;
    
    explanation.innerHTML = `Step ${++step}: Array has ${n} elements, divisible by ${k}. Starting sequence formation...`;
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 1:</strong> Check divisibility - ${n} % ${k} = 0 ✓
        </div>
        <div class="algorithm-step active">
            <strong>Step 2:</strong> Frequency count: ${JSON.stringify(count)}
        </div>
        <div class="algorithm-step active">
            <strong>Step 3:</strong> Unique sorted keys: [${sortedNums.join(', ')}]
        </div>
    `;
    
    function processNextNumber(numIndex) {
        if (numIndex >= sortedNums.length) {
            // Algorithm completed
            if (success) {
                explanation.innerHTML = `<strong>Success!</strong> All elements divided into sequences of length ${k}`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> ✅ SUCCESS: All elements divided into sequences of length ${k}
                    </div>
                `;
                
                // Show all sequences
                sequencesContainer.style.display = 'block';
                sequencesList.innerHTML = '';
                sequences.forEach((seq, idx) => {
                    const seqDiv = document.createElement('div');
                    seqDiv.className = 'sequence-item';
                    seqDiv.textContent = `Sequence ${idx + 1}: [${seq.join(', ')}]`;
                    sequencesList.appendChild(seqDiv);
                });
            }
            
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', returnToOriginalAfterSequence);
            
            // Auto-return after 20 seconds
            setTimeout(returnToOriginalAfterSequence, 20000);
            return;
        }
        
        const num = sortedNums[numIndex];
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Iteration ${numIndex + 1}:</strong> Processing number ${num}
            </div>
        `;
        
        explanation.innerHTML = `Processing number ${num} (count: ${count[num]})`;
        
        // Highlight current number
        const elements = transformedContainer.querySelectorAll('.array-element');
        elements.forEach((el, idx) => {
            if (parseInt(nums[idx]) === num && count[num] > 0) {
                el.querySelector('.element-value').classList.add('sequence-current');
            }
        });
        
        setTimeout(() => {
            while (count[num] > 0) {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>  Starting sequence from ${num}</strong>
                    </div>
                `;
                
                const currentSequence = [num];
                
                // Try to form sequence of length k
                let sequenceValid = true;
                for (let i = 1; i < k; i++) {
                    const nextNum = num + i;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>    Looking for next number:</strong> ${nextNum}
                        </div>
                    `;
                    
                    if (!count[nextNum] || count[nextNum] < count[num]) {
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>    ❌ Not enough ${nextNum}</strong> (has ${count[nextNum] || 0}, need at least ${count[num]})
                            </div>
                        `;
                        sequenceValid = false;
                        success = false;
                        break;
                    }
                    
                    currentSequence.push(nextNum);
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>    ✓ Found ${nextNum}</strong>, sequence so far: [${currentSequence.join(', ')}]
                        </div>
                    `;
                }
                
                if (!sequenceValid) {
                    explanation.innerHTML = `<strong>Failed!</strong> Cannot form sequence starting from ${num}`;
                    
                    // Highlight error
                    elements.forEach((el, idx) => {
                        if (parseInt(nums[idx]) === num) {
                            el.querySelector('.element-value').classList.add('sequence-error');
                        }
                    });
                    
                    continueButton.style.display = 'block';
                    continueButton.addEventListener('click', returnToOriginalAfterSequence);
                    
                    // Auto-return after 20 seconds
                    setTimeout(returnToOriginalAfterSequence, 20000);
                    return;
                }
                
                // Decrease counts and mark elements as used
                for (let i = 0; i < k; i++) {
                    const decreaseNum = num + i;
                    count[decreaseNum]--;
                    
                    // Mark elements as used in visualization
                    elements.forEach((el, idx) => {
                        if (parseInt(nums[idx]) === decreaseNum) {
                            const valueDiv = el.querySelector('.element-value');
                            valueDiv.classList.remove('sequence-current');
                            valueDiv.classList.add('sequence-used');
                            valueDiv.textContent = `${nums[idx]} (used)`;
                        }
                    });
                }
                
                sequences.push(currentSequence);
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>  ✅ Completed sequence:</strong> [${currentSequence.join(', ')}]
                    </div>
                `;
                
                explanation.innerHTML = `Completed sequence: [${currentSequence.join(', ')}]`;
            }
            
            // Remove current highlight
            elements.forEach((el, idx) => {
                if (parseInt(nums[idx]) === num) {
                    el.querySelector('.element-value').classList.remove('sequence-current');
                }
            });
            
            // Process next number
            processNextNumber(numIndex + 1);
        }, 2000);
    }
    
    // Start processing
    processNextNumber(0);
}

// NEW: Divide Array Into Increasing Sequences
function handleDivideIncreasingSequences() {
    const k = parseInt(document.getElementById('kIncreasingValue').value);
    
    if (isNaN(k) || k < 2) {
        _notify.danger('Please enter a valid k value (≥ 2)');
        document.getElementById('kIncreasingValue').focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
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
        _notify.danger('This operation requires all array elements to be numbers');
        return;
    }
    
    isSequenceOperationRunning = true;
    originalArrayForSequence = [...myArray];
    
    // Hide input group
    document.getElementById('increasingSequencesInputGroup').style.display = 'none';
    
    // Start visualization
    showIncreasingSequencesVisualization(k);
}

// NEW: Show Increasing Sequences Visualization
function showIncreasingSequencesVisualization(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Divide Array Into Increasing Sequences (k=${k})</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSequenceArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Sequence Analysis</div>
            <div class="transformed-array-container" id="transformedSequenceArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Check if array can be divided into increasing sequences of length ≥ ${k}</p>
            <p class="mb-0" id="sequenceExplanation">Initializing sequence analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="sequenceStepsContainer">
            <h6 class="text-center">Sequence Analysis Steps</h6>
            <div class="steps-container" id="sequenceSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Frequency</div>
            <div class="stats-value" id="maxFreqValue">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Maximum Possible Sequences</div>
            <div class="stats-value" id="maxSequencesValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSequence" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSequence, 'originalSequenceArray');
    renderArrayInContainer([...originalArrayForSequence], 'transformedSequenceArray');
    
    performIncreasingSequencesAnimation(k);
}

// NEW: Perform Increasing Sequences Animation
function performIncreasingSequencesAnimation(k) {
    const originalContainer = document.getElementById('originalSequenceArray');
    const transformedContainer = document.getElementById('transformedSequenceArray');
    const explanation = document.getElementById('sequenceExplanation');
    const stepsContainer = document.getElementById('sequenceSteps');
    const maxFreqValue = document.getElementById('maxFreqValue');
    const maxSequencesValue = document.getElementById('maxSequencesValue');
    const continueButton = document.getElementById('continueAfterSequence');
    
    const nums = originalArrayForSequence.map(val => parseInt(val));
    const n = nums.length;
    let step = 0;
    
    explanation.innerHTML = `Step ${++step}: Analyzing array for sequence division...`;
    
    // Create frequency counter
    const count = {};
    nums.forEach(num => {
        count[num] = (count[num] || 0) + 1;
    });
    
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 1:</strong> Input array: [${nums.join(', ')}], k: ${k}
        </div>
        <div class="algorithm-step active">
            <strong>Step 2:</strong> Frequency count: ${JSON.stringify(count)}
        </div>
    `;
    
    // Find maximum frequency
    const maxFreq = Math.max(...Object.values(count));
    maxFreqValue.textContent = maxFreq;
    
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 3:</strong> Maximum frequency of any element: ${maxFreq}
        </div>
    `;
    
    explanation.innerHTML = `Maximum frequency found: ${maxFreq}`;
    
    // Highlight elements with maximum frequency
    const elements = transformedContainer.querySelectorAll('.array-element');
    let maxFreqElements = [];
    Object.keys(count).forEach(num => {
        if (count[num] === maxFreq) {
            maxFreqElements.push(parseInt(num));
        }
    });
    
    setTimeout(() => {
        elements.forEach((el, idx) => {
            if (maxFreqElements.includes(nums[idx])) {
                el.querySelector('.element-value').classList.add('sequence-current');
            }
        });
        
        explanation.innerHTML = `Highlighting elements with maximum frequency (${maxFreq})`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 4:</strong> Minimum sequences needed (max frequency): ${maxFreq}
            </div>
        `;
        
        setTimeout(() => {
            const totalElements = n;
            const maxPossibleSequences = Math.floor(totalElements / k);
            maxSequencesValue.textContent = maxPossibleSequences;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 5:</strong> Total elements: ${totalElements}
                </div>
                <div class="algorithm-step active">
                    <strong>Step 6:</strong> Maximum possible sequences (total_elements // k): ${maxPossibleSequences}
                </div>
            `;
            
            explanation.innerHTML = `Checking if ${maxFreq} ≤ ${maxPossibleSequences}`;
            
            setTimeout(() => {
                if (maxFreq <= maxPossibleSequences) {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 7:</strong> ✅ SUCCESS: ${maxFreq} ≤ ${maxPossibleSequences}
                        </div>
                        <div class="algorithm-step active">
                            <strong>Result:</strong> We can create ${maxFreq} sequences
                        </div>
                    `;
                    
                    explanation.innerHTML = `<strong>Success!</strong> Array can be divided into increasing sequences`;
                    
                    // Highlight success
                    elements.forEach(el => {
                        el.querySelector('.element-value').classList.add('sequence-highlight');
                    });
                } else {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 7:</strong> ❌ FAILED: ${maxFreq} > ${maxPossibleSequences}
                        </div>
                        <div class="algorithm-step active">
                            <strong>Result:</strong> Need ${maxFreq} sequences but can only create ${maxPossibleSequences}
                        </div>
                    `;
                    
                    explanation.innerHTML = `<strong>Failed!</strong> Cannot divide array into required sequences`;
                    
                    // Highlight error
                    elements.forEach(el => {
                        el.querySelector('.element-value').classList.add('sequence-error');
                    });
                }
                
                continueButton.style.display = 'block';
                continueButton.addEventListener('click', returnToOriginalAfterSequence);
                
                // Auto-return after 20 seconds
                setTimeout(returnToOriginalAfterSequence, 20000);
            }, 2000);
        }, 2000);
    }, 2000);
}

// NEW: Split a String in Balanced Strings
function handleSplitBalancedStrings() {
    const inputString = document.getElementById('balancedStringInput').value.trim().toUpperCase();
    
    if (inputString === '') {
        _notify.danger('Please enter a string');
        document.getElementById('balancedStringInput').focus();
        return;
    }
    
    // Validate string contains only L and R
    if (!/^[LR]+$/i.test(inputString)) {
        _notify.danger('String should contain only L and R characters');
        document.getElementById('balancedStringInput').focus();
        return;
    }
    
    isSequenceOperationRunning = true;
    currentSequenceOperation = 'balanced';
    
    // Don't set originalArrayForSequence for balanced strings
    // since we're not modifying the actual array
    
    // Hide input group
    document.getElementById('balancedStringsInputGroup').style.display = 'none';
    
    // Start visualization
    showBalancedStringsVisualization(inputString);
}
// NEW: Show Balanced Strings Visualization
function showBalancedStringsVisualization(inputString) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Split a String in Balanced Strings</h5>
        
        <div class="array-group">
            <div class="array-label">Input String</div>
            <div class="original-array-container" id="originalStringArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Balanced Strings Detection</div>
            <div class="transformed-array-container" id="transformedStringArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Split string into maximum number of balanced strings (equal L and R)</p>
            <p class="mb-0" id="stringExplanation">Initializing balanced strings detection...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="stringStepsContainer">
            <h6 class="text-center">Balanced Strings Steps</h6>
            <div class="steps-container" id="stringSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Balanced Strings Found</div>
            <div class="stats-value" id="balancedCountValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterString" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Array View
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderStringInContainer(inputString, 'originalStringArray');
    renderStringInContainer(inputString, 'transformedStringArray');
    
    performBalancedStringsAnimation(inputString);
}

// NEW: Render string in container
function renderStringInContainer(str, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    for (let i = 0; i < str.length; i++) {
        const charElement = document.createElement('div');
        charElement.className = `balanced-string-char ${str[i]}`;
        charElement.textContent = str[i];
        charElement.setAttribute('data-index', i);
        container.appendChild(charElement);
    }
}

// NEW: Perform Balanced Strings Animation
function performBalancedStringsAnimation(inputString) {
    const originalContainer = document.getElementById('originalStringArray');
    const transformedContainer = document.getElementById('transformedStringArray');
    const explanation = document.getElementById('stringExplanation');
    const stepsContainer = document.getElementById('stringSteps');
    const balancedCountValue = document.getElementById('balancedCountValue');
    const continueButton = document.getElementById('continueAfterString');
    
    const chars = inputString.split('');
    let balance = 0;
    let count = 0;
    let currentSegment = [];
    let step = 0;
    
    explanation.innerHTML = `Step ${++step}: Starting balanced strings detection...`;
    
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 1:</strong> Input string: "${inputString}"
        </div>
        <div class="algorithm-step active">
            <strong>Step 2:</strong> Initialize balance = 0, count = 0
        </div>
    `;
    
    function processNextChar(i) {
        if (i >= chars.length) {
            // Algorithm completed
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> ✅ Found ${count} balanced strings
                </div>
            `;
            
            explanation.innerHTML = `<strong>Completed!</strong> Found ${count} balanced strings`;
            balancedCountValue.textContent = count;
            
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', returnToOriginalAfterSequence);
            
            // Auto-return after 20 seconds
            setTimeout(returnToOriginalAfterSequence, 20000);
            return;
        }
        
        const char = chars[i];
        currentSegment.push(char);
        
        // Update balance
        if (char === 'L') balance++;
        else balance--;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step + 2}:</strong> Character ${i} = '${char}', balance = ${balance}, current segment: "${currentSegment.join('')}"
            </div>
        `;
        
        explanation.innerHTML = `Processing character ${i} ('${char}'), balance: ${balance}`;
        
        // Highlight current character
        const charElements = transformedContainer.querySelectorAll('.balanced-string-char');
        charElements[i].classList.add('current');
        
        setTimeout(() => {
            if (balance === 0) {
                // Found a balanced string
                count++;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>✅ Balanced string found!</strong> Segment: "${currentSegment.join('')}"
                    </div>
                `;
                
                explanation.innerHTML = `Found balanced string: "${currentSegment.join('')}"`;
                
                // Highlight the balanced segment
                for (let j = i - currentSegment.length + 1; j <= i; j++) {
                    charElements[j].classList.remove('current');
                    charElements[j].classList.add('balanced');
                }
                
                currentSegment = [];
                balancedCountValue.textContent = count;
            }
            
            // Remove current highlight if not balanced
            if (balance !== 0) {
                charElements[i].classList.remove('current');
            }
            
            step++;
            processNextChar(i + 1);
        }, 1500);
    }
    
    // Start processing
    processNextChar(0);
}

// NEW: Return to original after sequence operations
function returnToOriginalAfterSequence() {
    // Only reset to original array if we were working with array operations
    // For balanced strings, we need to preserve the original array state
    if (currentSequenceOperation === 'consecutive' || currentSequenceOperation === 'increasing') {
        // Reset to original array for consecutive and increasing operations
        myArray = [...originalArrayForSequence];
    }
    // For balanced strings, we don't modify myArray, so no need to reset
    
    originalArrayForSequence = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSequenceOperationRunning = false;
    currentSequenceOperation = null;
    
    // Clear inputs
    document.getElementById('kConsecutiveValue').value = '';
    document.getElementById('kIncreasingValue').value = '';
    document.getElementById('balancedStringInput').value = '';
    
    _oplog.info('Sequence operation completed - returned to original array');
    _notify.success('Returned to original array after sequence operation');
}
// NEW: Count Number of Nice Subarrays Handler
function handleCountNiceSubarrays() {
    const k = parseInt(niceSubarrayK.value);
    
    if (isNaN(k) || k < 1) {
        _notify.danger('Please enter a valid k value (≥ 1)');
        niceSubarrayK.focus();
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
        _notify.danger('Nice subarray counting requires all array elements to be numbers');
        return;
    }
    
    if (isNiceSubarrayRunning) {
        _notify.warning('Nice subarray counting is already in progress');
        return;
    }
    
    isNiceSubarrayRunning = true;
    
    // Store original array
    originalArrayForNiceSubarray = [...myArray];
    
    // Perform nice subarray visualization
    performNiceSubarrayVisualization(k);
}

// NEW: Perform Nice Subarray Visualization
function performNiceSubarrayVisualization(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Count Number of Nice Subarrays (k = ${k})</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="niceSubarrayOriginal"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Nice Subarrays Counting Process</div>
            <div class="transformed-array-container" id="niceSubarrayProcess"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Nice Subarrays:</strong> Count subarrays with exactly ${k} odd numbers</p>
            <p class="mb-0" id="niceSubarrayExplanation">Initializing nice subarray counting...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="niceSubarrayStepsContainer">
            <h6 class="text-center">Nice Subarray Counting Steps</h6>
            <div class="steps-container" id="niceSubarraySteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Nice Subarrays</div>
            <div class="stats-value" id="niceSubarrayCount">0</div>
        </div>
        
        <div class="nice-subarray-results mt-3" id="niceSubarrayResults" style="display: none;">
            <h6>Found Nice Subarrays</h6>
            <div id="niceSubarraysList"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterNiceSubarray" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForNiceSubarray, 'niceSubarrayOriginal');
    renderArrayInContainer([...originalArrayForNiceSubarray], 'niceSubarrayProcess');
    
    performNiceSubarrayAlgorithm(k);
}

// NEW: Perform Nice Subarray Algorithm with Animation
function performNiceSubarrayAlgorithm(k) {
    const originalContainer = document.getElementById('niceSubarrayOriginal');
    const processContainer = document.getElementById('niceSubarrayProcess');
    const explanation = document.getElementById('niceSubarrayExplanation');
    const stepsContainer = document.getElementById('niceSubarraySteps');
    const niceSubarrayCount = document.getElementById('niceSubarrayCount');
    const niceSubarrayResults = document.getElementById('niceSubarrayResults');
    const niceSubarraysList = document.getElementById('niceSubarraysList');
    const continueButton = document.getElementById('continueAfterNiceSubarray');
    
    const nums = originalArrayForNiceSubarray.map(val => parseInt(val));
    let totalNiceSubarrays = 0;
    let foundSubarrays = [];
    let step = 0;
    
    // First, classify elements as odd/even
    explanation.innerHTML = 'Step 1: Classifying elements as odd or even';
    
    const elements = processContainer.querySelectorAll('.array-element');
    elements.forEach((el, index) => {
        setTimeout(() => {
            const valueDiv = el.querySelector('.element-value');
            if (nums[index] % 2 === 1) {
                valueDiv.classList.add('nice-subarray-odd');
            } else {
                valueDiv.classList.add('nice-subarray-even');
            }
        }, index * 200);
    });
    
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 1:</strong> Classified elements - odd numbers highlighted in orange
        </div>
    `;
    
    // Implement the atMostK function with animation
    function atMostK(kValue) {
        if (kValue < 0) return 0;
        
        let left = 0;
        let count = 0;
        let result = 0;
        let subStep = 0;
        
        function processRightPointer(right) {
            if (right >= nums.length) {
                return result;
            }
            
            subStep++;
            step++;
            
            // Highlight current right pointer
            const currentElements = processContainer.querySelectorAll('.array-element');
            const rightElement = currentElements[right].querySelector('.element-value');
            rightElement.classList.add('nice-subarray-current');
            
            explanation.innerHTML = `Processing element at index ${right}: ${nums[right]} (${nums[right] % 2 === 1 ? 'ODD' : 'EVEN'})`;
            
            // Check if current element is odd
            if (nums[right] % 2 === 1) {
                count++;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}:</strong> nums[${right}] = ${nums[right]} is ODD → count = ${count}
                    </div>
                `;
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}:</strong> nums[${right}] = ${nums[right]} is EVEN → count = ${count}
                    </div>
                `;
            }
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            setTimeout(() => {
                // Adjust left pointer if count exceeds k
                if (count > kValue) {
                    explanation.innerHTML = `Count (${count}) > k (${kValue}), adjusting left pointer`;
                    
                    function adjustLeftPointer() {
                        if (count > kValue && left <= right) {
                            const leftElement = currentElements[left].querySelector('.element-value');
                            leftElement.classList.add('nice-subarray-boundary');
                            
                            setTimeout(() => {
                                if (nums[left] % 2 === 1) {
                                    count--;
                                    stepsContainer.innerHTML += `
                                        <div class="algorithm-step">
                                            <strong>Adjust:</strong> nums[${left}] = ${nums[left]} is ODD → count = ${count}
                                        </div>
                                    `;
                                } else {
                                    stepsContainer.innerHTML += `
                                        <div class="algorithm-step">
                                            <strong>Adjust:</strong> nums[${left}] = ${nums[left]} is EVEN → count = ${count}
                                        </div>
                                    `;
                                }
                                
                                leftElement.classList.remove('nice-subarray-boundary');
                                left++;
                                
                                // Continue adjusting if needed
                                setTimeout(() => {
                                    if (count > kValue) {
                                        adjustLeftPointer();
                                    } else {
                                        completeRightStep(right);
                                    }
                                }, 800);
                            }, 500);
                        } else {
                            completeRightStep(right);
                        }
                    }
                    
                    adjustLeftPointer();
                } else {
                    completeRightStep(right);
                }
                
                function completeRightStep(right) {
                    // Calculate result for current window
                    result += (right - left + 1);
                    
                    // Highlight the current valid window
                    for (let i = left; i <= right; i++) {
                        currentElements[i].querySelector('.element-value').classList.add('nice-subarray-included');
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Valid Window:</strong> [${left}, ${right}] → result += ${right - left + 1} = ${result}
                        </div>
                    `;
                    
                    niceSubarrayCount.textContent = result;
                    
                    // Remove current highlight and move to next
                    rightElement.classList.remove('nice-subarray-current');
                    
                    // Remove window highlights after delay
                    setTimeout(() => {
                        for (let i = left; i <= right; i++) {
                            currentElements[i].querySelector('.element-value').classList.remove('nice-subarray-included');
                        }
                        
                        // Process next right pointer
                        processRightPointer(right + 1);
                    }, 1000);
                }
            }, 1500);
        }
        
        // Start processing from right = 0
        processRightPointer(0);
        return result;
    }
    
    // Execute atMostK for k and k-1
    setTimeout(() => {
        explanation.innerHTML = `Step 2: Calculating number of subarrays with at most ${k} odd numbers`;
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Phase 1:</strong> Calculate subarrays with at most ${k} odd numbers
            </div>
        `;
        
        const atMostKResult = atMostK(k);
        
        setTimeout(() => {
            explanation.innerHTML = `Step 3: Calculating number of subarrays with at most ${k-1} odd numbers`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Phase 2:</strong> Calculate subarrays with at most ${k-1} odd numbers
                </div>
            `;
            
            // Reset for second calculation
            const atMostKMinus1Result = atMostK(k - 1);
            
            setTimeout(() => {
                // Calculate final result
                totalNiceSubarrays = atMostKResult - atMostKMinus1Result;
                
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> Nice subarrays = atMost(${k}) - atMost(${k-1}) = ${atMostKResult} - ${atMostKMinus1Result} = ${totalNiceSubarrays}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final Result:</strong> numberOfSubarrays(${k}) = atMost(${k}) - atMost(${k-1}) = ${atMostKResult} - ${atMostKMinus1Result} = ${totalNiceSubarrays}
                    </div>
                `;
                
                niceSubarrayCount.textContent = totalNiceSubarrays;
                
                // Find and display example nice subarrays
                findNiceSubarraysExamples(nums, k);
                niceSubarrayResults.style.display = 'block';
                
                continueButton.style.display = 'block';
                
                // Auto-return after 20 seconds
                setTimeout(() => {
                    returnToOriginalAfterNiceSubarray();
                }, 20000);
                
                continueButton.addEventListener('click', returnToOriginalAfterNiceSubarray);
                
            }, 2000);
        }, 2000);
    }, 2000);
}

// NEW: Find example nice subarrays for display
function findNiceSubarraysExamples(nums, k) {
    const examples = [];
    const n = nums.length;
    
    // Find first few examples
    for (let left = 0; left < n; left++) {
        let oddCount = 0;
        for (let right = left; right < n; right++) {
            if (nums[right] % 2 === 1) {
                oddCount++;
            }
            
            if (oddCount === k) {
                examples.push(`[${left}, ${right}]`);
            }
            
            if (oddCount > k) {
                break;
            }
            
            // Limit examples to avoid too many
            if (examples.length >= 8) break;
        }
        if (examples.length >= 8) break;
    }
    
    const niceSubarraysList = document.getElementById('niceSubarraysList');
    if (examples.length > 0) {
        examples.forEach(example => {
            const subarrayItem = document.createElement('span');
            subarrayItem.className = 'nice-subarray-item';
            subarrayItem.textContent = example;
            niceSubarraysList.appendChild(subarrayItem);
        });
    } else {
        niceSubarraysList.innerHTML = '<p>No nice subarrays found</p>';
    }
}

// NEW: Return to Original after Nice Subarray Operation
function returnToOriginalAfterNiceSubarray() {
    // Reset to original array
    myArray = [...originalArrayForNiceSubarray];
    originalArrayForNiceSubarray = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isNiceSubarrayRunning = false;
    
    // Clear input
    niceSubarrayK.value = '';
    
    _oplog.info('Nice subarray counting completed - returned to original array');
    _notify.success('Returned to original array after nice subarray counting');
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
// NEW: K Different Integers Handler
function handleKDifferentIntegers() {
    const k = parseInt(kDifferentIntegers.value);
    
    if (isNaN(k) || k < 1) {
        _notify.danger('Please enter a valid k value (≥ 1)');
        kDifferentIntegers.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Check if array contains integers - more flexible validation
    let allIntegers = true;
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (isNaN(num)) {
            allIntegers = false;
            break;
        }
    }
    
    if (!allIntegers) {
        _notify.danger('This operation requires all array elements to be numbers');
        return;
    }
    
    if (isKDistinctRunning) {
        _notify.warning('K distinct integers operation is already in progress');
        return;
    }
    
    isKDistinctRunning = true;
    
    // Store original array
    originalArrayForKDistinct = [...myArray];
    
    // Perform K distinct integers visualization
    performKDistinctVisualization(k);
}
// NEW: Perform K Distinct Visualization
function performKDistinctVisualization(k) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Subarrays with Exactly ${k} Different Integers</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalKDistinctArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Sliding Window Process</div>
            <div class="transformed-array-container" id="transformedKDistinctArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Count subarrays with exactly ${k} distinct integers using sliding window</p>
            <p class="mb-0" id="kDistinctExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="kDistinctStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="kDistinctSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Subarrays with Exactly ${k} Distinct Integers</div>
            <div class="stats-value" id="kDistinctCount">0</div>
        </div>
        
        <div class="subarrays-results mt-3" id="kDistinctSubarraysResults" style="display: none;">
            <h6 class="text-center">Found Subarrays</h6>
            <div id="kDistinctSubarraysList" class="mt-2"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterKDistinct" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForKDistinct, 'originalKDistinctArray');
    renderArrayInContainer([...originalArrayForKDistinct], 'transformedKDistinctArray');
    
    executeKDistinctAlgorithm(k);
}
// NEW: Execute K Distinct Algorithm with Animation
function executeKDistinctAlgorithm(k) {
    const originalContainer = document.getElementById('originalKDistinctArray');
    const transformedContainer = document.getElementById('transformedKDistinctArray');
    const explanation = document.getElementById('kDistinctExplanation');
    const stepsContainer = document.getElementById('kDistinctSteps');
    const kDistinctCount = document.getElementById('kDistinctCount');
    const kDistinctSubarraysResults = document.getElementById('kDistinctSubarraysResults');
    const kDistinctSubarraysList = document.getElementById('kDistinctSubarraysList');
    const continueButton = document.getElementById('continueAfterKDistinct');
    
    // Convert array elements to numbers
    const nums = originalArrayForKDistinct.map(val => parseFloat(val));
    let totalCount = 0;
    let foundSubarrays = [];
    let step = 0;
    
    // Helper function to count subarrays with at most k distinct integers
    function atMostK(kValue) {
        if (kValue < 0) return 0;
        
        let left = 0;
        let freq = {};
        let distinctCount = 0;
        let result = 0;
        
        for (let right = 0; right < nums.length; right++) {
            // Add current number to frequency map
            const num = nums[right];
            freq[num] = (freq[num] || 0) + 1;
            
            // If this is a new distinct number
            if (freq[num] === 1) {
                distinctCount++;
            }
            
            // Shrink window if we have more than k distinct numbers
            while (distinctCount > kValue) {
                freq[nums[left]]--;
                if (freq[nums[left]] === 0) {
                    distinctCount--;
                }
                left++;
            }
            
            // Add number of subarrays ending at right
            result += (right - left + 1);
        }
        
        return result;
    }
    
    // Calculate result using the mathematical approach
    totalCount = atMostK(k) - atMostK(k - 1);
    
    // Now perform the visualization by finding actual subarrays
    function findAndDisplaySubarrays() {
        explanation.innerHTML = `Finding all subarrays with exactly ${k} distinct integers...`;
        
        // Find all subarrays with exactly k distinct integers
        foundSubarrays = [];
        for (let start = 0; start < nums.length; start++) {
            const freq = {};
            let distinctCount = 0;
            
            for (let end = start; end < nums.length; end++) {
                const num = nums[end];
                
                // Update frequency and distinct count
                if (!freq[num]) {
                    freq[num] = 0;
                    distinctCount++;
                }
                freq[num]++;
                
                // If we have exactly k distinct integers
                if (distinctCount === k) {
                    foundSubarrays.push({
                        start: start,
                        end: end,
                        subarray: nums.slice(start, end + 1)
                    });
                } 
                // If we exceed k distinct integers, break inner loop
                else if (distinctCount > k) {
                    break;
                }
            }
        }
        
        // Display results
        displayKDistinctResults();
    }
    
    function displayKDistinctResults() {
        step++;
        explanation.innerHTML = `<strong>Algorithm Completed!</strong> Found ${foundSubarrays.length} subarrays with exactly ${k} distinct integers.`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Found ${foundSubarrays.length} subarrays with exactly ${k} distinct integers
            </div>
            <div class="algorithm-step active">
                <strong>Formula:</strong> exactlyK = atMostK(${k}) - atMostK(${k-1}) = ${atMostK(k)} - ${atMostK(k-1)} = ${totalCount}
            </div>
        `;
        
        kDistinctCount.textContent = totalCount;
        
        // Show found subarrays
        if (foundSubarrays.length > 0) {
            kDistinctSubarraysResults.style.display = 'block';
            kDistinctSubarraysList.innerHTML = '';
            
            // Group subarrays by length for better display
            const groupedSubarrays = {};
            foundSubarrays.forEach(sub => {
                const length = sub.end - sub.start + 1;
                if (!groupedSubarrays[length]) {
                    groupedSubarrays[length] = [];
                }
                groupedSubarrays[length].push(sub);
            });
            
            // Display grouped subarrays
            Object.keys(groupedSubarrays).sort((a, b) => a - b).forEach(length => {
                const group = groupedSubarrays[length];
                const groupDiv = document.createElement('div');
                groupDiv.className = 'mb-3';
                groupDiv.innerHTML = `<strong>Length ${length}:</strong> ${group.length} subarray(s)`;
                
                const subarraysDiv = document.createElement('div');
                subarraysDiv.className = 'd-flex flex-wrap gap-2 mt-1';
                
                group.forEach(sub => {
                    const subarrayBadge = document.createElement('span');
                    subarrayBadge.className = 'badge bg-info subarray-item';
                    subarrayBadge.textContent = `[${sub.start}-${sub.end}]: [${sub.subarray.join(', ')}]`;
                    subarraysDiv.appendChild(subarrayBadge);
                });
                
                groupDiv.appendChild(subarraysDiv);
                kDistinctSubarraysList.appendChild(groupDiv);
            });
        } else {
            kDistinctSubarraysResults.style.display = 'block';
            kDistinctSubarraysList.innerHTML = '<p class="text-center text-muted">No subarrays found</p>';
        }
        
        // Highlight all found subarrays in the array
        highlightKDistinctSubarrays();
    }
       function highlightKDistinctSubarrays() {
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        // Reset all elements first
        transformedElements.forEach(el => {
            el.querySelector('.element-value').classList.remove('window-included', 'window-max', 'kadane-included');
        });
        
        if (foundSubarrays.length === 0) {
            // No subarrays found, show continue button immediately
            continueButton.style.display = 'block';
            setTimeout(() => {
                returnToOriginalAfterKDistinct();
            }, 20000);
            continueButton.addEventListener('click', returnToOriginalAfterKDistinct);
            return;
        }
        
        // Highlight each found subarray with a delay
        let delay = 0;
        foundSubarrays.forEach((sub, index) => {
            setTimeout(() => {
                // Highlight the current subarray
                for (let i = sub.start; i <= sub.end; i++) {
                    transformedElements[i].querySelector('.element-value').classList.add('kadane-included');
                }
                
                // If this is the last subarray, add special highlight
                if (index === foundSubarrays.length - 1) {
                    setTimeout(() => {
                        for (let i = sub.start; i <= sub.end; i++) {
                            transformedElements[i].querySelector('.element-value').classList.add('kadane-max-subarray');
                        }
                        
                        // Show continue button
                        continueButton.style.display = 'block';
                        
                        // Auto-return after 20 seconds
                        setTimeout(() => {
                            returnToOriginalAfterKDistinct();
                        }, 20000);
                        
                        continueButton.addEventListener('click', returnToOriginalAfterKDistinct);
                    }, 1000);
                }
            }, delay);
            
            delay += 800; // Delay between highlighting different subarrays
        });
    }
    
    // Start the algorithm
    setTimeout(() => {
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 1:</strong> Using sliding window approach to count subarrays
            </div>
            <div class="algorithm-step">
                <strong>Step 2:</strong> exactlyK(k) = atMostK(k) - atMostK(k-1)
            </div>
        `;
        
        setTimeout(() => {
            findAndDisplaySubarrays();
        }, 2000);
    }, 1000);
}
// NEW: Return to Original after K Distinct Operation
function returnToOriginalAfterKDistinct() {
    // Reset to original array
    myArray = [...originalArrayForKDistinct];
    originalArrayForKDistinct = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isKDistinctRunning = false;
    
    // Clear input
    kDifferentIntegers.value = '';
    
    _oplog.info(`K distinct integers operation completed - found subarrays with exactly k different integers`);
    _notify.success('Returned to original array after K distinct integers operation');
}
// Add this function with other utility functions
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = `
            <div class="array-empty-state">
                <i class="fas fa-layer-group"></i>
                <h4>Array is Empty</h4>
                <p>No elements to display</p>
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
// NEW: Three Characters Substrings Handler
function handleThreeCharsSubstrings() {
    if (isThreeCharsRunning) {
        _notify.warning('Three characters substring operation is already in progress');
        return;
    }

    // Show input group
    threeCharsInputGroup.style.display = 'block';
    threeCharsInput.focus();
    
    _oplog.info('Started three characters substring counting operation');
}

// NEW: Confirm Three Characters Handler
function handleConfirmThreeChars() {
    const inputString = threeCharsInput.value.trim();
    
    if (inputString === '') {
        _notify.danger('Please enter a string');
        threeCharsInput.focus();
        return;
    }
    
    // Check if string contains at least one of each required character
    if (!inputString.includes('a') || !inputString.includes('b') || !inputString.includes('c')) {
        _notify.show('String must contain at least one "a", one "b", and one "c" character', 'warning');
        threeCharsInput.focus();
        return;
    }
    
    inputStringForThreeChars = inputString;
    
    // Store original array
    originalArrayForThreeChars = [...myArray];
    
    // Hide input group
    threeCharsInputGroup.style.display = 'none';
    threeCharsInput.value = '';
    
    // Start three characters visualization
    showThreeCharsVisualization();
}

// NEW: Cancel Three Characters Handler
function handleCancelThreeChars() {
    threeCharsInputGroup.style.display = 'none';
    threeCharsInput.value = '';
    
    _oplog.info('Cancelled three characters substring operation');
    _notify.info('Three characters substring operation cancelled');
}

// NEW: Show Three Characters Visualization
function showThreeCharsVisualization() {
    isThreeCharsRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Number of Substrings Containing All Three Characters ('a', 'b', 'c')</h5>
        
        <div class="array-group">
            <div class="array-label">Input String: "${inputStringForThreeChars}"</div>
            <div class="original-array-container" id="threeCharsArray"></div>
        </div>
        
        <div class="substring-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Count substrings containing at least one 'a', one 'b', and one 'c'</p>
            <p class="mb-0" id="threeCharsExplanation">Initializing substring counting...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="threeCharsStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="threeCharsSteps"></div>
        </div>
        
        <div class="substring-results mt-3">
            <div class="stats-card">
                <div>Total Valid Substrings</div>
                <div class="stats-value" id="totalValidSubstrings">0</div>
            </div>
            <div id="validSubstringsList" class="mt-3"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterThreeChars" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Convert string to array for visualization
    const stringArray = inputStringForThreeChars.split('').map((char, index) => `${char}(${index})`);
    renderArrayInContainer(stringArray, 'threeCharsArray');
    
    performThreeCharsAlgorithm();
}

// NEW: Perform Three Characters Algorithm with Animation
function performThreeCharsAlgorithm() {
    const arrayContainer = document.getElementById('threeCharsArray');
    const explanation = document.getElementById('threeCharsExplanation');
    const stepsContainer = document.getElementById('threeCharsSteps');
    const totalValidSubstrings = document.getElementById('totalValidSubstrings');
    const validSubstringsList = document.getElementById('validSubstringsList');
    const continueButton = document.getElementById('continueAfterThreeChars');
    
    const s = inputStringForThreeChars;
    let count = 0;
    let lastSeen = [-1, -1, -1]; // [a, b, c]
    let step = 0;
    let allValidSubstrings = [];
    
    function performAlgorithmStep(i) {
        if (i >= s.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Found ${count} valid substrings.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total valid substrings = ${count}
                </div>
            `;
            
            totalValidSubstrings.textContent = count;
            
            // Display all valid substrings
            if (allValidSubstrings.length > 0) {
                validSubstringsList.innerHTML = '<h6>Valid Substrings Found:</h6>';
                allValidSubstrings.forEach(sub => {
                    const subElement = document.createElement('span');
                    subElement.className = 'valid-substring-item';
                    subElement.textContent = sub;
                    subElement.title = `Substring: ${sub}`;
                    validSubstringsList.appendChild(subElement);
                });
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterThreeChars();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterThreeChars);
            
            return;
        }
        
        step++;
        const char = s[i];
        
        explanation.innerHTML = `Step ${step}: Processing character at index ${i} = '${char}'`;
        
        // Highlight current character
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[i].querySelector('.element-value');
        currentElement.classList.add('substring-current');
        
        // Update last seen position
        let charIndex = -1;
        if (char === 'a') charIndex = 0;
        else if (char === 'b') charIndex = 1;
        else if (char === 'c') charIndex = 2;
        
        if (charIndex !== -1) {
            lastSeen[charIndex] = i;
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${step}:</strong> Character '${char}' at index ${i} - 
                Last seen: a=${lastSeen[0]}, b=${lastSeen[1]}, c=${lastSeen[2]}
            </div>
        `;
        
        setTimeout(() => {
            // Calculate minimum index
            const minIndex = Math.min(...lastSeen);
            
            if (minIndex !== -1) {
                // Valid substring found
                const validCount = minIndex + 1;
                count += validCount;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step} Result:</strong> min(last_seen) = ${minIndex} - 
                        Adding ${validCount} new valid substrings (total: ${count})
                    </div>
                `;
                
                // Highlight the valid substrings range
                for (let start = 0; start <= minIndex; start++) {
                    setTimeout(() => {
                        const startElement = elements[start].querySelector('.element-value');
                        const endElement = elements[i].querySelector('.element-value');
                        
                        startElement.classList.add('substring-start');
                        endElement.classList.add('substring-end');
                        
                        // Store the valid substring
                        const substring = s.substring(start, i + 1);
                        if (!allValidSubstrings.includes(substring)) {
                            allValidSubstrings.push(substring);
                        }
                        
                        setTimeout(() => {
                            startElement.classList.remove('substring-start');
                            endElement.classList.remove('substring-end');
                            startElement.classList.add('substring-valid');
                            endElement.classList.add('substring-valid');
                        }, 500);
                    }, start * 100);
                }
                
                totalValidSubstrings.textContent = count;
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step} Result:</strong> Not all characters seen yet - no new valid substrings
                    </div>
                `;
            }
            
            // Remove current highlight
            currentElement.classList.remove('substring-current');
            
            // Scroll steps container to bottom
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Continue to next character
            setTimeout(() => {
                performAlgorithmStep(i + 1);
            }, 1000 + (minIndex !== -1 ? minIndex * 100 : 0));
            
        }, 1500);
    }
    
    // Start algorithm execution
    performAlgorithmStep(0);
}

// NEW: Return to Original after Three Characters Operation
function returnToOriginalAfterThreeChars() {
    // Reset to original array
    myArray = [...originalArrayForThreeChars];
    originalArrayForThreeChars = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isThreeCharsRunning = false;
    inputStringForThreeChars = '';
    
    _oplog.info('Three characters substring operation completed - returned to original array');
    _notify.success('Returned to original array after substring operation');
}
// NEW: Longest Turbulent Subarray Handler
function handleLongestTurbulentSubarray() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isTurbulentRunning) {
        _notify.warning('Turbulent subarray operation is already in progress');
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
        _notify.danger('Turbulent subarray operation requires all array elements to be numbers');
        return;
    }
    
    if (myArray.length < 2) {
        _notify.warning('Array must have at least 2 elements for turbulent subarray');
        return;
    }
    
    // Store original array
    originalArrayForTurbulent = [...myArray];
    
    // Show turbulent subarray visualization
    showTurbulentSubarrayVisualization();
}

// NEW: Show Turbulent Subarray Visualization
function showTurbulentSubarrayVisualization() {
    isTurbulentRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Longest Turbulent Subarray</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalTurbulentArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Turbulent Subarray Detection</div>
            <div class="transformed-array-container" id="transformedTurbulentArray"></div>
        </div>
        
        <div class="turbulent-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find longest subarray where comparison signs alternate between elements</p>
            <p class="mb-0" id="turbulentExplanation">Initializing turbulent subarray detection...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="turbulentStepsContainer">
            <h6 class="text-center">Turbulent Subarray Detection Steps</h6>
            <div class="steps-container" id="turbulentSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Longest Turbulent Subarray Length</div>
            <div class="stats-value" id="turbulentLengthValue">1</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Turbulent Subarray Indices</div>
            <div class="stats-value" id="turbulentIndicesValue">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterTurbulent" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForTurbulent, 'originalTurbulentArray');
    renderArrayInContainer([...originalArrayForTurbulent], 'transformedTurbulentArray');
    
    performTurbulentSubarrayAnimation();
}

// NEW: Perform Turbulent Subarray Animation
function performTurbulentSubarrayAnimation() {
    const originalContainer = document.getElementById('originalTurbulentArray');
    const transformedContainer = document.getElementById('transformedTurbulentArray');
    const explanation = document.getElementById('turbulentExplanation');
    const stepsContainer = document.getElementById('turbulentSteps');
    const turbulentLengthValue = document.getElementById('turbulentLengthValue');
    const turbulentIndicesValue = document.getElementById('turbulentIndicesValue');
    const continueButton = document.getElementById('continueAfterTurbulent');
    
    const arr = originalArrayForTurbulent.map(val => parseFloat(val));
    const n = arr.length;
    
    let maxLength = 1;
    let currentLength = 1;
    let start = 0;
    let bestStart = 0;
    let bestEnd = 0;
    let step = 0;
    
    // Store all turbulent subarrays found
    let turbulentSubarrays = [];
    
    function performTurbulentStep(i) {
        if (i >= n) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Longest turbulent subarray found.`;
            
            // Store the last turbulent subarray if applicable
            if (currentLength > 1) {
                turbulentSubarrays.push({
                    length: currentLength,
                    subarray: arr.slice(start, bestEnd + 1),
                    start: start,
                    end: bestEnd
                });
            }
            
            const bestSubarray = arr.slice(bestStart, bestEnd + 1);
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Longest turbulent subarray length = ${maxLength}
                </div>
                <div class="algorithm-step active">
                    <strong>Subarray:</strong> [${bestSubarray.join(', ')}]
                </div>
                <div class="algorithm-step active">
                    <strong>Indices:</strong> [${bestStart}, ${bestEnd}]
                </div>
            `;
            
            // Highlight the longest turbulent subarray
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            for (let j = bestStart; j <= bestEnd; j++) {
                setTimeout(() => {
                    transformedElements[j].querySelector('.element-value').classList.add('turbulent-max');
                }, (j - bestStart) * 200);
            }
            
            turbulentLengthValue.textContent = maxLength;
            turbulentIndicesValue.textContent = `${bestStart} to ${bestEnd}`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds as requested
            setTimeout(() => {
                returnToOriginalAfterTurbulent();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterTurbulent);
            
            return;
        }
        
        step++;
        
        if (i === 1) {
            // First comparison
            explanation.innerHTML = `Step ${step}: First comparison between indices 0 and 1`;
            
            const elements = transformedContainer.querySelectorAll('.array-element');
            elements[0].querySelector('.element-value').classList.add('turbulent-current');
            elements[1].querySelector('.element-value').classList.add('turbulent-compare-up');
            
            // Show comparison
            const comparison = arr[1] > arr[0] ? 'UP' : arr[1] < arr[0] ? 'DOWN' : 'EQUAL';
            const comparisonClass = arr[1] > arr[0] ? 'comparison-up' : arr[1] < arr[0] ? 'comparison-down' : 'comparison-equal';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Compare [0]=${arr[0]} and [1]=${arr[1]}
                    <div class="turbulent-comparison">
                        <span>${arr[0]}</span>
                        <span class="comparison-arrow ${comparisonClass}">${comparison === 'UP' ? '↗' : comparison === 'DOWN' ? '↘' : '='}</span>
                        <span>${arr[1]}</span>
                    </div>
                </div>
            `;
            
            setTimeout(() => {
                // Remove temporary highlights
                elements[0].querySelector('.element-value').classList.remove('turbulent-current');
                elements[1].querySelector('.element-value').classList.remove('turbulent-compare-up');
                
                if (arr[1] !== arr[0]) {
                    currentLength = 2;
                    maxLength = Math.max(maxLength, currentLength);
                    if (currentLength === maxLength) {
                        bestStart = start;
                        bestEnd = 1;
                    }
                    
                    elements[0].querySelector('.element-value').classList.add('turbulent-included');
                    elements[1].querySelector('.element-value').classList.add('turbulent-included');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Result:</strong> Turbulent sequence started, length = ${currentLength}
                        </div>
                    `;
                } else {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Result:</strong> Equal values, cannot start turbulent sequence
                        </div>
                    `;
                }
                
                turbulentLengthValue.textContent = maxLength;
                turbulentIndicesValue.textContent = `${bestStart} to ${bestEnd}`;
                
                performTurbulentStep(i + 1);
            }, 2000);
            
        } else {
            // Subsequent comparisons
            explanation.innerHTML = `Step ${step}: Checking turbulence at index ${i}`;
            
            const elements = transformedContainer.querySelectorAll('.array-element');
            
            // Highlight current and previous elements
            elements[i-2].querySelector('.element-value').classList.add('turbulent-current');
            elements[i-1].querySelector('.element-value').classList.add('turbulent-compare-up');
            elements[i].querySelector('.element-value').classList.add('turbulent-compare-down');
            
            // Calculate comparisons
            const prevCompare = arr[i-1] > arr[i-2];
            const currCompare = arr[i] > arr[i-1];
            
            const prevComparison = arr[i-1] > arr[i-2] ? 'UP' : arr[i-1] < arr[i-2] ? 'DOWN' : 'EQUAL';
            const currComparison = arr[i] > arr[i-1] ? 'UP' : arr[i] < arr[i-1] ? 'DOWN' : 'EQUAL';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Checking turbulence condition
                    <div class="turbulent-comparison">
                        <span>[${i-2}]=${arr[i-2]}</span>
                        <span class="comparison-arrow ${prevComparison === 'UP' ? 'comparison-up' : prevComparison === 'DOWN' ? 'comparison-down' : 'comparison-equal'}">
                            ${prevComparison === 'UP' ? '↗' : prevComparison === 'DOWN' ? '↘' : '='}
                        </span>
                        <span>[${i-1}]=${arr[i-1]}</span>
                        <span class="comparison-arrow ${currComparison === 'UP' ? 'comparison-up' : currComparison === 'DOWN' ? 'comparison-down' : 'comparison-equal'}">
                            ${currComparison === 'UP' ? '↗' : currComparison === 'DOWN' ? '↘' : '='}
                        </span>
                        <span>[${i}]=${arr[i]}</span>
                    </div>
                </div>
            `;
            
            setTimeout(() => {
                // Remove temporary highlights
                elements[i-2].querySelector('.element-value').classList.remove('turbulent-current');
                elements[i-1].querySelector('.element-value').classList.remove('turbulent-compare-up');
                elements[i].querySelector('.element-value').classList.remove('turbulent-compare-down');
                
                // Check turbulent condition
                const isTurbulent = (arr[i-1] !== arr[i-2] && 
                                   arr[i] !== arr[i-1] && 
                                   prevCompare !== currCompare);
                
                if (isTurbulent) {
                    currentLength++;
                    if (currentLength > maxLength) {
                        maxLength = currentLength;
                        bestStart = start;
                        bestEnd = i;
                    }
                    
                    // Highlight the extended turbulent sequence
                    for (let j = start; j <= i; j++) {
                        elements[j].querySelector('.element-value').classList.add('turbulent-included');
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Result:</strong> Turbulent condition satisfied! Length = ${currentLength}
                        </div>
                    `;
                    
                } else {
                    // Store current turbulent subarray
                    if (currentLength > 1) {
                        turbulentSubarrays.push({
                            length: currentLength,
                            subarray: arr.slice(start, i),
                            start: start,
                            end: i - 1
                        });
                    }
                    
                    // Reset start position
                    if (arr[i] !== arr[i-1]) {
                        start = i - 1;
                        currentLength = 2;
                        
                        // Highlight new sequence
                        elements[i-1].querySelector('.element-value').classList.add('turbulent-included');
                        elements[i].querySelector('.element-value').classList.add('turbulent-included');
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Result:</strong> Turbulent broken, starting new sequence at index ${start}
                            </div>
                        `;
                    } else {
                        start = i;
                        currentLength = 1;
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Result:</strong> Equal values found, resetting sequence
                            </div>
                        `;
                    }
                }
                
                turbulentLengthValue.textContent = maxLength;
                turbulentIndicesValue.textContent = `${bestStart} to ${bestEnd}`;
                
                performTurbulentStep(i + 1);
            }, 2500);
        }
    }
    
    // Start turbulent detection process
    performTurbulentStep(1);
}

// NEW: Return to Original after Turbulent Operation
function returnToOriginalAfterTurbulent() {
    // Reset to original array
    myArray = [...originalArrayForTurbulent];
    originalArrayForTurbulent = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isTurbulentRunning = false;
    
    _oplog.info('Longest turbulent subarray operation completed - returned to original array');
    _notify.success('Returned to original array after turbulent subarray operation');
}
// NEW: Reverse Pairs Handler
function handleReversePairs() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isReversePairsRunning) {
        _notify.warning('Reverse pairs operation is already in progress');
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
        _notify.danger('Reverse pairs algorithm requires all array elements to be numbers');
        return;
    }
    
    isReversePairsRunning = true;
    
    // Store original array
    originalArrayForReversePairs = [...myArray];
    
    // Show reverse pairs visualization
    showReversePairsVisualization();
}

// NEW: Show Reverse Pairs Visualization
function showReversePairsVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Reverse Pairs Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalReversePairsArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Reverse Pairs Analysis</div>
            <div class="transformed-array-container" id="transformedReversePairsArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Reverse Pairs:</strong> Count pairs (i, j) where i &lt; j and nums[i] &gt; 2 * nums[j]</p>
            <p class="mb-0" id="reversePairsExplanation">Initializing reverse pairs algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="reversePairsStepsContainer">
            <h6 class="text-center">Reverse Pairs Algorithm Steps</h6>
            <div class="steps-container" id="reversePairsSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Reverse Pairs Count</div>
            <div class="stats-value" id="reversePairsCount">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Found Pairs</div>
            <div class="stats-value" id="foundPairsList">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterReversePairs" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForReversePairs, 'originalReversePairsArray');
    renderArrayInContainer([...originalArrayForReversePairs], 'transformedReversePairsArray');
    
    performReversePairsAnimation();
}

// NEW: Perform Reverse Pairs Animation
function performReversePairsAnimation() {
    const originalContainer = document.getElementById('originalReversePairsArray');
    const transformedContainer = document.getElementById('transformedReversePairsArray');
    const explanation = document.getElementById('reversePairsExplanation');
    const stepsContainer = document.getElementById('reversePairsSteps');
    const reversePairsCount = document.getElementById('reversePairsCount');
    const foundPairsList = document.getElementById('foundPairsList');
    const continueButton = document.getElementById('continueAfterReversePairs');
    
    const arr = originalArrayForReversePairs.map(val => parseFloat(val));
    let reversePairs = [];
    let totalPairs = 0;
    let step = 0;
    
    function performReversePairsStep() {
        if (step === 0) {
            // Initial explanation
            explanation.innerHTML = `Starting reverse pairs analysis for array: [${arr.join(', ')}]`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Initialize reverse pairs algorithm
                </div>
                <div class="algorithm-step">
                    <strong>Step 2:</strong> For each pair (i, j) where i &lt; j, check if nums[i] &gt; 2 * nums[j]
                </div>
            `;
            
            step++;
            setTimeout(performReversePairsStep, 1500);
            return;
        }
        
        if (step === 1) {
            // Show the algorithm logic
            explanation.innerHTML = 'Algorithm: Check all pairs (i, j) where i < j';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 3:</strong> Iterate through all possible pairs (i, j) with i &lt; j
                </div>
            `;
            
            step++;
            setTimeout(performReversePairsStep, 1500);
            return;
        }
        
        // Start checking pairs
        let i = step - 2;
        
        if (i >= arr.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Reverse Pairs Analysis Completed!</strong> Found ${totalPairs} reverse pairs.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total reverse pairs found = ${totalPairs}
                </div>
            `;
            
            // Highlight all found pairs in the final result
            highlightFoundReversePairs(reversePairs);
            
            reversePairsCount.textContent = totalPairs;
            foundPairsList.textContent = reversePairs.map(pair => `(${pair.i},${pair.j})`).join(', ');
            
            continueButton.style.display = 'block';
            
            // Auto-return after 15 seconds
            setTimeout(() => {
                returnToOriginalAfterReversePairs();
            }, 15000);
            
            continueButton.addEventListener('click', returnToOriginalAfterReversePairs);
            
            return;
        }
        
        explanation.innerHTML = `Checking pairs starting from index ${i}: nums[${i}] = ${arr[i]}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step + 1}:</strong> Checking pairs with i = ${i}, nums[${i}] = ${arr[i]}
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Highlight current i element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentIElement = originalElements[i].querySelector('.element-value');
        currentIElement.classList.add('reverse-highlight');
        
        // Start checking pairs for this i
        checkPairsForI(i, () => {
            // Remove highlight from i
            currentIElement.classList.remove('reverse-highlight');
            
            step++;
            setTimeout(performReversePairsStep, 1000);
        });
    }
    
    function checkPairsForI(i, callback) {
        let j = i + 1;
        
        function checkNextJ() {
            if (j >= arr.length) {
                // All j values checked for this i
                callback();
                return;
            }
            
            explanation.innerHTML = `Checking pair (${i}, ${j}): ${arr[i]} > 2 * ${arr[j]} = ${arr[i] > 2 * arr[j]}`;
            
            // Highlight current j element
            const originalElements = originalContainer.querySelectorAll('.array-element');
            const currentIElement = originalElements[i].querySelector('.element-value');
            const currentJElement = originalElements[j].querySelector('.element-value');
            
            currentIElement.classList.add('reverse-highlight');
            currentJElement.classList.add('search-highlight');
            
            // Check the condition
            const isReversePair = arr[i] > 2 * arr[j];
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${isReversePair ? 'active' : ''}">
                    <strong>Pair (${i}, ${j}):</strong> ${arr[i]} > 2 * ${arr[j]} = ${arr[i] > 2 * arr[j]} 
                    ${isReversePair ? '✓ REVERSE PAIR FOUND!' : ''}
                </div>
            `;
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            setTimeout(() => {
                if (isReversePair) {
                    // Found a reverse pair
                    totalPairs++;
                    reversePairs.push({ i, j, valueI: arr[i], valueJ: arr[j] });
                    
                    // Highlight the found pair with different colors
                    currentIElement.classList.remove('reverse-highlight');
                    currentJElement.classList.remove('search-highlight');
                    currentIElement.classList.add('success-color', 'pulse');
                    currentJElement.classList.add('warning-color', 'pulse');
                    
                    // Update count immediately
                    reversePairsCount.textContent = totalPairs;
                    foundPairsList.textContent = reversePairs.map(pair => `(${pair.i},${pair.j})`).join(', ');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Reverse Pair Found!</strong> (${i}, ${j}): ${arr[i]} > 2 * ${arr[j]}
                        </div>
                    `;
                    
                    // Keep the highlight for a moment, then continue
                    setTimeout(() => {
                        currentIElement.classList.remove('success-color', 'pulse');
                        currentJElement.classList.remove('warning-color', 'pulse');
                        
                        j++;
                        setTimeout(checkNextJ, 800);
                    }, 1500);
                    
                } else {
                    // Not a reverse pair
                    currentIElement.classList.remove('reverse-highlight');
                    currentJElement.classList.remove('search-highlight');
                    
                    j++;
                    setTimeout(checkNextJ, 800);
                }
            }, 1500);
        }
        
        checkNextJ();
    }
    
    function highlightFoundReversePairs(pairs) {
        const transformedElements = transformedContainer.querySelectorAll('.array-element');
        
        // First, clear any existing highlights
        transformedElements.forEach(el => {
            const valueDiv = el.querySelector('.element-value');
            valueDiv.classList.remove('success-color', 'warning-color', 'bounce');
        });
        
        // Highlight all found pairs
        pairs.forEach((pair, index) => {
            setTimeout(() => {
                const iElement = transformedElements[pair.i].querySelector('.element-value');
                const jElement = transformedElements[pair.j].querySelector('.element-value');
                
                iElement.classList.add('success-color', 'bounce');
                jElement.classList.add('warning-color', 'bounce');
                
                // Add pair indicator
                const iIndex = transformedElements[pair.i].querySelector('.element-index');
                const jIndex = transformedElements[pair.j].querySelector('.element-index');
                
                // Clear previous indicators
                iIndex.innerHTML = pair.i.toString();
                jIndex.innerHTML = pair.j.toString();
                
                iIndex.innerHTML += `<br><small class="text-success">Pair ${index + 1}</small>`;
                jIndex.innerHTML += `<br><small class="text-warning">Pair ${index + 1}</small>`;
            }, index * 500);
        });
    }
    
    // Start reverse pairs process
    performReversePairsStep();
}

// NEW: Return to Original after Reverse Pairs
function returnToOriginalAfterReversePairs() {
    // Reset to original array
    myArray = [...originalArrayForReversePairs];
    originalArrayForReversePairs = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isReversePairsRunning = false;
    
    _oplog.info('Reverse pairs analysis completed - returned to original array');
    _notify.success('Returned to original array after reverse pairs analysis');
}
// NEW: Inversions Analysis Handler
function handleInversionsAnalysis() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isInversionsAnalysisRunning) {
        _notify.warning('Inversions analysis is already in progress');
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
        _notify.danger('Inversions analysis requires all array elements to be numbers');
        return;
    }
    
    isInversionsAnalysisRunning = true;
    
    // Store original array
    originalArrayForInversions = [...myArray];
    
    // Show inversions analysis visualization
    showInversionsAnalysisVisualization();
}
// NEW: Show Inversions Analysis Visualization
function showInversionsAnalysisVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Global & Local Inversions Analysis</h5>
        
        <div class="array-group">
            <div class="array-label">Array for Analysis</div>
            <div class="original-array-container" id="inversionsArray"></div>
        </div>
        
        <div class="inversion-matrix" id="inversionMatrix">
            <h6 class="text-center mb-3">Inversion Matrix</h6>
            <div id="matrixContent"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Understanding Inversions:</strong></p>
            <p class="mb-1">• <strong>Local Inversion:</strong> Adjacent elements in wrong order (i and i+1)</p>
            <p class="mb-1">• <strong>Global Inversion:</strong> Any elements in wrong order (i and j where i < j)</p>
            <p class="mb-0" id="inversionsExplanation">Starting inversions analysis...</p>
        </div>
        
        <div class="inversion-stats" id="inversionStats">
            <h6 class="text-center">Inversion Statistics</h6>
            <div class="stats-value" id="localCount">Local Inversions: 0</div>
            <div class="stats-value" id="globalCount">Global Inversions: 0</div>
        </div>
        
        <div class="inversion-relationship" id="inversionRelationship" style="display: none;">
            <h6 class="text-center">Relationship Analysis</h6>
            <div id="relationshipContent"></div>
        </div>
        
        <div class="algorithm-steps mt-3" id="inversionsStepsContainer">
            <h6 class="text-center">Analysis Steps</h6>
            <div class="steps-container" id="inversionsSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterInversions" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForInversions, 'inversionsArray');
    createInversionMatrix(originalArrayForInversions);
    
    performInversionsAnalysis();
}
// NEW: Create Inversion Matrix
function createInversionMatrix(arr) {
    const matrixContent = document.getElementById('matrixContent');
    const n = arr.length;
    
    // Clear previous content
    matrixContent.innerHTML = '';
    
    // Create header row
    const headerRow = document.createElement('div');
    headerRow.className = 'matrix-row';
    
    // Add empty corner cell
    const cornerCell = document.createElement('div');
    cornerCell.className = 'matrix-cell header';
    cornerCell.textContent = 'i\\j';
    headerRow.appendChild(cornerCell);
    
    // Add column headers
    for (let j = 0; j < n; j++) {
        const headerCell = document.createElement('div');
        headerCell.className = 'matrix-cell header';
        headerCell.textContent = j;
        headerRow.appendChild(headerCell);
    }
    
    matrixContent.appendChild(headerRow);
    
    // Create matrix rows
    for (let i = 0; i < n; i++) {
        const matrixRow = document.createElement('div');
        matrixRow.className = 'matrix-row';
        
        // Row header
        const rowHeader = document.createElement('div');
        rowHeader.className = 'matrix-cell header';
        rowHeader.textContent = i;
        matrixRow.appendChild(rowHeader);
        
        // Matrix cells
        for (let j = 0; j < n; j++) {
            const cell = document.createElement('div');
            cell.className = 'matrix-cell';
            cell.id = `matrix-${i}-${j}`;
            
            if (i === j) {
                // Diagonal - show value
                cell.className += ' value';
                cell.textContent = arr[i];
            } else if (i > j) {
                // Lower triangle - not applicable
                cell.textContent = '×';
                cell.style.background = 'rgba(255,255,255,0.1)';
                cell.style.color = 'rgba(255,255,255,0.5)';
            } else {
                // Upper triangle - will be filled during analysis
                cell.textContent = '';
                cell.style.background = 'rgba(255,255,255,0.05)';
            }
            
            matrixRow.appendChild(cell);
        }
        
        matrixContent.appendChild(matrixRow);
    }
}
// NEW: Perform Inversions Analysis
function performInversionsAnalysis() {
    const arrayContainer = document.getElementById('inversionsArray');
    const explanation = document.getElementById('inversionsExplanation');
    const stepsContainer = document.getElementById('inversionsSteps');
    const localCount = document.getElementById('localCount');
    const globalCount = document.getElementById('globalCount');
    const relationshipDiv = document.getElementById('inversionRelationship');
    const relationshipContent = document.getElementById('relationshipContent');
    const continueButton = document.getElementById('continueAfterInversions');
    
    const arr = originalArrayForInversions.map(val => parseFloat(val));
    const n = arr.length;
    
    let localInversions = [];
    let globalInversions = [];
    let step = 0;
    
    function performAnalysisStep() {
        if (step === 0) {
            // Step 1: Explain what we're doing
            explanation.innerHTML = "Step 1: Understanding what inversions are...";
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Definition of Inversions
                </div>
                <div class="algorithm-step">
                    • <strong>Local Inversion:</strong> arr[i] > arr[i+1] (adjacent elements)
                </div>
                <div class="algorithm-step">
                    • <strong>Global Inversion:</strong> arr[i] > arr[j] where i < j (any elements)
                </div>
            `;
            step++;
            setTimeout(performAnalysisStep, 3000);
            
        } else if (step === 1) {
            // Step 2: Find local inversions
            explanation.innerHTML = "Step 2: Finding LOCAL inversions (adjacent elements)...";
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 2:</strong> Scanning for local inversions
                </div>
            `;
            
            findLocalInversionsStep(0);
            
        } else if (step === 2) {
            // Step 3: Find global inversions
            explanation.innerHTML = "Step 3: Finding GLOBAL inversions (any elements)...";
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 3:</strong> Scanning for global inversions
                </div>
            `;
            
            findGlobalInversionsStep(0, 1);
            
        } else {
            // Analysis completed
            explanation.innerHTML = "<strong>Analysis Completed!</strong> All inversions found and analyzed.";
            
            // Show relationship analysis
            showRelationshipAnalysis();
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterInversions();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterInversions);
        }
    }
    
    function findLocalInversionsStep(i) {
        if (i >= n - 1) {
            // Local inversions completed
            localCount.textContent = `Local Inversions: ${localInversions.length}`;
            step++;
            setTimeout(performAnalysisStep, 1000);
            return;
        }
        
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[i].querySelector('.element-value');
        const nextElement = elements[i + 1].querySelector('.element-value');
        
        // Highlight current pair being checked
        currentElement.classList.add('sorting-current');
        nextElement.classList.add('sorting-compared');
        
        explanation.innerHTML = `Checking positions ${i} and ${i+1}: ${arr[i]} vs ${arr[i+1]}`;
        
        setTimeout(() => {
            if (arr[i] > arr[i + 1]) {
                // Found local inversion
                localInversions.push({
                    indices: [i, i + 1],
                    values: [arr[i], arr[i + 1]],
                    type: 'local'
                });
                
                currentElement.classList.remove('sorting-current');
                nextElement.classList.remove('sorting-compared');
                currentElement.classList.add('local-inversion');
                nextElement.classList.add('local-inversion');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Local Inversion Found:</strong> [${i}](${arr[i]}) > [${i+1}](${arr[i+1]})
                    </div>
                `;
                
                // Update matrix
                const matrixCell = document.getElementById(`matrix-${i}-${i + 1}`);
                matrixCell.textContent = 'L';
                matrixCell.classList.add('local');
                
            } else {
                currentElement.classList.remove('sorting-current');
                nextElement.classList.remove('sorting-compared');
            }
            
            // Move to next pair
            setTimeout(() => findLocalInversionsStep(i + 1), 1000);
        }, 1500);
    }
    
    function findGlobalInversionsStep(i, j) {
        if (i >= n - 1) {
            // Global inversions completed
            globalCount.textContent = `Global Inversions: ${globalInversions.length}`;
            step++;
            setTimeout(performAnalysisStep, 1000);
            return;
        }
        
        if (j >= n) {
            // Move to next i
            findGlobalInversionsStep(i + 1, i + 2);
            return;
        }
        
        const elements = arrayContainer.querySelectorAll('.array-element');
        const elementI = elements[i].querySelector('.element-value');
        const elementJ = elements[j].querySelector('.element-value');
        
        // Highlight current pair being checked
        elementI.classList.add('sorting-current');
        elementJ.classList.add('sorting-compared');
        
        explanation.innerHTML = `Checking positions ${i} and ${j}: ${arr[i]} vs ${arr[j]}`;
        
        setTimeout(() => {
            if (arr[i] > arr[j]) {
                // Found global inversion
                globalInversions.push({
                    indices: [i, j],
                    values: [arr[i], arr[j]],
                    type: 'global'
                });
                
                elementI.classList.remove('sorting-current');
                elementJ.classList.remove('sorting-compared');
                elementI.classList.add('global-inversion');
                elementJ.classList.add('global-inversion');
                
                // Create connection line
                createConnectionLine(i, j);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Global Inversion Found:</strong> [${i}](${arr[i]}) > [${j}](${arr[j]})
                    </div>
                `;
                
                // Update matrix
                const matrixCell = document.getElementById(`matrix-${i}-${j}`);
                matrixCell.textContent = 'G';
                matrixCell.classList.add('inversion');
                
            } else {
                elementI.classList.remove('sorting-current');
                elementJ.classList.remove('sorting-compared');
            }
            
            // Move to next j
            setTimeout(() => findGlobalInversionsStep(i, j + 1), 800);
        }, 1200);
    }
    
    function createConnectionLine(startIdx, endIdx) {
        const elements = arrayContainer.querySelectorAll('.array-element');
        const startRect = elements[startIdx].getBoundingClientRect();
        const endRect = elements[endIdx].getBoundingClientRect();
        const containerRect = arrayContainer.getBoundingClientRect();
        
        const line = document.createElement('div');
        line.className = 'inversion-connection-line';
        
        const startX = startRect.left + startRect.width / 2 - containerRect.left;
        const endX = endRect.left + endRect.width / 2 - containerRect.left;
        const y = startRect.top + startRect.height / 2 - containerRect.top;
        
        line.style.width = Math.abs(endX - startX) + 'px';
        line.style.left = Math.min(startX, endX) + 'px';
        line.style.top = y + 'px';
        
        arrayContainer.appendChild(line);
    }
    
    function showRelationshipAnalysis() {
        relationshipDiv.style.display = 'block';
        
        const localCount = localInversions.length;
        const globalCount = globalInversions.length;
        const localAlsoGlobal = localInversions.filter(localInv => 
            globalInversions.some(globalInv => 
                globalInv.indices[0] === localInv.indices[0] && 
                globalInv.indices[1] === localInv.indices[1]
            )
        ).length;
        
        let relationshipHTML = `
            <p><strong>Key Insight:</strong> Every LOCAL inversion is also a GLOBAL inversion</p>
            <p>• Total Local Inversions: ${localCount}</p>
            <p>• Total Global Inversions: ${globalCount}</p>
            <p>• Local inversions that are also global: ${localAlsoGlobal}</p>
            <p>• Global inversions that are NOT local: ${globalCount - localCount}</p>
        `;
        
        if (localCount === globalCount) {
            relationshipHTML += `
                <div class="alert alert-success mt-2">
                    <strong>Special Property Found!</strong><br>
                    All global inversions are also local inversions!<br>
                    This array has the "ideal" inversion property.
                </div>
            `;
        } else {
            relationshipHTML += `
                <div class="alert alert-info mt-2">
                    <strong>Normal Case:</strong><br>
                    There are global inversions that are not local inversions.<br>
                    This is the typical case for most arrays.
                </div>
            `;
        }
        
        relationshipContent.innerHTML = relationshipHTML;
    }
    
    // Start analysis
    performAnalysisStep();
}
// NEW: Return to Original after Inversions Analysis
function returnToOriginalAfterInversions() {
    // Reset to original array
    myArray = [...originalArrayForInversions];
    originalArrayForInversions = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isInversionsAnalysisRunning = false;
    
    _oplog.info('Inversions analysis completed - returned to original array');
    _notify.success('Returned to original array after inversions analysis');
}
// NEW: Summary Ranges Handler
function handleSummaryRanges() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isSummaryRangesRunning) {
        _notify.warning('Summary ranges operation is already in progress');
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
        _notify.danger('Summary ranges requires all array elements to be numbers');
        return;
    }
    
    isSummaryRangesRunning = true;
    
    // Store original array
    originalArrayForSummaryRanges = [...myArray];
    
    // Perform summary ranges visualization
    performSummaryRangesVisualization();
}

// NEW: Find Right Interval Handler
function handleFindRightInterval() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isFindRightIntervalRunning) {
        _notify.warning('Find right interval operation is already in progress');
        return;
    }
    
    // Check if array contains intervals (pairs of numbers)
    let validIntervals = true;
    if (myArray.length % 2 !== 0) {
        _notify.danger('Find right interval requires even number of elements (pairs for intervals)');
        return;
    }
    
    // Convert array to intervals
    const intervals = [];
    for (let i = 0; i < myArray.length; i += 2) {
        const start = parseFloat(myArray[i]);
        const end = parseFloat(myArray[i + 1]);
        
        if (isNaN(start) || isNaN(end)) {
            validIntervals = false;
            break;
        }
        intervals.push([start, end]);
    }
    
    if (!validIntervals) {
        _notify.show('Find right interval requires all elements to be numbers representing intervals [start, end]', 'danger');
        return;
    }
    
    isFindRightIntervalRunning = true;
    
    // Store original array
    originalArrayForRightInterval = [...myArray];
    
    // Perform find right interval visualization
    performFindRightIntervalVisualization(intervals);
}

// NEW: Perform Summary Ranges Visualization
function performSummaryRangesVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Summary Ranges Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSummaryArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Summary Ranges Result</div>
            <div class="transformed-array-container" id="transformedSummaryArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Summary Ranges:</strong> Find smallest sorted list of ranges that cover all numbers</p>
            <p class="mb-0" id="summaryExplanation">Starting summary ranges algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="summaryStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="summarySteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Ranges Found</div>
            <div class="stats-value" id="rangesCount">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Compression Ratio</div>
            <div class="stats-value" id="compressionRatio">1.00</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSummary" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSummaryRanges, 'originalSummaryArray');
    renderArrayInContainer([], 'transformedSummaryArray');
    
    executeSummaryRangesAlgorithm();
}

// NEW: Execute Summary Ranges Algorithm
function executeSummaryRangesAlgorithm() {
    const originalContainer = document.getElementById('originalSummaryArray');
    const transformedContainer = document.getElementById('transformedSummaryArray');
    const explanation = document.getElementById('summaryExplanation');
    const stepsContainer = document.getElementById('summarySteps');
    const rangesCount = document.getElementById('rangesCount');
    const compressionRatio = document.getElementById('compressionRatio');
    const continueButton = document.getElementById('continueAfterSummary');
    
    const nums = originalArrayForSummaryRanges.map(val => parseInt(val)).sort((a, b) => a - b);
    const ranges = [];
    let step = 0;
    let currentRange = [];
    
    function executeSummaryStep(i) {
        if (i >= nums.length) {
            // Algorithm completed
            if (currentRange.length > 0) {
                // Add the last range
                if (currentRange.length === 1) {
                    ranges.push(`'${currentRange[0]}'`);
                } else {
                    ranges.push(`'${currentRange[0]}->${currentRange[currentRange.length - 1]}'`);
                }
            }
            
            explanation.innerHTML = `<strong>Summary Ranges Completed!</strong> Found ${ranges.length} ranges.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Found ${ranges.length} ranges covering ${nums.length} numbers
                </div>
            `;
            
            // Display the ranges
            renderRangesInContainer(ranges, 'transformedSummaryArray');
            
            rangesCount.textContent = ranges.length;
            const ratio = nums.length / ranges.length;
            compressionRatio.textContent = ratio.toFixed(2);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 15 seconds
            setTimeout(() => {
                returnToOriginalAfterSummary();
            }, 15000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSummary);
            
            return;
        }
        
        step++;
        
        if (i === 0) {
            // First element
            explanation.innerHTML = `Step ${step}: Start first range with number ${nums[i]}`;
            currentRange = [nums[i]];
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Start range with ${nums[i]}
                </div>
            `;
            
            // Highlight the first element
            const originalElements = originalContainer.querySelectorAll('.array-element');
            originalElements[i].querySelector('.element-value').classList.add('create');
            
            setTimeout(() => {
                executeSummaryStep(i + 1);
            }, 1500);
            
        } else {
            const currentNum = nums[i];
            const prevNum = nums[i - 1];
            
            if (currentNum === prevNum + 1) {
                // Consecutive number - continue current range
                explanation.innerHTML = `Step ${step}: ${currentNum} is consecutive to ${prevNum} - continue range`;
                
                currentRange.push(currentNum);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}:</strong> ${currentNum} consecutive to ${prevNum} - range continues
                    </div>
                `;
                
                // Highlight current element
                const originalElements = originalContainer.querySelectorAll('.array-element');
                originalElements[i].querySelector('.element-value').classList.add('info-color');
                
                setTimeout(() => {
                    executeSummaryStep(i + 1);
                }, 1500);
                
            } else {
                // Non-consecutive - end current range and start new one
                explanation.innerHTML = `Step ${step}: ${currentNum} breaks sequence - end current range`;
                
                // Add completed range
                if (currentRange.length === 1) {
                    ranges.push(`'${currentRange[0]}'`);
                } else {
                    ranges.push(`'${currentRange[0]}->${currentRange[currentRange.length - 1]}'`);
                }
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}:</strong> Range ended: ${currentRange.length === 1 ? 
                            `Single number ${currentRange[0]}` : 
                            `From ${currentRange[0]} to ${currentRange[currentRange.length - 1]} (${currentRange.length} numbers)`}
                    </div>
                `;
                
                // Start new range
                currentRange = [currentNum];
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step + 0.5}:</strong> Start new range with ${currentNum}
                    </div>
                `;
                
                // Highlight the break and new start
                const originalElements = originalContainer.querySelectorAll('.array-element');
                originalElements[i].querySelector('.element-value').classList.add('create');
                
                // Update ranges display
                renderRangesInContainer(ranges, 'transformedSummaryArray');
                
                setTimeout(() => {
                    executeSummaryStep(i + 1);
                }, 2000);
            }
        }
    }
    
    // Start algorithm
    executeSummaryStep(0);
}

// NEW: Perform Find Right Interval Visualization
function performFindRightIntervalVisualization(intervals) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Right Interval Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Intervals</div>
            <div class="original-array-container" id="originalIntervalArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Right Interval Mapping</div>
            <div class="transformed-array-container" id="transformedIntervalArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Find Right Interval:</strong> For each interval, find the right interval with smallest start ≥ current end</p>
            <p class="mb-0" id="intervalExplanation">Starting find right interval algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="intervalStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="intervalSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterInterval" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderIntervalsInContainer(intervals, 'originalIntervalArray');
    renderArrayInContainer([], 'transformedIntervalArray');
    
    executeFindRightIntervalAlgorithm(intervals);
}

// NEW: Execute Find Right Interval Algorithm
function executeFindRightIntervalAlgorithm(intervals) {
    const originalContainer = document.getElementById('originalIntervalArray');
    const transformedContainer = document.getElementById('transformedIntervalArray');
    const explanation = document.getElementById('intervalExplanation');
    const stepsContainer = document.getElementById('intervalSteps');
    const continueButton = document.getElementById('continueAfterInterval');
    
    // Create indexed intervals
    const indexedIntervals = intervals.map((interval, idx) => [...interval, idx]);
    
    // Sort by start point
    const sortedIntervals = [...indexedIntervals].sort((a, b) => a[0] - b[0]);
    const sortedStarts = sortedIntervals.map(interval => interval[0]);
    
    const result = new Array(intervals.length).fill(-1);
    let step = 0;
    
    function executeIntervalStep(i) {
        if (i >= sortedIntervals.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Find Right Interval Completed!</strong> Processed ${intervals.length} intervals.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Right interval mapping completed
                </div>
            `;
            
            // Display the result
            renderRightIntervalResult(result, 'transformedIntervalArray');
            
            continueButton.style.display = 'block';
            
            // Auto-return after 15 seconds
            setTimeout(() => {
                returnToOriginalAfterInterval();
            }, 15000);
            
            continueButton.addEventListener('click', returnToOriginalAfterInterval);
            
            return;
        }
        
        step++;
        
        const [start, end, origIdx] = sortedIntervals[i];
        
        explanation.innerHTML = `Step ${step}: Processing interval ${origIdx} [${start}, ${end}]`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Interval ${origIdx} [${start}, ${end}] - Find start ≥ ${end}
            </div>
        `;
        
        // Highlight current interval
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const intervalIndex = origIdx * 2; // Each interval takes 2 elements in display
        originalElements[intervalIndex].querySelector('.element-value').classList.add('sorting-current');
        originalElements[intervalIndex + 1].querySelector('.element-value').classList.add('sorting-current');
        
        // Binary search for right interval
        let left = 0, right = sortedStarts.length - 1;
        let rightIntervalIdx = -1;
        
        function performBinarySearch() {
            if (left > right) {
                // Search completed
                if (rightIntervalIdx !== -1) {
                    const [rightStart, rightEnd, rightOrigIdx] = sortedIntervals[rightIntervalIdx];
                    result[origIdx] = rightOrigIdx;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}.${1}:</strong> Found interval ${rightOrigIdx} [${rightStart}, ${rightEnd}] with start ${rightStart} ≥ ${end}
                        </div>
                    `;
                    
                    // Highlight the found interval
                    const foundIntervalIndex = rightOrigIdx * 2;
                    originalElements[foundIntervalIndex].querySelector('.element-value').classList.add('success-color');
                    originalElements[foundIntervalIndex + 1].querySelector('.element-value').classList.add('success-color');
                    
                } else {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}.${1}:</strong> No right interval found for [${start}, ${end}]
                        </div>
                    `;
                }
                
                // Update result display
                renderRightIntervalResult(result, 'transformedIntervalArray');
                
                // Remove highlights and continue
                setTimeout(() => {
                    originalElements[intervalIndex].querySelector('.element-value').classList.remove('sorting-current');
                    originalElements[intervalIndex + 1].querySelector('.element-value').classList.remove('sorting-current');
                    
                    if (rightIntervalIdx !== -1) {
                        const foundIntervalIndex = sortedIntervals[rightIntervalIdx][2] * 2;
                        originalElements[foundIntervalIndex].querySelector('.element-value').classList.remove('success-color');
                        originalElements[foundIntervalIndex + 1].querySelector('.element-value').classList.remove('success-color');
                    }
                    
                    executeIntervalStep(i + 1);
                }, 2000);
                
                return;
            }
            
            const mid = Math.floor((left + right) / 2);
            const [midStart, midEnd, midOrigIdx] = sortedIntervals[mid];
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}.${mid - left + 1}:</strong> Check interval ${midOrigIdx} [${midStart}, ${midEnd}] - ${midStart} ≥ ${end}? ${midStart >= end ? 'YES' : 'NO'}
                </div>
            `;
            
            // Highlight the checked interval
            const midIntervalIndex = midOrigIdx * 2;
            originalElements[midIntervalIndex].querySelector('.element-value').classList.add('sorting-compared');
            
            setTimeout(() => {
                originalElements[midIntervalIndex].querySelector('.element-value').classList.remove('sorting-compared');
                
                if (sortedStarts[mid] >= end) {
                    rightIntervalIdx = mid;
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
                
                performBinarySearch();
            }, 1500);
        }
        
        // Start binary search
        performBinarySearch();
    }
    
    // Start algorithm
    executeIntervalStep(0);
}

// NEW: Helper function to render ranges
function renderRangesInContainer(ranges, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    ranges.forEach((range, index) => {
        const rangeElement = document.createElement('div');
        rangeElement.className = 'array-element';
        rangeElement.innerHTML = `
            <div class="element-value create" style="min-width: 100px;">
                ${range}
            </div>
            <div class="element-index">Range ${index + 1}</div>
        `;
        container.appendChild(rangeElement);
    });
}

// NEW: Helper function to render intervals
function renderIntervalsInContainer(intervals, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    intervals.forEach((interval, index) => {
        const intervalGroup = document.createElement('div');
        intervalGroup.className = 'd-flex align-items-center mb-2';
        intervalGroup.innerHTML = `
            <div class="array-element me-2">
                <div class="element-value">${interval[0]}</div>
                <div class="element-index">Start</div>
            </div>
            <div class="array-element">
                <div class="element-value">${interval[1]}</div>
                <div class="element-index">End</div>
            </div>
            <small class="ms-2 text-muted">Interval ${index}</small>
        `;
        container.appendChild(intervalGroup);
    });
}

// NEW: Helper function to render right interval result
function renderRightIntervalResult(result, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    result.forEach((rightIdx, index) => {
        const resultElement = document.createElement('div');
        resultElement.className = 'array-element';
        const bgClass = rightIdx === -1 ? 'danger-color' : 'success-color';
        resultElement.innerHTML = `
            <div class="element-value ${bgClass}" style="min-width: 80px;">
                ${rightIdx === -1 ? 'None' : rightIdx}
            </div>
            <div class="element-index">For interval ${index}</div>
        `;
        container.appendChild(resultElement);
    });
}

// NEW: Return to Original after Summary Ranges
function returnToOriginalAfterSummary() {
    myArray = [...originalArrayForSummaryRanges];
    originalArrayForSummaryRanges = [];
    isSummaryRangesRunning = false;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    _oplog.info('Summary ranges completed - returned to original array');
    _notify.success('Returned to original array after summary ranges');
}

// NEW: Return to Original after Find Right Interval
function returnToOriginalAfterInterval() {
    myArray = [...originalArrayForRightInterval];
    originalArrayForRightInterval = [];
    isFindRightIntervalRunning = false;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    _oplog.info('Find right interval completed - returned to original array');
    _notify.success('Returned to original array after find right interval');
}
// NEW: Minimum Arrows Handler
function handleMinArrows() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isMinArrowsRunning) {
        _notify.warning('Minimum arrows operation is already in progress');
        return;
    }
    
    // Check if array can be converted to intervals
    // For this demo, we'll generate sample intervals based on array values
    balloonIntervals = generateIntervalsFromArray(myArray);
    
    if (balloonIntervals.length === 0) {
        _notify.danger('Could not generate valid intervals from array');
        return;
    }
    
    // Store original array
    originalArrayForArrows = [...myArray];
    
    // Show minimum arrows visualization
    showMinArrowsVisualization();
}

// NEW: Generate intervals from array for demonstration
function generateIntervalsFromArray(arr) {
    const intervals = [];
    
    // Convert array elements to intervals
    // For demo purposes, create intervals based on array indices and values
    for (let i = 0; i < arr.length; i++) {
        const num = parseFloat(arr[i]);
        if (!isNaN(num)) {
            // Create interval around the number
            const start = Math.max(0, Math.floor(num - Math.random() * 3));
            const end = Math.floor(num + Math.random() * 3 + 1);
            if (start <= end) {
                intervals.push([start, end]);
            }
        } else {
            // For non-numeric values, create intervals based on index
            const start = i * 2;
            const end = start + Math.floor(Math.random() * 3) + 1;
            intervals.push([start, end]);
        }
    }
    
    return intervals;
}
// NEW: Show Minimum Arrows Visualization
function showMinArrowsVisualization() {
    isMinArrowsRunning = true;
    
    const container = document.createElement('div');
    container.className = 'dual-operation-container';
    container.innerHTML = `
        <h5 class="text-center mb-3">🎯 Minimum Arrows to Burst Balloons</h5>
        
        <div class="array-group">
            <div class="array-label">Balloon Intervals [start, end]</div>
            <div class="intervals-container" id="intervalsContainer"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find minimum arrows to burst all overlapping balloons</p>
            <p class="mb-0" id="arrowsExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="arrowsStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="arrowsSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Minimum Arrows Needed</div>
            <div class="stats-value" id="minArrowsValue">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Arrow Positions</div>
            <div class="stats-value" id="arrowPositionsValue">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterArrows" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    renderIntervalsVisualization();
    performMinArrowsAlgorithm();
}

// NEW: Render Intervals Visualization
function renderIntervalsVisualization() {
    const container = document.getElementById('intervalsContainer');
    container.innerHTML = '';
    
    // Find the overall range for visualization
    const allStarts = balloonIntervals.map(interval => interval[0]);
    const allEnds = balloonIntervals.map(interval => interval[1]);
    const minVal = Math.min(...allStarts);
    const maxVal = Math.max(...allEnds);
    const range = maxVal - minVal;
    
    balloonIntervals.forEach((interval, index) => {
        const [start, end] = interval;
        
        const intervalItem = document.createElement('div');
        intervalItem.className = 'interval-item';
        intervalItem.innerHTML = `
            <div class="interval-range">[${start}, ${end}]</div>
            <div class="interval-visual">
                <div class="interval-bar" id="intervalBar${index}"></div>
            </div>
            <div class="balloon-interval" id="balloon${index}">Balloon ${index}</div>
        `;
        
        container.appendChild(intervalItem);
        
        // Set the visual bar position and width
        setTimeout(() => {
            const bar = document.getElementById(`intervalBar${index}`);
            if (bar) {
                const leftPercent = ((start - minVal) / range) * 100;
                const widthPercent = ((end - start) / range) * 100;
                bar.style.left = `${leftPercent}%`;
                bar.style.width = `${widthPercent}%`;
            }
        }, 100);
    });
}

// NEW: Perform Minimum Arrows Algorithm with Animation
function performMinArrowsAlgorithm() {
    const explanation = document.getElementById('arrowsExplanation');
    const stepsContainer = document.getElementById('arrowsSteps');
    const minArrowsValue = document.getElementById('minArrowsValue');
    const arrowPositionsValue = document.getElementById('arrowPositionsValue');
    const continueButton = document.getElementById('continueAfterArrows');
    
    // Sort balloons by end position
    const sortedBalloons = [...balloonIntervals].sort((a, b) => a[1] - b[1]);
    let arrows = 0;
    let arrowPositions = [];
    let currentArrow = -Infinity;
    let step = 0;
    
    explanation.innerHTML = `Step ${++step}: Sorting balloons by end position`;
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step ${step}:</strong> Sorting balloons by end position
        </div>
    `;
    
    // Highlight sorted order
    setTimeout(() => {
        highlightSortedBalloons(sortedBalloons);
        
        setTimeout(() => {
            explanation.innerHTML = `Step ${++step}: Starting arrow placement strategy`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Initialize arrow placement
                </div>
            `;
            
            processBalloonsRecursively(0);
        }, 2000);
    }, 1500);
    
    function processBalloonsRecursively(index) {
        if (index >= sortedBalloons.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Found minimum arrows: ${arrows}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Minimum arrows needed = ${arrows}
                </div>
                <div class="algorithm-step active">
                    <strong>Arrow Positions:</strong> ${arrowPositions.join(', ')}
                </div>
            `;
            
            minArrowsValue.textContent = arrows;
            arrowPositionsValue.textContent = arrowPositions.join(', ');
            
            // Show final arrow positions on visualization
            showFinalArrowPositions(arrowPositions);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 15 seconds
            setTimeout(() => {
                returnToOriginalAfterArrows();
            }, 15000);
            
            continueButton.addEventListener('click', returnToOriginalAfterArrows);
            
            return;
        }
        
        const [start, end] = sortedBalloons[index];
        step++;
        
        if (currentArrow < start) {
            // Need new arrow
            arrows++;
            currentArrow = end;
            arrowPositions.push(currentArrow);
            
            explanation.innerHTML = `Step ${step}: Shooting arrow ${arrows} at position ${currentArrow}`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Arrow ${arrows} at position ${currentArrow} - bursts balloon [${start}, ${end}]
                </div>
            `;
            
            // Show arrow animation
            shootArrowAnimation(currentArrow, index, () => {
                // Find all balloons burst by this arrow
                const burstBalloons = [];
                for (let i = index; i < sortedBalloons.length; i++) {
                    const [s, e] = sortedBalloons[i];
                    if (s <= currentArrow && currentArrow <= e) {
                        burstBalloons.push(i);
                    }
                }
                
                // Highlight burst balloons
                highlightBurstBalloons(burstBalloons, () => {
                    // Continue with next unburst balloon
                    let nextIndex = index + 1;
                    while (nextIndex < sortedBalloons.length) {
                        const [nextStart, nextEnd] = sortedBalloons[nextIndex];
                        if (nextStart > currentArrow) {
                            break;
                        }
                        nextIndex++;
                    }
                    
                    processBalloonsRecursively(nextIndex);
                });
            });
            
        } else {
            // Current arrow can burst this balloon
            explanation.innerHTML = `Step ${step}: Arrow at ${currentArrow} bursts balloon [${start}, ${end}]`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> Existing arrow at ${currentArrow} bursts balloon [${start}, ${end}]
                </div>
            `;
            
            // Highlight as burst by existing arrow
            highlightBalloonBurst(index, () => {
                processBalloonsRecursively(index + 1);
            });
        }
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }
}

// NEW: Helper function to highlight sorted balloons
function highlightSortedBalloons(sortedBalloons) {
    sortedBalloons.forEach((interval, sortedIndex) => {
        const originalIndex = balloonIntervals.findIndex(
            orig => orig[0] === interval[0] && orig[1] === interval[1]
        );
        
        if (originalIndex !== -1) {
            const balloon = document.getElementById(`balloon${originalIndex}`);
            const bar = document.getElementById(`intervalBar${originalIndex}`);
            
            if (balloon && bar) {
                setTimeout(() => {
                    balloon.classList.add('balloon-active');
                    bar.style.background = 'var(--warning-color)';
                    
                    // Add sorted index label
                    balloon.textContent = `Balloon ${originalIndex} → Sorted ${sortedIndex}`;
                }, sortedIndex * 200);
            }
        }
    });
}

// NEW: Shoot arrow animation
function shootArrowAnimation(arrowPos, balloonIndex, callback) {
    const allStarts = balloonIntervals.map(interval => interval[0]);
    const allEnds = balloonIntervals.map(interval => interval[1]);
    const minVal = Math.min(...allStarts);
    const maxVal = Math.max(...allEnds);
    const range = maxVal - minVal;
    
    const arrowPercent = ((arrowPos - minVal) / range) * 100;
    
    // Create arrow marker
    const intervalVisuals = document.querySelectorAll('.interval-visual');
    intervalVisuals.forEach(visual => {
        const arrowMarker = document.createElement('div');
        arrowMarker.className = 'arrow-marker';
        arrowMarker.style.left = `${arrowPercent}%`;
        
        const arrowLabel = document.createElement('div');
        arrowLabel.className = 'arrow-label';
        arrowLabel.textContent = `Arrow at ${arrowPos}`;
        arrowLabel.style.left = `${arrowPercent}%`;
        
        visual.appendChild(arrowMarker);
        visual.appendChild(arrowLabel);
        
        // Add shot animation
        setTimeout(() => {
            arrowMarker.classList.add('arrow-shot');
            arrowLabel.classList.add('arrow-shot');
        }, 500);
    });
    
    setTimeout(callback, 1500);
}

// NEW: Highlight burst balloons
function highlightBurstBalloons(balloonIndices, callback) {
    let completed = 0;
    
    balloonIndices.forEach((balloonIndex, idx) => {
        setTimeout(() => {
            const balloon = document.getElementById(`balloon${balloonIndex}`);
            const bar = document.getElementById(`intervalBar${balloonIndex}`);
            
            if (balloon && bar) {
                balloon.classList.add('balloon-burst');
                bar.style.background = 'var(--success-color)';
                balloon.textContent = `Balloon ${balloonIndex} ✓ BURST`;
            }
            
            completed++;
            if (completed === balloonIndices.length) {
                setTimeout(callback, 500);
            }
        }, idx * 300);
    });
}

// NEW: Highlight single balloon burst
function highlightBalloonBurst(balloonIndex, callback) {
    const balloon = document.getElementById(`balloon${balloonIndex}`);
    const bar = document.getElementById(`intervalBar${balloonIndex}`);
    
    if (balloon && bar) {
        balloon.classList.add('balloon-burst');
        bar.style.background = 'var(--success-color)';
        balloon.textContent = `Balloon ${balloonIndex} ✓ BURST`;
    }
    
    setTimeout(callback, 800);
}

// NEW: Show final arrow positions
function showFinalArrowPositions(arrowPositions) {
    const allStarts = balloonIntervals.map(interval => interval[0]);
    const allEnds = balloonIntervals.map(interval => interval[1]);
    const minVal = Math.min(...allStarts);
    const maxVal = Math.max(...allEnds);
    
    arrowPositions.forEach((arrowPos, index) => {
        const arrowPercent = ((arrowPos - minVal) / (maxVal - minVal)) * 100;
        
        const intervalVisuals = document.querySelectorAll('.interval-visual');
        intervalVisuals.forEach(visual => {
            const finalArrow = document.createElement('div');
            finalArrow.className = 'arrow-marker';
            finalArrow.style.left = `${arrowPercent}%`;
            finalArrow.style.background = 'var(--danger-color)';
            finalArrow.style.zIndex = '10';
            
            const finalLabel = document.createElement('div');
            finalLabel.className = 'arrow-label';
            finalLabel.textContent = `Arrow ${index + 1}`;
            finalLabel.style.left = `${arrowPercent}%`;
            finalLabel.style.background = 'var(--danger-color)';
            finalLabel.style.zIndex = '10';
            
            visual.appendChild(finalArrow);
            visual.appendChild(finalLabel);
        });
    });
}

// NEW: Return to Original after Arrows Operation
function returnToOriginalAfterArrows() {
    // Reset to original array
    myArray = [...originalArrayForArrows];
    originalArrayForArrows = [];
    balloonIntervals = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isMinArrowsRunning = false;
    
    _oplog.info('Minimum arrows operation completed - returned to original array');
    _notify.success('Returned to original array after minimum arrows operation');
}
// NEW: Teemo Attacking Handler
function handleTeemoAttacking() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add attack times first.');
        return;
    }
    
    if (isTeemoAttackingRunning) {
        _notify.warning('Teemo attacking operation is already in progress');
        return;
    }
    
    // Check if array contains numbers (attack times)
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        if (isNaN(parseFloat(myArray[i]))) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('Teemo attacking requires all array elements to be numbers (attack times)');
        return;
    }
    
    // Check if array is sorted (attack times should be in order)
    const sortedArray = [...myArray].sort((a, b) => parseFloat(a) - parseFloat(b));
    const isSorted = JSON.stringify(myArray.map(Number)) === JSON.stringify(sortedArray.map(Number));
    
    if (!isSorted) {
        _notify.warning('Attack times should be in ascending order. Auto-sorting...');
        myArray = sortedArray;
        _render.refresh();
    }
    
    // Ask for duration
    const duration = prompt('Enter poison duration (in time units):');
    if (duration === null) return;
    
    const poisonDuration = parseFloat(duration);
    if (isNaN(poisonDuration) || poisonDuration <= 0) {
        _notify.danger('Please enter a valid positive duration');
        return;
    }
    
    teemoDuration = poisonDuration;
    isTeemoAttackingRunning = true;
    
    // Store original array
    originalArrayForTeemo = [...myArray];
    
    // Show Teemo attacking visualization
    showTeemoAttackingVisualization();
}

// NEW: Show Teemo Attacking Visualization - IMPROVED
function showTeemoAttackingVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Teemo Attacking - Poison Duration Calculation</h5>
        
        <div class="array-group">
            <div class="array-label">Attack Times Array</div>
            <div class="original-array-container" id="teemoAttackTimes"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Poison Effect Timeline Visualization</div>
            <div class="teemo-timeline-container">
                <div class="timeline-axis" id="timelineAxis"></div>
                <div class="timeline-segments" id="teemoTimeline"></div>
                <div class="timeline-legend">
                    <div class="legend-item">
                        <div class="legend-color legend-normal"></div>
                        <span>Normal Poison Duration</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color legend-overlap"></div>
                        <span>Overlapping Poison</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color legend-active"></div>
                        <span>Currently Active</span>
                    </div>
                </div>
                <div class="timeline-stats">
                    <div class="timeline-stat">
                        <div>Poison Duration</div>
                        <div class="timeline-stat-value">${teemoDuration}</div>
                    </div>
                    <div class="timeline-stat">
                        <div>Total Attacks</div>
                        <div class="timeline-stat-value">${myArray.length}</div>
                    </div>
                    <div class="timeline-stat">
                        <div>Time Range</div>
                        <div class="timeline-stat-value" id="timeRange">0-0</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Calculate total poisoned time with duration ${teemoDuration}</p>
            <p class="mb-0" id="teemoExplanation">Initializing poison duration calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="teemoStepsContainer">
            <h6 class="text-center">Poison Duration Calculation Steps</h6>
            <div class="steps-container" id="teemoSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Poisoned Time</div>
            <div class="stats-value" id="totalPoisonedTime">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Current Calculation</div>
            <div class="stats-value" id="currentCalculation">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterTeemo" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForTeemo, 'teemoAttackTimes');
    
    performTeemoAttackingAnimation();
}
// NEW: Perform Teemo Attacking Animation - IMPROVED
function performTeemoAttackingAnimation() {
    const attackContainer = document.getElementById('teemoAttackTimes');
    const timelineContainer = document.getElementById('teemoTimeline');
    const timelineAxis = document.getElementById('timelineAxis');
    const explanation = document.getElementById('teemoExplanation');
    const stepsContainer = document.getElementById('teemoSteps');
    const totalPoisonedTime = document.getElementById('totalPoisonedTime');
    const currentCalculation = document.getElementById('currentCalculation');
    const timeRange = document.getElementById('timeRange');
    const continueButton = document.getElementById('continueAfterTeemo');
    
    const attackTimes = originalArrayForTeemo.map(val => parseFloat(val));
    let totalPoisoned = 0;
    let step = 0;
    
    // Calculate timeline scale
    const maxTime = Math.max(...attackTimes) + teemoDuration;
    const minTime = Math.min(...attackTimes);
    const timeRangeValue = maxTime - minTime;
    const scaleFactor = Math.min(500 / (timeRangeValue || 1), 50); // Dynamic scaling
    
    timeRange.textContent = `${minTime}-${maxTime}`;
    
    // Create timeline axis
    timelineAxis.innerHTML = '';
    for (let i = minTime; i <= maxTime; i += Math.ceil(timeRangeValue / 10)) {
        const tick = document.createElement('div');
        tick.className = 'timeline-axis-label';
        tick.style.left = `${((i - minTime) * scaleFactor) + 10}px`;
        tick.textContent = i;
        timelineAxis.appendChild(tick);
    }
    
    function performTeemoStep(i) {
        if (i >= attackTimes.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>🎯 Calculation Completed!</strong> Total poisoned time = ${totalPoisoned} units`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>🏁 Final Result:</strong> Total poisoned duration = <strong>${totalPoisoned}</strong> time units
                </div>
            `;
            
            totalPoisonedTime.textContent = totalPoisoned;
            currentCalculation.textContent = 'COMPLETED';
            
            // Highlight all timeline segments
            const segments = timelineContainer.querySelectorAll('.timeline-segment');
            segments.forEach(segment => {
                segment.classList.add('active');
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 15 seconds
            setTimeout(() => {
                returnToOriginalAfterTeemo();
            }, 15000);
            
            continueButton.addEventListener('click', returnToOriginalAfterTeemo);
            
            return;
        }
        
        step++;
        
        if (i === 0) {
            // First attack
            explanation.innerHTML = `📊 Step ${step}: First attack at time <strong>${attackTimes[i]}</strong>`;
            currentCalculation.textContent = `First attack: +${teemoDuration}`;
            
            const attackElements = attackContainer.querySelectorAll('.array-element');
            attackElements[i].querySelector('.element-value').classList.add('teemo-attack');
            
            // Create timeline segment for first attack
            const segment = document.createElement('div');
            segment.className = 'timeline-segment active';
            segment.style.left = `${(attackTimes[i] - minTime) * scaleFactor + 10}px`;
            segment.style.width = `${teemoDuration * scaleFactor}px`;
            segment.style.top = '10px';
            
            const label = document.createElement('div');
            label.className = 'segment-label';
            label.textContent = `Attack ${i}`;
            segment.appendChild(label);
            
            const duration = document.createElement('div');
            duration.className = 'segment-duration';
            duration.textContent = `${teemoDuration} units`;
            segment.appendChild(duration);
            
            segment.innerHTML += `<div style="font-size: 0.8rem;">${attackTimes[i]}→${attackTimes[i] + teemoDuration}</div>`;
            
            timelineContainer.appendChild(segment);
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>🚀 Step ${step}:</strong> First attack at <strong>${attackTimes[i]}</strong> - poison until <strong>${attackTimes[i] + teemoDuration}</strong><br>
                    <em>Adding full duration: +${teemoDuration}</em>
                </div>
            `;
            
            totalPoisoned += teemoDuration;
            totalPoisonedTime.textContent = totalPoisoned;
            
            setTimeout(() => {
                segment.classList.remove('active');
                performTeemoStep(i + 1);
            }, 3000);
            
        } else if (i < attackTimes.length) {
            const prevAttack = attackTimes[i - 1];
            const currentAttack = attackTimes[i];
            const timeDiff = currentAttack - prevAttack;
            
            explanation.innerHTML = `📊 Step ${step}: Attack at time <strong>${currentAttack}</strong>, <strong>${timeDiff}</strong> units after previous attack`;
            
            const attackElements = attackContainer.querySelectorAll('.array-element');
            
            // Highlight current and previous attacks
            attackElements[i - 1].querySelector('.element-value').classList.add('teemo-poison');
            attackElements[i].querySelector('.element-value').classList.add('teemo-attack');
            
            // Calculate overlap and effective duration
            const overlap = Math.max(0, (prevAttack + teemoDuration) - currentAttack);
            const effectiveDuration = Math.min(teemoDuration, timeDiff);
            
            currentCalculation.textContent = `Time diff: ${timeDiff}, Effective: ${effectiveDuration}${overlap > 0 ? `, OVERLAP: ${overlap}` : ''}`;
            
            let stepExplanation = '';
            if (overlap > 0) {
                explanation.innerHTML += ` - 🚨 <strong>OVERLAP DETECTED!</strong>`;
                attackElements[i - 1].querySelector('.element-value').classList.add('teemo-overlap');
                attackElements[i].querySelector('.element-value').classList.add('teemo-overlap');
                stepExplanation = `<br><em>Overlap detected! Previous poison still active. Adding only ${effectiveDuration} instead of full ${teemoDuration}</em>`;
            } else {
                stepExplanation = `<br><em>No overlap. Adding effective duration: ${effectiveDuration}</em>`;
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${overlap > 0 ? 'active' : ''}">
                    <strong>📝 Step ${step}:</strong> 
                    Time difference = <strong>${timeDiff}</strong><br>
                    ${overlap > 0 ? `🚨 Overlap = <strong>${overlap}</strong><br>` : ''}
                    Effective duration = <strong>${effectiveDuration}</strong>
                    ${stepExplanation}
                </div>
            `;
            
            // Create timeline segment
            const segment = document.createElement('div');
            segment.className = `timeline-segment ${overlap > 0 ? 'overlap active' : 'active'}`;
            segment.style.left = `${(currentAttack - minTime) * scaleFactor + 10}px`;
            segment.style.width = `${teemoDuration * scaleFactor}px`;
            segment.style.top = `${(i % 3) * 45 + 10}px`; // Stagger segments for clarity
            
            const label = document.createElement('div');
            label.className = 'segment-label';
            label.textContent = `Attack ${i}${overlap > 0 ? ' (OVERLAP!)' : ''}`;
            segment.appendChild(label);
            
            const duration = document.createElement('div');
            duration.className = 'segment-duration';
            duration.textContent = `${effectiveDuration} units${overlap > 0 ? ' ⚠️' : ''}`;
            segment.appendChild(duration);
            
            segment.innerHTML += `<div style="font-size: 0.8rem;">${currentAttack}→${currentAttack + teemoDuration}</div>`;
            
            timelineContainer.appendChild(segment);
            
            totalPoisoned += effectiveDuration;
            totalPoisonedTime.textContent = totalPoisoned;
            
            setTimeout(() => {
                // Remove active and overlap highlights
                segment.classList.remove('active');
                if (overlap > 0) {
                    attackElements[i - 1].querySelector('.element-value').classList.remove('teemo-overlap');
                    attackElements[i].querySelector('.element-value').classList.remove('teemo-overlap');
                }
                
                performTeemoStep(i + 1);
            }, 3500);
        }
    }
    
    // Start the algorithm
    setTimeout(() => {
        performTeemoStep(0);
    }, 1000);
}
// NEW: Return to Original after Teemo Operation
function returnToOriginalAfterTeemo() {
    // Reset to original array
    myArray = [...originalArrayForTeemo];
    originalArrayForTeemo = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isTeemoAttackingRunning = false;
    teemoDuration = 0;
    
    _oplog.info('Teemo attacking operation completed - returned to original array');
    _notify.success('Returned to original array after Teemo operation');
}
// NEW: Buildings With Ocean View Handler
function handleBuildingsOceanView() {
    if (isOceanViewRunning) {
        _notify.warning('Ocean view operation is already in progress');
        return;
    }

    // Show input group
    buildingsOceanViewGroup.style.display = 'block';
    buildingHeights.focus();
    
    _oplog.info('Started buildings with ocean view operation');
}

// NEW: Confirm Building Heights Handler
function handleConfirmBuildingHeights() {
    const heightsInput = buildingHeights.value.trim();
    
    if (heightsInput === '') {
        _notify.danger('Please enter building heights');
        buildingHeights.focus();
        return;
    }
    
    // Parse heights
    const heights = heightsInput.split(',').map(item => {
        const num = parseFloat(item.trim());
        if (isNaN(num)) {
            _notify.danger(`Invalid number: ${item}`);
            buildingHeights.focus();
            return null;
        }
        return num;
    }).filter(item => item !== null);
    
    if (heights.length === 0) {
        _notify.danger('Please enter valid building heights');
        return;
    }
    
    // Store original array
    originalArrayForOceanView = [...myArray];
    
    // Set the building heights as current array
    myArray = heights.map(h => h.toString());
    
    // Hide input group
    buildingsOceanViewGroup.style.display = 'none';
    buildingHeights.value = '';
    
    // Start ocean view visualization
    showOceanViewVisualization(heights);
}

// NEW: Show Ocean View Visualization
function showOceanViewVisualization(heights) {
    isOceanViewRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Buildings With Ocean View</h5>
        
        <div class="array-group">
            <div class="array-label">Building Heights</div>
            <div class="original-array-container" id="oceanViewArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Ocean View Result</div>
            <div class="transformed-array-container" id="oceanViewResult"></div>
        </div>
        
        <div class="ocean-view-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find buildings with no taller building to their right</p>
            <p class="mb-0" id="oceanViewExplanation">Starting ocean view analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="oceanViewStepsContainer">
            <h6 class="text-center">Ocean View Analysis Steps</h6>
            <div class="steps-container" id="oceanViewSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Buildings With Ocean View</div>
            <div class="stats-value" id="oceanViewBuildings">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterOceanView" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(heights.map(h => h.toString()), 'oceanViewArray');
    renderArrayInContainer([], 'oceanViewResult');
    
    performOceanViewAnalysis(heights);
}

// NEW: Perform Ocean View Analysis with Animation
function performOceanViewAnalysis(heights) {
    const arrayContainer = document.getElementById('oceanViewArray');
    const resultContainer = document.getElementById('oceanViewResult');
    const explanation = document.getElementById('oceanViewExplanation');
    const stepsContainer = document.getElementById('oceanViewSteps');
    const oceanViewBuildings = document.getElementById('oceanViewBuildings');
    const continueButton = document.getElementById('continueAfterOceanView');
    
    const n = heights.length;
    let result = [];
    let maxHeight = 0;
    let step = 0;
    
    function performOceanViewStep(i) {
        if (i < 0) {
            // Analysis completed
            explanation.innerHTML = `<strong>Ocean View Analysis Completed!</strong> Found ${result.length} buildings with ocean view.`;
            
            // Reverse result to show in increasing order
            result = result.reverse();
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Buildings with ocean view: [${result.join(', ')}]
                </div>
            `;
            
            // Highlight the final ocean view buildings in result
            const resultElements = resultContainer.querySelectorAll('.array-element');
            result.forEach((buildingIndex, idx) => {
                setTimeout(() => {
                    resultElements[buildingIndex].querySelector('.element-value').classList.add('ocean-view');
                }, idx * 300);
            });
            
            oceanViewBuildings.textContent = `[${result.join(', ')}]`;
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterOceanView();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterOceanView);
            
            return;
        }
        
        step++;
        explanation.innerHTML = `Step ${step}: Checking building at index ${i} (height = ${heights[i]})`;
        
        // Highlight current building being checked
        const arrayElements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = arrayElements[i].querySelector('.element-value');
        currentElement.classList.add('current-ocean-check');
        
        // Highlight max height so far
        if (maxHeight > 0) {
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> Checking building [${i}] = ${heights[i]}, Max height so far = ${maxHeight}
                </div>
            `;
        } else {
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> Checking building [${i}] = ${heights[i]} (first building from right)
                </div>
            `;
        }
        
        setTimeout(() => {
            if (heights[i] > maxHeight) {
                // This building has ocean view
                result.push(i);
                maxHeight = heights[i];
                
                explanation.innerHTML = `Step ${step}: Building ${i} has ocean view! New max height = ${maxHeight}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Ocean View Found!</strong> Building [${i}] = ${heights[i]} > ${maxHeight - heights[i]} (previous max)
                    </div>
                `;
                
                // Highlight as ocean view
                currentElement.classList.remove('current-ocean-check');
                currentElement.classList.add('ocean-view');
                
                // Update result display
                const resultArray = [...result].reverse().map(idx => heights[idx].toString());
                renderArrayInContainer(resultArray, 'oceanViewResult');
                
                // Highlight max height
                currentElement.classList.add('max-height-so-far');
                
            } else {
                // No ocean view
                explanation.innerHTML = `Step ${step}: Building ${i} has NO ocean view (height ≤ max height)`;

                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>No Ocean View:</strong> Building [${i}] = ${heights[i]} ≤ ${maxHeight} (max height)
                    </div>
                `;
                
                // Highlight as no ocean view
                currentElement.classList.remove('current-ocean-check');
                currentElement.classList.add('no-ocean-view');
            }
            
            // Move to next building (from right to left)
            performOceanViewStep(i - 1);
        }, 2000);
    }
    
    // Start analysis from rightmost building
    performOceanViewStep(n - 1);
}

// NEW: Return to Original after Ocean View
function returnToOriginalAfterOceanView() {
    // Reset to original array
    myArray = [...originalArrayForOceanView];
    originalArrayForOceanView = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isOceanViewRunning = false;
    
    _oplog.info('Ocean view analysis completed - returned to original array');
    _notify.success('Returned to original array after ocean view analysis');
}

// NEW: Create Target Array Handler
function handleCreateTargetArray() {
    if (isTargetArrayRunning) {
        _notify.warning('Target array operation is already in progress');
        return;
    }

    // Reset arrays
    targetArrayValues = [];
    targetArrayIndices = [];
    
    // Show input group
    createTargetArrayGroup.style.display = 'block';
    targetArrayValuesInput.focus();
    
    // Hide perform button initially
    performTargetArrayBtn.style.display = 'none';
    
    _oplog.info('Started create target array operation');
}

// NEW: Confirm Target Values Handler
function handleConfirmTargetValues() {
    const valuesInput = targetArrayValuesInput.value.trim();
    
    if (valuesInput === '') {
        _notify.danger('Please enter values array');
        targetArrayValuesInput.focus();
        return;
    }
    
    // Parse values
    targetArrayValues = valuesInput.split(',').map(item => item.trim()).filter(item => item !== '');
    
    if (targetArrayValues.length === 0) {
        _notify.danger('Please enter valid values');
        return;
    }
    
    _notify.success(`Values array set with ${targetArrayValues.length} elements`);
    _oplog.info(`Target values array set with ${targetArrayValues.length} elements`);
    
    // Focus on indices input
    targetArrayIndicesInput.focus();
}

// NEW: Confirm Target Indices Handler
function handleConfirmTargetIndices() {
    const indicesInput = targetArrayIndicesInput.value.trim();
    
    if (indicesInput === '') {
        _notify.danger('Please enter indices array');
        targetArrayIndicesInput.focus();
        return;
    }
    
    // Parse indices
    targetArrayIndices = indicesInput.split(',').map(item => {
        const num = parseInt(item.trim());
        if (isNaN(num) || num < 0) {
            _notify.danger(`Invalid index: ${item}`);
            targetArrayIndicesInput.focus();
            return null;
        }
        return num;
    }).filter(item => item !== null);
    
    if (targetArrayIndices.length === 0) {
        _notify.danger('Please enter valid indices');
        return;
    }
    
    // Check if indices array size matches values array size
    if (targetArrayIndices.length !== targetArrayValues.length) {
        _notify.danger(`Indices array size (${targetArrayIndices.length}) must match values array size (${targetArrayValues.length})`);
        targetArrayIndicesInput.focus();
        return;
    }
    
    // Check if all indices are within valid range
    const maxIndex = targetArrayValues.length - 1;
    const invalidIndices = targetArrayIndices.filter(idx => idx > maxIndex);
    if (invalidIndices.length > 0) {
        _notify.show(`Invalid indices: ${invalidIndices.join(', ')}. Must be between 0 and ${maxIndex}`, 'danger');
        targetArrayIndicesInput.focus();
        return;
    }
    
    _notify.success(`Indices array validated successfully`);
    _oplog.info(`Target indices array set with ${targetArrayIndices.length} elements`);
    
    // Show perform button
    performTargetArrayBtn.style.display = 'block';
}

// NEW: Perform Target Array Handler
function handlePerformTargetArray() {
    // Store original array
    originalArrayForTargetArray = [...myArray];
    
    // Hide input group
    createTargetArrayGroup.style.display = 'none';
    targetArrayValuesInput.value = '';
    targetArrayIndicesInput.value = '';
    performTargetArrayBtn.style.display = 'none';
    
    // Start target array visualization
    showTargetArrayVisualization(targetArrayValues, targetArrayIndices);
}

// NEW: Cancel Target Array Handler
function handleCancelTargetArray() {
    createTargetArrayGroup.style.display = 'none';
    targetArrayValuesInput.value = '';
    targetArrayIndicesInput.value = '';
    performTargetArrayBtn.style.display = 'none';
    
    targetArrayValues = [];
    targetArrayIndices = [];
    
    _oplog.info('Cancelled target array operation');
    _notify.info('Target array operation cancelled');
}

// NEW: Show Target Array Visualization
function showTargetArrayVisualization(values, indices) {
    isTargetArrayRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Create Target Array in Given Order</h5>
        
        <div class="array-group">
            <div class="array-label">Values Array (nums)</div>
            <div class="original-array-container" id="targetValuesArray"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Indices Array (index)</div>
            <div class="original-array-container" id="targetIndicesArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Target Array Construction</div>
            <div class="transformed-array-container" id="targetArrayConstruction"></div>
        </div>
        
        <div class="target-array-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Insert values[i] at index[i] in target array</p>
            <p class="mb-0" id="targetArrayExplanation">Starting target array construction...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="targetArrayStepsContainer">
            <h6 class="text-center">Target Array Construction Steps</h6>
            <div class="steps-container" id="targetArraySteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterTargetArray" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(values, 'targetValuesArray');
    renderArrayInContainer(indices.map(i => i.toString()), 'targetIndicesArray');
    renderArrayInContainer([], 'targetArrayConstruction');
    
    performTargetArrayConstruction(values, indices);
}

// NEW: Perform Target Array Construction with Animation
function performTargetArrayConstruction(values, indices) {
    const valuesContainer = document.getElementById('targetValuesArray');
    const indicesContainer = document.getElementById('targetIndicesArray');
    const targetContainer = document.getElementById('targetArrayConstruction');
    const explanation = document.getElementById('targetArrayExplanation');
    const stepsContainer = document.getElementById('targetArraySteps');
    const continueButton = document.getElementById('continueAfterTargetArray');
    
    let target = [];
    let step = 0;
    
    function performConstructionStep(i) {
        if (i >= values.length) {
            // Construction completed
            explanation.innerHTML = `<strong>Target Array Construction Completed!</strong> Final target array created.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Target array = [${target.join(', ')}]
                </div>
            `;
            
            // Highlight final target array
            const targetElements = targetContainer.querySelectorAll('.array-element');
            targetElements.forEach((el, idx) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('target-final');
                }, idx * 200);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterTargetArray();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterTargetArray);
            
            return;
        }
        
        step++;
        const value = values[i];
        const index = indices[i];
        
        explanation.innerHTML = `Step ${step}: Insert values[${i}]=${value} at index[${i}]=${index}`;
        
        // Highlight current value and index
        const valueElements = valuesContainer.querySelectorAll('.array-element');
        const indexElements = indicesContainer.querySelectorAll('.array-element');
        
        if (i < valueElements.length) {
            valueElements[i].querySelector('.element-value').classList.add('target-insert');
        }
        if (i < indexElements.length) {
            indexElements[i].querySelector('.element-value').classList.add('target-insert');
        }
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Insert nums[${i}]=${value} at index=${index}
            </div>
        `;
        
        setTimeout(() => {
            // Remove highlights from inputs
            if (i < valueElements.length) {
                valueElements[i].querySelector('.element-value').classList.remove('target-insert');
            }
            if (i < indexElements.length) {
                indexElements[i].querySelector('.element-value').classList.remove('target-insert');
            }
            
            // Show insertion process
            explanation.innerHTML = `Step ${step}: Inserting ${value} at position ${index} in target array`;
            
            // If target array has elements at or beyond insertion point, highlight them as shifting
            if (index < target.length) {
                for (let j = index; j < target.length; j++) {
                    setTimeout(() => {
                        const tempElements = targetContainer.querySelectorAll('.array-element');
                        if (j < tempElements.length) {
                            tempElements[j].querySelector('.element-value').classList.add('target-shifted');
                        }
                    }, (j - index) * 300);
                }
            }
            
            setTimeout(() => {
                // Perform the insertion
                target.splice(index, 0, value);
                
                // Update target array display
                renderArrayInContainer(target, 'targetArrayConstruction');
                
                // Highlight the newly inserted element
                const newTargetElements = targetContainer.querySelectorAll('.array-element');
                if (index < newTargetElements.length) {
                    newTargetElements[index].querySelector('.element-value').classList.add('target-insert');
                }
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Inserted:</strong> Target array after insertion: [${target.join(', ')}]
                    </div>
                `;
                
                // Remove shifting highlights
                setTimeout(() => {
                    const allTargetElements = targetContainer.querySelectorAll('.array-element');
                    allTargetElements.forEach(el => {
                        el.querySelector('.element-value').classList.remove('target-shifted', 'target-insert');
                    });
                    
                    // Move to next step
                    performConstructionStep(i + 1);
                }, 1000);
            }, 1500);
        }, 1500);
    }
    
    // Start construction process
    performConstructionStep(0);
}

// NEW: Return to Original after Target Array
function returnToOriginalAfterTargetArray() {
    // Reset to original array
    myArray = [...originalArrayForTargetArray];
    originalArrayForTargetArray = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isTargetArrayRunning = false;
    
    // Clear arrays
    targetArrayValues = [];
    targetArrayIndices = [];
    
    _oplog.info('Target array construction completed - returned to original array');
    _notify.success('Returned to original array after target array construction');
}
// NEW: Decompress Run-Length Encoded List Handler
function handleDecompressRLE() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (myArray.length % 2 !== 0) {
        _notify.show('Run-length encoded array must have even length (pairs of [freq, val])', 'danger');
        return;
    }
    
    // Check if frequencies are valid positive integers
    for (let i = 0; i < myArray.length; i += 2) {
        const freq = parseInt(myArray[i]);
        if (isNaN(freq) || freq < 0) {
            _notify.danger('Frequency values must be non-negative integers');
            return;
        }
    }
    
    if (isRLEOperationActive) {
        _notify.warning('RLE decompression is already in progress');
        return;
    }
    
    isRLEOperationActive = true;
    
    // Store original array
    originalArrayForRLEOperation = [...myArray];
    
    // Show RLE decompression visualization
    showRLEVisualization();
}

// NEW: Array Nesting Handler
function handleArrayNesting() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Check if all elements are valid indices
    for (let i = 0; i < myArray.length; i++) {
        const val = parseInt(myArray[i]);
        if (isNaN(val) || val < 0 || val >= myArray.length) {
            _notify.danger('Array nesting requires all elements to be valid indices (0 to n-1)');
            return;
        }
    }
    
    if (isNestingOperationActive) {
        _notify.warning('Array nesting operation is already in progress');
        return;
    }
    
    isNestingOperationActive = true;
    
    // Store original array
    originalArrayForNestingOperation = [...myArray];
    
    // Show array nesting visualization
    showNestingVisualization();
}

// NEW: Show RLE Decompression Visualization
function showRLEVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Decompress Run-Length Encoded List</h5>
        
        <div class="array-group">
            <div class="array-label">Encoded Array [freq, val, freq, val, ...]</div>
            <div class="original-array-container" id="originalRLEArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Decompressed Array</div>
            <div class="transformed-array-container" id="decompressedArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Convert pairs [frequency, value] to expanded array</p>
            <p class="mb-0" id="rleExplanation">Starting RLE decompression...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="rleStepsContainer">
            <h6 class="text-center">Decompression Steps</h6>
            <div class="steps-container" id="rleSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterRLE" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForRLEOperation, 'originalRLEArray');
    renderArrayInContainer([], 'decompressedArray');
    
    performRLEAnimation();
}

// NEW: Perform RLE Decompression Animation
function performRLEAnimation() {
    const originalContainer = document.getElementById('originalRLEArray');
    const decompressedContainer = document.getElementById('decompressedArray');
    const explanation = document.getElementById('rleExplanation');
    const stepsContainer = document.getElementById('rleSteps');
    const continueButton = document.getElementById('continueAfterRLE');
    
    const encodedArray = [...originalArrayForRLEOperation];
    let decompressedArray = [];
    let currentPair = 0;
    let totalElements = 0;
    
    function performDecompressionStep() {
        if (currentPair >= encodedArray.length) {
            // Decompression completed
            explanation.innerHTML = `<strong>Decompression Completed!</strong> Expanded ${encodedArray.length} elements to ${decompressedArray.length} elements.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Decompressed array: [${decompressedArray.join(', ')}]
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterRLE();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterRLE);
            
            return;
        }
        
        const freqIndex = currentPair;
        const valIndex = currentPair + 1;
        const freq = parseInt(encodedArray[freqIndex]);
        const val = encodedArray[valIndex];
        
        // Highlight current pair in original array
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const freqElement = originalElements[freqIndex].querySelector('.element-value');
        const valElement = originalElements[valIndex].querySelector('.element-value');
        
        freqElement.classList.add('rle-freq');
        valElement.classList.add('rle-val');
        
        explanation.innerHTML = `Processing pair [${freq}, ${val}]: Adding ${freq} occurrence(s) of ${val}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${currentPair/2 + 1}:</strong> Processing [freq=${freq}, val=${val}] - Adding ${freq} × ${val}
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Add elements to decompressed array one by one
            let addedCount = 0;
            
            function addElement() {
                if (addedCount < freq) {
                    decompressedArray.push(val);
                    
                    // Update decompressed array display
                    renderArrayInContainer(decompressedArray, 'decompressedArray');
                    
                    // Highlight the newly added element
                    const decompressedElements = decompressedContainer.querySelectorAll('.array-element');
                    const newElement = decompressedElements[decompressedElements.length - 1].querySelector('.element-value');
                    newElement.classList.add('rle-decompressed');
                    
                    addedCount++;
                    totalElements++;
                    
                    setTimeout(() => {
                        newElement.classList.remove('rle-decompressed');
                        addElement();
                    }, 500);
                } else {
                    // Move to next pair
                    freqElement.classList.remove('rle-freq');
                    valElement.classList.remove('rle-val');
                    
                    currentPair += 2;
                    performDecompressionStep();
                }
            }
            
            addElement();
        }, 1500);
    }
    
    // Start decompression process
    performDecompressionStep();
}

// NEW: Show Array Nesting Visualization
function showNestingVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Array Nesting - Find Longest Chain</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array (indices as values)</div>
            <div class="original-array-container" id="originalNestingArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find the longest set S[k] = {nums[k], nums[nums[k]], ...}</p>
            <p class="mb-0" id="nestingExplanation">Starting array nesting analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="nestingStepsContainer">
            <h6 class="text-center">Nesting Analysis Steps</h6>
            <div class="steps-container" id="nestingSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Longest Nest Length</div>
            <div class="stats-value" id="longestNestLength">0</div>
        </div>
        
        <div class="nesting-chain mt-3" id="longestNestChain" style="display: none;">
            <h6>Longest Nest Chain</h6>
            <div id="nestChainElements"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterNesting" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForNestingOperation, 'originalNestingArray');
    
    performNestingAnimation();
}

// NEW: Perform Array Nesting Animation
function performNestingAnimation() {
    const originalContainer = document.getElementById('originalNestingArray');
    const explanation = document.getElementById('nestingExplanation');
    const stepsContainer = document.getElementById('nestingSteps');
    const longestNestLength = document.getElementById('longestNestLength');
    const longestNestChain = document.getElementById('longestNestChain');
    const nestChainElements = document.getElementById('nestChainElements');
    const continueButton = document.getElementById('continueAfterNesting');
    
    const nums = originalArrayForNestingOperation.map(val => parseInt(val));
    const visited = new Array(nums.length).fill(false);
    let maxLength = 0;
    let maxChain = [];
    let currentIndex = 0;
    let step = 0;
    
    function performNestingStep() {
        if (currentIndex >= nums.length) {
            // Analysis completed
            explanation.innerHTML = `<strong>Array Nesting Analysis Completed!</strong> Longest nest length = ${maxLength}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Maximum nesting length = ${maxLength}
                </div>
            `;
            
            // Show the longest chain
            longestNestChain.style.display = 'block';
            nestChainElements.innerHTML = '';
            
            maxChain.forEach((val, idx) => {
                const chainItem = document.createElement('span');
                chainItem.className = 'nesting-chain-item';
                chainItem.textContent = val;
                if (idx === 0) chainItem.classList.add('current');
                nestChainElements.appendChild(chainItem);
            });
            
            // Highlight the longest chain in original array
            const originalElements = originalContainer.querySelectorAll('.array-element');
            maxChain.forEach(val => {
                const index = nums.indexOf(parseInt(val));
                if (index !== -1) {
                    originalElements[index].querySelector('.element-value').classList.add('nesting-max');
                }
            });
            
            longestNestLength.textContent = maxLength;
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterNesting();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterNesting);
            
            return;
        }
        
        if (visited[currentIndex]) {
            currentIndex++;
            performNestingStep();
            return;
        }
        
        step++;
        explanation.innerHTML = `Starting from index ${currentIndex}: nums[${currentIndex}] = ${nums[currentIndex]}`;
        
        let current = currentIndex;
        let chain = [];
        let count = 0;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Starting new chain from index ${currentIndex}
            </div>
        `;
        
        function followChain() {
            if (visited[current]) {
                // Chain completed
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Chain ${step} Complete:</strong> Length = ${count}
                    </div>
                `;
                
                if (count > maxLength) {
                    maxLength = count;
                    maxChain = [...chain];
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>New Longest Chain!</strong> Length = ${maxLength}
                        </div>
                    `;
                    
                    longestNestLength.textContent = maxLength;
                }
                
                currentIndex++;
                performNestingStep();
                return;
            }
            
            // Follow the chain
            visited[current] = true;
            count++;
            chain.push(nums[current]);
            
            // Highlight current element
            const originalElements = originalContainer.querySelectorAll('.array-element');
            const currentElement = originalElements[current].querySelector('.element-value');
            currentElement.classList.add('nesting-current');
            
            explanation.innerHTML = `Chain ${step}: nums[${current}] = ${nums[current]} → nums[${nums[current]}] = ${nums[nums[current]]}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}.${count}:</strong> nums[${current}] = ${nums[current]} → next index = ${nums[current]}
                </div>
            `;
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            setTimeout(() => {
                currentElement.classList.remove('nesting-current');
                currentElement.classList.add('nesting-visited');
                
                current = nums[current];
                followChain();
            }, 1500);
        }
        
        followChain();
    }
    
    // Start nesting analysis
    performNestingStep();
}

// NEW: Return to Original after RLE
function returnToOriginalAfterRLE() {
    // Reset to original array
    myArray = [...originalArrayForRLEOperation];
    originalArrayForRLEOperation = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isRLEOperationActive = false;
    
    _oplog.info('RLE decompression completed - returned to original array');
    _notify.success('Returned to original array after RLE decompression');
}

// NEW: Return to Original after Nesting
function returnToOriginalAfterNesting() {
    // Reset to original array
    myArray = [...originalArrayForNestingOperation];
    originalArrayForNestingOperation = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isNestingOperationActive = false;
    
    _oplog.info('Array nesting analysis completed - returned to original array');
    _notify.success('Returned to original array after nesting analysis');
}
// NEW: Queue Reconstruction Handler
function handleQueueReconstruction() {
    if (isQueueReconstructionRunning) {
        _notify.warning('Queue reconstruction is already in progress');
        return;
    }

    // Reset queue data
    queuePeople = [];
    queueSizeValue = 0;
    
    // Show input group
    queueReconstructionGroup.style.display = 'block';
    queueSizeInput.focus(); // Updated to queueSizeInput
    
    // Hide perform button initially
    performQueueReconstructionBtn.style.display = 'none';
    
    _oplog.info('Started queue reconstruction operation');
}

// NEW: Confirm Queue Size Handler
function handleConfirmQueueSize() {
    const size = parseInt(queueSizeInput.value); // Updated to queueSizeInput
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        queueSizeInput.focus(); // Updated to queueSizeInput
        return;
    }
    
    queueSizeValue = size;
    
    // Create input fields for people data
    queueInputs.innerHTML = '<label class="form-label">Enter People Data [height, k]:</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Person ${i}</span>
            <input type="number" class="form-control queue-height" 
                   placeholder="Height" data-index="${i}" min="1" max="100">
            <input type="number" class="form-control queue-k" 
                   placeholder="k value" data-index="${i}" min="0" max="${size-1}">
        `;
        queueInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for queue inputs
    const heightInputs = queueInputs.querySelectorAll('.queue-height');
    const kInputs = queueInputs.querySelectorAll('.queue-k');
    
    heightInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('queue-k')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    kInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextGroup = input.closest('.input-group').nextElementSibling;
                if (nextGroup) {
                    nextGroup.querySelector('.queue-height').focus();
                } else {
                    performQueueReconstructionBtn.focus();
                }
            }
        });
    });
    
    // Show perform button
    performQueueReconstructionBtn.style.display = 'block';
    
    _notify.success(`Queue size set to ${size}. Please enter height and k values for each person.`);
    _oplog.info(`Queue size set to ${size}`);
}

// NEW: Perform Queue Reconstruction Handler
function handlePerformQueueReconstruction() {
    // Collect people data
    const heightInputs = queueInputs.querySelectorAll('.queue-height');
    const kInputs = queueInputs.querySelectorAll('.queue-k');
    
    queuePeople = [];
    
    for (let i = 0; i < heightInputs.length; i++) {
        const height = parseInt(heightInputs[i].value);
        const k = parseInt(kInputs[i].value);
        
        if (isNaN(height) || height < 1 || height > 100) {
            _notify.danger(`Please enter valid height (1-100) for person ${i}`);
            heightInputs[i].focus();
            return;
        }
        
        if (isNaN(k) || k < 0 || k >= queueSizeValue) {
            _notify.danger(`Please enter valid k value (0-${queueSizeValue-1}) for person ${i}`);
            kInputs[i].focus();
            return;
        }
        
        queuePeople.push([height, k]);
    }
    
    // Store original array
    originalArrayForQueueReconstruction = [...myArray]; // Updated to originalArrayForQueueReconstruction
    
    // Hide input group
    queueReconstructionGroup.style.display = 'none';
    
    // Start queue reconstruction visualization
    showQueueReconstructionVisualization();
}

// NEW: Cancel Queue Reconstruction Handler
function handleCancelQueueReconstruction() {
    queueReconstructionGroup.style.display = 'none';
    queueSizeInput.value = ''; // Updated to queueSizeInput
    queueInputs.innerHTML = '';
    performQueueReconstructionBtn.style.display = 'none';
    
    queuePeople = [];
    queueSizeValue = 0;
    
    _oplog.info('Cancelled queue reconstruction operation');
    _notify.info('Queue reconstruction operation cancelled');
}

// NEW: Show Queue Reconstruction Visualization
function showQueueReconstructionVisualization() {
    isQueueReconstructionRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Queue Reconstruction by Height</h5>
        
        <div class="array-group">
            <div class="array-label">Original People Array</div>
            <div class="original-array-container" id="originalQueueArray"></div>
            <div class="array-title mt-2">People Data: [${queuePeople.map(p => `[${p[0]},${p[1]}]`).join(', ')}]</div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Reconstructed Queue</div>
            <div class="transformed-array-container" id="transformedQueueArray"></div>
            <div class="array-title mt-2" id="reconstructedData">Reconstructed: </div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Sort by height descending, then insert each person at position k</p>
            <p class="mb-0" id="queueExplanation">Starting queue reconstruction...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="queueStepsContainer">
            <h6 class="text-center">Queue Reconstruction Steps</h6>
            <div class="steps-container" id="queueSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterQueue" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display the people array as visual elements
    renderQueueArray(queuePeople, 'originalQueueArray');
    renderQueueArray([], 'transformedQueueArray');
    
    // Start queue reconstruction animation
    performQueueReconstructionAnimation();
}

// NEW: Render Queue Array (special rendering for people data)
function renderQueueArray(peopleArray, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    peopleArray.forEach((person, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        
        const valueDiv = document.createElement('div');
        valueDiv.className = 'element-value';
        valueDiv.textContent = `${person[0]}`;
        valueDiv.title = `Height: ${person[0]}, k: ${person[1]}`;
        
        const indexDiv = document.createElement('div');
        indexDiv.className = 'element-index';
        indexDiv.textContent = `k=${person[1]}`;
        
        arrayElement.appendChild(valueDiv);
        arrayElement.appendChild(indexDiv);
        container.appendChild(arrayElement);
    });
    
    // Show empty state if no elements
    if (peopleArray.length === 0) {
        container.innerHTML = '<div class="array-empty-state"><i class="fas fa-users"></i><h6>Queue is Empty</h6></div>';
    }
}

// NEW: Perform Queue Reconstruction Animation
function performQueueReconstructionAnimation() {
    const originalContainer = document.getElementById('originalQueueArray');
    const transformedContainer = document.getElementById('transformedQueueArray');
    const reconstructedData = document.getElementById('reconstructedData');
    const explanation = document.getElementById('queueExplanation');
    const stepsContainer = document.getElementById('queueSteps');
    const continueButton = document.getElementById('continueAfterQueue');
    
    // Step 1: Sort people by height descending, then by k ascending
    explanation.innerHTML = 'Step 1: Sorting people by height descending, then by k ascending';
    
    const sortedPeople = [...queuePeople].sort((a, b) => {
        if (a[0] !== b[0]) {
            return b[0] - a[0]; // Height descending
        }
        return a[1] - b[1]; // k ascending
    });
    
    stepsContainer.innerHTML += `
        <div class="algorithm-step active">
            <strong>Step 1:</strong> Sorted people array: [${sortedPeople.map(p => `[${p[0]},${p[1]}]`).join(', ')}]
        </div>
    `;
    
    setTimeout(() => {
        // Highlight the sorted array
        const originalElements = originalContainer.querySelectorAll('.array-element');
        originalElements.forEach((el, index) => {
            setTimeout(() => {
                el.querySelector('.element-value').classList.add('sorting-sorted');
            }, index * 300);
        });
        
        setTimeout(() => {
            // Step 2: Start reconstruction
            explanation.innerHTML = 'Step 2: Starting queue reconstruction by inserting people at their k positions';
            
            let result = [];
            let currentStep = 0;
            
            function insertNextPerson() {
                if (currentStep >= sortedPeople.length) {
                    // Reconstruction completed
                    explanation.innerHTML = `<strong>Queue Reconstruction Completed!</strong>`;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Final:</strong> Queue reconstruction completed: [${result.map(p => `[${p[0]},${p[1]}]`).join(', ')}]
                        </div>
                    `;
                    
                    reconstructedData.textContent = `Reconstructed: [${result.map(p => `[${p[0]},${p[1]}]`).join(', ')}]`;
                    
                    // Highlight final result
                    const transformedElements = transformedContainer.querySelectorAll('.array-element');
                    transformedElements.forEach((el, index) => {
                        setTimeout(() => {
                            el.querySelector('.element-value').classList.add('create', 'bounce');
                        }, index * 200);
                    });
                    
                    continueButton.style.display = 'block';
                    
                    // Auto-return after 20 seconds
                    setTimeout(() => {
                        returnToOriginalAfterQueue();
                    }, 20000);
                    
                    continueButton.addEventListener('click', returnToOriginalAfterQueue);
                    
                    return;
                }
                
                const person = sortedPeople[currentStep];
                const k = person[1];
                
                explanation.innerHTML = `Step ${currentStep + 2}: Inserting person [${person[0]},${person[1]}] at position ${k}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${currentStep + 2}:</strong> Insert [${person[0]},${person[1]}] at index ${k}
                    </div>
                `;
                
                // Highlight the person being inserted in original array
                const originalElements = originalContainer.querySelectorAll('.array-element');
                const personIndex = queuePeople.findIndex(p => p[0] === person[0] && p[1] === person[1]);
                if (personIndex !== -1) {
                    originalElements[personIndex].querySelector('.element-value').classList.add('window-current');
                }
                
                setTimeout(() => {
                    // Insert at position k
                    result.splice(k, 0, person);
                    
                    // Update transformed array display
                    renderQueueArray(result, 'transformedQueueArray');
                    
                    // Highlight the inserted element
                    const transformedElements = transformedContainer.querySelectorAll('.array-element');
                    if (transformedElements[k]) {
                        transformedElements[k].querySelector('.element-value').classList.add('create', 'pulse');
                    }
                    
                    // Remove highlight from original
                    if (personIndex !== -1) {
                        originalElements[personIndex].querySelector('.element-value').classList.remove('window-current');
                    }
                    
                    currentStep++;
                    insertNextPerson();
                }, 1500);
            }
            
            // Start insertion process
            insertNextPerson();
        }, 1000);
    }, 2000);
}

// NEW: Return to Original after Queue Reconstruction
function returnToOriginalAfterQueue() {
    // Reset to original array
    myArray = [...originalArrayForQueueReconstruction]; // Updated to originalArrayForQueueReconstruction
    originalArrayForQueueReconstruction = []; // Updated to originalArrayForQueueReconstruction
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isQueueReconstructionRunning = false;
    
    // Clear all queue-related data
    queuePeople = [];
    queueSizeValue = 0;
    
    // Reset input groups
    queueReconstructionGroup.style.display = 'none';
    queueSizeInput.value = ''; // Updated to queueSizeInput
    queueInputs.innerHTML = '';
    performQueueReconstructionBtn.style.display = 'none';
    
    _oplog.info('Queue reconstruction completed - returned to original array');
    _notify.success('Returned to original array after queue reconstruction');
}
// NEW: Crawler Log Folder Handler
function handleCrawlerLogFolder() {
    if (isCrawlerLogRunning) {
        _notify.warning('Crawler log simulation is already in progress');
        return;
    }

    // Reset arrays
    crawlerLogs = [];
    crawlerLogSize = 0;
    
    // Show input group
    document.getElementById('crawlerLogGroup').style.display = 'block';
    document.getElementById('crawlerLogSize').focus();
    
    // Hide perform button initially
    document.getElementById('performCrawlerLogBtn').style.display = 'none';
    
    _oplog.info('Started crawler log folder simulation');
}

// NEW: Confirm Crawler Log Size Handler
function handleConfirmCrawlerLogSize() {
    const size = parseInt(document.getElementById('crawlerLogSize').value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        document.getElementById('crawlerLogSize').focus();
        return;
    }
    
    crawlerLogSize = size;
    crawlerLogs = [];
    
    // Create input fields for log entries
    const crawlerLogInputs = document.getElementById('crawlerLogInputs');
    crawlerLogInputs.innerHTML = '<label class="form-label">Enter Log Entries (Patterns: "../", "./", "d1/", "d2/", etc.):</label>';
    
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Log ${i}</span>
            <input type="text" class="form-control crawler-log-element" 
                   placeholder='e.g., "../", "./", "d1/"' data-index="${i}">
        `;
        crawlerLogInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for log inputs
    const logElements = crawlerLogInputs.querySelectorAll('.crawler-log-element');
    logElements.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('crawler-log-element')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Show perform button
    document.getElementById('performCrawlerLogBtn').style.display = 'block';
    
    _notify.success(`Log array size set to ${size}. Please enter ${size} log entries.`);
    _oplog.info(`Crawler log array size set to ${size}`);
}

// NEW: Perform Crawler Log Handler
function handlePerformCrawlerLog() {
    // Collect log entries
    const logInputs = document.querySelectorAll('.crawler-log-element');
    crawlerLogs = [];
    
    const validPatterns = ['../', './'];
    
    for (let i = 0; i < logInputs.length; i++) {
        const value = logInputs[i].value.trim();
        
        // Validation for log patterns
        if (value === '') {
            _notify.danger(`Please enter all log entries. Missing entry at position ${i}`);
            logInputs[i].focus();
            return;
        }
        
        // Check if it matches valid patterns or directory pattern (ends with /)
        if (!validPatterns.includes(value) && !/^[a-zA-Z0-9]+\/$/.test(value)) {
            _notify.show(`Invalid log pattern at position ${i}. Use "../", "./", or directory patterns like "d1/"`, 'danger');
            logInputs[i].focus();
            return;
        }
        
        crawlerLogs.push(value);
    }
    
    // Store original array
    originalArrayForCrawler = [...myArray];
    
    // Hide input group
    document.getElementById('crawlerLogGroup').style.display = 'none';
    
    // Start crawler log visualization
    showCrawlerLogVisualization();
}

// NEW: Cancel Crawler Log Handler
function handleCancelCrawlerLog() {
    document.getElementById('crawlerLogGroup').style.display = 'none';
    document.getElementById('crawlerLogSize').value = '';
    document.getElementById('crawlerLogInputs').innerHTML = '';
    document.getElementById('performCrawlerLogBtn').style.display = 'none';
    
    crawlerLogs = [];
    crawlerLogSize = 0;
    
    _oplog.info('Cancelled crawler log simulation');
    _notify.info('Crawler log operation cancelled');
}

// NEW: Show Crawler Log Visualization
function showCrawlerLogVisualization() {
    isCrawlerLogRunning = true;
    
    const crawlerContainer = document.createElement('div');
    crawlerContainer.className = 'crawler-path-container';
    crawlerContainer.innerHTML = `
        <h5 class="text-center mb-4">Crawler Log Folder Simulation</h5>
        
        <div class="array-group">
            <div class="array-label">Log Entries Array</div>
            <div class="original-array-container" id="crawlerLogArray"></div>
        </div>
        
        <div class="operation-arrow text-center my-3">
            <i class="fas fa-arrow-down fa-2x"></i>
        </div>
        
        <div class="path-visualization" id="pathVisualization">
            <div class="path-segment main">Main</div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Crawler Log Algorithm:</strong> Simulating folder navigation based on log commands</p>
            <p class="mb-0" id="crawlerExplanation">Starting crawler log simulation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="crawlerStepsContainer">
            <h6 class="text-center">Crawler Steps</h6>
            <div class="steps-container" id="crawlerSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Final Depth</div>
            <div class="stats-value" id="finalDepthValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterCrawler" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(crawlerContainer);
    
    renderArrayInContainer(crawlerLogs, 'crawlerLogArray');
    
    performCrawlerLogAnimation();
}

// NEW: Perform Crawler Log Animation
function performCrawlerLogAnimation() {
    const logArrayContainer = document.getElementById('crawlerLogArray');
    const pathVisualization = document.getElementById('pathVisualization');
    const explanation = document.getElementById('crawlerExplanation');
    const stepsContainer = document.getElementById('crawlerSteps');
    const finalDepthValue = document.getElementById('finalDepthValue');
    const continueButton = document.getElementById('continueAfterCrawler');
    
    let depth = 0;
    let currentPath = ['Main'];
    let step = 0;
    
    function performCrawlerStep(i) {
        if (i >= crawlerLogs.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Crawler Log Simulation Completed!</strong> Final depth: ${depth}`;
            
            stepsContainer.innerHTML += `
                <div class="crawler-step active">
                    <strong>Final:</strong> Simulation completed. Final depth = ${depth}
                </div>
            `;
            
            finalDepthValue.textContent = depth;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterCrawler();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterCrawler);
            
            return;
        }
        
        const log = crawlerLogs[i];
        step++;
        
        // Highlight current log element
        const logElements = logArrayContainer.querySelectorAll('.array-element');
        const currentLogElement = logElements[i].querySelector('.element-value');
        currentLogElement.classList.add('log-element', 'current');
        
        explanation.innerHTML = `Step ${step}: Processing log "${log}"`;
        
        if (log === '../') {
            // Move up one level
            if (depth > 0) {
                depth--;
                currentPath.pop();
                
                stepsContainer.innerHTML += `
                    <div class="crawler-step active">
                        <strong>Step ${step}:</strong> "${log}" - Move up one level. New depth: ${depth}
                    </div>
                `;
                
                explanation.innerHTML = `Step ${step}: "${log}" - Moved up one level. Current depth: ${depth}`;
            } else {
                stepsContainer.innerHTML += `
                    <div class="crawler-step">
                        <strong>Step ${step}:</strong> "${log}" - Already at main folder. Depth remains: ${depth}
                    </div>
                `;
                
                explanation.innerHTML = `Step ${step}: "${log}" - Already at main folder. Cannot move up further.`;
            }
            
        } else if (log === './') {
            // Stay in current folder
            stepsContainer.innerHTML += `
                <div class="crawler-step">
                    <strong>Step ${step}:</strong> "${log}" - Stay in current folder. Depth: ${depth}
                </div>
            `;
            
            explanation.innerHTML = `Step ${step}: "${log}" - Staying in current folder.`;
            
        } else {
            // Move into child folder
            depth++;
            const folderName = log.replace('/', '');
            currentPath.push(folderName);
            
            stepsContainer.innerHTML += `
                <div class="crawler-step active">
                    <strong>Step ${step}:</strong> "${log}" - Move into folder "${folderName}". New depth: ${depth}
                </div>
            `;
            
            explanation.innerHTML = `Step ${step}: "${log}" - Moved into folder "${folderName}". Current depth: ${depth}`;
        }
        
        // Update path visualization
        updatePathVisualization(currentPath);
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        setTimeout(() => {
            // Remove current highlight
            currentLogElement.classList.remove('current');
            
            // Move to next step
            performCrawlerStep(i + 1);
        }, 2000);
    }
    
    // Start crawler process
    performCrawlerStep(0);
}

// NEW: Update Path Visualization
function updatePathVisualization(path) {
    const pathVisualization = document.getElementById('pathVisualization');
    pathVisualization.innerHTML = '';
    
    path.forEach((segment, index) => {
        // Add arrow between segments (except before first segment)
        if (index > 0) {
            const arrow = document.createElement('span');
            arrow.className = 'path-arrow';
            arrow.innerHTML = '→';
            pathVisualization.appendChild(arrow);
        }
        
        const segmentDiv = document.createElement('div');
        segmentDiv.className = `path-segment ${index === 0 ? 'main' : ''} ${index === path.length - 1 ? 'active' : ''}`;
        segmentDiv.textContent = segment;
        pathVisualization.appendChild(segmentDiv);
    });
}

// NEW: Return to Original after Crawler Log
function returnToOriginalAfterCrawler() {
    // Reset to original array
    myArray = [...originalArrayForCrawler];
    originalArrayForCrawler = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isCrawlerLogRunning = false;
    
    // Clear all crawler-related data
    crawlerLogs = [];
    crawlerLogSize = 0;
    
    // Reset input groups
    document.getElementById('crawlerLogGroup').style.display = 'none';
    document.getElementById('crawlerLogSize').value = '';
    document.getElementById('crawlerLogInputs').innerHTML = '';
    document.getElementById('performCrawlerLogBtn').style.display = 'none';
    
    _oplog.info('Crawler log simulation completed - returned to original array');
    _notify.success('Returned to original array after crawler log simulation');
}
// NEW: Single Number II Handler
function handleSingleNumberII() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isSingleNumberRunning) {
        _notify.warning('A single number operation is already in progress');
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
        _notify.danger('Single Number operations require all array elements to be integers');
        return;
    }
    
    isSingleNumberRunning = true;
    
    // Store original array
    originalArrayForSingleNumber = [...myArray];
    
    // Show Single Number II visualization
    showSingleNumberIIVisualization();
}

// NEW: Single Number III Handler
function handleSingleNumberIII() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isSingleNumberRunning) {
        _notify.warning('A single number operation is already in progress');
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
        _notify.danger('Single Number operations require all array elements to be integers');
        return;
    }
    
    isSingleNumberRunning = true;
    
    // Store original array
    originalArrayForSingleNumber = [...myArray];
    
    // Show Single Number III visualization
    showSingleNumberIIIVisualization();
}

// NEW: Show Single Number II Visualization
function showSingleNumberIIVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Single Number II - Every element appears 3 times except one</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSingleNumberArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Bit Counting Process</div>
            <div class="transformed-array-container" id="transformedSingleNumberArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Count bits at each position. For each bit position, 
            the count will be 3n or 3n+1. The extra 1 comes from the single number.</p>
            <p class="mb-0" id="singleNumberExplanation">Initializing Single Number II algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="singleNumberStepsContainer">
            <h6 class="text-center">Bit Counting Steps</h6>
            <div class="steps-container" id="singleNumberSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Single Number Found</div>
            <div class="stats-value" id="singleNumberValue">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Algorithm Used</div>
            <div class="stats-value" id="algorithmUsed">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSingleNumber" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSingleNumber, 'originalSingleNumberArray');
    renderArrayInContainer([...originalArrayForSingleNumber], 'transformedSingleNumberArray');
    
    performSingleNumberIIAnimation();
}

// NEW: Show Single Number III Visualization
function showSingleNumberIIIVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Single Number III - Two elements appear once, others appear twice</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalSingleNumberArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Partitioning Process</div>
            <div class="transformed-array-container" id="transformedSingleNumberArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> XOR all numbers, find differing bit, partition into two groups, 
            then XOR each group separately to find the two unique numbers.</p>
            <p class="mb-0" id="singleNumberExplanation">Initializing Single Number III algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="singleNumberStepsContainer">
            <h6 class="text-center">Partitioning Steps</h6>
            <div class="steps-container" id="singleNumberSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>First Unique Number</div>
            <div class="stats-value" id="firstUniqueValue">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Second Unique Number</div>
            <div class="stats-value" id="secondUniqueValue">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSingleNumber" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSingleNumber, 'originalSingleNumberArray');
    renderArrayInContainer([...originalArrayForSingleNumber], 'transformedSingleNumberArray');
    
    performSingleNumberIIIAnimation();
}

// NEW: Perform Single Number II Animation
function performSingleNumberIIAnimation() {
    const originalContainer = document.getElementById('originalSingleNumberArray');
    const transformedContainer = document.getElementById('transformedSingleNumberArray');
    const explanation = document.getElementById('singleNumberExplanation');
    const stepsContainer = document.getElementById('singleNumberSteps');
    const singleNumberValue = document.getElementById('singleNumberValue');
    const algorithmUsed = document.getElementById('algorithmUsed');
    const continueButton = document.getElementById('continueAfterSingleNumber');
    
    const nums = originalArrayForSingleNumber.map(num => parseInt(num));
    let result = 0;
    let step = 0;
    
    // Method 1: Bit counting approach
    function performBitCountingStep(bitPosition) {
        if (bitPosition >= 32) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Single Number II Algorithm Completed!</strong> Found the unique number.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Unique number found using bit counting method
                </div>
            `;
            
            // Highlight the unique number in original array
            const originalElements = originalContainer.querySelectorAll('.array-element');
            originalElements.forEach((el, index) => {
                if (parseInt(nums[index]) === result) {
                    el.querySelector('.element-value').classList.add('non-repeating');
                } else {
                    el.querySelector('.element-value').classList.add('repeating');
                }
            });
            
            singleNumberValue.textContent = result;
            algorithmUsed.textContent = 'Bit Counting Method';
            
            // Show optimized method result
            const optimizedResult = singleNumberIIOptimized(nums);
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Optimized Method:</strong> Also returns ${optimizedResult} (using finite state automaton)
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterSingleNumber();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSingleNumber);
            
            return;
        }
        
        step++;
        explanation.innerHTML = `Step ${step}: Counting bits at position ${bitPosition}`;
        
        let count = 0;
        
        // Count bits at current position with animation
        function countBit(index) {
            if (index >= nums.length) {
                // Counting completed for this bit position
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}:</strong> Bit position ${bitPosition} count = ${count}
                    </div>
                `;
                
                // Check if this bit should be set in result
                if (count % 3 === 1) {
                    if (bitPosition === 31) {
                        result -= (1 << 31);
                    } else {
                        result |= (1 << bitPosition);
                    }
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}:</strong> Count % 3 = 1, setting bit ${bitPosition} in result
                        </div>
                    `;
                    
                    singleNumberValue.textContent = result;
                }
                
                // Move to next bit position
                setTimeout(() => {
                    performBitCountingStep(bitPosition + 1);
                }, 1000);
                
                return;
            }
            
            // Highlight current element being checked
            const elements = transformedContainer.querySelectorAll('.array-element');
            const currentElement = elements[index].querySelector('.element-value');
            currentElement.classList.add('checked-element');
            
            // Check if bit is set
            if ((nums[index] >> bitPosition) & 1) {
                count++;
                currentElement.classList.add('frequency-highlight');
            }
            
            setTimeout(() => {
                currentElement.classList.remove('checked-element');
                
                // Continue counting
                countBit(index + 1);
            }, 500);
        }
        
        // Start counting for this bit position
        countBit(0);
    }
    
    // Start the algorithm
    performBitCountingStep(0);
}

// NEW: Perform Single Number III Animation
function performSingleNumberIIIAnimation() {
    const originalContainer = document.getElementById('originalSingleNumberArray');
    const transformedContainer = document.getElementById('transformedSingleNumberArray');
    const explanation = document.getElementById('singleNumberExplanation');
    const stepsContainer = document.getElementById('singleNumberSteps');
    const firstUniqueValue = document.getElementById('firstUniqueValue');
    const secondUniqueValue = document.getElementById('secondUniqueValue');
    const continueButton = document.getElementById('continueAfterSingleNumber');
    
    const nums = originalArrayForSingleNumber.map(num => parseInt(num));
    let step = 0;
    
    function performPartitionStep() {
        step++;
        
        if (step === 1) {
            // Step 1: XOR all numbers
            explanation.innerHTML = `Step ${step}: XOR all numbers to find XOR of the two unique numbers`;
            
            let xorAll = 0;
            let currentIndex = 0;
            
            function performXOR(index) {
                if (index >= nums.length) {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}:</strong> XOR of all numbers = ${xorAll}
                        </div>
                    `;
                    
                    step++;
                    performPartitionStep(xorAll);
                    return;
                }
                
                // Highlight current element
                const elements = transformedContainer.querySelectorAll('.array-element');
                const currentElement = elements[index].querySelector('.element-value');
                currentElement.classList.add('checked-element');
                
                xorAll ^= nums[index];
                
                setTimeout(() => {
                    currentElement.classList.remove('checked-element');
                    performXOR(index + 1);
                }, 600);
            }
            
            performXOR(0);
            
        } else if (step === 2) {
            // Step 2: Find rightmost set bit
            const xorAll = arguments[0];
            explanation.innerHTML = `Step ${step}: Find rightmost set bit in XOR result (${xorAll})`;
            
            const rightmostSetBit = xorAll & -xorAll;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Rightmost set bit = ${rightmostSetBit} (bit position ${Math.log2(rightmostSetBit)})
                </div>
            `;
            
            step++;
            performPartitionStep(xorAll, rightmostSetBit);
            
        } else if (step === 3) {
            // Step 3: Partition numbers based on the set bit
            const [xorAll, rightmostSetBit] = arguments;
            explanation.innerHTML = `Step ${step}: Partition numbers into two groups based on bit ${rightmostSetBit}`;
            
            let num1 = 0, num2 = 0;
            let currentIndex = 0;
            
            function performPartition(index) {
                if (index >= nums.length) {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}:</strong> Partitioning completed. Unique numbers: ${num1} and ${num2}
                        </div>
                    `;
                    
                    // Show alternative method result
                    const alternativeResult = singleNumberIIIAlternative(nums);
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Alternative Method:</strong> Also returns [${alternativeResult.join(', ')}]
                        </div>
                    `;
                    
                    firstUniqueValue.textContent = num1;
                    secondUniqueValue.textContent = num2;
                    
                    // Highlight unique numbers in original array
                    const originalElements = originalContainer.querySelectorAll('.array-element');
                    originalElements.forEach((el, idx) => {
                        if (nums[idx] === num1 || nums[idx] === num2) {
                            el.querySelector('.element-value').classList.add('non-repeating');
                        } else {
                            el.querySelector('.element-value').classList.add('repeating');
                        }
                    });
                    
                    continueButton.style.display = 'block';
                    
                    // Auto-return after 20 seconds
                    setTimeout(() => {
                        returnToOriginalAfterSingleNumber();
                    }, 20000);
                    
                    continueButton.addEventListener('click', returnToOriginalAfterSingleNumber);
                    
                    return;
                }
                
                const elements = transformedContainer.querySelectorAll('.array-element');
                const currentElement = elements[index].querySelector('.element-value');
                
                if (nums[index] & rightmostSetBit) {
                    // Group 1: numbers with this bit set
                    num1 ^= nums[index];
                    currentElement.classList.add('two-pointer-left');
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}.${index + 1}:</strong> [${index}]=${nums[index]} → Group 1 (bit set), XOR result = ${num1}
                        </div>
                    `;
                } else {
                    // Group 2: numbers without this bit set
                    num2 ^= nums[index];
                    currentElement.classList.add('two-pointer-right');
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}.${index + 1}:</strong> [${index}]=${nums[index]} → Group 2 (bit not set), XOR result = ${num2}
                        </div>
                    `;
                }
                
                setTimeout(() => {
                    currentElement.classList.remove('two-pointer-left', 'two-pointer-right');
                    performPartition(index + 1);
                }, 800);
            }
            
            performPartition(0);
        }
    }
    
    // Start the algorithm
    performPartitionStep();
}

// NEW: Single Number II Optimized (as in Python code)
function singleNumberIIOptimized(nums) {
    let ones = 0, twos = 0;
    for (let num of nums) {
        ones = (ones ^ num) & ~twos;
        twos = (twos ^ num) & ~ones;
    }
    return ones;
}

// NEW: Single Number III Alternative (as in Python code)
function singleNumberIIIAlternative(nums) {
    let xorResult = 0;
    for (let num of nums) {
        xorResult ^= num;
    }
    
    let diffBit = 1;
    while ((xorResult & diffBit) === 0) {
        diffBit <<= 1;
    }
    
    let group1 = 0, group2 = 0;
    for (let num of nums) {
        if (num & diffBit) {
            group1 ^= num;
        } else {
            group2 ^= num;
        }
    }
    
    return [group1, group2];
}

// NEW: Return to Original after Single Number Operations
function returnToOriginalAfterSingleNumber() {
    // Reset to original array
    myArray = [...originalArrayForSingleNumber];
    originalArrayForSingleNumber = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSingleNumberRunning = false;
    
    _oplog.info('Single Number operation completed - returned to original array');
    _notify.success('Returned to original array after Single Number operation');
}
// NEW: Handle String Operation Selection
function handleStringOperation(operation) {
    if (isStringOpRunning) {
        _notify.warning('A string operation is already in progress');
        return;
    }
    
    currentStringOpType = operation;
    
    // Reset arrays
    stringOpArray = [];
    stringOpArraySize = 0;
    
    // Show input group
    stringOperationGroup.style.display = 'block';
    
    // Set title based on operation
    if (operation === 'maxProduct') {
        stringOperationTitle.textContent = 'Maximum Product of Word Lengths - Enter Array Details';
    } else {
        stringOperationTitle.textContent = 'Count Consistent Strings - Enter Array Details';
    }
    
    // Hide perform button initially
    performStringOperationBtn.style.display = 'none';
    
    stringArraySizeInput.focus();
    
    _oplog.info(`Started ${operation === 'maxProduct' ? 'Maximum Product of Word Lengths' : 'Count Consistent Strings'} operation`);
}

// NEW: Confirm String Array Size
function handleConfirmStringArraySize() {
    const size = parseInt(stringArraySizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        stringArraySizeInput.focus();
        return;
    }
    
    stringOpArraySize = size;
    stringOpArray = [];
    
    // Create input fields for string array
    stringArrayInputs.innerHTML = '<label class="form-label">Enter words/strings:</label>';
    
    // For Count Consistent Strings, we need an additional input for allowed characters
    if (currentStringOpType === 'countConsistent') {
        const allowedGroup = document.createElement('div');
        allowedGroup.className = 'input-group mb-3';
        allowedGroup.innerHTML = `
            <span class="input-group-text">Allowed Characters</span>
            <input type="text" class="form-control" id="allowedCharacters" 
                   placeholder="e.g., ab, abc, etc." maxlength="26">
        `;
        stringArrayInputs.appendChild(allowedGroup);
    }
    
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Word ${i}</span>
            <input type="text" class="form-control string-array-element" 
                   placeholder="Enter word/string" data-index="${i}">
        `;
        stringArrayInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for string array inputs
    const stringElements = stringArrayInputs.querySelectorAll('.string-array-element');
    stringElements.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('string-array-element')) {
                    nextInput.focus();
                } else {
                    performStringOperationBtn.focus();
                }
            }
        });
    });
    
    // Show perform button
    performStringOperationBtn.style.display = 'block';
    
    _notify.success(`Array size set to ${size}. Please enter ${size} words.`);
    _oplog.info(`String array size set to ${size}`);
}

// NEW: Perform String Operation
function handlePerformStringOperation() {
    // Collect string array elements
    const stringElements = document.querySelectorAll('.string-array-element');
    stringOpArray = [];
    
    for (let i = 0; i < stringElements.length; i++) {
        const value = stringElements[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all words. Missing word at position ${i}`);
            stringElements[i].focus();
            return;
        }
        stringOpArray.push(value);
    }
    
    // For Count Consistent Strings, collect allowed characters
    let allowedChars = '';
    if (currentStringOpType === 'countConsistent') {
        const allowedInput = document.getElementById('allowedCharacters');
        allowedChars = allowedInput.value.trim();
        if (allowedChars === '') {
            _notify.danger('Please enter allowed characters');
            allowedInput.focus();
            return;
        }
    }
    
    // Store original array
    originalArrayForStringOp = [...myArray];
    
    // Hide input group
    stringOperationGroup.style.display = 'none';
    
    // Start operation visualization
    if (currentStringOpType === 'maxProduct') {
        showMaxProductVisualization();
    } else {
        showCountConsistentVisualization(allowedChars);
    }
}

// NEW: Cancel String Operation
function handleCancelStringOperation() {
    stringOperationGroup.style.display = 'none';
    stringArraySizeInput.value = '';
    stringArrayInputs.innerHTML = '';
    performStringOperationBtn.style.display = 'none';
    
    stringOpArray = [];
    stringOpArraySize = 0;
    currentStringOpType = null;
    
    _oplog.info('Cancelled string operation');
    _notify.info('String operation cancelled');
}

// NEW: Show Maximum Product of Word Lengths Visualization
function showMaxProductVisualization() {
    isStringOpRunning = true;
    
    const operationContainer = document.createElement('div');
    operationContainer.className = 'string-operation-container';
    operationContainer.innerHTML = `
        <h5 class="text-center mb-3">Maximum Product of Word Lengths</h5>
        
        <div class="string-operation-group">
            <div class="string-operation-label">Input Words</div>
            <div class="original-array-container" id="wordsArrayDisplay"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find maximum product of word lengths where words share no common letters</p>
            <p class="mb-0" id="maxProductExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="maxProductStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="maxProductSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Maximum Product Found</div>
            <div class="stats-value" id="maxProductValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterStringOp" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(operationContainer);
    
    // Display the words as string elements
    renderStringArray(stringOpArray, 'wordsArrayDisplay');
    
    // Start algorithm animation
    performMaxProductAlgorithm();
}

// NEW: Perform Maximum Product of Word Lengths Algorithm
function performMaxProductAlgorithm() {
    const wordsContainer = document.getElementById('wordsArrayDisplay');
    const explanation = document.getElementById('maxProductExplanation');
    const stepsContainer = document.getElementById('maxProductSteps');
    const maxProductValue = document.getElementById('maxProductValue');
    const continueButton = document.getElementById('continueAfterStringOp');
    
    const words = stringOpArray;
    let bitmasks = [];
    let maxProduct = 0;
    let bestPair = [];
    let step = 0;
    
    function performAlgorithmStep() {
        if (step === 0) {
            // Step 1: Create bitmask for each word
            explanation.innerHTML = "Step 1: Creating bitmask for each word";
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Creating bitmask representation for each word
                </div>
            `;
            
            createBitmasksStepByStep(0);
            
        } else if (step === 1) {
            // Step 2: Find maximum product
            explanation.innerHTML = "Step 2: Finding maximum product of word lengths with no common letters";
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 2:</strong> Checking all word pairs for common letters
                </div>
            `;
            
            findMaxProductStepByStep(0, 1);
            
        } else {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Maximum product: ${maxProduct}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Maximum product = ${maxProduct} (words: "${bestPair[0]}" and "${bestPair[1]}")
                </div>
            `;
            
            // Highlight the best pair
            const wordElements = wordsContainer.querySelectorAll('.string-element');
            const index1 = words.indexOf(bestPair[0]);
            const index2 = words.indexOf(bestPair[1]);
            
            if (index1 !== -1 && index2 !== -1) {
                wordElements[index1].classList.add('product-highlight');
                wordElements[index2].classList.add('product-highlight');
            }
            
            maxProductValue.textContent = maxProduct;
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterStringOp();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterStringOp);
        }
    }
    
    function createBitmasksStepByStep(wordIndex) {
        if (wordIndex >= words.length) {
            step++;
            performAlgorithmStep();
            return;
        }
        
        const word = words[wordIndex];
        let mask = 0;
        let charIndex = 0;
        
        explanation.innerHTML = `Creating bitmask for word "${word}"`;
        
        function processNextChar() {
            if (charIndex >= word.length) {
                bitmasks.push(mask);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Word ${wordIndex}:</strong> "${word}" → bitmask: ${mask.toString(2).padStart(26, '0')}
                    </div>
                `;
                
                // Highlight the current word
                const wordElements = wordsContainer.querySelectorAll('.string-element');
                wordElements[wordIndex].classList.add('info-color');
                
                setTimeout(() => {
                    wordElements[wordIndex].classList.remove('info-color');
                    createBitmasksStepByStep(wordIndex + 1);
                }, 1000);
                
                return;
            }
            
            const char = word[charIndex];
            const pos = char.charCodeAt(0) - 'a'.charCodeAt(0);
            mask |= (1 << pos);
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Word ${wordIndex}:</strong> char '${char}' → pos ${pos}, mask: ${mask.toString(2).padStart(26, '0')}
                </div>
            `;
            
            charIndex++;
            setTimeout(processNextChar, 500);
        }
        
        processNextChar();
    }
    
    function findMaxProductStepByStep(i, j) {
        if (i >= words.length - 1) {
            step++;
            performAlgorithmStep();
            return;
        }
        
        if (j >= words.length) {
            findMaxProductStepByStep(i + 1, i + 2);
            return;
        }
        
        const word1 = words[i];
        const word2 = words[j];
        const mask1 = bitmasks[i];
        const mask2 = bitmasks[j];
        
        explanation.innerHTML = `Checking pair: "${word1}" and "${word2}"`;
        
        // Highlight the current pair
        const wordElements = wordsContainer.querySelectorAll('.string-element');
        wordElements[i].classList.add('sorting-current');
        wordElements[j].classList.add('sorting-compared');
        
        // Check if words share common letters
        const commonLetters = (mask1 & mask2) === 0;
        
        setTimeout(() => {
            if (commonLetters) {
                const product = word1.length * word2.length;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Pair (${i},${j}):</strong> "${word1}" & "${word2}" → No common letters, product = ${product}
                    </div>
                `;
                
                if (product > maxProduct) {
                    maxProduct = product;
                    bestPair = [word1, word2];
                    
                    // Highlight as new best pair
                    wordElements[i].classList.add('success-color');
                    wordElements[j].classList.add('success-color');
                }
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Pair (${i},${j}):</strong> "${word1}" & "${word2}" → Common letters exist
                    </div>
                `;
            }
            
            // Remove temporary highlights
            wordElements[i].classList.remove('sorting-current');
            wordElements[j].classList.remove('sorting-compared');
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Continue with next pair
            findMaxProductStepByStep(i, j + 1);
        }, 1500);
    }
    
    // Start algorithm
    performAlgorithmStep();
}

// NEW: Show Count Consistent Strings Visualization
function showCountConsistentVisualization(allowedChars) {
    isStringOpRunning = true;
    
    const operationContainer = document.createElement('div');
    operationContainer.className = 'string-operation-container';
    operationContainer.innerHTML = `
        <h5 class="text-center mb-3">Count Consistent Strings</h5>
        
        <div class="string-operation-group">
            <div class="string-operation-label">Allowed Characters: "${allowedChars}"</div>
            <div class="bitmask-display" id="allowedMaskDisplay">
                <div>Allowed Characters Bitmask:</div>
                <div class="bitmask-bits" id="allowedBits"></div>
            </div>
        </div>
        
        <div class="string-operation-group">
            <div class="string-operation-label">Words to Check</div>
            <div class="original-array-container" id="wordsToCheckDisplay"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Count how many words consist only of allowed characters</p>
            <p class="mb-0" id="countConsistentExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="countConsistentStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="countConsistentSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Consistent Strings Count</div>
            <div class="stats-value" id="consistentCountValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterStringOp" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(operationContainer);
    
    // Display allowed characters bitmask
    renderAllowedBitmask(allowedChars);
    
    // Display the words as string elements
    renderStringArray(stringOpArray, 'wordsToCheckDisplay');
    
    // Start algorithm animation
    performCountConsistentAlgorithm(allowedChars);
}

// NEW: Perform Count Consistent Strings Algorithm
function performCountConsistentAlgorithm(allowedChars) {
    const wordsContainer = document.getElementById('wordsToCheckDisplay');
    const explanation = document.getElementById('countConsistentExplanation');
    const stepsContainer = document.getElementById('countConsistentSteps');
    const consistentCountValue = document.getElementById('consistentCountValue');
    const continueButton = document.getElementById('continueAfterStringOp');
    
    const words = stringOpArray;
    let consistentCount = 0;
    let step = 0;
    
    // Create allowed mask
    let allowedMask = 0;
    for (let char of allowedChars) {
        const pos = char.charCodeAt(0) - 'a'.charCodeAt(0);
        allowedMask |= (1 << pos);
    }
    
    function performAlgorithmStep() {
        if (step === 0) {
            // Step 1: Check each word
            explanation.innerHTML = "Step 1: Checking each word against allowed characters";
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Checking each word for consistency with allowed characters
                </div>
            `;
            
            checkWordsStepByStep(0);
            
        } else {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Consistent strings count: ${consistentCount}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total consistent strings = ${consistentCount}
                </div>
            `;
            
            consistentCountValue.textContent = consistentCount;
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterStringOp();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterStringOp);
        }
    }
    
    function checkWordsStepByStep(wordIndex) {
        if (wordIndex >= words.length) {
            step++;
            performAlgorithmStep();
            return;
        }
        
        const word = words[wordIndex];
        let wordMask = 0;
        let charIndex = 0;
        
        explanation.innerHTML = `Checking word "${word}"`;
        
        // Highlight the current word
        const wordElements = wordsContainer.querySelectorAll('.string-element');
        wordElements[wordIndex].classList.add('sorting-current');
        
        function processNextChar() {
            if (charIndex >= word.length) {
                // Check if word is consistent
                const isConsistent = (wordMask & (~allowedMask)) === 0;
                
                if (isConsistent) {
                    consistentCount++;
                    wordElements[wordIndex].classList.add('consistent');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Word ${wordIndex}:</strong> "${word}" → CONSISTENT ✓
                        </div>
                    `;
                } else {
                    wordElements[wordIndex].classList.add('inconsistent');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Word ${wordIndex}:</strong> "${word}" → NOT CONSISTENT ✗
                        </div>
                    `;
                }
                
                // Remove temporary highlight
                wordElements[wordIndex].classList.remove('sorting-current');
                
                // Scroll steps container
                stepsContainer.scrollTop = stepsContainer.scrollHeight;
                
                setTimeout(() => {
                    checkWordsStepByStep(wordIndex + 1);
                }, 1000);
                
                return;
            }
            
            const char = word[charIndex];
            const pos = char.charCodeAt(0) - 'a'.charCodeAt(0);
            wordMask |= (1 << pos);
            
            // Check if this character is allowed
            const isCharAllowed = (allowedMask & (1 << pos)) !== 0;
            
            if (!isCharAllowed) {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Word ${wordIndex}:</strong> char '${char}' → NOT ALLOWED ✗
                    </div>
                `;
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Word ${wordIndex}:</strong> char '${char}' → ALLOWED ✓
                    </div>
                `;
            }
            
            charIndex++;
            setTimeout(processNextChar, 500);
        }
        
        processNextChar();
    }
    
    // Start algorithm
    performAlgorithmStep();
}

// NEW: Render String Array
function renderStringArray(strings, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    strings.forEach((str, index) => {
        const stringElement = document.createElement('div');
        stringElement.className = 'string-element';
        stringElement.textContent = str;
        stringElement.setAttribute('data-index', index);
        container.appendChild(stringElement);
    });
}

// NEW: Render Allowed Bitmask
function renderAllowedBitmask(allowedChars) {
    const bitsContainer = document.getElementById('allowedBits');
    bitsContainer.innerHTML = '';
    
    // Create 26 bits for a-z
    for (let i = 0; i < 26; i++) {
        const char = String.fromCharCode('a'.charCodeAt(0) + i);
        const bitElement = document.createElement('div');
        bitElement.className = 'bitmask-bit';
        bitElement.textContent = char;
        
        // Check if this character is in allowedChars
        if (allowedChars.includes(char)) {
            bitElement.classList.add('active');
        }
        
        bitsContainer.appendChild(bitElement);
    }
}

// NEW: Return to Original after String Operation
function returnToOriginalAfterStringOp() {
    // Reset to original array
    myArray = [...originalArrayForStringOp];
    originalArrayForStringOp = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isStringOpRunning = false;
    currentStringOpType = null;
    
    // Clear all string operation data
    stringOpArray = [];
    stringOpArraySize = 0;
    
    _oplog.info('String operation completed - returned to original array');
    _notify.success('Returned to original array after string operation');
}
// NEW: Subarray Bitwise ORs Handler
function handleSubarrayBitwiseORs() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isBitwiseOperationRunning) {
        _notify.warning('A bitwise operation is already in progress');
        return;
    }
    
    // Check if array contains valid integers for bitwise operations
    let allIntegers = true;
    for (let i = 0; i < myArray.length; i++) {
        const num = parseInt(myArray[i]);
        if (isNaN(num) || !Number.isInteger(num) || num < 0) {
            allIntegers = false;
            break;
        }
    }
    
    if (!allIntegers) {
        _notify.danger('Bitwise operations require all array elements to be non-negative integers');
        return;
    }
    
    isBitwiseOperationRunning = true;
    
    // Store original array
    originalArrayForBitwise = [...myArray];
    
    // Perform Subarray Bitwise ORs visualization
    performSubarrayBitwiseORsAnimation();
}

// NEW: Bitwise AND of Numbers Range Handler
function handleBitwiseAndRange() {
    if (isRangeBitwiseRunning) {
        _notify.warning('A range bitwise operation is already in progress');
        return;
    }
    
    // Show input dialog for range
    const left = prompt('Enter left bound of range (non-negative integer):');
    const right = prompt('Enter right bound of range (non-negative integer):');
    
    if (left === null || right === null) {
        return; // User cancelled
    }
    
    const leftNum = parseInt(left);
    const rightNum = parseInt(right);
    
    if (isNaN(leftNum) || isNaN(rightNum) || !Number.isInteger(leftNum) || !Number.isInteger(rightNum) || 
        leftNum < 0 || rightNum < 0 || leftNum > rightNum) {
        _notify.danger('Please enter valid non-negative integers with left ≤ right');
        return;
    }
    
    isRangeBitwiseRunning = true;
    
    // Perform Bitwise AND Range visualization
    performBitwiseAndRangeAnimation(leftNum, rightNum);
}
// NEW: Perform Subarray Bitwise ORs Animation
function performSubarrayBitwiseORsAnimation() {
    const arr = originalArrayForBitwise.map(val => parseInt(val));
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Subarray Bitwise ORs - Count Distinct Results</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalBitwiseArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Bitwise OR Operations</div>
            <div class="transformed-array-container" id="transformedBitwiseArray"></div>
        </div>
        
        <div class="bitwise-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Count distinct bitwise ORs of all subarrays</p>
            <p class="mb-0" id="bitwiseExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="bitwiseStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="bitwiseSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Distinct Bitwise OR Results</div>
            <div class="stats-value" id="distinctResultsCount">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>All Distinct Values</div>
            <div class="stats-value" id="distinctValuesList">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterBitwise" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForBitwise, 'originalBitwiseArray');
    renderArrayInContainer([...originalArrayForBitwise], 'transformedBitwiseArray');
    
    executeSubarrayBitwiseORsAlgorithm(arr);
}

// NEW: Execute Subarray Bitwise ORs Algorithm
function executeSubarrayBitwiseORsAlgorithm(arr) {
    const originalContainer = document.getElementById('originalBitwiseArray');
    const transformedContainer = document.getElementById('transformedBitwiseArray');
    const explanation = document.getElementById('bitwiseExplanation');
    const stepsContainer = document.getElementById('bitwiseSteps');
    const distinctResultsCount = document.getElementById('distinctResultsCount');
    const distinctValuesList = document.getElementById('distinctValuesList');
    const continueButton = document.getElementById('continueAfterBitwise');
    
    let result = new Set();
    let current = new Set();
    let step = 0;
    let i = 0;
    
    function executeBitwiseStep() {
        if (i >= arr.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Found ${result.size} distinct bitwise OR results.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total distinct bitwise OR results = ${result.size}
                </div>
            `;
            
            distinctResultsCount.textContent = result.size;
            distinctValuesList.textContent = Array.from(result).sort((a, b) => a - b).join(', ');
            
            // Highlight all elements in original array
            const originalElements = originalContainer.querySelectorAll('.array-element');
            originalElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('bitwise-distinct');
                }, index * 200);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterBitwise();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterBitwise);
            
            return;
        }
        
        step++;
        const num = arr[i];
        
        explanation.innerHTML = `Processing element [${i}] = ${num} (binary: ${num.toString(2)})`;
        
        // Highlight current element
        const originalElements = originalContainer.querySelectorAll('.array-element');
        const currentElement = originalElements[i].querySelector('.element-value');
        currentElement.classList.add('bitwise-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Processing arr[${i}] = ${num}
            </div>
        `;
        
        setTimeout(() => {
            // Create new set for current position
            const newCurrent = new Set();
            newCurrent.add(num);
            
            // Show current element being processed
            currentElement.classList.remove('bitwise-current');
            currentElement.classList.add('bitwise-or-result');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}.1:</strong> Initialize newCurrent with {${num}}
                </div>
            `;
            
            // Process previous results with current element
            let substep = 0;
            const currentArray = Array.from(current);
            
            function processPreviousResults() {
                if (substep >= currentArray.length) {
                    // Finished processing previous results
                    current = newCurrent;
                    
                    // Add all values to result set
                    newCurrent.forEach(val => result.add(val));
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step}.3:</strong> Updated result set. Current size: ${result.size}
                        </div>
                    `;
                    
                    distinctResultsCount.textContent = result.size;
                    distinctValuesList.textContent = Array.from(result).sort((a, b) => a - b).join(', ');
                    
                    // Update transformed array to show current state
                    const displayArray = Array.from(newCurrent).map(val => val.toString());
                    renderArrayInContainer(displayArray, 'transformedBitwiseArray');
                    
                    // Highlight the transformed array elements
                    setTimeout(() => {
                        const transformedElements = transformedContainer.querySelectorAll('.array-element');
                        transformedElements.forEach(el => {
                            el.querySelector('.element-value').classList.add('bitwise-or-result');
                        });
                        
                        i++;
                        executeBitwiseStep();
                    }, 1000);
                    
                    return;
                }
                
                const prevVal = currentArray[substep];
                const orResult = prevVal | num;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}.2.${substep + 1}:</strong> ${prevVal} | ${num} = ${orResult}
                    </div>
                `;
                
                newCurrent.add(orResult);
                substep++;
                
                setTimeout(processPreviousResults, 800);
            }
            
            processPreviousResults();
        }, 1000);
    }
    
    // Start algorithm execution
    executeBitwiseStep();
}

// NEW: Perform Bitwise AND Range Animation
function performBitwiseAndRangeAnimation(left, right) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Bitwise AND of Numbers Range [${left}, ${right}]</h5>
        
        <div class="array-group">
            <div class="array-label">Range: ${left} to ${right}</div>
            <div class="original-array-container" id="rangeDisplay"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Bitwise AND Process</div>
            <div class="transformed-array-container" id="bitwiseProcessDisplay"></div>
        </div>
        
        <div class="bitwise-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find common prefix of binary representations</p>
            <p class="mb-0" id="rangeBitwiseExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="rangeBitwiseStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="rangeBitwiseSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Bitwise AND Result</div>
            <div class="stats-value" id="bitwiseAndResult">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Binary Representation</div>
            <div class="stats-value" id="binaryRepresentation">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterRangeBitwise" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Create a visual representation of the range
    const rangeArray = [];
    const maxDisplay = Math.min(right, left + 10); // Show max 10 numbers for display
    for (let i = left; i <= maxDisplay; i++) {
        rangeArray.push(i.toString());
    }
    if (right > maxDisplay) {
        rangeArray.push('...');
        rangeArray.push(right.toString());
    }
    
    renderArrayInContainer(rangeArray, 'rangeDisplay');
    renderArrayInContainer([], 'bitwiseProcessDisplay');
    
    executeBitwiseAndRangeAlgorithm(left, right);
}

// NEW: Execute Bitwise AND Range Algorithm
function executeBitwiseAndRangeAlgorithm(left, right) {
    const rangeContainer = document.getElementById('rangeDisplay');
    const processContainer = document.getElementById('bitwiseProcessDisplay');
    const explanation = document.getElementById('rangeBitwiseExplanation');
    const stepsContainer = document.getElementById('rangeBitwiseSteps');
    const bitwiseAndResult = document.getElementById('bitwiseAndResult');
    const binaryRepresentation = document.getElementById('binaryRepresentation');
    const continueButton = document.getElementById('continueAfterRangeBitwise');
    
    let shift = 0;
    let currentLeft = left;
    let currentRight = right;
    let step = 0;
    
    function executeRangeStep() {
        if (currentLeft === currentRight || currentLeft === 0) {
            // Algorithm completed
            const result = currentLeft << shift;
            
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Bitwise AND = ${result}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Result = ${currentLeft} << ${shift} = ${result}
                </div>
            `;
            
            bitwiseAndResult.textContent = result;
            binaryRepresentation.textContent = `Left: ${currentLeft.toString(2)} << ${shift} = ${result.toString(2)}`;
            
            // Show final result
            const resultArray = [result.toString()];
            renderArrayInContainer(resultArray, 'bitwiseProcessDisplay');
            
            // Highlight the result
            setTimeout(() => {
                const processElements = processContainer.querySelectorAll('.array-element');
                if (processElements.length > 0) {
                    processElements[0].querySelector('.element-value').classList.add('bitwise-distinct');
                }
            }, 500);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterRangeBitwise();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterRangeBitwise);
            
            return;
        }
        
        step++;
        
        explanation.innerHTML = `Step ${step}: left=${currentLeft}, right=${currentRight}, shift=${shift}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> left=${currentLeft} (binary: ${currentLeft.toString(2)}), right=${currentRight} (binary: ${currentRight.toString(2)})
            </div>
        `;
        
        // Show current state in process container
        const processArray = [
            `Left: ${currentLeft}`,
            `Right: ${currentRight}`,
            `Shift: ${shift}`
        ];
        renderArrayInContainer(processArray, 'bitwiseProcessDisplay');
        
        setTimeout(() => {
            // Right shift both numbers
            const newLeft = currentLeft >> 1;
            const newRight = currentRight >> 1;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}.1:</strong> Right shift: left=${newLeft}, right=${newRight}
                </div>
            `;
            
            currentLeft = newLeft;
            currentRight = newRight;
            shift++;
            
            executeRangeStep();
        }, 1500);
    }
    
    // Special case: if left and right are the same
    if (left === right) {
        explanation.innerHTML = `<strong>Special Case:</strong> left = right, so AND is the number itself`;
        bitwiseAndResult.textContent = left;
        binaryRepresentation.textContent = left.toString(2);
        
        const resultArray = [left.toString()];
        renderArrayInContainer(resultArray, 'bitwiseProcessDisplay');
        
        setTimeout(() => {
            const processElements = processContainer.querySelectorAll('.array-element');
            if (processElements.length > 0) {
                processElements[0].querySelector('.element-value').classList.add('bitwise-distinct');
            }
        }, 500);
        
        continueButton.style.display = 'block';
        
        setTimeout(() => {
            returnToOriginalAfterRangeBitwise();
        }, 20000);
        
        continueButton.addEventListener('click', returnToOriginalAfterRangeBitwise);
    } else {
        // Start algorithm execution
        executeRangeStep();
    }
}

// NEW: Return to Original after Bitwise Operations
function returnToOriginalAfterBitwise() {
    // Reset to original array
    myArray = [...originalArrayForBitwise];
    originalArrayForBitwise = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isBitwiseOperationRunning = false;
    
    _oplog.info('Subarray Bitwise ORs completed - returned to original array');
    _notify.success('Returned to original array after bitwise operation');
}

// NEW: Return to Original after Range Bitwise
function returnToOriginalAfterRangeBitwise() {
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isRangeBitwiseRunning = false;
    
    _oplog.info('Bitwise AND Range completed - returned to original array');
    _notify.success('Returned to original array after range bitwise operation');
}
// NEW: Start Hamming Operation
function startHammingOperation(operation) {
    if (isHammingOperationRunning) {
        _notify.warning('A Hamming operation is already in progress');
        return;
    }

    currentHammingOperation = operation;
    hammingArray = [];
    
    // Show input group
    hammingOperationsGroup.style.display = 'block';
    hammingArraySize.focus();
    
    // Set appropriate label
    if (operation === 'weight') {
        hammingOperationLabel.textContent = 'Hamming Weight - Enter Array Details';
    } else {
        hammingOperationLabel.textContent = 'Hamming Distance - Enter Array Details';
    }
    
    // Hide perform button initially
    performHammingOperationBtn.style.display = 'none';
    
    _oplog.info(`Started ${operation === 'weight' ? 'Hamming Weight' : 'Hamming Distance'} operation`);
}

// NEW: Confirm Hamming Array Size
function handleConfirmHammingArraySize() {
    const size = parseInt(hammingArraySize.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        hammingArraySize.focus();
        return;
    }
    
    hammingArray = [];
    
    // Create input fields for array
    hammingArrayInputs.innerHTML = `<label class="form-label">Enter ${size} integer elements:</label>`;
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="number" class="form-control hamming-array-element" 
                   placeholder="Enter integer" data-index="${i}">
        `;
        hammingArrayInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for array inputs
    const hammingArrayElements = hammingArrayInputs.querySelectorAll('.hamming-array-element');
    hammingArrayElements.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('hamming-array-element')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Show perform button
    performHammingOperationBtn.style.display = 'block';
    
    _notify.success(`Array size set to ${size}. Please enter ${size} integers.`);
    _oplog.info(`Hamming operation array size set to ${size}`);
}

// NEW: Perform Hamming Operation
function handlePerformHammingOperation() {
    // Collect array elements
    const hammingArrayInputs = document.querySelectorAll('.hamming-array-element');
    hammingArray = [];
    
    for (let i = 0; i < hammingArrayInputs.length; i++) {
        const value = hammingArrayInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all elements. Missing element at position ${i}`);
            hammingArrayInputs[i].focus();
            return;
        }
        
        const numValue = parseInt(value);
        if (isNaN(numValue)) {
            _notify.danger(`Please enter valid integers only. Invalid value at position ${i}`);
            hammingArrayInputs[i].focus();
            return;
        }
        
        hammingArray.push(numValue);
    }
    
    // Store original array
    originalArrayForHamming = [...myArray];
    
    // Hide input group
    hammingOperationsGroup.style.display = 'none';
    
    // Start operation visualization
    if (currentHammingOperation === 'weight') {
        performHammingWeightVisualization();
    } else {
        performHammingDistanceVisualization();
    }
}

// NEW: Cancel Hamming Operation
function handleCancelHammingOperation() {
    hammingOperationsGroup.style.display = 'none';
    hammingArraySize.value = '';
    hammingArrayInputs.innerHTML = '';
    performHammingOperationBtn.style.display = 'none';
    
    hammingArray = [];
    currentHammingOperation = null;
    
    _oplog.info('Cancelled Hamming operation');
    _notify.info('Hamming operation cancelled');
}

// NEW: Perform Hamming Weight Visualization
function performHammingWeightVisualization() {
    isHammingOperationRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Hamming Weight - Count 1 Bits in Array</h5>
        
        <div class="array-group">
            <div class="array-label">Input Array (Decimal)</div>
            <div class="original-array-container" id="hammingInputArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Binary Representation</div>
            <div class="transformed-array-container" id="hammingBinaryArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Hamming Weight:</strong> Count total number of 1 bits across all numbers</p>
            <p class="mb-0" id="hammingExplanation">Starting Hamming weight calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="hammingStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="hammingSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Hamming Weight (1 Bits Count)</div>
            <div class="stats-value" id="hammingWeightResult">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterHamming" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display input array
    renderArrayInContainer(hammingArray.map(num => num.toString()), 'hammingInputArray');
    
    // Start Hamming weight calculation
    executeHammingWeightAlgorithm();
}

// NEW: Execute Hamming Weight Algorithm with Animation
function executeHammingWeightAlgorithm() {
    const inputContainer = document.getElementById('hammingInputArray');
    const binaryContainer = document.getElementById('hammingBinaryArray');
    const explanation = document.getElementById('hammingExplanation');
    const stepsContainer = document.getElementById('hammingSteps');
    const hammingWeightResult = document.getElementById('hammingWeightResult');
    const continueButton = document.getElementById('continueAfterHamming');
    
    let totalOnes = 0;
    let currentNumberIndex = 0;
    let currentBitPosition = 0;
    
    function executeHammingStep() {
        if (currentNumberIndex >= hammingArray.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Hamming Weight Calculation Completed!</strong> Total 1 bits: ${totalOnes}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total Hamming Weight = ${totalOnes} across all numbers
                </div>
            `;
            
            hammingWeightResult.textContent = totalOnes;
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterHamming();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterHamming);
            
            return;
        }
        
        const currentNumber = hammingArray[currentNumberIndex];
        const binaryString = currentNumber.toString(2).padStart(8, '0');
        
        if (currentBitPosition === 0) {
            // Start processing new number
            explanation.innerHTML = `Processing number ${currentNumber} (binary: ${binaryString})`;
            
            // Display binary representation
            renderArrayInContainer([binaryString], 'hammingBinaryArray');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Number ${currentNumberIndex + 1}:</strong> ${currentNumber} (binary: ${binaryString})
                </div>
            `;
            
            // Highlight current number in input array
            const inputElements = inputContainer.querySelectorAll('.array-element');
            inputElements[currentNumberIndex].querySelector('.element-value').classList.add('sorting-current');
        }
        
        if (currentBitPosition < binaryString.length) {
            const currentBit = binaryString[binaryString.length - 1 - currentBitPosition];
            
            explanation.innerHTML = `Checking bit ${currentBitPosition} of ${currentNumber}: ${currentBit}`;
            
            // Highlight current bit in binary representation
            const binaryElements = binaryContainer.querySelectorAll('.array-element');
            const binaryValue = binaryElements[0].querySelector('.element-value');
            
            // Create visual representation of bit checking
            setTimeout(() => {
                if (currentBit === '1') {
                    totalOnes++;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Bit ${currentBitPosition}:</strong> Found 1! Total ones so far: ${totalOnes}
                        </div>
                    `;
                    
                    // Highlight the 1 bit
                    binaryValue.classList.add('success-color');
                    
                    setTimeout(() => {
                        binaryValue.classList.remove('success-color');
                        currentBitPosition++;
                        executeHammingStep();
                    }, 1000);
                } else {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Bit ${currentBitPosition}:</strong> Found 0
                        </div>
                    `;
                    
                    currentBitPosition++;
                    executeHammingStep();
                }
            }, 500);
        } else {
            // Move to next number
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Completed:</strong> Number ${currentNumber} has ${(currentNumber.toString(2).match(/1/g) || []).length} ones
                </div>
            `;
            
            // Remove highlight from current number
            const inputElements = inputContainer.querySelectorAll('.array-element');
            inputElements[currentNumberIndex].querySelector('.element-value').classList.remove('sorting-current');
            
            currentNumberIndex++;
            currentBitPosition = 0;
            executeHammingStep();
        }
        
        // Update result display
        hammingWeightResult.textContent = totalOnes;
    }
    
    // Start execution
    executeHammingStep();
}

// NEW: Perform Hamming Distance Visualization
function performHammingDistanceVisualization() {
    isHammingOperationRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Total Hamming Distance Between All Pairs</h5>
        
        <div class="array-group">
            <div class="array-label">Input Array</div>
            <div class="original-array-container" id="hammingInputArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Binary Representations</div>
            <div class="transformed-array-container" id="hammingBinaryArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Hamming Distance:</strong> Sum of different bits between all number pairs</p>
            <p class="mb-0" id="hammingExplanation">Starting Hamming distance calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="hammingStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="hammingSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Hamming Distance</div>
            <div class="stats-value" id="hammingDistanceResult">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterHamming" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display input array
    renderArrayInContainer(hammingArray.map(num => num.toString()), 'hammingInputArray');
    
    // Display binary representations
    const binaryArray = hammingArray.map(num => num.toString(2).padStart(8, '0'));
    renderArrayInContainer(binaryArray, 'hammingBinaryArray');
    
    // Start Hamming distance calculation
    executeHammingDistanceAlgorithm();
}

// NEW: Execute Hamming Distance Algorithm with Animation
function executeHammingDistanceAlgorithm() {
    const inputContainer = document.getElementById('hammingInputArray');
    const binaryContainer = document.getElementById('hammingBinaryArray');
    const explanation = document.getElementById('hammingExplanation');
    const stepsContainer = document.getElementById('hammingSteps');
    const hammingDistanceResult = document.getElementById('hammingDistanceResult');
    const continueButton = document.getElementById('continueAfterHamming');
    
    let totalDistance = 0;
    let currentBitPosition = 0;
    let currentPairIndex = 0;
    let pairsProcessed = 0;
    const totalPairs = (hammingArray.length * (hammingArray.length - 1)) / 2;
    
    function executeHammingStep() {
        if (currentBitPosition >= 32) {
            // All bit positions processed
            explanation.innerHTML = `<strong>Hamming Distance Calculation Completed!</strong> Total distance: ${totalDistance}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Total Hamming Distance = ${totalDistance} across all ${totalPairs} pairs
                </div>
            `;
            
            hammingDistanceResult.textContent = totalDistance;
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterHamming();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterHamming);
            
            return;
        }
        
        if (currentPairIndex === 0) {
            // Start new bit position
            explanation.innerHTML = `Processing bit position ${currentBitPosition}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Bit Position ${currentBitPosition}:</strong> Counting ones and zeros
                </div>
            `;
        }
        
        // Count ones at current bit position
        let countOnes = 0;
        for (let i = 0; i < hammingArray.length; i++) {
            if ((hammingArray[i] >> currentBitPosition) & 1) {
                countOnes++;
            }
        }
        
        const countZeros = hammingArray.length - countOnes;
        const bitContribution = countOnes * countZeros;
        
        explanation.innerHTML = `Bit ${currentBitPosition}: ${countOnes} ones × ${countZeros} zeros = ${bitContribution}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${bitContribution > 0 ? 'active' : ''}">
                <strong>Bit ${currentBitPosition}:</strong> ${countOnes} ones, ${countZeros} zeros → Contribution: ${bitContribution}
            </div>
        `;
        
        totalDistance += bitContribution;
        
        // Highlight bits in binary representation
        setTimeout(() => {
            const binaryElements = binaryContainer.querySelectorAll('.array-element');
            binaryElements.forEach((element, index) => {
                const binaryValue = hammingArray[index].toString(2).padStart(8, '0');
                const bitValue = binaryValue[binaryValue.length - 1 - currentBitPosition];
                const valueDiv = element.querySelector('.element-value');
                
                if (bitValue === '1') {
                    valueDiv.classList.add('info-color');
                } else {
                    valueDiv.classList.add('warning-color');
                }
            });
            
            setTimeout(() => {
                // Remove highlights
                const allValueDivs = binaryContainer.querySelectorAll('.element-value');
                allValueDivs.forEach(div => {
                    div.classList.remove('info-color', 'warning-color');
                });
                
                currentBitPosition++;
                executeHammingStep();
            }, 1500);
        }, 500);
        
        // Update result display
        hammingDistanceResult.textContent = totalDistance;
    }
    
    // Start execution
    executeHammingStep();
}

// NEW: Return to Original after Hamming Operations
function returnToOriginalAfterHamming() {
    // Reset to original array
    myArray = [...originalArrayForHamming];
    originalArrayForHamming = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isHammingOperationRunning = false;
    currentHammingOperation = null;
    
    // Clear all Hamming-related data
    hammingArray = [];
    
    // Reset input groups
    hammingOperationsGroup.style.display = 'none';
    hammingArraySize.value = '';
    hammingArrayInputs.innerHTML = '';
    performHammingOperationBtn.style.display = 'none';
    
    _oplog.info('Hamming operation completed - returned to original array');
    _notify.success('Returned to original array after Hamming operation');
}
// NEW: Shortest Superstring Handler
function handleShortestSuperstring() {
    const count = parseInt(superstringCount.value);
    
    if (isNaN(count) || count < 2 || count > 10) {
        _notify.danger('Please enter a valid number between 2 and 10');
        superstringCount.focus();
        return;
    }
    
    if (isSuperstringRunning) {
        _notify.warning('A superstring operation is already in progress');
        return;
    }
    
    // Reset strings array
    superstringStrings = [];
    
    // Create input fields for strings
    superstringInputs.innerHTML = '<label class="form-label">Enter Strings:</label>';
    for (let i = 0; i < count; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">String ${i + 1}</span>
            <input type="text" class="form-control superstring-input" 
                   placeholder="Enter string" data-index="${i}">
        `;
        superstringInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for inputs
    const stringInputs = superstringInputs.querySelectorAll('.superstring-input');
    stringInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('superstring-input')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Show input group
    superstringInputGroup.style.display = 'block';
    
    _oplog.info(`Started shortest superstring operation with ${count} strings`);
}

// NEW: Perform Superstring Handler
function handlePerformSuperstring() {
    // Collect all string inputs
    const stringInputs = document.querySelectorAll('.superstring-input');
    superstringStrings = [];
    
    for (let i = 0; i < stringInputs.length; i++) {
        const value = stringInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all strings. Missing string ${i + 1}`);
            stringInputs[i].focus();
            return;
        }
        superstringStrings.push(value);
    }
    
    // Store original array
    originalArrayForSuperstring = [...myArray];
    
    // Hide input group
    superstringInputGroup.style.display = 'none';
    
    // Start superstring visualization
    showSuperstringVisualization();
}

// NEW: Cancel Superstring Handler
function handleCancelSuperstring() {
    superstringInputGroup.style.display = 'none';
    superstringCount.value = '';
    superstringInputs.innerHTML = '';
    superstringStrings = [];
    
    _oplog.info('Cancelled shortest superstring operation');
    _notify.info('Superstring operation cancelled');
}

// NEW: Find Overlap Function
function findOverlap(a, b) {
    const maxOverlap = Math.min(a.length, b.length);
    for (let i = maxOverlap; i > 0; i--) {
        if (a.endsWith(b.substring(0, i))) {
            return i;
        }
    }
    return 0;
}

// NEW: Greedy Superstring Algorithm
function greedySuperstring(strings) {
    let currentStrings = [...strings];
    const steps = [];
    
    while (currentStrings.length > 1) {
        let maxOverlap = -1;
        let bestI = -1, bestJ = -1;
        let bestMerge = "";
        
        // Find the pair with maximum overlap
        for (let i = 0; i < currentStrings.length; i++) {
            for (let j = 0; j < currentStrings.length; j++) {
                if (i !== j) {
                    const overlap = findOverlap(currentStrings[i], currentStrings[j]);
                    if (overlap > maxOverlap) {
                        maxOverlap = overlap;
                        bestI = i;
                        bestJ = j;
                        bestMerge = currentStrings[i] + currentStrings[j].substring(overlap);
                    }
                }
            }
        }
        
        if (bestI !== -1 && bestJ !== -1) {
            // Record the step
            steps.push({
                strings: [...currentStrings],
                mergedI: bestI,
                mergedJ: bestJ,
                overlap: maxOverlap,
                mergedString: bestMerge,
                remainingStrings: currentStrings.length - 2
            });
            
            // Merge the best pair
            const newStrings = [bestMerge];
            for (let k = 0; k < currentStrings.length; k++) {
                if (k !== bestI && k !== bestJ) {
                    newStrings.push(currentStrings[k]);
                }
            }
            currentStrings = newStrings;
        } else {
            break;
        }
    }
    
    return {
        superstring: currentStrings[0] || "",
        steps: steps
    };
}

// NEW: Show Superstring Visualization
function showSuperstringVisualization() {
    isSuperstringRunning = true;
    
    const container = document.createElement('div');
    container.className = 'superstring-container';
    container.innerHTML = `
        <h4 class="text-center mb-4">Shortest Superstring (Greedy Algorithm)</h4>
        
        <div class="superstring-visualization">
            <h5>Original Strings</h5>
            <div id="originalStringsDisplay" class="mb-3"></div>
        </div>
        
        <div class="superstring-visualization">
            <h5>Greedy Algorithm Steps</h5>
            <div id="superstringSteps" class="mb-3"></div>
        </div>
        
        <div class="superstring-final" id="finalResult" style="display: none;">
            <h5>Final Result</h5>
            <div id="superstringResult"></div>
        </div>
        
        <div class="algorithm-explanation mt-3">
            <h6>Shortest Superstring Algorithm</h6>
            <p>The Shortest Superstring Problem is NP-hard. This visualization shows a greedy algorithm that:</p>
            <ol>
                <li>Repeatedly finds the pair of strings with maximum overlap</li>
                <li>Merges them by overlapping the common part</li>
                <li>Continues until only one string remains</li>
            </ol>
            <div class="code-snippet">
                function greedySuperstring(strings) {<br>
                &nbsp;&nbsp;while (strings.length > 1) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;// Find pair with max overlap<br>
                &nbsp;&nbsp;&nbsp;&nbsp;let maxOverlap = -1, bestI, bestJ;<br>
                &nbsp;&nbsp;&nbsp;&nbsp;for (i in strings) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;for (j in strings) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;if (i != j) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;overlap = findOverlap(strings[i], strings[j])<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;if (overlap > maxOverlap) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;maxOverlap = overlap<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;bestI = i, bestJ = j<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;// Merge and repeat<br>
                &nbsp;&nbsp;&nbsp;&nbsp;merged = strings[bestI] + strings[bestJ].substring(maxOverlap)<br>
                &nbsp;&nbsp;&nbsp;&nbsp;strings = [merged] + other strings<br>
                &nbsp;&nbsp;}<br>
                &nbsp;&nbsp;return strings[0]<br>
                }
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterSuperstring" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    // Display original strings
    const originalStringsDisplay = document.getElementById('originalStringsDisplay');
    superstringStrings.forEach((str, index) => {
        const strElement = document.createElement('div');
        strElement.className = 'mb-2';
        strElement.innerHTML = `<span class="string-highlight">String ${index + 1}:</span> "${str}" (Length: ${str.length})`;
        originalStringsDisplay.appendChild(strElement);
    });
    
    // Start the superstring algorithm animation
    performSuperstringAnimation();
}

// NEW: Perform Superstring Animation
function performSuperstringAnimation() {
    const stepsContainer = document.getElementById('superstringSteps');
    const finalResult = document.getElementById('finalResult');
    const superstringResult = document.getElementById('superstringResult');
    const continueButton = document.getElementById('continueAfterSuperstring');
    
    const result = greedySuperstring(superstringStrings);
    const steps = result.steps;
    let currentStep = 0;
    
    function performStep() {
        if (currentStep >= steps.length) {
            // Algorithm completed
            finalResult.style.display = 'block';
            superstringResult.innerHTML = `
                <p><strong>Shortest Superstring:</strong> "${result.superstring}"</p>
                <p><strong>Length:</strong> ${result.superstring.length}</p>
                <p><strong>Total Merges:</strong> ${steps.length}</p>
                <p><strong>Compression Ratio:</strong> ${((1 - result.superstring.length / superstringStrings.reduce((sum, str) => sum + str.length, 0)) * 100).toFixed(2)}% reduction</p>
            `;
            
            // Highlight the final result
            setTimeout(() => {
                const finalElement = document.createElement('div');
                finalElement.className = 'superstring-step active';
                finalElement.innerHTML = `
                    <h6>🎉 Algorithm Complete!</h6>
                    <p>The greedy algorithm found a superstring of length <strong>${result.superstring.length}</strong></p>
                    <p><strong>Final Superstring:</strong> "${result.superstring}"</p>
                `;
                stepsContainer.appendChild(finalElement);
                
                // Scroll to final result
                finalElement.scrollIntoView({ behavior: 'smooth' });
            }, 1000);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterSuperstring();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterSuperstring);
            
            return;
        }
        
        const step = steps[currentStep];
        
        // Create step visualization
        const stepElement = document.createElement('div');
        stepElement.className = 'superstring-step';
        stepElement.innerHTML = `
            <h6>Step ${currentStep + 1}: Merge Strings</h6>
            <p><strong>Current Strings:</strong> [${step.strings.map(s => `"${s}"`).join(', ')}]</p>
            <p><strong>Selected Pair:</strong> "${step.strings[step.mergedI]}" + "${step.strings[step.mergedJ]}"</p>
            <p><strong>Overlap:</strong> <span class="superstring-overlap">${step.overlap} characters</span></p>
            <p><strong>Merged Result:</strong> <span class="superstring-merged">"${step.mergedString}"</span></p>
            <p><strong>Remaining Strings:</strong> ${step.remainingStrings + 1}</p>
        `;
        
        stepsContainer.appendChild(stepElement);
        
        // Add visual highlight animation
        setTimeout(() => {
            stepElement.classList.add('active');
            stepElement.scrollIntoView({ behavior: 'smooth' });
            
            // Show overlap visualization
            const overlapViz = document.createElement('div');
            overlapViz.className = 'code-snippet mt-2';
            
            const str1 = step.strings[step.mergedI];
            const str2 = step.strings[step.mergedJ];
            const overlap = step.overlap;
            
            let visualization = '';
            if (overlap > 0) {
                visualization = `
                    "${str1}"<br>
                    ${' '.repeat(str1.length - overlap)}"${str2}"<br>
                    ${' '.repeat(str1.length - overlap)}${'^'.repeat(overlap)} Overlap: ${overlap} chars
                `;
            } else {
                visualization = `
                    "${str1}" + "${str2}"<br>
                    No overlap - concatenating
                `;
            }
            
            overlapViz.innerHTML = visualization;
            stepElement.appendChild(overlapViz);
            
            currentStep++;
            setTimeout(performStep, 3000); // Wait 3 seconds before next step
        }, 500);
    }
    
    // Start the animation
    performStep();
}

// NEW: Return to Original after Superstring
function returnToOriginalAfterSuperstring() {
    // Reset to original array
    myArray = [...originalArrayForSuperstring];
    originalArrayForSuperstring = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSuperstringRunning = false;
    
    // Clear all superstring-related data
    superstringStrings = [];
    superstringCount.value = '';
    superstringInputs.innerHTML = '';
    superstringInputGroup.style.display = 'none';
    
    _oplog.info('Shortest superstring operation completed - returned to original array');
    _notify.success('Returned to original array after superstring operation');
}
// NEW: Gray Code Button Handler
function handleGrayCodeButton() {
    if (isGrayCodeRunning) {
        _notify.warning('Gray code generation is already in progress');
        return;
    }
    
    // Show input group
    grayCodeInputGroup.style.display = 'flex';
    grayCodeBits.focus();
    
    _oplog.info('Started Gray code sequence generation');
}

// NEW: Generate Gray Code Handler
function handleGenerateGrayCode() {
    const bits = parseInt(grayCodeBits.value);
    
    if (isNaN(bits) || bits < 1 || bits > 5) {
        _notify.danger('Please enter a valid number of bits between 1 and 5');
        grayCodeBits.focus();
        return;
    }
    
    // Store original array
    originalArrayForGrayCode = [...myArray];
    
    // Hide input group
    grayCodeInputGroup.style.display = 'none';
    
    // Start Gray code visualization
    showGrayCodeVisualization(bits);
}

// NEW: Cancel Gray Code Handler
function handleCancelGrayCode() {
    grayCodeInputGroup.style.display = 'none';
    grayCodeBits.value = '3';
    _oplog.info('Cancelled Gray code generation');
    _notify.info('Gray code generation cancelled');
}

// NEW: Show Gray Code Visualization
function showGrayCodeVisualization(bits) {
    isGrayCodeRunning = true;
    
    const grayCodeContainer = document.createElement('div');
    grayCodeContainer.className = 'dual-operation-container';
    grayCodeContainer.innerHTML = `
        <h5 class="text-center mb-3">Gray Code Generator (${bits}-bit)</h5>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Gray Code Property:</strong> Successive numbers differ by exactly one bit</p>
            <p class="mb-0" id="grayCodeExplanation">Generating ${bits}-bit Gray code sequence...</p>
        </div>
        
        <div class="gray-code-steps-container" id="grayCodeSteps">
            <!-- Steps will be inserted here -->
        </div>
        
        <div class="gray-code-sequence" id="grayCodeSequence">
            <!-- Gray code sequence will be inserted here -->
        </div>
        
        <div class="table-container mt-3" id="grayCodeTableContainer">
            <!-- Gray code table will be inserted here -->
        </div>
        
        <div class="gray-code-verification mt-3" id="grayCodeVerification">
            <!-- Verification results will be inserted here -->
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterGrayCode" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(grayCodeContainer);
    
    // Generate and display Gray code
    generateAndDisplayGrayCode(bits);
}

// NEW: Generate and Display Gray Code
function generateAndDisplayGrayCode(bits) {
    const explanation = document.getElementById('grayCodeExplanation');
    const stepsContainer = document.getElementById('grayCodeSteps');
    const sequenceContainer = document.getElementById('grayCodeSequence');
    const tableContainer = document.getElementById('grayCodeTableContainer');
    const verificationContainer = document.getElementById('grayCodeVerification');
    const continueButton = document.getElementById('continueAfterGrayCode');
    
    // Calculate total numbers
    const totalNumbers = Math.pow(2, bits);
    
    // Generate Gray code using binary reflection method
    explanation.innerHTML = `Step 1: Generating ${bits}-bit Gray code using binary reflection method...`;
    
    let grayCodes = ['0', '1']; // Start with 1-bit Gray code
    
    // Show initial step
    stepsContainer.innerHTML = `
        <div class="gray-code-step active">
            <strong>Initial 1-bit Gray Code:</strong> [${grayCodes.join(', ')}]
        </div>
    `;
    
    let currentIteration = 1;
    
    function generateNextGrayCode() {
        if (currentIteration >= bits) {
            // All bits generated
            displayFinalGrayCode(grayCodes, bits);
            return;
        }
        
        currentIteration++;
        explanation.innerHTML = `Step ${currentIteration}: Reflecting and prefixing to generate ${currentIteration}-bit Gray code...`;
        
        // Reflect and prefix method
        const reflected = [...grayCodes].reverse();
        const prefixed0 = grayCodes.map(code => '0' + code);
        const prefixed1 = reflected.map(code => '1' + code);
        
        grayCodes = [...prefixed0, ...prefixed1];
        
        stepsContainer.innerHTML += `
            <div class="gray-code-step active">
                <strong>Step ${currentIteration} (${currentIteration}-bit):</strong> 
                Prefix 0 to original: [${prefixed0.join(', ')}]<br>
                Prefix 1 to reflected: [${prefixed1.join(', ')}]<br>
                <strong>New ${currentIteration}-bit Gray Code:</strong> [${grayCodes.join(', ')}]
            </div>
        `;
        
        // Scroll to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Show intermediate sequence
        displayGrayCodeSequence(grayCodes);
        
        setTimeout(generateNextGrayCode, 2000);
    }
    
    // Start generation
    setTimeout(() => {
        displayGrayCodeSequence(grayCodes);
        setTimeout(generateNextGrayCode, 1500);
    }, 1000);
    
    // Function to display Gray code sequence
    function displayGrayCodeSequence(codes) {
        sequenceContainer.innerHTML = '';
        codes.forEach((code, index) => {
            const codeItem = document.createElement('div');
            codeItem.className = 'gray-code-item';
            codeItem.textContent = code;
            codeItem.title = `Decimal: ${index}, Gray: ${code}`;
            sequenceContainer.appendChild(codeItem);
        });
    }
    
    // Function to display final Gray code
    function displayFinalGrayCode(codes, bits) {
        explanation.innerHTML = `<strong>${bits}-bit Gray Code Generation Complete!</strong>`;
        
        // Create Gray code table
        const tableHTML = createGrayCodeTable(codes, bits);
        tableContainer.innerHTML = tableHTML;
        
        // Verify Gray code property
        verifyGrayCodeProperty(codes, bits);
        
        // Show continue button
        continueButton.style.display = 'block';
        
        // Auto-return after 20 seconds
        clearTimeout(grayCodeReturnTimer);
        grayCodeReturnTimer = setTimeout(() => {
            returnToOriginalAfterGrayCode();
        }, 20000);
        
        continueButton.addEventListener('click', () => {
            clearTimeout(grayCodeReturnTimer);
            returnToOriginalAfterGrayCode();
        });
    }
}

// NEW: Create Gray Code Table
function createGrayCodeTable(codes, bits) {
    const totalNumbers = codes.length;
    let tableHTML = `
        <h6 class="text-center mb-3">${bits}-bit Gray Code Table</h6>
        <table class="gray-code-table">
            <thead>
                <tr>
                    <th>Decimal</th>
                    <th>Binary (${bits}-bit)</th>
                    <th>Gray Code</th>
                    <th>Gray Binary</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    for (let i = 0; i < totalNumbers; i++) {
        const binary = i.toString(2).padStart(bits, '0');
        const grayCode = codes[i];
        const grayDecimal = parseInt(grayCode, 2);
        
        tableHTML += `
            <tr>
                <td>${i}</td>
                <td>${binary}</td>
                <td>${grayDecimal}</td>
                <td class="gray-code-cell">${grayCode}</td>
            </tr>
        `;
    }
    
    tableHTML += `
            </tbody>
        </table>
    `;
    
    return tableHTML;
}

// NEW: Verify Gray Code Property
function verifyGrayCodeProperty(codes, bits) {
    const verificationContainer = document.getElementById('grayCodeVerification');
    let allValid = true;
    let verificationHTML = `
        <h6>Verifying Gray Code Properties</h6>
        <div class="mt-2">
            <strong>Gray Code Sequence:</strong> [${codes.map(code => `'${code}'`).join(', ')}]
        </div>
        <div class="mt-2">
            <strong>Verifying one-bit difference between successive codes:</strong>
    `;
    
    for (let i = 0; i < codes.length - 1; i++) {
        const code1 = codes[i];
        const code2 = codes[i + 1];
        const bitDifference = countBitDifference(code1, code2);
        const isValid = bitDifference === 1;
        
        if (!isValid) allValid = false;
        
        verificationHTML += `
            <div class="gray-code-step ${isValid ? 'active' : ''}">
                Step ${i}→${i+1}: ${code1} → ${code2}, 
                <span class="bit-change">Bits changed: ${bitDifference}</span>
                ${isValid ? '<span class="checkmark">✓</span>' : '<span class="text-danger">✗</span>'}
            </div>
        `;
    }
    
    verificationHTML += `
        </div>
        <div class="mt-2 ${allValid ? 'text-success' : 'text-danger'}">
            <strong>Gray code property verified:</strong> ${allValid ? 'True ✓' : 'False ✗'}
        </div>
    `;
    
    verificationContainer.innerHTML = verificationHTML;
    verificationContainer.className = `gray-code-verification ${allValid ? 'success' : ''}`;
}

// Helper function: Count bit differences
function countBitDifference(str1, str2) {
    let difference = 0;
    for (let i = 0; i < str1.length; i++) {
        if (str1[i] !== str2[i]) {
            difference++;
        }
    }
    return difference;
}

// NEW: Return to Original after Gray Code
function returnToOriginalAfterGrayCode() {
    // Reset to original array
    myArray = [...originalArrayForGrayCode];
    originalArrayForGrayCode = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isGrayCodeRunning = false;
    grayCodeBits.value = '3';
    
    _oplog.info('Gray code generation completed - returned to original array');
    _notify.success('Returned to original array after Gray code demonstration');
}
// NEW: Smallest Divisor Handler
function handleSmallestDivisor() {
    const threshold = parseFloat(thresholdValue.value);
    
    if (isNaN(threshold) || threshold < 1) {
        _notify.danger('Please enter a valid threshold value ≥ 1');
        thresholdValue.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Check if array contains only positive integers
    let allPositiveIntegers = true;
    for (let i = 0; i < myArray.length; i++) {
        const num = parseInt(myArray[i]);
        if (isNaN(num) || num <= 0 || !Number.isInteger(num)) {
            allPositiveIntegers = false;
            break;
        }
    }
    
    if (!allPositiveIntegers) {
        _notify.danger('Smallest divisor algorithm requires all array elements to be positive integers');
        return;
    }
    
    if (isSmallestDivisorRunning) {
        _notify.warning('Smallest divisor operation is already in progress');
        return;
    }
    
    isSmallestDivisorRunning = true;
    
    // Store original array
    originalArrayForSmallestDivisor = [...myArray];
    
    // Perform smallest divisor visualization
    performSmallestDivisorVisualization(threshold);
}
// NEW: Perform Smallest Divisor Visualization
function performSmallestDivisorVisualization(threshold) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Find Smallest Divisor Given Threshold (≤ ${threshold})</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalDivisorArray"></div>
        </div>
        
        <div class="algorithm-explanation mt-3">
            <p class="mb-2"><strong>Problem:</strong> Find smallest divisor d such that ∑ ceil(arr[i] / d) ≤ ${threshold}</p>
            <p class="mb-0" id="divisorExplanation">Initializing binary search...</p>
        </div>
        
        <div class="divisor-binary-search-visualization" id="binarySearchVisualization">
            <!-- Binary search visualization will be added here -->
        </div>
        
        <div class="algorithm-steps mt-3" id="divisorStepsContainer">
            <h6 class="text-center">Binary Search Steps</h6>
            <div class="steps-container" id="divisorSteps"></div>
        </div>
        
        <div class="divisor-calculation" id="divisorCalculation" style="display: none;">
            <h6 class="text-center">Current Calculation</h6>
            <div id="currentCalculationSteps"></div>
        </div>
        
        <div class="stats-card mt-3" id="currentDivisorStats">
            <div>Current Divisor</div>
            <div class="stats-value" id="currentDivisorValue">-</div>
        </div>
        
        <div class="stats-card mt-2" id="currentSumStats">
            <div>Current Sum</div>
            <div class="stats-value" id="currentSumValue">-</div>
        </div>
        
        <div class="stats-card mt-2" id="resultStats" style="display: none;">
            <div>Smallest Divisor Found</div>
            <div class="stats-value" id="resultDivisorValue">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterDivisor" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForSmallestDivisor, 'originalDivisorArray');
    
    executeSmallestDivisorAlgorithm(threshold);
}
// NEW: Execute Smallest Divisor Algorithm with Animation
function executeSmallestDivisorAlgorithm(threshold) {
    const arrayContainer = document.getElementById('originalDivisorArray');
    const explanation = document.getElementById('divisorExplanation');
    const stepsContainer = document.getElementById('divisorSteps');
    const binarySearchViz = document.getElementById('binarySearchVisualization');
    const divisorCalc = document.getElementById('divisorCalculation');
    const currentCalcSteps = document.getElementById('currentCalculationSteps');
    const currentDivisorValue = document.getElementById('currentDivisorValue');
    const currentSumValue = document.getElementById('currentSumValue');
    const resultStats = document.getElementById('resultStats');
    const resultDivisorValue = document.getElementById('resultDivisorValue');
    const continueButton = document.getElementById('continueAfterDivisor');
    
    const arr = originalArrayForSmallestDivisor.map(val => parseInt(val));
    let left = 1;
    let right = Math.max(...arr);
    let stepCount = 0;
    
    function updateBinarySearchVisualization(l, m, r) {
        binarySearchViz.innerHTML = `
            <div class="divisor-range">
                <div class="divisor-range-item divisor-range-left">
                    <div class="divisor-range-value">${l}</div>
                    <div class="divisor-range-label">Left</div>
                </div>
                <div class="divisor-arrow">
                    <i class="fas fa-arrow-right"></i>
                </div>
                <div class="divisor-range-item divisor-range-mid">
                    <div class="divisor-range-value">${m}</div>
                    <div class="divisor-range-label">Mid (Testing)</div>
                </div>
                <div class="divisor-arrow">
                    <i class="fas fa-arrow-right"></i>
                </div>
                <div class="divisor-range-item divisor-range-right">
                    <div class="divisor-range-value">${r}</div>
                    <div class="divisor-range-label">Right</div>
                </div>
            </div>
        `;
    }
    
    function calculateDivisionSum(divisor) {
        let sum = 0;
        const steps = [];
        
        for (let i = 0; i < arr.length; i++) {
            const quotient = Math.ceil(arr[i] / divisor);
            sum += quotient;
            steps.push(`ceil(${arr[i]} / ${divisor}) = ${quotient}`);
        }
        
        return { sum, steps };
    }
    
    function performBinarySearchStep(l, r) {
        stepCount++;
        
        if (l >= r) {
            // Binary search completed
            explanation.innerHTML = `<strong>Binary Search Completed!</strong> Smallest divisor found.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${stepCount}:</strong> Left (${l}) ≥ Right (${r}) - Search space reduced to single value
                </div>
            `;
            
            // Final calculation
            const finalDivisor = l;
            const { sum: finalSum, steps: finalSteps } = calculateDivisionSum(finalDivisor);
            
            divisorCalc.style.display = 'block';
            currentCalcSteps.innerHTML = '';
            finalSteps.forEach((step, idx) => {
                const stepDiv = document.createElement('div');
                stepDiv.className = 'divisor-calculation-step active';
                stepDiv.textContent = step;
                currentCalcSteps.appendChild(stepDiv);
            });
            
            currentDivisorValue.textContent = finalDivisor;
            currentSumValue.textContent = `${finalSum} (≤ ${threshold})`;
            
            // Show final result
            resultStats.style.display = 'block';
            resultDivisorValue.textContent = finalDivisor;
            
            // Highlight final divisor
            explanation.innerHTML = `<strong>Success!</strong> Smallest divisor = ${finalDivisor} with sum = ${finalSum} ≤ ${threshold}`;
            
            // Show all array elements with final divisor calculation
            const elements = arrayContainer.querySelectorAll('.array-element');
            elements.forEach((el, index) => {
                setTimeout(() => {
                    const valueDiv = el.querySelector('.element-value');
                    valueDiv.classList.add('divisor-final');
                    
                    // Update element display to show calculation
                    const originalValue = arr[index];
                    const quotient = Math.ceil(originalValue / finalDivisor);
                    const displayText = `${originalValue} → ${quotient}`;
                    
                    const calculationSpan = document.createElement('span');
                    calculationSpan.className = 'd-block small';
                    calculationSpan.textContent = `ceil(${originalValue}/${finalDivisor})=${quotient}`;
                    
                    valueDiv.innerHTML = originalValue;
                    valueDiv.appendChild(calculationSpan);
                }, index * 200);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterDivisor();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterDivisor);
            
            _oplog.success(`Smallest divisor found: ${finalDivisor} (sum = ${finalSum} ≤ ${threshold})`);
            
            return finalDivisor;
        }
        
        const mid = Math.floor((l + r) / 2);
        
        explanation.innerHTML = `Step ${stepCount}: Binary search - Testing divisor = ${mid} (range: ${l} to ${r})`;
        
        // Update binary search visualization
        updateBinarySearchVisualization(l, mid, r);
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${stepCount}:</strong> Testing divisor = ${mid} (left=${l}, right=${r})
            </div>
        `;
        
        // Show calculation for current divisor
        divisorCalc.style.display = 'block';
        currentCalcSteps.innerHTML = '';
        
        currentDivisorValue.textContent = mid;
        currentSumValue.textContent = 'Calculating...';
        
        // Calculate division sum with animation
        let currentSum = 0;
        let calculationSteps = [];
        
        function calculateStepByStep(index) {
            if (index >= arr.length) {
                // Calculation complete
                const sumResult = calculateDivisionSum(mid);
                currentSum = sumResult.sum;
                
                currentSumValue.textContent = `${currentSum} ${currentSum > threshold ? '>' : '≤'} ${threshold}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step ${currentSum > threshold ? 'active' : ''}">
                        <strong>Calculation:</strong> Sum = ${currentSum} ${currentSum > threshold ? '>' : '≤'} ${threshold}
                    </div>
                `;
                
                // Determine next binary search step
                if (currentSum > threshold) {
                    explanation.innerHTML = `Step ${stepCount}: Sum (${currentSum}) > threshold (${threshold}) - Need larger divisor`;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Decision:</strong> Sum > threshold → increase left to ${mid + 1}
                        </div>
                    `;
                    
                    // Highlight all elements as "too large"
                    const elements = arrayContainer.querySelectorAll('.array-element');
                    elements.forEach(el => {
                        el.querySelector('.element-value').classList.add('divisor-too-large');
                    });
                    
                    setTimeout(() => {
                        elements.forEach(el => {
                            el.querySelector('.element-value').classList.remove('divisor-too-large');
                        });
                        performBinarySearchStep(mid + 1, r);
                    }, 2000);
                    
                } else {
                    explanation.innerHTML = `Step ${stepCount}: Sum (${currentSum}) ≤ threshold (${threshold}) - Try smaller divisor`;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Decision:</strong> Sum ≤ threshold → decrease right to ${mid}
                        </div>
                    `;
                    
                    // Highlight all elements as "good/too small"
                    const elements = arrayContainer.querySelectorAll('.array-element');
                    elements.forEach(el => {
                        el.querySelector('.element-value').classList.add('divisor-too-small');
                    });
                    
                    setTimeout(() => {
                        elements.forEach(el => {
                            el.querySelector('.element-value').classList.remove('divisor-too-small');
                        });
                        performBinarySearchStep(l, mid);
                    }, 2000);
                }
                
                return;
            }
            
            // Show calculation for current element
            const element = arr[index];
            const quotient = Math.ceil(element / mid);
            currentSum += quotient;
            
            const stepDiv = document.createElement('div');
            stepDiv.className = 'divisor-calculation-step active';
            stepDiv.textContent = `ceil(${element} / ${mid}) = ${quotient}`;
            currentCalcSteps.appendChild(stepDiv);
            
            // Highlight current element being calculated
            const elements = arrayContainer.querySelectorAll('.array-element');
            const currentElement = elements[index].querySelector('.element-value');
            currentElement.classList.add('divisor-calculated');
            
            // Update display temporarily to show calculation
            const originalText = currentElement.textContent;
            currentElement.innerHTML = `${element}<br><small>÷${mid}=${quotient}</small>`;
            
            setTimeout(() => {
                currentElement.classList.remove('divisor-calculated');
                currentElement.innerHTML = originalText;
                
                // Move to next element
                calculateStepByStep(index + 1);
            }, 800);
        }
        
        // Start step-by-step calculation
        setTimeout(() => calculateStepByStep(0), 1000);
    }
    
    // Initialize
    stepsContainer.innerHTML = `
        <div class="algorithm-step active">
            <strong>Initialization:</strong> Array = [${arr.join(', ')}], Threshold = ${threshold}
        </div>
        <div class="algorithm-step">
            <strong>Search Range:</strong> Left = 1, Right = ${right} (max array value)
        </div>
    `;
    
    // Start binary search
    performBinarySearchStep(left, right);
}
// NEW: Return to Original after Smallest Divisor Operation
function returnToOriginalAfterDivisor() {
    // Reset to original array
    myArray = [...originalArrayForSmallestDivisor];
    originalArrayForSmallestDivisor = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isSmallestDivisorRunning = false;
    
    // Clear input
    thresholdValue.value = '';
    
    _oplog.info('Smallest divisor operation completed - returned to original array');
    _notify.success('Returned to original array after smallest divisor operation');
}
// NEW: H-Index Handler
function handleHIndex() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Check if array contains valid numbers (citation counts)
    let allValidNumbers = true;
    let hasNegative = false;
    
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (isNaN(num)) {
            allValidNumbers = false;
            break;
        }
        if (num < 0) {
            hasNegative = true;
        }
    }
    
    if (!allValidNumbers) {
        _notify.danger('H-Index requires all array elements to be valid numbers (citation counts)');
        return;
    }
    
    if (hasNegative) {
        _notify.warning('Citation counts should be non-negative. Negative values will be treated as 0.');
    }
    
    if (isHIndexRunning) {
        _notify.warning('H-Index calculation is already in progress');
        return;
    }
    
    isHIndexRunning = true;
    hIndexBtn.disabled = true;
    
    // Store original array
    originalArrayForHIndex = [...myArray];
    
    // Show H-Index visualization
    showHIndexVisualization();
}
// NEW: Show H-Index Visualization
function showHIndexVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <div class="h-index-header">
            <h5 class="text-center mb-2">H-Index Calculator - Research Impact Analysis</h5>
            <p class="mb-0">Measures research impact based on citation counts</p>
        </div>
        
        <div class="array-group">
            <div class="array-label">Original Citations Array</div>
            <div class="original-array-container" id="originalHIndexArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-sort-amount-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Sorted Citations (Descending)</div>
            <div class="transformed-array-container" id="sortedHIndexArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>H-Index Calculation:</strong> A researcher has index h if h of their papers have at least h citations each</p>
            <p class="mb-0" id="hIndexExplanation">Starting H-Index calculation...</p>
        </div>
        
        <div class="h-index-results mt-3">
            <h6 class="text-center">H-Index Calculation Steps</h6>
            <div id="hIndexSteps" class="mt-2"></div>
        </div>
        
        <div class="h-index-table-container" id="hIndexTableContainer" style="display: none;">
            <table class="h-index-table">
                <thead>
                    <tr>
                        <th>Paper #</th>
                        <th>Citations</th>
                        <th>Paper # ≤ Citations?</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody id="hIndexTableBody">
                </tbody>
            </table>
        </div>
        
        <div class="h-index-summary" id="hIndexSummary" style="display: none;">
            <h6 class="text-center mb-3">Research Impact Summary</h6>
            <div id="hIndexResults"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterHIndex" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForHIndex, 'originalHIndexArray');
    renderArrayInContainer([...originalArrayForHIndex], 'sortedHIndexArray');
    
    performHIndexCalculation();
}
// NEW: Perform H-Index Calculation with Animation
function performHIndexCalculation() {
    const originalContainer = document.getElementById('originalHIndexArray');
    const sortedContainer = document.getElementById('sortedHIndexArray');
    const explanation = document.getElementById('hIndexExplanation');
    const stepsContainer = document.getElementById('hIndexSteps');
    const tableContainer = document.getElementById('hIndexTableContainer');
    const tableBody = document.getElementById('hIndexTableBody');
    const resultsContainer = document.getElementById('hIndexResults');
    const summaryContainer = document.getElementById('hIndexSummary');
    const continueButton = document.getElementById('continueAfterHIndex');
    
    // Convert to numbers
    const citations = originalArrayForHIndex.map(val => {
        const num = parseFloat(val);
        return num < 0 ? 0 : num; // Treat negative as 0
    });
    
    const sortedCitations = [...citations].sort((a, b) => b - a); // Descending order
    let hIndex = 0;
    let currentStep = 0;
    
    function performHIndexStep() {
        switch (currentStep) {
            case 0:
                // Step 1: Show original array
                explanation.innerHTML = 'Step 1: Original citation counts';
                stepsContainer.innerHTML = `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Original citation counts: [${citations.join(', ')}]
                    </div>
                `;
                
                // Highlight all original elements
                const originalElements = originalContainer.querySelectorAll('.array-element');
                originalElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.querySelector('.element-value').classList.add('h-index-paper');
                    }, index * 200);
                });
                break;
                
            case 1:
                // Step 2: Sort in descending order
                explanation.innerHTML = 'Step 2: Sort citations in descending order';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Sorting citations: ${citations.join(', ')} → ${sortedCitations.join(', ')}
                    </div>
                `;
                
                // Update sorted array display
                renderArrayInContainer(sortedCitations, 'sortedHIndexArray');
                
                // Highlight sorted elements
                setTimeout(() => {
                    const sortedElements = sortedContainer.querySelectorAll('.array-element');
                    sortedElements.forEach((el, index) => {
                        setTimeout(() => {
                            el.querySelector('.element-value').classList.add('h-index-paper');
                        }, index * 200);
                    });
                }, 500);
                break;
                
            case 2:
                // Step 3: Show table and start comparison
                explanation.innerHTML = 'Step 3: Compare paper number vs citation count';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3:</strong> For H-Index, we need h papers with at least h citations each
                    </div>
                `;
                
                tableContainer.style.display = 'block';
                break;
                
            default:
                const paperIndex = currentStep - 3;
                
                if (paperIndex < sortedCitations.length) {
                    const paperNum = paperIndex + 1;
                    const citation = sortedCitations[paperIndex];
                    const conditionMet = paperNum <= citation;
                    
                    explanation.innerHTML = `Checking Paper ${paperNum}: ${citation} citations`;
                    
                    // Highlight current paper in sorted array
                    const sortedElements = sortedContainer.querySelectorAll('.array-element');
                    const currentElement = sortedElements[paperIndex].querySelector('.element-value');
                    currentElement.classList.add('h-index-current');
                    
                    // Add row to table
                    const rowClass = conditionMet ? 'h-index-match' : 'h-index-nomatch';
                    const statusIcon = conditionMet ? '✓ YES' : '✗ NO';
                    const statusText = conditionMet ? 'Qualifies for H-Index' : 'Does not qualify';
                    
                    tableBody.innerHTML += `
                        <tr class="${rowClass}">
                            <td>${paperNum}</td>
                            <td>${citation}</td>
                            <td>${statusIcon}</td>
                            <td>${statusText}</td>
                        </tr>
                    `;
                    
                    setTimeout(() => {
                        // Update element appearance based on condition
                        if (conditionMet) {
                            currentElement.classList.remove('h-index-current');
                            currentElement.classList.add('h-index-qualified');
                            hIndex = paperNum;
                            
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step active">
                                    <strong>Paper ${paperNum}:</strong> ${citation} citations ≥ ${paperNum} → H-Index = ${hIndex}
                                </div>
                            `;
                        } else {
                            currentElement.classList.remove('h-index-current');
                            currentElement.classList.add('h-index-disqualified');
                            
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step">
                                    <strong>Paper ${paperNum}:</strong> ${citation} citations < ${paperNum} → Stop condition met
                                </div>
                            `;
                            
                            // Show final result
                            setTimeout(() => {
                                showHIndexFinalResult();
                            }, 1500);
                            return;
                        }
                        
                        // Move to next paper
                        currentStep++;
                        setTimeout(performHIndexStep, 1500);
                    }, 1500);
                    
                    return;
                } else {
                    // All papers qualified
                    showHIndexFinalResult();
                    return;
                }
        }
        
        currentStep++;
        setTimeout(performHIndexStep, 2000);
    }
    
    function showHIndexFinalResult() {
        explanation.innerHTML = `<strong>H-Index Calculation Complete!</strong>`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final H-Index:</strong> ${hIndex}
            </div>
        `;
        
        // Show summary
        summaryContainer.style.display = 'block';
        
        // Count papers by citation ranges
        const paperCounts = {
            high: sortedCitations.filter(c => c >= 10).length,
            medium: sortedCitations.filter(c => c >= 5 && c < 10).length,
            low: sortedCitations.filter(c => c >= 1 && c < 5).length,
            zero: sortedCitations.filter(c => c === 0).length
        };
        
        // Generate detailed summary
        let summaryHTML = `
            <p>You have published <strong>${sortedCitations.length}</strong> research papers with the following citation counts:</p>
            <ul class="mb-3">
        `;
        
        if (paperCounts.high > 0) {
            summaryHTML += `<li>${paperCounts.high} paper${paperCounts.high > 1 ? 's' : ''} with 10+ citations</li>`;
        }
        if (paperCounts.medium > 0) {
            summaryHTML += `<li>${paperCounts.medium} paper${paperCounts.medium > 1 ? 's' : ''} with 5-9 citations</li>`;
        }
        if (paperCounts.low > 0) {
            summaryHTML += `<li>${paperCounts.low} paper${paperCounts.low > 1 ? 's' : ''} with 1-4 citations</li>`;
        }
        if (paperCounts.zero > 0) {
            summaryHTML += `<li>${paperCounts.zero} paper${paperCounts.zero > 1 ? 's' : ''} with 0 citations</li>`;
        }
        
        summaryHTML += `
            </ul>
            <div class="alert alert-success mb-3">
                <h5 class="mb-2">🎯 <strong>Your H-Index is ${hIndex}</strong></h5>
                <p class="mb-0">This means you have ${hIndex} papers that have received at least ${hIndex} citations each.</p>
            </div>
            
            <div class="alert alert-info mb-3">
                <h6 class="mb-2">📈 <strong>What this means for you:</strong></h6>
                <ul class="mb-0">
                    <li>${hIndex >= 5 ? 'Excellent!' : hIndex >= 3 ? 'Good!' : 'Developing!'} research impact measurement</li>
                    <li>Your work is getting ${hIndex >= 3 ? 'consistent' : 'some'} attention in your field</li>
                    <li>${hIndex >= 5 ? 'Strong foundation for academic promotions and grant applications' : 'Good foundation for building your research portfolio'}</li>
                </ul>
            </div>
            
            <div class="text-center">
                <small class="text-muted">Note: H-Index of ${hIndex} is ${hIndex >= 5 ? 'excellent' : hIndex >= 3 ? 'good' : 'a starting point'} for ${sortedCitations.length === 1 ? 'a single paper' : sortedCitations.length + ' papers'}</small>
            </div>
        `;
        
        resultsContainer.innerHTML = summaryHTML;
        
        continueButton.style.display = 'block';
        
        // Auto-return after 20 seconds
        setTimeout(() => {
            returnToOriginalAfterHIndex();
        }, 20000);
        
        continueButton.addEventListener('click', returnToOriginalAfterHIndex);
    }
    
    // Start the H-Index calculation
    performHIndexStep();
}
// NEW: Return to Original after H-Index
function returnToOriginalAfterHIndex() {
    // Reset to original array
    myArray = [...originalArrayForHIndex];
    originalArrayForHIndex = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isHIndexRunning = false;
    hIndexBtn.disabled = false;
    
    _oplog.info('H-Index calculation completed - returned to original array');
    _notify.success('Returned to original array after H-Index calculation');
}
// NEW: Capacity To Ship Packages Handler
function handleCapacityToShip() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isCapacityCalculationRunning) {
        _notify.warning('A capacity calculation is already in progress');
        return;
    }
    
    // Show input for days
    capacityInputGroup.style.display = 'block';
    capacityDaysInput.focus();
    
    _oplog.info('Started capacity to ship packages calculation');
}

// NEW: Confirm Capacity Calculation Handler
function handleConfirmCapacity() {
    const days = parseInt(capacityDaysInput.value);
    
    if (isNaN(days) || days < 1) {
        _notify.danger('Please enter a valid number of days (minimum 1)');
        capacityDaysInput.focus();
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
        _notify.danger('Capacity calculation requires all array elements to be numbers');
        capacityDaysInput.focus();
        return;
    }
    
    if (days > myArray.length) {
        _notify.warning(`Days (${days}) cannot exceed number of packages (${myArray.length})`);
        capacityDaysInput.focus();
        return;
    }
    
    capacityDays = days;
    
    // Store original array
    originalArrayForCapacity = [...myArray];
    
    // Hide input group
    capacityInputGroup.style.display = 'none';
    capacityDaysInput.value = '';
    
    // Start capacity calculation visualization
    showCapacityCalculationVisualization();
}

// NEW: Cancel Capacity Calculation Handler
function handleCancelCapacity() {
    capacityInputGroup.style.display = 'none';
    capacityDaysInput.value = '';
    
    _oplog.info('Cancelled capacity calculation');
    _notify.info('Capacity calculation cancelled');
}

// NEW: Show Capacity Calculation Visualization
function showCapacityCalculationVisualization() {
    isCapacityCalculationRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Capacity To Ship Packages (Days: ${capacityDays})</h5>
        
        <div class="array-group">
            <div class="array-label">Package Weights</div>
            <div class="original-array-container" id="capacityArray"></div>
        </div>
        
        <div class="binary-search-range mt-3" id="binarySearchRange">
            <p class="mb-2"><strong>Binary Search Range:</strong></p>
            <p class="mb-0">Left (min capacity) = max(weights), Right (max capacity) = sum(weights)</p>
            <p class="mb-0" id="rangeValue">Calculating...</p>
        </div>
        
        <div class="algorithm-explanation mt-3">
            <p class="mb-2"><strong>Algorithm:</strong> Binary search for minimum capacity to ship all packages within ${capacityDays} days</p>
            <p class="mb-0" id="capacityExplanation">Initializing capacity calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="capacityStepsContainer">
            <h6 class="text-center">Calculation Steps</h6>
            <div class="steps-container" id="capacitySteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Minimum Capacity Required</div>
            <div class="stats-value" id="minCapacityValue">Calculating...</div>
        </div>
        
        <div id="dailyDistribution" class="mt-3" style="display: none;">
            <h6 class="text-center">Optimal Daily Distribution</h6>
            <div id="distributionContainer"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterCapacity" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array (Auto in 20s)
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForCapacity, 'capacityArray');
    
    // Start capacity calculation animation
    performCapacityCalculationAnimation();
}

// NEW: Perform Capacity Calculation Animation
function performCapacityCalculationAnimation() {
    const arrayContainer = document.getElementById('capacityArray');
    const explanation = document.getElementById('capacityExplanation');
    const stepsContainer = document.getElementById('capacitySteps');
    const minCapacityValue = document.getElementById('minCapacityValue');
    const rangeValue = document.getElementById('rangeValue');
    const continueButton = document.getElementById('continueAfterCapacity');
    const dailyDistribution = document.getElementById('dailyDistribution');
    const distributionContainer = document.getElementById('distributionContainer');
    
    const weights = originalArrayForCapacity.map(val => parseFloat(val));
    const days = capacityDays;
    
    // Initialize binary search range
    const left = Math.max(...weights);
    const right = weights.reduce((sum, weight) => sum + weight, 0);
    
    let currentLeft = left;
    let currentRight = right;
    let step = 0;
    let mid = 0;
    let result = 0;
    
    // Function to check if we can ship with given capacity
    function canShip(capacity) {
        let currentLoad = 0;
        let daysNeeded = 1;
        
        for (let i = 0; i < weights.length; i++) {
            if (currentLoad + weights[i] > capacity) {
                // Start a new day
                daysNeeded++;
                currentLoad = weights[i];
                
                if (daysNeeded > days) {
                    return false;
                }
            } else {
                currentLoad += weights[i];
            }
        }
        
        return true;
    }
    
    function updateRangeDisplay() {
        rangeValue.innerHTML = `
            Left = ${currentLeft}, Right = ${currentRight}, Mid = ${mid}<br>
            Testing capacity ${mid}...
        `;
    }
    
    function performCalculationStep() {
        if (currentLeft >= currentRight) {
            // Binary search completed
            result = currentLeft;
            
            explanation.innerHTML = `<strong>Binary Search Completed!</strong> Minimum capacity found: ${result}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Minimum capacity = ${result} (binary search converged)
                </div>
            `;
            
            minCapacityValue.textContent = result;
            
            // Show optimal distribution
            showOptimalDistribution(result, weights, days);
            
            // Auto-return after 20 seconds
            const autoReturnTimer = setTimeout(() => {
                returnToOriginalAfterCapacity();
            }, 20000);
            
            continueButton.style.display = 'block';
            continueButton.addEventListener('click', () => {
                clearTimeout(autoReturnTimer);
                returnToOriginalAfterCapacity();
            });
            
            return;
        }
        
        step++;
        mid = Math.floor((currentLeft + currentRight) / 2);
        
        explanation.innerHTML = `Step ${step}: Testing capacity ${mid} (range [${currentLeft}, ${currentRight}])`;
        updateRangeDisplay();
        
        // Highlight all elements initially
        const elements = arrayContainer.querySelectorAll('.array-element');
        elements.forEach(el => {
            el.querySelector('.element-value').classList.remove('capacity-highlight', 'capacity-overload', 'capacity-fits');
        });
        
        // Test if we can ship with current capacity
        const canShipResult = canShip(mid);
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${canShipResult ? 'active' : ''}">
                <strong>Step ${step}:</strong> Testing capacity ${mid} - 
                ${canShipResult ? '✓ Can ship' : '✗ Cannot ship'}
            </div>
        `;
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Animate the shipping simulation
        simulateShippingWithCapacity(mid, weights, days, canShipResult, () => {
            if (canShipResult) {
                // Can ship with this capacity, try smaller capacity
                currentRight = mid;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Update:</strong> Capacity ${mid} works, trying smaller (right = ${mid})
                    </div>
                `;
            } else {
                // Cannot ship with this capacity, need larger capacity
                currentLeft = mid + 1;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Update:</strong> Capacity ${mid} fails, trying larger (left = ${mid + 1})
                    </div>
                `;
            }
            
            // Continue with next step
            setTimeout(performCalculationStep, 2000);
        });
    }
    
    // Start the calculation process
    updateRangeDisplay();
    setTimeout(performCalculationStep, 1000);
}

// NEW: Simulate Shipping with Given Capacity
function simulateShippingWithCapacity(capacity, weights, days, canShipResult, callback) {
    const arrayContainer = document.getElementById('capacityArray');
    const explanation = document.getElementById('capacityExplanation');
    const elements = arrayContainer.querySelectorAll('.array-element');
    
    let currentDay = 1;
    let currentLoad = 0;
    let dayStartIndex = 0;
    let animationStep = 0;
    
    function simulateStep(i) {
        if (i >= weights.length) {
            // Simulation completed
            if (currentDay <= days) {
                // Highlight the last day's packages
                for (let j = dayStartIndex; j < weights.length; j++) {
                    elements[j].querySelector('.element-value').classList.add('capacity-fits');
                }
            }
            
            setTimeout(() => {
                // Reset all highlights
                elements.forEach(el => {
                    el.querySelector('.element-value').classList.remove('capacity-highlight', 'capacity-overload', 'capacity-fits', 'capacity-current-day');
                });
                callback();
            }, 1500);
            return;
        }
        
        const weight = weights[i];
        
        if (currentLoad + weight > capacity) {
            // Start a new day
            explanation.innerHTML = `Capacity ${capacity}: Day ${currentDay} complete (${currentLoad} weight), starting Day ${currentDay + 1}`;
            
            // Highlight previous day's packages
            for (let j = dayStartIndex; j < i; j++) {
                elements[j].querySelector('.element-value').classList.add(canShipResult ? 'capacity-fits' : 'capacity-overload');
            }
            
            currentDay++;
            
            if (currentDay > days) {
                // Exceeded allowed days
                explanation.innerHTML = `✗ Capacity ${capacity}: Exceeded ${days} days at package ${i}`;
                elements[i].querySelector('.element-value').classList.add('capacity-overload');
                
                setTimeout(() => {
                    callback();
                }, 1500);
                return;
            }
            
            currentLoad = weight;
            dayStartIndex = i;
            
            // Highlight current day start
            elements[i].querySelector('.element-value').classList.add('capacity-current-day');
            
        } else {
            // Add to current day
            currentLoad += weight;
            explanation.innerHTML = `Capacity ${capacity}: Day ${currentDay}, Current load: ${currentLoad}`;
            
            // Highlight current package
            elements[i].querySelector('.element-value').classList.add('capacity-highlight');
            
            // Remove highlight after delay
            setTimeout(() => {
                elements[i].querySelector('.element-value').classList.remove('capacity-highlight');
            }, 500);
        }
        
        // Continue to next package
        setTimeout(() => {
            simulateStep(i + 1);
        }, 800);
    }
    
    // Start simulation
    explanation.innerHTML = `Capacity ${capacity}: Starting Day 1`;
    elements[0].querySelector('.element-value').classList.add('capacity-current-day');
    simulateStep(0);
}

// NEW: Show Optimal Distribution
function showOptimalDistribution(capacity, weights, days) {
    const dailyDistribution = document.getElementById('dailyDistribution');
    const distributionContainer = document.getElementById('distributionContainer');
    
    dailyDistribution.style.display = 'block';
    
    let currentDay = 1;
    let currentLoad = 0;
    let dayPackages = [];
    let allDays = [];
    
    for (let i = 0; i < weights.length; i++) {
        if (currentLoad + weights[i] > capacity) {
            // Start a new day
            allDays.push({
                day: currentDay,
                load: currentLoad,
                packages: [...dayPackages]
            });
            
            currentDay++;
            currentLoad = weights[i];
            dayPackages = [weights[i]];
        } else {
            currentLoad += weights[i];
            dayPackages.push(weights[i]);
        }
    }
    
    // Add the last day
    allDays.push({
        day: currentDay,
        load: currentLoad,
        packages: [...dayPackages]
    });
    
    // Create distribution visualization
    let html = '';
    allDays.forEach(dayInfo => {
        html += `
            <div class="day-container">
                <div class="day-label">Day ${dayInfo.day}: Total = ${dayInfo.load}</div>
                <div class="original-array-container">
                    ${dayInfo.packages.map(weight => `
                        <div class="array-element">
                            <div class="element-value capacity-fits">${weight}</div>
                            <div class="element-index">Weight</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    distributionContainer.innerHTML = html;
    
    // Also update explanation
    const explanation = document.getElementById('capacityExplanation');
    explanation.innerHTML += `<br><strong>Distribution:</strong> ${allDays.length} days used (Target: ${days})`;
}

// NEW: Return to Original after Capacity Calculation
function returnToOriginalAfterCapacity() {
    // Reset to original array
    myArray = [...originalArrayForCapacity];
    originalArrayForCapacity = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isCapacityCalculationRunning = false;
    
    _oplog.info('Capacity calculation completed - returned to original array');
    _notify.success('Returned to original array after capacity calculation');
}
// NEW: Koko Eating Bananas Handler
function handleKokoBananas() {
    const hours = parseInt(kokoHoursInput.value);
    
    if (isNaN(hours) || hours < 1) {
        _notify.danger('Please enter a valid number of hours (minimum 1)');
        kokoHoursInput.focus();
        return;
    }
    
    kokoHours = hours;
    
    // Show pile input group
    kokoInputGroup.style.display = 'block';
    kokoPileCountInput.focus();
    
    _oplog.info(`Started Koko Eating Bananas algorithm with h=${hours} hours`);
}

// NEW: Confirm Koko Piles Handler
function handleConfirmKokoPiles() {
    const pileCount = parseInt(kokoPileCountInput.value);
    
    if (isNaN(pileCount) || pileCount < 1 || pileCount > 10) {
        _notify.danger('Please enter a valid number of piles between 1 and 10');
        kokoPileCountInput.focus();
        return;
    }
    
    // Create input fields for piles
    kokoPileInputs.innerHTML = '<label class="form-label">Enter banana counts for each pile:</label>';
    kokoPiles = [];
    
    for (let i = 0; i < pileCount; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Pile ${i + 1}</span>
            <input type="number" class="form-control koko-pile-input" 
                   placeholder="Bananas in pile" min="1" value="${Math.floor(Math.random() * 20) + 1}" data-index="${i}">
        `;
        kokoPileInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for pile inputs
    const pileInputs = kokoPileInputs.querySelectorAll('.koko-pile-input');
    pileInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('koko-pile-input')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Show start button
    startKokoAlgorithmBtn.style.display = 'block';
    
    _notify.success(`Set ${pileCount} banana piles. Please enter the banana counts.`);
    _oplog.info(`Created ${pileCount} banana piles`);
}

// NEW: Start Koko Algorithm Handler
function handleStartKokoAlgorithm() {
    // Collect pile values
    const pileInputs = kokoPileInputs.querySelectorAll('.koko-pile-input');
    kokoPiles = [];
    
    for (let i = 0; i < pileInputs.length; i++) {
        const value = parseInt(pileInputs[i].value);
        if (isNaN(value) || value < 1) {
            _notify.danger(`Please enter a valid banana count for pile ${i + 1} (minimum 1)`);
            pileInputs[i].focus();
            return;
        }
        kokoPiles.push(value);
    }
    
    if (kokoPiles.length === 0) {
        _notify.warning('Please set up banana piles first');
        return;
    }
    
    // Store original array
    originalArrayForKoko = [...myArray];
    
    // Hide input group
    kokoInputGroup.style.display = 'none';
    
    // Start Koko's algorithm visualization
    showKokoAlgorithmVisualization();
}

// NEW: Cancel Koko Handler
function handleCancelKoko() {
    kokoInputGroup.style.display = 'none';
    kokoHoursInput.value = '';
    kokoPileCountInput.value = '';
    kokoPileInputs.innerHTML = '';
    startKokoAlgorithmBtn.style.display = 'none';
    
    kokoPiles = [];
    kokoHours = 0;
    
    _oplog.info('Cancelled Koko Eating Bananas operation');
    _notify.info('Koko operation cancelled');
}
// NEW: Show Koko Algorithm Visualization
function showKokoAlgorithmVisualization() {
    isKokoAlgorithmRunning = true;
    
    // Update array with banana piles for visualization
    myArray = kokoPiles.map(pile => pile.toString());
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Koko Eating Bananas Algorithm</h5>
        
        <div class="koko-speed-display">
            <p class="mb-2">Find minimum eating speed (k) to finish all bananas in ${kokoHours} hours</p>
            <div class="speed-value" id="currentSpeed">k = 0</div>
            <p class="mb-0">Piles: [${kokoPiles.join(', ')}] | Hours available: ${kokoHours}</p>
        </div>
        
        <div class="array-group">
            <div class="array-label">Banana Piles</div>
            <div class="original-array-container" id="kokoPilesArray"></div>
        </div>
        
        <div class="koko-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Binary search for minimum eating speed k</p>
            <p class="mb-0" id="kokoExplanation">Initializing algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="kokoStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="kokoSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Bananas</div>
            <div class="stats-value" id="totalBananas">${kokoPiles.reduce((a, b) => a + b, 0)}</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Maximum Pile</div>
            <div class="stats-value" id="maxPile">${Math.max(...kokoPiles)}</div>
        </div>
        
        <div class="stats-card mt-2" id="optimalSpeedContainer" style="display: none;">
            <div>Optimal Speed Found</div>
            <div class="stats-value" id="optimalSpeedValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterKoko" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(myArray, 'kokoPilesArray');
    
    // Initialize all piles with koko-pile class
    setTimeout(() => {
        const pilesContainer = document.getElementById('kokoPilesArray');
        const pileElements = pilesContainer.querySelectorAll('.array-element');
        pileElements.forEach(el => {
            el.querySelector('.element-value').classList.add('koko-pile');
        });
    }, 100);
    
    // Start Koko's algorithm animation
    performKokoAlgorithmAnimation();
}

// NEW: Perform Koko's Algorithm Animation
function performKokoAlgorithmAnimation() {
    const pilesContainer = document.getElementById('kokoPilesArray');
    const explanation = document.getElementById('kokoExplanation');
    const stepsContainer = document.getElementById('kokoSteps');
    const currentSpeedDisplay = document.getElementById('currentSpeed');
    const optimalSpeedContainer = document.getElementById('optimalSpeedContainer');
    const optimalSpeedValue = document.getElementById('optimalSpeedValue');
    const continueButton = document.getElementById('continueAfterKoko');
    
    const piles = kokoPiles;
    const h = kokoHours;
    let left = 1;
    let right = Math.max(...piles);
    let step = 0;
    let optimalSpeed = 0;
    
    function canFinish(speed) {
        let hoursNeeded = 0;
        for (let pile of piles) {
            hoursNeeded += Math.ceil(pile / speed);
            if (hoursNeeded > h) {
                return false;
            }
        }
        return true;
    }
    
    function performBinarySearchStep() {
              if (left >= right) {
            // Algorithm completed
            optimalSpeed = left;
            
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Optimal eating speed found!`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step + 1}:</strong> Binary search complete! left = right = ${optimalSpeed}
                </div>
                <div class="algorithm-step active">
                    <strong>Final Result:</strong> Minimum eating speed k = ${optimalSpeed} bananas/hour
                </div>
            `;
            
            currentSpeedDisplay.textContent = `k = ${optimalSpeed}`;
            currentSpeedDisplay.style.color = 'var(--primary-color)';
            
            optimalSpeedContainer.style.display = 'block';
            optimalSpeedValue.textContent = optimalSpeed;
            
            // Show the explanation message with the exact format requested
            stepsContainer.innerHTML += `
                <div class="koko-explanation mt-3">
                    <p class="mb-1"><strong>Final Message:</strong></p>
                    <p class="mb-0" style="font-size: 1.1rem; font-weight: bold; color: var(--primary-color);">
                        Algorithm completed optimal speed is ${optimalSpeed} bananas per hour speed
                    </p>
                </div>
            `;
            
            // Highlight the optimal speed in the array
            const pileElements = pilesContainer.querySelectorAll('.array-element');
            pileElements.forEach((el, index) => {
                const valueDiv = el.querySelector('.element-value');
                valueDiv.classList.remove('koko-current-speed', 'koko-valid-speed', 'koko-invalid-speed');
                
                if (piles[index] <= optimalSpeed) {
                    setTimeout(() => {
                        valueDiv.classList.add('koko-optimal-speed');
                    }, index * 200);
                } else {
                    setTimeout(() => {
                        valueDiv.classList.add('koko-valid-speed');
                    }, index * 200);
                }
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 20 seconds
            setTimeout(() => {
                returnToOriginalAfterKoko();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterKoko);
            
            return;
        }
        
        step++;
        const mid = Math.floor(left + (right - left) / 2);
        
        explanation.innerHTML = `Step ${step}: Testing speed k = ${mid} (search range: [${left}, ${right}])`;
        currentSpeedDisplay.textContent = `k = ${mid}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Testing speed k = ${mid}
            </div>
        `;
        
        // Highlight current speed being tested
        const pileElements = pilesContainer.querySelectorAll('.array-element');
        pileElements.forEach(el => {
            el.querySelector('.element-value').classList.add('koko-current-speed');
        });
        
        setTimeout(() => {
            // Remove current speed highlight
            pileElements.forEach(el => {
                el.querySelector('.element-value').classList.remove('koko-current-speed');
            });
            
            // Test if Koko can finish with this speed
            explanation.innerHTML = `Step ${step}: Calculating hours needed for k = ${mid}...`;
            
            let hoursNeeded = 0;
            let hourCalculations = [];
            
            for (let i = 0; i < piles.length; i++) {
                const pile = piles[i];
                const hoursForPile = Math.ceil(pile / mid);
                hoursNeeded += hoursForPile;
                hourCalculations.push(`Pile ${i+1}: ⌈${pile}/${mid}⌉ = ${hoursForPile} hours`);
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Calculation:</strong> ${hourCalculations.join(' | ')}
                </div>
                <div class="algorithm-step ${hoursNeeded <= h ? 'active' : ''}">
                    <strong>Total hours:</strong> ${hoursNeeded} ${hoursNeeded <= h ? '≤' : '>'} ${h} (h)
                </div>
            `;
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            if (hoursNeeded <= h) {
                // Speed is valid (can finish in time)
                explanation.innerHTML = `Step ${step}: Speed ${mid} is VALID (${hoursNeeded} hours ≤ ${h} hours)`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Decision:</strong> Speed ${mid} is VALID → Try smaller speed (right = ${mid})
                    </div>
                `;
                
                // Highlight as valid
                pileElements.forEach(el => {
                    el.querySelector('.element-value').classList.add('koko-valid-speed');
                });
                
                right = mid;
            } else {
                // Speed is invalid (cannot finish in time)
                explanation.innerHTML = `Step ${step}: Speed ${mid} is INVALID (${hoursNeeded} hours > ${h} hours)`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Decision:</strong> Speed ${mid} is INVALID → Need larger speed (left = ${mid + 1})
                    </div>
                `;
                
                // Highlight as invalid
                pileElements.forEach(el => {
                    el.querySelector('.element-value').classList.add('koko-invalid-speed');
                });
                
                left = mid + 1;
            }
            
            setTimeout(() => {
                // Remove validation highlights
                pileElements.forEach(el => {
                    el.querySelector('.element-value').classList.remove('koko-valid-speed', 'koko-invalid-speed');
                });
                
                // Continue with next step
                performBinarySearchStep();
            }, 2000);
        }, 1500);
    }
    
    // Start binary search
    performBinarySearchStep();
}

// NEW: Return to Original after Koko's Algorithm
function returnToOriginalAfterKoko() {
    // Reset to original array
    myArray = [...originalArrayForKoko];
    originalArrayForKoko = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isKokoAlgorithmRunning = false;
    
    // Clear all Koko-related data
    kokoPiles = [];
    kokoHours = 0;
    
    // Reset input groups
    kokoInputGroup.style.display = 'none';
    kokoHoursInput.value = '';
    kokoPileCountInput.value = '';
    kokoPileInputs.innerHTML = '';
    startKokoAlgorithmBtn.style.display = 'none';
    
    _oplog.info('Koko Eating Bananas algorithm completed - returned to original array');
    _notify.success('Returned to original array after Koko\'s algorithm');
}
// NEW: First Bad Version Handler
function handleFirstBadVersion() {
    const n = parseInt(versionCount.value);
    
    if (isNaN(n) || n < 1 || n > 100) {
        _notify.danger('Please enter a valid number between 1 and 100');
        versionCount.focus();
        return;
    }
    
    if (isBadVersionRunning) {
        _notify.warning('First Bad Version algorithm is already running');
        return;
    }
    
    isBadVersionRunning = true;
    
    // Store original array
    originalArrayForBadVersion = [...myArray];
    
    // Generate array of versions
    generateBadVersionArray(n);
}

// NEW: Generate Bad Version Array
function generateBadVersionArray(n) {
    // Randomly select the first bad version (between 1 and n)
    const firstBad = Math.floor(Math.random() * n) + 1;
    firstBadVersionIndex = firstBad - 1; // Convert to 0-based index
    
    // Create array: G for good (false), B for bad (true)
    badVersionArray = [];
    for (let i = 0; i < n; i++) {
        if (i < firstBadVersionIndex) {
            badVersionArray.push('G'); // Good version
        } else {
            badVersionArray.push('B'); // Bad version
        }
    }
    
    // Temporarily replace myArray with the version array
    const tempArray = [...myArray];
    myArray = [...badVersionArray];
    
    // Show visualization
    showBadVersionVisualization(n, firstBad);
    
    // Store the real first bad index for later use
    window.badVersionFirstBad = firstBadVersionIndex;
    
    // Show information about the generated array
    _oplog.info(`Generated version array with ${n} versions. First bad version is at position ${firstBad} (index ${firstBadVersionIndex})`);
}

// NEW: Show Bad Version Visualization
function showBadVersionVisualization(n, firstBad) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">First Bad Version Algorithm (n = ${n})</h5>
        
        <div class="array-group">
            <div class="array-label">Versions Array [G=Good, B=Bad]</div>
            <div class="original-array-container" id="versionArrayDisplay"></div>
        </div>
        
        <div class="version-explanation">
            <p class="mb-2"><strong>Problem:</strong> Find first bad version in array where all versions after a bad version are also bad</p>
            <p class="mb-0" id="versionExplanation">Initializing first bad version search...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="versionStepsContainer">
            <h6 class="text-center">Binary Search Steps (First Bad Version)</h6>
            <div class="steps-container" id="versionSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>First Bad Version Found</div>
            <div class="stats-value" id="firstBadVersionValue">Not found yet</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Total API Calls (isBadVersion())</div>
            <div class="stats-value" id="apiCallsCount">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterBadVersion" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Render the version array with special styling
    renderVersionArray();
    
    // Start the algorithm animation
    performFirstBadVersionAlgorithm();
}

// NEW: Render Version Array with special styling
function renderVersionArray() {
    const container = document.getElementById('versionArrayDisplay');
    container.innerHTML = '';
    
    badVersionArray.forEach((value, index) => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'array-element';
        
        const valueDiv = document.createElement('div');
        valueDiv.className = `element-value element-version ${value === 'G' ? 'good-version' : 'bad-version'}`;
        valueDiv.textContent = value;
        
        const indexDiv = document.createElement('div');
        indexDiv.className = 'element-index';
        indexDiv.textContent = `${index + 1}`; // Show 1-based index for versions
        
        elementDiv.appendChild(valueDiv);
        elementDiv.appendChild(indexDiv);
        container.appendChild(elementDiv);
    });
}

// NEW: Perform First Bad Version Algorithm (Binary Search variation)
function performFirstBadVersionAlgorithm() {
    const container = document.getElementById('versionArrayDisplay');
    const explanation = document.getElementById('versionExplanation');
    const stepsContainer = document.getElementById('versionSteps');
    const firstBadVersionValue = document.getElementById('firstBadVersionValue');
    const apiCallsCount = document.getElementById('apiCallsCount');
    const continueButton = document.getElementById('continueAfterBadVersion');
    
    let left = 0;
    let right = badVersionArray.length - 1;
    let firstBad = -1;
    let apiCalls = 0;
    let step = 0;
    
    function isBadVersion(index) {
        apiCalls++;
        apiCallsCount.textContent = apiCalls;
        return badVersionArray[index] === 'B';
    }
    
    function performAlgorithmStep() {
        if (left > right) {
            // Algorithm completed
            if (firstBad !== -1) {
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> First bad version found at position ${firstBad + 1}`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}:</strong> Algorithm completed! First bad version is version ${firstBad + 1}
                    </div>
                `;
                
                // Highlight the first bad version
                const versionElements = container.querySelectorAll('.array-element');
                const firstBadElement = versionElements[firstBad].querySelector('.element-version');
                firstBadElement.classList.remove('current-version');
                firstBadElement.classList.add('first-bad-found');
                
                firstBadVersionValue.textContent = `Version ${firstBad + 1}`;
                
            } else {
                explanation.innerHTML = `<strong>Algorithm Completed!</strong> No bad version found`;
                firstBadVersionValue.textContent = 'No bad version found';
            }
            
            continueButton.style.display = 'block';
            
            // Auto-return after 5 seconds
            setTimeout(() => {
                returnToOriginalAfterBadVersion();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterBadVersion);
            
            return;
        }
        
        step++;
        const mid = Math.floor((left + right) / 2);
        
        // Update explanation
        explanation.innerHTML = `Step ${step}: Checking version ${mid + 1} (left=${left + 1}, right=${right + 1}, mid=${mid + 1})`;
        
        // Highlight current mid element
        const versionElements = container.querySelectorAll('.array-element');
        const midElement = versionElements[mid].querySelector('.element-version');
        midElement.classList.add('current-version');
        
        // Highlight left and right ranges
        for (let i = left; i <= right; i++) {
            if (i !== mid) {
                const element = versionElements[i].querySelector('.element-version');
                if (i < mid) {
                    element.classList.add('left-search');
                } else {
                    element.classList.add('right-search');
                }
            }
        }
        
        setTimeout(() => {
            // Check if mid is bad version
            const isBad = isBadVersion(mid);
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${isBad ? 'active' : ''}">
                    <strong>Step ${step}:</strong> isBadVersion(${mid + 1}) = ${isBad ? 'true (BAD)' : 'false (GOOD)'}
                </div>
            `;
            
            // Scroll steps container
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Remove temporary highlights
            midElement.classList.remove('current-version');
            for (let i = left; i <= right; i++) {
                const element = versionElements[i].querySelector('.element-version');
                element.classList.remove('left-search', 'right-search');
            }
            
            if (isBad) {
                // If mid is bad, first bad is at mid or before mid
                firstBad = mid;
                right = mid - 1; // Search in left half
                
                // Highlight that we found a bad version
                midElement.classList.add('bad-version');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${step}.1:</strong> Found bad version at ${mid + 1}. Searching left half (${left + 1} to ${right + 1}) for earlier bad version
                    </div>
                `;
            } else {
                // If mid is good, first bad is after mid
                left = mid + 1; // Search in right half
                
                // Highlight that this is good
                midElement.classList.add('good-version');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}.1:</strong> Version ${mid + 1} is good. Searching right half (${left + 1} to ${right + 1})
                    </div>
                `;
            }
            
            // Continue to next step
            setTimeout(performAlgorithmStep, 1500);
        }, 1500);
    }
    
    // Start algorithm
    performAlgorithmStep();
}

// NEW: Return to Original after Bad Version Algorithm
function returnToOriginalAfterBadVersion() {
    // Restore original array
    myArray = [...originalArrayForBadVersion];
    originalArrayForBadVersion = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isBadVersionRunning = false;
    
    // Clear input
    versionCount.value = '';
    
    _oplog.info('First Bad Version algorithm completed - returned to original array');
    _notify.success('Returned to original array after First Bad Version algorithm');
}
// NEW: House Robber Handler
