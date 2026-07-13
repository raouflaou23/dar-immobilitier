import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-surface/95 border-b hairline backdrop-blur">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border hairline flex items-center justify-center">
            <span className="font-display gold-text text-lg">D</span>
          </div>
          <div>
            <p className="font-display text-lg leading-none">الدار العقارية</p>
            <p className="text-[10px] tracking-[0.25em] text-stone-400 uppercase">Immobilier</p>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm">
          <Link href="/#listings" className="hover:text-white/70">العقارات</Link>
          <Link href="/#contact" className="hover:text-white/70">اتصل بنا</Link>
        </nav>
        <Link href="/#contact" className="btn-gold text-xs px-4 py-2 rounded-full font-medium">
          تواصل معنا
        </Link>
      </div>
    </header>
  );
}
