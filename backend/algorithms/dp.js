/**
 * Dynamic Programming Algorithm Implementations
 * Returns: { result, steps, explanation, complexity, executionTime }
 */

/**
 * 0/1 Knapsack Problem using DP
 * Input: items array {value, weight}, capacity
 */
function knapsack01(items, capacity) {
  const startTime = performance.now();
  const steps = [];

  try {
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error('Items must be a non-empty array');
    }
    if (!capacity || capacity <= 0) {
      throw new Error('Capacity must be a positive number');
    }

    const n = items.length;
    steps.push(`Items: ${n}, Capacity: ${capacity}`);

    // Create DP table: dp[i][w] = max value with first i items and weight w
    const dp = Array(n + 1).fill(null).map(() => Array(capacity + 1).fill(0));

    // Fill DP table
    for (let i = 1; i <= n; i++) {
      for (let w = 0; w <= capacity; w++) {
        // Don't take item
        dp[i][w] = dp[i - 1][w];

        // Take item if it fits
        if (items[i - 1].weight <= w) {
          const takeValue = items[i - 1].value + dp[i - 1][w - items[i - 1].weight];
          if (takeValue > dp[i][w]) {
            dp[i][w] = takeValue;
          }
        }
      }
    }

    steps.push('DP table computed');

    // Backtrack to find selected items
    const selected = [];
    let w = capacity;
    for (let i = n; i > 0; i--) {
      if (dp[i][w] !== dp[i - 1][w]) {
        selected.push({
          itemIndex: i - 1,
          value: items[i - 1].value,
          weight: items[i - 1].weight
        });
        w -= items[i - 1].weight;
        steps.push(`Selected item ${i - 1}: value=${items[i - 1].value}, weight=${items[i - 1].weight}`);
      }
    }

    const maxValue = dp[n][capacity];
    const executionTime = (performance.now() - startTime).toFixed(4);

    return {
      result: {
        maxValue,
        selected: selected.reverse(),
        totalWeight: selected.reduce((sum, item) => sum + item.weight, 0)
      },
      steps,
      explanation: `0/1 Knapsack DP: maximum value ${maxValue} with ${selected.length} items`,
      complexity: {
        time: 'O(n × capacity)',
        space: 'O(n × capacity)'
      },
      executionTime: parseFloat(executionTime)
    };
  } catch (error) {
    steps.push(`Error: ${error.message}`);
    return {
      result: null,
      steps,
      explanation: `Error in 0/1 knapsack: ${error.message}`,
      complexity: { time: 'N/A', space: 'N/A' },
      executionTime: (performance.now() - startTime).toFixed(4),
      error: error.message
    };
  }
}

/**
 * Longest Common Subsequence using DP
 * Input: two strings
 */
function lcs(text1, text2) {
  const startTime = performance.now();
  const steps = [];

  try {
    if (typeof text1 !== 'string' || typeof text2 !== 'string') {
      throw new Error('Both inputs must be strings');
    }

    const m = text1.length;
    const n = text2.length;
    steps.push(`String 1: "${text1}" (length ${m}), String 2: "${text2}" (length ${n})`);

    // Create DP table
    const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));

    // Fill DP table
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (text1[i - 1] === text2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
      }
    }

    steps.push('DP table computed');

    // Backtrack to find LCS
    let lcsString = '';
    let i = m, j = n;
    while (i > 0 && j > 0) {
      if (text1[i - 1] === text2[j - 1]) {
        lcsString = text1[i - 1] + lcsString;
        i--;
        j--;
      } else if (dp[i - 1][j] > dp[i][j - 1]) {
        i--;
      } else {
        j--;
      }
    }

    steps.push(`LCS found: "${lcsString}"`);

    const executionTime = (performance.now() - startTime).toFixed(4);

    return {
      result: {
        lcs: lcsString,
        length: lcsString.length
      },
      steps,
      explanation: `Longest Common Subsequence: "${lcsString}" with length ${lcsString.length}`,
      complexity: {
        time: 'O(m × n)',
        space: 'O(m × n)'
      },
      executionTime: parseFloat(executionTime)
    };
  } catch (error) {
    steps.push(`Error: ${error.message}`);
    return {
      result: null,
      steps,
      explanation: `Error in LCS: ${error.message}`,
      complexity: { time: 'N/A', space: 'N/A' },
      executionTime: (performance.now() - startTime).toFixed(4),
      error: error.message
    };
  }
}

/**
 * Fibonacci with Memoization
 * Input: n (positive integer)
 */
function fibonacciMemoization(n) {
  const startTime = performance.now();
  const steps = [];
  const memo = {};

  try {
    if (!Number.isInteger(n) || n < 0) {
      throw new Error('Input must be a non-negative integer');
    }
    if (n > 50) {
      throw new Error('Input too large (max 50 for performance)');
    }

    steps.push(`Computing fibonacci(${n}) using memoization`);

    const fib = (num) => {
      if (num in memo) {
        steps.push(`Cache hit: fib(${num}) = ${memo[num]}`);
        return memo[num];
      }

      if (num <= 1) {
        memo[num] = num;
        return num;
      }

      memo[num] = fib(num - 1) + fib(num - 2);
      steps.push(`Computed: fib(${num}) = ${memo[num]}`);
      return memo[num];
    };

    const result = fib(n);
    const executionTime = (performance.now() - startTime).toFixed(4);

    return {
      result,
      steps: steps.slice(0, 20), // Limit output for large n
      explanation: `Fibonacci memoization F(${n}) = ${result}, ${Object.keys(memo).length} cache entries`,
      complexity: {
        time: 'O(n)',
        space: 'O(n)'
      },
      executionTime: parseFloat(executionTime),
      memoizationStats: {
        cacheSize: Object.keys(memo).length,
        memoTable: memo
      }
    };
  } catch (error) {
    steps.push(`Error: ${error.message}`);
    return {
      result: null,
      steps,
      explanation: `Error in fibonacci memoization: ${error.message}`,
      complexity: { time: 'N/A', space: 'N/A' },
      executionTime: (performance.now() - startTime).toFixed(4),
      error: error.message
    };
  }
}

/**
 * Fibonacci with Tabulation
 * Input: n (positive integer)
 */
function fibonacciTabulation(n) {
  const startTime = performance.now();
  const steps = [];

  try {
    if (!Number.isInteger(n) || n < 0) {
      throw new Error('Input must be a non-negative integer');
    }
    if (n > 50) {
      throw new Error('Input too large (max 50 for performance)');
    }

    steps.push(`Computing fibonacci(${n}) using tabulation`);

    if (n <= 1) {
      steps.push(`Base case: F(${n}) = ${n}`);
      return {
        result: n,
        steps,
        explanation: `Fibonacci tabulation F(${n}) = ${n}`,
        complexity: { time: 'O(n)', space: 'O(n)' },
        executionTime: (performance.now() - startTime).toFixed(4),
        tabulationStats: { tableSize: 1 }
      };
    }

    const dp = [0, 1];
    steps.push('Initialized: dp[0]=0, dp[1]=1');

    for (let i = 2; i <= n; i++) {
      dp[i] = dp[i - 1] + dp[i - 2];
      if (i <= 10) {
        steps.push(`dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i]}`);
      }
    }

    if (n > 10) {
      steps.push(`... (computed up to dp[${n}])`);
    }

    steps.push(`Result: F(${n}) = ${dp[n]}`);

    const executionTime = (performance.now() - startTime).toFixed(4);

    return {
      result: dp[n],
      steps,
      explanation: `Fibonacci tabulation F(${n}) = ${dp[n]}`,
      complexity: {
        time: 'O(n)',
        space: 'O(n)'
      },
      executionTime: parseFloat(executionTime),
      tabulationStats: {
        tableSize: dp.length,
        table: dp
      }
    };
  } catch (error) {
    steps.push(`Error: ${error.message}`);
    return {
      result: null,
      steps,
      explanation: `Error in fibonacci tabulation: ${error.message}`,
      complexity: { time: 'N/A', space: 'N/A' },
      executionTime: (performance.now() - startTime).toFixed(4),
      error: error.message
    };
  }
}

/**
 * Fibonacci Naive Recursion (for comparison only - slow!)
 * Input: n (positive integer, max 30 for practical use)
 */
function fibonacciRecursion(n) {
  const startTime = performance.now();
  const steps = [];
  let callCount = 0;

  try {
    if (!Number.isInteger(n) || n < 0) {
      throw new Error('Input must be a non-negative integer');
    }
    if (n > 30) {
      throw new Error('Input too large for recursion (max 30)');
    }

    steps.push(`Computing fibonacci(${n}) using naive recursion`);

    const fib = (num) => {
      callCount++;
      if (num <= 1) {
        return num;
      }
      return fib(num - 1) + fib(num - 2);
    };

    const result = fib(n);
    const executionTime = (performance.now() - startTime).toFixed(4);

    return {
      result,
      steps: [...steps, `Total recursive calls: ${callCount}`],
      explanation: `Fibonacci recursion F(${n}) = ${result}, made ${callCount} function calls`,
      complexity: {
        time: 'O(2^n)',
        space: 'O(n)'
      },
      executionTime: parseFloat(executionTime),
      recursionStats: {
        callCount,
        efficiency: 'Very inefficient due to exponential calls'
      }
    };
  } catch (error) {
    steps.push(`Error: ${error.message}`);
    return {
      result: null,
      steps,
      explanation: `Error in fibonacci recursion: ${error.message}`,
      complexity: { time: 'N/A', space: 'N/A' },
      executionTime: (performance.now() - startTime).toFixed(4),
      error: error.message
    };
  }
}

module.exports = {
  knapsack01,
  lcs,
  fibonacciMemoization,
  fibonacciTabulation,
  fibonacciRecursion
};