const fs = require('fs');

const data = [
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
    notaBM: `### Kemahiran Proses Sains

Kemahiran saintifik membantu kita memahami dunia seperti seorang **saintis**. Terdapat dua **Kemahiran Proses Sains (KPS)** yang sangat penting di Tahun 1:

#### 1. Memerhati
Memerhati ialah cara kita mengumpul maklumat menggunakan **lima organ deria** kita:
* **Mata** (penglihatan) - melihat warna, saiz, bentuk
* **Telinga** (pendengaran) - mendengar bunyi kuat, perlahan
* **Hidung** (bau) - menghidu bau wangi, busuk
* **Lidah** (rasa) - merasa manis, masin, masam, pahit
* **Kulit** (sentuhan) - menyentuh permukaan kasar, halus, panas, sejuk

#### 2. Berkomunikasi
Berkomunikasi pula ialah cara kita berkongsi maklumat tersebut kepada kawan-kawan atau guru. Kita boleh berkomunikasi melalui:
* **Lisan** (bercakap atau bercerita)
* **Lakaran** (melukis gambar rajah)
* **Tulisan** (menulis nota atau jadual)

> 💡 **Mari Mencuba!**
> Pegang sebiji epal. Apakah yang kamu dapat perhatikan?
> * Warnanya **merah** (Mata)
> * Baunya **harum** (Hidung)
> * Rasanya **manis** (Lidah)
> * Permukaannya **licin** (Kulit)
`,
    noteEN: `### Science Process Skills

Scientific skills help us understand the world just like a **scientist**. There are two very important **Science Process Skills (SPS)** in Year 1:

#### 1. Observing
Observing is how we gather information using our **five sensory organs**:
* **Eyes** (sight) - seeing colors, sizes, shapes
* **Ears** (hearing) - hearing loud or soft sounds
* **Nose** (smell) - smelling fragrant or foul odors
* **Tongue** (taste) - tasting sweet, salty, sour, bitter
* **Skin** (touch) - touching rough, smooth, hot, cold surfaces

#### 2. Communicating
Communicating is how we share that information with friends or teachers. We can communicate through:
* **Speaking** (talking or telling a story)
* **Sketching** (drawing diagrams)
* **Writing** (writing notes or tables)

> 💡 **Let's Try It!**
> Hold an apple. What can you observe?
> * The color is **red** (Eyes)
> * The smell is **fragrant** (Nose)
> * The taste is **sweet** (Tongue)
> * The surface is **smooth** (Skin)
`,
    ringkasan: "Kita menggunakan organ deria untuk memerhati (mengumpul maklumat), dan menggunakan lisan, tulisan atau lakaran untuk berkomunikasi.",
    faktaPenting: [
      "Manusia mempunyai 5 organ deria: mata, telinga, hidung, lidah, dan kulit.",
      "Pemerhatian saintifik tidak semestinya menggunakan mata sahaja.",
      "Lakaran saintifik mestilah dilukis dengan jelas dan berlabel."
    ],
    tipsMengingat: "Ingat 5 organ deria dengan akronim: M-T-H-L-K (Mata, Telinga, Hidung, Lidah, Kulit).",
    kesalahanLazim: "Keliru antara merasa (menggunakan lidah) dan menyentuh (menggunakan kulit).",
    contohKehidupan: "Menggunakan mata sebelum melintas jalan. Menghidu bau makanan untuk pastikan ia belum basi.",
    aplikasiDunia: "Saintis menggunakan teleskop (mata) untuk melihat bintang dan mikroskop untuk melihat kuman.",
    aktivitiRumah: "Tutup mata kamu dan cuba teka barang yang diberikan oleh ibu bapa menggunakan deria bau dan sentuhan.",
    stemCorner: "Bina telefon cawan kertas untuk memahami bagaimana bunyi bergerak (berkomunikasi) dari jauh.",
    kbat: "Bagaimanakah seorang yang buta membuat pemerhatian? Terangkan.",
    svg: "svg_human_senses",
    petaMinda: {
      title: "KEMAHIRAN SAINTIFIK",
      children: [
        {
          title: "Memerhati (Kumpul Maklumat)",
          children: [
            { title: "Mata (Penglihatan)" },
            { title: "Telinga (Pendengaran)" },
            { title: "Hidung (Bau)" },
            { title: "Lidah (Rasa)" },
            { title: "Kulit (Sentuhan)" }
          ]
        },
        {
          title: "Berkomunikasi (Kongsi Maklumat)",
          children: [
            { title: "Lisan (Bercakap)" },
            { title: "Lakaran (Melukis)" },
            { title: "Tulisan (Menulis nota)" }
          ]
        }
      ]
    },
    glosariBM: [
      { term: "Memerhati", definition: "Menggunakan deria untuk mengumpul maklumat." },
      { term: "Berkomunikasi", definition: "Menyampaikan maklumat kepada orang lain dalam pelbagai bentuk." },
      { term: "Organ Deria", definition: "Bahagian tubuh yang digunakan untuk merasa keadaan sekeliling." }
    ],
    glossaryEN: [
      { term: "Observe", definition: "Using senses to gather information." },
      { term: "Communicate", definition: "Sharing information with others in various forms." },
      { term: "Sensory Organ", definition: "Body parts used to sense the surroundings." }
    ],
    flashcardBM: [
      { front: "Apakah itu pemerhatian?", back: "Cara kita mengumpul maklumat menggunakan organ deria." },
      { front: "Berapakah bilangan organ deria manusia?", back: "Ada lima (Mata, telinga, hidung, lidah, kulit)." },
      { front: "Senaraikan cara berkomunikasi.", back: "Lisan, tulisan, dan lakaran." }
    ],
    flashcardEN: [
      { front: "What is an observation?", back: "The way we gather information using our sensory organs." },
      { front: "How many sensory organs do humans have?", back: "Five (Eyes, ears, nose, tongue, skin)." },
      { front: "List the ways to communicate.", back: "Speaking, writing, and sketching." }
    ]
  },
  {
    year: 1,
    theme: "Sains Hayat",
    unit: "2",
    topic: "Peraturan Bilik Sains",
    subtopic: "Patuh Peraturan Bilik Sains",
    standardKandungan: "2.1 Peraturan Bilik Sains",
    standardPembelajaran: "2.1.1 Mematuhi peraturan bilik sains",
    objective: "Murid dapat menyatakan sekurang-kurangnya 3 peraturan bilik sains yang mesti dipatuhi.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Peraturan", "Bilik Sains", "Keselamatan", "Kemalangan", "Guru"],
    notaBM: `### Mengapa Peraturan Bilik Sains Penting?

**Bilik Sains** ialah tempat khas untuk kita belajar dan menjalankan pelbagai eksperimen. Di dalam bilik sains, terdapat banyak peralatan tajam, bahan kaca, dan bahan uji yang mungkin berbahaya jika tidak dikendalikan dengan betul.

Oleh itu, kita **WAJIB mematuhi Peraturan Bilik Sains** untuk memastikan keselamatan diri sendiri dan kawan-kawan, serta mengelakkan kemalangan.

#### Peraturan Utama Bilik Sains

| Bil. | Perkara yang MESTI dilakukan (DOs) |
|---|---|
| 1 | **Beratur** di luar sebelum masuk ke dalam bilik sains. |
| 2 | Minta **kebenaran guru** sebelum masuk dan sebelum memulakan eksperimen. |
| 3 | Sentiasa pastikan bilik sains **bersih dan kemas**. |
| 4 | Laporkan kepada guru dengan segera jika berlaku sebarang **kemalangan** atau kecederaan. |

| Bil. | Perkara yang DILARANG dilakukan (DON'Ts) |
|---|---|
| 1 | **Jangan berlari** atau bermain-main di dalam bilik sains. |
| 2 | **Jangan makan** atau minum di dalam bilik sains. |
| 3 | **Jangan merasa** atau menghidu bahan sains tanpa kebenaran guru. |
| 4 | **Jangan bawa keluar** peralatan sains dari bilik sains. |

> ⚠️ **Ingat!**
> Jika ada alat kaca yang pecah, jangan kutip sendiri. Beritahu guru dengan segera!
`,
    noteEN: `### Why are Science Room Rules Important?

The **Science Room** is a special place where we learn and conduct experiments. Inside the science room, there is sharp equipment, glassware, and testing materials that can be dangerous if not handled properly.

Therefore, we **MUST follow the Science Room Rules** to ensure our safety and the safety of our friends, as well as to prevent accidents.

#### Key Science Room Rules

| No. | What you MUST do (DOs) |
|---|---|
| 1 | **Line up** outside before entering the science room. |
| 2 | Ask for the **teacher's permission** before entering and starting experiments. |
| 3 | Always keep the science room **clean and tidy**. |
| 4 | Report any **accidents** or injuries to the teacher immediately. |

| No. | What is PROHIBITED (DON'Ts) |
|---|---|
| 1 | **Do not run** or play inside the science room. |
| 2 | **Do not eat** or drink inside the science room. |
| 3 | **Do not taste** or smell science materials without permission. |
| 4 | **Do not take out** science equipment from the science room. |

> ⚠️ **Remember!**
> If any glassware breaks, do not pick it up yourself. Tell the teacher immediately!
`,
    ringkasan: "Patuhilah peraturan bilik sains untuk mengelakkan kemalangan. Patuhi arahan guru, jaga kebersihan, jangan bermain dan jangan makan di dalam bilik sains.",
    faktaPenting: [
      "Bilik sains adalah tempat berbahaya jika peraturan tidak dipatuhi.",
      "Kebenaran guru adalah syarat wajib sebelum memulakan apa-apa aktiviti.",
      "Makan dan minum dilarang kerana dikhuatiri terminum bahan kimia beracun."
    ],
    tipsMengingat: "Peraturan 3B: Beratur, Bertanya (kebenaran), Bersihkan.",
    kesalahanLazim: "Membawa masuk botol air dan minum di dalam bilik sains secara sembunyi-sembunyi.",
    contohKehidupan: "Sama seperti kita memakai tali pinggang keledar di dalam kereta, peraturan bilik sains ada untuk melindungi kita.",
    aplikasiDunia: "Jurutera dan saintis juga memakai pakaian keselamatan dan mematuhi SOP ketat di dalam makmal industri.",
    aktivitiRumah: "Bincangkan bersama ibu bapa apakah peraturan keselamatan yang ada di kawasan dapur.",
    stemCorner: "Reka sebuah papan tanda mini 'Dilarang Makan dan Minum' untuk digantung di hadapan pintu.",
    kbat: "Apakah yang akan terjadi jika semua murid berebut-rebut masuk ke dalam bilik sains tanpa arahan guru?",
    svg: "svg_safety",
    petaMinda: {
      title: "PERATURAN BILIK SAINS",
      children: [
        {
          title: "MESTI BUAT",
          children: [
            { title: "Beratur sebelum masuk" },
            { title: "Minta kebenaran guru" },
            { title: "Jaga kebersihan" },
            { title: "Lapor kemalangan" }
          ]
        },
        {
          title: "DILARANG BUAT",
          children: [
            { title: "Berlarian / Bermain" },
            { title: "Makan / Minum" },
            { title: "Bawa keluar alat sains" },
            { title: "Merasa bahan sains" }
          ]
        }
      ]
    },
    glosariBM: [
      { term: "Peraturan", definition: "Undang-undang kecil yang mesti dipatuhi." },
      { term: "Kemalangan", definition: "Sesuatu insiden buruk yang tidak dijangka." },
      { term: "Dilarang", definition: "Perbuatan yang tidak boleh dilakukan sama sekali." }
    ],
    glossaryEN: [
      { term: "Rules", definition: "Guidelines or laws that must be followed." },
      { term: "Accident", definition: "An unexpected bad incident." },
      { term: "Prohibited", definition: "An action that is strictly not allowed." }
    ],
    flashcardBM: [
      { front: "Apa perlu dibuat sebelum masuk ke bilik sains?", back: "Beratur dengan senyap di luar." },
      { front: "Bolehkah kita minum air di dalam bilik sains?", back: "Tidak boleh. Dilarang makan dan minum." },
      { front: "Jika termometer pecah, apakah tindakan kamu?", back: "Segera laporkan kepada guru." }
    ],
    flashcardEN: [
      { front: "What should you do before entering the science room?", back: "Line up quietly outside." },
      { front: "Can we drink water in the science room?", back: "No. Eating and drinking are prohibited." },
      { front: "If a thermometer breaks, what is your action?", back: "Report it to the teacher immediately." }
    ]
  },
  {
    year: 1,
    theme: "Sains Hayat",
    unit: "3",
    topic: "Benda Hidup dan Benda Bukan Hidup",
    subtopic: "Ciri-ciri Benda Hidup",
    standardKandungan: "3.1 Benda Hidup dan Benda Bukan Hidup",
    standardPembelajaran: "3.1.1 Membanding dan membeza, 3.1.2 Keperluan asas",
    objective: "Murid dapat mengenal pasti perbezaan antara benda hidup dan benda bukan hidup, serta menyatakan keperluan asas benda hidup.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Benda hidup", "Benda bukan hidup", "Membesar", "Bernafas", "Bergerak", "Membiak", "Air", "Makanan", "Udara"],
    notaBM: `### Apakah Itu Benda Hidup?

Di sekeliling kita terdapat pelbagai benda. Kita boleh membahagikan benda tersebut kepada dua kumpulan utama: **Benda Hidup** dan **Benda Bukan Hidup**.

#### Ciri-ciri Benda Hidup
Benda hidup mempunyai ciri-ciri istimewa yang membezakannya dengan benda bukan hidup. Benda hidup akan:
* **Bernafas** (menyedut dan menghembus udara)
* **Memerlukan air dan makanan** (untuk hidup dan tenaga)
* **Bergerak** (contoh: burung terbang, harimau berlari)
* **Membesar** (dari kecil menjadi besar, dari pendek menjadi tinggi)
* **Membiak** (mempunyai anak)

*Contoh Benda Hidup:* Manusia, pokok kucing, ikan, burung.

#### Benda Bukan Hidup
Benda bukan hidup **TIDAK** bernafas, **TIDAK** perlukan makanan, **TIDAK** membesar dan **TIDAK** membiak.
Ada benda bukan hidup yang boleh bergerak (contoh: kereta, kipas), tetapi ia bergerak menggunakan enjin atau bateri, bukan secara semula jadi.

*Contoh Benda Bukan Hidup:* Meja, kerusi, buku, kereta, robot.

#### Keperluan Asas Benda Hidup
Untuk terus hidup, semua benda hidup (manusia dan haiwan) sangat memerlukan 3 perkara asas:
1. **Makanan** (untuk tenaga)
2. **Air** (untuk menghilangkan dahaga)
3. **Udara** (untuk bernafas)
`,
    noteEN: `### What are Living Things?

There are many things around us. We can divide these things into two main groups: **Living Things** and **Non-Living Things**.

#### Characteristics of Living Things
Living things have special characteristics that differentiate them from non-living things. Living things will:
* **Breathe** (inhale and exhale air)
* **Need water and food** (for life and energy)
* **Move** (example: birds fly, tigers run)
* **Grow** (from small to big, from short to tall)
* **Reproduce** (have babies/offspring)

*Examples of Living Things:* Humans, trees, cats, fish, birds.

#### Non-Living Things
Non-living things **DO NOT** breathe, **DO NOT** need food, **DO NOT** grow, and **DO NOT** reproduce.
Some non-living things can move (example: cars, fans), but they move using engines or batteries, not naturally.

*Examples of Non-Living Things:* Tables, chairs, books, cars, robots.

#### Basic Needs of Living Things
To stay alive, all living things (humans and animals) desperately need 3 basic things:
1. **Food** (for energy)
2. **Water** (to quench thirst)
3. **Air** (to breathe)
`,
    ringkasan: "Benda hidup memerlukan air, makanan, dan udara. Benda hidup juga membesar, membiak, bergerak dan bernafas berbanding benda bukan hidup.",
    faktaPenting: [
      "Robot dan kereta boleh bergerak, tetapi ia adalah benda bukan hidup kerana tidak bernafas dan tidak membesar.",
      "Pokok tidak bergerak ke sana ke mari, tetapi ia bergerak balas terhadap cahaya matahari dan akar bergerak ke arah air.",
      "Udara, makanan dan air adalah keperluan asas yang wajib bagi meneruskan kehidupan."
    ],
    tipsMengingat: "Ingat 5 ciri benda hidup dengan jari: 1-Bernafas, 2-Makan/Minum, 3-Bergerak, 4-Membesar, 5-Membiak.",
    kesalahanLazim: "Murid sering mengatakan kereta api ialah benda hidup kerana ia boleh bergerak.",
    contohKehidupan: "Kucing kita membesar dari seekor anak kucing yang kecil menjadi kucing dewasa. Kereta mainan kita tidak akan membesar walaupun disimpan bertahun-tahun.",
    aplikasiDunia: "Ahli biologi mengkaji ciri-ciri hidupan untuk membezakan bakteria hidup dengan virus atau habuk bukan hidup.",
    aktivitiRumah: "Bawa buku nota kecil ke taman. Catatkan 5 benda hidup dan 5 benda bukan hidup yang kamu nampak.",
    stemCorner: "Tanam biji benih kacang hijau. Ukur tumbesarannya setiap hari untuk membuktikan ia adalah benda hidup.",
    kbat: "Mengapakah sebuah robot canggih yang pandai bercakap dan berjalan tidak dikira sebagai benda hidup?",
    svg: "svg_plants",
    petaMinda: {
      title: "BENDA DI SEKELILING",
      children: [
        {
          title: "BENDA HIDUP",
          children: [
            {
              title: "Ciri-ciri:",
              children: [
                { title: "Bernafas" },
                { title: "Bergerak" },
                { title: "Membesar" },
                { title: "Membiak" },
                { title: "Perlu air/makanan" }
              ]
            },
            { title: "Contoh: Manusia, Haiwan, Tumbuhan" }
          ]
        },
        {
          title: "BENDA BUKAN HIDUP",
          children: [
            { title: "Ciri-ciri: Tidak bernafas, Tidak membesar..." },
            { title: "Contoh: Kerusi, Batu, Robot" }
          ]
        }
      ]
    },
    glosariBM: [
      { term: "Membesar", definition: "Proses perubahan saiz dan ketinggian." },
      { term: "Membiak", definition: "Proses menghasilkan anak atau keturunan untuk menyambung zuriat." },
      { term: "Keperluan Asas", definition: "Perkara yang sangat diperlukan untuk terus hidup (makanan, air, udara)." }
    ],
    glossaryEN: [
      { term: "Grow", definition: "The process of changing in size and height." },
      { term: "Reproduce", definition: "The process of producing offspring." },
      { term: "Basic Needs", definition: "Things absolutely necessary to stay alive (food, water, air)." }
    ],
    flashcardBM: [
      { front: "Adakah awan benda hidup?", back: "Tidak, awan adalah benda bukan hidup (ia tidak bernafas)." },
      { front: "Sebutkan 3 keperluan asas manusia dan haiwan.", back: "Udara, air, dan makanan." },
      { front: "Mengapakah pokok dianggap benda hidup?", back: "Kerana pokok membesar, membiak dan memerlukan air serta makanan." }
    ],
    flashcardEN: [
      { front: "Are clouds living things?", back: "No, clouds are non-living things (they don't breathe)." },
      { front: "Name 3 basic needs of humans and animals.", back: "Air, water, and food." },
      { front: "Why is a tree considered a living thing?", back: "Because it grows, reproduces, and needs water and food." }
    ]
  },
  {
    year: 1,
    theme: "Sains Hayat",
    unit: "4",
    topic: "Manusia",
    subtopic: "Deria Manusia",
    standardKandungan: "4.1 Deria Manusia",
    standardPembelajaran: "4.1.1 Mengenal pasti bahagian tubuh, 4.1.2 Mengelaskan objek",
    objective: "Murid dapat menghubungkaitkan bahagian tubuh manusia dengan deria yang berkenaan.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Mata", "Telinga", "Hidung", "Lidah", "Kulit", "Penglihatan", "Pendengaran", "Bau", "Rasa", "Sentuhan"],
    notaBM: `### Deria Manusia: Kunci Memahami Dunia

Manusia dikurniakan **lima organ deria utama** yang memainkan peranan sangat penting. Tanpa deria, kita tidak dapat mengetahui apa yang berlaku di sekeliling kita.

#### 5 Organ Deria dan Fungsinya

| Organ Tubuh | Deria | Fungsi (Kegunaan) | Contoh Kegunaan |
|---|---|---|---|
| **Mata** | **Penglihatan** | Untuk melihat warna, bentuk, dan saiz objek. | Membaca buku, melihat pelangi. |
| **Telinga** | **Pendengaran** | Untuk mendengar pelbagai jenis bunyi. | Mendengar muzik, mendengar loceng sekolah. |
| **Hidung** | **Bau** | Untuk menghidu bau-bauan. | Menghidu bau wangi bunga, atau bau busuk sampah. |
| **Lidah** | **Rasa** | Untuk merasa makanan dan minuman. | Merasa manis gula, masin garam, atau masam lemon. |
| **Kulit** | **Sentuhan** | Untuk merasai tekstur dan suhu objek. | Merasa ais yang sejuk atau selimut yang lembut. |

#### Menjaga Organ Deria
Organ deria kita sangat bernilai. Kita mestilah menjaganya dengan baik:
* **Mata:** Jangan membaca dalam gelap. Jangan melihat cahaya matahari secara terus.
* **Telinga:** Jangan gunakan benda tajam untuk mencuci telinga. Elakkan bunyi muzik yang terlalu kuat.
* **Lidah & Kulit:** Jangan makan atau sentuh makanan/benda yang terlalu panas.
`,
    noteEN: `### Human Senses: The Key to Understanding the World

Humans are gifted with **five main sensory organs** that play very important roles. Without senses, we wouldn't know what is happening around us.

#### 5 Sensory Organs and Their Functions

| Body Organ | Sense | Function (Use) | Example of Use |
|---|---|---|---|
| **Eyes** | **Sight** | To see colors, shapes, and sizes of objects. | Reading books, seeing a rainbow. |
| **Ears** | **Hearing** | To hear different types of sounds. | Listening to music, hearing the school bell. |
| **Nose** | **Smell** | To smell different odors. | Smelling fragrant flowers, or smelly garbage. |
| **Tongue** | **Taste** | To taste food and drinks. | Tasting sweet sugar, salty salt, or sour lemon. |
| **Skin** | **Touch** | To feel the texture and temperature of objects. | Feeling cold ice or a soft blanket. |

#### Caring for Our Sensory Organs
Our sensory organs are precious. We must take good care of them:
* **Eyes:** Do not read in the dark. Do not look directly at the sun.
* **Ears:** Do not use sharp objects to clean your ears. Avoid excessively loud music.
* **Tongue & Skin:** Do not eat or touch food/things that are too hot.
`,
    ringkasan: "Kita mempunyai 5 organ deria: Mata (penglihatan), telinga (pendengaran), hidung (bau), lidah (rasa) dan kulit (sentuhan). Kita mesti menjaganya dengan baik.",
    faktaPenting: [
      "Kulit adalah organ deria yang paling besar pada tubuh badan manusia.",
      "Lidah kita mempunyai tunas rasa yang berbeza untuk mengesan manis, masin, masam, dan pahit.",
      "Jika satu deria kita terjejas (contohnya ketika selesema hidung tersumbat), deria rasa kita juga akan menjadi kurang peka."
    ],
    tipsMengingat: "Kaitkan organ dengan perbuatan: Mata -> Lihat, Telinga -> Dengar, Hidung -> Hidu, Lidah -> Rasa, Kulit -> Sentuh.",
    kesalahanLazim: "Menyebut 'Tangan' sebagai organ deria sentuhan. Organ yang betul ialah 'Kulit' (kerana kulit ada di seluruh badan, bukan hanya tangan).",
    contohKehidupan: "Apabila minum kopi yang panas, kulit (tangan) merasa panas cawan, hidung bau aroma kopi, lidah merasa pahit dan manis kopi, manakala mata melihat warna hitam kopi.",
    aplikasiDunia: "Pakar minyak wangi menggunakan deria bau yang sangat tajam untuk mencipta wangian baharu.",
    aktivitiRumah: "Bina satu 'Kotak Misteri' bersama ibu. Masukkan tangan ke dalam kotak dan teka objek di dalamnya dengan hanya menggunakan deria sentuhan.",
    stemCorner: "Penyelidik menggunakan cermin mata VR (Virtual Reality) untuk menipu deria penglihatan dan pendengaran kita supaya berasa seolah-olah berada di dunia maya.",
    kbat: "Bagaimanakah seorang yang mempunyai cacat penglihatan (buta) mengenali wang kertas?",
    svg: "svg_human_senses",
    petaMinda: {
      title: "DERIA MANUSIA",
      children: [
        { title: "MATA (Penglihatan) ── Melihat warna, saiz" },
        { title: "TELINGA (Pendengaran) ── Mendengar bunyi" },
        { title: "HIDUNG (Bau) ── Menghidu wangi, busuk" },
        { title: "LIDAH (Rasa) ── Merasa manis, masin, pahit" },
        { title: "KULIT (Sentuhan) ── Merasa panas, kasar" }
      ]
    },
    glosariBM: [
      { term: "Penglihatan", definition: "Keupayaan untuk melihat menggunakan mata." },
      { term: "Pendengaran", definition: "Keupayaan untuk menangkap bunyi menggunakan telinga." },
      { term: "Tekstur", definition: "Keadaan permukaan sesuatu benda (kasar, halus, licin)." }
    ],
    glossaryEN: [
      { term: "Sight", definition: "The ability to see using eyes." },
      { term: "Hearing", definition: "The ability to detect sound using ears." },
      { term: "Texture", definition: "The surface feel of an object (rough, smooth)." }
    ],
    flashcardBM: [
      { front: "Apakah organ deria untuk mengesan bau busuk?", back: "Hidung." },
      { front: "Organ apakah yang digunakan untuk merasa permukaan kertas pasir?", back: "Kulit." },
      { front: "Senaraikan 4 jenis rasa yang dikesan oleh lidah.", back: "Manis, masin, masam, dan pahit." }
    ],
    flashcardEN: [
      { front: "What is the sensory organ to detect foul smell?", back: "Nose." },
      { front: "What organ is used to feel the surface of sandpaper?", back: "Skin." },
      { front: "List 4 types of tastes detected by the tongue.", back: "Sweet, salty, sour, and bitter." }
    ]
  },
  {
    year: 1,
    theme: "Sains Hayat",
    unit: "5",
    topic: "Haiwan",
    subtopic: "Bahagian Tubuh Haiwan",
    standardKandungan: "5.1 Bahagian Tubuh Haiwan",
    standardPembelajaran: "5.1.1 Mengenal pasti bahagian tubuh, 5.1.2 Kepentingan bahagian tubuh",
    objective: "Murid dapat mengenal pasti pelbagai bahagian tubuh haiwan yang berlainan dan menyatakan kepentingannya.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Paruh", "Sisik", "Sirip", "Bulu pelepah", "Tanduk", "Sayap", "Cangkerang", "Ekor"],
    notaBM: `### Mengenali Bahagian Tubuh Haiwan

Tuhan mencipta haiwan dengan pelbagai bentuk tubuh badan yang unik. Setiap bahagian tubuh ini mempunyai **kegunaan dan fungsi yang sangat penting** untuk memastikan haiwan tersebut dapat terus hidup.

#### Bahagian Tubuh Utama Haiwan
* **Sayap & Bulu Pelepah:** Terdapat pada burung, rama-rama, dan kelawar. Digunakan untuk **terbang**.
* **Sirip & Ekor:** Terdapat pada ikan dan jerung. Digunakan untuk **berenang** dan mengawal arah di dalam air.
* **Sisik:** Terdapat pada ikan, ular, dan tenggiling. Berfungsi untuk **melindungi badan**.
* **Cangkerang:** Terdapat pada siput babi dan kura-kura. Digunakan sebagai 'rumah perisai' untuk **melindungi diri daripada bahaya**.
* **Tanduk:** Terdapat pada rusa, lembu, dan kerbau. Digunakan untuk **mempertahankan diri** daripada musuh.
* **Paruh:** Terdapat pada burung. Menggantikan mulut/gigi, digunakan untuk **mematuk makanan**.
* **Kaki Berselaput:** Terdapat pada katak dan itik. Digunakan untuk **membantu berenang** dengan pantas di dalam air.

> 💡 **Tahukah Anda?**
> Walaupun lalat dan burung kedua-duanya mempunyai sayap, bentuk dan jenis sayap mereka adalah sangat berbeza!
`,
    noteEN: `### Identifying Animal Body Parts

God created animals with unique body shapes. Each body part has a **very important use and function** to ensure the animal can survive.

#### Main Animal Body Parts
* **Wings & Feathers:** Found on birds, butterflies, and bats. Used for **flying**.
* **Fins & Tail:** Found on fish and sharks. Used for **swimming** and controlling direction in the water.
* **Scales:** Found on fish, snakes, and pangolins. Functions to **protect the body**.
* **Shell:** Found on snails and turtles. Used as an 'armor house' to **protect themselves from danger**.
* **Horns:** Found on deer, cows, and buffaloes. Used to **defend themselves** against enemies.
* **Beak:** Found on birds. Replaces the mouth/teeth, used for **pecking food**.
* **Webbed Feet:** Found on frogs and ducks. Used to **help them swim** fast in the water.

> 💡 **Did You Know?**
> Even though both flies and birds have wings, the shape and type of their wings are very different!
`,
    ringkasan: "Setiap haiwan mempunyai bahagian tubuh yang berbeza seperti sayap, cangkerang, tanduk, paruh, dan sirip. Bahagian ini sangat penting untuk mereka terbang, berenang, mencari makanan dan melindungi diri.",
    faktaPenting: [
      "Tidak semua haiwan yang bersayap mempunyai bulu pelepah (contoh: rama-rama).",
      "Ikan menggunakan sirip untuk berenang, dan ekornya berfungsi sebagai 'stereng' untuk mengawal arah.",
      "Cangkerang kura-kura bercantum terus dengan tulang belakangnya, jadi ia tidak boleh keluar dari cangkerangnya!"
    ],
    tipsMengingat: "Fikirkan haiwan sebagai kenderaan: Sayap = kapal terbang, Sirip = enjin bot, Cangkerang = kereta kebal.",
    kesalahanLazim: "Murid menganggap semua burung boleh terbang. Hakikatnya, burung unta dan penguin ada sayap tetapi tidak boleh terbang.",
    contohKehidupan: "Itik mempunyai kaki berselaput seperti kasut 'flipper' yang dipakai oleh penyelam skuba untuk berenang pantas.",
    aplikasiDunia: "Penciptaan kasut renang (flipper) diilhamkan daripada kaki berselaput katak dan itik (ilmu Biomimetik).",
    aktivitiRumah: "Bina satu topeng haiwan rekaan kamu sendiri. Gabungkan tanduk rusa dan sayap burung!",
    stemCorner: "Kaji kenapa kapal terbang dicipta dengan bentuk yang menyerupai seekor burung.",
    kbat: "Sekiranya ikan paus tidak mempunyai insang tetapi bernafas dengan peparu, mengapa ia masih dikategorikan sebagai hidupan akuatik?",
    svg: "svg_animals",
    petaMinda: {
      title: "TUBUH HAIWAN",
      children: [
        {
          title: "BERENANG",
          children: [
            { title: "Sirip, Ekor (Ikan)" },
            { title: "Kaki Berselaput (Itik)" }
          ]
        },
        {
          title: "TERBANG",
          children: [
            { title: "Sayap, Bulu Pelepah (Burung)" }
          ]
        },
        {
          title: "PERLINDUNGAN",
          children: [
            { title: "Cangkerang (Siput)" },
            { title: "Tanduk (Lembu)" },
            { title: "Sisik (Ular)" }
          ]
        },
        {
          title: "MAKAN",
          children: [
            { title: "Paruh (Burung)" }
          ]
        }
      ]
    },
    glosariBM: [
      { term: "Sirip", definition: "Organ pada badan ikan yang digunakan untuk berenang." },
      { term: "Bulu Pelepah", definition: "Bulu yang menutupi badan burung." },
      { term: "Cangkerang", definition: "Kulit keras pada bahagian luar sesetengah haiwan." }
    ],
    glossaryEN: [
      { term: "Fin", definition: "Organ on a fish's body used for swimming." },
      { term: "Feather", definition: "Plumage that covers a bird's body." },
      { term: "Shell", definition: "Hard outer covering on some animals." }
    ],
    flashcardBM: [
      { front: "Apakah fungsi sayap bagi burung?", back: "Untuk terbang." },
      { front: "Haiwan apakah yang mempunyai cangkerang?", back: "Kura-kura, siput babi, dan ketam." },
      { front: "Apakah organ yang membantu itik berenang dengan laju?", back: "Kaki berselaput." }
    ],
    flashcardEN: [
      { front: "What is the function of wings for a bird?", back: "To fly." },
      { front: "Which animals have shells?", back: "Turtles, snails, and crabs." },
      { front: "What organ helps a duck swim fast?", back: "Webbed feet." }
    ]
  },
  {
    year: 1,
    theme: "Sains Hayat",
    unit: "6",
    topic: "Tumbuhan",
    subtopic: "Bahagian Tumbuhan",
    standardKandungan: "6.1 Bahagian Tumbuhan",
    standardPembelajaran: "6.1.1 Membanding dan membeza",
    objective: "Murid dapat mengenal pasti urat daun, jenis akar, batang, serta berbunga atau tidak berbunga.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Daun", "Urat Daun", "Akar Tunjang", "Akar Serabut", "Batang Kayu", "Batang Lembut"],
    notaBM: `### Mengenali Bahagian Tumbuhan

Tumbuhan mempunyai bahagian-bahagian yang sangat penting untuk membantu ia terus hidup. Sama seperti manusia mempunyai kepala, badan, dan kaki, tumbuhan juga mempunyai struktur badannya sendiri.

#### 1. Jenis Urat Daun
Terdapat dua bentuk urat pada daun pokok:
* **Urat Daun Jejari:** Bentuknya seperti jaring yang berselirat. Contohnya daun pokok bunga raya dan durian.
* **Urat Daun Selari:** Uratnya lurus dan selari antara satu sama lain. Contohnya daun lalang, pandan, dan serai.

#### 2. Jenis Akar
Akar penting untuk menyerap air dari dalam tanah. Ada dua jenis akar utama:
* **Akar Tunjang:** Mempunyai satu akar utama yang besar, keras dan menusuk jauh ke dalam tanah. Pokok akar tunjang biasanya pokok yang besar (Contoh: Pokok rambutan, pokok mangga).
* **Akar Serabut:** Tidak mempunyai akar utama. Akarnya halus dan banyak, berserabut di permukaan tanah. Biasanya pokok yang kecil dan renek (Contoh: Pokok kelapa, rumput).

#### 3. Jenis Batang
* **Batang Berkayu:** Keras dan kuat (Contoh: Pokok getah).
* **Batang Tidak Berkayu (Lembut):** Berwarna hijau, lembut dan mudah patah (Contoh: Pokok pisang, pokok bayam).

#### 4. Bunga
Terdapat **Tumbuhan Berbunga** (menghasilkan bunga dan buah) dan **Tumbuhan Tidak Berbunga** (seperti paku pakis dan lumut).
`,
    noteEN: `### Identifying Plant Parts

Plants have very important parts to help them survive. Just like humans have a head, body, and legs, plants also have their own body structure.

#### 1. Types of Leaf Veins
There are two patterns of veins on plant leaves:
* **Netted Veins:** The shape is like a tangled net. Examples are hibiscus and durian leaves.
* **Parallel Veins:** The veins are straight and parallel to each other. Examples are grass, pandan, and lemongrass.

#### 2. Types of Roots
Roots are important to absorb water from the soil. There are two main types of roots:
* **Tap Root:** Has one large, hard main root that pierces deep into the ground. Tap root trees are usually large trees (Example: Rambutan tree, mango tree).
* **Fibrous Root:** Does not have a main root. Its roots are fine and many, fibrous on the soil surface. Usually small and shrubby plants (Example: Coconut tree, grass).

#### 3. Types of Stems
* **Woody Stem:** Hard and strong (Example: Rubber tree).
* **Non-Woody Stem (Soft):** Green in color, soft and easily broken (Example: Banana tree, spinach).

#### 4. Flowers
There are **Flowering Plants** (produce flowers and fruits) and **Non-Flowering Plants** (like ferns and mosses).
`,
    ringkasan: "Tumbuhan terdiri daripada daun (urat jejari/selari), batang (berkayu/tidak berkayu), akar (tunjang/serabut) dan ada yang berbunga serta tidak berbunga.",
    faktaPenting: [
      "Biasanya, pokok yang mempunyai urat daun selari akan mempunyai akar serabut.",
      "Biasanya, pokok yang mempunyai urat daun jejari akan mempunyai akar tunjang.",
      "Akar selain menyerap air, juga berfungsi mencengkam tanah supaya pokok tidak tumbang."
    ],
    tipsMengingat: "Hubungkait: Selari-Serabut (S-S). Jejari-Tunjang (J-T).",
    kesalahanLazim: "Murid menyangka pokok pisang mempunyai batang berkayu kerana saiznya yang besar, padahal ia adalah batang tidak berkayu.",
    contohKehidupan: "Kita makan batang tidak berkayu seperti saderi (celery) dan bayam, tetapi kita membina rumah menggunakan batang berkayu pokok cengal.",
    aplikasiDunia: "Jurutera binaan belajar daripada struktur akar tunjang untuk mereka bentuk tapak cerucuk bangunan tinggi yang stabil.",
    aktivitiRumah: "Ambil sekeping kertas dan sehelai daun urat jejari. Gosokkan pensel di atas kertas untuk menghasilkan capan urat daun yang cantik.",
    stemCorner: "Reka bekas tanaman siraman kendiri menggunakan botol plastik terpakai.",
    kbat: "Bolehkah sebatang pokok hidup tanpa daun? Jelaskan jawapan kamu.",
    svg: "svg_plants",
    petaMinda: {
      title: "BAHAGIAN TUMBUHAN",
      children: [
        {
          title: "DAUN",
          children: [
            { title: "Urat Jejari (Jaring)" },
            { title: "Urat Selari (Lurus)" }
          ]
        },
        {
          title: "AKAR",
          children: [
            { title: "Akar Tunjang (Satu akar besar)" },
            { title: "Akar Serabut (Akar halus banyak)" }
          ]
        },
        {
          title: "BATANG",
          children: [
            { title: "Batang Berkayu (Keras)" },
            { title: "Batang Tidak Berkayu (Lembut)" }
          ]
        },
        {
          title: "BUNGA",
          children: [
            { title: "Berbunga" },
            { title: "Tidak Berbunga" }
          ]
        }
      ]
    },
    glosariBM: [
      { term: "Akar Tunjang", definition: "Akar utama yang besar dan lurus ke dalam tanah." },
      { term: "Urat Daun Selari", definition: "Urat daun yang tersusun lurus sebelah menyebelah." },
      { term: "Batang Berkayu", definition: "Batang keras yang biasanya diliputi kulit kayu tebal." }
    ],
    glossaryEN: [
      { term: "Tap Root", definition: "A large, straight main root growing down into the soil." },
      { term: "Parallel Veins", definition: "Leaf veins arranged straight side-by-side." },
      { term: "Woody Stem", definition: "A hard stem usually covered in thick bark." }
    ],
    flashcardBM: [
      { front: "Pokok bunga raya mempunyai jenis urat daun apa?", back: "Urat daun jejari." },
      { front: "Nyatakan fungsi akar kepada tumbuhan.", back: "Menyerap air dari tanah dan menyokong pokok." },
      { front: "Apakah jenis akar bagi pokok rumput?", back: "Akar serabut." }
    ],
    flashcardEN: [
      { front: "What type of leaf veins does a hibiscus plant have?", back: "Netted veins." },
      { front: "State the function of roots for a plant.", back: "To absorb water from the soil and support the plant." },
      { front: "What is the type of root for grass?", back: "Fibrous root." }
    ]
  },
  {
    year: 1,
    theme: "Sains Fizikal",
    unit: "7",
    topic: "Magnet",
    subtopic: "Bentuk dan Tarikan Magnet",
    standardKandungan: "7.1 Magnet",
    standardPembelajaran: "7.1.1 Contoh magnet, 7.1.3 Bahan magnet",
    objective: "Murid dapat mengenal pasti bentuk magnet dan mengasingkan bahan yang boleh ditarik oleh magnet.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Magnet", "Menarik", "Menolak", "Kutub", "Bentuk Magnet", "Besi"],
    notaBM: `### Keajaiban Magnet

**Magnet** adalah sejenis bahan logam istimewa yang mempunyai kuasa luar biasa. Ia ibarat mempunyai daya ajaib yang boleh menarik benda-benda tertentu tanpa menyentuhnya!

#### Bentuk-Bentuk Magnet
Magnet dihasilkan dalam pelbagai bentuk yang menarik. Antara bentuk magnet yang selalu dijumpai ialah:
1. Magnet **Bar** (bentuk bongkah panjang lurus)
2. Magnet **Silinder** (bentuk memanjang dan bulat seperti paip)
3. Magnet **Ladam** (bentuk huruf U yang tebal)
4. Magnet **Bentuk U** (seakan-akan ladam tetapi lurus menegak)
5. Magnet **Butang** (bentuk bulat leper seperti butang baju)
6. Magnet **Cincin** (bentuk bulat berlubang di tengah)

#### Objek yang Ditarik oleh Magnet
Magnet **TIDAK** menarik semua objek. Ia hanya menarik objek yang diperbuat daripada besi atau logam tertentu.
* **Boleh Ditarik:** Paku besi, klip kertas, jarum, kunci besi.
* **Tidak Boleh Ditarik:** Pensel (kayu), pemadam (getah), kertas, pembaris plastik.

#### Kutub Magnet
Setiap magnet mempunyai dua kutub, iaitu **Kutub Utara (N)** dan **Kutub Selatan (S)**.
* Jika Kutub yang **SAMA** didekatkan (Utara & Utara), ia akan **MENOLAK**.
* Jika Kutub yang **BERBEZA** didekatkan (Utara & Selatan), ia akan **MENARIK** melekat kuat.
`,
    noteEN: `### The Magic of Magnets

A **Magnet** is a special type of metallic material that has an extraordinary power. It's like having a magical force that can pull certain objects without touching them!

#### Shapes of Magnets
Magnets are produced in various interesting shapes. Among the commonly found magnet shapes are:
1. **Bar** Magnet (straight long block shape)
2. **Cylinder** Magnet (long and round shape like a pipe)
3. **Horseshoe** Magnet (thick U-shape)
4. **U-Shape** Magnet (like a horseshoe but with straight vertical sides)
5. **Button** Magnet (flat round shape like a shirt button)
6. **Ring** Magnet (round shape with a hole in the middle)

#### Objects Attracted by Magnets
Magnets **DO NOT** attract all objects. They only attract objects made of iron or certain metals.
* **Attracted:** Iron nails, paper clips, needles, iron keys.
* **Not Attracted:** Pencil (wood), eraser (rubber), paper, plastic ruler.

#### Magnetic Poles
Every magnet has two poles, namely the **North Pole (N)** and **South Pole (S)**.
* If **SAME** poles are brought together (North & North), they will **REPEL** (push away).
* If **DIFFERENT** poles are brought together (North & South), they will **ATTRACT** (pull together tightly).
`,
    ringkasan: "Magnet mempunyai banyak bentuk seperti bar, ladam, dan butang. Magnet hanya menarik objek besi. Kutub berlainan menarik, kutub sama menolak.",
    faktaPenting: [
      "Magnet tidak menarik emas atau perak walaupun ia adalah logam.",
      "Kutub magnet dinamakan Utara (North - N) dan Selatan (South - S).",
      "Kekuatan magnet paling kuat terletak pada bahagian hujung (kutub) magnet tersebut."
    ],
    tipsMengingat: "Kutub Sama = Tolak. Kutub Berbeza = Tarik (Suka satu sama lain).",
    kesalahanLazim: "Menyangka magnet boleh menarik semua jenis logam termasuk duit syiling tembaga atau aluminium.",
    contohKehidupan: "Pelekat peti ais menggunakan magnet. Pintu peti ais juga ada jalur magnet supaya ia tertutup rapat.",
    aplikasiDunia: "Kereta api Maglev di Jepun terapung di atas rel menggunakan kuasa tolakan magnet yang sangat kuat, membolehkannya bergerak sangat laju tanpa geseran.",
    aktivitiRumah: "Ambil sekeping magnet dari peti sejuk dan uji pada barang-barang di sekitar rumah. Buat jadual 'Ditarik' dan 'Tidak Ditarik'.",
    stemCorner: "Cuba lalukan magnet di bawah sehelai kertas nipis untuk menggerakkan klip kertas di atasnya tanpa disentuh.",
    kbat: "Bagaimanakah kamu boleh mengeluarkan sebatang jarum besi yang terjatuh ke dalam bekas pasir tanpa menggunakan tangan?",
    svg: "svg_magnet",
    petaMinda: {
      title: "SIFAT MAGNET",
      children: [
        {
          title: "BENTUK",
          children: [
            { title: "Bar, Silinder, Ladam, U, Butang, Cincin" }
          ]
        },
        {
          title: "TINDAKAN PADA BESI",
          children: [
            { title: "Menarik objek besi (Paku, klip kertas)" },
            { title: "Tidak menarik kayu, plastik, getah" }
          ]
        },
        {
          title: "TINDAKAN KUTUB (Utara & Selatan)",
          children: [
            { title: "Kutub SAMA ──> Menolak" },
            { title: "Kutub BERBEZA ──> Menarik" }
          ]
        }
      ]
    },
    glosariBM: [
      { term: "Magnet", definition: "Besi yang boleh menarik besi lain." },
      { term: "Kutub", definition: "Hujung magnet yang mempunyai daya tarikan atau tolakan paling kuat." },
      { term: "Menolak", definition: "Daya menjauhi satu sama lain." }
    ],
    glossaryEN: [
      { term: "Magnet", definition: "Iron that can attract other iron objects." },
      { term: "Pole", definition: "The end of a magnet with the strongest pulling or pushing force." },
      { term: "Repel", definition: "Force pushing away from each other." }
    ],
    flashcardBM: [
      { front: "Senaraikan dua bentuk magnet.", back: "Magnet bar dan magnet butang." },
      { front: "Adakah pemadam akan ditarik oleh magnet?", back: "Tidak, kerana ia diperbuat daripada getah." },
      { front: "Apakah terjadi jika Kutub Utara (N) didekatkan dengan Kutub Selatan (S)?", back: "Kedua-dua magnet akan MENARIK antara satu sama lain." }
    ],
    flashcardEN: [
      { front: "List two shapes of magnets.", back: "Bar magnet and button magnet." },
      { front: "Will an eraser be attracted by a magnet?", back: "No, because it is made of rubber." },
      { front: "What happens if North Pole (N) is brought near a South Pole (S)?", back: "Both magnets will ATTRACT each other." }
    ]
  },
  {
    year: 1,
    theme: "Sains Bahan",
    unit: "8",
    topic: "Penyerapan",
    subtopic: "Bahan Menyerap Air",
    standardKandungan: "8.1 Keupayaan bahan menyerap air",
    standardPembelajaran: "8.1.1 Menyerap air",
    objective: "Murid dapat mengelaskan bahan yang menyerap air dan tidak menyerap air melalui eksperimen mudah.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Menyerap", "Kalis air", "Span", "Plastik", "Kain"],
    notaBM: `### Kuasa Menyerap Air

Dalam kehidupan seharian, kita sering menghadapi situasi air tumpah. Apabila air tumpah di atas meja, apakah yang ibu gunakan untuk mengelapnya? Kain, betul? Ini kerana kain mempunyai kebolehan untuk **menyerap air**.

#### 1. Bahan Yang Menyerap Air
Bahan ini akan menarik dan menyimpan air ke dalamnya apabila disentuh dengan cecair. Objek tersebut akan menjadi basah dan berat.
* **Contoh:** Span, kain tuala, tisu, kertas, baju kapas.

#### 2. Bahan Yang Tidak Menyerap Air (Kalis Air)
Bahan ini menolak air. Air akan menggelongsor jatuh dari permukaannya dan tidak dapat masuk ke dalam bahan ini.
* **Contoh:** Plastik, kaca, getah, logam (besi).
* Bahan ini sangat berguna untuk membuat alatan kalis air seperti payung dan baju hujan.

> 💡 **Tahukah Anda?**
> Tisu dapur dibina dengan corak timbul yang berlubang-lubang mikroskopik (sangat kecil) untuk membolehkannya menyerap air dengan lebih cepat dan banyak berbanding kertas biasa.
`,
    noteEN: `### The Power of Water Absorption

In our daily lives, we often face spilled water situations. When water spills on the table, what does mother use to wipe it? A cloth, right? This is because cloth has the ability to **absorb water**.

#### 1. Materials That Absorb Water
These materials will pull and store water inside them when in contact with liquid. The object will become wet and heavy.
* **Examples:** Sponge, towel cloth, tissue, paper, cotton shirt.

#### 2. Materials That Do Not Absorb Water (Waterproof)
These materials repel water. Water will slide off their surface and cannot enter these materials.
* **Examples:** Plastic, glass, rubber, metal (iron).
* These materials are very useful for making waterproof items like umbrellas and raincoats.

> 💡 **Did You Know?**
> Kitchen tissues are designed with an embossed pattern that has microscopic (very small) holes to allow them to absorb water faster and in larger quantities compared to normal paper.
`,
    ringkasan: "Bahan menyerap air seperti span, kain dan tisu. Bahan tidak menyerap air (kalis air) seperti plastik dan getah sangat berguna untuk payung.",
    faktaPenting: [
      "Payung dan baju hujan WAJIB diperbuat daripada bahan tidak menyerap air supaya kita tidak basah ketika hujan.",
      "Mop dan tuala wajib dibuat dari bahan menyerap air yang tinggi.",
      "Kapas ialah salah satu bahan semula jadi yang paling kuat menyerap air."
    ],
    tipsMengingat: "Menyerap = Menjadi basah. Tidak Menyerap = Kekal kering / Kalis Air.",
    kesalahanLazim: "Murid menyangka sehelai daun hidup akan menyerap air seperti tisu, padahal permukaan daun biasanya kalis air.",
    contohKehidupan: "Lampin bayi dicipta dengan bahan penyerap yang hebat untuk memastikan bayi selesa dan kering.",
    aplikasiDunia: "Ahli sains bahan (material scientists) mencipta baju renang atlet profesional dari fabrik khas yang tidak menyerap air supaya perenang dapat meluncur laju tanpa beban berat air.",
    aktivitiRumah: "Titiskan tiga titik air berwarna ke atas sehelai tisu dan sekeping plastik pembalut buku. Perhatikan perbezaannya.",
    stemCorner: "Eksperimen 'Tisu Berjalan' (Walking Water) menggunakan cawan air berwarna dan tisu dapur untuk melihat kuasa serapan (tindakan kapilari).",
    kbat: "Sekiranya khemah perkhemahan dibuat menggunakan kain kapas, apakah yang akan terjadi apabila hujan lebat?",
    svg: "svg_absorb",
    petaMinda: {
      title: "KEUPAYAAN MENYERAP AIR",
      children: [
        {
          title: "MENYERAP AIR",
          children: [
            { title: "Ciri: Boleh serap air, jadi basah." },
            { title: "Contoh: Span, Tuala, Tisu, Kertas" }
          ]
        },
        {
          title: "TIDAK MENYERAP AIR (Kalis Air)",
          children: [
            { title: "Ciri: Tahan air, air mengalir jatuh." },
            {
              title: "Contoh: Plastik, Getah, Kaca",
              children: [
                { title: "Kegunaan: Payung, Baju Hujan" }
              ]
            }
          ]
        }
      ]
    },
    glosariBM: [
      { term: "Menyerap", definition: "Menarik cecair masuk ke dalam ruang halus pada bahan." },
      { term: "Kalis air", definition: "Sifat bahan yang tidak membenarkan air melaluinya." },
      { term: "Span", definition: "Bahan berongga yang sangat kuat menyerap cecair." }
    ],
    glossaryEN: [
      { term: "Absorb", definition: "To draw liquid into the small spaces of a material." },
      { term: "Waterproof", definition: "A property of a material that does not allow water to pass through." },
      { term: "Sponge", definition: "A porous material that strongly absorbs liquid." }
    ],
    flashcardBM: [
      { front: "Berikan satu contoh bahan kalis air.", back: "Plastik pembalut makanan / Baju hujan." },
      { front: "Mengapa kita menggunakan tuala selepas mandi?", back: "Kerana tuala menyerap air di badan kita." },
      { front: "Bolehkah kotak kertas dijadikan payung?", back: "Tidak, kerana kertas menyerap air dan akan hancur." }
    ],
    flashcardEN: [
      { front: "Give one example of a waterproof material.", back: "Plastic food wrap / Raincoat." },
      { front: "Why do we use a towel after showering?", back: "Because the towel absorbs water from our body." },
      { front: "Can a paper box be used as an umbrella?", back: "No, because paper absorbs water and will be destroyed." }
    ]
  },
  {
    year: 1,
    theme: "Bumi dan Angkasa",
    unit: "9",
    topic: "Bumi",
    subtopic: "Bentuk Muka Bumi",
    standardKandungan: "9.1 Bentuk Muka Bumi",
    standardPembelajaran: "9.1.1 Menyatakan bentuk muka bumi",
    objective: "Murid dapat mengenal pasti dan menamakan sekurang-kurangnya 4 jenis bentuk muka bumi.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Gunung", "Pantai", "Lembah", "Bukit", "Sungai", "Laut"],
    notaBM: `### Kenali Bumi Kita

Bumi ialah tempat tinggal kita. Permukaan bumi tidak rata; ada tempat yang sangat tinggi menyentuh awan, dan ada tempat yang rendah dan dipenuhi air yang dalam. Kepelbagaian ini dipanggil **Bentuk Muka Bumi**.

#### Jenis-Jenis Bentuk Muka Bumi
1. **Gunung:** Kawasan tanah yang sangat tinggi dan besar. Puncaknya tajam. Gunung Kinabalu ialah gunung tertinggi di Malaysia.
2. **Bukit:** Kawasan tanah tinggi seperti gunung tetapi lebih rendah dan lebih membulat di bahagian atas.
3. **Lembah:** Kawasan tanah rendah dan rata yang terletak di antara bukit atau gunung.
4. **Pantai:** Kawasan berpasir yang terletak di pinggir laut. Tempat yang cantik untuk berkelah!
5. **Laut:** Kawasan air masin yang sangat luas dan dalam. Laut menutupi sebahagian besar bumi kita.
6. **Sungai:** Laluan air tawar semula jadi yang mengalir dari kawasan tinggi (gunung) menuju ke laut.

> 💡 **Fakta Menarik!**
> Tahukah anda, dari angkasa lepas, bumi kita kelihatan seperti sebiji guli berwarna **biru dan hijau**. Warna biru itu adalah kawasan lautan yang sangat luas!
`,
    noteEN: `### Know Our Earth

Earth is our home. The Earth's surface is not flat; there are places so high they touch the clouds, and places so low they are filled with deep water. This variety is called **Landforms**.

#### Types of Landforms
1. **Mountain:** A very high and large land area. Its peak is sharp. Mount Kinabalu is the highest mountain in Malaysia.
2. **Hill:** A high land area like a mountain but lower and more rounded at the top.
3. **Valley:** A low, flat land area located between hills or mountains.
4. **Beach:** A sandy area located at the edge of the sea. A beautiful place for a picnic!
5. **Sea/Ocean:** A very vast and deep area of saltwater. The sea covers most of our Earth.
6. **River:** A natural freshwater pathway that flows from high areas (mountains) towards the sea.

> 💡 **Fun Fact!**
> Did you know, from outer space, our Earth looks like a **blue and green** marble. The blue color is the vast ocean area!
`,
    ringkasan: "Bumi kita mempunyai pelbagai bentuk muka bumi yang menarik seperti gunung, bukit, lembah, sungai, kolam, tasik, pantai dan laut.",
    faktaPenting: [
      "Lebih 70% permukaan bumi kita ditutupi oleh air laut.",
      "Air sungai adalah air tawar, manakala air laut adalah air masin.",
      "Lembah adalah kawasan tanah yang paling subur untuk bercucuk tanam kerana air sungai mengalir di situ."
    ],
    tipsMengingat: "Gunung itu tajam dan tinggi, bukit itu rendah dan bulat. Sungai itu mengalir, tasik/kolam itu statik (airnya bertakung).",
    kesalahanLazim: "Menganggap tasik dan laut adalah sama. Tasik dikelilingi oleh daratan, manakala laut adalah lautan bebas.",
    contohKehidupan: "Percutian kita ke Cameron Highlands bermaksud kita pergi ke kawasan tanah tinggi (bukit/gunung). Percutian ke Port Dickson ialah percutian di pantai.",
    aplikasiDunia: "Ahli Geologi mengkaji jenis batuan di gunung dan lembah untuk mencari emas, petroleum, dan mineral berharga.",
    aktivitiRumah: "Hasilkan satu diorama bentuk muka bumi di dalam kotak kasut lama menggunakan tanah liat pelbagai warna.",
    stemCorner: "Bina simulasi gunung berapi menggunakan soda bikarbonat dan cuka makan.",
    kbat: "Sekiranya ais di kutub utara cair akibat cuaca panas, apakah yang akan terjadi kepada bentuk muka bumi kawasan pantai?",
    svg: "svg_earth",
    petaMinda: {
      title: "BENTUK MUKA BUMI",
      children: [
        {
          title: "KAWASAN TINGGI",
          children: [
            { title: "Gunung (Sangat tinggi, tajam)" },
            { title: "Bukit (Tinggi tapi membulat)" }
          ]
        },
        {
          title: "KAWASAN RENDAH",
          children: [
            { title: "Lembah (Di celah gunung/bukit)" }
          ]
        },
        {
          title: "KAWASAN BERAIR",
          children: [
            { title: "Sungai (Air tawar mengalir)" },
            { title: "Pantai (Pesisir pasir darat ke laut)" },
            { title: "Laut (Air masin sangat luas)" }
          ]
        }
      ]
    },
    glosariBM: [
      { term: "Bentuk Muka Bumi", definition: "Corak dan rupa bentuk permukaan fizikal bumi." },
      { term: "Lembah", definition: "Kawasan tanah rendah di antara kawasan berbukit atau pergunungan." },
      { term: "Daratan", definition: "Kawasan bumi yang kering, tidak ditenggelami air." }
    ],
    glossaryEN: [
      { term: "Landform", definition: "The physical shape and feature of the earth's surface." },
      { term: "Valley", definition: "A low area of land between hills or mountains." },
      { term: "Landmass", definition: "The dry areas of earth, not submerged in water." }
    ],
    flashcardBM: [
      { front: "Kawasan tanah lapang dan rendah di antara dua buah bukit dinamakan apa?", back: "Lembah." },
      { front: "Air sungai akan mengalir dan akhirnya akan berkumpul di mana?", back: "Di laut / lautan." },
      { front: "Apakah perbezaan antara bukit dan gunung?", back: "Gunung jauh lebih tinggi dan puncaknya lebih tajam berbanding bukit." }
    ],
    flashcardEN: [
      { front: "The flat, low land area between two hills is called what?", back: "Valley." },
      { front: "River water will flow and eventually collect where?", back: "In the sea / ocean." },
      { front: "What is the difference between a hill and a mountain?", back: "A mountain is much taller and its peak is sharper compared to a hill." }
    ]
  },
  {
    year: 1,
    theme: "Teknologi dan Kehidupan Lestari",
    unit: "10",
    topic: "Asas Bina",
    subtopic: "Bentuk Asas",
    standardKandungan: "10.1 Binaan daripada bentuk asas",
    standardPembelajaran: "10.1.1 Mengenal pasti bentuk asas, 10.1.3 Mereka bentuk objek",
    objective: "Murid dapat membina objek atau model mudah menggunakan gabungan bentuk asas seperti segi tiga, segi empat, bulatan.",
    tahapPenguasaan: "TP1 - TP6",
    keywords: ["Segi tiga", "Segi empat tepat", "Segi empat sama", "Bulatan", "Binaan", "Bongkah"],
    notaBM: `### Jurutera Cilik

Segala benda yang dibina di sekeliling kita bermula dengan **bentuk asas**. Mari kita kenali 4 bentuk asas yang paling penting:

#### 1. Jenis-jenis Bentuk Asas 2D
* **Bulatan:** Bentuk bulat penuh seperti tayar atau roda. Tiada bucu (penjuru tajam).
* **Segi Empat Sama:** Mempunyai 4 sisi yang sama panjang dan 4 bucu. Contohnya seperti dadu atau kotak hadiah nipis.
* **Segi Empat Tepat:** Mempunyai 4 sisi, tetapi 2 sisi lebih panjang. Contohnya seperti pintu atau televisyen.
* **Segi Tiga:** Mempunyai 3 sisi dan 3 bucu. Contohnya seperti potongan pizza atau khemah.

#### 2. Jenis-jenis Bongkah Asas 3D
Bila bentuk-bentuk ini dicantum dan dijadikan objek tebal, ia dipanggil **Bongkah**:
* **Sfera:** Bulat seperti bola.
* **Kubus:** Terhasil daripada segi empat sama. (Contoh: Dadu)
* **Kuboid:** Terhasil daripada segi empat tepat. (Contoh: Kotak kasut, buku tebal)
* **Piramid:** Bawahnya petak, atasnya tajam bentuk segi tiga. (Contoh: Piramid Mesir)
* **Silinder:** Bawah bulat, badan lurus tegak. (Contoh: Tin minuman)
* **Kon:** Bawah bulat, atas tajam. (Contoh: Kon aiskrim, topi parti)

#### 3. Mereka Cipta (Membina Model)
Gabungan bongkah-bongkah ini membolehkan kita mencipta pelbagai struktur binaan:
* **Rumah:** Gabungan Kuboid (sebagai dinding) + Prisma segi tiga (sebagai bumbung).
* **Kereta:** Gabungan Kuboid (badan kereta) + Silinder nipis (sebagai tayar).
`,
    noteEN: `### Little Engineers

Everything built around us starts with **basic shapes**. Let's get to know the 4 most important basic shapes:

#### 1. Types of Basic 2D Shapes
* **Circle:** A full round shape like a tire or wheel. No corners (sharp points).
* **Square:** Has 4 equal-length sides and 4 corners. Example like a thin gift box.
* **Rectangle:** Has 4 sides, but 2 sides are longer. Example like a door or television.
* **Triangle:** Has 3 sides and 3 corners. Example like a pizza slice or a tent.

#### 2. Types of Basic 3D Blocks
When these shapes are joined and made into thick objects, they are called **Blocks (Solid Geometry)**:
* **Sphere:** Round like a ball.
* **Cube:** Made from squares. (Example: Dice)
* **Cuboid:** Made from rectangles. (Example: Shoe box, thick book)
* **Pyramid:** Square bottom, sharp triangular top. (Example: Egyptian Pyramid)
* **Cylinder:** Round bottom, straight body. (Example: Drink can)
* **Cone:** Round bottom, sharp top. (Example: Ice cream cone, party hat)

#### 3. Creating (Building Models)
The combination of these blocks allows us to create various building structures:
* **House:** Combination of Cuboid (as walls) + Triangular prism (as roof).
* **Car:** Combination of Cuboid (car body) + Thin cylinders (as tires).
`,
    ringkasan: "Empat bentuk asas 2D utama ialah bulatan, segi tiga, segi empat sama, dan segi empat tepat. Bentuk asas ini membentuk bongkah 3D untuk mencipta rekaan pelbagai bangunan atau kenderaan.",
    faktaPenting: [
      "Struktur piramid yang mempunyai dasar yang lebar menjadikannya binaan yang sangat stabil (susah tumbang).",
      "Tiang berbentuk silinder boleh menampung beban berat yang sangat besar di jambatan dan bangunan.",
      "Tayar dan gear dicipta berdasarkan bentuk bulatan supaya objek boleh bergerak dengan lancar."
    ],
    tipsMengingat: "Kubus = Dadu, Kuboid = Kotak Kasut, Silinder = Tin Minuman, Sfera = Bola, Kon = Topi Hari Jadi.",
    kesalahanLazim: "Menyebut tayar kereta berbentuk sfera. Bentuk yang betul bagi tayar ialah silinder (walaupun nipis).",
    contohKehidupan: "Robot mainan Transformers terbina dari gabungan kuboid, silinder dan pelbagai bentuk asas lain.",
    aplikasiDunia: "Arkitek (Architect) wajib mahir dengan reka bentuk geometri (bentuk asas dan bongkah) untuk melukis pelan bangunan pencakar langit yang cantik dan selamat.",
    aktivitiRumah: "Gunakan kotak kasut terpakai, cawan kertas dan tisu gulung untuk membina model istana kamu sendiri.",
    stemCorner: "Cuba bina menara paling tinggi hanya menggunakan surat khabar lama dan pita pelekat.",
    kbat: "Kenapakah bola sepak tidak direka dalam bentuk kubus (petak)?",
    svg: "svg_science_skill",
    petaMinda: {
      title: "ASAS BINAAN",
      children: [
        {
          title: "BENTUK 2D (Litik/Nipis)",
          children: [
            { title: "Segi Tiga" },
            { title: "Segi Empat Sama" },
            { title: "Segi Empat Tepat" },
            { title: "Bulatan" }
          ]
        },
        {
          title: "BONGKAH 3D (Tebal/Bentuk)",
          children: [
            { title: "Kubus & Kuboid (Berasal dari segiempat)" },
            { title: "Silinder & Kon (Tapak bulat)" },
            { title: "Sfera (Bulat penuh)" },
            { title: "Piramid (Runcing ke atas)" }
          ]
        }
      ]
    },
    glosariBM: [
      { term: "Bongkah", definition: "Objek tiga dimensi (3D) yang mempunyai ruang dan ketebalan." },
      { term: "Kestabilan", definition: "Keadaan sesuatu objek yang teguh, seimbang dan tidak mudah rebah/tumbang." },
      { term: "Struktur", definition: "Binaan yang terbentuk daripada cantuman pelbagai komponen/bahagian." }
    ],
    glossaryEN: [
      { term: "Block/Solid", definition: "A three-dimensional (3D) object that has space and thickness." },
      { term: "Stability", definition: "The state of an object being firm, balanced, and not easily toppled." },
      { term: "Structure", definition: "A building formed from joining various components/parts." }
    ],
    flashcardBM: [
      { front: "Tin minuman aluminium adalah contoh bagi bongkah apa?", back: "Silinder." },
      { front: "Apakah bentuk 2D yang membina sebuah bongkah kubus (dadu)?", back: "Enam keping segi empat sama." },
      { front: "Mengapakah piramid sangat susah untuk tumbang?", back: "Kerana ia mempunyai tapak luas yang sangat stabil." }
    ],
    flashcardEN: [
      { front: "An aluminum drink can is an example of what solid block?", back: "Cylinder." },
      { front: "What 2D shape builds a cube (dice)?", back: "Six pieces of squares." },
      { front: "Why is a pyramid very hard to topple?", back: "Because it has a very stable wide base." }
    ]
  }
];

fs.writeFileSync('public/learning_notes/year1/science_notes_year1.json', JSON.stringify(data, null, 2));
