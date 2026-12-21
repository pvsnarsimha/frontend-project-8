// ============================================================
// MODULE: RANDOM ARRAY / CHAR CONVERSION / CUSTOM COMPARATOR SORT + DICTIONARY CRUD
// GenerateRandomArray, ConvertToCharArray, CustomComparatorSort, Dictionary Create/Add/Edit/Delete/Alter
// Lines in JS block: 19612–22146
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


function handleGenerateRandomArray() {
    const size = parseInt(randomArraySize.value);
    
    // Validation
    if (isNaN(size) || size < 1) {
        // Show error message in red color
        searchResults.innerHTML = `
            <div class="alert alert-danger">
                <i class="fas fa-exclamation-triangle me-2"></i>
                <strong>Error:</strong> Array size must be a positive number (≥ 1). 
                Negative numbers and 0 are not accepted.
            </div>
        `;
        _notify.danger('Invalid array size! Please enter a positive number ≥ 1');
        _oplog.danger('Attempted to generate random array with invalid size - failed');
        randomArraySize.focus();
        return;
    }
    
    if (size > 100) {
        _notify.warning('Array size is too large! Maximum allowed is 100');
        randomArraySize.focus();
        return;
    }
    
    if (isRandomArrayGenerationRunning) {
        _notify.warning('Random array generation is already in progress');
        return;
    }
    
    isRandomArrayGenerationRunning = true;
    
    // Store original array
    originalArrayBeforeRandom = [...myArray];
    
    // Show random array generation visualization
    showRandomArrayGenerationVisualization(size);
}
// NEW: Show Random Array Generation Visualization
function showRandomArrayGenerationVisualization(size) {
    const dualContainer = document.createElement('div');
    dualContainer.className = 'dual-operation-container';
    dualContainer.innerHTML = `
        <h5 class="text-center mb-3">Generate Random Array (Size: ${size})</h5>
        
        <div class="array-group">
            <div class="array-label">Original Array</div>
            <div class="original-array-container" id="originalRandomArray"></div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">New Random Array</div>
            <div class="transformed-array-container" id="transformedRandomArray"></div>
        </div>
        
        <div class="random-array-explanation">
            <p class="mb-2"><strong>Random Generation Process:</strong> Creating array with ${size} random numbers</p>
            <p class="mb-0" id="randomArrayExplanation">Starting random array generation...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="randomArrayStepsContainer">
            <h6 class="text-center">Generation Steps</h6>
            <div class="steps-container" id="randomArraySteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterRandomArray" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(dualContainer);
    
    renderArrayInContainer(originalArrayBeforeRandom, 'originalRandomArray');
    renderArrayInContainer([], 'transformedRandomArray');
    
    performRandomArrayGeneration(size);
}
// NEW: Perform Random Array Generation with Animation
function performRandomArrayGeneration(size) {
    const originalContainer = document.getElementById('originalRandomArray');
    const transformedContainer = document.getElementById('transformedRandomArray');
    const explanation = document.getElementById('randomArrayExplanation');
    const stepsContainer = document.getElementById('randomArraySteps');
    const continueButton = document.getElementById('continueAfterRandomArray');
    
    const newArray = [];
    let currentStep = 0;
    
    function generateRandomNumber() {
        // Generate random number between -100 and 100 for small numbers initially
        // With 70% probability for small numbers (-20 to 20)
        if (Math.random() < 0.7) {
            return Math.floor(Math.random() * 41) - 20; // -20 to 20
        } else {
            // 30% probability for larger numbers
            const isPositive = Math.random() < 0.5;
            const base = Math.floor(Math.random() * 100) + 1; // 1 to 100
            const exponent = Math.floor(Math.random() * 3) + 1; // 1 to 3 (small exponents)
            const value = base * Math.pow(10, exponent);
            return isPositive ? value : -value;
        }
    }
    
    function performGenerationStep() {
        if (currentStep >= size) {
            // Generation completed
            explanation.innerHTML = `<strong>Random Array Generation Completed!</strong> Created array with ${size} random numbers.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> Random array generation completed! Array: [${newArray.join(', ')}]
                </div>
            `;
            
            // Highlight all generated elements
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            transformedElements.forEach((el, index) => {
                setTimeout(() => {
                    el.querySelector('.element-value').classList.add('random-generated');
                }, index * 100);
            });
            
            continueButton.style.display = 'block';
            
            // Auto-return to original after 8 seconds
            setTimeout(() => {
                returnToOriginalAfterRandomGeneration();
            }, 8000);
            
            continueButton.addEventListener('click', returnToOriginalAfterRandomGeneration);
            
            return;
        }
        
        const stepNumber = currentStep + 1;
        
        // Generate random number
        const randomNum = generateRandomNumber();
        newArray.push(randomNum);
        
        // Update explanation
        explanation.innerHTML = `Step ${stepNumber}: Generated random number ${randomNum} for position ${currentStep}`;
        
        // Add step to steps container
        stepsContainer.innerHTML += `
            <div class="algorithm-step active">
                <strong>Step ${stepNumber}:</strong> Generated random number: ${randomNum} at index ${currentStep}
            </div>
        `;
        
        // Scroll steps container to bottom
        stepsContainer.scrollTop = stepsContainer.scrollHeight;
        
        // Update transformed array display
        renderArrayInContainer(newArray, 'transformedRandomArray');
        
        // Highlight the newly added element
        setTimeout(() => {
            const transformedElements = transformedContainer.querySelectorAll('.array-element');
            if (transformedElements[currentStep]) {
                const newElement = transformedElements[currentStep].querySelector('.element-value');
                newElement.classList.add('random-generated');
                
                // Remove highlight after animation
                setTimeout(() => {
                    newElement.classList.remove('random-generated');
                }, 1000);
            }
            
            currentStep++;
            performGenerationStep();
        }, 800);
    }
    
    // Start generation process
    performGenerationStep();
}
// NEW: Return to Original after Random Generation
function returnToOriginalAfterRandomGeneration() {
    // Apply the new random array
    const size = parseInt(randomArraySize.value);
    const finalArray = [];
    
    // Regenerate the same random numbers for consistency
    function generateRandomNumber() {
        if (Math.random() < 0.7) {
            return Math.floor(Math.random() * 41) - 20;
        } else {
            const isPositive = Math.random() < 0.5;
            const base = Math.floor(Math.random() * 100) + 1;
            const exponent = Math.floor(Math.random() * 3) + 1;
            const value = base * Math.pow(10, exponent);
            return isPositive ? value : -value;
        }
    }
    
    for (let i = 0; i < size; i++) {
        finalArray.push(generateRandomNumber().toString());
    }
    
    myArray = finalArray;
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Clear input
    randomArraySize.value = '';
    
    // Reset state
    isRandomArrayGenerationRunning = false;
    
    // Show success message
    searchResults.innerHTML = `
        <div class="alert alert-success">
            <i class="fas fa-check-circle me-2"></i>
            <strong>Success:</strong> Random array generated with ${size} elements
        </div>
    `;
    
    _oplog.success(`Generated random array with ${size} elements`);
    _notify.success(`Random array with ${size} elements generated successfully`);
    
    // Auto-reset after 10 seconds
    setTimeout(() => {
        resetAfterRandomGeneration();
    }, 10000);
}

// NEW: Reset after Random Generation
function resetAfterRandomGeneration() {
    if (originalArrayBeforeRandom.length === 0) {
        return;
    }
    
    // Reset to original array
    myArray = [...originalArrayBeforeRandom];
    originalArrayBeforeRandom = [];
    
    _render.refresh();
    updateStats();
    
    _oplog.info('Reset to original array after random generation');
    _notify.info('Automatically reset to original array');
}
// NEW: Convert to Char Array Handler
function handleConvertToCharArray() {
    if (isCharArrayConversionRunning) {
        _notify.warning('Char array conversion is already in progress');
        return;
    }
    
    // Show input group
    stringInputGroup.style.display = 'block';
    inputString.focus();
    
    _oplog.info('Started string to char array conversion');
}

// NEW: Confirm String Handler
function handleConfirmString() {
    const inputStr = inputString.value.trim();
    
    if (inputStr === '') {
        _notify.danger('Please enter a string to convert');
        inputString.focus();
        return;
    }
    
    if (inputStr.length > 50) {
        _notify.warning('String too long. Please enter a string with 50 characters or less.');
        inputString.focus();
        return;
    }
    
    // Store original array
    originalArrayForCharConversion = [...myArray];
    
    // Hide input group
    stringInputGroup.style.display = 'none';
    inputString.value = '';
    
    // Start char array conversion visualization
    showCharArrayConversion(inputStr);
}

// NEW: Cancel String Handler
function handleCancelString() {
    stringInputGroup.style.display = 'none';
    inputString.value = '';
    
    _oplog.info('Cancelled char array conversion');
}

// NEW: Show Char Array Conversion Visualization
function showCharArrayConversion(inputStr) {
    isCharArrayConversionRunning = true;
    
    const conversionContainer = document.createElement('div');
    conversionContainer.className = 'dual-operation-container';
    conversionContainer.innerHTML = `
        <h5 class="text-center mb-3">String to Char Array Conversion</h5>
        
        <div class="array-group">
            <div class="array-label">Original String</div>
            <div class="string-display" id="originalStringDisplay">"${inputStr}"</div>
        </div>
        
        <div class="operation-arrow">
            <i class="fas fa-arrow-down"></i>
        </div>
        
        <div class="array-group">
            <div class="array-label">Character Array</div>
            <div class="char-array-container" id="charArrayDisplay"></div>
        </div>
        
        <div class="conversion-explanation">
            <p class="mb-2"><strong>Conversion Process:</strong> Converting string to array of characters</p>
            <p class="mb-0" id="conversionExplanation">Starting conversion process...</p>
        </div>
        
        <div class="algorithm-steps mt-3" id="conversionStepsContainer">
            <h6 class="text-center">Conversion Steps</h6>
            <div class="steps-container" id="conversionSteps"></div>
        </div>
        
        <button class="btn btn-sm btn-outline-light mt-3" id="continueAfterConversion" style="display: none;">
            <i class="fas fa-undo me-1"></i>Return to Original Array
        </button>
    `;
    
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    mainContainer.appendChild(conversionContainer);
    
    performCharArrayConversion(inputStr);
}

// NEW: Perform Char Array Conversion with Animation
function performCharArrayConversion(inputStr) {
    const charArrayDisplay = document.getElementById('charArrayDisplay');
    const explanation = document.getElementById('conversionExplanation');
    const stepsContainer = document.getElementById('conversionSteps');
    const continueButton = document.getElementById('continueAfterConversion');
    
    const chars = [];
    let currentIndex = 0;
    let step = 0;
    
    // Clear the display container and set up horizontal layout
    charArrayDisplay.innerHTML = '';
    charArrayDisplay.style.display = 'flex';
    charArrayDisplay.style.flexWrap = 'wrap';
    charArrayDisplay.style.justifyContent = 'center';
    charArrayDisplay.style.alignItems = 'flex-end';
    
    function performConversionStep() {
        if (currentIndex >= inputStr.length) {
            // Conversion completed
            explanation.innerHTML = `<strong>Conversion Completed!</strong> String converted to ${chars.length} characters.`;
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Final:</strong> String "${inputStr}" converted to char array: [${chars.map(c => `'${c}'`).join(', ')}]
                </div>
            `;
            
            // Update the actual array
            myArray = [...chars];
            updateStats();
            
            // Show success message and highlight the entire array
            setTimeout(() => {
                // Highlight all characters in the array
                const charWrappers = charArrayDisplay.querySelectorAll('.char-element-wrapper');
                charWrappers.forEach((wrapper, index) => {
                    setTimeout(() => {
                        const charElement = wrapper.querySelector('.char-element');
                        charElement.classList.add('highlight', 'bounce');
                    }, index * 100);
                });
                
                continueButton.style.display = 'block';
                
                // Auto-return after 5 seconds
                setTimeout(() => {
                    returnToOriginalAfterConversion();
                }, 5000);
                
                continueButton.addEventListener('click', returnToOriginalAfterConversion);
            }, 1000);
            
            return;
        }
        
        step++;
        const currentChar = inputStr[currentIndex];
        const charCode = inputStr.charCodeAt(currentIndex);
        
        // Update explanation
        explanation.innerHTML = `Step ${step}: Processing character at position ${currentIndex} - '${currentChar}' (ASCII: ${charCode})`;
        
        // Create character element with wrapper for horizontal layout
        const charWrapper = document.createElement('div');
        charWrapper.className = 'char-element-wrapper';
        charWrapper.innerHTML = `
            <div class="char-element ${currentChar === ' ' ? 'space-char' : /[^a-zA-Z0-9]/.test(currentChar) ? 'special-char' : ''}">
                ${currentChar === ' ' ? '␣' : currentChar}
            </div>
            <div class="char-index">[${currentIndex}]</div>
            <div class="char-code">ASCII: ${charCode}</div>
        `;
        
        // Add to display with animation
        charArrayDisplay.appendChild(charWrapper);
        
        // Animate the new character
        setTimeout(() => {
            const valueDiv = charWrapper.querySelector('.char-element');
            valueDiv.classList.add('highlight', 'slide-in');
            
            // Add to chars array
            chars.push(currentChar);
            
            stepsContainer.innerHTML += `
                <div class="algorithm-step active">
                    <strong>Step ${step}:</strong> Character '${currentChar === ' ' ? '␣' : currentChar}' (ASCII: ${charCode}) added to array at index ${currentIndex}
                </div>
            `;
            
            // Scroll steps container to bottom
            stepsContainer.scrollTop = stepsContainer.scrollHeight;
            
            // Remove highlight after animation but keep the slide-in effect
            setTimeout(() => {
                valueDiv.classList.remove('highlight');
            }, 1000);
            
            currentIndex++;
            setTimeout(performConversionStep, 800); // Increased delay for better visualization
        }, 100);
    }
    
    // Start conversion process
    performConversionStep();
}
// NEW: Return to Original after Conversion
function returnToOriginalAfterConversion() {
    // Reset to original array
    myArray = [...originalArrayForCharConversion];
    originalArrayForCharConversion = [];
    
    // Remove visualization and return to normal view
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset state
    isCharArrayConversionRunning = false;
    
    _oplog.info('Char array conversion completed - returned to original array');
    _notify.success('Returned to original array after char array conversion');
}
// Initialize event listeners
function initializeEventListeners() {
    customComparatorSortBtn.addEventListener('click', handleCustomComparatorSort);
    createDictionaryBtn.addEventListener('click', handleCreateDictionary);
    confirmFieldCountBtn.addEventListener('click', handleConfirmFieldCount);
    addRecordBtn.addEventListener('click', handleAddRecord);
    finishDataEntryBtn.addEventListener('click', handleFinishDataEntry);
    updateDictionaryBtn.addEventListener('click', handleUpdateDictionary);
    dropDictionaryBtn.addEventListener('click', handleDropDictionary);
    const alterDictBtn = document.getElementById('alterDictionaryBtn');
    if (alterDictBtn) alterDictBtn.addEventListener('click', handleAlterDictionary);
    performSortBtn.addEventListener('click', handlePerformSort);
    resetAfterSortBtn.addEventListener('click', handleResetAfterSort);
    cancelCustomSortBtn.addEventListener('click', handleCancelCustomSort);
}
// ENHANCED: Improved event delegation
function setupEventDelegation() {
    // Use document as the delegation point to handle dynamically created elements
    document.addEventListener('click', function(e) {
        const target = e.target;
        
        // Handle edit button clicks
        if (target.closest('.edit-record')) {
            const button = target.closest('.edit-record');
            const index = parseInt(button.getAttribute('data-index'));
            console.log('Edit button clicked for index:', index);
            if (!isNaN(index)) {
                handleEditRecord(index);
            }
            return;
        }
        
        // Handle delete button clicks
        if (target.closest('.delete-record')) {
            const button = target.closest('.delete-record');
            const index = parseInt(button.getAttribute('data-index'));
            console.log('Delete button clicked for index:', index);
            if (!isNaN(index)) {
                handleDeleteRecord(index);
            }
            return;
        }
        
        // Handle inline edit field clicks
        if (target.classList.contains('editable-field')) {
            const td = target;
            const fieldName = td.getAttribute('data-field');
            const recordIndex = parseInt(td.getAttribute('data-index'));
            console.log('Field clicked for editing:', fieldName, 'index:', recordIndex);
            if (!isNaN(recordIndex)) {
                startEditField(td, fieldName, recordIndex);
            }
            return;
        }
    });
}

// MODIFIED: Update the DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    initializeTableReferences(); // Initialize table references first
    setupEventDelegation();
});
// ENHANCED: Improved initialization to ensure table references are set
function initializeTableReferences() {
    // Initialize global table element references
    window.dictionaryTableHeader = document.getElementById('dictionaryTableHeader');
    window.dictionaryTableBody = document.getElementById('dictionaryTableBody');
    window.dictionaryTableContainer = document.getElementById('dictionaryTableContainer');
    
    console.log('Table references initialized:', {
        header: !!dictionaryTableHeader,
        body: !!dictionaryTableBody,
        container: !!dictionaryTableContainer
    });
    
    // If table container doesn't exist, create it
    if (!dictionaryTableContainer) {
        console.error('Dictionary table container not found!');
        // You might want to create it dynamically or show an error
    }
}

// NEW: Custom Comparator Sort Handler
// ============================================================
// MULTI-DICTIONARY MANAGEMENT SYSTEM
// ============================================================

// All saved dictionaries: { name, fields, data, originalData }[]
let allDictionaries = [];
let activeDictIndex = -1; // index into allDictionaries for the currently viewed dict

function handleCustomComparatorSort() {
    if (isCustomSortRunning) {
        _notify.warning('Custom comparator sort is already in progress');
        return;
    }

    isCustomSortRunning = true;

    // Move the custom comparator container INTO the visualization area (arrayContainer)
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    customComparatorContainer.style.display = 'block';
    mainContainer.appendChild(customComparatorContainer);

    // If there are saved dictionaries, show selector bar and load first
    if (allDictionaries.length > 0) {
        refreshDictionarySelectorBar();
        // Load the last active dict (or first)
        const loadIdx = (activeDictIndex >= 0 && activeDictIndex < allDictionaries.length)
            ? activeDictIndex : 0;
        loadDictionaryByIndex(loadIdx);
    } else {
        // Fresh start — show creation form
        showCreationMode();
    }

    _oplog.info('Started custom comparator sort operation');
}

// Show the dictionary creation flow (reset to initial state)
function showCreationMode() {
    // Hide selector bar if no dicts yet
    refreshDictionarySelectorBar();

    currentDictionary = { name: '', fields: [], data: [], originalData: [] };
    activeDictIndex = -1;

    const dictNameEl = document.getElementById('dictionaryName');
    const fieldCountEl = document.getElementById('fieldCount');
    const fieldDefsEl = document.getElementById('fieldDefinitions');
    const dataEntryFormEl = document.getElementById('dataEntryForm');
    if (dictNameEl) dictNameEl.value = '';
    if (fieldCountEl) fieldCountEl.value = '';
    if (fieldDefsEl) fieldDefsEl.innerHTML = '';
    if (dataEntryFormEl) dataEntryFormEl.innerHTML = '';

    document.getElementById('dictionaryCreationSection').style.display = 'block';
    dictionaryStructureSection.style.display = 'none';
    dataEntrySection.style.display = 'none';
    dictionaryOperationsSection.style.display = 'none';
    dictionaryDisplaySection.style.display = 'none';
    sortVisualizationSection.style.display = 'none';

    // Hide inline panels
    const dropPanel = document.getElementById('dropConfirmPanel');
    const updatePanel = document.getElementById('updateDictPanel');
    if (dropPanel) dropPanel.style.display = 'none';
    if (updatePanel) updatePanel.style.display = 'none';
}

// Load a saved dictionary by index for CRUD/sort operations
function loadDictionaryByIndex(idx) {
    if (idx < 0 || idx >= allDictionaries.length) return;
    activeDictIndex = idx;

    // Deep copy to currentDictionary
    currentDictionary = JSON.parse(JSON.stringify(allDictionaries[idx]));

    // Sync selector
    const sel = document.getElementById('dictionarySelectorDropdown');
    if (sel) sel.value = String(idx);

    // Update label
    const lbl = document.getElementById('currentDictLabel');
    if (lbl) lbl.textContent = `(${currentDictionary.name})`;

    // Hide creation form, show operations
    document.getElementById('dictionaryCreationSection').style.display = 'none';
    dictionaryStructureSection.style.display = 'none';
    dataEntrySection.style.display = 'none';
    dictionaryOperationsSection.style.display = 'block';
    dictionaryDisplaySection.style.display = 'block';
    sortVisualizationSection.style.display = 'none';

    // Hide inline panels
    const dropPanel = document.getElementById('dropConfirmPanel');
    const updatePanel = document.getElementById('updateDictPanel');
    if (dropPanel) dropPanel.style.display = 'none';
    if (updatePanel) updatePanel.style.display = 'none';

    // Populate sort field dropdown
    const sortFieldSelect = document.getElementById('sortFieldSelect');
    if (sortFieldSelect) {
        sortFieldSelect.innerHTML = '';
        currentDictionary.fields.forEach(field => {
            const option = document.createElement('option');
            option.value = field.name;
            option.textContent = field.name;
            sortFieldSelect.appendChild(option);
        });
    }

    // Ensure table structure
    restoreTableStructure();
    updateDictionaryDisplay();

    _notify.info(`Loaded dictionary "${currentDictionary.name}"`);
}

// Save current working dictionary back to allDictionaries
function saveCurrentDictionaryToStore() {
    if (activeDictIndex >= 0 && activeDictIndex < allDictionaries.length) {
        allDictionaries[activeDictIndex] = JSON.parse(JSON.stringify(currentDictionary));
    }
}

// Refresh the dropdown selector bar
function refreshDictionarySelectorBar() {
    const bar = document.getElementById('dictionarySelectorBar');
    const sel = document.getElementById('dictionarySelectorDropdown');
    const badge = document.getElementById('dictCountBadge');

    if (allDictionaries.length === 0) {
        if (bar) bar.style.display = 'none';
        return;
    }

    if (bar) bar.style.display = 'block';
    if (badge) badge.textContent = `${allDictionaries.length} ${allDictionaries.length === 1 ? 'Dictionary' : 'Dictionaries'}`;

    if (sel) {
        sel.innerHTML = '';
        allDictionaries.forEach((dict, idx) => {
            const opt = document.createElement('option');
            opt.value = String(idx);
            opt.textContent = `${dict.name} (${dict.data.length} records)`;
            sel.appendChild(opt);
        });
        if (activeDictIndex >= 0) sel.value = String(activeDictIndex);
    }
}

// NEW: Create Dictionary Handler
function handleCreateDictionary() {
    const name = dictionaryName.value.trim();
    
    if (name === '') {
        _notify.danger('Please enter a dictionary name');
        dictionaryName.focus();
        return;
    }

    // Check duplicate name
    if (allDictionaries.some(d => d.name.toLowerCase() === name.toLowerCase())) {
        _notify.warning(`A dictionary named "${name}" already exists. Please choose a different name.`);
        dictionaryName.focus();
        return;
    }
    
    currentDictionary.name = name;
    
    // Show structure section
    dictionaryStructureSection.style.display = 'block';
    fieldCount.focus();
    
    _notify.success(`Dictionary "${name}" created. Now define the structure.`);
    _oplog.success(`Created dictionary "${name}"`);
}

// NEW: Confirm Field Count Handler
function handleConfirmFieldCount() {
    const count = parseInt(fieldCount.value);
    
    if (isNaN(count) || count < 1 || count > 10) {
        _notify.danger('Please enter a valid number of fields between 1 and 10');
        fieldCount.focus();
        return;
    }
    
    // Clear previous field definitions
    fieldDefinitions.innerHTML = '';
    currentDictionary.fields = [];
    
    // Create field definition inputs
    for (let i = 0; i < count; i++) {
        const fieldGroup = document.createElement('div');
        fieldGroup.className = 'row mb-3';
        fieldGroup.innerHTML = `
            <div class="col-md-4">
                <label class="form-label">Field ${i + 1} Name</label>
                <input type="text" class="form-control field-name" placeholder="Enter field name" data-index="${i}">
            </div>
            <div class="col-md-4">
                <label class="form-label">Field ${i + 1} Data Type</label>
                <select class="form-control field-type" data-index="${i}">
                    <option value="string">String</option>
                    <option value="int">Integer</option>
                    <option value="float">Float</option>
                </select>
            </div>
            <div class="col-md-4">
                <label class="form-label">Sample Value</label>
                <input type="text" class="form-control field-sample" placeholder="Sample value" data-index="${i}">
            </div>
        `;
        fieldDefinitions.appendChild(fieldGroup);
    }
    
    // Add confirm button
    const confirmButton = document.createElement('button');
    confirmButton.className = 'btn btn-glow mt-2';
    confirmButton.innerHTML = '<i class="fas fa-check me-2"></i>Confirm Field Definitions';
    confirmButton.addEventListener('click', handleConfirmFieldDefinitions);
    fieldDefinitions.appendChild(confirmButton);
    
    _notify.info(`Defined ${count} fields for dictionary`);
}

// NEW: Confirm Field Definitions Handler
function handleConfirmFieldDefinitions() {
    const fieldNames = document.querySelectorAll('.field-name');
    const fieldTypes = document.querySelectorAll('.field-type');
    const fieldSamples = document.querySelectorAll('.field-sample');
    
    currentDictionary.fields = [];
    
    for (let i = 0; i < fieldNames.length; i++) {
        const name = fieldNames[i].value.trim();
        const type = fieldTypes[i].value;
        const sample = fieldSamples[i].value.trim();
        
        if (name === '') {
            _notify.danger(`Please enter name for field ${i + 1}`);
            fieldNames[i].focus();
            return;
        }
        
        if (sample === '') {
            _notify.danger(`Please enter sample value for field ${i + 1}`);
            fieldSamples[i].focus();
            return;
        }
        
        currentDictionary.fields.push({
            name: name,
            type: type,
            sample: sample
        });
    }
    
    // Show data entry section
    dataEntrySection.style.display = 'block';
    createDataEntryForm();
    
    _notify.success('Field definitions confirmed. Now add data records.');
    _oplog.info(`Defined ${currentDictionary.fields.length} fields for dictionary`);
}

// NEW: Create Data Entry Form
function createDataEntryForm() {
    dataEntryForm.innerHTML = '';
    
    currentDictionary.fields.forEach((field, index) => {
        const fieldGroup = document.createElement('div');
        fieldGroup.className = 'row mb-2';
        fieldGroup.innerHTML = `
            <div class="col-md-12">
                <label class="form-label">${field.name} (${field.type})</label>
                <input type="text" class="form-control data-field" 
                       data-field="${field.name}" data-type="${field.type}"
                       placeholder="Enter ${field.type} value" 
                       value="${field.sample}">
            </div>
        `;
        dataEntryForm.appendChild(fieldGroup);
    });
}

// NEW: Add Record Handler
function handleAddRecord() {
    const dataFields = document.querySelectorAll('.data-field');
    const record = {};
    let isValid = true;
    
    currentDictionary.fields.forEach(field => {
        const fieldInput = document.querySelector(`.data-field[data-field="${field.name}"]`);
        const value = fieldInput.value.trim();
        
        if (value === '') {
            _notify.danger(`Please enter value for ${field.name}`);
            fieldInput.focus();
            isValid = false;
            return;
        }
        
        // Validate data type
        if (field.type === 'int') {
            if (!/^-?\d+$/.test(value)) {
                _notify.danger(`${field.name} must be an integer`);
                fieldInput.focus();
                isValid = false;
                return;
            }
            record[field.name] = parseInt(value);
        } else if (field.type === 'float') {
            if (!/^-?\d*\.?\d+$/.test(value)) {
                _notify.danger(`${field.name} must be a float`);
                fieldInput.focus();
                isValid = false;
                return;
            }
            record[field.name] = parseFloat(value);
        } else {
            record[field.name] = value;
        }
    });
    
    if (!isValid) return;
    
    // Add record to dictionary
    currentDictionary.data.push(record);
    
    // Clear form
    dataFields.forEach(field => {
        field.value = '';
    });
    
    _notify.success('Record added successfully');
    _oplog.success(`Added record to dictionary "${currentDictionary.name}"`);
    
    // Update display if data entry is finished
    if (dictionaryDisplaySection.style.display !== 'none') {
        updateDictionaryDisplay();
    }
}

// MODIFIED: Update the finishDataEntryHandler
function handleFinishDataEntry() {
    if (currentDictionary.data.length === 0) {
        _notify.warning('Please add at least one record before finishing');
        return;
    }
    
    // Store original data for reset
    currentDictionary.originalData = JSON.parse(JSON.stringify(currentDictionary.data));

    // Save this dictionary to the store (it's new)
    allDictionaries.push(JSON.parse(JSON.stringify(currentDictionary)));
    activeDictIndex = allDictionaries.length - 1;

    // Refresh selector bar
    refreshDictionarySelectorBar();

    // Show operations and display sections
    document.getElementById('dictionaryCreationSection').style.display = 'none';
    dictionaryStructureSection.style.display = 'none';
    dataEntrySection.style.display = 'none';
    dictionaryOperationsSection.style.display = 'block';
    dictionaryDisplaySection.style.display = 'block';

    // Update label
    const lbl = document.getElementById('currentDictLabel');
    if (lbl) lbl.textContent = `(${currentDictionary.name})`;
    
    // Create table structure if it doesn't exist
    if (!document.getElementById('dictionaryTableHeader')) {
        dictionaryTableContainer.innerHTML = `
            <table class="dictionary-table table table-striped table-hover">
                <thead class="table-dark">
                    <tr id="dictionaryTableHeader"></tr>
                </thead>
                <tbody id="dictionaryTableBody"></tbody>
            </table>
        `;
    }
    
    // Populate sort field select
    sortFieldSelect.innerHTML = '';
    currentDictionary.fields.forEach(field => {
        const option = document.createElement('option');
        option.value = field.name;
        option.textContent = field.name;
        sortFieldSelect.appendChild(option);
    });
    
    // Update display
    updateDictionaryDisplay();
    
    _notify.success(`Data entry completed. Dictionary "${currentDictionary.name}" is ready for operations.`);
    _oplog.info(`Completed data entry for dictionary "${currentDictionary.name}" with ${currentDictionary.data.length} records`);
}

// ── Add Data Panel Logic ─────────────────────────────────────────────────────
(function setupAddDataPanel() {
    document.addEventListener("click", function(e) {
        if (e.target.closest("#addDataBtn")) {
            const panel = document.getElementById("addDataPanel");
            const nameSpan = document.getElementById("addDataDictName");
            if (nameSpan) nameSpan.textContent = currentDictionary.name || "";
            const list = document.getElementById("addDataRecordsList");
            list.innerHTML = "";
            addDataRow(list);
            panel.style.display = "block";
            panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    });
    document.addEventListener("click", function(e) {
        if (e.target.closest("#addNewDataRowBtn")) {
            const list = document.getElementById("addDataRecordsList");
            addDataRow(list);
        }
    });
    document.addEventListener("click", function(e) {
        const removeBtn = e.target.closest(".remove-add-data-row");
        if (removeBtn) { const row = removeBtn.closest(".add-data-row"); if (row) row.remove(); }
    });
    document.addEventListener("click", function(e) {
        if (!e.target.closest("#saveAddedDataBtn")) return;
        const rows = document.querySelectorAll(".add-data-row");
        let savedCount = 0, hasError = false;
        rows.forEach(function(row, rowIdx) {
            if (hasError) return;
            const record = {}; let rowValid = true;
            currentDictionary.fields.forEach(function(field) {
                const input = row.querySelector(".add-data-field[data-field=\"" + field.name + "\"]");
                if (!input) return;
                const value = input.value.trim();
                if (value === "") { _notify.danger("Row " + (rowIdx+1) + ": Please enter value for \"" + field.name + "\""); input.focus(); rowValid = false; hasError = true; return; }
                if (field.type === "int") { if (!/^-?\d+$/.test(value)) { _notify.danger("Row " + (rowIdx+1) + ": \"" + field.name + "\" must be an integer"); input.focus(); rowValid = false; hasError = true; return; } record[field.name] = parseInt(value); }
                else if (field.type === "float") { if (!/^-?\d*\.?\d+$/.test(value)) { _notify.danger("Row " + (rowIdx+1) + ": \"" + field.name + "\" must be a float"); input.focus(); rowValid = false; hasError = true; return; } record[field.name] = parseFloat(value); }
                else { record[field.name] = value; }
            });
            if (rowValid && !hasError) { currentDictionary.data.push(record); if (typeof activeDictIndex !== "undefined" && allDictionaries[activeDictIndex]) { allDictionaries[activeDictIndex].data = JSON.parse(JSON.stringify(currentDictionary.data)); } savedCount++; }
        });
        if (!hasError && savedCount > 0) { updateDictionaryDisplay(); document.getElementById("addDataPanel").style.display = "none"; _notify.success(savedCount + " record(s) added successfully!"); _oplog.success("Added " + savedCount + " record(s) to dictionary \"" + currentDictionary.name + "\""); }
    });
    document.addEventListener("click", function(e) {
        if (e.target.closest("#closeAddDataPanelBtn")) { document.getElementById("addDataPanel").style.display = "none"; }
    });
    function addDataRow(container) {
        const row = document.createElement("div");
        row.className = "add-data-row d-flex gap-2 align-items-center mb-2 flex-wrap p-2 rounded";
        row.style.background = "rgba(255,255,255,0.07)";
        row.style.border = "1px solid rgba(39,174,96,0.2)";
        currentDictionary.fields.forEach(function(field) {
            const wrapper = document.createElement("div"); wrapper.style.flex = "1"; wrapper.style.minWidth = "120px";
            const input = document.createElement("input");
            input.type = (field.type === "int" || field.type === "float") ? "number" : "text";
            if (field.type === "float") input.step = "any";
            input.className = "form-control add-data-field";
            input.setAttribute("data-field", field.name);
            input.placeholder = field.name + " (" + field.type + ")";
            wrapper.appendChild(input); row.appendChild(wrapper);
        });
        const removeBtn = document.createElement("button");
        removeBtn.className = "btn btn-sm btn-outline-danger remove-add-data-row";
        removeBtn.style.cssText = "border-radius:50%;width:32px;height:32px;flex-shrink:0;";
        removeBtn.title = "Remove this row"; removeBtn.innerHTML = "<i class=\"fas fa-times\"></i>";
        row.appendChild(removeBtn); container.appendChild(row);
        const first = row.querySelector(".add-data-field"); if (first) setTimeout(function(){ first.focus(); }, 50);
    }
})();
// NEW: Update Dictionary Display
function updateDictionaryDisplay() {
    console.log('Updating dictionary display with data:', currentDictionary.data);
    
    // Update table header
    dictionaryTableHeader.innerHTML = '';
    currentDictionary.fields.forEach(field => {
        const th = document.createElement('th');
        th.textContent = field.name;
        dictionaryTableHeader.appendChild(th);
    });
    
    // Add actions column header
    const actionsTh = document.createElement('th');
    actionsTh.textContent = 'Actions';
    actionsTh.style.width = '120px';
    dictionaryTableHeader.appendChild(actionsTh);
    
    // Update table body
    dictionaryTableBody.innerHTML = '';
    
    if (currentDictionary.data.length === 0) {
        const emptyRow = document.createElement('tr');
        const emptyCell = document.createElement('td');
        emptyCell.colSpan = currentDictionary.fields.length + 1;
        emptyCell.textContent = 'No records found';
        emptyCell.className = 'text-center text-muted py-3';
        emptyRow.appendChild(emptyCell);
        dictionaryTableBody.appendChild(emptyRow);
    } else {
        currentDictionary.data.forEach((record, index) => {
            const tr = document.createElement('tr');
            tr.setAttribute('data-index', index);
            
            currentDictionary.fields.forEach(field => {
                const td = document.createElement('td');
                td.className = 'editable-field';
                td.setAttribute('data-field', field.name);
                td.setAttribute('data-index', index);
                td.textContent = record[field.name] || '';
                tr.appendChild(td);
            });
            
            // Add actions column
            const actionsTd = document.createElement('td');
            actionsTd.className = 'action-buttons';
            actionsTd.innerHTML = `
                <button class="btn btn-sm btn-outline-warning edit-record" data-index="${index}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger delete-record" data-index="${index}">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            tr.appendChild(actionsTd);
            
            dictionaryTableBody.appendChild(tr);
        });
    }
    
    console.log('Dictionary display updated successfully');
}

// NEW: Start Edit Field (Inline Editing)
function startEditField(td, fieldName, recordIndex) {
    if (isEditingRecord) {
        console.log('Already editing a record, please finish current edit first');
        return;
    }
    
    console.log('Starting inline edit for field:', fieldName, 'record:', recordIndex);
    
    const currentValue = td.textContent;
    const field = currentDictionary.fields.find(f => f.name === fieldName);
    
    if (!field) {
        console.error('Field not found:', fieldName);
        return;
    }
    
    td.innerHTML = `<input type="text" class="form-control form-control-sm inline-edit" 
                          value="${currentValue}" data-field="${fieldName}" data-index="${recordIndex}">`;
    
    const input = td.querySelector('.inline-edit');
    input.focus();
    input.select();
    
    const finishEdit = () => finishEditField(input, field, recordIndex);
    const cancelEdit = () => {
        td.textContent = currentValue;
        isEditingRecord = false;
    };
    
    input.addEventListener('blur', finishEdit);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            finishEdit();
        } else if (e.key === 'Escape') {
            cancelEdit();
        }
    });
    
    isEditingRecord = true;
}

// NEW: Finish Edit Field
function finishEditField(input, field, recordIndex) {
    const newValue = input.value.trim();
    const td = input.parentElement;
    
    if (newValue === '') {
        td.textContent = currentDictionary.data[recordIndex][field.name];
        isEditingRecord = false;
        return;
    }
    
    // Validate data type
    let validatedValue = newValue;
    if (field.type === 'int') {
        if (!/^-?\d+$/.test(newValue)) {
            _notify.danger(`${field.name} must be an integer`);
            td.textContent = currentDictionary.data[recordIndex][field.name];
            isEditingRecord = false;
            return;
        }
        validatedValue = parseInt(newValue);
    } else if (field.type === 'float') {
        if (!/^-?\d*\.?\d+$/.test(newValue)) {
            _notify.danger(`${field.name} must be a float`);
            td.textContent = currentDictionary.data[recordIndex][field.name];
            isEditingRecord = false;
            return;
        }
        validatedValue = parseFloat(newValue);
    }
    
    // Update record
    currentDictionary.data[recordIndex][field.name] = validatedValue;
    td.textContent = validatedValue;
    
    _notify.success(`Field "${field.name}" updated successfully`);
    _oplog.info(`Updated field "${field.name}" in record ${recordIndex}`);
    isEditingRecord = false;
}

// NEW: Edit Record Handler
function handleEditRecord(index) {
    console.log('Edit record handler called for index:', index);
    
    if (isEditingRecord) {
        _notify.warning('Please finish current edit before starting a new one');
        return;
    }
    
    if (index < 0 || index >= currentDictionary.data.length) {
        _notify.danger('Invalid record index');
        return;
    }
    
    isEditingRecord = true;
    editingRecordIndex = index;
    
    const record = currentDictionary.data[index];
    console.log('Editing record:', record);
    
    // Create edit form
    const editForm = document.createElement('div');
    editForm.className = 'edit-form-container';
    editForm.innerHTML = `
        <h6>Edit Record ${index}</h6>
        <div class="preview-highlight p-3 mb-3">
            <strong>Current Data:</strong><br>
            ${Object.entries(record).map(([key, value]) => `${key}: ${value}`).join('<br>')}
        </div>
        <div id="editRecordForm"></div>
        <div class="d-flex gap-2 mt-3">
            <button class="btn btn-glow" id="saveRecordBtn">
                <i class="fas fa-save me-2"></i>Save Changes
            </button>
            <button class="btn btn-outline-light" id="cancelEditBtn">
                <i class="fas fa-times me-2"></i>Cancel
            </button>
        </div>
    `;
    
    // Replace table with edit form temporarily
    const tableContainer = dictionaryDisplaySection.querySelector('.table-container');
    const originalTable = tableContainer.innerHTML;
    tableContainer.innerHTML = '';
    tableContainer.appendChild(editForm);
    
    // Create edit form fields
    const editRecordForm = document.getElementById('editRecordForm');
    currentDictionary.fields.forEach(field => {
        const fieldGroup = document.createElement('div');
        fieldGroup.className = 'mb-3';
        fieldGroup.innerHTML = `
            <label class="form-label">${field.name} (${field.type})</label>
            <input type="text" class="form-control edit-field" 
                   data-field="${field.name}" 
                   value="${record[field.name] || ''}">
        `;
        editRecordForm.appendChild(fieldGroup);
    });
    
    // Add event listeners
    document.getElementById('saveRecordBtn').addEventListener('click', handleSaveRecord);
    document.getElementById('cancelEditBtn').addEventListener('click', () => {
        tableContainer.innerHTML = originalTable;
        updateDictionaryDisplay();
        isEditingRecord = false;
        editingRecordIndex = -1;
        _notify.info('Edit cancelled');
    });
}

// NEW: Save Record Handler
// NEW: Save Record Handler (Alternative robust version)
function handleSaveRecord() {
    console.log('Save record handler called');
    
    const editFields = document.querySelectorAll('.edit-field');
    const updatedRecord = {};
    let isValid = true;
    
    currentDictionary.fields.forEach(field => {
        const fieldInput = document.querySelector(`.edit-field[data-field="${field.name}"]`);
        const value = fieldInput.value.trim();
        
        if (value === '') {
            _notify.danger(`Please enter value for ${field.name}`);
            fieldInput.focus();
            isValid = false;
            return;
        }
        
        // Validate data type
        if (field.type === 'int') {
            if (!/^-?\d+$/.test(value)) {
                _notify.danger(`${field.name} must be an integer`);
                fieldInput.focus();
                isValid = false;
                return;
            }
            updatedRecord[field.name] = parseInt(value);
        } else if (field.type === 'float') {
            if (!/^-?\d*\.?\d+$/.test(value)) {
                _notify.danger(`${field.name} must be a float`);
                fieldInput.focus();
                isValid = false;
                return;
            }
            updatedRecord[field.name] = parseFloat(value);
        } else {
            updatedRecord[field.name] = value;
        }
    });
    
    if (!isValid) return;
    
    // Update record
    currentDictionary.data[editingRecordIndex] = updatedRecord;
    
    // Simply restore the original table structure without complex HTML manipulation
    const tableContainer = dictionaryDisplaySection.querySelector('.table-container');
    
    // Create a fresh table
    tableContainer.innerHTML = `
        <table class="dictionary-table" id="dictionaryTable">
            <thead>
                <tr id="dictionaryTableHeader"></tr>
            </thead>
            <tbody id="dictionaryTableBody"></tbody>
        </table>
    `;
    
    // Get fresh references to the table elements
    const newHeader = document.getElementById('dictionaryTableHeader');
    const newBody = document.getElementById('dictionaryTableBody');
    
    // Update the display manually without relying on global variables
    updateTableDisplay(newHeader, newBody);
    
    isEditingRecord = false;
    editingRecordIndex = -1;
    
    saveCurrentDictionaryToStore();
    _notify.success('Record updated successfully');
    _oplog.success(`Updated record ${editingRecordIndex} in dictionary`);
}

// Helper function to update table display without relying on global variables
function updateTableDisplay(headerElement, bodyElement) {
    console.log('Updating table display with data:', currentDictionary.data);
    
    // Update table header
    headerElement.innerHTML = '';
    currentDictionary.fields.forEach(field => {
        const th = document.createElement('th');
        th.textContent = field.name;
        headerElement.appendChild(th);
    });
    
    // Add actions column header
    const actionsTh = document.createElement('th');
    actionsTh.textContent = 'Actions';
    actionsTh.style.width = '120px';
    headerElement.appendChild(actionsTh);
    
    // Update table body
    bodyElement.innerHTML = '';
    
    if (currentDictionary.data.length === 0) {
        const emptyRow = document.createElement('tr');
        const emptyCell = document.createElement('td');
        emptyCell.colSpan = currentDictionary.fields.length + 1;
        emptyCell.textContent = 'No records found';
        emptyCell.className = 'text-center text-muted py-3';
        emptyRow.appendChild(emptyCell);
        bodyElement.appendChild(emptyRow);
    } else {
        currentDictionary.data.forEach((record, index) => {
            const tr = document.createElement('tr');
            tr.setAttribute('data-index', index);
            
            currentDictionary.fields.forEach(field => {
                const td = document.createElement('td');
                td.className = 'editable-field';
                td.setAttribute('data-field', field.name);
                td.setAttribute('data-index', index);
                td.textContent = record[field.name] || '';
                tr.appendChild(td);
            });
            
            // Add actions column
            const actionsTd = document.createElement('td');
            actionsTd.className = 'action-buttons';
            actionsTd.innerHTML = `
                <button class="btn btn-sm btn-outline-warning edit-record" data-index="${index}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger delete-record" data-index="${index}">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            tr.appendChild(actionsTd);
            
            bodyElement.appendChild(tr);
        });
    }
    
    console.log('Table display updated successfully');
}

// WORKING: Delete Record Handler with guaranteed event handling
function handleDeleteRecord(index) {
    console.log('Delete record handler called for index:', index);
    
    if (index < 0 || index >= currentDictionary.data.length) {
        _notify.danger('Invalid record index');
        return;
    }
    
    const record = currentDictionary.data[index];
    const recordSummary = Object.entries(record).map(([key, value]) => `${key}: ${value}`).join(', ');
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'confirmation-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
    `;
    
    // Create confirmation dialog
    const confirmation = document.createElement('div');
    confirmation.className = 'confirmation-dialog bg-dark p-4 rounded border border-warning';
    confirmation.style.cssText = `
        max-width: 500px;
        width: 90%;
        box-shadow: 0 0 30px rgba(255,193,7,0.3);
    `;
    
    // Create the HTML content
    confirmation.innerHTML = `
        <h6 class="text-warning mb-3">
            <i class="fas fa-exclamation-triangle me-2"></i>Confirm Deletion
        </h6>
        <p class="text-light mb-2">Are you sure you want to delete this record?</p>
        <div class="preview-highlight p-3 mb-3 bg-secondary text-light rounded">
            <strong class="text-warning">Record Details:</strong><br>
            ${recordSummary}
        </div>
        <div class="d-flex gap-2 justify-content-center">
            <button class="btn btn-danger flex-fill" id="confirmDeleteBtn">
                <i class="fas fa-check me-2"></i>Yes, Delete
            </button>
            <button class="btn btn-outline-light flex-fill" id="cancelDeleteBtn">
                <i class="fas fa-times me-2"></i>No, Cancel
            </button>
        </div>
    `;
    
    // Add to DOM
    overlay.appendChild(confirmation);
    document.body.appendChild(overlay);
    
    // **IMMEDIATELY attach event listeners after adding to DOM**
    const confirmBtn = confirmation.querySelector('#confirmDeleteBtn');
    const cancelBtn = confirmation.querySelector('#cancelDeleteBtn');
    
    // Function to remove overlay and clean up
    function removeOverlay() {
        if (document.body.contains(overlay)) {
            document.body.removeChild(overlay);
        }
    }
    
    // Confirm deletion function
    const onConfirm = () => {
        console.log('User confirmed deletion for record:', index);
        
        // Remove the record from data
        currentDictionary.data.splice(index, 1);
        
        // Remove overlay
        removeOverlay();
        
        // Show success notification
        _notify.success('Record deleted successfully');
        _oplog.warning(`Deleted record ${index} from dictionary`);
        
        // Update the display
        saveCurrentDictionaryToStore();
        updateDictionaryDisplay();
        
        console.log('Record deleted successfully');
    };
    
    // Cancel deletion function
    const onCancel = () => {
        console.log('User cancelled deletion');
        removeOverlay();
        _notify.info('Deletion cancelled');
    };
    
    // Attach event listeners DIRECTLY
    confirmBtn.onclick = onConfirm;
    cancelBtn.onclick = onCancel; // This will now work properly
    
    // Close when clicking outside the dialog
    overlay.onclick = (e) => {
        if (e.target === overlay) {
            onCancel();
        }
    };
    
    // Prevent dialog clicks from closing the overlay
    confirmation.onclick = (e) => {
        e.stopPropagation();
    };
}
// NEW: Function to reinitialize table references
function reinitializeTableReferences() {
    // Re-initialize global table element references
    window.dictionaryTableHeader = document.getElementById('dictionaryTableHeader');
    window.dictionaryTableBody = document.getElementById('dictionaryTableBody');
    window.dictionaryTableContainer = document.getElementById('dictionaryTableContainer');
    
    console.log('Table references reinitialized:', {
        header: !!dictionaryTableHeader,
        body: !!dictionaryTableBody,
        container: !!dictionaryTableContainer
    });
}
// NEW: Simple and reliable table restoration approach
function restoreTableAfterOperation() {
    const container = dictionaryTableContainer;
    if (!container) {
        console.error('Table container not found');
        return;
    }
    
    // Simple table structure
    container.innerHTML = `
        <table class="dictionary-table table table-striped table-hover">
            <thead class="table-dark">
                <tr id="dictionaryTableHeader"></tr>
            </thead>
            <tbody id="dictionaryTableBody"></tbody>
        </table>
    `;
    
    // Re-initialize references
    reinitializeTableReferences();
    
    // Update display
    updateDictionaryDisplay();
}
// NEW: SIMPLE updateDictionaryDisplay function
function updateDictionaryDisplay() {
    console.log('Updating dictionary display with data:', currentDictionary.data);
    
    // Get fresh references to table elements
    const header = document.getElementById('dictionaryTableHeader');
    const body = document.getElementById('dictionaryTableBody');
    
    if (!header || !body) {
        console.error('Table elements not found!');
        return;
    }
    
    // Clear existing content
    header.innerHTML = '';
    body.innerHTML = '';
    
    // Create header
    currentDictionary.fields.forEach(field => {
        const th = document.createElement('th');
        th.textContent = field.name;
        th.setAttribute('data-field', field.name);
        header.appendChild(th);
    });
    
    // Add actions column header
    const actionsTh = document.createElement('th');
    actionsTh.textContent = 'Actions';
    actionsTh.style.width = '120px';
    actionsTh.className = 'text-center';
    header.appendChild(actionsTh);
    
    // Create body rows
    if (currentDictionary.data.length === 0) {
        const emptyRow = document.createElement('tr');
        const emptyCell = document.createElement('td');
        emptyCell.colSpan = currentDictionary.fields.length + 1;
        emptyCell.textContent = 'No records found';
        emptyCell.className = 'text-center text-muted py-4';
        emptyRow.appendChild(emptyCell);
        body.appendChild(emptyRow);
    } else {
        currentDictionary.data.forEach((record, index) => {
            const tr = document.createElement('tr');
            tr.setAttribute('data-index', index);
            
            // Create data cells
            currentDictionary.fields.forEach(field => {
                const td = document.createElement('td');
                td.className = 'editable-field align-middle';
                td.setAttribute('data-field', field.name);
                td.setAttribute('data-index', index);
                td.setAttribute('data-type', field.type);
                td.textContent = record[field.name] || '';
                tr.appendChild(td);
            });
            
            // Create actions cell
            const actionsTd = document.createElement('td');
            actionsTd.className = 'action-buttons text-center align-middle';
            actionsTd.innerHTML = `
                <button class="btn btn-sm btn-outline-warning edit-record me-1" data-index="${index}" title="Edit Record">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger delete-record" data-index="${index}" title="Delete Record">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            tr.appendChild(actionsTd);
            
            body.appendChild(tr);
        });
    }
    
    console.log('Dictionary display updated successfully with', currentDictionary.data.length, 'records');
}

// NEW: Helper function to restore table structure if needed
function restoreTableStructure() {
    const container = dictionaryTableContainer;
    container.innerHTML = `
        <table class="dictionary-table table table-striped table-hover">
            <thead class="table-dark">
                <tr id="dictionaryTableHeader"></tr>
            </thead>
            <tbody id="dictionaryTableBody"></tbody>
        </table>
    `;
    
    // Re-initialize global references
    window.dictionaryTableHeader = document.getElementById('dictionaryTableHeader');
    window.dictionaryTableBody = document.getElementById('dictionaryTableBody');
    
    console.log('Table structure restored');
}


// NEW: Update Dictionary Handler — uses inline panel, closes after save
function handleUpdateDictionary() {
    const panel = document.getElementById('updateDictPanel');
    const dropPanel = document.getElementById('dropConfirmPanel');
    if (!panel) return;

    // Hide drop panel if open
    if (dropPanel) dropPanel.style.display = 'none';

    // Toggle — if already open, close it
    if (panel.style.display !== 'none') {
        panel.style.display = 'none';
        return;
    }

    // Populate the panel with current dictionary values
    document.getElementById('updateDictionaryName').value = currentDictionary.name;

    const updateFieldsForm = document.getElementById('updateFieldsForm');
    updateFieldsForm.innerHTML = '';
    currentDictionary.fields.forEach((field, index) => {
        const fieldGroup = document.createElement('div');
        fieldGroup.className = 'row mb-3';
        fieldGroup.innerHTML = `
            <div class="col-md-6">
                <label class="form-label">Field ${index + 1} Name</label>
                <input type="text" class="form-control update-field-name" value="${field.name}" data-index="${index}">
            </div>
            <div class="col-md-6">
                <label class="form-label">Field ${index + 1} Type</label>
                <select class="form-control update-field-type" data-index="${index}">
                    <option value="string" ${field.type === 'string' ? 'selected' : ''}>String</option>
                    <option value="int" ${field.type === 'int' ? 'selected' : ''}>Integer</option>
                    <option value="float" ${field.type === 'float' ? 'selected' : ''}>Float</option>
                </select>
            </div>
        `;
        updateFieldsForm.appendChild(fieldGroup);
    });

    panel.style.display = 'block';

    // Wire Save and Cancel buttons (clear old listeners by cloning)
    const saveBtn = document.getElementById('saveDictionaryBtn');
    const cancelBtn = document.getElementById('cancelUpdateDictBtn');

    const newSaveBtn = saveBtn.cloneNode(true);
    const newCancelBtn = cancelBtn.cloneNode(true);
    saveBtn.parentNode.replaceChild(newSaveBtn, saveBtn);
    cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);

    newSaveBtn.addEventListener('click', handleSaveDictionary);
    newCancelBtn.addEventListener('click', () => {
        panel.style.display = 'none';
        _notify.info('Update cancelled');
    });
}

// NEW: Save Dictionary Handler — closes update panel after success
function handleSaveDictionary() {
    const newName = document.getElementById('updateDictionaryName').value.trim();
    const fieldNames = document.querySelectorAll('.update-field-name');
    const fieldTypes = document.querySelectorAll('.update-field-type');
    
    if (newName === '') {
        _notify.danger('Please enter a dictionary name');
        return;
    }

    // Check duplicate name (excluding current dict)
    const duplicate = allDictionaries.some((d, i) => i !== activeDictIndex && d.name.toLowerCase() === newName.toLowerCase());
    if (duplicate) {
        _notify.warning(`Another dictionary named "${newName}" already exists.`);
        return;
    }
    
    const oldName = currentDictionary.name;
    currentDictionary.name = newName;
    
    let hasError = false;
    const oldFieldNames = currentDictionary.fields.map(f => f.name);

    currentDictionary.fields.forEach((field, index) => {
        if (hasError) return;
        const newFieldName = fieldNames[index].value.trim();
        const newFieldType = fieldTypes[index].value;
        
        if (newFieldName === '') {
            _notify.danger(`Please enter name for field ${index + 1}`);
            hasError = true;
            return;
        }

        const oldName = oldFieldNames[index];

        // Rename field in all data records
        if (newFieldName !== oldName) {
            currentDictionary.data.forEach(record => {
                record[newFieldName] = record[oldName];
                delete record[oldName];
            });
            currentDictionary.originalData.forEach(record => {
                record[newFieldName] = record[oldName];
                delete record[oldName];
            });
        }

        field.name = newFieldName;
        field.type = newFieldType;
    });
    
    if (hasError) return;

    // Persist to store
    saveCurrentDictionaryToStore();
    refreshDictionarySelectorBar();

    // Update label
    const lbl = document.getElementById('currentDictLabel');
    if (lbl) lbl.textContent = `(${currentDictionary.name})`;
    
    // Update sort field select
    sortFieldSelect.innerHTML = '';
    currentDictionary.fields.forEach(field => {
        const option = document.createElement('option');
        option.value = field.name;
        option.textContent = field.name;
        sortFieldSelect.appendChild(option);
    });
    
    // Update display
    restoreTableStructure();
    updateDictionaryDisplay();

    // CLOSE the update panel after save
    const panel = document.getElementById('updateDictPanel');
    if (panel) panel.style.display = 'none';
    
    _notify.success(`Dictionary updated from "${oldName}" to "${currentDictionary.name}" successfully`);
    _oplog.info(`Updated dictionary from "${oldName}" to "${currentDictionary.name}"`);
}

// NEW: Drop Dictionary Handler — inline panel, only appears on click
function handleDropDictionary() {
    const panel = document.getElementById('dropConfirmPanel');
    const updatePanel = document.getElementById('updateDictPanel');
    if (!panel) return;

    // Hide update panel if open
    if (updatePanel) updatePanel.style.display = 'none';

    // Toggle — if already open, close it
    if (panel.style.display !== 'none') {
        panel.style.display = 'none';
        return;
    }

    // Set name in panel
    const nameDisplay = document.getElementById('dropDictNameDisplay');
    if (nameDisplay) nameDisplay.textContent = `"${currentDictionary.name}"`;

    panel.style.display = 'block';

    // Wire buttons (clone to remove old listeners)
    const confirmBtn = document.getElementById('confirmDropBtn');
    const cancelBtn = document.getElementById('cancelDropBtn');

    const newConfirmBtn = confirmBtn.cloneNode(true);
    const newCancelBtn = cancelBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
    cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);

    newCancelBtn.addEventListener('click', () => {
        panel.style.display = 'none';
        _notify.info('Dictionary drop cancelled');
    });

    newConfirmBtn.addEventListener('click', () => {
        const droppedName = currentDictionary.name;

        // Remove from allDictionaries
        if (activeDictIndex >= 0 && activeDictIndex < allDictionaries.length) {
            allDictionaries.splice(activeDictIndex, 1);
        }

        panel.style.display = 'none';
        _notify.success(`Dictionary "${droppedName}" dropped successfully`);
        _oplog.warning(`Dropped dictionary "${droppedName}"`);

        // If other dicts remain, load the nearest one; else go back to creation
        if (allDictionaries.length > 0) {
            activeDictIndex = Math.min(activeDictIndex, allDictionaries.length - 1);
            loadDictionaryByIndex(activeDictIndex);
            refreshDictionarySelectorBar();
            _notify.info(`Switched to dictionary "${allDictionaries[activeDictIndex].name}"`);
        } else {
            // Reset fully to creation mode
            currentDictionary = { name: '', fields: [], data: [], originalData: [] };
            activeDictIndex = -1;
            isCustomSortRunning = false;

            // Reset UI to creation mode
            showCreationMode();
        }
    });
}

// ============================================================
// ALTER DICTIONARY — SQL ALTER TABLE equivalent
// Supports: MODIFY COLUMN (rename + retype), ADD COLUMN, DROP COLUMN
// ============================================================

function handleAlterDictionary() {
    const panel = document.getElementById('alterDictPanel');
    const updatePanel = document.getElementById('updateDictPanel');
    const dropPanel = document.getElementById('dropConfirmPanel');
    if (!panel) return;

    // Close other panels
    if (updatePanel) updatePanel.style.display = 'none';
    if (dropPanel) dropPanel.style.display = 'none';

    // Toggle
    if (panel.style.display !== 'none') {
        panel.style.display = 'none';
        return;
    }

    // Set label
    const lbl = document.getElementById('alterDictNameLabel');
    if (lbl) lbl.textContent = currentDictionary.name;

    // Populate column selects
    populateAlterColumnSelects();

    // Reset to modify tab
    switchAlterTab('modify');

    // Clear log
    const log = document.getElementById('alterOpLog');
    if (log) { log.innerHTML = ''; log.style.display = 'none'; }

    panel.style.display = 'block';
}

function populateAlterColumnSelects() {
    const fields = currentDictionary.fields;
    ['alterModifyColSelect', 'alterDropColSelect'].forEach(id => {
        const sel = document.getElementById(id);
        if (!sel) return;
        sel.innerHTML = '';
        fields.forEach(f => {
            const opt = document.createElement('option');
            opt.value = f.name;
            opt.textContent = `${f.name} (${f.type})`;
            sel.appendChild(opt);
        });
    });

    // Pre-fill modify new name / type from first field
    const firstField = fields[0];
    if (firstField) {
        const nameInput = document.getElementById('alterModifyNewName');
        const typeSelect = document.getElementById('alterModifyNewType');
        if (nameInput) nameInput.value = '';
        if (typeSelect) typeSelect.value = '';
        // Listen for column change to update preview
        const modifySel = document.getElementById('alterModifyColSelect');
        if (modifySel) {
            modifySel.onchange = () => {
                document.getElementById('alterModifyNewName').value = '';
                document.getElementById('alterModifyNewType').value = '';
                document.getElementById('alterModifyPreview').style.display = 'none';
                // Show drop warning reset
                document.getElementById('alterDropWarning').style.display = 'none';
                document.getElementById('alterDropApplyBtn').style.display = 'none';
            };
        }
    }
}

function switchAlterTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.alter-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    // Show/hide tab content
    document.querySelectorAll('.alter-tab-content').forEach(div => {
        div.style.display = 'none';
    });
    const active = document.getElementById(`alterTab-${tabName}`);
    if (active) active.style.display = 'block';

    // Reset drop confirm state when switching
    if (tabName !== 'drop') {
        const warn = document.getElementById('alterDropWarning');
        const confirmBtn = document.getElementById('alterDropApplyBtn');
        if (warn) warn.style.display = 'none';
        if (confirmBtn) confirmBtn.style.display = 'none';
    }
}

function appendAlterLog(message, type = 'info') {
    const log = document.getElementById('alterOpLog');
    if (!log) return;
    log.style.display = 'block';
    const entry = document.createElement('div');
    entry.style.cssText = `color:${type === 'success' ? '#4ade80' : type === 'danger' ? '#f87171' : '#93c5fd'};padding:2px 0;`;
    entry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    log.prepend(entry);
}

// ---- MODIFY COLUMN ----
function handleAlterModifyApply() {
    const selEl = document.getElementById('alterModifyColSelect');
    const newNameEl = document.getElementById('alterModifyNewName');
    const newTypeEl = document.getElementById('alterModifyNewType');
    const previewEl = document.getElementById('alterModifyPreview');

    const oldName = selEl.value;
    const newName = newNameEl.value.trim();
    const newType = newTypeEl.value;

    if (!oldName) {
        _notify.danger('Please select a column to modify.');
        return;
    }
    if (!newName && !newType) {
        _notify.warning('Please specify at least a new name or a new type.');
        return;
    }

    const field = currentDictionary.fields.find(f => f.name === oldName);
    if (!field) {
        _notify.danger('Selected field not found.');
        return;
    }

    // Check duplicate name
    if (newName && newName !== oldName && currentDictionary.fields.some(f => f.name === newName)) {
        _notify.warning(`Column "${newName}" already exists.`);
        return;
    }

    const finalName = newName || oldName;
    const finalType = newType || field.type;

    // Type-cast all existing records
    let castErrors = 0;
    currentDictionary.data.forEach(record => {
        const rawVal = record[oldName];
        let casted;
        if (finalType === 'int') {
            casted = parseInt(rawVal);
            if (isNaN(casted)) { casted = 0; castErrors++; }
        } else if (finalType === 'float') {
            casted = parseFloat(rawVal);
            if (isNaN(casted)) { casted = 0.0; castErrors++; }
        } else {
            casted = String(rawVal);
        }
        record[finalName] = casted;
        if (finalName !== oldName) delete record[oldName];
    });
    currentDictionary.originalData.forEach(record => {
        const rawVal = record[oldName];
        let casted;
        if (finalType === 'int') { casted = parseInt(rawVal) || 0; }
        else if (finalType === 'float') { casted = parseFloat(rawVal) || 0.0; }
        else { casted = String(rawVal); }
        record[finalName] = casted;
        if (finalName !== oldName) delete record[oldName];
    });

    field.name = finalName;
    field.type = finalType;

    // Rebuild sort field select
    const sortFieldSelect = document.getElementById('sortFieldSelect');
    if (sortFieldSelect) {
        sortFieldSelect.innerHTML = '';
        currentDictionary.fields.forEach(f => {
            const opt = document.createElement('option');
            opt.value = f.name; opt.textContent = f.name;
            sortFieldSelect.appendChild(opt);
        });
    }

    // Show preview of change
    previewEl.innerHTML = `
        <span style="color:#fbbf24;font-weight:bold;">ALTER COLUMN </span>
        <span style="color:#93c5fd;">${oldName}</span>
        ${finalName !== oldName ? `<span style="color:#d1d5db;"> → RENAME TO </span><span style="color:#4ade80;">${finalName}</span>` : ''}
        ${newType ? `<span style="color:#d1d5db;"> TYPE </span><span style="color:#f472b6;">${finalType.toUpperCase()}</span>` : ''}
        <br><span style="color:#d1d5db;">${currentDictionary.data.length} records updated${castErrors ? ` (${castErrors} values defaulted to 0)` : ''}</span>
    `;
    previewEl.style.display = 'block';

    saveCurrentDictionaryToStore();
    populateAlterColumnSelects();
    restoreTableStructure();
    updateDictionaryDisplay();

    const msg = `ALTER: Column "${oldName}" → name="${finalName}" type="${finalType}" (${currentDictionary.data.length} records recast${castErrors ? `, ${castErrors} cast errors→0` : ''})`;
    appendAlterLog(msg, 'success');
    _oplog.success(msg);
    _notify.success(`Column "${oldName}" altered successfully.`);
}

// ---- ADD COLUMN ----
function handleAlterAddApply() {
    const nameEl = document.getElementById('alterAddColName');
    const typeEl = document.getElementById('alterAddColType');
    const defaultEl = document.getElementById('alterAddColDefault');
    const previewEl = document.getElementById('alterAddPreview');

    const colName = nameEl.value.trim();
    const colType = typeEl.value;
    const defaultVal = defaultEl.value.trim();

    if (!colName) {
        _notify.danger('Please enter a column name.');
        nameEl.focus();
        return;
    }
    if (currentDictionary.fields.some(f => f.name === colName)) {
        _notify.warning(`Column "${colName}" already exists.`);
        nameEl.focus();
        return;
    }
    if (!defaultVal) {
        _notify.warning('Please enter a default value for existing records.');
        defaultEl.focus();
        return;
    }

    // Validate + cast default
    let castedDefault;
    if (colType === 'int') {
        if (!/^-?\d+$/.test(defaultVal)) {
            _notify.danger('Default value must be a valid integer.');
            defaultEl.focus();
            return;
        }
        castedDefault = parseInt(defaultVal);
    } else if (colType === 'float') {
        if (!/^-?\d*\.?\d+$/.test(defaultVal)) {
            _notify.danger('Default value must be a valid float.');
            defaultEl.focus();
            return;
        }
        castedDefault = parseFloat(defaultVal);
    } else {
        castedDefault = defaultVal;
    }

    // Add field definition
    currentDictionary.fields.push({ name: colName, type: colType, sample: String(castedDefault) });

    // Populate all existing records
    currentDictionary.data.forEach(record => { record[colName] = castedDefault; });
    currentDictionary.originalData.forEach(record => { record[colName] = castedDefault; });

    // Update sort select
    const sortFieldSelect = document.getElementById('sortFieldSelect');
    if (sortFieldSelect) {
        const opt = document.createElement('option');
        opt.value = colName; opt.textContent = colName;
        sortFieldSelect.appendChild(opt);
    }

    previewEl.innerHTML = `
        <span style="color:#4ade80;font-weight:bold;">ADD COLUMN </span>
        <span style="color:#93c5fd;">${colName}</span>
        <span style="color:#d1d5db;"> ${colType.toUpperCase()}</span>
        <span style="color:#d1d5db;"> DEFAULT </span><span style="color:#fbbf24;">${castedDefault}</span>
        <br><span style="color:#d1d5db;">${currentDictionary.data.length} records updated</span>
    `;
    previewEl.style.display = 'block';

    saveCurrentDictionaryToStore();
    populateAlterColumnSelects();
    restoreTableStructure();
    updateDictionaryDisplay();

    // Clear inputs
    nameEl.value = '';
    defaultEl.value = '';

    const msg = `ALTER: ADD COLUMN "${colName}" ${colType} DEFAULT "${castedDefault}" to ${currentDictionary.data.length} records`;
    appendAlterLog(msg, 'success');
    _oplog.success(msg);
    _notify.success(`Column "${colName}" added successfully.`);
}

// ---- DROP COLUMN ----
function handleAlterDropPreview() {
    const selEl = document.getElementById('alterDropColSelect');
    const warnEl = document.getElementById('alterDropWarning');
    const warnTextEl = document.getElementById('alterDropWarningText');
    const applyBtn = document.getElementById('alterDropApplyBtn');

    const colName = selEl.value;
    if (!colName) {
        _notify.danger('Please select a column to drop.');
        return;
    }
    if (currentDictionary.fields.length <= 1) {
        _notify.danger('Cannot drop the only remaining column.');
        return;
    }

    warnTextEl.textContent = `You are about to DROP column "${colName}" from all ${currentDictionary.data.length} records. This cannot be undone!`;
    warnEl.style.display = 'block';
    applyBtn.style.display = 'inline-block';
}

function handleAlterDropApply() {
    const selEl = document.getElementById('alterDropColSelect');
    const warnEl = document.getElementById('alterDropWarning');
    const applyBtn = document.getElementById('alterDropApplyBtn');

    const colName = selEl.value;
    if (!colName) {
        _notify.danger('Please select a column to drop.');
        return;
    }
    if (currentDictionary.fields.length <= 1) {
        _notify.danger('Cannot drop the only remaining column.');
        return;
    }

    // Remove field definition
    const fieldIdx = currentDictionary.fields.findIndex(f => f.name === colName);
    if (fieldIdx === -1) {
        _notify.danger('Field not found.');
        return;
    }
    currentDictionary.fields.splice(fieldIdx, 1);

    // Remove from all records
    currentDictionary.data.forEach(record => delete record[colName]);
    currentDictionary.originalData.forEach(record => delete record[colName]);

    // Update sort select
    const sortFieldSelect = document.getElementById('sortFieldSelect');
    if (sortFieldSelect) {
        sortFieldSelect.innerHTML = '';
        currentDictionary.fields.forEach(f => {
            const opt = document.createElement('option');
            opt.value = f.name; opt.textContent = f.name;
            sortFieldSelect.appendChild(opt);
        });
    }

    warnEl.style.display = 'none';
    applyBtn.style.display = 'none';

    saveCurrentDictionaryToStore();
    populateAlterColumnSelects();
    restoreTableStructure();
    updateDictionaryDisplay();

    const msg = `ALTER: DROP COLUMN "${colName}" from ${currentDictionary.data.length} records`;
    appendAlterLog(msg, 'danger');
    _oplog.warning(msg);
    _notify.success(`Column "${colName}" dropped successfully.`);
}

// ============================================================
// END ALTER DICTIONARY
// ============================================================


async function handlePerformSort() {
    const sortField = sortFieldSelect.value;
    const sortOrder = sortOrderSelect.value;
    
    if (!sortField) {
        _notify.danger('Please select a field to sort by');
        return;
    }
    
    // Show visualization section
    sortVisualizationSection.style.display = 'block';
    sortStepsContainer.innerHTML = '';
    
    // Get the field type for comparison
    const field = currentDictionary.fields.find(f => f.name === sortField);
    const fieldType = field ? field.type : 'string';
    
    // Helper: get typed value
    const getTypedValue = (record) => {
        let v = record[sortField];
        if (fieldType === 'int') return parseInt(v);
        if (fieldType === 'float') return parseFloat(v);
        return String(v);
    };
    
    // --- Already-sorted detection ---
    const data = currentDictionary.data;
    let alreadySorted = true;
    for (let i = 0; i < data.length - 1; i++) {
        const a = getTypedValue(data[i]);
        const b = getTypedValue(data[i + 1]);
        if (sortOrder === 'asc' && a > b) { alreadySorted = false; break; }
        if (sortOrder === 'desc' && a < b) { alreadySorted = false; break; }
    }

    if (alreadySorted) {
        // Show 4 informational steps for already-sorted case
        const orderLabel = sortOrder === 'asc' ? 'ascending' : 'descending';
        const alreadySortedSteps = [
            { stepNum: 1, desc: `Step 1: Reading field "<strong>${sortField}</strong>" for each record to prepare for ${orderLabel} sort.`, type: 'info' },
            { stepNum: 2, desc: `Step 2: Comparing adjacent values — checking if data is already in ${orderLabel} order.`, type: 'compare' },
            { stepNum: 3, desc: `Step 3: No swaps needed! All values in field "<strong>${sortField}</strong>" are already in ${orderLabel} order.`, type: 'sorted' },
            { stepNum: 4, desc: `Step 4: ✅ Data is <strong>already sorted</strong> in <strong>${orderLabel}</strong> order by field "<strong>${sortField}</strong>". No changes made. Table will restore in 15 seconds.`, type: 'complete' }
        ];
        for (const s of alreadySortedSteps) {
            await displayFourStepMessage(s.stepNum, s.desc, s.type, data);
            await new Promise(r => setTimeout(r, 1200));
        }
        _notify.info(`Data is already sorted in ${orderLabel} order by "${sortField}"`);
        // Auto-restore after 15 seconds
        setTimeout(() => {
            updateDictionaryDisplay();
            sortVisualizationSection.style.display = 'none';
            _notify.info('Table restored to original view');
        }, 15000);
        return;
    }
    
    // Create custom comparator
    const customComparator = (a, b) => {
        let aValue = getTypedValue(a);
        let bValue = getTypedValue(b);
        if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
        return 0;
    };
    
    // Start sorting visualization
    await visualizeSortProcess(customComparator, sortField, sortOrder, fieldType);
}

// Helper: display a single step message with table highlight (accumulates steps)
async function displayFourStepMessage(stepNum, htmlDesc, type, tableData) {
    // Do NOT clear — accumulate all steps
    const colors = { info: '#3b82f6', compare: '#f59e0b', sorted: '#10b981', complete: '#8b5cf6' };
    const color = colors[type] || '#3b82f6';
    const stepEl = document.createElement('div');
    stepEl.style.cssText = `padding:12px 16px;border-left:4px solid ${color};background:rgba(255,255,255,0.88);border-radius:6px;color:#1a1a2e;font-size:0.95rem;font-weight:500;animation:fadeInStep 0.4s ease;margin-bottom:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);`;
    stepEl.innerHTML = `<strong style="color:${color}">Step ${stepNum}:</strong> <span style="color:#1a1a2e;">${htmlDesc}</span>`;
    sortStepsContainer.appendChild(stepEl);
    stepEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Highlight table rows for this step
    if (tableData) {
        dictionaryTableBody.innerHTML = '';
        tableData.forEach((record, idx) => {
            const tr = document.createElement('tr');
            tr.style.transition = 'background 0.4s';
            if (type === 'compare') tr.style.background = 'rgba(245,158,11,0.18)';
            if (type === 'sorted' || type === 'complete') tr.style.background = 'rgba(16,185,129,0.18)';
            currentDictionary.fields.forEach(f => {
                const td = document.createElement('td');
                td.textContent = record[f.name];
                tr.appendChild(td);
            });
            const actionsTd = document.createElement('td');
            actionsTd.innerHTML = '-';
            tr.appendChild(actionsTd);
            dictionaryTableBody.appendChild(tr);
        });
    }
}

// ENHANCED: Visualize Sort Process — only 4 key steps shown, with row shuffle animation
async function visualizeSortProcess(comparator, sortField, sortOrder, fieldType) {
    const originalSnapshot = JSON.parse(JSON.stringify(currentDictionary.data));
    const data = [...currentDictionary.data];
    const n = data.length;
    const orderLabel = sortOrder === 'asc' ? 'ascending' : 'descending';

    // ---- STEP 1: Announce ----
    await displayEnhancedSortStep(1, `Initiating sort on field "<strong>${sortField}</strong>" in <strong>${orderLabel}</strong> order using Bubble Sort comparator.`, data, [], false, false);
    await new Promise(r => setTimeout(r, 1400));

    // ---- Run bubble sort, collecting all swaps ----
    const swapLog = []; // {i, j} indices that were swapped
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (comparator(data[j], data[j + 1]) > 0) {
                [data[j], data[j + 1]] = [data[j + 1], data[j]];
                swapLog.push(j); // record swap position
            }
        }
    }

    // ---- STEP 2: Show comparisons happening ----
    await displayEnhancedSortStep(2, `Comparing adjacent records by field "<strong>${sortField}</strong>"… ${swapLog.length} swap(s) required to reach ${orderLabel} order.`, originalSnapshot, [0, 1], false, false);
    await new Promise(r => setTimeout(r, 1400));

    // ---- STEP 3: Animate shuffling rows visually ----
    await displayEnhancedSortStep(3, `Shuffling rows into ${orderLabel} order — watch the table rearrange!`, originalSnapshot, [], true, false);
    // Animate: show intermediate shuffle states
    const mid = JSON.parse(JSON.stringify(originalSnapshot));
    // Apply half the swaps visually
    const halfSwaps = Math.ceil(swapLog.length / 2);
    let midData = [...originalSnapshot];
    for (let s = 0; s < halfSwaps; s++) {
        const j = swapLog[s];
        [midData[j], midData[j + 1]] = [midData[j + 1], midData[j]];
    }
    await animateTableRows(midData, sortField, 'rgba(251,146,60,0.22)');
    await new Promise(r => setTimeout(r, 700));
    await animateTableRows(data, sortField, 'rgba(16,185,129,0.22)');
    await new Promise(r => setTimeout(r, 500));

    // ---- STEP 4: Completion ----
    await displayEnhancedSortStep(4, `✅ Sorting complete! All records are now in <strong>${orderLabel}</strong> order by "<strong>${sortField}</strong>". Table restores in <strong>15 seconds</strong>.`, data, [], false, true);
    await new Promise(r => setTimeout(r, 500));

    // Update the actual data
    currentDictionary.data = data;
    saveCurrentDictionaryToStore();
    updateDictionaryDisplay();

    _notify.success(`Sort complete by "${sortField}" (${orderLabel}). Auto-restoring in 15s.`);
    _oplog.success(`Performed custom comparator sort by "${sortField}" (${sortOrder})`);

    // Auto-restore after 15 seconds
    setTimeout(() => {
        currentDictionary.data = JSON.parse(JSON.stringify(originalSnapshot));
        saveCurrentDictionaryToStore();
        updateDictionaryDisplay();
        sortVisualizationSection.style.display = 'none';
        _notify.info('Table restored to original order automatically');
        _oplog.info('Auto-restored dictionary to original order after 15s');
    }, 15000);
}

// Helper: animate table rows sliding into place
async function animateTableRows(tableData, sortField, bgColor) {
    dictionaryTableBody.innerHTML = '';
    tableData.forEach((record, idx) => {
        const tr = document.createElement('tr');
        tr.style.cssText = `background:${bgColor};transition:all 0.4s ease;transform:translateX(0);`;
        currentDictionary.fields.forEach(f => {
            const td = document.createElement('td');
            td.textContent = record[f.name];
            tr.appendChild(td);
        });
        const actionsTd = document.createElement('td');
        actionsTd.innerHTML = '-';
        tr.appendChild(actionsTd);
        dictionaryTableBody.appendChild(tr);
    });
    await new Promise(r => setTimeout(r, 350));
}

// ENHANCED: Display Sort Step — only 4 clean steps (accumulates all steps)
async function displayEnhancedSortStep(stepNum, htmlDesc, tableData, highlighted, shuffling, completed) {
    // Do NOT clear — append each step so all are visible together
    const colors = ['', '#3b82f6', '#f59e0b', '#f97316', '#10b981'];
    const color = colors[stepNum] || '#8b5cf6';
    const stepEl = document.createElement('div');
    stepEl.style.cssText = `padding:12px 16px;border-left:4px solid ${color};background:rgba(255,255,255,0.88);border-radius:6px;color:#1a1a2e;font-size:0.95rem;font-weight:500;animation:fadeInStep 0.4s ease;margin-bottom:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);`;
    stepEl.innerHTML = `<strong style="color:${color}">Step ${stepNum}:</strong> <span style="color:#1a1a2e;">${htmlDesc}</span>`;

    // Add style if not present
    if (!document.getElementById('sortStepFadeStyle')) {
        const style = document.createElement('style');
        style.id = 'sortStepFadeStyle';
        style.textContent = `@keyframes fadeInStep{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}} @keyframes rowSlide{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:translateX(0)}}`;
        document.head.appendChild(style);
    }

    sortStepsContainer.appendChild(stepEl);
    stepEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Render table
    dictionaryTableBody.innerHTML = '';
    tableData.forEach((record, idx) => {
        const tr = document.createElement('tr');
        tr.style.cssText = 'animation:rowSlide 0.35s ease both;';
        tr.style.animationDelay = `${idx * 60}ms`;

        let bg = 'transparent';
        if (highlighted.includes(idx)) bg = 'rgba(245,158,11,0.25)';
        if (completed) bg = 'rgba(16,185,129,0.18)';
        if (shuffling) bg = 'rgba(249,115,22,0.18)';
        tr.style.background = bg;

        currentDictionary.fields.forEach(f => {
            const td = document.createElement('td');
            td.textContent = record[f.name];
            tr.appendChild(td);
        });
        const actionsTd = document.createElement('td');
        actionsTd.innerHTML = '-';
        tr.appendChild(actionsTd);
        dictionaryTableBody.appendChild(tr);
    });
}

// LEGACY: Display Sort Step (kept for backward compat)
async function displaySortStep(step, stepIndex) {
    await displayEnhancedSortStep(
        Math.min(step.step + 1, 4),
        step.description,
        step.data,
        step.highlighted || [],
        !!step.swapped,
        !!step.completed
    );
}

// NEW: Reset After Sort Handler
function handleResetAfterSort() {
    // Restore original data
    currentDictionary.data = JSON.parse(JSON.stringify(currentDictionary.originalData));
    saveCurrentDictionaryToStore();
    updateDictionaryDisplay();
    
    // Hide visualization section
    sortVisualizationSection.style.display = 'none';
    
    _notify.info('Data restored to original order');
    _oplog.info('Reset dictionary data to original order');
}

// NEW: Cancel Custom Sort Handler
function handleCancelCustomSort() {
    // Save current state before cancelling
    saveCurrentDictionaryToStore();

    isCustomSortRunning = false;
    
    // Move customComparatorContainer back out of arrayContainer (back to body, hidden)
    customComparatorContainer.style.display = 'none';
    document.body.appendChild(customComparatorContainer);
    
    // Restore the array visualization
    const mainContainer = document.getElementById('arrayContainer');
    mainContainer.innerHTML = '';
    _render.refresh();
    updateStats();
    
    // Reset inputs (but keep allDictionaries intact!)
    dictionaryName.value = '';
    fieldCount.value = '';
    fieldDefinitions.innerHTML = '';
    dataEntryForm.innerHTML = '';
    
    // Reset currentDictionary working copy only
    currentDictionary = {
        name: '',
        fields: [],
        data: [],
        originalData: []
    };
    
    _notify.warning('Custom comparator sort cancelled');
    _oplog.warning('Cancelled custom comparator sort operation');
}

// ENHANCED: Improved showNotification function
function showNotification(message, type) {
    // Remove any existing notifications first
    const existingNotifications = document.querySelectorAll('.custom-notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `custom-notification alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
    `;
    notification.innerHTML = `
        <strong>${type.toUpperCase()}:</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 4000);
    
    console.log(`${type.toUpperCase()}: ${message}`);
}

function logOperation(message, level) {
    // Your logging implementation
    console.log(`${level}: ${message}`);
}
// NEW: Quick Sort Handler
