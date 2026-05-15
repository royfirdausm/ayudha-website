import { useState, useEffect, useRef } from 'react';
import { Plus, Edit2, Trash2, X, Upload, Image as ImageIcon, Database, Search } from 'lucide-react';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';
import { getAccessToken } from '../../../utils/supabase/client';
import { EQUIPMENT_SEED_DATA } from '../../../utils/equipmentData';

interface Equipment {
  id?: string;
  name: string;
  category: string;
  description: string;
  price: string;
  image?: string;
}

const categories = [
  "Kursi", "Tenda", "Panggung", "Rigging", "Pembatas", "Lighting",
  "AC", "Fan", "Flooring", "Meja", "Sound", "Genset", "Partisi",
  "Multimedia", "Podium", "Produksi", "Listrik", "Dekorasi", "Fasilitas", "Komunikasi"
];

export function AdminEquipment() {
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Equipment | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('Semua');
  const [formData, setFormData] = useState<Equipment>({
    name: '',
    category: categories[0],
    description: '',
    price: '',
    image: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploading, setUploading] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-9cd2c54d`;

  useEffect(() => {
    fetchEquipments();
  }, []);

  const fetchEquipments = async () => {
    try {
      const response = await fetch(`${serverUrl}/equipment`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });
      const data = await response.json();

      // Convert kv store format to array
      const equipmentArray = data.equipments || [];
      setEquipments(equipmentArray);
    } catch (error) {
      console.error('Failed to fetch equipments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (item?: Equipment) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
      setImagePreview(item.image || '');
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        category: categories[0],
        description: '',
        price: '',
        image: '',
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

      // Upload image if file is selected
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
      };

      const token = await getAccessToken();
      const url = editingItem
        ? `${serverUrl}/equipment/${editingItem.id}`
        : `${serverUrl}/equipment`;

      const response = await fetch(url, {
        method: editingItem ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(dataToSave),
      });

      if (response.ok) {
        await fetchEquipments();
        handleCloseModal();
      } else {
        const error = await response.json();
        alert(`Failed to save equipment: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error saving equipment:', error);
      alert('Error saving equipment');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus item ini?')) return;

    try {
      const token = await getAccessToken();
      const response = await fetch(`${serverUrl}/equipment/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        await fetchEquipments();
      } else {
        alert('Failed to delete equipment');
      }
    } catch (error) {
      console.error('Error deleting equipment:', error);
      alert('Error deleting equipment');
    }
  };

  const handleImportSeedData = async () => {
    if (equipments.length > 0) {
      if (!confirm(`Database sudah memiliki ${equipments.length} items. Apakah Anda yakin ingin mengimpor ${EQUIPMENT_SEED_DATA.length} item lagi? Ini akan menambahkan data, tidak menimpa.`)) {
        return;
      }
    } else {
      if (!confirm(`Apakah Anda yakin ingin mengimpor ${EQUIPMENT_SEED_DATA.length} item peralatan dari data seed?`)) {
        return;
      }
    }

    setImporting(true);
    setImportResult(null);

    try {
      const token = await getAccessToken();
      if (!token) {
        alert('Anda harus login sebagai admin');
        setImporting(false);
        return;
      }

      let successCount = 0;
      let errorCount = 0;
      const errors: string[] = [];

      for (let i = 0; i < EQUIPMENT_SEED_DATA.length; i++) {
        const item = EQUIPMENT_SEED_DATA[i];

        try {
          const response = await fetch(`${serverUrl}/equipment`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({
              name: item.name,
              category: item.category,
              description: item.description,
              price: item.price,
              image: item.image || '',
            }),
          });

          if (response.ok) {
            successCount++;
          } else {
            errorCount++;
            const error = await response.json();
            errors.push(`${item.name}: ${error.error || 'Unknown error'}`);
          }
        } catch (error) {
          errorCount++;
          errors.push(`${item.name}: ${error}`);
        }

        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 50));
      }

      setImportResult({
        total: EQUIPMENT_SEED_DATA.length,
        successCount,
        errorCount,
        errors,
      });

      // Refresh equipment list
      await fetchEquipments();

      alert(`Import selesai!\nBerhasil: ${successCount}\nGagal: ${errorCount}`);
    } catch (error) {
      console.error('Import error:', error);
      alert('Gagal melakukan import data');
    } finally {
      setImporting(false);
    }
  };

  // Filter equipment based on search and category
  const filteredEquipments = equipments.filter((item) => {
    const matchesSearch = searchQuery === '' ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.price.toLowerCase().includes(searchQuery.toLowerCase());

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
            <h1 className="text-3xl font-bold text-[#0A1F3C]">Manajemen Peralatan</h1>
            <p className="text-[#0A1F3C]/70 mt-1">Kelola katalog peralatan sewa ({equipments.length} items)</p>
          </div>
          <div className="flex gap-3">
            {equipments.length === 0 && (
              <button
                onClick={handleImportSeedData}
                disabled={importing}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Database className="w-5 h-5" />
                {importing ? 'Mengimpor...' : 'Import Data Seed'}
              </button>
            )}
            <button
              onClick={() => handleOpenModal()}
              className="flex items-center gap-2 px-6 py-3 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all"
            >
              <Plus className="w-5 h-5" />
              Tambah Peralatan
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4 mb-4">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0A1F3C]/40" />
            <input
              type="text"
              placeholder="Cari peralatan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            />
          </div>

          {/* Category Filter */}
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-3 bg-white border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] min-w-[200px]"
          >
            <option value="Semua">Semua Kategori ({equipments.length})</option>
            {categories.map((cat) => {
              const count = equipments.filter(e => e.category === cat).length;
              return (
                <option key={cat} value={cat}>
                  {cat} ({count})
                </option>
              );
            })}
          </select>
        </div>

        {equipments.length === 0 && !importing && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
            <strong>Info:</strong> Database masih kosong. Klik tombol "Import Data Seed" untuk mengimpor {EQUIPMENT_SEED_DATA.length} item peralatan atau tambah manual satu per satu.
          </div>
        )}
        {importing && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <span>Sedang mengimpor data... Mohon tunggu.</span>
            </div>
          </div>
        )}

        {/* Results count */}
        {(searchQuery || filterCategory !== 'Semua') && (
          <div className="text-sm text-[#0A1F3C]/70 mb-2">
            Menampilkan {filteredEquipments.length} dari {equipments.length} item
          </div>
        )}
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredEquipments.map((item, index) => (
          <div
            key={item.id || index}
            className="bg-white border border-[#DC2626]/10 rounded-2xl overflow-hidden hover:shadow-lg transition-all"
          >
            {/* Image */}
            <div className="h-40 bg-gradient-to-br from-[#F87171]/20 to-[#DC2626]/20 flex items-center justify-center overflow-hidden">
              {item.image ? (
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              ) : (
                <div className="text-5xl text-[#DC2626]/30">📦</div>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="inline-block px-2 py-1 bg-[#F87171]/10 text-[#DC2626] rounded-full text-xs font-medium mb-2">
                {item.category}
              </div>
              <h3 className="font-semibold text-base text-[#0A1F3C] mb-1">{item.name}</h3>
              <p className="text-[#DC2626] font-bold text-sm mb-2">{item.price}</p>
              <p className="text-xs text-[#0A1F3C]/70 mb-3 line-clamp-2">{item.description}</p>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleOpenModal(item)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[#FEF2F2] text-[#DC2626] rounded-lg text-sm font-medium hover:bg-[#F87171]/20 transition-all"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => item.id && handleDelete(item.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                  Hapus
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredEquipments.length === 0 && equipments.length === 0 && !importing && (
        <div className="text-center py-20 bg-white rounded-2xl border border-[#DC2626]/10">
          <div className="text-5xl mb-4">📦</div>
          <p className="text-[#0A1F3C]/50 text-lg mb-6">Belum ada peralatan di database.</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={handleImportSeedData}
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-all"
            >
              <Database className="w-5 h-5" />
              Import {EQUIPMENT_SEED_DATA.length} Item
            </button>
            <button
              onClick={() => handleOpenModal()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all"
            >
              <Plus className="w-5 h-5" />
              Tambah Manual
            </button>
          </div>
        </div>
      )}

      {/* No results from filter */}
      {filteredEquipments.length === 0 && equipments.length > 0 && (
        <div className="text-center py-20">
          <p className="text-[#0A1F3C]/50 text-lg">Tidak ada peralatan yang sesuai dengan pencarian.</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-[#DC2626]/10 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-[#0A1F3C]">
                {editingItem ? 'Edit Peralatan' : 'Tambah Peralatan'}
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
                  Gambar Peralatan
                </label>

                {/* Image Preview */}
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

                {/* Upload Button */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-[#FEF2F2] border-2 border-dashed border-[#DC2626]/30 rounded-xl cursor-pointer hover:bg-[#F87171]/10 transition-all"
                >
                  <Upload className="w-5 h-5 text-[#DC2626]" />
                  <span className="text-sm font-medium text-[#DC2626]">
                    {imageFile ? 'Ganti Gambar' : 'Upload Gambar'}
                  </span>
                </label>

                {/* OR Divider */}
                <div className="flex items-center gap-3 my-3">
                  <div className="flex-1 h-px bg-[#DC2626]/10" />
                  <span className="text-xs text-[#0A1F3C]/60">ATAU</span>
                  <div className="flex-1 h-px bg-[#DC2626]/10" />
                </div>

                {/* URL Input */}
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

              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Nama Peralatan *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  placeholder="Contoh: Kursi Tiffany Putih"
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

              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Harga *
                </label>
                <input
                  type="text"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  placeholder="Contoh: Rp 50.000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Deskripsi *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] resize-none"
                  placeholder="Deskripsi peralatan..."
                />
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
                  {uploading ? 'Uploading...' : editingItem ? 'Simpan Perubahan' : 'Tambah'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
