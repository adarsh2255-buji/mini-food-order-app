const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema(
    {
        food: { type: mongoose.Schema.Types.ObjectId, ref: 'Food', required: true },
        quantity: { type: Number, required: true, min: 1 },
        unitPrice: { type: Number, required: true, min: 0 },
    },
    { _id: false }
);

const OrderSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
        customerName: { type: String, required: true, trim: true },
        customerPhone: { type: String, required: true, trim: true },
        customerAddress: { type: String, required: true, trim: true },
        items: { type: [OrderItemSchema], required: true, validate: v => v.length > 0 },
        totalAmount: { type: Number, required: true, min: 0 },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'preparing', 'delivered', 'cancelled'],
            default: 'pending',
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Order', OrderSchema);

