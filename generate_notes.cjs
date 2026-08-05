const fs = require('fs');

const topics = [
  {
    year: 1,
    theme: "Inkuiri dalam Sains",
    unit: "1",
    topic: "Kemahiran Saintifik",
    subtopic: "Kemahiran Proses Sains",
    standardKandungan: "1.1 Kemahiran Proses Sains",
    standardPembelajaran: "1.1.1 Memerhati, 1.1.2 Berkomunikasi",
    objective: "Murid dapat menggunakan sekurang-kurangnya tiga deria untuk membuat pemerhatian.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Memerhati", "Berkomunikasi", "Deria", "Organ deria", "Maklumat"],
    notaBM: "Kemahiran saintifik membantu kita memahami dunia seperti seorang saintis. Terdapat dua Kemahiran Proses Sains (KPS) yang penting di Tahun 1: Memerhati dan Berkomunikasi. Memerhati ialah cara kita mengumpul maklumat menggunakan organ deria iaitu mata (penglihatan), telinga (pendengaran), hidung (bau), lidah (rasa) dan kulit (sentuhan). Berkomunikasi pula ialah cara kita berkongsi maklumat tersebut kepada orang lain melalui lisan (percakapan), lakaran (lukisan), atau tulisan.",
    noteEN: "Scientific skills help us understand the world like a scientist. There are two important Science Process Skills (SPS) in Year 1: Observing and Communicating. Observing is how we gather information using our sensory organs: eyes (sight), ears (hearing), nose (smell), tongue (taste), and skin (touch). Communicating is how we share that information with others through speaking, sketching, or writing.",
    ringkasan: "Kita menggunakan organ deria untuk memerhati, dan menggunakan lisan, tulisan atau lakaran untuk berkomunikasi.",
    faktaPenting: [
      "Manusia mempunyai 5 organ deria.",
      "Pemerhatian tidak semestinya menggunakan mata sahaja.",
      "Lakaran saintifik mestilah jelas dan berlabel."
    ],
    glosariBM: [
      { term: "Memerhati", definition: "Menggunakan deria untuk mengumpul maklumat." },
      { term: "Berkomunikasi", definition: "Menyampaikan maklumat kepada orang lain." },
      { term: "Organ Deria", definition: "Bahagian tubuh yang digunakan untuk merasa keadaan sekeliling." }
    ],
    glossaryEN: [
      { term: "Observe", definition: "Using senses to gather information." },
      { term: "Communicate", definition: "Sharing information with others." },
      { term: "Sensory Organ", definition: "Body parts used to sense the surroundings." }
    ],
    flashcardBM: [
      { front: "Apakah 5 organ deria?", back: "Mata, Telinga, Hidung, Lidah, Kulit" },
      { front: "Melukis gambar haiwan adalah contoh kemahiran...", back: "Berkomunikasi (secara lakaran)" }
    ],
    flashcardEN: [
      { front: "What are the 5 sensory organs?", back: "Eyes, Ears, Nose, Tongue, Skin" },
      { front: "Drawing an animal is an example of...", back: "Communicating (by sketching)" }
    ],
    petaMinda: "Kemahiran Saintifik -> [Memerhati (Mata, Telinga, Hidung, Lidah, Kulit), Berkomunikasi (Lisan, Lakaran, Tulisan)]",
    tipsMengingat: "Ingat 5 deria: MaTeHiLiKu (Mata, Telinga, Hidung, Lidah, Kulit)",
    kesalahanLazim: "Murid sering menganggap 'memerhati' hanya menggunakan mata sahaja.",
    contohKehidupan: "Merasa air milo panas dengan lidah dan memberitahu ibu bahawa ia manis.",
    aplikasiDunia: "Doktor menggunakan stetoskop untuk mendengar (memerhati) degupan jantung pesakit.",
    aktivitiRumah: "Tutup mata dan teka 3 barang di dapur hanya dengan menggunakan deria sentuhan dan bau.",
    stemCorner: "Buat alat telekomunikasi ringkas menggunakan dua cawan kertas dan benang tegang.",
    kbat: "Bagaimanakah seseorang yang hilang deria penglihatan (buta) membuat pemerhatian terhadap persekitarannya?",
    aiTutorSummary: "Hai! Topik Kemahiran Saintifik mengajar kita cara memerhati menggunakan deria dan cara berkomunikasi. Cuba senaraikan 5 deria yang awak tahu!",
    svg: "svg_science_skill"
  },
  {
    year: 1,
    theme: "Inkuiri dalam Sains",
    unit: "2",
    topic: "Peraturan Bilik Sains",
    subtopic: "Patuhi Peraturan Bilik Sains",
    standardKandungan: "2.1 Peraturan Bilik Sains",
    standardPembelajaran: "2.1.1 Mematuhi peraturan bilik sains",
    objective: "Murid dapat menyatakan sekurang-kurangnya 3 peraturan bilik sains yang mesti dipatuhi.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Peraturan", "Keselamatan", "Bilik Sains", "Kecemasan", "Kebersihan"],
    notaBM: "Bilik sains ialah tempat kita menjalankan eksperimen. Kita mesti mematuhi Peraturan Bilik Sains untuk memastikan keselamatan diri dan rakan-rakan. Antara peraturan penting ialah: 1) Beratur sebelum masuk, 2) Minta kebenaran guru sebelum menjalankan aktiviti, 3) Dilarang makan dan minum di dalam bilik sains, 4) Laporkan sebarang kemalangan, kecederaan atau kerosakan kepada guru dengan segera, dan 5) Bersihkan dan kemaskan bilik sains selepas digunakan.",
    noteEN: "The science room is where we conduct experiments. We must obey the Science Room Rules to ensure the safety of ourselves and our friends. Important rules include: 1) Line up before entering, 2) Ask the teacher's permission before starting an activity, 3) Do not eat or drink in the science room, 4) Report any accidents, injuries, or damage to the teacher immediately, and 5) Clean and tidy up the science room after use.",
    ringkasan: "Sentiasa patuhi peraturan di dalam bilik sains supaya semua orang selamat dan peralatan terjaga.",
    faktaPenting: [
      "Keselamatan adalah keutamaan semasa di Bilik Sains.",
      "Makanan dan minuman boleh tercemar dengan bahan sains.",
      "Guru mesti dimaklumkan untuk sebarang kejadian tidak diingini."
    ],
    glosariBM: [
      { term: "Peraturan", definition: "Arahan yang mesti dipatuhi." },
      { term: "Kecederaan", definition: "Luka atau sakit akibat kemalangan." },
      { term: "Kebenaran", definition: "Keizinan daripada guru." }
    ],
    glossaryEN: [
      { term: "Rules", definition: "Instructions that must be followed." },
      { term: "Injury", definition: "Harm or damage to the body." },
      { term: "Permission", definition: "Approval from the teacher." }
    ],
    flashcardBM: [
      { front: "Bolehkah kita berlari di dalam bilik sains?", back: "Tidak boleh, kerana boleh menyebabkan kemalangan." },
      { front: "Apa yang perlu dilakukan jika cawan kaca pecah?", back: "Maklumkan kepada guru dengan segera." }
    ],
    flashcardEN: [
      { front: "Can we run in the science room?", back: "No, because it can cause accidents." },
      { front: "What should you do if a glass beaker breaks?", back: "Inform the teacher immediately." }
    ],
    petaMinda: "Peraturan Bilik Sains -> [Sebelum (Beratur, Minta izin), Semasa (Dilarang makan/bermain, Patuh arahan), Selepas (Bersih, Kemas)]",
    tipsMengingat: "Ingat 3B: Beratur, Beritahu (guru jika berlaku kemalangan), Bersih (selepas guna).",
    kesalahanLazim: "Murid sering terus mengutip kaca pecah dengan tangan sendiri tanpa memberitahu guru.",
    contohKehidupan: "Sama seperti di kolam renang, bilik sains mempunyai peraturan keselamatan yang ketat untuk mengelakkan kecederaan.",
    aplikasiDunia: "Makmal penyelidikan saintis sebenar mempunyai protokol keselamatan yang sangat ketat seperti memakai baju makmal dan kaca mata keselamatan.",
    aktivitiRumah: "Bina satu poster kecil tentang amalan keselamatan di dapur rumah anda (dapur adalah seperti makmal di rumah!).",
    stemCorner: "Reka tanda amaran keselamatan yang kreatif menggunakan bahan kitar semula.",
    kbat: "Mengapakah kita tidak dibenarkan membawa beg sekolah masuk ke dalam ruang kerja bilik sains?",
    aiTutorSummary: "Hai! Bilik sains sangat seronok tetapi kita mesti patuh pada peraturan supaya sentiasa selamat. Apakah satu perkara yang dilarang sama sekali di bilik sains?",
    svg: "svg_safety"
  },
  {
    year: 1,
    theme: "Sains Hayat",
    unit: "3",
    topic: "Benda Hidup dan Benda Bukan Hidup",
    subtopic: "Ciri-ciri Benda Hidup",
    standardKandungan: "3.1 Benda Hidup dan Benda Bukan Hidup",
    standardPembelajaran: "3.1.1 Membandingkan ciri benda hidup dan benda bukan hidup",
    objective: "Murid dapat membezakan antara benda hidup dan benda bukan hidup berdasarkan 5 ciri utama.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Benda Hidup", "Benda Bukan Hidup", "Bernafas", "Membesar", "Membiak"],
    notaBM: "Di sekeliling kita terdapat Benda Hidup dan Benda Bukan Hidup. Benda hidup ialah manusia, haiwan, dan tumbuhan. Benda hidup mempunyai 5 keperluan atau ciri khas: 1) Bernafas, 2) Memerlukan air dan makanan, 3) Bergerak, 4) Membesar, dan 5) Membiak (menghasilkan anak). Benda bukan hidup seperti batu, buku, dan kereta mainan tidak mempunyai ciri-ciri ini. Walaupun kipas dan kereta boleh bergerak, ia tidak bernafas atau membiak, jadi ia adalah benda bukan hidup.",
    noteEN: "Around us, there are Living Things and Non-Living Things. Living things include humans, animals, and plants. Living things have 5 special characteristics: 1) Breathe, 2) Need water and food, 3) Move, 4) Grow, and 5) Reproduce (have babies). Non-living things like rocks, books, and toy cars do not have these characteristics. Even though a fan and a car can move, they do not breathe or reproduce, so they are non-living things.",
    ringkasan: "Benda hidup perlukan makanan, air, boleh bernafas, membesar dan membiak. Benda bukan hidup tidak boleh melakukan perkara ini.",
    faktaPenting: [
      "Semua tumbuhan adalah benda hidup.",
      "Robot pintar bukan benda hidup kerana ia tidak bernafas atau membiak.",
      "Tumbuhan bergerak ke arah cahaya matahari dan akar bergerak ke arah air."
    ],
    glosariBM: [
      { term: "Membiak", definition: "Proses menghasilkan anak atau zuriat." },
      { term: "Membesar", definition: "Mengalami perubahan saiz, tinggi atau berat." },
      { term: "Bernafas", definition: "Menyedut udara masuk dan keluar." }
    ],
    glossaryEN: [
      { term: "Reproduce", definition: "The process of having young ones or babies." },
      { term: "Grow", definition: "Increasing in size, height, or weight." },
      { term: "Breathe", definition: "Taking air in and out." }
    ],
    flashcardBM: [
      { front: "Sebutkan 3 ciri benda hidup.", back: "Bernafas, membesar, dan memerlukan air/makanan." },
      { front: "Adakah awan yang membesar benda hidup?", back: "Tidak, kerana awan tidak bernafas dan tidak membiak." }
    ],
    flashcardEN: [
      { front: "Name 3 characteristics of living things.", back: "Breathe, grow, and need water/food." },
      { front: "Is a growing cloud a living thing?", back: "No, because a cloud does not breathe or reproduce." }
    ],
    petaMinda: "Benda -> [Hidup (Manusia, Haiwan, Pokok) ciri: Makan, Nafas, Gerak, Besar, Biak] | [Bukan Hidup (Batu, Kereta, Buku) ciri: Tiada]",
    tipsMengingat: "Formula benda hidup: M.A.N.G.G.A (Makan, Air, Nafas, Gerak, Grow/Membesar, Anak/Membiak).",
    kesalahanLazim: "Menganggap tumbuhan bukan benda hidup kerana tumbuhan kelihatan tidak 'bergerak' seperti haiwan.",
    contohKehidupan: "Anak kucing (benda hidup) akan membesar menjadi kucing dewasa, tetapi anak patung kucing (bukan hidup) saiznya tetap sama.",
    aplikasiDunia: "Ahli biologi mengkaji ciri-ciri hidupan di planet lain dengan mencari tanda-tanda kehadiran air (keperluan benda hidup).",
    aktivitiRumah: "Kumpul 5 objek di dalam rumah dan kelaskan sama ada ia benda hidup atau benda bukan hidup.",
    stemCorner: "Tanam sebutir kacang hijau (benda hidup) dan sebiji batu (bukan hidup) dalam pasu kecil, siram selama seminggu dan perhatikan yang mana membesar.",
    kbat: "Sesetengah mainan robot boleh bergerak, bersuara dan 'makan' bateri. Mengapakah robot tersebut masih dianggap benda bukan hidup?",
    aiTutorSummary: "Hai! Benda hidup sangat istimewa kerana boleh bernafas, makan, bergerak, membesar dan membiak. Boleh kamu berikan satu contoh benda bukan hidup yang boleh bergerak?",
    svg: "svg_apple"
  },
  {
    year: 1,
    theme: "Sains Hayat",
    unit: "4",
    topic: "Manusia",
    subtopic: "Deria Manusia",
    standardKandungan: "4.1 Deria Manusia",
    standardPembelajaran: "4.1.1 Mengenal pasti bahagian tubuh manusia yang berkaitan dengan deria",
    objective: "Murid dapat menghubungkaitkan bahagian tubuh manusia dengan deria yang betul.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Mata", "Telinga", "Hidung", "Lidah", "Kulit", "Penglihatan", "Pendengaran", "Bau", "Rasa", "Sentuhan"],
    notaBM: "Manusia mempunyai organ deria yang membolehkan kita mengetahui keadaan sekeliling. Terdapat 5 deria utama: 1) Mata untuk deria penglihatan (melihat warna dan bentuk). 2) Telinga untuk deria pendengaran (mendengar bunyi kuat atau perlahan). 3) Hidung untuk deria bau (menghidu bau wangi atau busuk). 4) Lidah untuk deria rasa (merasa manis, masin, masam, pahit). 5) Kulit untuk deria sentuhan (merasa panas, sejuk, kasar, licin atau lembut). Jika salah satu deria kita tidak berfungsi dengan baik, kita boleh menggunakan alat bantuan, contohnya cermin mata untuk membantu penglihatan yang kabur.",
    noteEN: "Humans have sensory organs that allow us to know our surroundings. There are 5 main senses: 1) Eyes for sight (seeing colors and shapes). 2) Ears for hearing (listening to loud or soft sounds). 3) Nose for smell (smelling fragrant or bad odors). 4) Tongue for taste (tasting sweet, salty, sour, bitter). 5) Skin for touch (feeling hot, cold, rough, smooth, or soft). If one of our senses doesn't work well, we can use aids, such as glasses to help with blurry vision.",
    ringkasan: "Lima organ deria manusia ialah mata, telinga, hidung, lidah dan kulit. Organ ini membantu kita membuat pemerhatian.",
    faktaPenting: [
      "Kulit adalah organ deria manusia yang paling besar kerana ia membaluti seluruh tubuh.",
      "Lidah boleh mengenal pasti 4 rasa utama: manis, masin, masam dan pahit.",
      "Orang buta menggunakan deria sentuhan untuk membaca tulisan Braille."
    ],
    glosariBM: [
      { term: "Penglihatan", definition: "Deria menggunakan mata untuk melihat." },
      { term: "Alat Bantuan", definition: "Alat yang membantu mengatasi kelemahan organ deria (cth: alat pendengaran)." },
      { term: "Tekstur", definition: "Keadaan permukaan sesuatu benda (kasar, licin, lembut)." }
    ],
    glossaryEN: [
      { term: "Sight", definition: "The sense using eyes to see." },
      { term: "Sensory Aid", definition: "A device that helps overcome sensory weakness (e.g. hearing aid)." },
      { term: "Texture", definition: "The feel of a surface (rough, smooth, soft)." }
    ],
    flashcardBM: [
      { front: "Organ apakah yang digunakan untuk merasa kek yang manis?", back: "Lidah" },
      { front: "Apakah deria yang dikesan oleh kulit?", back: "Deria sentuhan (panas/sejuk, kasar/licin)" }
    ],
    flashcardEN: [
      { front: "What organ is used to taste a sweet cake?", back: "Tongue" },
      { front: "What sense is detected by the skin?", back: "Touch (hot/cold, rough/smooth)" }
    ],
    petaMinda: "Deria Manusia -> [Mata: Penglihatan, Telinga: Pendengaran, Hidung: Bau, Lidah: Rasa, Kulit: Sentuhan]",
    tipsMengingat: "Hubungkan organ dengan fungsi: Mata-Lihat, Telinga-Dengar, Hidung-Bau, Lidah-Rasa, Kulit-Sentuh.",
    kesalahanLazim: "Murid sering mengatakan tangan adalah organ deria sentuhan, padahal organ sebenar adalah 'kulit' yang terdapat di seluruh badan, bukan tangan sahaja.",
    contohKehidupan: "Kita akan segera menarik tangan (deria sentuhan kulit) apabila tersentuh cerek yang panas.",
    aplikasiDunia: "Cermin mata, kanta lekap dan alat pendengaran adalah ciptaan sains yang membantu manusia mengatasi masalah kecacatan organ deria.",
    aktivitiRumah: "Rasa tiga jenis makanan berbeza (gula, garam, kopi tanpa gula) dan nyatakan rasanya dengan mata tertutup.",
    stemCorner: "Bina model telefon berbenang untuk mengkaji bagaimana deria pendengaran mengesan bunyi melalui getaran benang.",
    kbat: "Jika deria bau seseorang terjejas ketika selesema, mengapakah makanan yang dimakan selalunya terasa kurang sedap?",
    aiTutorSummary: "Hai! Manusia sangat hebat kerana mempunyai 5 deria. Deria ini membantu kita berlindung dari bahaya. Contohnya kalau bau asap, kita tahu mungkin ada kebakaran!",
    svg: "svg_human_senses"
  },
  {
    year: 1,
    theme: "Sains Hayat",
    unit: "5",
    topic: "Haiwan",
    subtopic: "Bahagian Tubuh Haiwan",
    standardKandungan: "5.1 Bahagian Tubuh Haiwan",
    standardPembelajaran: "5.1.1 Mengenal pasti bahagian tubuh haiwan",
    objective: "Murid dapat menamakan sekurang-kurangnya 4 bahagian tubuh bagi haiwan yang berbeza.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Paruh", "Sisik", "Sirip", "Bulu Pelepah", "Tanduk", "Cangkerang", "Sayap"],
    notaBM: "Haiwan mempunyai pelbagai bahagian tubuh yang unik dan berbeza mengikut jenisnya. Antara bahagian tubuh haiwan yang penting ialah: 1) Paruh (burung, itik) untuk makan, 2) Sisik dan sirip (ikan) untuk berenang, 3) Bulu pelepah (ayam, burung) untuk terbang dan memanaskan badan, 4) Tanduk (lembu, kerbau) untuk mempertahankan diri, 5) Cangkerang (siput, kura-kura) sebagai rumah pelindung, 6) Kepak/Sayap (rama-rama, burung) untuk terbang, 7) Ekor (kucing, ikan) untuk imbangan badan. Haiwan yang berbeza mungkin mempunyai bahagian tubuh yang sama (contohnya rama-rama dan burung kedua-duanya mempunyai sayap).",
    noteEN: "Animals have various unique body parts that differ by their types. Some important animal body parts are: 1) Beak (birds, ducks) for eating, 2) Scales and fins (fish) for swimming, 3) Feathers (chickens, birds) for flying and keeping warm, 4) Horns (cows, buffaloes) for defense, 5) Shell (snails, turtles) as a protective home, 6) Wings (butterflies, birds) for flying, 7) Tail (cats, fish) for body balance. Different animals may share the same body parts (for example, both butterflies and birds have wings).",
    ringkasan: "Setiap haiwan dikurniakan bahagian tubuh khas yang membantu mereka bergerak, mencari makanan, dan melindungi diri.",
    faktaPenting: [
      "Kura-kura dan penyu dilindungi oleh cangkerang yang sangat keras.",
      "Tidak semua haiwan yang bersayap mempunyai bulu pelepah (cth: kelawar, pepatung).",
      "Gajah mempunyai bahagian tubuh yang sangat unik iaitu belalai dan gading."
    ],
    glosariBM: [
      { term: "Paruh", definition: "Mulut keras bagi burung yang digunakan untuk mematuk makanan." },
      { term: "Sisik", definition: "Lapisan keras yang menutupi kulit ikan dan reptilia." },
      { term: "Cangkerang", definition: "Penutup badan yang keras untuk perlindungan." }
    ],
    glossaryEN: [
      { term: "Beak", definition: "The hard mouth of a bird used to peck food." },
      { term: "Scales", definition: "Hard layers covering the skin of fish and reptiles." },
      { term: "Shell", definition: "A hard body covering for protection." }
    ],
    flashcardBM: [
      { front: "Haiwan apakah yang mempunyai cangkerang, merangkak perlahan, dan boleh memasukkan kepala ke dalam badannya?", back: "Kura-kura / Penyu" },
      { front: "Apakah fungsi sirip dan ekor pada ikan?", back: "Untuk membantu ikan berenang dan mengubah arah." }
    ],
    flashcardEN: [
      { front: "Which animal has a shell, crawls slowly, and can pull its head inside its body?", back: "Turtle / Tortoise" },
      { front: "What is the function of fins and tails on a fish?", back: "To help fish swim and change direction." }
    ],
    petaMinda: "Tubuh Haiwan -> [Ikan: Sirip, Sisik] [Burung: Paruh, Bulu Pelepah, Sayap] [Lembu: Tanduk, Bulu Halus] [Siput: Cangkerang]",
    tipsMengingat: "Kaitkan haiwan dengan anggota uniknya: Kerbau ada tanduk, Itik ada paruh, Ikan ada sirip, Siput ada cangkerang.",
    kesalahanLazim: "Murid sering keliru antara 'bulu pelepah' (pada burung) dengan 'bulu halus' (pada kucing atau arnab).",
    contohKehidupan: "Katak menggunakan kaki belakang yang panjang dan kuat untuk melompat jauh mengelakkan dari pemangsa.",
    aplikasiDunia: "Saintis meniru reka bentuk kepak burung untuk mencipta kapal terbang, bidang ini dipanggil 'Biomimikri'.",
    aktivitiRumah: "Cari 3 jenis haiwan di sekeliling rumah atau taman, lukiskan haiwan tersebut dan labelkan 3 bahagian tubuhnya.",
    stemCorner: "Buat patung haiwan menggunakan plastisin dan pamerkan ciri khasnya seperti tanduk atau cangkerang.",
    kbat: "Burung unta mempunyai sayap dan bulu pelepah, tetapi mengapa ia tidak boleh terbang di udara seperti burung enggang?",
    aiTutorSummary: "Hai! Seronok belajar tentang haiwan. Tahu tak, setiap haiwan ada anggota badan khas untuk hidup. Contohnya, gajah ada belalai yang boleh digunakan seperti tangan!",
    svg: "svg_animals"
  },
  {
    year: 1,
    theme: "Sains Hayat",
    unit: "6",
    topic: "Tumbuhan",
    subtopic: "Bahagian Tumbuhan",
    standardKandungan: "6.1 Bahagian Tumbuhan",
    standardPembelajaran: "6.1.1 Mengenal pasti bahagian tumbuhan",
    objective: "Murid dapat melabelkan daun, bunga, batang, dan akar bagi sepohon pokok dengan betul.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Daun", "Bunga", "Batang", "Akar", "Urat Daun", "Akar Tunjang", "Akar Serabut"],
    notaBM: "Tumbuhan mempunyai bahagian utama iaitu Bunga, Daun, Batang dan Akar. Tumbuhan berbeza mempunyai jenis bahagian yang berbeza. Untuk daun, ada yang mempunyai 'urat daun jejala' (seperti daun pokok bunga raya yang bercabang-cabang) dan 'urat daun selari' (seperti daun pokok pandan yang lurus). Terdapat juga tumbuhan yang berbunga (pokok orkid) dan tidak berbunga (paku pakis). Bagi bahagian batang, ada tumbuhan 'berbatang kayu' (keras seperti pokok mangga) dan 'berbatang tidak berkayu' (lembut seperti pokok pisang). Bagi akar pula, ada tumbuhan berakar tunjang (satu akar utama yang besar) dan berakar serabut (akar halus yang banyak).",
    noteEN: "Plants have main parts which are Flowers, Leaves, Stems, and Roots. Different plants have different types of parts. For leaves, some have 'netted veins' (like hibiscus leaves that branch out) and 'parallel veins' (like pandan leaves that are straight). There are also flowering plants (orchid) and non-flowering plants (ferns). For stems, some have 'woody stems' (hard like a mango tree) and 'non-woody stems' (soft like a banana tree). As for roots, there are taproots (one large main root) and fibrous roots (many fine roots).",
    ringkasan: "Kenali 4 bahagian utama tumbuhan: akar, batang, daun, dan bunga. Perhatikan perbezaan jenis daun, batang dan akar pada pelbagai pokok.",
    faktaPenting: [
      "Akar berfungsi untuk menyerap air dari dalam tanah.",
      "Daun adalah seperti 'dapur' tumbuhan tempat tumbuhan membuat makanannya sendiri.",
      "Pokok berakar serabut biasanya mempunyai daun urat selari (contoh: pokok padi, serai)."
    ],
    glosariBM: [
      { term: "Urat Daun Jejari/Jejala", definition: "Urat pada daun yang bercabang-cabang seperti jaring." },
      { term: "Akar Tunjang", definition: "Akar utama yang besar dan tumbuh lurus ke dalam tanah." },
      { term: "Batang Berkayu", definition: "Batang pokok yang keras dan berwarna coklat atau gelap." }
    ],
    glossaryEN: [
      { term: "Netted Veins", definition: "Veins on a leaf that branch out like a net." },
      { term: "Taproot", definition: "A large main root growing straight down into the soil." },
      { term: "Woody Stem", definition: "A hard, strong plant stem usually brown or dark in color." }
    ],
    flashcardBM: [
      { front: "Pokok kelapa mempunyai urat daun jenis apa?", back: "Urat daun selari." },
      { front: "Apakah nama akar yang halus dan berselirat banyak?", back: "Akar serabut." }
    ],
    flashcardEN: [
      { front: "What type of leaf veins does a coconut tree have?", back: "Parallel veins." },
      { front: "What is the name of the fine, tangled, many roots?", back: "Fibrous roots." }
    ],
    petaMinda: "Tumbuhan -> [Daun (Jejala / Selari)] [Batang (Berkayu / Tak berkayu)] [Akar (Tunjang / Serabut)] [Bunga (Berbunga / Tak Berbunga)]",
    tipsMengingat: "Daun Jejala biasa kawan baik dengan Akar Tunjang. Daun Selari biasa kawan baik dengan Akar Serabut.",
    kesalahanLazim: "Ramai yang ingat semua tumbuhan mempunyai bunga. Hakikatnya, cendawan dan paku pakis adalah tumbuhan yang tidak berbunga.",
    contohKehidupan: "Pokok rambutan besar dan kuat kerana mempunyai batang berkayu dan akar tunjang yang mencengkam tanah dengan kuat.",
    aplikasiDunia: "Pengetahuan tentang bahagian tumbuhan membolehkan manusia menggunakan kayu (batang berkayu) untuk membina rumah dan perabot.",
    aktivitiRumah: "Kutip 3 jenis daun yang gugur di halaman rumah, letak kertas di atasnya dan lorek guna pensel warna untuk melihat jenis urat daunnya.",
    stemCorner: "Rendam batang saderi (celery) atau bunga carnation putih ke dalam air bercampur pewarna makanan. Perhatikan bagaimana air diangkut ke daun/bunga.",
    kbat: "Sekiranya sebatang pokok ditebang, bahagian manakah pada pokok tersebut yang masih hidup di dalam tanah? Terangkan fungsinya.",
    aiTutorSummary: "Hai! Pokok sangat berguna pada kita. Mereka ada daun, bunga, batang, dan akar. Ada akar serabut, ada akar tunjang. Jom kaji pokok kat luar rumah!",
    svg: "svg_plants"
  },
  {
    year: 1,
    theme: "Sains Fizikal",
    unit: "7",
    topic: "Magnet",
    subtopic: "Bentuk Magnet dan Tarikan/Tolakan",
    standardKandungan: "7.1 Magnet",
    standardPembelajaran: "7.1.1 Mengenal pasti bentuk magnet",
    objective: "Murid dapat menyebut 4 bentuk magnet dan membezakan bahan yang menarik atau menolak magnet.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Magnet", "Kutub", "Tarikan", "Tolakan", "Bahan Magnetik"],
    notaBM: "Magnet wujud dalam pelbagai bentuk. Antaranya ialah magnet U, magnet ladam, magnet bar, magnet silinder, magnet butang dan magnet cincin. Magnet ada kuasa yang sangat ajaib! Ia boleh MENDARIK objek tertentu (bahan magnetik) seperti paku besi, klip kertas, dan kunci logam. Namun, magnet tidak boleh menarik objek (bahan bukan magnetik) seperti pemadam getah, pensel kayu atau gelas kaca. Magnet mempunyai dua kutub, iaitu Kutub Utara (U) dan Kutub Selatan (S). Jika kita dekatkan dua kutub yang SAMA (U dengan U, atau S dengan S), magnet akan MENOLAK antara satu sama lain. Jika kita dekatkan dua kutub yang BERBEZA (U dengan S), ia akan MENARIK rapat.",
    noteEN: "Magnets come in various shapes. These include U-shaped magnets, horseshoe magnets, bar magnets, cylinder magnets, button magnets, and ring magnets. Magnets have a magical power! They can ATTRACT certain objects (magnetic materials) like iron nails, paper clips, and metal keys. However, magnets cannot attract objects (non-magnetic materials) like rubber erasers, wooden pencils, or glass cups. Magnets have two poles, the North Pole (N) and the South Pole (S). If we bring two of the SAME poles together (N with N, or S with S), the magnets will REPEL each other. If we bring two DIFFERENT poles together (N with S), they will ATTRACT.",
    ringkasan: "Magnet datang dalam pelbagai bentuk. Kutub berlainan menarik, kutub yang sama menolak. Hanya menarik benda logam besi.",
    faktaPenting: [
      "Tidak semua logam ditarik oleh magnet (contoh emas, perak, dan duit syiling tembaga tidak ditarik magnet).",
      "Kekuatan tarikan magnet adalah paling kuat pada bahagian hujungnya (kutub).",
      "Kutub berlainan akan menarik (U+S), manakala kutub sama menolak (U+U atau S+S)."
    ],
    glosariBM: [
      { term: "Menarik", definition: "Menarik objek mendekati magnet (melekat)." },
      { term: "Menolak", definition: "Menolak objek menjauhi magnet." },
      { term: "Kutub", definition: "Hujung magnet yang mempunyai daya magnetik paling kuat." }
    ],
    glossaryEN: [
      { term: "Attract", definition: "To pull an object towards the magnet (stick)." },
      { term: "Repel", definition: "To push an object away from the magnet." },
      { term: "Pole", definition: "The end of a magnet with the strongest magnetic force." }
    ],
    flashcardBM: [
      { front: "Apa akan terjadi jika Kutub Utara didekatkan dengan Kutub Utara magnet lain?", back: "Magnet akan menolak antara satu sama lain." },
      { front: "Berikan dua contoh bentuk magnet.", back: "Magnet bar dan magnet U." }
    ],
    flashcardEN: [
      { front: "What happens if a North Pole is brought near another North Pole?", back: "The magnets will repel each other." },
      { front: "Give two examples of magnet shapes.", back: "Bar magnet and U-shaped magnet." }
    ],
    petaMinda: "Magnet -> [Bentuk: Bar, Silinder, Ladam, U, Cincin, Butang] [Tindakan Kutub: Sama=Menolak, Berbeza=Menarik] [Bahan: Magnetik(Paku), Bukan(Plastik, Kayu)]",
    tipsMengingat: "Kutub yang SAMA tidak suka kawan (TOLAK). Kutub yang BEZA suka kawan (TARIK).",
    kesalahanLazim: "Murid sering menyangka semua bahan yang keras dan berkilat (semua jenis logam/duit syiling) ditarik oleh magnet.",
    contohKehidupan: "Pintu peti sejuk boleh tertutup dengan rapat dan kemas kerana terdapat pelekat jalur magnet pada pintunya.",
    aplikasiDunia: "Kereta api Maglev (Magnetic Levitation) bergerak dengan sangat laju tanpa menyentuh landasan, menggunakan kuasa tolakan magnet gergasi!",
    aktivitiRumah: "Ambil sekeping magnet peti ais. Sentuhkan pada pelbagai barang dalam bilik tidur anda dan rekodkan objek yang 'melekat' padanya.",
    stemCorner: "Letakkan magnet di bawah sehelai kertas tebal, taburkan serbuk besi halus di atas kertas, ketuk perlahan dan perhatikan corak medan magnet yang terbentuk.",
    kbat: "Bagaimanakah kamu boleh mengeluarkan klip kertas keluli yang terjatuh ke dalam sebuah gelas berisi air tanpa membasahkan jari kamu?",
    aiTutorSummary: "Hai! Magnet mempunyai 'kuasa ajaib' yang tidak dapat dilihat oleh mata. Kuasa ini menarik besi keluli. Cubalah uji barang dalam kotak pensel kamu, mana satu yang magnetik?",
    svg: "svg_magnet"
  },
  {
    year: 1,
    theme: "Sains Bahan",
    unit: "8",
    topic: "Penyerapan",
    subtopic: "Bahan Menyerap Air dan Tidak Menyerap Air",
    standardKandungan: "8.1 Keupayaan bahan menyerap air",
    standardPembelajaran: "8.1.1 Mengenal pasti bahan yang menyerap air",
    objective: "Murid dapat membezakan objek yang boleh menyerap air dan objek yang tidak boleh menyerap air.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Menyerap Air", "Kalis Air", "Kain", "Kertas", "Plastik", "Kaca"],
    notaBM: "Dalam kehidupan seharian, bahan dibahagikan kepada dua jenis: 1) Bahan yang Boleh Menyerap Air dan 2) Bahan yang Tidak Boleh Menyerap Air. Bahan yang boleh menyerap air (seperti span, kain tuala, tisu, mop dan kertas) akan menarik air ke dalam rongganya menjadikan bahan tersebut basah. Bahan yang tidak menyerap air atau dipanggil kalis air (seperti baju hujan plastik, payung, kaca, getah, dan besi) menghalang air dari masuk melaluinya. Kita memerlukan kedua-dua jenis bahan ini. Tuala diperlukan selepas mandi untuk menyerap dan mengeringkan badan. Payung pula mesti diperbuat dari bahan kalis air untuk menghalang kita dari kebasahan terkena hujan.",
    noteEN: "In daily life, materials are divided into two types: 1) Water Absorbent Materials and 2) Non-Water Absorbent Materials. Absorbent materials (like sponges, towels, tissues, mops, and paper) pull water into their pores making them wet. Materials that do not absorb water, also called waterproof (like plastic raincoats, umbrellas, glass, rubber, and iron) prevent water from passing through. We need both types of materials. A towel is needed after bathing to absorb water and dry the body. An umbrella must be made of waterproof material to stop us from getting wet in the rain.",
    ringkasan: "Bahan yang menyerap air digunakan untuk mengeringkan (tuala, mop), bahan kalis air digunakan untuk perlindungan dari kebasahan (payung, baju hujan).",
    faktaPenting: [
      "Bahan berbeza menyerap isipadu air yang berbeza; span menyerap lebih banyak air daripada kertas nipis.",
      "Plastik adalah contoh terbaik bahan kalis air (tidak menyerap air).",
      "Kain kapas menyerap air manakala kain nilon buatan tidak menyerap air dengan baik."
    ],
    glosariBM: [
      { term: "Menyerap Air", definition: "Keupayaan sesuatu bahan untuk menarik dan menyimpan cecair di dalamnya." },
      { term: "Kalis Air", definition: "Sifat bahan yang tidak ditembusi atau tidak menyerap air." }
    ],
    glossaryEN: [
      { term: "Absorb Water", definition: "The ability of a material to pull and hold liquid inside." },
      { term: "Waterproof", definition: "The property of a material that water cannot pass through or be absorbed." }
    ],
    flashcardBM: [
      { front: "Sebutkan dua objek yang boleh menyerap air.", back: "Tisu dan span." },
      { front: "Mengapakah botol air diperbuat daripada plastik atau kaca?", back: "Kerana plastik dan kaca tidak menyerap air, supaya air tidak bocor." }
    ],
    flashcardEN: [
      { front: "Name two objects that can absorb water.", back: "Tissue and sponge." },
      { front: "Why are water bottles made of plastic or glass?", back: "Because plastic and glass are non-absorbent, so water won't leak." }
    ],
    petaMinda: "Penyerapan -> [Menyerap Air (Tisu, Kain Tuala, Span, Kertas Surat Khabar)] [Tidak Menyerap / Kalis Air (Payung, Pemadam Getah, Pembaris Plastik, Kaca)]",
    tipsMengingat: "Kain dan kertas suka minum air (Serap). Getah, plastik dan besi benci air (Kalis).",
    kesalahanLazim: "Murid keliru menyangka 'tidak telus cahaya' bermaksud tidak menyerap air. Serapan air bergantung pada rongga mikro (liang-liang kecil pada objek).",
    contohKehidupan: "Menggunakan mop (bahan menyerap air) untuk mengeringkan lantai yang tertumpah susu.",
    aplikasiDunia: "Pakar kimia mencipta baju sukan berteknologi tinggi (Dri-Fit) yang menyerap peluh manusia lalu mengering dengan sangat pantas supaya atlet selesa.",
    aktivitiRumah: "Titiskan sedikit air ke atas sekeping plastik dan sekeping kain buruk. Perhatikan titisan air yang manakah akan 'hilang' meresap.",
    stemCorner: "Cuba buat 'perahu kalis air' menggunakan pelbagai bahan berbeza (kertas buku, kerajang aluminium, plastik balut) dan apungkan di atas besen air.",
    kbat: "Jika khemah perkhemahan diperbuat daripada kain tuala kapas, apakah yang akan terjadi jika hujan lebat turun?",
    aiTutorSummary: "Hai! Topik penyerapan menerangkan kenapa kita guna tuala nak lap peluh, dan guna payung ketika hujan. Cuba uji sapu tangan dan pembaris plastik. Mana yang menyerap air?",
    svg: "svg_water_cycle"
  },
  {
    year: 1,
    theme: "Bumi dan Angkasa",
    unit: "9",
    topic: "Bumi",
    subtopic: "Bentuk Muka Bumi dan Jenis Tanah",
    standardKandungan: "9.1 Bentuk Muka Bumi, 9.2 Tanah",
    standardPembelajaran: "9.1.1 Menyatakan bentuk muka bumi. 9.2.1 Mengenal pasti jenis tanah.",
    objective: "Murid dapat mengenalpasti bentuk muka bumi dan menghubungkaitkan jenis tanah yang sesuai dengan kegunaannya.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Bumi", "Gunung", "Lembah", "Pantai", "Tanah Liat", "Tanah Kebun", "Pasir"],
    notaBM: "Permukaan Bumi kita tidak rata dan mempunyai pelbagai Bentuk Muka Bumi seperti: Gunung (paling tinggi), Bukit (kurang tinggi), Lembah (kawasan rendah antara bukit/gunung), Sungai, Kolam, Tasik dan Pantai (kawasan darat tepi laut). Selain itu, permukaan bumi dilitupi oleh tiga jenis tanah utama. Pertama, Tanah Kebun: berwarna gelap, mengandungi pasir, kelodak, tanah liat dan haiwan reput (humus), sangat sesuai untuk cucuk tanam. Kedua, Tanah Liat: sangat halus, padat, basah dan lekit, sesuai menanam pokok padi. Ketiga, Pasir: kasar, kering, dan cepat mengalirkan air ke bawah, biasa dijumpai di kawasan pantai atau gurun, sesuai untuk pokok kaktus.",
    noteEN: "The surface of our Earth is not flat and has various Landforms such as: Mountains (highest), Hills (less high), Valleys (low area between hills/mountains), Rivers, Ponds, Lakes and Beaches (land by the sea). Moreover, the earth's surface is covered by three main soil types. First, Garden Soil: dark-colored, contains sand, silt, clay, and decayed animals (humus), highly suitable for planting. Second, Clay Soil: very fine, dense, wet, and sticky, suitable for planting paddy (rice plants). Third, Sand: coarse, dry, and drains water quickly, commonly found at the beach or desert, suitable for cactus plants.",
    ringkasan: "Bumi terdiri dari pelbagai bentuk (gunung, bukit, lembah, pantai). Terdapat tiga jenis tanah: Tanah Liat (lekit), Tanah Kebun (baja humus/gelap), Pasir (kasar, air cepat turun).",
    faktaPenting: [
      "Tanah kebun sangat subur kerana mengandungi ranting kayu reput dan haiwan reput (humus).",
      "Air mengalir sangat lambat menerusi tanah liat berbanding pasir.",
      "Kawasan lembah seringkali menjadi lokasi sungai dan kampung kerana permukaannya yang mendatar di kelilingi bukit."
    ],
    glosariBM: [
      { term: "Lembah", definition: "Tanah rendah di antara bukit atau gunung." },
      { term: "Humus", definition: "Bahan organik di dalam tanah dari daun dan sisa haiwan yang telah reput." },
      { term: "Tanah Liat", definition: "Tanah melekit dan halus yang menakung air dengan kuat." }
    ],
    glossaryEN: [
      { term: "Valley", definition: "A low area of land between hills or mountains." },
      { term: "Humus", definition: "Organic matter in soil from decayed leaves and animal remains." },
      { term: "Clay Soil", definition: "Sticky, fine soil that holds water strongly." }
    ],
    flashcardBM: [
      { front: "Bentuk muka bumi apakah yang tertinggi?", back: "Gunung." },
      { front: "Apakah tanah yang paling sesuai untuk menanam pokok padi?", back: "Tanah liat, kerana ia boleh menakung air yang banyak." }
    ],
    flashcardEN: [
      { front: "What is the highest landform?", back: "Mountain." },
      { front: "Which soil is most suitable for planting paddy?", back: "Clay soil, because it can hold a lot of water." }
    ],
    petaMinda: "Bumi -> [Bentuk Muka Bumi (Gunung, Bukit, Lembah, Pantai, Tasik, Laut)] [Jenis Tanah (Tanah Kebun: Pokok Buah, Gelap/Subur) (Tanah Liat: Pokok Padi, Lekit) (Pasir: Kaktus, Kasar/Kering)]",
    tipsMengingat: "Tanah kebun (Sayur, buah). Tanah liat (Padi, Tembikar). Pasir (Pantai, Kaktus).",
    kesalahanLazim: "Ramai tidak tahu pasir pantai asalnya terhasil daripada bongkah batu laut dan cangkerang hidupan laut yang telah hancur dipukul ombak selama berjuta-juta tahun.",
    contohKehidupan: "Kita membina istana pasir menggunakan 'pasir pantai' kerana ia mudah dibentuk ketika lembap, namun mudah runtuh apabila kering.",
    aplikasiDunia: "Tukang seramik menggunakan tanah liat bakar (kaolin) untuk membuat mangkuk, pinggan, pasu dan barangan tembikar yang bernilai tinggi.",
    aktivitiRumah: "Lihat tanah di kawasan halaman atau pasu bunga rumah kamu. Pegang dan rasakan sama ada ia tanah lekit (liat) atau tanah kebun yang peroi.",
    stemCorner: "Letakkan 3 jenis tanah dalam botol jernih berasingan, tuang jumlah air yang sama. Lihat tanah manakah air menitik menembusinya paling pantas (ujian penyerapan air).",
    kbat: "Pilih kawasan bentuk muka bumi dan jenis tanah yang manakah paling selamat dan subur untuk membina kawasan perkampungan sawah padi? Mengapa?",
    aiTutorSummary: "Hai! Kita tinggal di planet Bumi yang cantik. Ada gunung tinggi, ada pantai berpasir. Ada pelbagai jenis tanah untuk pokok berbeza. Boleh namakan satu jenis tanah?",
    svg: "svg_earth"
  },
  {
    year: 1,
    theme: "Teknologi dan Kehidupan Lestari",
    unit: "10",
    topic: "Asas Bina",
    subtopic: "Bentuk Asas dan Bongkah",
    standardKandungan: "10.1 Binaan Asas",
    standardPembelajaran: "10.1.1 Mengenal pasti bentuk asas",
    objective: "Murid dapat membezakan antara bentuk asas (2D) dengan bongkah asas (3D).",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Segi Tiga", "Segi Empat Sama", "Segi Empat Tepat", "Bulatan", "Kubus", "Kuboid", "Piramid", "Sfera", "Silinder", "Kon", "Prisma"],
    notaBM: "Segala objek di sekeliling kita bermula dari bentuk asas (bentuk yang rata/2D) iaitu Bulatan, Segi Empat Sama, Segi Empat Tepat dan Segi Tiga. Apabila bentuk ini dicantumkan atau mempunyai ketebalan, ia dinamakan BONGKAH (objek 3D). Contoh bongkah ialah: 1) Sfera (seperti bola/guli bulat), 2) Silinder (seperti tin minuman, paip air), 3) Kon (seperti kon aiskrim, topi hari jadi), 4) Kubus (bentuk kotak dadu bersegi sama), 5) Kuboid (seperti kotak kasut, batu bata, pemadam), 6) Piramid (tapak segi empat dan bucu tajam ke atas seperti piramid Mesir), 7) Prisma (seperti bumbung rumah atau khemah segi tiga). Gabungan bongkah-bongkah ini membolehkan manusia mencipta bangunan, kenderaan, dan pelbagai peralatan yang stabil dan kuat.",
    noteEN: "Everything around us originates from basic shapes (flat/2D shapes), which are the Circle, Square, Rectangle, and Triangle. When these shapes are combined or have thickness, they are called BLOCKS/SOLIDS (3D objects). Examples of blocks are: 1) Sphere (like a ball/marble), 2) Cylinder (like a drink can, water pipe), 3) Cone (like an ice cream cone, party hat), 4) Cube (like a dice, equal square sides), 5) Cuboid (like a shoe box, brick, eraser), 6) Pyramid (square base and a sharp top vertex like the Pyramids of Egypt), 7) Prism (like a house roof or triangular tent). Combining these blocks allows humans to create strong and stable buildings, vehicles, and equipment.",
    ringkasan: "Bentuk asas ialah bentuk rata (2D). Bongkah ialah objek sebenar (3D) seperti sfera, silinder, kon, piramid, prisma, kubus, dan kuboid.",
    faktaPenting: [
      "Bentuk asas bulatan tidak mempunyai bucu.",
      "Kubus terbina daripada 6 keping bentuk segi empat sama.",
      "Kestabilan sesuatu bangunan bergantung kepada keluasan tapak bongkah asas di bahagian bawah binaan."
    ],
    glosariBM: [
      { term: "Bentuk Asas", definition: "Bentuk rata 2 dimensi seperti segi tiga dan bulatan." },
      { term: "Bongkah", definition: "Bentuk ruang 3 dimensi yang mempunyai panjang, lebar dan kedalaman." },
      { term: "Bucu", definition: "Penjuru tajam di mana bucu dan garis lurus bertembung." }
    ],
    glossaryEN: [
      { term: "Basic Shape", definition: "Flat 2-dimensional shapes like triangles and circles." },
      { term: "Block / Solid", definition: "A 3-dimensional space form having length, width, and depth." },
      { term: "Vertex / Corner", definition: "The sharp point where lines meet." }
    ],
    flashcardBM: [
      { front: "Bola sepak adalah bongkah berbentuk apa?", back: "Sfera." },
      { front: "Saya mempunyai 6 muka berukuran sama panjang, lebar dan tinggi seperti dadu. Saya ialah..", back: "Kubus." }
    ],
    flashcardEN: [
      { front: "What block shape is a football?", back: "Sphere." },
      { front: "I have 6 faces of equal length, width and height like a dice. I am a..", back: "Cube." }
    ],
    petaMinda: "Asas Bina -> [Bentuk 2D (Bulatan, Segi Tiga, Segi Empat Sama, Segi Empat Tepat)] -> [Bongkah 3D (Sfera, Silinder, Kon, Kubus, Kuboid, Prisma, Piramid)]",
    tipsMengingat: "Kubus (semua sisi SAMA panjang = dADu). Kuboid (panjang macam kOtak kasut). Kon (macam aiskrimKON).",
    kesalahanLazim: "Keliru membezakan Kubus (kotak sama sisi) dan Kuboid (kotak memanjang segi empat tepat).",
    contohKehidupan: "Gabungan bongkah silinder (roda) dan kuboid (badan treler) membentuk lori yang kuat mengangkut barang.",
    aplikasiDunia: "Jurutera arkitek sentiasa menggunakan gabungan asas bongkah prisma, kuboid dan silinder dalam mendesain mercu tanda bangunan pencakar langit.",
    aktivitiRumah: "Cari bahan buangan (kotak kasut, bekas tisu, tin minuman, cawan kertas) dan cantumkan menggunakan pita pelekat untuk membina robot mainan anda sendiri.",
    stemCorner: "Kumpul pencungkil gigi dan bebola tanah liat (atau marshmallow). Cuba sambungkan hingga membentuk rangka sebuah piramid.",
    kbat: "Jika kamu ingin membina pelindung penahan ombak yang kuat di tepi pantai, bongkah bentuk manakah yang paling stabil jika dilanda ombak yang kuat? Mengapa?",
    aiTutorSummary: "Hai! Semua objek di dunia terbina dari bentuk asas dan bongkah. Contohnya bumbung rumah bentuk prisma, peti ais bentuk kuboid. Cuba senaraikan bongkah yang ada di dalam bilik tidurmu!",
    svg: "svg_y3_science_room"
  }
];

fs.writeFileSync('public/learning_notes/year1/science_notes_year1.json', JSON.stringify(topics, null, 2));
