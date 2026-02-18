// Utility to simulate backend delays
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Keys for localStorage
const USERS_KEY = 'paywallet_users';
const CURRENT_USER_KEY = 'paywallet_current_user';
const TRANSACTIONS_KEY = 'paywallet_transactions';
const CARDS_KEY = 'paywallet_cards';

// Initial Mock Data
const INITIAL_USERS = [
    {
        id: 'user_1',
        name: 'Yonis Abdulkadir Osman',
        email: 'yoonisabdikhaadir@gmail.com',
        password: 'password123',
        role: 'customer',
        balance: 5430.50,
        currency: 'USD',
        phone: '+252612292980',
        university: 'Hormuud University',
        github: 'github.com/Yoonisabdulqaadir',
        avatar: null
    },
    {
        id: 'user_2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        role: 'merchant',
        balance: 12500.00,
        currency: 'USD',
        businessName: 'Jane\'s Boutique',
    },
    {
        id: 'user_admin',
        name: 'Admin User',
        email: 'admin@paywallet.com',
        password: 'admin',
        role: 'admin',
    }
];

const INITIAL_TRANSACTIONS = [
    { id: 1, userId: 'user_1', type: 'expense', merchant: 'Starbucks Coffee', amount: -4.50, time: '2m ago', date: new Date().toISOString(), category: 'Food & Dining', status: 'completed' },
    { id: 2, userId: 'user_1', type: 'income', merchant: 'Freelance Payment', amount: 500, time: '1h ago', date: new Date().toISOString(), category: 'Work', status: 'completed' },
    { id: 3, userId: 'user_1', type: 'expense', merchant: 'Amazon.com', amount: -89.99, time: '3h ago', date: new Date().toISOString(), category: 'Shopping', status: 'completed' },
];

const INITIAL_CARDS = [
    {
        id: 1,
        userId: 'user_1',
        type: 'VISA',
        number: '4532 •••• •••• 8896',
        holder: 'Yonis Abdulkadir Osman',
        expiry: '12/26',
        color: 'from-gray-900 to-gray-800',
        balance: 5430.50
    }
];

// Initialize DB if empty
const initializeDB = () => {
    const existingUsers = localStorage.getItem(USERS_KEY);
    if (!existingUsers) {
        localStorage.setItem(USERS_KEY, JSON.stringify(INITIAL_USERS));
    } else {
        // Update user_1 if it exists with old data
        const users = JSON.parse(existingUsers);
        const user1Index = users.findIndex(u => u.id === 'user_1');
        if (user1Index !== -1 && users[user1Index].name === 'John Doe') {
            users[user1Index] = INITIAL_USERS[0];
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
            console.log('Updated user_1 to Yonis Abdulkadir Osman');
        }
    }

    if (!localStorage.getItem(TRANSACTIONS_KEY)) {
        localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(INITIAL_TRANSACTIONS));
    }
    if (!localStorage.getItem(CARDS_KEY)) {
        localStorage.setItem(CARDS_KEY, JSON.stringify(INITIAL_CARDS));
    } else {
        // Update cards if they belong to user_1 and have old holder name
        const cards = JSON.parse(localStorage.getItem(CARDS_KEY));
        cards.forEach(c => {
            if (c.userId === 'user_1' && c.holder === 'John Doe') {
                c.holder = 'Yonis Abdulkadir Osman';
            }
        });
        localStorage.setItem(CARDS_KEY, JSON.stringify(cards));
    }
};

initializeDB();

export const mockApi = {
    // Auth
    login: async (email, password) => {
        await delay(800);
        const users = JSON.parse(localStorage.getItem(USERS_KEY));
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) throw new Error('Invalid email or password');

        // Don't return password
        const { password: _, ...userWithoutPass } = user;
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPass));
        return userWithoutPass;
    },

    register: async (userData) => {
        await delay(1000);
        const users = JSON.parse(localStorage.getItem(USERS_KEY));

        if (users.find(u => u.email === userData.email)) {
            throw new Error('Email already exists');
        }

        const newUser = {
            id: `user_${Date.now()}`,
            ...userData,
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
