import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const NewsSummary = () => {
    const navigate = useNavigate();
    const [stocks, setStocks] = useState([]);
    const [selectedStock, setSelectedStock] = useState(null);
    const [newsData, setNewsData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [activeLayer, setActiveLayer] = useState('simple');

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

    const fetchNews = async (stock) => {
        setLoading(true);
        setSelectedStock(stock);
        try {
            const response = await api.post('/guidance/news-summary', {
                symbol: stock.stockSymbol
            });
            setNewsData(response.data);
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
                    <h1 className="text-4xl font-bold text-white mb-2">📰 Stock News Summary</h1>
                    <p className="text-gray-400">AI-powered 3-layer news analysis</p>
                </div>

                <div className="card-glass mb-6">
                    <h3 className="text-xl font-bold text-white mb-4">Select Stock</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {stocks.map(stock => (
                            <div key={stock._id} onClick={() => fetchNews(stock)}
                                className={`p-4 rounded-xl cursor-pointer transition-all ${selectedStock?._id === stock._id ? 'bg-white text-black' : 'bg-gray-800 hover:bg-gray-700 text-white'}`}>
                                <div className="font-bold text-lg">{stock.stockSymbol}</div>
                                <div className="text-sm opacity-75">₹{stock.currentPrice || stock.buyPrice}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {loading && <div className="text-center py-12"><Loader /><p className="text-white mt-4">Fetching news...</p></div>}

                {newsData && !loading && (
                    <div className="space-y-6">
                        {/* Sentiment & Impact Scores */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="card-glass">
                                <h3 className="text-xl font-bold text-white mb-4">😊 Sentiment Score</h3>
                                <div className="flex items-center gap-4">
                                    <div className="flex-1">
                                        <div className="bg-gray-700 rounded-full h-4 overflow-hidden">
                                            <div className={`h-full transition-all ${newsData.summary.sentimentScore > 30 ? 'bg-green-500' :
                                                    newsData.summary.sentimentScore < -30 ? 'bg-red-500' :
                                                        'bg-gray-500'
                                                }`} style={{ width: `${Math.abs(newsData.summary.sentimentScore)}%`, marginLeft: newsData.summary.sentimentScore < 0 ? '0' : 'auto' }}></div>
                                        </div>
                                        <div className="flex justify-between text-xs text-gray-400 mt-1">
                                            <span>-100</span>
                                            <span>0</span>
                                            <span>+100</span>
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <div className={`text-4xl font-bold ${newsData.summary.sentimentScore > 0 ? 'text-green-500' :
                                                newsData.summary.sentimentScore < 0 ? 'text-red-500' :
                                                    'text-gray-400'
                                            }`}>
                                            {newsData.summary.sentimentScore > 0 ? '+' : ''}{newsData.summary.sentimentScore}
                                        </div>
                                        <div className="text-sm text-gray-400">{newsData.summary.sentimentLabel}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="card-glass">
                                <h3 className="text-xl font-bold text-white mb-4">💥 Impact Score</h3>
                                <div className="flex items-center gap-4">
                                    <div className="flex-1">
                                        <div className="bg-gray-700 rounded-full h-4 overflow-hidden">
                                            <div className={`h-full transition-all ${newsData.summary.impactScore >= 70 ? 'bg-red-500' :
                                                    newsData.summary.impactScore >= 40 ? 'bg-yellow-500' :
                                                        'bg-green-500'
                                                }`} style={{ width: `${newsData.summary.impactScore}%` }}></div>
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-4xl font-bold text-white">{newsData.summary.impactScore}</div>
                                        <div className="text-sm text-gray-400">{newsData.summary.impactLabel}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 3-Layer Summary */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-4">📚 3-Layer Summary</h3>
                            <div className="flex gap-2 mb-6">
                                {['simple', 'impact', 'beginner'].map(layer => (
                                    <button key={layer} onClick={() => setActiveLayer(layer)}
                                        className={`flex-1 py-2 px-4 rounded-xl font-semibold transition-all ${activeLayer === layer ? 'bg-white text-black' : 'bg-gray-800 text-white hover:bg-gray-700'
                                            }`}>
                                        {layer === 'simple' ? '📝 Simple' : layer === 'impact' ? '💥 Impact' : '🎓 Beginner'}
                                    </button>
                                ))}
                            </div>

                            <div className="bg-gray-800 p-6 rounded-xl">
                                <p className="text-white text-lg leading-relaxed">
                                    {activeLayer === 'simple' && newsData.summary.simpleSummary}
                                    {activeLayer === 'impact' && newsData.summary.impactAnalysis}
                                    {activeLayer === 'beginner' && newsData.summary.beginnerExplanation}
                                </p>
                            </div>
                        </div>

                        {/* Key Takeaways */}
                        <div className="card-glass bg-blue-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">🔑 Key Takeaways</h3>
                            <div className="space-y-3">
                                {newsData.summary.keyTakeaways.map((takeaway, i) => (
                                    <div key={i} className="flex items-start gap-3 bg-gray-800 p-4 rounded-xl">
                                        <span className="text-blue-400 font-bold text-xl">{i + 1}</span>
                                        <span className="text-white">{takeaway}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Position Impact */}
                        <div className="card-glass bg-purple-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">📊 Impact on Your Position</h3>
                            <div className="space-y-4">
                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-gray-400 text-sm mb-2">If you own this stock:</p>
                                    <p className="text-white">{newsData.summary.positionImpact.holders}</p>
                                </div>
                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-gray-400 text-sm mb-2">If you're considering buying:</p>
                                    <p className="text-white">{newsData.summary.positionImpact.potential}</p>
                                </div>
                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-gray-400 text-sm mb-2">Recommended Action:</p>
                                    <p className="text-white font-semibold">{newsData.summary.positionImpact.action}</p>
                                </div>
                            </div>
                        </div>

                        {/* Timeframe */}
                        <div className="card-glass">
                            <div className="flex justify-between items-center">
                                <h3 className="text-xl font-bold text-white">⏱️ Impact Timeframe</h3>
                                <span className="text-2xl font-bold text-white">{newsData.summary.timeframe}</span>
                            </div>
                        </div>

                        {/* Latest News Articles */}
                        {newsData.news && newsData.news.length > 0 && (
                            <div className="card-glass">
                                <h3 className="text-2xl font-bold text-white mb-4">📰 Latest Articles</h3>
                                <div className="space-y-3">
                                    {newsData.news.slice(0, 5).map((article, i) => (
                                        <div key={i} className="bg-gray-800 p-4 rounded-xl hover:bg-gray-700 transition-all">
                                            <h4 className="text-white font-semibold mb-2">{article.title}</h4>
                                            <p className="text-gray-400 text-sm">{article.summary || 'No summary available'}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {!selectedStock && !loading && (
                    <div className="card-glass text-center py-16">
                        <div className="text-6xl mb-4">📰</div>
                        <h3 className="text-2xl font-bold text-white mb-2">Select a Stock</h3>
                        <p className="text-gray-400">Get AI-powered news analysis with sentiment</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NewsSummary;
