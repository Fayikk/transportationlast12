import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex-grow bg-gray-50 flex flex-col">
      <div className="bg-gray-800 text-white px-6 py-3 flex items-center gap-6 shadow-sm">
        <Link href="/admin" className="font-semibold text-gray-200 hover:text-white transition">
          Admin Panel
        </Link>
        <span className="text-gray-600">|</span>
        <Link href="/admin/qr-maneger" className="text-sm text-gray-300 hover:text-white transition">
          QR Kod Yöneticisi
        </Link>
      </div>
      <div className="flex-grow">
        {children}
      </div>
    </div>
  );
}