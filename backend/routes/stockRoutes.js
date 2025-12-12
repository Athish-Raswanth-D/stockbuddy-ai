import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import {
    addStock,
    getUserStocks,
    updateStock,
    deleteStock,
    getLivePrice,
    getStockAIInsight,
    getStockAlerts,
    testEmail
} from '../controllers/stockController.js';

const router = express.Router();

// Stock management routes (protected)
router.post('/add', authMiddleware, addStock);
router.get('/user/:id', authMiddleware, getUserStocks);
router.put('/update/:id', authMiddleware, updateStock);
router.delete('/delete/:id', authMiddleware, deleteStock);

// Stock price route
router.get('/price/:symbol', getLivePrice);

// AI insight route
router.post('/ai-insight', authMiddleware, getStockAIInsight);

// Alert history route
router.get('/alerts/:stockId?', authMiddleware, getStockAlerts);

// Test email route
router.post('/test-email', authMiddleware, testEmail);

export default router;
