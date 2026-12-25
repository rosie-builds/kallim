import './globals.css';
import Providers from '@/components/Providers';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata = {
  title: 'كلّم — إنجليزي للمصريين | Kallim',
  description:
    'منصة كلّم لتعليم الإنجليزي للمصريين: مسارات من A1 لـ C1، دروس قصيرة، تدريب على الكلام، واختبار تحديد مستوى مجاني.',
  applicationName: 'Kallim',
  manifest: `${BASE}/manifest.webmanifest`,
  appleWebApp: { capable: true, title: 'كلّم', statusBarStyle: 'default' },
  openGraph: {
    title: 'كلّم — إنجليزي للمصريين',
    description: 'مسارات من A1 لـ C1، تدريب نطق بالميكروفون، مراجعة متباعدة، وامتحانات مستوى.',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0E3B3A',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="stylesheet" href={`${BASE}/fonts/fonts.css`} />
        <link rel="icon" type="image/png" href={`${BASE}/icons/icon-192.png`} />
        <link rel="apple-touch-icon" href={`${BASE}/icons/apple-touch-icon.png`} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var l=localStorage.getItem('kallim:lang')||'ar';document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';var t=localStorage.getItem('kallim:theme')||'system';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.setAttribute('data-theme',d?'dark':'light');document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}",
          }}
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
