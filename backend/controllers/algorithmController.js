const User = require('../models/User');
const greedyAlgorithms = require('../algorithms/greedy');
const dpAlgorithms = require('../algorithms/dp');

/**
 * Activity Selection Algorithm
 */
exports.activitySelection = async (req, res) => {
  try {
    const { activities } = req.body;

    if (!activities || !Array.isArray(activities)) {
      return res.status(400).json({ error: 'Activities must be an array' });
    }

    const result = greedyAlgorithms.activitySelection(activities);

    // Store in user history
    const user = await User.findById(req.userId);
    await user.addToHistory({
      algorithm: 'activitySelection',
      input: activities,
      result: result.result,
      steps: result.steps,
      explanation: result.explanation,
      executionTime: result.executionTime,
      complexity: result.complexity
    });

    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Fractional Knapsack Algorithm
 */
exports.fractionalKnapsack = async (req, res) => {
  try {
    const { items, capacity } = req.body;

    if (!items || !Array.isArray(items) || !capacity) {
      return res.status(400).json({ error: 'Items array and capacity required' });
    }

    const result = greedyAlgorithms.fractionalKnapsack(items, capacity);

    // Store in user history
    const user = await User.findById(req.userId);
    await user.addToHistory({
      algorithm: 'fractionalKnapsack',
      input: { items, capacity },
      result: result.result,
      steps: result.steps,
      explanation: result.explanation,
      executionTime: result.executionTime,
      complexity: result.complexity
    });

    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * 0/1 Knapsack Algorithm
 */
exports.knapsack01 = async (req, res) => {
  try {
    const { items, capacity } = req.body;

    if (!items || !Array.isArray(items) || !capacity) {
      return res.status(400).json({ error: 'Items array and capacity required' });
    }

    const result = dpAlgorithms.knapsack01(items, capacity);

    // Store in user history
    const user = await User.findById(req.userId);
    await user.addToHistory({
      algorithm: 'knapsack01',
      input: { items, capacity },
      result: result.result,
      steps: result.steps,
      explanation: result.explanation,
      executionTime: result.executionTime,
      complexity: result.complexity
    });

    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Longest Common Subsequence Algorithm
 */
exports.lcs = async (req, res) => {
  try {
    const { text1, text2 } = req.body;

    if (typeof text1 !== 'string' || typeof text2 !== 'string') {
      return res.status(400).json({ error: 'Both text1 and text2 must be strings' });
    }

    const result = dpAlgorithms.lcs(text1, text2);

    // Store in user history
    const user = await User.findById(req.userId);
    await user.addToHistory({
      algorithm: 'lcs',
      input: { text1, text2 },
      result: result.result,
      steps: result.steps,
      explanation: result.explanation,
      executionTime: result.executionTime,
      complexity: result.complexity
    });

    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Fibonacci Algorithm Comparison
 * Compares recursion, memoization, and tabulation
 */
exports.fibonacciCompare = async (req, res) => {
  try {
    const { n } = req.body;

    if (!Number.isInteger(n) || n < 0 || n > 30) {
      return res.status(400).json({ 
        error: 'n must be an integer between 0 and 30' 
      });
    }

    const recursionResult = dpAlgorithms.fibonacciRecursion(n);
    const memoResult = dpAlgorithms.fibonacciMemoization(n);
    const tabulationResult = dpAlgorithms.fibonacciTabulation(n);

    const comparisonData = {
      n,
      results: {
        recursion: {
          result: recursionResult.result,
          executionTime: recursionResult.executionTime,
          complexity: recursionResult.complexity,
          callCount: recursionResult.recursionStats?.callCount
        },
        memoization: {
          result: memoResult.result,
          executionTime: memoResult.executionTime,
          complexity: memoResult.complexity,
          cacheSize: memoResult.memoizationStats?.cacheSize
        },
        tabulation: {
          result: tabulationResult.result,
          executionTime: tabulationResult.executionTime,
          complexity: tabulationResult.complexity,
          tableSize: tabulationResult.tabulationStats?.tableSize
        }
      },
      speedupMemoOverRecursion: (recursionResult.executionTime / memoResult.executionTime).toFixed(2),
      speedupTabulationOverRecursion: (recursionResult.executionTime / tabulationResult.executionTime).toFixed(2)
    };

    // Store primary method in history
    const user = await User.findById(req.userId);
    await user.addToHistory({
      algorithm: 'fibonacci',
      input: { n, comparison: true },
      result: comparisonData,
      steps: [
        `Compared fibonacci(${n}) across 3 approaches`,
        `Recursion: ${recursionResult.executionTime}ms`,
        `Memoization: ${memoResult.executionTime}ms`,
        `Tabulation: ${tabulationResult.executionTime}ms`
      ],
      explanation: 'Fibonacci comparison: recursion vs memoization vs tabulation',
      executionTime: recursionResult.executionTime,
      complexity: { time: 'Varies by method', space: 'Varies by method' }
    });

    res.json({
      success: true,
      ...comparisonData
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get User Algorithm History
 */
exports.getHistory = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      success: true,
      history: user.history,
      totalRuns: user.history.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Clear User History
 */
exports.clearHistory = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.history = [];
    await user.save();

    res.json({
      success: true,
      message: 'History cleared'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};