import {getRequestConfig} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {locales} from './config';
import {hasLocale} from "use-intl";
import {routing} from "@/i18n/routing";

// export default getRequestConfig(async ({ locale }) => {
//
//   const fallbackLocale = 'ru';
//   const resolvedLocale = locale && locales.includes(locale) ? locale : fallbackLocale;
//
//
//   // if (!locales.includes(resolvedLocale)) {
//   //   notFound();
//   // }
//
//   try {
//
//     const messages = (await import(`../../messages/${resolvedLocale}.json`)).default;
//     return {
//       locale: resolvedLocale,
//       messages,
//     };
//   } catch (error) {
//     console.error(`Failed to load messages for locale ${resolvedLocale}:`, error);
//     throw new Error(`Failed to load messages for ${resolvedLocale}`);
//   }
// });
export default getRequestConfig(async ({requestLocale}) => {

  const requested = await requestLocale;
  const locale: 'ru' | 'en' = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default
  };
});
