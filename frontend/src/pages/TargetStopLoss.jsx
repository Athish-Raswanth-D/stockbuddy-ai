import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const TargetStopLoss = () => {
    const navigate = useNavigate();
    const [stocks, setStocks] = useState([]);
    const [selectedStock, setSelectedStock] = useState(null);
    const [levels, setLevels] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeStrategy, setActiveStrategy] = useState('conservative');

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

    const generateLevels = async (stock) => {
        setLoading(true);
        setSelectedStock(stock);
        try {
            const response = await api.post('/guidance/generate-levels', {
                symbol: stock.stockSymbol,
                currentPrice: stock.currentPrice || stock.buyPrice,
                buyPrice: stock.buyPrice
            });
            setLevels(response.data);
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
                <button onClick={() => navigate('/features')} className="mb-6 text-blue-400 hover:text-blue-300">
                    ← Back
                </button>

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">🎯 Target & Stop-Loss Generator</h1>
                    <p className="text-gray-400">3 strategies with 9 targets and R:R ratios</p>
                </div>

                {/* Stock Selection */}
                <div className="card-glass mb-6">
                    <h3 className="text-xl font-bold text-white mb-4">Select Stock</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {stocks.map(stock => (
                            <div
                                key={stock._id}
                                onClick={() => generateLevels(stock)}
                                className={`p-4 rounded-xl cursor-pointer transition-all ${selectedStock?._id === stock._id ? 'bg-white text-black' : 'bg-gray-800 hover:bg-gray-700 text-white'
                                    }`}
                            >
                                <div className="font-bold text-lg">{stock.stockSymbol}</div>
                                <div className="text-sm opacity-75">₹{stock.currentPrice || stock.buyPrice}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {loading && <div className="text-center py-12"><Loader /><p className="text-white mt-4">Generating levels...</p></div>}

                {levels && !loading && (
                    <div className="space-y-6">
                        {/* Strategy Selector */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-4">Choose Your Strategy</h3>
                            <div className="grid grid-cols-3 gap-4">
                                {['conservative', 'moderate', 'aggressive'].map(strategy => (
                                    <button
                                        key={strategy}
                                        onClick={() => setActiveStrategy(strategy)}
                                        className={`p-4 rounded-xl font-semibold transition-all ${activeStrategy === strategy ? 'bg-white text-black' : 'bg-gray-800 text-white hover:bg-gray-700'
                                            }`}
                                    >
                                        <div className="text-2xl mb-2">
                                            {strategy === 'conservative' ? '🛡️' : strategy === 'moderate' ? '⚖️' : '🚀'}
                                        </div>
                                        <div className="capitalize">{strategy}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Targets */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-6">
                                {activeStrategy.charAt(0).toUpperCase() + activeStrategy.slice(1)} Targets
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                {levels[activeStrategy].targets.map((target, i) => (
                                    <div key={i} className="bg-gradient-to-br from-green-900/30 to-blue-900/30 p-6 rounded-xl border border-green-500/30">
                                        <div className="flex justify-between items-start mb-3">
                                            <span className="text-green-400 font-semibold">Target {i + 1}</span>
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${target.probability === 'High' ? 'bg-green-500 text-black' :
                                                    target.probability === 'Medium' ? 'bg-yellow-500 text-black' :
                                                        'bg-gray-500 text-white'
                                                }`}>
                                                {target.probability}
                                            </span>
                                        </div>
                                        <div className="text-3xl font-bold text-white mb-2">₹{target.price.toFixed(2)}</div>
                                        <div className="text-green-400 text-lg font-semibold mb-3">+{target.percentage}%</div>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between text-gray-300">
                                                <span>Time:</span>
                                                <span className="font-semibold">{target.timeHorizon}</span>
                                            </div>
                                            <div className="flex justify-between text-gray-300">
                                                <span>R:R Ratio:</span>
                                                <span className="font-semibold text-green-400">{target.riskReward}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Stop Loss */}
                            <div className="bg-gradient-to-br from-red-900/30 to-orange-900/30 p-6 rounded-xl border border-red-500/30">
                                <h4 className="text-xl font-bold text-white mb-3">🛑 Stop-Loss Level</h4>
                                <div className="text-3xl font-bold text-red-400 mb-3">
                                    ₹{levels[activeStrategy].stopLoss.price.toFixed(2)}
                                </div>
                                <p className="text-gray-300">{levels[activeStrategy].stopLoss.reasoning}</p>
                            </div>
                        </div>

                        {/* Recommendations */}
                        <div className="card-glass bg-blue-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">💡 Recommendations</h3>
                            <div className="space-y-4">
                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-white font-semibold mb-2">Strategy Recommendation:</p>
                                    <p className="text-gray-300">{levels.recommendation}</p>
                                </div>
                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-white font-semibold mb-2">Trailing Stop-Loss:</p>
                                    <p className="text-gray-300">{levels.trailingStopLoss}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {!selectedStock && !loading && (
                    <div className="card-glass text-center py-16">
                        <div className="text-6xl mb-4">🎯</div>
                        <h3 className="text-2xl font-bold text-white mb-2">Select a Stock</h3>
                        <p className="text-gray-400">Get professional target and stop-loss levels</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TargetStopLoss;
