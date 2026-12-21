// ============================================================
// MODULE: GAME THEORY
// NimGame, CanIWin, PredictWinner, StoneGame
// Lines in JS block: 66672–68247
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


function handleNimGame() {
    if (isNimGameRunning) {
        _notify.warning('A Nim Game is already in progress');
        return;
    }

    // Reset arrays
    nimPiles = [];
    nimArraySize = 0;
    
    // Show input group
    nimGameGroup.style.display = 'block';
    nimArraySizeInput.focus();
    
    // Hide play button initially
    playNimGameBtn.style.display = 'none';
    
    _oplog.info('Started Nim Game setup');
}

// NEW: Confirm Nim Size Handler
function handleConfirmNimSize() {
    const size = parseInt(nimArraySizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 10) {
        _notify.danger('Please enter a valid number of piles between 1 and 10');
        nimArraySizeInput.focus();
        return;
    }
    
    nimArraySize = size;
    nimPiles = [];
    
    // Create input fields for pile sizes
    nimPilesInputs.innerHTML = '<label class="form-label">Enter number of stones for each pile:</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Pile ${i}</span>
            <input type="number" class="form-control nim-pile-element" 
                   placeholder="Number of stones" data-index="${i}" min="1" max="100">
        `;
        nimPilesInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for pile inputs
    const pileElements = nimPilesInputs.querySelectorAll('.nim-pile-element');
    pileElements.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('nim-pile-element')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Show play button
    playNimGameBtn.style.display = 'block';
    
    _notify.success(`Number of piles set to ${size}. Please enter stone counts.`);
    _oplog.info(`Nim Game: ${size} piles configured`);
}

// NEW: Play Nim Game Handler
function handlePlayNimGame() {
    // Collect pile sizes
    const pileInputs = document.querySelectorAll('.nim-pile-element');
    nimPiles = [];
    
    for (let i = 0; i < pileInputs.length; i++) {
        const value = parseInt(pileInputs[i].value.trim());
        if (isNaN(value) || value < 1) {
            _notify.danger(`Please enter a valid number of stones for pile ${i}`);
            pileInputs[i].focus();
            return;
        }
        nimPiles.push(value);
    }
    
    // Store original array
    originalArrayForNim = [...myArray];
    
    // Hide input group
    nimGameGroup.style.display = 'none';
    
    // Start Nim Game visualization
    showNimGameVisualization();
}

// NEW: Cancel Nim Game Handler
function handleCancelNimGame() {
    nimGameGroup.style.display = 'none';
    nimArraySizeInput.value = '';
    nimPilesInputs.innerHTML = '';
    playNimGameBtn.style.display = 'none';
    
    nimPiles = [];
    nimArraySize = 0;
    
    _oplog.info('Cancelled Nim Game');
    _notify.info('Nim Game cancelled');
}

// NEW: Show Nim Game Visualization
function showNimGameVisualization() {
    isNimGameRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Nim Game Analysis</h5>
        
        <div class="array-group">
            <div class="array-label">Piles Configuration</div>
            <div class="original-array-container" id="nimPilesDisplay"></div>
        </div>
        
        <div class="nim-explanation">
            <p class="mb-2"><strong>Nim Game Rules:</strong> Players take turns removing stones from piles. The player who takes the last stone wins.</p>
            <p class="mb-0" id="nimExplanation">Starting Nim Game analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="nimStepsContainer">
            <h6 class="text-center">Nim Game Analysis Steps</h6>
            <div class="steps-container" id="nimSteps"></div>
        </div>
        
        <div class="nim-result" id="nimResultContainer" style="display: none;">
            <h6 class="text-center">Game Result</h6>
            <div id="nimResultContent"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterNim" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display the piles
    renderArrayInContainer(nimPiles.map(p => p.toString()), 'nimPilesDisplay');
    
    // Start Nim Game analysis
    performNimGameAnalysis();
}

// NEW: Perform Nim Game Analysis with Animation
function performNimGameAnalysis() {
    const pilesContainer = document.getElementById('nimPilesDisplay');
    const explanation = document.getElementById('nimExplanation');
    const stepsContainer = document.getElementById('nimSteps');
    const resultContainer = document.getElementById('nimResultContainer');
    const resultContent = document.getElementById('nimResultContent');
    const continueButton = document.getElementById('continueAfterNim');
    
    const piles = [...nimPiles];
    let step = 0;
    let nimSum = 0;
    let canWin = false;
    let strategy = "";
    
    function performNimStep() {
        switch (step) {
            case 0:
                // Step 1: Show initial piles
                explanation.innerHTML = 'Step 1: Initial piles configuration';
                
                // Highlight all piles
                const pileElements = pilesContainer.querySelectorAll('.array-element');
                pileElements.forEach((el, index) => {
                    setTimeout(() => {
                        el.querySelector('.element-value').classList.add('nim-pile');
                    }, index * 300);
                });
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Initial piles: [${piles.join(', ')}]
                    </div>
                `;
                break;
                
            case 1:
                // Step 2: Calculate Nim-sum (XOR of all piles)
                explanation.innerHTML = 'Step 2: Calculating Nim-sum (XOR of all pile sizes)';
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Calculating Nim-sum = ${piles.map(p => p).join(' ⊕ ')}
                    </div>
                `;
                
                // Calculate Nim-sum with animation
                let currentNimSum = 0;
                const pileElementsCalc = pilesContainer.querySelectorAll('.array-element');
                
                function calculateNimSumStep(index) {
                    if (index >= piles.length) {
                        nimSum = currentNimSum;
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Nim-sum Result:</strong> ${nimSum}
                            </div>
                        `;
                        step++;
                        setTimeout(performNimStep, 1500);
                        return;
                    }
                    
                    explanation.innerHTML = `Step 2: Calculating XOR with pile ${index} (${piles[index]})`;
                    
                    // Highlight current pile
                    pileElementsCalc[index].querySelector('.element-value').classList.add('nim-current');
                    
                    setTimeout(() => {
                        currentNimSum ^= piles[index];
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step">
                                <strong>Step 2.${index + 1}:</strong> Current Nim-sum after pile ${index}: ${currentNimSum}
                            </div>
                        `;
                        
                        // Remove highlight
                        pileElementsCalc[index].querySelector('.element-value').classList.remove('nim-current');
                        
                        // Continue to next pile
                        calculateNimSumStep(index + 1);
                    }, 1000);
                }
                
                calculateNimSumStep(0);
                return; // Important: return here to prevent automatic step increment
                
            case 2:
                // Step 3: Determine if winning position
                explanation.innerHTML = `Step 3: Analyzing game position (Nim-sum = ${nimSum})`;
                
                canWin = nimSum !== 0;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step ${canWin ? 'active' : ''}">
                        <strong>Step 3:</strong> Nim-sum = ${nimSum} → ${canWin ? 'Winning position' : 'Losing position'}
                    </div>
                `;
                break;
                
            case 3:
                // Step 4: Find winning move if possible
                if (canWin) {
                    explanation.innerHTML = 'Step 4: Finding winning move';
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 4:</strong> Finding a winning move...
                        </div>
                    `;
                    
                    // Find winning move with animation
                    const pileElementsMove = pilesContainer.querySelectorAll('.array-element');
                    let moveFound = false;
                    
                    function findWinningMoveStep(i) {
                        if (i >= piles.length || moveFound) {
                            if (!moveFound) {
                                strategy = "Take all stones from any non-empty pile";
                            }
                            step++;
                            setTimeout(performNimStep, 1500);
                            return;
                        }
                        
                        explanation.innerHTML = `Step 4: Checking pile ${i} (${piles[i]} stones)`;
                        
                        // Highlight current pile being checked
                        pileElementsMove[i].querySelector('.element-value').classList.add('nim-current');
                        
                        setTimeout(() => {
                            const target = nimSum ^ piles[i];
                            
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step">
                                    <strong>Step 4.${i + 1}:</strong> Checking pile ${i}: target = ${nimSum} ⊕ ${piles[i]} = ${target}
                                </div>
                            `;
                            
                            if (piles[i] >= target) {
                                const remove = piles[i] - target;
                                strategy = `Remove ${remove} stones from pile ${i} (leaving ${target})`;
                                moveFound = true;
                                
                                // Highlight the winning move
                                pileElementsMove[i].querySelector('.element-value').classList.remove('nim-current');
                                pileElementsMove[i].querySelector('.element-value').classList.add('nim-winning-move');
                                
                                stepsContainer.innerHTML += `
                                    <div class="algorithm-step active">
                                        <strong>Winning Move Found:</strong> ${strategy}
                                    </div>
                                `;
                            }
                            
                            if (!moveFound) {
                                pileElementsMove[i].querySelector('.element-value').classList.remove('nim-current');
                            }
                            
                            // Continue to next pile
                            findWinningMoveStep(i + 1);
                        }, 1500);
                    }
                    
                    findWinningMoveStep(0);
                    return; // Important: return here
                } else {
                    strategy = "No winning move - opponent plays optimally";
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step 4:</strong> ${strategy}
                        </div>
                    `;
                }
                break;
                
            case 4:
                // Final step: Show results
                explanation.innerHTML = '<strong>Nim Game Analysis Completed!</strong>';
                
                // Show result container
                resultContainer.style.display = 'block';
                if (canWin) {
                    resultContainer.className = 'nim-result nim-win';
                    resultContent.innerHTML = `
                        <p class="mb-1 text-success"><strong>Can Win: YES</strong></p>
                        <p class="mb-1"><strong>Strategy:</strong> ${strategy}</p>
                        <p class="mb-0">You have a winning strategy!</p>
                    `;
                } else {
                    resultContainer.className = 'nim-result nim-lose';
                    resultContent.innerHTML = `
                        <p class="mb-1 text-danger"><strong>Can Win: NO</strong></p>
                        <p class="mb-1"><strong>Strategy:</strong> ${strategy}</p>
                        <p class="mb-0">Opponent has winning strategy if playing optimally.</p>
                    `;
                }
                
                continueButton.style.display = 'block';
                
                // Auto-return after 10 seconds
                setTimeout(() => {
                    returnToOriginalAfterNim();
                }, 10000);
                
                continueButton.addEventListener('click', returnToOriginalAfterNim);
                return;
        }
        
        step++;
        setTimeout(performNimStep, 1500);
    }
    
    // Start Nim Game analysis
    performNimStep();
}

// NEW: Return to Original after Nim Game
function returnToOriginalAfterNim() {
    // Reset to original array
    myArray = [...originalArrayForNim];
    originalArrayForNim = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isNimGameRunning = false;
    
    // Clear all Nim Game data
    nimPiles = [];
    nimArraySize = 0;
    
    // Reset input groups
    nimGameGroup.style.display = 'none';
    nimArraySizeInput.value = '';
    nimPilesInputs.innerHTML = '';
    playNimGameBtn.style.display = 'none';
    
    _oplog.info('Nim Game completed - returned to original array');
    _notify.success('Returned to original array after Nim Game');
}
// Helper function to render array in specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = '<div class="array-empty-state"><i class="fas fa-layer-group"></i><h4>No Elements</h4></div>';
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
// NEW: Can I Win Handler
function handleCanIWin() {
    const maxInt = parseInt(maxChoosableInteger.value);
    const target = parseInt(desiredTotal.value);
    
    // Validation
    if (isNaN(maxInt) || maxInt < 1 || maxInt > 20) {
        _notify.danger('Please enter a valid max integer between 1 and 20');
        maxChoosableInteger.focus();
        return;
    }
    
    if (isNaN(target) || target < 0) {
        _notify.danger('Please enter a valid desired total (≥ 0)');
        desiredTotal.focus();
        return;
    }
    
    if (isCanIWinRunning) {
        _notify.warning('Can I Win game is already in progress');
        return;
    }
    
    isCanIWinRunning = true;
    
    // Store original array
    originalArrayForCanIWin = [...myArray];
    
    // Start Can I Win visualization
    showCanIWinVisualization(maxInt, target);
}

// NEW: Show Can I Win Visualization
function showCanIWinVisualization(maxInt, target) {
    const gameContainer = document.createElement('div');
    gameContainer.className = 'dual-operation-container';
    gameContainer.innerHTML = `
        <h5 class="text-center mb-3">Can I Win Game Theory</h5>
        
        <div class="array-group">
            <div class="array-label">Available Numbers (1 to ${maxInt})</div>
            <div class="original-array-container" id="availableNumbers"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-trophy"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Game State</div>
            <div class="transformed-array-container" id="gameState"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Game Rules:</strong> Players take turns picking numbers (1-${maxInt}). First to reach/exceed ${target} wins.</p>
            <p class="mb-0" id="gameExplanation">Initializing game analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="gameStepsContainer">
            <h6 class="text-center">Game Analysis Steps</h6>
            <div class="steps-container" id="gameSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Final Result</div>
            <div class="stats-value" id="gameResult">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterGame" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(gameContainer);
    
    // Create available numbers array
    const availableNumbers = Array.from({length: maxInt}, (_, i) => (i + 1).toString());
    renderArrayInContainer(availableNumbers, 'availableNumbers');
    
    // Initialize game state display - show full target as remaining
    renderGameState(maxInt, target, target, 0, 'Initial state - Player 1\'s turn');
    
    // Start game analysis
    performCanIWinAnalysis(maxInt, target);
}

// NEW: Render Game State
function renderGameState(maxInt, target, remainingTotal, usedMask, stateDescription) {
    const gameStateContainer = document.getElementById('gameState');
    
    // Ensure remainingTotal is never negative for display
    const displayRemaining = Math.max(0, remainingTotal);
    
    // Create game state visualization
    const gameStateHTML = `
        <div class="row text-center">
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Remaining to Target</div>
                    <div class="stats-value">${displayRemaining}</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Target</div>
                    <div class="stats-value">${target}</div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="stats-card">
                    <div>Used Numbers</div>
                    <div class="stats-value" id="usedNumbersList">${getUsedNumbers(maxInt, usedMask)}</div>
                </div>
            </div>
        </div>
        <div class="mt-3">
            <div class="stats-card">
                <div>Current State</div>
                <div class="stats-value">${stateDescription}</div>
            </div>
        </div>
    `;
    
    gameStateContainer.innerHTML = gameStateHTML;
}

// NEW: Get Used Numbers from Bitmask
function getUsedNumbers(maxInt, usedMask) {
    const usedNumbers = [];
    for (let i = 1; i <= maxInt; i++) {
        const bit = (1 << i);
        if (usedMask & bit) {
            usedNumbers.push(i);
        }
    }
    return usedNumbers.length > 0 ? usedNumbers.join(', ') : 'None';
}

// NEW: Perform Can I Win Analysis with Animation
function performCanIWinAnalysis(maxInt, target) {
    const explanation = document.getElementById('gameExplanation');
    const stepsContainer = document.getElementById('gameSteps');
    const gameResult = document.getElementById('gameResult');
    const continueButton = document.getElementById('continueAfterGame');
    const availableNumbersContainer = document.getElementById('availableNumbers');
    
    let memo = {};
    let stepCounter = 0;
    
    // Check initial conditions
    if (target <= 0) {
        explanation.innerHTML = '<strong>Game Analysis:</strong> Target is 0 or negative - First player wins immediately!';
        gameResult.innerHTML = '<span class="text-success">Player 1 Wins!</span>';
        completeGameAnalysis(true);
        return;
    }
    
    const totalSum = maxInt * (maxInt + 1) / 2;
    if (totalSum < target) {
        explanation.innerHTML = `<strong>Game Analysis:</strong> Total sum (${totalSum}) < target (${target}) - Impossible to reach target!`;
        gameResult.innerHTML = '<span class="text-danger">Player 2 Wins!</span>';
        completeGameAnalysis(false);
        return;
    }
    
    explanation.innerHTML = 'Starting recursive game analysis with memoization...';
    
    function dfs(remaining, usedMask, depth, currentPlayer) {
        stepCounter++;
        const stepId = stepCounter;
        
        // Update explanation - show positive remaining value
        const displayRemaining = Math.max(0, remaining);
        explanation.innerHTML = `Depth ${depth}: ${currentPlayer ? 'Player 1' : 'Player 2'} thinking... Target: ${target}, Remaining: ${displayRemaining}`;
        
        // Highlight current state - use displayRemaining instead of remaining
        renderGameState(maxInt, target, displayRemaining, usedMask, `${currentPlayer ? 'Player 1' : 'Player 2'}'s turn`);
        
        // Add step to visualization
        setTimeout(() => {
            stepsContainer.innerHTML += `
                <div class="algorithm-step" id="step-${stepId}">
                    <strong>Step ${stepId}:</strong> Depth ${depth}, ${currentPlayer ? 'Player 1' : 'Player 2'}, Remaining: ${displayRemaining}, Used: [${getUsedNumbers(maxInt, usedMask)}]
                </div>
            `;
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Highlight available numbers
            const availableElements = availableNumbersContainer.querySelectorAll('.array-element');
            availableElements.forEach((el, index) => {
                const number = index + 1;
                const bit = (1 << number);
                const isUsed = (usedMask & bit) !== 0;
                
                if (!isUsed) {
                    el.querySelector('.element-value').classList.add('window-included');
                } else {
                    el.querySelector('.element-value').classList.add('kadane-included');
                }
            });
        }, 500);
        
        return new Promise((resolve) => {
            setTimeout(() => {
                // Base case: current player wins if remaining <= 0
                if (remaining <= 0) {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active" id="result-${stepId}">
                            <strong>Result ${stepId}:</strong> ${currentPlayer ? 'Player 1' : 'Player 2'} wins! Target reached/exceeded.
                        </div>
                    `;
                    // If remaining <= 0, the previous player already won, so current player loses
                    resolve(false);
                    return;
                }
                
                // Check memo
                if (memo[usedMask] !== undefined) {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step" id="memo-${stepId}">
                            <strong>Memo ${stepId}:</strong> Found cached result for state ${usedMask} = ${memo[usedMask]}
                        </div>
                    `;
                    resolve(memo[usedMask]);
                    return;
                }
                
                // Try every unused number
                let canWin = false;
                let promises = [];
                
                for (let i = 1; i <= maxInt; i++) {
                    const bit = (1 << i);
                    if ((usedMask & bit) === 0) {
                        // Highlight this number as being considered
                        setTimeout(() => {
                            const availableElements = availableNumbersContainer.querySelectorAll('.array-element');
                            if (availableElements[i-1]) {
                                availableElements[i-1].querySelector('.element-value').classList.add('sorting-current');
                            }
                            
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step" id="try-${stepId}-${i}">
                                    <strong>Try ${stepId}.${i}:</strong> ${currentPlayer ? 'Player 1' : 'Player 2'} considers number ${i}
                                </div>
                            `;
                            stepsContainer.scrollTop = stepsContainer.scrollHeight;
                        }, 1000);
                        
                        // Recursive call
                        promises.push(
                            new Promise((innerResolve) => {
                                setTimeout(() => {
                                    const newRemaining = remaining - i;
                                    const newUsedMask = usedMask | bit;
                                    
                                    // If this move wins immediately (newRemaining <= 0), or opponent cannot win from the new state
                                    dfs(newRemaining, newUsedMask, depth + 1, !currentPlayer).then((opponentCanWin) => {
                                        // If we can win immediately OR opponent cannot force a win from the new state
                                        if (newRemaining <= 0 || !opponentCanWin) {
                                            canWin = true;
                                            memo[usedMask] = true;
                                            
                                            stepsContainer.innerHTML += `
                                                <div class="algorithm-step active" id="win-${stepId}-${i}">
                                                    <strong>Win ${stepId}.${i}:</strong> ${currentPlayer ? 'Player 1' : 'Player 2'} can win by choosing ${i}!
                                                    ${newRemaining <= 0 ? ' (Immediate win)' : ' (Opponent cannot win)'}
                                                </div>
                                            `;
                                        }
                                        innerResolve();
                                    });
                                }, 2000);
                            })
                        );
                    }
                }
                
                // Wait for all possibilities to be checked
                Promise.all(promises).then(() => {
                    if (!canWin) {
                        memo[usedMask] = false;
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step" id="lose-${stepId}">
                                <strong>Result ${stepId}:</strong> ${currentPlayer ? 'Player 1' : 'Player 2'} cannot force a win from this state
                            </div>
                        `;
                    }
                    resolve(canWin);
                });
            }, 1000);
        });
    }
    
    // Start the analysis - initial call with the full target
    dfs(target, 0, 0, true).then((result) => {
        explanation.innerHTML = `<strong>Game Analysis Complete!</strong> ${result ? 'Player 1 can force a win!' : 'Player 1 cannot force a win.'}`;
        gameResult.innerHTML = result ? 
            '<span class="text-success">Player 1 Wins!</span>' : 
            '<span class="text-danger">Player 2 Wins!</span>';
        
        completeGameAnalysis(result);
    });
}
// NEW: Complete Game Analysis
function completeGameAnalysis(result) {
    const continueButton = document.getElementById('continueAfterGame');
    
    continueButton.style.display = 'block';
    
    // Auto-return after 10 seconds
    setTimeout(() => {
        returnToOriginalAfterGame();
    }, 10000);
    
    continueButton.addEventListener('click', returnToOriginalAfterGame);
    
    _oplog.info(`Can I Win analysis completed: ${result ? 'Player 1 wins' : 'Player 2 wins'}`);
}

// NEW: Return to Original after Game
function returnToOriginalAfterGame() {
    // Reset to original array
    myArray = [...originalArrayForCanIWin];
    originalArrayForCanIWin = [];
    
    // Remove game visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isCanIWinRunning = false;
    
    // Clear inputs
    maxChoosableInteger.value = '';
    desiredTotal.value = '';
    
    _oplog.info('Returned to original array after Can I Win game');
    _notify.success('Returned to original array after game analysis');
}
// NEW: Predict Winner Handler
function handlePredictWinner() {
    if (isPredictWinnerRunning) {
        _notify.warning('A prediction game is already in progress');
        return;
    }

    // Reset array
    predictWinnerArray = [];
    predictWinnerSize = 0;
    
    // Show input group
    predictWinnerGroup.style.display = 'block';
    predictWinnerSizeInput.focus();
    
    // Hide perform button initially
    performPredictWinnerBtn.style.display = 'none';
    
    _oplog.info('Started Predict the Winner game');
}

// NEW: Confirm Predict Winner Size Handler
function handleConfirmPredictWinnerSize() {
    const size = parseInt(predictWinnerSizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        predictWinnerSizeInput.focus();
        return;
    }
    
    predictWinnerSize = size;
    predictWinnerArray = [];
    
    // Create input fields for array elements
    predictWinnerInputs.innerHTML = '<label class="form-label">Enter array elements (numbers only):</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="number" class="form-control predict-winner-element" 
                   placeholder="Enter number" data-index="${i}" step="any">
        `;
        predictWinnerInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for array inputs
    const predictWinnerElements = predictWinnerInputs.querySelectorAll('.predict-winner-element');
    predictWinnerElements.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('predict-winner-element')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Show perform button
    performPredictWinnerBtn.style.display = 'block';
    
    _notify.success(`Array size set to ${size}. Please enter ${size} numbers.`);
    _oplog.info(`Predict Winner array size set to ${size}`);
}

// NEW: Perform Predict Winner Handler
function handlePerformPredictWinner() {
    // Collect array elements
    const predictWinnerElements = document.querySelectorAll('.predict-winner-element');
    predictWinnerArray = [];
    
    for (let i = 0; i < predictWinnerElements.length; i++) {
        const value = predictWinnerElements[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all array elements. Missing element at position ${i}`);
            predictWinnerElements[i].focus();
            return;
        }
        
        const numValue = parseFloat(value);
        if (isNaN(numValue)) {
            _notify.danger(`Please enter valid numbers only. Invalid value at position ${i}`);
            predictWinnerElements[i].focus();
            return;
        }
        
        predictWinnerArray.push(numValue);
    }
    
    // Store original array
    originalArrayForPredictWinner = [...myArray];
    
    // Hide input group
    predictWinnerGroup.style.display = 'none';
    
    // Start prediction visualization
    showPredictWinnerVisualization();
}

// NEW: Cancel Predict Winner Handler
function handleCancelPredictWinner() {
    predictWinnerGroup.style.display = 'none';
    predictWinnerSizeInput.value = '';
    predictWinnerInputs.innerHTML = '';
    performPredictWinnerBtn.style.display = 'none';
    
    predictWinnerArray = [];
    predictWinnerSize = 0;
    
    _oplog.info('Cancelled Predict Winner game');
    _notify.info('Predict Winner game cancelled');
}

// NEW: Show Predict Winner Visualization
function showPredictWinnerVisualization() {
    isPredictWinnerRunning = true;
    
    const gameContainer = document.createElement('div');
    gameContainer.className = 'predict-winner-container';
    gameContainer.innerHTML = `
        <h5 class="text-center mb-3">Predict the Winner Game</h5>
        
        <div class="array-group">
            <div class="array-label">Game Array</div>
            <div class="original-array-container" id="gameArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Game Rules:</strong> Two players take turns picking from either end of the array. Player with higher total score wins.</p>
            <p class="mb-0" id="gameExplanation">Initializing game analysis...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="gameStepsContainer">
            <h6 class="text-center">Dynamic Programming Analysis</h6>
            <div class="steps-container" id="gameSteps"></div>
        </div>
        
        <div class="dp-table-container mt-3" id="dpTableContainer" style="display: none;">
            <h6 class="text-center">DP Table (score differences)</h6>
            <div class="table-container">
                <table class="dp-table" id="dpTable"></table>
            </div>
        </div>
        
        <div class="game-simulation mt-3" id="gameSimulation" style="display: none;">
            <h6 class="text-center">Optimal Game Simulation</h6>
            <div id="simulationSteps"></div>
        </div>
        
        <div class="game-result mt-3" id="gameResult" style="display: none;"></div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterPredictWinner" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(gameContainer);
    
    renderArrayInContainer(predictWinnerArray, 'gameArray');
    
    performPredictWinnerAnalysis();
}

// NEW: Perform Predict Winner Analysis with Animation
function performPredictWinnerAnalysis() {
    const arrayContainer = document.getElementById('gameArray');
    const explanation = document.getElementById('gameExplanation');
    const stepsContainer = document.getElementById('gameSteps');
    const dpTableContainer = document.getElementById('dpTableContainer');
    const dpTable = document.getElementById('dpTable');
    const gameSimulation = document.getElementById('gameSimulation');
    const simulationSteps = document.getElementById('simulationSteps');
    const gameResult = document.getElementById('gameResult');
    const continueButton = document.getElementById('continueAfterPredictWinner');
    
    const nums = [...predictWinnerArray];
    const n = nums.length;
    
    // Create DP table
    const dp = Array(n).fill(0).map(() => Array(n).fill(0));
    let step = 0;
    
    function performAnalysisStep() {
        if (step === 0) {
            // Step 1: Initialize DP table
            explanation.innerHTML = 'Step 1: Initialize DP table for single elements';
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Initialize DP table - for single elements, dp[i][i] = nums[i]
                </div>
            `;
            
            // Initialize diagonal
            for (let i = 0; i < n; i++) {
                dp[i][i] = nums[i];
            }
            
            // Create DP table visualization
            createDPTable(dp, nums);
            dpTableContainer.style.display = 'block';
            
            // Highlight diagonal elements
            setTimeout(() => {
                const dpCells = dpTable.querySelectorAll('td.dp-cell');
                for (let i = 0; i < n; i++) {
                    const cellIndex = i * (n + 1) + 1; // +1 for header row/column
                    if (dpCells[cellIndex]) {
                        setTimeout(() => {
                            dpCells[cellIndex].classList.add('dp-cell-highlight');
                        }, i * 300);
                    }
                }
                
                step++;
                setTimeout(performAnalysisStep, n * 300 + 1000);
            }, 1000);
            
        } else if (step <= n) {
            const length = step + 1;
            
            if (length > n) {
                // Analysis completed
                explanation.innerHTML = 'DP table completed. Analyzing final result...';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final Step:</strong> DP table completed. Final result: dp[0][${n-1}] = ${dp[0][n-1]}
                    </div>
                `;
                
                // Highlight final result
                setTimeout(() => {
                    const dpCells = dpTable.querySelectorAll('td.dp-cell');
                    const finalCellIndex = (n - 1) * n; // dp[0][n-1]
                    if (dpCells[finalCellIndex]) {
                        dpCells[finalCellIndex].classList.add('dp-cell-highlight');
                    }
                    
                    // Determine winner and simulate game
                    const firstPlayerCanWin = dp[0][n-1] >= 0;
                    
                    setTimeout(() => {
                        simulateOptimalGame(firstPlayerCanWin);
                    }, 1500);
                }, 1000);
                
                return;
            }
            
            explanation.innerHTML = `Step ${step + 1}: Processing subarrays of length ${length}`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step + 1}:</strong> Calculate DP values for subarrays of length ${length}
                </div>
            `;
            
            // Fill DP table for current length
            let subStep = 0;
            
            function performSubStep() {
                if (subStep >= n - length + 1) {
                    step++;
                    setTimeout(performAnalysisStep, 1000);
                    return;
                }
                
                const i = subStep;
                const j = i + length - 1;
                
                explanation.innerHTML = `Calculating dp[${i}][${j}] = max(nums[${i}] - dp[${i+1}][${j}], nums[${j}] - dp[${i}][${j-1}])`;
                
                // Highlight current subarray in main array
                const arrayElements = arrayContainer.querySelectorAll('.array-element');
                for (let k = i; k <= j; k++) {
                    arrayElements[k].querySelector('.element-value').classList.add('available-choice');
                }
                
                // Highlight relevant DP cells
                const dpCells = dpTable.querySelectorAll('td.dp-cell');
                const currentCellIndex = i * n + j;
                const leftCellIndex = (i + 1) * n + j;
                const rightCellIndex = i * n + (j - 1);
                
                if (dpCells[currentCellIndex]) dpCells[currentCellIndex].classList.add('dp-cell-highlight');
                if (dpCells[leftCellIndex]) dpCells[leftCellIndex].classList.add('info-color');
                if (dpCells[rightCellIndex]) dpCells[rightCellIndex].classList.add('info-color');
                
                // Calculate DP value
                const chooseLeft = nums[i] - dp[i + 1][j];
                const chooseRight = nums[j] - dp[i][j - 1];
                dp[i][j] = Math.max(chooseLeft, chooseRight);
                
                setTimeout(() => {
                    // Update DP table
                    updateDPTable(dp, nums);
                    
                    // Remove highlights
                    for (let k = i; k <= j; k++) {
                        arrayElements[k].querySelector('.element-value').classList.remove('available-choice');
                    }
                    
                    if (dpCells[currentCellIndex]) dpCells[currentCellIndex].classList.remove('dp-cell-highlight');
                    if (dpCells[leftCellIndex]) dpCells[leftCellIndex].classList.remove('info-color');
                    if (dpCells[rightCellIndex]) dpCells[rightCellIndex].classList.remove('info-color');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Substep:</strong> dp[${i}][${j}] = max(${nums[i]} - ${dp[i+1][j]}, ${nums[j]} - ${dp[i][j-1]}) = ${dp[i][j]}
                        </div>
                    `;
                    
                    stepsContainer.scrollTop = stepsContainer.scrollHeight;
                    
                    subStep++;
                    setTimeout(performSubStep, 1500);
                }, 2000);
            }
            
            performSubStep();
            
        }
    }
    
    // Start analysis
    performAnalysisStep();
    
    // Helper function to create DP table
    function createDPTable(dp, nums) {
        let tableHTML = '<tr><th>i\\j</th>';
        
        // Header row
        for (let j = 0; j < n; j++) {
            tableHTML += `<th>${j}</th>`;
        }
        tableHTML += '</tr>';
        
        // Data rows
        for (let i = 0; i < n; i++) {
            tableHTML += `<tr><th>${i}</th>`;
            for (let j = 0; j < n; j++) {
                if (i <= j) {
                    tableHTML += `<td class="dp-cell">${dp[i][j]}</td>`;
                } else {
                    tableHTML += '<td>-</td>';
                }
            }
            tableHTML += '</tr>';
        }
        
        dpTable.innerHTML = tableHTML;
    }
    
    // Helper function to update DP table
    function updateDPTable(dp, nums) {
        const dpCells = dpTable.querySelectorAll('td.dp-cell');
        let cellIndex = 0;
        
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (i <= j) {
                    dpCells[cellIndex].textContent = dp[i][j];
                    cellIndex++;
                }
            }
        }
    }
    
    // Simulate optimal game
    function simulateOptimalGame(firstPlayerCanWin) {
        gameSimulation.style.display = 'block';
        explanation.innerHTML = 'Simulating optimal game play...';
        
        const arrayElements = arrayContainer.querySelectorAll('.array-element');
        let i = 0, j = n - 1;
        let player1Score = 0, player2Score = 0;
        let currentPlayer = 1;
        let moveCount = 0;
        
        function performGameStep() {
            if (i > j) {
                // Game completed
                const player1Wins = player1Score >= player2Score;
                
                gameResult.style.display = 'block';
                gameResult.className = `game-result ${player1Wins ? 'win' : 'lose'}`;
                gameResult.innerHTML = `
                    <h5>Game Result</h5>
                    <div class="player-score text-success">Player 1 Score: ${player1Score}</div>
                    <div class="player-score text-info">Player 2 Score: ${player2Score}</div>
                    <div class="player-score ${player1Wins ? 'text-success' : 'text-danger'}">
                        <strong>${player1Wins ? 'Player 1 WINS!' : 'Player 2 WINS!'}</strong>
                    </div>
                    <div class="mt-2">
                        Prediction: First player ${firstPlayerCanWin ? 'CAN win' : 'CANNOT win'} with optimal play
                    </div>
                `;
                
                continueButton.style.display = 'block';
                
                // Auto-return after 15 seconds
                setTimeout(() => {
                    returnToOriginalAfterPredictWinner();
                }, 15000);
                
                continueButton.addEventListener('click', returnToOriginalAfterPredictWinner);
                
                return;
            }
            
            moveCount++;
            
            // Determine optimal move using DP table
            let chosenValue, chosenIndex, moveSide;
            
            if (nums[i] - dp[i + 1][j] >= nums[j] - dp[i][j - 1]) {
                chosenValue = nums[i];
                chosenIndex = i;
                moveSide = 'left';
                i++;
            } else {
                chosenValue = nums[j];
                chosenIndex = j;
                moveSide = 'right';
                j--;
            }
            
            // Update scores
            if (currentPlayer === 1) {
                player1Score += chosenValue;
            } else {
                player2Score += chosenValue;
            }
            
            // Highlight the chosen element
            const chosenElement = arrayElements[chosenIndex].querySelector('.element-value');
            chosenElement.classList.add(currentPlayer === 1 ? 'player1-choice' : 'player2-choice');
            
            // Add simulation step
            simulationSteps.innerHTML += `
                <div class="move-explanation">
                    <strong>Move ${moveCount}:</strong> Player ${currentPlayer} takes ${moveSide} (${chosenValue})<br>
                    Scores: Player 1 = ${player1Score}, Player 2 = ${player2Score}
                </div>
            `;
            
            simulationSteps.scrollTop = simulationSteps.scrollHeight;
            
            explanation.innerHTML = `Player ${currentPlayer} takes ${moveSide} end (${chosenValue})`;
            
            // Switch player and continue
            currentPlayer = 3 - currentPlayer;
            
            setTimeout(() => {
                chosenElement.classList.remove('player1-choice', 'player2-choice');
                performGameStep();
            }, 2000);
        }
        
        performGameStep();
    }
}

// NEW: Return to Original after Predict Winner
function returnToOriginalAfterPredictWinner() {
    // Reset to original array
    myArray = [...originalArrayForPredictWinner];
    originalArrayForPredictWinner = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPredictWinnerRunning = false;
    
    // Clear all predict winner data
    predictWinnerArray = [];
    predictWinnerSize = 0;
    
    // Reset input groups
    predictWinnerGroup.style.display = 'none';
    predictWinnerSizeInput.value = '';
    predictWinnerInputs.innerHTML = '';
    performPredictWinnerBtn.style.display = 'none';
    
    _oplog.info('Predict Winner game completed - returned to original array');
    _notify.success('Returned to original array after Predict Winner game');
}
// NEW: Stone Game Handler
function handleStoneGame() {
    if (isStoneGameRunning) {
        _notify.warning('Stone game is already in progress');
        return;
    }
    
    // Show stone game configuration
    stoneGameGroup.style.display = 'block';
    totalStones.focus();
    
    _oplog.info('Started stone game configuration');
}

// NEW: Start Stone Game Handler
function handleStartStoneGame() {
    const total = parseInt(totalStones.value);
    const max = parseInt(maxPick.value);
    const player1 = player1Name.value.trim() || 'Alice';
    const player2 = player2Name.value.trim() || 'Bob';
    
    // Validation
    if (isNaN(total) || total < 5 || total > 100) {
        _notify.danger('Please enter total stones between 5 and 100');
        totalStones.focus();
        return;
    }
    
    if (isNaN(max) || max < 1 || max > 10) {
        _notify.danger('Please enter max pick between 1 and 10');
        maxPick.focus();
        return;
    }
    
    if (player1 === player2) {
        _notify.warning('Player names must be different');
        player2Name.focus();
        return;
    }
    
    // Store original array
    originalArrayForStoneGame = [...myArray];
    
    // Hide configuration
    stoneGameGroup.style.display = 'none';
    
    // Initialize stone game
    initializeStoneGame(total, max, player1, player2);
}

// NEW: Cancel Stone Game Handler
function handleCancelStoneGame() {
    stoneGameGroup.style.display = 'none';
    totalStones.value = '20';
    maxPick.value = '3';
    player1Name.value = 'Alice';
    player2Name.value = 'Bob';
    
    _oplog.info('Cancelled stone game');
}

// NEW: Initialize Stone Game
function initializeStoneGame(total, maxPick, player1, player2) {
    isStoneGameRunning = true;
    
    // Initialize game state
    stoneGameState = {
        totalStones: total,
        maxPick: maxPick,
        remainingStones: total,
        currentPlayer: player1,
        player1: player1,
        player2: player2,
        gameLog: []
    };
    
    // Show stone game visualization
    showStoneGameVisualization();
}

// NEW: Show Stone Game Visualization
function showStoneGameVisualization() {
    const gameContainer = document.createElement('div');
    gameContainer.className = 'stone-game-container';
    gameContainer.innerHTML = `
        <h4 class="text-center mb-4">🏆 Stone Game 🏆</h4>
        
        <div class="game-info">
            <div class="row">
                <div class="col-md-4">
                    <div class="stats-card">
                        <div>Total Stones</div>
                        <div class="stats-value">${stoneGameState.totalStones}</div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="stats-card">
                        <div>Max Pick</div>
                        <div class="stats-value">${stoneGameState.maxPick}</div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="stats-card">
                        <div>Remaining</div>
                        <div class="stats-value" id="remainingStones">${stoneGameState.remainingStones}</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="player-turn" id="currentPlayerTurn">
            🎮 ${stoneGameState.currentPlayer}'s Turn
        </div>
        
        <div class="stone-pile" id="stonePile">
            <!-- Stones will be dynamically generated here -->
        </div>
        
        <div class="game-controls" id="gameControls">
            <!-- Pick buttons will be dynamically generated here -->
        </div>
        
        <div class="game-log" id="gameLog">
            <h6>Game Log</h6>
            <!-- Game log entries will appear here -->
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="endStoneGameBtn" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Array Visualizer
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(gameContainer);
    
    // Initialize the game display
    updateStoneGameDisplay();
    
    // Add game log entry
    addGameLog(`Game started! ${stoneGameState.player1} vs ${stoneGameState.player2}`);
    addGameLog(`Total stones: ${stoneGameState.totalStones}, Max pick: ${stoneGameState.maxPick}`);
    addGameLog(`${stoneGameState.currentPlayer} goes first!`);
    
    _oplog.success(`Stone game started: ${stoneGameState.player1} vs ${stoneGameState.player2}`);
}

// NEW: Update Stone Game Display
function updateStoneGameDisplay() {
    const stonePile = document.getElementById('stonePile');
    const gameControls = document.getElementById('gameControls');
    const remainingStones = document.getElementById('remainingStones');
    const currentPlayerTurn = document.getElementById('currentPlayerTurn');
    
    // Update remaining stones
    remainingStones.textContent = stoneGameState.remainingStones;
    
    // Update current player
    currentPlayerTurn.textContent = `🎮 ${stoneGameState.currentPlayer}'s Turn`;
    
    // Clear previous stones and controls
    stonePile.innerHTML = '';
    gameControls.innerHTML = '';
    
    // Generate stones
    for (let i = 1; i <= stoneGameState.remainingStones; i++) {
        const stone = document.createElement('div');
        stone.className = 'stone-item available';
        stone.textContent = i;
        stone.title = `Stone ${i}`;
        stone.addEventListener('click', () => handleStoneClick(i));
        stonePile.appendChild(stone);
    }
    
    // Generate pick buttons
    const maxAllowedPick = Math.min(stoneGameState.maxPick, stoneGameState.remainingStones);
    for (let i = 1; i <= maxAllowedPick; i++) {
        const button = document.createElement('button');
        button.className = 'pick-btn';
        button.textContent = `Take ${i}`;
        button.addEventListener('click', () => handleStonePick(i));
        gameControls.appendChild(button);
    }
    
    // Check for game end
    if (stoneGameState.remainingStones === 0) {
        endStoneGame();
    }
}

// NEW: Handle Stone Click (for visualization)
function handleStoneClick(stoneNumber) {
    // Just highlight the stone for visualization
    const stones = document.querySelectorAll('.stone-item');
    stones[stoneNumber - 1].classList.add('pulse');
    setTimeout(() => {
        stones[stoneNumber - 1].classList.remove('pulse');
    }, 500);
}

// NEW: Handle Stone Pick
function handleStonePick(pickCount) {
    if (pickCount < 1 || pickCount > stoneGameState.maxPick || pickCount > stoneGameState.remainingStones) {
        _notify.danger('Invalid number of stones to pick');
        return;
    }
    
    // Update game state
    stoneGameState.remainingStones -= pickCount;
    
    // Add to game log
    addGameLog(`${stoneGameState.currentPlayer} takes ${pickCount} stone(s). Remaining: ${stoneGameState.remainingStones}`);
    
    // Check if game is over
    if (stoneGameState.remainingStones === 0) {
        addGameLog(`🎉 ${stoneGameState.currentPlayer} wins the game!`);
        endStoneGame();
        return;
    }
    
    // Switch players
    stoneGameState.currentPlayer = stoneGameState.currentPlayer === stoneGameState.player1 ? 
        stoneGameState.player2 : stoneGameState.player1;
    
    // Update display
    updateStoneGameDisplay();
    
    // Auto-pick for computer player (simple strategy)
    if (stoneGameState.currentPlayer === stoneGameState.player2) {
        setTimeout(() => {
            autoPickStones();
        }, 2000);
    }
}

// NEW: Auto Pick Stones (Computer Player)
function autoPickStones() {
    if (stoneGameState.remainingStones === 0) return;
    
    // Simple strategy: try to leave opponent in losing position
    let pick = 1;
    const maxAllowed = Math.min(stoneGameState.maxPick, stoneGameState.remainingStones);
    
    // If we can win this turn, take all remaining stones
    if (stoneGameState.remainingStones <= maxAllowed) {
        pick = stoneGameState.remainingStones;
    } else {
        // Try to leave (maxPick + 1) stones for opponent
        const target = stoneGameState.remainingStones - (stoneGameState.maxPick + 1);
        if (target >= 1 && target <= maxAllowed) {
            pick = target;
        } else {
            // Random pick
            pick = Math.floor(Math.random() * maxAllowed) + 1;
        }
    }
    
    handleStonePick(pick);
}

// NEW: Add Game Log Entry
function addGameLog(message) {
    const gameLog = document.getElementById('gameLog');
    const logEntry = document.createElement('div');
    logEntry.className = 'log-entry';
    logEntry.textContent = message;
    gameLog.appendChild(logEntry);
    
    // Scroll to bottom
    gameLog.scrollTop = gameLog.scrollHeight;
    
    // Also add to main operation log
    _oplog.info(`Stone Game: ${message}`);
}

// NEW: End Stone Game
function endStoneGame() {
    const endButton = document.getElementById('endStoneGameBtn');
    const currentPlayerTurn = document.getElementById('currentPlayerTurn');
    
    // Show winner
    currentPlayerTurn.innerHTML = `<div class="winning-player">🎉 ${stoneGameState.currentPlayer} Wins! 🎉</div>`;
    
    // Show end button
    endButton.style.display = 'block';
    endButton.addEventListener('click', returnToOriginalAfterStoneGame);
    
    // Auto-return after 20 seconds
    setTimeout(() => {
        returnToOriginalAfterStoneGame();
    }, 20000);
    
    _oplog.success(`Stone game completed - ${stoneGameState.currentPlayer} wins!`);
    _notify.success(`Stone game completed! ${stoneGameState.currentPlayer} wins!`);
}

// NEW: Return to Original after Stone Game
function returnToOriginalAfterStoneGame() {
    // Reset to original array
    myArray = [...originalArrayForStoneGame];
    originalArrayForStoneGame = [];
    
    // Remove stone game visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isStoneGameRunning = false;
    
    // Clear configuration
    stoneGameGroup.style.display = 'none';
    totalStones.value = '20';
    maxPick.value = '3';
    player1Name.value = 'Alice';
    player2Name.value = 'Bob';
    
    _oplog.info('Returned to array visualizer after stone game');
    _notify.success('Returned to array visualizer');
}
// NEW: Gas Station Problem Handler
