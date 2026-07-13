import './globals.css';

export const metadata = {
  title: 'الدار العقارية — Dar Immobilier',
  description: 'بيع، كراء، وإدارة أملاك بمعايير راقية في الجزائر.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600&family=Tajawal:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Tajawal', sans-serif" }}>{children}</body>
    </html>
  );
}
