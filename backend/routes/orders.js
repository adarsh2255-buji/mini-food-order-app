const express = require('express');
const Order = require('../models/Order');
const Food = require('../models/Food');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// Admin: list all orders
router.get('/', requireAuth, async (req, res, next) => {
    try {
        const query = req.user.role === 'admin' ? {} : { user: req.user.id };
        const orders = await Order.find(query).sort({ createdAt: -1 }).populate('items.food');
        res.json(orders);
    } catch (err) {
        next(err);
    }
}); 

// User: create order (requires login so we can attach userId)
router.post('/', requireAuth, async (req, res, next) => {
    try {
        const { customerName, customerPhone, customerAddress, items } = req.body;

        if (!customerName || !customerPhone || !customerAddress || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: 'Invalid order payload' });
        }

        let totalAmount = 0;
        const normalizedItems = [];

        for (const item of items) {
            const { foodId, quantity } = item;
            if (!foodId || !quantity || quantity <= 0) {
                return res.status(400).json({ error: 'Invalid order item' });
            }
            const food = await Food.findById(foodId);
            if (!food || !food.isAvailable) {
                return res.status(400).json({ error: 'Food not available' });
            }
            const unitPrice = food.price;
            totalAmount += unitPrice * quantity;
            normalizedItems.push({ food: food._id, quantity, unitPrice });
        }

        const order = await Order.create({
            user: req.user.id,
            customerName,
            customerPhone,
            customerAddress,
            items: normalizedItems,
            totalAmount,
        });

        const populated = await order.populate('items.food');
        res.status(201).json(populated);
    } catch (err) {
        next(err);
    }
});

module.exports = router;


