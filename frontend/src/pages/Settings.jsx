import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Camera, Save, Shield, Bell, Globe, Dot, CircleUserRound } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { useToast } from '../context/ToastContext';

import { useAuth } from '../context/AuthContext';

const Settings = () => {
    const { user, updateProfile } = useAuth();
    const { success, error } = useToast();
    const [activeTab, setActiveTab] = useState('profile');
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        university: user?.university || '',
        github: user?.github || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        sms: false,
        transactions: true,
        marketing: false,
    });

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'preferences', label: 'Preferences', icon: Globe },
    ];

    const handleSaveProfile = async () => {
        try {
            await updateProfile({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                university: formData.university,
                github: formData.github
            });
            success('Profile updated successfully!');
        } catch (err) {
            error('Failed to update profile');
        }
    };

    const handleChangePassword = () => {
        if (formData.newPassword !== formData.confirmPassword) {
            return error('Passwords do not match');
        }
        success('Password changed successfully!'); // Mock implementation
        setFormData({ ...formData, currentPassword: '', newPassword: '', confirmPassword: '' });
    };

    const handleNotificationChange = (key) => {
        setNotifications({ ...notifications, [key]: !notifications[key] });
        success('Notification preferences updated!');
    };

    return (
        <div className="ux-section">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your account settings and preferences</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors whitespace-nowrap ${activeTab === tab.id
                                ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400'
                                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                                }`}
                        >
                            <Icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* Profile Tab */}
            {activeTab === 'profile' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="ux-section"
                >
                    <Card className="p-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Profile Information</h2>

                        {/* Avatar Upload */}
                        <div className="flex items-center gap-6 mb-6">
                            <div className="relative">
                                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white">
                                    <CircleUserRound className="w-12 h-12" />
                                </div>
                                <button className="absolute bottom-0 right-0 p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg transition-colors">
                                    <Camera className="w-4 h-4" />
                                </button>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white">Profile Photo</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">JPG, PNG or GIF. Max size 2MB.</p>
                                <Button variant="ghost" size="sm" className="mt-2">Upload New Photo</Button>
                            </div>
                        </div>

                        {/* Form Fields */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Full Name"
                                icon={User}
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                            <Input
                                label="Email Address"
                                type="email"
                                icon={Mail}
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                            <Input
                                label="Phone Number"
                                type="tel"
                                icon={Phone}
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                            <Input
                                label="University"
                                icon={Globe}
                                value={formData.university}
                                onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                            />
                            <Input
                                label="GitHub Profile"
                                icon={Globe}
                                value={formData.github}
                                onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                            />
                        </div>

                        <div className="ux-actions mt-6">
                            <Button icon={Save} className="ux-primary-cta" emphasis onClick={handleSaveProfile}>
                                Save Changes
                            </Button>
                        </div>
                    </Card>
                </motion.div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="ux-section"
                >
                    <Card className="p-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Change Password</h2>
                        <div className="space-y-4 max-w-md">
                            <Input
                                label="Current Password"
                                type="password"
                                value={formData.currentPassword}
                                onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                            />
                            <Input
                                label="New Password"
                                type="password"
                                value={formData.newPassword}
                                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                            />
                            <Input
                                label="Confirm New Password"
                                type="password"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            />
                            <Button className="ux-primary-cta" emphasis onClick={handleChangePassword}>Update Password</Button>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Two-Factor Authentication</h2>
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-medium text-gray-900 dark:text-white">Enable 2FA</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Add an extra layer of security to your account</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                            </label>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Active Sessions</h2>
                        <div className="space-y-4">
                            {[
                                { device: 'Windows PC', location: 'New York, USA', time: 'Active now', current: true },
                                { device: 'iPhone 13', location: 'New York, USA', time: '2 hours ago', current: false },
                                { device: 'MacBook Pro', location: 'San Francisco, USA', time: '1 day ago', current: false },
                            ].map((session, index) => (
                                <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-medium text-gray-900 dark:text-white">{session.device}</h3>
                                            {session.current && (
                                                <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100">
                                                    Current
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 flex items-center">
                                            <span>{session.location}</span>
                                            <Dot className="w-4 h-4 mx-1" />
                                            <span>{session.time}</span>
                                        </p>
                                    </div>
                                    {!session.current && (
                                        <Button variant="danger" size="sm">Revoke</Button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </Card>
                </motion.div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Card className="p-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Notification Preferences</h2>
                        <div className="space-y-4">
                            {[
                                { key: 'email', label: 'Email Notifications', description: 'Receive notifications via email' },
                                { key: 'push', label: 'Push Notifications', description: 'Receive push notifications in browser' },
                                { key: 'sms', label: 'SMS Notifications', description: 'Receive notifications via SMS' },
                                { key: 'transactions', label: 'Transaction Alerts', description: 'Get notified about all transactions' },
                                { key: 'marketing', label: 'Marketing Emails', description: 'Receive promotional emails and updates' },
                            ].map((item) => (
                                <div key={item.key} className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div>
                                        <h3 className="font-medium text-gray-900 dark:text-white">{item.label}</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{item.description}</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={notifications[item.key]}
                                            onChange={() => handleNotificationChange(item.key)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </Card>
                </motion.div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Card className="p-6">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">General Preferences</h2>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Language
                                </label>
                                <select className="w-full max-w-md px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800">
                                    <option>English (US)</option>
                                </select>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">The current interface language is English.</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Currency
                                </label>
                                <select className="w-full max-w-md px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800">
                                    <option>USD - US Dollar</option>
                                    <option>EUR - Euro</option>
                                    <option>GBP - British Pound</option>
                                    <option>JPY - Japanese Yen</option>
                                    <option>CNY - Chinese Yuan</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Timezone
                                </label>
                                <select className="w-full max-w-md px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800">
                                    <option>UTC-5 (Eastern Time)</option>
                                    <option>UTC-8 (Pacific Time)</option>
                                    <option>UTC+0 (GMT)</option>
                                    <option>UTC+1 (Central European Time)</option>
                                    <option>UTC+8 (China Standard Time)</option>
                                </select>
                            </div>

                            <div className="ux-actions">
                                <Button icon={Save} className="ux-primary-cta" emphasis onClick={() => success('Preferences saved!')}>
                                    Save Preferences
                                </Button>
                            </div>
                        </div>
                    </Card>
                </motion.div>
            )}
        </div>
    );
};

export default Settings;
