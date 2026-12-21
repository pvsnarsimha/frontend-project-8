// ============================================================
// MODULE: ELEMENT READ OPS
// handleCheckElement, handleFindMinElement, handleFindMaxElement, highlight helpers
// Lines in JS block: 5558–6243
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


function handleCheckElement() {
    const element = checkElement.value.trim();
    if (element === '') {
        _notify.warning('Please enter an element to check');
        checkElement.focus();
        return;
    }
    
    if (!myArray || myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Convert search element to number if array contains numbers
    let searchValue = element;
    if (myArray.every(item => typeof item === 'number' || !isNaN(item))) {
        searchValue = !isNaN(element) ? Number(element) : element;
    }
    
    // Check if element exists
    let exists = false;
    let foundIndex = -1;
    
    for (let i = 0; i < myArray.length; i++) {
        // Use loose equality to handle number-string comparisons
        if (myArray[i] == searchValue) {
            exists = true;
            foundIndex = i;
            break;
        }
    }
    
    if (exists) {
        // Element exists - highlight it
        highlightElementExistence(foundIndex, element, true);
    } else {
        // Element doesn't exist
        searchResults.innerHTML = `
            <p class="mb-1 text-danger"><strong>Element Not Found</strong></p>
            <p class="mb-1">Element: "${element}"</p>
            <p class="mb-0 text-danger">"${element}" does not exist in the array</p>
        `;
        
        // Blink all elements in red for "not found"
        blinkAllElements('error', 5000);
        
        _oplog.danger(`Checked existence of "${element}" - not found`);
        
        // Show dark red notification for element not found
        _notify.danger(`"${element}" does not exist in the array`);
    }
    
    checkElement.value = '';
}

// NEW: Find Minimum Element Handler
function handleFindMinElement() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Find minimum element
    let minIndex = 0;
    let minValue = myArray[0];
    
    // Try numeric comparison first, then fall back to string comparison
    let isNumeric = !isNaN(parseFloat(myArray[0]));
    
    for (let i = 1; i < myArray.length; i++) {
        const currentValue = myArray[i];
        
        if (isNumeric) {
            // Numeric comparison
            if (parseFloat(currentValue) < parseFloat(minValue)) {
                minValue = currentValue;
                minIndex = i;
            }
        } else {
            // String comparison
            if (currentValue < minValue) {
                minValue = currentValue;
                minIndex = i;
            }
        }
    }
    
    // Highlight the minimum element
    highlightMinMaxElement(minIndex, minValue, 'min');
}

// NEW: Find Maximum Element Handler
function handleFindMaxElement() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Find maximum element
    let maxIndex = 0;
    let maxValue = myArray[0];
    
    // Try numeric comparison first, then fall back to string comparison
    let isNumeric = !isNaN(parseFloat(myArray[0]));
    
    for (let i = 1; i < myArray.length; i++) {
        const currentValue = myArray[i];
        
        if (isNumeric) {
            // Numeric comparison
            if (parseFloat(currentValue) > parseFloat(maxValue)) {
                maxValue = currentValue;
                maxIndex = i;
            }
        } else {
            // String comparison
            if (currentValue > maxValue) {
                maxValue = currentValue;
                maxIndex = i;
            }
        }
    }
    
    // Highlight the maximum element
    highlightMinMaxElement(maxIndex, maxValue, 'max');
}
// NEW: Highlight Element Existence
function highlightElementExistence(index, element, exists) {
    const elements = document.querySelectorAll('.array-element');
    
    if (exists) {
        // Reset all elements first
        elements.forEach(el => {
            const valueDiv = el.querySelector('.element-value');
            valueDiv.classList.remove('element-exists', 'search-highlight');
        });
        
        // Highlight the found element
        const targetElement = elements[index];
        const valueDiv = targetElement.querySelector('.element-value');
        
        valueDiv.classList.add('element-exists', 'search-highlight');
        
        // Display results with green success message
        searchResults.innerHTML = `
            <p class="mb-1 text-success"><strong>Element Found!</strong></p>
            <p class="mb-1">Element: "${element}"</p>
            <p class="mb-1">Index: [${index}]</p>
            <p class="mb-0 text-success">"${element}" exists in the array</p>
        `;
        
        // Blink found element in green for 5 seconds
        blinkFoundElement(index, 5000);
        
        // Show green success notification
        _notify.success(`"${element}" exists in the array at index ${index}`);
        
        _oplog.success(`Checked existence of "${element}" - found at index ${index}`);
        
        // Auto-reset highlight after 5 seconds
        setTimeout(() => {
            valueDiv.classList.remove('element-exists', 'search-highlight');
        }, 5000);
    }
}

// Function to blink found element in green
function blinkFoundElement(index, duration) {
    const elements = document.querySelectorAll('.array-element');
    const foundElement = elements[index];
    const valueDiv = foundElement.querySelector('.element-value');
    
    let blinkCount = 0;
    const maxBlinks = 10; // Blink 10 times over 5 seconds (500ms each)
    
    const blinkInterval = setInterval(() => {
        if (blinkCount % 2 === 0) {
            valueDiv.style.backgroundColor = '#28a745'; // Green
            valueDiv.style.color = 'white';
            valueDiv.style.transform = 'scale(1.2)';
            valueDiv.style.boxShadow = '0 0 15px #28a745';
        } else {
            valueDiv.style.backgroundColor = '';
            valueDiv.style.color = '';
            valueDiv.style.transform = '';
            valueDiv.style.boxShadow = '';
        }
        
        blinkCount++;
        if (blinkCount >= maxBlinks) {
            clearInterval(blinkInterval);
            // Reset to normal after blinking
            setTimeout(() => {
                valueDiv.style.backgroundColor = '';
                valueDiv.style.color = '';
                valueDiv.style.transform = '';
                valueDiv.style.boxShadow = '';
            }, 100);
        }
    }, duration / maxBlinks);
}

// Function to blink all elements in red for "not found"
function blinkAllElements(type, duration) {
    const elements = document.querySelectorAll('.array-element');
    let blinkCount = 0;
    const maxBlinks = 10;
    
    const blinkInterval = setInterval(() => {
        elements.forEach((element) => {
            const valueDiv = element.querySelector('.element-value');
            if (blinkCount % 2 === 0) {
                valueDiv.style.backgroundColor = '#8B0000'; // Dark Red
                valueDiv.style.color = 'white';
                valueDiv.style.transform = 'scale(1.1)';
                valueDiv.style.boxShadow = '0 0 10px #8B0000';
            } else {
                valueDiv.style.backgroundColor = '';
                valueDiv.style.color = '';
                valueDiv.style.transform = '';
                valueDiv.style.boxShadow = '';
            }
        });
        
        blinkCount++;
        if (blinkCount >= maxBlinks) {
            clearInterval(blinkInterval);
            // Reset to original styles
            setTimeout(() => {
                elements.forEach((element) => {
                    const valueDiv = element.querySelector('.element-value');
                    valueDiv.style.backgroundColor = '';
                    valueDiv.style.color = '';
                    valueDiv.style.transform = '';
                    valueDiv.style.boxShadow = '';
                });
            }, 100);
        }
    }, duration / maxBlinks);
}

// Update showNotification function to support dark-red color
function showNotification(message, type = 'info') {
    // Remove any existing notifications
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Map type to Bootstrap alert classes and custom colors
    let alertClass = 'alert-info';
    let icon = 'ℹ';
    
    switch (type) {
        case 'success':
            alertClass = 'alert-success';
            icon = '✓';
            break;
        case 'error':
        case 'dark-red':
            alertClass = 'alert-danger'; // Using danger for dark red
            icon = '✗';
            break;
        case 'warning':
            alertClass = 'alert-warning';
            icon = '⚠';
            break;
        case 'info':
        default:
            alertClass = 'alert-info';
            icon = 'ℹ';
            break;
    }
    
    const notification = document.createElement('div');
    notification.className = `custom-notification alert ${alertClass} fade show`;
    
    // Add custom dark red background if type is dark-red
    if (type === 'dark-red') {
        notification.style.backgroundColor = '#8B0000';
        notification.style.borderColor = '#660000';
        notification.style.color = 'white';
    }
    
    notification.innerHTML = `
        <strong>${icon}</strong> ${message}
    `;
    
    // Add styles for positioning
    notification.style.cssText += `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
        min-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Improved sample data initialization
// [init block removed — handled by 39_init_and_listeners.js]
function highlightMinMaxElement(index, value, type) {
    const elements = document.querySelectorAll('.array-element');
    
    // Reset all elements first
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('min-element', 'max-element', 'search-highlight');
    });
    
    // Highlight the min/max element
    const targetElement = elements[index];
    const valueDiv = targetElement.querySelector('.element-value');
    
    if (type === 'min') {
        valueDiv.classList.add('min-element', 'search-highlight');
        
        // Display results
        searchResults.innerHTML = `
            <p class="mb-1"><strong>Minimum Element Found!</strong></p>
            <p class="mb-1">Minimum Value: "${value}"</p>
            <p class="mb-1">Index: [${index}]</p>
            <p class="mb-0">Type: ${!isNaN(parseFloat(value)) ? 'Numeric' : 'String'} comparison</p>
        `;
        
        _oplog.info(`Found minimum element "${value}" at index ${index}`);
    } else {
        valueDiv.classList.add('max-element', 'search-highlight');
        
        // Display results
        searchResults.innerHTML = `
            <p class="mb-1"><strong>Maximum Element Found!</strong></p>
            <p class="mb-1">Maximum Value: "${value}"</p>
            <p class="mb-1">Index: [${index}]</p>
            <p class="mb-0">Type: ${!isNaN(parseFloat(value)) ? 'Numeric' : 'String'} comparison</p>
        `;
        
        _oplog.info(`Found maximum element "${value}" at index ${index}`);
    }
    
    // Auto-reset highlight after 4 seconds
    setTimeout(() => {
        valueDiv.classList.remove('min-element', 'max-element', 'search-highlight');
    }, 4000);
}

// Update the existing handleResetArray function
function handleResetArray() {
    if ((!isSubarray && !isCurrentlySorted) || (originalArray.length === 0 && sortedArrayBackup.length === 0)) {
        _notify.info('No original array to reset to');
        return;
    }
    
    // Reset from subarray OR from sorted state (binary search)
    if (isSubarray && originalArray.length > 0) {
        myArray = [...originalArray];
        isSubarray = false;
        originalArray = [];
    } else if (isCurrentlySorted && sortedArrayBackup.length > 0) {
        myArray = [...sortedArrayBackup];
        isCurrentlySorted = false;
        sortedArrayBackup = [];
    }
    
    _render.refresh();
    updateStats();
    
    // Highlight all elements
    setTimeout(() => {
        myArray.forEach((_, index) => {
            highlightElement(index, 'create');
        });
    }, 100);
    
    _oplog.info('Reset to original array');
}  
// NEW: Find Minimum Element Handler
function handleFindMinElement() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Auto-scroll to array container first
    scrollToArrayContainer();
    
    // Find minimum element
    let minIndex = 0;
    let minValue = myArray[0];
    
    // Try numeric comparison first, then fall back to string comparison
    let isNumeric = !isNaN(parseFloat(myArray[0]));
    
    for (let i = 1; i < myArray.length; i++) {
        const currentValue = myArray[i];
        
        if (isNumeric) {
            // Numeric comparison
            if (parseFloat(currentValue) < parseFloat(minValue)) {
                minValue = currentValue;
                minIndex = i;
            }
        } else {
            // String comparison
            if (currentValue < minValue) {
                minValue = currentValue;
                minIndex = i;
            }
        }
    }
    
    // Highlight the minimum element
    highlightMinMaxElement(minIndex, minValue, 'min');
}

// NEW: Find Maximum Element Handler
function handleFindMaxElement() {
    if (myArray.length === 0) {
        _notify.warning('Array is empty. Please add elements first.');
        return;
    }
    
    // Auto-scroll to array container first
    scrollToArrayContainer();
    
    // Find maximum element
    let maxIndex = 0;
    let maxValue = myArray[0];
    
    // Try numeric comparison first, then fall back to string comparison
    let isNumeric = !isNaN(parseFloat(myArray[0]));
    
    for (let i = 1; i < myArray.length; i++) {
        const currentValue = myArray[i];
        
        if (isNumeric) {
            // Numeric comparison
            if (parseFloat(currentValue) > parseFloat(maxValue)) {
                maxValue = currentValue;
                maxIndex = i;
            }
        } else {
            // String comparison
            if (currentValue > maxValue) {
                maxValue = currentValue;
                maxIndex = i;
            }
        }
    }
    
    // Highlight the maximum element
    highlightMinMaxElement(maxIndex, maxValue, 'max');
}

// NEW: Scroll to array container
function scrollToArrayContainer() {
    const arrayContainer = document.getElementById('arrayContainer');
    if (arrayContainer) {
        // Scroll to array container with smooth animation
        arrayContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        
        // Add highlight effect to container
        arrayContainer.style.transition = 'all 0.3s';
        arrayContainer.style.boxShadow = '0 0 0 3px rgba(33, 150, 243, 0.5)';
        arrayContainer.style.borderRadius = '8px';
        
        // Remove highlight after 1.5 seconds
        setTimeout(() => {
            arrayContainer.style.boxShadow = '';
        }, 1500);
    }
}

// NEW: Create pointer indicator (UPDATED for green color)
function createPointerIndicator(index, label) {
    // Remove any existing pointer
    const existingPointer = document.querySelector('.element-pointer');
    if (existingPointer) {
        existingPointer.remove();
    }
    
    const elements = document.querySelectorAll('.array-element');
    if (elements.length === 0 || index >= elements.length) return;
    
    const targetElement = elements[index];
    const elementRect = targetElement.getBoundingClientRect();
    
    // Create pointer element
    const pointer = document.createElement('div');
    pointer.className = 'element-pointer';
    pointer.innerHTML = `
        <div class="pointer-line"></div>
        <div class="pointer-label">${label}</div>
    `;
    
    // Style the pointer
    pointer.style.cssText = `
        position: absolute;
        left: ${elementRect.left + elementRect.width / 2}px;
        top: ${elementRect.bottom + 10}px;
        transform: translateX(-50%);
        z-index: 1000;
        display: flex;
        flex-direction: column;
        align-items: center;
        pointer-events: none;
    `;
    
    // Style the pointer line (GREEN for both min and max)
    const line = pointer.querySelector('.pointer-line');
    line.style.cssText = `
        width: 2px;
        height: 20px;
        background-color: #28a745; /* Green color */
        margin-bottom: 5px;
    `;
    
    // Style the pointer label (GREEN for both min and max)
    const labelElement = pointer.querySelector('.pointer-label');
    labelElement.style.cssText = `
        background-color: #28a745; /* Green color */
        color: white;
        padding: 4px 12px; /* Slightly larger padding */
        border-radius: 4px;
        font-size: 13px;
        font-weight: bold;
        white-space: nowrap;
        box-shadow: 0 2px 5px rgba(40, 167, 69, 0.3);
    `;
    
    document.body.appendChild(pointer);
    
    // Auto-remove pointer after 4 seconds
    setTimeout(() => {
        if (pointer.parentNode) {
            pointer.remove();
        }
    }, 4000);
}

// NEW: Highlight Minimum/Maximum Element with pointer (UPDATED for green color)
function highlightMinMaxElement(index, value, type) {
    const elements = document.querySelectorAll('.array-element');
    
    // Reset all elements first
    elements.forEach(el => {
        const valueDiv = el.querySelector('.element-value');
        valueDiv.classList.remove('min-element', 'max-element', 'search-highlight');
    });
    
    // Highlight the min/max element
    const targetElement = elements[index];
    const valueDiv = targetElement.querySelector('.element-value');
    
    // Use the same green highlight class for both min and max
    valueDiv.classList.add('highlight-green', 'search-highlight');
    
    // Create pointer indicator with appropriate label
    const label = type === 'min' ? 'MIN ELEMENT' : 'MAX ELEMENT';
    createPointerIndicator(index, label);
    
    // Display results with appropriate message
    if (type === 'min') {
        searchResults.innerHTML = `
            <p class="mb-1"><strong>Minimum Element Found!</strong></p>
            <p class="mb-1">Minimum Value: <span class="text-success">"${value}"</span></p>
            <p class="mb-1">Index: [${index}]</p>
            <p class="mb-0 text-success">Type: ${!isNaN(parseFloat(value)) ? 'Numeric' : 'String'} comparison</p>
        `;
        _oplog.success(`Found minimum element "${value}" at index ${index}`);
    } else {
        searchResults.innerHTML = `
            <p class="mb-1"><strong>Maximum Element Found!</strong></p>
            <p class="mb-1">Maximum Value: <span class="text-success">"${value}"</span></p>
            <p class="mb-1">Index: [${index}]</p>
            <p class="mb-0 text-success">Type: ${!isNaN(parseFloat(value)) ? 'Numeric' : 'String'} comparison</p>
        `;
        _oplog.success(`Found maximum element "${value}" at index ${index}`);
    }
    
    // Scroll back to buttons after 3 seconds
    setTimeout(() => {
        scrollToMinMaxButtons(type);
    }, 3000);
    
    // Auto-reset highlight after 4 seconds
    setTimeout(() => {
        valueDiv.classList.remove('highlight-green', 'search-highlight');
        const pointer = document.querySelector('.element-pointer');
        if (pointer) {
            pointer.remove();
        }
    }, 4000);
}

// NEW: Scroll back to min/max buttons (UPDATED)
function scrollToMinMaxButtons(type) {
    const findMinBtn = document.getElementById('findMinElementBtn');
    if (findMinBtn) {
        findMinBtn.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        
        // Highlight the button that was clicked in green
        const buttonToHighlight = type === 'min' ? 
            document.getElementById('findMinElementBtn') : 
            document.getElementById('findMaxElementBtn');
            
        if (buttonToHighlight) {
            const originalClasses = buttonToHighlight.className;
            
            // Add green highlight effect
            buttonToHighlight.classList.add('btn-success');
            buttonToHighlight.style.boxShadow = '0 0 20px #28a745';
            buttonToHighlight.style.transform = 'scale(1.05)';
            buttonToHighlight.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                buttonToHighlight.classList.remove('btn-success');
                buttonToHighlight.style.boxShadow = '';
                buttonToHighlight.style.transform = '';
            }, 1000);
        }
    }
}

// Add CSS styles for min/max elements (UPDATED for green color)
const style = document.createElement('style');
style.textContent = `
    .highlight-green {
        background-color: #28a745 !important;
        color: white !important;
        transform: scale(1.2);
        box-shadow: 0 0 25px #28a745;
        transition: all 0.3s ease;
        border: 2px solid white !important;
    }
    
    .element-pointer {
        animation: fadeIn 0.3s ease;
    }
    
    .pointer-label {
        animation: pulse 1.5s infinite;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Add event listeners to min/max buttons
document.getElementById('findMinElementBtn').addEventListener('click', handleFindMinElement);
document.getElementById('findMaxElementBtn').addEventListener('click', handleFindMaxElement);
// NEW: Shift Left Handler
