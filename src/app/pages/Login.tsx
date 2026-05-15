import { useNavigate } from 'react-router';
import { Shield, User, ArrowRight } from 'lucide-react';
import logoImg from '../../imports/grok-image-83e4602d-4ece-4722-9c31-f84a74758de6.png';

export function Login() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FEF2F2] via-white to-[#FEF2F2] flex items-center justify-center px-6">
      <div className="max-w-4xl w-full">
        {/* Logo & Header */}
        <div className="text-center mb-12">
          <img src={logoImg} alt="Ayudha Event" className="h-12 mx-auto mb-6" />
          <h1 className="text-4xl font-bold text-[#0A1F3C] mb-3">
            Selamat Datang
          </h1>
          <p className="text-[#0A1F3C]/70 text-lg">
            Pilih tipe login untuk melanjutkan
          </p>
        </div>

        {/* Login Options */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Administrator Login */}
          <button
            onClick={() => navigate('/admin/login')}
            className="group relative bg-white border-2 border-[#DC2626]/20 rounded-3xl p-8 hover:border-[#DC2626] hover:shadow-2xl hover:shadow-[#DC2626]/20 transition-all duration-300 hover:-translate-y-2"
          >
            <div className="absolute top-6 right-6">
              <ArrowRight className="w-6 h-6 text-[#DC2626] transform group-hover:translate-x-2 transition-transform" />
            </div>

            <div className="flex flex-col items-center text-center">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-[#DC2626] to-[#991B1B] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-10 h-10 text-white" />
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-[#0A1F3C] mb-3">
                Administrator
              </h2>

              {/* Description */}
              <p className="text-[#0A1F3C]/70 mb-6">
                Kelola peralatan, blog, karir, dan pengaturan sistem
              </p>

              {/* Features */}
              <div className="space-y-2 text-left w-full">
                <div className="flex items-center gap-2 text-sm text-[#0A1F3C]/60">
                  <div className="w-1.5 h-1.5 bg-[#DC2626] rounded-full"></div>
                  <span>Manajemen Peralatan</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#0A1F3C]/60">
                  <div className="w-1.5 h-1.5 bg-[#DC2626] rounded-full"></div>
                  <span>Kelola Blog & Artikel</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#0A1F3C]/60">
                  <div className="w-1.5 h-1.5 bg-[#DC2626] rounded-full"></div>
                  <span>Manajemen Lowongan Karir</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#0A1F3C]/60">
                  <div className="w-1.5 h-1.5 bg-[#DC2626] rounded-full"></div>
                  <span>Full Access Control</span>
                </div>
              </div>

              {/* Button */}
              <div className="mt-8 w-full px-6 py-3 bg-[#DC2626] text-white rounded-xl font-medium group-hover:bg-[#991B1B] transition-colors">
                Login sebagai Admin
              </div>
            </div>
          </button>

          {/* User Login */}
          <button
            onClick={() => navigate('/user/login')}
            className="group relative bg-white border-2 border-[#0A1F3C]/10 rounded-3xl p-8 hover:border-[#0A1F3C] hover:shadow-2xl hover:shadow-[#0A1F3C]/10 transition-all duration-300 hover:-translate-y-2"
          >
            <div className="absolute top-6 right-6">
              <ArrowRight className="w-6 h-6 text-[#0A1F3C] transform group-hover:translate-x-2 transition-transform" />
            </div>

            <div className="flex flex-col items-center text-center">
              {/* Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-[#0A1F3C] to-[#1E3A5F] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <User className="w-10 h-10 text-white" />
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-[#0A1F3C] mb-3">
                User
              </h2>

              {/* Description */}
              <p className="text-[#0A1F3C]/70 mb-6">
                Akses untuk melihat pemesanan dan riwayat transaksi Anda
              </p>

              {/* Features */}
              <div className="space-y-2 text-left w-full">
                <div className="flex items-center gap-2 text-sm text-[#0A1F3C]/60">
                  <div className="w-1.5 h-1.5 bg-[#0A1F3C] rounded-full"></div>
                  <span>Lihat Katalog Peralatan</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#0A1F3C]/60">
                  <div className="w-1.5 h-1.5 bg-[#0A1F3C] rounded-full"></div>
                  <span>Riwayat Pemesanan</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#0A1F3C]/60">
                  <div className="w-1.5 h-1.5 bg-[#0A1F3C] rounded-full"></div>
                  <span>Status Transaksi</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[#0A1F3C]/60">
                  <div className="w-1.5 h-1.5 bg-[#0A1F3C] rounded-full"></div>
                  <span>Profil & Pengaturan</span>
                </div>
              </div>

              {/* Button */}
              <div className="mt-8 w-full px-6 py-3 bg-[#0A1F3C] text-white rounded-xl font-medium group-hover:bg-[#1E3A5F] transition-colors">
                Login sebagai User
              </div>
            </div>
          </button>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <button
            onClick={() => navigate('/')}
            className="text-[#0A1F3C]/60 hover:text-[#DC2626] transition-colors text-sm"
          >
            ← Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
}
