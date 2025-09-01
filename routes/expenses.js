const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

// Create expense (authenticated users)
router.post('/', auth, expenseController.createExpense);

// Get all expenses (authenticated users)
router.get('/', auth, expenseController.getAllExpenses);

// Update expense (authenticated users)
router.put('/:id', auth, expenseController.updateExpense);

// Delete expense (authenticated users)
router.delete('/:id', auth, expenseController.deleteExpense);

// Analytics and reporting endpoints
router.get('/stats/expenses', auth, adminAuth, expenseController.getExpenseStats);
router.get('/analytics/expenses', auth, adminAuth, expenseController.getExpenseAnalytics);
router.get('/total', auth, adminAuth, expenseController.getTotalExpenses);

module.exports = router;
