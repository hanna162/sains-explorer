const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public/interactive_engine/year1');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function generateTopicData(tNum, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective, tag, facts) {
    const items = [];
    let idCounter = 1;
    
    const addItem = (type, q_bm, q_en, opt_bm, opt_en, ans, exp_bm, exp_en, hint_bm, hint_en, svg, diff, bloom, pbd, kbat) => {
        items.push({
            id: `IE_Y1_T${tNum}_${type.toUpperCase()}_${String(idCounter++).padStart(3, '0')}`,
            year: 1, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective,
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
    
    fs.writeFileSync(path.join(dir, `ie_y1_t${tNum}_${tag}.json`), JSON.stringify(items, null, 2));
    console.log(`Generated Topic ${tNum}: ${items.length} items`);
}

// ---------------------------------------------------------
// DATASETS (At least 3 facts per topic to cycle through)
// ---------------------------------------------------------

const f_t1 = [
    {
        q_bm: "Deria apakah yang digunakan untuk membezakan warna lampu isyarat?", q_en: "What sense is used to differentiate traffic light colors?",
        correct_bm: "Penglihatan", wrong1_bm: "Pendengaran", wrong2_bm: "Bau", wrong3_bm: "Rasa",
        correct_en: "Sight", wrong1_en: "Hearing", wrong2_en: "Smell", wrong3_en: "Taste",
        tf_true_bm: "Kita menggunakan mata untuk melihat.", tf_true_en: "We use eyes to see.",
        tf_false_bm: "Kita menggunakan hidung untuk melihat.", tf_false_en: "We use nose to see.",
        exp_bm: "Mata ialah organ untuk penglihatan.", exp_en: "Eyes are the organ for sight.",
        exp_false_bm: "Salah, hidung untuk bau.", exp_false_en: "False, nose is for smell.",
        hint_bm: "Gunakan mata.", hint_en: "Use eyes.",
        match_q_bm: "Organ dan deria", match_q_en: "Organ and sense", match_opt1_bm: "Mata - Penglihatan", match_opt2_bm: "Hidung - Bau", match_opt1_en: "Eyes - Sight", match_opt2_en: "Nose - Smell",
        label_q_bm: "Mata", label_q_en: "Eye", dd_q_bm: "Letakkan deria pada organ.", dd_q_en: "Place the sense on the organ.",
        fill_q_bm: "Saya _______ dengan mata.", fill_q_en: "I _______ with eyes.",
        obs_q_bm: "Apakah yang anda nampak?", obs_q_en: "What do you see?", obs_ans_bm: "Warna hijau.", obs_ans_en: "Green color.",
        exp_ana_q_bm: "Dalam bilik gelap, bolehkah kita melihat?", exp_ana_q_en: "In a dark room, can we see?", exp_ana_ans_bm: "Tidak, perlukan cahaya.", exp_ana_ans_en: "No, light is needed.",
        graph_q_bm: "warna manakah paling terang?", graph_q_en: "which color is brightest?", graph_ans_bm: "Kuning", graph_ans_en: "Yellow",
        table_q_bm: "organ apakah paling banyak digunakan?", table_q_en: "which organ is used the most?", table_ans_bm: "Mata", table_ans_en: "Eyes",
        kbat_q_bm: "Mengapa orang buta menggunakan tongkat?", kbat_q_en: "Why do blind people use canes?", kbat_ans_bm: "Untuk mengesan halangan kerana tidak nampak.", kbat_ans_en: "To detect obstacles as they can't see.",
        stem_q_bm: "Bina alat untuk melihat jauh.", stem_q_en: "Build a tool to see far.", stem_ans_bm: "Teleskop", stem_ans_en: "Telescope",
        real_q_bm: "Digunakan semasa melintas jalan.", real_q_en: "Used when crossing road.", real_ans_bm: "Melihat kiri dan kanan.", real_ans_en: "Look left and right.",
        game_q_bm: "Cari padanan organ.", game_q_en: "Find organ match.", svg: "svg_eye"
    },
    {
        q_bm: "Apakah organ yang mengesan bunyi loceng?", q_en: "What organ detects the bell sound?",
        correct_bm: "Telinga", wrong1_bm: "Mata", wrong2_bm: "Hidung", wrong3_bm: "Lidah",
        correct_en: "Ears", wrong1_en: "Eyes", wrong2_en: "Nose", wrong3_en: "Tongue",
        tf_true_bm: "Telinga mengesan bunyi.", tf_true_en: "Ears detect sound.", tf_false_bm: "Lidah mengesan bunyi.", tf_false_en: "Tongue detects sound.",
        exp_bm: "Telinga ialah organ pendengaran.", exp_en: "Ears are the organ of hearing.", exp_false_bm: "Lidah untuk merasa.", exp_false_en: "Tongue is for taste.",
        hint_bm: "Dengar bunyi.", hint_en: "Hear sounds.",
        match_q_bm: "Bunyi dan deria", match_q_en: "Sound and sense", match_opt1_bm: "Loceng - Pendengaran", match_opt2_bm: "Epal - Penglihatan", match_opt1_en: "Bell - Hearing", match_opt2_en: "Apple - Sight",
        label_q_bm: "Telinga", label_q_en: "Ear", dd_q_bm: "Letak pada telinga", dd_q_en: "Drop on ear",
        fill_q_bm: "Saya mendengar muzik menggunakan _______.", fill_q_en: "I listen to music using _______.",
        obs_q_bm: "Apakah bunyi yang didengar?", obs_q_en: "What sound is heard?", obs_ans_bm: "Kuat", obs_ans_en: "Loud",
        exp_ana_q_bm: "Jika telinga ditutup?", exp_ana_q_en: "If ears are covered?", exp_ana_ans_bm: "Bunyi perlahan.", exp_ana_ans_en: "Soft sound.",
        graph_q_bm: "bunyi manakah paling kuat?", graph_q_en: "which sound is loudest?", graph_ans_bm: "Guruh", graph_ans_en: "Thunder",
        table_q_bm: "haiwan mana bunyi paling kuat?", table_q_en: "which animal is loudest?", table_ans_bm: "Singa", table_ans_en: "Lion",
        kbat_q_bm: "Mengapa bunyi siren ambulans kuat?", kbat_q_en: "Why is ambulance siren loud?", kbat_ans_bm: "Supaya kereta lain dengar dari jauh.", kbat_ans_en: "So other cars hear from afar.",
        stem_q_bm: "Bina alat menguatkan bunyi.", stem_q_en: "Build a sound amplifier.", stem_ans_bm: "Corong", stem_ans_en: "Funnel",
        real_q_bm: "Apabila telefon berbunyi.", real_q_en: "When phone rings.", real_ans_bm: "Guna telinga untuk dengar.", real_ans_en: "Use ears to hear.",
        game_q_bm: "Padankan bunyi", game_q_en: "Match sound", svg: "svg_ear"
    }
];

const f_t2 = [
    {
        q_bm: "Apakah tindakan yang betul di Bilik Sains?", q_en: "What is the correct action in the Science Room?",
        correct_bm: "Beratur sebelum masuk.", wrong1_bm: "Berlari di dalam.", wrong2_bm: "Makan.", wrong3_bm: "Bermain.",
        correct_en: "Line up before entering.", wrong1_en: "Run inside.", wrong2_en: "Eat.", wrong3_en: "Play.",
        tf_true_bm: "Kita mesti mematuhi arahan guru.", tf_true_en: "We must obey teacher's instructions.", tf_false_bm: "Boleh makan di bilik sains.", tf_false_en: "Can eat in science room.",
        exp_bm: "Keselamatan sangat penting.", exp_en: "Safety is very important.", exp_false_bm: "Bahaya jika makan di bilik sains.", exp_false_en: "Dangerous to eat in science room.",
        hint_bm: "Ikut arahan guru.", hint_en: "Follow teacher.",
        match_q_bm: "Peraturan", match_q_en: "Rules", match_opt1_bm: "Betul - Beratur", match_opt2_bm: "Salah - Berlari", match_opt1_en: "Correct - Line up", match_opt2_en: "Wrong - Run",
        label_q_bm: "Tindakan betul", label_q_en: "Correct action", dd_q_bm: "Letak pada yang betul", dd_q_en: "Drop on correct",
        fill_q_bm: "_______ tangan selepas eksperimen.", fill_q_en: "_______ hands after experiment.",
        obs_q_bm: "Apa berlaku jika berlari?", obs_q_en: "What happens if running?", obs_ans_bm: "Boleh jatuh dan cedera.", obs_ans_en: "Can fall and get hurt.",
        exp_ana_q_bm: "Kenapa dilarang buang sampah dalam sinki?", exp_ana_q_en: "Why is throwing trash in sink forbidden?", exp_ana_ans_bm: "Sinki tersumbat.", exp_ana_ans_en: "Sink gets clogged.",
        graph_q_bm: "kemalangan paling kerap?", graph_q_en: "most frequent accident?", graph_ans_bm: "Kaca pecah", graph_ans_en: "Broken glass",
        table_q_bm: "peralatan rosak?", table_q_en: "broken equipment?", table_ans_bm: "Bikar", table_ans_en: "Beaker",
        kbat_q_bm: "Bagaimana mengelakkan kebakaran di bilik sains?", kbat_q_en: "How to avoid fire in science room?", kbat_ans_bm: "Hati-hati dengan api.", kbat_ans_en: "Be careful with fire.",
        stem_q_bm: "Reka tanda amaran.", stem_q_en: "Design warning sign.", stem_ans_bm: "Poster Keselamatan", stem_ans_en: "Safety Poster",
        real_q_bm: "Jika baju terkena asid?", real_q_en: "If shirt gets acid?", real_ans_bm: "Bilas dengan air.", real_ans_en: "Rinse with water.",
        game_q_bm: "Padankan tindakan.", game_q_en: "Match action.", svg: "svg_safety"
    }
];

const f_t3 = [
    {
        q_bm: "Manakah antara berikut benda hidup?", q_en: "Which of the following is a living thing?",
        correct_bm: "Kucing", wrong1_bm: "Kereta", wrong2_bm: "Batu", wrong3_bm: "Kerusi",
        correct_en: "Cat", wrong1_en: "Car", wrong2_en: "Stone", wrong3_en: "Chair",
        tf_true_bm: "Benda hidup perlukan makanan.", tf_true_en: "Living things need food.", tf_false_bm: "Batu perlukan makanan.", tf_false_en: "Stone needs food.",
        exp_bm: "Haiwan dan tumbuhan adalah benda hidup.", exp_en: "Animals and plants are living things.", exp_false_bm: "Batu adalah benda bukan hidup.", exp_false_en: "Stone is a non-living thing.",
        hint_bm: "Bernafas dan membesar.", hint_en: "Breathes and grows.",
        match_q_bm: "Kumpulan", match_q_en: "Group", match_opt1_bm: "Hidup - Pokok", match_opt2_bm: "Bukan Hidup - Meja", match_opt1_en: "Living - Tree", match_opt2_en: "Non-living - Table",
        label_q_bm: "Benda hidup", label_q_en: "Living thing", dd_q_bm: "Asingkan objek.", dd_q_en: "Separate objects.",
        fill_q_bm: "Tumbuhan adalah benda _______.", fill_q_en: "Plants are _______ things.",
        obs_q_bm: "Perhatikan anak kucing.", obs_q_en: "Observe the kitten.", obs_ans_bm: "Ia membesar.", obs_ans_en: "It grows.",
        exp_ana_q_bm: "Jika pokok tak disiram?", exp_ana_q_en: "If plant is not watered?", exp_ana_ans_bm: "Ia mati.", exp_ana_ans_en: "It dies.",
        graph_q_bm: "ketinggian pokok bertambah.", graph_q_en: "plant height increases.", graph_ans_bm: "Pokok membesar", graph_ans_en: "Plant grows",
        table_q_bm: "ciri-ciri persamaan?", table_q_en: "similar features?", table_ans_bm: "Semua bernafas.", table_ans_en: "All breathe.",
        kbat_q_bm: "Kereta bergerak, adakah ia benda hidup?", kbat_q_en: "Cars move, are they living things?", kbat_ans_bm: "Tidak, ia tiada nyawa.", kbat_ans_en: "No, it has no life.",
        stem_q_bm: "Bina robot hidup?", stem_q_en: "Build living robot?", stem_ans_bm: "Robot bukan hidup.", stem_ans_en: "Robot is not living.",
        real_q_bm: "Menjaga haiwan peliharaan.", real_q_en: "Taking care of pets.", real_ans_bm: "Beri makan.", real_ans_en: "Give food.",
        game_q_bm: "Asingkan benda", game_q_en: "Separate things", svg: "svg_living"
    }
];

const f_t4 = [
    {
        q_bm: "Apakah deria yang menggunakan hidung?", q_en: "What sense uses the nose?",
        correct_bm: "Bau", wrong1_bm: "Rasa", wrong2_bm: "Sentuh", wrong3_bm: "Dengar",
        correct_en: "Smell", wrong1_en: "Taste", wrong2_en: "Touch", wrong3_en: "Hear",
        tf_true_bm: "Hidung digunakan untuk bernafas.", tf_true_en: "Nose is used to breathe.", tf_false_bm: "Hidung melihat warna.", tf_false_en: "Nose sees color.",
        exp_bm: "Hidung organ untuk bau.", exp_en: "Nose is the organ for smell.", exp_false_bm: "Mata yang melihat.", exp_false_en: "Eyes see.",
        hint_bm: "Bau wangi.", hint_en: "Sweet smell.",
        match_q_bm: "Deria Hidung", match_q_en: "Nose sense", match_opt1_bm: "Wangi - Bunga", match_opt2_bm: "Busuk - Sampah", match_opt1_en: "Fragrant - Flower", match_opt2_en: "Smelly - Trash",
        label_q_bm: "Hidung", label_q_en: "Nose", dd_q_bm: "Label hidung", dd_q_en: "Label nose",
        fill_q_bm: "Bunga ini berbau _______.", fill_q_en: "This flower smells _______.",
        obs_q_bm: "Pemerhatian terhadap minyak wangi.", obs_q_en: "Observation of perfume.", obs_ans_bm: "Berbau wangi.", obs_ans_en: "Smells fragrant.",
        exp_ana_q_bm: "Tutup hidung bila ada bau basuk.", exp_ana_q_en: "Close nose when there is bad smell.", exp_ana_ans_bm: "Boleh kurangkan bau.", exp_ana_ans_en: "Can reduce smell.",
        graph_q_bm: "bau yang paling disukai?", graph_q_en: "most liked smell?", graph_ans_bm: "Ayam goreng", graph_ans_en: "Fried chicken",
        table_q_bm: "benda berbau wangi?", table_q_en: "fragrant things?", table_ans_bm: "Sabun", table_ans_en: "Soap",
        kbat_q_bm: "Kenapa bau gas bahaya diletakkan bau busuk?", kbat_q_en: "Why is dangerous gas given a bad smell?", kbat_ans_bm: "Supaya kita perasan kebocoran.", kbat_ans_en: "So we notice leaks.",
        stem_q_bm: "Penyegar udara.", stem_q_en: "Air freshener.", stem_ans_bm: "Guna daun pandan.", stem_ans_en: "Use pandan leaves.",
        real_q_bm: "Menghidu makanan sebelum makan.", real_q_en: "Smelling food before eating.", real_ans_bm: "Elak makanan basi.", real_ans_en: "Avoid spoiled food.",
        game_q_bm: "Padan bau.", game_q_en: "Match smell.", svg: "svg_nose"
    }
];

const f_t5 = [
    {
        q_bm: "Haiwan manakah yang mempunyai tanduk?", q_en: "Which animal has horns?",
        correct_bm: "Rusa", wrong1_bm: "Kucing", wrong2_bm: "Ayam", wrong3_bm: "Ikan",
        correct_en: "Deer", wrong1_en: "Cat", wrong2_en: "Chicken", wrong3_en: "Fish",
        tf_true_bm: "Kerbau ada tanduk.", tf_true_en: "Buffalo has horns.", tf_false_bm: "Anjing ada tanduk.", tf_false_en: "Dog has horns.",
        exp_bm: "Tanduk untuk pertahanan.", exp_en: "Horns are for defense.", exp_false_bm: "Anjing tiada tanduk.", exp_false_en: "Dogs have no horns.",
        hint_bm: "Senjata di kepala.", hint_en: "Weapon on head.",
        match_q_bm: "Haiwan dan tanduk", match_q_en: "Animal and horn", match_opt1_bm: "Ada tanduk - Lembu", match_opt2_bm: "Tiada - Kucing", match_opt1_en: "Has horns - Cow", match_opt2_en: "None - Cat",
        label_q_bm: "Tanduk", label_q_en: "Horn", dd_q_bm: "Label bahagian haiwan.", dd_q_en: "Label animal parts.",
        fill_q_bm: "Lembu menggunakan _______ untuk mempertahankan diri.", fill_q_en: "Cows use _______ to defend themselves.",
        obs_q_bm: "Lihat kepala rusa.", obs_q_en: "Look at deer's head.", obs_ans_bm: "Tanduknya bercabang.", obs_ans_en: "Its horns branch.",
        exp_ana_q_bm: "Jika tanduk patah?", exp_ana_q_en: "If horn breaks?", exp_ana_ans_bm: "Sukar berlawan.", exp_ana_ans_en: "Hard to fight.",
        graph_q_bm: "haiwan bertanduk panjang?", graph_q_en: "animal with long horns?", graph_ans_bm: "Rusa", graph_ans_en: "Deer",
        table_q_bm: "kategori bertanduk?", table_q_en: "horned category?", table_ans_bm: "Kambing", table_ans_en: "Goat",
        kbat_q_bm: "Mengapa badak sumbu diburu?", kbat_q_en: "Why are rhinos hunted?", kbat_ans_bm: "Kerana sumbunya berharga.", kbat_ans_en: "Because its horn is valuable.",
        stem_q_bm: "Model haiwan.", stem_q_en: "Animal model.", stem_ans_bm: "Tanah liat.", stem_ans_en: "Clay.",
        real_q_bm: "Berhati-hati dengan haiwan bertanduk.", real_q_en: "Be careful with horned animals.", real_ans_bm: "Jaga jarak.", real_ans_en: "Keep distance.",
        game_q_bm: "Pilih haiwan.", game_q_en: "Choose animal.", svg: "svg_horn"
    }
];

const f_t6 = [
    {
        q_bm: "Bahagian pokok manakah yang menyerap air?", q_en: "Which part of the tree absorbs water?",
        correct_bm: "Akar", wrong1_bm: "Daun", wrong2_bm: "Batang", wrong3_bm: "Bunga",
        correct_en: "Root", wrong1_en: "Leaf", wrong2_en: "Stem", wrong3_en: "Flower",
        tf_true_bm: "Akar berada di bawah tanah.", tf_true_en: "Roots are underground.", tf_false_bm: "Daun berada di bawah tanah.", tf_false_en: "Leaves are underground.",
        exp_bm: "Akar menyerap air dan nutrien.", exp_en: "Roots absorb water and nutrients.", exp_false_bm: "Daun pada ranting.", exp_false_en: "Leaves are on branches.",
        hint_bm: "Dalam tanah.", hint_en: "In the soil.",
        match_q_bm: "Fungsi bahagian", match_q_en: "Part function", match_opt1_bm: "Akar - Serap air", match_opt2_bm: "Daun - Buat makanan", match_opt1_en: "Root - Absorb water", match_opt2_en: "Leaf - Make food",
        label_q_bm: "Akar", label_q_en: "Root", dd_q_bm: "Labelkan pokok.", dd_q_en: "Label the tree.",
        fill_q_bm: "_______ mencengkam tanah.", fill_q_en: "_______ grips the soil.",
        obs_q_bm: "Pokok dicabut.", obs_q_en: "Tree pulled out.", obs_ans_bm: "Kelihatan akar.", obs_ans_en: "Roots visible.",
        exp_ana_q_bm: "Pokok tiada akar.", exp_ana_q_en: "Tree without roots.", exp_ana_ans_bm: "Pokok akan mati.", exp_ana_ans_en: "Tree will die.",
        graph_q_bm: "akar paling panjang?", graph_q_en: "longest root?", graph_ans_bm: "Pokok besar", graph_ans_en: "Big tree",
        table_q_bm: "jenis akar?", table_q_en: "type of root?", table_ans_bm: "Tunjang", table_ans_en: "Tap root",
        kbat_q_bm: "Kenapa pokok bakau ada akar ceracak?", kbat_q_en: "Why mangrove has breathing roots?", kbat_ans_bm: "Untuk bernafas dalam lumpur.", kbat_ans_en: "To breathe in mud.",
        stem_q_bm: "Tanam pokok bawang.", stem_q_en: "Plant onion.", stem_ans_bm: "Akar tumbuh di bawah.", stem_ans_en: "Roots grow below.",
        real_q_bm: "Siram pokok.", real_q_en: "Water plants.", real_ans_bm: "Siram pada pangkal.", real_ans_en: "Water at base.",
        game_q_bm: "Bina pokok.", game_q_en: "Build a tree.", svg: "svg_root"
    }
];

const f_t7 = [
    {
        q_bm: "Magnet menarik objek yang diperbuat daripada?", q_en: "Magnets attract objects made of?",
        correct_bm: "Besi", wrong1_bm: "Plastik", wrong2_bm: "Kertas", wrong3_bm: "Kayu",
        correct_en: "Iron", wrong1_en: "Plastic", wrong2_en: "Paper", wrong3_en: "Wood",
        tf_true_bm: "Paku ditarik oleh magnet.", tf_true_en: "Nails are attracted by magnets.", tf_false_bm: "Pensel ditarik oleh magnet.", tf_false_en: "Pencil is attracted by magnet.",
        exp_bm: "Magnet hanya menarik bahan magnet.", exp_en: "Magnets only attract magnetic materials.", exp_false_bm: "Pensel bukan besi.", exp_false_en: "Pencil is not iron.",
        hint_bm: "Bahan logam.", hint_en: "Metal material.",
        match_q_bm: "Tarikan magnet", match_q_en: "Magnet attraction", match_opt1_bm: "Ditarik - Paku", match_opt2_bm: "Tidak - Pemadam", match_opt1_en: "Attracted - Nail", match_opt2_en: "Not - Eraser",
        label_q_bm: "Objek ditarik", label_q_en: "Attracted object", dd_q_bm: "Asingkan bahan.", dd_q_en: "Separate materials.",
        fill_q_bm: "Klip kertas diperbuat daripada _______.", fill_q_en: "Paper clips are made of _______.",
        obs_q_bm: "Dekatkan magnet pada pembaris plastik.", obs_q_en: "Bring magnet near plastic ruler.", obs_ans_bm: "Tidak ditarik.", obs_ans_en: "Not attracted.",
        exp_ana_q_bm: "Kekuatan magnet.", exp_ana_q_en: "Magnet strength.", exp_ana_ans_bm: "Kutub lebih kuat.", exp_ana_ans_en: "Poles are stronger.",
        graph_q_bm: "magnet tarik paling banyak klip?", graph_q_en: "magnet attracting most clips?", graph_ans_bm: "Magnet besar", graph_ans_en: "Large magnet",
        table_q_bm: "bahan magnet?", table_q_en: "magnetic material?", table_ans_bm: "Keluli", table_ans_en: "Steel",
        kbat_q_bm: "Bagaimana kutip jarum yang jatuh di permaidani?", kbat_q_en: "How to pick up needles on carpet?", kbat_ans_bm: "Guna magnet.", kbat_ans_en: "Use a magnet.",
        stem_q_bm: "Kereta magnet.", stem_q_en: "Magnet car.", stem_ans_bm: "Tolak kereta guna kutub sama.", stem_ans_en: "Push car using same poles.",
        real_q_bm: "Peti ais tertutup rapat.", real_q_en: "Fridge closes tightly.", real_ans_bm: "Getah pintu ada magnet.", real_ans_en: "Door seal has magnets.",
        game_q_bm: "Pilih objek ditarik.", game_q_en: "Choose attracted object.", svg: "svg_magnet"
    }
];

const f_t8 = [
    {
        q_bm: "Bahan manakah yang menyerap air?", q_en: "Which material absorbs water?",
        correct_bm: "Tuala", wrong1_bm: "Plastik", wrong2_bm: "Kaca", wrong3_bm: "Besi",
        correct_en: "Towel", wrong1_en: "Plastic", wrong2_en: "Glass", wrong3_en: "Iron",
        tf_true_bm: "Kapas menyerap air.", tf_true_en: "Cotton absorbs water.", tf_false_bm: "Baju hujan menyerap air.", tf_false_en: "Raincoat absorbs water.",
        exp_bm: "Bahan kain dan kapas menyerap air.", exp_en: "Fabric and cotton absorb water.", exp_false_bm: "Baju hujan kalis air.", exp_false_en: "Raincoats are waterproof.",
        hint_bm: "Bila basah ia berat.", hint_en: "When wet it gets heavy.",
        match_q_bm: "Penyerapan", match_q_en: "Absorption", match_opt1_bm: "Menyerap - Tisu", match_opt2_bm: "Kalis Air - Payung", match_opt1_en: "Absorbs - Tissue", match_opt2_en: "Waterproof - Umbrella",
        label_q_bm: "Bahan menyerap", label_q_en: "Absorbing material", dd_q_bm: "Kategorikan bahan.", dd_q_en: "Categorize materials.",
        fill_q_bm: "Kita guna _______ untuk mengelap tumpahan air.", fill_q_en: "We use _______ to wipe spilled water.",
        obs_q_bm: "Titis air pada cermin.", obs_q_en: "Drop water on mirror.", obs_ans_bm: "Air tidak diserap.", obs_ans_en: "Water not absorbed.",
        exp_ana_q_bm: "Tisu vs kertas, mana lebih cepat serap?", exp_ana_q_en: "Tissue vs paper, which absorbs faster?", exp_ana_ans_bm: "Tisu lebih cepat.", exp_ana_ans_en: "Tissue is faster.",
        graph_q_bm: "jumlah air diserap?", graph_q_en: "amount of water absorbed?", graph_ans_bm: "Span paling banyak", graph_ans_en: "Sponge most",
        table_q_bm: "objek kalis air?", table_q_en: "waterproof object?", table_ans_bm: "Khemah", table_ans_en: "Tent",
        kbat_q_bm: "Kenapa bumbung rumah tak guna kain?", kbat_q_en: "Why roof doesn't use cloth?", kbat_ans_bm: "Sebab kain serap air bocor.", kbat_ans_en: "Cloth absorbs water and leaks.",
        stem_q_bm: "Pembersih tumpahan.", stem_q_en: "Spill cleaner.", stem_ans_bm: "Span", stem_ans_en: "Sponge",
        real_q_bm: "Hujan turun.", real_q_en: "It's raining.", real_ans_bm: "Pakai payung kalis air.", real_ans_en: "Use waterproof umbrella.",
        game_q_bm: "Pilih objek kalis air.", game_q_en: "Choose waterproof object.", svg: "svg_absorb"
    }
];

const f_t9 = [
    {
        q_bm: "Bentuk muka bumi yang manakah sangat tinggi?", q_en: "Which landform is very tall?",
        correct_bm: "Gunung", wrong1_bm: "Lembah", wrong2_bm: "Pantai", wrong3_bm: "Tasik",
        correct_en: "Mountain", wrong1_en: "Valley", wrong2_en: "Beach", wrong3_en: "Lake",
        tf_true_bm: "Gunung lebih tinggi dari bukit.", tf_true_en: "Mountains are higher than hills.", tf_false_bm: "Laut ialah kawasan kering.", tf_false_en: "Sea is dry land.",
        exp_bm: "Gunung adalah kawasan tanah tinggi.", exp_en: "Mountains are high lands.", exp_false_bm: "Laut penuh air.", exp_false_en: "Sea is full of water.",
        hint_bm: "Ada puncak.", hint_en: "Has a peak.",
        match_q_bm: "Bentuk bumi", match_q_en: "Landform", match_opt1_bm: "Tinggi - Gunung", match_opt2_bm: "Air - Laut", match_opt1_en: "High - Mountain", match_opt2_en: "Water - Sea",
        label_q_bm: "Gunung", label_q_en: "Mountain", dd_q_bm: "Label peta.", dd_q_en: "Label map.",
        fill_q_bm: "Air sungai mengalir ke _______.", fill_q_en: "River water flows to _______.",
        obs_q_bm: "Bentuk pantai.", obs_q_en: "Beach shape.", obs_ans_bm: "Ada pasir tepi laut.", obs_ans_en: "Has sand by the sea.",
        exp_ana_q_bm: "Aliran air.", exp_ana_q_en: "Water flow.", exp_ana_ans_bm: "Air turun dari bukit.", exp_ana_ans_en: "Water flows down from hill.",
        graph_q_bm: "ketinggian tempat?", graph_q_en: "place height?", graph_ans_bm: "Gunung Kinabalu", graph_ans_en: "Mount Kinabalu",
        table_q_bm: "ciri-ciri tasik?", table_q_en: "lake features?", table_ans_bm: "Air dikelilingi daratan.", table_ans_en: "Water surrounded by land.",
        kbat_q_bm: "Kenapa rumah di bukit lebih sejuk?", kbat_q_en: "Why houses on hills are cooler?", kbat_ans_bm: "Kawasan tinggi suhu rendah.", kbat_ans_en: "High altitude has low temperature.",
        stem_q_bm: "Model gunung berapi.", stem_q_en: "Volcano model.", stem_ans_bm: "Guna tanah liat.", stem_ans_en: "Use clay.",
        real_q_bm: "Bercuti di pantai.", real_q_en: "Holiday at beach.", real_ans_bm: "Main pasir.", real_ans_en: "Play with sand.",
        game_q_bm: "Padan nama.", game_q_en: "Match name.", svg: "svg_mountain"
    }
];

const f_t10 = [
    {
        q_bm: "Bentuk asas apakah yang mempunyai permukaan bulat?", q_en: "Which basic shape has a round surface?",
        correct_bm: "Sfera", wrong1_bm: "Kubus", wrong2_bm: "Piramid", wrong3_bm: "Prisma",
        correct_en: "Sphere", wrong1_en: "Cube", wrong2_en: "Pyramid", wrong3_en: "Prism",
        tf_true_bm: "Bola berbentuk sfera.", tf_true_en: "A ball is spherical.", tf_false_bm: "Buku berbentuk sfera.", tf_false_en: "A book is spherical.",
        exp_bm: "Sfera adalah bentuk bongkah bulat.", exp_en: "Sphere is a round 3D shape.", exp_false_bm: "Buku berbentuk kuboid.", exp_false_en: "Book is a cuboid.",
        hint_bm: "Macam bola.", hint_en: "Like a ball.",
        match_q_bm: "Bentuk", match_q_en: "Shape", match_opt1_bm: "Sfera - Bola", match_opt2_bm: "Kubus - Dadu", match_opt1_en: "Sphere - Ball", match_opt2_en: "Cube - Dice",
        label_q_bm: "Bongkah asas", label_q_en: "Basic shape", dd_q_bm: "Asingkan bongkah.", dd_q_en: "Separate shapes.",
        fill_q_bm: "Tayar kereta berbentuk _______.", fill_q_en: "Car tires are _______ shaped.",
        obs_q_bm: "Objek bergolek.", obs_q_en: "Rolling object.", obs_ans_bm: "Objek sfera bergolek.", obs_ans_en: "Spherical object rolls.",
        exp_ana_q_bm: "Bina menara tinggi.", exp_ana_q_en: "Build tall tower.", exp_ana_ans_bm: "Guna kubus lebih kukuh.", exp_ana_ans_en: "Using cubes is sturdier.",
        graph_q_bm: "bilangan permukaan?", graph_q_en: "number of faces?", graph_ans_bm: "Kubus ada 6", graph_ans_en: "Cube has 6",
        table_q_bm: "ciri piramid?", table_q_en: "pyramid feature?", table_ans_bm: "Ada puncak tajam.", table_ans_en: "Has a sharp peak.",
        kbat_q_bm: "Kenapa tayar tidak berbentuk kubus?", kbat_q_en: "Why aren't tires cube-shaped?", kbat_ans_bm: "Kerana tayar perlu bergolek licin.", kbat_ans_en: "Because tires need to roll smoothly.",
        stem_q_bm: "Bina jambatan.", stem_q_en: "Build a bridge.", stem_ans_bm: "Guna prisma dan kuboid.", stem_ans_en: "Use prisms and cuboids.",
        real_q_bm: "Menyusun bata.", real_q_en: "Arranging bricks.", real_ans_bm: "Bata berbentuk kuboid.", real_ans_en: "Bricks are cuboids.",
        game_q_bm: "Padankan bentuk.", game_q_en: "Match shapes.", svg: "svg_shapes"
    }
];

generateTopicData(1, "Inkuiri Dalam Sains", "Kemahiran Saintifik", "Memerhati dan Berkomunikasi", "1.1 Kemahiran Proses Sains", "1.1.1 Memerhati, 1.1.2 Berkomunikasi", "Menggunakan deria untuk memerhati dan merekod maklumat.", "kemahiran_saintifik", f_t1);
generateTopicData(2, "Inkuiri Dalam Sains", "Peraturan Bilik Sains", "Mematuhi Peraturan Bilik Sains", "2.1 Peraturan Bilik Sains", "2.1.1 Mematuhi peraturan bilik sains", "Menyatakan dan mematuhi peraturan bilik sains.", "peraturan_biliksains", f_t2);
generateTopicData(3, "Sains Hayat", "Benda Hidup dan Benda Bukan Hidup", "Ciri-ciri Benda Hidup", "3.1 Benda Hidup dan Benda Bukan Hidup", "3.1.1 Membanding dan membezakan benda hidup dan benda bukan hidup", "Membezakan benda hidup dan benda bukan hidup.", "benda_hidup", f_t3);
generateTopicData(4, "Sains Hayat", "Manusia", "Deria Manusia", "4.1 Deria Manusia", "4.1.1 Kenal pasti bahagian tubuh", "Mengetahui tentang deria dan organ manusia.", "manusia", f_t4);
generateTopicData(5, "Sains Hayat", "Haiwan", "Bahagian Tubuh Haiwan", "5.1 Bahagian Tubuh Haiwan", "5.1.1 Mengenal pasti bahagian tubuh haiwan", "Mengenal pasti bahagian tubuh pada haiwan yang berbeza.", "haiwan", f_t5);
generateTopicData(6, "Sains Hayat", "Tumbuhan", "Bahagian Tumbuhan", "6.1 Bahagian Tumbuhan", "6.1.1 Mengenal pasti bahagian tumbuhan", "Mengenal bahagian utama tumbuhan (daun, bunga, batang, akar).", "tumbuhan", f_t6);
generateTopicData(7, "Sains Fizikal", "Magnet", "Bentuk Magnet", "7.1 Magnet", "7.1.1 Mengenal pasti bentuk magnet", "Mengenal pelbagai bentuk magnet dan tindakannya.", "magnet", f_t7);
generateTopicData(8, "Sains Bahan", "Penyerapan", "Bahan Menyerap Air", "8.1 Penyerapan", "8.1.1 Mengenal pasti bahan menyerap air", "Mengelaskan bahan yang menyerap air dan tidak menyerap air.", "penyerapan", f_t8);
generateTopicData(9, "Bumi dan Angkasa", "Bumi", "Bentuk Muka Bumi", "9.1 Bentuk Muka Bumi", "9.1.1 Mengenal pasti bentuk muka bumi", "Mengetahui bentuk muka bumi seperti gunung, bukit, laut, dsb.", "bumi", f_t9);
generateTopicData(10, "Teknologi dan Kehidupan Lestari", "Asas Bina", "Bentuk Asas", "10.1 Binaan Asas", "10.1.1 Mengenal pasti bentuk asas", "Mengenal pasti bentuk asas seperti kubus, kuboid, piramid.", "asas_bina", f_t10);

console.log("ALL REAL DATA GENERATED.");
