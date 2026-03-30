import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },
	css: ['./app/assets/css/main.css'],
	vite: {
		plugins: [tailwindcss()]
	},
	modules: ['@nuxtjs/i18n'],
	i18n: {
		locales: [
			{ code: 'ru', language: 'ru-RU', file: 'ru.json' },
			{ code: 'en', language: 'en-US', file: 'en.json' }
		],
		defaultLocale: 'ru'
	}
})
