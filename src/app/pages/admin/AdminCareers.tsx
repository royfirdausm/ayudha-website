import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Search, Briefcase, MapPin } from 'lucide-react';
import { projectId, publicAnonKey } from '../../../utils/supabase/info';
import { getAccessToken } from '../../../utils/supabase/client';

interface Career {
  id?: string;
  title: string;
  location: string;
  type: string;
  description: string;
  requirements: string;
  responsibilities: string;
  postedDate: string;
}

const jobTypes = ['Full Time', 'Part Time', 'Freelance', 'Contract', 'Internship'];
const locations = ['Jakarta', 'Bandung', 'Surabaya', 'Yogyakarta', 'Bali', 'Remote'];

export function AdminCareers() {
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Career | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('Semua');
  const [formData, setFormData] = useState<Career>({
    title: '',
    location: locations[0],
    type: jobTypes[0],
    description: '',
    requirements: '',
    responsibilities: '',
    postedDate: new Date().toISOString().split('T')[0],
  });

  const serverUrl = `https://${projectId}.supabase.co/functions/v1/make-server-9cd2c54d`;

  useEffect(() => {
    fetchCareers();
  }, []);

  const fetchCareers = async () => {
    try {
      const response = await fetch(`${serverUrl}/careers`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });
      const data = await response.json();
      const careerArray = data.careers || [];
      setCareers(careerArray);
    } catch (error) {
      console.error('Failed to fetch careers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (item?: Career) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        location: locations[0],
        type: jobTypes[0],
        description: '',
        requirements: '',
        responsibilities: '',
        postedDate: new Date().toISOString().split('T')[0],
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingItem(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = await getAccessToken();
      const url = editingItem
        ? `${serverUrl}/careers/${editingItem.id}`
        : `${serverUrl}/careers`;

      const response = await fetch(url, {
        method: editingItem ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await fetchCareers();
        handleCloseModal();
      } else {
        const error = await response.json();
        alert(`Failed to save career: ${error.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error saving career:', error);
      alert('Error saving career');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus lowongan ini?')) return;

    try {
      const token = await getAccessToken();
      const response = await fetch(`${serverUrl}/careers/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        await fetchCareers();
      } else {
        alert('Failed to delete career');
      }
    } catch (error) {
      console.error('Error deleting career:', error);
      alert('Error deleting career');
    }
  };

  const filteredCareers = careers.filter((item) => {
    const matchesSearch = searchQuery === '' ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === 'Semua' || item.type === filterType;

    return matchesSearch && matchesType;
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
            <h1 className="text-3xl font-bold text-[#0A1F3C]">Manajemen Karir</h1>
            <p className="text-[#0A1F3C]/70 mt-1">Kelola lowongan pekerjaan ({careers.length} lowongan)</p>
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-6 py-3 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all"
          >
            <Plus className="w-5 h-5" />
            Tambah Lowongan
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0A1F3C]/40" />
            <input
              type="text"
              placeholder="Cari lowongan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-3 bg-white border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] min-w-[200px]"
          >
            <option value="Semua">Semua Tipe ({careers.length})</option>
            {jobTypes.map((type) => {
              const count = careers.filter(c => c.type === type).length;
              return (
                <option key={type} value={type}>
                  {type} ({count})
                </option>
              );
            })}
          </select>
        </div>

        {(searchQuery || filterType !== 'Semua') && (
          <div className="text-sm text-[#0A1F3C]/70 mt-2">
            Menampilkan {filteredCareers.length} dari {careers.length} lowongan
          </div>
        )}
      </div>

      {/* Careers List */}
      <div className="space-y-4">
        {filteredCareers.map((career) => (
          <div
            key={career.id}
            className="bg-white border border-[#DC2626]/10 rounded-2xl overflow-hidden hover:shadow-lg transition-all p-6"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-[#F87171]/10 text-[#DC2626] rounded-full text-sm font-medium">
                    {career.type}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-[#0A1F3C]/60">
                    <MapPin className="w-4 h-4" />
                    {career.location}
                  </span>
                </div>
                <h3 className="font-semibold text-xl text-[#0A1F3C] mb-2 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[#DC2626]" />
                  {career.title}
                </h3>
                <p className="text-sm text-[#0A1F3C]/70 line-clamp-2 mb-2">{career.description}</p>
                <p className="text-xs text-[#0A1F3C]/50">
                  Posted: {new Date(career.postedDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => handleOpenModal(career)}
                className="flex items-center gap-2 px-4 py-2 bg-[#FEF2F2] text-[#DC2626] rounded-lg text-sm font-medium hover:bg-[#F87171]/20 transition-all"
              >
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={() => career.id && handleDelete(career.id)}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 transition-all"
              >
                <Trash2 className="w-4 h-4" />
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCareers.length === 0 && careers.length === 0 && (
        <div className="text-center py-20 bg-white rounded-2xl border border-[#DC2626]/10">
          <div className="text-5xl mb-4">💼</div>
          <p className="text-[#0A1F3C]/50 text-lg mb-6">Belum ada lowongan pekerjaan.</p>
          <button
            onClick={() => handleOpenModal()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all"
          >
            <Plus className="w-5 h-5" />
            Tambah Lowongan Pertama
          </button>
        </div>
      )}

      {filteredCareers.length === 0 && careers.length > 0 && (
        <div className="text-center py-20">
          <p className="text-[#0A1F3C]/50 text-lg">Tidak ada lowongan yang sesuai dengan pencarian.</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-[#DC2626]/10 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-[#0A1F3C]">
                {editingItem ? 'Edit Lowongan' : 'Tambah Lowongan'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-[#FEF2F2] rounded-lg transition-all"
              >
                <X className="w-6 h-6 text-[#0A1F3C]" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Posisi / Jabatan *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  placeholder="Contoh: Event Coordinator"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                    Tipe Pekerjaan *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  >
                    {jobTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                    Lokasi *
                  </label>
                  <select
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                    Tanggal Posting *
                  </label>
                  <input
                    type="date"
                    value={formData.postedDate}
                    onChange={(e) => setFormData({ ...formData, postedDate: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Deskripsi Pekerjaan *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] resize-none"
                  placeholder="Deskripsi singkat pekerjaan..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Tanggung Jawab *
                </label>
                <textarea
                  value={formData.responsibilities}
                  onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] resize-none"
                  placeholder="- Tanggung jawab 1&#10;- Tanggung jawab 2&#10;- Tanggung jawab 3"
                />
                <p className="text-xs text-[#0A1F3C]/60 mt-1">Pisahkan dengan enter atau tanda dash</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0A1F3C] mb-2">
                  Kualifikasi / Requirements *
                </label>
                <textarea
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-[#FEF2F2] border border-[#DC2626]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] resize-none"
                  placeholder="- Requirement 1&#10;- Requirement 2&#10;- Requirement 3"
                />
                <p className="text-xs text-[#0A1F3C]/60 mt-1">Pisahkan dengan enter atau tanda dash</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 px-6 py-3 bg-[#FEF2F2] text-[#0A1F3C] rounded-xl font-medium hover:bg-[#F87171]/20 transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all"
                >
                  {editingItem ? 'Simpan Perubahan' : 'Tambah Lowongan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
