import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import {
    trackMyStock,
    buySellAnalysis,
    riskCheck,
    generateLevels,
    patternScan,
    holdingAdvice,
    strengthScore,
    portfolioAnalysis,
    newsSummary,
    marketView,
    getEducation,
    getModuleQuiz,
    askQuestion,
    getGlossaryTerms,
    getTips
} from '../controllers/guidanceController.js';

const router = express.Router();

// AI Guidance Routes (all protected)
router.post('/track-stock', authMiddleware, trackMyStock);
router.post('/buy-sell-analysis', authMiddleware, buySellAnalysis);
router.post('/risk-check', authMiddleware, riskCheck);
router.post('/generate-levels', authMiddleware, generateLevels);
router.post('/pattern-scan', authMiddleware, patternScan);
router.post('/holding-advice', authMiddleware, holdingAdvice);
router.post('/strength-score', authMiddleware, strengthScore);
router.get('/portfolio-analysis', authMiddleware, portfolioAnalysis);
router.post('/news-summary', authMiddleware, newsSummary);
router.get('/market-view', authMiddleware, marketView);

// Education Routes (protected)
router.get('/education/modules', authMiddleware, getEducation);
router.get('/education/quiz/:moduleId', authMiddleware, getModuleQuiz);
router.post('/education/ask', authMiddleware, askQuestion);
router.get('/education/glossary', authMiddleware, getGlossaryTerms);
router.get('/education/tips', authMiddleware, getTips);

export default router;
