import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, CreditCard, Trash2, Shield, Smartphone, Globe, ArrowUp, ArrowDown } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Modal from '../components/Modal';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { mockApi } from '../services/mockData';

const Wallet = () => {
    const { success, error, info } = useToast();
    const { user, updateUserBalance } = useAuth();
    const [showAddCard, setShowAddCard] = useState(false);
    const [showTopUp, setShowTopUp] = useState(false);
    const [showWithdraw, setShowWithdraw] = useState(false);
    const [activeCard, setActiveCard] = useState(0);
    const [amount, setAmount] = useState('');

    // Mock data for payment methods
    const [cards, setCards] = useState([
        {
            id: 1,
            type: 'visa',
            number: '4532 •••• •••• 8896',
            holder: user?.name || 'John Doe',
            expiry: '12/26',
            color: 'from-gray-900 to-gray-800',
            balance: 5430.50
        },
        {
            id: 2,
            type: 'mastercard',
            number: '5399 •••• •••• 4421',
            holder: user?.name || 'John Doe',
            expiry: '09/25',
            color: 'from-indigo-600 to-purple-600',
            balance: 1240.00
        }
    ]);

    const [newCard, setNewCard] = useState({
        number: '',
        holder: '',
        expiry: '',
        cvc: ''
    });

    const handleAddCard = (e) => {
        e.preventDefault();
        const card = {
            id: Date.now(),
            type: 'visa',
            number: newCard.number || '4242 •••• •••• 4242',
            holder: newCard.holder || user?.name || 'New User',
            expiry: newCard.expiry || '12/28',
            color: 'from-blue-600 to-indigo-600',
            balance: 0.00
        };
        setCards([...cards, card]);
        setShowAddCard(false);
        setNewCard({ number: '', holder: '', expiry: '', cvc: '' });
        success('New card added successfully!');
    };

    const handleTopUp = async (e) => {
        e.preventDefault();
        if (!amount || parseFloat(amount) <= 0) return error('Invalid amount');

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            // Update balance
            const newBalance = (user?.balance || 0) + parseFloat(amount);
            updateUserBalance(newBalance);

            // Create transaction
            await mockApi.createTransaction(user.id, {
                type: 'income',
                merchant: 'Wallet Top Up',
                amount: parseFloat(amount),
                category: 'Deposit',
                note: 'Top up via Card'
            });

            success(`Successfully topped up $${amount}`);
            setShowTopUp(false);
            setAmount('');
        } catch (err) {
            error('Top up failed');
        }
    };

    const handleWithdraw = async (e) => {
        e.preventDefault();
        if (!amount || parseFloat(amount) <= 0) return error('Invalid amount');
        if (parseFloat(amount) > (user?.balance || 0)) return error('Insufficient funds');

        try {
            // Simulate API
            await new Promise(resolve => setTimeout(resolve, 1000));

            const newBalance = (user?.balance || 0) - parseFloat(amount);
            updateUserBalance(newBalance);

            await mockApi.createTransaction(user.id, {
                type: 'expense',
                merchant: 'Bank Withdrawal',
                amount: -parseFloat(amount),
                category: 'Withdrawal',
                note: 'Withdrawal to Bank'
            });

            success(`Successfully withdrew $${amount}`);
            setShowWithdraw(false);
            setAmount('');
        } catch (err) {
            error('Withdrawal failed');
        }
    };

    const limits = [
        { label: 'Daily Transfer Limit', used: 1250, total: 5000, color: 'bg-indigo-600' },
        { label: 'Online Purchase Limit', used: 450, total: 2000, color: 'bg-emerald-500' },
        { label: 'ATM Withdrawal Limit', used: 0, total: 1000, color: 'bg-amber-500' },
    ];

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Wallet</h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your cards and payment limits</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" icon={ArrowDown} onClick={() => setShowWithdraw(true)}>
                        Withdraw
                    </Button>
                    <Button variant="secondary" icon={ArrowUp} onClick={() => setShowTopUp(true)}>
                        Top Up
                    </Button>
                    <Button icon={Plus} onClick={() => setShowAddCard(true)}>
                        Add Card
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Cards Carousel */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="relative h-[240px] w-full max-w-md mx-auto lg:mx-0 perspective-1000">
                        <AnimatePresence mode='wait'>
                            {cards.map((card, index) => {
                                const isActive = index === activeCard;
                                if (!isActive) return null;

                                return (
                                    <motion.div
                                        key={card.id}
                                        initial={{ opacity: 0, scale: 0.9, x: 20 }}
                                        animate={{ opacity: 1, scale: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.9, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                        className={`
                        absolute inset-0 rounded-2xl p-6 text-white shadow-xl
                        bg-gradient-to-br ${card.color}
                        flex flex-col justify-between
                      `}
                                    >
                                        <div className="flex justify-between items-start">
                                            <div className="w-12 h-8 bg-white/20 rounded-md backdrop-blur-sm" />
                                            <span className="text-lg font-bold tracking-wider italic uppercase opacity-80">{card.type}</span>
                                        </div>

                                        <div className="space-y-4">
                                            <p className="text-2xl font-mono tracking-widest drop-shadow-md">
                                                {card.number}
                                            </p>
                                            <div className="flex justify-between items-end">
                                                <div>
                                                    <p className="text-xs opacity-70 uppercase tracking-wider">Card Holder</p>
                                                    <p className="font-medium tracking-wide">{card.holder}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs opacity-70 uppercase tracking-wider">Expires</p>
                                                    <p className="font-medium tracking-wide">{card.expiry}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>

                        {/* Carousel Controls */}
                        <div className="absolute -bottom-10 left-0 right-0 flex justify-center gap-2">
                            {cards.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveCard(idx)}
                                    className={`w-2 h-2 rounded-full transition-all ${idx === activeCard ? 'w-6 bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Card Details & Actions */}
                    <Card className="p-6 mt-12">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Card Settings</h3>
                                <p className="text-sm text-gray-500">Manage settings for {cards[activeCard]?.number}</p>
                            </div>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                ${cards[activeCard]?.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <Button variant="secondary" className="flex flex-col gap-2 h-auto py-4" onClick={() => info('Card frozen')}>
                                <Shield className="w-6 h-6 text-indigo-500" />
                                <span className="text-xs">Freeze Card</span>
                            </Button>
                            <Button variant="secondary" className="flex flex-col gap-2 h-auto py-4" onClick={() => info('International usage enabled')}>
                                <Globe className="w-6 h-6 text-emerald-500" />
                                <span className="text-xs">International</span>
                            </Button>
                            <Button variant="secondary" className="flex flex-col gap-2 h-auto py-4" onClick={() => info('Contactless payments enabled')}>
                                <Smartphone className="w-6 h-6 text-amber-500" />
                                <span className="text-xs">Contactless</span>
                            </Button>
                            <Button variant="secondary" className="flex flex-col gap-2 h-auto py-4 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20" onClick={() => info('Remove card feature coming soon')}>
                                <Trash2 className="w-6 h-6 text-red-500" />
                                <span className="text-xs">Remove</span>
                            </Button>
                        </div>
                    </Card>
                </div>

                {/* Right Column: Limits and Stats */}
                <div className="space-y-6">
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spending Limits</h3>
                        <div className="space-y-6">
                            {limits.map((limit, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-gray-600 dark:text-gray-400">{limit.label}</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">
                                            ${limit.used} / ${limit.total}
                                        </span>
                                    </div>
                                    <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(limit.used / limit.total) * 100}%` }}
                                            className={`h-full rounded-full ${limit.color}`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card className="p-6 bg-gradient-to-br from-indigo-900 to-purple-900 text-white border-0">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-white/10 rounded-lg">
                                <Shield className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Payment Protection</h3>
                                <p className="text-sm text-indigo-200 mt-1">
                                    Your payments are secured with end-to-end encryption and fraud protection.
                                </p>
                                <Button size="sm" variant="ghost" className="mt-4 text-white hover:bg-white/10 p-0 px-3">
                                    Learn more
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>

            {/* Add Card Modal */}
            <Modal isOpen={showAddCard} onClose={() => setShowAddCard(false)} title="Add New Card">
                <form onSubmit={handleAddCard} className="space-y-4">
                    <Input
                        label="Card Number"
                        placeholder="0000 0000 0000 0000"
                        icon={CreditCard}
                        value={newCard.number}
                        onChange={(e) => setNewCard({ ...newCard, number: e.target.value })}
                        maxLength={19}
                    />
                    <Input
                        label="Card Holder Name"
                        placeholder="e.g. John Doe"
                        value={newCard.holder}
                        onChange={(e) => setNewCard({ ...newCard, holder: e.target.value })}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Expiry Date"
                            placeholder="MM/YY"
                            value={newCard.expiry}
                            onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })}
                            maxLength={5}
                        />
                        <Input
                            label="CVC"
                            placeholder="123"
                            type="password"
                            value={newCard.cvc}
                            onChange={(e) => setNewCard({ ...newCard, cvc: e.target.value })}
                            maxLength={3}
                        />
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <Button variant="secondary" onClick={() => setShowAddCard(false)}>Cancel</Button>
                        <Button type="submit">Add Card</Button>
                    </div>
                </form>
            </Modal>

            {/* Top Up Modal */}
            <Modal isOpen={showTopUp} onClose={() => setShowTopUp(false)} title="Top Up Balance">
                <form onSubmit={handleTopUp} className="space-y-4">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Add funds to your wallet from your linked bank account.</p>
                    <Input
                        label="Amount"
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        icon={ArrowUp}
                    />
                    <div className="pt-4 flex justify-end gap-3">
                        <Button variant="secondary" onClick={() => setShowTopUp(false)}>Cancel</Button>
                        <Button type="submit" variant="primary">Top Up</Button>
                    </div>
                </form>
            </Modal>

            {/* Withdraw Modal */}
            <Modal isOpen={showWithdraw} onClose={() => setShowWithdraw(false)} title="Withdraw Funds">
                <form onSubmit={handleWithdraw} className="space-y-4">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Withdraw funds from your wallet to your linked bank account.</p>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Available Balance: ${user?.balance?.toFixed(2)}</p>
                    <Input
                        label="Amount"
                        type="number"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        icon={ArrowDown}
                    />
                    <div className="pt-4 flex justify-end gap-3">
                        <Button variant="secondary" onClick={() => setShowWithdraw(false)}>Cancel</Button>
                        <Button type="submit" variant="primary">Withdraw</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Wallet;
