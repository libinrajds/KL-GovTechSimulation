const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimiter = require('./middleware/rateLimiter');

const app = express();
app.use(helmet());
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(rateLimiter);

// Routes
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/requests', require('./routes/requestRoutes'));

//req routes
const requestRoutes = require('./routes/requestRoutes');
app.use('/api/requests', requestRoutes);

//auditroutes
const auditRoutes = require('./routes/auditRoutes');
app.use('/api/audits', auditRoutes);

//cors
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

//errorhandler
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

// paymentRoutes
const paymentRoutes = require('./routes/paymentRoutes');
app.use('/api/payments', paymentRoutes);


module.exports = app;