import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const StockDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [stock, setStock] = useState(null);
    const [alerts, setAlerts] = useState([]);
    const [currentPrice, setCurrentPrice] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({
        targetPrice: '',
        stopLoss: '',
        quantity: ''
    });

    useEffect(() => {
        fetchStockDetails();
        fetchAlerts();
    }, [id]);

    const fetchStockDetails = async () => {
        try {
            const response = await api.get(`/stocks/user/${id}`);
            const stockData = response.data.stocks.find(s => s._id === id);

            if (stockData) {
                setStock(stockData);
                setCurrentPrice(stockData.currentPrice);
                setFormData({
                    targetPrice: stockData.targetPrice,
                    stopLoss: stockData.stopLoss,
                    quantity: stockData.quantity
                });
            }
        } catch (err) {
            console.error('Failed to fetch stock details', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchAlerts = async () => {
        try {
            const response = await api.get(`/stocks/alerts/${id}`);
            setAlerts(response.data.alerts);
        } catch (err) {
            console.error('Failed to fetch alerts', err);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/stocks/update/${id}`, {
                targetPrice: parseFloat(formData.targetPrice),
                stopLoss: parseFloat(formData.stopLoss),
                quantity: parseInt(formData.quantity)
            });
            setEditing(false);
            fetchStockDetails();
        } catch (err) {
            alert('Failed to update stock');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen">
                <Navbar />
                <div className="flex items-center justify-center h-96">
                    <Loader size="lg" />
                </div>
            </div>
        );
    }

    if (!stock) {
        return (
            <div className="min-h-screen">
                <Navbar />
                <div className="max-w-4xl mx-auto px-4 py-8">
                    <div className="card-glass text-center">
                        <h2 className="text-2xl font-bold text-gray-800">Stock not found</h2>
                        <button onClick={() => navigate('/dashboard')} className="btn-primary mt-4">
                            Back to Dashboard
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const profitLoss = parseFloat(stock.profitLoss || 0);
    const isProfit = profitLoss >= 0;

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

                <div className="card-glass mb-6">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-800 mb-2">{stock.stockSymbol}</h1>
                            <p className="text-gray-600">Added on {new Date(stock.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className={`profit-badge text-lg ${isProfit ? 'profit-positive' : 'profit-negative'}`}>
                            {isProfit ? '↗' : '↘'} {profitLoss.toFixed(2)}%
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                        <div>
                            <p className="text-sm text-gray-500 uppercase tracking-wide">Buy Price</p>
                            <p className="text-2xl font-bold text-gray-800">₹{stock.buyPrice.toFixed(2)}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 uppercase tracking-wide">Current Price</p>
                            <p className="text-2xl font-bold text-gray-800">
                                {currentPrice ? `₹${currentPrice.toFixed(2)}` : 'Loading...'}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 uppercase tracking-wide">Quantity</p>
                            <p className="text-2xl font-bold text-gray-800">{stock.quantity}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 uppercase tracking-wide">Total P/L</p>
                            <p className={`text-2xl font-bold ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
                                {isProfit ? '+' : ''}₹{stock.profitLossAmount}
                            </p>
                        </div>
                    </div>

                    {!editing ? (
                        <div className="grid grid-cols-2 gap-6 mb-6">
                            <div className="p-4 bg-blue-50 rounded-lg">
                                <p className="text-sm text-gray-600 mb-1">Target Price</p>
                                <p className="text-xl font-bold text-blue-600">₹{stock.targetPrice.toFixed(2)}</p>
                            </div>
                            <div className="p-4 bg-red-50 rounded-lg">
                                <p className="text-sm text-gray-600 mb-1">Stop Loss</p>
                                <p className="text-xl font-bold text-red-600">₹{stock.stopLoss.toFixed(2)}</p>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleUpdate} className="mb-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                <div>
                                    <label className="label">Target Price</label>
                                    <input
                                        type="number"
                                        value={formData.targetPrice}
                                        onChange={(e) => setFormData({ ...formData, targetPrice: e.target.value })}
                                        className="input-field"
                                        step="0.01"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="label">Stop Loss</label>
                                    <input
                                        type="number"
                                        value={formData.stopLoss}
                                        onChange={(e) => setFormData({ ...formData, stopLoss: e.target.value })}
                                        className="input-field"
                                        step="0.01"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="label">Quantity</label>
                                    <input
                                        type="number"
                                        value={formData.quantity}
                                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                        className="input-field"
                                        min="1"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="flex space-x-2">
                                <button type="submit" className="btn-primary">Save Changes</button>
                                <button type="button" onClick={() => setEditing(false)} className="btn-secondary">Cancel</button>
                            </div>
                        </form>
                    )}

                    <button
                        onClick={() => setEditing(!editing)}
                        className="btn-secondary w-full"
                    >
                        {editing ? 'Cancel Edit' : 'Edit Stock Details'}
                    </button>
                </div>

                {/* Alert History */}
                <div className="card-glass">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Alert History</h2>

                    {alerts.length === 0 ? (
                        <p className="text-gray-600 text-center py-8">No alerts triggered yet</p>
                    ) : (
                        <div className="space-y-3">
                            {alerts.map((alert) => (
                                <div key={alert._id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-semibold text-gray-800">{alert.alertType.replace('_', ' ')}</p>
                                            <p className="text-sm text-gray-600">{alert.message}</p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {new Date(alert.createdAt).toLocaleString()}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-gray-800">₹{alert.triggerPrice.toFixed(2)}</p>
                                            <p className={`text-sm ${alert.profitPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {alert.profitPercent >= 0 ? '+' : ''}{alert.profitPercent.toFixed(2)}%
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StockDetails;
