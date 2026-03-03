import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
    	extend: {
    		fontFamily: {
    			sans: [
    				'Figtree',
                    ...defaultTheme.fontFamily.sans
                ],
				custom: ['cairo', 'serif']
    		},
    		borderRadius: {
    			lg: 'var(--radius)',
    			md: 'calc(var(--radius) - 2px)',
    			sm: 'calc(var(--radius) - 4px)'
    		},
    		colors: {
				primary: "#050816",
				light: "#00F7FF",
				secondary: "#aaa6c3",

				tertiary: "#151030",
    			fourth: '#BDCBFE',
    			darker: '#084695',
    			whiter: '#050816',
    			'black-100': '#100d25',
    			'black-200': '#090325',
    			'white-100': '#f3f3f3',
            }
    	}
    },

    plugins: [forms, require("tailwindcss-animate")],
};
