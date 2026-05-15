import { useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export function HeroSlideshow() {
  const slides = [
    {
      url: "https://images.unsplash.com/photo-1763553113332-800519753e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMHJlY2VwdGlvbiUyMHNldHVwJTIwY2hhaXJzJTIwdGFibGVzJTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3Nzg2NTE0ODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Pernikahan Elegan",
      description: "Setup resepsi pernikahan dengan meja dan kursi premium"
    },
    {
      url: "https://images.unsplash.com/photo-1775476793931-cb484f197760?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxlbGVnYW50JTIwd2VkZGluZyUyMHJlY2VwdGlvbiUyMHNldHVwJTIwY2hhaXJzJTIwdGFibGVzJTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3Nzg2NTE0ODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Tenda Outdoor Premium",
      description: "Tenda sarnafil untuk acara outdoor yang berkesan"
    },
    {
      url: "https://images.unsplash.com/photo-1768851142314-c4ebf49ad45b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxlbGVnYW50JTIwd2VkZGluZyUyMHJlY2VwdGlvbiUyMHNldHVwJTIwY2hhaXJzJTIwdGFibGVzJTIwZGVjb3JhdGlvbnxlbnwxfHx8fDE3Nzg2NTE0ODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Dekorasi Mewah",
      description: "Kursi dan meja dengan dekorasi yang sempurna"
    },
    {
      url: "https://images.unsplash.com/photo-1766532776224-8ba87deee795?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxzdGFnZSUyMGxpZ2h0aW5nJTIwc291bmQlMjBzeXN0ZW0lMjBjb25jZXJ0JTIwZXF1aXBtZW50fGVufDF8fHx8MTc3ODY1MTQ5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Panggung & Lighting",
      description: "Sound system dan lighting profesional untuk acara Anda"
    },
    {
      url: "https://images.unsplash.com/photo-1768179123386-a86a85f1c35c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwZXZlbnQlMjB0ZW50JTIwcGFydHklMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3Nzg2NTE0OTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Acara Outdoor",
      description: "Tenda putih besar untuk berbagai acara outdoor"
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    cssEase: "cubic-bezier(0.4, 0, 0.2, 1)",
    pauseOnHover: true,
    arrows: false,
  };

  return (
    <div className="relative w-full overflow-hidden rounded-3xl shadow-2xl">
      <style>{`
        .slick-dots {
          bottom: 20px;
          z-index: 10;
        }
        .slick-dots li button:before {
          color: white;
          font-size: 12px;
          opacity: 0.5;
        }
        .slick-dots li.slick-active button:before {
          color: #DC2626;
          opacity: 1;
        }
      `}</style>

      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative">
            <div className="relative h-[500px] md:h-[600px]">
              <img
                src={slide.url}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                <h3 className="text-3xl md:text-4xl font-bold mb-2">{slide.title}</h3>
                <p className="text-lg md:text-xl text-white/90">{slide.description}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
