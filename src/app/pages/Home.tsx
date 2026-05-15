import { Link } from "react-router";
import { Tent, Truck, Wrench, Package, Star } from "lucide-react";
import { HeroSlideshow } from "../components/HeroSlideshow";

export function Home() {
  const features = [
    {
      icon: Tent,
      title: "Ragam Peralatan Lengkap",
      description: "Dari tenda hingga sound system, kami punya semua yang Anda butuhkan",
    },
    {
      icon: Truck,
      title: "Pengiriman Tepat Waktu",
      description: "Logistik andal memastikan acara Anda dimulai sesuai jadwal",
    },
    {
      icon: Wrench,
      title: "Pemasangan Profesional",
      description: "Tim ahli menangani instalasi dan pembongkaran",
    },
    {
      icon: Package,
      title: "Paket Fleksibel",
      description: "Paket khusus disesuaikan dengan kebutuhan acara Anda",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Wijaya",
      company: "Wedding Planner di Elegant Events",
      rating: 5,
      quote: "Ayudha Event mengubah pernikahan outdoor kami menjadi pengalaman yang magis. Tenda-tendanya sempurna dan tim mereka sangat profesional.",
    },
    {
      name: "Budi Santoso",
      company: "Manajer Acara Korporat di PT Maju Jaya",
      rating: 5,
      quote: "Kami sudah bekerja sama dengan Ayudha Event untuk berbagai acara perusahaan. Kualitas peralatan dan ketepatan waktu mereka tidak pernah mengecewakan.",
    },
    {
      name: "Linda Chen",
      company: "Event Coordinator di Grand Hotel Bandung",
      rating: 5,
      quote: "Partner sewa terbaik yang pernah kami miliki. Dari sound system hingga furniture elegan, semuanya melebihi ekspektasi kami.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-white via-[#FEF2F2] to-white py-20 md:py-32 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-[52px] font-bold text-[#0A1F3C] leading-tight mb-6">
              Buat Acara Anda Tak Terlupakan
            </h1>
            <p className="text-lg md:text-xl text-[#0A1F3C]/70 mb-8 leading-relaxed">
              Sewa peralatan pesta premium — tenda, pencahayaan, sound, meja & lainnya — untuk pernikahan, acara perusahaan, dan perayaan di seluruh Indonesia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/equipment"
                className="px-8 py-3.5 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all hover:shadow-lg hover:shadow-[#DC2626]/20"
              >
                Lihat Peralatan
              </Link>
              <Link
                to="/portfolio"
                className="px-8 py-3.5 bg-white text-[#DC2626] border-2 border-[#DC2626] rounded-xl font-medium hover:bg-[#FEF2F2] transition-all"
              >
                Lihat Portofolio
              </Link>
            </div>
          </div>

          {/* Decorative graphic */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#F87171]/5 rounded-full blur-3xl -z-10" />
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl border border-[#DC2626]/10 hover:shadow-lg hover:shadow-[#DC2626]/10 transition-all hover:-translate-y-1 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F87171] flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-[#0A1F3C] mb-2">{feature.title}</h3>
                <p className="text-sm text-[#0A1F3C]/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#DC2626] py-12">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">500+</div>
              <div className="text-white/80 text-sm">Acara Terkelola</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">200+</div>
              <div className="text-white/80 text-sm">Item Peralatan</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">10+</div>
              <div className="text-white/80 text-sm">Tahun Pengalaman</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">98%</div>
              <div className="text-white/80 text-sm">Kepuasan Klien</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Slideshow */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F3C] mb-4">
              Galeri Peralatan Kami
            </h2>
            <p className="text-[#0A1F3C]/70">
              Lihat koleksi peralatan premium untuk berbagai jenis acara
            </p>
          </div>
          <HeroSlideshow />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#FEF2F2]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F3C] mb-4">
              Kata Klien Kami
            </h2>
            <p className="text-[#0A1F3C]/70">
              Dipercaya oleh ratusan klien puas di seluruh Indonesia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#DC2626] text-[#DC2626]" />
                  ))}
                </div>
                <p className="text-[#0A1F3C]/80 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="font-semibold text-[#0A1F3C]">{testimonial.name}</div>
                  <div className="text-sm text-[#0A1F3C]/60">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A1F3C] mb-6">
            Siap Memulai Perencanaan?
          </h2>
          <p className="text-[#0A1F3C]/70 mb-8 max-w-2xl mx-auto">
            Mari ciptakan pengalaman tak terlupakan bersama. Hubungi tim kami hari ini.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3.5 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all hover:shadow-lg hover:shadow-[#DC2626]/20"
          >
            Hubungi Kami Sekarang
          </Link>
        </div>
      </section>
    </div>
  );
}
