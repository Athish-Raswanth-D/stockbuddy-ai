import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const HoldingAdvice = () => {
    const navigate = useNavigate();
    const [stocks, setStocks] = useState([]);
    const [selectedStock, setSelectedStock] = useState(null);
    const [advice, setAdvice] = useState(null);
    const [loading, setLoading] = useState(false);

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

    const getAdvice = async (stock) => {
        setLoading(true);
        setSelectedStock(stock);
        try {
            const holdingPeriod = stock.createdAt ? Math.floor((Date.now() - new Date(stock.createdAt).getTime()) / (1000 * 60 * 60 * 24)) : 0;
            const response = await api.post('/guidance/holding-advice', {
                symbol: stock.stockSymbol,
                currentPrice: stock.currentPrice || stock.buyPrice,
                buyPrice: stock.buyPrice,
                holdingPeriod
            });
            setAdvice(response.data);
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
                <button onClick={() => navigate('/features')} className="mb-6 text-blue-400 hover:text-blue-300">← Back</button>

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">🤔 Should I Hold?</h1>
                    <p className="text-gray-400">AI-powered hold/exit guidance with warnings</p>
                </div>

                <div className="card-glass mb-6">
                    <h3 className="text-xl font-bold text-white mb-4">Select Stock</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {stocks.map(stock => (
                            <div key={stock._id} onClick={() => getAdvice(stock)}
                                className={`p-4 rounded-xl cursor-pointer transition-all ${selectedStock?._id === stock._id ? 'bg-white text-black' : 'bg-gray-800 hover:bg-gray-700 text-white'}`}>
                                <div className="font-bold text-lg">{stock.stockSymbol}</div>
                                <div className="text-sm opacity-75">₹{stock.currentPrice || stock.buyPrice}</div>
                                <div className={`text-sm font-semibold ${parseFloat(stock.profitLoss) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                    {parseFloat(stock.profitLoss) >= 0 ? '+' : ''}{stock.profitLoss}%
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {loading && <div className="text-center py-12"><Loader /><p className="text-white mt-4">Analyzing position...</p></div>}

                {advice && !loading && (
                    <div className="space-y-6">
                        {/* Hold Score */}
                        <div className="card-glass bg-gradient-to-r from-blue-900/30 to-purple-900/30">
                            <h3 className="text-2xl font-bold text-white mb-6">Hold Score</h3>
                            <div className="flex items-center gap-6">
                                <div className="flex-1">
                                    <div className="bg-gray-700 rounded-full h-6 overflow-hidden mb-3">
                                        <div className={`h-full transition-all ${advice.holdScore >= 70 ? 'bg-green-500' : advice.holdScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                            style={{ width: `${advice.holdScore}%` }}></div>
                                    </div>
                                    <p className="text-gray-300">{advice.recommendation}</p>
                                </div>
                                <div className="text-center">
                                    <div className="text-6xl font-bold text-white">{advice.holdScore}</div>
                                    <div className="text-sm text-gray-400">out of 100</div>
                                </div>
                            </div>
                            <div className="mt-4 flex items-center gap-2">
                                <span className="text-gray-400">Confidence:</span>
                                <span className={`px-4 py-2 rounded-full font-semibold ${advice.confidence === 'High' ? 'bg-green-500 text-black' :
                                        advice.confidence === 'Medium' ? 'bg-yellow-500 text-black' :
                                            'bg-gray-500 text-white'
                                    }`}>{advice.confidence}</span>
                            </div>
                        </div>

                        {/* Reasons Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="card-glass bg-green-900/20">
                                <h3 className="text-2xl font-bold text-white mb-4">✅ Reasons to Hold</h3>
                                <div className="space-y-3">
                                    {advice.reasonsToHold.map((reason, i) => (
                                        <div key={i} className="flex items-start gap-3 bg-gray-800 p-3 rounded-lg">
                                            <span className="text-green-400 font-bold">{i + 1}.</span>
                                            <span className="text-gray-300">{reason}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="card-glass bg-red-900/20">
                                <h3 className="text-2xl font-bold text-white mb-4">❌ Reasons to Exit</h3>
                                <div className="space-y-3">
                                    {advice.reasonsToExit.map((reason, i) => (
                                        <div key={i} className="flex items-start gap-3 bg-gray-800 p-3 rounded-lg">
                                            <span className="text-red-400 font-bold">{i + 1}.</span>
                                            <span className="text-gray-300">{reason}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Warning Signals */}
                        <div className="card-glass bg-yellow-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">⚠️ Warning Signals to Watch</h3>
                            <div className="space-y-2">
                                {advice.warningSignals.map((signal, i) => (
                                    <div key={i} className="flex items-center gap-3 bg-gray-800 p-4 rounded-lg">
                                        <span className="text-yellow-400 text-2xl">⚠️</span>
                                        <span className="text-white">{signal}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Review Schedule */}
                        <div className="card-glass bg-blue-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">📅 Review Schedule</h3>
                            <div className="bg-gray-800 p-4 rounded-xl mb-4">
                                <p className="text-gray-400 text-sm mb-2">Next Review Date</p>
                                <p className="text-3xl font-bold text-white">{advice.nextReviewDate}</p>
                            </div>
                            <div>
                                <p className="text-white font-semibold mb-2">Review Earlier If:</p>
                                <div className="flex flex-wrap gap-2">
                                    {advice.reviewTriggers.map((trigger, i) => (
                                        <span key={i} className="px-3 py-2 bg-gray-800 rounded-lg text-sm text-gray-300">{trigger}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Alternative Actions */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-4">💡 Alternative Actions</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {advice.alternatives.map((alt, i) => (
                                    <div key={i} className="bg-gray-800 p-6 rounded-xl">
                                        <h4 className="text-lg font-bold text-white mb-3">{alt.action}</h4>
                                        <p className="text-gray-300">{alt.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Time Horizon */}
                        <div className="card-glass bg-purple-900/20">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Investment Horizon</h3>
                                    <p className="text-gray-400">Recommended holding period</p>
                                </div>
                                <div className="text-3xl font-bold text-white">{advice.timeHorizon}</div>
                            </div>
                        </div>
                    </div>
                )}

                {!selectedStock && !loading && (
                    <div className="card-glass text-center py-16">
                        <div className="text-6xl mb-4">🤔</div>
                        <h3 className="text-2xl font-bold text-white mb-2">Select a Stock</h3>
                        <p className="text-gray-400">Get AI guidance on holding decisions</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HoldingAdvice;
