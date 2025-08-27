const AuditLog = require('../models/AuditLog');

const logAction = async (userId, action) => {
  try {
    await AuditLog.create({ userId, action });
  } catch (err) {
    console.error('Audit log failed:', err);
  }
};

module.exports = { logAction };