// ============================================================
// MODULE: ADVANCED DP
// CoinChange, DecodeWays, PartitionEqualSubsetSum, TargetSum, WordBreak
// Lines in JS block: 84872–87477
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


// Each run gets a number; timers left over from an older run do nothing
let __ccGen = 0;
const __CC_CODE = [
    'def coinChange(coins, amount):',
    '    dp = [[inf] * (amount + 1) for _ in range(len(coins) + 1)]',
    '    for row in dp: row[0] = 0',
    '    for i, coin in enumerate(coins, 1):',
    '        for j in range(1, amount + 1):',
    '            if coin > j:',
    '                dp[i][j] = dp[i-1][j]',
    '            else:',
    '                dp[i][j] = min(dp[i-1][j], 1 + dp[i][j-coin])',
    '    return dp[-1][amount] if dp[-1][amount] < inf else -1'
];
function __ccLine(k) { document.querySelectorAll('.cc-code .ln').forEach((l, x) => l.classList.toggle('on', x === k)); }

function handleCoinChange() {
    // Asking again starts over with a fresh input
    if (isCoinChangeRunning) returnToOriginalAfterCoinChange();
    if (isCoinChangeRunning) {
        _notify.warning('Coin change operation is already in progress');
        return;
    }

    // Reset coin change data
    coinDenominations = [];
    coinAmount = 0;
    
    // Show input group
    coinChangeGroup.style.display = 'block';
    coinArraySize.focus();
    
    // Hide perform button initially
    performCoinChangeBtn.style.display = 'none';
    
    _oplog.info('Started coin change minimum coins operation');
}

// NEW: Confirm Coin Array Size Handler - Updated for larger sizes
function handleConfirmCoinArraySize() {
    const size = parseInt(coinArraySize.value);
    
    if (isNaN(size) || size < 1 || size > 100) {
        _notify.danger('Please enter a valid size between 1 and 100');
        coinArraySize.focus();
        return;
    }
    
    // Clear previous coin values
    coinValues.value = '';
    coinValues.placeholder = `Enter ${size} coin values separated by commas (e.g., 1,2,5,10)`;
    
    _notify.success(`Coin denominations size set to ${size}. Please enter ${size} coin values.`);
    coinValues.focus();
    
    _oplog.info(`Coin denominations size set to ${size}`);
}

// NEW: Confirm Coin Values Handler
function handleConfirmCoinValues() {
    const valuesInput = coinValues.value.trim();
    
    if (valuesInput === '') {
        _notify.danger('Please enter coin denominations');
        coinValues.focus();
        return;
    }
    
    // Parse coin values
    const values = valuesInput.split(',').map(val => val.trim()).filter(val => val !== '');
    
    if (values.length === 0) {
        _notify.danger('Please enter valid coin denominations');
        return;
    }
    
    // Validate that all values are positive numbers
    for (let i = 0; i < values.length; i++) {
        const val = parseFloat(values[i]);
        if (isNaN(val) || val <= 0) {
            _notify.danger(`Coin value at position ${i+1} must be a positive number`);
            coinValues.focus();
            return;
        }
    }
    
    coinDenominations = values.map(val => parseInt(val));
    
    // Sort coin denominations (required for DP algorithm)
    coinDenominations.sort((a, b) => a - b);
    
    _notify.show(`Coin denominations set: ${coinDenominations.join(', ')}`, 'success');
    coinAmountInput.focus();
    performCoinChangeBtn.style.display = 'block';
    
    _oplog.log(`Coin denominations set: ${coinDenominations.join(', ')}`, 'info');
}

// NEW: Perform Coin Change Handler
function handlePerformCoinChange() {
    const amount = parseInt(coinAmountInput.value);
    
    if (isNaN(amount) || amount < 0) {
        _notify.danger('Please enter a valid non-negative amount');
        coinAmountInput.focus();
        return;
    }
    
    if (coinDenominations.length === 0) {
        _notify.warning('Please set coin denominations first');
        return;
    }
    
    // Limit amount for better visualization
    if (amount > 50) {
        _notify.show('For better visualization, amount > 50 may cause slow rendering. Consider reducing amount.', 'warning');
    }
    
    coinAmount = amount;
    
    // Store original array
    originalArrayForCoinChange = [...myArray];
    
    // Hide input group
    coinChangeGroup.style.display = 'none';
    
    // Start coin change visualization
    showCoinChangeVisualization();
}

// NEW: Cancel Coin Change Handler
function handleCancelCoinChange() {
    coinChangeGroup.style.display = 'none';
    coinArraySize.value = '';
    coinValues.value = '';
    coinAmountInput.value = '';
    performCoinChangeBtn.style.display = 'none';
    
    coinDenominations = [];
    coinAmount = 0;
    
    _oplog.info('Cancelled coin change operation');
    _notify.info('Coin change operation cancelled');
}

// NEW: Show Coin Change Visualization - Updated with proper scrollable container within visualization area
function showCoinChangeVisualization() {
    isCoinChangeRunning = true;
    
    // Create container for coin change visualization
    const container = document.createElement('div');
    container.className = 'coin-change-container';
    container.style.cssText = 'width: 100%; max-width: 100%; overflow: hidden;';
    container.innerHTML = `
        <h5 class="text-center mb-3">Coin Change - Minimum Number of Coins</h5>
        
        <!-- Solution Display at the Top -->
        <div class="row mb-4">
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Coin Denominations</div>
                    <div class="stats-value coin-list" id="coinDenomsDisplay">[${coinDenominations.join(', ')}]</div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="stats-card">
                    <div>Target Amount</div>
                    <div class="stats-value">${coinAmount}</div>
                </div>
            </div>
        </div>
        
        <!-- Solution Result Box -->
        <div id="solutionDisplay" class="mb-4" style="display: none;">
            <div class="min-coins-result">
                <h6 class="text-center mb-3"><i class="fas fa-check-circle me-2"></i>OPTIMAL SOLUTION FOUND</h6>
                <div class="row">
                    <div class="col-md-6">
                        <div class="stats-card">
                            <div>Minimum Coins Required</div>
                            <div class="stats-value solution-value" id="solutionMinCoins">-</div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="stats-card">
                            <div>Optimal Combination</div>
                            <div class="stats-value" id="solutionCombination">-</div>
                        </div>
                    </div>
                </div>
                <div class="mt-3 text-center">
                    <div id="solutionEquation" class="solution-equation"></div>
                </div>
            </div>
        </div>
        
        <div class="coin-change-explanation">
            <p class="mb-2"><strong>Dynamic Programming Approach:</strong> Building DP table to find minimum coins</p>
            <p class="mb-0" id="coinChangeExplanation">Initializing DP table...</p>
        </div>
        
        <div class="cc-code">${__CC_CODE.map(l => `<div class="ln">${l.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>`).join('')}</div>

        <!-- Scrollable table container - constrained to visualization area only -->
        <div class="dp-table-wrapper" style="border: 1px solid var(--border-color); border-radius: 8px; background: var(--bg-dark); margin: 10px 0;">
            <div class="dp-table-scroll-container" style="overflow-x: auto; overflow-y: auto; max-height: 450px; position: relative;">
                <div style="min-width: max-content; display: inline-block;">
                    <table class="coin-table" id="dpTable" style="border-collapse: collapse; width: auto; min-width: 100%;">
                        <!-- DP table will be generated here -->
                    </table>
                </div>
            </div>
            <div class="scroll-hint" style="text-align: center; padding: 8px; background: var(--bg-darker); color: var(--text-muted); font-size: 12px; border-top: 1px solid var(--border-color);">
                <i class="fas fa-arrows-alt-h me-2"></i> 
                <span id="scrollHintText">Scroll horizontally ↔️ to see all amounts from 0 to ${coinAmount}</span>
                <i class="fas fa-mouse-pointer ms-2"></i>
            </div>
        </div>
        
        <div class="algorithm-steps mt-3" id="coinChangeStepsContainer" style="max-height: 340px; overflow-y: auto;">
            <h6 class="text-center">Coin Change Steps</h6>
            <div class="steps-container" id="coinChangeSteps"></div>
        </div>
        
        <div id="coinChangeResult" style="display: none;">
            <div class="min-coins-result">
                <div>Minimum Coins Required: <span id="minCoinsValue">0</span></div>
                <div>Coin Combination: <span id="coinCombination"></span></div>
            </div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterCoinChange" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    // Generate and animate DP table
    generateDPTable();
}
// NEW: Generate DP Table - Shows ALL columns for complete scrollability
function generateDPTable() {
    const table = document.getElementById('dpTable');
    
    const n = coinDenominations.length;
    const amount = coinAmount;
    
    // Determine if we should use compact view for large amounts
    const useCompactView = amount > 40;
    
    // Create header row - show ALL amounts from 0 to target
    let tableHTML = '<thead>';
    tableHTML += '<tr>';
    tableHTML += '<th class="sticky-col" style="position: sticky; left: 0; background: var(--primary-dark); z-index: 20; min-width: 90px; font-size: 12px;">Coins\\Amount</th>';
    
    // Display ALL amounts from 0 to target amount for full scrollability
    for (let i = 0; i <= amount; i++) {
        const widthStyle = useCompactView ? 'min-width: 35px; padding: 6px 2px; font-size: 11px;' : 'min-width: 55px; padding: 8px 4px; font-size: 12px;';
        tableHTML += `<th style="${widthStyle}" data-amount="${i}">${i}</th>`;
    }
    tableHTML += '</tr></thead><tbody>';
    
    // Initialize DP array with Infinity
    let dp = [];
    for (let i = 0; i <= n; i++) {
        dp[i] = new Array(amount + 1).fill(Infinity);
        dp[i][0] = 0; // Base case: 0 coins needed for amount 0
    }
    
    // Generate table rows with ALL columns
    for (let i = 0; i <= n; i++) {
        tableHTML += '<tr>';
        if (i === 0) {
            tableHTML += '<th class="sticky-col" style="position: sticky; left: 0; background: var(--primary-dark); z-index: 10; min-width: 90px; font-size: 12px;">0 coins</th>';
        } else {
            tableHTML += `<th class="sticky-col" style="position: sticky; left: 0; background: var(--primary-dark); z-index: 10; min-width: 90px; font-size: 12px;">${coinDenominations[i-1]}</th>`;
        }
        
        // Generate ALL columns from 0 to amount
        for (let j = 0; j <= amount; j++) {
            let cellValue = dp[i][j] === Infinity ? '∞' : dp[i][j];
            const cellStyle = useCompactView ? 'padding: 5px 2px; font-size: 10px; text-align: center;' : 'padding: 8px 4px; font-size: 12px; text-align: center;';
            tableHTML += `<td id="cell-${i}-${j}" style="${cellStyle}" data-row="${i}" data-col="${j}">${cellValue}</td>`;
        }
        tableHTML += '</tr>';
    }
    
    tableHTML += '</tbody>';
    table.innerHTML = tableHTML;
    
    // Store configuration for animation
    window.dpTableCompact = useCompactView;
    window.dpTotalAmount = amount;
    
    // Add scroll hint and ensure proper scrolling behavior
    setTimeout(() => {
        setupScrollableTable();
    }, 100);
    
    // Start DP calculation animation
    performDPCalculation(dp, n, amount);
}

// Helper function to set up scrollable table behavior
function setupScrollableTable() {
    const scrollContainer = document.querySelector('.dp-table-scroll-container');
    if (scrollContainer) {
        // Add event listeners for scroll hint
        scrollContainer.addEventListener('scroll', function() {
            const hint = document.querySelector('.scroll-hint');
            if (hint) {
                hint.style.opacity = '0.7';
                setTimeout(() => {
                    hint.style.opacity = '1';
                }, 1000);
            }
        });
        
        // Show an initial animation to indicate scrollability
        if (scrollContainer.scrollWidth > scrollContainer.clientWidth) {
            // Briefly scroll to show users they can scroll
            const originalLeft = scrollContainer.scrollLeft;
            scrollContainer.scrollLeft = Math.min(200, scrollContainer.scrollWidth - scrollContainer.clientWidth);
            setTimeout(() => {
                scrollContainer.scrollLeft = originalLeft;
            }, 800);
        }
        
        // Update scroll hint text based on content
        const hintText = document.getElementById('scrollHintText');
        if (hintText) {
            const visibleColumns = Math.floor(scrollContainer.clientWidth / 50);
            const totalColumns = window.dpTotalAmount + 1;
            if (totalColumns > visibleColumns) {
                hintText.innerHTML = `Scroll horizontally ↔️ to see all amounts from 0 to ${window.dpTotalAmount} (${totalColumns} columns total)`;
            }
        }
    }
}
// NEW: Perform DP Calculation with Normal Animation Speed
function performDPCalculation(dp, n, amount) {
    const gen = ++__ccGen;
    const setTimeout = (fn, ms) => window.setTimeout(() => { if (gen === __ccGen) fn(); }, ms);
const explanation = document.getElementById('coinChangeExplanation');
    const stepsContainer = document.getElementById('coinChangeSteps');
    const resultDiv = document.getElementById('coinChangeResult');
    const minCoinsValue = document.getElementById('minCoinsValue');
    const coinCombination = document.getElementById('coinCombination');
    const continueButton = document.getElementById('continueAfterCoinChange');
    
    let step = 0;
    let totalSteps = n * amount;
    let currentStep = 0;
    let userInteracted = false;
    
    // Clear steps container
    stepsContainer.innerHTML = '';
    
    // Add a header with scroll instruction
    const scrollInstruction = document.createElement('div');
    scrollInstruction.className = 'scroll-instruction';
    scrollInstruction.style.cssText = 'text-align: center; padding: 8px; background: var(--bg-darker); border-radius: 5px; margin-bottom: 10px; font-size: 12px;';
    scrollInstruction.innerHTML = '<i class="fas fa-hand-peace me-2"></i> Scroll down to view detailed steps as the algorithm progresses <i class="fas fa-arrow-down ms-2"></i>';
    stepsContainer.appendChild(scrollInstruction);
    
    // Add a step counter
    const stepCounter = document.createElement('div');
    stepCounter.className = 'step-counter';
    stepCounter.style.cssText = 'position: sticky; top: 0; background: var(--bg-dark); padding: 5px; text-align: center; font-size: 12px; border-bottom: 1px solid var(--border-color); margin-bottom: 10px;';
    stepCounter.innerHTML = `📊 Steps recorded: <span id="stepCount">0</span>`;
    stepsContainer.appendChild(stepCounter);
    
    let stepCount = 0;
    
    // NORMAL ANIMATION SPEED - Slower for better understanding
    const baseDelay = 400; // Base delay for cell updates (milliseconds)
    const rowDelay = 800;   // Delay between rows
    
    explanation.innerHTML = `Step 1: Initializing DP table with ${n+1} rows and ${amount+1} columns...`;
    
    // Add initial step explanation without auto-scroll
    addDetailedStep('start', 'Initialization', `Starting Coin Change algorithm with:
        • Number of coin denominations: ${n}
        • Target amount: ${amount}
        • Coin values: [${coinDenominations.join(', ')}]
        • DP table size: ${n+1} rows × ${amount+1} columns`, 'info', false);
    
    __ccLine(1);
    setTimeout(() => {
        __ccLine(2);
        // Highlight the first cell (0,0)
        const firstCell = document.getElementById(`cell-0-0`);
        if (firstCell) {
            firstCell.classList.add('dp-cell-initial');
            // Don't auto-scroll to cell - let user control
        }
        
        addDetailedStep('step1', 'Base Case', `Setting DP[0][0] = 0
        • 0 coins needed to make amount 0
        • This is the base case for our DP solution`, 'success', false);
        
        // Fill Infinity for other amounts in first row
        setTimeout(() => {
            let processedCount = 0;
            for (let j = 1; j <= amount; j++) {
                setTimeout(() => {
                    const cell = document.getElementById(`cell-0-${j}`);
                    if (cell) {
                        cell.textContent = '∞';
                        cell.classList.add('dp-cell-initial');
                        
                        {
                            addDetailedStep(`init-${j}`, 'Initialization', `Setting DP[0][${j}] = ∞
                            • With 0 coins, it's impossible to make amount ${j}
                            • Represented as infinity (∞)`, 'info', false);
                        }
                    }
                    
                    processedCount++;
                    if (processedCount === amount || j === amount) {
                        step = 2;
                        processNextCoin(1);
                        
                        explanation.innerHTML = `First row initialized. Now processing each coin denomination...`;
                        addDetailedStep('start-processing', 'Starting DP Computation', `Beginning to process each coin denomination one by one.
                        For each coin, we'll determine the minimum coins needed for all amounts from 0 to ${amount}.
                        
                        💡 TIP: Scroll down to see each step as it happens. You can scroll at your own pace!`, 'info', false);
                    }
                }, j * 100); // Slower initialization
            }
        }, 1000);
    }, 1000);
    
    function processNextCoin(coinIndex) {
        if (coinIndex > n) {
            findCoinCombination(dp, n, amount);
            return;
        }
        
        __ccLine(3);
        const coin = coinDenominations[coinIndex - 1];
        const progress = ((coinIndex - 1) / n * 100).toFixed(1);
        explanation.innerHTML = `Processing coin ${coin} (${coinIndex}/${n} coins) - ${progress}% complete`;
        
        addDetailedStep(`coin-${coinIndex}`, `Processing Coin ${coin}`, `Now considering coin denomination: ${coin}
        • Current coin value: ${coin}
        • We'll determine if using this coin gives us a better solution
        • Formula: DP[i][j] = min(DP[i-1][j], 1 + DP[i][j-coin])
        
        ⚡ Processing amounts from 0 to ${amount}...`, 'primary', false);
        
        step++;
        processAmountsForCoin(coinIndex, coin, 0);
    }
    
    function processAmountsForCoin(coinIndex, coin, amountIndex) {
        if (amountIndex > amount) {
            addDetailedStep(`coin-${coinIndex}-complete`, `✅ Completed Coin ${coin}`, `Finished processing coin ${coin} for all amounts.
            The DP table has been updated with optimal values using coin ${coin}.
            
            Progress: ${coinIndex}/${n} coins processed (${((coinIndex)/n * 100).toFixed(1)}% complete)`, 'success', false);
            setTimeout(() => {
                processNextCoin(coinIndex + 1);
            }, rowDelay);
            return;
        }
        
        const cell = document.getElementById(`cell-${coinIndex}-${amountIndex}`);
        
        if (!cell) {
            // Calculate DP value even if cell not found
            if (amountIndex === 0) {
                dp[coinIndex][amountIndex] = 0;
            } else if (coin > amountIndex) {
                dp[coinIndex][amountIndex] = dp[coinIndex - 1][amountIndex];
            } else {
                const option1 = dp[coinIndex - 1][amountIndex];
                const option2 = 1 + dp[coinIndex][amountIndex - coin];
                dp[coinIndex][amountIndex] = Math.min(option1, option2);
            }
            processAmountsForCoin(coinIndex, coin, amountIndex + 1);
            return;
        }
        
        // Highlight the cell we're considering
        __ccLine(amountIndex === 0 ? 2 : coin > amountIndex ? 6 : 8);
        cell.classList.add('dp-cell-considering');
        
        // Use normal delay for each cell
        const cellDelay = baseDelay;
        
        setTimeout(() => {
            if (amountIndex === 0) {
                // Amount 0: 0 coins needed
                dp[coinIndex][amountIndex] = 0;
                cell.textContent = '0';
                cell.classList.remove('dp-cell-considering');
                cell.classList.add('dp-cell-updated');
                
                // Only add step for amount 0 occasionally
                {
                    addDetailedStep(`cell-${coinIndex}-0`, `Base Case - Amount 0`, `DP[${coinIndex}][0] = 0
                    • 0 coins needed to make amount 0
                    • This holds true regardless of which coins we have`, 'info', true);
                }
                
                setTimeout(() => {
                    cell.classList.remove('dp-cell-updated');
                    processAmountsForCoin(coinIndex, coin, amountIndex + 1);
                }, cellDelay / 2);
                
            } else if (coin > amountIndex) {
                // Coin value is greater than current amount
                const prevValue = dp[coinIndex - 1][amountIndex];
                dp[coinIndex][amountIndex] = prevValue;
                const displayValue = prevValue === Infinity ? '∞' : prevValue;
                cell.textContent = displayValue;
                cell.classList.remove('dp-cell-considering');
                explanation.textContent = `coin ${coin} > amount ${amountIndex}: dp[${coinIndex}][${amountIndex}] = dp[${coinIndex - 1}][${amountIndex}] = ${displayValue}`;

                const prevCell = document.getElementById(`cell-${coinIndex - 1}-${amountIndex}`);
                if (prevCell) {
                    prevCell.classList.add('dp-cell-updated');
                }
                
                // Add step for significant amounts (less frequent)
                {
                    const explanationText = `For amount ${amountIndex} with coin ${coin}:
                    • Coin value ${coin} > Amount ${amountIndex}, so we CANNOT use this coin
                    • Therefore, DP[${coinIndex}][${amountIndex}] = DP[${coinIndex-1}][${amountIndex}] = ${displayValue}
                    • We simply copy the value from above (without using current coin)`;
                    
                    addDetailedStep(`cell-${coinIndex}-${amountIndex}`, `Amount ${amountIndex} - Cannot use coin ${coin}`, explanationText, 'warning', true);
                }
                
                setTimeout(() => {
                    if (prevCell) prevCell.classList.remove('dp-cell-updated');
                    cell.classList.add('dp-cell-updated');
                    setTimeout(() => {
                        cell.classList.remove('dp-cell-updated');
                        processAmountsForCoin(coinIndex, coin, amountIndex + 1);
                    }, cellDelay / 2);
                }, cellDelay / 2);
                
            } else {
                // Coin can be used - calculate both options
                const option1 = dp[coinIndex - 1][amountIndex];
                const option2 = 1 + dp[coinIndex][amountIndex - coin];
                const minValue = Math.min(option1, option2);
                dp[coinIndex][amountIndex] = minValue;
                const displayValue = minValue === Infinity ? '∞' : minValue;
                cell.textContent = displayValue;
                cell.classList.remove('dp-cell-considering');
                
                const prevCell = document.getElementById(`cell-${coinIndex - 1}-${amountIndex}`);
                const useCoinCell = document.getElementById(`cell-${coinIndex}-${amountIndex - coin}`);
                
                if (prevCell) prevCell.classList.add('dp-cell-updated');
                if (useCoinCell) useCoinCell.classList.add('dp-cell-updated');
                
                const option1Text = option1 === Infinity ? '∞' : option1;
                const option2Text = option2 === Infinity ? '∞' : option2;
                explanation.textContent = `dp[${coinIndex}][${amountIndex}] = min(dp[${coinIndex - 1}][${amountIndex}], 1 + dp[${coinIndex}][${amountIndex - coin}]) = min(${option1Text}, ${option2Text}) = ${displayValue}`;
                const chosenOption = minValue === option1 ? "Option 1 (Don't use coin)" : "Option 2 (Use coin)";
                
                // Add step for important amounts (reduced frequency for better performance)
                const shouldAddStep = true; // every cell, so no calculation is skipped
                
                if (shouldAddStep) {
                    const explanationText = `For amount ${amountIndex} with coin ${coin}:
                    
                    Option 1 (Don't use coin ${coin}): 
                    • DP[${coinIndex-1}][${amountIndex}] = ${option1Text}
                    
                    Option 2 (Use coin ${coin}):
                    • 1 + DP[${coinIndex}][${amountIndex - coin}] = 1 + ${option2Text === '∞' ? '∞' : option2-1} = ${option2Text}
                    
                    ✓ Result: DP[${coinIndex}][${amountIndex}] = min(${option1Text}, ${option2Text}) = ${displayValue}
                    • Selected: ${chosenOption}
                    • ${displayValue === '∞' ? '❌ This amount cannot be formed with available coins' : `✅ Minimum coins needed: ${displayValue}`}`;
                    
                    addDetailedStep(`cell-${coinIndex}-${amountIndex}`, `Amount ${amountIndex} - Using coin ${coin}`, explanationText, minValue !== Infinity ? 'success' : 'warning', true);
                }
                
                setTimeout(() => {
                    if (prevCell) prevCell.classList.remove('dp-cell-updated');
                    if (useCoinCell) useCoinCell.classList.remove('dp-cell-updated');
                    cell.classList.add('dp-cell-updated');
                    setTimeout(() => {
                        cell.classList.remove('dp-cell-updated');
                        processAmountsForCoin(coinIndex, coin, amountIndex + 1);
                    }, cellDelay / 2);
                }, cellDelay / 2);
            }
        }, cellDelay);
    }
    
    function findCoinCombination(dp, n, amount) {
        __ccLine(9);
        const minCoins = dp[n][amount];
        
        if (minCoins === Infinity) {
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Amount ${amount} cannot be formed with given coins.`;
            
            addDetailedStep('final-impossible', '❌ RESULT: No Solution', `Amount ${amount} cannot be formed using coins [${coinDenominations.join(', ')}]
            
            Analysis:
            • After trying all coin combinations, no valid combination sums to ${amount}
            • This happens when the coin denominations don't allow making this amount
            • Suggestion: Add a coin with value 1 to make all amounts possible
            
            📊 Total steps recorded: ${stepCount}`, 'danger', false);
            
            if (minCoinsValue) minCoinsValue.textContent = 'Not possible';
            if (coinCombination) coinCombination.textContent = 'No combination possible';
            
            const solutionDisplay = document.getElementById('solutionDisplay');
            if (solutionDisplay) {
                solutionDisplay.style.display = 'block';
                const solutionMinCoins = document.getElementById('solutionMinCoins');
                const solutionCombination = document.getElementById('solutionCombination');
                if (solutionMinCoins) solutionMinCoins.textContent = '∞ (Impossible)';
                if (solutionCombination) solutionCombination.textContent = 'No solution exists';
            }
            
        } else {
            explanation.innerHTML = `<strong>✅ Algorithm Completed!</strong> Minimum coins: ${minCoins}`;
            
            // Find coin combination
            let combination = [];
            let i = n;
            let j = amount;
            let tracebackSteps = [];
            
            while (j > 0 && i > 0) {
                if (dp[i][j] === dp[i-1][j]) {
                    tracebackSteps.push(`• Amount ${j}: Did NOT use coin ${coinDenominations[i-1]} (value from above)`);
                    i--;
                } else {
                    combination.push(coinDenominations[i-1]);
                    tracebackSteps.push(`• Amount ${j}: Used coin ${coinDenominations[i-1]} → Remaining: ${j - coinDenominations[i-1]}`);
                    j -= coinDenominations[i-1];
                }
            }
            
            combination.sort((a, b) => a - b);
            const combinationString = combination.join(' + ');
            
            // Add detailed traceback explanation
            addDetailedStep('traceback', '🔍 Finding Optimal Combination', `Tracing back through DP table to find which coins were used:
            
            ${tracebackSteps.join('\n')}
            
            ✨ Optimal Coin Combination: ${combinationString} = ${amount}
            📊 Total coins used: ${minCoins}`, 'success', false);
            
            addDetailedStep('final-success', '🎉 FINAL RESULT', `✅ Minimum coins needed: ${minCoins}
            ✅ Optimal combination: ${combinationString} = ${amount}
            
            Algorithm completed successfully!
            • Time Complexity: O(n × amount) = ${n} × ${amount} = ${n * amount} operations
            • Space Complexity: O(n × amount) for DP table
            
            📈 Total detailed steps shown: ${stepCount}
            💡 You can scroll up to review any step of the algorithm!`, 'success', false);
            
            if (minCoinsValue) minCoinsValue.textContent = minCoins;
            if (coinCombination) {
                coinCombination.innerHTML = combination.map(coin => 
                    `<span class="coin-combination">${coin}</span>`
                ).join(' + ') + ` = ${amount}`;
            }
            
            const finalCell = document.getElementById(`cell-${n}-${amount}`);
            if (finalCell) {
                finalCell.classList.add('dp-cell-final');
                // Don't auto-scroll to cell - let user control
            }
            
            const solutionDisplay = document.getElementById('solutionDisplay');
            const solutionMinCoins = document.getElementById('solutionMinCoins');
            const solutionCombination = document.getElementById('solutionCombination');
            const solutionEquation = document.getElementById('solutionEquation');
            
            if (solutionDisplay) solutionDisplay.style.display = 'block';
            if (solutionMinCoins) solutionMinCoins.textContent = minCoins;
            if (solutionCombination) solutionCombination.textContent = combination.join(', ');
            
            if (solutionEquation) {
                const equationParts = [];
                const counts = {};
                combination.forEach(coin => {
                    counts[coin] = (counts[coin] || 0) + 1;
                });
                
                Object.keys(counts).sort((a, b) => a - b).forEach(coin => {
                    if (counts[coin] > 1) {
                        equationParts.push(`${counts[coin]}×${coin}`);
                    } else {
                        equationParts.push(`${coin}`);
                    }
                });
                
                solutionEquation.innerHTML = `
                    <div class="mb-1">Optimal Combination:</div>
                    <div class="equation-display">
                        ${equationParts.join(' + ')} = ${amount}
                    </div>
                    <div class="mt-2 text-muted">
                        <small>Minimum ${minCoins} coin${minCoins > 1 ? 's' : ''} required</small>
                    </div>
                `;
            }
            
            highlightCoinPath(combination, dp, n, amount);
        }
        
        if (resultDiv) resultDiv.style.display = 'block';
        if (continueButton) {
            continueButton.style.display = 'block';
            
            continueButton.addEventListener('click', returnToOriginalAfterCoinChange);
        }
    }
    
    // Helper function to add detailed steps WITHOUT auto-scroll
    function addDetailedStep(id, title, description, type = 'info', isCollapsible = false) {
        const stepsContainer = document.getElementById('coinChangeSteps');
        if (!stepsContainer) return;
        
        const stepDiv = document.createElement('div');
        stepDiv.className = `algorithm-step algorithm-step-${type}`;
        stepDiv.id = `step-${id}`;
        stepDiv.style.cssText = 'margin-bottom: 10px; padding: 10px; border-radius: 5px; animation: fadeInUp 0.5s ease-out;';
        
        const icon = type === 'success' ? '✅' : type === 'danger' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️';
        
        stepDiv.innerHTML = `
            <div class="step-header" style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                <strong>${icon} ${title}</strong>
                <small style="margin-left: auto; color: var(--text-muted);">${new Date().toLocaleTimeString()}</small>
            </div>
            <div class="step-details" style="margin-top: 8px; padding-left: 20px; white-space: pre-line; font-size: 12px; line-height: 1.5;">
                ${description.replace(/\n/g, '<br>')}
            </div>
        `;
        
        // Follow the newest step, unless the reader has scrolled up
        const scroller = document.getElementById('coinChangeStepsContainer');
        const follow = scroller && scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 40;
        stepsContainer.appendChild(stepDiv);
        if (follow) scroller.scrollTop = scroller.scrollHeight;

        // Update step counter
        stepCount++;
        const stepCountSpan = document.getElementById('stepCount');
        if (stepCountSpan) stepCountSpan.textContent = stepCount;
        
// Limit number of steps to prevent performance issues
        const steps = stepsContainer.children;
        if (steps.length > 700) {
            const stepsToRemove = steps.length - 650;
            for (let i = 2; i < 2 + stepsToRemove; i++) {
                if (steps[i] && steps[i].id !== 'step-counter') {
                    steps[i].remove();
                }
            }
        }
    }
    
    function highlightCoinPath(combination, dp, n, amount) {
        const comb = [...combination];
        let currentAmount = amount;
        
        for (let i = n; i > 0 && currentAmount > 0; i--) {
            const coin = coinDenominations[i-1];
            const cell = document.getElementById(`cell-${i}-${currentAmount}`);
            
            if (cell && comb.includes(coin)) {
                cell.classList.add('coin-path', 'dp-cell-final');
                
                const coinUsedDiv = document.createElement('div');
                coinUsedDiv.className = 'coin-used-indicator';
                coinUsedDiv.innerHTML = `✓ ${coin}`;
                coinUsedDiv.style.position = 'absolute';
                coinUsedDiv.style.background = 'var(--success-color)';
                coinUsedDiv.style.color = 'white';
                coinUsedDiv.style.padding = '2px 5px';
                coinUsedDiv.style.borderRadius = '3px';
                coinUsedDiv.style.fontSize = '0.7rem';
                coinUsedDiv.style.zIndex = '10';
                cell.style.position = 'relative';
                cell.appendChild(coinUsedDiv);
                
                const index = comb.indexOf(coin);
                if (index > -1) {
                    comb.splice(index, 1);
                    currentAmount -= coin;
                    i++;
                }
            }
        }
        
        animateSolutionFlow(combination);
    }
    
    function animateSolutionFlow(combination) {
        const counts = {};
        combination.forEach(coin => {
            counts[coin] = (counts[coin] || 0) + 1;
        });
        
        let delay = 0;
        Object.keys(counts).sort((a, b) => a - b).forEach(coin => {
            const count = counts[coin];
            for (let c = 0; c < count; c++) {
                setTimeout(() => {
                    highlightCoinInDisplay(coin);
                }, delay * 1000); // 1 second between each coin highlight
                delay++;
            }
        });
    }
}


// Helper function to scroll to a specific cell
function scrollToCell(cell) {
    if (!cell) return;
    
    const scrollContainer = document.querySelector('.dp-table-scroll-container');
    if (scrollContainer) {
        const cellRect = cell.getBoundingClientRect();
        const containerRect = scrollContainer.getBoundingClientRect();
        
        // Check if cell is outside viewport horizontally
        if (cellRect.right > containerRect.right || cellRect.left < containerRect.left) {
            cell.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });
        }
    }
}

// Helper function to scroll to any element
function scrollToElement(element) {
    if (!element) return;
    
    const scrollContainer = document.querySelector('.dp-table-scroll-container');
    if (scrollContainer) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'start'
        });
    }
}

// Fixed: Highlight Coin in Display
function highlightCoinInDisplay(coin) {
    const coinDenomsDisplay = document.getElementById('coinDenomsDisplay');
    
    if (!coinDenomsDisplay) {
        console.warn('Coin denominations display element not found');
        return;
    }
    
    const originalHTML = coinDenomsDisplay.innerHTML;
    const originalText = originalHTML.replace(/<\/?[^>]+(>|$)/g, "");
    
    const escapedCoin = String(coin).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escapedCoin}\\b`, 'g');
    
    const highlightedHTML = originalText.replace(
        regex,
        `<span class="coin-highlight" style="background: var(--warning-color); color: black; padding: 2px 5px; border-radius: 3px; animation: pulse 0.5s; display: inline-block;">${coin}</span>`
    );
    
    coinDenomsDisplay.innerHTML = highlightedHTML;
    
    setTimeout(() => {
        coinDenomsDisplay.innerHTML = originalHTML;
    }, 1000);
}

// NEW: Return to Original after Coin Change
function returnToOriginalAfterCoinChange() {
    __ccGen++;
myArray = [...originalArrayForCoinChange];
    originalArrayForCoinChange = [];
    
    const mainContainer = document.getElementById('arrayContainer');
    if (mainContainer) {
        mainContainer.innerHTML = '';
        _render.refresh();
        updateStats();
    }
    
    isCoinChangeRunning = false;
    
    coinDenominations = [];
    coinAmount = 0;
    if (coinArraySize) coinArraySize.value = '';
    if (coinValues) coinValues.value = '';
    if (coinAmountInput) coinAmountInput.value = '';
    if (performCoinChangeBtn) performCoinChangeBtn.style.display = 'none';
    
    _oplog.info('Coin change operation completed - returned to original array');
    _notify.success('Returned to original array after coin change operation');
}

// Show notification function
function showNotification(message, type) {
    console.log(`${type.toUpperCase()}: ${message}`);
    
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 1050; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
}

// NEW: Handle Decode Ways Algorithm
function handleDecodeWays() {
    const input = decodeWaysInput.value.trim();
    
    // Validation
    if (input === '') {
        _notify.danger('Please enter a numeric string');
        decodeWaysInput.focus();
        return;
    }
    
    // Check if input contains only digits
    if (!/^\d+$/.test(input)) {
        _notify.danger('Please enter only numeric characters (0-9)');
        decodeWaysInput.focus();
        return;
    }
    
    // Asking again starts over with the new input (and a new prediction)
    if (!isDecodeWaysRunning) originalArrayForDecodeWays = [...myArray];
    isDecodeWaysRunning = true;
    
    // Show decode ways visualization
    showDecodeWaysVisualization(input);
}

// ===================================================================
// DECODE WAYS (LeetCode 91) — redesigned "Agent Dee, Code Breaker"
// dp[i] = number of ways to decode the first i digits
// ===================================================================
const __dw = {
    speed: 1, mode: 'play', waiter: null, running: false, input: '', guess: null, solved: {},
    el(id) { return document.getElementById(id); },
    alive() { return !!document.getElementById('dwStrip'); },
    sleep(ms) { return new Promise((res, rej) => setTimeout(() => __dw.alive() ? res() : rej('gone'), ms / __dw.speed)); },
    gate(ms) {
        if (!__dw.alive()) return Promise.reject('gone');
        if (__dw.mode === 'step') return new Promise(res => { __dw.waiter = res; const b = __dw.el('dwNext'); if (b) b.classList.add('glow'); });
        return __dw.sleep(ms);
    },
    challenges: [
        { s: '226', title: 'Warm-up', hint: 'BZ, VF, BBF…' },
        { s: '06', title: 'Bomb trap 💣', hint: 'Watch the leading 0!' },
        { s: '11106', title: 'Zero squeeze', hint: '0 must stick to 1 or 2' },
        { s: '2101', title: 'Sneaky tens', hint: '10 and 01 are not the same' },
        { s: '1111111', title: 'Fibonacci party 🎉', hint: 'Look at the dp numbers…' }
    ],
    cols: ['#f43f5e', '#8b5cf6', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#6366f1', '#14b8a6']
};

function __dwStyles() {
    if (document.getElementById('dw-styles')) return;
    const s = document.createElement('style');
    s.id = 'dw-styles';
    s.textContent = `
.dw{font-family:'Segoe UI',system-ui,sans-serif;color:#1e293b;max-width:960px;margin:0 auto;padding:6px}
.dw-hero{display:flex;gap:18px;align-items:center;background:linear-gradient(135deg,#0f0f23,#2e1065 50%,#831843);color:#fff;border-radius:18px;padding:18px 22px;box-shadow:0 10px 30px rgba(46,16,101,.4);position:relative;overflow:hidden}
.dw-hero:before{content:'01001 1101 0110 26 1 2';position:absolute;right:-10px;top:4px;font-family:'JetBrains Mono',monospace;font-size:28px;opacity:.07;letter-spacing:6px;white-space:nowrap}
.dw-face{font-size:54px;line-height:1;animation:dwBob 2.4s ease-in-out infinite;cursor:pointer;user-select:none;filter:drop-shadow(0 6px 8px rgba(0,0,0,.4))}
.dw-face.happy{animation:dwJump .7s ease 2}.dw-face.sad{animation:dwShake .5s ease 2}.dw-face.think{animation:dwTilt 1s ease-in-out infinite}
.dw-hero h4{margin:0;font-weight:800}
.dw-tag{background:#facc15;color:#2e1065;font-size:11px;font-weight:800;padding:3px 9px;border-radius:20px;margin-left:8px;vertical-align:middle}
.dw-bubble{margin-top:8px;background:#fff;color:#2e1065;padding:8px 14px;border-radius:14px;font-weight:600;font-size:14px;display:inline-block;position:relative;max-width:640px}
.dw-bubble:before{content:'';position:absolute;left:-8px;top:12px;border:8px solid transparent;border-right-color:#fff;border-left:0}
.dw-bubble.pop{animation:dwPop .35s ease}
.dw-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin:14px 0}
.dw-card{background:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 4px 14px rgba(15,23,42,.08);border:1px solid #e2e8f0}
.dw-card h6{font-weight:800;color:#6d28d9;margin-bottom:6px}
.dw-rule{display:flex;align-items:center;gap:8px;font-size:13px;margin:4px 0}
.dw-rule b.k{white-space:nowrap;font-family:'JetBrains Mono',monospace;background:#f5f3ff;color:#6d28d9;border-radius:6px;padding:2px 7px}
.dw-abc{display:grid;grid-template-columns:repeat(9,1fr);gap:3px;font-family:'JetBrains Mono',monospace;font-size:11px}
.dw-abc span{background:#f5f3ff;border-radius:5px;text-align:center;padding:2px 0;color:#4c1d95;transition:all .3s}
.dw-abc span b{display:block;font-size:13px}
.dw-abc span.lit{background:#facc15;color:#1e1b4b;transform:scale(1.2);box-shadow:0 0 10px rgba(250,204,21,.7)}
.dw-guess{background:linear-gradient(135deg,#fdf4ff,#ede9fe);border:2px dashed #c4b5fd;border-radius:16px;padding:14px 16px;margin-bottom:14px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center}
.dw-guess input{width:90px;border:2px solid #c4b5fd;border-radius:10px;padding:6px 10px;font-weight:800;font-size:16px;text-align:center}
.dw-ctrl{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;background:#fff;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,.08);margin-bottom:14px}
.dw-btn{border:none;border-radius:40px;padding:9px 18px;font-weight:700;color:#fff;cursor:pointer;transition:transform .15s;font-size:14px}
.dw-btn:hover:not(:disabled){transform:translateY(-2px)}.dw-btn:disabled{opacity:.5;cursor:not-allowed}
.dw-btn.p{background:linear-gradient(135deg,#7c3aed,#db2777)}.dw-btn.s{background:linear-gradient(135deg,#0ea5e9,#6366f1)}
.dw-btn.o{background:#fff;color:#6d28d9;border:2px solid #ddd6fe}
.dw-btn.glow{animation:dwGlow 1s ease-in-out infinite}
.dw-speed{display:flex;gap:4px;background:#f1f5f9;border-radius:30px;padding:3px}
.dw-speed button{border:none;background:transparent;border-radius:30px;padding:5px 11px;font-weight:700;font-size:12px;color:#475569;cursor:pointer}
.dw-speed button.on{background:#7c3aed;color:#fff}
.dw-stage{background:radial-gradient(circle at 50% 0%,#312e81,#0f0f23 75%);border-radius:18px;padding:18px;margin-bottom:14px;box-shadow:0 8px 24px rgba(15,15,35,.35);color:#e0e7ff;overflow-x:auto}
.dw-stage-t{display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px;flex-wrap:wrap;gap:8px}
.dw-legend{display:flex;gap:12px;font-size:12px;font-weight:600;color:#c7d2fe}
.dw-strip{display:flex;gap:8px;justify-content:center;padding:44px 0 10px;position:relative;min-width:max-content;margin:0 auto}
.dw-digit{width:54px;height:68px;border-radius:12px;background:linear-gradient(180deg,#1e1b4b,#312e81);border:2px solid #4338ca;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:'JetBrains Mono',monospace;font-size:28px;font-weight:800;color:#e0e7ff;position:relative;transition:all .3s}
.dw-digit small{position:absolute;bottom:-18px;font-size:10px;color:#a5b4fc}
.dw-digit.zero{color:#fda4af}
.dw-digit.one{background:linear-gradient(180deg,#0e7490,#0891b2);border-color:#22d3ee;transform:translateY(-10px);box-shadow:0 0 18px rgba(34,211,238,.6)}
.dw-digit.two{background:linear-gradient(180deg,#a21caf,#db2777);border-color:#f472b6;transform:translateY(-10px);box-shadow:0 0 18px rgba(244,114,182,.6)}
.dw-digit.bad{background:#7f1d1d;border-color:#ef4444;animation:dwShake .45s ease 2}
.dw-digit.done{opacity:.55}
.dw-pop{position:absolute;top:-40px;left:50%;transform:translateX(-50%);padding:3px 10px;border-radius:10px;font-weight:800;font-size:13px;white-space:nowrap;animation:dwPop .35s ease;z-index:10;font-family:'Segoe UI',sans-serif}
.dw-pop.g{background:#22d3ee;color:#083344}.dw-pop.m{background:#f472b6;color:#500724}.dw-pop.r{background:#ef4444;color:#fff}
.dw-dpwrap{margin-top:22px}
.dw-dplabel{font-size:11px;font-weight:700;color:#a5b4fc;letter-spacing:.6px;text-transform:uppercase;margin-bottom:6px;text-align:center}
.dw-dp{display:flex;gap:8px;justify-content:center;min-width:max-content;margin:0 auto}
.dw-cell{width:54px;border-radius:12px;background:#1e1b4b;border:2px solid #3730a3;text-align:center;padding:6px 0;transition:all .3s;position:relative}
.dw-cell .v{font-size:22px;font-weight:800;color:#fde68a;font-family:'JetBrains Mono',monospace}
.dw-cell small{display:block;font-size:10px;color:#a5b4fc}
.dw-cell.cur{border-color:#facc15;box-shadow:0 0 0 3px rgba(250,204,21,.35),0 0 18px rgba(250,204,21,.5);transform:scale(1.08)}
.dw-cell.src1{border-color:#22d3ee;box-shadow:0 0 14px rgba(34,211,238,.6)}
.dw-cell.src2{border-color:#f472b6;box-shadow:0 0 14px rgba(244,114,182,.6)}
.dw-cell.zero .v{color:#fca5a5}
.dw-cell.bump .v{animation:dwPop .45s ease}
.dw-fly{position:fixed;z-index:9000;font-weight:800;font-family:'JetBrains Mono',monospace;padding:2px 9px;border-radius:9px;pointer-events:none;font-size:15px}
.dw-sum{margin-top:12px;text-align:center;font-family:'JetBrains Mono',monospace;font-size:15px;min-height:28px;color:#e0e7ff}
.dw-sum .c{color:#22d3ee;font-weight:800}.dw-sum .m{color:#f472b6;font-weight:800}.dw-sum .t{color:#fde68a;font-weight:800;font-size:18px}
.dw-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:14px;margin-bottom:14px}
.dw-code{background:#0f172a;border-radius:14px;padding:12px 0;font-family:'JetBrains Mono','Courier New',monospace;font-size:12.5px;color:#e2e8f0}
.dw-code .hd{color:#94a3b8;font-size:11px;padding:0 14px 6px;font-weight:700;letter-spacing:.5px}
.dw-code .ln{padding:2px 14px;white-space:pre;border-left:3px solid transparent;transition:background .2s}
.dw-code .ln.on{background:rgba(250,204,21,.16);border-left-color:#facc15}
.dw-code .kw{color:#c084fc}.dw-code .fn{color:#60a5fa}.dw-code .nm{color:#fbbf24}.dw-code .cm{color:#64748b}.dw-code .st{color:#86efac}
.dw-log{max-height:250px;overflow:auto;display:flex;flex-direction:column;gap:6px}
.dw-log div{padding:7px 10px;border-radius:9px;background:#f8fafc;font-size:13px;animation:dwSlide .3s ease;border-left:4px solid #cbd5e1}
.dw-log .c{border-left-color:#06b6d4;background:#ecfeff}.dw-log .m{border-left-color:#ec4899;background:#fdf2f8}.dw-log .r{border-left-color:#ef4444;background:#fef2f2}.dw-log .y{border-left-color:#eab308;background:#fefce8}
.dw-final{border-radius:16px;padding:18px;text-align:center;margin-bottom:14px;animation:dwPop .5s ease;background:linear-gradient(135deg,#faf5ff,#fdf2f8);border:2px solid #e9d5ff}
.dw-final h5{font-weight:800;color:#6d28d9}
.dw-big{font-size:54px;font-weight:900;background:linear-gradient(135deg,#7c3aed,#db2777);-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1.1}
.dw-msgs{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px}
.dw-msg{background:#fff;border:2px solid #e9d5ff;border-radius:12px;padding:6px 12px;animation:dwPop .4s ease backwards;text-align:center}
.dw-msg .w{font-weight:900;letter-spacing:2px;color:#6d28d9;font-size:16px}
.dw-msg .n{font-size:11px;color:#64748b;font-family:'JetBrains Mono',monospace}
.dw-verdict{margin-top:10px;font-weight:800;font-size:15px;padding:8px 14px;border-radius:12px;display:inline-block}
.dw-verdict.y{background:#dcfce7;color:#166534}.dw-verdict.n{background:#fef3c7;color:#92400e}
.dw-chal{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
.dw-ch{background:#fff;border:2px solid #e9d5ff;border-radius:14px;padding:10px;text-align:center;cursor:pointer;transition:all .2s;position:relative}
.dw-ch:hover{transform:translateY(-4px) rotate(-1deg);border-color:#a855f7;box-shadow:0 8px 18px rgba(124,58,237,.25)}
.dw-ch .s{font-family:'JetBrains Mono',monospace;font-weight:900;font-size:17px;color:#6d28d9;word-break:break-all}
.dw-ch .t{font-size:12px;font-weight:700;color:#334155}
.dw-ch .h{font-size:11px;color:#64748b}
.dw-ch.done:after{content:'✅';position:absolute;top:-10px;right:-8px;font-size:20px}
.dw-ch.cur{border-color:#db2777;background:#fdf2f8}
.dw-conf{position:fixed;top:-12px;width:9px;height:14px;z-index:9999;pointer-events:none;border-radius:2px;animation:dwConf linear forwards}
@keyframes dwBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes dwJump{0%,100%{transform:translateY(0)}40%{transform:translateY(-22px) scale(1.15) rotate(-8deg)}}
@keyframes dwShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px) rotate(-4deg)}50%{transform:translateX(7px) rotate(4deg)}75%{transform:translateX(-4px)}}
@keyframes dwTilt{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
@keyframes dwPop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}
@keyframes dwSlide{from{transform:translateX(-10px);opacity:0}to{transform:none;opacity:1}}
@keyframes dwGlow{0%,100%{box-shadow:0 0 0 0 rgba(219,39,119,.6)}50%{box-shadow:0 0 0 8px rgba(219,39,119,0)}}
@keyframes dwConf{to{transform:translateY(105vh) rotate(720deg);opacity:.8}}
@media(max-width:768px){.dw-row,.dw-grid{grid-template-columns:1fr}.dw-chal{grid-template-columns:repeat(2,1fr)}}
`;
    document.head.appendChild(s);
}

const __DW_CODE = [
    '<span class="kw">def</span> <span class="fn">numDecodings</span>(s):',
    '    n = <span class="fn">len</span>(s)',
    '    dp = [<span class="nm">0</span>] * (n + 1)',
    '    dp[0] = <span class="nm">1</span>        <span class="cm"># empty message: 1 way</span>',
    '    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(1, n + 1):',
    '        <span class="kw">if</span> s[i-1] != <span class="st">\'0\'</span>:           <span class="cm"># 🍬 1-digit</span>',
    '            dp[i] += dp[i-1]',
    '        <span class="kw">if</span> i &gt;= 2 <span class="kw">and</span> <span class="st">\'10\'</span> &lt;= s[i-2:i] &lt;= <span class="st">\'26\'</span>:  <span class="cm"># 🍔 2-digit</span>',
    '            dp[i] += dp[i-2]',
    '    <span class="kw">return</span> dp[n]'
];

function getLetter(number) {
    return number >= 1 && number <= 26 ? String.fromCharCode(64 + number) : '?';
}
function __dwLine(k) { document.querySelectorAll('.dw-code .ln').forEach((l, x) => l.classList.toggle('on', x === k)); }
function __dwSay(t, mood) {
    const b = __dw.el('dwBubble'), f = __dw.el('dwFace'); if (!b) return;
    b.innerHTML = t; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    f.className = 'dw-face' + (mood ? ' ' + mood : '');
    f.textContent = mood === 'sad' ? '😱' : mood === 'happy' ? '😎' : mood === 'think' ? '🧐' : '🕵️';
}
function __dwLog(h, c) {
    const l = __dw.el('dwLog'); if (!l) return;
    if (l.dataset.empty) { l.innerHTML = ''; delete l.dataset.empty; }
    l.insertAdjacentHTML('beforeend', `<div class="${c || ''}">${h}</div>`); l.scrollTop = l.scrollHeight;
}
function __dwConfetti(n) {
    for (let i = 0; i < n; i++) {
        const c = document.createElement('div'); c.className = 'dw-conf';
        c.style.left = Math.random() * 100 + 'vw'; c.style.background = __dw.cols[i % __dw.cols.length];
        c.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
        document.body.appendChild(c); setTimeout(() => c.remove(), 3800);
    }
}
function __dwLit(nums) {
    document.querySelectorAll('.dw-abc span').forEach(sp => sp.classList.toggle('lit', nums.includes(+sp.dataset.n)));
}
function __dwPopOn(idx, cls, text) {
    const d = __dw.el('dwD' + idx); if (!d) return;
    const p = document.createElement('div'); p.className = 'dw-pop ' + cls; p.innerHTML = text; d.appendChild(p);
}
function __dwClear() {
    document.querySelectorAll('.dw-digit').forEach(d => d.classList.remove('one', 'two', 'bad'));
    document.querySelectorAll('.dw-pop').forEach(p => p.remove());
    document.querySelectorAll('.dw-cell').forEach(c => c.classList.remove('src1', 'src2', 'cur'));
    __dwLit([]);
}
// Fly a number from one dp cell to another
function __dwFly(from, to, val, color) {
    const a = __dw.el('dwC' + from), b = __dw.el('dwC' + to);
    if (!a || !b) return Promise.resolve();
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    const f = document.createElement('div'); f.className = 'dw-fly';
    f.style.background = color; f.style.color = '#0f172a'; f.textContent = '+' + val;
    f.style.left = (ra.left + ra.width / 2 - 16) + 'px'; f.style.top = (ra.top - 6) + 'px';
    document.body.appendChild(f);
    const dx = rb.left - ra.left, up = -50;
    return f.animate([
        { transform: 'translate(0,0) scale(1)' },
        { transform: `translate(${dx / 2}px,${up}px) scale(1.3)` },
        { transform: `translate(${dx}px,0) scale(.8)`, opacity: .4 }
    ], { duration: 800 / __dw.speed, easing: 'ease-in-out' }).finished.then(() => f.remove()).catch(() => f.remove());
}
function __dwSet(k, v) {
    const c = __dw.el('dwC' + k); if (!c) return;
    c.querySelector('.v').textContent = v;
    c.classList.toggle('zero', v === 0);
    c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
}
// All decodings (capped) for the reveal
function generateExampleDecodings(input, cap) {
    const out = [];
    (function go(i, cur) {
        if (out.length >= (cap || 5)) return;
        if (i === input.length) { out.push([...cur]); return; }
        if (input[i] !== '0') { cur.push(+input[i]); go(i + 1, cur); cur.pop(); }
        if (i + 1 < input.length) {
            const t = +input.slice(i, i + 2);
            if (t >= 10 && t <= 26) { cur.push(t); go(i + 2, cur); cur.pop(); }
        }
    })(0, []);
    return out.map(d => ({ letters: d.map(getLetter).join(''), numbers: d.join(', ') }));
}

// NEW: Show Decode Ways Visualization (redesigned)
function showDecodeWaysVisualization(input) {
    __dwStyles();
    __dw.input = input; __dw.mode = 'play'; __dw.waiter = null; __dw.running = false; __dw.guess = null;
    __dw.gen = (__dw.gen || 0) + 1; __dw.finished = false;
    const n = input.length;
    const c = document.createElement('div');
    c.className = 'decode-container dw';
    c.innerHTML = `
      <div class="dw-hero">
        <div class="dw-face" id="dwFace" title="Agent Dee reporting!">🕵️</div>
        <div style="position:relative;z-index:1">
          <h4>Decode Ways <span class="dw-tag">LeetCode 91</span></h4>
          <div style="opacity:.85;font-size:13px">Top-secret message intercepted: <b style="font-family:'JetBrains Mono',monospace;color:#facc15">"${input}"</b></div>
          <div class="dw-bubble" id="dwBubble">Agent <b>Dee</b> here 🕶️. Spies swapped letters for numbers (A=1 … Z=26).
          But nobody wrote down where one letter ends and the next begins! How many secret messages could this be? <b>Guess first, then press Play!</b></div>
        </div>
      </div>

      <div class="dw-row">
        <div class="dw-card">
          <h6>🍬 Bite 1 digit</h6>
          <div class="dw-rule">Take <b class="k">s[i-1]</b> alone if it's <b>1–9</b>.</div>
          <div class="dw-rule">Then all ways for the rest still work → <b class="k">+ dp[i-1]</b></div>
          <div class="dw-rule" style="color:#b91c1c">💣 A lonely <b>0</b> is a bomb — no letter!</div>
        </div>
        <div class="dw-card">
          <h6>🍔 Bite 2 digits</h6>
          <div class="dw-rule">Take <b class="k">s[i-2:i]</b> if it's <b>10–26</b>.</div>
          <div class="dw-rule">Every way for 2 digits back works → <b class="k">+ dp[i-2]</b></div>
          <div class="dw-rule" style="color:#b91c1c">🚫 "05" or "27" are not letters.</div>
        </div>
        <div class="dw-card">
          <h6>🔤 Spy alphabet</h6>
          <div class="dw-abc">${Array.from({ length: 26 }, (_, k) => `<span data-n="${k + 1}"><b>${getLetter(k + 1)}</b>${k + 1}</span>`).join('')}</div>
        </div>
      </div>

      <div class="dw-guess" id="dwGuessBox">
        <b style="color:#6d28d9">🎯 Your prediction:</b> how many ways can "<b>${input}</b>" be decoded?
        <input type="number" min="0" id="dwGuess" placeholder="?">
        <button class="dw-btn o" id="dwLock">🔒 Lock it in</button>
        <span id="dwGuessMsg" style="font-size:13px;color:#64748b">No pressure… Agent Dee is watching 👀</span>
      </div>

      <div class="dw-ctrl">
        <button class="dw-btn p" id="dwPlay">▶ Play</button>
        <button class="dw-btn s" id="dwNext">⏭ Step</button>
        <div class="dw-speed" id="dwSpeed"><button data-s="0.5">0.5×</button><button data-s="1" class="on">1×</button><button data-s="2">2×</button><button data-s="4">4×</button></div>
        <button class="dw-btn o" id="continueAfterDecode">↩ Return to Array</button>
      </div>

      <div class="dw-stage">
        <div class="dw-stage-t"><span>🛰️ Decoding Console</span>
          <span class="dw-legend"><span style="color:#22d3ee">■ 1-digit bite (+dp[i-1])</span><span style="color:#f472b6">■ 2-digit bite (+dp[i-2])</span><span style="color:#fca5a5">■ dead end</span></span></div>
        <div class="dw-strip" id="dwStrip">
          ${[...input].map((d, k) => `<div class="dw-digit ${d === '0' ? 'zero' : ''}" id="dwD${k}">${d}<small>s[${k}]</small></div>`).join('')}
        </div>
        <div class="dw-dpwrap">
          <div class="dw-dplabel">dp[i] = number of ways to decode the first i digits</div>
          <div class="dw-dp">${Array.from({ length: n + 1 }, (_, k) => `<div class="dw-cell" id="dwC${k}"><div class="v">${k === 0 ? 1 : '·'}</div><small>dp[${k}]</small></div>`).join('')}</div>
        </div>
        <div class="dw-sum" id="dwSum">dp[0] = 1 → an empty message has exactly one decoding: say nothing 🤐</div>
      </div>

      <div class="dw-grid">
        <div class="dw-code"><div class="hd">PYTHON · SYNCED WITH AGENT DEE</div>
          ${__DW_CODE.map(l => `<div class="ln">${l}</div>`).join('')}
        </div>
        <div class="dw-card">
          <h6>📡 Mission log</h6>
          <div class="dw-log" id="dwLog" data-empty="1"><div style="border:0;background:none;color:#94a3b8;font-style:italic">Agent Dee's notes will appear here…</div></div>
        </div>
      </div>

      <div id="dwFinal"></div>

      <div class="dw-card" style="margin-bottom:14px">
        <h6>🔥 Challenge Zone — crack 5 more codes!</h6>
        <div style="font-size:13px;color:#475569;margin-bottom:10px">Pick a mission, predict the answer, and see if you can beat Agent Dee. Collect all five ✅!</div>
        <div class="dw-chal">${__dw.challenges.map((ch, k) => `
          <div class="dw-ch ${__dw.solved[ch.s] ? 'done' : ''} ${ch.s === input ? 'cur' : ''}" data-s="${ch.s}">
            <div class="t">#${k + 1} ${ch.title}</div><div class="s">"${ch.s}"</div><div class="h">${ch.hint}</div>
          </div>`).join('')}</div>
        <div id="dwBadge" style="text-align:center;margin-top:10px;font-weight:800;color:#6d28d9"></div>
      </div>
    `;
    const main = document.getElementById('arrayContainer');
    main.innerHTML = '';
    main.appendChild(c);
    __dwBadge();

    __dw.el('dwLock').addEventListener('click', () => {
        const v = parseInt(__dw.el('dwGuess').value);
        if (isNaN(v) || v < 0) { __dw.el('dwGuessMsg').textContent = 'Type a number first, agent!'; return; }
        __dw.guess = v;
        __dw.el('dwGuess').disabled = true; __dw.el('dwLock').disabled = true;
        __dw.el('dwGuessMsg').innerHTML = `Locked: <b>${v}</b> 🔒 Now press <b>Play</b>!`;
        __dwSay(`Bold guess: <b>${v}</b>! Let's see if you're spy material… 🕶️`, 'think');
    });
    __dw.el('dwPlay').addEventListener('click', () => {
        if (__dw.finished) return showDecodeWaysVisualization(input); // replay, prediction unlocked
        __dw.mode = 'play';
        if (__dw.waiter) { const w = __dw.waiter; __dw.waiter = null; __dw.el('dwNext').classList.remove('glow'); w(); }
        if (!__dw.running) performDecodeWaysAlgorithm(input);
    });
    __dw.el('dwNext').addEventListener('click', () => {
        __dw.mode = 'step';
        if (__dw.waiter) { const w = __dw.waiter; __dw.waiter = null; __dw.el('dwNext').classList.remove('glow'); w(); }
        else if (!__dw.running) performDecodeWaysAlgorithm(input);
    });
    __dw.el('continueAfterDecode').addEventListener('click', returnToOriginalAfterDecode);
    __dw.el('dwFace').addEventListener('click', () => __dwSay(['This message will self-destruct… just kidding 😜', 'Zero is the villain of this story 💣', 'Psst: dp[i] only needs dp[i-1] and dp[i-2]!', 'All 1s? The answer is a Fibonacci number 🐇'][Math.floor(Math.random() * 4)], 'happy'));
    __dw.el('dwSpeed').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        __dw.speed = parseFloat(b.dataset.s);
        __dw.el('dwSpeed').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    }));
    c.querySelectorAll('.dw-ch').forEach(card => card.addEventListener('click', () => {
        decodeWaysInput.value = card.dataset.s;
        showDecodeWaysVisualization(card.dataset.s);
        document.getElementById('arrayContainer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
}

function __dwBadge() {
    const b = __dw.el('dwBadge'); if (!b) return;
    const k = __dw.challenges.filter(ch => __dw.solved[ch.s]).length;
    b.innerHTML = k === 5 ? '🏅 MASTER CODE BREAKER — all 5 missions cracked!' : `Missions cracked: ${k} / 5`;
}

// Kept for compatibility
function displayInputString() {}
function initializeDPArrayDisplay() {}
function performMainDecodeAlgorithm() {}

// NEW: Perform Decode Ways Algorithm (redesigned)
async function performDecodeWaysAlgorithm(input) {
    if (__dw.running) return;
    __dw.running = true;
    const gen = __dw.gen;
    const current = () => { if (gen !== __dw.gen) throw 'replaced'; };
    const gate = async ms => { await __dw.gate(ms); current(); };
    const sleep = async ms => { await __dw.sleep(ms); current(); };
    const fly = async (...args) => { await __dwFly(...args); current(); };
    const pb = __dw.el('dwPlay'); if (pb) pb.textContent = '▶ Decoding…';
    const lock = __dw.el('dwLock'); if (lock && __dw.guess === null) { lock.disabled = true; __dw.el('dwGuess').disabled = true; __dw.el('dwGuessMsg').textContent = 'No guess this time — next mission, try predicting! 😉'; }
    const s = input, n = s.length;
    const dp = new Array(n + 1).fill(0); dp[0] = 1;
    const sum = () => __dw.el('dwSum');
    try {
        __dwLine(3); __dwLog('dp[0] = 1 — the empty message decodes one way (do nothing!)', 'y');
        await gate(900);
        for (let i = 1; i <= n; i++) {
            __dwClear();
            __dwLine(4);
            __dw.el('dwC' + i).classList.add('cur');
            for (let k = 0; k < i - 1; k++) __dw.el('dwD' + k).classList.add('done');
            __dwSay(`Cracking the first <b>${i}</b> digit${i > 1 ? 's' : ''}: "<b>${s.slice(0, i)}</b>". Which bites end at s[${i - 1}]? 🧐`, 'think');
            sum().innerHTML = `dp[${i}] = <span class="c">?</span> + <span class="m">?</span>`;
            await gate(800);

            // 1-digit bite
            __dwLine(5);
            const d1 = s[i - 1];
            let one = 0, two = 0;
            __dw.el('dwD' + (i - 1)).classList.remove('done');
            if (d1 !== '0') {
                __dw.el('dwD' + (i - 1)).classList.add('one');
                __dwPopOn(i - 1, 'g', `🍬 ${d1} → ${getLetter(+d1)}`);
                __dwLit([+d1]);
                await gate(700);
                __dwLine(6);
                __dw.el('dwC' + (i - 1)).classList.add('src1');
                one = dp[i - 1];
                await fly(i - 1, i, one, '#22d3ee');
                __dwLog(`🍬 "${d1}" → <b>${getLetter(+d1)}</b>: every way for dp[${i - 1}] gets a ${getLetter(+d1)} stuck on the end → <b>+${one}</b><br><code>dp[${i}] = 0 + dp[${i - 1}] = 0 + ${one} = ${one}</code>`, 'c');
            } else {
                __dw.el('dwD' + (i - 1)).classList.add('bad');
                __dwPopOn(i - 1, 'r', '💣 0 alone? BOOM');
                __dwSay('A lonely <b>0</b>! There is no letter #0… 💣 No single bite here!', 'sad');
                __dwLog(`💣 s[${i - 1}] = "0" can't be a letter by itself → +0<br><code>dp[${i}] stays 0</code>`, 'r');
                await gate(900);
            }
            sum().innerHTML = `dp[${i}] = <span class="c">${one}</span> + <span class="m">?</span>`;

            // 2-digit bite
            __dwLine(7);
            if (i >= 2) {
                const pair = s.slice(i - 2, i), pv = +pair;
                __dw.el('dwD' + (i - 2)).classList.remove('done');
                await sleep(250);
                document.querySelectorAll('.dw-pop').forEach(p => p.remove());
                if (pair >= '10' && pair <= '26') {
                    __dw.el('dwD' + (i - 2)).classList.add('two'); __dw.el('dwD' + (i - 1)).classList.remove('one', 'bad'); __dw.el('dwD' + (i - 1)).classList.add('two');
                    __dwPopOn(i - 2, 'm', `🍔 ${pair} → ${getLetter(pv)}`);
                    __dwLit([pv]);
                    await gate(700);
                    __dwLine(8);
                    __dw.el('dwC' + (i - 2)).classList.add('src2');
                    two = dp[i - 2];
                    await fly(i - 2, i, two, '#f472b6');
                    __dwLog(`🍔 "${pair}" → <b>${getLetter(pv)}</b>: every way for dp[${i - 2}] gets a ${getLetter(pv)} → <b>+${two}</b><br><code>dp[${i}] = ${one} + dp[${i - 2}] = ${one} + ${two} = ${one + two}</code>`, 'm');
                } else {
                    __dw.el('dwD' + (i - 2)).classList.add('bad');
                    __dwPopOn(i - 2, 'r', `🚫 "${pair}" isn't 10–26`);
                    __dwLog(`🚫 "${pair}" is not between 10 and 26 → +0<br><code>dp[${i}] stays ${one}</code>`, 'r');
                    await gate(800);
                }
            } else {
                __dwLog(`Only one digit so far — no 2-digit bite possible.<br><code>dp[1] stays ${one}</code>`, 'y');
            }

            dp[i] = one + two;
            __dwLog(`✅ <code>dp[${i}] = ${one} (1-digit) + ${two} (2-digit) = ${dp[i]}</code>`, 'y');
            __dwSet(i, dp[i]);
            sum().innerHTML = `dp[${i}] = <span class="c">${one}</span> + <span class="m">${two}</span> = <span class="t">${dp[i]}</span>`;
            if (dp[i] === 0) {
                __dwSay(`dp[${i}] = 0 😱 This prefix can't be decoded at all — mission in danger!`, 'sad');
                __dwLog(`☠️ dp[${i}] = 0 — dead end`, 'r');
            } else {
                __dwSay(`dp[${i}] = <b>${one}</b> + <b>${two}</b> = <b>${dp[i]}</b> secret message${dp[i] > 1 ? 's' : ''} so far 😎`, 'happy');
            }
            await gate(1000);
        }
        __dwClear(); __dwLine(9);
        __dwLog(`🏁 <code>return dp[${n}] = ${dp[n]}</code>`, 'y');
        __dw.el('dwC' + n).classList.add('cur');
        __dwFinish(dp[n]);
    } catch (e) { /* closed or replaced mid-way */ }
    if (gen === __dw.gen) __dw.running = false;
}

function __dwFinish(ans) {
    const s = __dw.input, fin = __dw.el('dwFinal'); if (!fin) return;
    const pb = __dw.el('dwPlay'), nb = __dw.el('dwNext');
    __dw.finished = true;
    if (pb) { pb.textContent = '↺ Try again'; pb.disabled = false; }
    if (nb) nb.disabled = true;
    const ex = generateExampleDecodings(s, 12);
    let verdict = '';
    if (__dw.guess !== null) {
        verdict = __dw.guess === ans
            ? `<div class="dw-verdict y">🎯 You guessed ${__dw.guess} — PERFECT! You're officially spy material 🕶️</div>`
            : `<div class="dw-verdict n">You guessed ${__dw.guess}, the answer is ${ans}. ${__dw.guess < ans ? 'Sneaky codes hide more ways than you think!' : 'Those zeros and big pairs killed some ways!'} Try another mission 👇</div>`;
    }
    fin.innerHTML = `
      <div class="dw-final">
        <h5>${ans > 0 ? '🔓 Code cracked!' : '💥 Impossible message!'}</h5>
        <div class="dw-big">${ans}</div>
        <div style="color:#475569">way${ans === 1 ? '' : 's'} to decode "<b>${s}</b>"</div>
        ${verdict}
        ${ans > 0 ? `<div class="dw-msgs">${ex.map((e, k) => `<div class="dw-msg" style="animation-delay:${k * 0.1}s"><div class="w">${e.letters}</div><div class="n">${e.numbers}</div></div>`).join('')}</div>
        ${ans > ex.length ? `<div style="font-size:12px;color:#64748b;margin-top:6px">…and ${ans - ex.length} more secret messages!</div>` : ''}`
        : `<div style="margin-top:8px;color:#991b1b">A zero with nothing valid in front of it (like "0", "30" or "100") breaks every possible message.</div>`}
        <div style="font-size:12.5px;color:#475569;margin-top:10px">⏱ Time: O(n) · 💾 Space: O(n) — can be O(1) with just two variables!</div>
      </div>`;
    if (ans > 0) { __dwSay(`Mission complete! <b>${ans}</b> possible message${ans === 1 ? '' : 's'}. Ready for the Challenge Zone? 🔥`, 'happy'); __dwConfetti(55); }
    else __dwSay('Kaboom 💥 That message can\'t be decoded at all. The zero got us!', 'sad');

    if (__dw.challenges.some(c => c.s === s)) {
        __dw.solved[s] = true;
        document.querySelectorAll('.dw-ch').forEach(c => { if (__dw.solved[c.dataset.s]) c.classList.add('done'); });
        __dwBadge();
        if (__dw.challenges.every(c => __dw.solved[c.s])) __dwConfetti(120);
    }
    fin.scrollIntoView({ behavior: 'smooth', block: 'center' });
    _notify.success(`Decode Ways: ${ans}`);
}

// NEW: Return to Original after Decode Ways
function returnToOriginalAfterDecode() {
    // Reset to original array
    myArray = [...originalArrayForDecodeWays];
    originalArrayForDecodeWays = [];
    
    // Remove decode visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isDecodeWaysRunning = false;
    
    // Clear input
    decodeWaysInput.value = '';
    
    _oplog.info('Decode Ways algorithm completed - returned to original array');
    _notify.success('Returned to original array after Decode Ways algorithm');
}
// NEW: Partition Equal Subset Sum Handler
function handlePartitionEqualSubsetSum() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    if (isPartitionEqualRunning) {
        _notify.warning('Partition operation is already in progress');
        return;
    }
    
    // Check if all elements are numbers
    let allNumbers = true;
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (isNaN(num)) {
            allNumbers = false;
            break;
        }
    }
    
    if (!allNumbers) {
        _notify.danger('Partition Equal Subset Sum requires all elements to be numbers');
        return;
    }
    
    // Store original array
    originalArrayForPartitionEqual = [...myArray];
    isPartitionEqualRunning = true;
    
    // Show partition visualization
    showPartitionEqualVisualization();
}

// NEW: Show Partition Equal Visualization
function showPartitionEqualVisualization() {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Partition Equal Subset Sum Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalPartitionEqualArray"></div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Total Sum</div>
            <div class="stats-value" id="totalSumValue">0</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Target Sum (Total/2)</div>
            <div class="stats-value" id="targetSumValue">0</div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Dynamic Programming Table</div>
            <div class="partition-table" id="dpTableContainer"></div>
        </div>
        
        <div class="partition-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Check if array can be partitioned into two subsets with equal sum</p>
            <p class="mb-0" id="partitionEqualExplanation">Initializing partition algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="partitionEqualStepsContainer">
            <h6 class="text-center">Partition Steps (Dynamic Programming)</h6>
            <div class="steps-container" id="partitionEqualSteps"></div>
        </div>
        
        <div class="mt-3" id="partitionEqualResultContainer" style="display: none;">
            <h6 class="text-center">Partition Result</h6>
            <div class="stats-card">
                <div>Can Partition?</div>
                <div class="stats-value" id="partitionEqualResult">Checking...</div>
            </div>
            <div class="mt-2" id="partitionEqualSubsetsContainer"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPartitionEqual" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayForPartitionEqual, 'originalPartitionEqualArray');
    
    performPartitionEqualAlgorithm();
}

// NEW: Perform Partition Equal Algorithm with Animation
function performPartitionEqualAlgorithm() {
    const originalContainer = document.getElementById('originalPartitionEqualArray');
    const totalSumValue = document.getElementById('totalSumValue');
    const targetSumValue = document.getElementById('targetSumValue');
    const dpTableContainer = document.getElementById('dpTableContainer');
    const explanation = document.getElementById('partitionEqualExplanation');
    const stepsContainer = document.getElementById('partitionEqualSteps');
    const resultContainer = document.getElementById('partitionEqualResultContainer');
    const partitionResult = document.getElementById('partitionEqualResult');
    const subsetsContainer = document.getElementById('partitionEqualSubsetsContainer');
    const continueButton = document.getElementById('continueAfterPartitionEqual');
    
    const nums = originalArrayForPartitionEqual.map(val => parseFloat(val));
    const totalSum = nums.reduce((sum, num) => sum + num, 0);
    
    // Update sum displays
    totalSumValue.textContent = totalSum;
    
    // Step 1: Check if total sum is odd
    explanation.innerHTML = "Step 1: Check if total sum is even";
    stepsContainer.innerHTML += `
        <div class="algorithm-step">
            <strong>Step 1:</strong> Total sum = ${totalSum}
        </div>
    `;
    
    setTimeout(() => {
        if (totalSum % 2 !== 0) {
            explanation.innerHTML = `Step 1: Total sum ${totalSum} is odd → Cannot partition equally`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Result:</strong> Total sum ${totalSum} is odd → Partition impossible
                </div>
            `;
            
            partitionResult.textContent = "NO (Odd total sum)";
            partitionResult.style.color = "var(--danger-color)";
            resultContainer.style.display = "block";
            
            continueButton.style.display = "block";
            setTimeout(() => {
                returnToOriginalAfterPartitionEqual();
            }, 20000);
            
            continueButton.addEventListener('click', returnToOriginalAfterPartitionEqual);
            return;
        }
        
        const target = totalSum / 2;
        targetSumValue.textContent = target;
        
        explanation.innerHTML = `Step 2: Target sum = Total sum / 2 = ${target}`;
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step 2:</strong> Target sum = ${totalSum} / 2 = ${target}
            </div>
        `;
        
        // Initialize DP table
        setTimeout(() => {
            explanation.innerHTML = "Step 3: Initialize DP table";
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step 3:</strong> Initialize DP table (0 to ${target})
                </div>
            `;
            
            // Create DP table visualization
            dpTableContainer.innerHTML = '';
            for (let i = 0; i <= target; i++) {
                const cell = document.createElement('div');
                cell.className = 'partition-cell';
                cell.textContent = i;
                if (i === 0) {
                    cell.classList.add('target');
                    cell.textContent = "0 ✓";
                }
                dpTableContainer.appendChild(cell);
            }
            
            // Initialize DP array
            const dp = new Array(target + 1).fill(false);
            dp[0] = true;
            
            let currentNumIndex = 0;
            
            function processNextNumber() {
                if (currentNumIndex >= nums.length) {
                    // All numbers processed
                    explanation.innerHTML = `Step 5: Check if target ${target} is achievable`;
                    
                    // Highlight target cell
                    const dpCells = dpTableContainer.querySelectorAll('.partition-cell');
                    const targetCell = dpCells[target];
                    
                    setTimeout(() => {
                        if (dp[target]) {
                            targetCell.classList.add('possible');
                            targetCell.textContent = `${target} ✓`;
                            
                            explanation.innerHTML = `<strong>Success!</strong> Target sum ${target} is achievable`;
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step active">
                                    <strong>Result:</strong> Target ${target} is achievable → Partition POSSIBLE
                                </div>
                            `;
                            
                            partitionResult.textContent = "YES";
                            partitionResult.style.color = "var(--success-color)";
                            
                            // Find and display subsets
                            findAndDisplayPartitionSubsets(nums, target);
                            
                        } else {
                            targetCell.classList.add('impossible');
                            targetCell.textContent = `${target} ✗`;
                            
                            explanation.innerHTML = `<strong>Failed!</strong> Target sum ${target} is NOT achievable`;
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step active">
                                    <strong>Result:</strong> Target ${target} is NOT achievable → Partition IMPOSSIBLE
                                </div>
                            `;
                            
                            partitionResult.textContent = "NO";
                            partitionResult.style.color = "var(--danger-color)";
                        }
                        
                        resultContainer.style.display = "block";
                        continueButton.style.display = "block";
                        
                        // Auto-return after 20 seconds
                        setTimeout(() => {
                            returnToOriginalAfterPartitionEqual();
                        }, 20000);
                        
                        continueButton.addEventListener('click', returnToOriginalAfterPartitionEqual);
                    }, 1000);
                    
                    return;
                }
                
                const num = nums[currentNumIndex];
                explanation.innerHTML = `Step 4: Processing number ${num} (index ${currentNumIndex})`;
                
                // Highlight current number in original array
                const originalElements = originalContainer.querySelectorAll('.array-element');
                originalElements[currentNumIndex].querySelector('.element-value').classList.add('partition-current');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step 4.${currentNumIndex + 1}:</strong> Process number ${num}
                    </div>
                `;
                
                setTimeout(() => {
                    // Process DP backwards
                    let updates = [];
                    
                    // Find which sums can be formed
                    for (let i = target; i >= num; i--) {
                        if (dp[i - num] && !dp[i]) {
                            dp[i] = true;
                            updates.push(i);
                        }
                    }
                    
                    // Highlight updated cells in DP table
                    const dpCells = dpTableContainer.querySelectorAll('.partition-cell');
                    updates.forEach(sum => {
                        setTimeout(() => {
                            dpCells[sum].classList.add('possible');
                            dpCells[sum].textContent = `${sum} ✓`;
                            
                            // Show which sum contributed
                            const originalCell = dpCells[sum - num];
                            if (originalCell) {
                                originalCell.style.boxShadow = '0 0 10px var(--warning-color)';
                                setTimeout(() => {
                                    originalCell.style.boxShadow = '';
                                }, 1000);
                            }
                        }, (updates.indexOf(sum) * 300));
                    });
                    
                    // Remove highlight from current number
                    setTimeout(() => {
                        originalElements[currentNumIndex].querySelector('.element-value').classList.remove('partition-current');
                        currentNumIndex++;
                        processNextNumber();
                    }, updates.length * 300 + 500);
                    
                }, 1000);
            }
            
            // Start processing numbers
            processNextNumber();
            
        }, 1000);
        
    }, 1000);
}

// NEW: Find and display partition subsets
function findAndDisplayPartitionSubsets(nums, target) {
    const subsetsContainer = document.getElementById('partitionEqualSubsetsContainer');
    
    // Find one possible subset that sums to target
    const n = nums.length;
    const dp = new Array(target + 1).fill(false);
    const elementUsed = new Array(n).fill(false);
    dp[0] = true;
    
    // Build DP table
    for (let i = 0; i < n; i++) {
        for (let j = target; j >= nums[i]; j--) {
            if (dp[j - nums[i]] && !dp[j]) {
                dp[j] = true;
            }
        }
    }
    
    // Backtrack to find subset
    let remaining = target;
    const subset1 = [];
    const subset2 = [];
    const used = new Array(n).fill(false);
    
    for (let i = n - 1; i >= 0; i--) {
        if (remaining >= nums[i] && dp[remaining - nums[i]]) {
            subset1.push(nums[i]);
            used[i] = true;
            remaining -= nums[i];
        }
    }
    
    // Remaining elements go to subset2
    for (let i = 0; i < n; i++) {
        if (!used[i]) {
            subset2.push(nums[i]);
        }
    }
    
    // Display subsets
    subsetsContainer.innerHTML = `
        <div class="mt-3">
            <h6>Example Partition:</h6>
            <div class="row">
                <div class="col-md-6">
                    <div class="stats-card">
                        <div>Subset 1 (Sum = ${target})</div>
                        <div class="stats-value">${subset1.join(' + ')} = ${target}</div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="stats-card">
                        <div>Subset 2 (Sum = ${target})</div>
                        <div class="stats-value">${subset2.join(' + ')} = ${target}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// NEW: Return to Original after Partition Equal
function returnToOriginalAfterPartitionEqual() {
    // Reset to original array
    myArray = [...originalArrayForPartitionEqual];
    originalArrayForPartitionEqual = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPartitionEqualRunning = false;
    
    _oplog.info('Partition Equal Subset Sum completed - returned to original array');
    _notify.success('Returned to original array after partition operation');
}
// NEW: Target Sum Handler
function handleTargetSum() {
    const target = parseInt(targetSumInput.value);
    
    if (isNaN(target)) {
        _notify.danger('Please enter a valid target sum');
        targetSumInput.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Check if array contains numbers
    let allNumbers = true;
    let numericArray = [];
    
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (isNaN(num)) {
            allNumbers = false;
            break;
        }
        numericArray.push(num);
    }
    
    if (!allNumbers) {
        _notify.danger('Target sum operation requires all array elements to be numbers');
        return;
    }
    
    if (isTargetSumRunning) {
        _notify.warning('A target sum operation is already in progress');
        return;
    }
    
    isTargetSumRunning = true;
    
    // Store original array
    originalArrayForTargetSum = [...myArray];
    
    // Start target sum visualization
    showTargetSumVisualization(numericArray, target);
}
// NEW: Target Sum Handler
function handleTargetSum() {
    const target = parseInt(targetSumInput.value);
    
    if (isNaN(target)) {
        _notify.danger('Please enter a valid target sum');
        targetSumInput.focus();
        return;
    }
    
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Check if array contains numbers
    let allNumbers = true;
    let numericArray = [];
    
    for (let i = 0; i < myArray.length; i++) {
        const num = parseFloat(myArray[i]);
        if (isNaN(num)) {
            allNumbers = false;
            break;
        }
        numericArray.push(num);
    }
    
    if (!allNumbers) {
        _notify.danger('Target sum operation requires all array elements to be numbers');
        return;
    }
    
    if (isTargetSumRunning) {
        _notify.warning('A target sum operation is already in progress');
        return;
    }
    
    isTargetSumRunning = true;
    
    // Store original array
    originalArrayForTargetSum = [...myArray];
    
    // Start target sum visualization
    showTargetSumVisualization(numericArray, target);
}
// NEW: Show Target Sum Visualization
function showTargetSumVisualization(nums, target) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Target Sum (assign + or - to get ${target})</h5>
        
        <div class="array-group">
            <div class="array-label">Array Numbers</div>
            <div class="original-array-container" id="targetSumArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Problem:</strong> Find number of ways to assign '+' or '-' to each number to get target sum = ${target}</p>
            <p class="mb-0" id="targetSumExplanation">Starting target sum calculation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="targetSumStepsContainer">
            <h6 class="text-center">Recursive DFS Steps (Memoization)</h6>
            <div class="steps-container" id="targetSumSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Total Ways Found</div>
            <div class="stats-value" id="totalWaysValue">0</div>
        </div>
        
        <div class="target-sum-results mt-3" id="targetSumResults" style="display: none;">
            <h6 class="text-center">Valid Expressions</h6>
            <div id="expressionsList" class="mt-2 text-center"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterTargetSum" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(nums.map(n => n.toString()), 'targetSumArray');
    
    performTargetSumAlgorithm(nums, target);
}

// NEW: Perform Target Sum Algorithm with Animation
function performTargetSumAlgorithm(nums, target) {
    const arrayContainer = document.getElementById('targetSumArray');
    const explanation = document.getElementById('targetSumExplanation');
    const stepsContainer = document.getElementById('targetSumSteps');
    const totalWaysValue = document.getElementById('totalWaysValue');
    const resultsContainer = document.getElementById('targetSumResults');
    const expressionsList = document.getElementById('expressionsList');
    const continueButton = document.getElementById('continueAfterTargetSum');
    
    const memo = new Map();
    targetSumResults = [];
    let stepCounter = 0;
    let totalWays = 0;
    
    // Function to generate all expressions
    function generateExpressions(currentPath) {
        if (currentPath.length === nums.length) {
            // Calculate sum of current expression
            let sum = 0;
            let expression = "";
            
            for (let i = 0; i < nums.length; i++) {
                if (currentPath[i] === '+') {
                    sum += nums[i];
                    expression += `+${nums[i]}`;
                } else {
                    sum -= nums[i];
                    expression += `-${nums[i]}`;
                }
            }
            
            // Check if matches target
            if (sum === target) {
                targetSumResults.push({
                    expression: expression.substring(1), // Remove leading +
                    sum: sum
                });
                totalWays++;
            }
            return;
        }
        
        // Try '+' for current number
        currentPath.push('+');
        generateExpressions([...currentPath]);
        currentPath.pop();
        
        // Try '-' for current number
        currentPath.push('-');
        generateExpressions([...currentPath]);
        currentPath.pop();
    }
    
    // Recursive DFS function with memoization
    async function dfs(index, currentSum, currentExpression, depth = 0) {
        stepCounter++;
        
        // Create memo key
        const memoKey = `${index}_${currentSum}`;
        
        // Check memo
        if (memo.has(memoKey)) {
            explanation.innerHTML = `Step ${stepCounter}: Memo hit! Already computed ways from index ${index} with sum ${currentSum}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${stepCounter}:</strong> Memo hit at (index=${index}, sum=${currentSum}) → ${memo.get(memoKey)} ways
                </div>
            `;
            
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            totalWaysValue.textContent = totalWays;
            
            return memo.get(memoKey);
        }
        
        if (index === nums.length) {
            // Base case: reached end of array
            if (currentSum === target) {
                explanation.innerHTML = `Step ${stepCounter}: Found match! Expression "${currentExpression}" = ${currentSum}`;
                
                // Highlight this successful path
                const elements = arrayContainer.querySelectorAll('.array-element');
                for (let i = 0; i < elements.length; i++) {
                    setTimeout(() => {
                        elements[i].querySelector('.element-value').classList.add('target-sum-match');
                    }, i * 200);
                }
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step ${stepCounter}:</strong> Found valid expression! "${currentExpression}" = ${currentSum} ✓
                    </div>
                `;
                
                // Store the valid expression
                targetSumResults.push({
                    expression: currentExpression,
                    sum: currentSum
                });
                totalWays++;
                totalWaysValue.textContent = totalWays;
                
                // Wait to show the highlight
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // Remove highlights
                for (let i = 0; i < elements.length; i++) {
                    elements[i].querySelector('.element-value').classList.remove('target-sum-match');
                }
                
                memo.set(memoKey, 1);
                return 1;
            } else {
                explanation.innerHTML = `Step ${stepCounter}: End reached with sum ${currentSum} (target is ${target})`;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${stepCounter}:</strong> End reached - sum ${currentSum} ≠ target ${target}
                    </div>
                `;
                
                memo.set(memoKey, 0);
                return 0;
            }
        }
        
        // Highlight current element being processed
        explanation.innerHTML = `Step ${stepCounter}: Processing number ${nums[index]} at index ${index} (current sum: ${currentSum})`;
        
        const elements = arrayContainer.querySelectorAll('.array-element');
        const currentElement = elements[index].querySelector('.element-value');
        currentElement.classList.add('target-sum-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step">
                <strong>Step ${stepCounter}:</strong> Processing nums[${index}] = ${nums[index]} (current sum: ${currentSum})
            </div>
        `;
        
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Wait for animation
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Try '+' option
        explanation.innerHTML = `Step ${stepCounter}+1: Trying '+' for ${nums[index]} → sum becomes ${currentSum + nums[index]}`;
        
        currentElement.classList.remove('target-sum-current');
        currentElement.classList.add('target-sum-positive');
        
        const addExpression = currentExpression ? `${currentExpression}+${nums[index]}` : `+${nums[index]}`;
        const addWays = await dfs(index + 1, currentSum + nums[index], addExpression, depth + 1);
        
        // Wait before trying '-'
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Try '-' option
        explanation.innerHTML = `Step ${stepCounter}+2: Trying '-' for ${nums[index]} → sum becomes ${currentSum - nums[index]}`;
        
        currentElement.classList.remove('target-sum-positive');
        currentElement.classList.add('target-sum-negative');
        
        const subtractExpression = currentExpression ? `${currentExpression}-${nums[index]}` : `-${nums[index]}`;
        const subtractWays = await dfs(index + 1, currentSum - nums[index], subtractExpression, depth + 1);
        
        // Remove highlight
        currentElement.classList.remove('target-sum-negative');
        
        const total = addWays + subtractWays;
        memo.set(memoKey, total);
        
        explanation.innerHTML = `Step ${stepCounter}+3: From index ${index} with sum ${currentSum}, found ${total} ways (${addWays} from +, ${subtractWays} from -)`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${total > 0 ? 'active' : ''}">
                <strong>Step:</strong> Memo[(${index},${currentSum})] = ${addWays} + ${subtractWays} = ${total} ways
            </div>
        `;
        
        return total;
    }
    
    // Start the algorithm
    dfs(0, 0, "", 0).then(() => {
        // Algorithm completed
        explanation.innerHTML = `<strong>Target Sum Algorithm Completed!</strong> Found ${totalWays} way(s) to reach target ${target}`;
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Final:</strong> Total ways to get sum ${target} = ${totalWays}
            </div>
        `;
        
        // Show results if any found
        if (targetSumResults.length > 0) {
            resultsContainer.style.display = 'block';
            expressionsList.innerHTML = '';
            
            // Show all valid expressions (limit to first 10 for display)
            const displayResults = targetSumResults.slice(0, 10);
            
            displayResults.forEach((result, idx) => {
                const expressionDiv = document.createElement('div');
                expressionDiv.className = 'target-sum-expression slide-in';
                expressionDiv.innerHTML = `${result.expression} = ${result.sum}`;
                expressionsList.appendChild(expressionDiv);
            });
            
            if (targetSumResults.length > 10) {
                const moreDiv = document.createElement('div');
                moreDiv.className = 'text-muted mt-2';
                moreDiv.textContent = `... and ${targetSumResults.length - 10} more expressions`;
                expressionsList.appendChild(moreDiv);
            }
        }
        
        continueButton.style.display = 'block';
        
        // Auto-return after 20 seconds
        setTimeout(() => {
            returnToOriginalAfterTargetSum();
        }, 20000);
        
        continueButton.addEventListener('click', returnToOriginalAfterTargetSum);
    });
}

// NEW: Return to Original after Target Sum
function returnToOriginalAfterTargetSum() {
    // Reset to original array
    myArray = [...originalArrayForTargetSum];
    originalArrayForTargetSum = [];
    targetSumResults = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isTargetSumRunning = false;
    
    // Clear input
    targetSumInput.value = '';
    
    _oplog.info('Target sum operation completed - returned to original array');
    _notify.success('Returned to original array after target sum operation');
}
// Helper function to render array in a specific container
function renderArrayInContainer(arr, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (arr.length === 0) {
        container.innerHTML = '<div class="array-empty-state"><i class="fas fa-layer-group"></i><h4>Array is Empty</h4></div>';
        return;
    }
    
    arr.forEach((value, index) => {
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
// NEW: Word Break Handler
function handleWordBreak() {
    if (isWordBreakRunning) {
        _notify.warning('Word break operation is already in progress');
        return;
    }
    
    // Show input group
    wordBreakGroup.style.display = 'block';
    wordBreakStringInput.focus();
    
    // Set example values
    wordBreakStringInput.value = 'leetcode';
    wordDictInput.value = 'leet,code';
    
    _oplog.info('Started word break problem');
    _notify.info('Enter a string and dictionary words to check word break');
}

// NEW: Perform Word Break Handler
function handlePerformWordBreak() {
    const s = wordBreakStringInput.value.trim();
    const dictStr = wordDictInput.value.trim();
    
    if (s === '') {
        _notify.danger('Please enter a string to check');
        wordBreakStringInput.focus();
        return;
    }
    
    if (dictStr === '') {
        _notify.danger('Please enter dictionary words');
        wordDictInput.focus();
        return;
    }
    
    // Parse dictionary words
    const dict = dictStr.split(',').map(word => word.trim()).filter(word => word !== '');
    
    if (dict.length === 0) {
        _notify.danger('Please enter valid dictionary words');
        wordDictInput.focus();
        return;
    }
    
    // Store original array
    originalArrayForWordBreak = [...myArray];
    
    // Set data
    wordBreakString = s;
    wordDict = dict;
    
    // Hide input group
    wordBreakGroup.style.display = 'none';
    
    // Start word break visualization
    showWordBreakVisualization();
}

// NEW: Cancel Word Break Handler
function handleCancelWordBreak() {
    wordBreakGroup.style.display = 'none';
    wordBreakStringInput.value = '';
    wordDictInput.value = '';
    
    wordBreakString = '';
    wordDict = [];
    
    _oplog.info('Cancelled word break operation');
    _notify.info('Word break operation cancelled');
}

// ===================================================================
// WORD BREAK (LeetCode 139) — redesigned "Hoppy the Frog" visualizer
// dp[i] = can Hoppy stand on lily pad i?  Hop j -> i only if s[j:i] is a word
// ===================================================================
const __wb = {
    speed: 1, mode: 'play', waiter: null, running: false,
    el(id) { return document.getElementById(id); },
    alive() { return !!document.getElementById('wbPond'); },
    sleep(ms) {
        return new Promise((res, rej) => setTimeout(() => __wb.alive() ? res() : rej('gone'), ms / __wb.speed));
    },
    // In step mode wait for "Next", in play mode just wait a beat
    gate(ms) {
        if (!__wb.alive()) return Promise.reject('gone');
        if (__wb.mode === 'step') return new Promise(res => { __wb.waiter = res; __wb.setNextGlow(true); });
        return __wb.sleep(ms);
    },
    setNextGlow(on) { const b = __wb.el('wbNext'); if (b) b.classList.toggle('glow', on); },
    cols: ['#6366f1', '#ec4899', '#14b8a6', '#f59e0b', '#8b5cf6', '#0ea5e9', '#22c55e', '#f97316']
};

function __wbStyles() {
    if (document.getElementById('wb-styles')) return;
    const s = document.createElement('style');
    s.id = 'wb-styles';
    s.textContent = `
.wb{font-family:'Segoe UI',system-ui,sans-serif;color:#1e293b;max-width:960px;margin:0 auto;padding:6px}
.wb-hero{display:flex;gap:18px;align-items:center;background:linear-gradient(135deg,#064e3b,#047857 55%,#0d9488);color:#fff;border-radius:18px;padding:18px 22px;box-shadow:0 10px 30px rgba(4,120,87,.35);position:relative;overflow:hidden}
.wb-hero:after{content:'💧';position:absolute;right:20px;top:8px;font-size:60px;opacity:.15}
.wb-face{font-size:54px;line-height:1;animation:wbBob 2.4s ease-in-out infinite;cursor:pointer;user-select:none;filter:drop-shadow(0 6px 8px rgba(0,0,0,.3))}
.wb-face.happy{animation:wbJump .7s ease 2}.wb-face.sad{animation:wbShake .5s ease 2}.wb-face.think{animation:wbTilt 1s ease-in-out infinite}
.wb-hero h4{margin:0;font-weight:800}
.wb-tag{background:#fbbf24;color:#064e3b;font-size:11px;font-weight:800;padding:3px 9px;border-radius:20px;margin-left:8px;vertical-align:middle}
.wb-bubble{margin-top:8px;background:#fff;color:#064e3b;padding:8px 14px;border-radius:14px;font-weight:600;font-size:14px;display:inline-block;position:relative}
.wb-bubble:before{content:'';position:absolute;left:-8px;top:12px;border:8px solid transparent;border-right-color:#fff;border-left:0}
.wb-bubble.pop{animation:wbPop .35s ease}
.wb-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}
.wb-card{background:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 4px 14px rgba(15,23,42,.08);border:1px solid #e2e8f0}
.wb-card h6{font-weight:800;color:#047857;margin-bottom:6px}
.wb-mono{font-family:'JetBrains Mono','Courier New',monospace}
.wb-rule{background:#ecfdf5;color:#065f46;border-radius:8px;padding:5px 10px;display:inline-block;font-weight:700;font-size:13px}
.wb-dict{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}
.wb-word{padding:6px 14px;border-radius:30px;background:#fef3c7;color:#92400e;font-weight:800;font-family:'JetBrains Mono',monospace;border:2px solid #fcd34d;transition:all .3s}
.wb-word.hit{background:#22c55e;color:#fff;border-color:#16a34a;transform:scale(1.15) rotate(-3deg);box-shadow:0 0 16px rgba(34,197,94,.6)}
.wb-word.miss{animation:wbShake .4s ease}
.wb-pondbox{background:linear-gradient(180deg,#e0f2fe,#bae6fd 60%,#7dd3fc);border-radius:18px;padding:16px 18px 12px;box-shadow:inset 0 -10px 30px rgba(14,116,144,.2),0 4px 14px rgba(15,23,42,.08);margin-bottom:14px;overflow-x:auto;position:relative}
.wb-pondtitle{display:flex;justify-content:space-between;font-weight:800;color:#075985;margin-bottom:8px}
.wb-pond{position:relative;margin:70px auto 8px;height:110px}
.wb-letter{position:absolute;top:0;height:50px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px;color:#0f172a;background:#fff;border-radius:10px;box-shadow:0 3px 8px rgba(0,0,0,.12);transition:all .3s;font-family:'JetBrains Mono',monospace}
.wb-letter .ix{position:absolute;bottom:-17px;font-size:10px;color:#0369a1;font-weight:700}
.wb-letter.done{background:#dcfce7}
.wb-letter.try{background:#fde68a;transform:translateY(-6px);box-shadow:0 8px 14px rgba(245,158,11,.4)}
.wb-letter.ok{background:#22c55e;color:#fff;transform:translateY(-6px)}
.wb-letter.bad{background:#fecaca;animation:wbShake .4s ease}
.wb-pad{position:absolute;top:66px;width:34px;height:34px;margin-left:-17px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:#fff;background:#94a3b8;border:3px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.18);transition:all .35s}
.wb-pad.yes{background:radial-gradient(circle at 35% 35%,#4ade80,#15803d)}
.wb-pad.no{background:#f87171;opacity:.75}
.wb-pad.cur{box-shadow:0 0 0 4px #fbbf24,0 0 16px #fbbf24;transform:scale(1.15)}
.wb-pad.pop{animation:wbPop .45s ease}
.wb-frog{position:absolute;top:-52px;font-size:34px;margin-left:-19px;z-index:20;transition:left .45s ease;filter:drop-shadow(0 4px 4px rgba(0,0,0,.25));pointer-events:none}
.wb-frog.sad{animation:wbShake .45s ease 2}
.wb-bracket{position:absolute;top:-14px;height:8px;border:3px solid #f59e0b;border-bottom:0;border-radius:8px 8px 0 0;transition:all .3s;z-index:5}
.wb-bracket.ok{border-color:#16a34a}.wb-bracket.bad{border-color:#ef4444}
.wb-say{position:absolute;top:-62px;transform:translateX(-50%);background:#fff;border-radius:12px;padding:4px 10px;font-weight:800;font-size:13px;white-space:nowrap;box-shadow:0 4px 10px rgba(0,0,0,.15);animation:wbPop .3s ease;z-index:25}
.wb-splash{position:absolute;top:40px;font-size:26px;transform:translateX(-50%);animation:wbBoom 1s ease forwards;z-index:30}
.wb-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:#075985;font-weight:600}
.wb-legend i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:4px;vertical-align:-1px}
.wb-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:14px;margin-bottom:14px}
.wb-code{background:#0f172a;border-radius:14px;padding:12px 0;font-family:'JetBrains Mono','Courier New',monospace;font-size:13px;color:#e2e8f0}
.wb-code .hd{color:#94a3b8;font-size:11px;padding:0 14px 6px;font-weight:700;letter-spacing:.5px}
.wb-code .ln{padding:2px 14px;white-space:pre;border-left:3px solid transparent;transition:background .2s}
.wb-code .ln.on{background:rgba(52,211,153,.18);border-left-color:#34d399}
.wb-code .kw{color:#c084fc}.wb-code .fn{color:#60a5fa}.wb-code .nm{color:#fbbf24}.wb-code .cm{color:#64748b}
.wb-vars{display:flex;gap:8px;flex-wrap:wrap;padding:8px 14px 0}
.wb-vars span{background:#1e293b;border-radius:6px;padding:2px 8px;font-size:12px;color:#a7f3d0}
.wb-log{max-height:250px;overflow:auto;display:flex;flex-direction:column;gap:6px}
.wb-log div{padding:7px 10px;border-radius:9px;background:#f8fafc;font-size:13px;animation:wbSlide .3s ease;border-left:4px solid #cbd5e1}
.wb-log .g{border-left-color:#22c55e;background:#f0fdf4}.wb-log .r{border-left-color:#ef4444;background:#fef2f2}.wb-log .y{border-left-color:#f59e0b;background:#fffbeb}
.wb-dp{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:6px}
.wb-dp div{width:44px;text-align:center;border-radius:8px;padding:4px 0;background:#f1f5f9;font-weight:800;font-size:13px;transition:all .3s}
.wb-dp div small{display:block;font-size:10px;color:#64748b;font-weight:600}
.wb-dp div.t{background:#dcfce7;color:#15803d}.wb-dp div.f{background:#fee2e2;color:#b91c1c}.wb-dp div.c{box-shadow:0 0 0 3px #fbbf24}
.wb-ctrl{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;background:#fff;border-radius:14px;padding:12px;box-shadow:0 4px 14px rgba(15,23,42,.08);margin-bottom:14px}
.wb-btn{border:none;border-radius:40px;padding:9px 18px;font-weight:700;color:#fff;cursor:pointer;transition:transform .15s;font-size:14px}
.wb-btn:hover:not(:disabled){transform:translateY(-2px)}.wb-btn:disabled{opacity:.5;cursor:not-allowed}
.wb-btn.p{background:linear-gradient(135deg,#059669,#0d9488)}.wb-btn.s{background:linear-gradient(135deg,#4f46e5,#7c3aed)}
.wb-btn.o{background:#fff;color:#047857;border:2px solid #a7f3d0}
.wb-btn.glow{animation:wbGlow 1s ease-in-out infinite}
.wb-speed{display:flex;gap:4px;background:#f1f5f9;border-radius:30px;padding:3px}
.wb-speed button{border:none;background:transparent;border-radius:30px;padding:5px 11px;font-weight:700;font-size:12px;color:#475569;cursor:pointer}
.wb-speed button.on{background:#059669;color:#fff}
.wb-final{border-radius:16px;padding:18px;text-align:center;margin-bottom:14px;animation:wbPop .5s ease}
.wb-final.win{background:linear-gradient(135deg,#ecfdf5,#d1fae5);border:2px solid #6ee7b7}
.wb-final.lose{background:linear-gradient(135deg,#fef2f2,#fee2e2);border:2px solid #fca5a5}
.wb-final h5{font-weight:800}
.wb-final .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:10px 0}
.wb-final .chips span{padding:6px 14px;border-radius:30px;color:#fff;font-weight:800;font-family:'JetBrains Mono',monospace;animation:wbPop .4s ease backwards}
.wb-conf{position:fixed;top:-12px;width:9px;height:14px;z-index:9999;pointer-events:none;border-radius:2px;animation:wbConf linear forwards}
@keyframes wbBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes wbJump{0%,100%{transform:translateY(0)}40%{transform:translateY(-22px) scale(1.15) rotate(-8deg)}}
@keyframes wbShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px) rotate(-4deg)}50%{transform:translateX(7px) rotate(4deg)}75%{transform:translateX(-4px)}}
@keyframes wbTilt{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
@keyframes wbPop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}
@keyframes wbSlide{from{transform:translateX(-10px);opacity:0}to{transform:none;opacity:1}}
@keyframes wbBoom{0%{opacity:0;transform:translateX(-50%) scale(.3)}30%{opacity:1;transform:translateX(-50%) scale(1.4)}100%{opacity:0;transform:translateX(-50%) translateY(-24px)}}
@keyframes wbGlow{0%,100%{box-shadow:0 0 0 0 rgba(124,58,237,.6)}50%{box-shadow:0 0 0 8px rgba(124,58,237,0)}}
@keyframes wbConf{to{transform:translateY(105vh) rotate(720deg);opacity:.8}}
@media(max-width:768px){.wb-row,.wb-grid{grid-template-columns:1fr}}
`;
    document.head.appendChild(s);
}

const __WB_CODE = [
    '<span class="kw">def</span> <span class="fn">wordBreak</span>(s, wordDict):',
    '    words = <span class="fn">set</span>(wordDict)',
    '    dp = [<span class="nm">False</span>] * (<span class="fn">len</span>(s) + 1)',
    '    dp[0] = <span class="nm">True</span>   <span class="cm"># Hoppy starts on pad 0</span>',
    '    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(1, <span class="fn">len</span>(s) + 1):',
    '        <span class="kw">for</span> j <span class="kw">in</span> <span class="fn">range</span>(i):',
    '            <span class="kw">if</span> dp[j] <span class="kw">and</span> s[j:i] <span class="kw">in</span> words:',
    '                dp[i] = <span class="nm">True</span>   <span class="cm"># hop j → i</span>',
    '                <span class="kw">break</span>',
    '    <span class="kw">return</span> dp[<span class="fn">len</span>(s)]'
];

function __wbLine(k) { document.querySelectorAll('.wb-code .ln').forEach((l, x) => l.classList.toggle('on', x === k)); }
function __wbVars(o) {
    const v = __wb.el('wbVars'); if (!v) return;
    v.innerHTML = Object.entries(o).map(([k, val]) => `<span>${k} = ${val}</span>`).join('');
}
function __wbSay(t, mood) {
    const b = __wb.el('wbBubble'), f = __wb.el('wbFace'); if (!b) return;
    b.innerHTML = t; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    f.className = 'wb-face' + (mood ? ' ' + mood : '');
    f.textContent = mood === 'sad' ? '😖' : mood === 'happy' ? '🤩' : mood === 'think' ? '🤔' : '🐸';
}
function __wbLog(html, cls) {
    const l = __wb.el('wbLog'); if (!l) return;
    if (l.dataset.empty) { l.innerHTML = ''; delete l.dataset.empty; }
    l.insertAdjacentHTML('beforeend', `<div class="${cls || ''}">${html}</div>`);
    l.scrollTop = l.scrollHeight;
}
function __wbConfetti(n) {
    for (let i = 0; i < n; i++) {
        const c = document.createElement('div');
        c.className = 'wb-conf';
        c.style.left = Math.random() * 100 + 'vw';
        c.style.background = __wb.cols[i % __wb.cols.length];
        c.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 3800);
    }
}

// Layout helpers
function __wbX(k) { return k * __wb.cw; }
function __wbFrogTo(k, instant) {
    const f = __wb.el('wbFrog'); if (!f) return;
    if (instant) { f.style.transition = 'none'; f.style.left = __wbX(k) + 'px'; void f.offsetWidth; f.style.transition = ''; }
    else f.style.left = __wbX(k) + 'px';
    __wb.frogAt = k;
}
function __wbHop(from, to) {
    const f = __wb.el('wbFrog'); if (!f) return Promise.resolve();
    const dx = __wbX(to) - __wbX(from);
    const h = Math.min(90, 40 + Math.abs(dx) * 0.15);
    f.style.transition = 'none';
    const anim = f.animate([
        { transform: 'translate(0,0) rotate(0)' },
        { transform: `translate(${dx * 0.5}px,-${h}px) rotate(-15deg) scale(1.15)` },
        { transform: `translate(${dx}px,0) rotate(0)` }
    ], { duration: 750 / __wb.speed, easing: 'ease-in-out' });
    return anim.finished.then(() => { f.style.left = __wbX(to) + 'px'; f.style.transform = ''; void f.offsetWidth; f.style.transition = ''; __wb.frogAt = to; });
}
function __wbBracket(j, i, cls) {
    let br = __wb.el('wbBracket');
    if (!br) { br = document.createElement('div'); br.id = 'wbBracket'; __wb.el('wbPond').appendChild(br); }
    br.className = 'wb-bracket ' + (cls || '');
    br.style.left = (__wbX(j) + 3) + 'px'; br.style.width = (__wbX(i) - __wbX(j) - 6) + 'px';
    br.style.display = 'block';
}
function __wbClearTry() {
    document.querySelectorAll('.wb-letter').forEach(l => l.classList.remove('try', 'ok', 'bad'));
    const br = __wb.el('wbBracket'); if (br) br.style.display = 'none';
    document.querySelectorAll('.wb-say').forEach(x => x.remove());
    document.querySelectorAll('.wb-word').forEach(w => w.classList.remove('hit', 'miss'));
}
function __wbSayAt(i, j, text) {
    const d = document.createElement('div');
    d.className = 'wb-say';
    d.style.left = ((__wbX(j) + __wbX(i)) / 2) + 'px';
    d.innerHTML = text;
    __wb.el('wbPond').appendChild(d);
}
function __wbDp(k, cls) {
    const c = __wb.el('wbDp' + k); if (!c) return;
    c.classList.remove('t', 'f', 'c');
    if (cls) c.classList.add(cls);
    if (cls === 't' || cls === 'f') c.firstChild.textContent = cls === 't' ? 'T' : 'F';
}
function __wbPad(k, cls) {
    const p = __wb.el('wbPad' + k); if (!p) return;
    p.classList.remove('yes', 'no', 'cur', 'pop');
    if (cls) cls.split(' ').forEach(c => p.classList.add(c));
}

// NEW: Show Word Break Visualization (redesigned)
function showWordBreakVisualization() {
    isWordBreakRunning = true;
    __wbStyles();
    const s = wordBreakString, n = s.length;
    __wb.cw = Math.max(32, Math.min(58, Math.floor(860 / Math.max(n, 1))));
    __wb.mode = 'play'; __wb.speed = 1; __wb.waiter = null; __wb.running = false;

    const c = document.createElement('div');
    c.className = 'word-break-container wb';
    c.innerHTML = `
      <div class="wb-hero">
        <div class="wb-face" id="wbFace" title="Hi, I'm Hoppy!">🐸</div>
        <div style="position:relative;z-index:1">
          <h4>Word Break <span class="wb-tag">LeetCode 139</span></h4>
          <div style="opacity:.85;font-size:13px">Can we cut "<b>${s}</b>" into dictionary words?</div>
          <div class="wb-bubble" id="wbBubble">Hi, I'm <b>Hoppy</b> 🐸! I want to cross the pond. I can only jump over letters that spell a <b>real word</b>. Press <b>Play</b>!</div>
        </div>
      </div>

      <div class="wb-row">
        <div class="wb-card">
          <h6>🪷 The Game</h6>
          <div style="font-size:13.5px">There's a lily pad between every letter (pads <b>0 … ${n}</b>).
          Hoppy starts on pad 0. A jump from pad <b>j</b> to pad <b>i</b> is allowed only if the letters
          <span class="wb-mono">s[j:i]</span> form a dictionary word. Can Hoppy reach pad <b>${n}</b>?</div>
        </div>
        <div class="wb-card">
          <h6>🧠 The DP Idea</h6>
          <div class="wb-rule wb-mono">dp[i] = can Hoppy stand on pad i?</div>
          <div style="font-size:13px;margin-top:6px">Pad <b>i</b> turns <b style="color:#15803d">green</b> if some green pad <b>j</b> before it has a word between them.
          Otherwise it turns <b style="color:#b91c1c">red</b>.</div>
          <div class="wb-legend" style="margin-top:6px"><span>Dictionary 🍪:</span></div>
          <div class="wb-dict" id="wbDict">${wordDict.map((w, k) => `<span class="wb-word" data-w="${w}">${w}</span>`).join('')}</div>
        </div>
      </div>

      <div class="wb-ctrl">
        <button class="wb-btn p" id="wbPlay">▶ Play</button>
        <button class="wb-btn s" id="wbNext">⏭ Step</button>
        <div class="wb-speed" id="wbSpeed"><button data-s="0.5">0.5×</button><button data-s="1" class="on">1×</button><button data-s="2">2×</button><button data-s="4">4×</button></div>
        <button class="wb-btn o" id="continueAfterWordBreak">↩ Return to Array</button>
      </div>

      <div class="wb-pondbox">
        <div class="wb-pondtitle"><span>🌊 The Pond</span>
          <span class="wb-legend"><span><i style="background:#22c55e"></i>reachable</span><span><i style="background:#f87171"></i>stuck</span><span><i style="background:#94a3b8"></i>not checked</span></span></div>
        <div class="wb-pond" id="wbPond" style="width:${n * __wb.cw}px">
          ${[...s].map((ch, k) => `<div class="wb-letter" id="wbL${k}" style="left:${k * __wb.cw + 3}px;width:${__wb.cw - 6}px">${ch}<span class="ix">${k}</span></div>`).join('')}
          ${Array.from({ length: n + 1 }, (_, k) => `<div class="wb-pad" id="wbPad${k}" style="left:${k * __wb.cw}px">${k}</div>`).join('')}
          <div class="wb-frog" id="wbFrog">🐸</div>
        </div>
      </div>

      <div class="wb-grid">
        <div class="wb-code"><div class="hd">PYTHON · SYNCED WITH HOPPY</div>
          ${__WB_CODE.map(l => `<div class="ln">${l}</div>`).join('')}
          <div class="wb-vars" id="wbVars"></div>
        </div>
        <div class="wb-card">
          <h6>📒 What's happening</h6>
          <div class="wb-log" id="wbLog" data-empty="1"><div style="border:0;background:none;color:#94a3b8;font-style:italic">Hoppy's thoughts will show up here…</div></div>
        </div>
      </div>

      <div class="wb-card" style="margin-bottom:14px">
        <h6>📊 dp array</h6>
        <div class="wb-dp">${Array.from({ length: n + 1 }, (_, k) => `<div id="wbDp${k}">?<small>dp[${k}]</small></div>`).join('')}</div>
      </div>
      <div id="wbFinal"></div>
    `;
    const main = document.getElementById('arrayContainer');
    main.innerHTML = '';
    main.appendChild(c);

    __wbFrogTo(0, true);
    __wbPad(0, 'yes'); __wbDp(0, 't');

    __wb.el('wbPlay').addEventListener('click', () => {
        __wb.mode = 'play';
        if (__wb.waiter) { const w = __wb.waiter; __wb.waiter = null; __wb.setNextGlow(false); w(); }
        if (!__wb.running) performWordBreakAnimation();
    });
    __wb.el('wbNext').addEventListener('click', () => {
        __wb.mode = 'step';
        if (__wb.waiter) { const w = __wb.waiter; __wb.waiter = null; __wb.setNextGlow(false); w(); }
        else if (!__wb.running) performWordBreakAnimation();
    });
    __wb.el('continueAfterWordBreak').addEventListener('click', returnToOriginalAfterWordBreak);
    __wb.el('wbFace').addEventListener('click', () => __wbSay(['Ribbit! 🐸', 'Green pad = I can stand there ✅', 'I never jump over a non-word 🙅', 'dp[0] is always True — I start there!'][Math.floor(Math.random() * 4)], 'happy'));
    __wb.el('wbSpeed').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        __wb.speed = parseFloat(b.dataset.s);
        __wb.el('wbSpeed').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    }));
}

// Kept for compatibility
function initializeDPTable() {}

// NEW: Perform Word Break Animation (redesigned)
async function performWordBreakAnimation() {
    if (__wb.running) return;
    __wb.running = true;
    const playBtn = __wb.el('wbPlay');
    if (playBtn) playBtn.textContent = '▶ Playing…';
    const s = wordBreakString, n = s.length, words = new Set(wordDict);
    const dp = new Array(n + 1).fill(false); dp[0] = true;
    const parent = new Array(n + 1).fill(-1);

    try {
        __wbLine(1); __wbVars({ words: `{${wordDict.join(', ')}}` }); await __wb.gate(700);
        __wbLine(3); __wbSay('I start on pad <b>0</b> — an empty prefix is always fine! 🪷'); __wbLog('dp[0] = True — Hoppy sits on pad 0', 'g');
        await __wb.gate(900);

        for (let i = 1; i <= n; i++) {
            __wbLine(4); __wbVars({ i, 'target': `"${s.slice(0, i)}"` });
            __wbPad(i, 'cur'); __wbDp(i, 'c');
            __wbSay(`Can I reach pad <b>${i}</b>? That means covering "<b>${s.slice(0, i)}</b>" 🤔`, 'think');
            for (let k = 0; k < i; k++) __wb.el('wbL' + k).classList.add('done');
            await __wb.gate(800);

            for (let j = 0; j < i; j++) {
                __wbLine(5);
                if (!dp[j]) {
                    __wbVars({ i, j, 'dp[j]': 'False' });
                    __wbLog(`pad ${j} is red — can't jump from there, skip ⏩`);
                    continue;
                }
                const piece = s.slice(j, i);
                __wbClearTry();
                if (__wb.frogAt !== j) { __wbFrogTo(j); await __wb.sleep(500); }
                __wbLine(6); __wbVars({ i, j, 's[j:i]': `"${piece}"` });
                for (let k = j; k < i; k++) __wb.el('wbL' + k).classList.add('try');
                __wbBracket(j, i);
                __wbSayAt(i, j, `"${piece}"?`);
                __wbSay(`From pad <b>${j}</b>, is "<b>${piece}</b>" a word? Let me check the cookie jar 🍪`, 'think');
                await __wb.gate(1000);

                document.querySelectorAll('.wb-say').forEach(x => x.remove());
                if (words.has(piece)) {
                    document.querySelectorAll(`.wb-word`).forEach(w => { if (w.dataset.w === piece) w.classList.add('hit'); });
                    for (let k = j; k < i; k++) { const L = __wb.el('wbL' + k); L.classList.remove('try'); L.classList.add('ok'); }
                    __wbBracket(j, i, 'ok');
                    __wbSayAt(i, j, '✅ YES!');
                    __wbLine(7);
                    __wbSay(`"<b>${piece}</b>" is a word! Wheee, hop to pad <b>${i}</b>! 🎉`, 'happy');
                    await __wbHop(j, i);
                    dp[i] = true; parent[i] = j;
                    __wbPad(i, 'yes pop'); __wbDp(i, 't');
                    __wbLog(`✅ "${piece}" is in the dictionary → dp[${i}] = True (hop ${j} → ${i})`, 'g');
                    __wbLine(8);
                    await __wb.gate(900);
                    break;
                } else {
                    for (let k = j; k < i; k++) { const L = __wb.el('wbL' + k); L.classList.remove('try'); L.classList.add('bad'); }
                    __wbBracket(j, i, 'bad');
                    __wbSayAt(i, j, '🙅 not a word');
                    document.querySelectorAll('.wb-word').forEach(w => w.classList.add('miss'));
                    __wb.el('wbFrog').classList.add('sad');
                    __wbSay(`"<b>${piece}</b>" isn't in the jar. Nope, I won't jump! 😖`, 'sad');
                    __wbLog(`❌ "${piece}" not a word (from pad ${j})`, 'r');
                    await __wb.gate(900);
                    __wb.el('wbFrog').classList.remove('sad');
                }
            }
            __wbClearTry();
            if (!dp[i]) {
                __wbPad(i, 'no'); __wbDp(i, 'f');
                const sp = document.createElement('div'); sp.className = 'wb-splash'; sp.style.left = __wbX(i) + 'px'; sp.textContent = '💦';
                __wb.el('wbPond').appendChild(sp); setTimeout(() => sp.remove(), 1100);
                __wbLog(`dp[${i}] = False — pad ${i} is unreachable`, 'y');
                __wbSay(`No word lands me on pad <b>${i}</b>. It stays red. 💦`, 'sad');
                await __wb.gate(800);
            }
        }

        __wbLine(9); __wbVars({ 'return': `dp[${n}] = ${dp[n] ? 'True' : 'False'}` });
        await __wb.sleep(400);
        __wbFinish(dp, parent);
    } catch (e) {
        // visualization closed mid-way
    }
    __wb.running = false;
}

async function __wbFinish(dp, parent) {
    const s = wordBreakString, n = s.length, fin = __wb.el('wbFinal');
    if (!fin) return;
    const pb = __wb.el('wbPlay'), nb = __wb.el('wbNext');
    if (pb) { pb.textContent = '✔ Done'; pb.disabled = true; }
    if (nb) nb.disabled = true;

    if (dp[n]) {
        const parts = [];
        for (let k = n; k > 0; k = parent[k]) parts.unshift([parent[k], k]);
        fin.innerHTML = `
          <div class="wb-final win">
            <h5 style="color:#065f46">🏆 TRUE — Hoppy made it across!</h5>
            <div style="color:#334155">"${s}" can be split into dictionary words:</div>
            <div class="chips">${parts.map(([a, b], k) => `<span style="background:${__wb.cols[k % __wb.cols.length]};animation-delay:${k * 0.15}s">${s.slice(a, b)}</span>`).join('<span style="background:none;color:#64748b;padding:6px 0">+</span>')}</div>
            <div style="font-size:12.5px;color:#475569">⏱ Time: O(n² · L) · 💾 Space: O(n) &nbsp;(L = substring check cost)</div>
          </div>`;
        __wbSay('I made it to the other side! 🥳 Watch my victory lap!', 'happy');
        __wbConfetti(60);
        // victory replay along the path
        __wbFrogTo(0, true);
        await new Promise(r => setTimeout(r, 400));
        for (const [a, b] of parts) {
            if (!__wb.alive()) return;
            for (let k = a; k < b; k++) __wb.el('wbL' + k).classList.add('ok');
            await __wbHop(a, b);
        }
    } else {
        fin.innerHTML = `
          <div class="wb-final lose">
            <h5 style="color:#991b1b">💦 FALSE — Hoppy can't reach pad ${n}</h5>
            <div style="color:#334155">No combination of dictionary words covers all of "${s}".
            The last green pad Hoppy could reach was pad <b>${dp.lastIndexOf(true)}</b>.</div>
            <div style="font-size:12.5px;color:#475569;margin-top:8px">⏱ Time: O(n² · L) · 💾 Space: O(n)</div>
          </div>`;
        __wbSay('Splash! 💦 I got stuck — this string can\'t be broken into words.', 'sad');
        const f = __wb.el('wbFrog'); if (f) f.classList.add('sad');
    }
    _notify[dp[n] ? 'success' : 'warning'](`Word Break result: ${dp[n]}`);
}

// NEW: Return to Original after Word Break
function returnToOriginalAfterWordBreak() {
    // Reset to original array
    myArray = [...originalArrayForWordBreak];
    originalArrayForWordBreak = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state and clear inputs
    isWordBreakRunning = false;
    wordBreakString = '';
    wordDict = [];
    wordBreakGroup.style.display = 'none';
    wordBreakStringInput.value = '';
    wordDictInput.value = '';
    
    // Highlight all elements
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
    
    _oplog.info('Word break operation completed - returned to original array');
    _notify.success('Returned to original array after word break demonstration');
}
// NEW: Max Rectangle Handler
