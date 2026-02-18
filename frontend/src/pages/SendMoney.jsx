import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight, CheckCircle, Smartphone, User, History } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { mockApi } from '../services/mockData';

const SendMoney = () => {
    const { success, error } = useToast();
    const { user, updateUserBalance } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [recipient, setRecipient] = useState('');
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [loading, setLoading] = useState(false);

    // Mock contacts can stay, or we could fetch registered users from mockApi if we wanted to be fancy.
    // For now, let's keep the mock contacts for UI purpose.
    const contacts = [
        { id: 1, name: 'Alice Smith', email: 'alice@example.com', avatar: 'bg-indigo-500' },
        { id: 2, name: 'Bob Johnson', email: 'bob@work.com', avatar: 'bg-emerald-500' },
        { id: 3, name: 'Charlie Brown', email: 'charlie@school.edu', avatar: 'bg-amber-500' },
    ];

    const handleNext = () => {
        if (step === 1 && !recipient) {
            error('Please select or enter a recipient');
            return;
        }
        if (step === 2) {
            if (!amount || parseFloat(amount) <= 0) {
                error('Please enter a valid amount');
                return;
            }
            if (user && parseFloat(amount) > user.balance) {
                error('Insufficient funds');
                return;
            }
        }
        setStep(step + 1);
    };

    const handleSend = async () => {
        setLoading(true);
        try {
            const result = await mockApi.createTransaction(user.id, {
                type: 'expense',
                merchant: recipient, // In a real app this would be another user ID
                amount: -parseFloat(amount),
                category: 'Transfer',
                note: note
            });

            updateUserBalance(result.newBalance);
            success('Money sent successfully!');
            setStep(4);
        } catch (err) {
            error(err.message || 'Transaction failed');
        } finally {
            setLoading(false);
        }
    };

    const reset = () => {
        setStep(1);
        setRecipient('');
        setAmount('');
        setNote('');
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Send Money</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Transfer funds securely to anyone</p>
            </div>

            {/* Steps Indicator */}
            <div className="flex items-center justify-center gap-4 mb-8">
                {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center">
                        <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s
                                ? 'bg-indigo-600 text-white'
                                : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                                }`}
                        >
                            {step > s ? <CheckCircle className="w-5 h-5" /> : s}
                        </div>
                        {s < 3 && (
                            <div
                                className={`w-12 h-1 mx-2 rounded-full transition-colors ${step > s ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'
                                    }`}
                            />
                        )}
                    </div>
                ))}
            </div>

            <AnimatePresence mode='wait'>
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="space-y-6"
                    >
                        <Card className="p-6">
                            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Select Recipient</h2>
                            <Input
                                icon={Search}
                                placeholder="Email, phone, or name"
                                value={recipient}
                                onChange={(e) => setRecipient(e.target.value)}
                                autoFocus
                            />

                            <div className="mt-6">
                                <p className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wider">Recent Contacts</p>
                                <div className="space-y-2">
                                    {contacts.map((contact) => (
                                        <button
                                            key={contact.id}
                                            onClick={() => setRecipient(contact.email)}
                                            className="w-full flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors text-left group"
                                        >
                                            <div className={`w-10 h-10 rounded-full ${contact.avatar} flex items-center justify-center text-white font-bold`}>
                                                {contact.name.charAt(0)}
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-medium text-gray-900 dark:text-white">{contact.name}</p>
                                                <p className="text-sm text-gray-500 group-hover:text-indigo-500 transition-colors">{contact.email}</p>
                                            </div>
                                            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-500" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </Card>
                        <div className="flex justify-end">
                            <Button onClick={handleNext} disabled={!recipient}>
                                Continue
                            </Button>
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="space-y-6"
                    >
                        <Card className="p-6">
                            <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Amount</h2>

                            <div className="relative mb-6">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-3xl font-bold text-gray-400">$</span>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 text-4xl font-bold bg-transparent border-b-2 border-gray-200 dark:border-gray-700 focus:border-indigo-500 outline-none transition-colors text-gray-900 dark:text-white placeholder-gray-300"
                                    placeholder="0.00"
                                    autoFocus
                                />
                            </div>

                            <div className="text-right text-sm text-gray-500 mb-4">
                                Available Balance: <span className="font-semibold text-gray-900 dark:text-white">${user?.balance?.toLocaleString()}</span>
                            </div>

                            <div className="grid grid-cols-3 gap-3 mb-6">
                                {[10, 50, 100].map((val) => (
                                    <button
                                        key={val}
                                        onClick={() => setAmount(val.toString())}
                                        className="py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-sm font-medium transition-all"
                                    >
                                        ${val}
                                    </button>
                                ))}
                            </div>

                            <Input
                                label="Note (Optional)"
                                placeholder="What's this for?"
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                            />
                        </Card>

                        <div className="flex justify-between">
                            <Button variant="secondary" onClick={() => setStep(1)}>
                                Back
                            </Button>
                            <Button onClick={handleNext} disabled={!amount}>
                                Review
                            </Button>
                        </div>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="space-y-6"
                    >
                        <Card className="p-8 text-center space-y-6">
                            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <User className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 uppercase tracking-wider">Sending to</p>
                                <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">{recipient}</p>
                            </div>

                            <div className="py-6 border-y border-gray-100 dark:border-gray-800">
                                <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Total Amount</p>
                                <p className="text-5xl font-bold text-indigo-600 dark:text-indigo-400">
                                    ${parseFloat(amount).toFixed(2)}
                                </p>
                            </div>

                            {note && (
                                <div className="text-sm text-gray-600 dark:text-gray-400 italic">
                                    "{note}"
                                </div>
                            )}
                        </Card>

                        <div className="flex justify-between">
                            <Button variant="secondary" onClick={() => setStep(2)} disabled={loading}>
                                Edit
                            </Button>
                            <Button
                                variant="primary"
                                size="lg"
                                onClick={handleSend}
                                loading={loading}
                                className="px-8 shadow-xl shadow-indigo-500/20"
                            >
                                Confirm & Send
                            </Button>
                        </div>
                    </motion.div>
                )}

                {step === 4 && (
                    <motion.div
                        key="step4"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-12"
                    >
                        <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                            <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Transfer Successful!</h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-8">
                            You sent ${parseFloat(amount).toFixed(2)} to {recipient}
                        </p>

                        <div className="flex justify-center gap-4">
                            <Button variant="secondary" onClick={() => navigate('/dashboard')}>
                                Go to Dashboard
                            </Button>
                            <Button onClick={reset}>
                                Send Another
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SendMoney;
