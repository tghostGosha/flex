import {NextIntlClientProvider} from 'next-intl';
import {getMessages, setRequestLocale} from 'next-intl/server';
import {Geist, Geist_Mono} from 'next/font/google';
import {notFound} from 'next/navigation';
import {locales} from '@/i18n/config';
import './globals.scss';
import {ReactNode} from "react";

export async function generateStaticParams() {
  return locales.map(locale => ({locale}));
}

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

interface RootLayoutProps {
  children: ReactNode;
  params: { locale: string };
}

export default async function RootLayout({children, params}: RootLayoutProps) {
  const {locale} = await params;
  // if (!locales.includes(locale)) {
  //   notFound();
  // }
  let messages;
  try {
    messages = await getMessages({locale});
  } catch (error) {
    notFound();
  }
  // Enable static rendering
  setRequestLocale(locale);
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
    >
    <body className={`${geistSans.variable} ${geistMono.variable}`}>
    <NextIntlClientProvider
      messages={messages}
      locale={locale}
    >
      {children}
    </NextIntlClientProvider>
    </body>

    </html>
  );
}
