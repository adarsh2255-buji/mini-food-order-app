const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mini_food_app';

async function run() {
    await mongoose.connect(MONGODB_URI);
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const name = process.env.ADMIN_NAME || 'Admin';
    const password = process.env.ADMIN_PASSWORD || 'admin123';
    const existing = await User.findOne({ email });
    if (existing) {
        console.log('Admin already exists:', email);
    } else {
        const passwordHash = await bcrypt.hash(password, 10);
        await User.create({ name, email, passwordHash, role: 'admin' });
        console.log('Admin created:', email);
    }
    await mongoose.disconnect();
}

run().catch((e) => { console.error(e); process.exit(1); });


