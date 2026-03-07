// Utility to simulate backend delays
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Keys for localStorage
const USERS_KEY = 'paywallet_users';
const CURRENT_USER_KEY = 'paywallet_current_user';
const TRANSACTIONS_KEY = 'paywallet_transactions';
const CARDS_KEY = 'paywallet_cards';
const normalizeEmail = (email = '') => email.trim().toLowerCase();

// Initial Mock Data
const INITIAL_USERS = [
    {
        id: 'user_1',
        name: 'Dhaqane',
        email: 'dhaqane@gmail.com',
        password: 'Hooyo_@143',
        role: 'customer',
        balance: 5430.50,
        currency: 'USD',
        phone: '+252600000001',
        university: '',
        github: '',
        avatar: null
    },
    {
        id: 'user_2',
        name: 'Omar',
        email: 'omar@gmail.com',
        password: 'Hooyo_@143',
        role: 'merchant',
        balance: 12500.00,
        currency: 'USD',
        businessName: 'Omar Store',
    },
    {
        id: 'user_admin',
        name: 'Admin',
        email: 'yoonisabdikhaadir@gmail.com',
        password: 'Hooyo_@143',
        role: 'admin',
    }
];

const isoDaysAgo = (daysAgo, hour = 12, minute = 0) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    date.setHours(hour, minute, 0, 0);
    return date.toISOString();
};

const INITIAL_TRANSACTIONS = [
    // Customer demo transactions
    { id: 'tx_c_001', userId: 'user_1', type: 'income', merchant: 'Monthly Salary', amount: 3200.00, time: 'Today', date: isoDaysAgo(0, 9, 15), category: 'Salary', status: 'completed' },
    { id: 'tx_c_002', userId: 'user_1', type: 'expense', merchant: 'Uber Ride', amount: -18.25, time: '2h ago', date: isoDaysAgo(0, 11, 35), category: 'Transportation', status: 'completed' },
    { id: 'tx_c_003', userId: 'user_1', type: 'expense', merchant: 'Starbucks Coffee', amount: -6.50, time: '5h ago', date: isoDaysAgo(0, 8, 20), category: 'Food & Dining', status: 'completed' },
    { id: 'tx_c_004', userId: 'user_1', type: 'expense', merchant: 'Amazon.com', amount: -124.99, time: 'Yesterday', date: isoDaysAgo(1, 14, 10), category: 'Shopping', status: 'completed' },
    { id: 'tx_c_005', userId: 'user_1', type: 'expense', merchant: 'Netflix', amount: -12.99, time: '2 days ago', date: isoDaysAgo(2, 20, 30), category: 'Entertainment', status: 'completed' },
    { id: 'tx_c_006', userId: 'user_1', type: 'income', merchant: 'Freelance Payment', amount: 450.00, time: '3 days ago', date: isoDaysAgo(3, 13, 0), category: 'Work', status: 'completed' },
    { id: 'tx_c_007', userId: 'user_1', type: 'expense', merchant: 'Fresh Market', amount: -82.40, time: '4 days ago', date: isoDaysAgo(4, 18, 5), category: 'Groceries', status: 'completed' },
    { id: 'tx_c_008', userId: 'user_1', type: 'income', merchant: 'Refund - Electronics', amount: 35.00, time: '6 days ago', date: isoDaysAgo(6, 10, 45), category: 'Refund', status: 'completed' },
    { id: 'tx_c_009', userId: 'user_1', type: 'expense', merchant: 'Online Subscription', amount: -19.99, time: '7 days ago', date: isoDaysAgo(7, 9, 50), category: 'Entertainment', status: 'pending' },

    // Merchant demo transactions
    { id: 'tx_m_001', userId: 'user_2', type: 'income', merchant: 'Order #2018', amount: 299.99, time: '15m ago', date: isoDaysAgo(0, 12, 5), category: 'Work', status: 'completed' },
    { id: 'tx_m_002', userId: 'user_2', type: 'income', merchant: 'Order #2017', amount: 149.50, time: '45m ago', date: isoDaysAgo(0, 11, 35), category: 'Work', status: 'pending' },
    { id: 'tx_m_003', userId: 'user_2', type: 'income', merchant: 'Order #2016', amount: 89.00, time: '2h ago', date: isoDaysAgo(0, 10, 10), category: 'Work', status: 'completed' },
    { id: 'tx_m_004', userId: 'user_2', type: 'expense', merchant: 'Payment Gateway Fee', amount: -18.75, time: 'Yesterday', date: isoDaysAgo(1, 17, 20), category: 'Work', status: 'completed' },
    { id: 'tx_m_005', userId: 'user_2', type: 'income', merchant: 'Order #2015', amount: 599.00, time: '2 days ago', date: isoDaysAgo(2, 15, 40), category: 'Work', status: 'completed' },
    { id: 'tx_m_006', userId: 'user_2', type: 'expense', merchant: 'Refund to Customer', amount: -49.99, time: '3 days ago', date: isoDaysAgo(3, 12, 25), category: 'Refund', status: 'completed' },
];

const INITIAL_CARDS = [
    {
        id: 'card_user_1_primary',
        userId: 'user_1',
        type: 'VISA',
        number: '4532 **** **** 8896',
        holder: 'Dhaqane',
        expiry: '12/26',
        color: 'from-gray-900 to-gray-800',
        balance: 5430.50
    },
    {
        id: 'card_user_2_primary',
        userId: 'user_2',
        type: 'MASTERCARD',
        number: '5399 **** **** 4421',
        holder: 'Omar',
        expiry: '09/27',
        color: 'from-indigo-600 to-purple-600',
        balance: 12500.00
    }
];

// Initialize DB if empty
const initializeDB = () => {
    let usersForSessionSync = INITIAL_USERS;
    const existingUsers = localStorage.getItem(USERS_KEY);
    if (!existingUsers) {
        localStorage.setItem(USERS_KEY, JSON.stringify(INITIAL_USERS));
    } else {
        // Keep user-created accounts, but force-sync the default role accounts.
        const users = JSON.parse(existingUsers);
        const presetUserIds = new Set(INITIAL_USERS.map((u) => u.id));
        const presetEmails = new Set(INITIAL_USERS.map((u) => normalizeEmail(u.email)));

        const preservedUsers = users.filter((u) => {
            const email = normalizeEmail(u.email);
            return !presetUserIds.has(u.id) && !presetEmails.has(email);
        });

        const syncedPresetUsers = INITIAL_USERS.map((preset) => {
            const existingById = users.find((u) => u.id === preset.id);
            const existingByEmail = users.find((u) => normalizeEmail(u.email) === normalizeEmail(preset.email));
            const base = existingById || existingByEmail;
            return base ? { ...base, ...preset } : preset;
        });

        usersForSessionSync = [...preservedUsers, ...syncedPresetUsers];
        localStorage.setItem(USERS_KEY, JSON.stringify(usersForSessionSync));
    }

    const currentUserRaw = localStorage.getItem(CURRENT_USER_KEY);
    if (currentUserRaw) {
        try {
            const currentUser = JSON.parse(currentUserRaw);
            const matchedUser = usersForSessionSync.find((u) => u.id === currentUser.id);
            if (matchedUser) {
                const { password: _, ...userWithoutPass } = matchedUser;
                localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPass));
            }
        } catch {
            localStorage.removeItem(CURRENT_USER_KEY);
        }
    }

    const existingTransactions = JSON.parse(localStorage.getItem(TRANSACTIONS_KEY) || '[]');
    const existingTransactionIds = new Set(existingTransactions.map((transaction) => String(transaction.id)));
    const missingDemoTransactions = INITIAL_TRANSACTIONS.filter(
        (transaction) => !existingTransactionIds.has(String(transaction.id))
    );
    if (existingTransactions.length === 0) {
        localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(INITIAL_TRANSACTIONS));
    } else if (missingDemoTransactions.length > 0) {
        const mergedTransactions = [...existingTransactions, ...missingDemoTransactions]
            .sort((a, b) => new Date(b.date) - new Date(a.date));
        localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(mergedTransactions));
    }

    const defaultCustomer = INITIAL_USERS.find((u) => u.id === 'user_1');
    const defaultMerchant = INITIAL_USERS.find((u) => u.id === 'user_2');
    const existingCards = JSON.parse(localStorage.getItem(CARDS_KEY) || '[]');
    const existingCardIds = new Set(existingCards.map((card) => String(card.id)));
    const missingDemoCards = INITIAL_CARDS.filter((card) => !existingCardIds.has(String(card.id)));

    const syncedExistingCards = existingCards.map((card) => {
        if (card.userId === 'user_1' && defaultCustomer) {
            return { ...card, holder: defaultCustomer.name };
        }
        if (card.userId === 'user_2' && defaultMerchant) {
            return { ...card, holder: defaultMerchant.name };
        }
        return card;
    });

    if (syncedExistingCards.length === 0) {
        localStorage.setItem(CARDS_KEY, JSON.stringify(INITIAL_CARDS));
    } else if (missingDemoCards.length > 0) {
        localStorage.setItem(CARDS_KEY, JSON.stringify([...syncedExistingCards, ...missingDemoCards]));
    } else {
        localStorage.setItem(CARDS_KEY, JSON.stringify(syncedExistingCards));
    }
};

initializeDB();

export const mockApi = {
    // Auth
    login: async (email, password) => {
        await delay(800);
        const users = JSON.parse(localStorage.getItem(USERS_KEY));
        const user = users.find(u => normalizeEmail(u.email) === normalizeEmail(email) && u.password === password);
        if (!user) throw new Error('Invalid email or password');

        // Don't return password
        const { password: _, ...userWithoutPass } = user;
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPass));
        return userWithoutPass;
    },

    register: async (userData) => {
        await delay(1000);
        const users = JSON.parse(localStorage.getItem(USERS_KEY));

        if (users.find(u => normalizeEmail(u.email) === normalizeEmail(userData.email))) {
            throw new Error('Email already exists');
        }

        const newUser = {
            id: `user_${Date.now()}`,
            ...userData,
            email: userData.email.trim(),
            role: 'customer',
            balance: 1000.00, // Sign up bonus
            currency: 'USD'
        };

        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        const { password: _, ...userWithoutPass } = newUser;
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPass));
        return userWithoutPass;
    },

    loginWithGoogle: async ({ email, name, picture }) => {
        await delay(500);
        const normalizedEmail = normalizeEmail(email);
        if (!normalizedEmail) {
            throw new Error('Google account email is missing');
        }

        const users = JSON.parse(localStorage.getItem(USERS_KEY));
        const existingUser = users.find((u) => normalizeEmail(u.email) === normalizedEmail);

        if (existingUser) {
            const updatedUser = {
                ...existingUser,
                name: existingUser.name || name || 'Google User',
                avatar: picture || existingUser.avatar || null,
                provider: 'google',
            };

            const userIndex = users.findIndex((u) => u.id === existingUser.id);
            users[userIndex] = updatedUser;
            localStorage.setItem(USERS_KEY, JSON.stringify(users));

            const { password: _, ...userWithoutPass } = updatedUser;
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPass));
            return userWithoutPass;
        }

        const newUser = {
            id: `user_google_${Date.now()}`,
            name: name || normalizedEmail.split('@')[0],
            email: normalizedEmail,
            password: '',
            role: 'customer',
            balance: 1000.00,
            currency: 'USD',
            avatar: picture || null,
            provider: 'google',
        };

        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        const { password: _, ...userWithoutPass } = newUser;
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPass));
        return userWithoutPass;
    },

    logout: async () => {
        await delay(300);
        localStorage.removeItem(CURRENT_USER_KEY);
    },

    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
    },

    // User Data
    updateProfile: async (userId, updates) => {
        await delay(500);
        const users = JSON.parse(localStorage.getItem(USERS_KEY));
        const index = users.findIndex(u => u.id === userId);
        if (index === -1) throw new Error('User not found');

        users[index] = { ...users[index], ...updates };
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        // Update current session if it's the logged in user
        const currentUser = JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
        if (currentUser && currentUser.id === userId) {
            const updatedUser = { ...currentUser, ...updates };
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
            return updatedUser;
        }
    },

    // Transactions
    getTransactions: async (userId) => {
        await delay(400);
        const transactions = JSON.parse(localStorage.getItem(TRANSACTIONS_KEY));
        return transactions.filter(t => t.userId === userId).sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    createTransaction: async (userId, transactionData) => {
        await delay(1000);
        const users = JSON.parse(localStorage.getItem(USERS_KEY));
        const userIndex = users.findIndex(u => u.id === userId);

        if (userIndex === -1) throw new Error('User not found');

        // Check balance for expenses
        if (transactionData.type === 'expense' && users[userIndex].balance < Math.abs(transactionData.amount)) {
            throw new Error('Insufficient funds');
        }

        // Update User Balance
        users[userIndex].balance += transactionData.amount; // amount is negative for expense
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        // Update Current Session
        const currentUser = JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
        if (currentUser && currentUser.id === userId) {
            currentUser.balance = users[userIndex].balance;
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
        }

        // Save Transaction
        const transactions = JSON.parse(localStorage.getItem(TRANSACTIONS_KEY));
        const newTransaction = {
            id: Date.now(),
            userId,
            date: new Date().toISOString(),
            status: 'completed',
            ...transactionData
        };
        transactions.unshift(newTransaction);
        localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));

        return { transaction: newTransaction, newBalance: users[userIndex].balance };
    },

    // Cards
    getCards: async (userId) => {
        await delay(300);
        const cards = JSON.parse(localStorage.getItem(CARDS_KEY));
        return cards.filter(c => c.userId === userId);
    },

    addCard: async (userId, cardData) => {
        await delay(800);
        const cards = JSON.parse(localStorage.getItem(CARDS_KEY));
        const newCard = {
            id: Date.now(),
            userId,
            color: 'from-gray-900 to-gray-800', // Default color
            balance: 1000.00, // Mock balance for new card
            ...cardData
        };
        cards.push(newCard);
        localStorage.setItem(CARDS_KEY, JSON.stringify(cards));
        return newCard;
    }
};
