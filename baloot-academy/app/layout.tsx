import type { Metadata, Viewport } from 'next';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'تعلّم البلوت من الصفر',
  description: 'تعلّم لعبة البلوت السعودية خطوة بخطوة: دروس، اختبارات، وتدريب تفاعلي.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#13432c',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-sans text-white antialiased">
        <main className="mx-auto w-full max-w-2xl px-4 pb-16">{children}</main>
      </body>
    </html>
  );
}
