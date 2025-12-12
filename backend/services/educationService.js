// Enhanced Education Service with Quizzes and Gemini Q&A

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

// Enhanced Learning Modules with Mini-Courses
export const getLearningModules = () => {
    return [
        {
            id: 1,
            title: "Stock Market Basics",
            duration: "10 min",
            level: "Beginner",
            description: "Understanding what stocks are and how the market works",
            topics: [
                "What is a stock?",
                "How does the stock market work?",
                "NSE vs BSE",
                "Market hours and trading",
                "Bull vs Bear markets"
            ],
            examples: [
                {
                    title: "Real Example: Reliance Industries",
                    content: "When you buy 1 share of Reliance at ₹2,500, you own a tiny piece of the company. If the price goes to ₹2,750, you made ₹250 profit (10%)."
                }
            ],
            hasQuiz: true
        },
        {
            id: 2,
            title: "Reading Stock Prices",
            duration: "8 min",
            level: "Beginner",
            description: "Understanding price movements, charts, and key metrics",
            topics: [
                "Current Price vs Buy Price",
                "Day High and Day Low",
                "52-week High and Low",
                "Volume and its importance",
                "Market Cap explained"
            ],
            examples: [
                {
                    title: "Real Example: TCS Stock",
                    content: "TCS trading at ₹3,500. Day High: ₹3,550, Day Low: ₹3,480. This shows the stock moved ₹70 today. High volume means many people are trading it."
                }
            ],
            hasQuiz: true
        },
        {
            id: 3,
            title: "Profit & Loss Calculation",
            duration: "7 min",
            level: "Beginner",
            description: "How to calculate your gains and losses",
            topics: [
                "Simple P/L formula",
                "Percentage returns",
                "Brokerage and taxes",
                "Net profit calculation",
                "When to book profits"
            ],
            examples: [
                {
                    title: "Real Example: Infosys Trade",
                    content: "Bought 10 shares at ₹1,400 = ₹14,000 investment. Sold at ₹1,540 = ₹15,400. Profit = ₹1,400 (10% return). After brokerage (~₹50), net profit = ₹1,350."
                }
            ],
            hasQuiz: true
        },
        {
            id: 4,
            title: "Risk Management 101",
            duration: "12 min",
            level: "Intermediate",
            description: "Protecting your capital and managing risk",
            topics: [
                "What is risk?",
                "Stop-loss explained",
                "Position sizing",
                "Diversification basics",
                "Risk-reward ratio"
            ],
            examples: [
                {
                    title: "Real Example: Using Stop-Loss",
                    content: "Bought HDFC Bank at ₹1,600. Set stop-loss at ₹1,520 (5% below). If price falls to ₹1,520, you automatically exit, limiting loss to ₹80 per share."
                }
            ],
            hasQuiz: true
        },
        {
            id: 5,
            title: "Technical Analysis Basics",
            duration: "15 min",
            level: "Intermediate",
            description: "Reading charts and identifying patterns",
            topics: [
                "Support and Resistance",
                "Trend lines",
                "Common patterns",
                "Volume analysis",
                "Moving averages"
            ],
            examples: [
                {
                    title: "Real Example: Support Level",
                    content: "ITC stock bounced from ₹420 three times in past month. This ₹420 is a support level - buyers step in at this price."
                }
            ],
            hasQuiz: true
        }
    ];
};

// Quiz System
export const getQuiz = (moduleId) => {
    const quizzes = {
        1: {
            moduleId: 1,
            title: "Stock Market Basics Quiz",
            questions: [
                {
                    id: 1,
                    question: "What does buying a stock mean?",
                    options: [
                        "Lending money to a company",
                        "Owning a small part of the company",
                        "Betting on company's failure",
                        "Buying company's products"
                    ],
                    correctAnswer: 1,
                    explanation: "When you buy a stock, you become a shareholder and own a small piece of that company. You share in its profits and losses."
                },
                {
                    id: 2,
                    question: "What is a Bull Market?",
                    options: [
                        "Market going down",
                        "Market going sideways",
                        "Market going up",
                        "Market is closed"
                    ],
                    correctAnswer: 2,
                    explanation: "A Bull Market is when stock prices are rising or expected to rise. Bulls thrust their horns upward, symbolizing rising prices."
                },
                {
                    id: 3,
                    question: "NSE stands for?",
                    options: [
                        "National Stock Exchange",
                        "New Stock Exchange",
                        "National Share Exchange",
                        "New Share Exchange"
                    ],
                    correctAnswer: 0,
                    explanation: "NSE stands for National Stock Exchange, India's largest stock exchange by trading volume."
                },
                {
                    id: 4,
                    question: "What are market hours in India?",
                    options: [
                        "8 AM to 4 PM",
                        "9:15 AM to 3:30 PM",
                        "10 AM to 5 PM",
                        "24 hours"
                    ],
                    correctAnswer: 1,
                    explanation: "Indian stock markets (NSE/BSE) operate from 9:15 AM to 3:30 PM on weekdays, with pre-market and post-market sessions."
                },
                {
                    id: 5,
                    question: "If you buy 10 shares at ₹100 each, how much did you invest?",
                    options: [
                        "₹100",
                        "₹1,000",
                        "₹10,000",
                        "₹10"
                    ],
                    correctAnswer: 1,
                    explanation: "10 shares × ₹100 per share = ₹1,000 total investment. This is your cost basis."
                }
            ]
        },
        2: {
            moduleId: 2,
            title: "Reading Stock Prices Quiz",
            questions: [
                {
                    id: 1,
                    question: "What does 'Day High' mean?",
                    options: [
                        "Highest price in the year",
                        "Highest price today",
                        "Average price today",
                        "Opening price"
                    ],
                    correctAnswer: 1,
                    explanation: "Day High is the highest price the stock reached during the current trading day."
                },
                {
                    id: 2,
                    question: "What does high volume indicate?",
                    options: [
                        "Stock is expensive",
                        "Many people are trading",
                        "Stock will go up",
                        "Stock will go down"
                    ],
                    correctAnswer: 1,
                    explanation: "High volume means many shares are being bought and sold. It indicates strong interest in the stock."
                },
                {
                    id: 3,
                    question: "If a stock's 52-week high is ₹500 and it's trading at ₹450, what does this mean?",
                    options: [
                        "Stock is at its peak",
                        "Stock is 10% below its yearly high",
                        "Stock will definitely go up",
                        "Stock is overpriced"
                    ],
                    correctAnswer: 1,
                    explanation: "The stock is currently ₹50 (10%) below its highest price in the last 52 weeks. This could be a buying opportunity or indicate weakness."
                },
                {
                    id: 4,
                    question: "What is Market Cap?",
                    options: [
                        "Maximum price of stock",
                        "Total value of company",
                        "Number of shares",
                        "Daily trading limit"
                    ],
                    correctAnswer: 1,
                    explanation: "Market Cap (Market Capitalization) is the total value of all company shares. It's calculated as: Share Price × Total Shares."
                },
                {
                    id: 5,
                    question: "Stock opened at ₹100, high ₹105, low ₹98, closed at ₹103. What was the day's range?",
                    options: [
                        "₹3",
                        "₹5",
                        "₹7",
                        "₹2"
                    ],
                    correctAnswer: 2,
                    explanation: "Day's range = Day High - Day Low = ₹105 - ₹98 = ₹7. This shows the stock moved ₹7 during the day."
                }
            ]
        },
        3: {
            moduleId: 3,
            title: "Profit & Loss Quiz",
            questions: [
                {
                    id: 1,
                    question: "You bought 5 shares at ₹200 and sold at ₹220. What's your profit?",
                    options: [
                        "₹20",
                        "₹100",
                        "₹200",
                        "₹1,100"
                    ],
                    correctAnswer: 1,
                    explanation: "Profit per share = ₹220 - ₹200 = ₹20. Total profit = ₹20 × 5 shares = ₹100."
                },
                {
                    id: 2,
                    question: "If you made ₹500 profit on ₹5,000 investment, what's your return percentage?",
                    options: [
                        "5%",
                        "10%",
                        "15%",
                        "20%"
                    ],
                    correctAnswer: 1,
                    explanation: "Return % = (Profit / Investment) × 100 = (₹500 / ₹5,000) × 100 = 10%."
                },
                {
                    id: 3,
                    question: "What costs reduce your net profit?",
                    options: [
                        "Only brokerage",
                        "Only taxes",
                        "Brokerage, taxes, and other charges",
                        "Nothing reduces profit"
                    ],
                    correctAnswer: 2,
                    explanation: "Your net profit is reduced by brokerage fees, STT (Securities Transaction Tax), GST, and other charges."
                },
                {
                    id: 4,
                    question: "Bought at ₹150, current price ₹135. What's your loss percentage?",
                    options: [
                        "-5%",
                        "-10%",
                        "-15%",
                        "-20%"
                    ],
                    correctAnswer: 1,
                    explanation: "Loss = ₹150 - ₹135 = ₹15. Loss % = (₹15 / ₹150) × 100 = 10%. Shown as -10%."
                },
                {
                    id: 5,
                    question: "When should you typically book profits?",
                    options: [
                        "Never, always hold",
                        "When you reach your target",
                        "Only when stock doubles",
                        "Every day"
                    ],
                    correctAnswer: 1,
                    explanation: "Book profits when you reach your predetermined target price or when your investment thesis changes. Have a plan!"
                }
            ]
        },
        4: {
            moduleId: 4,
            title: "Risk Management Quiz",
            questions: [
                {
                    id: 1,
                    question: "What is a stop-loss?",
                    options: [
                        "Maximum profit target",
                        "Price to automatically exit and limit loss",
                        "Minimum investment amount",
                        "Trading fee"
                    ],
                    correctAnswer: 1,
                    explanation: "A stop-loss is a predetermined price at which you'll sell to limit your losses. It's your safety net."
                },
                {
                    id: 2,
                    question: "Why is diversification important?",
                    options: [
                        "To maximize profits",
                        "To reduce risk by spreading investments",
                        "To pay less brokerage",
                        "It's not important"
                    ],
                    correctAnswer: 1,
                    explanation: "Diversification spreads your money across different stocks/sectors, so one bad investment doesn't ruin your entire portfolio."
                },
                {
                    id: 3,
                    question: "If you have ₹10,000, how much should you invest in one stock?",
                    options: [
                        "All ₹10,000",
                        "₹8,000-9,000",
                        "₹2,000-3,000 max",
                        "₹100"
                    ],
                    correctAnswer: 2,
                    explanation: "Never put all eggs in one basket. Invest 20-30% max in one stock to manage risk. With ₹10,000, that's ₹2,000-3,000."
                },
                {
                    id: 4,
                    question: "What is risk-reward ratio of 1:3?",
                    options: [
                        "Risk ₹1 to make ₹3",
                        "Risk ₹3 to make ₹1",
                        "Always lose money",
                        "Always make money"
                    ],
                    correctAnswer: 0,
                    explanation: "1:3 risk-reward means you're risking ₹1 to potentially make ₹3. Good trades have favorable risk-reward ratios."
                },
                {
                    id: 5,
                    question: "Bought at ₹100, where should you set 5% stop-loss?",
                    options: [
                        "₹105",
                        "₹100",
                        "₹95",
                        "₹90"
                    ],
                    correctAnswer: 2,
                    explanation: "5% stop-loss below ₹100 = ₹100 - (₹100 × 0.05) = ₹100 - ₹5 = ₹95."
                }
            ]
        },
        5: {
            moduleId: 5,
            title: "Technical Analysis Quiz",
            questions: [
                {
                    id: 1,
                    question: "What is a support level?",
                    options: [
                        "Price where stock tends to stop falling",
                        "Price where stock tends to stop rising",
                        "Average price",
                        "Opening price"
                    ],
                    correctAnswer: 0,
                    explanation: "Support is a price level where buying interest is strong enough to prevent the price from falling further."
                },
                {
                    id: 2,
                    question: "What is resistance?",
                    options: [
                        "Price where stock tends to stop falling",
                        "Price where stock tends to stop rising",
                        "Minimum price",
                        "Maximum price ever"
                    ],
                    correctAnswer: 1,
                    explanation: "Resistance is a price level where selling pressure prevents the price from rising further."
                },
                {
                    id: 3,
                    question: "What does an uptrend mean?",
                    options: [
                        "Stock making lower highs and lower lows",
                        "Stock making higher highs and higher lows",
                        "Stock not moving",
                        "Stock is expensive"
                    ],
                    correctAnswer: 1,
                    explanation: "An uptrend is characterized by higher highs and higher lows - the stock is generally moving upward over time."
                },
                {
                    id: 4,
                    question: "What does a breakout mean?",
                    options: [
                        "Stock crashes",
                        "Stock moves above resistance or below support",
                        "Stock doesn't move",
                        "Market closes"
                    ],
                    correctAnswer: 1,
                    explanation: "A breakout occurs when price moves above resistance (bullish) or below support (bearish), often signaling a new trend."
                },
                {
                    id: 5,
                    question: "Why is volume important in technical analysis?",
                    options: [
                        "It's not important",
                        "Confirms strength of price movements",
                        "Determines stock price",
                        "Shows company profits"
                    ],
                    correctAnswer: 1,
                    explanation: "High volume confirms the strength of a price move. A breakout with high volume is more reliable than one with low volume."
                }
            ]
        }
    };

    return quizzes[moduleId] || null;
};

// Gemini-Powered Q&A
export const askGemini = async (question) => {
    try {
        if (!GEMINI_API_KEY) {
            throw new Error('Gemini API key not configured');
        }

        const prompt = `As a patient and knowledgeable stock market educator for Indian beginners, answer this question:

"${question}"

Provide:
1. SIMPLE ANSWER (1-2 sentences, easy to understand)
2. DETAILED EXPLANATION (2-3 paragraphs with context)
3. REAL EXAMPLE from Indian stock market (use companies like Reliance, TCS, Infosys, HDFC, etc.)
4. RELATED CONCEPTS to learn next (3 topics)

Return as JSON:
{
  "simpleAnswer": "Brief, clear answer",
  "detailedExplanation": "Comprehensive explanation with context",
  "indianExample": {
    "company": "Company name",
    "scenario": "Real-world example explanation"
  },
  "relatedConcepts": ["concept1", "concept2", "concept3"],
  "nextSteps": "What to learn next"
}`;

        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.7,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 1024,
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
        console.error('Gemini Q&A error:', error);
        return {
            simpleAnswer: "I'm having trouble answering right now. Please try again!",
            detailedExplanation: "There was an error processing your question. Please rephrase and try again.",
            indianExample: {
                company: "Example",
                scenario: "Unable to provide example at this time"
            },
            relatedConcepts: ["Stock Market Basics", "Risk Management", "Technical Analysis"],
            nextSteps: "Try asking a more specific question about stocks"
        };
    }
};

// Progress Tracking (to be stored in database)
export const trackProgress = (userId, moduleId, quizScore) => {
    // This would typically save to database
    return {
        userId,
        moduleId,
        quizScore,
        completed: quizScore >= 60, // 60% passing score
        completedAt: new Date().toISOString()
    };
};

// Existing functions
export const getGlossary = () => {
    return [
        { term: "Stock", definition: "A share in the ownership of a company" },
        { term: "Bull Market", definition: "A market condition where prices are rising" },
        { term: "Bear Market", definition: "A market condition where prices are falling" },
        { term: "Portfolio", definition: "Collection of all your investments" },
        { term: "Dividend", definition: "Profit share paid to shareholders" },
        { term: "IPO", definition: "Initial Public Offering - when company first sells shares" },
        { term: "Market Cap", definition: "Total value of company's shares" },
        { term: "Volume", definition: "Number of shares traded" },
        { term: "Volatility", definition: "How much price fluctuates" },
        { term: "Stop Loss", definition: "Price level to automatically exit and limit loss" }
    ];
};

export const getQuickTips = () => {
    return [
        "Never invest money you can't afford to lose",
        "Always set a stop-loss to protect your capital",
        "Diversify across different sectors",
        "Do your research before buying any stock",
        "Don't let emotions drive your decisions",
        "Start small and learn as you go",
        "Long-term investing usually beats short-term trading",
        "Keep learning and stay updated with market news"
    ];
};

export default {
    getLearningModules,
    getQuiz,
    askGemini,
    trackProgress,
    getGlossary,
    getQuickTips
};
