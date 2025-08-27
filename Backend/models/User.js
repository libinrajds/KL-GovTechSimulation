const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  mobile: String,
  salt: String,
  passwordHash: String,
  role: { type: String, enum: ['Admin', 'Officer', 'Citizen'], default: 'Citizen' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);




// --------------
//   "name": "LibinRaj",
//   "email": "libinraj2020@gmail.com",
//   "password": "Libin123",
//   "role": "citizen"
// --------------