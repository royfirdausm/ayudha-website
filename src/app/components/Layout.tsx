import { Outlet, Link, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { Instagram, Send, Phone, Menu, X, LogIn } from "lucide-react";
import { FloatingButtons } from "./FloatingButtons";
import logoImg from "../../imports/grok-image-83e4602d-4ece-4722-9c31-f84a74758de6.png";

export function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Add Google Tag Manager script
  useEffect(() => {
    // Add gtag.js script
    const gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-8R7FG2ZZLW';
    document.head.appendChild(gtagScript);

    // Add gtag config script
    const gtagConfigScript = document.createElement('script');
    gtagConfigScript.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-8R7FG2ZZLW');
    `;
    document.head.appendChild(gtagConfigScript);
  }, []);

  const navLinks = [
    { name: "Beranda", path: "/" },
    { name: "Peralatan", path: "/equipment" },
    { name: "Portofolio", path: "/portfolio" },
    { name: "Blog", path: "/blog" },
    { name: "Ayudha AI", path: "/ayudha-ai" },
    { name: "Karir", path: "/career" },
    { name: "Kemitraan", path: "/partnership" },
    { name: "Kontak", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Floating Buttons */}
      <FloatingButtons />

      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm"
            : "bg-white"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={logoImg} alt="Ayudha Event" className="h-10" />
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-[#DC2626] ${
                  location.pathname === link.path
                    ? "text-[#DC2626]"
                    : "text-[#0A1F3C]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="px-6 py-2.5 bg-white border-2 border-[#DC2626] text-[#DC2626] rounded-xl font-medium hover:bg-[#FEF2F2] transition-colors flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              Login
            </Link>
            <Link
              to="/contact"
              className="px-6 py-2.5 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-colors"
            >
              Minta Penawaran
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-black hover:bg-[#FEF2F2] rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-7 h-7" />
            ) : (
              <Menu className="w-7 h-7" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-[#DC2626]/10">
            <div className="px-6 py-4">
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === link.path
                        ? "bg-[#DC2626] text-white"
                        : "text-[#0A1F3C] hover:bg-[#FEF2F2]"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/login"
                  className="mt-2 px-4 py-2.5 bg-white border-2 border-[#DC2626] text-[#DC2626] rounded-lg text-center font-medium hover:bg-[#FEF2F2] transition-colors flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  Login
                </Link>
                <Link
                  to="/contact"
                  className="px-4 py-2.5 bg-[#DC2626] text-white rounded-lg text-center font-medium hover:bg-[#991B1B] transition-colors"
                >
                  Minta Penawaran
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#0A1F3C] text-white">
        <div className="max-w-[1280px] mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Column 1: Logo & Tagline */}
            <div>
              <div className="mb-4">
                <img src={logoImg} alt="Ayudha Event" className="h-12 brightness-0 invert" />
              </div>
              <p className="text-white/70 text-sm">
                Sewa peralatan pesta premium untuk pernikahan, acara perusahaan, dan perayaan di seluruh Indonesia.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Tautan Cepat</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-white/70 hover:text-white text-sm transition-colors">
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link to="/equipment" className="text-white/70 hover:text-white text-sm transition-colors">
                    Peralatan
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="text-white/70 hover:text-white text-sm transition-colors">
                    Portofolio
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="text-white/70 hover:text-white text-sm transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/career" className="text-white/70 hover:text-white text-sm transition-colors">
                    Karir
                  </Link>
                </li>
                <li>
                  <Link to="/partnership" className="text-white/70 hover:text-white text-sm transition-colors">
                    Kemitraan
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-white/70 hover:text-white text-sm transition-colors">
                    Kontak
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Equipment Categories */}
            <div>
              <h4 className="font-semibold mb-4">Kategori Peralatan</h4>
              <ul className="space-y-2">
                <li className="text-white/70 text-sm hover:text-white transition-colors cursor-pointer">Kursi</li>
                <li className="text-white/70 text-sm hover:text-white transition-colors cursor-pointer">Tenda</li>
                <li className="text-white/70 text-sm hover:text-white transition-colors cursor-pointer">Panggung</li>
                <li className="text-white/70 text-sm hover:text-white transition-colors cursor-pointer">Lighting</li>
                <li className="text-white/70 text-sm hover:text-white transition-colors cursor-pointer">Sound System</li>
                <li className="text-white/70 text-sm hover:text-white transition-colors cursor-pointer">Meja</li>
                <li>
                  <Link to="/equipment" className="text-[#F87171] hover:text-white text-sm transition-colors">
                    Lihat Lainnya →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact Info */}
            <div>
              <h4 className="font-semibold mb-4">Info Kontak</h4>
              <ul className="space-y-3">
                <li className="text-white/70 text-sm">Bandung, Jawa Barat, Indonesia</li>
                <li className="text-white/70 text-sm">+62 8778 6336 999</li>
                <li className="text-white/70 text-sm">ayudhaevent@gmail.com</li>
                <li className="text-white/70 text-sm">Sen–Sab, 08.00–17.00 WIB</li>
              </ul>
              <div className="flex gap-4 mt-6">
                <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <Send className="w-5 h-5" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="max-w-[1280px] mx-auto px-6 py-6">
            <p className="text-white/50 text-sm text-center">
              © 2025 Ayudha Event. Hak cipta dilindungi.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
