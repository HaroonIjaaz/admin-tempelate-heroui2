'use client';

import * as React from 'react';
import { HeroUIProvider } from '@heroui/system';
import { useRouter } from 'next/navigation';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { I18nextProvider } from 'react-i18next';

import i18n from '../components/i18n';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from '../store/store';
import { SocketProvider } from '../context/SocketProvider';

export function Providers({ children, themeProps }) {
  const router = useRouter();

  return (
    <ReduxProvider store={store}>
      <I18nextProvider i18n={i18n}>
        <HeroUIProvider navigate={router.push}>
          <NextThemesProvider {...themeProps}>
            <SocketProvider>{children}</SocketProvider>
          </NextThemesProvider>
        </HeroUIProvider>
      </I18nextProvider>
    </ReduxProvider>
  );
}
