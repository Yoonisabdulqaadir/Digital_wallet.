import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    Eye,
    EyeOff,
    ArrowUp,
    ArrowDown,
    Plus,
    Minus,
    ShoppingCart,
    TrendingUp,
    TrendingDown,
    Coffee,
    Briefcase,
    ShoppingBag,
    Home,
    Car
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { mockApi } from '../services/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const CustomerDashboard = () => {
    const { user } = useAuth();
    const { success, info } = useToast();
    const navigate = useNavigate();

    const [showBalance, setShowBalance] = useState(true);
    const [transactions, setTransactions] = useState([]);
    const [balance, setBalance] = useState(0);
    const [change24h, setChange24h] = useState({ value: '+2.5%', positive: true });

    useEffect(() => {
        if (user) {
            setBalance(user.balance);
            // Fetch transactions
            const fetchTransactions = async () => {
                try {
                    const data = await mockApi.getTransactions(user.id);
                    setTransactions(data.slice(0, 5)); // Get recent 5
                } catch (error) {
                    console.error("Failed to fetch transactions", error);
                }
            };
            fetchTransactions();
        }
    }, [user]);

    const quickActions = [
        { icon: ArrowUp, label: 'Send', color: 'indigo', action: () => navigate('/send') },
        { icon: ArrowDown, label: 'Request', color: 'green', action: () => info('Request Money feature coming soon!') },
        { icon: Plus, label: 'Deposit', color: 'blue', action: () => navigate('/wallet') },
        { icon: Minus, label: 'Withdraw', color: 'red', action: () => navigate('/wallet') },
        { icon: ShoppingCart, label: 'Pay', color: 'purple', action: () => info('Bill Payment feature coming soon!') },
    ];

    const spendingData = [
        { date: 'Mon', amount: 120 },
        { date: 'Tue', amount: 150 },
        { date: 'Wed', amount: 90 },
        { date: 'Thu', amount: 180 },
        { date: 'Fri', amount: 140 },
        { date: 'Sat', amount: 200 },
        { date: 'Sun', amount: 110 },
    ];

    const categoryData = [
        { name: 'Food', value: 40, color: '#6366F1' },
        { name: 'Transport', value: 25, color: '#10B981' },
        { name: 'Shopping', value: 35, color: '#F59E0B' },
    ];

    const getIcon = (category) => {
        switch (category) {
            case 'Food & Dining': return Coffee;
            case 'Shopping': return ShoppingBag;
            case 'Transportation': return Car;
            case 'Entertainment': return Home;
            case 'Work': return Briefcase;
            default: return ArrowDown;
        }
    };

    return (
        <div className="space-y-6">
            {/* Balance Card */}
            <Card className="p-8 bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0" hover={false}>
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <p className="text-indigo-100 font-medium">Total Balance</p>
                            <button
                                onClick={() => setShowBalance(!showBalance)}
                                className="p-1 hover:bg-white/10 rounded transition-colors"
                            >
                                {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                        <motion.p
                            key={showBalance ? 'shown' : 'hidden'}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl font-bold mb-4"
                        >
                            {showBalance ? `$${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
                        </motion.p>
                        <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-sm font-medium">{change24h.value} in last 24h</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-indigo-100 text-sm mb-1">Account Tier</p>
                        <p className="text-xl font-semibold">Premium</p>
                        <div className="mt-4 w-32 h-2 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full w-3/4 bg-white rounded-full" />
                        </div>
                        <p className="text-xs text-indigo-100 mt-1">75% to Elite</p>
                    </div>
                </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
                <div className="grid grid-cols-5 gap-4">
                    {quickActions.map((action) => {
                        const Icon = action.icon;
                        const colors = {
                            indigo: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-200 dark:hover:bg-indigo-800',
                            green: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800',
                            blue: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800',
                            red: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-800',
                            purple: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-800',
                        };

                        return (
                            <motion.button
                                key={action.label}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={action.action}
                                className={`flex flex-col items-center gap-3 p-6 rounded-xl transition-all ${colors[action.color]}`}
                            >
                                <Icon className="w-6 h-6" />
                                <span className="font-medium text-sm">{action.label}</span>
                            </motion.button>
                        );
                    })}
                </div>
            </Card>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Spending Pattern */}
                <Card className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spending Pattern</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={spendingData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                            <XAxis dataKey="date" stroke="#6B7280" fontSize={12} />
                            <YAxis stroke="#6B7280" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'var(--surface)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px'
                                }}
                            />
                            <Bar dataKey="amount" fill="#6366F1" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                    <div className="mt-4 flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Daily Average</span>
                        <span className="font-semibold text-gray-900 dark:text-white">$120</span>
                    </div>
                </Card>

                {/* Category Breakdown */}
                <Card className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Category Breakdown</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie
                                data={categoryData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {categoryData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-4 space-y-2">
                        {categoryData.map((category) => (
                            <div key={category.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                                    <span className="text-sm text-gray-600 dark:text-gray-400">{category.name}</span>
                                </div>
                                <span className="text-sm font-semibold text-gray-900 dark:text-white">{category.value}%</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Recent Transactions */}
            <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Transactions</h2>
                    <Button variant="ghost" size="sm" onClick={() => navigate('/transactions')}>View All</Button>
                </div>
                <div className="space-y-3">
                    {transactions.length > 0 ? (
                        transactions.map((transaction) => {
                            const Icon = getIcon(transaction.category);
                            return (
                                <motion.div
                                    key={transaction.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                                >
                                    <div className={`p-3 rounded-lg ${transaction.type === 'income'
                                        ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
                                        : 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
                                        }`}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <p className="font-medium text-gray-900 dark:text-white">{transaction.merchant}</p>
                                        </div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.time || new Date(transaction.date).toLocaleDateString()}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className={`font-semibold ${transaction.type === 'income'
                                            ? 'text-green-600 dark:text-green-400'
                                            : 'text-red-600 dark:text-red-400'
                                            }`}>
                                            {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                                        </p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.category}</p>
                                    </div>
                                </motion.div>
                            );
                        })
                    ) : (
                        <p className="text-center text-gray-500 py-4">No recent transactions</p>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default CustomerDashboard;
