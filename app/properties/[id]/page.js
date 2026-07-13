import Navbar from '../../../components/Navbar';
import Gallery from '../../../components/Gallery';
import { properties, getProperty } from '../../../data/properties';
import { notFound } from 'next/navigation';

// Pre-builds a real, separate HTML page for every property at deploy time — this is
// the main SEO/performance advantage over the single-file version.
export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

function priceFmt(n) {
  return n.toLocaleString('fr-FR');
}

export default function PropertyPage({ params }) {
  const p = getProperty(params.id);
  if (!p) return notFound();

  return (
    <main>
      <Navbar />
      <div className="pt-28 max-w-3xl mx-auto px-5 md:px-8 pb-20">
        <Gallery images={p.images} title={p.title} />
        <p className="text-sm gold-text italic mb-2">{p.type === 'sale' ? 'للبيع' : 'للكراء'}</p>
        <h1 className="font-display text-3xl mb-2">{p.title}</h1>
        <p className="gold-text text-xl mb-6">{priceFmt(p.price)} دج</p>
        <p className="text-stone-400 leading-relaxed mb-8">{p.desc}</p>
        <div className="grid grid-cols-3 gap-4 text-center text-sm">
          <div className="bg-surface2 rounded-lg py-3">
            <p className="font-display text-lg gold-text">{p.area}</p>
            <p className="text-xs text-stone-500">م²</p>
          </div>
          <div className="bg-surface2 rounded-lg py-3">
            <p className="font-display text-lg gold-text">{p.rooms}</p>
            <p className="text-xs text-stone-500">غرف</p>
          </div>
          <div className="bg-surface2 rounded-lg py-3">
            <p className="font-display text-lg gold-text">{p.city}</p>
            <p className="text-xs text-stone-500">الولاية</p>
          </div>
        </div>
      </div>
    </main>
  );
}
