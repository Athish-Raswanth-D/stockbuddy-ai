import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const FeatureDashboard = () => {
    const navigate = useNavigate();

    const features = [
        {
            id: 1,
            title: 'Track My Stock',
            description: 'Live price, profit/loss, trend analysis & AI summary',
            icon: '📊',
            path: '/dashboard',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            id: 2,
            title: 'AI Buy/Sell Help',
            description: 'Educational guidance on buy & sell zones',
            icon: '🎯',
            path: '/buy-sell-help',
            color: 'from-green-500 to-emerald-500'
        },
        {
            id: 3,
            title: 'Risk Check',
            description: 'AI-based risk assessment & volatility analysis',
            icon: '⚠️',
            path: '/risk-check',
            color: 'from-orange-500 to-red-500'
        },
        {
            id: 4,
            title: 'Generate Target & Stop-Loss',
            description: 'Auto AI-suggested price levels',
            icon: '🎲',
            path: '/target-stoploss',
            color: 'from-purple-500 to-pink-500'
        },
        {
            id: 5,
            title: 'Pattern Scan',
            description: 'Detect support, resistance & breakouts',
            icon: '📈',
            path: '/pattern-scan',
            color: 'from-indigo-500 to-blue-500'
        },
        {
            id: 6,
            title: 'Should I Hold?',
            description: 'AI explanation on holding decisions',
            icon: '🤔',
            path: '/holding-advice',
            color: 'from-teal-500 to-green-500'
        },
        {
            id: 7,
            title: 'Strength Score',
            description: 'Stock performance score (0-100)',
            icon: '💪',
            path: '/strength-score',
            color: 'from-yellow-500 to-orange-500'
        },
        {
            id: 8,
            title: 'Portfolio Check',
            description: 'Risk analysis & diversification insights',
            icon: '💼',
            path: '/portfolio-check',
            color: 'from-pink-500 to-rose-500'
        },
        {
            id: 9,
            title: 'Stock News Summary',
            description: 'AI-powered news & sentiment analysis',
            icon: '📰',
            path: '/news-summary',
            color: 'from-cyan-500 to-blue-500'
        },
        {
            id: 10,
            title: 'Price Alerts',
            description: 'Target, stop-loss & profit alerts',
            icon: '🔔',
            path: '/alerts',
            color: 'from-violet-500 to-purple-500'
        },
        {
            id: 11,
            title: "Today's AI Market View",
            description: 'Daily market summary for your stocks',
            icon: '🌅',
            path: '/market-view',
            color: 'from-amber-500 to-yellow-500'
        },
        {
            id: 12,
            title: 'Learn Stocks',
            description: 'Beginner-friendly educational content',
            icon: '📚',
            path: '/learn-stocks',
            color: 'from-emerald-500 to-teal-500'
        },
        {
            id: 13,
            title: 'Voice Assistant',
            description: 'Ask AI questions about your stocks',
            icon: '🎤',
            path: '/voice-assistant',
            color: 'from-fuchsia-500 to-pink-500'
        }
    ];

    return (
        <div className="min-h-screen">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8 text-center">
                    <h1 className="text-5xl font-bold text-white mb-4">Stock Guidance Features</h1>
                    <p className="text-xl text-blue-100">AI-powered tools to help you make informed investment decisions</p>
                    <p className="text-sm text-blue-200 mt-2">⚠️ Educational content only - Not financial advice</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            onClick={() => navigate(feature.path)}
                            className="card-glass cursor-pointer hover:scale-105 transition-all duration-300 hover:shadow-2xl group"
                        >
                            <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                            <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                            <div className={`inline-flex items-center text-sm font-semibold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                                Explore →
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 card-glass bg-gradient-to-r from-blue-50 to-purple-50">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">🎓 Getting Started</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">1. Add Your Stocks</h4>
                            <p className="text-sm text-gray-600">Start by adding stocks you own or want to track</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">2. Explore Features</h4>
                            <p className="text-sm text-gray-600">Use AI-powered tools to analyze your investments</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">3. Learn & Grow</h4>
                            <p className="text-sm text-gray-600">Educational content to improve your knowledge</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeatureDashboard;
