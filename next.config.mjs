import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/requests.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	webpack(config) {
		// Находим существующее правило для SVG
		const fileLoaderRule = config.module.rules.find(rule =>
			rule.test?.test?.('.svg')
		);

		config.module.rules.push(
			// Для SVG с ?url (для next/image)
			{
				...fileLoaderRule,
				test: /\.svg$/i,
				resourceQuery: /url/,
			},
			// Для SVG как React-компонентов
			{
				test: /\.svg$/i,
				issuer: /\.[jt]sx?$/, // Только для JS/TS файлов
				resourceQuery: { not: /url/ }, // Исключаем *.svg?url
				use: [
					{
						loader: '@svgr/webpack',
						options: {
							svgo: true, // Оптимизация SVG
							titleProp: true, // Поддержка prop title
						},
					},
				],
			}
		);

		// Исключаем SVG из стандартного file-loader
		fileLoaderRule.exclude = /\.svg$/i;

		return config;
	},
};

export default withNextIntl(nextConfig);
