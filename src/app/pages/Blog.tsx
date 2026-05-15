import { Link } from "react-router";
import { useState, useEffect } from "react";
import { Calendar, User, ArrowRight, Search } from "lucide-react";
import { projectId, publicAnonKey } from "../../utils/supabase/info";

interface BlogPost {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  year?: number;
  author: string;
  category: string;
  image?: string;
}

export function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState<number | "all">("all");
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-9cd2c54d`;

  // Fetch blog posts from backend
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(`${serverUrl}/blog`, {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        });
        const data = await response.json();
        const posts = (data.posts || []).map((post: any) => ({
          ...post,
          year: post.year || new Date(post.date).getFullYear(),
        }));
        setBlogPosts(posts);
      } catch (error) {
        console.error('Failed to fetch blog posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Use backend posts only
  const displayPosts = blogPosts;

  // Get unique years
  const years = Array.from(new Set(displayPosts.map((post) => post.year))).sort((a, b) => b - a);

  // Filter posts
  const filteredPosts = displayPosts.filter((post) => {
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesYear = selectedYear === "all" || post.year === selectedYear;

    return matchesSearch && matchesYear;
  });

  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F3C] mb-4">
            Blog Ayudha Event
          </h1>
          <p className="text-[#0A1F3C]/70 text-lg">
            Tips, inspirasi, dan panduan untuk acara sempurna Anda
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-12 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0A1F3C]/40" />
            <input
              type="text"
              placeholder="Cari artikel blog..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent transition-all"
            />
          </div>

          {/* Year Filter Dropdown */}
          <div className="flex items-center gap-3">
            <label htmlFor="year-filter" className="text-sm font-medium text-[#0A1F3C]">
              Filter Tahun:
            </label>
            <select
              id="year-filter"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value === "all" ? "all" : parseInt(e.target.value))}
              className="px-4 py-2.5 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-transparent transition-all text-sm font-medium text-[#0A1F3C]"
            >
              <option value="all">Semua Tahun</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <Link
              key={index}
              to={`/blog/${post.slug}`}
              className="bg-white border border-[#DC2626]/10 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-[#DC2626]/10 transition-all hover:-translate-y-1 group"
            >
              {/* Featured Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-[#F87171]/20 to-[#DC2626]/20 flex items-center justify-center">
                <div className="text-6xl text-[#DC2626]/30">📝</div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category Badge */}
                <div className="inline-block px-3 py-1 bg-[#F87171]/10 text-[#DC2626] rounded-full text-xs font-medium mb-3">
                  {post.category}
                </div>

                {/* Title */}
                <h2 className="font-bold text-lg text-[#0A1F3C] mb-3 group-hover:text-[#DC2626] transition-colors leading-snug">
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="text-sm text-[#0A1F3C]/70 mb-4 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Meta Info */}
                <div className="flex items-center gap-4 text-xs text-[#0A1F3C]/60 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                </div>

                {/* Read More Link */}
                <div className="flex items-center gap-2 text-[#DC2626] font-medium text-sm group-hover:gap-3 transition-all">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[#0A1F3C]/50 text-lg">
              Tidak ada artikel yang ditemukan.
            </p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-br from-[#DC2626] to-[#991B1B] rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Butuh Bantuan untuk Acara Anda?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Tim kami siap membantu mewujudkan acara impian Anda dengan peralatan berkualitas dan layanan profesional.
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
