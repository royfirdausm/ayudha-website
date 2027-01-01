-- Data awal Rangka Event Rental (dibuat oleh scripts/make-seed.mjs). Semua data di sini adalah contoh.

insert into public.categories (id, name, code, description, terms, art, sort) values
  ('furniture', 'Furniture & Seating', 'FS', 'Kursi dan meja untuk resepsi, gala dinner, seminar, sampai acara keluarga.', 'Kursi dan meja ditata oleh kru sesuai denah yang disepakati.', '[["tiffany",14,74,176],["tiffany",290,74,176],["round",110,34,260]]'::jsonb, 1),
  ('tenda', 'Tenda & Canopy', 'TC', 'Dari tenda bazar 3 × 3 m sampai tenda roder bentang 20 m.', 'Harga tenda sudah termasuk pemasangan dan pembongkaran. Area pemasangan harus rata dan bebas kabel di atasnya.', '[["sarnafil",0,74,220],["roder",170,24,300]]'::jsonb, 2),
  ('tableware', 'Tableware & Catering Equipment', 'TW', 'Piring, gelas, alat makan, dan perlengkapan prasmanan yang dicuci bersih.', 'Peralatan dikembalikan tanpa sisa makanan. Layanan cuci tersedia dengan biaya tambahan.', '[["piring",0,92,200],["chafing",130,30,250],["gelas",330,96,150]]'::jsonb, 3),
  ('stage', 'Stage & Production', 'SP', 'Panggung, tata cahaya, suara, layar LED, dan rangka truss.', 'Peralatan produksi disewakan bersama operator selama acara, maksimal 10 jam per hari.', '[["led",0,34,280],["sound",250,54,230]]'::jsonb, 4),
  ('dekorasi', 'Decoration & Supporting', 'DS', 'Karpet, standing flower, partisi, podium, dan pembatas antrean.', 'Tema warna dekorasi dikonfirmasi paling lambat H-7.', '[["flower",140,56,200],["karpet",0,80,250],["rope",250,84,230]]'::jsonb, 5),
  ('tambahan', 'Additional Equipment', 'AE', 'Pendingin, listrik cadangan, dan alat komunikasi panitia.', 'Genset disewakan bersama operator dan solar untuk 8 jam pemakaian.', '[["genset",0,74,260],["kipas",236,30,240]]'::jsonb, 6)
on conflict (id) do nothing;

insert into public.products (id, code, name, category_id, price, unit, min_order, stock_total, status, popularity, dimensions, material, note, description, art, image_url, is_active) values
  ('futura', 'FS-01', 'Kursi Futura', 'furniture', 8000, 'unit', 20, 2000, 'ok', 98, '45 × 50 × 85 cm', 'Plastik PP tebal', 'Sarung kursi putih tersedia, tambah Rp3.000 per unit', 'Kursi plastik bersandaran yang kokoh dan mudah ditata dalam jumlah besar. Pilihan hemat untuk pengajian, arisan, rapat warga, dan acara kantor.', 'futura', null, true),
  ('tiffany', 'FS-02', 'Kursi Tiffany', 'furniture', 25000, 'unit', 20, 1200, 'ok', 96, '40 × 42 × 92 cm', 'Resin PC finishing emas, bantalan busa', 'Warna emas, putih, atau transparan', 'Kursi chiavari klasik yang menjadi standar resepsi dan gala dinner. Rangka ringan, bantalan empuk, dan tampil rapi di meja bundar.', 'tiffany', null, true),
  ('crossback', 'FS-03', 'Kursi Crossback', 'furniture', 35000, 'unit', 10, 80, 'out', 80, '48 × 52 × 88 cm', 'Kayu mahoni solid, dudukan rotan', 'Cocok dipadukan dengan meja panjang kayu', 'Kursi kayu bersandaran silang untuk konsep rustic dan garden party. Jumlahnya terbatas, sebaiknya dipesan lebih awal.', 'crossback', null, true),
  ('bar', 'FS-04', 'Kursi Bar', 'furniture', 30000, 'unit', 4, 60, 'ok', 62, 'Diameter 38 cm, tinggi 75 cm', 'Dudukan PU, kaki stainless', 'Pasangan meja cocktail', 'Stool tinggi untuk area cocktail, coffee break, dan booth pameran.', 'bar', null, true),
  ('round', 'FS-05', 'Meja Round', 'furniture', 75000, 'unit', 2, 150, 'ok', 94, 'Diameter 150 cm, tinggi 75 cm', 'Rangka besi, top multipleks', 'Untuk 8 sampai 10 orang, termasuk taplak dan skirting', 'Meja bundar untuk resepsi dan gala dinner, lengkap dengan taplak putih dan skirting. Satu meja nyaman untuk 8 sampai 10 tamu.', 'round', null, true),
  ('square', 'FS-06', 'Meja Kotak', 'furniture', 45000, 'unit', 2, 200, 'ok', 74, '180 × 75 × 75 cm', 'Rangka besi lipat, top multipleks', 'Termasuk taplak putih', 'Meja persegi panjang serbaguna untuk registrasi, seminar, rapat, dan area kerja panitia.', 'square', null, true),
  ('buffet', 'FS-07', 'Meja Prasmanan', 'furniture', 60000, 'unit', 2, 40, 'ok', 79, '240 × 75 × 75 cm', 'Rangka besi, top multipleks', 'Skirting navy, putih, atau merah', 'Meja panjang untuk area prasmanan dan stall makanan, sudah termasuk taplak dan skirting berlipit.', 'buffet', null, true),
  ('sofa', 'FS-08', 'Sofa Event', 'furniture', 350000, 'set', 1, 6, 'low', 66, 'Sofa 3 dudukan 190 × 80 × 85 cm', 'Rangka kayu, kulit sintetis putih', '1 set: sofa 3 dudukan, 2 sofa tunggal, 1 meja kopi', 'Sofa putih untuk VIP lounge, talkshow, dan area foto keluarga pengantin.', 'sofa', null, true),
  ('roder', 'TC-01', 'Tenda Roder', 'tenda', 45000, 'm²', 100, 3000, 'ok', 88, 'Bentang 10, 15, atau 20 m, panjang kelipatan 5 m', 'Rangka aluminium, atap dan dinding PVC putih', 'Termasuk pemasangan, dinding samping, dan jendela', 'Tenda bentang lebar tanpa tiang tengah untuk resepsi, gala dinner, dan pameran besar. Area di dalamnya bebas ditata.', 'roder', null, true),
  ('sarnafil', 'TC-02', 'Tenda Sarnafil', 'tenda', 650000, 'unit', 1, 60, 'ok', 84, '5 × 5 m, tinggi tiang 2,5 m', 'Rangka besi galvanis, atap PVC', 'Tersedia juga ukuran 3 × 3 m dan 4 × 4 m', 'Tenda beratap limas yang mudah disusun berderet. Pilihan populer untuk acara rumah, bazar, dan area parkir tamu.', 'sarnafil', null, true),
  ('dekorasi', 'TC-03', 'Tenda Dekorasi', 'tenda', 55000, 'm²', 50, 800, 'low', 70, 'Mengikuti ukuran area', 'Rangka besi, kain satin dan velvet', 'Termasuk plafon kain berlipit dan lampu gantung', 'Tenda dengan plafon kain dan gorden samping untuk akad nikah dan resepsi di rumah.', 'dekorasi', null, true),
  ('kerucut', 'TC-04', 'Tenda Kerucut', 'tenda', 750000, 'unit', 1, 12, 'ok', 58, '5 × 5 m, tinggi puncak 5 m', 'Rangka besi, atap PVC putih', 'Bisa disambung dengan tenda roder', 'Tenda dengan puncak tinggi dan siluet elegan untuk pintu masuk, area VIP, atau lounge outdoor.', 'kerucut', null, true),
  ('bazar', 'TC-05', 'Tenda Bazar', 'tenda', 250000, 'unit', 2, 120, 'ok', 76, '3 × 3 m', 'Rangka besi lipat, atap kanvas', 'Termasuk 1 meja dan 2 kursi', 'Tenda lipat untuk booth bazar, pameran UMKM, dan pos registrasi.', 'bazar', null, true),
  ('piring', 'TW-01', 'Piring Makan', 'tableware', 1500, 'pcs', 100, 5000, 'ok', 82, 'Diameter 26 cm', 'Keramik putih', 'Tersedia piring dessert 20 cm', 'Piring keramik putih polos yang cocok untuk semua jenis menu prasmanan.', 'piring', null, true),
  ('gelas', 'TW-02', 'Gelas', 'tableware', 1200, 'pcs', 100, 5000, 'ok', 72, 'Goblet 300 ml, tumbler 250 ml', 'Kaca bening', 'Dikemas dalam rak gelas', 'Gelas goblet dan tumbler bening, dikirim dalam rak agar aman di perjalanan.', 'gelas', null, true),
  ('cutlery', 'TW-03', 'Sendok dan Garpu', 'tableware', 1500, 'set', 100, 5000, 'ok', 70, 'Panjang 20 cm', 'Stainless steel', '1 set: sendok makan dan garpu', 'Sendok dan garpu stainless yang dipoles bersih, dikemas per 50 set.', 'cutlery', null, true),
  ('chafing', 'TW-04', 'Chafing Dish', 'tableware', 75000, 'unit', 2, 120, 'ok', 86, 'Kapasitas 9 liter, 60 × 35 cm', 'Stainless steel', 'Termasuk 2 burner gel', 'Penghangat makanan bertutup untuk prasmanan agar hidangan tetap hangat sepanjang acara.', 'chafing', null, true),
  ('buffetset', 'TW-05', 'Peralatan Buffet', 'tableware', 150000, 'set', 1, 30, 'ok', 64, 'Untuk 1 meja prasmanan', 'Stainless dan keramik', '1 set: tray, sendok saji, capit, rak kue bertingkat', 'Perlengkapan saji untuk satu meja prasmanan, dari sendok saji sampai rak kue bertingkat.', 'buffetset', null, true),
  ('catering', 'TW-06', 'Peralatan Catering', 'tableware', 450000, 'paket', 1, 8, 'low', 52, 'Untuk sekitar 200 porsi', 'Aluminium dan stainless', '1 paket: 2 dandang, 2 kompor, wajan besar, rak piring', 'Paket dapur lapangan untuk tim katering yang memasak di lokasi acara.', 'catering', null, true),
  ('panggung', 'SP-01', 'Panggung', 'stage', 60000, 'm²', 12, 400, 'ok', 90, 'Modul 1,22 × 2,44 m, tinggi 40 sampai 100 cm', 'Rangka besi, top multipleks 18 mm', 'Termasuk karpet panggung dan tangga', 'Panggung modular yang tingginya bisa disesuaikan, untuk pelaminan, band, dan seminar.', 'panggung', null, true),
  ('lighting', 'SP-02', 'Lighting', 'stage', 1200000, 'paket', 1, 8, 'ok', 78, '8 PAR LED dan 2 moving head', 'Lampu LED, kontrol DMX', 'Termasuk operator selama acara', 'Paket tata cahaya untuk panggung dan dekorasi, dioperasikan oleh lighting operator kami.', 'lighting', null, true),
  ('sound', 'SP-03', 'Sound System', 'stage', 3500000, 'paket', 1, 6, 'ok', 92, '5.000 watt, untuk 300 sampai 500 tamu', 'Speaker aktif, mixer digital 16 channel', 'Termasuk 4 mic wireless dan operator', 'Sistem suara jernih untuk resepsi, seminar, dan konser kecil, lengkap dengan operator.', 'sound', null, true),
  ('led', 'SP-04', 'LED Screen', 'stage', 450000, 'm²', 8, 120, 'low', 81, 'Modul 50 × 50 cm, pitch P3.9', 'LED indoor dan outdoor', 'Termasuk video processor dan operator', 'Layar LED modular untuk materi presentasi, live camera, dan visual panggung.', 'led', null, true),
  ('truss', 'SP-05', 'Truss', 'stage', 50000, 'meter', 6, 400, 'ok', 68, 'Penampang 30 × 30 cm', 'Aluminium', 'Model ground support dan gawang', 'Rangka aluminium untuk menggantung lampu, banner, dan layar di atas panggung.', 'truss', null, true),
  ('backdrop', 'SP-06', 'Backdrop', 'stage', 750000, 'unit', 1, 15, 'ok', 73, '6 × 3 m', 'Rangka besi, kain atau cetak banner', 'Desain cetak dari klien', 'Rangka backdrop untuk panggung, photo booth, dan area konferensi pers.', 'backdrop', null, true),
  ('karpet', 'DS-01', 'Karpet', 'dekorasi', 10000, 'm²', 20, 3000, 'ok', 75, 'Lebar 2 m, tebal 3 mm', 'Karpet polyester', 'Warna merah, abu-abu, atau hijau', 'Karpet untuk jalur tamu, pelaminan, dan lantai area pameran.', 'karpet', null, true),
  ('flower', 'DS-02', 'Standing Flower', 'dekorasi', 150000, 'unit', 2, 60, 'ok', 69, 'Tinggi 160 cm', 'Stand besi, bunga artificial', 'Tema warna bisa disesuaikan', 'Rangkaian bunga berdiri untuk pintu masuk, panggung, dan jalur pengantin.', 'flower', null, true),
  ('partisi', 'DS-03', 'Partisi', 'dekorasi', 60000, 'unit', 4, 300, 'ok', 55, '100 × 250 cm per panel', 'Rangka aluminium, panel putih', 'Sistem booth pameran standar', 'Panel penyekat untuk booth pameran, ruang ganti, dan area backstage.', 'partisi', null, true),
  ('podium', 'DS-04', 'Podium', 'dekorasi', 250000, 'unit', 1, 10, 'ok', 60, '60 × 45 × 115 cm', 'Kayu finishing duco', 'Bisa ditempel logo acara', 'Mimbar untuk sambutan, wisuda, dan acara resmi instansi.', 'podium', null, true),
  ('rope', 'DS-05', 'Rope Barrier', 'dekorasi', 40000, 'set', 4, 120, 'ok', 57, 'Tiang 95 cm, tali 150 cm', 'Tiang stainless warna emas, tali beludru', '1 set: 1 tiang dan 1 tali', 'Pembatas antrean dan jalur VIP yang rapi untuk registrasi dan karpet merah.', 'rope', null, true),
  ('ornamen', 'DS-06', 'Ornamen Dekorasi', 'dekorasi', 500000, 'paket', 1, 10, 'low', 50, 'Untuk area sekitar 100 m²', 'Lampion, lampu hias, kain', 'Isi paket bisa disesuaikan tema', 'Paket ornamen gantung dan lampu hias untuk mempercantik tenda dan taman.', 'ornamen', null, true),
  ('kipas', 'AE-01', 'Kipas Angin', 'tambahan', 150000, 'unit', 2, 60, 'ok', 71, 'Misty fan, diameter 75 cm', 'Rangka besi, tangki air 40 liter', 'Termasuk kabel roll 10 m', 'Kipas dengan semburan uap air halus untuk menyejukkan tenda dan area outdoor.', 'kipas', null, true),
  ('ac', 'AE-02', 'AC Portable', 'tambahan', 1500000, 'unit', 1, 20, 'low', 77, '5 PK, 90 × 70 × 190 cm', 'Unit standing beroda', 'Butuh daya listrik sekitar 5.000 watt per unit', 'AC berdaya besar untuk tenda tertutup dan ruang VIP. Kebutuhan listriknya kami bantu hitung.', 'ac', null, true),
  ('genset', 'AE-03', 'Genset', 'tambahan', 2500000, 'unit', 1, 8, 'ok', 83, '20 kVA silent', 'Mesin diesel kedap suara', 'Termasuk operator dan solar 8 jam', 'Sumber listrik cadangan atau utama untuk acara outdoor, lengkap dengan operator.', 'genset', null, true),
  ('ht', 'AE-04', 'HT', 'tambahan', 50000, 'unit', 4, 80, 'ok', 54, 'Jangkauan sekitar 3 km', 'Handy talky UHF', 'Termasuk earpiece dan charger', 'Alat komunikasi panitia dan kru agar koordinasi di lapangan lancar.', 'ht', null, true),
  ('pendukung', 'AE-05', 'Peralatan Pendukung Lainnya', 'tambahan', 200000, 'paket', 1, 20, 'ok', 48, 'Menyesuaikan kebutuhan', 'Kabel roll, terminal, lampu kerja', 'Isi paket dikonfirmasi oleh admin', 'Kabel roll, terminal listrik, lampu kerja, dan perlengkapan kecil lain yang sering terlupa.', 'pendukung', null, true)
on conflict (id) do nothing;

insert into public.projects (id, name, event_type, location, year, description, scene, aspect, image_url, published, sort) values
  ('resepsi-taman', 'Resepsi Dinda dan Arga', 'Wedding Event', 'Bogor', 2026, 'Resepsi taman untuk sekitar 500 tamu dengan tenda roder 20 × 30 m, pelaminan, dan jalur karpet merah. Kru memasang tenda sehari sebelumnya dan membongkar malam setelah acara.', '{"sky":"dusk","venue":"roder","stage":{"bd":"flower"},"seating":"round","carpet":true,"lights":true,"flowers":true,"center":true,"trees":"both","seed":3}'::jsonb, '4/3', null, true, 1),
  ('gala-dinner', 'Gala Dinner Akhir Tahun', 'Corporate Event', 'Jakarta Selatan', 2025, 'Gala dinner 300 karyawan dengan layar LED 6 × 4 m, truss gawang, dan tata cahaya panggung untuk sesi penghargaan.', '{"sky":"night","venue":"ballroom","stage":{"led":true,"truss":true},"beams":true,"seating":"round","seed":8}'::jsonb, '3/4', null, true, 2),
  ('pameran-umkm', 'Pameran Produk UMKM', 'Exhibition', 'Bandung', 2026, 'Pameran tiga hari dengan 40 booth tenda bazar, jalur pengunjung berkarpet, dan listrik cadangan untuk seluruh stand.', '{"sky":"day","venue":"open","seating":"bazar","trees":"both","seed":12}'::jsonb, '1/1', null, true, 3),
  ('ultah-17', 'Pesta Ulang Tahun ke-17', 'Birthday Party', 'Tangerang Selatan', 2025, 'Pesta di halaman rumah untuk 120 tamu dengan tiga tenda sarnafil, meja keluarga, dan sound system untuk hiburan.', '{"sky":"day","venue":"sarnafil","seating":"square","balloons":true,"seed":21}'::jsonb, '4/3', null, true, 4),
  ('festival-musik', 'Festival Musik Lapangan', 'Outdoor Event', 'Bekasi', 2026, 'Panggung utama 12 × 8 m dengan rangka truss, layar LED, dan tiga genset untuk festival musik sehari penuh.', '{"sky":"night","venue":"open","stage":{"led":true,"truss":true,"big":true},"beams":true,"seating":"none","rope":true,"seed":4}'::jsonb, '4/5', null, true, 5),
  ('rakerda', 'Rapat Kerja Daerah', 'Government Event', 'Depok', 2025, 'Rapat kerja 400 peserta di tenda roder ber-AC dengan panggung, podium, dan backdrop merah putih.', '{"sky":"day","venue":"roder","stage":{"bd":"redwhite","podium":true},"seating":"theater","seed":9}'::jsonb, '16/11', null, true, 6),
  ('private-dinner', 'Private Dinner di Taman', 'Private Party', 'Jakarta Pusat', 2026, 'Makan malam keluarga untuk 24 tamu di meja panjang dengan kursi kayu crossback, lampu gantung, dan kipas misty.', '{"sky":"night","venue":"open","seating":"long","lights":true,"trees":"both","seed":15}'::jsonb, '1/1', null, true, 7),
  ('akad-rumah', 'Akad Nikah di Rumah', 'Wedding Event', 'Bekasi', 2026, 'Akad nikah dan resepsi kecil di halaman rumah dengan tenda dekorasi, plafon kain, dan meja bundar untuk 150 tamu.', '{"sky":"day","venue":"deco","stage":{"bd":"flower"},"seating":"round","carpet":true,"flowers":true,"center":true,"seed":17}'::jsonb, '3/4', null, true, 8),
  ('launching', 'Peluncuran Produk', 'Corporate Event', 'Surabaya', 2026, 'Peluncuran produk untuk 250 undangan media dan mitra, dengan layar LED lebar, truss, dan tata cahaya bergerak.', '{"sky":"night","venue":"ballroom","stage":{"led":true,"truss":true},"beams":true,"seating":"theater","seed":6}'::jsonb, '4/3', null, true, 9),
  ('bazar-ramadan', 'Bazar Ramadan Kampus', 'Exhibition', 'Yogyakarta', 2026, 'Bazar sore hingga malam selama sepekan dengan 30 tenda, lampu hias di sepanjang jalur, dan genset untuk seluruh area.', '{"sky":"dusk","venue":"open","seating":"bazar","lights":true,"seed":30}'::jsonb, '16/11', null, true, 10)
on conflict (id) do nothing;

insert into public.project_items (project_id, product_id, qty_label) values
  ('resepsi-taman', 'roder', '600 m²'),
  ('resepsi-taman', 'round', '50 unit'),
  ('resepsi-taman', 'tiffany', '420 unit'),
  ('resepsi-taman', 'panggung', '24 m²'),
  ('resepsi-taman', 'sound', '1 paket'),
  ('resepsi-taman', 'lighting', '1 paket'),
  ('resepsi-taman', 'karpet', '60 m²'),
  ('resepsi-taman', 'flower', '6 unit'),
  ('gala-dinner', 'led', '24 m²'),
  ('gala-dinner', 'truss', '30 meter'),
  ('gala-dinner', 'lighting', '2 paket'),
  ('gala-dinner', 'sound', '1 paket'),
  ('gala-dinner', 'round', '38 unit'),
  ('gala-dinner', 'tiffany', '300 unit'),
  ('gala-dinner', 'panggung', '32 m²'),
  ('pameran-umkm', 'bazar', '40 unit'),
  ('pameran-umkm', 'square', '40 unit'),
  ('pameran-umkm', 'futura', '80 unit'),
  ('pameran-umkm', 'karpet', '200 m²'),
  ('pameran-umkm', 'genset', '1 unit'),
  ('pameran-umkm', 'ht', '10 unit'),
  ('ultah-17', 'sarnafil', '3 unit'),
  ('ultah-17', 'square', '12 unit'),
  ('ultah-17', 'futura', '120 unit'),
  ('ultah-17', 'sound', '1 paket'),
  ('ultah-17', 'backdrop', '1 unit'),
  ('festival-musik', 'panggung', '96 m²'),
  ('festival-musik', 'truss', '60 meter'),
  ('festival-musik', 'led', '32 m²'),
  ('festival-musik', 'sound', '2 paket'),
  ('festival-musik', 'lighting', '3 paket'),
  ('festival-musik', 'genset', '3 unit'),
  ('festival-musik', 'rope', '20 set'),
  ('rakerda', 'roder', '450 m²'),
  ('rakerda', 'futura', '400 unit'),
  ('rakerda', 'panggung', '24 m²'),
  ('rakerda', 'podium', '1 unit'),
  ('rakerda', 'backdrop', '1 unit'),
  ('rakerda', 'sound', '1 paket'),
  ('rakerda', 'ac', '6 unit'),
  ('rakerda', 'genset', '2 unit'),
  ('private-dinner', 'crossback', '24 unit'),
  ('private-dinner', 'square', '6 unit'),
  ('private-dinner', 'ornamen', '1 paket'),
  ('private-dinner', 'kipas', '2 unit'),
  ('private-dinner', 'gelas', '100 pcs'),
  ('private-dinner', 'piring', '100 pcs'),
  ('akad-rumah', 'dekorasi', '120 m²'),
  ('akad-rumah', 'round', '15 unit'),
  ('akad-rumah', 'tiffany', '150 unit'),
  ('akad-rumah', 'flower', '4 unit'),
  ('akad-rumah', 'karpet', '30 m²'),
  ('akad-rumah', 'sound', '1 paket'),
  ('launching', 'led', '30 m²'),
  ('launching', 'truss', '36 meter'),
  ('launching', 'lighting', '2 paket'),
  ('launching', 'sound', '1 paket'),
  ('launching', 'tiffany', '250 unit'),
  ('launching', 'panggung', '40 m²'),
  ('bazar-ramadan', 'bazar', '30 unit'),
  ('bazar-ramadan', 'ornamen', '2 paket'),
  ('bazar-ramadan', 'genset', '1 unit'),
  ('bazar-ramadan', 'karpet', '120 m²')
on conflict (project_id, product_id) do nothing;

insert into public.posts (id, title, category, published_at, read_minutes, excerpt, body, thumb, image_url, related, published) values
  ('hitung-kursi-meja', 'Cara menghitung kebutuhan kursi dan meja untuk resepsi', 'Panduan Memilih Peralatan Pesta', '2026-12-02', 4, 'Rumus sederhana dari jumlah tamu ke jumlah meja bundar, kursi cadangan, dan ruang gerak.', 'Mulailah dari jumlah tamu yang diperkirakan hadir, bukan jumlah undangan. Untuk resepsi dengan meja bundar 150 cm, hitung 8 kursi per meja agar tamu duduk lega. Contohnya, 400 tamu dibagi 8 menghasilkan 50 meja.

Tambahkan cadangan sekitar 10 persen untuk kursi, karena tamu sering datang bersama anak atau kerabat. Sediakan juga beberapa meja kecil untuk keluarga inti dan penerima tamu.

Sisakan jarak sekitar 1,5 meter antarmeja agar pramusaji bisa lewat. Satu meja bundar beserta kursinya membutuhkan area kira-kira 3 × 3 meter. Kirimkan denah lokasi kepada kami dan kami bantu menyusun tata letaknya.', '{"v":[["tiffany",14,74,176],["tiffany",290,74,176],["round",110,34,260]]}'::jsonb, null, array['round','tiffany','futura']::text[], true),
  ('roder-atau-sarnafil', 'Tenda roder atau sarnafil: mana yang cocok untuk acara Anda?', 'Panduan Memilih Peralatan Pesta', '2026-11-24', 5, 'Perbedaan dua jenis tenda paling populer dari sisi ukuran area, tampilan, dan biaya.', 'Tenda roder memakai rangka aluminium dengan bentang lebar tanpa tiang di tengah. Area di dalamnya bebas ditata, sehingga cocok untuk resepsi, gala dinner, dan pameran berskala besar.

Tenda sarnafil berbentuk modul persegi, umumnya 3 × 3 sampai 5 × 5 meter, dan bisa disusun berderet. Pemasangannya cepat dan biayanya lebih ringan untuk halaman rumah atau area yang tidak beraturan.

Sebagai patokan, pilih roder bila tamu lebih dari 300 orang atau Anda butuh satu ruang besar tanpa tiang. Pilih sarnafil bila lokasinya halaman rumah, jalan lingkungan, atau lapangan kecil.', '{"v":[["sarnafil",0,74,220],["roder",170,24,300]]}'::jsonb, null, array['roder','sarnafil','kerucut']::text[], true),
  ('checklist-h7', 'Checklist H-7 sebelum hari pernikahan', 'Tips Wedding', '2026-11-11', 4, 'Hal-hal yang perlu dipastikan bersama vendor seminggu sebelum acara supaya hari H berjalan tenang.', 'Konfirmasi ulang jumlah tamu final ke semua vendor, termasuk penyedia kursi, meja, dan katering. Perubahan di minggu terakhir paling mudah ditangani bila disampaikan sekaligus.

Pastikan jadwal pengiriman dan pemasangan. Tenda dan panggung biasanya dipasang H-1, sedangkan dekorasi dan tata meja dikerjakan pagi hari H. Tunjuk satu anggota keluarga sebagai penghubung dengan kru di lokasi.

Cek juga kebutuhan listrik. Sound system, lighting, dan katering bisa membutuhkan daya lebih besar dari listrik rumah, sehingga genset perlu dipesan sejak awal.', '{"scene":{"sky":"day","venue":"deco","stage":{"bd":"flower"},"seating":"round","carpet":true,"flowers":true,"center":true,"seed":2}}'::jsonb, null, array['dekorasi','tiffany','flower']::text[], true),
  ('gala-dinner-300', 'Menyiapkan gala dinner perusahaan untuk 300 tamu', 'Tips Corporate Event', '2026-10-28', 6, 'Dari tata panggung, layar LED, hingga alur tamu: hal-hal yang membuat acara perusahaan terlihat rapi.', 'Tentukan dulu format acara: apakah ada presentasi, penghargaan, atau hiburan band. Format ini menentukan ukuran panggung, kebutuhan layar LED, dan jumlah mic.

Untuk 300 tamu dengan meja bundar, siapkan sekitar 38 meja. Letakkan meja direksi di tengah depan panggung dan pastikan setiap meja bisa melihat layar tanpa terhalang tiang truss.

Jadwalkan gladi bersih bersama operator sound dan lighting. Gladi singkat dua jam sebelum tamu datang mencegah sebagian besar masalah teknis.', '{"scene":{"sky":"night","venue":"ballroom","stage":{"led":true,"truss":true},"beams":true,"seating":"round","seed":8}}'::jsonb, null, array['led','sound','round']::text[], true),
  ('ide-pintu-masuk', 'Lima ide dekorasi pintu masuk yang berkesan', 'Inspirasi Dekorasi', '2026-10-15', 3, 'Kesan pertama tamu dimulai dari pintu masuk. Lima kombinasi sederhana dari peralatan yang mudah disewa.', 'Karpet merah dengan rope barrier di kedua sisi memberi kesan formal untuk acara perusahaan dan malam penghargaan.

Untuk pernikahan, pasang sepasang standing flower di awal jalur tamu dan satu pasang lagi di depan pelaminan. Tenda kerucut kecil di pintu masuk membuat area penyambutan terlihat istimewa, sementara lampion dan lampu hias di sepanjang jalur cocok untuk acara malam di taman.

Terakhir, backdrop berlogo di area registrasi sekaligus berfungsi sebagai tempat foto bagi tamu.', '{"v":[["flower",140,56,200],["karpet",0,80,250],["rope",250,84,230]]}'::jsonb, null, array['karpet','rope','flower','kerucut']::text[], true),
  ('listrik-outdoor', 'Menghitung kebutuhan listrik acara outdoor', 'Tips Mengadakan Event', '2026-09-30', 5, 'Cara memperkirakan kapasitas genset dari daftar peralatan yang akan dipakai.', 'Daftar semua peralatan yang membutuhkan listrik beserta dayanya: sound system, lighting, layar LED, AC, kipas, dan peralatan katering. Angka daya biasanya tercantum di label atau spesifikasi alat.

Jumlahkan seluruh daya, lalu tambahkan cadangan sekitar 25 persen. Sebagai gambaran, sound 5.000 watt, lighting 3.000 watt, dan dua AC 5 PK sudah mencapai sekitar 18.000 watt. Dengan cadangan, kebutuhannya sekitar 22.500 watt, sehingga genset 30 kVA lebih aman dibanding 20 kVA.

Pisahkan jalur listrik sound system dari AC dan katering agar suara tidak berdengung. Operator genset kami mengatur pembagian beban di lokasi.', '{"v":[["genset",0,74,260],["kipas",236,30,240]]}'::jsonb, null, array['genset','ac','pendukung']::text[], true),
  ('kapan-memesan', 'Kapan sebaiknya memesan peralatan event?', 'Informasi Event Industry', '2026-09-16', 3, 'Musim ramai acara membuat stok cepat habis. Ini patokan waktu pemesanan untuk tiap jenis peralatan.', 'Permintaan peralatan event biasanya memuncak di akhir pekan, musim pernikahan, dan menjelang akhir tahun ketika banyak perusahaan menggelar acara.

Untuk kursi dan meja standar, pemesanan dua sampai tiga minggu sebelumnya umumnya cukup. Tenda roder, layar LED, dan kursi kayu crossback sebaiknya dipesan satu sampai dua bulan sebelumnya karena jumlahnya terbatas.

Mengirim permintaan penawaran lebih awal tidak mengikat. Admin mengecek ketersediaan dan Anda masih bisa menyesuaikan jumlah sampai booking dikonfirmasi.', '{"v":[["led",10,40,260],["truss",250,50,220]]}'::jsonb, null, array['roder','led','crossback']::text[], true)
on conflict (id) do nothing;

insert into public.jobs (id, title, division, location, job_type, description, requirements, active, sort) values
  (1, 'Staf Gudang dan Quality Control', 'Operasional', 'Jakarta Timur', 'Penuh waktu', 'Mengecek, membersihkan, dan memberi label peralatan sebelum dan sesudah acara.', array['Teliti dan terbiasa bekerja fisik','Bersedia bekerja dengan sistem shift','Pengalaman di gudang menjadi nilai tambah']::text[], true, 1),
  (2, 'Kru Instalasi Tenda dan Panggung', 'Operasional', 'Jabodetabek', 'Penuh waktu', 'Memasang dan membongkar tenda roder, tenda sarnafil, dan panggung modular sesuai denah acara.', array['Sehat jasmani dan siap bekerja malam serta akhir pekan','Mampu bekerja di ketinggian dengan alat keselamatan','Bisa bekerja dalam tim']::text[], true, 2),
  (3, 'Driver Truk', 'Logistik', 'Jakarta Timur', 'Penuh waktu', 'Mengantar dan menjemput peralatan ke lokasi acara sesuai surat jalan.', array['SIM B1 aktif','Memahami rute Jabodetabek','Pengalaman mengemudi truk minimal 2 tahun']::text[], true, 3),
  (4, 'Teknisi Sound dan Lighting', 'Produksi', 'Jakarta Timur', 'Penuh waktu', 'Menyiapkan, mengoperasikan, dan merawat sound system serta lighting selama acara.', array['Menguasai mixer digital dan kontrol DMX','Pengalaman di acara live minimal 2 tahun','Siap bekerja sesuai jadwal acara']::text[], true, 4),
  (5, 'Admin Sales dan Quotation', 'Penjualan', 'Jakarta Timur', 'Penuh waktu', 'Menerima permintaan penawaran, mengecek stok dan jadwal, lalu menyusun quotation untuk klien.', array['Rapi mengelola spreadsheet','Komunikatif melalui WhatsApp dan email','Pengalaman di bidang event menjadi nilai tambah']::text[], true, 5),
  (6, 'Kru Event Harian', 'Operasional', 'Jabodetabek', 'Harian lepas', 'Membantu penataan kursi, meja, dan dekorasi pada hari acara.', array['Usia minimal 18 tahun','Bersedia dihubungi sesuai jadwal acara']::text[], true, 6)
on conflict (id) do nothing;

select setval(pg_get_serial_sequence('public.jobs', 'id'), (select coalesce(max(id), 1) from public.jobs));
