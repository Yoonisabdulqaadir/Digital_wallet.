import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import { useToast } from '../context/ToastContext';

const ForgotPassword = () => {
    const { success } = useToast();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API
        setTimeout(() => {
            setLoading(false);
            setSent(true);
            success('Password reset link sent!');
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Mail className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Forgot Password?</h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        No worries! Enter your email and we'll send you reset instructions.
                    </p>
                </div>

                {!sent ? (
                    <form onSubmit={handleSubmit} className="ux-section">
                        <Input
                            label="Email Address"
                            type="email"
                            icon={Mail}
                            placeholder="john@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <Button type="submit" size="lg" className="w-full ux-primary-cta" emphasis loading={loading}>
                            Send Reset Link
                        </Button>
                    </form>
                ) : (
                    <div className="text-center ux-section">
                        <div className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 p-4 rounded-lg">
                            Check your inbox! We've sent a password reset link to <strong>{email}</strong>.
                        </div>
                        <Button variant="secondary" onClick={() => setSent(false)} className="w-full">
                            Resend Email
                        </Button>
                    </div>
                )}

                <div className="mt-8 ux-secondary-links">
                    <Link to="/login" className="inline-flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Login
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;
