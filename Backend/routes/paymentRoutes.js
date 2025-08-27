const express = require('express');
const router = express.Router();
const {
  createPayment,
  getMyPayments,
  getAllPayments,
  updatePaymentStatus
} = require('../controllers/paymentController');
const { authMiddleware, roleGuard } = require('../middleware/authMiddleware');

// Citizen: Create payment
router.post('/', authMiddleware, roleGuard(['Citizen']), createPayment);

// Citizen: View my payments
router.get('/my', authMiddleware, roleGuard(['Citizen']), getMyPayments);

// Officer/Admin: View all payments
router.get('/', authMiddleware, roleGuard(['Officer', 'Admin']), getAllPayments);

// Officer: Update payment status
router.put('/:id/status', authMiddleware, roleGuard(['Officer']), updatePaymentStatus);

module.exports = router;