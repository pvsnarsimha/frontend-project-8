// ============================================================
// MODULE: INITIALIZATION & EVENT LISTENERS
// Runs AFTER all other modules are loaded.
// Calls renderArray(), updateStats(), and wires all button
// event listeners. Must be the LAST script loaded.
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


        // Initialize
        updateStats();
        
        // Event Listeners
        createBtn.addEventListener('click', handleCreate);
        createRandomBtn.addEventListener('click', handleCreateRandom);
        insertBtn.addEventListener('click', handleInsert);
        readBtn.addEventListener('click', handleRead);
        updateBtn.addEventListener('click', handleUpdate);
        updateByElementBtn.addEventListener('click', handleUpdateByElement);
        deleteBtn.addEventListener('click', handleDelete);
        deleteByElementBtn.addEventListener('click', handleDeleteByElement);
        clearArrayBtn.addEventListener('click', handleClearArray);
        searchBtn.addEventListener('click', handleSearch);
        searchByIndexBtn.addEventListener('click', handleSearchByIndex);
        linearSearchBtn.addEventListener('click', handleLinearSearch); // NEW
        binarySearchBtn.addEventListener('click', handleBinarySearch);
        checkElementBtn.addEventListener('click', handleCheckElement);
findMinElementBtn.addEventListener('click', handleFindMinElement);
findMaxElementBtn.addEventListener('click', handleFindMaxElement);
// Add with other event listeners
shiftLeftBtn.addEventListener('click', handleShiftLeft);
shiftRightBtn.addEventListener('click', handleShiftRight);
resetShiftBtn.addEventListener('click', handleResetShift);
popLastBtn.addEventListener('click', handlePopLast);
// Add with other event listeners
traverseForwardBtn.addEventListener('click', handleTraverseForward);
traverseBackwardBtn.addEventListener('click', handleTraverseBackward);
cumulativeSumBtn.addEventListener('click', handleCumulativeSum);
prefixSumBtn.addEventListener('click', handlePrefixSum);
reverseArrayBtn.addEventListener('click', handleReverseArray);
rotateLeftBtn.addEventListener('click', () => handleRotateOperation('left'));
rotateRightBtn.addEventListener('click', () => handleRotateOperation('right'));
confirmRotateBtn.addEventListener('click', handleConfirmRotate);
cancelRotateBtn.addEventListener('click', handleCancelRotate);
fillArrayBtn.addEventListener('click', handleFillArray);
swapByValuesBtn.addEventListener('click', () => showSwapInputGroup('values'));
swapByIndicesBtn.addEventListener('click', () => showSwapInputGroup('indices'));
confirmSwapCountBtn.addEventListener('click', handleConfirmSwapCount);
confirmSwapIndicesCountBtn.addEventListener('click', handleConfirmSwapIndicesCount);
findSubarraySumBtn.addEventListener('click', handleFindSubarraySum);
generateAllSubarraysWithSumBtn.addEventListener('click', handleGenerateAllSubarraysWithSum);
// Add with other event listeners
twoPointerTraverseBtn.addEventListener('click', handleTwoPointerTraversal);
// Add with other event listeners
sortAscBtn.addEventListener('click', () => handleSort('asc'));
sortDescBtn.addEventListener('click', () => handleSort('desc'));
// Add with other event listeners
checkSortedBtn.addEventListener('click', handleCheckSorted);
partialSortBtn.addEventListener('click', handlePartialSort);
confirmPartialSortBtn.addEventListener('click', handleConfirmPartialSort);
cancelPartialSortBtn.addEventListener('click', handleCancelPartialSort);
findFirstOccurrenceBtn.addEventListener('click', handleFindFirstOccurrence);
findLastOccurrenceBtn.addEventListener('click', handleFindLastOccurrence);
findAllOccurrencesBtn.addEventListener('click', handleFindAllOccurrences);
deleteFirstOccurrenceBtn.addEventListener('click', handleDeleteFirstOccurrence);
deleteAllOccurrencesBtn.addEventListener('click', handleDeleteAllOccurrences);
removeDuplicatesInPlaceBtn.addEventListener('click', handleRemoveDuplicatesInPlace);
removeDuplicatesKeepOneBtn.addEventListener('click', handleRemoveDuplicatesKeepOne);
cloneArrayBtn.addEventListener('click', handleCloneArray);
stableSortBtn.addEventListener('click', handleStableSort);
// Add with other event listeners
sortSubarrayBtn.addEventListener('click', handleSortSubarray);
// Add with other event listeners
mergeSortedArraysBtn.addEventListener('click', handleMergeSortedArrays);
confirmFirstArraySizeBtn.addEventListener('click', handleConfirmFirstArraySize);
confirmSecondArraySizeBtn.addEventListener('click', handleConfirmSecondArraySize);
performMergeBtn.addEventListener('click', handlePerformMerge);
cancelMergeBtn.addEventListener('click', handleCancelMerge);
// Add with other event listeners
twoPointerSortBtn.addEventListener('click', handleTwoPointerSort);
// kadaneAlgorithmBtn.addEventListener('click', handleKadaneAlgorithm);
moveZerosToFrontBtn.addEventListener('click', () => handleMoveZeros('front'));
moveZerosToEndBtn.addEventListener('click', () => handleMoveZeros('end'));
countSubarraysBtn.addEventListener('click', handleCountSubarrays);
generateSubarraysBtn.addEventListener('click', handleGenerateSubarrays);
// Add with other event listeners
rearrangePositiveNegativeBtn.addEventListener('click', handleRearrangePositiveNegative);
// Add with other event listeners
segregateEvenOddBtn.addEventListener('click', handleSegregateEvenOdd);
// Add with other event listeners
countElementFrequencyBtn.addEventListener('click', handleCountElementFrequency);
findDuplicatesBtn.addEventListener('click', handleFindDuplicates);
// Add with other event listeners
firstNonRepeatingBtn.addEventListener('click', handleFirstNonRepeating);
findUniqueElementsBtn.addEventListener('click', handleFindUniqueElements);
// Add with other event listeners
findMajorityElementBtn.addEventListener('click', handleFindMajorityElement);
// Add with other event listeners
sortDutchNationalFlagBtn.addEventListener('click', handleDutchNationalFlagSort);
shiftLeftAfterDeleteBtn.addEventListener('click', handleShiftLeftAfterDelete);
// Add with other event listeners
findPivotBtn.addEventListener('click', handleFindPivot);
rotatedSearchBtn.addEventListener('click', handleRotatedSearch);
// Add with other event listeners
// Add with other event listeners
createAPBtn.addEventListener('click', () => showProgressionInput('ap'));
createGPBtn.addEventListener('click', () => showProgressionInput('gp'));
confirmAPBtn.addEventListener('click', handleCreateAP);
confirmGPBtn.addEventListener('click', handleCreateGP);
cancelProgressionBtn.addEventListener('click', handleCancelProgression);
// Add these event listeners with other listeners
kthSmallestBtn.addEventListener('click', () => handleKthOperation('smallest'));
kthLargestBtn.addEventListener('click', () => handleKthOperation('largest'));
// Add these event listeners with other listeners
selectionSortBtn.addEventListener('click', handleSelectionSort);
insertionSortBtn.addEventListener('click', handleInsertionSort);
// Add with other event listeners
cyclicShiftLeftBtn.addEventListener('click', () => handleCyclicShiftOperation('left'));
cyclicShiftRightBtn.addEventListener('click', () => handleCyclicShiftOperation('right'));
confirmCyclicShiftBtn.addEventListener('click', handleConfirmCyclicShift);
cancelCyclicShiftBtn.addEventListener('click', handleCancelCyclicShift);
// Add with other event listeners
inPlaceNegationBtn.addEventListener('click', handleInPlaceNegation);
// Add these event listeners with other listeners
findNBy3ElementsBtn.addEventListener('click', handleFindNBy3Elements);
nextGreaterElementBtn.addEventListener('click', handleNextGreaterElement);
// Add event listeners
shallowCopyBtn.addEventListener('click', handleShallowCopy);
confirmShallowCopyBtn.addEventListener('click', handleConfirmShallowCopy);
cancelShallowCopyBtn.addEventListener('click', handleCancelShallowCopy);
// Add with other event listeners
inPlaceMergeSortBtn.addEventListener('click', handleInPlaceMergeSort);
// Add with other event listeners
insertSortedBtn.addEventListener('click', handleInsertSorted);
confirmInsertSortedCountBtn.addEventListener('click', handleConfirmInsertSortedCount);
performInsertSortedBtn.addEventListener('click', handlePerformInsertSorted);
cancelInsertSortedBtn.addEventListener('click', handleCancelInsertSorted);
// Add with other event listeners
generateRandomArrayBtn.addEventListener('click', handleGenerateRandomArray);
// Add with other event listeners
convertToCharArrayBtn.addEventListener('click', handleConvertToCharArray);
confirmStringBtn.addEventListener('click', handleConfirmString);
cancelStringBtn.addEventListener('click', handleCancelString);
// Event Listeners
customComparatorSortBtn.addEventListener('click', handleCustomComparatorSort);
createDictionaryBtn.addEventListener('click', handleCreateDictionary);
confirmFieldCountBtn.addEventListener('click', handleConfirmFieldCount);
addRecordBtn.addEventListener('click', handleAddRecord);
finishDataEntryBtn.addEventListener('click', handleFinishDataEntry);
updateDictionaryBtn.addEventListener('click', handleUpdateDictionary);
dropDictionaryBtn.addEventListener('click', handleDropDictionary);
performSortBtn.addEventListener('click', handlePerformSort);
resetAfterSortBtn.addEventListener('click', handleResetAfterSort);
cancelCustomSortBtn.addEventListener('click', handleCancelCustomSort);

// Alter Dictionary tab switching
document.addEventListener('click', function(e) {
    if (e.target.closest('.alter-tab-btn')) {
        const btn = e.target.closest('.alter-tab-btn');
        switchAlterTab(btn.dataset.tab);
    }
});
document.getElementById('alterModifyApplyBtn').addEventListener('click', handleAlterModifyApply);
document.getElementById('alterAddApplyBtn').addEventListener('click', handleAlterAddApply);
document.getElementById('alterDropPreviewBtn').addEventListener('click', handleAlterDropPreview);
document.getElementById('alterDropApplyBtn').addEventListener('click', handleAlterDropApply);
document.getElementById('closeAlterPanelBtn').addEventListener('click', function() {
    document.getElementById('alterDictPanel').style.display = 'none';
});
// Multi-dictionary controls
document.getElementById('switchDictionaryBtn').addEventListener('click', function() {
    const sel = document.getElementById('dictionarySelectorDropdown');
    if (!sel) return;
    const idx = parseInt(sel.value);
    if (isNaN(idx)) return;
    // Save current before switching
    saveCurrentDictionaryToStore();
    loadDictionaryByIndex(idx);
});

document.getElementById('createNewDictBtn').addEventListener('click', function() {
    // Save current dict state before going to creation mode
    saveCurrentDictionaryToStore();
    showCreationMode();
    document.getElementById('dictionaryCreationSection').style.display = 'block';
});
// Add with other event listeners
quickSortBtn.addEventListener('click', handleQuickSort);
heapSortBtn.addEventListener('click', handleHeapSort);
// Add with other event listeners
sortEvenBeforeOddBtn.addEventListener('click', handleSortEvenBeforeOdd);
sortByAbsoluteValueBtn.addEventListener('click', handleSortByAbsoluteValue);
// Add with other event listeners
popFirstBtn.addEventListener('click', handlePopFirst);
shiftRightInsertBtn.addEventListener('click', handleShiftRightInsert);
confirmShiftInsertBtn.addEventListener('click', handleConfirmShiftInsert);
cancelShiftInsertBtn.addEventListener('click', handleCancelShiftInsert);
// Add with other event listeners
findTripletsBtn.addEventListener('click', handleFindTriplets);
findQuadrupletsBtn.addEventListener('click', handleFindQuadruplets);
// Add with other event listeners
equilibriumPointBtn.addEventListener('click', handleEquilibriumPoint);
// Add with other event listeners
containerWithMostWaterBtn.addEventListener('click', handleContainerWithMostWater);
trappingRainWaterBtn.addEventListener('click', handleTrappingRainWater);
// Add with other event listeners
twoSumBtn.addEventListener('click', handleTwoSum);
confirmTwoSumBtn.addEventListener('click', handleConfirmTwoSum);
cancelTwoSumBtn.addEventListener('click', handleCancelTwoSum);
// Add with other event listeners
findGcdBtn.addEventListener('click', handleFindGCD);
findLcmBtn.addEventListener('click', handleFindLCM);
// Add with other event listeners
primeSieveBtn.addEventListener('click', handlePrimeSieve);
// Add with other event listeners
findLongestSubstringBtn.addEventListener('click', handleFindLongestSubstring);
// Add with other event listeners
subarrayProductBtn.addEventListener('click', handleSubarrayProduct);
// Add with other event listeners
leaderInArrayBtn.addEventListener('click', handleLeaderInArray);
// Add with other event listeners
jumpGameBtn.addEventListener('click', handleJumpGame);
// Add with other event listeners
bestTimeStockBtn.addEventListener('click', handleBestTimeStock);
// Add with other event listeners
findSubarrayNearZeroBtn.addEventListener('click', handleFindSubarrayNearZero);
// Add with other event listeners
minWindowSubstringBtn.addEventListener('click', handleMinWindowSubstring);
performMinWindowBtn.addEventListener('click', handlePerformMinWindow);
cancelMinWindowBtn.addEventListener('click', handleCancelMinWindow);
// Add with other event listeners
maxKConsecutiveBtn.addEventListener('click', () => handleKConsecutive('max'));
minKConsecutiveBtn.addEventListener('click', () => handleKConsecutive('min'));
// Add with other event listeners
rearrangeMinMaxBtn.addEventListener('click', handleRearrangeMinMax);
// Add with other event listeners
nextPermutationBtn.addEventListener('click', handleNextPermutation);
// Add with other event listeners
longestConsecutiveSequenceBtn.addEventListener('click', handleLongestConsecutiveSequence);
maxConsecutiveOnesBtn.addEventListener('click', handleMaxConsecutiveOnes);
// Add with other event listeners
mergeIntervalsBtn.addEventListener('click', handleMergeIntervals);
// // Add with other event listeners
// unionArraysBtn.addEventListener('click', () => handleSetOperation('union'));
// intersectionArraysBtn.addEventListener('click', () => handleSetOperation('intersection'));
// confirmNumArraysBtn.addEventListener('click', handleConfirmNumArrays);
// performSetOperationBtn.addEventListener('click', handlePerformSetOperation);
// cancelSetOperationBtn.addEventListener('click', handleCancelSetOperation);
// Union & Intersection Event Listeners
if (unionArraysBtn) {
    unionArraysBtn.addEventListener('click', () => handleUnionIntersectionOperation('union'));
}
if (intersectionArraysBtn) {
    intersectionArraysBtn.addEventListener('click', () => handleUnionIntersectionOperation('intersection'));
}
if (confirmNumArraysUnionIntersectionBtn) {
    confirmNumArraysUnionIntersectionBtn.addEventListener('click', handleConfirmNumArraysUnionIntersection);
}
if (performUnionIntersectionBtn) {
    performUnionIntersectionBtn.addEventListener('click', handlePerformUnionIntersection);
}
if (cancelUnionIntersectionBtn) {
    cancelUnionIntersectionBtn.addEventListener('click', handleCancelUnionIntersection);
}

// Set Difference & Symmetric Difference Event Listeners
if (setDifferenceBtn) {
    setDifferenceBtn.addEventListener('click', () => handleDiffSymDiffOperation('difference'));
}
if (symmetricDifferenceBtn) {
    symmetricDifferenceBtn.addEventListener('click', () => handleDiffSymDiffOperation('symmetric'));
}
if (confirmNumArraysDiffSymDiffBtn) {
    confirmNumArraysDiffSymDiffBtn.addEventListener('click', handleConfirmNumArraysDiffSymDiff);
}
if (performDiffSymDiffBtn) {
    performDiffSymDiffBtn.addEventListener('click', handlePerformDiffSymDiff);
}
if (cancelDiffSymDiffBtn) {
    cancelDiffSymDiffBtn.addEventListener('click', handleCancelDiffSymDiff);
}

// Enter Key Support
if (numArraysUnionIntersection) {
    numArraysUnionIntersection.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleConfirmNumArraysUnionIntersection();
    });
}
if (numArraysDiffSymDiff) {
    numArraysDiffSymDiff.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleConfirmNumArraysDiffSymDiff();
    });
}
// Add these with other event listeners
checkSubsetCompBtn.addEventListener('click', handleCheckSubsetComp);
checkSupersetCompBtn.addEventListener('click', handleCheckSupersetComp);
confirmNumArraysSubsetCompBtn.addEventListener('click', handleConfirmNumArraysSubsetComp);
confirmNumArraysSupersetCompBtn.addEventListener('click', handleConfirmNumArraysSupersetComp);
performSubsetCompBtn.addEventListener('click', handlePerformSubsetComp);
performSupersetCompBtn.addEventListener('click', handlePerformSupersetComp);
cancelSubsetCompBtn.addEventListener('click', handleCancelSubsetComp);
cancelSupersetCompBtn.addEventListener('click', handleCancelSupersetComp);
// Add with other event listeners
findFirstGreaterBtn.addEventListener('click', () => handleFindComparison('greater'));
findLastLessBtn.addEventListener('click', () => handleFindComparison('less'));
// Event listeners for statistical operations
opsCovarianceBtn.addEventListener('click', () => opsHandleStart('covariance'));
opsCorrelationBtn.addEventListener('click', () => opsHandleStart('correlation'));
opsConfirmBtn.addEventListener('click', opsHandleConfirmCount);
opsPerformBtn.addEventListener('click', opsHandleCalculate);
opsCancelBtn.addEventListener('click', opsHandleCancel);

// Add with other event listeners
// Add with other event listeners
findMeanBtnOps.addEventListener('click', handleFindMeanOps);
findMedianBtnOps.addEventListener('click', handleFindMedianOps);


// Add with other event listeners
elementWiseMaxBtnop.addEventListener('click', () => handleElementWiseOperationop('max'));
elementWiseMinBtnop.addEventListener('click', () => handleElementWiseOperationop('min'));
confirmFirstArraySizeElementWiseBtnop.addEventListener('click', handleConfirmFirstArraySizeElementWiseop);
confirmSecondArraySizeElementWiseBtnop.addEventListener('click', handleConfirmSecondArraySizeElementWiseop);
performElementWiseBtnop.addEventListener('click', handlePerformElementWiseop);
cancelElementWiseBtnop.addEventListener('click', handleCancelElementWiseop);


// Add with other event listeners
logicalAndBtn.addEventListener('click', () => handleLogicalOperation('AND'));
logicalOrBtn.addEventListener('click', () => handleLogicalOperation('OR'));
confirmArraysCountBtn.addEventListener('click', handleConfirmArraysCount);
performLogicalOperationBtn.addEventListener('click', handlePerformLogicalOperation);
cancelLogicalOperationBtn.addEventListener('click', handleCancelLogicalOperation);
// Add with other event listeners
calculateStdDevBtn.addEventListener('click', handleCalculateStdDev);
calculateVarianceBtn.addEventListener('click', handleCalculateVariance);
// Add with other event listeners
addScalarBtn.addEventListener('click', () => handleScalarOperation('add'));
subtractScalarBtn.addEventListener('click', () => handleScalarOperation('subtract'));
multiplyScalarBtn.addEventListener('click', () => handleScalarOperation('multiply'));
divideScalarBtn.addEventListener('click', () => handleScalarOperation('divide'));
// Add with other event listeners
calcSinBtn.addEventListener('click', () => handleTrigOperation('sin'));
calcCosBtn.addEventListener('click', () => handleTrigOperation('cos'));
calcTanBtn.addEventListener('click', () => handleTrigOperation('tan'));
// Add with other event listeners
findRangeBtn.addEventListener('click', handleFindRange);
// Add with other event listeners
calculateExponentialBtn.addEventListener('click', () => handleMathOperation('exponential'));
calculateNaturalLogBtn.addEventListener('click', () => handleMathOperation('naturalLog'));
calculateLog10Btn.addEventListener('click', () => handleMathOperation('log10'));
// Add with other event listeners
document.getElementById('pancakeSortBtn').addEventListener('click', handlePancakeSort);
// Add with other event listeners
stockSpanBtn.addEventListener('click', handleStockSpan);
// Add Enter key support if needed
// Add with other event listeners
maxPairAndOrBtn.addEventListener('click', handleMaxPairAndOr);
// Add with other event listeners
largestRectangleHistogramBtn.addEventListener('click', handleLargestRectangleHistogram);
// Add with other event listeners
fruitIntoBasketsBtn.addEventListener('click', handleFruitIntoBaskets);
// Add with other event listeners
addArraysElementWiseBtn.addEventListener('click', () => handleElementWiseOperation('add'));
subtractArraysElementWiseBtn.addEventListener('click', () => handleElementWiseOperation('subtract'));
multiplyArraysElementWiseBtn.addEventListener('click', () => handleElementWiseOperation('multiply'));
divideArraysElementWiseBtn.addEventListener('click', () => handleElementWiseOperation('divide'));
modulusArraysElementWiseBtn.addEventListener('click', () => handleElementWiseOperation('modulus'));
confirmElementWiseFirstArraySizeBtn.addEventListener('click', handleConfirmElementWiseFirstArraySize);
confirmElementWiseSecondArraySizeBtn.addEventListener('click', handleConfirmElementWiseSecondArraySize);
performElementWiseOperationBtn.addEventListener('click', handlePerformElementWiseOperation);
cancelElementWiseOperationBtn.addEventListener('click', handleCancelElementWiseOperation);
// Add with other event listeners
logicalNotBtn.addEventListener('click', handleLogicalNot);
logicalXorBtn.addEventListener('click', handleLogicalXor);
confirmLogicalNotSizeBtn.addEventListener('click', handleConfirmLogicalNotSize);
cancelLogicalNotBtn.addEventListener('click', handleCancelLogicalNot);
confirmLogicalXorArrayCountBtn.addEventListener('click', handleConfirmLogicalXorArrayCount);
cancelLogicalXorBtn.addEventListener('click', handleCancelLogicalXor);
// Add with other event listeners
transformNonDecreasingBtn.addEventListener('click', handleTransformNonDecreasing);
// Add with other event listeners - USING UPDATED VARIABLE NAMES
minFlipsOrBtn.addEventListener('click', () => handleMinFlipsOperation('or'));
minFlipsAndBtn.addEventListener('click', () => handleMinFlipsOperation('and'));
confirmNumArraysButton.addEventListener('click', handleConfirmNumArrays); // Updated variable name
performMinFlipsOperationBtn.addEventListener('click', handlePerformMinFlips); // Updated variable name
cancelMinFlipsOperationBtn.addEventListener('click', handleCancelMinFlips); // Updated variable name
// Add with other event listeners
prefixXorBtn.addEventListener('click', handlePrefixXor);
// Add with other event listeners
findMaxAbsDiffBtn.addEventListener('click', handleFindMaxAbsDiff);
// Add with other event listeners
maxCircularSubarrayBtn.addEventListener('click', handleMaxCircularSubarray);
// Add with other event listeners
wiggleSortIIBtn.addEventListener('click', handleWiggleSortII);
// Add with other event listeners
maxDistanceSameElementsBtn.addEventListener('click', handleMaxDistanceSameElements);
// Add with other event listeners
countPairsWithDifferenceBtn.addEventListener('click', handleCountPairsWithDifference);
// Add with other event listeners
minSwapsBtn.addEventListener('click', handleMinSwaps);
// Add with other event listeners
findMissingRepeatingBtn.addEventListener('click', handleFindMissingRepeating);
// Add with other event listeners
findFirstRepeatingBtn.addEventListener('click', handleFindFirstRepeating);
// Add with other event listeners
conditionalWhereBtn.addEventListener('click', () => handleConditionalOperation('where'));
multiConditionSelectBtn.addEventListener('click', () => handleConditionalOperation('select'));
piecewiseEvaluateBtn.addEventListener('click', () => handleConditionalOperation('piecewise'));
confirmArraySizesBtn.addEventListener('click', handleConfirmArraySizes);
confirmConditionBtn.addEventListener('click', handleConfirmCondition);
cancelConditionalBtn.addEventListener('click', handleCancelConditional);
// Add these with other event listeners
previousGreaterBtn.addEventListener('click', () => handlePreviousElement('greater'));
previousSmallerBtn.addEventListener('click', () => handlePreviousElement('smaller'));
// Add with other event listeners
findByPredicateBtn.addEventListener('click', handleFindByPredicate);
// Add with other event listeners
convertTo2DBtn.addEventListener('click', handleConvertTo2D);
// Add with other event listeners
getDataTypeBtn.addEventListener('click', handleGetDataType);
createTypedArrayBtn.addEventListener('click', handleCreateTypedArray);
convertToListBtn.addEventListener('click', handleConvertToList);
confirmDataTypeBtn.addEventListener('click', handleConfirmDataType);
cancelDataTypeBtn.addEventListener('click', handleCancelDataType);
// Add with other event listeners
shuffleElementsBtn.addEventListener('click', handleShuffleElements);
// Add with other event listeners
binIntervalsBtn.addEventListener('click', handleBinIntervals);
binByWidthBtn.addEventListener('click', handleBinByWidth);
// Add with other event listeners
applyUfuncBtn.addEventListener('click', handleApplyUfunc);
ufuncSelect.addEventListener('change', handleUfuncSelection);
// Stock Market Event Listeners
loadStockPricesBtn.addEventListener('click', handleLoadStockPrices);
dailyReturnsBtn.addEventListener('click', () => handleStockOperation('dailyReturns'));
logReturnsBtn.addEventListener('click', () => handleStockOperation('logReturns'));
cumulativeReturnsBtn.addEventListener('click', () => handleStockOperation('cumulativeReturns'));
totalReturnBtn.addEventListener('click', () => handleStockOperation('totalReturn'));
priceDifferenceBtn.addEventListener('click', () => handleStockOperation('priceDifference'));
// Add these with your existing event listeners
priceMomentumBtn.addEventListener('click', () => handleStockOperation('priceMomentum'));
rateOfChangeBtn.addEventListener('click', () => handleStockOperation('rateOfChange'));
gapAnalysisBtn.addEventListener('click', () => handleStockOperation('gapAnalysis'));
intradayGainBtn.addEventListener('click', () => handleStockOperation('intradayGain'));
// Add these with your existing event listeners
smaBtn.addEventListener('click', () => handleStockOperation('sma'));
emaBtn.addEventListener('click', () => handleStockOperation('ema'));
macdBtn.addEventListener('click', () => handleStockOperation('macd'));
macdSignalBtn.addEventListener('click', () => handleStockOperation('macdSignal'));
bollingerMiddleBtn.addEventListener('click', () => handleStockOperation('bollingerMiddle'));
bollingerUpperBtn.addEventListener('click', () => handleStockOperation('bollingerUpper'));
// Add with other event listeners
applyAxisBtn.addEventListener('click', handleApplyAxis);
axisFunctionSelect.addEventListener('change', handleAxisFunctionChange);
createMatrixBtn.addEventListener('click', handleCreateMatrix);
// Add event listeners for statistical operations
findMinIndexBtn.addEventListener('click', () => handleStatisticalOperation('minIndex'));
findMaxIndexBtn.addEventListener('click', () => handleStatisticalOperation('maxIndex'));
findNSmallestBtn.addEventListener('click', () => handleStatisticalOperation('nSmallest'));
findNLargestBtn.addEventListener('click', () => handleStatisticalOperation('nLargest'));
confirmNValueBtn.addEventListener('click', handleConfirmNValue);
cancelNValueBtn.addEventListener('click', handleCancelNValue);
// Add with other event listeners
validParenthesesBtn.addEventListener('click', handleValidParentheses);
// Add with other event listeners
maxSubarraySumBtn.addEventListener('click', handleMaxSubarraySum);
maxProductSubarrayBtn.addEventListener('click', handleMaxProductSubarray);
// Add with other event listeners
// Add with other event listeners
animationPalindromeBtn.addEventListener('click', handleAnimationPalindrome);
designAnagramsBtn.addEventListener('click', handleDesignAnagram);
// Add with other event listeners
rangeSumQueryBtn.addEventListener('click', handleRangeSumQuery);
// Add with other event listeners
dailyTemperaturesBtn.addEventListener('click', handleDailyTemperatures);
// Add with other event listeners
findFirstLastBtn.addEventListener('click', handleFindFirstLast);
// Add with other event listeners
findPalindromicSubstringsBtn.addEventListener('click', handleFindPalindromicSubstrings);
findLongestPalindromicSubstringBtn.addEventListener('click', handleFindLongestPalindromicSubstring);
// Add these with other event listeners
wildcardPatternBtn.addEventListener('click', () => startPatternSelection('wildcard'));
regexPatternBtn.addEventListener('click', () => startPatternSelection('regex'));
executePatternBtn.addEventListener('click', processPatternMatching);
cancelPatternBtn.addEventListener('click', cancelPatternOperation);
// Add with other event listeners
combinationSumBtn.addEventListener('click', handleCombinationSum);
subsetsBtn.addEventListener('click', handleSubsets);
confirmCombinationSumBtn.addEventListener('click', handleConfirmCombinationSum);
cancelCombinationSumBtn.addEventListener('click', handleCancelCombinationSum);
// Add with other event listeners
longestValidParenthesesBtn.addEventListener('click', handleLongestValidParentheses);
distinctSubsequencesBtn.addEventListener('click', handleDistinctSubsequences);
confirmParenthesesBtn.addEventListener('click', handleConfirmParentheses);
cancelParenthesesBtn.addEventListener('click', handleCancelParentheses);
confirmSubsequencesBtn.addEventListener('click', handleConfirmSubsequences);
cancelSubsequencesBtn.addEventListener('click', handleCancelSubsequences);
// Add with other event listeners
findWordConcatenationBtn.addEventListener('click', handleStartWordConcatSearch);
runWordConcatSearchBtn.addEventListener('click', handleRunWordConcatSearch);
stopWordConcatSearchBtn.addEventListener('click', handleStopWordConcatSearch);
// Add with other event listeners
countSmallerAfterSelfBtn.addEventListener('click', handleCountSmallerAfterSelf);
// Add these with other event listeners
checkUglyNumberBtn.addEventListener('click', handleCheckUglyNumber);
findNthUglyNumberBtn.addEventListener('click', handleFindNthUglyNumber);
findSuperUglyNumberBtn.addEventListener('click', handleFindSuperUglyNumber);
// Add with other event listeners
findPerfectNumbersBtn.addEventListener('click', handleFindPerfectNumbers);
findArmstrongNumbersBtn.addEventListener('click', handleFindArmstrongNumbers);
// Add with other event listeners
pascalSpecificRowBtn.addEventListener('click', handlePascalSpecificRow);
pascalMultipleRowsBtn.addEventListener('click', handlePascalMultipleRows);
// Add with other event listeners
randomPickWithWeightBtn.addEventListener('click', handleRandomPickWithWeight);
// Add with other event listeners
generateRandomPointBtn.addEventListener('click', handleGenerateRandomPoint);
// Add with other event listeners
findConsecutiveSequencesBtn.addEventListener('click', handleFindConsecutiveSequences);
// Add with other event listeners
convertToEnglishBtn.addEventListener('click', handleConvertToEnglish);
findDigitOneBtn.addEventListener('click', handleFindDigitOne);
// Add with other event listeners
addDigitsBtn.addEventListener('click', handleAddDigits);
happyNumberBtn.addEventListener('click', handleHappyNumber);
// Add with other event listeners
excelColumnNumberBtn.addEventListener('click', handleExcelColumnNumber);
// Add with other event listeners
numberToColumnTitleBtn.addEventListener('click', handleNumberToColumnTitle);
// Stack Event Listeners (CHANGED: Updated handler for stackPeekBtn)
implementStackBtn.addEventListener('click', handleImplementStack);
createStackBtn.addEventListener('click', handleCreateStack);
pushBtn.addEventListener('click', handlePush);
popBtn.addEventListener('click', handlePop);
stackPeekBtn.addEventListener('click', handleStackPeek); // CHANGED
isFullBtn.addEventListener('click', handleIsFull);
isEmptyBtn.addEventListener('click', handleIsEmpty);
resetStackBtn.addEventListener('click', handleResetStack);
// Add with other event listeners
implementQueueBtn.addEventListener('click', handleImplementQueue);
// Add with other event listeners
// Add with other event listeners
startPriorityQueueBtn.addEventListener('click', handleStartPriorityQueue);
createQueueBtn.addEventListener('click', handleCreateQueue);
addElementBtn.addEventListener('click', handleAddElement);
removeElementBtn.addEventListener('click', handleRemoveElement);
viewTopBtn.addEventListener('click', handleViewTop);
restoreOriginalBtn.addEventListener('click', handleRestoreOriginal);
browserHistoryBtn.addEventListener('click', handleBrowserHistory);
// Add with other event listeners
designOrderedStreamBtn.addEventListener('click', handleDesignOrderedStream);
insertIntoStreamBtn.addEventListener('click', handleInsertIntoStream);
resetStreamBtn.addEventListener('click', handleResetStream);
// Add with other event listeners
// Add these event listeners with others
compressStringBtn.addEventListener('click', () => handleRLEProcess('encode'));
decodeRLEBtn.addEventListener('click', () => handleRLEProcess('decode'));
// Add with other event listeners
deltaEncodingBtn.addEventListener('click', handleDeltaEncoding);
bwtTransformBtn.addEventListener('click', handleBWTTransform);
mtfTransformBtn.addEventListener('click', handleMTFTransform);
confirmDeltaSizeBtn.addEventListener('click', handleConfirmDeltaSize);
performDeltaEncodingBtn.addEventListener('click', handlePerformDeltaEncoding);
cancelDeltaBtn.addEventListener('click', handleCancelDelta);
performBWTBtn.addEventListener('click', handlePerformBWT);
cancelBWTBtn.addEventListener('click', handleCancelBWT);
performMTFBtn.addEventListener('click', handlePerformMTF);
cancelMTFBtn.addEventListener('click', handleCancelMTF);
// Add with other event listeners
countAndSayBtn.addEventListener('click', handleCountAndSay);
stringCompressionBtn.addEventListener('click', handleStringCompression);
confirmCountAndSayBtn.addEventListener('click', handleConfirmCountAndSay);
confirmStringCompressionBtn.addEventListener('click', handleConfirmStringCompression);
cancelCountAndSayBtn.addEventListener('click', handleCancelCountAndSay);
cancelStringCompressionBtn.addEventListener('click', handleCancelStringCompression);
// Add with other event listeners
encodeDecodeBtn.addEventListener('click', handleEncodeDecode);
setLogCountBtn.addEventListener('click', handleSetLogCount);
reorderLogsBtn.addEventListener('click', handleReorderLogs);
// Pattern Search Event Listeners
rabinKarpBtn.addEventListener('click', () => handlePatternAlgorithm('rabin-karp'));
zAlgorithmBtn.addEventListener('click', () => handlePatternAlgorithm('z-algorithm'));
startPatternSearchBtn.addEventListener('click', executePatternSearch);
cancelPatternSearchBtn.addEventListener('click', cancelPatternSearch);
wordAbbrValidationBtn.addEventListener('click', handleWordAbbrValidation);
// Add with other event listeners
shortestWordDistanceBtn.addEventListener('click', handleShortestWordDistance);
confirmWordArraySizeBtn.addEventListener('click', handleConfirmWordArraySize);
findShortestDistanceBtn.addEventListener('click', handleFindShortestDistance);
cancelShortestWordDistanceBtn.addEventListener('click', handleCancelShortestWordDistance);
// Add with other event listeners
groupShiftedStringsBtn.addEventListener('click', handleGroupShiftedStrings);
flipGameBtn.addEventListener('click', handleFlipGame);
confirmShiftedStringsSizeBtn.addEventListener('click', handleConfirmShiftedStringsSize);
performGroupShiftedStringsBtn.addEventListener('click', handlePerformGroupShiftedStrings);
cancelGroupShiftedStringsBtn.addEventListener('click', handleCancelGroupShiftedStrings);
performFlipGameBtn.addEventListener('click', handlePerformFlipGame);
cancelFlipGameBtn.addEventListener('click', handleCancelFlipGame);
nimGameBtn.addEventListener('click', handleNimGame);
confirmNimSizeBtn.addEventListener('click', handleConfirmNimSize);
playNimGameBtn.addEventListener('click', handlePlayNimGame);
cancelNimGameBtn.addEventListener('click', handleCancelNimGame);
// Add with other event listeners
canIWinBtn.addEventListener('click', handleCanIWin);
// Add with other event listeners
predictWinnerBtn.addEventListener('click', handlePredictWinner);
confirmPredictWinnerSizeBtn.addEventListener('click', handleConfirmPredictWinnerSize);
performPredictWinnerBtn.addEventListener('click', handlePerformPredictWinner);
cancelPredictWinnerBtn.addEventListener('click', handleCancelPredictWinner);
// Add with other event listeners
stoneGameBtn.addEventListener('click', handleStoneGame);
startStoneGameBtn.addEventListener('click', handleStartStoneGame);
cancelStoneGameBtn.addEventListener('click', handleCancelStoneGame);
// Add with other event listeners
gasStationBtn.addEventListener('click', handleGasStationProblem);
confirmGasStationCountBtn.addEventListener('click', handleConfirmGasStationCount);
solveGasStationBtn.addEventListener('click', handleSolveGasStation);
cancelGasStationBtn.addEventListener('click', handleCancelGasStation);
// Add with other event listeners
candyDistributeBtn.addEventListener('click', handleCandyDistribution);
confirmCandySizeBtn.addEventListener('click', handleConfirmCandySize);
performCandyDistributionBtn.addEventListener('click', handlePerformCandyDistribution);
cancelCandyBtn.addEventListener('click', handleCancelCandy);
// Add with other event listeners
taskSchedulerBtn.addEventListener('click', handleTaskScheduler);
confirmTaskSizeBtn.addEventListener('click', handleConfirmTaskSize);
performTaskSchedulingBtn.addEventListener('click', handlePerformTaskScheduling);
cancelTaskSchedulingBtn.addEventListener('click', handleCancelTaskScheduling);
// Add with other event listeners
partitionDisjointBtn.addEventListener('click', handlePartitionDisjoint);
// Add with other event listeners
partitionArrayBtn.addEventListener('click', handlePartitionArray);
// Add with other event listeners
partitionLabelsOperationBtn.addEventListener('click', handlePartitionLabelsOperation);
// Add with other event listeners
splitArrayLargestSumBtn.addEventListener('click', handleSplitArrayLargestSum);
// Add with other event listeners
splitEqualSumBtn.addEventListener('click', handleSplitEqualSum);
// Add with other event listeners
document.getElementById('divideKConsecutiveBtn').addEventListener('click', () => showSequenceInput('consecutive'));
document.getElementById('divideIncreasingSequencesBtn').addEventListener('click', () => showSequenceInput('increasing'));
document.getElementById('splitBalancedStringsBtn').addEventListener('click', () => showSequenceInput('balanced'));

document.getElementById('confirmKConsecutiveBtn').addEventListener('click', () => handleSequenceOperation('consecutive'));
document.getElementById('confirmIncreasingSequencesBtn').addEventListener('click', () => handleSequenceOperation('increasing'));
document.getElementById('confirmBalancedStringsBtn').addEventListener('click', () => handleSequenceOperation('balanced'));

document.getElementById('cancelKConsecutiveBtn').addEventListener('click', () => cancelSequenceOperation('consecutive'));
document.getElementById('cancelIncreasingSequencesBtn').addEventListener('click', () => cancelSequenceOperation('increasing'));
document.getElementById('cancelBalancedStringsBtn').addEventListener('click', () => cancelSequenceOperation('balanced'));

// Add with other event listeners
countNiceSubarraysBtn.addEventListener('click', handleCountNiceSubarrays);
// Add with other event listeners
kDifferentIntegersBtn.addEventListener('click', handleKDifferentIntegers);
// Add with other event listeners
threeCharsSubstringsBtn.addEventListener('click', handleThreeCharsSubstrings);
confirmThreeCharsBtn.addEventListener('click', handleConfirmThreeChars);
cancelThreeCharsBtn.addEventListener('click', handleCancelThreeChars);
// Add with other event listeners
longestTurbulentSubarrayBtn.addEventListener('click', handleLongestTurbulentSubarray);
// Add with other event listeners
reversePairsBtn.addEventListener('click', handleReversePairs);
// Add with other event listeners
inversionsAnalysisBtn.addEventListener('click', handleInversionsAnalysis);
// Add with other event listeners
summaryRangesBtn.addEventListener('click', handleSummaryRanges);
findRightIntervalBtn.addEventListener('click', handleFindRightInterval);
// Add with other event listeners
minArrowsBtn.addEventListener('click', handleMinArrows);
// Add with other event listeners
teemoAttackingBtn.addEventListener('click', handleTeemoAttacking);
// Add with other event listeners
buildingsOceanViewBtn.addEventListener('click', handleBuildingsOceanView);
createTargetArrayBtn.addEventListener('click', handleCreateTargetArray);
confirmBuildingHeightsBtn.addEventListener('click', handleConfirmBuildingHeights);
confirmTargetValuesBtn.addEventListener('click', handleConfirmTargetValues);
confirmTargetIndicesBtn.addEventListener('click', handleConfirmTargetIndices);
performTargetArrayBtn.addEventListener('click', handlePerformTargetArray);
cancelTargetArrayBtn.addEventListener('click', handleCancelTargetArray);
// Add with other event listeners
decompressRLEBtn.addEventListener('click', handleDecompressRLE);
arrayNestingBtn.addEventListener('click', handleArrayNesting);
// Add with other event listeners
queueReconstructionBtn.addEventListener('click', handleQueueReconstruction);
confirmQueueSizeBtn.addEventListener('click', handleConfirmQueueSize);
performQueueReconstructionBtn.addEventListener('click', handlePerformQueueReconstruction);
cancelQueueReconstructionBtn.addEventListener('click', handleCancelQueueReconstruction);
// Add with other event listeners
document.getElementById('crawlerLogFolderBtn').addEventListener('click', handleCrawlerLogFolder);
document.getElementById('confirmCrawlerLogSizeBtn').addEventListener('click', handleConfirmCrawlerLogSize);
document.getElementById('performCrawlerLogBtn').addEventListener('click', handlePerformCrawlerLog);
document.getElementById('cancelCrawlerLogBtn').addEventListener('click', handleCancelCrawlerLog);
// Add with other event listeners
singleNumberIIBtn.addEventListener('click', handleSingleNumberII);
singleNumberIIIBtn.addEventListener('click', handleSingleNumberIII);
// NEW: Event listeners for string operations
maxProductBtn.addEventListener('click', () => handleStringOperation('maxProduct'));
countConsistentBtn.addEventListener('click', () => handleStringOperation('countConsistent'));
confirmStringArraySizeBtn.addEventListener('click', handleConfirmStringArraySize);
performStringOperationBtn.addEventListener('click', handlePerformStringOperation);
cancelStringOperationBtn.addEventListener('click', handleCancelStringOperation);
// Add with other event listeners
subarrayBitwiseORsBtn.addEventListener('click', handleSubarrayBitwiseORs);
bitwiseAndRangeBtn.addEventListener('click', handleBitwiseAndRange);
// Add with other event listeners
hammingWeightBtn.addEventListener('click', () => startHammingOperation('weight'));
hammingDistanceBtn.addEventListener('click', () => startHammingOperation('distance'));
confirmHammingArraySizeBtn.addEventListener('click', handleConfirmHammingArraySize);
performHammingOperationBtn.addEventListener('click', handlePerformHammingOperation);
cancelHammingOperationBtn.addEventListener('click', handleCancelHammingOperation);
// Add with other event listeners
shortestSuperstringBtn.addEventListener('click', handleShortestSuperstring);
performSuperstringBtn.addEventListener('click', handlePerformSuperstring);
cancelSuperstringBtn.addEventListener('click', handleCancelSuperstring);
// Add with other event listeners
grayCodeBtn.addEventListener('click', handleGrayCodeButton);
generateGrayCodeBtn.addEventListener('click', handleGenerateGrayCode);
cancelGrayCodeBtn.addEventListener('click', handleCancelGrayCode);
// Add with other event listeners
findSmallestDivisorBtn.addEventListener('click', handleSmallestDivisor);
// Add with other event listeners
hIndexBtn.addEventListener('click', handleHIndex);
// Add with other event listeners
capacityToShipBtn.addEventListener('click', handleCapacityToShip);
confirmCapacityBtn.addEventListener('click', handleConfirmCapacity);
cancelCapacityBtn.addEventListener('click', handleCancelCapacity);
// Add with other event listeners
kokoBananasBtn.addEventListener('click', handleKokoBananas);
confirmKokoPilesBtn.addEventListener('click', handleConfirmKokoPiles);
startKokoAlgorithmBtn.addEventListener('click', handleStartKokoAlgorithm);
cancelKokoBtn.addEventListener('click', handleCancelKoko);
// Add with other event listeners
firstBadVersionBtn.addEventListener('click', handleFirstBadVersion);
// Add with other event listeners
houseRobberBtn.addEventListener('click', handleHouseRobber);
confirmHouseRobberBtn.addEventListener('click', handleConfirmHouseRobber);
useCurrentArrayBtn.addEventListener('click', handleUseCurrentArray);
generateRandomHousesBtn.addEventListener('click', handleGenerateRandomHouses);
cancelHouseRobberBtn.addEventListener('click', handleCancelHouseRobber);
// Add with other event listeners
maxSubarrayOneDeletionBtn.addEventListener('click', handleMaxSubarrayOneDeletion);
// Add with other event listeners
maxPairChainBtn.addEventListener('click', handleMaxPairChain);
confirmPairCountBtn.addEventListener('click', handleConfirmPairCount);
performPairChainBtn.addEventListener('click', handlePerformPairChain);
cancelPairChainBtn.addEventListener('click', handleCancelPairChain);
// Add with other event listeners
arithmeticSlicesBtn.addEventListener('click', handleArithmeticSlices);
// Add with other event listeners
// Add with other event listeners
gridPathsBtn.addEventListener('click', openGridPathsInput);
confirmGridPathsBtn.addEventListener('click', processGridPathsInput);
cancelGridPathsBtn.addEventListener('click', closeGridPathsInput);
// Add with other event listeners
coinChangeBtn.addEventListener('click', handleCoinChange);
confirmCoinArraySizeBtn.addEventListener('click', handleConfirmCoinArraySize);
confirmCoinValuesBtn.addEventListener('click', handleConfirmCoinValues);
performCoinChangeBtn.addEventListener('click', handlePerformCoinChange);
cancelCoinChangeBtn.addEventListener('click', handleCancelCoinChange);

// Add with other event listeners
decodeWaysBtn.addEventListener('click', handleDecodeWays);
// Add with other event listeners
if (partitionEqualSubsetSumBtn) {
    partitionEqualSubsetSumBtn.addEventListener('click', handlePartitionEqualSubsetSum);
}
// Add with other event listeners
targetSumBtn.addEventListener('click', handleTargetSum);
// Add with other event listeners
wordBreakBtn.addEventListener('click', handleWordBreak);
performWordBreakBtn.addEventListener('click', handlePerformWordBreak);
cancelWordBreakBtn.addEventListener('click', handleCancelWordBreak);
// Add with other event listeners
maxRectangleBtn.addEventListener('click', handleMaxRectangle);
// Add with other event listeners
lruCacheBtn.addEventListener('click', handleLRUCache);
// Add with other event listeners
lfuCacheBtn.addEventListener('click', handleLFUCache);
// Add with other event listeners
findMedianStreamBtn.addEventListener('click', handleFindMedianStream);
slidingWindowMedianBtn.addEventListener('click', handleSlidingWindowMedianClick);
confirmSlidingWindowBtn.addEventListener('click', handleConfirmSlidingWindow);
cancelSlidingWindowBtn.addEventListener('click', handleCancelSlidingWindow);
// Add with other event listeners
calendarBtn.addEventListener('click', handleCalendar);
confirmNumEventsBtn.addEventListener('click', handleConfirmNumEvents);
performCalendarBtn.addEventListener('click', handlePerformCalendar);
cancelCalendarBtn.addEventListener('click', handleCancelCalendar);

        // Allow Enter key to trigger operations
        createValue.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleCreate();
        });
        
        insertValue.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleInsert();
        });
        
        readIndex.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleRead();
        });
        
        updateValue.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleUpdate();
        });
        
        updateNewValue.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleUpdateByElement();
        });
        
        deleteIndex.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleDelete();
        });
        
        deleteElement.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleDeleteByElement();
        });
        // Add Enter key support
deleteFirstOccurrence.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleDeleteFirstOccurrence();
});
deleteAllOccurrences.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleDeleteAllOccurrences();
});
        searchElement.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
        
        searchIndex.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearchByIndex();
        });
        
        linearSearchElement.addEventListener('keypress', (e) => { // NEW
            if (e.key === 'Enter') handleLinearSearch();
        });
        // Add Enter key support
binarySearchElement.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleBinarySearch();
});
checkElement.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCheckElement();
});
        // Add these with other event listeners
createArrayFromRangeBtn.addEventListener('click', handleCreateArrayFromRange);
resizeArrayBtn.addEventListener('click', handleResizeArray);

// Add Enter key support
arraySize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateArrayFromRange();
});

resizeSize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleResizeArray();
});
// Add Enter key support
cloneIndex.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCloneArray();
});
cloneElementValue.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCloneArray();
});
// Add Enter key support
substringInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindLongestSubstring();
});
// Add Enter key support
firstArraySizeElementWiseop.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmFirstArraySizeElementWiseop();
});
secondArraySizeElementWiseop.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmSecondArraySizeElementWiseop();
});

// Add these with other event listeners
sliceBtn.addEventListener('click', handleSlice);
resetArrayBtn.addEventListener('click', handleResetArray);
document.getElementById('resetTransformationBtn').addEventListener('click', resetTransformation);
// Add with other event listeners
fixedWindowBtn.addEventListener('click', handleFixedWindow);
variableWindowBtn.addEventListener('click', handleVariableWindow);


// Add Enter key support
sliceStart.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSlice();
});
sliceEnd.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSlice();
});
// Add Enter key support
rotatePositionsInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmRotate();
});
// Add Enter key support
fillValue.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFillArray();
});
fillStart.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFillArray();
});
fillEnd.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFillArray();
});
swapCount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmSwapCount();
});
swapIndicesCount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmSwapIndicesCount();
});
// Add Enter key support
subarraySumInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindSubarraySum();
});
// Add Enter key support
partialSortCount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmPartialSort();
});
// Add Enter key support
occurrenceElement.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindFirstOccurrence();
});
occurrenceElementLast.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindLastOccurrence();
});
occurrenceElementAll.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindAllOccurrences();
});
// Add Enter key support
sortSubarrayStart.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSortSubarray();
});
sortSubarrayEnd.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSortSubarray();
});

// Add Enter key support
firstArraySizeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmFirstArraySize();
});
secondArraySizeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmSecondArraySize();
});
// Add Enter key support
fixedWindowSize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFixedWindow();
});
variableWindowSum.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleVariableWindow();
});
// Add Enter key support
subarrayInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCountSubarrays();
});
// Add Enter key support
shiftDeleteIndex.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleShiftLeftAfterDelete();
});
// Add Enter key support
rotatedSearchElement.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleRotatedSearch();
});
// Add Enter key support
apFirstTerm.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateAP();
});
apCommonDiff.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateAP();
});
apNumTerms.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateAP();
});
gpFirstTerm.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateGP();
});
gpCommonRatio.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateGP();
});
gpNumTerms.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateGP();
});
kthElementInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        // Default to kth smallest if Enter is pressed
        handleKthOperation('smallest');
    }
});
// Add Enter key support
cyclicShiftPositionsInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmCyclicShift();
});
// Add Enter key support
shallowCopyCount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleShallowCopy();
});
// Add Enter key support
insertSortedCountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmInsertSortedCount();
});
// Add Enter key support
randomArraySize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleGenerateRandomArray();
});
// Add Enter key support
inputString.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmString();
});
// Enter key support
dictionaryName.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateDictionary();
});

fieldCount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmFieldCount();
});
// Add Enter key support
insertShiftIndex.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmShiftInsert();
});
insertShiftValue.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmShiftInsert();
});
// Add Enter key support
tripletSumInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindTriplets();
});

quadrupletSumInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindQuadruplets();
});
// Add Enter key support
twoSumTargetInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmTwoSum();
});
// Add Enter key support
subarrayProductK.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSubarrayProduct();
});
// Add Enter key support
mainStringInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') targetStringInput.focus();
});

targetStringInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePerformMinWindow();
});
// Add Enter key support
kConsecutiveSize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        // Default to max if Enter is pressed without clicking a specific button
        handleKConsecutive('max');
    }
});
// // Add Enter key support
// numArrays.addEventListener('keypress', (e) => {
//     if (e.key === 'Enter') handleConfirmNumArrays();
// });
 // Add Enter key support
opsArrayCountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') opsHandleConfirmCount();
});

// Add Enter key support
numArraysSubsetComp.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmNumArraysSubsetComp();
});
numArraysSupersetComp.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmNumArraysSupersetComp();
});
// Add Enter key support
buildingHeights.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmBuildingHeights();
});
targetArrayValuesInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmTargetValues();
});
targetArrayIndicesInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmTargetIndices();
});
// NEW: Enter key support for string operations
stringArraySizeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmStringArraySize();
});

// Add Enter key support
comparisonValue.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindComparison('greater');
});

comparisonValueLess.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindComparison('less');
});
// Add Enter key support
// arrayCountInput.addEventListener('keypress', (e) => {
//     if (e.key === 'Enter') handleConfirmArrayCount();
// });
// Add Enter key support
// firstArraySizeElementWise.addEventListener('keypress', (e) => {
//     if (e.key === 'Enter') handleConfirmFirstArraySizeElementWise();
// });
// secondArraySizeElementWise.addEventListener('keypress', (e) => {
//     if (e.key === 'Enter') handleConfirmSecondArraySizeElementWise();
// });
// Add Enter key support
logicalArraysCountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmArraysCount();
});
// Add Enter key support
scalarValue.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleScalarOperation('add');
});
scalarValueSubtract.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleScalarOperation('subtract');
});
scalarValueMultiply.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleScalarOperation('multiply');
});
scalarValueDivide.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleScalarOperation('divide');
});
// Add Enter key support
logicalNotSize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmLogicalNotSize();
});
logicalXorArrayCount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmLogicalXorArrayCount();
});
// Add Enter key support - USING UPDATED VARIABLE NAME
numArraysInputField.addEventListener('keypress', (e) => { // Updated variable name
    if (e.key === 'Enter') handleConfirmNumArrays();
});
// Add Enter key support
pairDifferenceK.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCountPairsWithDifference();
});
// Add Enter key support
minSwapsK.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleMinSwaps();
});
// Add Enter key support for the method selection (optional)
missingRepeatingMethod.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindMissingRepeating();
});
// Add Enter key support
arraySize1.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmArraySizes();
});
arraySize2.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmArraySizes();
});
conditionValue.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmCondition();
});
// Add Enter key support
predicateCondition.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindByPredicate();
});
// Add Enter key support
typedArraySize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmDataType();
});
// Add Enter key support
binCount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleBinIntervals();
});
binWidth.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleBinByWidth();
});
// Add Enter key support for parameters
clampLow.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleApplyUfunc();
});
clampHigh.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleApplyUfunc();
});
euclidRef.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleApplyUfunc();
});
bitwiseOperand.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleApplyUfunc();
});
leakyReluAlpha.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleApplyUfunc();
});
// Enter key support for stock prices input
stockPricesInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLoadStockPrices();
});
// Add Enter key support
matrixRowsInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateMatrix();
});
matrixColsInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateMatrix();
});
// Add Enter key support
parenthesesInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleValidParentheses();
});
// Add Enter key support
rangeSumStart.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleRangeSumQuery();
});
rangeSumEnd.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleRangeSumQuery();
});
// Add Enter key support
firstLastTarget.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindFirstLast();
});
// Add Enter key support
palindromeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindPalindromicSubstrings();
});

longestPalindromeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindLongestPalindromicSubstring();
});
// Add Enter key support
inputText.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') processPatternMatching();
});
inputPattern.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') processPatternMatching();
});
// Add Enter key support
combinationSumTarget.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmCombinationSum();
});
// Add Enter key support
lvpInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmParentheses();
});
dsMainStringInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmSubsequences();
});
dsTargetStringInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmSubsequences();
});
// Add Enter key support
textStringInputField.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleRunWordConcatSearch();
});
searchWordsInputField.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleRunWordConcatSearch();
});
nthUglyNumberInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindNthUglyNumber();
});
superUglyNInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindSuperUglyNumber();
});
superUglyPrimesInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindSuperUglyNumber();
});
uglyNumberInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCheckUglyNumber();
});
// Add Enter key support
pascalRowNumber.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePascalSpecificRow();
});
pascalNumRows.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePascalMultipleRows();
});
// Add Enter key support
consecutiveTargetSum.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindConsecutiveSequences();
});
// Add Enter key support
numberInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConvertToEnglish();
});
// Add Enter key support
stackSizeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateStack();
});

pushValue.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePush();
});

popCount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePop();
});
// Add Enter key support
streamSize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleDesignOrderedStream();
});

streamIndex.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleInsertIntoStream();
});

streamValue.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleInsertIntoStream();
});
// Add Enter key support
deltaArraySizeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmDeltaSize();
});
bwtString.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePerformBWT();
});
bwtSentinel.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePerformBWT();
});
mtfString.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePerformMTF();
});
// Add Enter key support
countAndSayTerms.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmCountAndSay();
});
stringToCompress.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmStringCompression();
});
// Add Enter key support
stringsInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleEncodeDecode();
});
delimiterInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleEncodeDecode();
});
logCountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSetLogCount();
});
// Enter key support for pattern search inputs
searchTextInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') executePatternSearch();
});
searchPatternInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') executePatternSearch();
});
wordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleWordAbbrValidation();
});

abbrInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleWordAbbrValidation();
});
// Add Enter key support
wordArraySize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmWordArraySize();
});

word1Input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindShortestDistance();
});

word2Input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFindShortestDistance();
});
// Add Enter key support
nimArraySizeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmNimSize();
});
// Add Enter key support
maxChoosableInteger.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCanIWin();
});
desiredTotal.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCanIWin();
});
// Add Enter key support
predictWinnerSizeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmPredictWinnerSize();
});
// Add Enter key support
gasStationCount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmGasStationCount();
});
// Add Enter key support
candyArraySize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmCandySize();
});

// Add Enter key support
taskArraySize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmTaskSize();
});
cooldownPeriod.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePerformTaskScheduling();
});

// Add Enter key support
partitionKValue.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePartitionArray();
});
// Add Enter key support
partitionLabelsStringInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePartitionLabelsOperation();
});
splitArrayK.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSplitArrayLargestSum();
});
// Add Enter key support
document.getElementById('kConsecutiveValue').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSequenceOperation('consecutive');
});
document.getElementById('kIncreasingValue').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSequenceOperation('increasing');
});
document.getElementById('balancedStringInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSequenceOperation('balanced');
});
// Add Enter key support
kDifferentIntegers.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleKDifferentIntegers();
});
// Add Enter key support
threeCharsInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmThreeChars();
});
// Add Enter key support
queueSizeInput.addEventListener('keypress', (e) => { // Updated to queueSizeInput
    if (e.key === 'Enter') handleConfirmQueueSize();
});

// Add Enter key support
document.getElementById('crawlerLogSize').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmCrawlerLogSize();
});
// Add Enter key support
hammingArraySize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmHammingArraySize();
});
// Add Enter key support
grayCodeBits.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleGenerateGrayCode();
});
// Add Enter key support
thresholdValue.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSmallestDivisor();
});
// Add Enter key support
capacityDaysInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmCapacity();
});
// Add Enter key support
kokoHoursInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleKokoBananas();
});

kokoPileCountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmKokoPiles();
});
// Add Enter key support
versionCount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleFirstBadVersion();
});
// Add Enter key support
houseValues.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmHouseRobber();
});
// Add Enter key support
pairCountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmPairCount();
});
// Add Enter key support
if (gridHeight) {
    gridHeight.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') processGridPathsInput();
    });
}

if (gridWidth) {
    gridWidth.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') processGridPathsInput();
    });
}

// Add Enter key support
coinArraySize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmCoinArraySize();
});

coinValues.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmCoinValues();
});

coinAmountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePerformCoinChange();
});
// Add Enter key support
decodeWaysInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleDecodeWays();
});
// Add Enter key support
wordBreakStringInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePerformWordBreak();
});
wordDictInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePerformWordBreak();
});
// Add Enter key support
maxRectangleSum.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleMaxRectangle();
});
// Add Enter key support
slidingWindowK.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmSlidingWindow();
});
// Add Enter key support
numEvents.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmNumEvents();
});

// Add keyboard shortcut for Shift+R
document.addEventListener('keydown', (e) => {
    if (e.shiftKey && e.key === 'R') {
        if (isLRUCacheRunning) {
            resetAfterLRUCache();
        }
    }
});

// Add keyboard shortcut for reset (Left Shift + R)
document.addEventListener('keydown', (e) => {
    if (e.key === 'R' && e.shiftKey && !e.ctrlKey && !e.altKey) {
        if (isStreamActive) {
            handleResetStream();
            _notify.info('Ordered Stream reset using keyboard shortcut');
        }
    }
});
// Add Enter key support
superstringCount.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleShortestSuperstring();
});
// Add Enter key support
targetSumInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleTargetSum();
});

document.addEventListener('keydown', (e) => {
    // Left Shift + X: Stop current animation
    if (e.shiftKey && e.key === 'X') {
        if (isStackOperationRunning) {
            stopStackAnimation();
        }
    }
    
    // Left Shift + R: Reset to original position
    if (e.shiftKey && e.key === 'R') {
        if (stack) {
            handleResetStack();
            _notify.info('Reset to original position (Shift+R)');
        } else if (isStackOperationRunning) {
            stopStackAnimation();
            setTimeout(() => {
                if (stack) {
                    handleResetStack();
                    _notify.info('Reset to original position (Shift+R)');
                }
            }, 500);
        }
    }
});
// Add keyboard shortcut for Left Shift + R to reset to original array
document.addEventListener('keydown', (e) => {
    if (e.shiftKey && e.key === 'R') {
        // Check if we're in LFU mode
        if (isLFURunning) {
            handleLFUBack();
        }
        // Also reset the main array if not in subarray mode
        else if (!isSubarray && originalArray.length > 0) {
            handleResetArray();
        }
    }
});
// Add keyboard shortcut for reset (Left Shift + R)
document.addEventListener('keydown', function(e) {
    if (e.shiftKey && e.key === 'R') {
        if (isQueueOperationRunning) {
            resetAfterQueueOperation();
        }
    }
});
// Add Enter key support
queueCapacityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCreateQueue();
});
elementValueInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleAddElement();
});
elementPriorityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleAddElement();
});

// Add Enter key support
shiftedStringsSize.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleConfirmShiftedStringsSize();
});
flipGameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handlePerformFlipGame();
});
// Add Enter key support
niceSubarrayK.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleCountNiceSubarrays();
});

// Add keyboard shortcut for reset (Left Shift + R)
document.addEventListener('keydown', (e) => {
    if (e.shiftKey && e.key === 'R') {
        if (priorityQueueActive) {
            handleRestoreOriginal();
        }
    }
});


