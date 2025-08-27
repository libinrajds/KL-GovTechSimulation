const ServiceRequest = require('../models/ServiceRequest');

exports.createRequest = async (req, res) => {
  try {
    const { serviceType, description, feeAmount } = req.body;
    const request = new ServiceRequest({
      userId: req.user.id,
      serviceType,
      description,
      feeAmount
    });
    await request.save();
    res.status(201).json({ message: 'Request submitted', request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to submit request' });
  }
};

exports.getAllRequests = async (req, res) => {
  try {
    const requests = await ServiceRequest.find().populate('userId', 'name email');
    res.status(200).json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
};

exports.getMyRequests = async (req, res) => {
  try {
    const requests = await ServiceRequest.find({ userId: req.user.id });
    res.status(200).json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch your requests' });
  }
};

exports.updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updated = await ServiceRequest.findByIdAndUpdate(id, { status }, { new: true });
    res.status(200).json({ message: 'Status updated', updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update status' });
  }
  await logAction(req.user.id, 'Created service request');
await logAction(req.user.id, `Updated request status to ${status}`);
};