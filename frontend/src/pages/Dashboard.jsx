import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StockCard from '../components/StockCard';
import Loader from '../components/Loader';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const [stocks, setStocks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();
    const navigate = useNavigate();

    const fetchStocks = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/stocks/user/${user.id}`);
            setStocks(response.data.stocks);
        } catch (err) {
            setError('Failed to fetch stocks');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStocks();
    }, []);

    const handleDelete = async (stockId) => {
        if (!window.confirm('Are you sure you want to delete this stock?')) {
            return;
        }

        try {
            await api.delete(`/stocks/delete/${stockId}`);
            setStocks(stocks.filter(stock => stock._id !== stockId));
        } catch (err) {
            alert('Failed to delete stock');
            console.error(err);
        }
    };

    const calculateTotalProfitLoss = () => {
        return stocks.reduce((total, stock) => {
            return total + parseFloat(stock.profitLossAmount || 0);
        }, 0);
    };

    const totalPL = calculateTotalProfitLoss();

    return (
        <div className="min-h-screen">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">My Portfolio</h1>
                    <p className="text-blue-100">Track your stock investments in real-time</p>
                </div>

                {/* Portfolio Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="card-glass">
                        <p className="text-sm text-gray-600 uppercase tracking-wide mb-2">Total Stocks</p>
                        <p className="text-3xl font-bold text-gray-800">{stocks.length}</p>
                    </div>
                    <div className="card-glass">
                        <p className="text-sm text-gray-600 uppercase tracking-wide mb-2">Total P/L</p>
                        <p className={`text-3xl font-bold ${totalPL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {totalPL >= 0 ? '+' : ''}₹{totalPL.toFixed(2)}
                        </p>
                    </div>
                    <div className="card-glass">
                        <p className="text-sm text-gray-600 uppercase tracking-wide mb-2">Quick Actions</p>
                        <div className="space-y-2">
                            <button
                                onClick={() => navigate('/features')}
                                className="btn-secondary w-full"
                            >
                                🎯 All Features
                            </button>
                            <button
                                onClick={() => navigate('/add-stock')}
                                className="btn-primary w-full"
                            >
                                + Add New Stock
                            </button>
                        </div>
                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                {/* Loading State */}
                {loading && (
                    <div className="text-center py-12">
                        <Loader size="lg" />
                        <p className="text-white mt-4">Loading your stocks...</p>
                    </div>
                )}

                {/* Empty State */}
                {!loading && stocks.length === 0 && (
                    <div className="card-glass text-center py-12">
                        <div className="text-6xl mb-4">📊</div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">No Stocks Yet</h2>
                        <p className="text-gray-600 mb-6">Start tracking your investments by adding your first stock</p>
                        <button
                            onClick={() => navigate('/add-stock')}
                            className="btn-primary"
                        >
                            Add Your First Stock
                        </button>
                    </div>
                )}

                {/* Stock Grid */}
                {!loading && stocks.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {stocks.map((stock) => (
                            <StockCard
                                key={stock._id}
                                stock={stock}
                                onDelete={handleDelete}
                                onRefresh={fetchStocks}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
