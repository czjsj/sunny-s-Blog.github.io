/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
            colors: {
                background: '#F9F9F7', // Minimalist beige
                surface: '#FFFFFF',
                primary: '#2A2A2A',    // Dark grey text
                secondary: '#666666',  // Secondary text
                accent: '#000000',     // Strong accent
                border: '#E5E5E5',
            },
            boxShadow: {
                'soft': '0 4px 20px rgba(0, 0, 0, 0.03)',
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}
