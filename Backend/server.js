const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = require('./app');

dotenv.config();

mongoose.connect(process.env.DB_URL)
  .then(() => {
    app.listen(3000, () => console.log('Server running on port 5000'));
  })
  .catch(err => console.error('DB connection error:', err));