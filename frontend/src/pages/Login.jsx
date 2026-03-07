import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const GOOGLE_SCRIPT_SRC = 'https://accounts.google.com/gsi/client';

let googleScriptPromise;
const loadGoogleScript = () => {
    if (window.google?.accounts?.id) {
        return Promise.resolve();
    }

    if (googleScriptPromise) {
        return googleScriptPromise;
    }

    googleScriptPromise = new Promise((resolve, reject) => {
        const existingScript = document.querySelector(`script[src="${GOOGLE_SCRIPT_SRC}"]`);
        if (existingScript) {
            existingScript.addEventListener('load', () => resolve(), { once: true });
            existingScript.addEventListener('error', () => reject(new Error('Failed to load Google Sign-In script')), { once: true });
            return;
        }

        const script = document.createElement('script');
        script.src = GOOGLE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Google Sign-In script'));
        document.head.appendChild(script);
    });

    return googleScriptPromise;
};

const decodeJwtPayload = (token) => {
    const parts = token.split('.');
    if (parts.length < 2) return null;

    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
    const json = atob(padded);
    const safeJson = decodeURIComponent(
        Array.from(json)
            .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, '0')}`)
            .join('')
    );

    return JSON.parse(safeJson);
};

const getRoleHome = (role) => {
    if (role === 'merchant') return '/merchant/dashboard';
    if (role === 'admin') return '/admin/dashboard';
    return '/dashboard';
};

const Login = () => {
    const navigate = useNavigate();
    const googleButtonRef = useRef(null);
    const { login, loginWithGoogle } = useAuth();
    const { success, error } = useToast();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        remember: false,
    });
    const [googleReady, setGoogleReady] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

    const handleGoogleCredential = useCallback(async (response) => {
        if (!response?.credential) {
            error('Google sign-in failed. Please try again.');
            return;
        }

        setGoogleLoading(true);
        setErrors({});

        try {
            const payload = decodeJwtPayload(response.credential);
            if (!payload?.email) {
                throw new Error('Unable to read your Google account details');
            }

            const user = await loginWithGoogle({
                email: payload.email,
                name: payload.name,
                picture: payload.picture,
            });

            success(`Welcome, ${user.name}!`);
            navigate(getRoleHome(user.role), { replace: true });
        } catch (err) {
            error(err.message || 'Google login failed');
            setErrors({ form: err.message || 'Google login failed' });
        } finally {
            setGoogleLoading(false);
        }
    }, [error, loginWithGoogle, navigate, success]);

    useEffect(() => {
        let active = true;

        const initGoogleSignIn = async () => {
            if (!googleClientId || !googleButtonRef.current) {
                setGoogleReady(false);
                return;
            }

            try {
                await loadGoogleScript();
                if (!active || !window.google?.accounts?.id || !googleButtonRef.current) return;

                window.google.accounts.id.initialize({
                    client_id: googleClientId,
                    callback: handleGoogleCredential,
                    auto_select: false,
                    cancel_on_tap_outside: true,
                });

                googleButtonRef.current.innerHTML = '';
                window.google.accounts.id.renderButton(googleButtonRef.current, {
                    type: 'standard',
                    theme: 'outline',
                    size: 'large',
                    text: 'continue_with',
                    shape: 'rectangular',
                    width: googleButtonRef.current.offsetWidth || 240,
                });
                setGoogleReady(true);
            } catch {
                if (active) {
                    setGoogleReady(false);
                }
            }
        };

        initGoogleSignIn();

        return () => {
            active = false;
        };
    }, [googleClientId, handleGoogleCredential]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});

        // Validation
        const newErrors = {};
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.password) newErrors.password = 'Password is required';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setLoading(false);
            return;
        }

        try {
            const user = await login(formData.email, formData.password);
            success(`Welcome back, ${user.name}!`);
            navigate(getRoleHome(user.role), { replace: true });
        } catch (err) {
            error(err.message || 'Login failed');
            setErrors({ form: err.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Brand Showcase */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-12 items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-white max-w-md"
                >
                    <h1 className="text-5xl font-bold mb-6">Welcome Back!</h1>
                    <p className="text-xl text-white/90 mb-8">
                        Manage your digital wallet with ease. Send, receive, and track your transactions securely.
                    </p>
                    <div className="space-y-4">
                        {['Instant Transfers', 'Secure Payments', 'Real-time Analytics'].map((feature, index) => (
                            <motion.div
                                key={feature}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                                className="flex items-center gap-3"
                            >
                                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                    <ArrowRight className="w-4 h-4" />
                                </div>
                                <span className="text-lg">{feature}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Animated Background Elements */}
                <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            {/* Right Side - Login Form */}
            <div className="flex-1 flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-900">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Sign In</h2>
                        <p className="text-gray-600 dark:text-gray-400">Enter your credentials to access your account</p>
                    </div>

                    <form onSubmit={handleSubmit} className="ux-section">
                        <Input
                            label="Email Address"
                            type="email"
                            icon={Mail}
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            error={errors.email}
                        />

                        <Input
                            label="Password"
                            type="password"
                            icon={Lock}
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            error={errors.password}
                        />

                        <div className="ux-actions-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.remember}
                                    onChange={(e) => setFormData({ ...formData, remember: e.target.checked })}
                                    className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                />
                                <span className="text-sm text-gray-700 dark:text-gray-300">Remember me</span>
                            </label>
                            <Link to="/forgot-password" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
                                Forgot password?
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            className="w-full ux-primary-cta"
                            emphasis
                            loading={loading}
                        >
                            Sign In
                        </Button>

                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300 dark:border-gray-700" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-gray-50 dark:bg-gray-900 text-gray-500">Or continue with</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="min-h-[40px]">
                                <div
                                    ref={googleButtonRef}
                                    className={`${googleReady ? '' : 'hidden'} ${googleLoading ? 'pointer-events-none opacity-60' : ''}`}
                                />
                                {!googleReady && (
                                    <Button
                                        variant="secondary"
                                        type="button"
                                        className="w-full"
                                        onClick={() => error('Google Sign-In is not configured. Add VITE_GOOGLE_CLIENT_ID in frontend/.env')}
                                    >
                                        Google
                                    </Button>
                                )}
                            </div>
                            <Button variant="secondary" type="button">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                                </svg>
                                GitHub
                            </Button>
                        </div>

                        <p className="ux-secondary-links">
                            Don't have an account?
                            <Link to="/signup" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
                                Sign up
                            </Link>
                        </p>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
