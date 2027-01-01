export type AreaEntry = {
  slug: string
  name: string
  region: 'Kota Bandung' | 'Kabupaten Bandung' | 'Kota Cimahi' | 'Bandung Barat'
  subareas: string[]
}

export const EVENT_SERVICES = [
  ['Sewa Tenda Bandung', 'Tenda Roder, Sarnafil, Kerucut, Bazar, dan Tenda Dekorasi'],
  ['Sewa Kursi Bandung', 'Kursi Futura, Tiffany, Crossback, Bar Stool, dan Sofa VIP'],
  ['Sewa Barikade Bandung', 'Barikade pembatas penonton konser, Rope Barrier VIP, dan pengaman jalur'],
  ['Sewa Panggung & Truss', 'Panggung modular, rigging truss aluminium, dan rangka backdrop'],
  ['Sewa Sound & Lighting', 'Sound system, mixer digital, PAR LED, moving head, dan LED Screen'],
  ['Sewa AC & Genset', 'AC Portable 5 PK, Misty Fan, Genset Silent 20 kVA, dan HT panitia'],
] as const

export const AREAS: AreaEntry[] = [
  // Kota Bandung (30 Kecamatan + Kelurahan)
  { slug: 'andir', name: 'Andir', region: 'Kota Bandung', subareas: ['Campaka', 'Ciroyom', 'Dunguscariang', 'Garuda', 'Kebonjeruk', 'Maleber'] },
  { slug: 'antapani', name: 'Antapani', region: 'Kota Bandung', subareas: ['Antapani Kidul', 'Antapani Kulon', 'Antapani Tengah', 'Antapani Wetan'] },
  { slug: 'arcamanik', name: 'Arcamanik', region: 'Kota Bandung', subareas: ['Cisaranten Bina Harapan', 'Cisaranten Endah', 'Cisaranten Kulon', 'Sukamiskin'] },
  { slug: 'astanaanyar', name: 'Astanaanyar', region: 'Kota Bandung', subareas: ['Cibadak', 'Karanganyar', 'Karasak', 'Nyengseret', 'Panjunan', 'Pelindunghewan'] },
  { slug: 'babakan-ciparay', name: 'Babakan Ciparay', region: 'Kota Bandung', subareas: ['Babakan', 'Babakanciparay', 'Cirangrang', 'Margahayu Utara', 'Margasuka', 'Sukahaji'] },
  { slug: 'bandung-kidul', name: 'Bandung Kidul', region: 'Kota Bandung', subareas: ['Batununggal', 'Kujangsari', 'Mengger', 'Wates'] },
  { slug: 'bandung-kulon', name: 'Bandung Kulon', region: 'Kota Bandung', subareas: ['Caringin', 'Cibuntu', 'Cigondewah Kaler', 'Cigondewah Kidul', 'Cigondewah Rahayu', 'Cijerah', 'Gempolsari', 'Warungmuncang'] },
  { slug: 'bandung-wetan', name: 'Bandung Wetan', region: 'Kota Bandung', subareas: ['Cihapit', 'Citarum', 'Tamansari'] },
  { slug: 'batununggal', name: 'Batununggal', region: 'Kota Bandung', subareas: ['Binong', 'Cibangkong', 'Gumuruh', 'Kacapiring', 'Kebongedang', 'Kebonwaru', 'Maleer', 'Samoja'] },
  { slug: 'bojongloa-kaler', name: 'Bojongloa Kaler', region: 'Kota Bandung', subareas: ['Babakan Asih', 'Babakan Tarogong', 'Jamika', 'Kopo', 'Suka Asih'] },
  { slug: 'bojongloa-kidul', name: 'Bojongloa Kidul', region: 'Kota Bandung', subareas: ['Cibaduyut', 'Cibaduyut Kidul', 'Cibaduyut Wetan', 'Kebon Lega', 'Mekarwangi', 'Situsaeur'] },
  { slug: 'buahbatu', name: 'Buahbatu', region: 'Kota Bandung', subareas: ['Cijawura', 'Jatisari', 'Margasari', 'Sekejati'] },
  { slug: 'cibeunying-kaler', name: 'Cibeunying Kaler', region: 'Kota Bandung', subareas: ['Cigadung', 'Cihaurgeulis', 'Neglasari', 'Sukaluyu'] },
  { slug: 'cibeunying-kidul', name: 'Cibeunying Kidul', region: 'Kota Bandung', subareas: ['Cicadas', 'Cikutra', 'Padasuka', 'Pasirlayung', 'Sukamaju', 'Sukapada'] },
  { slug: 'cibiru', name: 'Cibiru', region: 'Kota Bandung', subareas: ['Cipadung', 'Cisurupan', 'Palasari', 'Pasirbiru'] },
  { slug: 'cicendo', name: 'Cicendo', region: 'Kota Bandung', subareas: ['Arjuna', 'Husen Sastranegara', 'Pajajaran', 'Pamoyanan', 'Pasirkaliki', 'Sukaraja'] },
  { slug: 'cidadap', name: 'Cidadap', region: 'Kota Bandung', subareas: ['Ciumbuleuit', 'Hegarmanah', 'Ledeng'] },
  { slug: 'cinambo', name: 'Cinambo', region: 'Kota Bandung', subareas: ['Babakan Penghulu', 'Cisaranten Wetan', 'Pakemitan', 'Sukamulya'] },
  { slug: 'coblong', name: 'Coblong', region: 'Kota Bandung', subareas: ['Cipaganti', 'Dago', 'Lebakgede', 'Lebaksiliwangi', 'Sadangserang', 'Sekeloa'] },
  { slug: 'gedebage', name: 'Gedebage', region: 'Kota Bandung', subareas: ['Cimincrang', 'Cisaranten Kidul', 'Rancabolang', 'Rancanumpang'] },
  { slug: 'kiaracondong', name: 'Kiaracondong', region: 'Kota Bandung', subareas: ['Babakansari', 'Babakansurabaya', 'Cicaheum', 'Kebonkangkung', 'Kebunjayanti', 'Sukapura'] },
  { slug: 'lengkong', name: 'Lengkong', region: 'Kota Bandung', subareas: ['Burangrang', 'Cijagra', 'Cikawao', 'Lingkar Selatan', 'Malabar', 'Paledang', 'Turangga'] },
  { slug: 'mandalajati', name: 'Mandalajati', region: 'Kota Bandung', subareas: ['Jatihandap', 'Karangpamulang', 'Pasirimpun', 'Sindangjaya'] },
  { slug: 'panyileukan', name: 'Panyileukan', region: 'Kota Bandung', subareas: ['Cipadung Kidul', 'Cipadung Kulon', 'Cipadung Wetan', 'Mekarmulya'] },
  { slug: 'rancasari', name: 'Rancasari', region: 'Kota Bandung', subareas: ['Cipamokolan', 'Darwati', 'Manjahlega', 'Mekar Jaya'] },
  { slug: 'regol', name: 'Regol', region: 'Kota Bandung', subareas: ['Ancol', 'Balonggede', 'Ciateul', 'Cigereleng', 'Ciseureuh', 'Pasirluyu', 'Pungkur'] },
  { slug: 'sukajadi', name: 'Sukajadi', region: 'Kota Bandung', subareas: ['Cipedes', 'Pasteur', 'Sukabungah', 'Sukagalih', 'Sukawarna'] },
  { slug: 'sukasari', name: 'Sukasari', region: 'Kota Bandung', subareas: ['Gegerkalong', 'Isola', 'Sarijadi', 'Sukarasa'] },
  { slug: 'sumur-bandung', name: 'Sumur Bandung', region: 'Kota Bandung', subareas: ['Babakanciamis', 'Braga', 'Kebonpisang', 'Merdeka'] },
  { slug: 'ujungberung', name: 'Ujungberung', region: 'Kota Bandung', subareas: ['Cigending', 'Pasanggrahan', 'Pasirendah', 'Pasirjati', 'Pasirwangi'] },

  // Kota Cimahi (3 Kecamatan + 15 Kelurahan)
  { slug: 'cimahi-selatan', name: 'Cimahi Selatan', region: 'Kota Cimahi', subareas: ['Cibeber', 'Cibeureum', 'Leuwigajah', 'Melong', 'Utama'] },
  { slug: 'cimahi-tengah', name: 'Cimahi Tengah', region: 'Kota Cimahi', subareas: ['Baros', 'Cigugur Tengah', 'Cimahi', 'Karangmekar', 'Padasuka', 'Setiamanah'] },
  { slug: 'cimahi-utara', name: 'Cimahi Utara', region: 'Kota Cimahi', subareas: ['Cibabat', 'Cipageran', 'Citeureup', 'Pasirkaliki'] },

  // Kabupaten Bandung (31 Kecamatan)
  { slug: 'margaasih', name: 'Margaasih', region: 'Kabupaten Bandung', subareas: ['Cigondewah Hilir', 'Lagadar', 'Margaasih', 'Mekarrahayu', 'Nanjung', 'Rahayu'] },
  { slug: 'margahayu', name: 'Margahayu', region: 'Kabupaten Bandung', subareas: ['Margahayu Selatan', 'Margahayu Tengah', 'Sayati', 'Sukamenak', 'Sulaeman'] },
  { slug: 'soreang', name: 'Soreang', region: 'Kabupaten Bandung', subareas: ['Cingcin', 'Karamatmulya', 'Pamekaran', 'Panyirapan', 'Parungserab', 'Sadu', 'Sekarwangi', 'Soreang', 'Sukajadi', 'Sukanagara'] },
  { slug: 'baleendah', name: 'Baleendah', region: 'Kabupaten Bandung', subareas: ['Andir', 'Baleendah', 'Bojongmalaka', 'Jelekong', 'Malakasari', 'Manggahang', 'Rancamanyar', 'Wargamekar'] },
  { slug: 'bojongsoang', name: 'Bojongsoang', region: 'Kabupaten Bandung', subareas: ['Bojongsari', 'Bojongsoang', 'Buahbatu', 'Cipagalo', 'Lengkong', 'Tegalluar'] },
  { slug: 'cileunyi', name: 'Cileunyi', region: 'Kabupaten Bandung', subareas: ['Cibiru Hilir', 'Cibiru Wetan', 'Cileunyi Kulon', 'Cileunyi Wetan', 'Cimekar', 'Cinunuk'] },
  { slug: 'dayeuhkolot', name: 'Dayeuhkolot', region: 'Kabupaten Bandung', subareas: ['Cangkuang Kulon', 'Cangkuang Wetan', 'Citeureup', 'Dayeuhkolot', 'Pasawahan', 'Sukapura'] },
  { slug: 'rancaekek', name: 'Rancaekek', region: 'Kabupaten Bandung', subareas: ['Bojongloa', 'Bojongsalam', 'Cangkuang', 'Haurpugur', 'Jelegong', 'Linggar', 'Nanjungmekar', 'Rancaekek Kencana', 'Rancaekek Kulon', 'Rancaekek Wetan', 'Sangiang', 'Sukamanah', 'Sukamulya', 'Tegal Sumedang'] },
  { slug: 'banjaran', name: 'Banjaran', region: 'Kabupaten Bandung', subareas: ['Banjaran', 'Banjaran Wetan', 'Ciapus', 'Kamasan', 'Kiangroke', 'Margahurip', 'Mekarjaya', 'Neglasari', 'Pasirmulya', 'Sindangpanon', 'Tarajusari'] },
  { slug: 'katapang', name: 'Katapang', region: 'Kabupaten Bandung', subareas: ['Banyusari', 'Cilampeni', 'Gandasari', 'Katapang', 'Pangauban', 'Sangkanhurip', 'Sukamukti'] },
  { slug: 'cimenyan', name: 'Cimenyan', region: 'Kabupaten Bandung', subareas: ['Cibeunying', 'Ciburial', 'Cikadut', 'Cimenyan', 'Mandalamekar', 'Mekarmanik', 'Mekarsaluyu', 'Padasuka', 'Sindanglaya'] },
  { slug: 'cilengkrang', name: 'Cilengkrang', region: 'Kabupaten Bandung', subareas: ['Cilengkrang', 'Cipanjalu', 'Ciporeat', 'Girimekar', 'Jatiendah', 'Melatiwangi'] },
  { slug: 'arjasari', name: 'Arjasari', region: 'Kabupaten Bandung', subareas: ['Ancolmekar', 'Arjasari', 'Baros', 'Batukarut', 'Lebakwangi', 'Mangunjaya', 'Mekarjaya', 'Patrolsari', 'Pinggirsari', 'Rancakole', 'Wargaluyu'] },
  { slug: 'cangkuang', name: 'Cangkuang', region: 'Kabupaten Bandung', subareas: ['Bandasari', 'Cangkuang', 'Ciluncat', 'Jatisari', 'Nagrak', 'Pananjung', 'Tanjungsari'] },
  { slug: 'cicalengka', name: 'Cicalengka', region: 'Kabupaten Bandung', subareas: ['Babakan Peuteuy', 'Cicalengka Kulon', 'Cicalengka Wetan', 'Cikuya', 'Dampit', 'Margaasih', 'Nagrog', 'Narawita', 'Panenjoan', 'Tanjungwangi', 'Tenjolaya', 'Waluya'] },
  { slug: 'cikancung', name: 'Cikancung', region: 'Kabupaten Bandung', subareas: ['Cihanyir', 'Cikancung', 'Cikasungka', 'Ciluluk', 'Hegarmanah', 'Mandalaasri', 'Mekarlaksana', 'Srirahayu', 'Tanjunglaya'] },
  { slug: 'cimaung', name: 'Cimaung', region: 'Kabupaten Bandung', subareas: ['Campakamulya', 'Cikalong', 'Cimaung', 'Cipinang', 'Jagabaya', 'Malasari', 'Mekarsari', 'Pasirhuni', 'Sukamaju', 'Warjabakti'] },
  { slug: 'ciparay', name: 'Ciparay', region: 'Kabupaten Bandung', subareas: ['Babakan', 'Bumiwangi', 'Ciheulang', 'Cikoneng', 'Ciparay', 'Gunungleutik', 'Manggungharja', 'Mekarlaksana', 'Mekarsari', 'Pakutandang', 'Sagaracipta', 'Sarimahi', 'Serangmekar', 'Sumbersari'] },
  { slug: 'ciwidey', name: 'Ciwidey', region: 'Kabupaten Bandung', subareas: ['Ciwidey', 'Lebakmuncang', 'Nengkelan', 'Panundaan', 'Panyocokan', 'Rawabogo', 'Sukawening'] },
  { slug: 'ibun', name: 'Ibun', region: 'Kabupaten Bandung', subareas: ['Cibeet', 'Dukuh', 'Ibun', 'Karyalaksana', 'Laksana', 'Lampegan', 'Mekarwangi', 'Neglasari', 'Pangguh', 'Sudi', 'Talun', 'Tanggulun'] },
  { slug: 'kertasari', name: 'Kertasari', region: 'Kabupaten Bandung', subareas: ['Cibeureum', 'Cihawuk', 'Cikembang', 'Neglawangi', 'Resmitinggal', 'Santosa', 'Sukapura', 'Tarumajaya'] },
  { slug: 'kutawaringin', name: 'Kutawaringin', region: 'Kabupaten Bandung', subareas: ['Buninagara', 'Cibodas', 'Cilame', 'Gajahmekar', 'Jatisari', 'Jelegong', 'Kopo', 'Kutawaringin', 'Padasuka', 'Pameuntasan', 'Sukamulya'] },
  { slug: 'majalaya', name: 'Majalaya', region: 'Kabupaten Bandung', subareas: ['Biru', 'Bojong', 'Majakerta', 'Majalaya', 'Majasetra', 'Neglasari', 'Padaulun', 'Padamulya', 'Sukamaju', 'Sukamukti', 'Wangisagara'] },
  { slug: 'nagreg', name: 'Nagreg', region: 'Kabupaten Bandung', subareas: ['Bojong', 'Ciaro', 'Ciherang', 'Citaman', 'Ganjarsabar', 'Mandalawangi', 'Nagreg', 'Nagreg Kendan'] },
  { slug: 'pacet', name: 'Pacet', region: 'Kabupaten Bandung', subareas: ['Cikawao', 'Cikitu', 'Cinanggela', 'Cipeujeuh', 'Girimulya', 'Mandalahaji', 'Maruyung', 'Mekarjaya', 'Mekarsari', 'Nagrak', 'Pangauban', 'Sukarame', 'Tanjungwangi'] },
  { slug: 'pameungpeuk', name: 'Pameungpeuk', region: 'Kabupaten Bandung', subareas: ['Bojongkunci', 'Bojongmanggu', 'Langonsari', 'Rancatungku', 'Sukasari', 'Rancamulya'] },
  { slug: 'pangalengan', name: 'Pangalengan', region: 'Kabupaten Bandung', subareas: ['Banjarsari', 'Lamajang', 'Margaluyu', 'Margamekar', 'Margamukti', 'Margamulya', 'Pangalengan', 'Pulosari', 'Sukaluyu', 'Sukamanah', 'Tribaktimulya', 'Wanasuka', 'Warnasari'] },
  { slug: 'paseh', name: 'Paseh', region: 'Kabupaten Bandung', subareas: ['Cigentur', 'Cijagra', 'Cipaku', 'Cipedes', 'Drawati', 'Karangtunggal', 'Loa', 'Mekarpawitan', 'Sindangsari', 'Sukamanah', 'Sukamantri', 'Tangsimekar'] },
  { slug: 'pasirjambu', name: 'Pasirjambu', region: 'Kabupaten Bandung', subareas: ['Cibodas', 'Cikoneng', 'Cisondari', 'Cukanggenteng', 'Margamulya', 'Mekarmaju', 'Mekarsari', 'Pasirjambu', 'Sugihmukti', 'Tenjolaya'] },
  { slug: 'rancabali', name: 'Rancabali', region: 'Kabupaten Bandung', subareas: ['Alamendah', 'Cipelah', 'Indragiri', 'Patengan', 'Sukaresmi'] },
  { slug: 'solokanjeruk', name: 'Solokanjeruk', region: 'Kabupaten Bandung', subareas: ['Bojongemas', 'Cibodas', 'Langensari', 'Padamukti', 'Panyadap', 'Rancakasumba', 'Solokanjeruk'] },

  // Bandung Barat (Area Populer Event di Bandung Raya)
  { slug: 'lembang', name: 'Lembang', region: 'Bandung Barat', subareas: ['Cibodas', 'Cibogo', 'Cikahuripan', 'Cikidang', 'Cikole', 'Gudangkahuripan', 'Jayagiri', 'Kayuambon', 'Langensari', 'Lembang', 'Mekarwangi', 'Pagerwangi', 'Sukajaya', 'Suntenjaya', 'Wangunharja', 'Wangunsari'] },
  { slug: 'padalarang', name: 'Padalarang', region: 'Bandung Barat', subareas: ['Cempakamekar', 'Ciburuy', 'Cimerang', 'Cipeundeuy', 'Jayamekar', 'Kertajaya', 'Kertamulya', 'Laksanamekar', 'Padalarang', 'Tagogapu'] },
  { slug: 'parongpong', name: 'Parongpong', region: 'Bandung Barat', subareas: ['Cigugur Girang', 'Cihanjuang', 'Cihanjuang Rahayu', 'Cihideung', 'Ciwaruga', 'Karyawangi', 'Sariwangi'] },
  { slug: 'ngamprah', name: 'Ngamprah', region: 'Bandung Barat', subareas: ['Bojongkoneng', 'Cilame', 'Cimanggu', 'Cimareme', 'Gadobangkong', 'Margajaya', 'Mekarsari', 'Ngamprah', 'Pakuhaji', 'Sukatani', 'Tanimulya'] },
]

export function getArea(slug: string) {
  return AREAS.find((a) => a.slug === slug) ?? null
}
