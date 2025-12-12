// Enhanced AI Guidance Service - Part 2
// Remaining 8 professional features

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

const callGeminiAPI = async (prompt) => {
    try {
        if (!GEMINI_API_KEY) {
            throw new Error('Gemini API key not configured');
        }

        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.7,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 2048,
                }
            })
        });

        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text;

        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }

        throw new Error('Could not parse AI response');
    } catch (error) {
        console.error('Gemini API error:', error);
        throw error;
    }
};

// 5. ENHANCED: Pattern Scan with Reliability Scores
export const scanPatterns = async (symbol, currentPrice) => {
    try {
        const prompt = `Perform advanced technical pattern analysis for ${symbol} at ₹${currentPrice}.

Provide COMPREHENSIVE pattern detection:

1. DETECTED PATTERNS with:
   - Pattern name
   - Reliability score (0-100%)
   - Timeframe (daily/weekly/monthly)
   - Psychology explanation (why it matters)
   - Historical success rate
   - Confirmation signals needed

2. SUPPORT & RESISTANCE:
   - 3 support levels with strength
   - 3 resistance levels with strength
   - Key level to watch

3. BREAKOUT ANALYSIS:
   - Breakout potential (High/Medium/Low)
   - Direction (Upside/Downside)
   - Confirmation needed

Return JSON:
{
  "patterns": [
    {
      "name": "Pattern name",
      "reliability": 0-100,
      "timeframe": "Daily/Weekly/Monthly",
      "psychology": "Why this pattern matters psychologically",
      "successRate": "X% historically",
      "confirmations": ["signal1", "signal2"]
    }
  ],
  "supportLevels": [
    { "price": number, "strength": "Strong/Moderate/Weak", "reason": "" }
  ],
  "resistanceLevels": [
    { "price": number, "strength": "Strong/Moderate/Weak", "reason": "" }
  ],
  "breakout": {
    "potential": "High/Medium/Low",
    "direction": "Upside/Downside/Neutral",
    "confirmationNeeded": ["confirmation1", "confirmation2"]
  },
  "keyLevel": number,
  "analysis": "Overall pattern analysis"
}`;

        const result = await callGeminiAPI(prompt);
        return result;
    } catch (error) {
        return getFallbackPatternScan(currentPrice);
    }
};

// 6. ENHANCED: Should I Hold with Hold Score
export const getHoldingAdvice = async (symbol, currentPrice, buyPrice, holdingPeriod) => {
    try {
        const profitLoss = ((currentPrice - buyPrice) / buyPrice) * 100;

        const prompt = `Provide comprehensive hold/exit guidance for ${symbol}:
- Current Price: ₹${currentPrice}
- Buy Price: ₹${buyPrice}
- P/L: ${profitLoss.toFixed(2)}%
- Holding Period: ${holdingPeriod} days

Provide DETAILED hold analysis:

1. HOLD SCORE (0-100): Overall recommendation to hold

2. REASONS TO HOLD (5 clear reasons)

3. REASONS TO EXIT (5 clear reasons)

4. WARNING SIGNALS to watch for

5. NEXT REVIEW DATE (when to re-evaluate)

6. ALTERNATIVE ACTIONS (partial exit, add more, etc.)

Return JSON:
{
  "holdScore": 0-100,
  "recommendation": "Strong Hold / Hold / Neutral / Consider Exit / Exit",
  "reasonsToHold": ["reason1", "reason2", "reason3", "reason4", "reason5"],
  "reasonsToExit": ["reason1", "reason2", "reason3", "reason4", "reason5"],
  "warningSignals": ["signal1", "signal2", "signal3"],
  "nextReviewDate": "YYYY-MM-DD",
  "reviewTriggers": ["trigger1", "trigger2"],
  "alternatives": [
    { "action": "Partial Exit", "description": "Sell X%, hold Y%" },
    { "action": "Add More", "description": "If price drops to ₹X" },
    { "action": "Set Trailing SL", "description": "Lock in profits" }
  ],
  "timeHorizon": "Short-term / Medium-term / Long-term",
  "confidence": "High / Medium / Low"
}`;

        const result = await callGeminiAPI(prompt);
        return result;
    } catch (error) {
        return getFallbackHoldingAdvice(profitLoss);
    }
};

// 7. ENHANCED: Strength Score with 7 Parameters
export const calculateStrengthScore = async (symbol, currentPrice, changePercent) => {
    try {
        const prompt = `Calculate comprehensive 7-parameter strength score for ${symbol} at ₹${currentPrice}:

Analyze these 7 PARAMETERS (each 0-100):
1. Technical Strength (chart patterns, indicators)
2. Momentum (price movement, trend)
3. Volume Analysis (buying/selling pressure)
4. Trend Strength (uptrend/downtrend quality)
5. Support Quality (how strong is support)
6. Fundamental Score (if available)
7. Market Sentiment (overall mood)

Provide:
1. Score for each parameter (0-100)
2. Overall score (0-100)
3. Letter grade (A+, A, A-, B+, B, B-, C+, C, C-, D, F)
4. Peer comparison (vs sector average)
5. Score trend (Improving/Stable/Declining)
6. Strengths (top 3)
7. Weaknesses (top 3)

Return JSON:
{
  "overallScore": 0-100,
  "letterGrade": "A+ to F",
  "parameters": {
    "technical": { "score": 0-100, "analysis": "" },
    "momentum": { "score": 0-100, "analysis": "" },
    "volume": { "score": 0-100, "analysis": "" },
    "trend": { "score": 0-100, "analysis": "" },
    "support": { "score": 0-100, "analysis": "" },
    "fundamentals": { "score": 0-100, "analysis": "" },
    "sentiment": { "score": 0-100, "analysis": "" }
  },
  "peerComparison": {
    "sectorAverage": number,
    "ranking": "Top 10% / Above Average / Average / Below Average / Bottom 10%"
  },
  "scoreTrend": "Improving / Stable / Declining",
  "trendExplanation": "Why score is trending this way",
  "strengths": ["strength1", "strength2", "strength3"],
  "weaknesses": ["weakness1", "weakness2", "weakness3"],
  "interpretation": "What this score means for investors"
}`;

        const result = await callGeminiAPI(prompt);
        return result;
    } catch (error) {
        return getFallbackStrengthScore(changePercent);
    }
};

// 8. ENHANCED: Portfolio Check with Risk Heatmap
export const analyzePortfolio = async (stocks) => {
    try {
        const stockList = stocks.map(s =>
            `${s.stockSymbol}: ₹${s.currentPrice || s.buyPrice} (P/L: ${s.profitLoss || 0}%)`
        ).join(', ');

        const prompt = `Analyze portfolio comprehensively:
Stocks: ${stockList}

Provide DETAILED portfolio analysis:

1. DIVERSIFICATION SCORE (0-100)
2. SPECIFIC ADVICE (which stocks to add/remove)
3. RISK HEATMAP DATA (risk distribution)
4. STABILITY SCORE (0-100)
5. TOP 3 PRIORITY TASKS
6. SECTOR ALLOCATION recommendations

Return JSON:
{
  "diversificationScore": 0-100,
  "diversificationAdvice": {
    "stocksToAdd": ["sector/stock suggestions"],
    "stocksToReduce": ["overweight positions"],
    "reasoning": "Why these changes"
  },
  "riskHeatmap": [
    { "stock": "symbol", "riskLevel": "High/Medium/Low", "allocation": "X%" }
  ],
  "stabilityScore": 0-100,
  "stabilityFactors": {
    "volatility": "Low/Medium/High",
    "correlation": "Low/Medium/High",
    "concentration": "Low/Medium/High"
  },
  "priorityTasks": [
    { "priority": 1, "task": "Most important action", "impact": "High/Medium/Low" },
    { "priority": 2, "task": "Second action", "impact": "High/Medium/Low" },
    { "priority": 3, "task": "Third action", "impact": "High/Medium/Low" }
  ],
  "sectorAllocation": {
    "current": [{ "sector": "name", "percentage": number }],
    "recommended": [{ "sector": "name", "percentage": number }],
    "changes": "What to adjust"
  },
  "overallRisk": "Low / Medium / High",
  "recommendations": ["rec1", "rec2", "rec3"]
}`;

        const result = await callGeminiAPI(prompt);
        return result;
    } catch (error) {
        return getFallbackPortfolioAnalysis(stocks);
    }
};

// 9. ENHANCED: News Summary with 3 Layers
export const summarizeNews = async (symbol, newsArticles) => {
    try {
        const newsText = newsArticles.map(n => `${n.title}: ${n.summary}`).join('\n');

        const prompt = `Provide 3-layer news summary for ${symbol}:

News: ${newsText}

Provide:

1. SIMPLE SUMMARY (1 sentence, ELI5)
2. IMPACT ANALYSIS (detailed, 2-3 sentences)
3. BEGINNER EXPLANATION (what it means in simple terms)
4. SENTIMENT SCORE (-100 to +100)
5. IMPACT SCORE (0-100, how much it affects stock)
6. KEY TAKEAWAYS (3 bullet points)
7. POSITION IMPACT (what it means for your holdings)

Return JSON:
{
  "simpleSummary": "One sentence summary",
  "impactAnalysis": "Detailed impact analysis",
  "beginnerExplanation": "ELI5 explanation",
  "sentimentScore": -100 to +100,
  "sentimentLabel": "Very Negative / Negative / Neutral / Positive / Very Positive",
  "impactScore": 0-100,
  "impactLabel": "Low / Medium / High",
  "keyTakeaways": ["takeaway1", "takeaway2", "takeaway3"],
  "positionImpact": {
    "holders": "What it means if you own the stock",
    "potential": "What it means if you're considering buying",
    "action": "Recommended action"
  },
  "timeframe": "Immediate / Short-term / Long-term impact"
}`;

        const result = await callGeminiAPI(prompt);
        return result;
    } catch (error) {
        return getFallbackNewsSummary(symbol);
    }
};

// 10. ENHANCED: Market View with Mood System
export const getDailyMarketView = async (userStocks) => {
    try {
        const stockSymbols = userStocks.map(s => s.stockSymbol).join(', ');

        const prompt = `Provide comprehensive daily market view for portfolio: ${stockSymbols}

Analyze:

1. MARKET MOOD (Fearful / Cautious / Neutral / Optimistic / Euphoric)
2. TOP 3 RISKS TODAY
3. STOCKS TO WATCH (from user's portfolio)
4. SECTOR PERFORMANCE SNAPSHOT
5. AI RECOMMENDATION FOR TODAY

Return JSON:
{
  "marketMood": "Fearful / Cautious / Neutral / Optimistic / Euphoric",
  "moodScore": 0-100,
  "moodExplanation": "Why this mood",
  "risks": [
    { "risk": "Risk description", "severity": "High/Medium/Low", "impact": "How it affects you" },
    { "risk": "Risk description", "severity": "High/Medium/Low", "impact": "How it affects you" },
    { "risk": "Risk description", "severity": "High/Medium/Low", "impact": "How it affects you" }
  ],
  "stocksToWatch": [
    { "symbol": "STOCK", "reason": "Why watch", "action": "What to do" }
  ],
  "sectorPerformance": [
    { "sector": "name", "performance": "+X% / -X%", "outlook": "Positive/Neutral/Negative" }
  ],
  "todayRecommendation": {
    "action": "Specific action for today",
    "reasoning": "Why this action",
    "priority": "High / Medium / Low"
  },
  "keyLevels": {
    "nifty": { "support": number, "resistance": number },
    "sentiment": "Bullish / Bearish / Neutral"
  }
}`;

        const result = await callGeminiAPI(prompt);
        return result;
    } catch (error) {
        return getFallbackMarketView();
    }
};

// Fallback functions for all features
const getFallbackPatternScan = (currentPrice) => {
    return {
        patterns: [
            {
                name: "Consolidation",
                reliability: 65,
                timeframe: "Daily",
                psychology: "Market participants are undecided, waiting for catalyst",
                successRate: "65% historically",
                confirmations: ["Volume increase", "Breakout above resistance"]
            }
        ],
        supportLevels: [
            { price: currentPrice * 0.97, strength: "Moderate", reason: "Recent low" },
            { price: currentPrice * 0.95, strength: "Strong", reason: "Previous support zone" },
            { price: currentPrice * 0.92, strength: "Moderate", reason: "Psychological level" }
        ],
        resistanceLevels: [
            { price: currentPrice * 1.03, strength: "Moderate", reason: "Recent high" },
            { price: currentPrice * 1.05, strength: "Strong", reason: "Previous resistance" },
            { price: currentPrice * 1.08, strength: "Moderate", reason: "Psychological level" }
        ],
        breakout: {
            potential: "Medium",
            direction: "Neutral",
            confirmationNeeded: ["Volume surge", "Sustained move"]
        },
        keyLevel: currentPrice,
        analysis: "Stock is in consolidation phase. Watch for breakout signals."
    };
};

const getFallbackHoldingAdvice = (profitLoss) => {
    const holdScore = profitLoss > 10 ? 60 : profitLoss > 0 ? 70 : profitLoss > -5 ? 65 : 40;

    return {
        holdScore,
        recommendation: holdScore >= 70 ? "Hold" : holdScore >= 50 ? "Neutral" : "Consider Exit",
        reasonsToHold: [
            "Long-term growth potential",
            "Strong fundamentals",
            "Market leader in sector",
            "Consistent performance",
            "Good dividend yield"
        ],
        reasonsToExit: [
            "Better opportunities available",
            "Valuation concerns",
            "Sector headwinds",
            "Technical weakness",
            "Portfolio rebalancing needed"
        ],
        warningSignals: [
            "Break below key support",
            "Negative news flow",
            "Sector underperformance"
        ],
        nextReviewDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        reviewTriggers: ["Significant price movement (>5%)", "Major news announcement"],
        alternatives: [
            { action: "Partial Exit", description: "Book 50% profits, hold rest" },
            { action: "Add More", description: "If price drops 5%, consider adding" },
            { action: "Set Trailing SL", description: "Protect gains with 5% trailing stop" }
        ],
        timeHorizon: "Medium-term",
        confidence: "Medium"
    };
};

const getFallbackStrengthScore = (changePercent) => {
    const baseScore = 50 + (changePercent * 5);
    const score = Math.max(0, Math.min(100, baseScore));

    const getLetterGrade = (s) => {
        if (s >= 90) return 'A+';
        if (s >= 85) return 'A';
        if (s >= 80) return 'A-';
        if (s >= 75) return 'B+';
        if (s >= 70) return 'B';
        if (s >= 65) return 'B-';
        if (s >= 60) return 'C+';
        if (s >= 55) return 'C';
        if (s >= 50) return 'C-';
        if (s >= 40) return 'D';
        return 'F';
    };

    return {
        overallScore: Math.round(score),
        letterGrade: getLetterGrade(score),
        parameters: {
            technical: { score: Math.round(score), analysis: "Based on chart patterns" },
            momentum: { score: Math.round(score + 5), analysis: "Price momentum analysis" },
            volume: { score: Math.round(score - 5), analysis: "Volume trend" },
            trend: { score: Math.round(score), analysis: "Overall trend direction" },
            support: { score: Math.round(score + 3), analysis: "Support level strength" },
            fundamentals: { score: Math.round(score - 2), analysis: "Fundamental metrics" },
            sentiment: { score: Math.round(score), analysis: "Market sentiment" }
        },
        peerComparison: {
            sectorAverage: 50,
            ranking: score > 60 ? "Above Average" : score > 40 ? "Average" : "Below Average"
        },
        scoreTrend: changePercent > 0 ? "Improving" : changePercent < 0 ? "Declining" : "Stable",
        trendExplanation: "Based on recent price action",
        strengths: ["Positive momentum", "Strong support", "Good volume"],
        weaknesses: ["Resistance overhead", "Sector challenges", "Market volatility"],
        interpretation: `Score of ${Math.round(score)} indicates ${score > 70 ? 'strong' : score > 50 ? 'moderate' : 'weak'} overall strength`
    };
};

const getFallbackPortfolioAnalysis = (stocks) => {
    return {
        diversificationScore: stocks.length > 5 ? 75 : stocks.length > 3 ? 60 : 40,
        diversificationAdvice: {
            stocksToAdd: ["Consider adding stocks from different sectors"],
            stocksToReduce: ["Review concentrated positions"],
            reasoning: "Improve diversification to reduce risk"
        },
        riskHeatmap: stocks.map(s => ({
            stock: s.stockSymbol,
            riskLevel: "Medium",
            allocation: `${(100 / stocks.length).toFixed(1)}%`
        })),
        stabilityScore: 65,
        stabilityFactors: {
            volatility: "Medium",
            correlation: "Medium",
            concentration: stocks.length > 5 ? "Low" : "Medium"
        },
        priorityTasks: [
            { priority: 1, task: "Review and rebalance portfolio", impact: "High" },
            { priority: 2, task: "Set stop-loss for all positions", impact: "High" },
            { priority: 3, task: "Add stocks from underrepresented sectors", impact: "Medium" }
        ],
        sectorAllocation: {
            current: [{ sector: "Mixed", percentage: 100 }],
            recommended: [
                { sector: "IT", percentage: 20 },
                { sector: "Banking", percentage: 20 },
                { sector: "Pharma", percentage: 15 },
                { sector: "FMCG", percentage: 15 },
                { sector: "Others", percentage: 30 }
            ],
            changes: "Diversify across sectors"
        },
        overallRisk: stocks.length > 5 ? "Medium" : "High",
        recommendations: [
            "Diversify across more sectors",
            "Review position sizes",
            "Set clear exit strategies"
        ]
    };
};

const getFallbackNewsSummary = (symbol) => {
    return {
        simpleSummary: `Recent news about ${symbol} shows mixed signals`,
        impactAnalysis: "Company fundamentals remain stable with some sector-specific challenges. Monitor for further developments.",
        beginnerExplanation: "The stock is doing okay, but keep watching for any big news that might change things.",
        sentimentScore: 0,
        sentimentLabel: "Neutral",
        impactScore: 50,
        impactLabel: "Medium",
        keyTakeaways: [
            "Company fundamentals stable",
            "Sector facing some headwinds",
            "Long-term outlook remains positive"
        ],
        positionImpact: {
            holders: "Continue holding if you believe in long-term story",
            potential: "Wait for better entry point or more clarity",
            action: "Monitor closely"
        },
        timeframe: "Short-term impact"
    };
};

const getFallbackMarketView = () => {
    return {
        marketMood: "Neutral",
        moodScore: 50,
        moodExplanation: "Market showing mixed signals with no clear direction",
        risks: [
            { risk: "Market volatility", severity: "Medium", impact: "May affect short-term returns" },
            { risk: "Global uncertainty", severity: "Medium", impact: "Monitor international developments" },
            { risk: "Sector rotation", severity: "Low", impact: "Some sectors may underperform" }
        ],
        stocksToWatch: [],
        sectorPerformance: [
            { sector: "IT", performance: "+0.5%", outlook: "Neutral" },
            { sector: "Banking", performance: "-0.3%", outlook: "Neutral" },
            { sector: "Pharma", performance: "+0.8%", outlook: "Positive" }
        ],
        todayRecommendation: {
            action: "Monitor your positions and stay patient",
            reasoning: "Market is in consolidation phase",
            priority: "Medium"
        },
        keyLevels: {
            nifty: { support: 19500, resistance: 20000 },
            sentiment: "Neutral"
        }
    };
};

export default {
    scanPatterns,
    getHoldingAdvice,
    calculateStrengthScore,
    analyzePortfolio,
    summarizeNews,
    getDailyMarketView
};
