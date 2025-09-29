const mongoose = require('mongoose');
const Food = require('./models/Food');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://adarshsoman29_db_user:j26skoFHFfsCHRnO@cluster0.xkdeedf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

async function seed() {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const sampleFoods = [
        {
            name: 'Margherita Pizza',
            description: 'Classic pizza with tomato, mozzarella and basil',
            price: 8.99,
            imageUrl: 'https://images.unsplash.com/photo-1548365328-9f547fb09530',
            category: 'Pizza',
        },
        {
            name: 'Cheeseburger',
            description: 'Beef patty with cheese, lettuce and tomato',
            price: 7.49,
            imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
            category: 'Burgers',
        },
        {
            name: 'Caesar Salad',
            description: 'Romaine lettuce with parmesan and croutons',
            price: 6.25,
            imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd',
            category: 'Salads',
        },
    ];

    await Food.deleteMany({});
    await Food.insertMany(sampleFoods);
    console.log('Seeded foods');
    await mongoose.disconnect();
}

seed().catch((e) => {
    console.error(e);
    process.exit(1);
});


