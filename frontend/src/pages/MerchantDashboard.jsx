import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Clock, Key, Copy, Check, Eye, EyeOff, RefreshCw } from 'lucide-react';
import { StatsCard } from '../components/Card';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Input from '../components/Input';
import { useToast } from '../context/ToastContext';

const MerchantDashboard = () => {
    const { success, info } = useToast();
    const [showApiModal, setShowApiModal] = useState(false);
    const [copiedKey, setCopiedKey] = useState(null);
    const [showKeys, setShowKeys] = useState({});

    const stats = [
        { title: 'Total Revenue', value: '$45,231.89', trend: { value: '+20.1%', positive: true }, icon: DollarSign, iconColor: 'green' },
        { title: 'Pending Settlements', value: '$2,350.40', trend: { value: '+4.5%', positive: true }, icon: Clock, iconColor: 'yellow' },
        { title: 'Transactions', value: '1,234', trend: { value: '+12%', positive: true }, icon: TrendingUp, iconColor: 'indigo' },
        { title: 'Active API Keys', value: '3', trend: null, icon: Key, iconColor: 'blue' },
    ];

    const apiKeys = [
        { id: 1, name: 'Production Key', key: 'pk_live_51H7xKj2eZvKYlo2C...', created: '2024-01-15', lastUsed: '2 hours ago' },
        { id: 2, name: 'Development Key', key: 'pk_test_51H7xKj2eZvKYlo2C...', created: '2024-01-10', lastUsed: '1 day ago' },
        { id: 3, name: 'Staging Key', key: 'pk_stag_51H7xKj2eZvKYlo2C...', created: '2024-01-05', lastUsed: '3 days ago' },
    ];

    const recentPayments = [
        { id: 1, customer: 'John Doe', amount: 299.99, status: 'completed', time: '5m ago' },
        { id: 2, customer: 'Jane Smith', amount: 149.50, status: 'pending', time: '15m ago' },
        { id: 3, customer: 'Bob Johnson', amount: 599.00, status: 'completed', time: '1h ago' },
        { id: 4, customer: 'Alice Brown', amount: 89.99, status: 'failed', time: '2h ago' },
    ];

    const copyToClipboard = (text, id) => {
        navigator.clipboard.writeText(text);
        setCopiedKey(id);
        success('API key copied to clipboard!');
        setTimeout(() => setCopiedKey(null), 2000);
    };

    const toggleKeyVisibility = (id) => {
        setShowKeys(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const statusColors = {
        completed: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100',
        pending: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-100',
        failed: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100',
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

            {/* API Keys Management */}
            <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">API Keys</h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Manage your API keys for payment integration</p>
                    </div>
                    <Button icon={Key} onClick={() => setShowApiModal(true)}>
                        Create New Key
                    </Button>
                </div>

                <div className="space-y-4">
                    {apiKeys.map((apiKey) => (
                        <motion.div
                            key={apiKey.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                        >
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="font-semibold text-gray-900 dark:text-white">{apiKey.name}</h3>
                                    <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-100">
                                        Active
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 font-mono text-sm text-gray-600 dark:text-gray-400">
                                    {showKeys[apiKey.id] ? apiKey.key : '****************************'}
                                    <button
                                        onClick={() => toggleKeyVisibility(apiKey.id)}
                                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
                                    >
                                        {showKeys[apiKey.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                <div className="flex gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                                    <span>Created: {apiKey.created}</span>
                                    <span>Last used: {apiKey.lastUsed}</span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    icon={copiedKey === apiKey.id ? Check : Copy}
                                    onClick={() => copyToClipboard(apiKey.key, apiKey.id)}
                                >
                                    {copiedKey === apiKey.id ? 'Copied!' : 'Copy'}
                                </Button>
                                <Button variant="ghost" size="sm" icon={RefreshCw} onClick={() => info('Regenerate key feature coming soon')}>
                                    Regenerate
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Card>

            {/* Recent Payments */}
            <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Payments</h2>
                    <Button variant="ghost" size="sm" onClick={() => info('View all payments coming soon')}>View All</Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Customer</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Amount</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Time</th>
                                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentPayments.map((payment) => (
                                <tr key={payment.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                    <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{payment.customer}</td>
                                    <td className="py-3 px-4 text-sm font-semibold text-gray-900 dark:text-white">${payment.amount}</td>
                                    <td className="py-3 px-4">
                                        <span className={`px-2 py-1 text-xs rounded-full ${statusColors[payment.status]}`}>
                                            {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">{payment.time}</td>
                                    <td className="py-3 px-4 text-right">
                                        <Button variant="ghost" size="sm" onClick={() => info('View details coming soon')}>View</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Create API Key Modal */}
            <Modal isOpen={showApiModal} onClose={() => setShowApiModal(false)} title="Create New API Key" size="md">
                <div className="space-y-4">
                    <Input label="Key Name" placeholder="e.g., Production Key" />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Environment
                        </label>
                        <select className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800">
                            <option>Production</option>
                            <option>Development</option>
                            <option>Staging</option>
                        </select>
                    </div>
                    <div className="flex gap-3 justify-end pt-4">
                        <Button variant="secondary" onClick={() => setShowApiModal(false)}>Cancel</Button>
                        <Button variant="primary" onClick={() => {
                            success('API key created successfully!');
                            setShowApiModal(false);
                        }}>
                            Create Key
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default MerchantDashboard;
