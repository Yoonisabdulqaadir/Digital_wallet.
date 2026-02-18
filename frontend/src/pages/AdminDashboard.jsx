import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, DollarSign, TrendingUp, AlertCircle, Search, Filter, Ban, CheckCircle } from 'lucide-react';
import { StatsCard } from '../components/Card';
import Card from '../components/Card';
import Button from '../components/Button';
import { SearchInput } from '../components/Input';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useToast } from '../context/ToastContext';

const AdminDashboard = () => {
    const { success, info } = useToast();
    const [selectedTab, setSelectedTab] = useState('users');

    const stats = [
        { title: 'Total Volume', value: '$1.2M', trend: { value: '+18.2%', positive: true }, icon: DollarSign, iconColor: 'green' },
        { title: 'Active Users', value: '12,543', trend: { value: '+12.5%', positive: true }, icon: Users, iconColor: 'indigo' },
        { title: 'Transaction Fees', value: '$45,231', trend: { value: '+8.1%', positive: true }, icon: TrendingUp, iconColor: 'blue' },
        { title: 'Pending Payouts', value: '$23,450', trend: { value: '-5.2%', positive: false }, icon: AlertCircle, iconColor: 'yellow' },
    ];

    const volumeData = [
        { month: 'Jan', volume: 400000 },
        { month: 'Feb', volume: 500000 },
        { month: 'Mar', volume: 450000 },
        { month: 'Apr', volume: 600000 },
        { month: 'May', volume: 750000 },
        { month: 'Jun', volume: 900000 },
    ];

    const feeData = [
        { name: 'Transaction Fees', value: 60, color: '#6366F1' },
        { name: 'Withdrawal Fees', value: 25, color: '#10B981' },
        { name: 'Other Fees', value: 15, color: '#F59E0B' },
    ];

    const users = [
        { id: 1, name: 'John Doe', email: 'john@example.com', type: 'Customer', balance: '$1,234.56', status: 'active', joined: '2024-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', type: 'Merchant', balance: '$45,231.89', status: 'active', joined: '2024-01-10' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', type: 'Customer', balance: '$567.89', status: 'suspended', joined: '2024-01-05' },
        { id: 4, name: 'Alice Brown', email: 'alice@example.com', type: 'Merchant', balance: '$12,345.67', status: 'active', joined: '2024-01-01' },
    ];

    const suspiciousActivities = [
        { id: 1, user: 'John Doe', activity: 'Multiple failed login attempts', severity: 'high', time: '5m ago' },
        { id: 2, user: 'Jane Smith', activity: 'Large transfer >$10,000', severity: 'medium', time: '15m ago' },
        { id: 3, user: 'Bob Johnson', activity: 'New device login from unusual location', severity: 'high', time: '1h ago' },
    ];

    const statusColors = {
        active: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100',
        suspended: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100',
        pending: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-100',
    };

    const severityColors = {
        high: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100',
        medium: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-100',
        low: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100',
    };

    const handleAction = (action, item) => {
        info(`${action} action on ${item} initiated`);
    };

    return (
        <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <StatsCard {...stat} />
                    </motion.div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Volume Chart */}
                <Card className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Transaction Volume</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={volumeData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                            <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                            <YAxis stroke="#6B7280" fontSize={12} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'var(--surface)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px'
                                }}
                                formatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                            />
                            <Line type="monotone" dataKey="volume" stroke="#6366F1" strokeWidth={2} dot={{ fill: '#6366F1', r: 4 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>

                {/* Fee Distribution */}
                <Card className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Fee Distribution</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie
                                data={feeData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {feeData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-4 space-y-2">
                        {feeData.map((fee) => (
                            <div key={fee.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: fee.color }} />
                                    <span className="text-sm text-gray-600 dark:text-gray-400">{fee.name}</span>
                                </div>
                                <span className="text-sm font-semibold text-gray-900 dark:text-white">{fee.value}%</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700">
                <button
                    onClick={() => setSelectedTab('users')}
                    className={`px-4 py-2 font-medium transition-colors ${selectedTab === 'users'
                        ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                        }`}
                >
                    Users
                </button>
                <button
                    onClick={() => setSelectedTab('suspicious')}
                    className={`px-4 py-2 font-medium transition-colors ${selectedTab === 'suspicious'
                        ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                        }`}
                >
                    Suspicious Activity
                </button>
            </div>

            {/* Users Table */}
            {selectedTab === 'users' && (
                <Card className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">User Management</h2>
                        <div className="flex gap-3">
                            <SearchInput placeholder="Search users..." />
                            <Button variant="ghost" icon={Filter}>Filter</Button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200 dark:border-gray-700">
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">User</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Type</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Balance</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Joined</th>
                                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                        <td className="py-3 px-4">
                                            <div>
                                                <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{user.type}</td>
                                        <td className="py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">{user.balance}</td>
                                        <td className="py-3 px-4">
                                            <span className={`px-2 py-1 text-xs rounded-full ${statusColors[user.status]}`}>
                                                {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{user.joined}</td>
                                        <td className="py-3 px-4 text-right">
                                            <div className="flex gap-2 justify-end">
                                                <Button variant="ghost" size="sm" onClick={() => handleAction('View', user.name)}>View</Button>
                                                {user.status === 'active' ? (
                                                    <Button variant="danger" size="sm" icon={Ban} onClick={() => handleAction('Suspend', user.name)}>Suspend</Button>
                                                ) : (
                                                    <Button variant="success" size="sm" icon={CheckCircle} onClick={() => handleAction('Activate', user.name)}>Activate</Button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {/* Suspicious Activity */}
            {selectedTab === 'suspicious' && (
                <Card className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Suspicious Activity</h2>
                    <div className="space-y-4">
                        {suspiciousActivities.map((activity) => (
                            <motion.div
                                key={activity.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                            >
                                <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400">
                                    <AlertCircle className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <p className="font-medium text-gray-900 dark:text-white">{activity.user}</p>
                                        <span className={`px-2 py-0.5 text-xs rounded-full ${severityColors[activity.severity]}`}>
                                            {activity.severity.toUpperCase()}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{activity.activity}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{activity.time}</p>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="sm" onClick={() => handleAction('Investigate', activity.user)}>Investigate</Button>
                                    <Button variant="danger" size="sm" onClick={() => handleAction('Block', activity.user)}>Block</Button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Card>
            )}
        </div>
    );
};

export default AdminDashboard;
