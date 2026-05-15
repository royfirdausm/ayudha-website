import { useState, useEffect, useRef } from 'react';
import { Plus, Edit2, Trash2, X, Upload, Search, Calendar } from 'lucide-react';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';
import { getAccessToken } from '../../../utils/supabase/client';

interface BlogPost {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image?: string;
  date: string;
  author: string;
  category: string;
  // SEO Fields
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogTitle?: string;
  ogDescription?: string;
}

const categories = ['Event Planning', 'Tips & Tricks', 'Berita', 'Tutorial', 'Lainnya'];

export function AdminBlog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('Semua');
  const [formData, setFormData] = useState<BlogPost>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    image: '',
    date: new Date().toISOString().split('T')[0],
    author: 'Admin',
    category: categories[0],
    metaTitle: '',
    metaDescription: '',
    metaKeywords: '',
    canonicalUrl: '',
    ogImage: '',
    ogTitle: '',
    ogDescription: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-9cd2c54d`;

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch(`${serverUrl}/blog`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });
      const data = await response.json();
      const postArray = data.posts || [];
      setPosts(postArray);
    } catch (error) {
      console.error('Failed to fetch blog posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleOpenModal = (item?: BlogPost) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
      setImagePreview(item.image || '');
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        image: '',
        date: new Date().toISOString().split('T')[0],
        author: 'Admin',
        category: categories[0],
        metaTitle: '',
        metaDescription: '',
        metaKeywords: '',
        canonicalUrl: '',
        ogImage: '',
        ogTitle: '',
        ogDescription: '',
      });
      setImagePreview('');
    }
    setImageFile(null);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setImageFile(null);
    setImagePreview('');
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadImage = async (): Promise<string | null> => {
    if (!imageFile) return null;

    setUploading(true);
    try {
      const token = await getAccessToken();
      const formData = new FormData();
      formData.append('file', imageFile);

      const response = await fetch(`${serverUrl}/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        return data.url;
      } else {
        console.error('Upload failed');
        return null;
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let imageUrl = formData.image;

      if (imageFile) {
        const uploadedUrl = await uploadImage();
        if (uploadedUrl) {
          imageUrl = uploadedUrl;
        } else {
          alert('Gagal upload gambar');
          return;
        }
      }

      const dataToSave = {
        ...formData,
        image: imageUrl,
        slug: formData.slug || generateSlug(formData.title),
        // Auto-fill SEO fields if empty
        metaTitle: formData.metaTitle || formData.title,
        metaDescription: formData.metaDescription || formData.excerpt,
        metaKeywords: formData.metaKeywords || `${formData.category}, event organizer, ayudha event`,
        ogTitle: formData.ogTitle || formData.title,
        ogDescription: formData.ogDescription || formData.excerpt,
        ogImage: formData.ogImage || imageUrl || '',
      };

      const token = await getAccessToken();
      const url = editingItem
        ? `${serverUrl}/blog/${editingItem.id}`
        : `${serverUrl}/blog`;

      const response = await fetch(url, {
        method: editingItem ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(dataToSave),
      });

      if (response.ok) {
        await fetchPosts();
        handleCloseModal();
      } else {
        const error = await response.json();
        alert(`Failed to save blog post: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error saving blog post:', error);
      alert('Error saving blog post');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus artikel ini?')) return;

    try {
      const token = await getAccessToken();
      const response = await fetch(`${serverUrl}/blog/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        await fetchPosts();
      } else {
        alert('Failed to delete blog post');
      }
    } catch (error) {
      console.error('Error deleting blog post:', error);
      alert('Error deleting blog post');
    }
  };

  const filteredPosts = posts.filter((item) => {
    const matchesSearch = searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = filterCategory === 'Semua' || item.category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-[#0A1F3C]">Manajemen Blog</h1>
            <p className="text-[#0A1F3C]/70 mt-1">Kelola artikel blog ({posts.length} artikel)</p>
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-6 py-3 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all"
          >
            <Plus className="w-5 h-5" />
            Tambah Artikel
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0A1F3C]/40" />
            <input
              type="text"
              placeholder="Cari artikel..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            />
          </div>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-3 bg-white border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] min-w-[200px]"
          >
            <option value="Semua">Semua Kategori ({posts.length})</option>
            {categories.map((cat) => {
              const count = posts.filter(p => p.category === cat).length;
              return (
                <option key={cat} value={cat}>
                  {cat} ({count})
                </option>
              );
            })}
          </select>
        </div>

        {(searchQuery || filterCategory !== 'Semua') && (
          <div className="text-sm text-[#0A1F3C]/70 mt-2">
            Menampilkan {filteredPosts.length} dari {posts.length} artikel
          </div>
        )}
      </div>

      {/* Blog Posts List */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white border border-[#DC2626]/10 rounded-2xl overflow-hidden hover:shadow-lg transition-all"
          >
            <div className="flex gap-4 p-4">
              {/* Image */}
              <div className="w-40 h-40 flex-shrink-0 bg-gradient-to-br from-[#F87171]/20 to-[#DC2626]/20 rounded-xl overflow-hidden">
                {post.image ? (
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl text-[#DC2626]/30">📝</div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-[#F87171]/10 text-[#DC2626] rounded-full text-xs font-medium">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-[#0A1F3C]/60">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg text-[#0A1F3C] mb-1">{post.title}</h3>
                    <p className="text-sm text-[#0A1F3C]/70 line-clamp-2 mb-2">{post.excerpt}</p>
                    <p className="text-xs text-[#0A1F3C]/50">Oleh: {post.author}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-auto">
                  <button
                    onClick={() => handleOpenModal(post)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#FEF2F2] text-[#DC2626] rounded-lg text-sm font-medium hover:bg-[#F87171]/20 transition-all"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => post.id && handleDelete(post.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredPosts.length === 0 && posts.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-[#DC2626]/10">
          <div className="text-5xl mb-4">📝</div>
          <p className="text-[#0A1F3C]/50 text-lg mb-6">Belum ada artikel blog.</p>
          <button
            onClick={() => handleOpenModal()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all"
          >
            <Plus className="w-5 h-5" />
            Tambah Artikel Pertama
          </button>
        </div>
      )}

      {filteredPosts.length === 0 && posts.length > 0 && (
        <div className="text-center py-20">
          <p className="text-[#0A1F3C]/50 text-lg">Tidak ada artikel yang sesuai dengan pencarian.</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-[#DC2626]/10 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-[#0A1F3C]">
                {editingItem ? 'Edit Artikel' : 'Tambah Artikel'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-[#FEF2F2] rounded-lg transition-all"
              >
                <X className="w-6 h-6 text-[#0A1F3C]" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Gambar Artikel
                </label>

                {imagePreview && (
                  <div className="mb-3 relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-xl border-2 border-[#DC2626]/20"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImagePreview('');
                        setImageFile(null);
                        setFormData({ ...formData, image: '' });
                        if (fileInputRef.current) {
                          fileInputRef.current.value = '';
                        }
                      }}
                      className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                  id="blog-image-upload"
                />
                <label
                  htmlFor="blog-image-upload"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#FEF2F2] border-2 border-dashed border-[#DC2626]/30 rounded-xl cursor-pointer hover:bg-[#F87171]/10 transition-all"
                >
                  <Upload className="w-5 h-5 text-[#DC2626]" />
                  <span className="text-sm font-medium text-[#DC2626]">
                    {imageFile ? 'Ganti Gambar' : 'Upload Gambar'}
                  </span>
                </label>

                <div className="flex items-center gap-3 my-3">
                  <div className="flex-1 h-px bg-[#DC2626]/10" />
                  <span className="text-xs text-[#0A1F3C]/60">ATAU</span>
                  <div className="flex-1 h-px bg-[#DC2626]/10" />
                </div>

                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => {
                    setFormData({ ...formData, image: e.target.value });
                    setImagePreview(e.target.value);
                    setImageFile(null);
                  }}
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  placeholder="https://example.com/image.jpg"
                />
                <p className="text-xs text-[#0A1F3C]/60 mt-1">Masukkan URL gambar dari internet</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                    Tanggal *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                    Kategori *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Judul Artikel *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      title: e.target.value,
                      slug: generateSlug(e.target.value)
                    });
                  }}
                  required
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  placeholder="Judul artikel"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Slug (URL)
                </label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  placeholder="artikel-slug"
                />
                <p className="text-xs text-[#0A1F3C]/60 mt-1">Otomatis diisi dari judul</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Penulis *
                </label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  placeholder="Nama penulis"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Ringkasan *
                </label>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  required
                  rows={3}
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] resize-none"
                  placeholder="Ringkasan artikel..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Konten Artikel *
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  required
                  rows={10}
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] resize-none font-mono text-sm"
                  placeholder="Konten artikel lengkap..."
                />
              </div>

              {/* SEO Section */}
              <div className="border-t border-[#DC2626]/20 pt-6">
                <h3 className="text-lg font-semibold text-[#0A1F3C] mb-4 flex items-center gap-2">
                  🔍 SEO & Social Media
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                      Meta Title (SEO)
                    </label>
                    <input
                      type="text"
                      value={formData.metaTitle || formData.title}
                      onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      placeholder="Judul untuk hasil pencarian Google (50-60 karakter)"
                      maxLength={60}
                    />
                    <p className="text-xs text-[#0A1F3C]/60 mt-1">
                      {(formData.metaTitle || formData.title).length}/60 karakter - Muncul di hasil Google
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                      Meta Description (SEO)
                    </label>
                    <textarea
                      value={formData.metaDescription || formData.excerpt}
                      onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] resize-none"
                      placeholder="Deskripsi untuk hasil pencarian Google (150-160 karakter)"
                      maxLength={160}
                    />
                    <p className="text-xs text-[#0A1F3C]/60 mt-1">
                      {(formData.metaDescription || formData.excerpt).length}/160 karakter - Snippet di hasil Google
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                      Meta Keywords
                    </label>
                    <input
                      type="text"
                      value={formData.metaKeywords || ''}
                      onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      placeholder="kata kunci, seo, event organizer, pisahkan dengan koma"
                    />
                    <p className="text-xs text-[#0A1F3C]/60 mt-1">
                      Kata kunci untuk SEO, pisahkan dengan koma
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                      Canonical URL (Opsional)
                    </label>
                    <input
                      type="url"
                      value={formData.canonicalUrl || ''}
                      onChange={(e) => setFormData({ ...formData, canonicalUrl: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                      placeholder="https://ayudhaevent.com/blog/artikel-slug"
                    />
                    <p className="text-xs text-[#0A1F3C]/60 mt-1">
                      URL asli artikel jika ini duplicate content
                    </p>
                  </div>

                  <div className="border-t border-[#DC2626]/10 pt-4">
                    <h4 className="text-sm font-semibold text-[#0A1F3C] mb-3">
                      Open Graph (Facebook, WhatsApp, LinkedIn)
                    </h4>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-[#0A1F3C] mb-2">
                          OG Title
                        </label>
                        <input
                          type="text"
                          value={formData.ogTitle || formData.title}
                          onChange={(e) => setFormData({ ...formData, ogTitle: e.target.value })}
                          className="w-full px-3 py-2 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] text-sm"
                          placeholder="Judul saat dibagikan di sosial media"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#0A1F3C] mb-2">
                          OG Description
                        </label>
                        <textarea
                          value={formData.ogDescription || formData.excerpt}
                          onChange={(e) => setFormData({ ...formData, ogDescription: e.target.value })}
                          rows={2}
                          className="w-full px-3 py-2 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] resize-none text-sm"
                          placeholder="Deskripsi saat dibagikan"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#0A1F3C] mb-2">
                          OG Image URL
                        </label>
                        <input
                          type="url"
                          value={formData.ogImage || formData.image || ''}
                          onChange={(e) => setFormData({ ...formData, ogImage: e.target.value })}
                          className="w-full px-3 py-2 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#DC2626] text-sm"
                          placeholder="URL gambar untuk social media (1200x630px recommended)"
                        />
                        <p className="text-xs text-[#0A1F3C]/50 mt-1">
                          Ukuran ideal: 1200x630px, max 8MB
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  disabled={uploading}
                  className="flex-1 px-6 py-3 bg-[#FEF2F2] text-[#0A1F3C] rounded-xl font-medium hover:bg-[#F87171]/20 transition-all disabled:opacity-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="flex-1 px-6 py-3 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {uploading ? 'Uploading...' : editingItem ? 'Simpan Perubahan' : 'Tambah Artikel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
