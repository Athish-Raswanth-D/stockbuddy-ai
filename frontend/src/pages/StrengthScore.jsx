import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const StrengthScore = () => {
    const navigate = useNavigate();
    const [stocks, setStocks] = useState([]);
    const [selectedStock, setSelectedStock] = useState(null);
    const [score, setScore] = useState(null);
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

    const calculateScore = async (stock) => {
        setLoading(true);
        setSelectedStock(stock);
        try {
            const response = await api.post('/guidance/strength-score', {
                symbol: stock.stockSymbol,
                currentPrice: stock.currentPrice || stock.buyPrice,
                changePercent: stock.changePercent || 0
            });
            setScore(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getGradeColor = (grade) => {
        if (grade.startsWith('A')) return 'text-green-500 bg-green-900/30';
        if (grade.startsWith('B')) return 'text-blue-500 bg-blue-900/30';
        if (grade.startsWith('C')) return 'text-yellow-500 bg-yellow-900/30';
        if (grade === 'D') return 'text-orange-500 bg-orange-900/30';
        return 'text-red-500 bg-red-900/30';
    };

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <button onClick={() => navigate('/features')} className="mb-6 text-blue-400 hover:text-blue-300">← Back</button>

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">💪 Strength Score</h1>
                    <p className="text-gray-400">7-parameter analysis with letter grade</p>
                </div>

                <div className="card-glass mb-6">
                    <h3 className="text-xl font-bold text-white mb-4">Select Stock</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {stocks.map(stock => (
                            <div key={stock._id} onClick={() => calculateScore(stock)}
                                className={`p-4 rounded-xl cursor-pointer transition-all ${selectedStock?._id === stock._id ? 'bg-white text-black' : 'bg-gray-800 hover:bg-gray-700 text-white'}`}>
                                <div className="font-bold text-lg">{stock.stockSymbol}</div>
                                <div className="text-sm opacity-75">₹{stock.currentPrice || stock.buyPrice}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {loading && <div className="text-center py-12"><Loader /><p className="text-white mt-4">Calculating strength...</p></div>}

                {score && !loading && (
                    <div className="space-y-6">
                        {/* Overall Score & Grade */}
                        <div className={`card-glass ${getGradeColor(score.letterGrade)}`}>
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">Overall Strength</h3>
                                    <p className="text-4xl font-bold">{score.letterGrade}</p>
                                    <p className="text-sm opacity-75 mt-2">{score.peerComparison.ranking}</p>
                                </div>
                                <div className="text-center">
                                    <div className="text-7xl font-bold">{score.overallScore}</div>
                                    <div className="text-sm opacity-75">out of 100</div>
                                </div>
                            </div>
                        </div>

                        {/* 7-Parameter Breakdown */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-6">7-Parameter Breakdown</h3>
                            <div className="space-y-4">
                                {Object.entries(score.parameters).map(([key, value]) => (
                                    <div key={key} className="bg-gray-800 p-4 rounded-xl">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-white font-semibold capitalize">{key}</span>
                                            <span className="text-2xl font-bold text-white">{value.score}</span>
                                        </div>
                                        <div className="bg-gray-700 rounded-full h-3 mb-2">
                                            <div className={`h-full rounded-full transition-all ${value.score >= 70 ? 'bg-green-500' :
                                                    value.score >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                                                }`} style={{ width: `${value.score}%` }}></div>
                                        </div>
                                        <p className="text-gray-400 text-sm">{value.analysis}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Peer Comparison */}
                        <div className="card-glass bg-blue-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">📊 Peer Comparison</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-gray-400 text-sm mb-2">Sector Average</p>
                                    <p className="text-3xl font-bold text-white">{score.peerComparison.sectorAverage}</p>
                                </div>
                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-gray-400 text-sm mb-2">Your Stock</p>
                                    <p className="text-3xl font-bold text-white">{score.overallScore}</p>
                                </div>
                            </div>
                            <div className="mt-4 bg-gray-800 p-4 rounded-xl">
                                <p className="text-white font-semibold">{score.peerComparison.ranking}</p>
                            </div>
                        </div>

                        {/* Score Trend */}
                        <div className="card-glass bg-purple-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">📈 Score Trend</h3>
                            <div className="flex items-center gap-4 mb-4">
                                <span className={`text-4xl font-bold ${score.scoreTrend === 'Improving' ? 'text-green-500' :
                                        score.scoreTrend === 'Declining' ? 'text-red-500' : 'text-gray-400'
                                    }`}>
                                    {score.scoreTrend === 'Improving' ? '📈' : score.scoreTrend === 'Declining' ? '📉' : '➡️'}
                                </span>
                                <div>
                                    <p className="text-2xl font-bold text-white">{score.scoreTrend}</p>
                                    <p className="text-gray-400">{score.trendExplanation}</p>
                                </div>
                            </div>
                        </div>

                        {/* Strengths & Weaknesses */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="card-glass bg-green-900/20">
                                <h3 className="text-2xl font-bold text-white mb-4">✅ Strengths</h3>
                                <div className="space-y-2">
                                    {score.strengths.map((strength, i) => (
                                        <div key={i} className="flex items-start gap-2 bg-gray-800 p-3 rounded-lg">
                                            <span className="text-green-400">•</span>
                                            <span className="text-gray-300">{strength}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="card-glass bg-red-900/20">
                                <h3 className="text-2xl font-bold text-white mb-4">⚠️ Weaknesses</h3>
                                <div className="space-y-2">
                                    {score.weaknesses.map((weakness, i) => (
                                        <div key={i} className="flex items-start gap-2 bg-gray-800 p-3 rounded-lg">
                                            <span className="text-red-400">•</span>
                                            <span className="text-gray-300">{weakness}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Interpretation */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-4">📝 Interpretation</h3>
                            <p className="text-gray-300 text-lg">{score.interpretation}</p>
                        </div>
                    </div>
                )}

                {!selectedStock && !loading && (
                    <div className="card-glass text-center py-16">
                        <div className="text-6xl mb-4">💪</div>
                        <h3 className="text-2xl font-bold text-white mb-2">Select a Stock</h3>
                        <p className="text-gray-400">Get comprehensive 7-parameter strength analysis</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StrengthScore;
