import { Link } from "react-router";
import { useState } from "react";
import { Users, Award, TrendingUp, MapPin, Calendar, ChevronLeft, ChevronRight } from "lucide-react";

type JobCategory = "Semua" | "Teknis" | "Koordinasi" | "Logistik" | "Marketing" | "Administrasi";

interface Job {
  title: string;
  type: string;
  location: string;
  category: JobCategory;
  deadline: string;
  description: string;
}

export function Career() {
  const [activeCategory, setActiveCategory] = useState<JobCategory>("Semua");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const categories: JobCategory[] = ["Semua", "Teknis", "Koordinasi", "Logistik", "Marketing", "Administrasi"];

  const jobs: Job[] = [
    {
      title: "Teknisi Lapangan",
      type: "Full-time",
      location: "Bandung",
      category: "Teknis",
      deadline: "30 Juni 2026",
      description: "Bergabung dengan tim instalasi kami untuk memasang dan merawat peralatan acara. Membutuhkan kebugaran fisik dan kemampuan teknis.",
    },
    {
      title: "Koordinator Acara",
      type: "Full-time",
      location: "Bandung",
      category: "Koordinasi",
      deadline: "15 Juni 2026",
      description: "Mengelola logistik acara, hubungan klien, dan koordinasi di lokasi. Diperlukan kemampuan organisasi yang kuat.",
    },
    {
      title: "Supir Logistik",
      type: "Full-time",
      location: "Bandung",
      category: "Logistik",
      deadline: "25 Mei 2026",
      description: "Mengangkut peralatan dengan aman ke lokasi acara. Diperlukan SIM A/B yang valid dan catatan mengemudi yang baik.",
    },
    {
      title: "Spesialis Marketing",
      type: "Part-time",
      location: "Remote",
      category: "Marketing",
      deadline: "20 Juni 2026",
      description: "Mengembangkan kampanye marketing, mengelola media sosial, dan membuat konten untuk mempromosikan layanan kami.",
    },
    {
      title: "Teknisi Sound System",
      type: "Full-time",
      location: "Bandung",
      category: "Teknis",
      deadline: "10 Juni 2026",
      description: "Menangani setup dan operasional sound system untuk berbagai acara. Pengalaman dengan mixer dan speaker system diperlukan.",
    },
    {
      title: "Teknisi Lighting",
      type: "Full-time",
      location: "Bandung",
      category: "Teknis",
      deadline: "10 Juni 2026",
      description: "Setup dan programming lighting untuk acara. Familiar dengan DMX controller dan moving head.",
    },
    {
      title: "Asisten Koordinator",
      type: "Full-time",
      location: "Bandung",
      category: "Koordinasi",
      deadline: "5 Juni 2026",
      description: "Membantu koordinator senior dalam mengelola berbagai aspek acara. Fresh graduate welcome.",
    },
    {
      title: "Admin Warehouse",
      type: "Full-time",
      location: "Bandung",
      category: "Administrasi",
      deadline: "15 Juni 2026",
      description: "Mengelola inventory peralatan, dokumentasi, dan administrasi gudang.",
    },
    {
      title: "Social Media Specialist",
      type: "Part-time",
      location: "Remote",
      category: "Marketing",
      deadline: "1 Juli 2026",
      description: "Mengelola akun social media perusahaan, membuat konten engaging, dan meningkatkan brand awareness.",
    },
  ];

  const values = [
    {
      icon: Users,
      title: "Kerja Sama Tim",
      description: "Kami percaya pada kolaborasi dan saling mendukung untuk memberikan hasil luar biasa bagi klien kami.",
    },
    {
      icon: Award,
      title: "Integritas",
      description: "Kami beroperasi dengan kejujuran dan transparansi, membangun kepercayaan dengan klien dan anggota tim.",
    },
    {
      icon: TrendingUp,
      title: "Keunggulan",
      description: "Kami berusaha mencapai standar tertinggi dalam segala hal yang kami lakukan, dari kualitas peralatan hingga layanan pelanggan.",
    },
  ];

  // Filter jobs
  const filteredJobs = activeCategory === "Semua"
    ? jobs
    : jobs.filter(job => job.category === activeCategory);

  // Pagination
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentJobs = filteredJobs.slice(startIndex, startIndex + itemsPerPage);

  // Reset to page 1 when category changes
  const handleCategoryChange = (category: JobCategory) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F3C] mb-4">
            Bergabung dengan Tim Ayudha
          </h1>
          <p className="text-[#0A1F3C]/70 text-lg max-w-2xl mx-auto">
            Kami mencari orang-orang bersemangat untuk membantu kami menciptakan acara luar biasa
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-[#DC2626] text-white shadow-lg shadow-[#DC2626]/20"
                  : "bg-[#FEF2F2] text-[#0A1F3C] hover:bg-[#F87171]/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Job Listings */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-[#0A1F3C] mb-8">
            Posisi yang Tersedia ({filteredJobs.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {currentJobs.map((job, index) => (
              <div
                key={index}
                className="bg-white border border-[#DC2626]/10 rounded-2xl p-6 hover:shadow-xl hover:shadow-[#DC2626]/10 transition-all hover:-translate-y-1"
              >
                {/* Job Title */}
                <h3 className="font-bold text-xl text-[#0A1F3C] mb-3">
                  {job.title}
                </h3>

                {/* Job Meta */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-[#DC2626] text-white rounded-full text-xs font-medium">
                    {job.type}
                  </span>
                  <span className="px-3 py-1 bg-[#FEF2F2] text-[#0A1F3C] rounded-full text-xs font-medium flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {job.location}
                  </span>
                  <span className="px-3 py-1 bg-[#F87171]/10 text-[#DC2626] rounded-full text-xs font-medium">
                    {job.category}
                  </span>
                </div>

                {/* Deadline */}
                <div className="flex items-center gap-2 text-sm text-[#0A1F3C]/60 mb-4">
                  <Calendar className="w-4 h-4" />
                  <span>Deadline: {job.deadline}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-[#0A1F3C]/70 mb-6 leading-relaxed">
                  {job.description}
                </p>

                {/* Apply Button */}
                <Link
                  to="/contact"
                  className="inline-block w-full text-center px-4 py-2.5 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-colors"
                >
                  Lamar Sekarang
                </Link>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg bg-[#FEF2F2] text-[#0A1F3C] hover:bg-[#F87171]/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    currentPage === i + 1
                      ? "bg-[#DC2626] text-white"
                      : "bg-[#FEF2F2] text-[#0A1F3C] hover:bg-[#F87171]/20"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg bg-[#FEF2F2] text-[#0A1F3C] hover:bg-[#F87171]/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Our Culture Section */}
        <div className="bg-[#FEF2F2] rounded-3xl p-12">
          <h2 className="text-3xl font-bold text-[#0A1F3C] mb-4 text-center">
            Budaya Kami
          </h2>
          <p className="text-[#0A1F3C]/70 text-center mb-12 max-w-2xl mx-auto">
            Nilai-nilai inti ini memandu bagaimana kami bekerja bersama dan melayani klien kami
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#F87171] flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-xl text-[#0A1F3C] mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-[#0A1F3C]/70 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-16 bg-gradient-to-br from-[#DC2626] to-[#991B1B] rounded-3xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-6 text-center">Mengapa Bekerja Dengan Kami?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm">✓</span>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Gaji Kompetitif</h4>
                <p className="text-white/80 text-sm">
                  Kompensasi yang adil berdasarkan pengalaman dan kinerja
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm">✓</span>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Asuransi Kesehatan</h4>
                <p className="text-white/80 text-sm">
                  Perlindungan kesehatan komprehensif untuk Anda dan keluarga
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm">✓</span>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Pengembangan Karir</h4>
                <p className="text-white/80 text-sm">
                  Jalur yang jelas untuk kemajuan dan pengembangan keterampilan
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white text-sm">✓</span>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Jadwal Fleksibel</h4>
                <p className="text-white/80 text-sm">
                  Keseimbangan kehidupan kerja dengan jam kerja yang wajar
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
