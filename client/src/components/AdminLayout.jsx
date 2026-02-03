import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import {
    LayoutDashboard,
    Users,
    FileCheck,
    Activity,
    FileText,
    LogOut,
    Shield
} from 'lucide-react';

const AdminLayout = () => {
    const { logout, user } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    const isActive = (path) => location.pathname === path;

    useEffect(() => {
        if (!user && !localStorage.getItem('token')) {
            navigate('/login');
        }
    }, [user, navigate]);

    const navItems = [
        { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/admin/users', icon: Users, label: 'User Management' },
        { path: '/admin/kyc', icon: FileCheck, label: 'KYC Review' },
        { path: '/admin/transactions', icon: Activity, label: 'Transactions' },
        { path: '/admin/logs', icon: FileText, label: 'Audit Logs' },
    ];

    return (
        <div className="flex h-screen bg-cyber-black text-white overflow-hidden">
            {/* Sidebar */}
            <div className="w-64 bg-cyber-slate border-r border-white/5 flex flex-col">
                <div className="p-6 border-b border-white/5">
                    <h1 className="text-xl font-bold flex items-center gap-2 text-cyber-green">
                        <Shield className="w-6 h-6" />
                        SMART BANK
                    </h1>
                    <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider pl-8">Admin Portal</p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map(item => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive(item.path)
                                ? 'bg-cyber-purple/20 text-cyber-purple border border-cyber-purple/20 shadow-[0_0_10px_rgba(176,38,255,0.2)]'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <div className="flex items-center gap-3 px-4 py-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-cyber-green/20 flex items-center justify-center text-cyber-green font-bold">
                            {user?.name?.[0] || 'A'}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium truncate">{user?.name}</p>
                            <p className="text-xs text-gray-500">Administrator</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyber-gray via-cyber-black to-cyber-black">
                <div className="p-8">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;
