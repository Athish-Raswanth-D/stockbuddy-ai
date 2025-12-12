import { supabase } from '../config/supabase.js';
import {
    getBuySellAnalysis,
    getRiskAssessment,
    generateTargetStopLoss,
    scanPatterns,
    getHoldingAdvice,
    calculateStrengthScore,
    analyzePortfolio,
    getDailyMarketView,
    trackStock
} from '../services/aiGuidanceService.js';
import { getStockNews, summarizeNews } from '../services/newsService.js';
import { getLearningModules, getGlossary, getQuickTips, getQuiz, askGemini } from '../services/educationService.js';

// Track Stock (Enhanced)
export const trackMyStock = async (req, res) => {
    try {
        const { symbol, currentPrice, buyPrice, volume } = req.body;

        if (!symbol || !currentPrice) {
            return res.status(400).json({ message: 'Symbol and current price are required' });
        }

        const tracking = await trackStock(symbol, currentPrice, buyPrice || currentPrice, volume || 0);
        res.status(200).json(tracking);
    } catch (error) {
        console.error('Track stock error:', error);
        res.status(500).json({ message: 'Error tracking stock' });
    }
};

// Buy/Sell Analysis
export const buySellAnalysis = async (req, res) => {
    try {
        const { symbol, currentPrice, buyPrice } = req.body;

        if (!symbol || !currentPrice) {
            return res.status(400).json({ message: 'Symbol and current price are required' });
        }

        const analysis = await getBuySellAnalysis(symbol, currentPrice, buyPrice || currentPrice);
        res.status(200).json(analysis);
    } catch (error) {
        console.error('Buy/Sell analysis error:', error);
        res.status(500).json({ message: 'Error performing buy/sell analysis' });
    }
};

// Risk Assessment
export const riskCheck = async (req, res) => {
    try {
        const { symbol, currentPrice, buyPrice, changePercent, volume } = req.body;

        if (!symbol || !currentPrice || !buyPrice) {
            return res.status(400).json({ message: 'Symbol, current price, and buy price are required' });
        }

        const assessment = await getRiskAssessment(symbol, currentPrice, buyPrice, changePercent || 0, volume || 0);
        res.status(200).json(assessment);
    } catch (error) {
        console.error('Risk check error:', error);
        res.status(500).json({ message: 'Error performing risk assessment' });
    }
};

// Generate Target and Stop-Loss
export const generateLevels = async (req, res) => {
    try {
        const { symbol, currentPrice, buyPrice } = req.body;

        if (!symbol || !currentPrice || !buyPrice) {
            return res.status(400).json({ message: 'Symbol, current price, and buy price are required' });
        }

        const levels = await generateTargetStopLoss(symbol, currentPrice, buyPrice);
        res.status(200).json(levels);
    } catch (error) {
        console.error('Generate levels error:', error);
        res.status(500).json({ message: 'Error generating target and stop-loss levels' });
    }
};

// Pattern Scanning
export const patternScan = async (req, res) => {
    try {
        const { symbol, currentPrice } = req.body;

        if (!symbol || !currentPrice) {
            return res.status(400).json({ message: 'Symbol and current price are required' });
        }

        const patterns = await scanPatterns(symbol, currentPrice);
        res.status(200).json(patterns);
    } catch (error) {
        console.error('Pattern scan error:', error);
        res.status(500).json({ message: 'Error scanning patterns' });
    }
};

// Holding Advice
export const holdingAdvice = async (req, res) => {
    try {
        const { symbol, currentPrice, buyPrice, holdingPeriod } = req.body;

        if (!symbol || !currentPrice || !buyPrice) {
            return res.status(400).json({ message: 'Symbol, current price, and buy price are required' });
        }

        const advice = await getHoldingAdvice(symbol, currentPrice, buyPrice, holdingPeriod || 0);
        res.status(200).json(advice);
    } catch (error) {
        console.error('Holding advice error:', error);
        res.status(500).json({ message: 'Error getting holding advice' });
    }
};

// Strength Score
export const strengthScore = async (req, res) => {
    try {
        const { symbol, currentPrice, changePercent } = req.body;

        if (!symbol || !currentPrice) {
            return res.status(400).json({ message: 'Symbol and current price are required' });
        }

        const score = await calculateStrengthScore(symbol, currentPrice, changePercent || 0);
        res.status(200).json(score);
    } catch (error) {
        console.error('Strength score error:', error);
        res.status(500).json({ message: 'Error calculating strength score' });
    }
};

// Portfolio Analysis
export const portfolioAnalysis = async (req, res) => {
    try {
        const userId = req.userId;

        const { data: stocks, error } = await supabase
            .from('stocks')
            .select('*')
            .eq('user_id', userId);

        if (error) {
            throw error;
        }

        const analysis = await analyzePortfolio(stocks);
        res.status(200).json(analysis);
    } catch (error) {
        console.error('Portfolio analysis error:', error);
        res.status(500).json({ message: 'Error analyzing portfolio' });
    }
};

// News Summary
export const newsSummary = async (req, res) => {
    try {
        const { symbol } = req.body;

        if (!symbol) {
            return res.status(400).json({ message: 'Symbol is required' });
        }

        const news = await getStockNews(symbol);
        const summary = await summarizeNews(symbol, news);

        res.status(200).json({
            news,
            summary
        });
    } catch (error) {
        console.error('News summary error:', error);
        res.status(500).json({ message: 'Error getting news summary' });
    }
};

// Daily Market View
export const marketView = async (req, res) => {
    try {
        const userId = req.userId;

        const { data: stocks, error } = await supabase
            .from('stocks')
            .select('*')
            .eq('user_id', userId);

        if (error) {
            throw error;
        }

        const view = await getDailyMarketView(stocks);
        res.status(200).json(view);
    } catch (error) {
        console.error('Market view error:', error);
        res.status(500).json({ message: 'Error getting market view' });
    }
};

// Education endpoints
export const getEducation = async (req, res) => {
    try {
        const modules = getLearningModules();
        res.status(200).json({ modules });
    } catch (error) {
        console.error('Get education error:', error);
        res.status(500).json({ message: 'Error getting education content' });
    }
};

export const getModuleQuiz = async (req, res) => {
    try {
        const { moduleId } = req.params;
        const quiz = getQuiz(parseInt(moduleId));

        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        res.status(200).json(quiz);
    } catch (error) {
        console.error('Get quiz error:', error);
        res.status(500).json({ message: 'Error getting quiz' });
    }
};

export const askQuestion = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question) {
            return res.status(400).json({ message: 'Question is required' });
        }

        const answer = await askGemini(question);
        res.status(200).json(answer);
    } catch (error) {
        console.error('Ask Gemini error:', error);
        res.status(500).json({ message: 'Error getting answer' });
    }
};

export const getGlossaryTerms = async (req, res) => {
    try {
        const glossary = getGlossary();
        res.status(200).json({ glossary });
    } catch (error) {
        console.error('Get glossary error:', error);
        res.status(500).json({ message: 'Error getting glossary' });
    }
};

export const getTips = async (req, res) => {
    try {
        const tips = getQuickTips();
        res.status(200).json({ tips });
    } catch (error) {
        console.error('Get tips error:', error);
        res.status(500).json({ message: 'Error getting tips' });
    }
};
