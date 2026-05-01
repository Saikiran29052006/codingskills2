const express = require('express');
const algorithmController = require('../controllers/algorithmController');

const router = express.Router();

// Greedy Algorithms
router.post('/greedy/activity-selection', algorithmController.activitySelection);
router.post('/greedy/fractional-knapsack', algorithmController.fractionalKnapsack);

// Dynamic Programming Algorithms
router.post('/dp/knapsack-01', algorithmController.knapsack01);
router.post('/dp/lcs', algorithmController.lcs);

// Fibonacci Comparison
router.post('/compare/fibonacci', algorithmController.fibonacciCompare);

// History
router.get('/history', algorithmController.getHistory);
router.delete('/history', algorithmController.clearHistory);

module.exports = router;