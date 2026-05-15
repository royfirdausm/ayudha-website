import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Instagram, Send, MessageCircle } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Terima kasih! Kami akan segera menghubungi Anda.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F3C] mb-4">
            Mari Rencanakan Bersama
          </h1>
          <p className="text-[#0A1F3C]/70 text-lg">
            Hubungi kami untuk mendiskusikan kebutuhan acara Anda
          </p>
        </div>

        {/* Contact Form and Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column: Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent transition-all"
                  placeholder="Nama Anda"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Alamat Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent transition-all"
                  placeholder="email@anda.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Nomor Telepon
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent transition-all"
                  placeholder="+62 8778 6336 999"
                />
              </div>

              {/* Event Type */}
              <div>
                <label htmlFor="eventType" className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Jenis Acara
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent transition-all"
                >
                  <option value="">Pilih jenis acara</option>
                  <option value="pernikahan">Pernikahan</option>
                  <option value="korporat">Korporat</option>
                  <option value="ulang-tahun">Ulang Tahun</option>
                  <option value="lainnya">Lainnya</option>
                </select>
              </div>

              {/* Event Date */}
              <div>
                <label htmlFor="eventDate" className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Tanggal Acara
                </label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent transition-all"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Pesan
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent transition-all resize-none"
                  placeholder="Ceritakan tentang acara Anda..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-6 py-3.5 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all hover:shadow-lg hover:shadow-[#DC2626]/20"
              >
                Kirim Pesan
              </button>
            </form>
          </div>

          {/* Right Column: Contact Info */}
          <div>
            <div className="bg-[#FEF2F2] rounded-2xl p-8 border border-[#DC2626]/10">
              <h3 className="font-bold text-xl text-[#0A1F3C] mb-6">
                Informasi Kontak
              </h3>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F87171] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0A1F3C] mb-1">Alamat</h4>
                    <p className="text-sm text-[#0A1F3C]/70">
                      Bandung, Jawa Barat, Indonesia
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F87171] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0A1F3C] mb-1">Telepon</h4>
                    <p className="text-sm text-[#0A1F3C]/70">+62 8778 6336 999</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F87171] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0A1F3C] mb-1">Email</h4>
                    <p className="text-sm text-[#0A1F3C]/70">ayudhaevent@gmail.com</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F87171] flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0A1F3C] mb-1">Jam Operasional</h4>
                    <p className="text-sm text-[#0A1F3C]/70">Sen–Sab, 08.00–17.00 WIB</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-8 pt-8 border-t border-[#DC2626]/10">
                <h4 className="font-semibold text-[#0A1F3C] mb-4">Ikuti Kami</h4>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F87171] hover:from-[#991B1B] hover:to-[#DC2626] flex items-center justify-center transition-all"
                  >
                    <Instagram className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F87171] hover:from-[#991B1B] hover:to-[#DC2626] flex items-center justify-center transition-all"
                  >
                    <Send className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href="#"
                    className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F87171] hover:from-[#991B1B] hover:to-[#DC2626] flex items-center justify-center transition-all"
                  >
                    <MessageCircle className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="rounded-2xl overflow-hidden border border-[#DC2626]/10 h-[400px] bg-gradient-to-br from-[#FEF2F2] to-[#F87171]/10 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-[#DC2626]/30 mx-auto mb-4" />
            <p className="text-[#0A1F3C]/50 font-medium">Lokasi Peta</p>
            <p className="text-sm text-[#0A1F3C]/40">Bandung, Jawa Barat, Indonesia</p>
          </div>
        </div>
      </div>
    </div>
  );
}
