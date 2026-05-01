/**
 * Greedy Algorithm Implementations
 * Returns: { result, steps, explanation, complexity }
 */

/**
 * Activity Selection Problem
 * Selects maximum number of non-overlapping activities
 * Input: Array of objects with {start, end, activity}
 */
function activitySelection(activities) {
  const startTime = performance.now();
  const steps = [];

  try {
    // Input validation
    if (!Array.isArray(activities) || activities.length === 0) {
      throw new Error('Activities must be a non-empty array');
    }

    steps.push(`Total activities: ${activities.length}`);

    // Sort by end time (greedy approach)
    const sorted = activities
      .map((act, idx) => ({ ...act, originalIdx: idx }))
      .sort((a, b) => a.end - b.end);

    steps.push(`Sorted by end time: ${sorted.map(a => a.activity || `Act${a.originalIdx}`).join(', ')}`);

    const selected = [sorted[0]];
    steps.push(`Selected first activity: ${sorted[0].activity || `Act${sorted[0].originalIdx}`} (${sorted[0].start}-${sorted[0].end})`);

    // Greedy selection: pick activities that don't overlap with last selected
    for (let i = 1; i < sorted.length; i++) {
      if (sorted[i].start >= selected[selected.length - 1].end) {
        selected.push(sorted[i]);
        steps.push(`Selected: ${sorted[i].activity || `Act${sorted[i].originalIdx}`} (${sorted[i].start}-${sorted[i].end})`);
      } else {
        steps.push(`Skipped: ${sorted[i].activity || `Act${sorted[i].originalIdx}`} (overlaps with previous)`);
      }
    }

    const executionTime = (performance.now() - startTime).toFixed(4);

    return {
      result: selected.map(a => ({
        activity: a.activity,
        start: a.start,
        end: a.end
      })),
      steps,
      explanation: `Activity Selection using greedy approach: selected ${selected.length} non-overlapping activities from ${activities.length} total`,
      complexity: {
        time: 'O(n log n)',
        space: 'O(n)'
      },
      executionTime: parseFloat(executionTime)
    };
  } catch (error) {
    steps.push(`Error: ${error.message}`);
    return {
      result: null,
      steps,
      explanation: `Error in activity selection: ${error.message}`,
      complexity: { time: 'N/A', space: 'N/A' },
      executionTime: (performance.now() - startTime).toFixed(4),
      error: error.message
    };
  }
}

/**
 * Fractional Knapsack Problem
 * Select items (fraction allowed) to maximize value with weight limit
 * Input: Array of {value, weight}, capacity
 */
function fractionalKnapsack(items, capacity) {
  const startTime = performance.now();
  const steps = [];

  try {
    // Input validation
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error('Items must be a non-empty array');
    }
    if (!capacity || capacity <= 0) {
      throw new Error('Capacity must be a positive number');
    }

    steps.push(`Items count: ${items.length}, Capacity: ${capacity}`);

    // Calculate value-to-weight ratio
    const itemsWithRatio = items.map((item, idx) => ({
      ...item,
      ratio: item.value / item.weight,
      originalIdx: idx
    }));

    // Sort by value-to-weight ratio in descending order
    itemsWithRatio.sort((a, b) => b.ratio - a.ratio);
    steps.push(`Sorted by value/weight ratio (descending): ${itemsWithRatio.map(i => `Item${i.originalIdx}(${i.ratio.toFixed(2)})`).join(', ')}`);

    const selected = [];
    let totalValue = 0;
    let totalWeight = 0;

    // Greedily select items
    for (const item of itemsWithRatio) {
      if (totalWeight + item.weight <= capacity) {
        // Take full item
        selected.push({
          itemIndex: item.originalIdx,
          value: item.value,
          weight: item.weight,
          fraction: 1
        });
        totalValue += item.value;
        totalWeight += item.weight;
        steps.push(`Took Item${item.originalIdx} fully: value=${item.value}, weight=${item.weight}`);
      } else if (totalWeight < capacity) {
        // Take fraction of item
        const remainingCapacity = capacity - totalWeight;
        const fraction = remainingCapacity / item.weight;
        selected.push({
          itemIndex: item.originalIdx,
          value: (item.value * fraction).toFixed(4),
          weight: remainingCapacity,
          fraction: fraction.toFixed(4)
        });
        totalValue += item.value * fraction;
        totalWeight = capacity;
        steps.push(`Took fraction ${fraction.toFixed(4)} of Item${item.originalIdx}: value=${(item.value * fraction).toFixed(4)}`);
      }
    }

    const executionTime = (performance.now() - startTime).toFixed(4);

    return {
      result: {
        selected,
        totalValue: parseFloat(totalValue.toFixed(4)),
        totalWeight: totalWeight
      },
      steps,
      explanation: `Fractional Knapsack: selected items with ${parseFloat(totalValue.toFixed(4))} total value and ${totalWeight} total weight`,
      complexity: {
        time: 'O(n log n)',
        space: 'O(n)'
      },
      executionTime: parseFloat(executionTime)
    };
  } catch (error) {
    steps.push(`Error: ${error.message}`);
    return {
      result: null,
      steps,
      explanation: `Error in fractional knapsack: ${error.message}`,
      complexity: { time: 'N/A', space: 'N/A' },
      executionTime: (performance.now() - startTime).toFixed(4),
      error: error.message
    };
  }
}

module.exports = {
  activitySelection,
  fractionalKnapsack
};