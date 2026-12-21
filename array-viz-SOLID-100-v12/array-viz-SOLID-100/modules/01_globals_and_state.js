// ============================================================
// MODULE: GLOBALS & STATE
// All global let/const variables, DOM references, state flags — must load first
// Lines in JS block: 1–3491
// ============================================================

        // Array to store our data
        let myArray = [];
        let operationCount = 0;
        let isLinearSearchRunning = false;
        
// Add variable declaration with other data variables
let originalArrayForLinearSearch = [];
        // DOM Elements
        const arrayContainer = document.getElementById('arrayContainer');
        const arrayLength = document.getElementById('arrayLength');
        const firstElement = document.getElementById('firstElement');
        const lastElement = document.getElementById('lastElement');
        const totalOperations = document.getElementById('totalOperations');
        const operationLog = document.getElementById('operationLog');
        const searchResults = document.getElementById('searchResults');
        const algorithmSteps = document.getElementById('algorithmSteps');
        // Add these with other input elements
const arraySize = document.getElementById('arraySize');
const resizeSize = document.getElementById('resizeSize');

// Add these with other button elements
const createArrayFromRangeBtn = document.getElementById('createArrayFromRangeBtn');
const resizeArrayBtn = document.getElementById('resizeArrayBtn');
// Add these with other input elements
const sliceStart = document.getElementById('sliceStart');
const sliceEnd = document.getElementById('sliceEnd');
const sumElements = document.getElementById('sumElements');
const productElements = document.getElementById('productElements');
// Add these with other button elements
const sliceBtn = document.getElementById('sliceBtn');
const resetArrayBtn = document.getElementById('resetArrayBtn');
// Add with other button elements
const shiftLeftBtn = document.getElementById('shiftLeftBtn');
const shiftRightBtn = document.getElementById('shiftRightBtn');
const resetShiftBtn = document.getElementById('resetShiftBtn');
const popLastBtn = document.getElementById('popLastBtn');
// Add with other input elements
const cloneIndex = document.getElementById('cloneIndex');
const cloneElementValue = document.getElementById('cloneElementValue');
const cloneArrayBtn = document.getElementById('cloneArrayBtn');

// Add these with other data variables
let originalArray = []; // To store the original array
let isSubarray = false; // To track if we're viewing a subarray

// Add with other variables
let isBinarySearchRunning = false;
let sortedArrayBackup = []; // To store original array during binary search
let isCurrentlySorted = false; // Track if array is currently sorted
// Add with other data variables
let originalArrayForShift = []; // To store original array for shift operations
let isShifted = false; // Track if array is currently shifted
// Add with other data variables
let isTraversalRunning = false;
let traversalDirection = null;
// Add with other data variables
let originalArrayForTransformation = [];
let currentTransformationType = null; // 'cumulative' or 'prefix'
// Add with other data variables
let originalArrayForOperations = [];
let currentOperation = null;
let rotatePositions = 0;
// Add with other data variables
let originalArrayForFill = [];
let originalArrayForSwap = [];
let isFillOperation = false;
let isSwapOperation = false;
// Add with other data variables
let subarraySumResults = [];
// Add with other data variables
let isTwoPointerRunning = false;
let twoPointerLeft = 0;
let twoPointerRight = 0;
// Add with other data variables
let isSortingRunning = false;
let originalArrayForSort = [];
// Add with other data variables
let isValidationRunning = false;
let isPartialSortRunning = false;
let originalArrayForPartialSort = [];
let isStableSortRunning = false;
let originalArrayForStableSort = [];
// Add with other data variables
let isSubarraySortRunning = false;
let originalArrayForSubarraySort = [];
let subarraySortStart = 0;
let subarraySortEnd = 0;
// Add with other data variables
let isMergeOperationRunning = false;
let firstArray = [];
let secondArray = [];
let firstArraySize = 0;
let secondArraySize = 0;
let originalArrayBeforeMerge = [];
// Add with other data variables
let isWindowOperationRunning = false;
let originalArrayForWindow = [];
// Add with other data variables
let isTwoPointerSortRunning = false;
let isKadaneAlgorithmRunning = false;
let originalArrayForTwoPointerSort = [];
let originalArrayForKadane = [];
let isZeroMovementRunning = false;
let originalArrayForZeroMovement = [];
// Add with other data variables
let isRearrangeRunning = false;
let originalArrayForRearrange = [];
// Add with other data variables
let isSegregateRunning = false;
let originalArrayForSegregate = [];
// Add with other data variables
let isFrequencyCountRunning = false;
let isFindDuplicatesRunning = false;
let originalArrayForFrequency = [];
let originalArrayForDuplicates = [];
// Add with other data variables
let isNonRepeatingRunning = false;
let isUniqueElementsRunning = false;
let originalArrayForUniqueness = [];
// Add with other data variables
let isMajoritySearchRunning = false;
let originalArrayForMajority = [];
// Add with other data variables
let isDutchSortRunning = false;
let originalArrayForDutch = [];
// Add with other data variables
let originalArrayBeforeShiftDelete = [];
let isShiftDeleteRunning = false;
// Add with other data variables
let isPivotSearchRunning = false;
let originalArrayForPivot = [];
// Add with other data variables
let isRotatedSearchRunning = false;
let originalArrayForRotatedSearch = [];
let rotatedArray = [];
// Add with other data variables
let originalArrayBeforeProgression = [];
let isProgressionOperation = false;
let currentProgressionType = null;
// Add these variables with other data variables
let isKthOperationRunning = false;
let originalArrayForKth = [];
let kthOperationType = null;
let kthValue = 1;
// Add these variables with other data variables
let isSelectionSortRunning = false;
let isInsertionSortRunning = false;
let originalArrayForSelectionSort = [];
let originalArrayForInsertionSort = [];
// Add with other data variables
let isCyclicShiftRunning = false;
let originalArrayForCyclicShift = [];
let currentCyclicShiftType = null; // 'left' or 'right'
let cyclicShiftPositions = 0;
// Add with other data variables
let isNegationRunning = false;
let originalArrayForNegation = [];
// Add these variables with other data variables
let isNBy3OperationRunning = false;
let isNextGreaterElementRunning = false;
let originalArrayForNBy3 = [];
let originalArrayForNGE = [];
// Add with other data variables
let isShallowCopyRunning = false;
let originalArrayForShallowCopy = [];
let shallowCopyModifications = [];
// Add with other data variables
let isInPlaceMergeSortRunning = false;
let originalArrayForInPlaceMergeSort = [];
// Add with other data variables
let isInsertSortedRunning = false;
let insertSortedElements = [];
let originalArrayForInsertSorted = [];
let insertSortedCount = 0;
// Add with other data variables
let isRandomArrayGenerationRunning = false;
let originalArrayBeforeRandom = [];
// Add with other data variables
let isCharArrayConversionRunning = false;
let originalArrayForCharConversion = [];
// Global variables
let isCustomSortRunning = false;
let currentDictionary = {
    name: '',
    fields: [],
    data: [],
    originalData: []
};
let isEditingRecord = false;
let editingRecordIndex = -1;
// Add with other data variables
let isQuickSortRunning = false;
let isHeapSortRunning = false;
let originalArrayForQuickSort = [];
let originalArrayForHeapSort = [];
// Add with other data variables
let isEvenOddSortRunning = false;
let isAbsoluteSortRunning = false;
let originalArrayForSpecialSort = [];
// Add with other data variables
let originalArrayForShiftInsert = [];
let isShiftInsertRunning = false;
// Add with other data variables
let isTripletOperationRunning = false;
let isQuadrupletOperationRunning = false;
let originalArrayForTriplet = [];
let originalArrayForQuadruplet = [];
// Add with other data variables
let isEquilibriumRunning = false;
let originalArrayForEquilibrium = [];
// Add with other data variables
let isWaterProblemRunning = false;
let originalArrayForWater = [];
// Add with other data variables
let isTwoSumRunning = false;
let originalArrayForTwoSum = [];
let twoSumTarget = 0;
// Add with other data variables
let isGcdOperationRunning = false;
let isLcmOperationRunning = false;
let originalArrayForGcdLcm = [];
// Add with other data variables
let isPrimeSieveRunning = false;
let originalArrayForPrimeSieve = [];
// Add with other data variables
let isLongestSubstringRunning = false;
let originalArrayForSubstring = [];
// Add with other data variables
let isSubarrayProductRunning = false;
let originalArrayForProduct = [];
// Add with other data variables
let isLeaderOperationRunning = false;
let originalArrayForLeader = [];
// Add with other data variables
let isJumpGameRunning = false;
let originalArrayForJumpGame = [];
// Add with other data variables
let isNearZeroRunning = false;
let originalArrayForNearZero = [];
// Add with other data variables
let isMinWindowRunning = false;
let originalArrayForMinWindow = [];
let mainString = "";
let targetString = "";
// Add with other data variables
let isKConsecutiveRunning = false;
let originalArrayForKConsecutive = [];
// Add with other data variables
let isRearrangeMinMaxRunning = false;
let originalArrayForMinMax = [];
// Add with other data variables
let isNextPermutationRunning = false;
let originalArrayForPermutation = [];
// Add with other data variables
let isConsecutiveOperationRunning = false;
let originalArrayForConsecutive = [];
// Add with other data variables
let isMergeIntervalsRunning = false;
let originalArrayForMergeIntervals = [];
// Add with other data variables
// Union and Intersection Variables
let isUnionIntersectionRunning = false;
let currentUnionIntersectionOp = null;
let unionIntersectionArrays = [];
let originalArrayBeforeUnionIntersection = [];

// Set Difference and Symmetric Difference Variables  
let isDiffSymDiffRunning = false;
let currentDiffSymDiffOp = null;
let diffSymDiffArrays = [];
let originalArrayBeforeDiffSymDiff = [];

// Add with other data variables
let isSubsetSupersetRunning = false;
let currentSubsetSupersetOperation = null; // 'subset' or 'superset'
let comparisonArrays = [];
let originalArrayBeforeComparison = [];
let numArraysComp = 0;
let arraySizesComp = [];
let arrayElementsComp = [];
// Add these with other data variables
let isSubsetCompRunning = false;
let isSupersetCompRunning = false;
let originalArrayForSubsetComp = [];
let originalArrayForSupersetComp = [];
let subsetCompArrays = [];
let supersetCompArrays = [];
// Add with other data variables
let memoryAddresses = new Map(); // Store memory addresses for each array
let currentMemoryAddress = '';
// Add with other data variables
let isComparisonRunning = false;
let originalArrayForComparison = [];
// Statistical operation variables
let opsIsRunning = false;
let opsCurrentOperation = null;
let opsArrays = [];
let opsArrayNames = [];
let opsOriginalArray = [];
// Statistical calculation state
let opsIsCalculating = false;
// Add with other data variables
// let isStatisticalOperationRunning = false;
// // Add with other data variables
// Add with other data variables
let isStatisticalCalculationRunningOps = false;
let originalArrayForStatsOps = [];
// let currentStatisticalOperation = null; // 'covariance' or 'correlation'
// let statisticalArrays = [];
// let statisticalArrayNames = [];
// let originalArrayForStatistical = [];
// Add with other data variables
// let isStatisticalCalculationRunning = false; // Note: Different name to avoid duplication
// let originalArrayForStats = [];
// Add with other data variables
// Add with other data variables
let isElementWiseOperationRunningop = false;
let ElementmaxWiseFirstArrayop = [];
let ElementmaxWiseSecondArrayop = [];
let ElementminWiseFirstArrayop = [];
let ElementminWiseSecondArrayop = [];
let ElementmaxWiseFirstArraySizeop = 0;
let ElementmaxWiseSecondArraySizeop = 0;
let ElementminWiseFirstArraySizeop = 0;
let ElementminWiseSecondArraySizeop = 0;
let originalArrayBeforeElementWiseop = [];
let currentElementWiseOperationop = null; // 'max' or 'min'
// Add with other data variables
let isLogicalOperationRunning = false;
let logicalArrays = [];
let logicalOperationType = '';
let originalArrayForLogical = [];
let logicalArraysCount = 0;
let logicalArraysSizes = [];
// Add with other data variables - ONLY ONCE
let isStatsCalcRunning = false; // Different name to avoid duplicates
let statsOriginalArray = []; // Renamed from originalArrayForStats
// Add with other data variables
let originalArrayForScalar = [];
let isScalarOperationRunning = false;
// Add with other data variables
let isTrigOperationRunning = false;
let originalArrayForTrig = [];
let currentTrigOperation = null;
// Add with other data variables
let isRangeOperationRunning = false;
let originalArrayForRange = [];
// Add with other data variables
let isMathOperationRunning = false;
let originalArrayForMath = [];
let currentMathOperation = null;
// Add with other data variables
let isPancakeSortRunning = false;
let originalArrayForPancakeSort = [];
let pancakeSortSteps = [];
let currentPancakeStep = 0;
// Add with other data variables
let isStockSpanRunning = false;
let originalArrayForStockSpan = [];
// Add with other data variables
let isMaxPairAndOrRunning = false;
let originalArrayForMaxPair = [];
// Add with other data variables
let isHistogramRunning = false;
let originalArrayForHistogram = [];
// Add with other data variables
let isFruitBasketRunning = false;
let originalArrayForFruitBasket = [];
// Add with other data variables
let isElementWiseOpRunning = false;
let elemWiseFirstArray = [];
let elemWiseSecondArray = [];
let elemWiseFirstSize = 0;
let elemWiseSecondSize = 0;
let currentElementWiseOp = null;
let originalArrayBeforeElemWise = [];
//Add with other data variables (replace the conflicting ones)
let isLogicalOpRunning = false;
let originalArrayForLogicalOps = [];
let logicalOpType = null;
let logicalOpArrays = [];
let logicalOpResultArray = [];
// Add with other data variables
let isTransformRunning = false;
let originalArrayForTransform = [];
let transformSteps = [];
let currentTransformStep = 0;
// Add with other data variables
let isMinFlipsRunning = false;
let minFlipsOperationType = null; // 'or' or 'and'
let minFlipsArrays = [];
let minFlipsOriginalArrays = [];
let minFlipsNumArraysCount = 0; // Changed from minFlipsNumArrays
let minFlipsArraySizes = [];
// Add with other data variables
let isPrefixXorRunning = false;
let originalArrayForXor = [];
// Add with other data variables
let isMaxAbsDiffRunning = false;
let originalArrayForAbsDiff = [];
// Add with other data variables
let isCircularSubarrayRunning = false;
let originalArrayForCircular = [];
// Add with other data variables
let isWiggleSortRunning = false;
let originalArrayForWiggle = [];
// Add with other data variables
let isMaxDistanceRunning = false;
let originalArrayForMaxDistance = [];
// Add with other data variables
let isCountPairsRunning = false;
let originalArrayForPairs = [];
// Add with other data variables
let isMinSwapsRunning = false;
let originalArrayForMinSwaps = [];
// Add with other data variables
let isMissingRepeatingRunning = false;
let originalArrayForMissingRepeating = [];
// Add with other data variables
let isFirstRepeatingRunning = false;
let originalArrayForRepeating = [];
// Add with other data variables
let isConditionalOperationRunning = false;
let currentConditionalOperation = null;
let array1 = [];
let array2 = [];
let array1Size = 0;
let array2Size = 0;
let originalArrayForConditional = [];
// Add these with other data variables
let isPreviousElementRunning = false;
let originalArrayForPreviousElement = [];
// Add with other data variables
let isPredicateFilterRunning = false;
let originalArrayForPredicate = [];
// Add with other data variables
let isReshapeOperationRunning = false;
let originalArrayForReshape = [];
let autoRevertTimer = null;
// Add with other data variables
let isDataTypeOperationRunning = false;
let originalArrayForDataType = [];
// Add with other data variables
let isShuffleRunning = false;
let originalArrayForShuffle = [];
// Add with other data variables
let isBinningRunning = false;
let originalArrayForBinning = [];
// Add with other data variables
let isUfuncRunning = false;
let originalArrayForUfunc = [];
// Stock Market Data Variables
let originalStockPrices = [];
let isStockOperationRunning = false;
// Add these with your existing stock market variables
let openPrices = [];
let closePrices = [];
// Add with other data variables
let isAxisOperationRunning = false;
let originalArrayForAxis = [];
let currentMatrix = [];
let matrixRows = 0;
let matrixCols = 0;
// Add with other data variables - using unique names
let isStatisticalAnalysisRunning = false;
let originalArrayForStatisticalOps = [];
let currentStatOperation = null; // Renamed from currentStatisticalOperation
let nValueForStatisticalAnalysis = 0;
// Add with other data variables (using unique names)
let isParenthesesCheckActive = false;
let originalArrayState = [];
// Add with other data variables
// Add with other data variables
let animationPalindromeActive = false;
let designAnagramActive = false;
let operationTimer = null;
let countdownInterval = null;
// Add with other data variables
let isRangeSumRunning = false;
let originalArrayForRangeSum = [];
// Add with other data variables
let isDailyTemperaturesRunning = false;
let originalArrayForDailyTemperatures = [];
// Add with other data variables
let isFirstLastSearchRunning = false;
let originalArrayForFirstLast = [];
// Add with other data variables - PALINDROME OPERATIONS
let isPalindromicOperationRunning = false;
let originalArrayBeforePalindrome = [];
let originalStringBeforePalindrome = "";
// Add these with other data variables
let patternMatchingActive = false;
let currentAlgorithmType = null;
let savedOriginalArray = [];
// Add with other data variables
let isCombinationSumRunning = false;
let isSubsetsRunning = false;
let originalArrayForBacktrack = [];
// Add with other data variables
let isParenthesesOperationRunning = false;
let isSubsequencesOperationRunning = false;
let originalArrayForParentheses = [];
let originalArrayForSubsequences = [];
// Add with other data variables
let isWordConcatSearchActive = false;
let originalArrayBeforeWordConcat = [];
let wordConcatSearchResults = [];
// Add with other data variables
let isSmallerCountRunning = false;
let originalArrayForSmallerCount = [];
// Add these with other data variables
let isUglyNumberOperationRunning = false;
// Add with other data variables
let isPerfectNumberRunning = false;
let isArmstrongNumberRunning = false;
let originalArrayForSpecialNumbers = [];
// Add with other data variables
let isPascalOperationRunning = false;
let originalArrayForPascal = [];
// Add with other data variables
let isRandomPickRunning = false;
let originalArrayForRandomPick = [];
// Add with other data variables
let isRandomPointRunning = false;
let originalArrayForRandomPoint = [];
// Add with other data variables - using unique names
let isConsecutiveSequenceSearchRunning = false;
let originalArrayForConsecutiveSearch = [];
// Add with other data variables
let isNumberOperationRunning = false;
let originalArrayForNumberOps = [];
// Add with other data variables
let isDigitalRootRunning = false;
let isHappyNumberRunning = false;
let originalArrayForDigitalRoot = [];
let originalArrayForHappyNumber = [];
// Add with other data variables
let isExcelConversionRunning = false;
let originalArrayForExcel = [];
// Add with other data variables
let isNumberToColumnRunning = false;
let originalArrayForNumberToColumn = [];
// Add these with other data variables
let stack = null;
let originalArrayForStack = [];
let isStackOperationRunning = false;
let stackAnimationTimeout = null;
// Add with other data variables
let isQueueOperationRunning = false;
let queueArray = [];
let queueSize = 0;
let front = -1;
let rear = -1;
let originalArrayForQueue = [];
// Add with other data variables
// Add with other data variables
let priorityQueueActive = false;
let heapElements = [];
let maxCapacity = 0;
let originalDataBackup = [];
let usingMinHeap = true;
// Add with other data variables
let isBrowserHistoryRunning = false;
let browserHistory = null;
let originalArrayForBrowser = [];
// Add with other data variables
let orderedStream = null;
let isStreamActive = false;
let originalArrayBeforeStream = [];
// Add with other data variables
// // Add with other data variables
// let rleProcessingActive = false;
// let originalArrayBackup = [];
// let currentRLEString = '';
// let rleAutoReturnTimer = null;
// Add these with other global variables
let isRLEActive = false;
let backupArrayBeforeRLE = [];
let currentRLEString = '';
let rleTimerInterval = null;
let rleTimeLeft = 20;
// Add with other data variables
let isDeltaEncodingRunning = false;
let isBWTRunning = false;
let isMTFRunning = false;
let originalArrayForDelta = [];
let deltaArraySize = 0;
// Add with other data variables
let isCountAndSayRunning = false;
let isStringCompressionRunning = false;
let originalArrayForCountSay = [];
let originalArrayForCompression = [];
// Add with other data variables
let isStringOperationRunning = false;
let originalArrayForStringOps = [];
let logEntries = [];
let logCount = 0;
// Add with other data variables
// Pattern Search Variables
let currentPatternAlgorithm = null;
let isPatternSearchRunning = false;
let originalArrayBeforePatternSearch = [];
// Add with other data variables
let isWordAbbrValidationRunning = false;
let originalWord = '';
let originalAbbr = '';
// Add with other data variables
let isShortestWordDistanceRunning = false;
let originalArrayForWordDistance = [];
let wordDistanceArray = [];
let word1Positions = [];
let word2Positions = [];
// Add with other data variables - USING UNIQUE NAMES
let isGroupShiftedStringsRunning = false;
let isFlipGameRunning = false;
let shiftedStringsArray = [];
let originalArrayForStringAlgorithms = []; // Renamed to avoid conflict
// Add with other data variables
let isNimGameRunning = false;
let originalArrayForNim = [];
let nimPiles = [];
let nimArraySize = 0;
// Add with other data variables
let isCanIWinRunning = false;
let originalArrayForCanIWin = [];
// Add with other data variables
let isPredictWinnerRunning = false;
let originalArrayForPredictWinner = [];
let predictWinnerArray = [];
let predictWinnerSize = 0;
// Add with other data variables
let isStoneGameRunning = false;
let originalArrayForStoneGame = [];
let stoneGameState = {
    totalStones: 0,
    maxPick: 0,
    remainingStones: 0,
    currentPlayer: '',
    player1: '',
    player2: '',
    gameLog: []
};
// Add with other data variables
let isGasStationRunning = false;
let gasStationData = {
    gas: [],
    cost: [],
    stationCount: 0
};
let originalArrayForGasStation = [];
// Add with other data variables
let isCandyDistributionRunning = false;
let originalArrayForCandy = [];
let candyRatings = [];
let candyArray = [];
// Add with other data variables
let isTaskSchedulerRunning = false;
let originalArrayForTaskScheduler = [];
let taskSchedulerTasks = [];
let taskSchedulerCooldown = 0;
// Add with other data variables
let isPartitionRunning = false;
let originalArrayForPartition = [];
// Add with other data variables
let isPartitionMaxSumRunning = false;
let originalArrayForPartitionMaxSum = [];
// Add with other data variables
let isPartitionLabelsOperationRunning = false;
let originalArrayBeforePartitionLabels = [];
// Add with other data variables
let isSplitArrayRunning = false;
let originalArrayForSplit = [];
// Add with other data variables
let isSplitEqualSumRunning = false;
let originalArrayForEqualSplit = [];
// Add with other data variables
let isSequenceOperationRunning = false;
let originalArrayForSequence = [];
let currentSequenceOperation = null;
// Add with other data variables
let isNiceSubarrayRunning = false;
let originalArrayForNiceSubarray = [];
// Add with other data variables
let isKDistinctRunning = false;
let originalArrayForKDistinct = [];
// Add with other data variables
let isThreeCharsRunning = false;
let originalArrayForThreeChars = [];
let inputStringForThreeChars = '';
// Add with other data variables
let isTurbulentRunning = false;
let originalArrayForTurbulent = [];
// Add with other data variables
let isReversePairsRunning = false;
let originalArrayForReversePairs = [];
// Add with other data variables
let isInversionsAnalysisRunning = false;
let originalArrayForInversions = [];
// Add with other data variables
let isSummaryRangesRunning = false;
let isFindRightIntervalRunning = false;
let originalArrayForSummaryRanges = [];
let originalArrayForRightInterval = [];
// Add with other data variables
let isMinArrowsRunning = false;
let originalArrayForArrows = [];
let balloonIntervals = [];
// Add with other data variables
let isTeemoAttackingRunning = false;
let originalArrayForTeemo = [];
let teemoDuration = 0;
// Add with other data variables
let isOceanViewRunning = false;
let isTargetArrayRunning = false;
let originalArrayForOceanView = [];
let originalArrayForTargetArray = [];
let targetArrayValues = [];
let targetArrayIndices = [];
// Add with other data variables
let isRLEOperationActive = false;
let isNestingOperationActive = false;
let originalArrayForRLEOperation = [];
let originalArrayForNestingOperation = [];
// Add with other data variables
let isQueueReconstructionRunning = false;
let originalArrayForQueueReconstruction = []; // Renamed from originalArrayForQueue
let queuePeople = [];
let queueSizeValue = 0;
// Add with other data variables
let isCrawlerLogRunning = false;
let originalArrayForCrawler = [];
let crawlerLogs = [];
let crawlerLogSize = 0;
// Add with other data variables
let isSingleNumberRunning = false;
let originalArrayForSingleNumber = [];
 // NEW: Variables for string operations (renamed to avoid duplicates)
let isStringOpRunning = false;
let currentStringOpType = null;
let stringOpArray = [];
let stringOpArraySize = 0;
let originalArrayForStringOp = [];
// Add with other data variables
let isBitwiseOperationRunning = false;
let originalArrayForBitwise = [];
let isRangeBitwiseRunning = false;
// Add with other data variables
let isHammingOperationRunning = false;
let currentHammingOperation = null;
let hammingArray = [];
let originalArrayForHamming = [];
// Add with other data variables
let isSuperstringRunning = false;
let originalArrayForSuperstring = [];
let superstringStrings = [];
// Add with other data variables
let isGrayCodeRunning = false;
let originalArrayForGrayCode = [];
let grayCodeReturnTimer = null;
// Add with other data variables
let isSmallestDivisorRunning = false;
let originalArrayForSmallestDivisor = [];
// Add with other data variables
let isHIndexRunning = false;
let originalArrayForHIndex = [];
// Add with other data variables
let isCapacityCalculationRunning = false;
let originalArrayForCapacity = [];
let capacityDays = 0;
// Add with other data variables
let isKokoAlgorithmRunning = false;
let kokoPiles = [];
let kokoHours = 0;
let originalArrayForKoko = [];
// Add with other data variables
let isBadVersionRunning = false;
let originalArrayForBadVersion = [];
let badVersionArray = [];
let firstBadVersionIndex = -1;
// Add with other data variables
let isHouseRobberRunning = false;
let originalArrayForRobber = [];
let robberHouses = [];
let robberDP = [];
// Add with other data variables
let isMaxSubarrayOneDeletionRunning = false;
let originalArrayForMaxSubarray = [];
// Add with other data variables
let isPairChainRunning = false;
let originalArrayForPairChain = [];
let pairArray = [];
let pairChainResults = [];
// Add with other data variables
let isArithmeticSlicesRunning = false;
let originalArrayForArithmetic = [];
// Add with other data variables
// Add with other data variables
let isGridPathsActive = false;
let gridPathsTimeout = null;
let gridReturnTimeout = null;
let currentDPStepInterval = null;
// Add these with other data variables
// Add with other data variables
let isCoinChangeRunning = false;
let originalArrayForCoinChange = [];
let coinDenominations = [];
let coinAmount = 0;
// Add with other data variables
let isDecodeWaysRunning = false;
let originalArrayForDecodeWays = [];
// Add with other data variables - RENAMED to avoid conflicts
let isPartitionEqualRunning = false;
let originalArrayForPartitionEqual = [];
// Add with other data variables
let isTargetSumRunning = false;
let originalArrayForTargetSum = [];
let targetSumResults = [];
// Add with other data variables
// Add with other data variables
let isWordBreakRunning = false;
let originalArrayForWordBreak = [];
let wordBreakString = '';
let wordDict = [];
// Add with other data variables
let isMaxRectangleRunning = false;
let originalArrayForMaxRectangle = [];
// Add with other data variables
let isLRUCacheRunning = false;
let lruCache = null;
let originalArrayForLRU = [];
let lruCapacity = 3;
// Add with other data variables
let isLFURunning = false;
let lfuCache = null;
let originalArrayForLFU = [];
let lfuHistory = [];
// Add with other data variables
let isMedianOperationRunning = false;
let originalArrayForMedian = [];
let isSlidingWindowMedianRunning = false;
let kValue = 0;
// Add with other data variables
let isCalendarRunning = false;
let calendarEvents = [];
let originalArrayBeforeCalendar = [];
let bookedEvents = [];
let currentCalendarStep = 0;

        // Input elements
        const createValue = document.getElementById('createValue');
        const insertIndex = document.getElementById('insertIndex');
        const insertValue = document.getElementById('insertValue');
        const readIndex = document.getElementById('readIndex');
        const updateIndex = document.getElementById('updateIndex');
        const updateValue = document.getElementById('updateValue');
        const updateElement = document.getElementById('updateElement');
        const updateNewValue = document.getElementById('updateNewValue');
        const deleteIndex = document.getElementById('deleteIndex');
        const deleteElement = document.getElementById('deleteElement');
        const searchElement = document.getElementById('searchElement');
        const searchIndex = document.getElementById('searchIndex');
        const linearSearchElement = document.getElementById('linearSearchElement'); // NEW
        
        // Button elements
        const createBtn = document.getElementById('createBtn');
        const createRandomBtn = document.getElementById('createRandomBtn');
        const insertBtn = document.getElementById('insertBtn');
        const readBtn = document.getElementById('readBtn');
        const updateBtn = document.getElementById('updateBtn');
        const updateByElementBtn = document.getElementById('updateByElementBtn');
        const deleteBtn = document.getElementById('deleteBtn');
        const deleteByElementBtn = document.getElementById('deleteByElementBtn');
        const clearArrayBtn = document.getElementById('clearArrayBtn');
        const searchBtn = document.getElementById('searchBtn');
        const searchByIndexBtn = document.getElementById('searchByIndexBtn');
        const linearSearchBtn = document.getElementById('linearSearchBtn'); // NEW
        // Add with other DOM elements
const binarySearchElement = document.getElementById('binarySearchElement');
const binarySearchBtn = document.getElementById('binarySearchBtn');
const binarySearchSteps = document.getElementById('binarySearchSteps');
const checkElement = document.getElementById('checkElement');

// Add with other button elements
const checkElementBtn = document.getElementById('checkElementBtn');
const findMinElementBtn = document.getElementById('findMinElementBtn');
const findMaxElementBtn = document.getElementById('findMaxElementBtn');
// Add with other button elements
const traverseForwardBtn = document.getElementById('traverseForwardBtn');
const traverseBackwardBtn = document.getElementById('traverseBackwardBtn');
// Add with other DOM elements
const reverseArrayBtn = document.getElementById('reverseArrayBtn');
const rotateLeftBtn = document.getElementById('rotateLeftBtn');
const rotateRightBtn = document.getElementById('rotateRightBtn');
const rotateInputGroup = document.getElementById('rotateInputGroup');
const rotatePositionsInput = document.getElementById('rotatePositions');
const confirmRotateBtn = document.getElementById('confirmRotateBtn');
const cancelRotateBtn = document.getElementById('cancelRotateBtn');
// Add with other DOM elements
const fillValue = document.getElementById('fillValue');
const fillStart = document.getElementById('fillStart');
const fillEnd = document.getElementById('fillEnd');
const fillArrayBtn = document.getElementById('fillArrayBtn');
const swapByValuesBtn = document.getElementById('swapByValuesBtn');
const swapByIndicesBtn = document.getElementById('swapByIndicesBtn');
const swapByValuesGroup = document.getElementById('swapByValuesGroup');
const swapByIndicesGroup = document.getElementById('swapByIndicesGroup');
const swapCount = document.getElementById('swapCount');
const confirmSwapCountBtn = document.getElementById('confirmSwapCountBtn');
const swapValuesInputs = document.getElementById('swapValuesInputs');
const swapIndicesCount = document.getElementById('swapIndicesCount');
const confirmSwapIndicesCountBtn = document.getElementById('confirmSwapIndicesCountBtn');
const swapIndicesInputs = document.getElementById('swapIndicesInputs');
const stableSortBtn = document.getElementById('stableSortBtn');
// Add with other DOM elements
const subarraySumInput = document.getElementById('subarraySumInput');
const findSubarraySumBtn = document.getElementById('findSubarraySumBtn');
const generateAllSubarraysWithSumBtn = document.getElementById('generateAllSubarraysWithSumBtn');
// Add with other DOM elements
const twoPointerTraverseBtn = document.getElementById('twoPointerTraverseBtn');
// Add with other DOM elements
const sortAscBtn = document.getElementById('sortAscBtn');
const sortDescBtn = document.getElementById('sortDescBtn');
    // Add with other input elements
const occurrenceElement = document.getElementById('occurrenceElement');
const occurrenceElementLast = document.getElementById('occurrenceElementLast');
const occurrenceElementAll = document.getElementById('occurrenceElementAll');
// Add with other button elements
const findFirstOccurrenceBtn = document.getElementById('findFirstOccurrenceBtn');
const findLastOccurrenceBtn = document.getElementById('findLastOccurrenceBtn');
const findAllOccurrencesBtn = document.getElementById('findAllOccurrencesBtn');
// Add with other input elements
const deleteFirstOccurrence = document.getElementById('deleteFirstOccurrence');
const deleteAllOccurrences = document.getElementById('deleteAllOccurrences');
// Add with other button elements
const deleteFirstOccurrenceBtn = document.getElementById('deleteFirstOccurrenceBtn');
const deleteAllOccurrencesBtn = document.getElementById('deleteAllOccurrencesBtn');
const removeDuplicatesInPlaceBtn = document.getElementById('removeDuplicatesInPlaceBtn');
const removeDuplicatesKeepOneBtn = document.getElementById('removeDuplicatesKeepOneBtn');
// Add with other DOM elements
const checkSortedBtn = document.getElementById('checkSortedBtn');
const partialSortBtn = document.getElementById('partialSortBtn');
const partialSortInputGroup = document.getElementById('partialSortInputGroup');
const partialSortCount = document.getElementById('partialSortCount');
const confirmPartialSortBtn = document.getElementById('confirmPartialSortBtn');
const cancelPartialSortBtn = document.getElementById('cancelPartialSortBtn');
// Add with other DOM elements
const sortSubarrayStart = document.getElementById('sortSubarrayStart');
const sortSubarrayEnd = document.getElementById('sortSubarrayEnd');
const sortSubarrayBtn = document.getElementById('sortSubarrayBtn');
// Add with other DOM elements
const mergeSortedArraysBtn = document.getElementById('mergeSortedArraysBtn');
const mergeArraysGroup = document.getElementById('mergeArraysGroup');
const firstArraySizeInput = document.getElementById('firstArraySize');
const secondArraySizeInput = document.getElementById('secondArraySize');
const confirmFirstArraySizeBtn = document.getElementById('confirmFirstArraySizeBtn');
const confirmSecondArraySizeBtn = document.getElementById('confirmSecondArraySizeBtn');
const firstArrayInputs = document.getElementById('firstArrayInputs');
const secondArrayInputs = document.getElementById('secondArrayInputs');
const performMergeBtn = document.getElementById('performMergeBtn');
const cancelMergeBtn = document.getElementById('cancelMergeBtn');
// Add with other DOM elements
const fixedWindowSize = document.getElementById('fixedWindowSize');
const fixedWindowBtn = document.getElementById('fixedWindowBtn');
const variableWindowSum = document.getElementById('variableWindowSum');
const variableWindowBtn = document.getElementById('variableWindowBtn');
// Add with other DOM elements
const twoPointerSortBtn = document.getElementById('twoPointerSortBtn');
const kadaneAlgorithmBtn = document.getElementById('kadaneAlgorithmBtn');
const subarrayInput = document.getElementById('subarrayInput');
const countSubarraysBtn = document.getElementById('countSubarraysBtn');
const generateSubarraysBtn = document.getElementById('generateSubarraysBtn');
const subarraysResults = document.getElementById('subarraysResults');
const subarrayCount = document.getElementById('subarrayCount');
const subarraysList = document.getElementById('subarraysList');
// Add with other DOM elements
const rearrangePositiveNegativeBtn = document.getElementById('rearrangePositiveNegativeBtn');
// Add with other DOM elements
const segregateEvenOddBtn = document.getElementById('segregateEvenOddBtn');
// Add with other button elements
const firstNonRepeatingBtn = document.getElementById('firstNonRepeatingBtn');
const findUniqueElementsBtn = document.getElementById('findUniqueElementsBtn');
// Add with other DOM elements
const findMajorityElementBtn = document.getElementById('findMajorityElementBtn');
// Add with other DOM elements
const sortDutchNationalFlagBtn = document.getElementById('sortDutchNationalFlagBtn');
// Add with other DOM elements
const shiftDeleteIndex = document.getElementById('shiftDeleteIndex');
const shiftLeftAfterDeleteBtn = document.getElementById('shiftLeftAfterDeleteBtn');
// Add with other DOM elements
const findPivotBtn = document.getElementById('findPivotBtn');
// Add with other DOM elements
const rotatedSearchElement = document.getElementById('rotatedSearchElement');
const rotatedSearchBtn = document.getElementById('rotatedSearchBtn');
// Add with other DOM elements
// Add with other DOM elements
const apFirstTerm = document.getElementById('apFirstTerm');
const apCommonDiff = document.getElementById('apCommonDiff');
const apNumTerms = document.getElementById('apNumTerms');
const gpFirstTerm = document.getElementById('gpFirstTerm');
const gpCommonRatio = document.getElementById('gpCommonRatio');
const gpNumTerms = document.getElementById('gpNumTerms');
const createAPBtn = document.getElementById('createAPBtn');
const createGPBtn = document.getElementById('createGPBtn');
// Add these DOM elements with other elements
const kthElementInput = document.getElementById('kthElementInput');
const kthSmallestBtn = document.getElementById('kthSmallestBtn');
const kthLargestBtn = document.getElementById('kthLargestBtn');
// Add these DOM elements with other elements
const selectionSortBtn = document.getElementById('selectionSortBtn');
const insertionSortBtn = document.getElementById('insertionSortBtn');
// Add with other DOM elements
const cyclicShiftLeftBtn = document.getElementById('cyclicShiftLeftBtn');
const cyclicShiftRightBtn = document.getElementById('cyclicShiftRightBtn');
const cyclicShiftInputGroup = document.getElementById('cyclicShiftInputGroup');
const cyclicShiftPositionsInput = document.getElementById('cyclicShiftPositions');
const confirmCyclicShiftBtn = document.getElementById('confirmCyclicShiftBtn');
const cancelCyclicShiftBtn = document.getElementById('cancelCyclicShiftBtn');
// Add this with other DOM elements
const inPlaceNegationBtn = document.getElementById('inPlaceNegationBtn');
// Add these DOM elements with other elements
const findNBy3ElementsBtn = document.getElementById('findNBy3ElementsBtn');
const nextGreaterElementBtn = document.getElementById('nextGreaterElementBtn');
// Add with other event listeners
const shallowCopyBtn = document.getElementById('shallowCopyBtn');
const shallowCopyCount = document.getElementById('shallowCopyCount');
const shallowCopyInputGroup = document.getElementById('shallowCopyInputGroup');
const shallowCopyInputs = document.getElementById('shallowCopyInputs');
const confirmShallowCopyBtn = document.getElementById('confirmShallowCopyBtn');
const cancelShallowCopyBtn = document.getElementById('cancelShallowCopyBtn');
// Add with other DOM elements
const inPlaceMergeSortBtn = document.getElementById('inPlaceMergeSortBtn');
// Add with other DOM elements
const insertSortedBtn = document.getElementById('insertSortedBtn');
const insertSortedGroup = document.getElementById('insertSortedGroup');
const insertSortedCountInput = document.getElementById('insertSortedCount');
const confirmInsertSortedCountBtn = document.getElementById('confirmInsertSortedCountBtn');
const insertSortedInputs = document.getElementById('insertSortedInputs');
const performInsertSortedBtn = document.getElementById('performInsertSortedBtn');
const cancelInsertSortedBtn = document.getElementById('cancelInsertSortedBtn');
// Add with other DOM elements
const randomArraySize = document.getElementById('randomArraySize');
const generateRandomArrayBtn = document.getElementById('generateRandomArrayBtn');
// DOM Elements
const customComparatorSortBtn = document.getElementById('customComparatorSortBtn');
const customComparatorContainer = document.getElementById('customComparatorContainer');
const dictionaryName = document.getElementById('dictionaryName');
const createDictionaryBtn = document.getElementById('createDictionaryBtn');
const dictionaryStructureSection = document.getElementById('dictionaryStructureSection');
const fieldCount = document.getElementById('fieldCount');
const confirmFieldCountBtn = document.getElementById('confirmFieldCountBtn');
const fieldDefinitions = document.getElementById('fieldDefinitions');
const dataEntrySection = document.getElementById('dataEntrySection');
const dataEntryForm = document.getElementById('dataEntryForm');
const addRecordBtn = document.getElementById('addRecordBtn');
const finishDataEntryBtn = document.getElementById('finishDataEntryBtn');
const dictionaryOperationsSection = document.getElementById('dictionaryOperationsSection');
const updateDictionaryBtn = document.getElementById('updateDictionaryBtn');
const dropDictionaryBtn = document.getElementById('dropDictionaryBtn');
const sortFieldSelect = document.getElementById('sortFieldSelect');
const sortOrderSelect = document.getElementById('sortOrderSelect');
const performSortBtn = document.getElementById('performSortBtn');
const dictionaryDisplaySection = document.getElementById('dictionaryDisplaySection');
const dictionaryTableContainer = document.getElementById('dictionaryTableContainer');
const dictionaryTableHeader = document.getElementById('dictionaryTableHeader');
const dictionaryTableBody = document.getElementById('dictionaryTableBody');
const sortVisualizationSection = document.getElementById('sortVisualizationSection');
const sortAlgorithmExplanation = document.getElementById('sortAlgorithmExplanation');
const sortExplanationText = document.getElementById('sortExplanationText');
const sortStepsContainer = document.getElementById('sortStepsContainer');
const resetAfterSortBtn = document.getElementById('resetAfterSortBtn');
const cancelCustomSortBtn = document.getElementById('cancelCustomSortBtn');
// Add with other event listeners
const sortEvenBeforeOddBtn = document.getElementById('sortEvenBeforeOddBtn');
const sortByAbsoluteValueBtn = document.getElementById('sortByAbsoluteValueBtn');
// Add with other DOM elements
const popFirstBtn = document.getElementById('popFirstBtn');
const shiftRightInsertBtn = document.getElementById('shiftRightInsertBtn');
const shiftRightInsertGroup = document.getElementById('shiftRightInsertGroup');
const insertShiftIndex = document.getElementById('insertShiftIndex');
const insertShiftValue = document.getElementById('insertShiftValue');
const confirmShiftInsertBtn = document.getElementById('confirmShiftInsertBtn');
const cancelShiftInsertBtn = document.getElementById('cancelShiftInsertBtn');
// Add with other DOM elements
const tripletSumInput = document.getElementById('tripletSumInput');
const quadrupletSumInput = document.getElementById('quadrupletSumInput');
const findTripletsBtn = document.getElementById('findTripletsBtn');
const findQuadrupletsBtn = document.getElementById('findQuadrupletsBtn');
// Add with other DOM elements
const equilibriumPointBtn = document.getElementById('equilibriumPointBtn');
// Add with other DOM elements
const containerWithMostWaterBtn = document.getElementById('containerWithMostWaterBtn');
const trappingRainWaterBtn = document.getElementById('trappingRainWaterBtn');
// Add with other DOM elements
const twoSumBtn = document.getElementById('twoSumBtn');
const twoSumInputGroup = document.getElementById('twoSumInputGroup');
const twoSumTargetInput = document.getElementById('twoSumTarget');
const confirmTwoSumBtn = document.getElementById('confirmTwoSumBtn');
const cancelTwoSumBtn = document.getElementById('cancelTwoSumBtn');
// Add with other DOM elements
const findGcdBtn = document.getElementById('findGcdBtn');
const findLcmBtn = document.getElementById('findLcmBtn');
// Add with other DOM elements
const primeSieveBtn = document.getElementById('primeSieveBtn');
// Add with other DOM elements
const substringInput = document.getElementById('substringInput');
const findLongestSubstringBtn = document.getElementById('findLongestSubstringBtn');
const longestSubstringResults = document.getElementById('longestSubstringResults');
const longestSubstringLength = document.getElementById('longestSubstringLength');
const longestSubstringValue = document.getElementById('longestSubstringValue');
const longestSubstringSteps = document.getElementById('longestSubstringSteps');
// Add with other DOM elements
const subarrayProductK = document.getElementById('subarrayProductK');
const subarrayProductBtn = document.getElementById('subarrayProductBtn');
// Add with other DOM elements
const leaderInArrayBtn = document.getElementById('leaderInArrayBtn');
// Add with other DOM elements
const jumpGameBtn = document.getElementById('jumpGameBtn');
// Add with other DOM elements
const bestTimeStockBtn = document.getElementById('bestTimeStockBtn');
// Add with other DOM elements
const findSubarrayNearZeroBtn = document.getElementById('findSubarrayNearZeroBtn');
// Add with other DOM elements
const minWindowSubstringBtn = document.getElementById('minWindowSubstringBtn');
const minWindowGroup = document.getElementById('minWindowGroup');
const mainStringInput = document.getElementById('mainStringInput');
const targetStringInput = document.getElementById('targetStringInput');
const performMinWindowBtn = document.getElementById('performMinWindowBtn');
const cancelMinWindowBtn = document.getElementById('cancelMinWindowBtn');
// Add with other DOM elements
const kConsecutiveSize = document.getElementById('kConsecutiveSize');
const maxKConsecutiveBtn = document.getElementById('maxKConsecutiveBtn');
const minKConsecutiveBtn = document.getElementById('minKConsecutiveBtn');
// Add with other DOM elements
const rearrangeMinMaxBtn = document.getElementById('rearrangeMinMaxBtn');
// Add with other DOM elements
const nextPermutationBtn = document.getElementById('nextPermutationBtn');
// Add with other DOM elements
const longestConsecutiveSequenceBtn = document.getElementById('longestConsecutiveSequenceBtn');
const maxConsecutiveOnesBtn = document.getElementById('maxConsecutiveOnesBtn');
// Add with other DOM elements
const mergeIntervalsBtn = document.getElementById('mergeIntervalsBtn');
// Add with other DOM elements
// Union & Intersection DOM Elements
const unionIntersectionGroup = document.getElementById('setOperationsGroup');
const numArraysUnionIntersection = document.getElementById('numArrays');
const confirmNumArraysUnionIntersectionBtn = document.getElementById('confirmNumArraysBtn');
const unionIntersectionInputs = document.getElementById('setArraysInputs');
const performUnionIntersectionBtn = document.getElementById('performSetOperationBtn');
const cancelUnionIntersectionBtn = document.getElementById('cancelSetOperationBtn');

// Union & Intersection Operation Buttons
const unionArraysBtn = document.getElementById('unionArraysBtn');
const intersectionArraysBtn = document.getElementById('intersectionArraysBtn');

// Set Difference & Symmetric Difference DOM Elements
const diffSymDiffGroup = document.getElementById('setOperationsGroup2'); // Changed ID
const numArraysDiffSymDiff = document.getElementById('numArrays2'); // Changed ID
const confirmNumArraysDiffSymDiffBtn = document.getElementById('confirmNumArraysBtn2'); // Changed ID
const diffSymDiffInputs = document.getElementById('setArraysInputs2'); // Changed ID
const performDiffSymDiffBtn = document.getElementById('performSetOperationBtn2'); // Changed ID
const cancelDiffSymDiffBtn = document.getElementById('cancelSetOperationBtn2'); // Changed ID

// Set Difference & Symmetric Difference Operation Buttons
const setDifferenceBtn = document.getElementById('setDifferenceBtn');
const symmetricDifferenceBtn = document.getElementById('symmetricDifferenceBtn');

// Add with other DOM elements for subset/superset
const checkSubsetBtn = document.getElementById('checkSubsetBtn');
const checkSupersetBtn = document.getElementById('checkSupersetBtn');
const subsetSupersetGroup = document.getElementById('subsetSupersetGroup');
const subsetSupersetTitle = document.getElementById('subsetSupersetTitle');
const numArraysCompInput = document.getElementById('numArraysComp');
const confirmNumArraysCompBtn = document.getElementById('confirmNumArraysBtn'); // Renamed
const arraySizeInputsComp = document.getElementById('arraySizeInputsComp');
const arrayElementsInputsComp = document.getElementById('arrayElementsInputsComp');
const performSubsetSupersetBtn = document.getElementById('performSubsetSupersetBtn');
const cancelSubsetSupersetBtn = document.getElementById('cancelSubsetSupersetBtn');
// Add these with other DOM elements
const checkSubsetCompBtn = document.getElementById('checkSubsetCompBtn');
const checkSupersetCompBtn = document.getElementById('checkSupersetCompBtn');
const subsetCompInputGroup = document.getElementById('subsetCompInputGroup');
const supersetCompInputGroup = document.getElementById('supersetCompInputGroup');
const numArraysSubsetComp = document.getElementById('numArraysSubsetComp');
const numArraysSupersetComp = document.getElementById('numArraysSupersetComp');
const confirmNumArraysSubsetCompBtn = document.getElementById('confirmNumArraysSubsetCompBtn');
const confirmNumArraysSupersetCompBtn = document.getElementById('confirmNumArraysSupersetCompBtn');
const subsetCompArraysInputs = document.getElementById('subsetCompArraysInputs');
const supersetCompArraysInputs = document.getElementById('supersetCompArraysInputs');
const performSubsetCompBtn = document.getElementById('performSubsetCompBtn');
const performSupersetCompBtn = document.getElementById('performSupersetCompBtn');
const cancelSubsetCompBtn = document.getElementById('cancelSubsetCompBtn');
const cancelSupersetCompBtn = document.getElementById('cancelSupersetCompBtn');
// Add with other DOM elements
const memoryAddress = document.getElementById('memoryAddress');
// Add with other DOM elements
const comparisonValue = document.getElementById('comparisonValue');
const comparisonValueLess = document.getElementById('comparisonValueLess');
const findFirstGreaterBtn = document.getElementById('findFirstGreaterBtn');
const findLastLessBtn = document.getElementById('findLastLessBtn');
// DOM elements for statistical operations
const opsCovarianceBtn = document.getElementById('findCovarianceBtn');
const opsCorrelationBtn = document.getElementById('findCorrelationBtn');
const opsInputGroup = document.getElementById('covarianceCorrelationGroup');
const opsArrayCountInput = document.getElementById('opsArrayCountInput');
const opsConfirmBtn = document.getElementById('opsConfirmArrayCountBtn');
const opsArrayDetailsContainer = document.getElementById('opsArrayDetailsContainer');
const opsPerformBtn = document.getElementById('opsPerformOperationBtn');
const opsCancelBtn = document.getElementById('opsCancelOperationBtn');
const opsTitle = document.getElementById('opsTitle');
// Add with other DOM elements
const elementWiseMaxBtnop = document.getElementById('elementWiseMaxBtnop');
const elementWiseMinBtnop = document.getElementById('elementWiseMinBtnop');
const elementWiseGroupop = document.getElementById('elementWiseGroupop');
const firstArraySizeElementWiseop = document.getElementById('firstArraySizeElementWiseop');
const secondArraySizeElementWiseop = document.getElementById('secondArraySizeElementWiseop');
const confirmFirstArraySizeElementWiseBtnop = document.getElementById('confirmFirstArraySizeElementWiseBtnop');
const confirmSecondArraySizeElementWiseBtnop = document.getElementById('confirmSecondArraySizeElementWiseBtnop');
const firstArrayInputsElementWiseop = document.getElementById('firstArrayInputsElementWiseop');
const secondArrayInputsElementWiseop = document.getElementById('secondArrayInputsElementWiseop');
const performElementWiseBtnop = document.getElementById('performElementWiseBtnop');
const cancelElementWiseBtnop = document.getElementById('cancelElementWiseBtnop');
// Add with other DOM elements
const logicalAndBtn = document.getElementById('logicalAndBtn');
const logicalOrBtn = document.getElementById('logicalOrBtn');
const logicalOperationsGroup = document.getElementById('logicalOperationsGroup');
const logicalArraysCountInput = document.getElementById('logicalArraysCount');
const confirmArraysCountBtn = document.getElementById('confirmArraysCountBtn');
const arraysSizeInputs = document.getElementById('arraysSizeInputs');
const arraysElementsInputs = document.getElementById('arraysElementsInputs');
const performLogicalOperationBtn = document.getElementById('performLogicalOperationBtn');
const cancelLogicalOperationBtn = document.getElementById('cancelLogicalOperationBtn');
// Add with other DOM elements
const calculateStdDevBtn = document.getElementById('calculateStdDevBtn');
const calculateVarianceBtn = document.getElementById('calculateVarianceBtn');
// Add with other DOM elements
const scalarValue = document.getElementById('scalarValue');
const scalarValueSubtract = document.getElementById('scalarValueSubtract');
const scalarValueMultiply = document.getElementById('scalarValueMultiply');
const scalarValueDivide = document.getElementById('scalarValueDivide');
const addScalarBtn = document.getElementById('addScalarBtn');
const subtractScalarBtn = document.getElementById('subtractScalarBtn');
const multiplyScalarBtn = document.getElementById('multiplyScalarBtn');
const divideScalarBtn = document.getElementById('divideScalarBtn');
// Add with other button elements
const calcSinBtn = document.getElementById('calcSinBtn');
const calcCosBtn = document.getElementById('calcCosBtn');
const calcTanBtn = document.getElementById('calcTanBtn');
// Add with other DOM elements
const modeElements = document.getElementById('modeElements');
// Add with other DOM elements
const findRangeBtn = document.getElementById('findRangeBtn');
// Add with other button elements
const calculateExponentialBtn = document.getElementById('calculateExponentialBtn');
const calculateNaturalLogBtn = document.getElementById('calculateNaturalLogBtn');
const calculateLog10Btn = document.getElementById('calculateLog10Btn');
// Add with other DOM elements
const stockSpanBtn = document.getElementById('stockSpanBtn');
// Add with other DOM elements
const maxPairAndOrBtn = document.getElementById('maxPairAndOrBtn');
// Add with other DOM elements
const largestRectangleHistogramBtn = document.getElementById('largestRectangleHistogramBtn');
// Add with other DOM elements
const fruitIntoBasketsBtn = document.getElementById('fruitIntoBasketsBtn');
// Add with other DOM elements
const addArraysElementWiseBtn = document.getElementById('addArraysElementWiseBtn');
const subtractArraysElementWiseBtn = document.getElementById('subtractArraysElementWiseBtn');
const multiplyArraysElementWiseBtn = document.getElementById('multiplyArraysElementWiseBtn');
const divideArraysElementWiseBtn = document.getElementById('divideArraysElementWiseBtn');
const modulusArraysElementWiseBtn = document.getElementById('modulusArraysElementWiseBtn');
const elementWiseOperationGroup = document.getElementById('elementWiseOperationGroup');
const elementWiseFirstArraySizeInput = document.getElementById('elementWiseFirstArraySize');
const elementWiseSecondArraySizeInput = document.getElementById('elementWiseSecondArraySize');
const confirmElementWiseFirstArraySizeBtn = document.getElementById('confirmElementWiseFirstArraySizeBtn');
const confirmElementWiseSecondArraySizeBtn = document.getElementById('confirmElementWiseSecondArraySizeBtn');
const elementWiseFirstArrayInputs = document.getElementById('elementWiseFirstArrayInputs');
const elementWiseSecondArrayInputs = document.getElementById('elementWiseSecondArrayInputs');
const performElementWiseOperationBtn = document.getElementById('performElementWiseOperationBtn');
const cancelElementWiseOperationBtn = document.getElementById('cancelElementWiseOperationBtn');
// Add with other DOM elements
const logicalNotBtn = document.getElementById('logicalNotBtn');
const logicalXorBtn = document.getElementById('logicalXorBtn');
const logicalNotGroup = document.getElementById('logicalNotGroup');
const logicalXorGroup = document.getElementById('logicalXorGroup');
const logicalNotSize = document.getElementById('logicalNotSize');
const confirmLogicalNotSizeBtn = document.getElementById('confirmLogicalNotSizeBtn');
const logicalNotInputs = document.getElementById('logicalNotInputs');
const cancelLogicalNotBtn = document.getElementById('cancelLogicalNotBtn');
const logicalXorArrayCount = document.getElementById('logicalXorArrayCount');
const confirmLogicalXorArrayCountBtn = document.getElementById('confirmLogicalXorArrayCountBtn');
const logicalXorSizeInputs = document.getElementById('logicalXorSizeInputs');
const logicalXorElementInputs = document.getElementById('logicalXorElementInputs');
const cancelLogicalXorBtn = document.getElementById('cancelLogicalXorBtn');
// Add with other DOM elements
const transformNonDecreasingBtn = document.getElementById('transformNonDecreasingBtn');
// Add with other DOM elements - USING UNIQUE NAMES
const minFlipsOrBtn = document.getElementById('minFlipsOrBtn');
const minFlipsAndBtn = document.getElementById('minFlipsAndBtn');
const minFlipsInputGroup = document.getElementById('minFlipsInputGroup');
const minFlipsTitle = document.getElementById('minFlipsTitle');
const numArraysInputField = document.getElementById('numArraysInput'); // Changed from numArraysInput
const confirmNumArraysButton = document.getElementById('confirmNumArraysBtn'); // Changed from confirmNumArraysBtn
const arraySizeInputsContainer = document.getElementById('arraySizeInputs'); // Changed from arraySizeInputs
const arrayElementsInputsContainer = document.getElementById('arrayElementsInputs'); // Changed from arrayElementsInputs
const performMinFlipsOperationBtn = document.getElementById('performMinFlipsBtn'); // Changed from performMinFlipsBtn
const cancelMinFlipsOperationBtn = document.getElementById('cancelMinFlipsBtn'); // Changed from cancelMinFlipsBtn
// Add with other DOM elements
const findMaxAbsDiffBtn = document.getElementById('findMaxAbsDiffBtn');
// Add with other DOM elements
const maxCircularSubarrayBtn = document.getElementById('maxCircularSubarrayBtn');
// Add with other DOM elements
const wiggleSortIIBtn = document.getElementById('wiggleSortIIBtn');
// Add with other DOM elements
const maxDistanceSameElementsBtn = document.getElementById('maxDistanceSameElementsBtn');
// Add with other DOM elements
const pairDifferenceK = document.getElementById('pairDifferenceK');
const countPairsWithDifferenceBtn = document.getElementById('countPairsWithDifferenceBtn');
// Add with other DOM elements
const minSwapsK = document.getElementById('minSwapsK');
const minSwapsBtn = document.getElementById('minSwapsBtn');
// Add with other DOM elements
const missingRepeatingMethod = document.getElementById('missingRepeatingMethod');
const findMissingRepeatingBtn = document.getElementById('findMissingRepeatingBtn');
// Add with other DOM elements
const findFirstRepeatingBtn = document.getElementById('findFirstRepeatingBtn');
// Add with other DOM elements
const conditionalWhereBtn = document.getElementById('conditionalWhereBtn');
const multiConditionSelectBtn = document.getElementById('multiConditionSelectBtn');
const piecewiseEvaluateBtn = document.getElementById('piecewiseEvaluateBtn');
const conditionalOperationsGroup = document.getElementById('conditionalOperationsGroup');
const arraySizesGroup = document.getElementById('arraySizesGroup');
const arrayElementsGroup = document.getElementById('arrayElementsGroup');
const conditionGroup = document.getElementById('conditionGroup');
const arraySize1 = document.getElementById('arraySize1');
const arraySize2 = document.getElementById('arraySize2');
const confirmArraySizesBtn = document.getElementById('confirmArraySizesBtn');
const array1Inputs = document.getElementById('array1Inputs');
const array2Inputs = document.getElementById('array2Inputs');
const conditionOperator = document.getElementById('conditionOperator');
const conditionValue = document.getElementById('conditionValue');
const confirmConditionBtn = document.getElementById('confirmConditionBtn');
const cancelConditionalBtn = document.getElementById('cancelConditionalBtn');
// Add these with other DOM elements
const previousGreaterBtn = document.getElementById('previousGreaterBtn');
const previousSmallerBtn = document.getElementById('previousSmallerBtn');
// Add with other DOM elements
const predicateCondition = document.getElementById('predicateCondition');
const findByPredicateBtn = document.getElementById('findByPredicateBtn');
// Add with other DOM elements
const convertTo2DBtn = document.getElementById('convertTo2DBtn');
// Add with other DOM elements
const getDataTypeBtn = document.getElementById('getDataTypeBtn');
const createTypedArrayBtn = document.getElementById('createTypedArrayBtn');
const convertToListBtn = document.getElementById('convertToListBtn');
const dataTypeInputGroup = document.getElementById('dataTypeInputGroup');
const typedArraySize = document.getElementById('typedArraySize');
const dataTypeSelect = document.getElementById('dataTypeSelect');
const confirmDataTypeBtn = document.getElementById('confirmDataTypeBtn');
const cancelDataTypeBtn = document.getElementById('cancelDataTypeBtn');
// Add with other DOM elements
const shuffleElementsBtn = document.getElementById('shuffleElementsBtn');
// Add with other DOM elements
const binCount = document.getElementById('binCount');
const binWidth = document.getElementById('binWidth');
const binIntervalsBtn = document.getElementById('binIntervalsBtn');
const binByWidthBtn = document.getElementById('binByWidthBtn');
// Add with other DOM elements
const ufuncSelect = document.getElementById('ufuncSelect');
const applyUfuncBtn = document.getElementById('applyUfuncBtn');
const ufuncParams = document.getElementById('ufuncParams');
const clampLow = document.getElementById('clampLow');
const clampHigh = document.getElementById('clampHigh');
const euclidRef = document.getElementById('euclidRef');
const bitwiseOperand = document.getElementById('bitwiseOperand');
const leakyReluAlpha = document.getElementById('leakyReluAlpha');
// Stock Market Operations DOM Elements
const stockPricesInput = document.getElementById('stockPricesInput');
const loadStockPricesBtn = document.getElementById('loadStockPricesBtn');
const dailyReturnsBtn = document.getElementById('dailyReturnsBtn');
const logReturnsBtn = document.getElementById('logReturnsBtn');
const cumulativeReturnsBtn = document.getElementById('cumulativeReturnsBtn');
const totalReturnBtn = document.getElementById('totalReturnBtn');
const priceDifferenceBtn = document.getElementById('priceDifferenceBtn');
const priceMomentumBtn = document.getElementById('priceMomentumBtn');
const rateOfChangeBtn = document.getElementById('rateOfChangeBtn');
const gapAnalysisBtn = document.getElementById('gapAnalysisBtn');
const intradayGainBtn = document.getElementById('intradayGainBtn');
// Add these with your existing stock market variables
const smaBtn = document.getElementById('smaBtn');
const emaBtn = document.getElementById('emaBtn');
const macdBtn = document.getElementById('macdBtn');
const macdSignalBtn = document.getElementById('macdSignalBtn');
const bollingerMiddleBtn = document.getElementById('bollingerMiddleBtn');
const bollingerUpperBtn = document.getElementById('bollingerUpperBtn');
// Add with other DOM elements
const axisFunctionSelect = document.getElementById('axisFunctionSelect');
const applyAxisBtn = document.getElementById('applyAxisBtn');
const customFunctionGroup = document.getElementById('customFunctionGroup');
const customFunction = document.getElementById('customFunction');
const matrixDimensionsGroup = document.getElementById('matrixDimensionsGroup');
const matrixRowsInput = document.getElementById('matrixRows');
const matrixColsInput = document.getElementById('matrixCols');
const createMatrixBtn = document.getElementById('createMatrixBtn');
// Add with other DOM elements
const findMinIndexBtn = document.getElementById('findMinIndexBtn');
const findMaxIndexBtn = document.getElementById('findMaxIndexBtn');
const findNSmallestBtn = document.getElementById('findNSmallestBtn');
const findNLargestBtn = document.getElementById('findNLargestBtn');
const nValueInputGroup = document.getElementById('nValueInputGroup');
const nValueInput = document.getElementById('nValueInput');
const confirmNValueBtn = document.getElementById('confirmNValueBtn');
const cancelNValueBtn = document.getElementById('cancelNValueBtn');
// Add with other DOM elements
const parenthesesInput = document.getElementById('parenthesesInput');
const validParenthesesBtn = document.getElementById('validParenthesesBtn');
// Add with other DOM elements
// Add with other DOM elements
const animationPalindromeBtn = document.getElementById('animationPalindromeBtn');
const designAnagramsBtn = document.getElementById('designAnagramsBtn');
// Add with other DOM elements
const rangeSumStart = document.getElementById('rangeSumStart');
const rangeSumEnd = document.getElementById('rangeSumEnd');
const rangeSumQueryBtn = document.getElementById('rangeSumQueryBtn');
// Add with other DOM elements
const dailyTemperaturesBtn = document.getElementById('dailyTemperaturesBtn');
// Add with other DOM elements
const firstLastTarget = document.getElementById('firstLastTarget');
const findFirstLastBtn = document.getElementById('findFirstLastBtn');
// Add with other DOM elements
const palindromeInput = document.getElementById('palindromeInput');
const longestPalindromeInput = document.getElementById('longestPalindromeInput');
const findPalindromicSubstringsBtn = document.getElementById('findPalindromicSubstringsBtn');
const findLongestPalindromicSubstringBtn = document.getElementById('findLongestPalindromicSubstringBtn');
// Add these with other DOM elements
const wildcardPatternBtn = document.getElementById('wildcardPatternBtn');
const regexPatternBtn = document.getElementById('regexPatternBtn');
const patternInputSection = document.getElementById('patternInputSection');
const inputText = document.getElementById('inputText');
const inputPattern = document.getElementById('inputPattern');
const executePatternBtn = document.getElementById('executePatternBtn');
const cancelPatternBtn = document.getElementById('cancelPatternBtn');
const patternTitleLabel = document.getElementById('patternTitleLabel');
// Add with other DOM elements
const combinationSumBtn = document.getElementById('combinationSumBtn');
const subsetsBtn = document.getElementById('subsetsBtn');
const combinationSumGroup = document.getElementById('combinationSumGroup');
const combinationSumTarget = document.getElementById('combinationSumTarget');
const confirmCombinationSumBtn = document.getElementById('confirmCombinationSumBtn');
const cancelCombinationSumBtn = document.getElementById('cancelCombinationSumBtn');
// Add with other DOM elements
const longestValidParenthesesBtn = document.getElementById('longestValidParenthesesBtn');
const distinctSubsequencesBtn = document.getElementById('distinctSubsequencesBtn');
const parenthesesInputGroup = document.getElementById('parenthesesInputGroup');
const subsequencesInputGroup = document.getElementById('subsequencesInputGroup');
const lvpInput = document.getElementById('lvpInput');
const dsMainStringInput = document.getElementById('dsMainStringInput');
const dsTargetStringInput = document.getElementById('dsTargetStringInput');
const confirmParenthesesBtn = document.getElementById('confirmParenthesesBtn');
const cancelParenthesesBtn = document.getElementById('cancelParenthesesBtn');
const confirmSubsequencesBtn = document.getElementById('confirmSubsequencesBtn');
const cancelSubsequencesBtn = document.getElementById('cancelSubsequencesBtn');
// Add with other DOM elements
const findWordConcatenationBtn = document.getElementById('findWordConcatenationBtn');
const wordConcatInputSection = document.getElementById('wordConcatInputSection');
const textStringInputField = document.getElementById('textStringInputField');
const searchWordsInputField = document.getElementById('searchWordsInputField');
const runWordConcatSearchBtn = document.getElementById('runWordConcatSearchBtn');
const stopWordConcatSearchBtn = document.getElementById('stopWordConcatSearchBtn');
// Add with other DOM elements
const countSmallerAfterSelfBtn = document.getElementById('countSmallerAfterSelfBtn');
// Add these with other DOM elements
const uglyNumberInput = document.getElementById('uglyNumberInput');
const checkUglyNumberBtn = document.getElementById('checkUglyNumberBtn');
const nthUglyNumberInput = document.getElementById('nthUglyNumberInput');
const findNthUglyNumberBtn = document.getElementById('findNthUglyNumberBtn');
const superUglyNInput = document.getElementById('superUglyNInput');
const superUglyPrimesInput = document.getElementById('superUglyPrimesInput');
const findSuperUglyNumberBtn = document.getElementById('findSuperUglyNumberBtn');
const uglyNumberOutput = document.getElementById('uglyNumberOutput');
// Add with other DOM elements
const findPerfectNumbersBtn = document.getElementById('findPerfectNumbersBtn');
const findArmstrongNumbersBtn = document.getElementById('findArmstrongNumbersBtn');
// Add with other DOM elements
const pascalRowNumber = document.getElementById('pascalRowNumber');
const pascalNumRows = document.getElementById('pascalNumRows');
const pascalSpecificRowBtn = document.getElementById('pascalSpecificRowBtn');
const pascalMultipleRowsBtn = document.getElementById('pascalMultipleRowsBtn');
// Add with other DOM elements
const randomPickWithWeightBtn = document.getElementById('randomPickWithWeightBtn');
// Add with other DOM elements
const generateRandomPointBtn = document.getElementById('generateRandomPointBtn');
// Add with other DOM elements
const consecutiveTargetSum = document.getElementById('consecutiveTargetSum');
const findConsecutiveSequencesBtn = document.getElementById('findConsecutiveSequencesBtn');
// Add with other DOM elements
const numberInput = document.getElementById('numberInput');
const convertToEnglishBtn = document.getElementById('convertToEnglishBtn');
const findDigitOneBtn = document.getElementById('findDigitOneBtn');
// Add with other button elements
const addDigitsBtn = document.getElementById('addDigitsBtn');
const happyNumberBtn = document.getElementById('happyNumberBtn');
// Add with other DOM elements
const excelColumnNumberBtn = document.getElementById('excelColumnNumberBtn');
// Add with other DOM elements
const numberToColumnTitleBtn = document.getElementById('numberToColumnTitleBtn');
// Stack DOM Elements (CHANGED: Updated peekBtn to stackPeekBtn)
const implementStackBtn = document.getElementById('implementStackBtn');
const stackImplementationGroup = document.getElementById('stackImplementationGroup');
const stackSizeInput = document.getElementById('stackSize');
const createStackBtn = document.getElementById('createStackBtn');
const stackOperations = document.getElementById('stackOperations');
const pushValue = document.getElementById('pushValue');
const pushBtn = document.getElementById('pushBtn');
const popCount = document.getElementById('popCount');
const popBtn = document.getElementById('popBtn');
const stackPeekBtn = document.getElementById('stackPeekBtn'); // CHANGED
const isFullBtn = document.getElementById('isFullBtn');
const isEmptyBtn = document.getElementById('isEmptyBtn');
const resetStackBtn = document.getElementById('resetStackBtn');
const stackInfo = document.getElementById('stackInfo');
const stackExplanation = document.getElementById('stackExplanation');
const stackSizeValue = document.getElementById('stackSizeValue');
const stackTopValue = document.getElementById('stackTopValue');
const stackStatus = document.getElementById('stackStatus');
// Add with other event listeners
const browserHistoryBtn = document.getElementById('browserHistoryBtn');
// Add with other DOM elements
const designOrderedStreamBtn = document.getElementById('designOrderedStreamBtn');
const orderedStreamGroup = document.getElementById('orderedStreamGroup');
const streamSize = document.getElementById('streamSize');
const streamIndex = document.getElementById('streamIndex');
const streamValue = document.getElementById('streamValue');
const insertIntoStreamBtn = document.getElementById('insertIntoStreamBtn');
const resetStreamBtn = document.getElementById('resetStreamBtn');
const currentPointer = document.getElementById('currentPointer');
const lastChunk = document.getElementById('lastChunk');
// Add with other DOM elements
// Add these DOM references with others
const compressStringBtn = document.getElementById('compressStringBtn');
const decodeRLEBtn = document.getElementById('decodeRLEBtn');
// Add with other DOM elements
const deltaEncodingBtn = document.getElementById('deltaEncodingBtn');
const bwtTransformBtn = document.getElementById('bwtTransformBtn');
const mtfTransformBtn = document.getElementById('mtfTransformBtn');
const deltaEncodingGroup = document.getElementById('deltaEncodingGroup');
const bwtGroup = document.getElementById('bwtGroup');
const mtfGroup = document.getElementById('mtfGroup');
const deltaArraySizeInput = document.getElementById('deltaArraySize');
const confirmDeltaSizeBtn = document.getElementById('confirmDeltaSizeBtn');
const deltaArrayInputs = document.getElementById('deltaArrayInputs');
const performDeltaEncodingBtn = document.getElementById('performDeltaEncodingBtn');
const cancelDeltaBtn = document.getElementById('cancelDeltaBtn');
const bwtString = document.getElementById('bwtString');
const bwtSentinel = document.getElementById('bwtSentinel');
const performBWTBtn = document.getElementById('performBWTBtn');
const cancelBWTBtn = document.getElementById('cancelBWTBtn');
const mtfString = document.getElementById('mtfString');
const performMTFBtn = document.getElementById('performMTFBtn');
const cancelMTFBtn = document.getElementById('cancelMTFBtn');
// Add with other DOM elements
const countAndSayBtn = document.getElementById('countAndSayBtn');
const stringCompressionBtn = document.getElementById('stringCompressionBtn');
const countAndSayGroup = document.getElementById('countAndSayGroup');
const stringCompressionGroup = document.getElementById('stringCompressionGroup');
const countAndSayTerms = document.getElementById('countAndSayTerms');
const stringToCompress = document.getElementById('stringToCompress');
const confirmCountAndSayBtn = document.getElementById('confirmCountAndSayBtn');
const confirmStringCompressionBtn = document.getElementById('confirmStringCompressionBtn');
const cancelCountAndSayBtn = document.getElementById('cancelCountAndSayBtn');
const cancelStringCompressionBtn = document.getElementById('cancelStringCompressionBtn');
// Add with other DOM elements
const stringsInput = document.getElementById('stringsInput');
const delimiterInput = document.getElementById('delimiterInput');
const encodeDecodeBtn = document.getElementById('encodeDecodeBtn');
const logCountInput = document.getElementById('logCount');
const setLogCountBtn = document.getElementById('setLogCountBtn');
const logInputs = document.getElementById('logInputs');
const reorderLogsBtn = document.getElementById('reorderLogsBtn');
// Pattern Search DOM Elements
const rabinKarpBtn = document.getElementById('rabinKarpBtn');
const zAlgorithmBtn = document.getElementById('zAlgorithmBtn');
const patternSearchGroup = document.getElementById('patternSearchGroup');
const patternAlgorithmTitle = document.getElementById('patternAlgorithmTitle');
const searchTextInput = document.getElementById('searchTextInput');
const searchPatternInput = document.getElementById('searchPatternInput');
const startPatternSearchBtn = document.getElementById('startPatternSearchBtn');
const cancelPatternSearchBtn = document.getElementById('cancelPatternSearchBtn');
// Add with other event listeners
const wordAbbrValidationBtn = document.getElementById('wordAbbrValidationBtn');
// Add Enter key support
const wordInput = document.getElementById('wordInput');
const abbrInput = document.getElementById('abbrInput');
// Add with other DOM elements
const shortestWordDistanceBtn = document.getElementById('shortestWordDistanceBtn');
const shortestWordDistanceGroup = document.getElementById('shortestWordDistanceGroup');
const wordArraySize = document.getElementById('wordArraySize');
const confirmWordArraySizeBtn = document.getElementById('confirmWordArraySizeBtn');
const wordArrayInputs = document.getElementById('wordArrayInputs');
const wordSearchInputs = document.getElementById('wordSearchInputs');
const word1Input = document.getElementById('word1Input');
const word2Input = document.getElementById('word2Input');
const findShortestDistanceBtn = document.getElementById('findShortestDistanceBtn');
const cancelShortestWordDistanceBtn = document.getElementById('cancelShortestWordDistanceBtn');
// Add with other DOM elements
const groupShiftedStringsBtn = document.getElementById('groupShiftedStringsBtn');
const flipGameBtn = document.getElementById('flipGameBtn');
const groupShiftedStringsGroup = document.getElementById('groupShiftedStringsGroup');
const flipGameGroup = document.getElementById('flipGameGroup');
const shiftedStringsSize = document.getElementById('shiftedStringsSize');
const confirmShiftedStringsSizeBtn = document.getElementById('confirmShiftedStringsSizeBtn');
const shiftedStringsInputs = document.getElementById('shiftedStringsInputs');
const performGroupShiftedStringsBtn = document.getElementById('performGroupShiftedStringsBtn');
const cancelGroupShiftedStringsBtn = document.getElementById('cancelGroupShiftedStringsBtn');
const flipGameInput = document.getElementById('flipGameInput');
const performFlipGameBtn = document.getElementById('performFlipGameBtn');
const cancelFlipGameBtn = document.getElementById('cancelFlipGameBtn');
// Add with other event listeners
const nimGameBtn = document.getElementById('nimGameBtn');
const nimGameGroup = document.getElementById('nimGameGroup');
const nimArraySizeInput = document.getElementById('nimArraySize');
const confirmNimSizeBtn = document.getElementById('confirmNimSizeBtn');
const nimPilesInputs = document.getElementById('nimPilesInputs');
const playNimGameBtn = document.getElementById('playNimGameBtn');
const cancelNimGameBtn = document.getElementById('cancelNimGameBtn');
// Add with other DOM elements
const maxChoosableInteger = document.getElementById('maxChoosableInteger');
const desiredTotal = document.getElementById('desiredTotal');
const canIWinBtn = document.getElementById('canIWinBtn');
// Add with other DOM elements
const predictWinnerBtn = document.getElementById('predictWinnerBtn');
const predictWinnerGroup = document.getElementById('predictWinnerGroup');
const predictWinnerSizeInput = document.getElementById('predictWinnerSize');
const confirmPredictWinnerSizeBtn = document.getElementById('confirmPredictWinnerSizeBtn');
const predictWinnerInputs = document.getElementById('predictWinnerInputs');
const performPredictWinnerBtn = document.getElementById('performPredictWinnerBtn');
const cancelPredictWinnerBtn = document.getElementById('cancelPredictWinnerBtn');
// Add with other DOM elements
const stoneGameBtn = document.getElementById('stoneGameBtn');
const stoneGameGroup = document.getElementById('stoneGameGroup');
const totalStones = document.getElementById('totalStones');
const maxPick = document.getElementById('maxPick');
const player1Name = document.getElementById('player1Name');
const player2Name = document.getElementById('player2Name');
const startStoneGameBtn = document.getElementById('startStoneGameBtn');
const cancelStoneGameBtn = document.getElementById('cancelStoneGameBtn');
// Add with other DOM elements
const gasStationBtn = document.getElementById('gasStationBtn');
const gasStationGroup = document.getElementById('gasStationGroup');
const gasStationCount = document.getElementById('gasStationCount');
const confirmGasStationCountBtn = document.getElementById('confirmGasStationCountBtn');
const gasStationInputs = document.getElementById('gasStationInputs');
const solveGasStationBtn = document.getElementById('solveGasStationBtn');
const cancelGasStationBtn = document.getElementById('cancelGasStationBtn');
// Add with other DOM elements
const candyDistributeBtn = document.getElementById('candyDistributeBtn');
const candyInputGroup = document.getElementById('candyInputGroup');
const candyArraySize = document.getElementById('candyArraySize');
const confirmCandySizeBtn = document.getElementById('confirmCandySizeBtn');
const candyArrayInputs = document.getElementById('candyArrayInputs');
const performCandyDistributionBtn = document.getElementById('performCandyDistributionBtn');
const cancelCandyBtn = document.getElementById('cancelCandyBtn');
// Add with other DOM elements
const partitionDisjointBtn = document.getElementById('partitionDisjointBtn');
// Add with other DOM elements
const partitionKValue = document.getElementById('partitionKValue');
const partitionArrayBtn = document.getElementById('partitionArrayBtn');
// Add with other DOM elements
const partitionLabelsStringInput = document.getElementById('partitionLabelsStringInput');
const partitionLabelsOperationBtn = document.getElementById('partitionLabelsOperationBtn');
// Add with other DOM elements
const splitArrayK = document.getElementById('splitArrayK');
const splitArrayLargestSumBtn = document.getElementById('splitArrayLargestSumBtn');
// Add with other DOM elements
const splitEqualSumBtn = document.getElementById('splitEqualSumBtn');
// Add with other DOM elements
const niceSubarrayK = document.getElementById('niceSubarrayK');
const countNiceSubarraysBtn = document.getElementById('countNiceSubarraysBtn');
// Add with other DOM elements
const kDifferentIntegers = document.getElementById('kDifferentIntegers');
const kDifferentIntegersBtn = document.getElementById('kDifferentIntegersBtn');
// Add with other DOM elements
const threeCharsSubstringsBtn = document.getElementById('threeCharsSubstringsBtn');
const threeCharsInputGroup = document.getElementById('threeCharsInputGroup');
const threeCharsInput = document.getElementById('threeCharsInput');
const confirmThreeCharsBtn = document.getElementById('confirmThreeCharsBtn');
const cancelThreeCharsBtn = document.getElementById('cancelThreeCharsBtn');
// Add with other DOM elements
const longestTurbulentSubarrayBtn = document.getElementById('longestTurbulentSubarrayBtn');
// Add with other DOM elements
const reversePairsBtn = document.getElementById('reversePairsBtn');
// Add with other DOM elements
const inversionsAnalysisBtn = document.getElementById('inversionsAnalysisBtn');
// Add with other DOM elements
const summaryRangesBtn = document.getElementById('summaryRangesBtn');
const findRightIntervalBtn = document.getElementById('findRightIntervalBtn');
// Add with other DOM elements
const minArrowsBtn = document.getElementById('minArrowsBtn');
// Add with other DOM elements
const teemoAttackingBtn = document.getElementById('teemoAttackingBtn');
// Add with other DOM elements
const buildingsOceanViewBtn = document.getElementById('buildingsOceanViewBtn');
const createTargetArrayBtn = document.getElementById('createTargetArrayBtn');
const buildingsOceanViewGroup = document.getElementById('buildingsOceanViewGroup');
const createTargetArrayGroup = document.getElementById('createTargetArrayGroup');
const buildingHeights = document.getElementById('buildingHeights');
const confirmBuildingHeightsBtn = document.getElementById('confirmBuildingHeightsBtn');
const targetArrayValuesInput = document.getElementById('targetArrayValues');
const targetArrayIndicesInput = document.getElementById('targetArrayIndices');
const confirmTargetValuesBtn = document.getElementById('confirmTargetValuesBtn');
const confirmTargetIndicesBtn = document.getElementById('confirmTargetIndicesBtn');
const performTargetArrayBtn = document.getElementById('performTargetArrayBtn');
const cancelTargetArrayBtn = document.getElementById('cancelTargetArrayBtn');
// Add these with other DOM elements
const queueReconstructionBtn = document.getElementById('queueReconstructionBtn');
const queueReconstructionGroup = document.getElementById('queueReconstructionGroup');
const queueSizeInput = document.getElementById('queueSize'); // Renamed from queueSize
const confirmQueueSizeBtn = document.getElementById('confirmQueueSizeBtn');
const queueInputs = document.getElementById('queueInputs');
const performQueueReconstructionBtn = document.getElementById('performQueueReconstructionBtn');
const cancelQueueReconstructionBtn = document.getElementById('cancelQueueReconstructionBtn');
// Add with other DOM elements
const singleNumberIIBtn = document.getElementById('singleNumberIIBtn');
const singleNumberIIIBtn = document.getElementById('singleNumberIIIBtn');
// NEW: DOM elements for string operations
const maxProductBtn = document.getElementById('maxProductBtn');
const countConsistentBtn = document.getElementById('countConsistentBtn');
const stringOperationGroup = document.getElementById('stringOperationGroup');
const stringOperationTitle = document.getElementById('stringOperationTitle');
const stringArraySizeInput = document.getElementById('stringArraySize');
const confirmStringArraySizeBtn = document.getElementById('confirmStringArraySizeBtn');
const stringArrayInputs = document.getElementById('stringArrayInputs');
const performStringOperationBtn = document.getElementById('performStringOperationBtn');
const cancelStringOperationBtn = document.getElementById('cancelStringOperationBtn');
// Add with other button elements
const subarrayBitwiseORsBtn = document.getElementById('subarrayBitwiseORsBtn');
const bitwiseAndRangeBtn = document.getElementById('bitwiseAndRangeBtn');
// Add with other DOM elements
const hammingWeightBtn = document.getElementById('hammingWeightBtn');
const hammingDistanceBtn = document.getElementById('hammingDistanceBtn');
const hammingOperationsGroup = document.getElementById('hammingOperationsGroup');
const hammingOperationLabel = document.getElementById('hammingOperationLabel');
const hammingArraySize = document.getElementById('hammingArraySize');
const confirmHammingArraySizeBtn = document.getElementById('confirmHammingArraySizeBtn');
const hammingArrayInputs = document.getElementById('hammingArrayInputs');
const performHammingOperationBtn = document.getElementById('performHammingOperationBtn');
const cancelHammingOperationBtn = document.getElementById('cancelHammingOperationBtn');
// Add with other DOM elements
const superstringCount = document.getElementById('superstringCount');
const shortestSuperstringBtn = document.getElementById('shortestSuperstringBtn');
const superstringInputGroup = document.getElementById('superstringInputGroup');
const superstringInputs = document.getElementById('superstringInputs');
const performSuperstringBtn = document.getElementById('performSuperstringBtn');
const cancelSuperstringBtn = document.getElementById('cancelSuperstringBtn');
// Add with other DOM elements
const grayCodeBtn = document.getElementById('grayCodeBtn');
const grayCodeInputGroup = document.getElementById('grayCodeInputGroup');
const grayCodeBits = document.getElementById('grayCodeBits');
const generateGrayCodeBtn = document.getElementById('generateGrayCodeBtn');
const cancelGrayCodeBtn = document.getElementById('cancelGrayCodeBtn');
// Add with other DOM elements
const thresholdValue = document.getElementById('thresholdValue');
const findSmallestDivisorBtn = document.getElementById('findSmallestDivisorBtn');
// Add with other DOM elements
const hIndexBtn = document.getElementById('hIndexBtn');
// Add with other DOM elements
const capacityToShipBtn = document.getElementById('capacityToShipBtn');
const capacityInputGroup = document.getElementById('capacityInputGroup');
const capacityDaysInput = document.getElementById('capacityDays');
const confirmCapacityBtn = document.getElementById('confirmCapacityBtn');
const cancelCapacityBtn = document.getElementById('cancelCapacityBtn');
// Add with other DOM elements
const kokoHoursInput = document.getElementById('kokoHours');
const kokoBananasBtn = document.getElementById('kokoBananasBtn');
const kokoInputGroup = document.getElementById('kokoInputGroup');
const kokoPileCountInput = document.getElementById('kokoPileCount');
const confirmKokoPilesBtn = document.getElementById('confirmKokoPilesBtn');
const kokoPileInputs = document.getElementById('kokoPileInputs');
const startKokoAlgorithmBtn = document.getElementById('startKokoAlgorithmBtn');
const cancelKokoBtn = document.getElementById('cancelKokoBtn');
// Add with other DOM elements
const versionCount = document.getElementById('versionCount');
const firstBadVersionBtn = document.getElementById('firstBadVersionBtn');
// Add with other DOM elements
const houseRobberBtn = document.getElementById('houseRobberBtn');
const houseRobberGroup = document.getElementById('houseRobberGroup');
const houseValues = document.getElementById('houseValues');
const confirmHouseRobberBtn = document.getElementById('confirmHouseRobberBtn');
const useCurrentArrayBtn = document.getElementById('useCurrentArrayBtn');
const generateRandomHousesBtn = document.getElementById('generateRandomHousesBtn');
const cancelHouseRobberBtn = document.getElementById('cancelHouseRobberBtn');
// Add with other DOM elements
const maxSubarrayOneDeletionBtn = document.getElementById('maxSubarrayOneDeletionBtn');
// Add with other DOM elements
const maxPairChainBtn = document.getElementById('maxPairChainBtn');
const pairInputGroup = document.getElementById('pairInputGroup');
const pairCountInput = document.getElementById('pairCount');
const confirmPairCountBtn = document.getElementById('confirmPairCountBtn');
const pairsInputs = document.getElementById('pairsInputs');
const performPairChainBtn = document.getElementById('performPairChainBtn');
const cancelPairChainBtn = document.getElementById('cancelPairChainBtn');
// Add with other DOM elements
const arithmeticSlicesBtn = document.getElementById('arithmeticSlicesBtn');
// Add with other DOM elements
// Add with other DOM elements
// Add with other DOM elements
const gridPathsBtn = document.getElementById('gridPathsBtn');
const gridPathsInputGroup = document.getElementById('gridPathsInputGroup');
const gridHeight = document.getElementById('gridHeight');
const gridWidth = document.getElementById('gridWidth');
const confirmGridPathsBtn = document.getElementById('confirmGridPathsBtn');
const cancelGridPathsBtn = document.getElementById('cancelGridPathsBtn');

// Add with other DOM elements
const coinChangeBtn = document.getElementById('coinChangeBtn');
const coinChangeGroup = document.getElementById('coinChangeGroup');
const coinArraySize = document.getElementById('coinArraySize');
const confirmCoinArraySizeBtn = document.getElementById('confirmCoinArraySizeBtn');
const coinValues = document.getElementById('coinValues');
const confirmCoinValuesBtn = document.getElementById('confirmCoinValuesBtn');
const coinAmountInput = document.getElementById('coinAmount');
const performCoinChangeBtn = document.getElementById('performCoinChangeBtn');
const cancelCoinChangeBtn = document.getElementById('cancelCoinChangeBtn');
// Add with other DOM elements
const decodeWaysInput = document.getElementById('decodeWaysInput');
const decodeWaysBtn = document.getElementById('decodeWaysBtn');
// Add with other DOM elements
const partitionEqualSubsetSumBtn = document.getElementById('partitionEqualSubsetSumBtn');
// Add with other DOM elements
const targetSumInput = document.getElementById('targetSumInput');
const targetSumBtn = document.getElementById('targetSumBtn');
// Add with other DOM elements
const wordBreakBtn = document.getElementById('wordBreakBtn');
const wordBreakGroup = document.getElementById('wordBreakGroup');
const wordBreakStringInput = document.getElementById('wordBreakString');
const wordDictInput = document.getElementById('wordDict');
const performWordBreakBtn = document.getElementById('performWordBreakBtn');
const cancelWordBreakBtn = document.getElementById('cancelWordBreakBtn');
// Add with other DOM elements
const maxRectangleSum = document.getElementById('maxRectangleSum');
const maxRectangleBtn = document.getElementById('maxRectangleBtn');
// Add with other DOM elements
const lruCacheBtn = document.getElementById('lruCacheBtn');
// Add with other DOM elements
const lfuCacheBtn = document.getElementById('lfuCacheBtn');
// Add with other DOM elements
const findMedianStreamBtn = document.getElementById('findMedianStreamBtn');
const slidingWindowMedianBtn = document.getElementById('slidingWindowMedianBtn');
const slidingWindowInputGroup = document.getElementById('slidingWindowInputGroup');
const slidingWindowK = document.getElementById('slidingWindowK');
const confirmSlidingWindowBtn = document.getElementById('confirmSlidingWindowBtn');
const cancelSlidingWindowBtn = document.getElementById('cancelSlidingWindowBtn');
// Add with other DOM elements
const calendarBtn = document.getElementById('calendarBtn');
const calendarGroup = document.getElementById('calendarGroup');
const numEvents = document.getElementById('numEvents');
const confirmNumEventsBtn = document.getElementById('confirmNumEventsBtn');
const calendarEventsInputs = document.getElementById('calendarEventsInputs');
const performCalendarBtn = document.getElementById('performCalendarBtn');
const cancelCalendarBtn = document.getElementById('cancelCalendarBtn');

