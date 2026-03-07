# Quick Start Guide

## 🚀 Getting Started

Your Digital Wallet + Payment Gateway System is now running at:
**http://localhost:5173/**

### Google Login Setup (Required for "Continue with Google")
1. Copy `.env.example` to `.env` inside `frontend/`
2. Set `VITE_GOOGLE_CLIENT_ID` with your Google OAuth Web Client ID
3. Restart the dev server (`npm run dev`)

## 📍 Navigation Guide

### 1. Login Page (Default)
When you first open the application, you'll see a beautiful split-screen login page:
- **Left side**: Animated brand showcase with gradient background
- **Right side**: Login form with email and password fields

**Demo Login**: Enter any email and password to access the dashboard (authentication is simulated for demo purposes)

### 2. Customer Dashboard
After logging in, you'll be redirected to `/dashboard` which shows:
- **Balance Card**: Your total balance with a show/hide toggle
- **Quick Actions**: 5 colorful action buttons (Send, Request, Deposit, Withdraw, Pay)
- **Spending Pattern Chart**: Bar chart showing daily spending
- **Category Breakdown**: Pie chart showing expense categories
- **Recent Transactions**: List of recent transactions with icons and amounts

### 3. Merchant Dashboard
Navigate to `/merchant/dashboard` to see:
- **Revenue Stats**: 4 stat cards showing key metrics
- **API Key Management**: Create and manage API keys with copy functionality
- **Recent Payments**: Table showing customer payments with status badges

### 4. Admin Dashboard
Navigate to `/admin/dashboard` to see:
- **System Stats**: Total volume, active users, fees, pending payouts
- **Analytics Charts**: Transaction volume trend and fee distribution
- **User Management**: Table with search, filters, and user actions
- **Suspicious Activity**: Security alerts with severity levels

## 🎨 Features to Try

### Dark Mode Toggle
- Click the **Sun/Moon icon** in the top-right corner to switch between light and dark modes
- Your preference is saved in localStorage

### Notifications
- Click the **Bell icon** to see notification dropdown
- Shows unread count with a pulsing red dot

### Profile Menu
- Click your **avatar** in the top-right to see profile options
- Includes logout functionality

### Sidebar Navigation
- Click the **chevron icon** to collapse/expand the sidebar
- Hover over collapsed items to see tooltips
- Active page is highlighted with an indicator

### Interactive Elements
- **Hover** over buttons and cards to see smooth animations
- **Click** buttons to see ripple effects
- **Copy** API keys to see success animation
- **Toggle** password visibility in login form

## 🎯 Testing Different User Types

To see different dashboards, manually navigate to:

1. **Customer View**: `/dashboard`
2. **Merchant View**: `/merchant/dashboard`
3. **Admin View**: `/admin/dashboard`

Each view has a different sidebar with role-specific navigation items.

## 🎨 Design Highlights

### Animations
- **Page Load**: Elements fade in and slide up
- **Hover Effects**: Cards lift, buttons scale
- **Transitions**: Smooth color changes for dark mode
- **Charts**: Animated data visualization

### Color System
- **Indigo**: Primary actions and highlights
- **Green**: Success states and positive trends
- **Red**: Errors and negative trends
- **Yellow**: Warnings and pending states

### Responsive Design
- Try resizing your browser window to see the responsive layout
- Sidebar adapts to screen size
- Charts resize dynamically
- Tables scroll horizontally on mobile

## 🛠️ Development Tips

### Hot Module Replacement (HMR)
Any changes you make to the code will automatically reload in the browser without losing state.

### Component Structure
```
src/
├── components/     # Reusable UI components
├── context/        # React context providers
├── pages/          # Page components
├── App.jsx         # Main app with routing
├── main.jsx        # Entry point
└── index.css       # Global styles
```

### Adding New Pages
1. Create a new component in `src/pages/`
2. Add a route in `src/App.jsx`
3. Add navigation link in `src/components/Sidebar.jsx`

### Customizing Colors
Edit `tailwind.config.js` to change the color palette.

### Modifying Animations
Edit `src/index.css` for global animations or use Framer Motion props in components.

## 📱 Mobile Testing

To test on mobile devices:
1. Run `npm run dev -- --host`
2. Access the app using your computer's IP address from your mobile device
3. Example: `http://192.168.1.100:5173/`

## 🎉 What's Included

✅ **3 Complete Dashboards**: Customer, Merchant, Admin
✅ **Authentication Pages**: Login with split-screen design
✅ **Dark Mode**: Full dark mode support with smooth transitions
✅ **Charts & Visualizations**: Bar charts, line charts, pie charts
✅ **Interactive Components**: Buttons, cards, modals, inputs
✅ **Notifications System**: Toast notifications with auto-dismiss
✅ **Responsive Design**: Mobile, tablet, desktop layouts
✅ **Accessibility**: ARIA labels, keyboard navigation, focus states
✅ **Animations**: Framer Motion for smooth interactions

## 🚀 Next Steps

To extend this application:
1. **Connect to a Backend**: Replace mock data with real API calls
2. **Add More Pages**: Implement the placeholder routes
3. **User Authentication**: Integrate with a real auth provider
4. **Payment Integration**: Connect to Stripe, PayPal, etc.
5. **Database**: Add persistent data storage
6. **Testing**: Add unit and integration tests
7. **Deployment**: Deploy to Vercel, Netlify, or your preferred host

## 📚 Resources

- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org/)
- [Lucide Icons](https://lucide.dev/)

---

Enjoy exploring your Digital Wallet + Payment Gateway System! 🎉
