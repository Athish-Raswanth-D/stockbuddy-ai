import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import api from '../utils/api';

const PortfolioCheck = () => {
    const navigate = useNavigate();
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        analyzePortfolio();
    }, []);

    const analyzePortfolio = async () => {
        setLoading(true);
        try {
            const response = await api.get('/guidance/portfolio-analysis');
            setAnalysis(response.data);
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
                    <h1 className="text-4xl font-bold text-white mb-2">💼 Portfolio Check</h1>
                    <p className="text-gray-400">Risk heatmap, stability score & priority tasks</p>
                </div>

                {loading && <div className="text-center py-12"><Loader /><p className="text-white mt-4">Analyzing portfolio...</p></div>}

                {analysis && !loading && (
                    <div className="space-y-6">
                        {/* Key Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="card-glass bg-blue-900/20">
                                <h3 className="text-lg font-semibold text-white mb-2">Diversification</h3>
                                <div className="text-5xl font-bold text-white">{analysis.diversificationScore}</div>
                                <p className="text-sm text-gray-400 mt-2">out of 100</p>
                            </div>
                            <div className="card-glass bg-green-900/20">
                                <h3 className="text-lg font-semibold text-white mb-2">Stability</h3>
                                <div className="text-5xl font-bold text-white">{analysis.stabilityScore}</div>
                                <p className="text-sm text-gray-400 mt-2">out of 100</p>
                            </div>
                            <div className={`card-glass ${analysis.overallRisk === 'Low' ? 'bg-green-900/20' :
                                    analysis.overallRisk === 'Medium' ? 'bg-yellow-900/20' : 'bg-red-900/20'
                                }`}>
                                <h3 className="text-lg font-semibold text-white mb-2">Overall Risk</h3>
                                <div className="text-3xl font-bold text-white">{analysis.overallRisk}</div>
                            </div>
                        </div>

                        {/* Priority Tasks */}
                        <div className="card-glass bg-purple-900/20">
                            <h3 className="text-2xl font-bold text-white mb-6">🎯 Top Priority Tasks</h3>
                            <div className="space-y-4">
                                {analysis.priorityTasks.map((task, i) => (
                                    <div key={i} className="flex items-start gap-4 bg-gray-800 p-4 rounded-xl">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0 ${task.impact === 'High' ? 'bg-red-500 text-white' :
                                                task.impact === 'Medium' ? 'bg-yellow-500 text-black' :
                                                    'bg-green-500 text-black'
                                            }`}>
                                            {task.priority}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-white font-semibold mb-1">{task.task}</p>
                                            <span className={`text-xs px-2 py-1 rounded-full ${task.impact === 'High' ? 'bg-red-500/30 text-red-300' :
                                                    task.impact === 'Medium' ? 'bg-yellow-500/30 text-yellow-300' :
                                                        'bg-green-500/30 text-green-300'
                                                }`}>
                                                {task.impact} Impact
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Risk Heatmap */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-6">🔥 Risk Heatmap</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {analysis.riskHeatmap.map((item, i) => (
                                    <div key={i} className={`p-4 rounded-xl text-center ${item.riskLevel === 'High' ? 'bg-red-500/30 border border-red-500' :
                                            item.riskLevel === 'Medium' ? 'bg-yellow-500/30 border border-yellow-500' :
                                                'bg-green-500/30 border border-green-500'
                                        }`}>
                                        <div className="font-bold text-white text-lg mb-1">{item.stock}</div>
                                        <div className="text-sm text-gray-300 mb-2">{item.allocation}</div>
                                        <div className={`text-xs font-semibold ${item.riskLevel === 'High' ? 'text-red-300' :
                                                item.riskLevel === 'Medium' ? 'text-yellow-300' :
                                                    'text-green-300'
                                            }`}>
                                            {item.riskLevel} Risk
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Stability Factors */}
                        <div className="card-glass bg-blue-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">📊 Stability Factors</h3>
                            <div className="grid grid-cols-3 gap-4">
                                {Object.entries(analysis.stabilityFactors).map(([key, value]) => (
                                    <div key={key} className="bg-gray-800 p-4 rounded-xl text-center">
                                        <p className="text-gray-400 text-sm mb-2 capitalize">{key}</p>
                                        <p className={`text-xl font-bold ${value === 'Low' ? 'text-green-500' :
                                                value === 'Medium' ? 'text-yellow-500' :
                                                    'text-red-500'
                                            }`}>{value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Diversification Advice */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-4">💡 Diversification Advice</h3>
                            <div className="space-y-4">
                                <div className="bg-green-900/30 p-4 rounded-xl">
                                    <p className="text-green-400 font-semibold mb-2">Stocks to Add:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {analysis.diversificationAdvice.stocksToAdd.map((stock, i) => (
                                            <span key={i} className="px-3 py-1 bg-green-500/30 rounded-full text-sm text-green-300">{stock}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-red-900/30 p-4 rounded-xl">
                                    <p className="text-red-400 font-semibold mb-2">Stocks to Reduce:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {analysis.diversificationAdvice.stocksToReduce.map((stock, i) => (
                                            <span key={i} className="px-3 py-1 bg-red-500/30 rounded-full text-sm text-red-300">{stock}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-gray-800 p-4 rounded-xl">
                                    <p className="text-white">{analysis.diversificationAdvice.reasoning}</p>
                                </div>
                            </div>
                        </div>

                        {/* Sector Allocation */}
                        <div className="card-glass">
                            <h3 className="text-2xl font-bold text-white mb-6">🏢 Sector Allocation</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="text-lg font-semibold text-white mb-3">Current</h4>
                                    <div className="space-y-2">
                                        {analysis.sectorAllocation.current.map((sector, i) => (
                                            <div key={i} className="bg-gray-800 p-3 rounded-lg flex justify-between">
                                                <span className="text-gray-300">{sector.sector}</span>
                                                <span className="text-white font-bold">{sector.percentage}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-lg font-semibold text-white mb-3">Recommended</h4>
                                    <div className="space-y-2">
                                        {analysis.sectorAllocation.recommended.map((sector, i) => (
                                            <div key={i} className="bg-green-900/30 p-3 rounded-lg flex justify-between">
                                                <span className="text-gray-300">{sector.sector}</span>
                                                <span className="text-green-400 font-bold">{sector.percentage}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4 bg-gray-800 p-4 rounded-xl">
                                <p className="text-white">{analysis.sectorAllocation.changes}</p>
                            </div>
                        </div>

                        {/* Recommendations */}
                        <div className="card-glass bg-green-900/20">
                            <h3 className="text-2xl font-bold text-white mb-4">✅ Recommendations</h3>
                            <div className="space-y-2">
                                {analysis.recommendations.map((rec, i) => (
                                    <div key={i} className="flex items-start gap-2 bg-gray-800 p-3 rounded-lg">
                                        <span className="text-green-400">•</span>
                                        <span className="text-gray-300">{rec}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PortfolioCheck;
