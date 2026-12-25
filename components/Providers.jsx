'use client';
import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from '@/lib/i18n';
import { ThemeProvider } from '@/lib/theme';
import Header from './Header';
import Footer from './Footer';
import SignupDialog from './SignupDialog';

export default function Providers({ children }) {
  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
    if ('serviceWorker' in navigator) {
      const onLoad = () => {
        navigator.serviceWorker.register(`${base}/sw.js`, { scope: `${base}/` }).catch(() => {});
      };
      if (document.readyState === 'complete') onLoad();
      else window.addEventListener('load', onLoad);
      return () => window.removeEventListener('load', onLoad);
    }
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <MotionConfig reducedMotion="user">
          <a className="skip" href="#main">
            تخطَّ للمحتوى
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <SignupDialog />
        </MotionConfig>
      </LanguageProvider>
    </ThemeProvider>
  );
}
