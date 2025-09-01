require('dotenv').config();
console.log('JWT_SECRET loaded:', !!process.env.JWT_SECRET);
console.log('MongoDB URI:', process.env.MONGODB_URI_DEV ? 'Set' : 'Not set');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const saleRoutes = require('./routes/sales');
const expenseRoutes = require('./routes/expenses');

console.log('📋 Registering routes...');

const app = express();

// Set default environment variables if not provided
process.env.NODE_ENV = process.env.NODE_ENV || 'development';
process.env.MONGODB_URI_DEV = process.env.MONGODB_URI_DEV || 'mongodb://localhost:27017/sales_management';
process.env.MONGODB_URI_PROD = process.env.MONGODB_URI_PROD || 'mongodb://localhost:27017/sales_management';

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Route Handlers
app.use('/api/auth', authRoutes);
console.log('✅ Auth routes registered at /api/auth');
app.use('/api/products', productRoutes);
console.log('✅ Product routes registered at /api/products');
app.use('/api/sales', saleRoutes);
console.log('✅ Sale routes registered at /api/sales');
app.use('/api/expenses', expenseRoutes);
console.log('✅ Expense routes registered at /api/expenses');

// Test endpoint to verify server is working
app.get('/api/test', (req, res) => {
    res.json({ message: 'Server is running!', timestamp: new Date().toISOString() });
});

// GET version for browser testing
app.get('/api/create-admin', async (req, res) => {
    try {
        const User = require('./models/User');
        
        // Check if admin already exists
        const existingAdmin = await User.findOne({ username: 'admin' });
        if (existingAdmin) {
            return res.json({ message: 'Admin user already exists' });
        }
        
        // Create admin user
        const adminUser = new User({
            username: 'admin',
            password: 'password',
            role: 'admin'
        });
        
        await adminUser.save();
        res.json({ message: 'Admin user created successfully', username: 'admin', password: 'password' });
    } catch (error) {
        console.error('Error creating admin:', error);
        res.status(500).json({ error: error.message });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        error: err.message || 'Something went wrong!',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Server running on port ${port}`));









