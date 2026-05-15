import { useParams, Link } from "react-router";
import { useState, useEffect } from "react";
import { Calendar, User, ArrowLeft, Share2 } from "lucide-react";
import { projectId, publicAnonKey } from "../../utils/supabase/info";

interface BlogPost {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
}

export function BlogDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);

  const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-9cd2c54d`;

  // Fetch blog post from backend
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`${serverUrl}/blog`, {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        });
        const data = await response.json();
        const posts = data.posts || [];
        const foundPost = posts.find((p: BlogPost) => p.slug === slug);

        if (foundPost) {
          setPost(foundPost);

          // Get related posts
          const related = posts
            .filter((p: BlogPost) => p.slug !== slug && p.category === foundPost.category)
            .slice(0, 3);
          setRelatedPosts(related);
        }
      } catch (error) {
        console.error('Failed to fetch blog post:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  // Update document head with SEO meta tags
  useEffect(() => {
    if (post) {
      document.title = post.metaTitle || `${post.title} | Ayudha Event`;

      // Meta description
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', post.metaDescription || post.excerpt);

      // Meta keywords
      if (post.metaKeywords) {
        let metaKeywords = document.querySelector('meta[name="keywords"]');
        if (!metaKeywords) {
          metaKeywords = document.createElement('meta');
          metaKeywords.setAttribute('name', 'keywords');
          document.head.appendChild(metaKeywords);
        }
        metaKeywords.setAttribute('content', post.metaKeywords);
      }

      // Canonical URL
      if (post.canonicalUrl) {
        let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
        if (!canonical) {
          canonical = document.createElement('link');
          canonical.setAttribute('rel', 'canonical');
          document.head.appendChild(canonical);
        }
        canonical.setAttribute('href', post.canonicalUrl);
      }

      // Open Graph tags
      const ogTags = [
        { property: 'og:title', content: post.ogTitle || post.title },
        { property: 'og:description', content: post.ogDescription || post.excerpt },
        { property: 'og:image', content: post.ogImage || post.image || '' },
        { property: 'og:type', content: 'article' },
        { property: 'og:url', content: window.location.href },
        { property: 'article:published_time', content: post.date },
        { property: 'article:author', content: post.author },
        { property: 'article:section', content: post.category },
      ];

      ogTags.forEach(({ property, content }) => {
        if (content) {
          let tag = document.querySelector(`meta[property="${property}"]`);
          if (!tag) {
            tag = document.createElement('meta');
            tag.setAttribute('property', property);
            document.head.appendChild(tag);
          }
          tag.setAttribute('content', content);
        }
      });

      // Twitter Card tags
      const twitterTags = [
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: post.ogTitle || post.title },
        { name: 'twitter:description', content: post.ogDescription || post.excerpt },
        { name: 'twitter:image', content: post.ogImage || post.image || '' },
      ];

      twitterTags.forEach(({ name, content }) => {
        if (content) {
          let tag = document.querySelector(`meta[name="${name}"]`);
          if (!tag) {
            tag = document.createElement('meta');
            tag.setAttribute('name', name);
            document.head.appendChild(tag);
          }
          tag.setAttribute('content', content);
        }
      });
    }
  }, [post]);

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="inline-block w-12 h-12 border-4 border-[#DC2626] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-[#0A1F3C]/70">Memuat artikel...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold text-[#0A1F3C] mb-4">Artikel Tidak Ditemukan</h1>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-[#DC2626] hover:text-[#991B1B] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="max-w-[900px] mx-auto px-6">
        {/* Back Button */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-[#DC2626] hover:text-[#991B1B] transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Blog
        </Link>

        {/* Article Header */}
        <div className="mb-8">
          <div className="inline-block px-3 py-1 bg-[#F87171]/10 text-[#DC2626] rounded-full text-sm font-medium mb-4">
            {post.category}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0A1F3C] mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex items-center gap-6 text-sm text-[#0A1F3C]/60">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{new Date(post.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span>{post.author}</span>
            </div>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: post.title,
                    text: post.excerpt,
                    url: window.location.href,
                  });
                }
              }}
              className="flex items-center gap-2 hover:text-[#DC2626] transition-colors"
            >
              <Share2 className="w-5 h-5" />
              <span>Bagikan</span>
            </button>
          </div>
        </div>

        {/* Featured Image */}
        <div className="h-[400px] bg-gradient-to-br from-[#F87171]/20 to-[#DC2626]/20 rounded-2xl overflow-hidden mb-8">
          {post.image ? (
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-9xl text-[#DC2626]/30">📝</div>
            </div>
          )}
        </div>

        {/* Article Content */}
        <div
          className="prose prose-lg max-w-none mb-12"
          dangerouslySetInnerHTML={{ __html: post.content }}
          style={{
            color: "#0A1F3C",
          }}
        />

        {/* CTA Box */}
        <div className="bg-gradient-to-br from-[#DC2626] to-[#F87171] rounded-2xl p-8 text-white mb-12">
          <h3 className="text-2xl font-bold mb-4">Butuh Konsultasi Lebih Lanjut?</h3>
          <p className="text-white/90 mb-6">
            Tim kami siap membantu mewujudkan acara impian Anda dengan peralatan berkualitas dan layanan profesional.
          </p>
          <Link
            to="/contact"
            className="inline-block px-6 py-3 bg-white text-[#DC2626] rounded-xl font-medium hover:bg-white/90 transition-colors"
          >
            Hubungi Kami
          </Link>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-[#0A1F3C] mb-6">Artikel Terkait</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.slug}
                  to={`/blog/${relatedPost.slug}`}
                  className="group"
                >
                  <div className="bg-white border border-[#DC2626]/10 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-[#DC2626]/10 transition-all hover:-translate-y-1">
                    {relatedPost.image ? (
                      <div className="h-40 overflow-hidden">
                        <img
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    ) : (
                      <div className="h-40 bg-gradient-to-br from-[#F87171]/20 to-[#DC2626]/20 flex items-center justify-center">
                        <div className="text-5xl text-[#DC2626]/30">📝</div>
                      </div>
                    )}
                    <div className="p-4">
                      <div className="inline-block px-2 py-1 bg-[#F87171]/10 text-[#DC2626] rounded-full text-xs font-medium mb-2">
                        {relatedPost.category}
                      </div>
                      <h3 className="font-semibold text-base text-[#0A1F3C] mb-2 group-hover:text-[#DC2626] transition-colors">
                        {relatedPost.title}
                      </h3>
                      <p className="text-xs text-[#0A1F3C]/70 line-clamp-2 mb-3">
                        {relatedPost.excerpt}
                      </p>
                      <div className="flex items-center gap-1 text-[#DC2626] text-sm font-medium">
                        <span>Baca Selengkapnya</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
