import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const AlertHistory = () => {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchAlerts();
    }, []);

    const fetchAlerts = async () => {
        try {
            setLoading(true);
            const response = await api.get('/stocks/alerts');
            setAlerts(response.data.alerts);
        } catch (err) {
            console.error('Failed to fetch alerts', err);
        } finally {
            setLoading(false);
        }
    };

    const getAlertTypeColor = (type) => {
        switch (type) {
            case 'TARGET_HIT':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'STOP_LOSS':
                return 'bg-red-100 text-red-800 border-red-200';
            case 'PROFIT_2':
            case 'PROFIT_5':
            case 'PROFIT_10':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getAlertIcon = (type) => {
        switch (type) {
            case 'TARGET_HIT':
                return '🎯';
            case 'STOP_LOSS':
                return '⚠️';
            case 'PROFIT_2':
            case 'PROFIT_5':
            case 'PROFIT_10':
                return '📈';
            default:
                return '🔔';
        }
    };

    const filteredAlerts = filter === 'all'
        ? alerts
        : alerts.filter(alert => alert.stockSymbol === filter);

    const uniqueSymbols = [...new Set(alerts.map(alert => alert.stockSymbol))];

    return (
        <div className="min-h-screen">
            <Navbar />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">Alert History</h1>
                    <p className="text-blue-100">View all triggered alerts for your stocks</p>
                </div>

                {/* Filter */}
                <div className="card-glass mb-6">
                    <label className="label">Filter by Stock</label>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="input-field"
                    >
                        <option value="all">All Stocks</option>
                        {uniqueSymbols.map(symbol => (
                            <option key={symbol} value={symbol}>{symbol}</option>
                        ))}
                    </select>
                </div>

                {loading && (
                    <div className="card-glass text-center py-12">
                        <Loader size="lg" />
                        <p className="text-gray-600 mt-4">Loading alerts...</p>
                    </div>
                )}

                {!loading && filteredAlerts.length === 0 && (
                    <div className="card-glass text-center py-12">
                        <div className="text-6xl mb-4">🔔</div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">No Alerts Yet</h2>
                        <p className="text-gray-600">Alerts will appear here when your stock targets are hit</p>
                    </div>
                )}

                {!loading && filteredAlerts.length > 0 && (
                    <div className="space-y-4">
                        {filteredAlerts.map((alert) => (
                            <div key={alert._id} className="card-glass hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-start space-x-4 flex-1">
                                        <div className="text-4xl">{getAlertIcon(alert.alertType)}</div>

                                        <div className="flex-1">
                                            <div className="flex items-center space-x-3 mb-2">
                                                <h3 className="text-xl font-bold text-gray-800">{alert.stockSymbol}</h3>
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getAlertTypeColor(alert.alertType)}`}>
                                                    {alert.alertType.replace('_', ' ')}
                                                </span>
                                            </div>

                                            <p className="text-gray-700 mb-2">{alert.message}</p>

                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                                                <div>
                                                    <p className="text-xs text-gray-500 uppercase">Buy Price</p>
                                                    <p className="font-semibold text-gray-800">₹{alert.buyPrice.toFixed(2)}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-500 uppercase">Trigger Price</p>
                                                    <p className="font-semibold text-gray-800">₹{alert.triggerPrice.toFixed(2)}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-500 uppercase">Profit/Loss</p>
                                                    <p className={`font-semibold ${alert.profitPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                        {alert.profitPercent >= 0 ? '+' : ''}{alert.profitPercent.toFixed(2)}%
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-500 uppercase">Date & Time</p>
                                                    <p className="font-semibold text-gray-800 text-sm">
                                                        {new Date(alert.createdAt).toLocaleDateString()}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        {new Date(alert.createdAt).toLocaleTimeString()}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && filteredAlerts.length > 0 && (
                    <div className="card-glass mt-6 text-center">
                        <p className="text-gray-600">
                            Showing <strong>{filteredAlerts.length}</strong> alert{filteredAlerts.length !== 1 ? 's' : ''}
                            {filter !== 'all' && ` for ${filter}`}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AlertHistory;
