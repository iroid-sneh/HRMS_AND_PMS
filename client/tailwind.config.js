
export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#064789',
          50: '#ebf2fa',
          100: '#d1e3f5',
          200: '#a3c7eb',
          300: '#75abe1',
          400: '#427aa1',
          500: '#064789',
          600: '#053c74',
          700: '#04315f',
          800: '#03264a',
          900: '#021b35',
        },
        secondary: {
          DEFAULT: '#427aa1',
          50: '#edf4f8',
          100: '#d4e5f0',
          200: '#a9cbe1',
          300: '#7eb1d2',
          400: '#5393b9',
          500: '#427aa1',
          600: '#356281',
          700: '#284a61',
          800: '#1b3241',
          900: '#0e1a21',
        },
        alice: {
          DEFAULT: '#ebf2fa',
          dark: '#dce8f3',
        },
        text: {
          main: '#0a2540',
          muted: '#64748b',
          light: '#94a3b8',
        },
      },
      borderRadius: {
        'card': '12px',
        'button': '10px',
        'widget': '16px',
        'modal': '20px',
      },
      boxShadow: {
        'apple': '0 4px 20px -4px rgba(0,0,0,0.05)',
        'apple-hover': '0 8px 30px -4px rgba(0,0,0,0.1)',
        'card': '0 1px 3px rgba(6, 71, 137, 0.06), 0 1px 2px rgba(6, 71, 137, 0.04)',
        'card-hover': '0 4px 12px rgba(6, 71, 137, 0.1), 0 2px 4px rgba(6, 71, 137, 0.06)',
        'widget': '0 2px 8px rgba(6, 71, 137, 0.08)',
        'modal': '0 20px 60px rgba(6, 71, 137, 0.15)',
        'button': '0 1px 2px rgba(6, 71, 137, 0.1)',
      },
      fontSize: {
        'body': ['14px', { lineHeight: '1.5', letterSpacing: '-0.01em' }],
        'body-lg': ['16px', { lineHeight: '1.5', letterSpacing: '-0.01em' }],
        'heading-sm': ['18px', { lineHeight: '1.3', letterSpacing: '-0.02em', fontWeight: '600' }],
        'heading-md': ['24px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'heading-lg': ['32px', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '800' }],
        'metric': ['36px', { lineHeight: '1', letterSpacing: '-0.03em', fontWeight: '700' }],
      },
    },
  },
}
