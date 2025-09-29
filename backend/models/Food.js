const mongoose = require('mongoose');

const FoodSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        description: { type: String, default: '' },
        price: { type: Number, required: true, min: 0 },
        imageUrl: { type: String, default: '' },
        category: { type: String, default: 'General' },
        isAvailable: { type: Boolean, default: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Food', FoodSchema);

