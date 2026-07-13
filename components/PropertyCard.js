import Link from 'next/link';
import Image from 'next/image';

function priceFmt(n) {
  return n.toLocaleString('fr-FR');
}

const statusColor = { available: '#5FBE7A', negotiating: '#E0B84A', closed: '#B0554A' };
const statusLabel = { available: 'متاح', negotiating: 'قيد التفاوض', closed: 'تم البيع/الكراء' };

export default function PropertyCard({ p }) {
  return (
    <Link
      href={`/properties/${p.id}`}
      className="block bg-surface border hairline rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-gold transition-transform duration-300"
    >
      <div className="relative h-56 w-full">
        <Image src={p.images[0]} alt={p.title} fill className="object-cover" />
        <span className="absolute top-4 right-4 btn-gold text-[11px] px-3 py-1 rounded-full font-medium">
          {p.type === 'sale' ? 'للبيع' : 'للكراء'}
        </span>
        <span className="absolute bottom-4 right-4 bg-surface2/90 backdrop-blur text-[11px] px-3 py-1 rounded-full font-medium flex items-center gap-1.5">
          <span
            className="w-[7px] h-[7px] rounded-full inline-block"
            style={{ background: statusColor[p.status] }}
          />
          {statusLabel[p.status]}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg mb-1">{p.title}</h3>
        <p className="text-stone-500 text-xs mb-3">
          {p.city} · {p.area}م² · {p.rooms} غرف
        </p>
        <p className="gold-text font-display text-xl">
          {priceFmt(p.price)} {p.type === 'rent' ? 'دج/شهر' : 'دج'}
        </p>
      </div>
    </Link>
  );
}
