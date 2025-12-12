import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const PatternScan = () => {
    const navigate = useNavigate();
    const [stocks, setStocks] = useState([]);
    const [selectedStock, setSelectedStock] = useState(null);
    const [patterns, setPatterns] = useState(null);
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

    const scanStock = async (stock) => {
        setLoading(true);
        setSelectedStock(stock);
        try {
            const response = await api.post('/guidance/pattern-scan', {
                symbol: stock.stockSymbol,
                currentPrice: stock.currentPrice || stock.buyPrice
            });
            setPatterns(response.data);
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
                    <h1 className="text-4xl font-bold text-white mb-2">📈 Pattern Scan</h1>
                    <p className="text-gray-400">Technical patterns with reliability scores</p>
                </div>

                <div className="card-glass mb-6">
                    <h3 className="text-xl font-bold text-white mb-4">Select Stock</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {stocks.map(stock => (
                            <div key={stock._id} onClick={() => scanStock(stock)}
                                className={`p-4 rounded-xl cursor-pointer transition-all ${selectedStock?._id === stock._id ? 'bg-white text-black' : 'bg-gray-800 hover:bg-gray-700 text-white'}`}>
                                <div className="font-bold text-lg">{stock.stockSymbol}</div>
                                <div className="text-sm opacity-75">₹{stock.currentPrice || stock.buyPrice}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {loading && <div className="text-center py-12"><Loader /><p className="text-white mt-4">Scanning patterns...</p></div>}

                {patterns && !loading && (
                    <div className="space-y-6">
                        {/* Detected Patterns */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-6">Detected Patterns</h3>
                            <div className="space-y-4">
                                {patterns.patterns.map((pattern, i) => (
                                    <div key={i} className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                                        <div className="flex justify-between items-start mb-4">
                                            <h4 className="text-xl font-bold text-white">{pattern.name}</h4>
                                            <div className="text-right">
                                                <div className="text-3xl font-bold text-white">{pattern.reliability}%</div>
                                                <div className="text-sm text-gray-400">Reliability</div>
                                            </div>
                                        </div>
                                        <div className="bg-gray-700 rounded-full h-3 mb-4">
                                            <div className={`h-full rounded-full ${pattern.reliability >= 70 ? 'bg-green-500' : pattern.reliability >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                                style={{ width: `${pattern.reliability}%` }}></div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4 mb-4">
                                            <div>
                                                <p className="text-gray-400 text-sm mb-1">Timeframe</p>
                                                <p className="text-white font-semibold">{pattern.timeframe}</p>
                                            </div>
                                            <div>
                                                <p className="text-gray-400 text-sm mb-1">Success Rate</p>
                                                <p className="text-white font-semibold">{pattern.successRate}</p>
                                            </div>
                                        </div>
                                        <div className="bg-blue-900/30 p-4 rounded-lg mb-4">
                                            <p className="text-blue-400 font-semibold mb-2">🧠 Psychology</p>
                                            <p className="text-gray-300">{pattern.psychology}</p>
                                        </div>
                                        <div>
                                            <p className="text-white font-semibold mb-2">Confirmation Signals:</p>
                                            <div className="flex flex-wrap gap-2">
                                                {pattern.confirmations.map((conf, j) => (
                                                    <span key={j} className="px-3 py-1 bg-gray-700 rounded-full text-sm text-gray-300">{conf}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Support & Resistance */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="card-glass bg-green-900/20">
                                <h3 className="text-2xl font-bold text-white mb-4">📊 Support Levels</h3>
                                <div className="space-y-3">
                                    {patterns.supportLevels.map((level, i) => (
                                        <div key={i} className="bg-gray-800 p-4 rounded-xl">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-2xl font-bold text-green-400">₹{level.price.toFixed(2)}</span>
                                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${level.strength === 'Strong' ? 'bg-green-500 text-black' :
                                                        level.strength === 'Moderate' ? 'bg-yellow-500 text-black' :
                                                            'bg-gray-500 text-white'
                                                    }`}>{level.strength}</span>
                                            </div>
                                            <p className="text-gray-400 text-sm">{level.reason}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="card-glass bg-red-900/20">
                                <h3 className="text-2xl font-bold text-white mb-4">📊 Resistance Levels</h3>
                                <div className="space-y-3">
                                    {patterns.resistanceLevels.map((level, i) => (
                                        <div key={i} className="bg-gray-800 p-4 rounded-xl">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-2xl font-bold text-red-400">₹{level.price.toFixed(2)}</span>
                                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${level.strength === 'Strong' ? 'bg-red-500 text-white' :
                                                        level.strength === 'Moderate' ? 'bg-yellow-500 text-black' :
                                                            'bg-gray-500 text-white'
                                                    }`}>{level.strength}</span>
                                            </div>
                                            <p className="text-gray-400 text-sm">{level.reason}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Breakout Analysis */}
                        <div className="card-glass bg-purple-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">🚀 Breakout Analysis</h3>
                            <div className="grid grid-cols-3 gap-4 mb-4">
                                <div className="bg-gray-800 p-4 rounded-xl text-center">
                                    <p className="text-gray-400 text-sm mb-2">Potential</p>
                                    <p className="text-2xl font-bold text-white">{patterns.breakout.potential}</p>
                                </div>
                                <div className="bg-gray-800 p-4 rounded-xl text-center">
                                    <p className="text-gray-400 text-sm mb-2">Direction</p>
                                    <p className="text-2xl font-bold text-white">{patterns.breakout.direction}</p>
                                </div>
                                <div className="bg-gray-800 p-4 rounded-xl text-center">
                                    <p className="text-gray-400 text-sm mb-2">Key Level</p>
                                    <p className="text-2xl font-bold text-white">₹{patterns.keyLevel.toFixed(2)}</p>
                                </div>
                            </div>
                            <div className="bg-gray-800 p-4 rounded-xl">
                                <p className="text-white font-semibold mb-2">Confirmation Needed:</p>
                                <div className="flex flex-wrap gap-2">
                                    {patterns.breakout.confirmationNeeded.map((conf, i) => (
                                        <span key={i} className="px-3 py-1 bg-purple-500/30 rounded-full text-sm text-purple-300">{conf}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Analysis */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-4">📝 Overall Analysis</h3>
                            <p className="text-gray-300 text-lg">{patterns.analysis}</p>
                        </div>
                    </div>
                )}

                {!selectedStock && !loading && (
                    <div className="card-glass text-center py-16">
                        <div className="text-6xl mb-4">📈</div>
                        <h3 className="text-2xl font-bold text-white mb-2">Select a Stock</h3>
                        <p className="text-gray-400">Detect technical patterns with reliability scores</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatternScan;
