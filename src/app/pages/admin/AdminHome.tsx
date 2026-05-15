import { Link } from 'react-router';
import { Package, FileText, Briefcase, TrendingUp } from 'lucide-react';

export function AdminHome() {
  const cards = [
    {
      title: 'Peralatan',
      icon: Package,
      link: '/admin/equipment',
      color: 'from-blue-500 to-blue-600',
      description: 'Kelola katalog peralatan sewa'
    },
    {
      title: 'Blog Posts',
      icon: FileText,
      link: '/admin/blog',
      color: 'from-green-500 to-green-600',
      description: 'Tulis dan edit artikel blog'
    },
    {
      title: 'Lowongan Karir',
      icon: Briefcase,
      link: '/admin/careers',
      color: 'from-purple-500 to-purple-600',
      description: 'Posting dan kelola lowongan kerja'
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0A1F3C] mb-2">Dashboard Admin</h1>
        <p className="text-[#0A1F3C]/70">Selamat datang di admin dashboard Ayudha Event</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <Link
            key={card.link}
            to={card.link}
            className="bg-white border border-[#DC2626]/10 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
              <card.icon className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl font-bold text-[#0A1F3C] mb-2">{card.title}</h2>
            <p className="text-sm text-[#0A1F3C]/70">{card.description}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 bg-gradient-to-br from-[#DC2626] to-[#991B1B] rounded-2xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">Panduan Cepat</h2>
        <ul className="space-y-3 text-white/90">
          <li className="flex items-start gap-2">
            <span className="font-bold">•</span>
            <span>Gunakan menu di sidebar untuk mengakses berbagai fitur management</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold">•</span>
            <span>Semua perubahan akan langsung tersimpan ke database Supabase</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold">•</span>
            <span>Untuk upload gambar, gunakan URL gambar dari layanan hosting eksternal</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
