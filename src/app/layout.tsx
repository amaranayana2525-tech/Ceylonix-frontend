import type { Metadata } from 'next';
import './globals.css';
import { CurrencyProvider } from '@/context/CurrencyContext';
import { ToastProvider } from '@/context/ToastContext';
import { AdminStoreProvider } from '@/context/AdminStoreContext';
import { ToastNotification } from '@/components/ui/ToastNotification';

export const metadata: Metadata = {
  title: {
    default: 'Ceylonix Drive – Sri Lanka Tours | Private Luxury Chauffeurs & Transfers',
    template: '%s | Ceylonix Drive – Sri Lanka Tours',
  },
  description:
    'SLTDA-certified private Sri Lanka tours, luxury airport transfers from Bandaranaike International Airport (BIA), curated day tours, and bespoke multi-day itineraries.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-surface text-on-surface min-h-screen">
        <CurrencyProvider>
          <ToastProvider>
            <AdminStoreProvider>
              {children}
              <ToastNotification />
            </AdminStoreProvider>
          </ToastProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
