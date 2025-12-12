import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/dashboard" className="flex items-center space-x-3 group">
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                            <span className="text-2xl">📈</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">StockBuddy</h1>
                            <p className="text-xs text-gray-400">AI-Powered Insights</p>
                        </div>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-2">
                        <NavLink to="/dashboard" icon="🏠" text="Dashboard" />
                        <NavLink to="/features" icon="🎯" text="Features" />
                        <NavLink to="/add-stock" icon="➕" text="Add Stock" />
                        <NavLink to="/alerts" icon="🔔" text="Alerts" />
                    </div>

                    {/* User Menu */}
                    <div className="flex items-center space-x-4">
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-semibold text-white">{user?.email}</p>
                            <p className="text-xs text-gray-400">Premium Member</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold text-black">
                            {user?.email?.charAt(0).toUpperCase()}
                        </div>
                        <button
                            onClick={handleLogout}
                            className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-all duration-300 border border-white/20 hover:border-white/40"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

const NavLink = ({ to, icon, text }) => {
    return (
        <Link
            to={to}
            className="px-4 py-2.5 rounded-xl text-white font-medium hover:bg-white/10 transition-all duration-300 flex items-center space-x-2 group"
        >
            <span className="text-lg group-hover:scale-125 transition-transform duration-300">{icon}</span>
            <span>{text}</span>
        </Link>
    );
};

export default Navbar;
