import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddStock from './pages/AddStock';
import StockDetails from './pages/StockDetails';
import AIInsights from './pages/AIInsights';
import AlertHistory from './pages/AlertHistory';
import FeatureDashboard from './pages/FeatureDashboard';
import BuySellHelp from './pages/BuySellHelp';
import RiskCheck from './pages/RiskCheck';
import LearnStocks from './pages/LearnStocks';
import TargetStopLoss from './pages/TargetStopLoss';
import PatternScan from './pages/PatternScan';
import HoldingAdvice from './pages/HoldingAdvice';
import StrengthScore from './pages/StrengthScore';
import PortfolioCheck from './pages/PortfolioCheck';
import NewsSummary from './pages/NewsSummary';
import MarketView from './pages/MarketView';

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route path="/dashboard" element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    } />

                    <Route path="/add-stock" element={
                        <ProtectedRoute>
                            <AddStock />
                        </ProtectedRoute>
                    } />

                    <Route path="/stock/:id" element={
                        <ProtectedRoute>
                            <StockDetails />
                        </ProtectedRoute>
                    } />

                    <Route path="/ai-insight/:id" element={
                        <ProtectedRoute>
                            <AIInsights />
                        </ProtectedRoute>
                    } />

                    <Route path="/alerts" element={
                        <ProtectedRoute>
                            <AlertHistory />
                        </ProtectedRoute>
                    } />

                    {/* Feature Dashboard */}
                    <Route path="/features" element={
                        <ProtectedRoute>
                            <FeatureDashboard />
                        </ProtectedRoute>
                    } />

                    {/* Stock Guidance Features */}
                    <Route path="/buy-sell-help" element={
                        <ProtectedRoute>
                            <BuySellHelp />
                        </ProtectedRoute>
                    } />

                    <Route path="/risk-check" element={
                        <ProtectedRoute>
                            <RiskCheck />
                        </ProtectedRoute>
                    } />

                    <Route path="/target-stoploss" element={
                        <ProtectedRoute>
                            <TargetStopLoss />
                        </ProtectedRoute>
                    } />

                    <Route path="/pattern-scan" element={
                        <ProtectedRoute>
                            <PatternScan />
                        </ProtectedRoute>
                    } />

                    <Route path="/holding-advice" element={
                        <ProtectedRoute>
                            <HoldingAdvice />
                        </ProtectedRoute>
                    } />

                    <Route path="/strength-score" element={
                        <ProtectedRoute>
                            <StrengthScore />
                        </ProtectedRoute>
                    } />

                    <Route path="/portfolio-check" element={
                        <ProtectedRoute>
                            <PortfolioCheck />
                        </ProtectedRoute>
                    } />

                    <Route path="/news-summary" element={
                        <ProtectedRoute>
                            <NewsSummary />
                        </ProtectedRoute>
                    } />

                    <Route path="/market-view" element={
                        <ProtectedRoute>
                            <MarketView />
                        </ProtectedRoute>
                    } />

                    <Route path="/learn-stocks" element={
                        <ProtectedRoute>
                            <LearnStocks />
                        </ProtectedRoute>
                    } />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
