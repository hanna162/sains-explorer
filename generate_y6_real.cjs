const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public/interactive_engine/year6');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function generateTopicData(tNum, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective, tag, facts) {
    const items = [];
    let idCounter = 1;
    
    const addItem = (type, q_bm, q_en, opt_bm, opt_en, ans, exp_bm, exp_en, hint_bm, hint_en, svg, diff, bloom, pbd, kbat) => {
        items.push({
            id: `IE_Y6_T${tNum}_${type.toUpperCase()}_${String(idCounter++).padStart(3, '0')}`,
            year: 6, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective,
            difficulty: diff, bloom, pbd, kbat, question_bm: q_bm, question_en: q_en,
            options_bm: opt_bm || [], options_en: opt_en || [], correctAnswer: ans,
            explanation_bm: exp_bm, explanation_en: exp_en, hint_bm: hint_bm, hint_en: hint_en,
            svgReference: svg, tags: [tag, type]
        });
    };

    const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

    // MCQ - 30
    for(let i=0; i<30; i++) {
        let fact = getRandomElement(facts);
        let options_bm = shuffleArray([fact.correct_bm, fact.wrong1_bm, fact.wrong2_bm, fact.wrong3_bm]);
        let ansIndex = options_bm.indexOf(fact.correct_bm);
        let options_en = options_bm.map(opt => {
            if(opt === fact.correct_bm) return fact.correct_en;
            if(opt === fact.wrong1_bm) return fact.wrong1_en;
            if(opt === fact.wrong2_bm) return fact.wrong2_en;
            return fact.wrong3_en;
        });

        addItem('mcq', fact.q_bm, fact.q_en, options_bm, options_en, ansIndex, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "sederhana", "Mengingat", "TP2", false);
    }

    // True/False - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        let isTrue = i % 2 === 0;
        let q_bm = isTrue ? fact.tf_true_bm : fact.tf_false_bm;
        let q_en = isTrue ? fact.tf_true_en : fact.tf_false_en;
        let exp_bm = isTrue ? fact.exp_bm : fact.exp_false_bm;
        let exp_en = isTrue ? fact.exp_en : fact.exp_false_en;
        
        addItem('true_false', q_bm, q_en, ['Betul', 'Salah'], ['True', 'False'], isTrue ? 0 : 1, exp_bm, exp_en, fact.hint_bm, fact.hint_en, fact.svg, "mudah", "Memahami", "TP2", false);
    }

    // Matching - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        addItem('matching', `Padankan: ${fact.match_q_bm}`, `Match: ${fact.match_q_en}`, [fact.match_opt1_bm, fact.match_opt2_bm], [fact.match_opt1_en, fact.match_opt2_en], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "sederhana", "Memahami", "TP3", false);
    }

    // Label Diagram - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        addItem('label_diagram', `Labelkan bahagian yang betul: ${fact.label_q_bm}`, `Label the correct part: ${fact.label_q_en}`, [fact.correct_bm, fact.wrong1_bm, fact.wrong2_bm], [fact.correct_en, fact.wrong1_en, fact.wrong2_en], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "sederhana", "Mengaplikasi", "TP3", false);
    }

    // Drag Drop - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        addItem('drag_drop', `Tarik dan letak: ${fact.dd_q_bm}`, `Drag and drop: ${fact.dd_q_en}`, [], [], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "sederhana", "Mengaplikasi", "TP3", false);
    }

    // Fill Blank - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        addItem('fill_blank', fact.fill_q_bm, fact.fill_q_en, [fact.correct_bm, fact.wrong1_bm], [fact.correct_en, fact.wrong1_en], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "mudah", "Mengingat", "TP1", false);
    }

    // Observation - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        addItem('observation', fact.obs_q_bm, fact.obs_q_en, [fact.obs_ans_bm, fact.wrong1_bm], [fact.obs_ans_en, fact.wrong1_en], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "sederhana", "Menganalisis", "TP4", true);
    }

    // Experiment Analysis - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        addItem('experiment_analysis', fact.exp_ana_q_bm, fact.exp_ana_q_en, [fact.exp_ana_ans_bm, fact.wrong1_bm], [fact.exp_ana_ans_en, fact.wrong1_en], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "tinggi", "Menilai", "TP5", true);
    }

    // Graph Analysis - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        addItem('graph_analysis', `Daripada graf, ${fact.graph_q_bm}`, `From the graph, ${fact.graph_q_en}`, [fact.graph_ans_bm, fact.wrong1_bm], [fact.graph_ans_en, fact.wrong1_en], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "tinggi", "Menganalisis", "TP5", true);
    }

    // Table Analysis - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        addItem('table_analysis', `Daripada jadual, ${fact.table_q_bm}`, `From the table, ${fact.table_q_en}`, [fact.table_ans_bm, fact.wrong1_bm], [fact.table_ans_en, fact.wrong1_en], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "tinggi", "Menganalisis", "TP5", true);
    }

    // KBAT - 15
    for(let i=0; i<15; i++) {
        let fact = getRandomElement(facts);
        addItem('kbat', fact.kbat_q_bm, fact.kbat_q_en, [fact.kbat_ans_bm, fact.wrong1_bm], [fact.kbat_ans_en, fact.wrong1_en], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "tinggi", "Mencipta", "TP6", true);
    }

    // STEM Challenge - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        addItem('stem_challenge', fact.stem_q_bm, fact.stem_q_en, [fact.stem_ans_bm, fact.wrong1_bm], [fact.stem_ans_en, fact.wrong1_en], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "tinggi", "Mencipta", "TP6", true);
    }

    // Real Life Application - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        addItem('real_life', fact.real_q_bm, fact.real_q_en, [fact.real_ans_bm, fact.wrong1_bm], [fact.real_ans_en, fact.wrong1_en], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "sederhana", "Mengaplikasi", "TP4", true);
    }

    // Mini Game Dataset - 10
    for(let i=0; i<10; i++) {
        let fact = getRandomElement(facts);
        addItem('mini_game', fact.game_q_bm, fact.game_q_en, [], [], 0, fact.exp_bm, fact.exp_en, fact.hint_bm, fact.hint_en, fact.svg, "mudah", "Mengingat", "TP2", false);
    }
    
    fs.writeFileSync(path.join(dir, `ie_y6_t${tNum}_${tag}.json`), JSON.stringify(items, null, 2));
    console.log(`Generated Topic ${tNum}: ${items.length} items`);
}

// DATASETS FOR YEAR 6

const f_t1 = [
    {
        q_bm: "Kemahiran mengawal pemboleh ubah bermaksud?", q_en: "The skill of controlling variables means?",
        correct_bm: "Menentukan pemboleh ubah dimanipulasi, bergerak balas dan dimalarkan", wrong1_bm: "Meneka apa yang akan berlaku", wrong2_bm: "Melukis jadual dengan kemas", wrong3_bm: "Menggunakan radas dengan selamat",
        correct_en: "Determining manipulated, responding and constant variables", wrong1_en: "Guessing what will happen", wrong2_en: "Drawing neat tables", wrong3_en: "Using apparatus safely",
        tf_true_bm: "Mentafsir data bermaksud memberi penerangan rasional tentang data.", tf_true_en: "Interpreting data means giving a rational explanation about data.",
        tf_false_bm: "Hipotesis tidak boleh diubah walaupun dibuktikan salah.", tf_false_en: "A hypothesis cannot be changed even if proven wrong.",
        exp_bm: "Mengawal pemboleh ubah penting untuk memastikan eksperimen adalah adil.", exp_en: "Controlling variables is important to ensure a fair test.",
        exp_false_bm: "Hipotesis adalah tekaan awal yang boleh ditolak jika tidak disokong data.", exp_false_en: "A hypothesis is an initial guess that can be rejected if not supported by data.",
        hint_bm: "Tiga jenis faktor.", hint_en: "Three types of factors.",
        match_q_bm: "Kemahiran Saintifik", match_q_en: "Scientific Skills", match_opt1_bm: "Mendefinisi - Beri maksud secara operasi", match_opt2_bm: "Mengeksperimen - Menguji hipotesis", match_opt1_en: "Defining - Give operational meaning", match_opt2_en: "Experimenting - Test hypothesis",
        label_q_bm: "Langkah mengeksperimen", label_q_en: "Experiment steps", dd_q_bm: "Susun langkah eksperimen", dd_q_en: "Arrange experiment steps",
        fill_q_bm: "Kenyataan 'Semakin banyak air, semakin tinggi pokok' adalah satu contoh _______.", fill_q_en: "The statement 'The more water, the taller the plant' is an example of a _______.",
        obs_q_bm: "Ketulan ais dibiarkan di bawah matahari.", obs_q_en: "Ice cubes left under the sun.", obs_ans_bm: "Ais mencair menjadi air.", obs_ans_en: "Ice melts into water.",
        exp_ana_q_bm: "Menyiasat panjang bayang-bayang.", exp_ana_q_en: "Investigating shadow length.", exp_ana_ans_bm: "Jarak lampu (Dimanipulasi) mempengaruhi panjang bayang (Bergerak balas).", exp_ana_ans_en: "Lamp distance (Manipulated) affects shadow length (Responding).",
        graph_q_bm: "carta palang?", graph_q_en: "bar chart?", graph_ans_bm: "Untuk membandingkan kuantiti", graph_ans_en: "To compare quantities",
        table_q_bm: "rekod suhu pemanasan?", table_q_en: "heating temp record?", table_ans_bm: "Suhu meningkat seragam", table_ans_en: "Temperature increases uniformly",
        kbat_q_bm: "Mengapakah kita perlu melakukan eksperimen lebih dari sekali (ulangan)?", kbat_q_en: "Why do we need to do an experiment more than once (repetition)?", kbat_ans_bm: "Untuk mendapatkan bacaan yang lebih tepat dan mengurangkan ralat.", kbat_ans_en: "To get more accurate readings and reduce errors.",
        stem_q_bm: "Kaji kesan jisim terhadap kelajuan troli.", stem_q_en: "Study effect of mass on trolley speed.", stem_ans_bm: "Tetapkan kecerunan landasan.", stem_ans_en: "Fix the track gradient.",
        real_q_bm: "Menanam cili.", real_q_en: "Planting chilies.", real_ans_bm: "Gunakan tanah yang sama (pemboleh ubah dimalarkan).", real_ans_en: "Use the same soil (constant variable).",
        game_q_bm: "Pilih pemboleh ubah.", game_q_en: "Choose the variable.", svg: "svg_y6_kps"
    }
];

const f_t2 = [
    {
        q_bm: "Apakah sistem tubuh yang mengawal semua pergerakan dan organ badan?", q_en: "Which body system controls all movements and body organs?",
        correct_bm: "Sistem saraf", wrong1_bm: "Sistem rangka", wrong2_bm: "Sistem pernafasan", wrong3_bm: "Sistem perkumuhan",
        correct_en: "Nervous system", wrong1_en: "Skeletal system", wrong2_en: "Respiratory system", wrong3_en: "Excretory system",
        tf_true_bm: "Otak ialah pusat kawalan utama sistem saraf manusia.", tf_true_en: "The brain is the main control center of the human nervous system.",
        tf_false_bm: "Sistem saraf periferi terdiri daripada otak dan saraf tunjang sahaja.", tf_false_en: "The peripheral nervous system consists only of the brain and spinal cord.",
        exp_bm: "Sistem saraf pusat terdiri dari otak dan saraf tunjang. Periferi adalah rangkaian saraf.", exp_en: "Central nervous system consists of brain and spinal cord. Peripheral is the nerve network.",
        exp_false_bm: "Sistem saraf pusat ialah otak dan saraf tunjang.", exp_false_en: "The central nervous system is the brain and spinal cord.",
        hint_bm: "Pusat maklumat badan.", hint_en: "Body's information center.",
        match_q_bm: "Sistem Saraf", match_q_en: "Nervous System", match_opt1_bm: "Otak - Sistem saraf pusat", match_opt2_bm: "Rangkaian Saraf - Sistem saraf periferi", match_opt1_en: "Brain - Central nervous system", match_opt2_en: "Nerve Network - Peripheral nervous system",
        label_q_bm: "Bahagian sistem saraf", label_q_en: "Parts of nervous system", dd_q_bm: "Kelaskan jenis sistem saraf", dd_q_en: "Classify nervous system types",
        fill_q_bm: "Tindakan refleks seperti menarik tangan dari cerek panas dikawal oleh _______.", fill_q_en: "Reflex actions like pulling hand from hot kettle is controlled by _______.",
        obs_q_bm: "Cahaya terang disuluh ke mata.", obs_q_en: "Bright light shined into eyes.", obs_ans_bm: "Mata berkedip cepat secara automatik.", obs_ans_en: "Eyes blink quickly automatically.",
        exp_ana_q_bm: "Uji masa tindak balas.", exp_ana_q_en: "Test reaction time.", exp_ana_ans_bm: "Menangkap pembaris yang dijatuhkan.", exp_ana_ans_en: "Catching a dropped ruler.",
        graph_q_bm: "kadar denyutan ketika terkejut?", graph_q_en: "heart rate when shocked?", graph_ans_bm: "Sistem saraf merangsang degupan jantung", graph_ans_en: "Nervous system stimulates heartbeat",
        table_q_bm: "Tindakan terkawal vs luar kawal?", table_q_en: "Voluntary vs involuntary actions?", table_ans_bm: "Membaca (terkawal), Berpeluh (luar kawal)", table_ans_en: "Reading (voluntary), Sweating (involuntary)",
        kbat_q_bm: "Apakah kesan jika saraf tunjang seseorang tercedera?", kbat_q_en: "What is the effect if someone's spinal cord is injured?", kbat_ans_bm: "Boleh menyebabkan kelumpuhan kerana isyarat dari otak terputus.", kbat_ans_en: "Can cause paralysis because signals from the brain are cut off.",
        stem_q_bm: "Bina model otak.", stem_q_en: "Build a brain model.", stem_ans_bm: "Gunakan tanah liat bewarna.", stem_ans_en: "Use colored clay.",
        real_q_bm: "Memakai topi keledar.", real_q_en: "Wearing a helmet.", real_ans_bm: "Melindungi otak pusat saraf.", real_ans_en: "Protects the brain nerve center.",
        game_q_bm: "Pilih tindakan terkawal.", game_q_en: "Choose voluntary action.", svg: "svg_y6_nervous_system"
    }
];

const f_t3 = [
    {
        q_bm: "Mikroorganisma ialah...", q_en: "Microorganisms are...",
        correct_bm: "Hidupan seni yang tidak dapat dilihat dengan mata kasar", wrong1_bm: "Serangga kecil", wrong2_bm: "Tumbuhan akuatik", wrong3_bm: "Habuk di udara",
        correct_en: "Tiny living things that cannot be seen with the naked eye", wrong1_en: "Small insects", wrong2_en: "Aquatic plants", wrong3_en: "Dust in the air",
        tf_true_bm: "Kulat pada roti membiak melalui spora.", tf_true_en: "Fungi on bread reproduce through spores.",
        tf_false_bm: "Semua mikroorganisma berbahaya kepada manusia.", tf_false_en: "All microorganisms are harmful to humans.",
        exp_bm: "Bakteria dalam yogurt dan yis dalam roti adalah contoh mikroorganisma berfaedah.", exp_en: "Bacteria in yogurt and yeast in bread are examples of beneficial microorganisms.",
        exp_false_bm: "Ada yang berfaedah seperti yis untuk buat roti.", exp_false_en: "Some are beneficial like yeast to make bread.",
        hint_bm: "Sangat kecil.", hint_en: "Very small.",
        match_q_bm: "Jenis Mikroorganisma", match_q_en: "Types of Microorganisms", match_opt1_bm: "Kulat - Yis, Mukor", match_opt2_bm: "Virus - COVID-19, HIV", match_opt1_en: "Fungi - Yeast, Mucor", match_opt2_en: "Virus - COVID-19, HIV",
        label_q_bm: "Alat melihat mikroorganisma", label_q_en: "Tool to see microorganisms", dd_q_bm: "Kelaskan mikroorganisma", dd_q_en: "Classify microorganisms",
        fill_q_bm: "Kita perlu melihat bakteria menggunakan _______.", fill_q_en: "We need to view bacteria using a _______.",
        obs_q_bm: "Doh roti mengembang selepas 30 minit.", obs_q_en: "Bread dough rises after 30 minutes.", obs_ans_bm: "Yis bernafas dan membebaskan gas karbon dioksida.", obs_ans_en: "Yeast breathes and releases carbon dioxide gas.",
        exp_ana_q_bm: "Roti dibasahkan vs roti kering.", exp_ana_q_en: "Moistened bread vs dry bread.", exp_ana_ans_bm: "Roti lembap tumbuh kulat lebih cepat.", exp_ana_ans_en: "Moist bread grows fungi faster.",
        graph_q_bm: "suhu vs pertumbuhan bakteria?", graph_q_en: "temp vs bacteria growth?", graph_ans_bm: "Paling aktif pada suhu bilik", graph_ans_en: "Most active at room temperature",
        table_q_bm: "kegunaan mikroorganisma?", table_q_en: "uses of microorganisms?", table_ans_bm: "Membuat tempe, yogurt", table_ans_en: "Making tempeh, yogurt",
        kbat_q_bm: "Mengapakah kita perlu membasuh tangan dengan sabun sebelum makan?", kbat_q_en: "Why must we wash hands with soap before eating?", kbat_ans_bm: "Untuk membunuh bakteria dan virus yang boleh menyebabkan penyakit berjangkit.", kbat_ans_en: "To kill bacteria and viruses that can cause infectious diseases.",
        stem_q_bm: "Hasilkan yogurt.", stem_q_en: "Produce yogurt.", stem_ans_bm: "Gunakan susu segar dan bakteria baik.", stem_ans_en: "Use fresh milk and good bacteria.",
        real_q_bm: "Mencegah pereputan gigi.", real_q_en: "Preventing tooth decay.", real_ans_bm: "Berus gigi buang sisa makanan (elak bakteria).", real_ans_en: "Brush teeth to remove food (avoid bacteria).",
        game_q_bm: "Pilih mikrob berfaedah.", game_q_en: "Choose beneficial microbes.", svg: "svg_y6_microbes"
    }
];

const f_t4 = [
    {
        q_bm: "Apakah jenis interaksi di mana satu pihak untung dan satu pihak rugi?", q_en: "What type of interaction is it where one benefits and one loses?",
        correct_bm: "Parasitisme", wrong1_bm: "Mutualisme", wrong2_bm: "Komensalisme", wrong3_bm: "Persaingan",
        correct_en: "Parasitism", wrong1_en: "Mutualism", wrong2_en: "Commensalism", wrong3_en: "Competition",
        tf_true_bm: "Kutu di atas kepala manusia adalah contoh parasitisme.", tf_true_en: "Lice on a human head is an example of parasitism.",
        tf_false_bm: "Dalam mutualisme, satu untung dan satu lagi tidak terjejas.", tf_false_en: "In mutualism, one benefits and the other is unaffected.",
        exp_bm: "Mutualisme = 2 untung. Komensalisme = 1 untung, 1 neutral. Parasitisme = 1 untung, 1 rugi.", exp_en: "Mutualism = 2 benefit. Commensalism = 1 benefits, 1 neutral. Parasitism = 1 benefits, 1 loses.",
        exp_false_bm: "Itu adalah komensalisme. Mutualisme untungkan dua-dua pihak.", exp_false_en: "That is commensalism. Mutualism benefits both parties.",
        hint_bm: "Penghisap darah.", hint_en: "Bloodsucker.",
        match_q_bm: "Jenis Simbiosis", match_q_en: "Types of Symbiosis", match_opt1_bm: "Ikan remora dan yu - Komensalisme", match_opt2_bm: "Cendawan dan pokok - Parasitisme", match_opt1_en: "Remora and shark - Commensalism", match_opt2_en: "Mushroom and tree - Parasitism",
        label_q_bm: "Interaksi antara haiwan", label_q_en: "Interaction between animals", dd_q_bm: "Kelaskan jenis interaksi", dd_q_en: "Classify interaction types",
        fill_q_bm: "Haiwan yang hidup berkumpulan lebih mudah melindungi diri daripada _______.", fill_q_en: "Animals living in groups can protect themselves more easily from _______.",
        obs_q_bm: "Banyak anak benih tumbuh rapat-rapat.", obs_q_en: "Many seedlings growing closely.", obs_ans_bm: "Anak benih kurus dan tinggi akibat persaingan cahaya.", obs_ans_en: "Seedlings are thin and tall due to light competition.",
        exp_ana_q_bm: "Singa mempertahankan kawasannya.", exp_ana_q_en: "Lion defending its territory.", exp_ana_ans_bm: "Persaingan untuk ruang/habitat.", exp_ana_ans_en: "Competition for space/habitat.",
        graph_q_bm: "populasi mangsa vs pemangsa?", graph_q_en: "prey vs predator population?", graph_ans_bm: "Mangsa berkurang jika pemangsa bertambah", graph_ans_en: "Prey decreases if predators increase",
        table_q_bm: "contoh mutualisme?", table_q_en: "mutualism examples?", table_ans_bm: "Buran dan umang-umang", table_ans_en: "Sea anemone and hermit crab",
        kbat_q_bm: "Mengapakah pokok paku langsuyar (epifit) tumbuh di dahan pokok tinggi?", kbat_q_en: "Why does the bird's nest fern (epiphyte) grow on high tree branches?", kbat_ans_bm: "Untuk mendapatkan lebih cahaya matahari (Komensalisme).", kbat_ans_en: "To get more sunlight (Commensalism).",
        stem_q_bm: "Simulasi persaingan.", stem_q_en: "Competition simulation.", stem_ans_bm: "Tanam biji benih rapat-rapat.", stem_ans_en: "Plant seeds closely.",
        real_q_bm: "Menanam kelapa sawit.", real_q_en: "Planting oil palm.", real_ans_bm: "Jarakkan pokok elak persaingan nutrien.", real_ans_en: "Space trees to avoid nutrient competition.",
        game_q_bm: "Padankan haiwan simbiosis.", game_q_en: "Match symbiotic animals.", svg: "svg_y6_animal_interaction"
    }
];

const f_t5 = [
    {
        q_bm: "Apakah maksud kepupusan haiwan?", q_en: "What is the meaning of animal extinction?",
        correct_bm: "Lenyapnya sesuatu spesies haiwan di bumi ini", wrong1_bm: "Haiwan berpindah ke negara lain", wrong2_bm: "Haiwan yang dibela di zoo", wrong3_bm: "Haiwan yang sakit",
        correct_en: "The disappearance of an animal species on earth", wrong1_en: "Animals moving to another country", wrong2_en: "Animals kept in the zoo", wrong3_en: "Sick animals",
        tf_true_bm: "Burung dodo dan harimau bertaring lengkung adalah haiwan yang telah pupus.", tf_true_en: "Dodo birds and saber-toothed tigers are extinct animals.",
        tf_false_bm: "Pemuliharaan bermaksud mengekalkan keadaan asal alam sekitar.", tf_false_en: "Conservation (Pemuliharaan) means maintaining the original state of the environment.",
        exp_bm: "Pemeliharaan mengekalkan keadaan asal. Pemuliharaan membaik pulih (seperti tanam semula pokok).", exp_en: "Preservation maintains original state. Conservation restores (like replanting trees).",
        exp_false_bm: "Itu adalah Pemeliharaan (Preservation). Pemuliharaan ialah membaik pulih.", exp_false_en: "That is Preservation. Conservation is restoring.",
        hint_bm: "Tiada lagi di bumi.", hint_en: "No longer on earth.",
        match_q_bm: "Istilah Alam Sekitar", match_q_en: "Environmental Terms", match_opt1_bm: "Pemeliharaan - Hutan simpan", match_opt2_bm: "Pemuliharaan - Penanaman semula bakau", match_opt1_en: "Preservation - Forest reserve", match_opt2_en: "Conservation - Mangrove replanting",
        label_q_bm: "Haiwan Terancam", label_q_en: "Endangered Animals", dd_q_bm: "Kelaskan haiwan", dd_q_en: "Classify animals",
        fill_q_bm: "Penebangan hutan haram memusnahkan _______ haiwan liar.", fill_q_en: "Illegal logging destroys the _______ of wild animals.",
        obs_q_bm: "Pemburuan haram gajah.", obs_q_en: "Illegal hunting of elephants.", obs_ans_bm: "Spesies gajah terancam untuk gadingnya.", obs_ans_en: "Elephant species threatened for their tusks.",
        exp_ana_q_bm: "Kesan tumpahan minyak?", exp_ana_q_en: "Effect of oil spill?", exp_ana_ans_bm: "Burung laut mati akibat bulu melekit.", exp_ana_ans_en: "Seabirds die due to sticky feathers.",
        graph_q_bm: "populasi penyu di pantai?", graph_q_en: "turtle population on beach?", graph_ans_bm: "Berkurang kerana pencemaran laut", graph_ans_en: "Decreasing due to sea pollution",
        table_q_bm: "haiwan terancam di Malaysia?", table_q_en: "endangered animals in Malaysia?", table_ans_bm: "Orang utan, badak sumbu, tapir", table_ans_en: "Orangutan, rhinoceros, tapir",
        kbat_q_bm: "Bagaimanakah mewartakan taman laut dapat memelihara batu karang?", kbat_q_en: "How does gazetting a marine park preserve corals?", kbat_ans_bm: "Aktiviti penangkapan ikan diharamkan, membolehkan ekosistem karang pulih.", kbat_ans_en: "Fishing activities are banned, allowing the coral ecosystem to recover.",
        stem_q_bm: "Poster kesedaran.", stem_q_en: "Awareness poster.", stem_ans_bm: "Lukis kempen selamatkan harimau.", stem_ans_en: "Draw save the tiger campaign.",
        real_q_bm: "Kitar semula kertas.", real_q_en: "Recycling paper.", real_ans_bm: "Mengurangkan penebangan pokok.", real_ans_en: "Reduces tree cutting.",
        game_q_bm: "Pilih haiwan terancam.", game_q_en: "Choose endangered animals.", svg: "svg_y6_extinction"
    }
];

const f_t6 = [
    {
        q_bm: "Apakah kesan daya geseran ke atas objek yang bergerak?", q_en: "What is the effect of friction on a moving object?",
        correct_bm: "Memperlahankan dan menghentikan objek", wrong1_bm: "Menyebabkan objek bergerak lebih laju", wrong2_bm: "Menghasilkan bunyi muzik", wrong3_bm: "Menyejukkan permukaan",
        correct_en: "Slows down and stops the object", wrong1_en: "Causes the object to move faster", wrong2_en: "Produces musical sound", wrong3_en: "Cools the surface",
        tf_true_bm: "Kelajuan diukur dengan jarak dibahagi dengan masa (v=d/t).", tf_true_en: "Speed is measured by distance divided by time (v=d/t).",
        tf_false_bm: "Permukaan yang licin menghasilkan daya geseran yang tinggi.", tf_false_en: "A smooth surface produces high frictional force.",
        exp_bm: "Daya geseran menentang arah pergerakan. Permukaan kasar = geseran tinggi.", exp_en: "Frictional force opposes motion direction. Rough surface = high friction.",
        exp_false_bm: "Permukaan kasar hasilkan geseran tinggi, licin geseran rendah.", exp_false_en: "Rough surfaces produce high friction, smooth low friction.",
        hint_bm: "Mengapa bola berhenti bergolek.", hint_en: "Why a ball stops rolling.",
        match_q_bm: "Faktor Daya", match_q_en: "Force Factors", match_opt1_bm: "Geseran Tinggi - Permukaan jalan tar", match_opt2_bm: "Geseran Rendah - Lantai berair", match_opt1_en: "High Friction - Tar road surface", match_opt2_en: "Low Friction - Wet floor",
        label_q_bm: "Arah daya geseran", label_q_en: "Direction of friction", dd_q_bm: "Faktor Kelajuan", dd_q_en: "Speed Factors",
        fill_q_bm: "Kita boleh mengurangkan daya geseran pada engsel pintu dengan menyapu _______.", fill_q_en: "We can reduce friction on door hinges by applying _______.",
        obs_q_bm: "Kasut tapak haus licin.", obs_q_en: "Shoes with worn out smooth soles.", obs_ans_bm: "Mudah tergelincir kerana geseran kurang.", obs_ans_en: "Easily slip because friction is less.",
        exp_ana_q_bm: "Kereta mainan di atas permaidani vs kaca.", exp_ana_q_en: "Toy car on carpet vs glass.", exp_ana_ans_bm: "Lebih perlahan di atas permaidani (kasar).", exp_ana_ans_en: "Slower on the carpet (rough).",
        graph_q_bm: "masa larian vs kelajuan?", graph_q_en: "running time vs speed?", graph_ans_bm: "Masa singkat bermaksud lebih laju", graph_ans_en: "Shorter time means faster",
        table_q_bm: "unit kelajuan?", table_q_en: "unit of speed?", table_ans_bm: "km/j, m/s, cm/s", table_ans_en: "km/h, m/s, cm/s",
        kbat_q_bm: "Mengapakah tayar kenderaan mempunyai corak bunga tayar?", kbat_q_en: "Why do vehicle tires have tread patterns?", kbat_ans_bm: "Untuk menambah cengkaman (geseran) dan mengelakkan tergelincir ketika hujan.", kbat_ans_en: "To increase grip (friction) and prevent skidding during rain.",
        stem_q_bm: "Bina kereta laju.", stem_q_en: "Build a fast car.", stem_ans_bm: "Kurangkan geseran roda.", stem_ans_en: "Reduce wheel friction.",
        real_q_bm: "Bermain ais luncur.", real_q_en: "Ice skating.", real_ans_bm: "Kasut tajam kurang geseran di atas ais.", real_ans_en: "Sharp blades reduce friction on ice.",
        game_q_bm: "Kira kelajuan kereta.", game_q_en: "Calculate car speed.", svg: "svg_y6_force_speed"
    }
];

const f_t7 = [
    {
        q_bm: "Apakah tujuan pengawetan makanan?", q_en: "What is the purpose of food preservation?",
        correct_bm: "Menghalang atau melambatkan pertumbuhan mikroorganisma", wrong1_bm: "Menjadikan makanan lebih berwarna", wrong2_bm: "Menambah berat makanan", wrong3_bm: "Melembutkan makanan",
        correct_en: "Preventing or slowing down the growth of microorganisms", wrong1_en: "Making food more colorful", wrong2_en: "Increasing food weight", wrong3_en: "Softening food",
        tf_true_bm: "Pengeringan mengeluarkan air daripada makanan supaya bakteria tidak dapat hidup.", tf_true_en: "Drying removes water from food so bacteria cannot survive.",
        tf_false_bm: "Menyimpan makanan di tempat gelap adalah cara terbaik mengawet makanan.", tf_false_en: "Storing food in a dark place is the best way to preserve food.",
        exp_bm: "Bakteria dan kulat memerlukan air, udara, asid yang sesuai dan haba untuk membiak.", exp_en: "Bacteria and fungi need water, air, suitable acid and heat to breed.",
        exp_false_bm: "Gelap tidak menghentikan bakteria, suhu sejuk/kering yang penting.", exp_false_en: "Darkness doesn't stop bacteria, cold/dry temperature does.",
        hint_bm: "Supaya tahan lama.", hint_en: "So it lasts longer.",
        match_q_bm: "Kaedah Pengawetan", match_q_en: "Preservation Methods", match_opt1_bm: "Penyejukbekuan - Daging mentah", match_opt2_bm: "Pengasinan - Ikan masin", match_opt1_en: "Freezing - Raw meat", match_opt2_en: "Salting - Salted fish",
        label_q_bm: "Proses pempasteuran", label_q_en: "Pasteurization process", dd_q_bm: "Kelaskan kaedah awet", dd_q_en: "Classify preservation methods",
        fill_q_bm: "Kaedah _______ digunakan untuk membungkus makanan snek supaya tahan lama dan rangup.", fill_q_en: "The _______ method is used to pack snack foods to make them last long and crunchy.",
        obs_q_bm: "Susu dipanaskan 63°C kemudian disejukkan segera.", obs_q_en: "Milk heated to 63°C then cooled rapidly.", obs_ans_bm: "Proses pempasteuran membunuh bakteria.", obs_ans_en: "Pasteurization process kills bacteria.",
        exp_ana_q_bm: "Sayur direndam dalam cuka (Penjerukan).", exp_ana_q_en: "Vegetables soaked in vinegar (Pickling).", exp_ana_ans_bm: "Asid cuka menghalang bakteria membiak.", exp_ana_ans_en: "Vinegar acid prevents bacteria breeding.",
        graph_q_bm: "tempoh hayat makanan berawet?", graph_q_en: "shelf life of preserved food?", graph_ans_bm: "Makanan tin paling lama", graph_ans_en: "Canned food lasts longest",
        table_q_bm: "kaedah pembungkusan vakum?", table_q_en: "vacuum packing method?", table_ans_bm: "Menyingkirkan udara", table_ans_en: "Removing air",
        kbat_q_bm: "Mengapakah ikan masin boleh tahan berbulan-bulan berbanding ikan segar?", kbat_q_en: "Why can salted fish last for months compared to fresh fish?", kbat_ans_bm: "Garam menarik keluar air (kelembapan) dari ikan, bakteria mati tanpa air.", kbat_ans_en: "Salt draws out water (moisture) from the fish, bacteria die without water.",
        stem_q_bm: "Buat jeruk mangga.", stem_q_en: "Make mango pickles.", stem_ans_bm: "Gunakan garam dan gula.", stem_ans_en: "Use salt and sugar.",
        real_q_bm: "Bawa bekal semasa banjir.", real_q_en: "Bring food supplies during floods.", real_ans_bm: "Bawa makanan tin (tahan lama, kalis air).", real_ans_en: "Bring canned food (lasts long, waterproof).",
        game_q_bm: "Padankan makanan dengan kaedah.", game_q_en: "Match food with method.", svg: "svg_y6_food_preservation"
    }
];

const f_t8 = [
    {
        q_bm: "Apakah yang dimaksudkan dengan bahan buangan terbiodegradasikan?", q_en: "What is meant by biodegradable waste materials?",
        correct_bm: "Bahan buangan yang boleh direputkan oleh mikroorganisma", wrong1_bm: "Bahan yang dibuat daripada plastik", wrong2_bm: "Bahan buangan kilang toksik", wrong3_bm: "Kaca dan logam berkarat",
        correct_en: "Waste materials that can be decayed by microorganisms", wrong1_en: "Materials made from plastic", wrong2_en: "Toxic factory waste", wrong3_en: "Glass and rusty metals",
        tf_true_bm: "Amalan 3R (Reduce, Reuse, Recycle) dapat mengurangkan lambakan bahan buangan.", tf_true_en: "The 3R practice (Reduce, Reuse, Recycle) can reduce waste dumping.",
        tf_false_bm: "Plastik adalah bahan terbiodegradasikan.", tf_false_en: "Plastic is a biodegradable material.",
        exp_bm: "Bahan seperti sisa makanan dan kertas boleh reput. Plastik dan kaca tidak boleh reput.", exp_en: "Materials like food waste and paper can decay. Plastic and glass cannot decay.",
        exp_false_bm: "Plastik mengambil masa ratusan tahun untuk hancur.", exp_false_en: "Plastics take hundreds of years to disintegrate.",
        hint_bm: "Boleh hancur sendiri dalam tanah.", hint_en: "Can disintegrate by itself in soil.",
        match_q_bm: "Jenis Bahan Buangan", match_q_en: "Types of Waste Materials", match_opt1_bm: "Terbiodegradasikan - Kulit pisang, kertas", match_opt2_bm: "Tidak Terbiodegradasikan - Botol kaca, plastik", match_opt1_en: "Biodegradable - Banana peel, paper", match_opt2_en: "Non-biodegradable - Glass bottle, plastic",
        label_q_bm: "Tong kitar semula", label_q_en: "Recycle bins", dd_q_bm: "Asingkan bahan buangan", dd_q_en: "Separate waste materials",
        fill_q_bm: "Sisa toksik pertanian dan kilang boleh mencemarkan _______ jika tidak diurus.", fill_q_en: "Agricultural and factory toxic waste can pollute the _______ if unmanaged.",
        obs_q_bm: "Kertas dan tin ditanam dalam tanah selama sebulan.", obs_q_en: "Paper and tin buried in soil for a month.", obs_ans_bm: "Kertas hancur (reput), tin kekal.", obs_ans_en: "Paper disintegrates (decays), tin remains.",
        exp_ana_q_bm: "Kesan pembakaran terbuka bahan plastik.", exp_ana_q_en: "Effect of open burning of plastic materials.", exp_ana_ans_bm: "Membebaskan gas beracun, udara tercemar.", exp_ana_ans_en: "Releases toxic gases, air polluted.",
        graph_q_bm: "peningkatan jumlah sampah?", graph_q_en: "increase in garbage amount?", graph_ans_bm: "Menyebabkan masalah tapak pelupusan", graph_ans_en: "Causes landfill problems",
        table_q_bm: "warna tong kitar semula?", table_q_en: "recycle bin colors?", table_ans_bm: "Biru (kertas), Coklat (kaca), Jingga (plastik/logam)", table_ans_en: "Blue (paper), Brown (glass), Orange (plastic/metal)",
        kbat_q_bm: "Bagaimanakah sisa makanan rumah boleh dikitar semula dan memberi manfaat?", kbat_q_en: "How can household food waste be recycled and beneficial?", kbat_ans_bm: "Jadikan kompos untuk dijadikan baja organik bagi tumbuhan.", kbat_ans_en: "Turn into compost to be used as organic fertilizer for plants.",
        stem_q_bm: "Reka pasu dari botol.", stem_q_en: "Design a pot from a bottle.", stem_ans_bm: "Guna semula botol plastik.", stem_ans_en: "Reuse plastic bottles.",
        real_q_bm: "Beli-belah di pasar raya.", real_q_en: "Shopping at the supermarket.", real_ans_bm: "Bawa beg kain sendiri (Kurangkan plastik).", real_ans_en: "Bring own cloth bag (Reduce plastic).",
        game_q_bm: "Asingkan sampah ke tong.", game_q_en: "Sort trash into bins.", svg: "svg_y6_waste"
    }
];

const f_t9 = [
    {
        q_bm: "Gerhana Matahari berlaku apabila kedudukan...", q_en: "A Solar Eclipse occurs when the position is...",
        correct_bm: "Bulan berada sebaris di antara Matahari dan Bumi", wrong1_bm: "Bumi berada sebaris di antara Matahari dan Bulan", wrong2_bm: "Matahari berada di antara Bumi dan Bulan", wrong3_bm: "Bintang terlindung oleh awan",
        correct_en: "Moon is aligned between the Sun and Earth", wrong1_en: "Earth is aligned between the Sun and Moon", wrong2_en: "Sun is between Earth and Moon", wrong3_en: "Stars are hidden by clouds",
        tf_true_bm: "Semasa Gerhana Bulan, bayang-bayang Bumi jatuh pada permukaan Bulan.", tf_true_en: "During a Lunar Eclipse, Earth's shadow falls on the Moon's surface.",
        tf_false_bm: "Galaksi Bima Sakti berbentuk bujur.", tf_false_en: "The Milky Way galaxy is oval shaped.",
        exp_bm: "Gerhana Matahari: Matahari - Bulan - Bumi. Gerhana Bulan: Matahari - Bumi - Bulan.", exp_en: "Solar Eclipse: Sun - Moon - Earth. Lunar Eclipse: Sun - Earth - Moon.",
        exp_false_bm: "Bima Sakti (Milky Way) berbentuk pilin (spiral).", exp_false_en: "The Milky Way is spiral shaped.",
        hint_bm: "Bulan menghalang cahaya.", hint_en: "Moon blocks the light.",
        match_q_bm: "Kejadian Gerhana", match_q_en: "Eclipse Occurrences", match_opt1_bm: "Gerhana Matahari - Siang hari", match_opt2_bm: "Gerhana Bulan - Malam hari", match_opt1_en: "Solar Eclipse - Daytime", match_opt2_en: "Lunar Eclipse - Nighttime",
        label_q_bm: "Kedudukan gerhana matahari", label_q_en: "Solar eclipse position", dd_q_bm: "Susun planet", dd_q_en: "Arrange planets",
        fill_q_bm: "Kita tinggal di dalam Sistem Suria yang terletak di galaksi _______.", fill_q_en: "We live in the Solar System located in the _______ galaxy.",
        obs_q_bm: "Cahaya matahari menjadi gelap secara beransur-ansur pada waktu tengah hari.", obs_q_en: "Sunlight gradually darkens during midday.", obs_ans_bm: "Gerhana Matahari penuh sedang berlaku.", obs_ans_en: "A total Solar Eclipse is occurring.",
        exp_ana_q_bm: "Melihat Gerhana Matahari terus ke mata.", exp_ana_q_en: "Looking at Solar Eclipse directly with eyes.", exp_ana_ans_bm: "Merbahaya, boleh membutakan mata. Guna cermin khas.", exp_ana_ans_en: "Dangerous, can blind eyes. Use special glasses.",
        graph_q_bm: "tempoh masa gerhana?", graph_q_en: "eclipse duration?", graph_ans_bm: "Gerhana Matahari berlaku beberapa minit sahaja", graph_ans_en: "Solar Eclipse lasts only a few minutes",
        table_q_bm: "bentuk galaksi?", table_q_en: "galaxy shapes?", table_ans_bm: "Pilin, elips, tidak seragam", table_ans_en: "Spiral, elliptical, irregular",
        kbat_q_bm: "Mengapakah gerhana Bulan berlaku lebih lama daripada gerhana Matahari?", kbat_q_en: "Why does a lunar eclipse last longer than a solar eclipse?", kbat_ans_bm: "Kerana bayang-bayang Bumi (umbra) adalah jauh lebih besar daripada bayang-bayang Bulan.", kbat_ans_en: "Because Earth's shadow (umbra) is much larger than the Moon's shadow.",
        stem_q_bm: "Model gerhana.", stem_q_en: "Eclipse model.", stem_ans_bm: "Susun lampu, bola pingpong dan glob.", stem_ans_en: "Arrange lamp, ping-pong ball and globe.",
        real_q_bm: "Menyaksikan gerhana matahari.", real_q_en: "Watching a solar eclipse.", real_ans_bm: "Gunakan teleskop bertapis solar.", real_ans_en: "Use a solar-filtered telescope.",
        game_q_bm: "Susun fasa gerhana.", game_q_en: "Arrange eclipse phases.", svg: "svg_y6_eclipse_galaxy"
    }
];

const f_t10 = [
    {
        q_bm: "Apakah dua faktor yang mempengaruhi kestabilan objek?", q_en: "What two factors affect the stability of an object?",
        correct_bm: "Luas tapak dan kedudukan pusat graviti (ketinggian)", wrong1_bm: "Bentuk dan warna", wrong2_bm: "Jenis bahan dan harga", wrong3_bm: "Kelajuan dan daya",
        correct_en: "Base area and position of center of gravity (height)", wrong1_en: "Shape and color", wrong2_en: "Type of material and price", wrong3_en: "Speed and force",
        tf_true_bm: "Objek yang rendah lebih stabil daripada objek yang tinggi.", tf_true_en: "A low object is more stable than a high object.",
        tf_false_bm: "Kekuatan struktur bangunan bergantung kepada warna cat.", tf_false_en: "The strength of a building structure depends on paint color.",
        exp_bm: "Lebih luas tapak dan lebih rendah pusat graviti, objek lebih stabil.", exp_en: "Wider base area and lower center of gravity, the object is more stable.",
        exp_false_bm: "Kekuatan bergantung kepada jenis bahan binaan dan bentuk struktur (seperti lengkungan).", exp_false_en: "Strength depends on material type and structure shape (like arches).",
        hint_bm: "Tidak mudah tumbang.", hint_en: "Not easily falling over.",
        match_q_bm: "Faktor Struktur", match_q_en: "Structural Factors", match_opt1_bm: "Kestabilan - Luas tapak", match_opt2_bm: "Kekuatan - Jenis bahan binaan", match_opt1_en: "Stability - Base area", match_opt2_en: "Strength - Building material type",
        label_q_bm: "Pusat graviti", label_q_en: "Center of gravity", dd_q_bm: "Susun objek mengikut kestabilan", dd_q_en: "Sort objects by stability",
        fill_q_bm: "Struktur jambatan berbentuk _______ adalah sangat kuat menampung beban.", fill_q_en: "An _______ shaped bridge structure is very strong at holding loads.",
        obs_q_bm: "Dua botol ditiup kipas: satu kosong, satu berisi air separuh.", obs_q_en: "Two bottles blown by fan: one empty, one half-filled with water.", obs_ans_bm: "Botol kosong tumbang dahulu (kurang stabil).", obs_ans_en: "Empty bottle falls first (less stable).",
        exp_ana_q_bm: "Kaji bentuk silinder vs segi empat penyokong.", exp_ana_q_en: "Study cylinder vs square pillar shape.", exp_ana_ans_bm: "Silinder menampung beban lebih berat (lebih kuat).", exp_ana_ans_en: "Cylinder holds heavier loads (stronger).",
        graph_q_bm: "ketinggian vs kestabilan?", graph_q_en: "height vs stability?", graph_ans_bm: "Semakin tinggi, semakin kurang stabil", graph_ans_en: "Higher means less stable",
        table_q_bm: "bahan tahan karat dan kuat?", table_q_en: "rust-resistant and strong material?", table_ans_bm: "Keluli / Besi aloi", table_ans_en: "Steel / Iron alloy",
        kbat_q_bm: "Mengapakah zirafah mengangkangkan kakinya ketika meminum air di sungai?", kbat_q_en: "Why does a giraffe spread its legs when drinking water at a river?", kbat_ans_bm: "Untuk meluaskan luas tapak dan merendahkan pusat graviti supaya lebih stabil dan tidak tumbang.", kbat_ans_en: "To increase base area and lower center of gravity so it is more stable and won't fall.",
        stem_q_bm: "Bina jambatan straw.", stem_q_en: "Build a straw bridge.", stem_ans_bm: "Gunakan bentuk segitiga untuk kekuatan.", stem_ans_en: "Use triangle shapes for strength.",
        real_q_bm: "Membawa barang banyak di belakang motosikal.", real_q_en: "Carrying many items on a motorcycle back.", real_ans_bm: "Bahaya, merendahkan kestabilan (pusat graviti berubah).", real_ans_en: "Dangerous, lowers stability (center of gravity changed).",
        game_q_bm: "Bina menara blok stabil.", game_q_en: "Build a stable block tower.", svg: "svg_y6_stability"
    }
];

generateTopicData(1, "Inkuiri Dalam Sains", "Kemahiran Saintifik", "KPS", "1.1 KPS", "1.1.1 - 1.1.12", "Mengaplikasikan kemahiran saintifik menyelesaikan masalah.", "y6_kemahiran_saintifik", f_t1);
generateTopicData(2, "Sains Hayat", "Manusia", "Sistem Saraf", "2.1 Sistem Saraf", "2.1.1", "Memahami fungsi sistem saraf manusia.", "y6_sistem_saraf", f_t2);
generateTopicData(3, "Sains Hayat", "Mikroorganisma", "Proses Hidup Mikrob", "3.1 Mikroorganisma", "3.1.1", "Mengkaji jenis, kesan dan proses hidup mikroorganisma.", "y6_mikroorganisma", f_t3);
generateTopicData(4, "Sains Hayat", "Interaksi Antara Hidupan", "Simbiosis dan Persaingan", "4.1 Interaksi", "4.1.1", "Memahami interaksi, persaingan dan simbiosis hidupan.", "y6_interaksi", f_t4);
generateTopicData(5, "Sains Hayat", "Pemeliharaan dan Pemuliharaan", "Kemandirian Spesies", "5.1 Ancaman Kepupusan", "5.1.1", "Menyedari kepentingan menjaga alam semula jadi dari pupus.", "y6_pemeliharaan", f_t5);
generateTopicData(6, "Sains Fizikal", "Daya dan Kelajuan", "Daya Geseran, Kelajuan", "6.1 Daya, 7.1 Kelajuan", "6.1.1, 7.1.1", "Mengkaji kesan daya dan kelajuan objek bergerak.", "y6_daya_kelajuan", f_t6);
generateTopicData(7, "Sains Bahan", "Pengawetan Makanan", "Kaedah Pengawetan", "8.1 Pengawetan Makanan", "8.1.1", "Mengkaji pelbagai kaedah pengawetan dan tujuannya.", "y6_pengawetan", f_t7);
generateTopicData(8, "Sains Bahan", "Bahan Buangan", "Pengurusan Sampah", "9.1 Pengurusan Bahan Buangan", "9.1.1", "Memahami jenis bahan buangan dan pengurusannya lestari.", "y6_bahan_buangan", f_t8);
generateTopicData(9, "Bumi dan Angkasa", "Gerhana dan Galaksi", "Gerhana Matahari/Bulan, Bima Sakti", "10.1 Gerhana, 11.1 Galaksi", "10.1.1, 11.1.1", "Memahami fenomena gerhana dan mengenali galaksi kita.", "y6_gerhana_galaksi", f_t9);
generateTopicData(10, "Teknologi dan Kehidupan Lestari", "Kestabilan dan Kekuatan", "Reka Bentuk Binaan", "12.1 Kestabilan, Kekuatan", "12.1.1", "Memahami konsep asas membina struktur yang kuat dan stabil.", "y6_kestabilan", f_t10);

console.log("ALL YEAR 6 REAL DATA GENERATED.");
