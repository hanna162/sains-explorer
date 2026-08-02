const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public/interactive_engine/year4');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function generateTopicData(tNum, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective, tag, facts) {
    const items = [];
    let idCounter = 1;
    
    const addItem = (type, q_bm, q_en, opt_bm, opt_en, ans, exp_bm, exp_en, hint_bm, hint_en, svg, diff, bloom, pbd, kbat) => {
        items.push({
            id: `IE_Y4_T${tNum}_${type.toUpperCase()}_${String(idCounter++).padStart(3, '0')}`,
            year: 4, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective,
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
    
    fs.writeFileSync(path.join(dir, `ie_y4_t${tNum}_${tag}.json`), JSON.stringify(items, null, 2));
    console.log(`Generated Topic ${tNum}: ${items.length} items`);
}

// DATASETS FOR YEAR 4

const f_t1 = [
    {
        q_bm: "Kemahiran apakah yang menggunakan alat radas dengan betul?", q_en: "Which skill uses apparatus correctly?",
        correct_bm: "Kemahiran manipulatif", wrong1_bm: "Memerhati", wrong2_bm: "Mengelas", wrong3_bm: "Meramal",
        correct_en: "Manipulative skill", wrong1_en: "Observing", wrong2_en: "Classifying", wrong3_en: "Predicting",
        tf_true_bm: "Kita mesti menyimpan alat radas yang telah dicuci di tempat yang betul.", tf_true_en: "We must store cleaned apparatus in the correct place.",
        tf_false_bm: "Pemerhatian hanya dilakukan menggunakan mata.", tf_false_en: "Observation is only done using eyes.",
        exp_bm: "Pemerhatian melibatkan semua deria, manakala kemahiran manipulatif melibatkan pengendalian radas.", exp_en: "Observation involves all senses, while manipulative skills involve handling apparatus.",
        exp_false_bm: "Pemerhatian melibatkan 5 deria.", exp_false_en: "Observation involves 5 senses.",
        hint_bm: "Cara mengendalikan bahan.", hint_en: "How to handle materials.",
        match_q_bm: "Kemahiran Saintifik", match_q_en: "Scientific Skills", match_opt1_bm: "Mengukur - Guna pembaris", match_opt2_bm: "Manipulatif - Cuci radas", match_opt1_en: "Measuring - Use ruler", match_opt2_en: "Manipulative - Wash apparatus",
        label_q_bm: "Kemahiran Proses Sains", label_q_en: "Science Process Skills", dd_q_bm: "Padankan kemahiran", dd_q_en: "Match skills",
        fill_q_bm: "Melakar spesimen dengan betul adalah contoh kemahiran _______.", fill_q_en: "Sketching specimens correctly is an example of _______ skill.",
        obs_q_bm: "Murid melukis daun keladi.", obs_q_en: "Student draws a taro leaf.", obs_ans_bm: "Melakar spesimen dengan tepat.", obs_ans_en: "Sketching specimen accurately.",
        exp_ana_q_bm: "Mengapa spesimen mesti dikendalikan dengan cermat?", exp_ana_q_en: "Why must specimens be handled carefully?", exp_ana_ans_bm: "Supaya tidak rosak atau mencederakan kita.", exp_ana_ans_en: "So they are not damaged or hurt us.",
        graph_q_bm: "bilangan daun luruh?", graph_q_en: "number of fallen leaves?", graph_ans_bm: "Boleh diukur dan direkod", graph_ans_en: "Can be measured and recorded",
        table_q_bm: "data suhu air?", table_q_en: "water temperature data?", table_ans_bm: "Gunakan termometer", table_ans_en: "Use a thermometer",
        kbat_q_bm: "Apakah kesan jika kita tidak membuang sisa eksperimen dengan betul?", kbat_q_en: "What is the effect if we don't dispose of experiment waste properly?", kbat_ans_bm: "Boleh mencemarkan alam dan membahayakan keselamatan.", kbat_ans_en: "Can pollute the environment and endanger safety.",
        stem_q_bm: "Bina carta alir kerja.", stem_q_en: "Build a workflow chart.", stem_ans_bm: "Susun langkah eksperimen", stem_ans_en: "Arrange experiment steps",
        real_q_bm: "Membersihkan bilik sains.", real_q_en: "Cleaning the science room.", real_ans_bm: "Simpan radas dengan kemas.", real_ans_en: "Store apparatus neatly.",
        game_q_bm: "Pilih radas yang betul.", game_q_en: "Choose the correct apparatus.", svg: "svg_y4_skills"
    }
];

const f_t2 = [
    {
        q_bm: "Apakah organ pernafasan utama manusia?", q_en: "What is the main respiratory organ of humans?",
        correct_bm: "Peparu", wrong1_bm: "Jantung", wrong2_bm: "Perut", wrong3_bm: "Ginjal",
        correct_en: "Lungs", wrong1_en: "Heart", wrong2_en: "Stomach", wrong3_en: "Kidney",
        tf_true_bm: "Semasa menarik nafas, dada menaik dan mengembang.", tf_true_en: "While inhaling, the chest rises and expands.",
        tf_false_bm: "Semasa menghembus nafas, dada menaik.", tf_false_en: "While exhaling, the chest rises.",
        exp_bm: "Menarik nafas memasukkan udara beroksigen tinggi ke peparu.", exp_en: "Inhaling brings high-oxygen air into the lungs.",
        exp_false_bm: "Menghembus nafas mengeluarkan karbon dioksida dan dada menurun.", exp_false_en: "Exhaling removes carbon dioxide and chest lowers.",
        hint_bm: "Organ di dalam dada.", hint_en: "Organ in the chest.",
        match_q_bm: "Proses Pernafasan", match_q_en: "Breathing Process", match_opt1_bm: "Tarik nafas - Oksigen masuk", match_opt2_bm: "Hembus nafas - Karbon dioksida keluar", match_opt1_en: "Inhale - Oxygen enters", match_opt2_en: "Exhale - Carbon dioxide out",
        label_q_bm: "Laluan udara", label_q_en: "Air pathway", dd_q_bm: "Susun laluan udara", dd_q_en: "Arrange air pathway",
        fill_q_bm: "Laluan udara bermula dari hidung ke trakea dan ke _______.", fill_q_en: "The air pathway starts from nose to trachea and to _______.",
        obs_q_bm: "Dada bergerak ke atas.", obs_q_en: "Chest moves upwards.", obs_ans_bm: "Udara sedang disedut masuk.", obs_ans_en: "Air is being inhaled.",
        exp_ana_q_bm: "Kadar pernafasan selepas berlari.", exp_ana_q_en: "Breathing rate after running.", exp_ana_ans_bm: "Meningkat kerana perlukan oksigen lebih.", exp_ana_ans_en: "Increases because more oxygen is needed.",
        graph_q_bm: "kadar pernafasan aktiviti?", graph_q_en: "breathing rate of activities?", graph_ans_bm: "Berlari paling tinggi", graph_ans_en: "Running is highest",
        table_q_bm: "kandungan udara hembus?", table_q_en: "exhaled air content?", table_ans_bm: "Lebih karbon dioksida", table_ans_en: "More carbon dioxide",
        kbat_q_bm: "Mengapakah cermin menjadi kabur apabila kita menghembus nafas padanya?", kbat_q_en: "Why does a mirror fog up when we exhale on it?", kbat_ans_bm: "Udara hembusan mengandungi wap air yang terkondensasi pada cermin sejuk.", kbat_ans_en: "Exhaled air contains water vapor that condenses on the cold mirror.",
        stem_q_bm: "Model peparu.", stem_q_en: "Lung model.", stem_ans_bm: "Gunakan belon dan botol.", stem_ans_en: "Use balloons and a bottle.",
        real_q_bm: "Jerebu melanda.", real_q_en: "Haze occurs.", real_ans_bm: "Pakai pelitup muka.", real_ans_en: "Wear a face mask.",
        game_q_bm: "Padankan gas dengan pernafasan.", game_q_en: "Match gas with breathing.", svg: "svg_y4_human_breath"
    }
];

const f_t3 = [
    {
        q_bm: "Apakah organ pernafasan bagi ikan?", q_en: "What is the respiratory organ for fish?",
        correct_bm: "Insang", wrong1_bm: "Peparu", wrong2_bm: "Spirakel", wrong3_bm: "Kulit lembap",
        correct_en: "Gills", wrong1_en: "Lungs", wrong2_en: "Spiracles", wrong3_en: "Moist skin",
        tf_true_bm: "Katak bernafas melalui peparu dan kulit lembap.", tf_true_en: "Frogs breathe through lungs and moist skin.",
        tf_false_bm: "Belalang bernafas menggunakan peparu.", tf_false_en: "Grasshoppers breathe using lungs.",
        exp_bm: "Amfibia mempunyai dua organ pernafasan. Serangga guna spirakel.", exp_en: "Amphibians have two respiratory organs. Insects use spiracles.",
        exp_false_bm: "Belalang bernafas melalui spirakel.", exp_false_en: "Grasshoppers breathe through spiracles.",
        hint_bm: "Di sisi kepala ikan.", hint_en: "On the side of fish head.",
        match_q_bm: "Haiwan dan Organ", match_q_en: "Animals and Organs", match_opt1_bm: "Ikan - Insang", match_opt2_bm: "Burung - Peparu", match_opt1_en: "Fish - Gills", match_opt2_en: "Bird - Lungs",
        label_q_bm: "Organ pernafasan", label_q_en: "Respiratory organ", dd_q_bm: "Kelaskan vertebrata", dd_q_en: "Classify vertebrates",
        fill_q_bm: "Cacing tanah bernafas melalui _______.", fill_q_en: "Earthworms breathe through _______.",
        obs_q_bm: "Serangga direndam kepalanya dalam air.", obs_q_en: "Insect's head submerged in water.", obs_ans_bm: "Masih hidup (bernafas guna spirakel perut).", obs_ans_en: "Still alive (breathes using abdomen spiracles).",
        exp_ana_q_bm: "Haiwan vertebrata vs invertebrata.", exp_ana_q_en: "Vertebrates vs invertebrates.", exp_ana_ans_bm: "Vertebrata mempunyai tulang belakang.", exp_ana_ans_en: "Vertebrates have a backbone.",
        graph_q_bm: "kumpulan vertebrata?", graph_q_en: "vertebrate groups?", graph_ans_bm: "Mamalia, Burung, Ikan, Amfibia, Reptilia", graph_ans_en: "Mammals, Birds, Fish, Amphibians, Reptiles",
        table_q_bm: "ciri burung?", table_q_en: "bird characteristics?", table_ans_bm: "Bulu pelepah", table_ans_en: "Feathers",
        kbat_q_bm: "Mengapakah ikan paus kerap naik ke permukaan air?", kbat_q_en: "Why do whales frequently rise to the water surface?", kbat_ans_bm: "Untuk bernafas menggunakan peparu.", kbat_ans_en: "To breathe using lungs.",
        stem_q_bm: "Klasifikasi haiwan.", stem_q_en: "Animal classification.", stem_ans_bm: "Bina jadual vertebrata.", stem_ans_en: "Build vertebrate table.",
        real_q_bm: "Memelihara ikan.", real_q_en: "Keeping fish.", real_ans_bm: "Pastikan air beroksigen.", real_ans_en: "Ensure oxygenated water.",
        game_q_bm: "Kelaskan organ pernafasan.", game_q_en: "Classify respiratory organs.", svg: "svg_y4_animal_organs"
    }
];

const f_t4 = [
    {
        q_bm: "Tumbuhan bergerak balas terhadap apa?", q_en: "What do plants respond to?",
        correct_bm: "Cahaya, air dan graviti", wrong1_bm: "Cahaya dan tanah", wrong2_bm: "Bunyi", wrong3_bm: "Sentuhan haiwan sahaja",
        correct_en: "Light, water and gravity", wrong1_en: "Light and soil", wrong2_en: "Sound", wrong3_en: "Animal touch only",
        tf_true_bm: "Akar tumbuhan sentiasa tumbuh ke arah air dan graviti.", tf_true_en: "Plant roots always grow towards water and gravity.",
        tf_false_bm: "Pucuk tumbuhan bergerak menjauhi cahaya.", tf_false_en: "Plant shoots move away from light.",
        exp_bm: "Pucuk mencari cahaya, akar mencari air dan graviti.", exp_en: "Shoots seek light, roots seek water and gravity.",
        exp_false_bm: "Pucuk tumbuh ke arah cahaya matahari.", exp_false_en: "Shoots grow towards sunlight.",
        hint_bm: "Keperluan hidup tumbuhan.", hint_en: "Plant life needs.",
        match_q_bm: "Gerak Balas Tumbuhan", match_q_en: "Plant Responses", match_opt1_bm: "Pucuk - Cahaya", match_opt2_bm: "Akar - Air & Graviti", match_opt1_en: "Shoot - Light", match_opt2_en: "Root - Water & Gravity",
        label_q_bm: "Arah pertumbuhan", label_q_en: "Growth direction", dd_q_bm: "Proses fotosintesis", dd_q_en: "Photosynthesis process",
        fill_q_bm: "Pokok semalu bergerak balas terhadap _______.", fill_q_en: "Mimosa pudica responds to _______.",
        obs_q_bm: "Kotak berlubang.", obs_q_en: "Box with a hole.", obs_ans_bm: "Pucuk bengkok ke arah lubang.", obs_ans_en: "Shoot bends towards the hole.",
        exp_ana_q_bm: "Mengapa tumbuhan perlu berfotosintesis?", exp_ana_q_en: "Why do plants need to photosynthesize?", exp_ana_ans_bm: "Untuk membuat makanan sendiri.", exp_ana_ans_en: "To make their own food.",
        graph_q_bm: "kadar pertumbuhan vs cahaya?", graph_q_en: "growth rate vs light?", graph_ans_bm: "Lebih cahaya, lebih sihat", graph_ans_en: "More light, healthier",
        table_q_bm: "keperluan fotosintesis?", table_q_en: "photosynthesis needs?", table_ans_bm: "Air, karbon dioksida, cahaya, klorofil", table_ans_en: "Water, carbon dioxide, light, chlorophyll",
        kbat_q_bm: "Apakah yang akan terjadi jika semua tumbuhan berhenti berfotosintesis?", kbat_q_en: "What would happen if all plants stopped photosynthesizing?", kbat_ans_bm: "Tiada oksigen dan makanan untuk hidupan lain, kehidupan pupus.", kbat_ans_en: "No oxygen and food for other living things, life goes extinct.",
        stem_q_bm: "Uji gerak balas akar.", stem_q_en: "Test root response.", stem_ans_bm: "Tanam biji benih senget.", stem_ans_en: "Plant seeds slanted.",
        real_q_bm: "Menyiram pasu bunga.", real_q_en: "Watering flower pots.", real_ans_bm: "Siram pada bahagian tanah (akar).", real_ans_en: "Water at the soil part (roots).",
        game_q_bm: "Lengkapkan persamaan fotosintesis.", game_q_en: "Complete photosynthesis equation.", svg: "svg_y4_plant_response"
    }
];

const f_t5 = [
    {
        q_bm: "Pembentukan bayang-bayang membuktikan apa?", q_en: "What does the formation of shadows prove?",
        correct_bm: "Cahaya bergerak lurus", wrong1_bm: "Cahaya boleh dibiaskan", wrong2_bm: "Cahaya boleh dipantulkan", wrong3_bm: "Cahaya berwarna putih",
        correct_en: "Light travels in a straight line", wrong1_en: "Light can be refracted", wrong2_en: "Light can be reflected", wrong3_en: "Light is white",
        tf_true_bm: "Cahaya akan dipantulkan apabila terkena permukaan cermin licin.", tf_true_en: "Light will be reflected when it hits a smooth mirror surface.",
        tf_false_bm: "Saiz bayang-bayang tetap sama walau di mana sumber cahaya.", tf_false_en: "Shadow size stays the same regardless of light source position.",
        exp_bm: "Sifat cahaya lurus menyebabkan bayang apabila dihalang.", exp_en: "Light's straight path causes shadows when blocked.",
        exp_false_bm: "Jarak mengubah saiz bayang-bayang.", exp_false_en: "Distance changes shadow size.",
        hint_bm: "Bergerak tanpa belok.", hint_en: "Travels without bending.",
        match_q_bm: "Sifat Cahaya", match_q_en: "Light Properties", match_opt1_bm: "Pantulan - Cermin", match_opt2_bm: "Pembiasan - Pensel bengkok dalam air", match_opt1_en: "Reflection - Mirror", match_opt2_en: "Refraction - Bent pencil in water",
        label_q_bm: "Pantulan cahaya", label_q_en: "Light reflection", dd_q_bm: "Susun fenomena", dd_q_en: "Sort phenomena",
        fill_q_bm: "Periskop berfungsi menggunakan prinsip _______ cahaya.", fill_q_en: "A periscope works using the principle of light _______.",
        obs_q_bm: "Melihat kolam ikan.", obs_q_en: "Looking at a fish pond.", obs_ans_bm: "Ikan kelihatan lebih besar/dekat (Pembiasan).", obs_ans_en: "Fish looks bigger/closer (Refraction).",
        exp_ana_q_bm: "Ubah kedudukan lampu suluh.", exp_ana_q_en: "Change flashlight position.", exp_ana_ans_bm: "Panjang bayang-bayang berubah.", exp_ana_ans_en: "Shadow length changes.",
        graph_q_bm: "jarak vs saiz bayang?", graph_q_en: "distance vs shadow size?", graph_ans_bm: "Lebih dekat, bayang besar", graph_ans_en: "Closer, bigger shadow",
        table_q_bm: "contoh pembiasan?", table_q_en: "refraction examples?", table_ans_bm: "Pelangi, kanta pembesar", table_ans_en: "Rainbow, magnifying glass",
        kbat_q_bm: "Mengapakah tulisan AMBULANCE di depan van ditulis terbalik?", kbat_q_en: "Why is the word AMBULANCE on the front of the van written backwards?", kbat_ans_bm: "Supaya ia dibaca dengan betul melalui cermin pandang belakang kereta (pantulan).", kbat_ans_en: "So it reads correctly through a car's rearview mirror (reflection).",
        stem_q_bm: "Bina periskop.", stem_q_en: "Build a periscope.", stem_ans_bm: "Gunakan dua cermin condong.", stem_ans_en: "Use two slanted mirrors.",
        real_q_bm: "Memandu waktu hujan.", real_q_en: "Driving in rain.", real_ans_bm: "Cahaya terbias, pemandangan kabur.", real_ans_en: "Light refracts, blurry view.",
        game_q_bm: "Kenal pasti fenomena cahaya.", game_q_en: "Identify light phenomenon.", svg: "svg_y4_light"
    }
];

const f_t6 = [
    {
        q_bm: "Bunyi dihasilkan oleh apa?", q_en: "Sound is produced by what?",
        correct_bm: "Getaran", wrong1_bm: "Cahaya", wrong2_bm: "Haba", wrong3_bm: "Geseran tanpa getar",
        correct_en: "Vibration", wrong1_en: "Light", wrong2_en: "Heat", wrong3_en: "Friction without vibration",
        tf_true_bm: "Bunyi bergerak ke semua arah.", tf_true_en: "Sound travels in all directions.",
        tf_false_bm: "Bunyi tidak boleh dipantulkan.", tf_false_en: "Sound cannot be reflected.",
        exp_bm: "Setiap alat muzik bergetar untuk hasilkan bunyi.", exp_en: "Every musical instrument vibrates to produce sound.",
        exp_false_bm: "Gema adalah contoh pantulan bunyi.", exp_false_en: "Echo is an example of sound reflection.",
        hint_bm: "Pergerakan berulang-alik.", hint_en: "Back and forth movement.",
        match_q_bm: "Cara Hasil Bunyi", match_q_en: "Ways to Produce Sound", match_opt1_bm: "Gitar - Petikan", match_opt2_bm: "Gendang - Ketukan", match_opt1_en: "Guitar - Plucking", match_opt2_en: "Drum - Beating",
        label_q_bm: "Gelombang bunyi", label_q_en: "Sound wave", dd_q_bm: "Kelaskan alat muzik", dd_q_en: "Classify musical instruments",
        fill_q_bm: "Gema berlaku akibat _______ bunyi pada permukaan keras.", fill_q_en: "Echo occurs due to sound _______ on a hard surface.",
        obs_q_bm: "Sentuh radio yang sedang berbunyi.", obs_q_en: "Touch a playing radio.", obs_ans_bm: "Terasa getaran pada pembesar suara.", obs_ans_en: "Vibration is felt on the speaker.",
        exp_ana_q_bm: "Jerit dalam gua.", exp_ana_q_en: "Shout in a cave.", exp_ana_ans_bm: "Dengar bunyi berulang (gema).", exp_ana_ans_en: "Hear repeated sound (echo).",
        graph_q_bm: "jarak vs kuat bunyi?", graph_q_en: "distance vs sound loudness?", graph_ans_bm: "Semakin jauh, semakin perlahan", graph_ans_en: "Further away, quieter",
        table_q_bm: "aplikasi pantulan bunyi?", table_q_en: "sound reflection applications?", table_ans_bm: "Sonar, Ultrasound", table_ans_en: "Sonar, Ultrasound",
        kbat_q_bm: "Mengapakah angkasawan tidak boleh bercakap secara langsung di angkasa lepas?", kbat_q_en: "Why can't astronauts talk directly in space?", kbat_ans_bm: "Kerana angkasa lepas ialah vakum, bunyi perlukan medium untuk merambat.", kbat_ans_en: "Because space is a vacuum, sound needs a medium to travel.",
        stem_q_bm: "Bina telefon tali.", stem_q_en: "Build a string phone.", stem_ans_bm: "Guna cawan kertas dan tali.", stem_ans_en: "Use paper cups and string.",
        real_q_bm: "Mengurangkan bising bilik.", real_q_en: "Reducing room noise.", real_ans_bm: "Guna permaidani (penyerap bunyi).", real_ans_en: "Use carpets (sound absorber).",
        game_q_bm: "Pilih tindakan bunyi.", game_q_en: "Choose sound action.", svg: "svg_y4_sound"
    }
];

const f_t7 = [
    {
        q_bm: "Apakah sumber tenaga utama di Bumi?", q_en: "What is the main source of energy on Earth?",
        correct_bm: "Matahari", wrong1_bm: "Angin", wrong2_bm: "Air", wrong3_bm: "Bahan api fosil",
        correct_en: "Sun", wrong1_en: "Wind", wrong2_en: "Water", wrong3_en: "Fossil fuels",
        tf_true_bm: "Tenaga boleh berubah dari satu bentuk ke bentuk yang lain.", tf_true_en: "Energy can change from one form to another.",
        tf_false_bm: "Tenaga boleh dicipta dan dimusnahkan.", tf_false_en: "Energy can be created and destroyed.",
        exp_bm: "Matahari membekalkan tenaga cahaya dan haba untuk hidupan.", exp_en: "The sun provides light and heat energy for living things.",
        exp_false_bm: "Prinsip keabadian tenaga menyatakan ia hanya berubah bentuk.", exp_false_en: "Energy conservation principle states it only changes form.",
        hint_bm: "Bintang di siang hari.", hint_en: "Star in the day.",
        match_q_bm: "Bentuk Tenaga", match_q_en: "Forms of Energy", match_opt1_bm: "Bateri - Tenaga kimia", match_opt2_bm: "Lampu - Tenaga cahaya", match_opt1_en: "Battery - Chemical energy", match_opt2_en: "Lamp - Light energy",
        label_q_bm: "Perubahan tenaga", label_q_en: "Energy transformation", dd_q_bm: "Sumber boleh baharu", dd_q_en: "Renewable sources",
        fill_q_bm: "Kipas elektrik mengubah tenaga elektrik kepada tenaga _______.", fill_q_en: "An electric fan changes electrical energy to _______ energy.",
        obs_q_bm: "Lampu suluh dihidupkan.", obs_q_en: "Flashlight is turned on.", obs_ans_bm: "Kimia -> Elektrik -> Cahaya + Haba", obs_ans_en: "Chemical -> Electrical -> Light + Heat",
        exp_ana_q_bm: "Gosok tapak tangan.", exp_ana_q_en: "Rub palms together.", exp_ana_ans_bm: "Kinetik kepada Haba.", exp_ana_ans_en: "Kinetic to Heat.",
        graph_q_bm: "penggunaan bahan api fosil?", graph_q_en: "fossil fuel usage?", graph_ans_bm: "Semakin berkurang jika terus diguna", graph_ans_en: "Decreases if continuously used",
        table_q_bm: "tenaga boleh baharu?", table_q_en: "renewable energy?", table_ans_bm: "Solar, Angin, Biojisim", table_ans_en: "Solar, Wind, Biomass",
        kbat_q_bm: "Mengapakah kita perlu menjimatkan tenaga elektrik?", kbat_q_en: "Why do we need to save electrical energy?", kbat_ans_bm: "Kerana kebanyakannya dijana oleh bahan api fosil yang akan habis.", kbat_ans_en: "Because most are generated by fossil fuels that will run out.",
        stem_q_bm: "Bina ketuhar solar.", stem_q_en: "Build a solar oven.", stem_ans_bm: "Guna kerajang aluminium.", stem_ans_en: "Use aluminum foil.",
        real_q_bm: "Menjimatkan elektrik.", real_q_en: "Saving electricity.", real_ans_bm: "Tutup suis bila tidak guna.", real_ans_en: "Turn off switches when not in use.",
        game_q_bm: "Padankan perubahan tenaga.", game_q_en: "Match energy transformation.", svg: "svg_y4_energy"
    }
];

const f_t8 = [
    {
        q_bm: "Bahan apakah yang berasal dari batuan?", q_en: "What material comes from rocks?",
        correct_bm: "Logam", wrong1_bm: "Plastik", wrong2_bm: "Getah", wrong3_bm: "Kain kapas",
        correct_en: "Metals", wrong1_en: "Plastics", wrong2_en: "Rubber", wrong3_en: "Cotton cloth",
        tf_true_bm: "Plastik adalah contoh bahan dari sumber petroleum.", tf_true_en: "Plastic is an example of a material from petroleum sources.",
        tf_false_bm: "Kaca berasal daripada kayu.", tf_false_en: "Glass comes from wood.",
        exp_bm: "Logam didapati daripada bijih logam dalam batuan di bumi.", exp_en: "Metals are obtained from metal ores in earth's rocks.",
        exp_false_bm: "Kaca diperbuat daripada pasir (batuan).", exp_false_en: "Glass is made from sand (rocks).",
        hint_bm: "Sangat keras.", hint_en: "Very hard.",
        match_q_bm: "Sumber Asas Bahan", match_q_en: "Basic Source of Materials", match_opt1_bm: "Tumbuhan - Getah, Kapas", match_opt2_bm: "Haiwan - Kulit, Bulu", match_opt1_en: "Plants - Rubber, Cotton", match_opt2_en: "Animals - Leather, Wool",
        label_q_bm: "Sumber bahan", label_q_en: "Material source", dd_q_bm: "Sifat bahan", dd_q_en: "Material properties",
        fill_q_bm: "Tayar kereta diperbuat daripada _______ kerana ia kenyal.", fill_q_en: "Car tires are made of _______ because it is elastic.",
        obs_q_bm: "Cermin tingkap", obs_q_en: "Window glass", obs_ans_bm: "Lutsinar untuk cahaya masuk.", obs_ans_en: "Transparent to let light in.",
        exp_ana_q_bm: "Uji konduktor haba.", exp_ana_q_en: "Test heat conductor.", exp_ana_ans_bm: "Sudu besi cepat panas.", exp_ana_ans_en: "Iron spoon gets hot fast.",
        graph_q_bm: "daya serapan air?", graph_q_en: "water absorption ability?", graph_ans_bm: "Tuala serap paling banyak", graph_ans_en: "Towel absorbs the most",
        table_q_bm: "bahan kenyal?", table_q_en: "elastic materials?", table_ans_bm: "Gelang getah, spring", table_ans_en: "Rubber band, spring",
        kbat_q_bm: "Mengapakah kuali dibuat dari logam tetapi pemegangnya dibuat dari plastik/kayu?", kbat_q_en: "Why is a pan made of metal but its handle made of plastic/wood?", kbat_ans_bm: "Logam mengalirkan haba untuk memasak, pemegang penebat mengelak tangan melecur.", kbat_ans_en: "Metal conducts heat to cook, insulated handle prevents burnt hands.",
        stem_q_bm: "Bina khemah kalis air.", stem_q_en: "Build a waterproof tent.", stem_ans_bm: "Gunakan plastik.", stem_ans_en: "Use plastic.",
        real_q_bm: "Hujan lebat.", real_q_en: "Heavy rain.", real_ans_bm: "Pakai baju hujan (kalis air).", real_ans_en: "Wear raincoat (waterproof).",
        game_q_bm: "Kelaskan sumber asas.", game_q_en: "Classify basic sources.", svg: "svg_y4_materials"
    }
];

const f_t9 = [
    {
        q_bm: "Apakah daya yang menarik objek ke pusat Bumi?", q_en: "What force pulls objects to the center of the Earth?",
        correct_bm: "Tarikan graviti", wrong1_bm: "Daya geseran", wrong2_bm: "Daya magnet", wrong3_bm: "Daya tolakan",
        correct_en: "Gravitational pull", wrong1_en: "Frictional force", wrong2_en: "Magnetic force", wrong3_en: "Pushing force",
        tf_true_bm: "Bumi berputar pada paksinya dari Barat ke Timur.", tf_true_en: "Earth rotates on its axis from West to East.",
        tf_false_bm: "Matahari mengelilingi Bumi.", tf_false_en: "The Sun revolves around the Earth.",
        exp_bm: "Graviti memastikan kita dan udara kekal di Bumi.", exp_en: "Gravity ensures we and the air stay on Earth.",
        exp_false_bm: "Bumi yang beredar mengelilingi Matahari.", exp_false_en: "Earth revolves around the Sun.",
        hint_bm: "Daya yang menjatuhkan epal.", hint_en: "Force that drops the apple.",
        match_q_bm: "Pergerakan Bumi", match_q_en: "Earth's Movement", match_opt1_bm: "Putaran - Siang & Malam", match_opt2_bm: "Peredaran - Kejadian Musim", match_opt1_en: "Rotation - Day & Night", match_opt2_en: "Revolution - Seasons",
        label_q_bm: "Putaran bumi", label_q_en: "Earth's rotation", dd_q_bm: "Kesan putaran", dd_q_en: "Effects of rotation",
        fill_q_bm: "Bumi mengambil masa _______ jam untuk satu putaran lengkap.", fill_q_en: "Earth takes _______ hours for one complete rotation.",
        obs_q_bm: "Kedudukan matahari berubah.", obs_q_en: "Sun's position changes.", obs_ans_bm: "Kerana Bumi berputar.", obs_ans_en: "Because Earth rotates.",
        exp_ana_q_bm: "Arah bayang-bayang pada waktu pagi.", exp_ana_q_en: "Shadow direction in the morning.", exp_ana_ans_bm: "Bayang-bayang menghala ke Barat.", exp_ana_ans_en: "Shadow points to the West.",
        graph_q_bm: "panjang bayang-bayang?", graph_q_en: "shadow length?", graph_ans_bm: "Paling pendek waktu tengah hari", graph_ans_en: "Shortest at noon",
        table_q_bm: "tempoh peredaran Bumi?", table_q_en: "Earth revolution period?", table_ans_bm: "365 ¼ hari", table_ans_en: "365 ¼ days",
        kbat_q_bm: "Apa yang akan terjadi jika Bumi tiada graviti?", kbat_q_en: "What would happen if Earth had no gravity?", kbat_ans_bm: "Semua benda akan terapung di ruang angkasa dan tiada atmosfera.", kbat_ans_en: "Everything would float into space and there would be no atmosphere.",
        stem_q_bm: "Model putaran Bumi.", stem_q_en: "Earth rotation model.", stem_ans_bm: "Guna bola dan lampu suluh.", stem_ans_en: "Use a ball and flashlight.",
        real_q_bm: "Menentukan waktu solat.", real_q_en: "Determining prayer times.", real_ans_bm: "Berpandukan kedudukan bayang.", real_ans_en: "Guided by shadow position.",
        game_q_bm: "Padankan kesan pergerakan bumi.", game_q_en: "Match effects of earth's movement.", svg: "svg_y4_earth"
    }
];

const f_t10 = [
    {
        q_bm: "Apakah tiga bahagian utama tuas?", q_en: "What are the three main parts of a lever?",
        correct_bm: "Beban, fulkrum dan daya", wrong1_bm: "Beban, roda dan gandar", wrong2_bm: "Daya, takal dan fulkrum", wrong3_bm: "Fulkrum, skru dan baji",
        correct_en: "Load, fulcrum and effort", wrong1_en: "Load, wheel and axle", wrong2_en: "Effort, pulley and fulcrum", wrong3_en: "Fulcrum, screw and wedge",
        tf_true_bm: "Lebih dekat beban dengan fulkrum, lebih sedikit daya diperlukan.", tf_true_en: "The closer the load is to the fulcrum, the less effort is needed.",
        tf_false_bm: "Tuas tidak dapat membantu kerja kita.", tf_false_en: "A lever cannot help our work.",
        exp_bm: "Tuas adalah mesin ringkas yang mempunyai fulkrum sebagai titik sokongan.", exp_en: "A lever is a simple machine with a fulcrum as a pivot point.",
        exp_false_bm: "Mesin dicipta untuk mudahkan kerja.", exp_false_en: "Machines are created to make work easier.",
        hint_bm: "Titik pusing, benda berat, tolakan.", hint_en: "Pivot, heavy thing, push.",
        match_q_bm: "Bahagian Tuas", match_q_en: "Lever Parts", match_opt1_bm: "Fulkrum - Titik sokongan", match_opt2_bm: "Daya - Tolakan/Tarikan", match_opt1_en: "Fulcrum - Pivot point", match_opt2_en: "Effort - Push/Pull",
        label_q_bm: "Tuas", label_q_en: "Lever", dd_q_bm: "Label bahagian tuas", dd_q_en: "Label lever parts",
        fill_q_bm: "Gunting adalah contoh aplikasi _______.", fill_q_en: "Scissors are an example of _______ application.",
        obs_q_bm: "Membuka penutup tin dengan sudu.", obs_q_en: "Opening a tin cover with a spoon.", obs_ans_bm: "Sudu bertindak sebagai tuas.", obs_ans_en: "Spoon acts as a lever.",
        exp_ana_q_bm: "Ubah kedudukan fulkrum.", exp_ana_q_en: "Change fulcrum position.", exp_ana_ans_bm: "Mempengaruhi daya yang diperlukan.", exp_ana_ans_en: "Affects the effort needed.",
        graph_q_bm: "jarak fulkrum vs daya?", graph_q_en: "fulcrum distance vs effort?", graph_ans_bm: "Fulkrum dekat beban = daya kurang", graph_ans_en: "Fulcrum near load = less effort",
        table_q_bm: "contoh alat tuas?", table_q_en: "examples of lever tools?", table_ans_bm: "Penyapu, kereta sorong, pemecah kekeras", table_ans_en: "Broom, wheelbarrow, nutcracker",
        kbat_q_bm: "Bagaimanakah kamu boleh menggerakkan batu besar dengan hanya menggunakan sebatang kayu?", kbat_q_en: "How can you move a large rock using only a stick?", kbat_ans_bm: "Letakkan batu kecil sebagai fulkrum dan gunakan kayu sebagai tuas.", kbat_ans_en: "Place a small rock as a fulcrum and use the stick as a lever.",
        stem_q_bm: "Bina alat penimbang.", stem_q_en: "Build a weighing scale.", stem_ans_bm: "Guna prinsip tuas.", stem_ans_en: "Use the lever principle.",
        real_q_bm: "Mencabut paku kayu.", real_q_en: "Pulling a nail from wood.", real_ans_bm: "Gunakan tukul kuku kambing (tuas).", real_ans_en: "Use a claw hammer (lever).",
        game_q_bm: "Susun fulkrum untuk ringan.", game_q_en: "Arrange fulcrum for lightness.", svg: "svg_y4_lever"
    }
];

generateTopicData(1, "Inkuiri Dalam Sains", "Kemahiran Saintifik", "KPS & KM", "1.1 KPS, 1.2 KM", "1.1, 1.2", "Mengamalkan kemahiran proses sains dan manipulatif.", "y4_kemahiran_saintifik", f_t1);
generateTopicData(2, "Sains Hayat", "Proses Hidup Manusia", "Pernafasan, Perkumuhan", "2.1 Pernafasan, 2.2 Perkumuhan", "2.1.1, 2.2.1", "Memahami sistem pernafasan dan perkumuhan manusia.", "y4_manusia", f_t2);
generateTopicData(3, "Sains Hayat", "Proses Hidup Haiwan", "Organ Pernafasan, Vertebrata", "3.1 Organ Pernafasan, 3.2 Vertebrata", "3.1.1, 3.2.1", "Mengenal organ pernafasan haiwan dan pengkelasan vertebrata.", "y4_haiwan", f_t3);
generateTopicData(4, "Sains Hayat", "Proses Hidup Tumbuhan", "Gerak Balas, Fotosintesis", "4.1 Gerak Balas, 4.2 Fotosintesis", "4.1.1, 4.2.1", "Memahami gerak balas tumbuhan dan proses fotosintesis.", "y4_tumbuhan", f_t4);
generateTopicData(5, "Sains Fizikal", "Sifat Cahaya", "Cahaya Lurus, Pantulan, Pembiasan", "5.1 Cahaya Lurus, 5.2 Pantulan", "5.1.1, 5.2.1", "Mengkaji sifat cahaya.", "y4_cahaya", f_t5);
generateTopicData(6, "Sains Fizikal", "Bunyi", "Penghasilan & Sifat Bunyi", "6.1 Bunyi", "6.1.1", "Memahami bagaimana bunyi dihasilkan dan merambat.", "y4_bunyi", f_t6);
generateTopicData(7, "Sains Fizikal", "Tenaga", "Sumber & Perubahan Tenaga", "7.1 Sumber Tenaga", "7.1.1, 7.1.2", "Mengetahui sumber, bentuk dan perubahan tenaga.", "y4_tenaga", f_t7);
generateTopicData(8, "Sains Bahan", "Sifat Bahan", "Sumber Asas, Sifat", "8.1 Sumber Asas, 8.2 Sifat", "8.1.1, 8.2.1", "Mengetahui sumber asas bahan dan menguji sifatnya.", "y4_bahan", f_t8);
generateTopicData(9, "Bumi dan Angkasa", "Bumi", "Graviti, Putaran & Peredaran", "9.1 Graviti, 9.2 Putaran", "9.1.1, 9.2.1", "Memahami kesan graviti dan pergerakan Bumi.", "y4_bumi", f_t9);
generateTopicData(10, "Teknologi dan Kehidupan Lestari", "Mesin", "Tuas", "10.1 Tuas", "10.1.1", "Memahami prinsip tuas dan aplikasinya.", "y4_mesin", f_t10);

console.log("ALL YEAR 4 REAL DATA GENERATED.");
