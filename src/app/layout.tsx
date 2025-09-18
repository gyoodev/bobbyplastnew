import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/components/bobbyplast/ThemeProvider';
import { firestore } from '@/lib/firebase/server';
import type { SiteSettings } from '@/lib/types';
import DevelopmentBanner from '@/components/bobbyplast/DevelopmentBanner';

export async function generateMetadata(): Promise<Metadata> {
  try {
    if (firestore) {
      const settingsRef = firestore.collection('site_settings').doc('config');
      const doc = await settingsRef.get();

      if (doc.exists) {
        const settings = doc.data() as SiteSettings;
        return {
          title: settings.siteName || 'BobbyPlast',
          description: settings.metaDescription || 'High Quality Plastic Solutions',
          authors: [{ name: settings.metaAuthor || 'BobbyPlast' }],
        };
      }
    }
  } catch (error) {
    console.error("Failed to fetch metadata, using default", error);
  }

  return {
    title: 'BobbyPlast',
    description: 'High Quality Plastic Solutions',
  };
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
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
