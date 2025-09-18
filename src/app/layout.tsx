
import * as React from 'react';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/components/bobbyplast/ThemeProvider';
import { firestore } from '@/lib/firebase/server';
import type { SiteSettings } from '@/lib/types';
import DevelopmentBanner from '@/components/bobbyplast/DevelopmentBanner';

export async function generateMetadata(): Promise<Metadata> {
  const defaultMetadata: Metadata = {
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

  try {
    if (firestore) {
      const settingsRef = firestore.collection('site_settings').doc('config');
      const doc = await settingsRef.get();

      if (doc.exists) {
        const settings = doc.data() as SiteSettings;
        return {
          ...defaultMetadata,
          title: settings.siteName || defaultMetadata.title,
          description: settings.metaDescription || defaultMetadata.description,
          authors: [{ name: settings.metaAuthor || 'BobbyPlast' }],
        };
      }
    }
  } catch (error) {
    console.error("Failed to fetch metadata, using default", error);
  }

  return defaultMetadata;
}

async function getSiteSettings() {
    try {
        if (firestore) {
            const settingsRef = firestore.collection('site_settings').doc('config');
            const doc = await settingsRef.get();
            if (doc.exists) {
                return doc.data() as SiteSettings;
            }
        }
    } catch (error) {
        console.error("Failed to fetch site settings for banner:", error);
    }
    return null;
}


export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  const childrenWithProps = React.Children.map(children, child => {
    if (React.isValidElement(child)) {
      // This is a bit of a hack to pass props to a server component child.
      // A cleaner way might involve a different architecture or context, but this works.
      // @ts-ignore
      return React.cloneElement(child, { settings });
    }
    return child;
  });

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
          {settings?.developmentMode && <DevelopmentBanner />}
          {childrenWithProps}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
