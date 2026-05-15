import { useState } from 'react';
import { Upload, CheckCircle, AlertCircle } from 'lucide-react';
import { migrateEquipmentData } from '../../../utils/migrateEquipment';
import { getAccessToken } from '../../../utils/supabase/client';

export function MigrateData() {
  const [migrating, setMigrating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleMigrate = async () => {
    if (!confirm('Apakah Anda yakin ingin mengimpor semua data peralatan? Ini akan menambahkan 142 item ke database.')) {
      return;
    }

    setMigrating(true);
    setResult(null);

    try {
      const token = await getAccessToken();
      if (!token) {
        alert('Anda harus login sebagai admin');
        return;
      }

      const migrationResult = await migrateEquipmentData(token);
      setResult(migrationResult);
    } catch (error) {
      console.error('Migration error:', error);
      alert('Gagal melakukan migrasi data');
    } finally {
      setMigrating(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0A1F3C]">Migrasi Data</h1>
        <p className="text-[#0A1F3C]/70 mt-1">Impor data peralatan dari file seed</p>
      </div>

      <div className="bg-white border border-[#DC2626]/10 rounded-2xl p-8 max-w-2xl">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 bg-[#FEF2F2] rounded-xl">
            <Upload className="w-6 h-6 text-[#DC2626]" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#0A1F3C] mb-2">
              Impor Data Peralatan
            </h3>
            <p className="text-sm text-[#0A1F3C]/70 mb-4">
              Klik tombol di bawah untuk mengimpor 142 item peralatan dari data seed ke database.
              Proses ini akan menambahkan semua peralatan yang ada di katalog website ke sistem admin.
            </p>
            <p className="text-xs text-[#0A1F3C]/60 bg-amber-50 border border-amber-200 rounded-lg p-3">
              <strong>Catatan:</strong> Hanya jalankan ini sekali. Menjalankan berkali-kali akan membuat duplikat data.
            </p>
          </div>
        </div>

        <button
          onClick={handleMigrate}
          disabled={migrating}
          className="w-full px-6 py-3 bg-[#DC2626] text-white rounded-xl font-medium hover:bg-[#991B1B] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {migrating ? 'Mengimpor Data...' : 'Mulai Migrasi'}
        </button>

        {result && (
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              <div className="text-sm">
                <strong className="text-green-900">Berhasil:</strong>
                <span className="text-green-700 ml-2">{result.successCount} dari {result.total} item</span>
              </div>
            </div>

            {result.errorCount > 0 && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <strong className="text-sm text-red-900">
                    Gagal: {result.errorCount} item
                  </strong>
                </div>
                <div className="text-xs text-red-700 space-y-1 max-h-40 overflow-y-auto">
                  {result.errors.map((error: string, index: number) => (
                    <div key={index}>• {error}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
