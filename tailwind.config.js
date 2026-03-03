/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    navy: '#0f172a',
                    navyLight: '#1e293b',
                    cyan: '#06b6d4',
                    cyanLight: '#22d3ee',
                    purple: '#8b5cf6',
                    purpleLight: '#a78bfa',
                }
            },
            fontFamily: {
                sans: ['Outfit', 'Noto Sans Devanagari', 'sans-serif'],
            },
            boxShadow: {
                'glow-cyan': '0 0 15px 2px rgba(6, 182, 212, 0.4)',
                'glow-purple': '0 0 15px 2px rgba(139, 92, 246, 0.4)',
            },
            animation: {
                'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                pulseGlow: {
                    '0%, 100%': { opacity: '1', boxShadow: '0 0 15px 2px rgba(6, 182, 212, 0.4)' },
                    '50%': { opacity: '.8', boxShadow: '0 0 25px 5px rgba(6, 182, 212, 0.6)' },
                }
            }
        },
    },
    plugins: [],
}
