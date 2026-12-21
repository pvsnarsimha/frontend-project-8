// ============================================================
// MODULE: STRING PATTERN OPS
// CountAndSay, StringCompression, EncodeDecode, ReorderLogs, PatternAlgorithm, WordAbbr, ShortestWordDistance, GroupShiftedStrings, FlipGame
// Lines in JS block: 63374–66671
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


function handleCountAndSay() {
    if (isCountAndSayRunning) {
        _notify.warning('Count and Say sequence is already running');
        return;
    }
    
    // Show input group
    countAndSayGroup.style.display = 'block';
    countAndSayTerms.focus();
    
    // Hide other input groups
    stringCompressionGroup.style.display = 'none';
    
    _oplog.info('Started Count and Say sequence operation');
}

// NEW: String Compression Handler
function handleStringCompression() {
    if (isStringCompressionRunning) {
        _notify.warning('String compression is already running');
        return;
    }
    
    // Show input group
    stringCompressionGroup.style.display = 'block';
    stringToCompress.focus();
    
    // Hide other input groups
    countAndSayGroup.style.display = 'none';
    
    _oplog.info('Started string compression operation');
}

// NEW: Confirm Count and Say Handler
function handleConfirmCountAndSay() {
    const terms = parseInt(countAndSayTerms.value);
    
    if (isNaN(terms) || terms < 1 || terms > 10) {
        _notify.danger('Please enter a valid number of terms between 1 and 10');
        countAndSayTerms.focus();
        return;
    }
    
    // Store original array
    originalArrayForCountSay = [...myArray];
    
    // Hide input group
    countAndSayGroup.style.display = 'none';
    countAndSayTerms.value = '';
    
    // Start count and say visualization
    performCountAndSayVisualization(terms);
}

// NEW: Confirm String Compression Handler
function handleConfirmStringCompression() {
    const inputString = stringToCompress.value.trim();
    
    if (inputString === '') {
        _notify.danger('Please enter a string to compress');
        stringToCompress.focus();
        return;
    }
    
    // Store original array
    originalArrayForCompression = [...myArray];
    
    // Hide input group
    stringCompressionGroup.style.display = 'none';
    stringToCompress.value = '';
    
    // Start string compression visualization
    performStringCompressionVisualization(inputString);
}

// NEW: Cancel Count and Say Handler
function handleCancelCountAndSay() {
    countAndSayGroup.style.display = 'none';
    countAndSayTerms.value = '';
    _oplog.info('Cancelled Count and Say operation');
}

// NEW: Cancel String Compression Handler
function handleCancelStringCompression() {
    stringCompressionGroup.style.display = 'none';
    stringToCompress.value = '';
    _oplog.info('Cancelled string compression operation');
}
// NEW: Perform Count and Say Visualization (Updated for 1D Array)
function performCountAndSayVisualization(n) {
    isCountAndSayRunning = true;
    
    const sequenceContainer = document.createElement('div');
    sequenceContainer.className = 'sequence-container';
    sequenceContainer.innerHTML = `
        <h5 class="text-center mb-4">Count and Say Sequence (${n} terms)</h5>
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Count and Say Algorithm:</strong> Each term describes the previous term</p>
            <p class="mb-0" id="countSayExplanation">Starting sequence generation...</p>
        </div>
        <div class="sequence-terms" id="sequenceTerms"></div>
        <div class="algorithm-steps mt-3" id="countSayStepsContainer">
            <h6 class="text-center">Generation Steps</h6>
            <div class="steps-container" id="countSaySteps"></div>
        </div>
        <button class="btn btn-sm btn-outline-light mt-3 w-100" id="continueAfterCountSay" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array (Auto in 10s)
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(sequenceContainer);
    
    generateCountAndSaySequence(n);
}
// NEW: Generate Count and Say Sequence with Animation (1D Array Format)
function generateCountAndSaySequence(n) {
    const explanation = document.getElementById('countSayExplanation');
    const stepsContainer = document.getElementById('countSaySteps');
    const sequenceTerms = document.getElementById('sequenceTerms');
    const continueButton = document.getElementById('continueAfterCountSay');
    
    let current = "1";
    let terms = [current];
    let step = 0;
    
    // Create 1D array container for all terms
    sequenceTerms.innerHTML = `
        <div class="array-group">
            <div class="array-label">Count and Say Sequence (1D Array)</div>
            <div class="original-array-container" id="countSayArray"></div>
        </div>
        <div class="sequence-details" id="sequenceDetails"></div>
    `;
    
    function generateNextTerm(termIndex) {
        if (termIndex >= n) {
            // Sequence completed
            explanation.innerHTML = `<strong>Sequence Generation Completed!</strong> Generated ${n} terms of Count and Say sequence.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Count and Say sequence completed with ${n} terms
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterCountSay();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterCountSay);
            
            return;
        }
        
        step++;
        
        if (termIndex === 0) {
            // First term
            explanation.innerHTML = `Term 1: Always starts with "1"`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Term 1:</strong> Always starts with "1"
                </div>
            `;
            
            // Display first term in array
            updateCountSayArray(terms);
            highlightTermInArray(0);
            
            setTimeout(() => {
                generateNextTerm(1);
            }, 2000);
            
        } else {
            const prevTerm = terms[termIndex - 1];
            explanation.innerHTML = `Generating Term ${termIndex + 1} from "${prevTerm}"`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Term ${termIndex + 1}:</strong> Generating from "${prevTerm}"
                </div>
            `;
            
            // Highlight the previous term we're generating from
            highlightTermInArray(termIndex - 1);
            
            generateTermWithAnimation(prevTerm, termIndex);
        }
    }
    
    function generateTermWithAnimation(prevTerm, termIndex) {
        let nextTerm = "";
        let count = 1;
        let currentChar = prevTerm[0];
        let groupStep = 0;
        
        // Show detailed processing in sequence details
        const sequenceDetails = document.getElementById('sequenceDetails');
        sequenceDetails.innerHTML = `
            <div class="algorithm-explanation mt-3">
                <h6>Generating Term ${termIndex + 1}</h6>
                <div class="processing-steps" id="processingSteps"></div>
            </div>
        `;
        
        const processingSteps = document.getElementById('processingSteps');
        
        function processGroup(i) {
            if (i >= prevTerm.length) {
                // Add final group
                nextTerm += count + currentChar;
                
                processingSteps.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final Group:</strong> ${count} '${currentChar}' → "${count}${currentChar}"
                    </div>
                `;
                
                terms.push(nextTerm);
                
                // Update the array with new term
                updateCountSayArray(terms);
                
                // Highlight the new term
                setTimeout(() => {
                    highlightTermInArray(termIndex);
                    
                    // Show term details
                    sequenceDetails.innerHTML = `
                        <div class="algorithm-explanation mt-3">
                            <h6>Term ${termIndex + 1} Generated: "${nextTerm}"</h6>
                            <p>Length: ${nextTerm.length} characters</p>
                        </div>
                    `;
                    
                    setTimeout(() => {
                        generateNextTerm(termIndex + 1);
                    }, 2000);
                }, 1000);
                
                return;
            }
            
            groupStep++;
            
            if (prevTerm[i] === currentChar) {
                // Same character
                count++;
                explanation.innerHTML = `Term ${termIndex + 1}: Same character '${currentChar}', count: ${count}`;
                
                processingSteps.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Group ${groupStep}:</strong> Same character '${currentChar}', count now ${count}
                    </div>
                `;
                
                // Show current processing state
                const currentState = nextTerm + `[${count}${currentChar}...]`;
                showIntermediateState(termIndex, currentState);
                
                setTimeout(() => {
                    processGroup(i + 1);
                }, 1500);
                
            } else {
                // Different character - add current group
                nextTerm += count + currentChar;
                explanation.innerHTML = `Term ${termIndex + 1}: New character! Adding "${count}${currentChar}"`;
                
                processingSteps.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Group ${groupStep}:</strong> Adding "${count}${currentChar}" → "${nextTerm}"
                    </div>
                `;
                
                // Reset for new character
                currentChar = prevTerm[i];
                count = 1;
                
                // Show intermediate result
                const currentState = nextTerm + `[${count}${currentChar}...]`;
                showIntermediateState(termIndex, currentState);
                
                setTimeout(() => {
                    processGroup(i + 1);
                }, 2000);
            }
        }
        
        // Start processing groups
        processGroup(1);
    }
    
    function updateCountSayArray(termsArray) {
        const arrayContainer = document.getElementById('countSayArray');
        arrayContainer.innerHTML = '';
        
        termsArray.forEach((term, index) => {
            const elementDiv = document.createElement('div');
            elementDiv.className = 'array-element dynamic-size';
            
            // Calculate dynamic width based on term length
            const baseWidth = 60;
            const widthIncrement = 15;
            const dynamicWidth = baseWidth + (term.length * widthIncrement);
            
            elementDiv.innerHTML = `
                <div class="element-value dynamic-size count-say-result" 
                     style="width: ${dynamicWidth}px; height: ${dynamicWidth}px;">
                    ${term}
                </div>
                <div class="element-index">${index}</div>
            `;
            arrayContainer.appendChild(elementDiv);
        });
    }
    
    function highlightTermInArray(termIndex) {
        const arrayElements = document.querySelectorAll('#countSayArray .array-element');
        arrayElements.forEach((el, index) => {
            const valueDiv = el.querySelector('.element-value');
            valueDiv.classList.remove('count-say-current', 'pulse');
            
            if (index === termIndex) {
                valueDiv.classList.add('count-say-current', 'pulse');
            }
        });
    }
    
    function showIntermediateState(termIndex, intermediateState) {
        const termsWithIntermediate = [...terms];
        // Add the intermediate state as the next term
        termsWithIntermediate[termIndex] = intermediateState;
        
        const arrayContainer = document.getElementById('countSayArray');
        arrayContainer.innerHTML = '';
        
        termsWithIntermediate.forEach((term, index) => {
            const elementDiv = document.createElement('div');
            elementDiv.className = 'array-element dynamic-size';
            
            if (index === termIndex) {
                // This is the intermediate term being generated
                const baseWidth = 60;
                const widthIncrement = 15;
                const dynamicWidth = baseWidth + (term.length * widthIncrement);
                
                elementDiv.innerHTML = `
                    <div class="element-value dynamic-size count-say-current" 
                         style="width: ${dynamicWidth}px; height: ${dynamicWidth}px;">
                        ${term}
                    </div>
                    <div class="element-index">${index} (generating...)</div>
                `;
            } else {
                // This is a completed term
                const baseWidth = 60;
                const widthIncrement = 15;
                const dynamicWidth = baseWidth + (term.length * widthIncrement);
                
                elementDiv.innerHTML = `
                    <div class="element-value dynamic-size count-say-result" 
                         style="width: ${dynamicWidth}px; height: ${dynamicWidth}px;">
                        ${term}
                    </div>
                    <div class="element-index">${index}</div>
                `;
            }
            arrayContainer.appendChild(elementDiv);
        });
    }
    
    // Start sequence generation
    generateNextTerm(0);
}

// NEW: Perform String Compression Visualization
function performStringCompressionVisualization(inputString) {
    isStringCompressionRunning = true;
    
    const compressionContainer = document.createElement('div');
    compressionContainer.className = 'dual-operation-container';
    compressionContainer.innerHTML = `
        <h5 class="text-center mb-3">String Compression (In-Place)</h5>
        
        <div class="array-group">
            <div class="array-label">Original String</div>
            <div class="original-array-container" id="originalCompressionArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Compression Process</div>
            <div class="transformed-array-container" id="compressionProcessArray"></div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>String Compression:</strong> Compress consecutive duplicate characters</p>
            <p class="mb-0" id="compressionExplanation">Starting string compression...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="compressionStepsContainer">
            <h6 class="text-center">Compression Steps</h6>
            <div class="steps-container" id="compressionSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Compressed Length</div>
            <div class="stats-value" id="compressedLengthValue">0</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3 w-100" id="continueAfterCompression" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array (Auto in 10s)
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(compressionContainer);
    
    executeStringCompression(inputString);
}

// NEW: Execute String Compression with Animation
function executeStringCompression(inputString) {
    const originalContainer = document.getElementById('originalCompressionArray');
    const processContainer = document.getElementById('compressionProcessArray');
    const explanation = document.getElementById('compressionExplanation');
    const stepsContainer = document.getElementById('compressionSteps');
    const compressedLengthValue = document.getElementById('compressedLengthValue');
    const continueButton = document.getElementById('continueAfterCompression');
    
    const chars = inputString.split('');
    let writeIndex = 0;
    let readIndex = 0;
    let step = 0;
    
    // Display original array
    renderArrayInContainer(chars, 'originalCompressionArray');
    renderArrayInContainer([...chars], 'compressionProcessArray');
    
    function compressStep() {
        if (readIndex >= chars.length) {
            // Compression completed
            explanation.innerHTML = `<strong>Compression Completed!</strong> Final compressed length: ${writeIndex}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Compression completed. New length: ${writeIndex}
                </div>
            `;
            
            compressedLengthValue.textContent = writeIndex;
            
            // Show final compressed array
            const finalArray = chars.slice(0, writeIndex);
            showFinalCompressedArray(finalArray);
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterCompression();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterCompression);
            
            return;
        }
        
        step++;
        const currentChar = chars[readIndex];
        let count = 0;
        
        explanation.innerHTML = `Step ${step}: Processing character '${currentChar}'`;
        
        // Count consecutive characters
        function countConsecutive() {
            if (readIndex < chars.length && chars[readIndex] === currentChar) {
                count++;
                
                // Highlight current character being counted
                const processElements = processContainer.querySelectorAll('.array-element');
                if (processElements[readIndex]) {
                    processElements[readIndex].querySelector('.element-value').classList.add('compression-current');
                }
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}.${count}:</strong> Found '${currentChar}' at index ${readIndex}, count: ${count}
                    </div>
                `;
                
                readIndex++;
                
                if (readIndex < chars.length && chars[readIndex] === currentChar) {
                    setTimeout(countConsecutive, 1000);
                } else {
                    processGroup();
                }
            } else {
                processGroup();
            }
        }
        
        function processGroup() {
            // Write character
            chars[writeIndex] = currentChar;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Write Character:</strong> Written '${currentChar}' at position ${writeIndex}
                </div>
            `;
            
            writeIndex++;
            
            // Write count if needed
            if (count > 1) {
                const countStr = count.toString();
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Write Count:</strong> Writing count "${countStr}" for '${currentChar}'
                    </div>
                `;
                
                function writeCountDigit(digitIndex) {
                    if (digitIndex >= countStr.length) {
                        // Continue with next character
                        updateVisualization();
                        setTimeout(compressStep, 1500);
                        return;
                    }
                    
                    const digit = countStr[digitIndex];
                    chars[writeIndex] = digit;
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Write Digit:</strong> Written '${digit}' at position ${writeIndex}
                        </div>
                    `;
                    
                    writeIndex++;
                    updateVisualization();
                    
                    setTimeout(() => {
                        writeCountDigit(digitIndex + 1);
                    }, 1000);
                }
                
                writeCountDigit(0);
            } else {
                updateVisualization();
                setTimeout(compressStep, 1500);
            }
        }
        
        function updateVisualization() {
            // Update the process array visualization
            const displayArray = [...chars];
            // Clear positions beyond writeIndex for clarity
            for (let i = writeIndex; i < displayArray.length; i++) {
                displayArray[i] = '';
            }
            renderArrayInContainer(displayArray, 'compressionProcessArray');
            
            // Highlight written positions
            const processElements = processContainer.querySelectorAll('.array-element');
            for (let i = 0; i < writeIndex; i++) {
                if (processElements[i]) {
                    const valueDiv = processElements[i].querySelector('.element-value');
                    valueDiv.classList.remove('compression-current');
                    if (isNaN(parseInt(chars[i]))) {
                        valueDiv.classList.add('compression-char');
                    } else {
                        valueDiv.classList.add('compression-count');
                    }
                }
            }
            
            compressedLengthValue.textContent = writeIndex;
        }
        
        // Start counting consecutive characters
        countConsecutive();
    }
    
    function showFinalCompressedArray(finalArray) {
        renderArrayInContainer(finalArray, 'compressionProcessArray');
        
        // Highlight the final compressed array
        const processElements = processContainer.querySelectorAll('.array-element');
        processElements.forEach((el, index) => {
            if (index < finalArray.length) {
                const valueDiv = el.querySelector('.element-value');
                valueDiv.classList.add('count-say-result', 'bounce');
            }
        });
    }
    
    // Start compression process
    compressStep();
}

// NEW: Return to Original after Count and Say
function returnToOriginalAfterCountSay() {
    // Reset to original array
    myArray = [...originalArrayForCountSay];
    originalArrayForCountSay = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isCountAndSayRunning = false;
    
    _oplog.info('Count and Say sequence completed - returned to original array');
    _notify.success('Returned to original array after Count and Say sequence');
}

// NEW: Return to Original after String Compression
function returnToOriginalAfterCompression() {
    // Reset to original array
    myArray = [...originalArrayForCompression];
    originalArrayForCompression = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isStringCompressionRunning = false;
    
    _oplog.info('String compression completed - returned to original array');
    _notify.success('Returned to original array after string compression');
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
        const elementDiv = document.createElement('div');
        elementDiv.className = 'array-element';
        elementDiv.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">${index}</div>
        `;
        container.appendChild(elementDiv);
    });
}
// NEW: Encode/Decode Strings Handler
function handleEncodeDecode() {
    if (isStringOperationRunning) {
        _notify.warning('A string operation is already in progress');
        return;
    }

    const input = stringsInput.value.trim();
    const delimiter = delimiterInput.value.trim() || '#';
    
    if (!input) {
        _notify.warning('Please enter strings to encode/decode');
        stringsInput.focus();
        return;
    }

    // Try to parse the input as JSON array
    let stringsArray;
    try {
        stringsArray = JSON.parse(input);
        if (!Array.isArray(stringsArray)) {
            throw new Error('Input must be a JSON array');
        }
    } catch (e) {
        _notify.show('Please enter a valid JSON array format: ["str1", "str2", ...]', 'danger');
        stringsInput.focus();
        return;
    }

    if (delimiter.length !== 1) {
        _notify.warning('Delimiter must be a single character');
        delimiterInput.focus();
        return;
    }

    isStringOperationRunning = true;
    originalArrayForStringOps = [...myArray];
    
    // Show encode/decode visualization
    showEncodeDecodeVisualization(stringsArray, delimiter);
}
// NEW: Set Log Count Handler - IMPROVED VERSION
function handleSetLogCount() {
    const count = parseInt(logCountInput.value);
    
    if (isNaN(count) || count < 1 || count > 20) {
        _notify.danger('Please enter a valid count between 1 and 20');
        logCountInput.focus();
        return;
    }

    logCount = count;
    logEntries = [];
    
    // Create input fields for logs - IMPROVED
    logInputs.innerHTML = '<label class="form-label">Enter Log Entries:</label>';
    for (let i = 0; i < count; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Log ${i + 1}</span>
            <input type="text" class="form-control log-entry" 
                   placeholder='e.g., "dig1 8 1 5 1"' data-index="${i}"
                   id="logEntry${i}">
        `;
        logInputs.appendChild(inputGroup);
    }

    // Show reorder button
    reorderLogsBtn.style.display = 'block';
    
    _notify.success(`Set ${count} log entries. Please enter the log data.`);
}

// NEW: Reorder Logs Handler - FIXED VERSION
function handleReorderLogs() {
    if (isStringOperationRunning) {
        _notify.warning('A string operation is already in progress');
        return;
    }

    // Collect log entries - FIXED SELECTOR
    const logInputElements = document.querySelectorAll('#logInputs .log-entry');
    logEntries = [];
    
    console.log('Found log input elements:', logInputElements.length); // Debug log
    
    for (let i = 0; i < logInputElements.length; i++) {
        const inputElement = logInputElements[i];
        // Check if element exists and has value property
        if (!inputElement || inputElement.value === undefined) {
            _notify.danger(`Error: Log input at position ${i + 1} is not valid`);
            return;
        }
        
        const value = inputElement.value.trim();
        if (value === '') {
            _notify.danger(`Please enter all log entries. Missing log at position ${i + 1}`);
            inputElement.focus();
            return;
        }
        logEntries.push(value);
    }

    if (logEntries.length === 0) {
        _notify.warning('No log entries to process');
        return;
    }

    console.log('Log entries collected:', logEntries); // Debug log
    
    isStringOperationRunning = true;
    originalArrayForStringOps = [...myArray];
    
    // Show reorder logs visualization
    showReorderLogsVisualization();
}


// NEW: Show Encode/Decode Visualization
function showEncodeDecodeVisualization(stringsArray, delimiter) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Encode and Decode Strings</h5>
        
        <div class="array-group">
            <div class="array-label">Original Strings</div>
            <div class="original-array-container" id="originalStrings"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Encoded String</div>
            <div class="transformed-array-container" id="encodedString"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Decoded Strings</div>
            <div class="transformed-array-container" id="decodedStrings"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Encode/Decode Process:</strong> Using length-prefix encoding with "${delimiter}" delimiter</p>
            <p class="mb-0" id="encodeDecodeExplanation">Starting encode/decode process...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="encodeDecodeStepsContainer">
            <h6 class="text-center">Encode/Decode Steps</h6>
            <div class="steps-container" id="encodeDecodeSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterStringOp" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Render original strings
    renderStringArrayInContainer(stringsArray, 'originalStrings');
    
    // Start encode/decode animation
    performEncodeDecodeAnimation(stringsArray, delimiter);
}

// NEW: Perform Encode/Decode Animation
function performEncodeDecodeAnimation(stringsArray, delimiter) {
    const originalContainer = document.getElementById('originalStrings');
    const encodedContainer = document.getElementById('encodedString');
    const decodedContainer = document.getElementById('decodedStrings');
    const explanation = document.getElementById('encodeDecodeExplanation');
    const stepsContainer = document.getElementById('encodeDecodeSteps');
    const continueButton = document.getElementById('continueAfterStringOp');
    
    let step = 0;
    let encodedString = '';
    let decodedArray = [];
    
    function performEncodeDecodeStep() {
        switch (step) {
            case 0:
                // Step 1: Show original strings
                explanation.innerHTML = 'Step 1: Original strings to encode';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 1:</strong> Original strings: [${stringsArray.map(s => `"${s}"`).join(', ')}]
                    </div>
                `;
                break;
                
            case 1:
                // Step 2: Start encoding process
                explanation.innerHTML = 'Step 2: Starting encoding process...';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 2:</strong> Encoding format: length${delimiter}string
                    </div>
                `;
                break;
                
            case 2:
                // Step 3: Encode each string
                performStringEncoding(0);
                return;
                
            case 3:
                // Step 4: Show complete encoded string
                explanation.innerHTML = `Step 4: Complete encoded string: "${encodedString}"`;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 4:</strong> Final encoded string: "${encodedString}"
                    </div>
                `;
                
                // Display encoded string
                renderEncodedStringInContainer(encodedString, 'encodedString');
                break;
                
            case 4:
                // Step 5: Start decoding process
                explanation.innerHTML = 'Step 5: Starting decoding process...';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 5:</strong> Decoding from: "${encodedString}"
                    </div>
                `;
                break;
                
            case 5:
                // Step 6: Decode step by step
                performStringDecoding(0, encodedString);
                return;
                
            case 6:
                // Step 7: Show complete decoded array
                explanation.innerHTML = 'Step 7: Decoding completed successfully!';
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 7:</strong> Decoded strings match original: ${JSON.stringify(stringsArray) === JSON.stringify(decodedArray)}
                    </div>
                `;
                
                // Display decoded strings
                renderStringArrayInContainer(decodedArray, 'decodedStrings');
                break;
                
            case 7:
                // Operation completed
                explanation.innerHTML = '<strong>Encode/Decode Operation Completed!</strong> Strings successfully encoded and decoded.';
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Final:</strong> Operation completed successfully!
                    </div>
                `;
                
                continueButton.style.display = 'block';
                
                // Auto-return after 10 seconds
                setTimeout(() => {
                    returnToOriginalAfterStringOp();
                }, 10000);
                
                continueButton.addEventListener('click', returnToOriginalAfterStringOp);
                return;
        }
        
        step++;
        setTimeout(performEncodeDecodeStep, 2000);
    }
    
    function performStringEncoding(index) {
        if (index >= stringsArray.length) {
            step++;
            performEncodeDecodeStep();
            return;
        }
        
        const str = stringsArray[index];
        const encodedPart = `${str.length}${delimiter}${str}`;
        
        explanation.innerHTML = `Step 3: Encoding string ${index + 1}: "${str}" → "${encodedPart}"`;
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 3.${index + 1}:</strong> Encode "${str}" → "${encodedPart}"
            </div>
        `;
        
        // Highlight current string being encoded
        const originalElements = originalContainer.querySelectorAll('.array-element');
        if (index < originalElements.length) {
            const element = originalElements[index].querySelector('.element-value');
            element.classList.add('create', 'pulse');
            
            setTimeout(() => {
                element.classList.remove('create', 'pulse');
            }, 1000);
        }
        
        encodedString += encodedPart;
        
        // Update encoded string display progressively
        setTimeout(() => {
            renderEncodedStringInContainer(encodedString, 'encodedString');
            performStringEncoding(index + 1);
        }, 1500);
    }
    
    function performStringDecoding(index, remainingString) {
        if (remainingString.length === 0) {
            step++;
            performEncodeDecodeStep();
            return;
        }
        
        // Find delimiter
        const delimiterIdx = remainingString.indexOf(delimiter);
        if (delimiterIdx === -1) {
            step++;
            performEncodeDecodeStep();
            return;
        }
        
        const lengthStr = remainingString.substring(0, delimiterIdx);
        const length = parseInt(lengthStr);
        const str = remainingString.substring(delimiterIdx + 1, delimiterIdx + 1 + length);
        
        explanation.innerHTML = `Step 6: Decoding part ${index + 1}: "${lengthStr}${delimiter}${str}" → "${str}"`;
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step 6.${index + 1}:</strong> Decode "${lengthStr}${delimiter}${str}" → "${str}"
            </div>
        `;
        
        decodedArray.push(str);
        const newRemainingString = remainingString.substring(delimiterIdx + 1 + length);
        
        // Update decoded array display progressively
        setTimeout(() => {
            renderStringArrayInContainer(decodedArray, 'decodedStrings');
            performStringDecoding(index + 1, newRemainingString);
        }, 1500);
    }
    
    // Start the process
    performEncodeDecodeStep();
}

// NEW: Show Reorder Logs Visualization - FIXED VERSION
function showReorderLogsVisualization() {
    // Clear any existing content first
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Reorder Data in Log Files</h5>
        
        <div class="array-group">
            <div class="array-label">Original Logs</div>
            <div class="original-array-container" id="originalLogs"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Reordered Logs</div>
            <div class="transformed-array-container" id="reorderedLogs"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Reorder Process:</strong> Letter logs first (sorted), then digit logs (original order)</p>
            <p class="mb-0" id="reorderLogsExplanation">Starting log reordering process...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="reorderLogsStepsContainer">
            <h6 class="text-center">Reorder Steps</h6>
            <div class="steps-container" id="reorderLogsSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterReorderLogs" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    mainContainer.appendChild(dualContainer);
    
    // Render original logs
    renderStringArrayInContainer(logEntries, 'originalLogs');
    
    // Start reorder logs animation after a short delay to ensure DOM is ready
    setTimeout(() => {
        performReorderLogsAnimation();
    }, 100);
}
// NEW: Perform Reorder Logs Animation - SIMPLIFIED AND FIXED
function performReorderLogsAnimation() {
    const originalContainer = document.getElementById('originalLogs');
    const reorderedContainer = document.getElementById('reorderedLogs');
    const explanation = document.getElementById('reorderLogsExplanation');
    const stepsContainer = document.getElementById('reorderLogsSteps');
    const continueButton = document.getElementById('continueAfterReorderLogs');

    // Clear previous steps
    if (stepsContainer) {
        stepsContainer.innerHTML = '';
    }
    
    let currentStep = 0;
    
    // Step 1: Show original logs
    function step1() {
        if (!explanation) return;
        
        explanation.innerHTML = 'Step 1: Original log entries';
        if (stepsContainer) {
            stepsContainer.innerHTML = `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Processing ${logEntries.length} log entries
                </div>
            `;
        }
        
        // Highlight all logs briefly
        if (originalContainer) {
            const elements = originalContainer.querySelectorAll('.array-element');
            elements.forEach((element, index) => {
                setTimeout(() => {
                    const valueDiv = element.querySelector('.element-value');
                    if (valueDiv) {
                        valueDiv.classList.add('info-color', 'pulse');
                        setTimeout(() => {
                            valueDiv.classList.remove('pulse');
                        }, 800);
                    }
                }, index * 200);
            });
        }
        
        setTimeout(step2, 2000);
    }
    
    // Step 2: Separate letter logs and digit logs
    function step2() {
        if (!explanation) return;
        
        explanation.innerHTML = 'Step 2: Separating letter logs and digit logs';
        if (stepsContainer) {
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step 2:</strong> Identifying letter logs and digit logs
                </div>
            `;
        }
        
        const letterLogs = [];
        const digitLogs = [];
        
        let processed = 0;
        
        function processNextLog() {
            if (processed >= logEntries.length) {
                // Store for next steps
                window.tempLetterLogs = letterLogs;
                window.tempDigitLogs = digitLogs;
                
                if (stepsContainer) {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 2 Complete:</strong> Found ${letterLogs.length} letter logs and ${digitLogs.length} digit logs
                        </div>
                    `;
                }
                
                setTimeout(step3, 1500);
                return;
            }
            
            const log = logEntries[processed];
            const firstSpaceIdx = log.indexOf(' ');
            let content = '';
            
            if (firstSpaceIdx !== -1) {
                content = log.substring(firstSpaceIdx + 1);
            }
            
            if (explanation) {
                explanation.innerHTML = `Step 2: Processing log ${processed + 1}: "${log}"`;
            }
            
            // Highlight in original container
            if (originalContainer) {
                const elements = originalContainer.querySelectorAll('.array-element');
                if (elements[processed]) {
                    const element = elements[processed].querySelector('.element-value');
                    if (element) {
                        if (content && content[0].match(/\d/)) {
                            // Digit log
                            element.classList.add('warning-color', 'pulse');
                            digitLogs.push(log);
                        } else {
                            // Letter log
                            element.classList.add('success-color', 'pulse');
                            letterLogs.push(log);
                        }
                        
                        if (stepsContainer) {
                            stepsContainer.innerHTML += `
                                <div class="algorithm-step">
                                    <strong>Step 2.${processed + 1}:</strong> "${log}" → ${content && content[0].match(/\d/) ? 'Digit log' : 'Letter log'}
                                </div>
                            `;
                        }
                        
                        setTimeout(() => {
                            element.classList.remove('pulse');
                            processed++;
                            processNextLog();
                        }, 1000);
                        return;
                    }
                }
            }
            
            // If highlighting fails, just process without animation
            if (content && content[0].match(/\d/)) {
                digitLogs.push(log);
            } else {
                letterLogs.push(log);
            }
            
            processed++;
            setTimeout(processNextLog, 500);
        }
        
        processNextLog();
    }
    
    // Step 3: Sort letter logs
    function step3() {
        if (!explanation) return;
        
        explanation.innerHTML = 'Step 3: Sorting letter logs lexicographically';
        if (stepsContainer) {
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step 3:</strong> Sorting ${window.tempLetterLogs ? window.tempLetterLogs.length : 0} letter logs
                </div>
            `;
        }
        
        if (!window.tempLetterLogs || window.tempLetterLogs.length <= 1) {
            if (stepsContainer) {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Step 3 Complete:</strong> No sorting needed for ${window.tempLetterLogs ? window.tempLetterLogs.length : 0} letter logs
                    </div>
                `;
            }
            setTimeout(step4, 1500);
            return;
        }
        
        // Sort letter logs immediately
        const sortedLetterLogs = [...window.tempLetterLogs].sort((a, b) => {
            const idxA = a.indexOf(' ');
            const idxB = b.indexOf(' ');
            const contentA = a.substring(idxA + 1);
            const contentB = b.substring(idxB + 1);
            const identifierA = a.substring(0, idxA);
            const identifierB = b.substring(0, idxB);
            
            if (contentA !== contentB) {
                return contentA.localeCompare(contentB);
            }
            return identifierA.localeCompare(identifierB);
        });
        
        window.tempLetterLogs = sortedLetterLogs;
        
        // Show sorting animation
        let sortStep = 0;
        const totalSortSteps = 3;
        
        function showSortAnimation() {
            if (sortStep >= totalSortSteps) {
                if (stepsContainer) {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step 3 Complete:</strong> Letter logs sorted lexicographically
                        </div>
                    `;
                }
                setTimeout(step4, 1500);
                return;
            }
            
            sortStep++;
            if (explanation) {
                explanation.innerHTML = `Step 3: Sorting letter logs (pass ${sortStep}/${totalSortSteps})`;
            }
            setTimeout(showSortAnimation, 800);
        }
        
        showSortAnimation();
    }
    
    // Step 4: Show final result
    function step4() {
        if (!explanation) return;
        
        explanation.innerHTML = 'Step 4: Combining letter logs (sorted) and digit logs (original order)';
        
        const reorderedLogs = window.tempLetterLogs && window.tempDigitLogs 
            ? [...window.tempLetterLogs, ...window.tempDigitLogs] 
            : [...logEntries]; // Fallback
        
        if (stepsContainer) {
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step 4:</strong> Combined ${window.tempLetterLogs ? window.tempLetterLogs.length : 0} letter logs + ${window.tempDigitLogs ? window.tempDigitLogs.length : 0} digit logs
                </div>
            `;
        }
        
        // Show final reordered logs
        if (reorderedContainer) {
            renderStringArrayInContainer(reorderedLogs, 'reorderedLogs');
        }
        
        // Highlight the result
        if (reorderedContainer) {
            const elements = reorderedContainer.querySelectorAll('.array-element');
            elements.forEach((element, index) => {
                setTimeout(() => {
                    const valueDiv = element.querySelector('.element-value');
                    if (valueDiv) {
                        if (window.tempLetterLogs && index < window.tempLetterLogs.length) {
                            // Letter log (green)
                            valueDiv.classList.add('success-color', 'pulse');
                        } else {
                            // Digit log (yellow)
                            valueDiv.classList.add('warning-color', 'pulse');
                        }
                        setTimeout(() => {
                            valueDiv.classList.remove('pulse');
                        }, 800);
                    }
                }, index * 200);
            });
        }
        
        if (stepsContainer) {
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 4 Complete:</strong> Reordering completed successfully!
                </div>
            `;
        }
        
        setTimeout(finalStep, 3000);
    }
    
    // Final step: Show completion and return button
    function finalStep() {
        if (explanation) {
            explanation.innerHTML = '<strong>Log Reordering Completed!</strong> Logs successfully reordered.';
        }
        
        if (stepsContainer) {
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Letter logs first (sorted), digit logs last
                </div>
            `;
        }
        
        if (continueButton) {
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            const autoReturnTimer = setTimeout(() => {
                cleanupAndReturn();
            }, 10000);
            
            continueButton.addEventListener('click', () => {
                clearTimeout(autoReturnTimer);
                cleanupAndReturn();
            });
        } else {
            // If continue button not found, auto-return after 12 seconds
            setTimeout(cleanupAndReturn, 12000);
        }
    }
    
    function cleanupAndReturn() {
        // Clean up temporary data
        if (window.tempLetterLogs) delete window.tempLetterLogs;
        if (window.tempDigitLogs) delete window.tempDigitLogs;
        
        returnToOriginalAfterStringOp();
    }
    
    // Start the animation
    step1();
}


// NEW: Helper function to render string arrays - ROBUST VERSION
function renderStringArrayInContainer(stringsArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error('Container not found:', containerId);
        return;
    }
    
    container.innerHTML = '';
    
    if (!stringsArray || stringsArray.length === 0) {
        container.innerHTML = '<div class="array-empty-state"><i class="fas fa-layer-group"></i><h4>No Data</h4></div>';
        return;
    }
    
    stringsArray.forEach((str, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        
        const valueDiv = document.createElement('div');
        valueDiv.className = 'element-value';
        valueDiv.textContent = str;
        valueDiv.style.wordBreak = 'break-word';
        valueDiv.style.minHeight = '60px';
        valueDiv.style.display = 'flex';
        valueDiv.style.alignItems = 'center';
        valueDiv.style.justifyContent = 'center';
        valueDiv.style.textAlign = 'center';
        valueDiv.style.padding = '5px';
        
        const indexDiv = document.createElement('div');
        indexDiv.className = 'element-index';
        indexDiv.textContent = index;
        
        arrayElement.appendChild(valueDiv);
        arrayElement.appendChild(indexDiv);
        container.appendChild(arrayElement);
    });
}
// NEW: Helper function to render encoded string
function renderEncodedStringInContainer(encodedString, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    const arrayElement = document.createElement('div');
    arrayElement.className = 'array-element';
    
    const valueDiv = document.createElement('div');
    valueDiv.className = 'element-value';
    valueDiv.textContent = encodedString;
    valueDiv.style.minWidth = '200px';
    valueDiv.style.wordBreak = 'break-all';
    valueDiv.style.minHeight = '60px';
    valueDiv.style.display = 'flex';
    valueDiv.style.alignItems = 'center';
    valueDiv.style.justifyContent = 'center';
    valueDiv.style.textAlign = 'center';
    valueDiv.style.padding = '5px';
    
    const indexDiv = document.createElement('div');
    indexDiv.className = 'element-index';
    indexDiv.textContent = 'Encoded';
    
    arrayElement.appendChild(valueDiv);
    arrayElement.appendChild(indexDiv);
    container.appendChild(arrayElement);
}

// NEW: Return to Original after String Operations
function returnToOriginalAfterStringOp() {
    // Reset to original array
    myArray = [...originalArrayForStringOps];
    originalArrayForStringOps = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isStringOperationRunning = false;
    
    // Clear inputs
    stringsInput.value = '';
    delimiterInput.value = '#';
    logCountInput.value = '';
    logInputs.innerHTML = '';
    reorderLogsBtn.style.display = 'none';
    logEntries = [];
    logCount = 0;
    
    _oplog.info('String operation completed - returned to original array');
    _notify.success('Returned to original array after string operation');
}
// Pattern Search Handler
function handlePatternAlgorithm(algorithm) {
    if (isPatternSearchRunning) {
        _notify.warning('A pattern search operation is already in progress');
        return;
    }

    currentPatternAlgorithm = algorithm;
    
    // Set title based on algorithm
    const algorithmName = algorithm === 'rabin-karp' ? 'Rabin-Karp' : 'Z-Algorithm';
    patternAlgorithmTitle.textContent = `${algorithmName} Pattern Search`;
    
    // Show input group
    patternSearchGroup.style.display = 'block';
    searchTextInput.focus();
    
    // Clear previous inputs
    searchTextInput.value = '';
    searchPatternInput.value = '';
    
    _oplog.info(`Started ${algorithmName} pattern search operation`);
}

// Execute Pattern Search
function executePatternSearch() {
    const text = searchTextInput.value.trim();
    const pattern = searchPatternInput.value.trim();
    
    if (text === '') {
        _notify.danger('Please enter the text to search in');
        searchTextInput.focus();
        return;
    }
    
    if (pattern === '') {
        _notify.danger('Please enter the pattern to search for');
        searchPatternInput.focus();
        return;
    }
    
    if (pattern.length > text.length) {
        _notify.danger('Pattern cannot be longer than text');
        searchPatternInput.focus();
        return;
    }
    
    // Store original array
    originalArrayBeforePatternSearch = [...myArray];
    
    // Hide input group
    patternSearchGroup.style.display = 'none';
    
    // Start pattern search visualization
    if (currentPatternAlgorithm === 'rabin-karp') {
        showRabinKarpVisualization(text, pattern);
    } else {
        showZAlgorithmVisualization(text, pattern);
    }
}

// Cancel Pattern Search
function cancelPatternSearch() {
    patternSearchGroup.style.display = 'none';
    searchTextInput.value = '';
    searchPatternInput.value = '';
    currentPatternAlgorithm = null;
    
    _oplog.info('Cancelled pattern search operation');
    _notify.info('Pattern search operation cancelled');
}

// Rabin-Karp Algorithm Visualization
function showRabinKarpVisualization(text, pattern) {
    isPatternSearchRunning = true;
    
    const container = document.createElement('div');
    container.className = 'pattern-search-container';
    container.innerHTML = `
        <h5 class="text-center mb-3">Rabin-Karp Algorithm Visualization</h5>
        
        <div class="mb-3">
            <strong>Text:</strong>
            <div class="string-display" id="rabinTextDisplay">${text}</div>
        </div>
        
        <div class="mb-3">
            <strong>Pattern:</strong>
            <div class="string-display" id="rabinPatternDisplay">${pattern}</div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Rabin-Karp Algorithm:</strong> Uses rolling hash to efficiently search for patterns</p>
            <p class="mb-0" id="rabinExplanation">Initializing Rabin-Karp algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="rabinStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="rabinSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Found Indices</div>
            <div class="stats-value" id="rabinResults">[]</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="rabinContinueBtn">
            <i class="fas fa-undo me-1"></i>Return to Original Array (Auto in 10s)
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    executeRabinKarpAlgorithm(text, pattern);
}

// Execute Rabin-Karp Algorithm
function executeRabinKarpAlgorithm(text, pattern) {
    const textDisplay = document.getElementById('rabinTextDisplay');
    const patternDisplay = document.getElementById('rabinPatternDisplay');
    const explanation = document.getElementById('rabinExplanation');
    const stepsContainer = document.getElementById('rabinSteps');
    const resultsDisplay = document.getElementById('rabinResults');
    const continueButton = document.getElementById('rabinContinueBtn');
    
    const n = text.length;
    const m = pattern.length;
    const base = 256;
    const prime = 101;
    const result = [];
    let step = 0;
    
    function executeStep() {
        if (step === 0) {
            // Step 1: Calculate hash values
            explanation.innerHTML = 'Step 1: Calculating hash values for pattern and first window...';
            
            let patternHash = 0;
            let textHash = 0;
            let h = 1;
            
            // Calculate h = base^(m-1) % prime
            for (let i = 0; i < m - 1; i++) {
                h = (h * base) % prime;
            }
            
            // Calculate initial hash values
            for (let i = 0; i < m; i++) {
                patternHash = (base * patternHash + text.charCodeAt(i)) % prime;
                textHash = (base * textHash + text.charCodeAt(i)) % prime;
            }
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Pattern hash = ${patternHash}, First window hash = ${textHash}
                </div>
            `;
            
            // Highlight first window in text
            updateTextDisplay(textDisplay, text, 0, m, 'pattern-current');
            
            step++;
            setTimeout(executeStep, 2000);
            
        } else if (step <= n - m + 1) {
            const i = step - 1;
            
            explanation.innerHTML = `Step ${step + 1}: Checking window starting at index ${i}...`;
            
            // Calculate hash values for current window
            let patternHash = 0;
            let textHash = 0;
            let h = 1;
            
            for (let j = 0; j < m - 1; j++) {
                h = (h * base) % prime;
            }
            
            for (let j = 0; j < m; j++) {
                patternHash = (base * patternHash + pattern.charCodeAt(j)) % prime;
                textHash = (base * textHash + text.charCodeAt(i + j)) % prime;
            }
            
            // Highlight current window
            updateTextDisplay(textDisplay, text, i, m, 'pattern-current');
            
            if (patternHash === textHash) {
                // Hash match - check character by character
                let match = true;
                for (let j = 0; j < m; j++) {
                    if (text[i + j] !== pattern[j]) {
                        match = false;
                        break;
                    }
                }
                
                if (match) {
                    // Pattern found!
                    result.push(i);
                    updateTextDisplay(textDisplay, text, i, m, 'pattern-match');
                    
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>Step ${step + 1}:</strong> Hash match confirmed! Pattern found at index ${i}
                        </div>
                    `;
                    
                    resultsDisplay.textContent = JSON.stringify(result);
                } else {
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step + 1}:</strong> Hash collision - characters don't match
                        </div>
                    `;
                }
            } else {
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step + 1}:</strong> Hash mismatch - moving to next window
                    </div>
                `;
            }
            
            step++;
            if (step <= n - m + 1) {
                setTimeout(executeStep, 1500);
            } else {
                executeStep(); // Final step
            }
            
        } else {
            // Algorithm completed
            explanation.innerHTML = `<strong>Rabin-Karp Algorithm Completed!</strong> Found ${result.length} occurrence(s)`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Pattern found at indices: [${result.join(', ')}]
                </div>
            `;
            
            // Highlight all matches
            result.forEach((index, idx) => {
                setTimeout(() => {
                    updateTextDisplay(textDisplay, text, index, m, 'pattern-match');
                }, idx * 300);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                resetAfterPatternSearch();
            }, 10000);
            
            continueButton.addEventListener('click', resetAfterPatternSearch);
        }
    }
    
    // Start execution
    executeStep();
}

// Z-Algorithm Visualization
function showZAlgorithmVisualization(text, pattern) {
    isPatternSearchRunning = true;
    
    const container = document.createElement('div');
    container.className = 'pattern-search-container';
    container.innerHTML = `
        <h5 class="text-center mb-3">Z-Algorithm Visualization</h5>
        
        <div class="mb-3">
            <strong>Text:</strong>
            <div class="string-display" id="zTextDisplay">${text}</div>
        </div>
        
        <div class="mb-3">
            <strong>Pattern:</strong>
            <div class="string-display" id="zPatternDisplay">${pattern}</div>
        </div>
        
        <div class="mb-3">
            <strong>Combined String:</strong>
            <div class="string-display" id="zCombinedDisplay">${pattern}$${text}</div>
        </div>
        
        <div class="algorithm-explanation">
            <p class="mb-2"><strong>Z-Algorithm:</strong> Uses Z-array to find pattern occurrences</p>
            <p class="mb-0" id="zExplanation">Initializing Z-algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="zStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="zSteps"></div>
        </div>
        
        <div class="z-array-display" id="zArrayDisplay">
            <strong>Z-Array:</strong> Computing...
        </div>
        
        <div class="stats-card mt-3">
            <div>Found Indices</div>
            <div class="stats-value" id="zResults">[]</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="zContinueBtn">
            <i class="fas fa-undo me-1"></i>Return to Original Array (Auto in 10s)
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(container);
    
    executeZAlgorithm(text, pattern);
}

// Execute Z-Algorithm
function executeZAlgorithm(text, pattern) {
    const textDisplay = document.getElementById('zTextDisplay');
    const patternDisplay = document.getElementById('zPatternDisplay');
    const combinedDisplay = document.getElementById('zCombinedDisplay');
    const explanation = document.getElementById('zExplanation');
    const stepsContainer = document.getElementById('zSteps');
    const zArrayDisplay = document.getElementById('zArrayDisplay');
    const resultsDisplay = document.getElementById('zResults');
    const continueButton = document.getElementById('zContinueBtn');
    
    const combined = pattern + '$' + text;
    const n = combined.length;
    const m = pattern.length;
    const z = new Array(n).fill(0);
    const result = [];
    let step = 0;
    let l = 0, r = 0;
    
    function executeStep(i) {
        if (i >= n) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Z-Algorithm Completed!</strong> Found ${result.length} occurrence(s)`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Pattern found at indices: [${result.join(', ')}]
                </div>
            `;
            
            // Display final Z-array
            zArrayDisplay.innerHTML = `<strong>Z-Array:</strong> [${z.join(', ')}]`;
            
            // Highlight all matches in text
            result.forEach((index, idx) => {
                setTimeout(() => {
                    updateTextDisplay(textDisplay, text, index, m, 'pattern-match');
                }, idx * 300);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                resetAfterPatternSearch();
            }, 10000);
            
            continueButton.addEventListener('click', resetAfterPatternSearch);
            
            return;
        }
        
        step++;
        
        if (i === 0) {
            // First element (always length of string)
            z[0] = n;
            explanation.innerHTML = 'Step 1: Initializing Z-array...';
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step 1:</strong> z[0] = ${z[0]} (length of combined string)
                </div>
            `;
            updateZArrayDisplay(zArrayDisplay, z, i);
            setTimeout(() => executeStep(1), 1500);
            
        } else {
            explanation.innerHTML = `Step ${step}: Computing z[${i}]...`;
            
            if (i <= r) {
                // Inside Z-box
                z[i] = Math.min(r - i + 1, z[i - l]);
                stepsContainer.innerHTML += `
                    <div class="algorithm-step">
                        <strong>Step ${step}:</strong> Inside Z-box [${l}, ${r}], z[${i}] = min(${r - i + 1}, ${z[i - l]}) = ${z[i]}
                    </div>
                `;
            }
            
            // Extend the Z-box
            updateCombinedDisplay(combinedDisplay, combined, i, z[i], l, r);
            
            let extendSteps = 0;
            function extendZBox() {
                if (i + z[i] < n && combined[z[i]] === combined[i + z[i]]) {
                    z[i]++;
                    extendSteps++;
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step">
                            <strong>Step ${step}.${extendSteps}:</strong> Extending z[${i}] = ${z[i]}
                        </div>
                    `;
                    updateCombinedDisplay(combinedDisplay, combined, i, z[i], l, r);
                    setTimeout(extendZBox, 800);
                } else {
                    // Update Z-box if needed
                    if (i + z[i] - 1 > r) {
                        l = i;
                        r = i + z[i] - 1;
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Step ${step}.${extendSteps + 1}:</strong> Updated Z-box to [${l}, ${r}]
                            </div>
                        `;
                    }
                    
                    // Check if this is a pattern match
                    if (z[i] === m && i > m) {
                        const textIndex = i - m - 1;
                        result.push(textIndex);
                        resultsDisplay.textContent = JSON.stringify(result);
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Match Found:</strong> Pattern at text index ${textIndex}
                            </div>
                        `;
                    }
                    
                    updateZArrayDisplay(zArrayDisplay, z, i);
                    setTimeout(() => executeStep(i + 1), 1000);
                }
            }
            
            extendZBox();
        }
    }
    
    // Start execution
    executeStep(0);
}

// Helper Functions
function updateTextDisplay(displayElement, text, start, length, className) {
    let html = '';
    for (let i = 0; i < text.length; i++) {
        if (i >= start && i < start + length) {
            html += `<span class="${className}">${text[i]}</span>`;
        } else {
            html += text[i];
        }
    }
    displayElement.innerHTML = html;
}

function updateCombinedDisplay(displayElement, combined, currentIndex, zValue, l, r) {
    let html = '';
    for (let i = 0; i < combined.length; i++) {
        if (i === currentIndex) {
            html += `<span class="pattern-current">${combined[i]}</span>`;
        } else if (i >= l && i <= r) {
            html += `<span class="z-box">${combined[i]}</span>`;
        } else if (i >= currentIndex && i < currentIndex + zValue) {
            html += `<span class="pattern-match">${combined[i]}</span>`;
        } else {
            html += combined[i];
        }
    }
    displayElement.innerHTML = html;
}

function updateZArrayDisplay(displayElement, zArray, currentIndex) {
    let html = '<strong>Z-Array:</strong> [';
    for (let i = 0; i < zArray.length; i++) {
        if (i === currentIndex) {
            html += `<span class="pattern-current">${zArray[i]}</span>`;
        } else if (zArray[i] > 0) {
            html += `<span class="pattern-match">${zArray[i]}</span>`;
        } else {
            html += zArray[i];
        }
        if (i < zArray.length - 1) html += ', ';
    }
    html += ']';
    displayElement.innerHTML = html;
}

function resetAfterPatternSearch() {
    // Reset to original array
    myArray = [...originalArrayBeforePatternSearch];
    originalArrayBeforePatternSearch = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isPatternSearchRunning = false;
    currentPatternAlgorithm = null;
    
    // Clear inputs
    searchTextInput.value = '';
    searchPatternInput.value = '';
    
    _oplog.info('Pattern search completed - returned to original array');
    _notify.success('Returned to original array after pattern search');
}
// NEW: Word Abbreviation Validation Handler
function handleWordAbbrValidation() {
    const word = wordInput.value.trim();
    const abbr = abbrInput.value.trim();
    
    // Validation
    if (word === '') {
        _notify.danger('Please enter a word');
        wordInput.focus();
        return;
    }
    
    if (abbr === '') {
        _notify.danger('Please enter an abbreviation');
        abbrInput.focus();
        return;
    }
    
    // Validate abbreviation format (alphanumeric only)
    const alphanumericRegex = /^[a-zA-Z0-9]+$/;
    if (!alphanumericRegex.test(abbr)) {
        _notify.show('Abbreviation must be alphanumeric only (e.g., w3b4j9)', 'danger');
        abbrInput.focus();
        return;
    }
    
    if (isWordAbbrValidationRunning) {
        _notify.warning('Word abbreviation validation is already in progress');
        return;
    }
    
    isWordAbbrValidationRunning = true;
    originalWord = word;
    originalAbbr = abbr;
    
    // Show validation visualization
    showWordAbbrValidationVisualization(word, abbr);
}
// NEW: Show Word Abbreviation Validation Visualization
function showWordAbbrValidationVisualization(word, abbr) {
    const validationContainer = document.createElement('div');
    validationContainer.className = 'word-abbr-container';
    validationContainer.innerHTML = `
        <h5 class="text-center mb-4">Word Abbreviation Validation</h5>
        
        <div class="array-group">
            <div class="array-label">Word: "${word}"</div>
            <div class="word-display" id="wordDisplay"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Abbreviation: "${abbr}"</div>
            <div class="abbr-display" id="abbrDisplay"></div>
        </div>
        
        <div class="abbr-validation-explanation">
            <p class="mb-2"><strong>Validation Algorithm:</strong> Matching abbreviation with word using two pointers</p>
            <p class="mb-0" id="abbrExplanation">Starting validation process...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="abbrStepsContainer">
            <h6 class="text-center">Validation Steps</h6>
            <div class="steps-container" id="abbrSteps"></div>
        </div>
        
        <div class="validation-result" id="validationResult" style="display: none;"></div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterValidation" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Array Operations
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(validationContainer);
    
    renderWordAndAbbr(word, abbr);
    performWordAbbrValidation(word, abbr);
}
// NEW: Render Word and Abbreviation
function renderWordAndAbbr(word, abbr) {
    const wordDisplay = document.getElementById('wordDisplay');
    const abbrDisplay = document.getElementById('abbrDisplay');
    
    // Clear previous content
    wordDisplay.innerHTML = '';
    abbrDisplay.innerHTML = '';
    
    // Render word characters
    for (let i = 0; i < word.length; i++) {
        const charElement = document.createElement('div');
        charElement.className = 'char-element';
        charElement.textContent = word[i];
        charElement.setAttribute('data-index', i);
        wordDisplay.appendChild(charElement);
    }
    
    // Render abbreviation characters
    for (let i = 0; i < abbr.length; i++) {
        const charElement = document.createElement('div');
        charElement.className = 'char-element';
        charElement.textContent = abbr[i];
        if (abbr[i].match(/\d/)) {
            charElement.classList.add('number');
        }
        charElement.setAttribute('data-index', i);
        abbrDisplay.appendChild(charElement);
    }
}

// NEW: Perform Word Abbreviation Validation with Animation
function performWordAbbrValidation(word, abbr) {
    const wordDisplay = document.getElementById('wordDisplay');
    const abbrDisplay = document.getElementById('abbrDisplay');
    const explanation = document.getElementById('abbrExplanation');
    const stepsContainer = document.getElementById('abbrSteps');
    const validationResult = document.getElementById('validationResult');
    const continueButton = document.getElementById('continueAfterValidation');
    
    let i = 0; // pointer for word
    let j = 0; // pointer for abbr
    let step = 0;
    let isValid = true;
    
    function performValidationStep() {
        if (i >= word.length || j >= abbr.length) {
            // Validation completed
            const finalResult = (i === word.length && j === abbr.length);
            
            if (finalResult) {
                explanation.innerHTML = '<strong>Validation Successful!</strong> Both pointers reached the end simultaneously.';
                validationResult.innerHTML = `
                    <div class="validation-success">
                        <i class="fas fa-check-circle me-2"></i>
                        VALID: "${abbr}" is a valid abbreviation of "${word}"
                    </div>
                `;
                _oplog.success(`Word abbreviation validation: "${abbr}" is VALID for "${word}"`);
            } else {
                explanation.innerHTML = '<strong>Validation Failed!</strong> Pointers did not reach the end together.';
                validationResult.innerHTML = `
                    <div class="validation-error">
                        <i class="fas fa-times-circle me-2"></i>
                        INVALID: "${abbr}" is NOT a valid abbreviation of "${word}"
                    </div>
                `;
                _oplog.danger(`Word abbreviation validation: "${abbr}" is INVALID for "${word}"`);
            }
            
            validationResult.style.display = 'block';
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToArrayAfterValidation();
            }, 10000);
            
            continueButton.addEventListener('click', returnToArrayAfterValidation);
            
            return;
        }
        
        step++;
        const wordChar = wordDisplay.querySelector(`[data-index="${i}"]`);
        const abbrChar = abbrDisplay.querySelector(`[data-index="${j}"]`);
        
        // Highlight current characters
        if (wordChar) wordChar.classList.add('current');
        if (abbrChar) abbrChar.classList.add('current');
        
        if (abbr[j].match(/[a-zA-Z]/)) {
            // It's a letter - must match exactly
            explanation.innerHTML = `Step ${step}: Comparing letter '${word[i]}' with abbreviation letter '${abbr[j]}'`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step ${word[i] === abbr[j] ? '' : 'active'}">
                    <strong>Step ${step}:</strong> Letter comparison - Word[${i}]='${word[i]}' vs Abbr[${j}]='${abbr[j]}' - 
                    ${word[i] === abbr[j] ? 'MATCH' : 'MISMATCH'}
                </div>
            `;
            
            setTimeout(() => {
                if (word[i] === abbr[j]) {
                    // Match found
                    if (wordChar) wordChar.classList.remove('current');
                    if (abbrChar) abbrChar.classList.remove('current');
                    if (wordChar) wordChar.classList.add('matched');
                    if (abbrChar) abbrChar.classList.add('matched');
                    
                    i++;
                    j++;
                    performValidationStep();
                } else {
                    // Mismatch - validation failed
                    if (wordChar) wordChar.classList.remove('current');
                    if (abbrChar) abbrChar.classList.remove('current');
                    if (wordChar) wordChar.classList.add('error');
                    if (abbrChar) abbrChar.classList.add('error');
                    
                    explanation.innerHTML = `<strong>Validation Failed!</strong> Letter mismatch at position ${i}`;
                    validationResult.innerHTML = `
                        <div class="validation-error">
                            <i class="fas fa-times-circle me-2"></i>
                            INVALID: Letter '${word[i]}' ≠ '${abbr[j]}' at position ${i}
                        </div>
                    `;
                    validationResult.style.display = 'block';
                    continueButton.style.display = 'block';
                    
                    _oplog.danger(`Word abbreviation validation failed: letter mismatch '${word[i]}' ≠ '${abbr[j]}'`);
                    
                    setTimeout(() => {
                        returnToArrayAfterValidation();
                    }, 10000);
                    
                    continueButton.addEventListener('click', returnToArrayAfterValidation);
                }
            }, 1500);
            
        } else {
            // It's a number - skip that many characters
            if (abbr[j] === '0') {
                // Leading zero not allowed
                explanation.innerHTML = `<strong>Validation Failed!</strong> Leading zero not allowed in abbreviation`;
                validationResult.innerHTML = `
                    <div class="validation-error">
                        <i class="fas fa-times-circle me-2"></i>
                        INVALID: Leading zero not allowed in abbreviation
                    </div>
                `;
                validationResult.style.display = 'block';
                continueButton.style.display = 'block';
                
                _oplog.danger(`Word abbreviation validation failed: leading zero not allowed`);
                
                setTimeout(() => {
                    returnToArrayAfterValidation();
                }, 10000);
                
                continueButton.addEventListener('click', returnToArrayAfterValidation);
                return;
            }
            
            // Parse the number
            let numStr = '';
            let k = j;
            while (k < abbr.length && abbr[k].match(/\d/)) {
                numStr += abbr[k];
                k++;
            }
            
            const num = parseInt(numStr);
            explanation.innerHTML = `Step ${step}: Found number ${num} - skipping ${num} characters in word`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Number ${num} found - skipping ${num} characters in word
                </div>
            `;
            
            // Highlight the number in abbreviation and characters to skip in word
            setTimeout(() => {
                // Highlight the number part in abbreviation
                for (let m = j; m < k; m++) {
                    const numChar = abbrDisplay.querySelector(`[data-index="${m}"]`);
                    if (numChar) numChar.classList.add('current');
                }
                
                // Highlight characters to skip in word
                for (let m = i; m < i + num && m < word.length; m++) {
                    const skipChar = wordDisplay.querySelector(`[data-index="${m}"]`);
                    if (skipChar) {
                        setTimeout(() => {
                            skipChar.classList.add('skipped');
                        }, (m - i) * 200);
                    }
                }
                
                setTimeout(() => {
                    // Remove highlights and update pointers
                    for (let m = j; m < k; m++) {
                        const numChar = abbrDisplay.querySelector(`[data-index="${m}"]`);
                        if (numChar) numChar.classList.remove('current');
                    }
                    
                    i += num;
                    j = k;
                    performValidationStep();
                }, num * 200 + 500);
            }, 1500);
        }
        
        // Scroll steps container
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
    }
    
    // Start validation process
    performValidationStep();
}

// NEW: Return to Array after Validation
function returnToArrayAfterValidation() {
    // Clear inputs
    wordInput.value = '';
    abbrInput.value = '';
    
    // Remove validation visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isWordAbbrValidationRunning = false;
    
    _notify.success('Returned to array operations');
}
// NEW: Shortest Word Distance Handler
function handleShortestWordDistance() {
    if (isShortestWordDistanceRunning) {
        _notify.warning('Shortest Word Distance operation is already in progress');
        return;
    }

    // Reset arrays
    wordDistanceArray = [];
    word1Positions = [];
    word2Positions = [];
    
    // Show input group
    shortestWordDistanceGroup.style.display = 'block';
    wordArraySize.focus();
    
    // Hide search inputs initially
    wordSearchInputs.style.display = 'none';
    
    _oplog.info('Started Shortest Word Distance operation');
}

// NEW: Confirm Word Array Size Handler
function handleConfirmWordArraySize() {
    const size = parseInt(wordArraySize.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        wordArraySize.focus();
        return;
    }
    
    // Create input fields for word array
    wordArrayInputs.innerHTML = '<label class="form-label">Enter words for the array:</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Word ${i}</span>
            <input type="text" class="form-control word-array-element" 
                   placeholder="Enter word" data-index="${i}">
        `;
        wordArrayInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for word array inputs
    const wordArrayElements = wordArrayInputs.querySelectorAll('.word-array-element');
    wordArrayElements.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('word-array-element')) {
                    nextInput.focus();
                } else {
                    word1Input.focus();
                }
            }
        });
    });
    
    // Show search inputs
    wordSearchInputs.style.display = 'block';
    
    _notify.success(`Word array size set to ${size}. Please enter ${size} words.`);
    _oplog.info(`Word array size set to ${size}`);
}

// NEW: Find Shortest Distance Handler
function handleFindShortestDistance() {
    // Collect word array elements
    const wordArrayInputs = document.querySelectorAll('.word-array-element');
    wordDistanceArray = [];
    
    for (let i = 0; i < wordArrayInputs.length; i++) {
        const value = wordArrayInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all words for the array. Missing word at position ${i}`);
            wordArrayInputs[i].focus();
            return;
        }
        wordDistanceArray.push(value);
    }
    
    const word1 = word1Input.value.trim();
    const word2 = word2Input.value.trim();
    
    if (word1 === '') {
        _notify.danger('Please enter word 1');
        word1Input.focus();
        return;
    }
    
    if (word2 === '') {
        _notify.danger('Please enter word 2');
        word2Input.focus();
        return;
    }
    
    // Check if both words exist in the array
    if (!wordDistanceArray.includes(word1)) {
        _notify.danger(`Word "${word1}" not found in the array`);
        word1Input.focus();
        return;
    }
    
    if (!wordDistanceArray.includes(word2)) {
        _notify.danger(`Word "${word2}" not found in the array`);
        word2Input.focus();
        return;
    }
    
    // Store original array
    originalArrayForWordDistance = [...myArray];
    
    // Hide input group
    shortestWordDistanceGroup.style.display = 'none';
    
    // Start shortest word distance visualization
    showShortestWordDistanceVisualization(word1, word2);
}

// NEW: Cancel Shortest Word Distance Handler
function handleCancelShortestWordDistance() {
    shortestWordDistanceGroup.style.display = 'none';
    wordArraySize.value = '';
    wordArrayInputs.innerHTML = '';
    word1Input.value = '';
    word2Input.value = '';
    wordSearchInputs.style.display = 'none';
    
    wordDistanceArray = [];
    word1Positions = [];
    word2Positions = [];
    
    _oplog.info('Cancelled Shortest Word Distance operation');
    _notify.info('Shortest Word Distance operation cancelled');
}

// NEW: Show Shortest Word Distance Visualization
function showShortestWordDistanceVisualization(word1, word2) {
    isShortestWordDistanceRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Shortest Word Distance: "${word1}" vs "${word2}"</h5>
        
        <div class="array-group">
            <div class="array-label">Word Array</div>
            <div class="original-array-container" id="wordDistanceArray"></div>
        </div>
        
        <div class="word-distance-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Find shortest distance between "${word1}" and "${word2}"</p>
            <p class="mb-0" id="wordDistanceExplanation">Initializing shortest word distance algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="wordDistanceStepsContainer">
            <h6 class="text-center">Shortest Word Distance Steps</h6>
            <div class="steps-container" id="wordDistanceSteps"></div>
        </div>
        
        <div class="stats-card mt-3">
            <div>Shortest Distance Found</div>
            <div class="stats-value" id="shortestDistanceValue">-</div>
        </div>
        
        <div class="stats-card mt-2">
            <div>Positions</div>
            <div class="stats-value" id="wordPositionsValue">-</div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterWordDistance" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display the word array
    renderArrayInContainer(wordDistanceArray, 'wordDistanceArray');
    
    // Start word distance algorithm
    performShortestWordDistanceAlgorithm(word1, word2);
}

// NEW: Perform Shortest Word Distance Algorithm
function performShortestWordDistanceAlgorithm(word1, word2) {
    const arrayContainer = document.getElementById('wordDistanceArray');
    const explanation = document.getElementById('wordDistanceExplanation');
    const stepsContainer = document.getElementById('wordDistanceSteps');
    const shortestDistanceValue = document.getElementById('shortestDistanceValue');
    const wordPositionsValue = document.getElementById('wordPositionsValue');
    const continueButton = document.getElementById('continueAfterWordDistance');
    
    // Find all positions of word1 and word2
    word1Positions = [];
    word2Positions = [];
    
    for (let i = 0; i < wordDistanceArray.length; i++) {
        if (wordDistanceArray[i] === word1) {
            word1Positions.push(i);
        }
        if (wordDistanceArray[i] === word2) {
            word2Positions.push(i);
        }
    }
    
    let i = 0, j = 0;
    let minDistance = Infinity;
    let bestI = -1, bestJ = -1;
    let step = 0;
    
    function performWordDistanceStep() {
        if (i >= word1Positions.length || j >= word2Positions.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Shortest distance found: ${minDistance}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Shortest distance between "${word1}" and "${word2}" = ${minDistance}
                </div>
            `;
            
            // Highlight the final shortest distance
            if (bestI !== -1 && bestJ !== -1) {
                const elements = arrayContainer.querySelectorAll('.array-element');
                
                // Highlight the best positions
                elements[word1Positions[bestI]].querySelector('.element-value').classList.add('shortest-distance-highlight');
                elements[word2Positions[bestJ]].querySelector('.element-value').classList.add('shortest-distance-highlight');
                
                // Draw distance line
                drawDistanceLine(arrayContainer, word1Positions[bestI], word2Positions[bestJ]);
            }
            
            shortestDistanceValue.textContent = minDistance;
            wordPositionsValue.textContent = `"${word1}" at ${word1Positions[bestI]}, "${word2}" at ${word2Positions[bestJ]}`;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterWordDistance();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterWordDistance);
            
            return;
        }
        
        step++;
        const pos1 = word1Positions[i];
        const pos2 = word2Positions[j];
        const currentDistance = Math.abs(pos1 - pos2);
        
        explanation.innerHTML = `Step ${step}: Comparing "${word1}" at ${pos1} and "${word2}" at ${pos2}, Distance = ${currentDistance}`;
        
        // Highlight current positions
        const elements = arrayContainer.querySelectorAll('.array-element');
        elements[pos1].querySelector('.element-value').classList.add('word1-highlight');
        elements[pos2].querySelector('.element-value').classList.add('word2-highlight');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step ${currentDistance < minDistance ? 'active' : ''}">
                <strong>Step ${step}:</strong> Compare "${word1}"[${pos1}] and "${word2}"[${pos2}] - Distance = ${currentDistance}
                ${currentDistance < minDistance ? ' - NEW MINIMUM!' : ''}
            </div>
        `;
        
        setTimeout(() => {
            // Update minimum distance if needed
            if (currentDistance < minDistance) {
                minDistance = currentDistance;
                bestI = i;
                bestJ = j;
                
                // Remove previous highlights and add new minimum highlights
                elements[pos1].querySelector('.element-value').classList.remove('word1-highlight');
                elements[pos2].querySelector('.element-value').classList.remove('word2-highlight');
                elements[pos1].querySelector('.element-value').classList.add('shortest-distance-highlight');
                elements[pos2].querySelector('.element-value').classList.add('shortest-distance-highlight');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Update:</strong> New minimum distance found! ${minDistance}
                    </div>
                `;
            } else {
                // Remove temporary highlights
                elements[pos1].querySelector('.element-value').classList.remove('word1-highlight');
                elements[pos2].querySelector('.element-value').classList.remove('word2-highlight');
            }
            
            // Move pointers based on positions
            if (word1Positions[i] < word2Positions[j]) {
                i++;
            } else {
                j++;
            }
            
            // Continue algorithm
            performWordDistanceStep();
        }, 2000);
    }
    
    // Start algorithm
    performWordDistanceStep();
}

// NEW: Draw Distance Line between positions
function drawDistanceLine(container, pos1, pos2) {
    const elements = container.querySelectorAll('.array-element');
    const element1 = elements[pos1];
    const element2 = elements[pos2];
    
    const rect1 = element1.getBoundingClientRect();
    const rect2 = element2.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    
    // Calculate line coordinates
    const x1 = rect1.left + rect1.width / 2 - containerRect.left;
    const y1 = rect1.top + rect1.height - containerRect.top;
    const x2 = rect2.left + rect2.width / 2 - containerRect.left;
    const y2 = rect2.top + rect2.height - containerRect.top;
    
    // Create line element
    const line = document.createElement('div');
    line.className = 'distance-line';
    line.style.left = `${Math.min(x1, x2)}px`;
    line.style.top = `${Math.max(y1, y2) + 10}px`;
    line.style.width = `${Math.abs(x2 - x1)}px`;
    
    container.appendChild(line);
    
    // Add distance text
    const distanceText = document.createElement('div');
    distanceText.className = 'distance-pointer';
    distanceText.textContent = `${Math.abs(pos1 - pos2)}`;
    distanceText.style.left = `${(x1 + x2) / 2 - 10}px`;
    distanceText.style.top = `${Math.max(y1, y2) + 25}px`;
    
    container.appendChild(distanceText);
}

// NEW: Return to Original after Word Distance
function returnToOriginalAfterWordDistance() {
    // Reset to original array
    myArray = [...originalArrayForWordDistance];
    originalArrayForWordDistance = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isShortestWordDistanceRunning = false;
    
    // Clear all word distance data
    wordDistanceArray = [];
    word1Positions = [];
    word2Positions = [];
    
    // Reset input groups
    shortestWordDistanceGroup.style.display = 'none';
    wordArraySize.value = '';
    wordArrayInputs.innerHTML = '';
    word1Input.value = '';
    word2Input.value = '';
    wordSearchInputs.style.display = 'none';
    
    _oplog.info('Shortest Word Distance completed - returned to original array');
    _notify.success('Returned to original array after Shortest Word Distance operation');
}
// Helper function to render array in specific container
function renderArrayInContainer(array, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    if (array.length === 0) {
        container.innerHTML = `
            <div class="array-empty-state">
                <i class="fas fa-layer-group"></i>
                <h4>Array is Empty</h4>
                <p>Add some elements to get started!</p>
            </div>
        `;
        return;
    }
    
    array.forEach((value, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element slide-in';
        arrayElement.innerHTML = `
            <div class="element-value">${value}</div>
            <div class="element-index">[${index}]</div>
        `;
        container.appendChild(arrayElement);
    });
}

// NEW: Group Shifted Strings Handler
function handleGroupShiftedStrings() {
    if (isGroupShiftedStringsRunning) {
        _notify.warning('Group Shifted Strings operation is already in progress');
        return;
    }

    // Reset arrays
    shiftedStringsArray = [];
    
    // Show input group
    groupShiftedStringsGroup.style.display = 'block';
    shiftedStringsSize.focus();
    
    // Hide perform button initially
    performGroupShiftedStringsBtn.style.display = 'none';
    
    _oplog.info('Started Group Shifted Strings operation');
}

// NEW: Confirm Shifted Strings Size Handler
function handleConfirmShiftedStringsSize() {
    const size = parseInt(shiftedStringsSize.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        shiftedStringsSize.focus();
        return;
    }
    
    shiftedStringsArray = [];
    
    // Create input fields for strings
    shiftedStringsInputs.innerHTML = '<label class="form-label">Enter strings:</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">String ${i + 1}</span>
            <input type="text" class="form-control shifted-string-element" 
                   placeholder="Enter string" data-index="${i}">
        `;
        shiftedStringsInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for string inputs
    const stringElements = shiftedStringsInputs.querySelectorAll('.shifted-string-element');
    stringElements.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('shifted-string-element')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    // Show perform button
    performGroupShiftedStringsBtn.style.display = 'block';
    
    _notify.success(`Array size set to ${size}. Please enter ${size} strings.`);
    _oplog.info(`Shifted strings array size set to ${size}`);
}

// NEW: Perform Group Shifted Strings Handler
function handlePerformGroupShiftedStrings() {
    // Collect string elements
    const stringInputs = document.querySelectorAll('.shifted-string-element');
    shiftedStringsArray = [];
    
    for (let i = 0; i < stringInputs.length; i++) {
        const value = stringInputs[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all strings. Missing string at position ${i + 1}`);
            stringInputs[i].focus();
            return;
        }
        shiftedStringsArray.push(value);
    }
    
    // Store original array with unique name
    originalArrayForStringAlgorithms = [...myArray];
    
    // Hide input group
    groupShiftedStringsGroup.style.display = 'none';
    
    // Start group shifted strings visualization
    showGroupShiftedStringsVisualization();
}

// NEW: Cancel Group Shifted Strings Handler
function handleCancelGroupShiftedStrings() {
    groupShiftedStringsGroup.style.display = 'none';
    shiftedStringsSize.value = '';
    shiftedStringsInputs.innerHTML = '';
    performGroupShiftedStringsBtn.style.display = 'none';
    
    shiftedStringsArray = [];
    
    _oplog.info('Cancelled Group Shifted Strings operation');
    _notify.info('Group Shifted Strings operation cancelled');
}

// NEW: Flip Game Handler
function handleFlipGame() {
    if (isFlipGameRunning) {
        _notify.warning('Flip Game operation is already in progress');
        return;
    }

    // Show input group
    flipGameGroup.style.display = 'block';
    flipGameInput.focus();
    
    _oplog.info('Started Flip Game operation');
}

// NEW: Perform Flip Game Handler
function handlePerformFlipGame() {
    const inputString = flipGameInput.value.trim();
    
    if (inputString === '') {
        _notify.danger('Please enter a string');
        flipGameInput.focus();
        return;
    }
    
    // Validate input - only + and - allowed
    if (!/^[+-]+$/.test(inputString)) {
        _notify.danger('Please enter a string containing only + and - characters');
        flipGameInput.focus();
        return;
    }
    
    // Store original array with unique name
    originalArrayForStringAlgorithms = [...myArray];
    
    // Hide input group
    flipGameGroup.style.display = 'none';
    
    // Start flip game visualization
    showFlipGameVisualization(inputString);
}

// NEW: Cancel Flip Game Handler
function handleCancelFlipGame() {
    flipGameGroup.style.display = 'none';
    flipGameInput.value = '';
    
    _oplog.info('Cancelled Flip Game operation');
    _notify.info('Flip Game operation cancelled');
}

// NEW: Show Group Shifted Strings Visualization
function showGroupShiftedStringsVisualization() {
    isGroupShiftedStringsRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Group Shifted Strings Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Input Strings</div>
            <div class="original-array-container" id="inputStringsDisplay"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Grouped Strings</div>
            <div class="transformed-array-container" id="groupedStringsDisplay"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Group strings that are shifted versions of each other</p>
            <p class="mb-0" id="groupShiftedExplanation">Starting Group Shifted Strings algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="groupShiftedStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="groupShiftedSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterGroupShifted" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display input strings
    renderStringArrayInContainer(shiftedStringsArray, 'inputStringsDisplay');
    renderStringArrayInContainer([], 'groupedStringsDisplay');
    
    // Start algorithm animation
    performGroupShiftedStringsAnimation();
}

// NEW: Perform Group Shifted Strings Animation
function performGroupShiftedStringsAnimation() {
    const inputContainer = document.getElementById('inputStringsDisplay');
    const groupedContainer = document.getElementById('groupedStringsDisplay');
    const explanation = document.getElementById('groupShiftedExplanation');
    const stepsContainer = document.getElementById('groupShiftedSteps');
    const continueButton = document.getElementById('continueAfterGroupShifted');
    
    const strings = [...shiftedStringsArray];
    const groups = {};
    let currentStringIndex = 0;
    let step = 0;
    
    function performGroupStep() {
        if (currentStringIndex >= strings.length) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Found ${Object.keys(groups).length} groups.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Grouping completed! Total groups: ${Object.keys(groups).length}
                </div>
            `;
            
            // Display final grouped strings
            const finalGroups = Object.values(groups);
            renderGroupedStringsInContainer(finalGroups, 'groupedStringsDisplay');
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterStringAlgorithm();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterStringAlgorithm);
            
            return;
        }
        
        const currentString = strings[currentStringIndex];
        step++;
        
        explanation.innerHTML = `Step ${step}: Processing string "${currentString}"`;
        
        // Highlight current string
        const inputElements = inputContainer.querySelectorAll('.array-element');
        const currentElement = inputElements[currentStringIndex].querySelector('.element-value');
        currentElement.classList.add('sorting-current');
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step}:</strong> Processing string "${currentString}"
            </div>
        `;
        
        setTimeout(() => {
            // Calculate key for current string
            const key = [];
            for (let i = 0; i < currentString.length; i++) {
                const diff = (currentString.charCodeAt(i) - currentString.charCodeAt(0) + 26) % 26;
                key.push(diff.toString());
            }
            const keyTuple = key.join(',');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Key Calculation:</strong> Differences: [${key.join(', ')}]
                </div>
            `;
            
            explanation.innerHTML = `Step ${step}: Key for "${currentString}" is [${key.join(', ')}]`;
            
            setTimeout(() => {
                if (!groups[keyTuple]) {
                    groups[keyTuple] = [];
                    stepsContainer.innerHTML += `
                        <div class="algorithm-step active">
                            <strong>New Group:</strong> Creating new group for key [${key.join(', ')}]
                        </div>
                    `;
                }
                
                groups[keyTuple].push(currentString);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Group Assignment:</strong> Added "${currentString}" to group [${key.join(', ')}]
                    </div>
                `;
                
                explanation.innerHTML = `Step ${step}: Added "${currentString}" to group [${key.join(', ')}]`;
                
                // Update grouped display
                const currentGroups = Object.values(groups);
                renderGroupedStringsInContainer(currentGroups, 'groupedStringsDisplay');
                
                // Remove highlight
                currentElement.classList.remove('sorting-current');
                currentElement.classList.add('sorting-sorted');
                
                currentStringIndex++;
                performGroupStep();
            }, 1500);
        }, 1500);
    }
    
    // Start algorithm
    performGroupStep();
}

// NEW: Show Flip Game Visualization
function showFlipGameVisualization(inputString) {
    isFlipGameRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Flip Game Algorithm</h5>
        
        <div class="array-group">
            <div class="array-label">Input String</div>
            <div class="original-array-container" id="inputFlipStringDisplay"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Possible Next Moves</div>
            <div class="transformed-array-container" id="flipResultsDisplay"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Algorithm:</strong> Generate all possible next states by flipping "++" to "--"</p>
            <p class="mb-0" id="flipGameExplanation">Starting Flip Game algorithm...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="flipGameStepsContainer">
            <h6 class="text-center">Algorithm Steps</h6>
            <div class="steps-container" id="flipGameSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterFlipGame" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    // Display input string as character array
    renderStringAsArrayInContainer(inputString, 'inputFlipStringDisplay');
    renderStringArrayInContainer([], 'flipResultsDisplay');
    
    // Start algorithm animation
    performFlipGameAnimation(inputString);
}

// NEW: Perform Flip Game Animation
function performFlipGameAnimation(inputString) {
    const inputContainer = document.getElementById('inputFlipStringDisplay');
    const resultsContainer = document.getElementById('flipResultsDisplay');
    const explanation = document.getElementById('flipGameExplanation');
    const stepsContainer = document.getElementById('flipGameSteps');
    const continueButton = document.getElementById('continueAfterFlipGame');
    
    const result = [];
    let currentIndex = 0;
    let step = 0;
    
    function performFlipStep() {
        if (currentIndex >= inputString.length - 1) {
            // Algorithm completed
            explanation.innerHTML = `<strong>Algorithm Completed!</strong> Found ${result.length} possible next moves.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Found ${result.length} possible next moves
                </div>
            `;
            
            // Display final results
            renderStringArrayInContainer(result, 'flipResultsDisplay');
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterStringAlgorithm();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterStringAlgorithm);
            
            return;
        }
        
        step++;
        
        if (inputString[currentIndex] === '+' && inputString[currentIndex + 1] === '+') {
            explanation.innerHTML = `Step ${step}: Found "++" at position ${currentIndex}`;
            
            // Highlight the current "++" pair
            const inputElements = inputContainer.querySelectorAll('.array-element');
            const firstElement = inputElements[currentIndex].querySelector('.element-value');
            const secondElement = inputElements[currentIndex + 1].querySelector('.element-value');
            
            firstElement.classList.add('sorting-current');
            secondElement.classList.add('sorting-current');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Found "++" at indices ${currentIndex} and ${currentIndex + 1}
                </div>
            `;
            
            setTimeout(() => {
                // Flip ++ to --
                const newState = inputString.substring(0, currentIndex) + '--' + inputString.substring(currentIndex + 2);
                result.push(newState);
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Flip Operation:</strong> Flipped "++" to "--" → "${newState}"
                    </div>
                `;
                
                explanation.innerHTML = `Step ${step}: Flipped to "${newState}"`;
                
                // Update results display
                renderStringArrayInContainer([...result], 'flipResultsDisplay');
                
                // Remove highlights
                firstElement.classList.remove('sorting-current');
                secondElement.classList.remove('sorting-current');
                firstElement.classList.add('sorting-sorted');
                secondElement.classList.add('sorting-sorted');
                
                currentIndex++;
                performFlipStep();
            }, 1500);
        } else {
            explanation.innerHTML = `Step ${step}: No "++" at position ${currentIndex}`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step">
                    <strong>Step ${step}:</strong> No "++" at position ${currentIndex}, moving to next position
                </div>
            `;
            
            currentIndex++;
            setTimeout(performFlipStep, 1000);
        }
    }
    
    // Start algorithm
    performFlipStep();
}

// NEW: Helper function to render string array
function renderStringArrayInContainer(stringArray, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (stringArray.length === 0) {
        container.innerHTML = '<div class="array-empty-state"><p>No strings to display</p></div>';
        return;
    }
    
    stringArray.forEach((str, index) => {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value">${str}</div>
            <div class="element-index">${index}</div>
        `;
        container.appendChild(arrayElement);
    });
}

// NEW: Helper function to render grouped strings
function renderGroupedStringsInContainer(groups, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (groups.length === 0) {
        container.innerHTML = '<div class="array-empty-state"><p>No groups to display</p></div>';
        return;
    }
    
    let elementIndex = 0;
    groups.forEach((group, groupIndex) => {
        const groupHeader = document.createElement('div');
        groupHeader.className = 'array-label';
        groupHeader.textContent = `Group ${groupIndex + 1}`;
        container.appendChild(groupHeader);
        
        const groupContainer = document.createElement('div');
        groupContainer.className = 'original-array-container';
        groupContainer.style.marginBottom = '20px';
        
        group.forEach(str => {
            const arrayElement = document.createElement('div');
            arrayElement.className = 'array-element';
            arrayElement.innerHTML = `
                <div class="element-value">${str}</div>
                <div class="element-index">${elementIndex}</div>
            `;
            groupContainer.appendChild(arrayElement);
            elementIndex++;
        });
        
        container.appendChild(groupContainer);
    });
}

// NEW: Helper function to render string as character array
function renderStringAsArrayInContainer(str, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (!str) {
        container.innerHTML = '<div class="array-empty-state"><p>No string to display</p></div>';
        return;
    }
    
    for (let i = 0; i < str.length; i++) {
        const arrayElement = document.createElement('div');
        arrayElement.className = 'array-element';
        arrayElement.innerHTML = `
            <div class="element-value">${str[i]}</div>
            <div class="element-index">${i}</div>
        `;
        container.appendChild(arrayElement);
    }
}

// NEW: Return to Original after String Algorithms (renamed function)
function returnToOriginalAfterStringAlgorithm() {
    // Reset to original array
    myArray = [...originalArrayForStringAlgorithms];
    originalArrayForStringAlgorithms = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset states
    isGroupShiftedStringsRunning = false;
    isFlipGameRunning = false;
    
    // Clear all inputs
    shiftedStringsSize.value = '';
    shiftedStringsInputs.innerHTML = '';
    performGroupShiftedStringsBtn.style.display = 'none';
    flipGameInput.value = '';
    
    _oplog.info('String algorithm completed - returned to original array');
    _notify.success('Returned to original array after string algorithm');
}
// NEW: Nim Game Handler
