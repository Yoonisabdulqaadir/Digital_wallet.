# Digital Wallet + Payment Gateway System

A modern, professional digital wallet and payment gateway dashboard built with React, Tailwind CSS, Framer Motion, and Recharts.

## 🎨 Design System

### Color Palette

#### Light Mode
- **Primary**: #6366F1 (Indigo-500) - Actions, buttons, links
- **Secondary**: #10B981 (Emerald-500) - Success states, growth indicators
- **Background**: #F9FAFB (Gray-50) - Main background
- **Surface**: #FFFFFF - Cards, modals, dropdowns
- **Text Primary**: #111827 (Gray-900) - Headings, body text
- **Text Secondary**: #6B7280 (Gray-500) - Labels, hints
- **Border**: #E5E7EB (Gray-200) - Dividers, outlines
- **Danger**: #EF4444 (Red-500) - Errors, destructive actions
- **Warning**: #F59E0B (Amber-500) - Pending states, alerts
- **Info**: #3B82F6 (Blue-500) - Information, tooltips

#### Dark Mode
- **Primary**: #818CF8 (Indigo-400)
- **Secondary**: #34D399 (Emerald-400)
- **Background**: #111827 (Gray-900)
- **Surface**: #1F2937 (Gray-800)
- **Text Primary**: #F9FAFB (Gray-50)
- **Text Secondary**: #9CA3AF (Gray-400)
- **Border**: #374151 (Gray-700)
- **Danger**: #F87171 (Red-400)
- **Warning**: #FBBF24 (Amber-400)
- **Info**: #60A5FA (Blue-400)

### Typography
- **Font Family**: Inter (headings + body), JetBrains Mono (code/API keys)
- **Scale**: 
  - Display: 48px
  - H1: 36px
  - H2: 30px
  - H3: 24px
  - H4: 20px
  - Body: 16px
  - Small: 14px
  - Tiny: 12px
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

## 🚀 Features

### Customer Dashboard
- **Balance Card**: Large balance display with show/hide toggle, 24h change indicator, account tier progress
- **Wallet**: 3D card carousel with visa/mastercard designs, spending limits visualization, add card modal
- **Send Money**: Multi-step wizard for secure transfers (Recipient -> Amount -> Review -> Success)
- **Quick Actions**: Send, Request, Deposit, Withdraw, Pay buttons with vibrant colors
- **Charts**: 
  - Spending pattern bar chart (daily breakdown)
  - Category breakdown pie chart (Food, Transport, Shopping)
- **Transactions**: Advanced filtering (income/expense/pending), search functionality, date grouping
- **Settings**: Profile management, security (password/2FA), notification preferences, currency/timezone selection

### Merchant Dashboard
- **Revenue Stats**: Total revenue, pending settlements, transaction count, active API keys
- **API Key Management**: 
  - Create new keys with environment selection
  - Masked secrets with show/hide toggle
  - Copy to clipboard with animation
  - Regenerate confirmation
- **Payment Intents**: Recent payments table with status badges, customer info, and actions
- **Real-time Updates**: Optimistic UI updates with toast notifications

### Admin Dashboard
- **Quick Stats**: Total volume with animated count, active users with trend, fees breakdown, pending payouts
- **Analytics Charts**:
  - Transaction volume line chart (6-month trend)
  - Fee distribution pie chart
- **User Management**: 
  - Searchable and filterable user table
  - Freeze/activate wallet actions
  - User type and balance display
- **Suspicious Activity**: 
  - Alert list with severity levels
  - Flagged transactions
  - Investigation and blocking actions

### Authentication
- **Login Page**: 
  - Split-screen design with animated brand showcase
  - Email/password with remember me
  - Social login (Google, GitHub)
  - Forgot password link
- **Form Validation**: Real-time validation with error messages and shake animation
- **Password Strength**: Visual indicator for password complexity

## 🎭 Animations & Interactions

### Micro-interactions
- **Hover**: Button scale 1.02, card lift -2px, icon rotate 5deg
- **Click**: Button ripple effect, card press 0.98, toggle switch slide
- **Form**: Real-time validation, green check on valid, red shake on invalid
- **Data**: Optimistic updates, toast on success/error, new data highlight flash
- **Copy**: Checkmark animation, tooltip "Copied!"

### Page Transitions
- **Slide-up**: 0.3s ease (modals, dropdowns)
- **Fade-in**: 0.2s ease (toasts, alerts)
- **Scale**: 0.2s ease (hover effects)
- **Shimmer**: Gradient animation (loading cards)

## 📱 Responsive Design

### Breakpoints
- **Mobile**: <640px (stack layouts, bottom nav, full-width modals)
- **Tablet**: 640-1024px (collapsed sidebar, 2-col grids)
- **Desktop**: 1024-1536px (full layout)
- **Wide**: >1536px (max width containers)

## ♿ Accessibility

- ARIA labels on all interactive elements
- Keyboard navigation (Tab, Enter, Escape)
- Focus rings with high contrast
- Reduced motion media query support
- Screen reader announcements
- WCAG AA color contrast compliance

## 🛠️ Tech Stack

- **React** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - Data visualization
- **Lucide React** - Icon library
- **Vite** - Build tool and dev server

## 📦 Installation

```bash
# Install dependencies
npm install

# Configure Google login (optional but required for Continue with Google)
cp .env.example .env
# then set VITE_GOOGLE_CLIENT_ID in .env

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Usage

### Development Server
The application runs on `http://localhost:5173/`

### Available Routes

#### Authentication
- `/login` - Login page
- `/signup` - Sign up page (placeholder)
- `/forgot-password` - Password reset (placeholder)

#### Customer Routes
- `/dashboard` - Customer dashboard with balance, transactions, and charts
- `/wallet` - Wallet management (placeholder)
- `/send` - Send money (placeholder)
- `/transactions` - Transaction history (placeholder)
- `/settings` - User settings (placeholder)

#### Merchant Routes
- `/merchant/dashboard` - Merchant dashboard with revenue and API keys
- `/merchant/revenue` - Revenue details (placeholder)
- `/merchant/api-keys` - API key management (placeholder)
- `/merchant/payments` - Payment intents (placeholder)
- `/merchant/settings` - Merchant settings (placeholder)

#### Admin Routes
- `/admin/dashboard` - Admin dashboard with analytics and user management
- `/admin/users` - User management (placeholder)
- `/admin/analytics` - Analytics (placeholder)
- `/admin/ledger` - Ledger explorer (placeholder)
- `/admin/settings` - Admin settings (placeholder)

## 🎨 Components

### Core Components
- **Button** - Multiple variants (primary, secondary, ghost, danger, success), sizes, loading states
- **Card** - Base card with hover effects, stats card variant, gradient border option
- **Input** - Text input with icons, password toggle, error states, search variant
- **Modal** - Backdrop blur, animations, escape key support, confirmation variant
- **Sidebar** - Collapsible navigation with role-based links
- **Topbar** - Sticky header with theme toggle, notifications, profile menu

### Context Providers
- **ThemeContext** - Dark mode with localStorage persistence and system preference detection
- **AuthContext** - User authentication state management
- **ToastContext** - Toast notification system with auto-dismiss

## 🌙 Dark Mode

- Persisted in localStorage
- Detects system preference on first load
- Smooth transitions between modes
- All colors adapt automatically
- Charts use dark-friendly palettes

## 🎨 Design Highlights

### Premium Features
- Gradient backgrounds and borders
- Glassmorphism effects
- Smooth micro-animations
- Skeleton loaders
- Optimistic UI updates
- Real-time data visualization

### User Experience
- Instant feedback on all actions
- Loading states for async operations
- Error handling with helpful messages
- Keyboard shortcuts support
- Mobile-first responsive design

## 📄 License

This project is created as a demonstration of modern web design principles and UI/UX best practices.

## 🤝 Contributing

This is a demonstration project. Feel free to use it as a reference for your own projects!

---

Built with ❤️ using React, Tailwind CSS, and modern web technologies.
