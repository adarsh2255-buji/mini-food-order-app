 const express = require('express');
 const cors = require('cors');
 const mongoose = require('mongoose');
 
 const foodsRouter = require('./routes/foods');
 const ordersRouter = require('./routes/orders');
 const authRouter = require('./routes/auth');
 const contactRouter = require('./routes/contact');
 
 const PORT = process.env.PORT || 4000;
 const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://adarshsoman29_db_user:j26skoFHFfsCHRnO@cluster0.xkdeedf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

async function connectToDatabase(uri) {
    try {
        await mongoose.connect(uri, {
            autoIndex: true,
        });
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('MongoDB connection error:', error.message);
        process.exit(1);
    }
}

async function startServer() {
    await connectToDatabase(MONGODB_URI);

    const app = express();
    app.use(cors());
    app.use(express.json());

    app.get('/', (req, res) => {
        res.json({ status: 'ok', service: 'mini-food-backend' });
    });

     app.use('/api/foods', foodsRouter);
    app.use('/api/orders', ordersRouter);
     app.use('/api/auth', authRouter);
     app.use('/api/contact', contactRouter);

    app.use((err, req, res, next) => {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    });

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}

startServer();


