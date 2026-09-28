import * as React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/components/bobbyplast/ThemeProvider';
import BannersWrapper from '@/components/bobbyplast/BannersWrapper';
import { LanguageProvider } from '@/context/language-context';
import Header from '@/components/bobbyplast/Header';

export const metadata: Metadata = {
  title: 'BobbyPlast | Премиум PVC и Алуминиева Дограма | Официален Производител',
  description: 'BobbyPlast – лидер в производството и монтажа на висококачествена PVC и алуминиева дограма, плъзгащи системи, окачени фасади и щори. Немско качество и 25+ години опит.',
  authors: [{ name: 'BobbyPlast' }],
  icons: {
    icon: '/images/favicon/favicon.ico',
    shortcut: '/images/favicon/favicon-16x16.png',
    apple: '/images/favicon/apple-touch-icon.png',
  },
  manifest: '/images/favicon/site.webmanifest',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bg" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-primary/20 selection:text-primary">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <BannersWrapper />
            <Header />
            {children}
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}