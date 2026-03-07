import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Globe, Smartphone, Zap, Check, Star, Sun, Moon, Github, Mail, MessageCircle } from 'lucide-react';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Landing = () => {
    const { user } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const stagger = {
        visible: { transition: { staggerChildren: 0.1 } }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 overflow-hidden">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                                <Shield className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300">
                                PayWallet
                            </span>
                        </div>
                        <div className="hidden md:flex items-center gap-8">
                            <a href="#features" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</a>
                            <a href="#pricing" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pricing</a>
                            <a href="#security" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Security</a>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
                                aria-label="Toggle theme"
                            >
                                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                            </button>
                            <Link to="/login" className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium hidden sm:block">
                                Log in
                            </Link>
                            <Link to="/signup">
                                <Button className="rounded-full">Get Started</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-[30%] -right-[10%] w-[70vw] h-[70vw] rounded-full bg-purple-200/30 dark:bg-purple-900/20 blur-3xl animate-pulse" />
                    <div className="absolute top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-indigo-200/30 dark:bg-indigo-900/20 blur-3xl animate-pulse delay-1000" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <motion.h1
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            transition={{ duration: 0.6 }}
                            className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6"
                        >
                            The Future of <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 leading-tight">
                                Digital Payments
                            </span>
                        </motion.h1>

                        <motion.p
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-xl text-gray-600 dark:text-gray-300 mb-10 leading-relaxed"
                        >
                            Send money, pay bills, and manage your finances with banking-grade security and modern simplicity. Join millions of users today.
                        </motion.p>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            <Link to="/signup">
                                <Button size="lg" className="w-full sm:w-auto rounded-full px-8 py-4 text-lg shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/40 transform hover:-translate-y-1 transition-all">
                                    Create Free Account <ArrowRight className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>
                            <Link to="/login">
                                <button className="w-full sm:w-auto px-8 py-4 rounded-full text-lg font-medium text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                    View Demo
                                </button>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Hero Image / Mockup */}
                    <motion.div
                        initial={{ opacity: 0, y: 100, rotateX: 20 }}
                        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="mt-20 relative mx-auto max-w-5xl perspective-1000"
                    >
                        <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-2 shadow-2xl backdrop-blur-xl bg-opacity-50 dark:bg-opacity-50">
                            <img
                                src="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
                                alt="App Dashboard"
                                className="rounded-xl w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity"
                            />
                        </div>

                        {/* Floating Elements */}
                        <motion.div
                            animate={{ y: [-10, 10, -10] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-10 -right-10 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full text-green-600">
                                    <Check className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-medium uppercase">Payment Received</p>
                                    <p className="text-lg font-bold text-gray-900 dark:text-white">+$1,250.00</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [10, -10, 10] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -bottom-10 -left-10 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                    <Globe className="w-5 h-5 text-indigo-600" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-900 dark:text-white">Global Transfers</p>
                                    <p className="text-xs text-gray-500">120+ Countries supported</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section id="features" className="py-20 bg-gray-50 dark:bg-gray-800/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-base font-semibold text-indigo-600 uppercase tracking-wide">Features</h2>
                        <p className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">Everything you need</p>
                        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
                            Powerful features to manage your digital assets and payments efficiently.
                        </p>
                    </div>

                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        {[
                            { icon: Zap, title: "Instant Transfers", desc: "Send money to anyone, anywhere in seconds." },
                            { icon: Shield, title: "Bank-Grade Security", desc: "Your data is protected by AES-256 encryption." },
                            { icon: Globe, title: "Global Payments", desc: "Support for 50+ currencies and 120+ countries." },
                            { icon: Smartphone, title: "Mobile Optimized", desc: "Access your wallet from any device, anywhere." },
                            { icon: Star, title: "Rewards Program", desc: "Earn cashback on every transaction you make." },
                            { icon: Check, title: "Real-time Analytics", desc: "Track your spending with detailed reports." }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                variants={fadeInUp}
                                whileHover={{ y: -5 }}
                                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all"
                            >
                                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center mb-6">
                                    <feature.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-base font-semibold text-indigo-600 uppercase tracking-wide">Pricing</h2>
                        <p className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">Transparent pricing for everyone</p>
                        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
                            Choose the plan that's right for your needs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Basic",
                                price: "$0",
                                desc: "Perfect for personal use",
                                features: ["Free transfers", "Virtual card", "Standard support", "Basic Analytics"]
                            },
                            {
                                name: "Pro",
                                price: "$9.99",
                                desc: "Best for power users",
                                features: ["Priority transfers", "Physical card", "Premium support", "Advanced Analytics", "No foreign fees"],
                                highlighted: true
                            },
                            {
                                name: "Enterprise",
                                price: "$29.99",
                                desc: "For business needs",
                                features: ["Unlimited everything", "Multiple cards", "Dedicated manager", "API Access", "Custom reports"]
                            }
                        ].map((plan, i) => (
                            <motion.div
                                key={i}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeInUp}
                                whileHover={{ scale: 1.02 }}
                                className={`p-8 rounded-2xl border ${plan.highlighted
                                    ? 'border-indigo-500 ring-2 ring-indigo-500 ring-opacity-50 bg-indigo-50/50 dark:bg-indigo-900/10'
                                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                                    } transition-all relative overflow-hidden`}
                            >
                                {plan.highlighted && (
                                    <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                        MOST POPULAR
                                    </div>
                                )}
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-4xl font-bold text-gray-900 dark:text-white">{plan.price}</span>
                                    <span className="text-gray-500">/mo</span>
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">{plan.desc}</p>
                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((feature, j) => (
                                        <li key={j} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                            <Check className="w-4 h-4 text-indigo-500" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link to="/signup">
                                    <Button
                                        variant={plan.highlighted ? 'primary' : 'secondary'}
                                        className="w-full"
                                    >
                                        Get Started
                                    </Button>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Security Section */}
            <section id="security" className="py-20 bg-indigo-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                        >
                            <h2 className="text-base font-semibold text-indigo-200 uppercase tracking-wide">Security</h2>
                            <p className="mt-2 text-3xl font-extrabold sm:text-4xl">Your money, protected by the best</p>
                            <p className="mt-4 text-xl text-indigo-100 italic">
                                We utilize industry-leading security protocols to ensure your data and funds are always safe.
                            </p>
                            <div className="mt-10 space-y-6">
                                {[
                                    { title: "End-to-end Encryption", desc: "All data sent between your device and our servers is encrypted using AES-256." },
                                    { title: "Fraud Detection", desc: "AI-powered real-time monitor for suspicious activity." },
                                    { title: "Biometric Login", desc: "Secure access using Fingerprint or Face ID." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                            <Check className="w-5 h-5 text-indigo-100" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg">{item.title}</h4>
                                            <p className="text-indigo-100">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                                    alt="Security"
                                    className="w-full h-auto"
                                />
                            </div>
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Product</h4>
                            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                <li><a href="#features" className="hover:text-indigo-600">Features</a></li>
                                <li><a href="#pricing" className="hover:text-indigo-600">Pricing</a></li>
                                <li><a href="#security" className="hover:text-indigo-600">Security</a></li>
                                <li><a href="#" className="hover:text-indigo-600">API</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white mb-4">System Owner & Developer</h4>
                            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                <li className="font-semibold text-gray-900 dark:text-white">Yonis Abdulkadir Osman</li>
                                <li>Hormuud University</li>
                                <li><a href="tel:+252612292980" className="hover:text-indigo-600">+252 612 292 980</a></li>
                                <li><a href="mailto:yoonisabdikhaadir@gmail.com" className="hover:text-indigo-600">yoonisabdikhaadir@gmail.com</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Newsletter</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Stay updated with our latest features.</p>
                            <div className="flex gap-2">
                                <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-indigo-500 outline-none" />
                                <Button size="sm">Subscribe</Button>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-gray-500">(c) 2024 Yonis Abdulkadir Osman. All rights reserved.</p>
                        <div className="flex gap-6">
                            <a href={`https://${user?.github || 'github.com/Yoonisabdulqaadir'}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors" title="GitHub">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href={`https://wa.me/${user?.phone?.replace(/\+/g, '').replace(/\s/g, '') || '252612292980'}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-500 transition-colors" title="WhatsApp">
                                <MessageCircle className="w-5 h-5" />
                            </a>
                            <a href={`mailto:${user?.email || 'yoonisabdikhaadir@gmail.com'}`} className="text-gray-400 hover:text-red-500 transition-colors" title="Email">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
