const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middleware/authMiddleware');
const {
  createRequest,
  getAllRequests,
  getMyRequests,
  updateRequestStatus
} = require('../controllers/requestController');

// Citizen creates request
router.post('/', verifyToken, requireRole('Citizen'), createRequest);

// Citizen views own requests
router.get('/my', verifyToken, requireRole('Citizen'), getMyRequests);

// Officer/Admin views all requests
router.get('/', verifyToken, requireRole('Officer'), getAllRequests);

// Officer/Admin updates request status
router.put('/:id/status', verifyToken, requireRole('Officer'), updateRequestStatus);

//payment
router.post('/', verifyToken, requireRole('Citizen'), createPayment);

module.exports = router;