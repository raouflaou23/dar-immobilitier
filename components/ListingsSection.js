'use client';

import { useState, useMemo } from 'react';
import PropertyCard from './PropertyCard';

const statusLabel = { available: 'متاح', negotiating: 'قيد التفاوض', closed: 'تم البيع/الكراء' };

export default function ListingsSection({ properties }) {
  const [type, setType] = useState('all');
  const [city, setCity] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [search, setSearch] = useState('');

  const cities = useMemo(() => [...new Set(properties.map((p) => p.city))], [properties]);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (type !== 'all' && p.type !== type) return false;
      if (city !== 'all' && p.city !== city) return false;
      if (priceRange !== 'all') {
        const [min, max] = priceRange.split('-').map(Number);
        if (p.price < min || p.price > max) return false;
      }
      if (search.trim()) {
        const term = search.trim().toLowerCase();
        const haystack = `${p.title} ${p.city} ${p.desc}`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });
  }, [properties, type, city, priceRange, search]);

  function clearFilters() {
    setType('all');
    setCity('all');
    setPriceRange('all');
    setSearch('');
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث عن حي، نوع عقار..."
          className="rounded-full px-4 py-2 text-sm flex-1 min-w-[200px] bg-surface2 border hairline"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="rounded-full px-4 py-2 text-sm bg-surface2 border hairline"
        >
          <option value="all">كل الأنواع</option>
          <option value="sale">للبيع</option>
          <option value="rent">للكراء</option>
        </select>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="rounded-full px-4 py-2 text-sm bg-surface2 border hairline"
        >
          <option value="all">كل الولايات</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
          className="rounded-full px-4 py-2 text-sm bg-surface2 border hairline"
        >
          <option value="all">كل الأسعار</option>
          <option value="0-10000000">أقل من 10M دج</option>
          <option value="10000000-25000000">10M - 25M دج</option>
          <option value="25000000-999999999">أكثر من 25M دج</option>
        </select>
      </div>
      <button onClick={clearFilters} className="text-xs gold-text mb-8">
        إلغاء كل الفلاتر
      </button>

      {filtered.length === 0 ? (
        <p className="text-stone-500 text-center py-16">لا توجد نتائج مطابقة</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <PropertyCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </div>
  );
}
