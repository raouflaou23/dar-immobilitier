export const properties = [
  {
    id: 'p1',
    title: 'شقة فاخرة إطلالة بحرية',
    type: 'sale',
    city: 'الجزائر العاصمة',
    status: 'available',
    featured: true,
    price: 22000000,
    area: 145,
    rooms: 4,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop',
    ],
    desc: 'شقة راقية بإطلالة بانورامية على البحر، تشطيبات فاخرة، مصعد خاص، بالقرب من المدارس والمرافق.',
  },
  {
    id: 'p2',
    title: 'فيلا عصرية بحديقة خاصة',
    type: 'sale',
    city: 'وهران',
    status: 'negotiating',
    featured: true,
    price: 38000000,
    area: 320,
    rooms: 6,
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop',
    ],
    desc: 'فيلا مستقلة بتصميم عصري، حديقة واسعة، مسبح خاص، وموقف لسيارتين.',
  },
  {
    id: 'p3',
    title: 'شقة للكراء وسط المدينة',
    type: 'rent',
    city: 'قسنطينة',
    status: 'available',
    featured: false,
    price: 65000,
    area: 90,
    rooms: 3,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop',
    ],
    desc: 'شقة مفروشة بالكامل، قريبة من المرافق العامة، مناسبة للعائلات والموظفين.',
  },
  {
    id: 'p4',
    title: 'مكتب تجاري راقٍ',
    type: 'rent',
    city: 'عنابة',
    status: 'available',
    featured: true,
    price: 90000,
    area: 110,
    rooms: 2,
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop',
    ],
    desc: 'مساحة مكتبية بموقع استراتيجي وسط المدينة، مناسبة للشركات الناشئة.',
  },
];

export function getProperty(id) {
  return properties.find((p) => p.id === id);
}
