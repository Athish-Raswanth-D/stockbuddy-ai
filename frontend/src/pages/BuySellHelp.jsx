import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const BuySellHelp = () => {
    const navigate = useNavigate();
    const [stocks, setStocks] = useState([]);
    const [selectedStock, setSelectedStock] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeScenario, setActiveScenario] = useState('bullish');
    const [activeTimeframe, setActiveTimeframe] = useState('shortTerm');

    useEffect(() => {
        fetchUserStocks();
    }, []);

    const fetchUserStocks = async () => {
        try {
            const userId = JSON.parse(localStorage.getItem('user')).id;
            const response = await api.get(`/stocks/user/${userId}`);
            setStocks(response.data.stocks);
        } catch (err) {
            console.error(err);
        }
    };

    const analyzeStock = async (stock) => {
        setLoading(true);
        setSelectedStock(stock);
        try {
            const response = await api.post('/guidance/buy-sell-analysis', {
                symbol: stock.stockSymbol,
                currentPrice: stock.currentPrice || stock.buyPrice,
                buyPrice: stock.buyPrice
            });
            setAnalysis(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <button onClick={() => navigate('/features')} className="mb-6 text-blue-400 hover:text-blue-300 flex items-center">
                    ← Back to Features
                </button>

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">🤖 AI Buy/Sell Help</h1>
                    <p className="text-gray-400">Multi-scenario analysis with confidence scoring</p>
                </div>

                {/* Stock Selection */}
                <div className="card-glass mb-6">
                    <h3 className="text-xl font-bold text-white mb-4">Select Stock to Analyze</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {stocks.map(stock => (
                            <div
                                key={stock._id}
                                onClick={() => analyzeStock(stock)}
                                className={`p-4 rounded-xl cursor-pointer transition-all ${selectedStock?._id === stock._id
                                        ? 'bg-white text-black'
                                        : 'bg-gray-800 hover:bg-gray-700 text-white'
                                    }`}
                            >
                                <div className="font-bold text-lg">{stock.stockSymbol}</div>
                                <div className="text-sm opacity-75">₹{stock.currentPrice || stock.buyPrice}</div>
                                <div className={`text-sm font-semibold ${parseFloat(stock.profitLoss) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                    {parseFloat(stock.profitLoss) >= 0 ? '+' : ''}{stock.profitLoss}%
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {loading && (
                    <div className="text-center py-12">
                        <Loader />
                        <p className="text-white mt-4">Analyzing with AI...</p>
                    </div>
                )}

                {analysis && !loading && (
                    <div className="space-y-6">
                        {/* Confidence Score */}
                        <div className="card-glass bg-gradient-to-r from-purple-900/20 to-blue-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">AI Confidence Score</h3>
                            <div className="flex items-center gap-4">
                                <div className="flex-1">
                                    <div className="bg-gray-700 rounded-full h-4 overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-500 ${analysis.confidenceScore >= 70 ? 'bg-green-500' :
                                                    analysis.confidenceScore >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                                                }`}
                                            style={{ width: `${analysis.confidenceScore}%` }}
                                        ></div>
                                    </div>
                                </div>
                                <div className="text-4xl font-bold text-white">{analysis.confidenceScore}%</div>
                            </div>
                            <p className="text-gray-300 mt-2">
                                {analysis.confidenceScore >= 70 ? 'High Confidence' :
                                    analysis.confidenceScore >= 40 ? 'Medium Confidence' : 'Low Confidence'}
                            </p>
                        </div>

                        {/* Scenario Tabs */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-4">Multi-Scenario Analysis</h3>
                            <div className="flex gap-2 mb-6">
                                {['bullish', 'neutral', 'bearish'].map(scenario => (
                                    <button
                                        key={scenario}
                                        onClick={() => setActiveScenario(scenario)}
                                        className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${activeScenario === scenario
                                                ? 'bg-white text-black'
                                                : 'bg-gray-800 text-white hover:bg-gray-700'
                                            }`}
                                    >
                                        {scenario === 'bullish' ? '📈 Bullish' :
                                            scenario === 'neutral' ? '➡️ Neutral' : '📉 Bearish'}
                                    </button>
                                ))}
                            </div>

                            {/* Active Scenario Content */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h4 className="text-xl font-bold text-white">
                                        {analysis.scenarios[activeScenario].action}
                                    </h4>
                                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${analysis.scenarios[activeScenario].probability === 'High' ? 'bg-green-500 text-black' :
                                            analysis.scenarios[activeScenario].probability === 'Medium' ? 'bg-yellow-500 text-black' :
                                                'bg-gray-500 text-white'
                                        }`}>
                                        {analysis.scenarios[activeScenario].probability} Probability
                                    </span>
                                </div>

                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-white font-semibold mb-2">Price Target:</p>
                                    <p className="text-3xl font-bold text-white">
                                        ₹{analysis.scenarios[activeScenario].priceTarget?.toFixed(2)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-white font-semibold mb-3">3 Key Reasons:</p>
                                    <div className="space-y-2">
                                        {analysis.scenarios[activeScenario].reasons.map((reason, i) => (
                                            <div key={i} className="flex items-start gap-3 bg-gray-800 p-3 rounded-lg">
                                                <span className="text-white font-bold">{i + 1}.</span>
                                                <span className="text-gray-300">{reason}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Timeframe Analysis */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-4">Multi-Timeframe Outlook</h3>
                            <div className="flex gap-2 mb-6">
                                {['shortTerm', 'mediumTerm', 'longTerm'].map(tf => (
                                    <button
                                        key={tf}
                                        onClick={() => setActiveTimeframe(tf)}
                                        className={`flex-1 py-2 px-3 rounded-lg font-semibold text-sm transition-all ${activeTimeframe === tf
                                                ? 'bg-white text-black'
                                                : 'bg-gray-800 text-white hover:bg-gray-700'
                                            }`}
                                    >
                                        {tf === 'shortTerm' ? '1-3M' : tf === 'mediumTerm' ? '3-12M' : '1-3Y'}
                                    </button>
                                ))}
                            </div>

                            <div className="bg-gray-800 p-4 rounded-xl">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-gray-400">Outlook:</span>
                                    <span className={`font-bold ${analysis.timeframes[activeTimeframe].outlook === 'Bullish' ? 'text-green-500' :
                                            analysis.timeframes[activeTimeframe].outlook === 'Bearish' ? 'text-red-500' :
                                                'text-gray-300'
                                        }`}>
                                        {analysis.timeframes[activeTimeframe].outlook}
                                    </span>
                                </div>
                                <p className="text-white">{analysis.timeframes[activeTimeframe].action}</p>
                            </div>
                        </div>

                        {/* Entry Strategy */}
                        <div className="card-glass bg-gradient-to-r from-green-900/20 to-blue-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">💡 Entry Strategy</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <span className="text-gray-400">Recommended:</span>
                                    <span className="text-2xl font-bold text-white">{analysis.entryStrategy}</span>
                                </div>
                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-white">{analysis.sipRecommendation}</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-green-900/30 p-4 rounded-xl">
                                        <p className="text-green-400 text-sm mb-2">Buy Zone</p>
                                        <p className="text-white font-bold">
                                            ₹{analysis.buyZone?.low?.toFixed(2)} - ₹{analysis.buyZone?.high?.toFixed(2)}
                                        </p>
                                    </div>
                                    <div className="bg-red-900/30 p-4 rounded-xl">
                                        <p className="text-red-400 text-sm mb-2">Sell Zone</p>
                                        <p className="text-white font-bold">
                                            ₹{analysis.sellZone?.low?.toFixed(2)} - ₹{analysis.sellZone?.high?.toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {!selectedStock && !loading && (
                    <div className="card-glass text-center py-16">
                        <div className="text-6xl mb-4">🤖</div>
                        <h3 className="text-2xl font-bold text-white mb-2">Select a Stock</h3>
                        <p className="text-gray-400">Get AI-powered buy/sell analysis with confidence scoring</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BuySellHelp;
