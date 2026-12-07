import Link from 'next/link';
import { btn } from '@/components/Shell';

export default function NotFound() {
  return (
    <div className="pt-20 text-center">
      <p className="text-5xl" aria-hidden>♠️</p>
      <h1 className="mt-4 text-2xl font-bold">الصفحة مو موجودة</h1>
      <Link href="/" className={`${btn.primary} mt-6`}>
        رجوع للرئيسية
      </Link>
    </div>
  );
}
