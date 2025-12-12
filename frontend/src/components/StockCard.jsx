import { useNavigate } from 'react-router-dom';

const StockCard = ({ stock, onDelete, onRefresh }) => {
    const navigate = useNavigate();

    const profitLoss = parseFloat(stock.profitLoss || 0);
    const isProfit = profitLoss >= 0;

    return (
        <div className="card-glass hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-2xl font-bold text-gray-800">{stock.stockSymbol}</h3>
                    <p className="text-sm text-gray-500">Added {new Date(stock.createdAt).toLocaleDateString()}</p>
                </div>
                <div className={`profit-badge ${isProfit ? 'profit-positive' : 'profit-negative'}`}>
                    {isProfit ? '↗' : '↘'} {profitLoss.toFixed(2)}%
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Buy Price</p>
                    <p className="text-lg font-semibold text-gray-800">₹{stock.buyPrice.toFixed(2)}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Current Price</p>
                    <p className="text-lg font-semibold text-gray-800">
                        {stock.currentPrice ? `₹${stock.currentPrice.toFixed(2)}` : 'Loading...'}
                    </p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Target</p>
                    <p className="text-lg font-semibold text-blue-600">₹{stock.targetPrice.toFixed(2)}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Stop Loss</p>
                    <p className="text-lg font-semibold text-red-600">₹{stock.stopLoss.toFixed(2)}</p>
                </div>
            </div>

            {stock.currentPrice && (
                <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                    <p className="text-xs text-gray-600 uppercase tracking-wide">Profit/Loss Amount</p>
                    <p className={`text-xl font-bold ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
                        {isProfit ? '+' : ''}₹{stock.profitLossAmount}
                    </p>
                </div>
            )}

            <div className="flex space-x-2">
                <button
                    onClick={() => navigate(`/stock/${stock._id}`)}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition-all duration-200 font-medium"
                >
                    View Details
                </button>
                <button
                    onClick={() => navigate(`/ai-insight/${stock._id}`, { state: { stock } })}
                    className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition-all duration-200 font-medium"
                >
                    AI Insight
                </button>
                <button
                    onClick={() => onDelete(stock._id)}
                    className="bg-gradient-to-r from-red-500 to-red-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition-all duration-200 font-medium"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default StockCard;
