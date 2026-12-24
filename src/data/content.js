export const nav = [['/','Beranda'],['/about','Profil'],['/experience','Pengalaman'],['/page','Karya'],['/contact','Kontak']]
export const social = {
  instagram: 'https://www.instagram.com/madchesterell?igsi=NmozZDZ2OWYyeXUy',
  whatsapp: 'https://wa.me/6281529408245',
  gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=jalufarrel26%40gmail.com'
}
export const software = ['pr0Irb6Ov7j671lpMdTzLg5xhM','Yhv87BfeY7h318lhFY5QeaYJuTw','dPleAFFRPqSmS7Tj7XE2z5Mo2T0','vFL0H2I6nnYME6IPxD7Vg10Jltc']
export const education = [
  ['Smkn 4 Madiun · 2025 - Sekarang','Jurusan Animasi - belajar produksi animasi 3D dari konsep hingga render, sekaligus mengasah kemampuan desain grafis untuk mendukung visual yang lebih matang.'],
  ['Mtsn 12 Madiun · 2022 - 2025','Mulai tertarik pada dunia desain dan seni visual lewat kegiatan sekolah dan tugas kreatif.'],
  ['Sdn Kaibon 03 · 2017 - 2022','Dasar pendidikan umum yang menumbuhkan rasa ingin tahu dan kebiasaan belajar hal baru.']
]

// Setiap pengalaman memiliki dokumentasi opsional. Letakkan foto di public/images/experience/
// menggunakan nama file yang tercantum pada properti photos.
export const experiences = [
  {
    id: 'pendidikan-smkn4', title: 'Pendidikan Animasi', organization: 'SMK Negeri 4 Madiun',
    role: 'Siswa Jurusan Animasi', date: '2025 – Sekarang',
    intro: 'Perjalanan belajar animasi dari fondasi prinsip gerak hingga penerapan teknik animasi 3D pada objek dan karakter.',
    sections: [
      ['Latar Belakang', 'Menempuh pendidikan di jurusan Animasi SMK Negeri 4 Madiun untuk mempelajari proses penciptaan karya visual, khususnya animasi, dari dasar hingga tahap produksi.'],
      ['Pembelajaran dan Tanggung Jawab', 'Mempelajari 12 prinsip dasar animasi, environment, sudut pandang, menggambar digital, 3D modelling, hingga 3D animation. Setiap materi menjadi bekal untuk memahami bagaimana ide visual dibangun dan diterjemahkan menjadi gerakan yang komunikatif.'],
      ['Proses dan Kontribusi', 'Proses belajar dimulai dari memahami 12 prinsip animasi, kemudian berkembang ke lingkungan 3D menggunakan Blender. Prinsip-prinsip tersebut diterapkan secara bertahap, mulai dari objek sederhana hingga karakter, agar gerakan memiliki timing, spacing, dan karakter yang lebih meyakinkan.'],
      ['Hasil dan Pencapaian', 'Memahami dan mampu menerapkan 12 prinsip animasi untuk membangun sebuah gerakan. Pembelajaran ini menjadi fondasi untuk mengerjakan latihan animasi yang lebih kompleks.'],
      ['Hal yang Dipelajari', 'Selain kemampuan teknis animasi, proses pendidikan turut mengembangkan teamwork dan leadership melalui tugas kelompok, diskusi, serta pembagian tanggung jawab.'],
      ['Refleksi', 'Saya memahami bahwa kemampuan animasi berkembang melalui latihan yang konsisten dan evaluasi pada setiap gerakan. Bekerja bersama orang lain juga mengajarkan saya untuk berkomunikasi, mengambil tanggung jawab, dan terbuka terhadap masukan.']
    ],
    photos: ['pendidikan-smkn4-01.webp','pendidikan-smkn4-02.webp']
  },
  ...[
    {id:'ikrarsempat', title:'Social Media Design — IKRARSEMPAT', organization:'IKRARSEMPAT', date:'2026 – Sekarang', photos:['ikrarsempat-01.webp','ikrarsempat-02.webp','ikrarsempat-03.webp','ikrarsempat-04.webp','ikrarsempat-05.webp']},
    {id:'mpk-social', title:'Social Media Design — MPK Anargya', organization:'MPK Anargya', date:'2026 – Sekarang', photos:['mpk-social-01.webp','mpk-social-02.webp','mpk-social-03.webp','mpk-social-04.webp','mpk-social-05.webp']},
    {id:'skapa-social', title:'Social Media Design — Skapa Futsal', organization:'Skapa Futsal', date:'2026 – Sekarang', photos:['skapa-social-01.webp','skapa-social-02.webp','skapa-social-03.webp','skapa-social-04.webp','skapa-social-05.webp']}
  ].map(account => ({
    ...account, role:'Graphic Designer',
    intro:`Mengelola kebutuhan desain media sosial ${account.organization} melalui materi visual yang informatif, konsisten, dan sesuai dengan karakter akun.`,
    sections:[
      ['Latar Belakang','Pengelolaan media sosial membutuhkan materi visual yang mampu menyampaikan informasi kegiatan secara jelas sekaligus menjaga konsistensi tampilan akun. Dalam peran ini, saya membantu memenuhi kebutuhan komunikasi visual melalui desain grafis.'],
      ['Tugas dan Tanggung Jawab','Membuat poster, feed Instagram, Instagram Story, flyer, serta materi visual lain yang dibutuhkan untuk aktivitas media sosial.'],
      ['Proses dan Kontribusi','Ketika sebuah kegiatan atau event berlangsung, saya menerima dokumentasi dan informasi yang tersedia, kemudian mengolahnya menjadi flyer atau poster. Saya menyesuaikan komposisi, hierarki informasi, dan elemen visual agar pesan utama mudah dipahami oleh audiens.'],
      ['Hasil dan Pencapaian','Menghasilkan berbagai materi publikasi digital untuk mendukung penyampaian informasi kegiatan dan kebutuhan komunikasi akun. Dokumentasi desain ditampilkan pada galeri di bawah.'],
      ['Hal yang Dipelajari','Pengalaman ini mengembangkan kreativitas dalam mengolah informasi menjadi visual serta time management untuk menyelesaikan desain sesuai kebutuhan dan tenggat publikasi.'],
      ['Refleksi','Saya belajar bahwa desain media sosial bukan hanya tentang tampilan menarik, tetapi juga ketepatan pesan dan waktu publikasi. Setiap kebutuhan memiliki karakter tersendiri sehingga penting untuk memahami konteks sebelum mulai mendesain.']
    ]
  })),
  {
    id:'film-pendek', title:'Produksi Film Pendek', organization:'FLS3N & Klungkung Film Festival',
    role:'Scriptwriter & Director', date:'2026',
    intro:'Mengembangkan ide cerita menjadi film pendek berdurasi tiga menit melalui proses penulisan naskah, pengarahan, dan koordinasi produksi.',
    sections:[
      ['Latar Belakang','Kesempatan mengikuti FLS3N dan Klungkung Film Festival bertemu dengan ketertarikan pribadi saya terhadap proses pembuatan film. Kedua hal tersebut menjadi dorongan untuk mengembangkan gagasan menjadi sebuah karya audiovisual.'],
      ['Peran dan Tanggung Jawab','Saya bertanggung jawab sebagai scriptwriter dan director. Peran tersebut mencakup penyusunan ide dan naskah sejak awal, sekaligus mengarahkan jalannya produksi. Saya juga mengoordinasikan kebutuhan properti, pakaian, latar, penyesuaian waktu, serta memastikan proses tetap berpegang pada brief dan konsep awal.'],
      ['Proses dan Kontribusi','Proses dimulai dengan merumuskan gagasan dan alur cerita, kemudian menerjemahkannya ke dalam kebutuhan adegan. Saat produksi, saya mengarahkan tim, mengomunikasikan kebutuhan setiap adegan, dan menyesuaikan keputusan teknis dengan kondisi di lapangan agar cerita tetap tersampaikan secara utuh.'],
      ['Hasil dan Pencapaian','Menghasilkan sebuah film pendek berdurasi sekitar tiga menit sebagai bentuk realisasi ide dan kolaborasi tim.'],
      ['Hal yang Dipelajari','Pengalaman ini mengasah teamwork, leadership, kreativitas, komunikasi, dan kemampuan mengambil keputusan selama proses produksi.'],
      ['Refleksi','Saya menyadari bahwa membuat film membutuhkan lebih dari sekadar ide cerita. Setiap detail produksi saling berkaitan, sehingga komunikasi, perencanaan, dan kemampuan beradaptasi menjadi hal penting untuk menjaga visi kreatif tetap terwujud.']
    ],
    photos:['film-pendek-01.webp','film-pendek-02.webp','film-pendek-03.webp']
  },
  {
    id:'pramagang-hompimpa', title:'Pramagang — Hompimpa Animworks', organization:'Hompimpa Animworks',
    role:'3D Animation Division', date:'2026',
    intro:'Mengikuti rangkaian tes pramagang dengan mengerjakan tugas animasi 3D berdasarkan brief dan materi pembelajaran yang diberikan.',
    sections:[
      ['Latar Belakang','Pramagang ini merupakan tahap tes sebelum mengikuti program magang di Hompimpa Animworks. Kegiatan tersebut memberi kesempatan untuk mengenal standar tugas dan proses kerja yang digunakan dalam lingkungan studio animasi.'],
      ['Tugas dan Tanggung Jawab','Mengerjakan tugas 3D animation sesuai brief yang diberikan, dengan memperhatikan instruksi, kebutuhan gerakan, dan target penyelesaian.'],
      ['Proses dan Kontribusi','Saya mempelajari video tutorial yang disediakan, memahami tahapan pengerjaannya, lalu menerapkan materi tersebut pada model 3D yang telah diberikan. Setiap tugas dikerjakan secara bertahap dan diperiksa kembali sebelum diserahkan.'],
      ['Hasil dan Pencapaian','Berhasil menyelesaikan beberapa tugas animasi hingga memperoleh status selesai atau persetujuan dari mentor.'],
      ['Hal yang Dipelajari','Mendapat pemahaman awal mengenai alur kerja industri animasi, sekaligus melatih time management dan komunikasi ketika menerima instruksi maupun arahan.'],
      ['Refleksi','Pengalaman ini memberi gambaran bahwa pekerjaan di industri memiliki brief, standar, dan tenggat yang perlu dipahami sejak awal. Saya belajar untuk lebih mandiri dalam mencari solusi, mengelola waktu, dan mengomunikasikan progres pekerjaan.']
    ],
    photos:[]
  },
  {
    id:'mpk-anargya', title:'MPK Anargya', organization:'SMK Negeri 4 Madiun',
    role:'Ketua II (2025–2026) · Komisi III (2026–Sekarang)', date:'2025 – Sekarang',
    intro:'Mengembangkan pengalaman organisasi melalui tanggung jawab kepemimpinan dan fungsi pengawasan terhadap program kerja OSIS.',
    sections:[
      ['Latar Belakang','Keikutsertaan saya di MPK berawal dari pengalaman dan tanggung jawab sebagai ketua kelas. Dari sana, saya terdorong untuk terlibat lebih jauh dalam organisasi sekolah dan berkontribusi pada tata kelola kegiatan siswa.'],
      ['Peran dan Tanggung Jawab','Pada periode 2025–2026, saya menjabat sebagai Ketua II yang membantu Ketua I dalam koordinasi dan pelaksanaan tugas organisasi. Ketika Ketua I menjalani PKL, saya mengambil tanggung jawab untuk memimpin jalannya MPK. Pada periode 2026–sekarang, saya bertugas di Komisi III dengan fokus mengawasi Sekbid 4 dan Sekbid 7 OSIS.'],
      ['Proses dan Kontribusi','Saya terlibat dalam koordinasi internal, membantu memastikan tugas dan program berjalan, serta menjaga komunikasi antaranggota. Dalam fungsi pengawasan, saya berfokus memantau pelaksanaan program pada bidang yang menjadi tanggung jawab Komisi III dan mendorong kejelasan peran serta tindak lanjut.'],
      ['Hasil dan Pencapaian','Turut mendorong MPK Anargya menjadi lebih tertata dibandingkan periode sebelumnya dan menjadi bagian dari awal pembentukan pembagian tugas MPK yang lebih jelas di lingkungan sekolah.'],
      ['Hal yang Dipelajari','Pengalaman organisasi mengembangkan leadership, teamwork, dan kemampuan berpikir kritis, terutama ketika harus melihat persoalan dari berbagai sudut pandang dan menentukan tindak lanjut.'],
      ['Refleksi','Menjalankan peran kepemimpinan mengajarkan saya bahwa organisasi yang baik membutuhkan pembagian tugas yang jelas, komunikasi terbuka, dan konsistensi. Saya juga belajar bahwa fungsi pengawasan perlu dilakukan secara objektif dan berorientasi pada perbaikan.']
    ],
    photos:['mpk-anargya-01.webp','mpk-anargya-02.webp']
  },
  {
    id:'putra-1-sempat', title:'Putra 1 Sempat Kota Madiun', organization:'SMK Negeri 4 Madiun',
    role:'Putra 1 Sempat', date:'2026 – 2027',
    intro:'Mengemban peran sebagai representasi siswa dan teladan positif bagi lingkungan sekolah setelah melalui rangkaian seleksi.',
    sections:[
      ['Latar Belakang','Saya terpilih sebagai Putra 1 Sempat setelah mengikuti beberapa tahapan seleksi, meliputi tes tiga bahasa, tes tertulis, wawancara, dan tes pusaka. Proses tersebut menjadi kesempatan untuk menguji kesiapan, wawasan, dan kemampuan berkomunikasi.'],
      ['Peran dan Tanggung Jawab','Menjadi teladan bagi siswa SMK Negeri 4 Madiun serta menjadi role model yang dapat membawa citra positif sekolah melalui sikap, komunikasi, dan keterlibatan dalam kegiatan.'],
      ['Proses dan Kontribusi','Dalam menjalankan peran, saya berupaya terlibat dalam kegiatan paguyuban, berkoordinasi dengan anggota lain, serta mendukung pelaksanaan agenda. Saya juga ikut mendorong hadirnya kegiatan dan inisiatif yang sebelumnya belum menjadi bagian dari aktivitas paguyuban IKRARSEMPAT.'],
      ['Hasil dan Pencapaian','Terlibat dalam pelaksanaan beberapa event dan kegiatan baru di lingkungan paguyuban IKRARSEMPAT, sekaligus memperoleh kepercayaan untuk menjalankan peran Putra 1 Sempat periode 2026–2027.'],
      ['Hal yang Dipelajari','Mengembangkan teamwork, leadership, kepercayaan diri, dan public speaking melalui interaksi, koordinasi, serta keterlibatan dalam kegiatan.'],
      ['Refleksi','Peran ini mengingatkan saya bahwa menjadi representasi sekolah berarti menjaga sikap dan tanggung jawab, bukan hanya menyandang gelar. Saya ingin terus meningkatkan kemampuan komunikasi dan memberi kontribusi nyata melalui kegiatan yang bermanfaat.']
    ],
    photos:['putra-1-sempat-01.webp','putra-1-sempat-02.webp']
  },
  {
    id:'ekstrakurikuler', title:'Berbagai Ekstrakurikuler', organization:'SMK Negeri 4 Madiun',
    role:'Anggota — Futsal, Bahasa Jepang, PMR & Rohis', date:'2025 – Sekarang',
    intro:'Mengembangkan keterampilan interpersonal dan memperluas wawasan melalui kegiatan ekstrakurikuler di luar pembelajaran kelas.',
    sections:[
      ['Latar Belakang','Saya mengikuti beberapa ekstrakurikuler sebagai ruang untuk mengasah soft skill, mengeksplorasi minat, dan memperoleh pengalaman belajar di luar kegiatan akademik.'],
      ['Kegiatan dan Tanggung Jawab','Mengikuti kegiatan Futsal, Bahasa Jepang, PMR, dan Rohis dengan berpartisipasi dalam sesi pembelajaran, latihan, serta aktivitas yang diselenggarakan masing-masing ekstrakurikuler.'],
      ['Proses dan Kontribusi','Saya berusaha menyimak materi, mempelajari keterampilan yang diberikan, dan menerapkannya dalam aktivitas. Setiap ekstrakurikuler memberi sudut pandang serta pengalaman yang berbeda.'],
      ['Hasil dan Pencapaian','Memperoleh pengalaman dan pengetahuan dari berbagai bidang, serta mulai menerapkan hal-hal yang dipelajari dalam kegiatan sehari-hari maupun interaksi dengan lingkungan.'],
      ['Hal yang Dipelajari','Mengembangkan teamwork dan kemampuan berpikir kritis melalui kegiatan bersama, latihan, diskusi, serta pemecahan masalah.'],
      ['Refleksi','Mengikuti kegiatan yang beragam membantu saya memahami pentingnya kemauan belajar dan kemampuan beradaptasi. Saya belajar bahwa pengembangan diri tidak hanya berlangsung di ruang kelas, tetapi juga melalui interaksi dan pengalaman bersama orang lain.']
    ],
    photos:['ekstrakurikuler-01.webp','ekstrakurikuler-02.webp']
  }
]
export const others = []
// Keterangan logo software, urutannya sama dengan daftar `software` di atas.
export const softwareInfo = [null, null, null, null]
