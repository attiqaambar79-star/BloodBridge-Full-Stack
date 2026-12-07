
import 'dotenv/config';

import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/auth.js';
import donorRoutes from './routes/donors.js';
import adminRoutes from './routes/admin.js';

// Current directory
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Express application
const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: true }));

// Frontend folder
app.use(express.static(path.join(__dirname, '../frontend')));

// Health Check API
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        app: 'BloodBridge'
    });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/donors', donorRoutes);
app.use('/api/admin', adminRoutes);

// 404 Error
app.use((req, res) => {
    res.status(404).json({
        message: 'Page ya API route nahi mila.'
    });
});

// Check environment variables
if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
    console.error('MONGODB_URI aur JWT_SECRET .env mein set karein.');
    process.exit(1);
}

// Connect MongoDB and start server
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully!');

        app.listen(PORT, () => {
            console.log(`BloodBridge running at http://localhost:${PORT}`);
        });
    })
    .catch(error => {
        console.error('MongoDB connection error:', error.message);
        process.exit(1);
    });
