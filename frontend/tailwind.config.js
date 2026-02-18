/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light mode colors
        light: {
          primary: '#6366F1',
          secondary: '#10B981',
          background: '#F9FAFB',
          surface: '#FFFFFF',
          textPrimary: '#111827',
          textSecondary: '#6B7280',
          border: '#E5E7EB',
          danger: '#EF4444',
          warning: '#F59E0B',
          info: '#3B82F6',
        },
        // Dark mode colors
        dark: {
          primary: '#818CF8',
          secondary: '#34D399',
          background: '#111827',
          surface: '#1F2937',
          textPrimary: '#F9FAFB',
          textSecondary: '#9CA3AF',
          border: '#374151',
          danger: '#F87171',
          warning: '#FBBF24',
          info: '#60A5FA',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        display: '48px',
        h1: '36px',
        h2: '30px',
        h3: '24px',
        h4: '20px',
        body: '16px',
        small: '14px',
        tiny: '12px',
      },
      animation: {
        'slide-up': 'slideUp 0.3s ease',
        'fade-in': 'fadeIn 0.2s ease',
        'scale': 'scale 0.2s ease',
        'spin': 'spin 1s linear infinite',
        'pulse-custom': 'pulse 2s infinite',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scale: {
          '0%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}
