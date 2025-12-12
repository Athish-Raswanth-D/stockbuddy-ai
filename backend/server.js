import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import stockRoutes from './routes/stockRoutes.js';
import guidanceRoutes from './routes/guidanceRoutes.js';
import { testConnection } from './config/supabase.js';
import { startPriceMonitoring } from './services/cronService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/stocks', stockRoutes);
app.use('/api/guidance', guidanceRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

// Start server
const startServer = async () => {
    try {
        // Test Supabase connection
        const connected = await testConnection();

        if (!connected) {
            console.error('❌ Failed to connect to Supabase. Please check your credentials.');
            console.log('\n📝 Setup Instructions:');
            console.log('1. Go to https://supabase.com and create a free account');
            console.log('2. Create a new project');
            console.log('3. Go to Project Settings > API');
            console.log('4. Copy the URL and anon/public key');
            console.log('5. Update your .env file with SUPABASE_URL and SUPABASE_ANON_KEY');
            console.log('6. Go to SQL Editor and run the schema.sql file\n');
            process.exit(1);
        }

        // Start server
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);

            // Start cron job for price monitoring
            startPriceMonitoring();
        });
    } catch (error) {
        console.error('❌ Server startup error:', error);
        process.exit(1);
    }
};

startServer();

export default app;
