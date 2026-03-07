import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Filter, Download, ArrowUpRight, ArrowDownLeft, Coffee, Briefcase, ShoppingBag, Home, Car, Dot } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { SearchInput } from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { mockApi } from '../services/mockData';

const Transactions = () => {
    const { user } = useAuth();
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [dateRange, setDateRange] = useState('7days');
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All Categories');

    useEffect(() => {
        const fetchTransactions = async () => {
            if (user?.id) {
                try {
                    const data = await mockApi.getTransactions(user.id);
                    setTransactions(data);
                } catch (error) {
                    console.error('Failed to fetch transactions', error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchTransactions();
    }, [user]);

    const filters = [
        { id: 'all', label: 'All Transactions' },
        { id: 'income', label: 'Income' },
        { id: 'expense', label: 'Expense' },
        { id: 'pending', label: 'Pending' },
    ];

    const categories = [
        'All Categories',
        'Food & Dining',
        'Shopping',
        'Transportation',
        'Work',
        'Entertainment',
        'Groceries',
        'Refund',
        'Salary',
    ];

    const getIcon = (category) => {
        switch (category) {
            case 'Food & Dining': return Coffee;
            case 'Shopping': return ShoppingBag;
            case 'Transportation': return Car;
            case 'Entertainment': return Home;
            case 'Work': return Briefcase;
            default: return ArrowDownLeft;
        }
    };

    const filteredTransactions = transactions.filter(t => {
        // Filter by Type
        if (selectedFilter === 'income' && t.type !== 'income') return false;
        if (selectedFilter === 'expense' && t.type !== 'expense') return false;
        if (selectedFilter === 'pending' && t.status !== 'pending') return false;

        // Filter by Search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            const merchant = t.merchant?.toLowerCase() || '';
            const category = t.category?.toLowerCase() || '';
            if (!merchant.includes(query) && !category.includes(query)) return false;
        }

        // Filter by Category
        if (categoryFilter !== 'All Categories' && t.category !== categoryFilter) return false;

        return true;
    });

    const totalIncome = filteredTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = Math.abs(filteredTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0));
    const netBalance = totalIncome - totalExpense;

    const groupedTransactions = filteredTransactions.reduce((groups, transaction) => {
        const date = new Date(transaction.date).toDateString(); // Group by date string
        if (!groups[date]) {
            groups[date] = [];
        }
        groups[date].push(transaction);
        return groups;
    }, {});

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) return 'Today';
        if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';

        return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Transactions</h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">View and manage all your transactions</p>
                </div>
                <Button icon={Download} variant="secondary">
                    Export
                </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Income</p>
                            <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">
                                +${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                        <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                            <ArrowDownLeft className="w-6 h-6 text-green-600 dark:text-green-400" />
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Expenses</p>
                            <p className="text-2xl font-bold text-red-600 dark:text-red-400 mt-2">
                                -${totalExpense.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                        <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
                            <ArrowUpRight className="w-6 h-6 text-red-600 dark:text-red-400" />
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Net Balance</p>
                            <p className={`text-2xl font-bold mt-2 ${netBalance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                {netBalance >= 0 ? '+' : '-'}${Math.abs(netBalance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                        <div className={`p-3 rounded-lg ${netBalance >= 0 ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'}`}>
                            <ArrowDownLeft className={`w-6 h-6 ${netBalance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`} />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Filters */}
            <Card className="p-6">
                <div className="flex flex-col lg:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1">
                        <SearchInput
                            placeholder="Search transactions..."
                            value={searchQuery}
                            onSearch={setSearchQuery} // Assuming SearchInput handles generic onChange or debounced
                            onChange={(e) => setSearchQuery(e.target.value)} // Fallback if SearchInput expects onChange
                        />
                    </div>

                    {/* Category Filter */}
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800"
                    >
                        {categories.map(category => (
                            <option key={category}>{category}</option>
                        ))}
                    </select>

                    {/* Date Range */}
                    <select
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value)}
                        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800"
                    >
                        <option value="7days">Last 7 days</option>
                        <option value="30days">Last 30 days</option>
                        <option value="90days">Last 90 days</option>
                        <option value="year">This year</option>
                        <option value="all">All time</option>
                    </select>

                    <Button variant="secondary" icon={Filter}>
                        More Filters
                    </Button>
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2 mt-4 overflow-x-auto">
                    {filters.map(filter => (
                        <button
                            key={filter.id}
                            onClick={() => setSelectedFilter(filter.id)}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${selectedFilter === filter.id
                                ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                                }`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>
            </Card>

            {/* Transactions List */}
            <Card className="p-6">
                <div className="space-y-6">
                    {Object.entries(groupedTransactions).map(([date, dayTransactions]) => (
                        <div key={date}>
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 sticky top-0 bg-white dark:bg-gray-800 py-2">
                                {formatDate(date)}
                            </h3>
                            <div className="space-y-2">
                                {dayTransactions.map((transaction) => {
                                    const Icon = getIcon(transaction.category);
                                    return (
                                        <motion.div
                                            key={transaction.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
                                        >
                                            <div className={`p-3 rounded-lg ${transaction.type === 'income'
                                                ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
                                                : 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400'
                                                }`}>
                                                <Icon className="w-5 h-5" />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <p className="font-medium text-gray-900 dark:text-white truncate">
                                                        {transaction.merchant}
                                                    </p>
                                                    {transaction.status === 'pending' && (
                                                        <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-100">
                                                            Pending
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.category}</p>
                                                    <Dot className="w-4 h-4 text-gray-400" />
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">{transaction.time || new Date(transaction.date).toLocaleDateString()}</p>
                                                </div>
                                            </div>

                                            <div className="text-right">
                                                <p className={`font-semibold ${transaction.type === 'income'
                                                    ? 'text-green-600 dark:text-green-400'
                                                    : 'text-red-600 dark:text-red-400'
                                                    }`}>
                                                    {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                                                </p>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                    {Object.keys(groupedTransactions).length === 0 && (
                        <div className="text-center py-10">
                            <p className="text-gray-500">No transactions found.</p>
                        </div>
                    )}
                </div>

                {/* Load More */}
                <div className="flex justify-center mt-6">
                    <Button variant="ghost">Load More Transactions</Button>
                </div>
            </Card>
        </div>
    );
};

export default Transactions;
