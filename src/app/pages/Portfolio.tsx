import { useState } from "react";
import { Link } from "react-router";
import { Calendar, MapPin } from "lucide-react";

type EventType = "Semua" | "Pernikahan" | "Korporat" | "Ulang Tahun" | "Outdoor";

interface PortfolioEvent {
  name: string;
  type: EventType;
  location: string;
  year: number;
}

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<EventType>("Semua");

  const filters: EventType[] = ["Semua", "Pernikahan", "Korporat", "Ulang Tahun", "Outdoor"];

  const events: PortfolioEvent[] = [
    {
      name: "Pernikahan Megah Sarah & Michael",
      type: "Pernikahan",
      location: "Bandung",
      year: 2026,
    },
    {
      name: "Resepsi Pernikahan Royal Garden",
      type: "Pernikahan",
      location: "Jakarta",
      year: 2025,
    },
    {
      name: "Upacara Pernikahan Outdoor",
      type: "Pernikahan",
      location: "Bogor",
      year: 2025,
    },
    {
      name: "Gathering Tahunan PT Maju Jaya",
      type: "Korporat",
      location: "Bandung Convention Center",
      year: 2026,
    },
    {
      name: "Tech Summit Indonesia 2025",
      type: "Korporat",
      location: "Jakarta",
      year: 2025,
    },
    {
      name: "Perayaan HUT Perusahaan",
      type: "Korporat",
      location: "Bandung",
      year: 2025,
    },
    {
      name: "Pesta Ulang Tahun Sweet 17",
      type: "Ulang Tahun",
      location: "Bandung",
      year: 2026,
    },
    {
      name: "Perayaan Ulang Tahun Emas",
      type: "Ulang Tahun",
      location: "Cimahi",
      year: 2025,
    },
    {
      name: "Festival Musik Bandung",
      type: "Outdoor",
      location: "Dago Pakar",
      year: 2025,
    },
    {
      name: "Festival Kuliner Weekend",
      type: "Outdoor",
      location: "Bandung",
      year: 2025,
    },
    {
      name: "Gala Malam Amal",
      type: "Korporat",
      location: "Grand Hotel Bandung",
      year: 2026,
    },
    {
      name: "Upacara Pernikahan Tradisional",
      type: "Pernikahan",
      location: "Yogyakarta",
      year: 2026,
    },
  ];

  const filteredEvents =
    activeFilter === "Semua"
      ? events
      : events.filter((event) => event.type === activeFilter);

  const eventColors = {
    Pernikahan: "from-pink-100 to-purple-100",
    Korporat: "from-blue-100 to-indigo-100",
    "Ulang Tahun": "from-yellow-100 to-orange-100",
    Outdoor: "from-green-100 to-teal-100",
    Semua: "from-[#F87171]/20 to-[#DC2626]/20",
  };

  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F3C] mb-4">
            Acara yang Telah Kami Wujudkan
          </h1>
          <p className="text-[#0A1F3C]/70 text-lg">
            Menampilkan keahlian kami di berbagai perayaan
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                activeFilter === filter
                  ? "bg-[#DC2626] text-white shadow-lg shadow-[#DC2626]/20"
                  : "bg-[#FEF2F2] text-[#0A1F3C] hover:bg-[#F87171]/20"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredEvents.map((event, index) => (
            <div
              key={index}
              className="group bg-white border border-[#DC2626]/10 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-[#DC2626]/10 transition-all hover:-translate-y-1 cursor-pointer"
            >
              {/* Image Placeholder */}
              <div
                className={`h-56 bg-gradient-to-br ${
                  eventColors[event.type]
                } flex items-center justify-center relative overflow-hidden`}
              >
                <div className="text-7xl opacity-30">🎉</div>
                {/* Year Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-[#DC2626]">
                  {event.year}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Event Type Badge */}
                <div className="inline-block px-3 py-1 bg-[#F87171]/10 text-[#DC2626] rounded-full text-xs font-medium mb-3">
                  {event.type}
                </div>

                {/* Event Name */}
                <h3 className="font-semibold text-lg text-[#0A1F3C] mb-3 group-hover:text-[#DC2626] transition-colors">
                  {event.name}
                </h3>

                {/* Location */}
                <div className="flex items-center gap-2 text-sm text-[#0A1F3C]/60">
                  <MapPin className="w-4 h-4" />
                  <span>{event.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-[#DC2626] to-[#991B1B] rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Bergabung dengan 500+ Klien Puas
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Siap membuat acara Anda tak terlupakan? Mari ciptakan sesuatu yang luar biasa bersama.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3.5 bg-white text-[#DC2626] rounded-xl font-medium hover:bg-[#FEF2F2] transition-all shadow-lg"
          >
            Hubungi Kami
          </Link>
        </div>
      </div>
    </div>
  );
}
