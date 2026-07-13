import Navbar from '../components/Navbar';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';

export default function HomePage() {
  const featured = properties.filter((p) => p.featured);

  return (
    <main>
      <Navbar />

      {/* HERO */}
      <section className="relative pt-20 min-h-[80vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
            className="w-full h-full object-cover opacity-40"
            alt=""
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(20,18,15,0.55) 0%, rgba(20,18,15,0.75) 60%, #14120F 100%)',
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-8 pb-16 md:pb-24 w-full">
          <p className="text-sm mb-4 tracking-widest gold-text italic">عقارات مختارة بعناية</p>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.1] max-w-3xl">
            نمتلك ذوق العقار الاستثنائي
          </h1>
          <p className="mt-6 max-w-xl text-stone-300 text-base md:text-lg">
            بيع، كراء، وإدارة أملاك بمعايير راقية — نرافقكم من أول زيارة إلى تسليم المفاتيح.
          </p>
          <a
            href="#listings"
            className="mt-8 inline-block btn-gold px-7 py-3.5 rounded-full text-sm font-medium"
          >
            تصفح العقارات
          </a>
        </div>
      </section>

      {/* FEATURED */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <p className="text-sm mb-2 gold-text italic">الأبرز هذا الأسبوع</p>
        <h2 className="font-display text-3xl md:text-4xl mb-10">عقارات مميزة</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((p) => (
            <PropertyCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* ALL LISTINGS */}
      <section id="listings" className="max-w-7xl mx-auto px-5 md:px-8 py-20">
        <p className="text-sm mb-2 gold-text italic">المعروض حاليا</p>
        <h2 className="font-display text-3xl md:text-4xl mb-10">كل العقارات</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((p) => (
            <PropertyCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="border-t hairline">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-20">
          <p className="text-sm mb-2 gold-text italic">تواصل معنا</p>
          <h2 className="font-display text-3xl md:text-4xl mb-4">لنبدأ مشروعكم العقاري</h2>
          <p className="text-stone-400 mb-2">✆ +213 555 00 00 00</p>
          <p className="text-stone-400">✉ contact@dar-immobilier.dz</p>
        </div>
      </section>

      <footer className="border-t hairline">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-8 text-xs text-stone-500 text-center">
          © 2026 الدار العقارية. جميع الحقوق محفوظة.
        </div>
      </footer>
    </main>
  );
}
