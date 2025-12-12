import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../utils/api';

const AddStock = () => {
    const [formData, setFormData] = useState({
        stockSymbol: '',
        buyPrice: '',
        targetPrice: '',
        stopLoss: '',
        quantity: '1'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await api.post('/stocks/add', {
                stockSymbol: formData.stockSymbol.toUpperCase(),
                buyPrice: parseFloat(formData.buyPrice),
                targetPrice: parseFloat(formData.targetPrice),
                stopLoss: parseFloat(formData.stopLoss),
                quantity: parseInt(formData.quantity)
            });

            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add stock. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen">
            <Navbar />

            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">Add New Stock</h1>
                    <p className="text-blue-100">Start tracking a new stock investment</p>
                </div>

                <div className="card-glass">
                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="label">Stock Symbol (NSE)</label>
                            <input
                                type="text"
                                name="stockSymbol"
                                value={formData.stockSymbol}
                                onChange={handleChange}
                                className="input-field"
                                placeholder="e.g., TCS, INFY, RELIANCE"
                                required
                            />
                            <p className="text-xs text-gray-500 mt-1">Enter the stock symbol from NSE (National Stock Exchange)</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="label">Buy Price (₹)</label>
                                <input
                                    type="number"
                                    name="buyPrice"
                                    value={formData.buyPrice}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="3500"
                                    step="0.01"
                                    min="0"
                                    required
                                />
                            </div>

                            <div>
                                <label className="label">Quantity</label>
                                <input
                                    type="number"
                                    name="quantity"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="1"
                                    min="1"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="label">Target Price (₹)</label>
                                <input
                                    type="number"
                                    name="targetPrice"
                                    value={formData.targetPrice}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="4000"
                                    step="0.01"
                                    min="0"
                                    required
                                />
                                <p className="text-xs text-gray-500 mt-1">You'll be alerted when price reaches this</p>
                            </div>

                            <div>
                                <label className="label">Stop Loss (₹)</label>
                                <input
                                    type="number"
                                    name="stopLoss"
                                    value={formData.stopLoss}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="3200"
                                    step="0.01"
                                    min="0"
                                    required
                                />
                                <p className="text-xs text-gray-500 mt-1">You'll be alerted if price drops to this</p>
                            </div>
                        </div>

                        <div className="flex space-x-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Adding Stock...' : 'Add Stock'}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/dashboard')}
                                className="btn-secondary flex-1"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>

                {/* Info Box */}
                <div className="card-glass mt-6 bg-blue-50">
                    <h3 className="font-semibold text-gray-800 mb-2">💡 Tips</h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Use NSE stock symbols (e.g., TCS, INFY, RELIANCE)</li>
                        <li>• Set realistic target and stop-loss prices</li>
                        <li>• You'll receive email alerts when targets are hit</li>
                        <li>• Alerts also trigger at 2%, 5%, and 10% profit milestones</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AddStock;
