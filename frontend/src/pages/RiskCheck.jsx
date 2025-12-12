import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const RiskCheck = () => {
    const navigate = useNavigate();
    const [stocks, setStocks] = useState([]);
    const [selectedStock, setSelectedStock] = useState(null);
    const [riskData, setRiskData] = useState(null);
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

    const checkRisk = async (stock) => {
        setLoading(true);
        setSelectedStock(stock);
        try {
            const response = await api.post('/guidance/risk-check', {
                symbol: stock.stockSymbol,
                currentPrice: stock.currentPrice || stock.buyPrice,
                buyPrice: stock.buyPrice,
                changePercent: stock.changePercent || 0,
                volume: stock.volume || 0
            });
            setRiskData(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getRiskColor = (risk) => {
        if (risk === 'Low') return 'text-green-500 bg-green-900/30';
        if (risk === 'Medium') return 'text-yellow-500 bg-yellow-900/30';
        return 'text-red-500 bg-red-900/30';
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <button onClick={() => navigate('/features')} className="mb-6 text-blue-400 hover:text-blue-300">
                    ← Back
                </button>

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">⚠️ Risk Check</h1>
                    <p className="text-gray-400">5-Factor risk model with behavioral analysis</p>
                </div>

                {/* Stock Selection */}
                <div className="card-glass mb-6">
                    <h3 className="text-xl font-bold text-white mb-4">Select Stock</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {stocks.map(stock => (
                            <div
                                key={stock._id}
                                onClick={() => checkRisk(stock)}
                                className={`p-4 rounded-xl cursor-pointer transition-all ${selectedStock?._id === stock._id
                                        ? 'bg-white text-black'
                                        : 'bg-gray-800 hover:bg-gray-700 text-white'
                                    }`}
                            >
                                <div className="font-bold text-lg">{stock.stockSymbol}</div>
                                <div className="text-sm opacity-75">₹{stock.currentPrice || stock.buyPrice}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {loading && <div className="text-center py-12"><Loader /><p className="text-white mt-4">Analyzing risk...</p></div>}

                {riskData && !loading && (
                    <div className="space-y-6">
                        {/* Overall Risk Score */}
                        <div className={`card-glass ${getRiskColor(riskData.overallRisk)}`}>
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">Overall Risk Level</h3>
                                    <p className="text-4xl font-bold">{riskData.overallRisk}</p>
                                </div>
                                <div className="text-center">
                                    <div className="text-6xl font-bold">{riskData.riskScore}</div>
                                    <div className="text-sm opacity-75">Risk Score</div>
                                </div>
                            </div>
                        </div>

                        {/* 5-Factor Risk Model */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-6">5-Factor Risk Breakdown</h3>
                            <div className="space-y-4">
                                {Object.entries(riskData.factors).map(([key, value]) => (
                                    <div key={key} className="bg-gray-800 p-4 rounded-xl">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-white font-semibold capitalize">{key} Risk</span>
                                            <div className="flex items-center gap-2">
                                                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${value.impact === 'High' ? 'bg-red-500 text-white' :
                                                        value.impact === 'Medium' ? 'bg-yellow-500 text-black' :
                                                            'bg-green-500 text-black'
                                                    }`}>
                                                    {value.impact} Impact
                                                </span>
                                                <span className="text-2xl font-bold text-white">{value.score}</span>
                                            </div>
                                        </div>
                                        <div className="bg-gray-700 rounded-full h-3 overflow-hidden mb-2">
                                            <div
                                                className={`h-full transition-all ${value.score >= 70 ? 'bg-red-500' :
                                                        value.score >= 40 ? 'bg-yellow-500' : 'bg-green-500'
                                                    }`}
                                                style={{ width: `${value.score}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-gray-400 text-sm">{value.explanation}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Behavioral Risk */}
                        <div className="card-glass bg-purple-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">🧠 Behavioral Risk Assessment</h3>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-gray-400 text-sm mb-2">FOMO Risk</p>
                                    <p className={`text-2xl font-bold ${riskData.behavioral.fomoRisk === 'High' ? 'text-red-500' :
                                            riskData.behavioral.fomoRisk === 'Medium' ? 'text-yellow-500' :
                                                'text-green-500'
                                        }`}>
                                        {riskData.behavioral.fomoRisk}
                                    </p>
                                </div>
                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-gray-400 text-sm mb-2">Panic Selling Risk</p>
                                    <p className={`text-2xl font-bold ${riskData.behavioral.panicSellingRisk === 'High' ? 'text-red-500' :
                                            riskData.behavioral.panicSellingRisk === 'Medium' ? 'text-yellow-500' :
                                                'text-green-500'
                                        }`}>
                                        {riskData.behavioral.panicSellingRisk}
                                    </p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <p className="text-white font-semibold">Recommendations:</p>
                                {riskData.behavioral.recommendations.map((rec, i) => (
                                    <div key={i} className="flex items-start gap-2 bg-gray-800 p-3 rounded-lg">
                                        <span className="text-purple-400">•</span>
                                        <span className="text-gray-300">{rec}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Re-evaluation Window */}
                        <div className="card-glass bg-blue-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">📅 Re-evaluation Schedule</h3>
                            <div className="bg-gray-800 p-4 rounded-xl mb-4">
                                <p className="text-gray-400 text-sm mb-2">Next Review Date</p>
                                <p className="text-3xl font-bold text-white">{riskData.reEvaluateOn}</p>
                            </div>
                            <div>
                                <p className="text-white font-semibold mb-2">Review Earlier If:</p>
                                <div className="space-y-2">
                                    {riskData.triggers.map((trigger, i) => (
                                        <div key={i} className="flex items-start gap-2 bg-gray-800 p-3 rounded-lg">
                                            <span className="text-blue-400">⚡</span>
                                            <span className="text-gray-300">{trigger}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Action Plan */}
                        <div className="card-glass bg-green-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">✅ Risk Mitigation Action Plan</h3>
                            <div className="space-y-3">
                                {riskData.actionPlan.map((action, i) => (
                                    <div key={i} className="flex items-start gap-3 bg-gray-800 p-4 rounded-xl">
                                        <div className="w-8 h-8 rounded-full bg-green-500 text-black flex items-center justify-center font-bold flex-shrink-0">
                                            {i + 1}
                                        </div>
                                        <p className="text-white flex-1">{action}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {!selectedStock && !loading && (
                    <div className="card-glass text-center py-16">
                        <div className="text-6xl mb-4">⚠️</div>
                        <h3 className="text-2xl font-bold text-white mb-2">Select a Stock</h3>
                        <p className="text-gray-400">Get comprehensive 5-factor risk assessment</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RiskCheck;
