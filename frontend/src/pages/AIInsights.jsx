import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const AIInsights = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const [insight, setInsight] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const stock = location.state?.stock;

    useEffect(() => {
        if (stock && stock.currentPrice) {
            fetchAIInsight();
        } else {
            setError('Stock data not available');
            setLoading(false);
        }
    }, []);

    const fetchAIInsight = async () => {
        try {
            setLoading(true);
            const response = await api.post('/stocks/ai-insight', {
                symbol: stock.stockSymbol,
                price: stock.currentPrice,
                changePercent: stock.changePercent || 0
            });
            setInsight(response.data);
        } catch (err) {
            setError('Failed to fetch AI insights. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getRiskColor = (risk) => {
        switch (risk?.toLowerCase()) {
            case 'low':
                return 'text-green-600 bg-green-100';
            case 'medium':
                return 'text-yellow-600 bg-yellow-100';
            case 'high':
                return 'text-red-600 bg-red-100';
            default:
                return 'text-gray-600 bg-gray-100';
        }
    };

    const getTrendIcon = (trend) => {
        switch (trend?.toLowerCase()) {
            case 'positive':
                return '📈';
            case 'negative':
                return '📉';
            default:
                return '➡️';
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="text-white hover:text-blue-200 mb-6 flex items-center"
                >
                    ← Back to Dashboard
                </button>

                <div className="mb-6">
                    <h1 className="text-4xl font-bold text-white mb-2">AI Insights</h1>
                    <p className="text-blue-100">Powered by Google Gemini AI</p>
                </div>

                {loading && (
                    <div className="card-glass text-center py-12">
                        <Loader size="lg" />
                        <p className="text-gray-600 mt-4">Analyzing {stock?.stockSymbol}...</p>
                    </div>
                )}

                {error && (
                    <div className="card-glass">
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
                            {error}
                        </div>
                        <button onClick={() => navigate('/dashboard')} className="btn-primary mt-4">
                            Back to Dashboard
                        </button>
                    </div>
                )}

                {!loading && !error && insight && stock && (
                    <div className="space-y-6">
                        {/* Stock Overview */}
                        <div className="card-glass">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h2 className="text-3xl font-bold text-gray-800">{stock.stockSymbol}</h2>
                                    <p className="text-gray-600">Current Analysis</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold text-gray-800">₹{stock.currentPrice?.toFixed(2)}</p>
                                    <p className={`text-sm ${stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent?.toFixed(2)}%
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* One-Line Insight */}
                        <div className="card-glass bg-gradient-to-r from-blue-50 to-purple-50">
                            <div className="flex items-start space-x-3">
                                <div className="text-3xl">💡</div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">Quick Insight</h3>
                                    <p className="text-lg text-gray-700">{insight.oneLine}</p>
                                </div>
                            </div>
                        </div>

                        {/* Risk & Trend */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="card-glass">
                                <div className="flex items-center space-x-3 mb-3">
                                    <div className="text-3xl">⚠️</div>
                                    <h3 className="text-xl font-bold text-gray-800">Risk Level</h3>
                                </div>
                                <div className={`inline-block px-4 py-2 rounded-full font-bold text-lg ${getRiskColor(insight.risk)}`}>
                                    {insight.risk}
                                </div>
                            </div>

                            <div className="card-glass">
                                <div className="flex items-center space-x-3 mb-3">
                                    <div className="text-3xl">{getTrendIcon(insight.trend)}</div>
                                    <h3 className="text-xl font-bold text-gray-800">Trend</h3>
                                </div>
                                <div className="text-2xl font-bold text-gray-800">{insight.trend}</div>
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="card-glass">
                            <div className="flex items-start space-x-3 mb-4">
                                <div className="text-3xl">📊</div>
                                <h3 className="text-xl font-bold text-gray-800">Market Analysis</h3>
                            </div>
                            <p className="text-gray-700 leading-relaxed">{insight.summary}</p>
                        </div>

                        {/* Beginner Tip */}
                        <div className="card-glass bg-gradient-to-r from-green-50 to-blue-50">
                            <div className="flex items-start space-x-3">
                                <div className="text-3xl">🎓</div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-2">Beginner's Guide</h3>
                                    <p className="text-gray-700 leading-relaxed">{insight.beginnerTip}</p>
                                </div>
                            </div>
                        </div>

                        {/* Disclaimer */}
                        <div className="card-glass bg-yellow-50 border border-yellow-200">
                            <p className="text-sm text-gray-600">
                                <strong>⚠️ Disclaimer:</strong> This AI-generated insight is for informational purposes only and should not be considered as financial advice. Always do your own research and consult with a financial advisor before making investment decisions.
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex space-x-4">
                            <button onClick={fetchAIInsight} className="btn-primary flex-1">
                                🔄 Refresh Insights
                            </button>
                            <button onClick={() => navigate(`/stock/${id}`)} className="btn-secondary flex-1">
                                View Stock Details
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AIInsights;
