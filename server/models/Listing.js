const mongoose = require('mongoose');
const COLLEGES = require('../constants/colleges');

const CATEGORIES = ['Books', 'Cycles', 'Electronics', 'Furniture', 'Gadgets', 'Stationery', 'Clothing', 'Other'];

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, enum: CATEGORIES },
    images: [
      {
        url: { type: String, required: true },
        public_id: { type: String, required: true },
      },
    ],
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    isSold: { type: Boolean, default: false },
    college: { type: String, trim: true, enum: COLLEGES },
  },
  { timestamps: true }
);

listingSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Listing', listingSchema);
