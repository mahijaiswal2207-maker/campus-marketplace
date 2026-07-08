const mongoose = require('mongoose');
const COLLEGES = require('../constants/colleges');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phone: { type: String, trim: true },
    whatsapp: { type: String, trim: true },
    college: { type: String, required: true, trim: true, enum: COLLEGES },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
