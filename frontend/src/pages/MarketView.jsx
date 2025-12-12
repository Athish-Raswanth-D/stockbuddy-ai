import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const MarketView = () => {
    const navigate = useNavigate();
    const [marketData, setMarketData] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchMarketView();
    }, []);

    const fetchMarketView = async () => {
        setLoading(true);
        try {
            const response = await api.get('/guidance/market-view');
            setMarketData(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getMoodColor = (mood) => {
        if (mood === 'Euphoric') return 'bg-green-500 text-black';
        if (mood === 'Optimistic') return 'bg-green-600 text-white';
        if (mood === 'Neutral') return 'bg-gray-500 text-white';
        if (mood === 'Cautious') return 'bg-yellow-500 text-black';
        return 'bg-red-500 text-white';
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <button onClick={() => navigate('/features')} className="mb-6 text-blue-400 hover:text-blue-300">← Back</button>

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">🌅 Today's Market View</h1>
                    <p className="text-gray-400">AI-powered daily market analysis</p>
                </div>

                {loading && <div className="text-center py-12"><Loader /><p className="text-white mt-4">Analyzing market...</p></div>}

                {marketData && !loading && (
                    <div className="space-y-6">
                        {/* Market Mood */}
                        <div className="card-glass bg-gradient-to-r from-purple-900/30 to-blue-900/30">
                            <h3 className="text-2xl font-bold text-white mb-6">😊 Market Mood</h3>
                            <div className="flex items-center gap-6">
                                <div className="flex-1">
                                    <div className="bg-gray-700 rounded-full h-6 overflow-hidden mb-3">
                                        <div className={`h-full transition-all ${marketData.moodScore >= 70 ? 'bg-green-500' :
                                                marketData.moodScore >= 50 ? 'bg-blue-500' :
                                                    marketData.moodScore >= 30 ? 'bg-yellow-500' :
                                                        'bg-red-500'
                                            }`} style={{ width: `${marketData.moodScore}%` }}></div>
                                    </div>
                                    <p className="text-gray-300">{marketData.moodExplanation}</p>
                                </div>
                                <div className="text-center">
                                    <div className={`px-6 py-3 rounded-xl font-bold text-2xl ${getMoodColor(marketData.marketMood)}`}>
                                        {marketData.marketMood}
                                    </div>
                                    <div className="text-4xl font-bold text-white mt-2">{marketData.moodScore}</div>
                                </div>
                            </div>
                        </div>

                        {/* Top 3 Risks */}
                        <div className="card-glass bg-red-900/20">
                            <h3 className="text-2xl font-bold text-white mb-6">⚠️ Top 3 Risks Today</h3>
                            <div className="space-y-4">
                                {marketData.risks.map((risk, i) => (
                                    <div key={i} className="bg-gray-800 p-6 rounded-xl border-l-4 border-red-500">
                                        <div className="flex justify-between items-start mb-3">
                                            <h4 className="text-lg font-bold text-white">{risk.risk}</h4>
                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${risk.severity === 'High' ? 'bg-red-500 text-white' :
                                                    risk.severity === 'Medium' ? 'bg-yellow-500 text-black' :
                                                        'bg-gray-500 text-white'
                                                }`}>
                                                {risk.severity}
                                            </span>
                                        </div>
                                        <p className="text-gray-300">{risk.impact}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Stocks to Watch */}
                        {marketData.stocksToWatch && marketData.stocksToWatch.length > 0 && (
                            <div className="card-glass bg-blue-900/20">
                                <h3 className="text-2xl font-bold text-white mb-6">👀 Stocks to Watch (From Your Portfolio)</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {marketData.stocksToWatch.map((stock, i) => (
                                        <div key={i} className="bg-gray-800 p-4 rounded-xl">
                                            <div className="flex justify-between items-start mb-2">
                                                <h4 className="text-xl font-bold text-white">{stock.symbol}</h4>
                                                <span className="text-blue-400 text-sm">{stock.action}</span>
                                            </div>
                                            <p className="text-gray-300">{stock.reason}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Sector Performance */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-6">🏢 Sector Performance</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {marketData.sectorPerformance.map((sector, i) => (
                                    <div key={i} className={`p-4 rounded-xl ${sector.outlook === 'Positive' ? 'bg-green-900/30 border border-green-500' :
                                            sector.outlook === 'Negative' ? 'bg-red-900/30 border border-red-500' :
                                                'bg-gray-800 border border-gray-700'
                                        }`}>
                                        <h4 className="text-lg font-bold text-white mb-2">{sector.sector}</h4>
                                        <div className={`text-2xl font-bold mb-2 ${sector.performance.startsWith('+') ? 'text-green-400' :
                                                sector.performance.startsWith('-') ? 'text-red-400' :
                                                    'text-gray-400'
                                            }`}>
                                            {sector.performance}
                                        </div>
                                        <p className={`text-sm ${sector.outlook === 'Positive' ? 'text-green-300' :
                                                sector.outlook === 'Negative' ? 'text-red-300' :
                                                    'text-gray-400'
                                            }`}>
                                            {sector.outlook}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Today's Recommendation */}
                        <div className="card-glass bg-green-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">💡 AI Recommendation for Today</h3>
                            <div className="bg-gray-800 p-6 rounded-xl">
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="text-xl font-bold text-white">{marketData.todayRecommendation.action}</h4>
                                    <span className={`px-4 py-2 rounded-full font-semibold ${marketData.todayRecommendation.priority === 'High' ? 'bg-red-500 text-white' :
                                            marketData.todayRecommendation.priority === 'Medium' ? 'bg-yellow-500 text-black' :
                                                'bg-green-500 text-black'
                                        }`}>
                                        {marketData.todayRecommendation.priority} Priority
                                    </span>
                                </div>
                                <p className="text-gray-300 text-lg">{marketData.todayRecommendation.reasoning}</p>
                            </div>
                        </div>

                        {/* Key Levels */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-4">📊 Key Market Levels</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-green-900/30 p-4 rounded-xl">
                                    <p className="text-green-400 text-sm mb-2">Nifty Support</p>
                                    <p className="text-3xl font-bold text-white">{marketData.keyLevels.nifty.support}</p>
                                </div>
                                <div className="bg-red-900/30 p-4 rounded-xl">
                                    <p className="text-red-400 text-sm mb-2">Nifty Resistance</p>
                                    <p className="text-3xl font-bold text-white">{marketData.keyLevels.nifty.resistance}</p>
                                </div>
                            </div>
                            <div className="mt-4 bg-gray-800 p-4 rounded-xl text-center">
                                <p className="text-gray-400 text-sm mb-2">Market Sentiment</p>
                                <p className={`text-2xl font-bold ${marketData.keyLevels.sentiment === 'Bullish' ? 'text-green-500' :
                                        marketData.keyLevels.sentiment === 'Bearish' ? 'text-red-500' :
                                            'text-gray-400'
                                    }`}>
                                    {marketData.keyLevels.sentiment}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MarketView;
