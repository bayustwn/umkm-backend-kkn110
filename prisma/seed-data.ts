// Data seed idempoten untuk 12 UMKM dan seluruh produknya.
// Foto menggunakan CDN Pexels dengan crop seragam (hero 1200x800, produk 600x450).

export interface SeedProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface SeedUmkm {
  id: string;
  name: string;
  address: string;
  phone: string;
  description: string;
  status: 'active' | 'pending';
  image: string;
  latitude: number;
  longitude: number;
  categoryId: string;
  products: SeedProduct[];
}

export const SEED_CATEGORIES: { id: string; name: string }[] = [
  { id: 'c1', name: 'Kuliner' },
  { id: 'c2', name: 'Kue & Roti' },
  { id: 'c3', name: 'Kopi & Minuman' },
  { id: 'c4', name: 'Kriya & Tanaman' },
  { id: 'c5', name: 'Fashion' },
  { id: 'c6', name: 'Jasa' },
  { id: 'c7', name: 'Kecantikan' },
  { id: 'c8', name: 'Pertanian' },
  { id: 'c9', name: 'Peternakan' },
  { id: 'c10', name: 'Perdagangan' },
  { id: 'c11', name: 'Otomotif' },
  { id: 'c12', name: 'Pendidikan' },
];

export function pexelsImage(photoId: number, width: number, height: number): string {
  return `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=${width}&h=${height}&fit=crop`;
}

export const SEED_UMKM: SeedUmkm[] = [
  {
    id: 'u1',
    name: 'Warung Bu Sari',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567801',
    description:
      'Warung makanan rumahan khas Jawa Timur dengan menu nasi campur, rawon, pecel, dan ayam bakar. Dimasak setiap hari dengan bumbu pilihan, cocok untuk makan siang keluarga.',
    status: 'active',
    image: pexelsImage(34156954, 1200, 800),
    latitude: -7.2524,
    longitude: 112.6761,
    categoryId: 'c1',
    products: [
      {
        id: 'u1-p1',
        name: 'Nasi Pecel Komplit',
        description:
          'Nasi putih hangat dengan sayur pecel, sambal kacang, rempeyek, dan lauk pilihan. Bumbu kacangnya gurih legit, cocok untuk makan siang.',
        price: 15000,
        image: pexelsImage(37073149, 600, 450),
      },
      {
        id: 'u1-p2',
        name: 'Nasi Sayur Lodeh',
        description:
          'Nasi putih dengan sayur lodeh santan, tempe, tahu, dan sambal terasi. Kuah lodehnya ringan dan tidak terlalu pedas.',
        price: 16000,
        image: pexelsImage(37090678, 600, 450),
      },
      {
        id: 'u1-p3',
        name: 'Nasi Uduk Ayam Goreng',
        description:
          'Nasi uduk gurih dengan ayam goreng bumbu kuning, sambal kacang, dan bawang goreng. Aromanya harum dan porsinya pas.',
        price: 17000,
        image: pexelsImage(38343257, 600, 450),
      },
      {
        id: 'u1-p4',
        name: 'Mie Goreng Jawa',
        description:
          'Mie kuning ditumis dengan bumbu bawang, kecap manis, sayuran, dan telur. Disajikan hangat bersama acar timun.',
        price: 18000,
        image: pexelsImage(37067920, 600, 450),
      },
      {
        id: 'u1-p5',
        name: 'Nasi Campur Bu Sari',
        description:
          'Kombinasi nasi putih, aneka lauk rumahan, sambal, dan lalapan. Pilihan praktis untuk makan siang lengkap dengan rasa khas Jawa Timur.',
        price: 19000,
        image: pexelsImage(36299859, 600, 450),
      },
      {
        id: 'u1-p6',
        name: 'Nasi Soto Ayam',
        description:
          'Soto ayam berkuah bening dengan suwiran ayam, telur rebus, kentang goreng, dan emping. Dimakan bersama nasi putih dan sambal.',
        price: 20000,
        image: pexelsImage(37823049, 600, 450),
      },
      {
        id: 'u1-p7',
        name: 'Gado-Gado Segar',
        description:
          'Aneka sayur rebus, tahu, tempe, dan telur disiram bumbu kacang ulek. Dilengkapi lontong dan kerupuk untuk rasa yang kaya.',
        price: 21000,
        image: pexelsImage(37073625, 600, 450),
      },
      {
        id: 'u1-p8',
        name: 'Nasi Ayam Bakar',
        description:
          'Ayam bakar bumbu kecap yang manis gurih, disajikan dengan nasi putih hangat, lalapan segar, dan sambal tomat.',
        price: 22000,
        image: pexelsImage(37233980, 600, 450),
      },
      {
        id: 'u1-p9',
        name: 'Nasi Rawon Sapi',
        description:
          'Rawon daging sapi dengan kuah kluwek yang pekat dan aroma rempah harum. Disajikan bersama nasi, tauge, dan sambal.',
        price: 23000,
        image: pexelsImage(35183796, 600, 450),
      },
      {
        id: 'u1-p10',
        name: 'Nasi Ikan Goreng Sambal',
        description:
          'Ikan goreng garing dengan sambal bawang pedas, nasi putih hangat, dan lalapan segar. Rasa gurihnya cocok buat pecinta pedas.',
        price: 24000,
        image: pexelsImage(20089298, 600, 450),
      },
      {
        id: 'u1-p11',
        name: 'Nasi Ayam Penyet Komplit',
        description:
          'Ayam goreng gurih yang dipenyet bersama sambal terasi pedas, disajikan dengan nasi putih, tahu, tempe, dan lalapan.',
        price: 25000,
        image: pexelsImage(33328012, 600, 450),
      },
      {
        id: 'u1-p12',
        name: 'Paket Nasi Tumpeng Mini',
        description:
          'Paket nasi tumpeng kecil dengan aneka lauk dan sayur untuk perayaan keluarga. Porsi cukup untuk 3-4 orang, dikemas rapi.',
        price: 26000,
        image: pexelsImage(37205641, 600, 450),
      },
    ],
  },
  {
    id: 'u2',
    name: 'Roti & Kue Mbah Karti',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567802',
    description:
      'Usaha roti dan kue rumahan sejak 2012 yang mengandalkan resep keluarga. Menyediakan roti tawar, roti manis, bolu, brownies, dan pie buah dengan bahan segar tanpa pengawet.',
    status: 'active',
    image: pexelsImage(38959004, 1200, 800),
    latitude: -7.2521,
    longitude: 112.6764,
    categoryId: 'c2',
    products: [
      {
        id: 'u2-p1',
        name: 'Roti Tawar Gandum',
        description:
          'Roti tawar gandum lembut dengan serat halus, dipanggang setiap pagi. Pas disajikan dengan selai, susu, atau dibuat sandwich.',
        price: 12000,
        image: pexelsImage(15009979, 600, 450),
      },
      {
        id: 'u2-p2',
        name: 'Roti Manis Keju',
        description:
          'Roti manis lembut berisi keju gurih dan sedikit taburan gula. Enak dinikmati hangat bersama teh atau kopi.',
        price: 13000,
        image: pexelsImage(7543099, 600, 450),
      },
      {
        id: 'u2-p3',
        name: 'Roti Sobek Cokelat',
        description:
          'Roti sobek empuk dengan isian cokelat lumer, mudah disobek dan dibagi. Cocok untuk camilan keluarga atau bekal anak.',
        price: 14000,
        image: pexelsImage(1383908, 600, 450),
      },
      {
        id: 'u2-p4',
        name: 'Bolu Pandan Lembut',
        description:
          'Bolu pandan panggang dengan tekstur lembut dan aroma pandan alami. Manisnya pas dan cocok untuk suguhan tamu.',
        price: 15000,
        image: pexelsImage(34276088, 600, 450),
      },
      {
        id: 'u2-p5',
        name: 'Brownies Kukus Keju',
        description:
          'Brownies kukus cokelat pekat dengan lapisan keju parut di atasnya. Teksturnya moist dan tidak terlalu manis.',
        price: 16000,
        image: pexelsImage(27848148, 600, 450),
      },
      {
        id: 'u2-p6',
        name: 'Kue Lapis Surabaya',
        description:
          'Kue lapis Surabaya dengan lapisan bolu lembut, selai, dan olesan cokelat. Resep keluarga dengan rasa klasik yang legit.',
        price: 17000,
        image: pexelsImage(24038977, 600, 450),
      },
      {
        id: 'u2-p7',
        name: 'Pie Buah Segar',
        description:
          'Pie buah dengan kulit pastry renyah, vla lembut, dan aneka buah segar di atasnya. Disajikan dingin agar lebih menyegarkan.',
        price: 18000,
        image: pexelsImage(5709933, 600, 450),
      },
      {
        id: 'u2-p8',
        name: 'Paket Roti & Kue Spesial',
        description:
          'Paket berisi aneka roti manis, bolu, dan kue pilihan Mbah Karti. Pas untuk hantaran, arisan, atau acara keluarga.',
        price: 19000,
        image: pexelsImage(18852481, 600, 450),
      },
    ],
  },
  {
    id: 'u3',
    name: 'Kedai Kopi Ngopi Bareng',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567803',
    description:
      'Kedai kopi kecil di Manukan Wetan yang menyajikan kopi seduh manual, es kopi susu gula aren, dan aneka minuman non-kopi. Tempat santai warga sambil menikmati racikan barista lokal.',
    status: 'active',
    image: pexelsImage(39784928, 1200, 800),
    latitude: -7.251799999999999,
    longitude: 112.6767,
    categoryId: 'c3',
    products: [
      {
        id: 'u3-p1',
        name: 'Kopi Susu Gula Aren',
        description:
          'Espresso house blend dipadukan susu segar dan gula aren cair. Manisnya lembut dengan aroma kopi yang tetap terasa.',
        price: 18000,
        image: pexelsImage(6895939, 600, 450),
      },
      {
        id: 'u3-p2',
        name: 'Es Kopi Americano',
        description:
          'Dua shot espresso disajikan dingin dengan air dan es batu. Pahit bersih dan ringan, cocok untuk menemani aktivitas siang.',
        price: 19000,
        image: pexelsImage(4869290, 600, 450),
      },
      {
        id: 'u3-p3',
        name: 'Es Teh Lemon',
        description:
          'Teh hitam seduh dingin dengan perasan lemon segar dan sedikit madu. Segar, tidak terlalu manis, dan bikin melek.',
        price: 20000,
        image: pexelsImage(33720736, 600, 450),
      },
      {
        id: 'u3-p4',
        name: 'Latte Dingin Spesial',
        description:
          'Espresso dengan susu creamy dan es batu, diaduk hingga lembut. Rasa kopinya seimbang dengan gurihnya susu.',
        price: 21000,
        image: pexelsImage(9838373, 600, 450),
      },
      {
        id: 'u3-p5',
        name: 'Es Kopi Susu Creamy',
        description:
          'Kopi susu dingin dengan campuran krim dan es batu. Teksturnya lembut dengan rasa manis gurih yang disukai banyak orang.',
        price: 22000,
        image: pexelsImage(35229818, 600, 450),
      },
      {
        id: 'u3-p6',
        name: 'Milk Tea Spesial',
        description:
          'Teh susu dingin dengan aroma teh pekat dan susu segar. Disajikan dengan es batu, pas untuk pelepas dahaga.',
        price: 23000,
        image: pexelsImage(8980388, 600, 450),
      },
    ],
  },
  {
    id: 'u4',
    name: 'Wetan Asri',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567804',
    description:
      'Mengolah tanaman hias, pot terakota, dan kerajinan anyaman bambu menjadi produk ramah lingkungan untuk rumah. Cocok untuk dekorasi ruangan, taman kecil, dan suvenir khas Surabaya.',
    status: 'active',
    image: pexelsImage(36620948, 1200, 800),
    latitude: -7.2515,
    longitude: 112.677,
    categoryId: 'c4',
    products: [
      {
        id: 'u4-p1',
        name: 'Sukulen Mini Pot',
        description:
          'Tanaman sukulen kecil dalam pot mungil, mudah dirawat dan cocok untuk meja kerja. Disiram cukup seminggu sekali.',
        price: 25000,
        image: pexelsImage(9413778, 600, 450),
      },
      {
        id: 'u4-p2',
        name: 'Lidah Mertua Pot Kecil',
        description:
          'Tanaman lidah mertua dalam pot kecil yang tahan panas dan tidak butuh banyak air. Bagus untuk mempercantik ruangan.',
        price: 26000,
        image: pexelsImage(4505164, 600, 450),
      },
      {
        id: 'u4-p3',
        name: 'Tanaman Sirih Gading',
        description:
          'Sirih gading merambat dengan daun hijau segar, cocok diletakkan di rak atau gantung. Mudah tumbuh di dalam ruangan.',
        price: 27000,
        image: pexelsImage(7656434, 600, 450),
      },
      {
        id: 'u4-p4',
        name: 'Kaktus Hias Pot Keramik',
        description:
          'Kaktus hias berduri halus dalam pot keramik polos. Perawatan mudah, cocok untuk dekorasi meja atau hadiah kecil.',
        price: 28000,
        image: pexelsImage(32532120, 600, 450),
      },
      {
        id: 'u4-p5',
        name: 'Pot Terakota Handmade',
        description:
          'Pot terakota buatan pengrajin lokal dengan permukaan alami. Kuat, porous, dan cocok untuk berbagai tanaman hias.',
        price: 29000,
        image: pexelsImage(9709224, 600, 450),
      },
      {
        id: 'u4-p6',
        name: 'Vas Keramik Rustic',
        description:
          'Vas keramik bergaya rustic untuk bunga kering atau tanaman kecil. Warna earth tone cocok dengan dekorasi ruangan hangat.',
        price: 30000,
        image: pexelsImage(14122227, 600, 450),
      },
      {
        id: 'u4-p7',
        name: 'Keranjang Bambu Serbaguna',
        description:
          'Keranjang anyaman bambu untuk menyimpan buah, bumbu dapur, atau barang kecil. Anyamannya rapat dan kuat.',
        price: 31000,
        image: pexelsImage(14779441, 600, 450),
      },
      {
        id: 'u4-p8',
        name: 'Tas Anyaman Pandan',
        description:
          'Tas anyaman pandan ringan dengan bentuk sederhana untuk kegiatan harian. Cocok untuk belanja, kuliah, atau jalan santai.',
        price: 32000,
        image: pexelsImage(26692145, 600, 450),
      },
      {
        id: 'u4-p9',
        name: 'Hiasan Dinding Rotan',
        description:
          'Hiasan dinding dari rotan dengan motif anyaman etnik. Memberi sentuhan hangat untuk ruang tamu atau kamar.',
        price: 33000,
        image: pexelsImage(35996127, 600, 450),
      },
      {
        id: 'u4-p10',
        name: 'Paket Tanaman Hias Ruangan',
        description:
          'Paket berisi tanaman hias pilihan dan pot kecil untuk mempercantik ruangan. Sudah termasuk panduan perawatan singkat.',
        price: 34000,
        image: pexelsImage(4751969, 600, 450),
      },
    ],
  },
  {
    id: 'ux0',
    name: 'Batik Ayu Manukan',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567901',
    description:
      'Butik batik dan busana muslim di Manukan Wetan yang menyediakan batik tulis, kemeja, dress, hijab, dan kebaya modern. Dikerjakan pengrajin lokal dengan motif warisan khas Jawa Timur.',
    status: 'active',
    image: pexelsImage(35189054, 1200, 800),
    latitude: -7.2512,
    longitude: 112.6773,
    categoryId: 'c5',
    products: [
      {
        id: 'ux0-p1',
        name: 'Scrunchie Batik',
        description:
          'Scrunchie kain batik motif pilihan, lembut di rambut dan tidak mudah melar. Cocok untuk aksesori harian atau oleh-oleh.',
        price: 10000,
        image: pexelsImage(34465333, 600, 450),
      },
      {
        id: 'ux0-p2',
        name: 'Pouch Batik Kecil',
        description:
          'Pouch kain batik beralas lembut untuk menyimpan uang, kosmetik, atau kabel charger. Risletingnya kuat dan jahitannya rapi.',
        price: 11000,
        image: pexelsImage(4610857, 600, 450),
      },
      {
        id: 'ux0-p3',
        name: 'Ikat Rambut Kain Perca',
        description:
          'Ikat rambut dari kain perca batik dengan warna cerah. Ringan, nyaman dipakai, dan cocok untuk pelengkap gaya sehari-hari.',
        price: 12000,
        image: pexelsImage(10682943, 600, 450),
      },
      {
        id: 'ux0-p4',
        name: 'Kaos Oblong Polos',
        description:
          'Kaos oblong bahan katun combed yang adem dan menyerap keringat. Potongan reguler, nyaman untuk kegiatan santai.',
        price: 13000,
        image: pexelsImage(21382459, 600, 450),
      },
      {
        id: 'ux0-p5',
        name: 'Kaus Kaki Motif',
        description:
          'Kaus kaki motif batik modern dengan bahan rajut lembut. Nyaman dipakai seharian dan cocok untuk berbagai warna sepatu.',
        price: 14000,
        image: pexelsImage(5531542, 600, 450),
      },
      {
        id: 'ux0-p6',
        name: 'Kemeja Flanel',
        description:
          'Kemeja flanel lengan panjang dengan bahan lembut dan potongan santai. Cocok untuk gaya kasual atau agenda luar ruangan.',
        price: 15000,
        image: pexelsImage(36730439, 600, 450),
      },
      {
        id: 'ux0-p7',
        name: 'Blouse Katun',
        description:
          'Blouse katun berpotongan longgar dengan jahitan rapi. Adem dipakai siang hari dan mudah dipadukan dengan rok atau celana.',
        price: 16000,
        image: pexelsImage(7679742, 600, 450),
      },
      {
        id: 'ux0-p8',
        name: 'Rok Plisket',
        description:
          'Rok plisket berpinggang karet yang nyaman dan tidak membatasi gerak. Cocok untuk acara santai maupun ke kantor.',
        price: 17000,
        image: pexelsImage(8387124, 600, 450),
      },
      {
        id: 'ux0-p9',
        name: 'Daster Batik',
        description:
          'Daster batik bahan rayon yang adem dan jatuh lembut di badan. Praktis dipakai di rumah atau untuk ke warung.',
        price: 18000,
        image: pexelsImage(32072610, 600, 450),
      },
      {
        id: 'ux0-p10',
        name: 'Kemeja Batik Pria',
        description:
          'Kemeja batik lengan panjang bahan katun dengan motif klasik. Jahitan rapi dan potongan pas untuk kerja atau acara keluarga.',
        price: 19000,
        image: pexelsImage(7679784, 600, 450),
      },
      {
        id: 'ux0-p11',
        name: 'Blouse Batik Wanita',
        description:
          'Blouse batik dengan warna lembut dan bahan adem. Bisa dipadukan dengan rok atau celana bahan untuk acara formal.',
        price: 20000,
        image: pexelsImage(36730407, 600, 450),
      },
      {
        id: 'ux0-p12',
        name: 'Hijab Voal Premium',
        description:
          'Hijab voal premium dengan tekstur halus dan jatuh rapi. Bahannya mudah diatur, adem, dan tidak menerawang.',
        price: 21000,
        image: pexelsImage(33519724, 600, 450),
      },
      {
        id: 'ux0-p13',
        name: 'Pashmina Ceruty',
        description:
          'Pashmina ceruty dengan bahan flowy yang mudah dibentuk. Lembut di kulit dan cocok untuk acara harian maupun kondangan.',
        price: 22000,
        image: pexelsImage(36204399, 600, 450),
      },
      {
        id: 'ux0-p14',
        name: 'Setelan Hijab Harian',
        description:
          'Setelan hijab bernuansa floral dengan warna cerah dan bahan ringan. Praktis dipakai untuk kegiatan sehari-hari.',
        price: 23000,
        image: pexelsImage(40507358, 600, 450),
      },
      {
        id: 'ux0-p15',
        name: 'Kain Batik Cap 2m',
        description:
          'Kain batik cap ukuran 2 meter berbahan katun primis. Motif rapi dengan warna yang tidak mudah pudar.',
        price: 24000,
        image: pexelsImage(10682942, 600, 450),
      },
      {
        id: 'ux0-p16',
        name: 'Outer Rajut Wanita',
        description:
          'Outer rajut lembut berpotongan longgar untuk melengkapi penampilan. Cocok dipakai di ruangan ber-AC atau saat sore hari.',
        price: 25000,
        image: pexelsImage(6919423, 600, 450),
      },
      {
        id: 'ux0-p17',
        name: 'Dress Batik Modern',
        description:
          'Dress batik dengan potongan modern dan bahan adem. Nyaman dipakai ke acara keluarga atau ke kantor.',
        price: 26000,
        image: pexelsImage(8307678, 600, 450),
      },
      {
        id: 'ux0-p18',
        name: 'Dress Pesta Merah',
        description:
          'Dress pesta warna merah dengan bahan jatuh dan potongan elegan. Cocok untuk acara malam atau perayaan spesial.',
        price: 27000,
        image: pexelsImage(36730409, 600, 450),
      },
      {
        id: 'ux0-p19',
        name: 'Dress Kantor Wanita',
        description:
          'Dress kantor berpotongan simpel dengan bahan yang tidak mudah kusut. Nyaman dipakai seharian di ruang kerja.',
        price: 28000,
        image: pexelsImage(8386669, 600, 450),
      },
      {
        id: 'ux0-p20',
        name: 'Setelan Blazer Pria',
        description:
          'Setelan blazer pria dengan potongan slim fit dan jahitan rapi. Cocok untuk acara formal, presentasi, atau kondangan.',
        price: 29000,
        image: pexelsImage(6069072, 600, 450),
      },
      {
        id: 'ux0-p21',
        name: 'Blazer Kerja Wanita',
        description:
          'Blazer kerja wanita dengan bahan tebal dan lining nyaman. Memberi kesan rapi untuk wawancara atau kerja harian.',
        price: 30000,
        image: pexelsImage(21391398, 600, 450),
      },
      {
        id: 'ux0-p22',
        name: 'Batik Tulis Motif Kawung',
        description:
          'Kain batik tulis motif Kawung dengan pewarnaan alami. Dikerjakan pengrajin lokal, cocok untuk kemeja atau koleksi.',
        price: 31000,
        image: pexelsImage(34161634, 600, 450),
      },
      {
        id: 'ux0-p23',
        name: 'Batik Tulis Motif Parang',
        description:
          'Batik tulis motif Parang dengan garis diagonal khas Jawa. Detail halus dan warna kalem untuk busana formal.',
        price: 32000,
        image: pexelsImage(36839640, 600, 450),
      },
      {
        id: 'ux0-p24',
        name: 'Kebaya Brokat Premium',
        description:
          'Kebaya brokat dengan bordir halus dan bahan nyaman. Cocok untuk wisuda, kondangan, atau acara keluarga.',
        price: 33000,
        image: pexelsImage(36772528, 600, 450),
      },
      {
        id: 'ux0-p25',
        name: 'Dress Wisuda Batik',
        description:
          'Dress batik berbahan katun rayon yang ringan dan tidak panas. Potongan sopan untuk wisuda atau acara kampus.',
        price: 34000,
        image: pexelsImage(32549955, 600, 450),
      },
      {
        id: 'ux0-p26',
        name: 'Setelan Batik Keluarga',
        description:
          'Setelan batik satu tema untuk keluarga dengan bahan katun adem. Seragam serasi untuk lebaran, arisan, atau foto keluarga.',
        price: 35000,
        image: pexelsImage(40242022, 600, 450),
      },
      {
        id: 'ux0-p27',
        name: 'Paket Hijab Keluarga',
        description:
          'Paket berisi beberapa hijab warna senada untuk ibu dan anak. Bahan lembut, adem, dan mudah dipadukan.',
        price: 36000,
        image: pexelsImage(4911458, 600, 450),
      },
      {
        id: 'ux0-p28',
        name: 'Batik Tulis Premium 2m',
        description:
          'Kain batik tulis premium ukuran 2 meter dengan detail halus. Cocok untuk busana formal atau bahan koleksi.',
        price: 37000,
        image: pexelsImage(35243199, 600, 450),
      },
    ],
  },
  {
    id: 'ux1',
    name: 'Bersih Wangi Laundry & Permak',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567902',
    description:
      'Layanan laundry kiloan, jasa bersih-bersih rumah, sofa, karpet, hingga permak dan jahit pakaian di Manukan Wetan. Dikerjakan tim teliti dengan deterjen ramah lingkungan dan hasil rapi.',
    status: 'active',
    image: pexelsImage(6195125, 1200, 800),
    latitude: -7.2509,
    longitude: 112.6776,
    categoryId: 'c6',
    products: [
      {
        id: 'ux1-p1',
        name: 'Cuci Kering 2 kg',
        description:
          'Paket cuci kering untuk pakaian harian. Dicuci dengan deterjen lembut, dikeringkan, lalu dilipat rapi sebelum diambil.',
        price: 11000,
        image: pexelsImage(9669475, 600, 450),
      },
      {
        id: 'ux1-p2',
        name: 'Cuci Setrika 2 kg',
        description:
          'Pakaian dicuci bersih, dikeringkan, lalu disetrika rapi. Wangi dan siap dipakai kembali untuk aktivitas harian.',
        price: 12000,
        image: pexelsImage(27177591, 600, 450),
      },
      {
        id: 'ux1-p3',
        name: 'Setrika Saja 2 kg',
        description:
          'Layanan setrika untuk pakaian yang sudah bersih. Hasil rapi, wangi, dan dilipat sesuai permintaan.',
        price: 13000,
        image: pexelsImage(10565609, 600, 450),
      },
      {
        id: 'ux1-p4',
        name: 'Cuci Kering 3 kg',
        description:
          'Paket cuci kering 3 kg untuk pakaian sekeluarga. Pengerjaan cepat dengan deterjen ramah lingkungan.',
        price: 14000,
        image: pexelsImage(5591587, 600, 450),
      },
      {
        id: 'ux1-p5',
        name: 'Cuci Setrika 3 kg',
        description:
          'Cuci dan setrika 3 kg pakaian dengan hasil bersih dan rapi. Pilihan hemat untuk kebutuhan mingguan.',
        price: 15000,
        image: pexelsImage(8774373, 600, 450),
      },
      {
        id: 'ux1-p6',
        name: 'Cuci Kering 5 kg',
        description:
          'Layanan cuci kering 5 kg untuk tumpukan pakaian kotor. Dikerjakan tim berpengalaman dan selesai tepat waktu.',
        price: 16000,
        image: pexelsImage(14361266, 600, 450),
      },
      {
        id: 'ux1-p7',
        name: 'Cuci Setrika 5 kg',
        description:
          'Paket lengkap cuci dan setrika 5 kg. Pakaian kembali bersih, wangi, dan rapi siap masuk lemari.',
        price: 17000,
        image: pexelsImage(8774513, 600, 450),
      },
      {
        id: 'ux1-p8',
        name: 'Cuci Selimut',
        description:
          'Selimut tebal dicuci dengan mesin kapasitas besar dan deterjen lembut. Dikeringkan hingga benar-benar kering dan wangi.',
        price: 18000,
        image: pexelsImage(8774452, 600, 450),
      },
      {
        id: 'ux1-p9',
        name: 'Cuci Seprai & Bed Cover',
        description:
          'Seprai dan bed cover dicuci bersih, noda membandel dihilangkan, lalu dilipat rapi. Kamar terasa lebih segar.',
        price: 19000,
        image: pexelsImage(8774409, 600, 450),
      },
      {
        id: 'ux1-p10',
        name: 'Cuci Gorden',
        description:
          'Gorden dicuci sesuai bahan agar warna tetap terjaga. Setelah kering, gorden siap dipasang kembali.',
        price: 20000,
        image: pexelsImage(36863048, 600, 450),
      },
      {
        id: 'ux1-p11',
        name: 'Cuci Boneka',
        description:
          'Boneka dicuci lembut dengan deterjen khusus, lalu dikeringkan merata. Bulunya kembali bersih dan tidak menggumpal.',
        price: 21000,
        image: pexelsImage(8774371, 600, 450),
      },
      {
        id: 'ux1-p12',
        name: 'Cuci Tas & Sepatu',
        description:
          'Tas dan sepatu dibersihkan bagian dalam maupun luarnya. Noda dan bau hilang, warna kembali cerah.',
        price: 22000,
        image: pexelsImage(8774562, 600, 450),
      },
      {
        id: 'ux1-p13',
        name: 'Cuci Karpet',
        description:
          'Karpet dibersihkan dengan penyedot dan sampo khusus. Debu, noda, dan bau tidak sedap hilang tanpa merusak serat.',
        price: 23000,
        image: pexelsImage(6195949, 600, 450),
      },
      {
        id: 'ux1-p14',
        name: 'Cuci Sofa 1 Dudukan',
        description:
          'Sofa satu dudukan dibersihkan dengan bahan pembersih yang aman untuk kain. Hasilnya segar dan bebas debu.',
        price: 24000,
        image: pexelsImage(6195122, 600, 450),
      },
      {
        id: 'ux1-p15',
        name: 'Cuci Sofa 2 Dudukan',
        description:
          'Pembersihan sofa dua dudukan hingga ke sela-sela bantalan. Kain lebih bersih dan ruangan terasa lebih nyaman.',
        price: 25000,
        image: pexelsImage(6195277, 600, 450),
      },
      {
        id: 'ux1-p16',
        name: 'Cuci Sofa 3 Dudukan',
        description:
          'Layanan cuci sofa tiga dudukan untuk sofa keluarga. Noda dan bau membandel diangkat dengan pembersih khusus.',
        price: 26000,
        image: pexelsImage(6195275, 600, 450),
      },
      {
        id: 'ux1-p17',
        name: 'Cuci Kasur & Spring Bed',
        description:
          'Kasur dibersihkan dari debu, tungau, dan noda keringat. Tidur jadi lebih nyaman dan bersih.',
        price: 27000,
        image: pexelsImage(6196694, 600, 450),
      },
      {
        id: 'ux1-p18',
        name: 'Bersih Kamar Mandi',
        description:
          'Kamar mandi dikeruk, disikat, dan didesinfeksi hingga kerak dan noda hilang. Kamar mandi kembali segar.',
        price: 28000,
        image: pexelsImage(6197108, 600, 450),
      },
      {
        id: 'ux1-p19',
        name: 'Bersih Dapur',
        description:
          'Membersihkan area dapur mulai dari meja, kompor, hingga lantai. Lemak membandel diangkat hingga dapur kembali bersih.',
        price: 29000,
        image: pexelsImage(6195274, 600, 450),
      },
      {
        id: 'ux1-p20',
        name: 'Bersih Rumah 1 Lantai',
        description:
          'Jasa bersih-bersih rumah satu lantai meliputi sapu, pel, dan lap debu. Rumah rapi dan nyaman tanpa perlu repot.',
        price: 30000,
        image: pexelsImage(9462135, 600, 450),
      },
      {
        id: 'ux1-p21',
        name: 'Bersih Rumah 2 Lantai',
        description:
          'Pembersihan menyeluruh rumah dua lantai termasuk kamar dan ruang keluarga. Tim datang lengkap dengan peralatan.',
        price: 31000,
        image: pexelsImage(3769711, 600, 450),
      },
      {
        id: 'ux1-p22',
        name: 'Bersih Kamar & Bed',
        description:
          'Kamar dirapikan, kasur dirapikan, dan debu dibersihkan. Cocok untuk sebelum tamu datang atau setelah renovasi.',
        price: 32000,
        image: pexelsImage(9462759, 600, 450),
      },
      {
        id: 'ux1-p23',
        name: 'Paket Laundry Express 3 kg',
        description:
          'Layanan kilat untuk cuci setrika 3 kg. Pakaian selesai di hari yang sama dan siap dipakai kembali.',
        price: 33000,
        image: pexelsImage(14556070, 600, 450),
      },
      {
        id: 'ux1-p24',
        name: 'Permak Celana',
        description:
          'Mengganti risleting, memendekkan, atau mengecilkan celana sesuai ukuran. Jahitan rapi dan tidak merusak bahan.',
        price: 34000,
        image: pexelsImage(4621891, 600, 450),
      },
      {
        id: 'ux1-p25',
        name: 'Jahit Seragam Sekolah',
        description:
          'Jahit seragam sekolah dengan ukuran sesuai badan. Bahan kuat dan jahitan rapi untuk pemakaian seharian.',
        price: 35000,
        image: pexelsImage(40151678, 600, 450),
      },
      {
        id: 'ux1-p26',
        name: 'Permak Kemeja & Blouse',
        description:
          'Memendekkan lengan, mengecilkan badan, atau mengganti kancing kemeja dan blouse. Hasil rapi dan nyaman dipakai.',
        price: 36000,
        image: pexelsImage(11482124, 600, 450),
      },
      {
        id: 'ux1-p27',
        name: 'Jahit Kebaya & Dress',
        description:
          'Jahit kebaya atau dress sesuai desain dan ukuran. Dikerjakan teliti dengan hasil fitting yang pas.',
        price: 37000,
        image: pexelsImage(11482148, 600, 450),
      },
      {
        id: 'ux1-p28',
        name: 'Bordir Nama & Motif',
        description:
          'Bordir nama, logo, atau motif untuk seragam, tas, dan tangan baju. Hasil bordir rapi dan tahan lama.',
        price: 38000,
        image: pexelsImage(29796875, 600, 450),
      },
      {
        id: 'ux1-p29',
        name: 'Paket Laundry & Permak',
        description:
          'Paket cuci setrika dengan permak ringan untuk pakaian yang perlu disesuaikan. Hemat waktu dan hasil rapi.',
        price: 39000,
        image: pexelsImage(36356352, 600, 450),
      },
    ],
  },
  {
    id: 'ux2',
    name: 'Griya Cantik Ayu',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567903',
    description:
      'Toko kecantikan dan skincare lokal yang menyediakan perawatan wajah, body care, makeup, serta jasa make up harian hingga pengantin. Produk dipilih untuk kulit tropis dan bersertifikat halal.',
    status: 'active',
    image: pexelsImage(7290632, 1200, 800),
    latitude: -7.250599999999999,
    longitude: 112.6779,
    categoryId: 'c7',
    products: [
      {
        id: 'ux2-p1',
        name: 'Lip Balm Aloe',
        description:
          'Lip balm dengan ekstrak lidah buaya untuk melembapkan bibir kering. Teksturnya ringan dan tidak lengket.',
        price: 12000,
        image: pexelsImage(27544691, 600, 450),
      },
      {
        id: 'ux2-p2',
        name: 'Sabun Cuci Muka',
        description:
          'Sabun pembersih wajah yang lembut, mengangkat kotoran dan minyak berlebih tanpa bikin kulit kering.',
        price: 13000,
        image: pexelsImage(16655676, 600, 450),
      },
      {
        id: 'ux2-p3',
        name: 'Masker Wajah Aloe',
        description:
          'Masker wajah lidah buaya untuk menenangkan kulit setelah terpapar matahari. Kulit terasa lembap dan segar.',
        price: 14000,
        image: pexelsImage(27544680, 600, 450),
      },
      {
        id: 'ux2-p4',
        name: 'Hand Cream',
        description:
          'Krim tangan dengan pelembap alami untuk merawat kulit tangan kering. Cepat meresap dan tidak lengket.',
        price: 15000,
        image: pexelsImage(6476115, 600, 450),
      },
      {
        id: 'ux2-p5',
        name: 'Body Lotion 250ml',
        description:
          'Lotion tubuh bertekstur ringan dengan aroma lembut. Menjaga kelembapan kulit sepanjang hari.',
        price: 16000,
        image: pexelsImage(16378451, 600, 450),
      },
      {
        id: 'ux2-p6',
        name: 'Deodorant Roll',
        description:
          'Deodoran roll-on yang membantu menjaga keringat dan bau badan. Formula lembut untuk kulit ketiak.',
        price: 17000,
        image: pexelsImage(7691161, 600, 450),
      },
      {
        id: 'ux2-p7',
        name: 'Facial Wash Gel',
        description:
          'Gel pembersih wajah dengan busa lembut, cocok untuk kulit berminyak dan berjerawat ringan.',
        price: 18000,
        image: pexelsImage(3735618, 600, 450),
      },
      {
        id: 'ux2-p8',
        name: 'Toner Wajah',
        description:
          'Toner wajah untuk menyegarkan dan menyeimbangkan kembali kulit setelah mencuci muka. Tidak mengandung alkohol keras.',
        price: 19000,
        image: pexelsImage(8101534, 600, 450),
      },
      {
        id: 'ux2-p9',
        name: 'Blush On Natural',
        description:
          'Blush on warna natural yang mudah diblend dan tahan beberapa jam. Memberi rona segar di wajah.',
        price: 20000,
        image: pexelsImage(2866796, 600, 450),
      },
      {
        id: 'ux2-p10',
        name: 'Lipstik Matte',
        description:
          'Lipstik matte dengan pigmentasi warna yang pas dan tidak membuat bibir kering.',
        price: 21000,
        image: pexelsImage(7290627, 600, 450),
      },
      {
        id: 'ux2-p11',
        name: 'Bedak Tabur',
        description:
          'Bedak tabur halus untuk mengontrol minyak dan meratakan warna kulit. Ringan dan nyaman dipakai seharian.',
        price: 22000,
        image: pexelsImage(17156387, 600, 450),
      },
      {
        id: 'ux2-p12',
        name: 'Masker Sheet 5 pcs',
        description:
          'Paket lima lembar masker sheet dengan essence pelembap. Praktis dipakai malam hari untuk kulit lebih segar.',
        price: 23000,
        image: pexelsImage(8101673, 600, 450),
      },
      {
        id: 'ux2-p13',
        name: 'Micellar Water',
        description:
          'Micellar water untuk membersihkan sisa makeup dan kotoran tanpa perlu dibilas. Lembut untuk kulit sensitif.',
        price: 24000,
        image: pexelsImage(8100691, 600, 450),
      },
      {
        id: 'ux2-p14',
        name: 'Sunscreen SPF 50',
        description:
          'Sunscreen SPF 50 PA++++ dengan tekstur ringan, tidak lengket, dan tidak meninggalkan white cast.',
        price: 25000,
        image: pexelsImage(16378443, 600, 450),
      },
      {
        id: 'ux2-p15',
        name: 'Aloe Vera Gel',
        description:
          'Gel lidah buaya untuk menenangkan kulit kemerahan dan melembapkan. Bisa dipakai untuk wajah maupun tubuh.',
        price: 26000,
        image: pexelsImage(10574130, 600, 450),
      },
      {
        id: 'ux2-p16',
        name: 'Serum Vitamin C',
        description:
          'Serum vitamin C untuk membantu mencerahkan wajah dan menyamarkan noda bekas jerawat. Pakai pagi sebelum sunscreen.',
        price: 27000,
        image: pexelsImage(16378446, 600, 450),
      },
      {
        id: 'ux2-p17',
        name: 'Night Cream',
        description:
          'Krim malam dengan tekstur lembut untuk meregenerasi kulit saat tidur. Wajah terasa lebih kenyal saat pagi.',
        price: 28000,
        image: pexelsImage(7691112, 600, 450),
      },
      {
        id: 'ux2-p18',
        name: 'Day Cream',
        description:
          'Krim siang ringan yang menjaga kelembapan kulit dan mudah menyerap sebelum makeup.',
        price: 29000,
        image: pexelsImage(16008945, 600, 450),
      },
      {
        id: 'ux2-p19',
        name: 'Eyeshadow Palette',
        description:
          'Palet eyeshadow dengan warna-warna earthy yang mudah dipadukan. Pigmentasinya cukup dan tidak mudah luntur.',
        price: 30000,
        image: pexelsImage(11672344, 600, 450),
      },
      {
        id: 'ux2-p20',
        name: 'Parfum Body Mist',
        description:
          'Body mist dengan wangi bunga yang segar dan lembut. Praktis dibawa dalam tas untuk kesegaran seharian.',
        price: 31000,
        image: pexelsImage(13095140, 600, 450),
      },
      {
        id: 'ux2-p21',
        name: 'Hair Mask',
        description:
          'Masker rambut untuk merawat rambut kering dan bercabang. Rambut terasa lebih lembut dan mudah diatur.',
        price: 32000,
        image: pexelsImage(14581433, 600, 450),
      },
      {
        id: 'ux2-p22',
        name: 'Paket Skincare Dasar',
        description:
          'Paket perawatan dasar berisi pembersih, toner, dan pelembap. Langkah sederhana untuk kulit sehat setiap hari.',
        price: 33000,
        image: pexelsImage(4202325, 600, 450),
      },
      {
        id: 'ux2-p23',
        name: 'Paket Makeup Harian',
        description:
          'Paket makeup lengkap untuk tampilan segar sehari-hari. Isinya bedak, lipstik, blush on, dan aplikator.',
        price: 34000,
        image: pexelsImage(23228944, 600, 450),
      },
      {
        id: 'ux2-p24',
        name: 'Body Scrub',
        description:
          'Scrub tubuh dengan butiran halus untuk mengangkat sel kulit mati. Kulit terasa lebih halus dan bersih.',
        price: 35000,
        image: pexelsImage(8102021, 600, 450),
      },
      {
        id: 'ux2-p25',
        name: 'Paket Skincare Glow',
        description:
          'Paket perawatan intensif berisi serum, pelembap, dan sunscreen untuk kulit tampak lebih cerah dan lembap.',
        price: 36000,
        image: pexelsImage(39392892, 600, 450),
      },
      {
        id: 'ux2-p26',
        name: 'Jasa Make Up Harian',
        description:
          'Jasa make up untuk acara sehari-hari seperti kerja, kondangan, atau foto keluarga. Hasil natural dan tahan lama.',
        price: 37000,
        image: pexelsImage(33945853, 600, 450),
      },
      {
        id: 'ux2-p27',
        name: 'Jasa Make Up Wisuda',
        description:
          'Make up wisuda dengan riasan elegan sesuai warna toga. Termasuk penataan rambut dan bulu mata.',
        price: 38000,
        image: pexelsImage(33607402, 600, 450),
      },
      {
        id: 'ux2-p28',
        name: 'Jasa Make Up Pesta',
        description:
          'Make up pesta dengan riasan lebih tegas untuk acara malam. Bisa menyesuaikan tema dan kostum.',
        price: 39000,
        image: pexelsImage(33580449, 600, 450),
      },
      {
        id: 'ux2-p29',
        name: 'Facial Glow Treatment',
        description:
          'Perawatan wajah untuk membersihkan pori dan menyegarkan kulit. Kulit terasa lebih bersih dan bercahaya.',
        price: 40000,
        image: pexelsImage(3785147, 600, 450),
      },
      {
        id: 'ux2-p30',
        name: 'Paket Make Up Pengantin',
        description:
          'Paket riasan pengantin lengkap termasuk make up, penataan rambut, dan touch up. Dikerjakan pembantu make up berpengalaman.',
        price: 41000,
        image: pexelsImage(38765462, 600, 450),
      },
    ],
  },
  {
    id: 'ux3',
    name: 'Tani Segar Manukan',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567904',
    description:
      'Kelompok tani Manukan Wetan yang menjual sayur segar, beras, dan bumbu dapur langsung dari kebun petani lokal. Dipanen setiap pagi dengan harga ramah kantong dan kualitas terjaga.',
    status: 'active',
    image: pexelsImage(15279908, 1200, 800),
    latitude: -7.250299999999999,
    longitude: 112.6782,
    categoryId: 'c8',
    products: [
      {
        id: 'ux3-p1',
        name: 'Daun Bawang 250g',
        description:
          'Daun bawang segar dipanen pagi hari dari kebun warga. Harum dan renyah untuk pelengkap sop atau tumisan.',
        price: 13000,
        image: pexelsImage(38780504, 600, 450),
      },
      {
        id: 'ux3-p2',
        name: 'Seledri 250g',
        description:
          'Seledri segar dengan daun hijau dan batang renyah. Cocok untuk kuah bakso, sop, atau bumbu masakan.',
        price: 14000,
        image: pexelsImage(38571555, 600, 450),
      },
      {
        id: 'ux3-p3',
        name: 'Kangkung 1 ikat',
        description:
          'Kangkung segar satu ikat dengan daun lebar dan batang muda. Enak ditumis dengan bawang putih dan terasi.',
        price: 15000,
        image: pexelsImage(12955498, 600, 450),
      },
      {
        id: 'ux3-p4',
        name: 'Bayam 1 ikat',
        description:
          'Bayam hijau segar satu ikat, daunnya lembut dan kaya serat. Cocok untuk sayur bening atau tumis.',
        price: 16000,
        image: pexelsImage(38384723, 600, 450),
      },
      {
        id: 'ux3-p5',
        name: 'Sawi Hijau 500g',
        description:
          'Sawi hijau segar 500 gram dengan batang renyah. Pas untuk tumis, capcay, atau pelengkap mi.',
        price: 17000,
        image: pexelsImage(38571502, 600, 450),
      },
      {
        id: 'ux3-p6',
        name: 'Selada 500g',
        description:
          'Selada segar 500 gram dengan daun renyah. Cocok untuk lalapan, salad, atau isian burger.',
        price: 18000,
        image: pexelsImage(28991058, 600, 450),
      },
      {
        id: 'ux3-p7',
        name: 'Timun 1 kg',
        description:
          'Timun segar 1 kg dengan kulit hijau dan daging renyah. Cocok untuk lalapan, acar, atau minuman segar.',
        price: 19000,
        image: pexelsImage(39154015, 600, 450),
      },
      {
        id: 'ux3-p8',
        name: 'Tomat 1 kg',
        description:
          'Tomat merah matang 1 kg dengan rasa manis asam segar. Pas untuk sambal, sayur, atau jus.',
        price: 20000,
        image: pexelsImage(36096911, 600, 450),
      },
      {
        id: 'ux3-p9',
        name: 'Cabai Rawit 250g',
        description:
          'Cabai rawit segar 250 gram dengan rasa pedas menyengat. Cocok untuk sambal dan bumbu masakan.',
        price: 21000,
        image: pexelsImage(27461776, 600, 450),
      },
      {
        id: 'ux3-p10',
        name: 'Bawang Merah 500g',
        description:
          'Bawang merah segar 500 gram dengan aroma tajam. Cocok untuk bumbu dasar, sambal, atau bawang goreng.',
        price: 22000,
        image: pexelsImage(20234942, 600, 450),
      },
      {
        id: 'ux3-p11',
        name: 'Bawang Putih 500g',
        description:
          'Bawang putih 500 gram dengan siung padat dan aroma kuat. Bumbu wajib untuk hampir semua masakan.',
        price: 23000,
        image: pexelsImage(9591187, 600, 450),
      },
      {
        id: 'ux3-p12',
        name: 'Wortel 1 kg',
        description:
          'Wortel manis 1 kg dengan warna oranye cerah. Cocok untuk sop, capcay, atau jus.',
        price: 24000,
        image: pexelsImage(36675786, 600, 450),
      },
      {
        id: 'ux3-p13',
        name: 'Kentang 1 kg',
        description:
          'Kentang segar 1 kg dengan tekstur empuk saat dimasak. Pas untuk perkedel, sup, atau digoreng.',
        price: 25000,
        image: pexelsImage(41076496, 600, 450),
      },
      {
        id: 'ux3-p14',
        name: 'Terong 1 kg',
        description:
          'Terong segar 1 kg dengan kulit mengilap dan daging lembut. Enak dipanggang, ditumis, atau dibuat balado.',
        price: 26000,
        image: pexelsImage(38383098, 600, 450),
      },
      {
        id: 'ux3-p15',
        name: 'Buncis 500g',
        description:
          'Buncis muda 500 gram dengan batang renyah. Cocok untuk tumis, sayur sop, atau capcay.',
        price: 27000,
        image: pexelsImage(143576, 600, 450),
      },
      {
        id: 'ux3-p16',
        name: 'Jagung Manis 1 kg',
        description:
          'Jagung manis 1 kg dengan biji empuk dan rasa legit. Bisa direbus, dibakar, atau dijadikan tambahan sayur.',
        price: 28000,
        image: pexelsImage(5425794, 600, 450),
      },
      {
        id: 'ux3-p17',
        name: 'Paket Sayur Sop',
        description:
          'Paket sayur siap masak berisi wortel, kentang, buncis, kol, dan seledri. Praktis untuk sop keluarga.',
        price: 29000,
        image: pexelsImage(13572269, 600, 450),
      },
      {
        id: 'ux3-p18',
        name: 'Paket Sayur Asem',
        description:
          'Paket sayur asem berisi labu, kacang panjang, jagung, daun melinjo, dan bumbu. Tinggal rebus dan sajikan.',
        price: 30000,
        image: pexelsImage(37321079, 600, 450),
      },
      {
        id: 'ux3-p19',
        name: 'Paket Sayur Lodeh',
        description:
          'Paket sayur lodeh berisi terong, kacang panjang, labu, dan tempe. Lengkap dengan bumbu untuk kuah santan.',
        price: 31000,
        image: pexelsImage(41076512, 600, 450),
      },
      {
        id: 'ux3-p20',
        name: 'Bayam Organik 1 kg',
        description:
          'Bayam organik 1 kg ditanam tanpa pestisida kimia. Daunnya segar dan aman untuk MPASI maupun sayur keluarga.',
        price: 32000,
        image: pexelsImage(39835309, 600, 450),
      },
      {
        id: 'ux3-p21',
        name: 'Tomat Cherry 500g',
        description:
          'Tomat cherry 500 gram berbentuk mungil dengan rasa manis. Cocok untuk salad, camilan, atau penghias makanan.',
        price: 33000,
        image: pexelsImage(1435904, 600, 450),
      },
      {
        id: 'ux3-p22',
        name: 'Paprika Campur 500g',
        description:
          'Paprika merah, hijau, dan kuning 500 gram. Renyah dan manis, cocok untuk tumis atau salad.',
        price: 34000,
        image: pexelsImage(39648022, 600, 450),
      },
      {
        id: 'ux3-p23',
        name: 'Brokoli 1 kg',
        description:
          'Brokoli segar 1 kg dengan kuntum hijau padat. Kaya serat dan cocok untuk tumis, kukus, atau sup.',
        price: 35000,
        image: pexelsImage(3987343, 600, 450),
      },
      {
        id: 'ux3-p24',
        name: 'Paket Salad Segar',
        description:
          'Paket sayur salad berisi selada, timun, tomat, dan wortel. Praktis untuk menu sehat sehari-hari.',
        price: 36000,
        image: pexelsImage(12974968, 600, 450),
      },
      {
        id: 'ux3-p25',
        name: 'Beras Pandan Wangi 2 kg',
        description:
          'Beras Pandan Wangi 2 kg dengan aroma pandan alami dan tekstur pulen. Hasil nasi lembut dan tidak mudah basi.',
        price: 37000,
        image: pexelsImage(11635787, 600, 450),
      },
      {
        id: 'ux3-p26',
        name: 'Beras Merah 2 kg',
        description:
          'Beras merah 2 kg yang kaya serat dan cocok untuk pola makan sehat. Teksturnya pulen dengan rasa gurih.',
        price: 38000,
        image: pexelsImage(11196889, 600, 450),
      },
      {
        id: 'ux3-p27',
        name: 'Paket Sayur Mingguan',
        description:
          'Paket sayur campur untuk kebutuhan masak selama seminggu. Berisi aneka sayuran segar pilihan petani.',
        price: 39000,
        image: pexelsImage(39126973, 600, 450),
      },
      {
        id: 'ux3-p28',
        name: 'Beras Pandan Wangi 5 kg',
        description:
          'Beras Pandan Wangi 5 kg, pilihan hemat untuk stok keluarga. Pulen, wangi, dan bersih tanpa campuran.',
        price: 40000,
        image: pexelsImage(20407032, 600, 450),
      },
      {
        id: 'ux3-p29',
        name: 'Paket Hortikultura Premium',
        description:
          'Paket aneka sayur dan buah pilihan dengan kualitas terbaik. Cocok untuk keluarga atau usaha kuliner kecil.',
        price: 41000,
        image: pexelsImage(39835144, 600, 450),
      },
      {
        id: 'ux3-p30',
        name: 'Paket Sayur Keluarga Besar',
        description:
          'Paket sayur porsi besar berisi beragam sayuran segar. Hemat untuk keluarga besar atau acara kumpul.',
        price: 42000,
        image: pexelsImage(16776938, 600, 450),
      },
      {
        id: 'ux3-p31',
        name: 'Paket Tani Lengkap',
        description:
          'Paket lengkap berisi beras, aneka sayur, dan bumbu dapur langsung dari petani. Praktis untuk stok dapur sebulan.',
        price: 43000,
        image: pexelsImage(12835136, 600, 450),
      },
    ],
  },
  {
    id: 'ux4',
    name: 'Ternak Makmur Wetan',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567905',
    description:
      'Peternakan warga Manukan Wetan yang menyediakan telur ayam, telur bebek, daging segar, dan hewan ternak sehat. Dipelihara dengan pakan alami dan kandang yang bersih setiap hari.',
    status: 'active',
    image: pexelsImage(8807304, 1200, 800),
    latitude: -7.25,
    longitude: 112.6785,
    categoryId: 'c9',
    products: [
      {
        id: 'ux4-p1',
        name: 'Telur Ayam 1 kg',
        description:
          'Telur ayam segar 1 kg dengan cangkang bersih dan kuning utuh. Cocok untuk lauk, kue, atau sarapan.',
        price: 14000,
        image: pexelsImage(37919439, 600, 450),
      },
      {
        id: 'ux4-p2',
        name: 'Telur Bebek 1 kg',
        description:
          'Telur bebek segar 1 kg dengan kuning lebih pekat. Cocok untuk membuat telur asin atau campuran kue.',
        price: 15000,
        image: pexelsImage(38341850, 600, 450),
      },
      {
        id: 'ux4-p3',
        name: 'Telur Puyuh 30 butir',
        description:
          'Telur puyuh segar 30 butir dengan ukuran seragam. Enak untuk sambal goreng, perkedel, atau camilan.',
        price: 16000,
        image: pexelsImage(8236165, 600, 450),
      },
      {
        id: 'ux4-p4',
        name: 'Telur Ayam 2 kg',
        description:
          'Telur ayam segar 2 kg untuk stok keluarga. Dikemas aman agar tidak mudah pecah saat dibawa.',
        price: 17000,
        image: pexelsImage(37908568, 600, 450),
      },
      {
        id: 'ux4-p5',
        name: 'Telur Bebek 2 kg',
        description:
          'Telur bebek segar 2 kg pilihan dari peternakan warga. Kuningnya pekat dan cocok untuk aneka masakan.',
        price: 18000,
        image: pexelsImage(10111746, 600, 450),
      },
      {
        id: 'ux4-p6',
        name: 'Telur Puyuh 60 butir',
        description:
          'Telur puyuh segar 60 butir dengan cangkang mulus. Hemat untuk usaha kuliner atau masak keluarga.',
        price: 19000,
        image: pexelsImage(7966479, 600, 450),
      },
      {
        id: 'ux4-p7',
        name: 'Telur Ayam Kampung 1 kg',
        description:
          'Telur ayam kampung asli 1 kg dengan kuning pekat dan aroma khas. Lebih gurih untuk campuran jamu atau kue.',
        price: 20000,
        image: pexelsImage(10111498, 600, 450),
      },
      {
        id: 'ux4-p8',
        name: 'Telur Asin Matang 10 butir',
        description:
          'Telur bebek asin matang 10 butir siap santap. Masir, gurih, dan cocok sebagai lauk praktis.',
        price: 21000,
        image: pexelsImage(9331860, 600, 450),
      },
      {
        id: 'ux4-p9',
        name: 'Telur Asin Mentah 10 butir',
        description:
          'Telur asin mentah 10 butir untuk diolah sendiri di rumah. Bisa direbus, dikukus, atau dipanggang.',
        price: 22000,
        image: pexelsImage(40207159, 600, 450),
      },
      {
        id: 'ux4-p10',
        name: 'Telur Ayam Negeri 5 kg',
        description:
          'Telur ayam negeri 5 kg pilihan untuk kebutuhan warung atau katering. Segar dan dikemas dengan aman.',
        price: 23000,
        image: pexelsImage(19996701, 600, 450),
      },
      {
        id: 'ux4-p11',
        name: 'Telur Bebek 5 kg',
        description:
          'Telur bebek segar 5 kg untuk usaha kue atau warung. Kualitas seragam dengan harga lebih hemat.',
        price: 24000,
        image: pexelsImage(35377946, 600, 450),
      },
      {
        id: 'ux4-p12',
        name: 'Telur Ayam Kampung 2 kg',
        description:
          'Telur ayam kampung 2 kg dengan cangkang putih bersih. Lebih gurih dan cocok untuk MPASI.',
        price: 25000,
        image: pexelsImage(37939737, 600, 450),
      },
      {
        id: 'ux4-p13',
        name: 'Telur Puyuh 100 butir',
        description:
          'Telur puyuh 100 butir pilihan untuk usaha kuliner. Ukuran seragam dan cangkangnya bersih.',
        price: 26000,
        image: pexelsImage(6845644, 600, 450),
      },
      {
        id: 'ux4-p14',
        name: 'Telur Ayam Omega 1 kg',
        description:
          'Telur ayam diperkaya omega-3 untuk keluarga. Baik untuk camilan sehat anak sekaligus lauk.',
        price: 27000,
        image: pexelsImage(4911784, 600, 450),
      },
      {
        id: 'ux4-p15',
        name: 'Telur Ayam Organik 1 kg',
        description:
          'Telur ayam organik dari ayam pemakan pakan alami. Kuning pekat dan aman untuk konsumsi harian.',
        price: 28000,
        image: pexelsImage(4911785, 600, 450),
      },
      {
        id: 'ux4-p16',
        name: 'Paket Telur 5 kg',
        description:
          'Paket hemat 5 kg berisi telur ayam segar. Cocok untuk keluarga besar, warung, atau usaha kue.',
        price: 29000,
        image: pexelsImage(35377875, 600, 450),
      },
      {
        id: 'ux4-p17',
        name: 'Ayam Kampung Hidup',
        description:
          'Ayam kampung hidup yang sehat dan aktif untuk dimasak sendiri. Bisa dipilih sesuai ukuran.',
        price: 30000,
        image: pexelsImage(19972937, 600, 450),
      },
      {
        id: 'ux4-p18',
        name: 'Ayam Petelur Hidup',
        description:
          'Ayam petelur hidup dari kandang warga. Sehat dan cocok untuk menambah koleksi ternak.',
        price: 31000,
        image: pexelsImage(24017332, 600, 450),
      },
      {
        id: 'ux4-p19',
        name: 'Ayam Broiler 1 kg',
        description:
          'Ayam broiler sehat dengan daging empuk, siap diolah untuk lauk keluarga. Berat berkisar 1 kg.',
        price: 32000,
        image: pexelsImage(17064389, 600, 450),
      },
      {
        id: 'ux4-p20',
        name: 'Ayam Kampung 2 Ekor',
        description:
          'Dua ekor ayam kampung sehat dan cukup umur. Dikemas aman untuk dibawa pulang.',
        price: 33000,
        image: pexelsImage(4911774, 600, 450),
      },
      {
        id: 'ux4-p21',
        name: 'Kambing Umur 6 Bulan',
        description:
          'Kambing sehat umur 6 bulan dengan nafsu makan baik. Cocok untuk digemukkan atau acara keluarga.',
        price: 34000,
        image: pexelsImage(39568354, 600, 450),
      },
      {
        id: 'ux4-p22',
        name: 'Kambing Umur 1 Tahun',
        description:
          'Kambing umur 1 tahun yang sehat dan terawat. Pilihan pas untuk kebutuhan kurban atau aqiqah.',
        price: 35000,
        image: pexelsImage(17909253, 600, 450),
      },
      {
        id: 'ux4-p23',
        name: 'Kambing Betina Produktif',
        description:
          'Kambing betina produktif untuk usaha ternak. Sudah cukup umur dan rutin diperiksa kesehatannya.',
        price: 36000,
        image: pexelsImage(7782340, 600, 450),
      },
      {
        id: 'ux4-p24',
        name: 'Domba Umur 6 Bulan',
        description:
          'Domba sehat umur 6 bulan dengan bulu bersih. Bisa untuk digemukkan atau hiasan ternak.',
        price: 37000,
        image: pexelsImage(1113652, 600, 450),
      },
      {
        id: 'ux4-p25',
        name: 'Domba Umur 1 Tahun',
        description:
          'Domba umur 1 tahun bertubuh sehat dan aktif. Cocok untuk kurban atau acara keluarga.',
        price: 38000,
        image: pexelsImage(41604331, 600, 450),
      },
      {
        id: 'ux4-p26',
        name: 'Domba Garut Jantan',
        description:
          'Domba Garut jantan dengan postur gagah dan tanduk kokoh. Cocok untuk kontes atau kurban.',
        price: 39000,
        image: pexelsImage(31622292, 600, 450),
      },
      {
        id: 'ux4-p27',
        name: 'Sapi Pedet Umur 6 Bulan',
        description:
          'Pedet sapi sehat umur 6 bulan dengan pertumbuhan baik. Cocok untuk memulai usaha penggemukan.',
        price: 40000,
        image: pexelsImage(40981649, 600, 450),
      },
      {
        id: 'ux4-p28',
        name: 'Sapi Perah Produktif',
        description:
          'Sapi perah produktif dengan hasil susu stabil. Sehat, terawat, dan cocok untuk usaha peternakan.',
        price: 41000,
        image: pexelsImage(37692161, 600, 450),
      },
      {
        id: 'ux4-p29',
        name: 'Susu Sapi Segar 1L',
        description:
          'Susu sapi segar 1 liter dari pemerahan pagi. Kaya gizi dan cocok untuk keluarga atau olahan.',
        price: 42000,
        image: pexelsImage(27061041, 600, 450),
      },
      {
        id: 'ux4-p30',
        name: 'Bibit Ayam Kampung 10 Ekor',
        description:
          'Paket 10 ekor bibit ayam kampung yang lincah dan sehat. Cocok untuk memulai ternak rumahan.',
        price: 43000,
        image: pexelsImage(17765441, 600, 450),
      },
      {
        id: 'ux4-p31',
        name: 'Paket Ternak Ayam Pemula',
        description:
          'Paket pemula berisi bibit ayam, pakan, dan panduan singkat. Pas untuk memulai usaha ternak ayam.',
        price: 44000,
        image: pexelsImage(40049989, 600, 450),
      },
      {
        id: 'ux4-p32',
        name: 'Paket Ternak Lengkap',
        description:
          'Paket ternak lengkap dengan pilihan hewan dan pakan sesuai kebutuhan. Konsultasi gratis untuk pembeli.',
        price: 45000,
        image: pexelsImage(35556756, 600, 450),
      },
    ],
  },
  {
    id: 'ux5',
    name: 'Toko Sembako Wetan Jaya',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567906',
    description:
      'Toko kebutuhan pokok dan perlengkapan rumah tangga di Manukan Wetan. Menyediakan beras, minyak goreng, bumbu dapur, camilan, hingga paket sembako hemat untuk keluarga dan warung.',
    status: 'active',
    image: pexelsImage(20489330, 1200, 800),
    latitude: -7.2497,
    longitude: 112.6788,
    categoryId: 'c10',
    products: [
      {
        id: 'ux5-p1',
        name: 'Garam Beryodium 500g',
        description:
          'Garam beryodium 500 gram dengan butiran halus. Wajib tersedia di dapur untuk masakan sehari-hari.',
        price: 15000,
        image: pexelsImage(264636, 600, 450),
      },
      {
        id: 'ux5-p2',
        name: 'Gula Pasir 1 kg',
        description:
          'Gula pasir tebu 1 kg dengan butiran bersih dan mudah larut. Cocok untuk minuman, kue, dan masakan.',
        price: 16000,
        image: pexelsImage(36574789, 600, 450),
      },
      {
        id: 'ux5-p3',
        name: 'Minyak Goreng 1L',
        description:
          'Minyak goreng 1 liter yang jernih dan tidak mudah berbau. Cocok untuk menggoreng, menumis, atau mencampur masakan.',
        price: 17000,
        image: pexelsImage(16211537, 600, 450),
      },
      {
        id: 'ux5-p4',
        name: 'Tepung Terigu 1 kg',
        description:
          'Tepung terigu serbaguna 1 kg untuk gorengan, kue, dan roti. Hasilnya lembut dan mengembang baik.',
        price: 18000,
        image: pexelsImage(18139921, 600, 450),
      },
      {
        id: 'ux5-p5',
        name: 'Beras Medium 2 kg',
        description:
          'Beras medium 2 kg dengan tekstur pulen dan harga terjangkau. Cocok untuk kebutuhan masak harian.',
        price: 19000,
        image: pexelsImage(3691103, 600, 450),
      },
      {
        id: 'ux5-p6',
        name: 'Telur Ayam 1 kg',
        description:
          'Telur ayam segar 1 kg pilihan untuk lauk, kue, atau sarapan. Dikemas aman agar tidak pecah.',
        price: 20000,
        image: pexelsImage(19138180, 600, 450),
      },
      {
        id: 'ux5-p7',
        name: 'Sabun Mandi 3 pcs',
        description:
          'Paket tiga sabun mandi dengan wangi segar dan busa lembut. Membantu membersihkan kulit setelah beraktivitas.',
        price: 21000,
        image: pexelsImage(10566507, 600, 450),
      },
      {
        id: 'ux5-p8',
        name: 'Sampo Sachet 1 pack',
        description:
          'Sampo sachet isi banyak dengan aroma lembut. Praktis untuk pemakaian harian sekeluarga.',
        price: 22000,
        image: pexelsImage(10574059, 600, 450),
      },
      {
        id: 'ux5-p9',
        name: 'Pasta Gigi 200g',
        description:
          'Pasta gigi 200 gram dengan kandungan fluoride untuk menjaga gigi bersih dan nafas segar.',
        price: 23000,
        image: pexelsImage(5218019, 600, 450),
      },
      {
        id: 'ux5-p10',
        name: 'Deterjen Bubuk 1 kg',
        description:
          'Deterjen bubuk 1 kg yang ampuh mengangkat noda dan wangi tahan lama. Hemat untuk cucian sekeluarga.',
        price: 24000,
        image: pexelsImage(5217897, 600, 450),
      },
      {
        id: 'ux5-p11',
        name: 'Sabun Cuci Piring 800ml',
        description:
          'Sabun cuci piring 800 ml dengan busa melimpah dan aroma jeruk. Ampuh mengangkat lemak membandel.',
        price: 25000,
        image: pexelsImage(5217899, 600, 450),
      },
      {
        id: 'ux5-p12',
        name: 'Pewangi Pakaian 1L',
        description:
          'Pewangi pakaian 1 liter dengan aroma bunga lembut. Pakaian wangi dan segar seharian.',
        price: 26000,
        image: pexelsImage(5217896, 600, 450),
      },
      {
        id: 'ux5-p13',
        name: 'Tisu Gulung 10 roll',
        description:
          'Paket tisu gulung isi 10 roll, lembut dan kuat. Cocok untuk kebutuhan rumah tangga atau warung.',
        price: 27000,
        image: pexelsImage(3958205, 600, 450),
      },
      {
        id: 'ux5-p14',
        name: 'Air Mineral 1 dus',
        description:
          'Air mineral satu dus berisi botol-botol segar. Praktis untuk acara keluarga, rapat, atau bekal.',
        price: 28000,
        image: pexelsImage(4240993, 600, 450),
      },
      {
        id: 'ux5-p15',
        name: 'Mi Instan 1 dus',
        description:
          'Mi instan satu dus dengan aneka rasa pilihan. Stok praktis saat malas masak atau untuk anak kos.',
        price: 29000,
        image: pexelsImage(3423860, 600, 450),
      },
      {
        id: 'ux5-p16',
        name: 'Kopi Bubuk 250g',
        description:
          'Kopi bubuk 250 gram dengan aroma kuat dan rasa seimbang. Cocok diseduh pagi dengan atau tanpa gula.',
        price: 30000,
        image: pexelsImage(12586599, 600, 450),
      },
      {
        id: 'ux5-p17',
        name: 'Teh Celup 1 box',
        description:
          'Teh celup satu kotak dengan aroma harum. Praktis diseduh hangat atau ditambah es batu.',
        price: 31000,
        image: pexelsImage(33690927, 600, 450),
      },
      {
        id: 'ux5-p18',
        name: 'Susu Kental Manis 3 kaleng',
        description:
          'Tiga kaleng susu kental manis putih. Cocok untuk kopi, teh, roti, atau campuran kue.',
        price: 32000,
        image: pexelsImage(35285844, 600, 450),
      },
      {
        id: 'ux5-p19',
        name: 'Biskuit Kaleng',
        description:
          'Biskuit kaleng yang renyah dan manis pas untuk suguhan tamu. Praktis disimpan lama.',
        price: 33000,
        image: pexelsImage(35285849, 600, 450),
      },
      {
        id: 'ux5-p20',
        name: 'Snack Kemasan 1 pack',
        description:
          'Paket camilan kemasan berisi aneka snack gurih dan manis. Cocok untuk suguhan atau bekal.',
        price: 34000,
        image: pexelsImage(18121624, 600, 450),
      },
      {
        id: 'ux5-p21',
        name: 'Sarden Kaleng 3 pcs',
        description:
          'Tiga kaleng sarden dalam saus tomat. Praktis dimasak dengan bawang dan cabai untuk lauk mendadak.',
        price: 35000,
        image: pexelsImage(14106347, 600, 450),
      },
      {
        id: 'ux5-p22',
        name: 'Kecap Manis 1L',
        description:
          'Kecap manis 1 liter dengan rasa legit dari kedelai pilihan. Pas untuk bumbu, cocolan, atau marinasi.',
        price: 36000,
        image: pexelsImage(4177709, 600, 450),
      },
      {
        id: 'ux5-p23',
        name: 'Saos Sambal 1L',
        description:
          'Saos sambal 1 liter dengan rasa pedas manis. Cocok untuk gorengan, bakso, atau campuran masakan.',
        price: 37000,
        image: pexelsImage(27175527, 600, 450),
      },
      {
        id: 'ux5-p24',
        name: 'Paket Sembako Hemat',
        description:
          'Paket hemat berisi beras, gula, minyak, dan mi instan. Cocok untuk kebutuhan mingguan keluarga kecil.',
        price: 38000,
        image: pexelsImage(26309839, 600, 450),
      },
      {
        id: 'ux5-p25',
        name: 'Paket Kebersihan Rumah',
        description:
          'Paket perlengkapan kebersihan berisi deterjen, sabun cuci piring, dan pewangi pakaian. Praktis untuk stok rumah.',
        price: 39000,
        image: pexelsImage(5218014, 600, 450),
      },
      {
        id: 'ux5-p26',
        name: 'Paket Sarapan Keluarga',
        description:
          'Paket sarapan berisi roti, susu, teh, dan camilan. Praktis untuk memulai pagi tanpa repot.',
        price: 40000,
        image: pexelsImage(31911413, 600, 450),
      },
      {
        id: 'ux5-p27',
        name: 'Beras Premium 5 kg',
        description:
          'Beras premium 5 kg dengan tekstur pulen dan sedikit aroma. Pilihan hemat untuk stok beras keluarga.',
        price: 41000,
        image: pexelsImage(7351644, 600, 450),
      },
      {
        id: 'ux5-p28',
        name: 'Minyak Goreng 2L',
        description:
          'Minyak goreng 2 liter kemasan hemat untuk kebutuhan dapur. Jernih dan tidak mudah menghitam.',
        price: 42000,
        image: pexelsImage(5498219, 600, 450),
      },
      {
        id: 'ux5-p29',
        name: 'Gula Pasir 2 kg',
        description:
          'Gula pasir 2 kg berbutir bersih dan mudah larut. Hemat untuk minuman, kue, atau usaha warung.',
        price: 43000,
        image: pexelsImage(9705821, 600, 450),
      },
      {
        id: 'ux5-p30',
        name: 'Paket Sembako Keluarga',
        description:
          'Paket sembako untuk keluarga berisi beras, minyak, gula, telur, dan mi instan. Lengkap dan menghemat belanja.',
        price: 44000,
        image: pexelsImage(27175522, 600, 450),
      },
      {
        id: 'ux5-p31',
        name: 'Paket Usaha Warung',
        description:
          'Paket stok warung berisi aneka kebutuhan pokok dan jajanan. Cocok untuk mengisi ulang dagangan warung.',
        price: 45000,
        image: pexelsImage(27088193, 600, 450),
      },
      {
        id: 'ux5-p32',
        name: 'Paket Sembako Bulanan',
        description:
          'Paket sembako bulanan porsi besar untuk keluarga atau kos. Berisi kebutuhan pokok dengan harga lebih hemat.',
        price: 46000,
        image: pexelsImage(14349176, 600, 450),
      },
      {
        id: 'ux5-p33',
        name: 'Paket Grosir Lengkap',
        description:
          'Paket grosir lengkap berisi kebutuhan pokok dan perlengkapan rumah tangga. Pilihan hemat untuk warung atau katering.',
        price: 47000,
        image: pexelsImage(6160302, 600, 450),
      },
    ],
  },
  {
    id: 'ux6',
    name: 'Bengkel Jaya Motor',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567907',
    description:
      'Bengkel motor di Manukan Wetan yang melayani servis rutin, ganti oli, tune up, kelistrikan, dan perbaikan mesin. Mekanik berpengalaman dengan suku cadang berkualitas dan harga transparan.',
    status: 'active',
    image: pexelsImage(5252118, 1200, 800),
    latitude: -7.2494,
    longitude: 112.6791,
    categoryId: 'c11',
    products: [
      {
        id: 'ux6-p1',
        name: 'Tambal Ban Tubeless',
        description:
          'Perbaikan ban tubeless yang bocor dengan tambalan berkualitas. Dikerjakan cepat agar bisa lanjut perjalanan.',
        price: 16000,
        image: pexelsImage(3806255, 600, 450),
      },
      {
        id: 'ux6-p2',
        name: 'Isi Angin & Cek Ban',
        description:
          'Isi angin dan cek tekanan serta kondisi ban. Sekalian memeriksa kemungkinan kebocoran halus.',
        price: 17000,
        image: pexelsImage(32683778, 600, 450),
      },
      {
        id: 'ux6-p3',
        name: 'Cuci Motor',
        description:
          'Cuci motor menyeluruh mulai dari body, velg, sampai kolong. Motor kembali kinclong dan segar.',
        price: 18000,
        image: pexelsImage(12741656, 600, 450),
      },
      {
        id: 'ux6-p4',
        name: 'Ganti Oli Mesin 0,8L',
        description:
          'Ganti oli mesin motor bebek atau matic kapasitas 0,8 liter. Menggunakan oli berkualitas dan pengerjaan cepat.',
        price: 19000,
        image: pexelsImage(31864575, 600, 450),
      },
      {
        id: 'ux6-p5',
        name: 'Ganti Oli Mesin 1L',
        description:
          'Ganti oli mesin kapasitas 1 liter untuk motor harian. Mesin kembali halus dan bertenaga.',
        price: 20000,
        image: pexelsImage(31864576, 600, 450),
      },
      {
        id: 'ux6-p6',
        name: 'Ganti Oli Gardan',
        description:
          'Ganti oli gardan untuk motor matic agar transmisi halus. Pengerjaan singkat dengan oli sesuai rekomendasi.',
        price: 21000,
        image: pexelsImage(31864904, 600, 450),
      },
      {
        id: 'ux6-p7',
        name: 'Ganti Oli Samping 2T',
        description:
          'Ganti oli samping untuk motor dua tak. Menjaga mesin tetap awet dan tidak berasap berlebih.',
        price: 22000,
        image: pexelsImage(26558684, 600, 450),
      },
      {
        id: 'ux6-p8',
        name: 'Setel Rantai',
        description:
          'Setel ketegangan rantai dan beri pelumas agar putaran roda lebih halus. Cocok untuk motor bebek dan sport.',
        price: 23000,
        image: pexelsImage(31764099, 600, 450),
      },
      {
        id: 'ux6-p9',
        name: 'Setel Rem',
        description:
          'Penyetelan rem depan dan belakang agar pakem dan aman. Termasuk cek kondisi kampas.',
        price: 24000,
        image: pexelsImage(12000095, 600, 450),
      },
      {
        id: 'ux6-p10',
        name: 'Ganti Busi',
        description:
          'Ganti busi dengan busi baru yang sesuai spesifikasi mesin. Starter lebih mudah dan pembakaran lebih efisien.',
        price: 25000,
        image: pexelsImage(8550664, 600, 450),
      },
      {
        id: 'ux6-p11',
        name: 'Ganti Filter Udara',
        description:
          'Ganti filter udara agar pasokan udara bersih dan tarikan lebih responsif. Pengerjaan cepat.',
        price: 26000,
        image: pexelsImage(37609825, 600, 450),
      },
      {
        id: 'ux6-p12',
        name: 'Ganti Kampas Rem',
        description:
          'Ganti kampas rem depan atau belakang. Rem kembali pakem dan aman untuk berkendara harian.',
        price: 27000,
        image: pexelsImage(5794260, 600, 450),
      },
      {
        id: 'ux6-p13',
        name: 'Ganti Kabel Gas',
        description:
          'Ganti kabel gas yang aus atau macet. Putaran gas kembali ringan dan responsif.',
        price: 28000,
        image: pexelsImage(9606979, 600, 450),
      },
      {
        id: 'ux6-p14',
        name: 'Ganti Kabel Rem',
        description:
          'Ganti kabel rem agar pengereman lebih pakem dan tidak kendor. Tersedia untuk rem depan dan belakang.',
        price: 29000,
        image: pexelsImage(9606976, 600, 450),
      },
      {
        id: 'ux6-p15',
        name: 'Ganti Lampu Depan',
        description:
          'Ganti lampu depan motor dengan lampu baru. Penerangan lebih terang untuk berkendara malam.',
        price: 30000,
        image: pexelsImage(29222062, 600, 450),
      },
      {
        id: 'ux6-p16',
        name: 'Servis Ringan Motor',
        description:
          'Servis ringan meliputi cek busi, filter, rem, dan penyetelan mesin. Motor kembali nyaman dipakai.',
        price: 31000,
        image: pexelsImage(9607214, 600, 450),
      },
      {
        id: 'ux6-p17',
        name: 'Servis CVT Matic',
        description:
          'Servis CVT motor matic meliputi pembersihan dan pengecekan komponen. Tarikan lebih halus dan bertenaga.',
        price: 32000,
        image: pexelsImage(38158330, 600, 450),
      },
      {
        id: 'ux6-p18',
        name: 'Ganti V-Belt',
        description:
          'Ganti V-belt CVT yang sudah aus dengan yang baru. Mengurangi suara kasar dan slip saat menarik gas.',
        price: 33000,
        image: pexelsImage(11890963, 600, 450),
      },
      {
        id: 'ux6-p19',
        name: 'Ganti Roller CVT',
        description:
          'Ganti roller CVT dengan ukuran sesuai motor. Akselerasi kembali responsif dan getaran berkurang.',
        price: 34000,
        image: pexelsImage(5803351, 600, 450),
      },
      {
        id: 'ux6-p20',
        name: 'Ganti Shockbreaker Belakang',
        description:
          'Ganti shockbreaker belakang yang bocor atau keras. Berkendara kembali nyaman meski melewati jalan bergelombang.',
        price: 35000,
        image: pexelsImage(5794255, 600, 450),
      },
      {
        id: 'ux6-p21',
        name: 'Ganti Ban Dalam',
        description:
          'Ganti ban dalam motor dengan ban baru. Cocok untuk motor yang masih menggunakan ban dalam.',
        price: 36000,
        image: pexelsImage(8550666, 600, 450),
      },
      {
        id: 'ux6-p22',
        name: 'Ganti Ban Luar',
        description:
          'Ganti ban luar dengan ukuran sesuai motor. Tersedia beberapa pilihan merek dan pola tapak.',
        price: 37000,
        image: pexelsImage(8550638, 600, 450),
      },
      {
        id: 'ux6-p23',
        name: 'Ganti Aki Motor',
        description:
          'Ganti aki motor yang lemah dengan aki baru. Starter kembali lancar dan lampu lebih terang.',
        price: 38000,
        image: pexelsImage(9606952, 600, 450),
      },
      {
        id: 'ux6-p24',
        name: 'Servis Kelistrikan',
        description:
          'Pemeriksaan dan perbaikan kelistrikan motor seperti lampu, klakson, dan pengapian. Dikerjakan teliti.',
        price: 39000,
        image: pexelsImage(30707091, 600, 450),
      },
      {
        id: 'ux6-p25',
        name: 'Ganti Rantai & Gir',
        description:
          'Ganti rantai dan gir komplet dengan ukuran standar. Tarikan lebih halus dan suara berisik hilang.',
        price: 40000,
        image: pexelsImage(3818903, 600, 450),
      },
      {
        id: 'ux6-p26',
        name: 'Servis Besar Motor',
        description:
          'Servis besar meliputi pembongkaran mesin, pembersihan komponen, dan penyetelan ulang. Mesin kembali segar.',
        price: 41000,
        image: pexelsImage(11890953, 600, 450),
      },
      {
        id: 'ux6-p27',
        name: 'Ganti Oli & Filter Paket',
        description:
          'Paket ganti oli mesin dan filter udara. Hemat dan praktis untuk perawatan berkala motor.',
        price: 42000,
        image: pexelsImage(31864583, 600, 450),
      },
      {
        id: 'ux6-p28',
        name: 'Paket Servis Ringan',
        description:
          'Paket servis ringan plus ganti oli mesin. Motor lebih bertenaga dan nyaman dipakai harian.',
        price: 43000,
        image: pexelsImage(8550646, 600, 450),
      },
      {
        id: 'ux6-p29',
        name: 'Paket Servis CVT',
        description:
          'Paket servis CVT lengkap dengan pembersihan dan penggantian komponen aus. Tarikan kembali halus.',
        price: 44000,
        image: pexelsImage(11890959, 600, 450),
      },
      {
        id: 'ux6-p30',
        name: 'Paket Ganti Ban',
        description:
          'Paket ganti ban luar dan dalam sekaligus. Sudah termasuk pemasangan dan pengecekan tekanan angin.',
        price: 45000,
        image: pexelsImage(36875804, 600, 450),
      },
      {
        id: 'ux6-p31',
        name: 'Paket Tune Up Motor',
        description:
          'Paket tune up meliputi servis ringan, ganti oli, dan penyetelan mesin. Performa motor kembali optimal.',
        price: 46000,
        image: pexelsImage(8550641, 600, 450),
      },
      {
        id: 'ux6-p32',
        name: 'Paket Servis Lengkap',
        description:
          'Paket servis lengkap mesin, CVT, rem, dan kelistrikan. Cocok untuk motor yang jarang diservis.',
        price: 47000,
        image: pexelsImage(11890950, 600, 450),
      },
      {
        id: 'ux6-p33',
        name: 'Paket Servis & Helm Premium',
        description:
          'Paket servis berkala plus perawatan helm premium. Motor sehat, helm bersih dan wangi.',
        price: 48000,
        image: pexelsImage(31864902, 600, 450),
      },
      {
        id: 'ux6-p34',
        name: 'Paket Servis & Cuci Motor',
        description:
          'Paket servis ringan ditambah cuci motor menyeluruh. Motor kembali enak dipakai dan tampil bersih.',
        price: 49000,
        image: pexelsImage(9606745, 600, 450),
      },
    ],
  },
  {
    id: 'ux7',
    name: 'Bimbel Cerdas Manukan',
    address: 'Manukan Wetan, Surabaya',
    phone: '081234567908',
    description:
      'Bimbingan belajar dan toko alat tulis di Manukan Wetan untuk siswa SD hingga SMA. Menyediakan les privat semua mata pelajaran, paket latihan soal, serta perlengkapan sekolah lengkap.',
    status: 'active',
    image: pexelsImage(18506736, 1200, 800),
    latitude: -7.249099999999999,
    longitude: 112.6794,
    categoryId: 'c12',
    products: [
      {
        id: 'ux7-p1',
        name: 'Pensil 2B 1 pack',
        description:
          'Pensil 2B isi 12 batang dengan kayu halus dan grafit pekat. Cocok untuk menulis, menggambar, atau ujian.',
        price: 17000,
        image: pexelsImage(37121878, 600, 450),
      },
      {
        id: 'ux7-p2',
        name: 'Pulpen Hitam 1 pack',
        description:
          'Pulpen hitam isi 12 dengan tinta lancar dan cepat kering. Nyaman dipakai mencatat seharian.',
        price: 18000,
        image: pexelsImage(7695000, 600, 450),
      },
      {
        id: 'ux7-p3',
        name: 'Penghapus & Peraut',
        description:
          'Paket penghapus dan peraut dengan hasil bersih. Tidak merusak kertas dan mudah dibersihkan.',
        price: 19000,
        image: pexelsImage(5412284, 600, 450),
      },
      {
        id: 'ux7-p4',
        name: 'Buku Tulis 5 pcs',
        description:
          'Lima buku tulis 38 lembar dengan kertas tebal dan garis rapi. Cocok untuk catatan sekolah.',
        price: 20000,
        image: pexelsImage(27608025, 600, 450),
      },
      {
        id: 'ux7-p5',
        name: 'Sticky Notes 1 pack',
        description:
          'Sticky notes warna-warni untuk menandai halaman atau catatan penting. Perekatnya kuat dan mudah dilepas.',
        price: 21000,
        image: pexelsImage(5412111, 600, 450),
      },
      {
        id: 'ux7-p6',
        name: 'Spidol Warna 12 pcs',
        description:
          'Spidol warna 12 buah dengan tinta cerah dan ujung halus. Cocok untuk menggambar atau presentasi.',
        price: 22000,
        image: pexelsImage(6969319, 600, 450),
      },
      {
        id: 'ux7-p7',
        name: 'Krayon 12 warna',
        description:
          'Krayon 12 warna dengan tekstur lembut dan mudah diblend. Aman untuk anak-anak menggambar.',
        price: 23000,
        image: pexelsImage(39780355, 600, 450),
      },
      {
        id: 'ux7-p8',
        name: 'Penggaris Set',
        description:
          'Set penggaris berbagai ukuran dengan angka jelas. Cocok untuk sekolah, kuliah, atau kantor.',
        price: 24000,
        image: pexelsImage(5477773, 600, 450),
      },
      {
        id: 'ux7-p9',
        name: 'Tempat Pensil',
        description:
          'Tempat pensil kain dengan resleting kuat dan ruang muat alat tulis. Ringan dibawa di tas.',
        price: 25000,
        image: pexelsImage(5445610, 600, 450),
      },
      {
        id: 'ux7-p10',
        name: 'Buku Gambar A4',
        description:
          'Buku gambar ukuran A4 dengan kertas tebal untuk pensil warna atau krayon. Cocok untuk tugas sekolah.',
        price: 26000,
        image: pexelsImage(5208687, 600, 450),
      },
      {
        id: 'ux7-p11',
        name: 'Atlas Indonesia',
        description:
          'Atlas Indonesia dengan peta berwarna dan informasi geografi terbaru. Membantu pelajaran IPS dan geografi.',
        price: 27000,
        image: pexelsImage(5445616, 600, 450),
      },
      {
        id: 'ux7-p12',
        name: 'Kamus Inggris-Indonesia',
        description:
          'Kamus Inggris-Indonesia untuk pelajar dengan kosakata harian dan arti yang mudah dipahami.',
        price: 28000,
        image: pexelsImage(32046500, 600, 450),
      },
      {
        id: 'ux7-p13',
        name: 'Buku Cerita Anak',
        description:
          'Buku cerita anak dengan gambar menarik dan pesan moral. Cocok untuk menumbuhkan minat baca sejak dini.',
        price: 29000,
        image: pexelsImage(34260873, 600, 450),
      },
      {
        id: 'ux7-p14',
        name: 'Buku Latihan Soal SD',
        description:
          'Buku latihan soal SD dengan pembahasan lengkap. Membantu siswa berlatih sebelum ulangan.',
        price: 30000,
        image: pexelsImage(23833967, 600, 450),
      },
      {
        id: 'ux7-p15',
        name: 'Buku Latihan Soal SMP',
        description:
          'Buku latihan soal SMP semua mata pelajaran. Dilengkapi kunci jawaban dan pembahasan.',
        price: 31000,
        image: pexelsImage(8447618, 600, 450),
      },
      {
        id: 'ux7-p16',
        name: 'Buku Latihan Soal SMA',
        description:
          'Buku latihan soal SMA untuk persiapan ulangan dan ujian. Soal disusun sesuai kurikulum terbaru.',
        price: 32000,
        image: pexelsImage(7034050, 600, 450),
      },
      {
        id: 'ux7-p17',
        name: 'Paket Alat Tulis Sekolah',
        description:
          'Paket alat tulis lengkap berisi pensil, pulpen, penghapus, penggaris, dan buku. Siap pakai untuk sekolah.',
        price: 33000,
        image: pexelsImage(5124906, 600, 450),
      },
      {
        id: 'ux7-p18',
        name: 'Paket Buku Tulis Semester',
        description:
          'Paket buku tulis untuk kebutuhan satu semester. Berbagai ukuran garis dan jumlah lembar tersedia.',
        price: 34000,
        image: pexelsImage(34649157, 600, 450),
      },
      {
        id: 'ux7-p19',
        name: 'Les Privat Calistung 1 Sesi',
        description:
          'Sesi les privat membaca, menulis, dan berhitung untuk anak usia dini. Diajarkan dengan cara bermain.',
        price: 35000,
        image: pexelsImage(31864418, 600, 450),
      },
      {
        id: 'ux7-p20',
        name: 'Les Privat Matematika SD',
        description:
          'Les privat matematika SD dengan guru berpengalaman. Materi disesuaikan dengan kesulitan siswa.',
        price: 36000,
        image: pexelsImage(5477695, 600, 450),
      },
      {
        id: 'ux7-p21',
        name: 'Les Privat Bahasa Inggris SD',
        description:
          'Les privat bahasa Inggris SD dengan latihan kosakata dan percakapan sederhana. Suasana belajar santai.',
        price: 37000,
        image: pexelsImage(5554657, 600, 450),
      },
      {
        id: 'ux7-p22',
        name: 'Les Privat IPA SMP',
        description:
          'Les privat IPA SMP meliputi fisika dan biologi dasar. Dilengkapi latihan soal dan pembahasan.',
        price: 38000,
        image: pexelsImage(20432916, 600, 450),
      },
      {
        id: 'ux7-p23',
        name: 'Les Privat Matematika SMP',
        description:
          'Les privat matematika SMP dengan pendekatan bertahap. Membantu siswa memahami konsep dan mengerjakan soal.',
        price: 39000,
        image: pexelsImage(30105084, 600, 450),
      },
      {
        id: 'ux7-p24',
        name: 'Les Privat Bahasa Inggris SMP',
        description:
          'Les privat bahasa Inggris SMP untuk memperkuat grammar dan percakapan. Guru ramah dan komunikatif.',
        price: 40000,
        image: pexelsImage(37852096, 600, 450),
      },
      {
        id: 'ux7-p25',
        name: 'Les Privat Matematika SMA',
        description:
          'Les privat matematika SMA untuk persiapan ulangan dan UTBK. Materi disusun sesuai kebutuhan siswa.',
        price: 41000,
        image: pexelsImage(31016139, 600, 450),
      },
      {
        id: 'ux7-p26',
        name: 'Les Privat Fisika SMA',
        description:
          'Les privat fisika SMA dengan penjelasan konsep dan latihan soal. Membantu siswa memahami rumus.',
        price: 42000,
        image: pexelsImage(39107642, 600, 450),
      },
      {
        id: 'ux7-p27',
        name: 'Les Privat Kimia SMA',
        description:
          'Les privat kimia SMA dengan latihan soal bertahap. Cocok untuk siswa yang ingin memperbaiki nilai.',
        price: 43000,
        image: pexelsImage(36159720, 600, 450),
      },
      {
        id: 'ux7-p28',
        name: 'Paket Les Privat 4 Sesi SD',
        description:
          'Paket empat sesi les privat untuk siswa SD. Bisa memilih mata pelajaran dan jadwal sesuai kesepakatan.',
        price: 44000,
        image: pexelsImage(13806035, 600, 450),
      },
      {
        id: 'ux7-p29',
        name: 'Paket Les Privat 4 Sesi SMP',
        description:
          'Paket empat sesi les privat untuk siswa SMP. Materi disesuaikan dengan kebutuhan belajar.',
        price: 45000,
        image: pexelsImage(12199101, 600, 450),
      },
      {
        id: 'ux7-p30',
        name: 'Paket Les Privat 4 Sesi SMA',
        description:
          'Paket empat sesi les privat untuk siswa SMA. Fleksibel untuk persiapan ulangan atau UTBK.',
        price: 46000,
        image: pexelsImage(20670596, 600, 450),
      },
      {
        id: 'ux7-p31',
        name: 'Paket Bimbel Intensif UTBK',
        description:
          'Paket bimbingan intensif UTBK dengan latihan soal dan try out. Cocok untuk siswa kelas 12.',
        price: 47000,
        image: pexelsImage(7483131, 600, 450),
      },
      {
        id: 'ux7-p32',
        name: 'Paket Bimbel CPNS',
        description:
          'Paket bimbingan CPNS meliputi materi TWK, TIU, dan TKP. Dilengkapi latihan soal dan pembahasan.',
        price: 48000,
        image: pexelsImage(19037688, 600, 450),
      },
      {
        id: 'ux7-p33',
        name: 'Paket Kelas Mengaji Anak',
        description:
          'Kelas mengaji anak dengan metode yang menyenangkan. Belajar membaca Al-Quran secara bertahap.',
        price: 49000,
        image: pexelsImage(12168815, 600, 450),
      },
      {
        id: 'ux7-p34',
        name: 'Paket Homeschooling',
        description:
          'Paket pendampingan homeschooling untuk anak usia sekolah. Materi fleksibel dan disesuaikan dengan kurikulum.',
        price: 50000,
        image: pexelsImage(8423433, 600, 450),
      },
      {
        id: 'ux7-p35',
        name: 'Paket Bimbel Lengkap',
        description:
          'Paket bimbingan belajar lengkap untuk satu semester. Termasuk les privat, latihan soal, dan evaluasi belajar.',
        price: 51000,
        image: pexelsImage(10036827, 600, 450),
      },
    ],
  },
];

export interface SeedValidationResult {
  errors: string[];
  umkmCount: number;
  productCount: number;
  maxUmkmDescription: number;
  maxProductDescription: number;
}

export function validateSeedData(): SeedValidationResult {
  const errors: string[] = [];
  const categoryIds = new Set<string>();
  const categoryNames = new Set<string>();
  const umkmIds = new Set<string>();
  const productIds = new Set<string>();
  let productCount = 0;
  let maxUmkmDescription = 0;
  let maxProductDescription = 0;

  for (const category of SEED_CATEGORIES) {
    if (categoryIds.has(category.id)) errors.push(`ID kategori duplikat: ${category.id}`);
    categoryIds.add(category.id);
    if (categoryNames.has(category.name.toLowerCase())) {
      errors.push(`Nama kategori duplikat: ${category.name}`);
    }
    categoryNames.add(category.name.toLowerCase());
    if (category.name.length < 1 || category.name.length > 100) {
      errors.push(`${category.id}: nama kategori ${category.name.length} karakter`);
    }
  }

  for (const umkm of SEED_UMKM) {
    if (umkmIds.has(umkm.id)) errors.push(`ID UMKM duplikat: ${umkm.id}`);
    umkmIds.add(umkm.id);
    maxUmkmDescription = Math.max(maxUmkmDescription, umkm.description.length);
    if (umkm.name.length < 3 || umkm.name.length > 100)
      errors.push(`${umkm.id}: nama UMKM ${umkm.name.length} karakter`);
    if (umkm.address.length < 1 || umkm.address.length > 191)
      errors.push(`${umkm.id}: alamat UMKM ${umkm.address.length} karakter`);
    if (umkm.description.length < 1 || umkm.description.length > 191)
      errors.push(`${umkm.id}: deskripsi UMKM ${umkm.description.length} karakter (maks 191)`);
    if (umkm.phone.length < 8 || umkm.phone.length > 20 || !/^[0-9+\-\s]+$/.test(umkm.phone))
      errors.push(`${umkm.id}: nomor telepon tidak valid`);
    if (umkm.status !== 'active' && umkm.status !== 'pending')
      errors.push(`${umkm.id}: status UMKM tidak valid`);
    if (!categoryIds.has(umkm.categoryId))
      errors.push(`${umkm.id}: kategori ${umkm.categoryId} tidak ditemukan`);
    if (!Number.isFinite(umkm.latitude) || umkm.latitude < -90 || umkm.latitude > 90)
      errors.push(`${umkm.id}: latitude tidak valid`);
    if (!Number.isFinite(umkm.longitude) || umkm.longitude < -180 || umkm.longitude > 180)
      errors.push(`${umkm.id}: longitude tidak valid`);
    if (!umkm.image.startsWith('https://')) errors.push(`${umkm.id}: gambar UMKM tidak valid`);
    if (umkm.products.length === 0) errors.push(`${umkm.id}: belum memiliki produk`);

    for (const product of umkm.products) {
      if (productIds.has(product.id)) errors.push(`ID produk duplikat: ${product.id}`);
      productIds.add(product.id);
      productCount += 1;
      maxProductDescription = Math.max(maxProductDescription, product.description.length);
      if (product.name.length < 3 || product.name.length > 100)
        errors.push(`${product.id}: nama produk ${product.name.length} karakter`);
      if (product.description.length < 1 || product.description.length > 191)
        errors.push(
          `${product.id}: deskripsi produk ${product.description.length} karakter (maks 191)`,
        );
      if (!Number.isFinite(product.price) || product.price <= 0)
        errors.push(`${product.id}: harga tidak valid`);
      if (!product.image.startsWith('https://'))
        errors.push(`${product.id}: gambar produk tidak valid`);
    }
  }

  return {
    errors,
    umkmCount: SEED_UMKM.length,
    productCount,
    maxUmkmDescription,
    maxProductDescription,
  };
}
