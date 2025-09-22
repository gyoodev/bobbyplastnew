
import * as React from 'react';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/components/bobbyplast/ThemeProvider';
import BannersWrapper from '@/components/bobbyplast/BannersWrapper';
import { LanguageProvider } from '@/context/language-context';
import ReCaptchaProvider from '@/components/bobbyplast/ReCaptchaProvider';


export const metadata: Metadata = {
    title: 'BobbyPlast',
    description: 'High Quality Plastic Solutions',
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
  // Since we are moving to client-side fetching for settings on the homepage,
  // we can simplify this layout. The dynamic metadata part is removed
  // to avoid server-side data fetching here.
  // We can add a client component to handle dynamic title updates if needed.

  // We are also removing the logic to get and pass settings to children,
  // as components will now fetch their own data on the client side.

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
          <LanguageProvider>
            <ReCaptchaProvider>
                <BannersWrapper />
                {children}
                <Toaster />
            </ReCaptchaProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
