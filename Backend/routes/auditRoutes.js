const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middleware/authMiddleware');
const AuditLog = require('../models/AuditLog');

router.get('/', verifyToken, requireRole('Admin'), async (req, res) => {
  try {
    const logs = await AuditLog.find().populate('userId', 'name email');
    res.status(200).json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch audit logs' });
  }
});

module.exports = router;