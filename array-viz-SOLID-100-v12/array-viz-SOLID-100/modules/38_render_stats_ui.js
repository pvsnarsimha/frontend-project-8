// ============================================================
// MODULE: RENDER / STATS / UI HELPERS
// renderArray, updateStats, calculateMode, getIconForType, setLevel, toggleTutorialMode, switchTutorialGroup, renderExerciseCard, toggleExercise, showHint, goToTab, markDone
// Lines in JS block: 90740–91397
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


function renderArray() {
    if (myArray.length === 0) {
        arrayContainer.innerHTML = `
            <div class="array-empty-state">
                <i class="fas fa-layer-group"></i>
                <h4>Array is Empty</h4>
                <p>Add some elements to get started!</p>
            </div>
        `;
        return;
    }
    
    arrayContainer.innerHTML = '';
    
    // Add transformation label if applicable
    if (currentTransformationType) {
        const label = document.createElement('div');
        label.className = 'w-100 text-center mb-3';
        label.innerHTML = `
            <span class="badge bg-success">
                <i class="fas fa-calculator me-1"></i>
                ${currentTransformationType === 'cumulative' ? 'Cumulative Sum Array' : 'Prefix Sum Array'}
            </span>
        `;
        arrayContainer.appendChild(label);
    }
    
    myArray.forEach((value, index) => {
        const element = document.createElement('div');
        element.className = 'array-element slide-in';
        element.style.animationDelay = `${index * 0.1}s`;
        
        const valueDiv = document.createElement('div');
        valueDiv.className = 'element-value';
        valueDiv.textContent = value;
        
        const indexDiv = document.createElement('div');
        indexDiv.className = 'element-index';
        indexDiv.textContent = `[${index}]`;
        
        element.appendChild(valueDiv);
        element.appendChild(indexDiv);
        
        arrayContainer.appendChild(element);
    });
    
    // Update memory address display
    updateMemoryAddress();

}
        
        // Highlight an element with animation
        function highlightElement(index, operation, callback = null) {
            const elements = document.querySelectorAll('.array-element');
            if (index < 0 || index >= elements.length) return;
            
            const valueDiv = elements[index].querySelector('.element-value');
            valueDiv.classList.add(operation);
            
            // Different animations for different operations
            switch(operation) {
                case 'create':
                    valueDiv.classList.add('bounce', 'color-change');
                    break;
                case 'read':
                    valueDiv.classList.add('pulse');
                    break;
                case 'update':
                    valueDiv.classList.add('flip');
                    break;
                case 'delete':
                    valueDiv.classList.add('shake');
                    break;
                case 'search':
                    valueDiv.classList.add('pulse', 'color-change');
                    break;
            }
            
            // Reset classes after animation
            setTimeout(() => {
                valueDiv.classList.remove(operation, 'bounce', 'pulse', 'flip', 'shake', 'color-change');
                if (callback) callback();
            }, 1000);
        }
        
        // Update statistics
        // Update statistics
function updateStats() {
    arrayLength.textContent = myArray.length;
    firstElement.textContent = myArray.length > 0 ? myArray[0] : '-';
    lastElement.textContent = myArray.length > 0 ? myArray[myArray.length - 1] : '-';
    sumElements.textContent = calculateSum();
    productElements.textContent = calculateProduct();
    totalOperations.textContent = ++operationCount;
    // Calculate mode
    calculateMode();
}
// NEW: Calculate Mode Function
function calculateMode() {
    if (myArray.length === 0) {
        modeElements.textContent = '-';
        return;
    }
    
    // Count frequency of each element
    const frequencyMap = {};
    let maxFrequency = 0;
    let modes = [];
    
    // Count occurrences
    myArray.forEach(item => {
        frequencyMap[item] = (frequencyMap[item] || 0) + 1;
        if (frequencyMap[item] > maxFrequency) {
            maxFrequency = frequencyMap[item];
        }
    });
    
    // Find all elements with max frequency
    for (const [key, value] of Object.entries(frequencyMap)) {
        if (value === maxFrequency) {
            modes.push(key);
        }
    }
    
    // Display mode(s)
    if (modes.length === 1) {
        modeElements.textContent = `${modes[0]} (${maxFrequency} times)`;
    } else if (modes.length > 1) {
        modeElements.textContent = `${modes.slice(0, 3).join(', ')}${modes.length > 3 ? '...' : ''} (${maxFrequency} times each)`;
    } else {
        modeElements.textContent = 'No mode';
    }
    
    // Optional: Add special styling for multiple modes
    if (modes.length > 1) {
        modeElements.style.color = 'var(--warning-color)';
        modeElements.title = `Multiple modes: ${modes.join(', ')}`;
    } else {
        modeElements.style.color = '';
        modeElements.title = '';
    }
}
        
        // Log operations
        function logOperation(message, type) {
            const logEntry = document.createElement('div');
            logEntry.className = `log-entry log-${type}`;
            logEntry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
            
            operationLog.prepend(logEntry);
            
            // Limit log entries to 10
            if (operationLog.children.length > 10) {
                operationLog.removeChild(operationLog.lastChild);
            }
        }
        
        // Show notification
        function showNotification(message, type) {
            // Create notification element
            const notification = document.createElement('div');
            notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
            notification.style.top = '20px';
            notification.style.right = '20px';
            notification.style.zIndex = '1050';
            notification.style.minWidth = '300px';
            notification.innerHTML = `
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            `;
            
            document.body.appendChild(notification);
            
            // Auto remove after 3 seconds
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 3000);
        }
      // Helper function for icons (add if not exists)
function getIconForType(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'warning': return 'exclamation-triangle';
        case 'danger': return 'times-circle';
        case 'info': 
        default: return 'info-circle';
    }
}
// Browser History Visualization Class
class BrowserHistoryVisualization {
    constructor(homepage) {
        this.history = [homepage];
        this.curr = 0;
        this.end = 0;
        this.operations = [];
        this.addOperation(`Initialized browser history with homepage: "${homepage}"`);
    }
    
    visit(url) {
        // Clear forward history when visiting new page
        this.curr += 1;
        if (this.curr < this.history.length) {
            this.history[this.curr] = url;
            this.addOperation(`Visited "${url}" - Overwrote forward history at position ${this.curr}`);
        } else {
            this.history.push(url);
            this.addOperation(`Visited "${url}" - Added to history at position ${this.curr}`);
        }
        this.end = this.curr;
        this.addOperation(`Updated end pointer to ${this.end}`);
    }
    
    back(steps) {
        const newPos = Math.max(0, this.curr - steps);
        this.addOperation(`Back ${steps} steps: Moving from position ${this.curr} to ${newPos}`);
        this.curr = newPos;
        return this.history[this.curr];
    }
    
    forward(steps) {
        const newPos = Math.min(this.end, this.curr + steps);
        this.addOperation(`Forward ${steps} steps: Moving from position ${this.curr} to ${newPos}`);
        this.curr = newPos;
        return this.history[this.curr];
    }
    
    addOperation(description) {
        this.operations.push(description);
    }
    
    getCurrentState() {
        return {
            history: [...this.history],
            current: this.curr,
            end: this.end,
            currentPage: this.history[this.curr],
            operations: [...this.operations]
        };
    }
}  
// NEW: Ordered Stream Class Implementation
class OrderedStream {
    constructor(n) {
        this.data = Array(n + 1).fill(null); // 1-based indexing
        this.ptr = 1; // next expected index
        this.size = n;
        this.chunks = [];
    }

    insert(idKey, value) {
        if (idKey < 1 || idKey > this.size) {
            throw new Error(`Index ${idKey} is out of bounds. Must be between 1 and ${this.size}`);
        }
        
        this.data[idKey] = value;
        const result = [];

        // If current idKey is what we're waiting for, return all consecutive chunks
        if (idKey === this.ptr) {
            while (this.ptr < this.data.length && this.data[this.ptr] !== null) {
                result.push(this.data[this.ptr]);
                this.ptr++;
            }
            if (result.length > 0) {
                this.chunks.push([...result]);
            }
        }
        
        return result;
    }

    getCurrentState() {
        return {
            data: this.data.slice(1), // Convert to 0-based for display
            pointer: this.ptr,
            chunks: this.chunks,
            fullStream: this.getFullStream()
        };
    }

    getFullStream() {
        const result = [];
        for (let i = 1; i <= this.size; i++) {
            if (this.data[i] !== null) {
                result.push(this.data[i]);
            }
        }
        return result;
    }
}
    // In the sample data initialization, update:
setTimeout(() => {
    myArray = [1,2,3,4];
    originalArray = []; // Reset original array
    isSubarray = false; // Reset subarray flag
    _render.refresh();
    updateStats();
    _oplog.info('Array initialized with sample data');
}, 1000);

// ── Level Selector Logic ──────────────────────────────────────────
function setLevel(level) {
    // Update level buttons appearance
    document.querySelectorAll('.level-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.level-btn.${level}`).classList.add('active');

    // Show/hide nav items based on level
    const allNavItems = document.querySelectorAll('#operationTabs .nav-item');
    allNavItems.forEach(item => {
        const itemLevel = item.getAttribute('data-level');
        if (itemLevel === level) {
            item.classList.remove('level-hidden');
        } else {
            item.classList.add('level-hidden');
        }
    });

    // Activate the first visible tab in the selected level
    const firstVisible = document.querySelector(`#operationTabs .nav-item[data-level="${level}"]:not(.priority-divider) .nav-link`);
    if (firstVisible) {
        // Deactivate all nav-links and tab-panes
        document.querySelectorAll('#operationTabs .nav-link').forEach(l => {
            l.classList.remove('active');
            l.setAttribute('aria-selected', 'false');
        });
        document.querySelectorAll('#operationTabsContent .tab-pane').forEach(p => {
            p.classList.remove('show', 'active');
        });

        // Activate the first tab of the new level
        firstVisible.classList.add('active');
        firstVisible.setAttribute('aria-selected', 'true');
        const target = firstVisible.getAttribute('data-bs-target');
        const pane = document.querySelector(target);
        if (pane) {
            pane.classList.add('show', 'active');
        }
    }
}

// ── Tutorial Mode Logic ──────────────────────────────────────────
const TUTORIAL_DATA = {
    high: {
        label: '🔴 HIGH PRIORITY',
        color: '#DC143C',
        desc: 'Core array fundamentals — asked in 90%+ of coding interviews',
        exercises: [
            {
                title: 'Create & Initialize an Array',
                tag: 'array', tagClass: 'tag-array',
                desc: 'Learn how to create arrays of different sizes and initialize them with values. This is the foundation of all array operations.',
                example: 'Input:  size=5, value=0\nOutput: [0, 0, 0, 0, 0]\n\nInput:  [10, 20, 30, 40, 50]\nOutput: Array created with 5 elements',
                hint: '💡 Use the "Create" tab → Enter size and values → Click "Create Array". Try both manual and random creation!',
                tab: '#create-tab'
            },
            {
                title: 'Read / Access Elements by Index',
                tag: 'array', tagClass: 'tag-array',
                desc: 'Access any element in O(1) time using its index. Understand 0-based indexing — the most common source of off-by-one bugs in interviews.',
                example: 'Array: [10, 25, 38, 47, 55]\nAccess index 2 → 38\nAccess index 0 → 10 (first)\nAccess index 4 → 55 (last)',
                hint: '💡 Go to "Read" tab → Enter index 0,1,2... Try accessing the first, middle, and last element.',
                tab: '#read-tab'
            },
            {
                title: 'Update Element at Index',
                tag: 'array', tagClass: 'tag-array',
                desc: 'Modify a specific element by index in O(1) time. Critical for in-place algorithms like Two Pointer and Sliding Window.',
                example: 'Array: [5, 10, 15, 20, 25]\nUpdate index 2 → value 99\nResult: [5, 10, 99, 20, 25]',
                hint: '💡 Go to "Update" tab → Select index, enter new value → Observe the animation showing which element changed.',
                tab: '#update-tab'
            },
            {
                title: 'Delete Element (Shift & Pop)',
                tag: 'array', tagClass: 'tag-array',
                desc: 'Understand delete by index (O(n) due to shifting) vs delete last element (O(1)). Interviewers love asking why deletion is costly.',
                example: 'Array: [1, 2, 3, 4, 5]\nDelete index 1 → shift left\nResult: [1, 3, 4, 5]\n\nDelete last → O(1) — no shifting needed!',
                hint: '💡 Go to "Delete" tab → Try deleting from different positions. Watch the shift animation carefully!',
                tab: '#delete-tab'
            },
            {
                title: 'Linear Search (Find Element)',
                tag: 'search', tagClass: 'tag-search',
                desc: 'Search element by value scanning left to right — O(n). Every interviewer expects you to know when to use linear vs binary search.',
                example: 'Array: [14, 7, 3, 21, 9]\nSearch: 21\nStep 1: 14≠21, Step 2: 7≠21,\nStep 3: 3≠21, Step 4: 21=21 ✓ Found at index 3',
                hint: '💡 Go to "Search" tab → Try "Linear Search" → Enter a value. Watch each element get highlighted one by one!',
                tab: '#search-tab'
            },
            {
                title: 'Binary Search (Sorted Array)',
                tag: 'search', tagClass: 'tag-search',
                desc: 'Search in sorted array in O(log n) — 2x faster than linear with every step. This is THE classic interview algorithm.',
                example: 'Sorted: [3, 7, 14, 21, 33, 47, 55]\nSearch: 21\nMid=21 → Found at index 3 ✓\n(Only 1 comparison needed!)',
                hint: '💡 Search tab → "Binary Search" → First sort your array, then search. Count how many comparisons vs linear!',
                tab: '#search-tab'
            },
            {
                title: 'Bubble Sort (The Classic)',
                tag: 'sort', tagClass: 'tag-sort',
                desc: 'Understand O(n²) sort through adjacent swaps. The "hello world" of sorting — interviewers use it to test if you understand time complexity trade-offs.',
                example: 'Input:  [64, 34, 25, 12, 22]\nPass 1: [34, 25, 12, 22, 64] → 64 bubbles up\nPass 2: [25, 12, 22, 34, 64] → 34 bubbles up\nResult: [12, 22, 25, 34, 64]',
                hint: '💡 Create tab → "Sorting Algorithms" section → Pick Bubble Sort → Click Visualize and watch swaps happen in real time!',
                tab: '#create-tab'
            }
        ]
    },
    medium: {
        label: '🔵 MEDIUM PRIORITY',
        color: '#1a6fd4',
        desc: 'Intermediate patterns — frequently appear in rounds 2 & 3',
        exercises: [
            {
                title: 'Two Pointer Technique',
                tag: 'array', tagClass: 'tag-array',
                desc: 'Use two pointers from opposite ends to solve problems like "Two Sum in sorted array" or "Remove duplicates" in O(n) instead of O(n²).',
                example: 'Array: [1, 3, 5, 7, 9]  Target: 10\nLeft=1, Right=9 → sum=10 ✓ Found!\n\nSame technique: Reverse array, palindrome check',
                hint: '💡 Check the "Advanced Basic Operations" tab → Two Pointer exercises. See both pointers moving toward each other!',
                tab: '#advanced-tab'
            },
            {
                title: 'Sliding Window (Max/Min Subarray)',
                tag: 'array', tagClass: 'tag-array',
                desc: 'Maintain a window of fixed or variable size sliding through the array. Converts O(n²) brute-force to O(n). Used in Kadane\'s Algorithm variant.',
                example: 'Array: [2, 1, 5, 1, 3, 2]  k=3\nWindow [2,1,5]=8, [1,5,1]=7, [5,1,3]=9 ← max\nResult: Max subarray sum of size 3 = 9',
                hint: '💡 Advanced tab → find Sliding Window section. Set window size k and watch it slide through the array!',
                tab: '#advanced-tab'
            },
            {
                title: 'Merge Sort (Divide & Conquer)',
                tag: 'sort', tagClass: 'tag-sort',
                desc: 'O(n log n) sort using divide-and-conquer. Stable sort — maintains relative order of equal elements. Used in external sorting and linked lists.',
                example: '[38, 27, 43, 3, 9, 82, 10]\n↓ Divide  ↓ Divide\n[38,27,43]  [3,9,82,10]\n↓ Merge back sorted\n[3, 9, 10, 27, 38, 43, 82]',
                hint: '💡 Advanced Sorting tab → Merge Sort → Watch recursive split and merge animations. Count the merge steps!',
                tab: '#advanced-sorting-tab'
            },
            {
                title: 'Quick Sort (Pivot Partition)',
                tag: 'sort', tagClass: 'tag-sort',
                desc: 'O(n log n) average, O(n²) worst case. In-place with O(log n) space. Understanding pivot selection and partition is key for senior interviews.',
                example: 'Array: [10, 80, 30, 90, 40, 50, 70]\nPivot=70: Partition → [10,30,40,50] 70 [80,90]\nRecurse on each side → sorted!',
                hint: '💡 Advanced Sorting tab → Quick Sort → Watch how pivot is chosen and how partition step works!',
                tab: '#advanced-sorting-tab'
            },
            {
                title: 'Stock Market: Buy & Sell Profit',
                tag: 'dp', tagClass: 'tag-dp',
                desc: 'Classic "Best Time to Buy and Sell Stock" — track running minimum and maximum profit in a single O(n) pass. Appears in almost every FAANG screen.',
                example: 'Prices: [7, 1, 5, 3, 6, 4]\nDay 2: buy@1, Day 5: sell@6 → profit=5\nKey: track min price seen so far!',
                hint: '💡 Stock Market Operations tab → Buy/Sell visualization → See the chart highlight optimal buy and sell points!',
                tab: '#stockmarket-tab'
            },
            {
                title: 'Set Operations (Union, Intersection)',
                tag: 'array', tagClass: 'tag-array',
                desc: 'Understand how to use hash sets for O(n) union/intersection vs O(n²) brute force with nested loops. Essential for finding common elements.',
                example: 'A = [1, 2, 3, 4, 5]   B = [4, 5, 6, 7]\nIntersection = [4, 5]  (elements in both)\nUnion = [1,2,3,4,5,6,7] (all unique)',
                hint: '💡 Set Operations tab → try Union, Intersection, Difference. Notice how duplicates are handled automatically!',
                tab: '#set-tab'
            },
            {
                title: 'Heap Sort (Priority Queue Concept)',
                tag: 'sort', tagClass: 'tag-sort',
                desc: 'O(n log n) sort using a max-heap. Key concept behind Priority Queue — used for Top-K problems, Dijkstra, and scheduling algorithms.',
                example: 'Input: [4, 10, 3, 5, 1]\nBuild max-heap: [10, 5, 3, 4, 1]\nExtract-max repeatedly → [1,3,4,5,10] sorted!',
                hint: '💡 Advanced Sorting tab → Heap Sort → Watch the array transform into a heap structure first, then sort!',
                tab: '#advanced-sorting-tab'
            }
        ]
    },
    low: {
        label: '🟢 LOW PRIORITY',
        color: '#228B22',
        desc: 'Advanced competitive patterns — system design & senior roles',
        exercises: [
            {
                title: 'Kadane\'s Algorithm (Max Subarray Sum)',
                tag: 'dp', tagClass: 'tag-dp',
                desc: 'Find maximum sum contiguous subarray in O(n). A must-know DP pattern — demonstrates how local and global maxima work together.',
                example: 'Array: [-2, 1, -3, 4, -1, 2, 1, -5, 4]\nMax subarray: [4, -1, 2, 1] → sum = 6\nKey: if running sum < 0, reset to 0!',
                hint: '💡 LeetCode Problems tab → Find Kadane\'s Algorithm section. Watch local_max and global_max update in real time!',
                tab: '#leetcode-tab'
            },
            {
                title: 'Trapping Rain Water',
                tag: 'array', tagClass: 'tag-array',
                desc: 'Calculate water trapped between elevation bars. Classic two-pointer or DP problem. Asked at Google, Amazon, Microsoft, Meta.',
                example: 'Heights: [0,1,0,2,1,0,1,3,2,1,2,1]\nWater trapped = 6 units\nFor each bar: min(maxLeft, maxRight) - height',
                hint: '💡 LeetCode Problems tab → Trapping Rain Water → See water fill animation between bars. Beautiful visualization!',
                tab: '#leetcode-tab'
            },
            {
                title: 'Two Sum (Hash Map O(n))',
                tag: 'dp', tagClass: 'tag-dp',
                desc: 'Find two numbers summing to target using hash map — O(n) vs O(n²) brute force. The #1 most-asked LeetCode problem of all time.',
                example: 'Array: [2, 7, 11, 15]  Target: 9\nIteration: store {2:0}\nSee 7: need 9-7=2, found in map!\nAnswer: [0, 1] (indices)',
                hint: '💡 LeetCode Problems tab → Two Sum section. See how the hash map is built step by step and the complement is found!',
                tab: '#leetcode-tab'
            },
            {
                title: 'Dutch National Flag (3-way Partition)',
                tag: 'sort', tagClass: 'tag-sort',
                desc: 'Sort array of 0s, 1s, 2s in O(n) single pass using 3 pointers: low, mid, high. Named after Dutch flag problem — elegant O(1) space solution.',
                example: 'Input:  [2, 0, 2, 1, 1, 0]\nResult: [0, 0, 1, 1, 2, 2]\n\nPointers: low=0, mid=0, high=n-1\nSwap 0s left, 2s right, 1s stay!',
                hint: '💡 LeetCode Problems-II tab → Dutch National Flag. Watch 3 colored pointers sort the 3-color array in one pass!',
                tab: '#leetcode2-tab'
            },
            {
                title: 'String: Anagram Detection',
                tag: 'str', tagClass: 'tag-str',
                desc: 'Detect if two strings are anagrams using frequency count arrays. Foundation of many sliding window problems like "Find All Anagrams in String".',
                example: '"listen" vs "silent"\nFreq count: l:1,i:1,s:1,t:1,e:1,n:1 (both)\nResult: TRUE — they are anagrams!\n\nTime: O(n), Space: O(1) with 26-char array',
                hint: '💡 LeetCode Problems-III tab → Anagram section. See the frequency arrays built side by side and compared!',
                tab: '#string-tab'
            },
            {
                title: 'LRU Cache Implementation',
                tag: 'dp', tagClass: 'tag-dp',
                desc: 'Implement Least Recently Used Cache using HashMap + Doubly Linked List for O(1) get and put. Asked by Google, Uber, Amazon system design.',
                example: 'Cache capacity: 3\nput(1,A), put(2,B), put(3,C)\nget(1) → A [1 becomes most recent]\nput(4,D) → evicts key 2 (least recently used)',
                hint: '💡 Advanced Basic Operations tab → LRU Cache section. Watch the cache eviction in real time with position tracking!',
                tab: '#advanced-tab'
            },
            {
                title: 'Merge Intervals',
                tag: 'array', tagClass: 'tag-array',
                desc: 'Merge overlapping intervals after sorting by start time. O(n log n). Used in calendar apps, CPU scheduling, and DNA sequence analysis.',
                example: 'Input:  [[1,3],[2,6],[8,10],[15,18]]\n[1,3]∩[2,6]→ merge to [1,6]\nResult: [[1,6],[8,10],[15,18]]',
                hint: '💡 LeetCode Problem-IV tab → Merge Intervals. See how sorted intervals get compared and merged step by step!',
                tab: '#leetcode4-tab'
            }
        ]
    }
};

let tutorialState = {
    open: false,
    activeGroup: 'high',
    completed: { high: new Set(), medium: new Set(), low: new Set() },
    expandedExercise: null
};

function toggleTutorialMode() {
    tutorialState.open = !tutorialState.open;
    const panel = document.getElementById('tutorialModePanel');
    const btn = document.getElementById('tutorialModeBtn');
    if (tutorialState.open) {
        panel.classList.add('open');
        btn.classList.add('active');
        document.body.classList.add('tutorial-open');
        renderTutorialGroup(tutorialState.activeGroup);
    } else {
        panel.classList.remove('open');
        btn.classList.remove('active');
        document.body.classList.remove('tutorial-open');
    }
}

function switchTutorialGroup(group) {
    tutorialState.activeGroup = group;
    tutorialState.expandedExercise = null;
    document.querySelectorAll('.tutorial-group-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.tutorial-group-tab.${group}`).classList.add('active');
    renderTutorialGroup(group);
}

function renderTutorialGroup(group) {
    const data = TUTORIAL_DATA[group];
    const completed = tutorialState.completed[group];
    const total = data.exercises.length;
    const doneCount = completed.size;
    const pct = Math.round((doneCount / total) * 100);

    const container = document.getElementById('tutorialExercisesContainer');
    container.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-size:0.72rem;color:rgba(200,180,255,0.7);">${doneCount}/${total} completed</span>
            <span style="font-size:0.72rem;color:rgba(200,180,255,0.7);">${pct}%</span>
        </div>
        <div class="tutorial-progress-bar-wrap">
            <div class="tutorial-progress-bar-fill" style="width:${pct}%"></div>
        </div>
        <div style="font-size:0.72rem;color:rgba(200,180,255,0.6);margin-bottom:14px;line-height:1.5;">${data.desc}</div>
        ${data.exercises.map((ex, i) => renderExerciseCard(ex, i, group, completed)).join('')}
    `;

    // Badge
    const badgeArea = document.getElementById('tutorialBadgeArea');
    if (doneCount === total) {
        badgeArea.innerHTML = `<div class="tutorial-badge earned">🏆 ${data.label} MASTERED! All ${total} exercises done!</div>`;
    } else {
        badgeArea.innerHTML = `<div class="tutorial-badge">Complete all ${total} to earn ${data.label} badge</div>`;
    }
}

function renderExerciseCard(ex, i, group, completed) {
    const isDone = completed.has(i);
    const isExpanded = tutorialState.expandedExercise === `${group}-${i}`;
    return `
    <div class="tutorial-exercise-card ${isDone ? 'completed' : ''} ${isExpanded ? 'active-exercise' : ''}" id="excard-${group}-${i}">
        <div class="exercise-header" onclick="toggleExercise('${group}', ${i})">
            <div class="exercise-num">${isDone ? '✓' : i + 1}</div>
            <div class="exercise-title">${ex.title}</div>
            <span class="exercise-tag ${ex.tagClass}">${ex.tag.toUpperCase()}</span>
            <span style="color:rgba(200,180,255,0.5);font-size:0.8rem;margin-left:4px;">${isExpanded ? '▲' : '▼'}</span>
        </div>
        <div class="exercise-body ${isExpanded ? 'open' : ''}">
            <div class="exercise-desc">${ex.desc}</div>
            <div class="exercise-example">${ex.example}</div>
            <div class="exercise-hint ${isExpanded ? '' : ''}" id="hint-${group}-${i}">
                ${ex.hint}
            </div>
            <div class="exercise-actions">
                <button class="ex-btn ex-btn-hint" onclick="showHint('${group}', ${i})">💡 Show Hint</button>
                <button class="ex-btn ex-btn-go" onclick="goToTab('${ex.tab}')">🚀 Go to Tab</button>
                ${!isDone ? `<button class="ex-btn ex-btn-done" onclick="markDone('${group}', ${i})">✅ Mark Done</button>` : `<span style="color:#74c476;font-size:0.72rem;font-weight:700;">✓ Completed!</span>`}
            </div>
        </div>
    </div>`;
}

function toggleExercise(group, i) {
    const key = `${group}-${i}`;
    tutorialState.expandedExercise = tutorialState.expandedExercise === key ? null : key;
    renderTutorialGroup(group);
}

function showHint(group, i) {
    const hint = document.getElementById(`hint-${group}-${i}`);
    if (hint) hint.classList.toggle('visible');
}

function goToTab(tabSelector) {
    const tabBtn = document.querySelector(tabSelector);
    if (tabBtn) {
        tabBtn.click();
        // Flash the tab to draw attention
        setTimeout(() => {
            tabBtn.style.boxShadow = '0 0 20px rgba(155,89,182,0.9)';
            setTimeout(() => { tabBtn.style.boxShadow = ''; }, 1200);
        }, 200);
    }
}

function markDone(group, i) {
    tutorialState.completed[group].add(i);
    tutorialState.expandedExercise = null;
    renderTutorialGroup(group);
    // Celebration flash
    const card = document.getElementById(`excard-${group}-${i}`);
    if (card) {
        card.style.transition = 'all 0.4s';
        card.style.transform = 'scale(1.03)';
        setTimeout(() => { card.style.transform = ''; }, 400);
    }
}
