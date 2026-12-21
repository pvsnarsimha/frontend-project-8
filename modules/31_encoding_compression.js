// ============================================================
// MODULE: ENCODING & COMPRESSION
// RLE, DeltaEncoding, BWTransform, MTFTransform
// Lines in JS block: 62128–63373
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


function handleRLEProcess(operationType) {
    if (isRLEActive) {
        _notify.warning('Please wait for current RLE operation to complete');
        return;
    }

    const promptTitle = operationType === 'encode' 
        ? 'Enter string to compress:' 
        : 'Enter RLE to decode:';
    
    const promptExample = operationType === 'encode'
        ? 'Example: "aaabbbccc"'
        : 'Example: "a3b3c3"';
    
    const userResponse = prompt(`${promptTitle}\n${promptExample}`);
    
    if (userResponse === null) return;
    
    if (userResponse.trim() === '') {
        _notify.danger('Please enter valid input');
        return;
    }
    
    if (operationType === 'decode') {
        const rlePattern = /^([a-zA-Z]\d+)+$/;
        if (!rlePattern.test(userResponse)) {
            _notify.danger('Invalid RLE format. Use pattern like "a3b2c1"');
            return;
        }
    }
    
    isRLEActive = true;
    currentRLEString = userResponse.trim();
    backupArrayBeforeRLE = [...myArray];
    
    displayRLEAnimation(operationType);
}

// Display RLE Animation
function displayRLEAnimation(operationType) {
    const animationWrapper = document.createElement('div');
    animationWrapper.className = 'rle-animation-container';
    
    animationWrapper.innerHTML = `
        <div class="rle-timer" id="rleTimerDisplay">Returning in: 20s</div>
        <h5 class="text-center mb-3"><i class="fas fa-code me-2"></i>Run-Length Encoding - ${operationType === 'encode' ? 'Compression' : 'Decompression'}</h5>
        
        <div class="array-group">
            <div class="array-label"><i class="fas fa-arrow-right me-2"></i>${operationType === 'encode' ? 'Original String' : 'Encoded RLE'}</div>
            <div class="rle-string-display" id="rleInputDisplay">
                Processing input...
            </div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down fa-2x"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label"><i class="fas fa-check me-2"></i>${operationType === 'encode' ? 'Compressed Result' : 'Decoded String'}</div>
            <div class="array-container" id="rleOutputDisplay"></div>
        </div>
        
        <div class="operation-explanation mt-3">
            <p class="mb-2"><i class="fas fa-info-circle me-2"></i><strong>RLE ${operationType === 'encode' ? 'Compression' : 'Decompression'}:</strong></p>
            <p class="mb-0" id="rleStatusMessage">Initializing ${operationType} process...</p>
        </div>
        
        <div class="algorithm-steps mt-4" id="rleStepsContainer">
            <h6 class="text-center"><i class="fas fa-list-ol me-2"></i>Step-by-Step Process</h6>
            <div class="steps-container" id="rleStepsList"></div>
        </div>
        
        <button class="btn btn-outline-light btn-sm mt-4 w-100" id="rleSkipButton" style="display: none;">
            <i class="fas fa-fast-forward me-1"></i>Skip Animation & Return
        </button>
    `;
    
    const mainDisplay = document.getElementById('arrayContainer');
    mainDisplay.innerHTML = '';
    mainDisplay.appendChild(animationWrapper);
    
    // Display input with animation
    const inputDisplay = document.getElementById('rleInputDisplay');
    if (operationType === 'encode') {
        inputDisplay.innerHTML = '';
        let delay = 0;
        for (const char of currentRLEString) {
            const charSpan = document.createElement('span');
            charSpan.className = 'rle-char-box';
            charSpan.textContent = char;
            charSpan.style.animationDelay = `${delay}s`;
            inputDisplay.appendChild(charSpan);
            delay += 0.1;
        }
    } else {
        let formattedRLE = '';
        let charIndex = 0;
        while (charIndex < currentRLEString.length) {
            const character = currentRLEString[charIndex++];
            let numberStr = '';
            while (charIndex < currentRLEString.length && !isNaN(currentRLEString[charIndex])) {
                numberStr += currentRLEString[charIndex++];
            }
            formattedRLE += `<span class="rle-char-box">${character}</span><span class="rle-count-box">${numberStr}</span>`;
        }
        inputDisplay.innerHTML = formattedRLE;
    }
    
    // Start RLE process
    if (operationType === 'encode') {
        executeRLEEncoding();
    } else {
        executeRLEDecoding();
    }
    
    // Start countdown timer
    startRLECountdown();
}

// Execute RLE Encoding
function executeRLEEncoding() {
    const outputDisplay = document.getElementById('rleOutputDisplay');
    const statusMessage = document.getElementById('rleStatusMessage');
    const stepsList = document.getElementById('rleStepsList');
    const skipButton = document.getElementById('rleSkipButton');
    
    const inputText = currentRLEString;
    const encodedArray = [];
    let stepCounter = 0;
    let position = 0;
    
    skipButton.style.display = 'block';
    skipButton.addEventListener('click', resetAfterRLE);
    
    function processEncoding() {
        if (position >= inputText.length) {
            // Encoding complete
            const compressionRatio = Math.round((inputText.length / (encodedArray.length * 2)) * 100) / 100;
            statusMessage.innerHTML = `<span class="text-success"><i class="fas fa-check-circle me-2"></i>Encoding Complete! Compression Ratio: ${inputText.length}:${encodedArray.length * 2} (${compressionRatio}x)</span>`;
            
            stepsList.innerHTML += `
                <div class="rle-step-box active-step">
                    <i class="fas fa-flag-checkered me-2"></i>
                    <strong>Complete:</strong> String compressed successfully
                </div>
            `;
            
            // Start final animation
            animateFinalResult();
            return;
        }
        
        stepCounter++;
        const currentCharacter = inputText[position];
        let repeatCount = 1;
        
        // Count consecutive characters
        while (position + 1 < inputText.length && inputText[position + 1] === currentCharacter) {
            repeatCount++;
            position++;
        }
        
        statusMessage.innerHTML = `Step ${stepCounter}: Found <span class="text-warning">${repeatCount}</span> consecutive '<span class="text-primary">${currentCharacter}</span>'`;
        
        // Add step to visualization
        stepsList.innerHTML += `
            <div class="rle-step-box active-step">
                <strong>Step ${stepCounter}:</strong> 
                ${'<span class="rle-char-box">' + currentCharacter + '</span>'.repeat(Math.min(repeatCount, 5))}
                ${repeatCount > 5 ? '...' : ''} → 
                <span class="rle-encoded-box">${currentCharacter}${repeatCount}</span>
            </div>
        `;
        
        // Add to encoded result
        encodedArray.push(`${currentCharacter}${repeatCount}`);
        
        // Update output display
        renderRLEArray(encodedArray, 'rleOutputDisplay');
        
        // Animate new element
        const outputElements = outputDisplay.querySelectorAll('.array-element');
        const lastElement = outputElements[outputElements.length - 1];
        lastElement.classList.add('bounce');
        
        position++;
        
        // Continue processing
        setTimeout(processEncoding, 1200);
    }
    
    processEncoding();
}

// Execute RLE Decoding
function executeRLEDecoding() {
    const outputDisplay = document.getElementById('rleOutputDisplay');
    const statusMessage = document.getElementById('rleStatusMessage');
    const stepsList = document.getElementById('rleStepsList');
    const skipButton = document.getElementById('rleSkipButton');
    
    const rleCode = currentRLEString;
    const decodedArray = [];
    let stepCounter = 0;
    let charIndex = 0;
    
    skipButton.style.display = 'block';
    skipButton.addEventListener('click', resetAfterRLE);
    
    function processDecoding() {
        if (charIndex >= rleCode.length) {
            // Decoding complete
            statusMessage.innerHTML = `<span class="text-success"><i class="fas fa-check-circle me-2"></i>Decoding Complete! Original string restored</span>`;
            
            stepsList.innerHTML += `
                <div class="rle-step-box active-step">
                    <i class="fas fa-flag-checkered me-2"></i>
                    <strong>Complete:</strong> RLE successfully decoded
                </div>
            `;
            
            // Start final animation
            animateFinalResult();
            return;
        }
        
        stepCounter++;
        
        // Parse RLE token
        const character = rleCode[charIndex++];
        let countString = '';
        
        while (charIndex < rleCode.length && !isNaN(rleCode[charIndex])) {
            countString += rleCode[charIndex++];
        }
        
        const repeatCount = parseInt(countString);
        
        statusMessage.innerHTML = `Step ${stepCounter}: Decoding <span class="rle-encoded-box">${character}${repeatCount}</span>`;
        
        stepsList.innerHTML += `
            <div class="rle-step-box active-step">
                <strong>Step ${stepCounter}:</strong> 
                <span class="rle-encoded-box">${character}${repeatCount}</span> → 
                ${'<span class="rle-original-box">' + character + '</span>'.repeat(Math.min(repeatCount, 5))}
                ${repeatCount > 5 ? '...' : ''}
            </div>
        `;
        
        // Add decoded characters
        for (let i = 0; i < repeatCount; i++) {
            decodedArray.push(character);
        }
        
        // Update display
        renderArrayInContainer(decodedArray, 'rleOutputDisplay');
        
        // Animate newly added characters
        const outputElements = outputDisplay.querySelectorAll('.array-element');
        const startIndex = decodedArray.length - repeatCount;
        
        for (let i = startIndex; i < decodedArray.length; i++) {
            setTimeout(() => {
                if (outputElements[i]) {
                    outputElements[i].querySelector('.element-value').classList.add('pulse');
                }
            }, (i - startIndex) * 50);
        }
        
        // Continue processing
        setTimeout(processDecoding, 1500);
    }
    
    processDecoding();
}

// Render RLE Array with animation
function renderRLEArray(arrayData, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    arrayData.forEach((item, index) => {
        const elementDiv = document.createElement('div');
        elementDiv.className = 'array-element';
        elementDiv.style.opacity = '0';
        elementDiv.style.transform = 'translateY(20px)';
        
        elementDiv.innerHTML = `
            <div class="element-value rle-encoded-box">${item}</div>
            <div class="element-index">${index}</div>
        `;
        
        container.appendChild(elementDiv);
        
        // Animate element entrance
        setTimeout(() => {
            elementDiv.style.opacity = '1';
            elementDiv.style.transform = 'translateY(0)';
            elementDiv.style.transition = 'all 0.5s ease';
        }, index * 200);
    });
}

// Animate final result
function animateFinalResult() {
    const outputElements = document.querySelectorAll('#rleOutputDisplay .array-element');
    
    outputElements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('bounce');
            setTimeout(() => {
                element.classList.remove('bounce');
            }, 1000);
        }, index * 100);
    });
}

// Start RLE countdown timer
function startRLECountdown() {
    const timerDisplay = document.getElementById('rleTimerDisplay');
    rleTimeLeft = 20;
    
    rleTimerInterval = setInterval(() => {
        rleTimeLeft--;
        timerDisplay.textContent = `Returning in: ${rleTimeLeft}s`;
        
        if (rleTimeLeft <= 5) {
            timerDisplay.classList.add('text-warning');
            timerDisplay.classList.add('pulse');
        }
        
        if (rleTimeLeft <= 0) {
            clearInterval(rleTimerInterval);
            resetAfterRLE();
        }
    }, 1000);
}

// Reset after RLE operation
function resetAfterRLE() {
    clearInterval(rleTimerInterval);
    
    // Restore original array
    mainArray = [...backupArrayBeforeRLE];
    backupArrayBeforeRLE = [];
    
    // Reset display
    const mainDisplay = document.getElementById('arrayContainer');
    mainDisplay.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isRLEActive = false;
    currentRLEString = '';
    rleTimeLeft = 20;
    
    _oplog.info('RLE operation completed - system reset');
    _notify.success('Returned to original array');
}
// NEW: Delta Encoding Handler
function handleDeltaEncoding() {
    if (isDeltaEncodingRunning) {
        _notify.warning('Delta encoding is already in progress');
        return;
    }

    // Show input group
    deltaEncodingGroup.style.display = 'block';
    deltaArraySizeInput.focus();
    performDeltaEncodingBtn.style.display = 'none';
    
    _oplog.info('Started delta encoding operation');
}

// NEW: Confirm Delta Size Handler
function handleConfirmDeltaSize() {
    const size = parseInt(deltaArraySizeInput.value);
    
    if (isNaN(size) || size < 1 || size > 20) {
        _notify.danger('Please enter a valid size between 1 and 20');
        deltaArraySizeInput.focus();
        return;
    }
    
    deltaArraySize = size;
    
    // Create input fields for array elements
    deltaArrayInputs.innerHTML = '<label class="form-label">Enter array elements (numbers only):</label>';
    for (let i = 0; i < size; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group mb-2';
        inputGroup.innerHTML = `
            <span class="input-group-text">Element ${i}</span>
            <input type="number" class="form-control delta-array-element" 
                   placeholder="Enter number" data-index="${i}">
        `;
        deltaArrayInputs.appendChild(inputGroup);
    }
    
    // Add event listeners for array inputs
    const deltaElements = deltaArrayInputs.querySelectorAll('.delta-array-element');
    deltaElements.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const nextInput = input.nextElementSibling;
                if (nextInput && nextInput.classList.contains('delta-array-element')) {
                    nextInput.focus();
                }
            }
        });
    });
    
    performDeltaEncodingBtn.style.display = 'block';
    _notify.success(`Array size set to ${size}. Please enter ${size} numbers.`);
}

// NEW: Perform Delta Encoding Handler
function handlePerformDeltaEncoding() {
    // Collect array elements
    const deltaElements = document.querySelectorAll('.delta-array-element');
    const inputArray = [];
    
    for (let i = 0; i < deltaElements.length; i++) {
        const value = deltaElements[i].value.trim();
        if (value === '') {
            _notify.danger(`Please enter all array elements. Missing element at position ${i}`);
            deltaElements[i].focus();
            return;
        }
        inputArray.push(parseFloat(value));
    }
    
    // Store original array
    originalArrayForDelta = [...inputArray];
    
    // Hide input group
    deltaEncodingGroup.style.display = 'none';
    
    // Start delta encoding visualization
    showDeltaEncodingVisualization(inputArray);
}

// NEW: Cancel Delta Handler
function handleCancelDelta() {
    deltaEncodingGroup.style.display = 'none';
    deltaArraySizeInput.value = '';
    deltaArrayInputs.innerHTML = '';
    performDeltaEncodingBtn.style.display = 'none';
    
    _oplog.info('Cancelled delta encoding operation');
}

// NEW: BWT Transform Handler
function handleBWTTransform() {
    if (isBWTRunning) {
        _notify.warning('BWT transform is already in progress');
        return;
    }

    // Show input group
    bwtGroup.style.display = 'block';
    bwtString.focus();
    
    _oplog.info('Started BWT transform operation');
}

// NEW: Perform BWT Handler
function handlePerformBWT() {
    const inputString = bwtString.value.trim();
    const sentinel = bwtSentinel.value.trim() || '$';
    
    if (inputString === '') {
        _notify.danger('Please enter a string');
        bwtString.focus();
        return;
    }
    
    if (sentinel.length !== 1) {
        _notify.danger('Sentinel must be a single character');
        bwtSentinel.focus();
        return;
    }
    
    if (inputString.includes(sentinel)) {
        _notify.danger(`String cannot contain the sentinel character '${sentinel}'`);
        return;
    }
    
    // Hide input group
    bwtGroup.style.display = 'none';
    
    // Start BWT visualization
    showBWTVisualization(inputString, sentinel);
}

// NEW: Cancel BWT Handler
function handleCancelBWT() {
    bwtGroup.style.display = 'none';
    bwtString.value = '';
    bwtSentinel.value = '$';
    
    _oplog.info('Cancelled BWT operation');
}

// NEW: MTF Transform Handler
function handleMTFTransform() {
    if (isMTFRunning) {
        _notify.warning('MTF transform is already in progress');
        return;
    }

    // Show input group
    mtfGroup.style.display = 'block';
    mtfString.focus();
    
    _oplog.info('Started MTF transform operation');
}

// NEW: Perform MTF Handler
function handlePerformMTF() {
    const inputString = mtfString.value.trim();
    
    if (inputString === '') {
        _notify.danger('Please enter a string');
        mtfString.focus();
        return;
    }
    
    // Hide input group
    mtfGroup.style.display = 'none';
    
    // Start MTF visualization
    showMTFVisualization(inputString);
}

// NEW: Cancel MTF Handler
function handleCancelMTF() {
    mtfGroup.style.display = 'none';
    mtfString.value = '';
    
    _oplog.info('Cancelled MTF operation');
}
// NEW: Show Delta Encoding Visualization
function showDeltaEncodingVisualization(inputArray) {
    isDeltaEncodingRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Delta Encoding & Decoding</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalDeltaArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Delta Encoded Array</div>
            <div class="transformed-array-container" id="encodedDeltaArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Decoded Delta Array</div>
            <div class="transformed-array-container" id="decodedDeltaArray"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>Delta Encoding Process:</strong> Store differences between consecutive elements</p>
            <p class="mb-0" id="deltaExplanation">Starting delta encoding...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="deltaStepsContainer">
            <h6 class="text-center">Delta Encoding Steps</h6>
            <div class="steps-container" id="deltaSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterDelta" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(inputArray, 'originalDeltaArray');
    renderArrayInContainer([], 'encodedDeltaArray');
    renderArrayInContainer([], 'decodedDeltaArray');
    
    performDeltaEncodingAnimation(inputArray);
}

// NEW: Perform Delta Encoding Animation
function performDeltaEncodingAnimation(inputArray) {
    const originalContainer = document.getElementById('originalDeltaArray');
    const encodedContainer = document.getElementById('encodedDeltaArray');
    const decodedContainer = document.getElementById('decodedDeltaArray');
    const explanation = document.getElementById('deltaExplanation');
    const stepsContainer = document.getElementById('deltaSteps');
    const continueButton = document.getElementById('continueAfterDelta');
    
    let encodedArray = [];
    let step = 0;
    
    function performDeltaStep() {
        if (step === 0) {
            // First element (stored as-is)
            explanation.innerHTML = `Step 1: First element stored as-is: ${inputArray[0]}`;
            
            const originalElements = originalContainer.querySelectorAll('.array-element');
            originalElements[0].querySelector('.element-value').classList.add('create');
            
            encodedArray.push(inputArray[0]);
            renderArrayInContainer(encodedArray, 'encodedDeltaArray');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> First element stored as-is: encoded[0] = ${inputArray[0]}
                </div>
            `;
            
            step++;
            setTimeout(performDeltaStep, 1500);
            
        } else if (step <= inputArray.length - 1) {
            const i = step;
            explanation.innerHTML = `Step ${i + 1}: Calculate difference: ${inputArray[i]} - ${inputArray[i-1]} = ${inputArray[i] - inputArray[i-1]}`;
            
            const originalElements = originalContainer.querySelectorAll('.array-element');
            originalElements[i-1].querySelector('.element-value').classList.add('info-color');
            originalElements[i].querySelector('.element-value').classList.add('warning-color');
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${i + 1}:</strong> encoded[${i}] = arr[${i}] - arr[${i-1}] = ${inputArray[i]} - ${inputArray[i-1]} = ${inputArray[i] - inputArray[i-1]}
                </div>
            `;
            
            setTimeout(() => {
                encodedArray.push(inputArray[i] - inputArray[i-1]);
                renderArrayInContainer(encodedArray, 'encodedDeltaArray');
                
                // Highlight the new encoded element
                const encodedElements = encodedContainer.querySelectorAll('.array-element');
                encodedElements[i].querySelector('.element-value').classList.add('create');
                
                // Remove highlights
                originalElements[i-1].querySelector('.element-value').classList.remove('info-color');
                originalElements[i].querySelector('.element-value').classList.remove('warning-color');
                
                step++;
                
                if (step === inputArray.length) {
                    // Encoding completed, start decoding
                    performDecodingAnimation(encodedArray);
                } else {
                    performDeltaStep();
                }
            }, 1500);
        }
    }
    
    function performDecodingAnimation(encodedArray) {
        explanation.innerHTML = '<strong>Encoding Complete!</strong> Starting decoding process...';
        
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Encoding Complete:</strong> Delta encoded array = [${encodedArray.join(', ')}]
            </div>
        `;
        
        let decodedArray = [];
        let decodeStep = 0;
        
        function performDecodeStep() {
            if (decodeStep === 0) {
                // First element (stored as-is)
                explanation.innerHTML = `Decode Step 1: First element as-is: ${encodedArray[0]}`;
                
                const encodedElements = encodedContainer.querySelectorAll('.array-element');
                encodedElements[0].querySelector('.element-value').classList.add('success-color');
                
                decodedArray.push(encodedArray[0]);
                renderArrayInContainer(decodedArray, 'decodedDeltaArray');
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Decode Step 1:</strong> decoded[0] = encoded[0] = ${encodedArray[0]}
                    </div>
                `;
                
                decodeStep++;
                setTimeout(performDecodeStep, 1500);
                
            } else if (decodeStep <= encodedArray.length - 1) {
                const i = decodeStep;
                explanation.innerHTML = `Decode Step ${i + 1}: decoded[${i}] = decoded[${i-1}] + encoded[${i}] = ${decodedArray[i-1]} + ${encodedArray[i]} = ${decodedArray[i-1] + encodedArray[i]}`;
                
                const encodedElements = encodedContainer.querySelectorAll('.array-element');
                encodedElements[i].querySelector('.element-value').classList.add('warning-color');
                
                const decodedElements = decodedContainer.querySelectorAll('.array-element');
                if (decodedElements[i-1]) {
                    decodedElements[i-1].querySelector('.element-value').classList.add('info-color');
                }
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Decode Step ${i + 1}:</strong> decoded[${i}] = decoded[${i-1}] + encoded[${i}] = ${decodedArray[i-1]} + ${encodedArray[i]} = ${decodedArray[i-1] + encodedArray[i]}
                    </div>
                `;
                
                setTimeout(() => {
                    decodedArray.push(decodedArray[i-1] + encodedArray[i]);
                    renderArrayInContainer(decodedArray, 'decodedDeltaArray');
                    
                    // Highlight the new decoded element
                    const newDecodedElements = decodedContainer.querySelectorAll('.array-element');
                    newDecodedElements[i].querySelector('.element-value').classList.add('success-color');
                    
                    // Remove highlights
                    encodedElements[i].querySelector('.element-value').classList.remove('warning-color');
                    if (decodedElements[i-1]) {
                        decodedElements[i-1].querySelector('.element-value').classList.remove('info-color');
                    }
                    
                    decodeStep++;
                    
                    if (decodeStep === encodedArray.length) {
                        // Decoding completed
                        explanation.innerHTML = '<strong>Delta Encoding & Decoding Complete!</strong> Successfully encoded and decoded the array.';
                        
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step active">
                                <strong>Decoding Complete:</strong> Original array recovered successfully!
                            </div>
                        `;
                        
                        // Verify the result
                        const isCorrect = JSON.stringify(decodedArray) === JSON.stringify(inputArray);
                        stepsContainer.innerHTML += `
                            <div class="algorithm-step ${isCorrect ? 'active' : ''}">
                                <strong>Verification:</strong> ${isCorrect ? '✓ SUCCESS' : '✗ FAILED'} - Decoded array matches original
                            </div>
                        `;
                        
                        continueButton.style.display = 'block';
                        
                        // Auto-return after 10 seconds
                        setTimeout(() => {
                            returnToOriginalAfterDelta();
                        }, 10000);
                        
                        continueButton.addEventListener('click', returnToOriginalAfterDelta);
                    } else {
                        performDecodeStep();
                    }
                }, 1500);
            }
        }
        
        // Start decoding
        setTimeout(performDecodeStep, 1000);
    }
    
    // Start encoding process
    performDeltaStep();
}

// NEW: Return to Original after Delta
function returnToOriginalAfterDelta() {
    // Reset state
    isDeltaEncodingRunning = false;
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Clear inputs
    deltaArraySizeInput.value = '';
    deltaArrayInputs.innerHTML = '';
    performDeltaEncodingBtn.style.display = 'none';
    
    _oplog.info('Delta encoding completed - returned to original array');
    _notify.success('Returned to original array after delta encoding');
}

// NEW: Show BWT Visualization
function showBWTVisualization(inputString, sentinel) {
    isBWTRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Burrows-Wheeler Transform</h5>
        
        <div class="array-group">
            <div class="array-label">Original String</div>
            <div class="stats-highlight">${inputString}</div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">BWT Result</div>
            <div class="stats-highlight" id="bwtResult"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>BWT Process:</strong> Generate all rotations, sort them, and take last column</p>
            <p class="mb-0" id="bwtExplanation">Starting BWT transformation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="bwtStepsContainer">
            <h6 class="text-center">BWT Transformation Steps</h6>
            <div class="steps-container" id="bwtSteps"></div>
        </div>
        
        <div class="table-container mt-3" id="bwtTableContainer" style="display: none;">
            <h6 class="text-center">All Sorted Rotations</h6>
            <table class="frequency-table">
                <thead>
                    <tr>
                        <th>Rotation</th>
                        <th>Index</th>
                    </tr>
                </thead>
                <tbody id="bwtTableBody"></tbody>
            </table>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterBWT" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    performBWTAnimation(inputString, sentinel);
}

// NEW: Perform BWT Animation
function performBWTAnimation(inputString, sentinel) {
    const bwtResult = document.getElementById('bwtResult');
    const explanation = document.getElementById('bwtExplanation');
    const stepsContainer = document.getElementById('bwtSteps');
    const bwtTableContainer = document.getElementById('bwtTableContainer');
    const bwtTableBody = document.getElementById('bwtTableBody');
    const continueButton = document.getElementById('continueAfterBWT');
    
    const s = inputString + sentinel;
    const n = s.length;
    let step = 0;
    
    function performBWTStep() {
        if (step === 0) {
            explanation.innerHTML = `Step 1: Add sentinel '${sentinel}' to string`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 1:</strong> Original string: "${inputString}" + sentinel "${sentinel}" = "${s}"
                </div>
            `;
            step++;
            setTimeout(performBWTStep, 1500);
            
        } else if (step === 1) {
            explanation.innerHTML = `Step 2: Generate all ${n} rotations of the string`;
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 2:</strong> Generating ${n} cyclic rotations
                </div>
            `;
            
            // Show rotations table
            bwtTableContainer.style.display = 'block';
            step++;
            setTimeout(performBWTStep, 1500);
            
        } else if (step === 2) {
            explanation.innerHTML = `Step 3: Sort all rotations lexicographically`;
            
            // Generate and display all rotations
            const rotations = [];
            for (let i = 0; i < n; i++) {
                const rotation = s.slice(i) + s.slice(0, i);
                rotations.push(rotation);
            }
            
            // Display unsorted rotations
            bwtTableBody.innerHTML = '';
            rotations.forEach((rot, idx) => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${rot}</td>
                    <td>${idx}</td>
                `;
                bwtTableBody.appendChild(row);
            });
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 3:</strong> Generated ${n} rotations (see table above)
                </div>
            `;
            
            step++;
            setTimeout(performBWTStep, 2000);
            
        } else if (step === 3) {
            explanation.innerHTML = `Step 4: Sort rotations and take last column for BWT result`;
            
            // Sort rotations
            const rotations = [];
            for (let i = 0; i < n; i++) {
                const rotation = s.slice(i) + s.slice(0, i);
                rotations.push(rotation);
            }
            
            const sortedRotations = [...rotations].sort();
            
            // Update table with sorted rotations
            bwtTableBody.innerHTML = '';
            sortedRotations.forEach((rot, idx) => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${rot}</td>
                    <td>${rotations.indexOf(rot)}</td>
                `;
                bwtTableBody.appendChild(row);
            });
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 4:</strong> Sorted all rotations lexicographically
                </div>
            `;
            
            step++;
            setTimeout(performBWTStep, 2000);
            
        } else if (step === 4) {
            // Final step: Extract BWT result
            const rotations = [];
            for (let i = 0; i < n; i++) {
                const rotation = s.slice(i) + s.slice(0, i);
                rotations.push(rotation);
            }
            
            const sortedRotations = [...rotations].sort();
            const bwt = sortedRotations.map(rot => rot.charAt(rot.length - 1)).join('');
            
            explanation.innerHTML = `<strong>BWT Complete!</strong> Result: "${bwt}"`;
            bwtResult.textContent = bwt;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step 5:</strong> Take last column of sorted rotations: "${bwt}"
                </div>
                <div class="algorithm-step active">
                    <strong>Final Result:</strong> BWT("${inputString}") = "${bwt}"
                </div>
            `;
            
            continueButton.style.display = 'block';
            
            // Auto-return after 10 seconds
            setTimeout(() => {
                returnToOriginalAfterBWT();
            }, 10000);
            
            continueButton.addEventListener('click', returnToOriginalAfterBWT);
        }
    }
    
    // Start BWT process
    performBWTStep();
}

// NEW: Return to Original after BWT
function returnToOriginalAfterBWT() {
    // Reset state
    isBWTRunning = false;
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Clear inputs
    bwtString.value = '';
    bwtSentinel.value = '$';
    
    _oplog.info('BWT completed - returned to original array');
    _notify.success('Returned to original array after BWT');
}

// NEW: Show MTF Visualization
function showMTFVisualization(inputString) {
    isMTFRunning = true;
    
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Move-to-Front Transform</h5>
        
        <div class="array-group">
            <div class="array-label">Original String</div>
            <div class="stats-highlight">${inputString}</div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">MTF Codes</div>
            <div class="stats-highlight" id="mtfCodesResult"></div>
        </div>
        
        <div class="array-group">
            <div class="array-label">Final Vocabulary</div>
            <div class="stats-highlight" id="mtfVocabResult"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Decoded String</div>
            <div class="stats-highlight" id="mtfDecodedResult"></div>
        </div>
        
        <div class="operation-explanation">
            <p class="mb-2"><strong>MTF Process:</strong> Encode characters as indices in dynamic vocabulary, move to front after each access</p>
            <p class="mb-0" id="mtfExplanation">Starting MTF transformation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="mtfStepsContainer">
            <h6 class="text-center">MTF Transformation Steps</h6>
            <div class="steps-container" id="mtfSteps"></div>
        </div>
        
        <div class="table-container mt-3" id="mtfTableContainer">
            <h6 class="text-center">Encoding Process</h6>
            <table class="frequency-table">
                <thead>
                    <tr>
                        <th>Step</th>
                        <th>Character</th>
                        <th>Vocabulary</th>
                        <th>Code</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody id="mtfTableBody"></tbody>
            </table>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterMTF" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    performMTFAnimation(inputString);
}

// NEW: Perform MTF Animation
function performMTFAnimation(inputString) {
    const mtfCodesResult = document.getElementById('mtfCodesResult');
    const mtfVocabResult = document.getElementById('mtfVocabResult');
    const mtfDecodedResult = document.getElementById('mtfDecodedResult');
    const explanation = document.getElementById('mtfExplanation');
    const stepsContainer = document.getElementById('mtfSteps');
    const mtfTableBody = document.getElementById('mtfTableBody');
    const continueButton = document.getElementById('continueAfterMTF');
    
    let vocab = [];
    let codes = [];
    let step = 0;
    
    function performMTFStep() {
        if (step >= inputString.length) {
            // Encoding completed, start decoding
            explanation.innerHTML = '<strong>MTF Encoding Complete!</strong> Starting decoding process...';
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Encoding Complete:</strong> Codes = [${codes.join(', ')}], Final Vocabulary = [${vocab.join(', ')}]
                </div>
            `;
            
            mtfCodesResult.textContent = `[${codes.join(', ')}]`;
            mtfVocabResult.textContent = `[${vocab.join(', ')}]`;
            
            performMTFDecoding(codes, vocab);
            return;
        }
        
        const char = inputString[step];
        let action = '';
        
        if (!vocab.includes(char)) {
            // New character
            vocab.push(char);
            action = `Added '${char}' to vocabulary`;
        }
        
        const idx = vocab.indexOf(char);
        codes.push(idx);
        
        // Move to front
        vocab.splice(idx, 1);
        vocab.unshift(char);
        
        // Update explanation
        explanation.innerHTML = `Step ${step + 1}: Process character '${char}' -> Code = ${idx}`;
        
        // Add to steps
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${step + 1}:</strong> Character '${char}' -> Code ${idx} ${action ? `(${action})` : ''}
            </div>
        `;
        
        // Add to table
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${step + 1}</td>
            <td>'${char}'</td>
            <td>[${[...vocab].join(', ')}]</td>
            <td>${idx}</td>
            <td>${action || `Moved '${char}' to front`}</td>
        `;
        mtfTableBody.appendChild(row);
        
        step++;
        setTimeout(performMTFStep, 1500);
    }
    
    function performMTFDecoding(codes, initialVocab) {
        let currentVocab = [...initialVocab];
        let decoded = [];
        let decodeStep = 0;
        
        function performDecodeStep() {
            if (decodeStep >= codes.length) {
                // Decoding completed
                const decodedString = decoded.join('');
                explanation.innerHTML = `<strong>MTF Complete!</strong> Successfully encoded and decoded the string.`;
                
                mtfDecodedResult.textContent = decodedString;
                
                stepsContainer.innerHTML += `
                    <div class="algorithm-step active">
                        <strong>Decoding Complete:</strong> Decoded string = "${decodedString}"
                    </div>
                `;
                
                // Verify the result
                const isCorrect = decodedString === inputString;
                stepsContainer.innerHTML += `
                    <div class="algorithm-step ${isCorrect ? 'active' : ''}">
                        <strong>Verification:</strong> ${isCorrect ? '✓ SUCCESS' : '✗ FAILED'} - Decoded string matches original
                    </div>
                `;
                
                continueButton.style.display = 'block';
                
                // Auto-return after 10 seconds
                setTimeout(() => {
                    returnToOriginalAfterMTF();
                }, 10000);
                
                continueButton.addEventListener('click', returnToOriginalAfterMTF);
                
                return;
            }
            
            const idx = codes[decodeStep];
            const char = currentVocab[idx];
            decoded.push(char);
            
            // Move to front
            currentVocab.splice(idx, 1);
            currentVocab.unshift(char);
            
            explanation.innerHTML = `Decode Step ${decodeStep + 1}: Code ${idx} -> Character '${char}'`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Decode Step ${decodeStep + 1}:</strong> Code ${idx} -> '${char}'
                </div>
            `;
            
            decodeStep++;
            setTimeout(performDecodeStep, 1500);
        }
        
        // Start decoding
        setTimeout(performDecodeStep, 1000);
    }
    
    // Start MTF process
    performMTFStep();
}

// NEW: Return to Original after MTF
function returnToOriginalAfterMTF() {
    // Reset state
    isMTFRunning = false;
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Clear inputs
    mtfString.value = '';
    
    _oplog.info('MTF completed - returned to original array');
    _notify.success('Returned to original array after MTF');
}
// NEW: Count and Say Sequence Handler
