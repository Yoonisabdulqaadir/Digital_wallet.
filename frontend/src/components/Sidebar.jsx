import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Wallet,
    Send,
    Receipt,
    Settings,
    Users,
    ChevronLeft,
    ChevronRight,
    Key,
    DollarSign,
    TrendingUp,
    CircleUserRound,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ userType = 'customer' }) => {
    const { user } = useAuth();
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    const customerLinks = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Wallet, label: 'Wallet', path: '/wallet' },
        { icon: Send, label: 'Send Money', path: '/send' },
        { icon: Receipt, label: 'Transactions', path: '/transactions' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    const merchantLinks = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/merchant/dashboard' },
        { icon: DollarSign, label: 'Revenue', path: '/merchant/revenue' },
        { icon: Key, label: 'API Keys', path: '/merchant/api-keys' },
        { icon: Receipt, label: 'Payments', path: '/merchant/payments' },
        { icon: Settings, label: 'Settings', path: '/merchant/settings' },
    ];

    const adminLinks = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
        { icon: Users, label: 'Users', path: '/admin/users' },
        { icon: TrendingUp, label: 'Analytics', path: '/admin/analytics' },
        { icon: Receipt, label: 'Ledger', path: '/admin/ledger' },
        { icon: Settings, label: 'Settings', path: '/admin/settings' },
    ];

    const links = userType === 'merchant' ? merchantLinks : userType === 'admin' ? adminLinks : customerLinks;

    return (
        <motion.aside
            initial={false}
            animate={{ width: collapsed ? '80px' : '250px' }}
            className="fixed left-0 top-0 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-30 transition-all duration-300"
        >
            <div className="flex flex-col h-full">
                {/* Logo */}
                <div className="flex items-center justify-between px-4 py-6 border-b border-gray-200 dark:border-gray-700">
                    {!collapsed && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-2"
                        >
                            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center">
                                <Wallet className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-bold text-lg text-gray-900 dark:text-white">PayWallet</span>
                        </motion.div>
                    )}
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
                    >
                        {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {links.map((link) => {
                        const isActive = location.pathname === link.path;
                        const Icon = link.icon;

                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200
                  ${isActive
                                        ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
                                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                                    }
                  ${collapsed ? 'justify-center' : ''}
                `}
                                title={collapsed ? link.label : ''}
                            >
                                <Icon className="w-5 h-5 flex-shrink-0" />
                                {!collapsed && (
                                    <span className="font-medium text-sm">{link.label}</span>
                                )}
                                {isActive && !collapsed && (
                                    <motion.div
                                        layoutId="activeIndicator"
                                        className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* User info */}
                {!collapsed && (
                    <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                                <CircleUserRound className="w-6 h-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                    {user?.name || 'User'}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize truncate">
                                    {user?.role || userType}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </motion.aside>
    );
};

export default Sidebar;
