import { Link } from "react-router";
import { Handshake, Users, Building2, CheckCircle } from "lucide-react";

export function Partnership() {
  const partnerships = [
    {
      icon: Users,
      title: "Partner Event Organizer",
      description: "Berkolaborasi dengan kami untuk menyediakan peralatan premium bagi acara Anda",
      benefits: [
        "Program referral bersama dengan komisi",
        "Booking prioritas dan dukungan khusus",
        "Syarat pembayaran fleksibel untuk pesanan besar",
      ],
    },
    {
      icon: Handshake,
      title: "Kolaborasi Vendor",
      description: "Paket gabungan dengan katering, florist, dan fotografer",
      benefits: [
        "Peluang co-marketing",
        "Paket layanan gabungan untuk klien",
        "Jaringan klien dan sumber daya bersama",
      ],
    },
    {
      icon: Building2,
      title: "Program Klien Korporat",
      description: "Manfaat eksklusif untuk perusahaan dengan kebutuhan acara berulang",
      benefits: [
        "Account manager khusus",
        "Booking dan penjadwalan prioritas",
        "Diskon volume dan kontrak fleksibel",
      ],
    },
  ];

  const partnerLogos = [
    "Partner 1",
    "Partner 2",
    "Partner 3",
    "Partner 4",
    "Partner 5",
    "Partner 6",
  ];

  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F3C] mb-4">
            Bermitra dengan Ayudha Event
          </h1>
          <p className="text-[#0A1F3C]/70 text-lg max-w-3xl mx-auto leading-relaxed">
            Kami berkolaborasi dengan event organizer, wedding planner, hotel, dan vendor
            untuk memberikan pengalaman luar biasa bersama.
          </p>
        </div>

        {/* Partnership Types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {partnerships.map((partnership, index) => (
            <div
              key={index}
              className="bg-white border border-[#DC2626]/10 rounded-2xl p-8 hover:shadow-xl hover:shadow-[#DC2626]/10 transition-all hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#DC2626] to-[#F87171] flex items-center justify-center mb-6">
                <partnership.icon className="w-8 h-8 text-white" />
              </div>

              {/* Title */}
              <h3 className="font-bold text-xl text-[#0A1F3C] mb-3">
                {partnership.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[#0A1F3C]/70 mb-6 leading-relaxed">
                {partnership.description}
              </p>

              {/* Benefits */}
              <ul className="space-y-3 mb-6">
                {partnership.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#0A1F3C]">
                    <CheckCircle className="w-5 h-5 text-[#DC2626] flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <Link
                to="/contact"
                className="block w-full text-center px-4 py-2.5 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-colors"
              >
                Pelajari Lebih Lanjut
              </Link>
            </div>
          ))}
        </div>

        {/* Partner Logos Section */}
        <div className="bg-[#FEF2F2] rounded-3xl p-12 mb-16">
          <h2 className="text-2xl font-bold text-[#0A1F3C] mb-4 text-center">
            Dipercaya oleh Event Organizer Terkemuka
          </h2>
          <p className="text-[#0A1F3C]/60 text-center mb-8">
            Bekerja sama dengan yang terbaik di industri
          </p>

          {/* Logo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partnerLogos.map((logo, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 flex items-center justify-center border border-[#DC2626]/10 hover:shadow-md transition-shadow"
              >
                <div className="text-[#0A1F3C]/30 font-semibold text-sm">
                  {logo}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-br from-[#DC2626] to-[#991B1B] rounded-3xl p-12 text-white mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Mengapa Bermitra Dengan Kami?</h2>
            <p className="text-white/90 mb-8">
              Bergabunglah dengan jaringan profesional acara yang sukses
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Peralatan Premium</h4>
                  <p className="text-white/80 text-sm">
                    Akses ke 200+ item berkualitas tinggi
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Layanan Andal</h4>
                  <p className="text-white/80 text-sm">
                    10+ tahun rekam jejak terbukti
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Harga Kompetitif</h4>
                  <p className="text-white/80 text-sm">
                    Harga khusus untuk partner
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Dukungan Khusus</h4>
                  <p className="text-white/80 text-sm">
                    Account manager pribadi untuk partner
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#0A1F3C] mb-4">
            Tertarik untuk Bermitra?
          </h2>
          <p className="text-[#0A1F3C]/70 mb-8 max-w-2xl mx-auto">
            Mari diskusikan bagaimana kami dapat bekerja sama untuk menciptakan acara luar biasa
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3.5 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all hover:shadow-lg hover:shadow-[#DC2626]/20"
          >
            Hubungi Kami
          </Link>
        </div>
      </div>
    </div>
  );
}
