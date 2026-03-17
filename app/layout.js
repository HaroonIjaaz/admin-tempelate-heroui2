import clsx from 'clsx';
import '../styles/globals.css';
import '../styles/main.css';
import { Providers } from './providers';
import MainLayout from '../components/mainLayout/MainLayout';
import { Toaster } from 'sonner';

export const metadata = {
  title: 'Kostkord Admin',
  description: 'Secure Access & fulfillment',
};

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning lang="en">
      <head>
        <meta name="apple-mobile-web-app-title" content="Kostkord Admin" />
      </head>
      <body
        className={clsx(
          'min-h-screen bg-[#F8FAFC] dark:bg-background text-foreground font-sans antialiased'
        )}
      >
        <Providers
          themeProps={{
            attribute: 'class',
            enableSystem: true,
            defaultTheme: 'light',
          }}
        >
          <Toaster closeButton duration={5000} richColors position="top-right" />

          <MainLayout>{children}</MainLayout>
        </Providers>
      </body>
    </html>
  );
}
