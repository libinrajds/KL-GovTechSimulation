const Payment = require('../models/Payment');
const AuditLog = require('../models/AuditLog');

exports.createPayment = async (req, res) => {
  const { requestId, amount } = req.body;

  const payment = await Payment.create({
    requestId,
    amount,
    status: 'Pending',
    gatewayResponse: {
      transactionId: `TXN-${Date.now()}`,
      gateway: 'MockGateway',
      message: 'Payment initiated',
      raw: {}
    }
  });

  await AuditLog.create({ userId: req.user.userId, action: 'payment-create' });
  res.status(201).json(payment);
};

exports.getMyPayments = async (req, res) => {
  const payments = await Payment.find({ userId: req.user.userId }).populate('requestId');
  res.json(payments);
};

exports.getAllPayments = async (req, res) => {
  const payments = await Payment.find().populate('requestId');
  res.json(payments);
};

exports.updatePaymentStatus = async (req, res) => {
  const { status, message } = req.body;
  const payment = await Payment.findByIdAndUpdate(
    req.params.id,
    {
      status,
      'gatewayResponse.message': message
    },
    { new: true }
  );

  await AuditLog.create({ userId: req.user.userId, action: `payment-${status.toLowerCase()}` });
  res.json(payment);
};