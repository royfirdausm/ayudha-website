import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { projectId, publicAnonKey } from "../../utils/supabase/info";

type Category = "Semua" | "Kursi" | "Tenda" | "Panggung" | "Rigging" | "Pembatas" | "Lighting" | "AC" | "Fan" | "Flooring" | "Meja" | "Sound" | "Genset" | "Partisi" | "Multimedia" | "Podium" | "Produksi" | "Listrik" | "Dekorasi" | "Fasilitas" | "Komunikasi";

interface EquipmentItem {
  id?: string;
  name: string;
  category: Category;
  description: string;
  price?: string;
  image?: string;
}

export function Equipment() {
  const [activeCategory, setActiveCategory] = useState<Category>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [equipment, setEquipment] = useState<EquipmentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const itemsPerPage = 12;

  const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-9cd2c54d`;

  // Fetch equipment from backend
  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const response = await fetch(`${serverUrl}/equipment`, {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        });
        const data = await response.json();
        setEquipment(data.equipments || []);
      } catch (error) {
        console.error('Failed to fetch equipment:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEquipment();
  }, []);

  const categories: Category[] = [
    "Semua",
    "Kursi",
    "Tenda",
    "Panggung",
    "Rigging",
    "Pembatas",
    "Lighting",
    "AC",
    "Fan",
    "Flooring",
    "Meja",
    "Sound",
    "Genset",
    "Partisi",
    "Multimedia",
    "Podium",
    "Produksi",
    "Listrik",
    "Dekorasi",
    "Fasilitas",
    "Komunikasi",
  ];

  // Get count for each category
  const getCategoryCount = (category: Category) => {
    if (category === "Semua") return equipment.length;
    return equipment.filter((item) => item.category === category).length;
  };

  // Filter by category and search query
  const filteredEquipment = equipment.filter((item) => {
    const matchesCategory = activeCategory === "Semua" || item.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredEquipment.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentEquipment = filteredEquipment.slice(startIndex, endIndex);

  // Reset to page 1 when category or search changes
  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="py-16 bg-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-[#DC2626] border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-[#0A1F3C]/70">Memuat peralatan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F3C] mb-4">
            Katalog Peralatan Kami
          </h1>
          <div className="w-24 h-1 bg-[#DC2626] mx-auto rounded-full" />
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0A1F3C]/40" />
            <input
              type="text"
              placeholder="Cari peralatan..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Filter Tabs with Counts */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-[#DC2626] text-white shadow-lg shadow-[#DC2626]/20"
                  : "bg-[#FEF2F2] text-[#0A1F3C] hover:bg-[#F87171]/20"
              }`}
            >
              {category} ({getCategoryCount(category)})
            </button>
          ))}
        </div>

        {/* Equipment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {currentEquipment.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-[#DC2626]/10 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-[#DC2626]/10 transition-all hover:-translate-y-1"
            >
              {/* Image */}
              <div className="h-48 bg-gradient-to-br from-[#F87171]/20 to-[#DC2626]/20 flex items-center justify-center overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-5xl text-[#DC2626]/30">📦</div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                {/* Category Badge */}
                <div className="inline-block px-2 py-1 bg-[#F87171]/10 text-[#DC2626] rounded-full text-xs font-medium mb-2">
                  {item.category}
                </div>

                {/* Name */}
                <h3 className="font-semibold text-base text-[#0A1F3C] mb-1">
                  {item.name}
                </h3>

                {/* Price */}
                {item.price && (
                  <div className="text-[#DC2626] font-bold text-sm mb-2">
                    {item.price}
                  </div>
                )}

                {/* Description */}
                <p className="text-xs text-[#0A1F3C]/70 mb-3 leading-relaxed line-clamp-2">
                  {item.description}
                </p>

                {/* Button */}
                <Link
                  to="/contact"
                  className="block w-full text-center px-4 py-2 bg-[#DC2626] text-white rounded-xl text-sm font-medium hover:bg-[#991B1B] transition-colors"
                >
                  Minta Penawaran
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mb-12">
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

        {/* Empty State */}
        {filteredEquipment.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[#0A1F3C]/50 text-lg">
              Tidak ada peralatan yang ditemukan.
            </p>
          </div>
        )}

        {/* Rental Notes */}
        <div className="bg-[#FEF2F2] rounded-2xl p-8 border border-[#DC2626]/10">
          <h3 className="font-bold text-xl text-[#0A1F3C] mb-4">Catatan Penting</h3>
          <ul className="space-y-3 text-sm text-[#0A1F3C]/80">
            <li className="flex items-start gap-2">
              <span className="text-[#DC2626] font-bold">•</span>
              <span><strong>Minimum Sewa:</strong> 1 hari (24 jam). Perhitungan sewa dimulai dari barang keluar hingga barang kembali.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#DC2626] font-bold">•</span>
              <span><strong>Harga:</strong> Harga dapat berubah sewaktu-waktu. Hubungi kami untuk penawaran terbaru dan paket bundling.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#DC2626] font-bold">•</span>
              <span><strong>Pengiriman & Setup:</strong> Biaya pengiriman dan setup dihitung terpisah berdasarkan lokasi acara.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#DC2626] font-bold">•</span>
              <span><strong>Deposit:</strong> Diperlukan deposit untuk pemesanan peralatan tertentu.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#DC2626] font-bold">•</span>
              <span><strong>Booking:</strong> Disarankan melakukan booking minimal 1 minggu sebelum acara untuk ketersediaan terbaik.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
