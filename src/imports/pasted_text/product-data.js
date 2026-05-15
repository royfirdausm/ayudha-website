const products = [

  // ================= KURSI =================
  { name: "Kursi Susun", category: "Kursi", description: "Kursi susun standar untuk berbagai acara", price: "Rp 10.000" },
  { name: "Kursi Susun Cover", category: "Kursi", description: "Kursi susun dengan cover elegan", price: "Rp 15.000" },
  { name: "Kursi Susun Cover Pita", category: "Kursi", description: "Kursi susun dengan cover dan pita dekorasi", price: "Rp 17.500" },
  { name: "Kursi Tiffany Putih", category: "Kursi", description: "Kursi tiffany warna putih untuk wedding", price: "Rp 50.000" },
  { name: "Kursi Tiffany Gold", category: "Kursi", description: "Kursi tiffany warna gold premium", price: "Rp 50.000" },
  { name: "Kursi Akrilik", category: "Kursi", description: "Kursi akrilik transparan modern", price: "Rp 60.000" },
  { name: "Kursi Sofa Hitam", category: "Kursi", description: "Sofa hitam untuk area VIP", price: "Rp 200.000" },
  { name: "Kursi Sofa Putih", category: "Kursi", description: "Sofa putih elegan untuk VIP", price: "Rp 250.000" },
  { name: "Kursi Sofa Puff", category: "Kursi", description: "Sofa puff santai", price: "Rp 125.000" },
  { name: "Kursi Bar", category: "Kursi", description: "Kursi tinggi untuk area bar", price: "Rp 150.000" },
  { name: "Dealing Chair", category: "Kursi", description: "Kursi untuk meja dealing/casino", price: "Rp 150.000" },
  { name: "Scrumble Chair", category: "Kursi", description: "Kursi untuk permainan scrumble", price: "Rp 150.000" },
  { name: "Kursi Jepara VIP", category: "Kursi", description: "Kursi ukir Jepara kelas VIP", price: "Rp 300.000" },
  { name: "Bean Bag", category: "Kursi", description: "Bean bag santai untuk lounge", price: "Rp 100.000" },

  // ================= TENDA =================
  { name: "Tenda Plafond", category: "Tenda", description: "Tenda standar dengan plafon rapi", price: "Rp 17.500" },
  { name: "Tenda Semi Dekorasi", category: "Tenda", description: "Tenda dengan dekorasi sebagian", price: "Rp 25.000" },
  { name: "Tenda Full Dekorasi", category: "Tenda", description: "Tenda dekorasi penuh premium", price: "Rp 37.500" },
  { name: "Tenda Transparan", category: "Tenda", description: "Tenda transparan konsep outdoor", price: "Rp 50.000" },
  { name: "Tenda Sarnafil 3x3", category: "Tenda", description: "Tenda sarnafil ukuran 3x3 meter", price: "Rp 300.000" },
  { name: "Tenda Sarnafil 5x5", category: "Tenda", description: "Tenda sarnafil ukuran 5x5 meter", price: "Rp 500.000" },
  { name: "Tenda Roder", category: "Tenda", description: "Tenda roder untuk event besar", price: "Rp 75.000" },
  { name: "Tenda Roder Transparan", category: "Tenda", description: "Tenda roder transparan modern", price: "Rp 75.000" },
  { name: "Backdrop Kain", category: "Tenda", description: "Backdrop kain dekorasi acara", price: "Rp 25.000" },
  { name: "Wall Curtain", category: "Tenda", description: "Dekorasi dinding kain elegan", price: "Rp 75.000" },
  { name: "Wall Curtain + Starlight", category: "Tenda", description: "Wall curtain dengan efek lampu bintang", price: "Rp 150.000" },

  // ================= PANGGUNG =================
  { name: "Panggung Karpet", category: "Panggung", description: "Panggung dengan finishing karpet", price: "Rp 50.000" },
  { name: "Panggung Melamin", category: "Panggung", description: "Panggung finishing melamin rapi", price: "Rp 150.000" },
  { name: "Panggung Leveling", category: "Panggung", description: "Panggung sistem leveling", price: "Rp 50.000" },
  { name: "Level Drum", category: "Panggung", description: "Tambahan level untuk drum", price: "Rp 500.000" },

  // ================= RIGGING =================
  { name: "Stage Rigging 4x6", category: "Rigging", description: "Rigging panggung ukuran 4x6 meter", price: "Rp 3.500.000" },
  { name: "Stage Rigging 6x6", category: "Rigging", description: "Rigging panggung ukuran 6x6 meter", price: "Rp 4.000.000" },
  { name: "Stage Rigging 6x8", category: "Rigging", description: "Rigging panggung ukuran 6x8 meter", price: "Rp 4.500.000" },
  { name: "Stage Rigging 8x10", category: "Rigging", description: "Rigging panggung ukuran 8x10 meter", price: "Rp 8.000.000" },
  { name: "Stage Rigging 10x10", category: "Rigging", description: "Rigging panggung ukuran 10x10 meter", price: "Rp 10.000.000" },
  { name: "Stage Rigging 10x12", category: "Rigging", description: "Rigging panggung ukuran 10x12 meter", price: "Rp 12.000.000" },
  { name: "Rigging FOH Single Deck 4x6", category: "Rigging", description: "Rigging FOH single deck", price: "Rp 3.500.000" },
  { name: "Rigging FOH Double Deck 5x5", category: "Rigging", description: "Rigging FOH double deck", price: "Rp 6.500.000" },
  { name: "Rigging Gawangan Sound", category: "Rigging", description: "Rigging untuk sound system", price: "Rp 3.000.000" },
  { name: "Rigging Gawangan Lighting", category: "Rigging", description: "Rigging lighting per meter persegi", price: "Rp 100.000/m2" },
  { name: "Rigging Gawangan Screen 3x4", category: "Rigging", description: "Rigging screen ukuran 3x4", price: "Rp 3.000.000" },
  { name: "Rigging Gawangan Screen 4x6", category: "Rigging", description: "Rigging screen ukuran 4x6", price: "Rp 4.000.000" },

  // ================= PEMBATAS =================
  { name: "Barikade", category: "Pembatas", description: "Barikade pembatas area event", price: "Rp 50.000" },
  { name: "Rowing", category: "Pembatas", description: "Tiang pembatas dengan tali", price: "Rp 100.000" },
  { name: "QLine", category: "Pembatas", description: "Pembatas antrian profesional", price: "Rp 100.000" },

  // ================= LIGHTING =================
  { name: "Lampu Halogen", category: "Lighting", description: "Lampu halogen untuk penerangan", price: "Rp 100.000" },
  { name: "Lampu Merkuri", category: "Lighting", description: "Lampu merkuri outdoor", price: "Rp 100.000" },
  { name: "Lampu Par LED", category: "Lighting", description: "Lampu PAR LED untuk panggung", price: "Rp 250.000" },
  { name: "Follow Spot", category: "Lighting", description: "Lampu sorot panggung", price: "Rp 850.000" },
  { name: "Moving Beam", category: "Lighting", description: "Lampu moving beam efek konser", price: "Rp 500.000" },
  { name: "Freshnell", category: "Lighting", description: "Lampu fresnel lighting soft", price: "Rp 500.000" },
  { name: "Gunsmoke", category: "Lighting", description: "Mesin asap efek panggung", price: "Rp 450.000" },
  { name: "Mirror Ball", category: "Lighting", description: "Bola kaca efek disco", price: "Rp 750.000" },
  { name: "Laser", category: "Lighting", description: "Lampu laser efek visual", price: "Rp 750.000" },

  // ================= AC & FAN =================
  { name: "AC 3 PK", category: "AC", description: "AC standing 3 PK untuk ruangan besar", price: "Rp 500.000" },
  { name: "AC 5 PK", category: "AC", description: "AC standing 5 PK kapasitas besar", price: "Rp 600.000" },
  { name: "Misty Fan", category: "Fan", description: "Kipas air untuk outdoor", price: "Rp 300.000" },
  { name: "Blower", category: "Fan", description: "Blower angin industri", price: "Rp 100.000" },

  // ================= FLOORING =================
  { name: "Flooring Karpet", category: "Flooring", description: "Lantai karpet untuk acara", price: "Rp 30.000" },
  { name: "Flooring Melamin", category: "Flooring", description: "Lantai melamin premium", price: "Rp 100.000" },
  { name: "Karpet Indoor", category: "Flooring", description: "Karpet indoor standar", price: "Rp 15.000" },
  { name: "Permadani", category: "Flooring", description: "Permadani dekoratif", price: "Rp 100.000" },

  // ================= MEJA =================
  { name: "Meja Persegi Fullset", category: "Meja", description: "Meja persegi lengkap dengan cover", price: "Rp 40.000" },
  { name: "Meja Bulat 120cm Fullset", category: "Meja", description: "Meja bulat 120cm fullset", price: "Rp 50.000" },
  { name: "Meja Bulat 160cm Fullset", category: "Meja", description: "Meja bulat 160cm fullset", price: "Rp 150.000" },
  { name: "Meja Bulat 180cm Fullset", category: "Meja", description: "Meja bulat 180cm fullset", price: "Rp 250.000" },
  { name: "Meja IBM", category: "Meja", description: "Meja IBM standar", price: "Rp 100.000" },
  { name: "Meja IBM Fullset", category: "Meja", description: "Meja IBM lengkap", price: "Rp 125.000" },
  { name: "Meja Sofa Kaca", category: "Meja", description: "Meja kaca untuk sofa", price: "Rp 200.000" },
  { name: "Meja Piknik", category: "Meja", description: "Meja konsep piknik", price: "Rp 200.000" },
  { name: "Meja Bar", category: "Meja", description: "Meja bar tinggi", price: "Rp 150.000" },
  { name: "Meja Taman Set", category: "Meja", description: "Set meja taman", price: "Rp 600.000" },
  { name: "Meja Lesehan", category: "Meja", description: "Meja lesehan santai", price: "Rp 150.000" },
  { name: "Meja Jepara VIP", category: "Meja", description: "Meja ukir Jepara VIP", price: "Rp 200.000" },

  // ================= SOUND =================
  { name: "Sound System 1000 Watt", category: "Sound", description: "Sound system per 1000 watt", price: "Rp 1.000.000" },
  { name: "Mic Wireless", category: "Sound", description: "Microphone wireless", price: "Rp 250.000" },
  { name: "Alat Band Set", category: "Sound", description: "Paket alat band lengkap", price: "Rp 1.500.000" },

  // ================= GENSET =================
  { name: "Genset 20 KVA", category: "Genset", description: "Generator 20 KVA", price: "Rp 1.650.000" },
  { name: "Genset 40 KVA", category: "Genset", description: "Generator 40 KVA", price: "Rp 1.850.000" },
  { name: "Genset 60 KVA", category: "Genset", description: "Generator 60 KVA", price: "Rp 2.000.000" },
  { name: "Genset 80 KVA", category: "Genset", description: "Generator 80 KVA", price: "Rp 2.500.000" },
  { name: "Genset 100 KVA", category: "Genset", description: "Generator 100 KVA", price: "Rp 3.000.000" },
  { name: "Genset 150 KVA", category: "Genset", description: "Generator 150 KVA", price: "Rp 5.000.000" },
  { name: "Genset 200 KVA", category: "Genset", description: "Generator 200 KVA", price: "Rp 8.000.000" },
  { name: "Genset 250 KVA", category: "Genset", description: "Generator 250 KVA", price: "Rp 10.000.000" },

  // ================= PARTISI =================
  { name: "Booth Partisi per m2", category: "Partisi", description: "Booth partisi per meter persegi", price: "Rp 45.000" },
  { name: "Sekat Partisi per m", category: "Partisi", description: "Sekat partisi per meter", price: "Rp 45.000" },
  { name: "Panel Photo", category: "Partisi", description: "Panel untuk photo booth", price: "Rp 250.000" },

  // ================= MULTIMEDIA =================
  { name: "TV LED 32 Inch", category: "Multimedia", description: "TV LED 32 inch", price: "Rp 350.000" },
  { name: "TV LED 42 Inch", category: "Multimedia", description: "TV LED 42 inch", price: "Rp 450.000" },
  { name: "TV LED 50 Inch", category: "Multimedia", description: "TV LED 50 inch", price: "Rp 750.000" },
  { name: "Screen 2x3", category: "Multimedia", description: "Layar proyektor 2x3 meter", price: "Rp 500.000" },
  { name: "Screen 3x4", category: "Multimedia", description: "Layar proyektor 3x4 meter", price: "Rp 750.000" },
  { name: "Screen 4x6", category: "Multimedia", description: "Layar proyektor 4x6 meter", price: "Rp 1.200.000" },
  { name: "Projector 3000 Lumens", category: "Multimedia", description: "Proyektor 3000 lumens", price: "Rp 750.000" },
  { name: "Projector 5000 Lumens", category: "Multimedia", description: "Proyektor 5000 lumens", price: "Rp 1.250.000" },
  { name: "Projector 10.000 Lumens", category: "Multimedia", description: "Proyektor 10.000 lumens", price: "Rp 2.500.000" },
  { name: "LED Screen Indoor", category: "Multimedia", description: "LED screen indoor", price: "Rp 600.000" },
  { name: "LED Screen Outdoor", category: "Multimedia", description: "LED screen outdoor", price: "Rp 1.000.000" },

  // ================= PODIUM =================
  { name: "Podium Kayu", category: "Podium", description: "Podium kayu klasik", price: "Rp 300.000" },
  { name: "Podium Akrilik", category: "Podium", description: "Podium akrilik modern", price: "Rp 750.000" },

  // ================= PRODUKSI =================
  { name: "Backdrop Printing", category: "Produksi", description: "Backdrop printing custom", price: "Rp 200.000" },

  // ================= LAINNYA =================
  { name: "Instalasi Listrik 2A", category: "Listrik", description: "Instalasi listrik 2 ampere", price: "Rp 100.000" },
  { name: "Instalasi Listrik 4A", category: "Listrik", description: "Instalasi listrik 4 ampere", price: "Rp 125.000" },
  { name: "Instalasi Listrik 6A", category: "Listrik", description: "Instalasi listrik 6 ampere", price: "Rp 150.000" },
  { name: "Instalasi Listrik 8A", category: "Listrik", description: "Instalasi listrik 8 ampere", price: "Rp 175.000" },
  { name: "Mini Garden", category: "Dekorasi", description: "Dekorasi mini garden", price: "Rp 250.000" },
  { name: "Toilet Portable", category: "Fasilitas", description: "Toilet portable event", price: "Rp 1.500.000" },
  { name: "HT", category: "Komunikasi", description: "Handy talkie komunikasi crew", price: "Rp 35.000" },

];