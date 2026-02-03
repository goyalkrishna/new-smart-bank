/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cyber: {
                    black: '#050505',
                    slate: '#12121A',
                    gray: '#1E1E2C',
                    green: '#00FF9C',
                    purple: '#B026FF',
                    blue: '#2DE2E6',
                    pink: '#FF2A6D'
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
