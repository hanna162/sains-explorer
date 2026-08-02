const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public/interactive_engine/year5');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function generateTopicData(tNum, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective, tag, facts) {
    const items = [];
    let idCounter = 1;
    
    const addItem = (type, q_bm, q_en, opt_bm, opt_en, ans, exp_bm, exp_en, hint_bm, hint_en, svg, diff, bloom, pbd, kbat) => {
        items.push({
            id: `IE_Y5_T${tNum}_${type.toUpperCase()}_${String(idCounter++).padStart(3, '0')}`,
            year: 5, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective,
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
    
    fs.writeFileSync(path.join(dir, `ie_y5_t${tNum}_${tag}.json`), JSON.stringify(items, null, 2));
    console.log(`Generated Topic ${tNum}: ${items.length} items`);
}

// DATASETS FOR YEAR 5

const f_t1 = [
    {
        q_bm: "Kemahiran apakah yang melibatkan pembinaan carta alir?", q_en: "Which skill involves building a flowchart?",
        correct_bm: "Berkomunikasi", wrong1_bm: "Memerhati", wrong2_bm: "Mengukur", wrong3_bm: "Mengeksperimen",
        correct_en: "Communicating", wrong1_en: "Observing", wrong2_en: "Measuring", wrong3_en: "Experimenting",
        tf_true_bm: "Hipotesis ialah kesimpulan awal yang boleh diuji kebenarannya.", tf_true_en: "A hypothesis is an initial conclusion that can be tested for truth.",
        tf_false_bm: "Pemboleh ubah dimanipulasi tidak memberi kesan kepada eksperimen.", tf_false_en: "Manipulated variables do not affect the experiment.",
        exp_bm: "Berkomunikasi ialah memindahkan data melalui jadual, graf atau carta.", exp_en: "Communicating is transferring data through tables, graphs or charts.",
        exp_false_bm: "Pemboleh ubah dimalarkan yang dikekalkan sama.", exp_false_en: "Constant variables are kept the same.",
        hint_bm: "Menyampaikan maklumat.", hint_en: "Conveying information.",
        match_q_bm: "Pemboleh Ubah", match_q_en: "Variables", match_opt1_bm: "Dimanipulasi - Yang diubah", match_opt2_bm: "Bergerak balas - Yang diperhatikan", match_opt1_en: "Manipulated - What is changed", match_opt2_en: "Responding - What is observed",
        label_q_bm: "Langkah Eksperimen", label_q_en: "Experiment Steps", dd_q_bm: "Susun langkah eksperimen", dd_q_en: "Arrange experiment steps",
        fill_q_bm: "Pemboleh ubah _______ perlu dikekalkan sama sepanjang eksperimen.", fill_q_en: "The _______ variable needs to be kept the same throughout the experiment.",
        obs_q_bm: "Pokok A disiram setiap hari, Pokok B tidak disiram.", obs_q_en: "Plant A is watered daily, Plant B is not.", obs_ans_bm: "Pokok B layu selepas seminggu.", obs_ans_en: "Plant B wilts after a week.",
        exp_ana_q_bm: "Hubungan pemboleh ubah?", exp_ana_q_en: "Relationship of variables?", exp_ana_ans_bm: "Semakin bertambah cahaya, semakin tinggi anak pokok.", exp_ana_ans_en: "As light increases, the seedling height increases.",
        graph_q_bm: "corak perubahan data?", graph_q_en: "data change pattern?", graph_ans_bm: "Meningkat, menurun, atau malar", graph_ans_en: "Increasing, decreasing, or constant",
        table_q_bm: "parameter diukur?", table_q_en: "parameter measured?", table_ans_bm: "Guna pembaris atau jam randik", table_ans_en: "Use ruler or stopwatch",
        kbat_q_bm: "Bagaimanakah memastikan ujian ke atas dua jenis baja adalah adil?", kbat_q_en: "How to ensure the test on two types of fertilizer is fair?", kbat_ans_bm: "Kekalkan saiz pasu, jenis tanah dan kuantiti air (pemboleh ubah dimalarkan).", kbat_ans_en: "Keep pot size, soil type and water quantity constant (constant variables).",
        stem_q_bm: "Kaji kadar serapan air.", stem_q_en: "Study water absorption rate.", stem_ans_bm: "Kenal pasti pemboleh ubah", stem_ans_en: "Identify variables",
        real_q_bm: "Mengukur masa berlari.", real_q_en: "Measuring running time.", real_ans_bm: "Gunakan jam randik digital.", real_ans_en: "Use a digital stopwatch.",
        game_q_bm: "Tentukan pemboleh ubah.", game_q_en: "Determine the variable.", svg: "svg_y5_kps"
    }
];

const f_t2 = [
    {
        q_bm: "Apakah fungsi sistem rangka manusia?", q_en: "What is the function of the human skeletal system?",
        correct_bm: "Menyokong tubuh dan melindungi organ dalaman", wrong1_bm: "Mencerna makanan", wrong2_bm: "Mengangkut oksigen", wrong3_bm: "Menyerap air",
        correct_en: "Supports the body and protects internal organs", wrong1_en: "Digests food", wrong2_en: "Transports oxygen", wrong3_en: "Absorbs water",
        tf_true_bm: "Tengkorak melindungi otak daripada kecederaan.", tf_true_en: "The skull protects the brain from injury.",
        tf_false_bm: "Sistem peredaran darah tidak memerlukan oksigen.", tf_false_en: "The blood circulatory system does not need oxygen.",
        exp_bm: "Rangka memberi bentuk, menyokong berat, dan tulang rusuk melindungi peparu dan jantung.", exp_en: "The skeleton gives shape, supports weight, and the ribs protect lungs and heart.",
        exp_false_bm: "Darah membawa oksigen ke seluruh badan.", exp_false_en: "Blood carries oxygen to the whole body.",
        hint_bm: "Tulang-tulang badan.", hint_en: "Bones of the body.",
        match_q_bm: "Sistem Tubuh", match_q_en: "Body System", match_opt1_bm: "Rangka - Pelindung organ", match_opt2_bm: "Peredaran Darah - Angkut oksigen", match_opt1_en: "Skeleton - Organ protector", match_opt2_en: "Circulatory - Transport oxygen",
        label_q_bm: "Tulang utama", label_q_en: "Main bones", dd_q_bm: "Padankan tulang dan fungsi", dd_q_en: "Match bone and function",
        fill_q_bm: "Tulang rusuk melindungi _______ dan jantung.", fill_q_en: "The ribs protect the _______ and heart.",
        obs_q_bm: "Denyutan nadi selepas bersenam.", obs_q_en: "Pulse rate after exercising.", obs_ans_bm: "Semakin laju kerana jantung mengepam lebih darah.", obs_ans_en: "Faster because the heart pumps more blood.",
        exp_ana_q_bm: "Jika tulang patah?", exp_ana_q_en: "If a bone breaks?", exp_ana_ans_bm: "Pergerakan dan sokongan badan terjejas.", exp_ana_ans_en: "Movement and body support are affected.",
        graph_q_bm: "kadar denyutan nadi?", graph_q_en: "pulse rate?", graph_ans_bm: "Meningkat dengan aktiviti cergas", graph_ans_en: "Increases with vigorous activity",
        table_q_bm: "komponen darah?", table_q_en: "blood components?", table_ans_bm: "Oksigen, nutrien, air", table_ans_en: "Oxygen, nutrients, water",
        kbat_q_bm: "Bagaimanakah sistem rangka dan sistem peredaran darah bekerjasama?", kbat_q_en: "How do the skeletal and circulatory systems work together?", kbat_ans_bm: "Tulang rusuk (rangka) melindungi jantung (peredaran darah) yang mengepam darah.", kbat_ans_en: "Ribs (skeleton) protect the heart (circulatory) that pumps blood.",
        stem_q_bm: "Model tangan robotik.", stem_q_en: "Robotic hand model.", stem_ans_bm: "Tunjuk fungsi sendi dan rangka.", stem_ans_en: "Show joint and skeleton function.",
        real_q_bm: "Mencegah osteoporosis.", real_q_en: "Preventing osteoporosis.", real_ans_bm: "Minum susu (kalsium untuk tulang).", real_ans_en: "Drink milk (calcium for bones).",
        game_q_bm: "Pilih fungsi sendi.", game_q_en: "Choose joint function.", svg: "svg_y5_human_system"
    }
];

const f_t3 = [
    {
        q_bm: "Apakah maksud kemandirian spesies haiwan?", q_en: "What is the meaning of animal species survival?",
        correct_bm: "Keupayaan haiwan mengekalkan spesiesnya daripada kepupusan", wrong1_bm: "Memburu haiwan lain", wrong2_bm: "Berpindah ke tempat panas", wrong3_bm: "Bertukar saiz badan",
        correct_en: "The ability of animals to maintain their species from extinction", wrong1_en: "Hunting other animals", wrong2_en: "Moving to hot places", wrong3_en: "Changing body size",
        tf_true_bm: "Sotong menyembur dakwat hitam untuk mengelirukan musuh.", tf_true_en: "Squids spray black ink to confuse enemies.",
        tf_false_bm: "Pengeluar dalam rantai makanan sentiasa haiwan herbiovor.", tf_false_en: "The producer in a food chain is always a herbivore.",
        exp_bm: "Haiwan perlu berlindung dari musuh, cuaca, dan memastikan anaknya hidup.", exp_en: "Animals need to protect themselves from enemies, weather, and ensure young survive.",
        exp_false_bm: "Pengeluar sentiasa tumbuhan hijau.", exp_false_en: "Producers are always green plants.",
        hint_bm: "Tidak pupus.", hint_en: "Not extinct.",
        match_q_bm: "Ciri Keselamatan Haiwan", match_q_en: "Animal Safety Features", match_opt1_bm: "Landak - Duri tajam", match_opt2_bm: "Penyu - Cangkerang keras", match_opt1_en: "Porcupine - Sharp quills", match_opt2_en: "Turtle - Hard shell",
        label_q_bm: "Rantai Makanan", label_q_en: "Food Chain", dd_q_bm: "Bina siratan makanan", dd_q_en: "Build food web",
        fill_q_bm: "Haiwan mamalia menjaga _______ untuk memastikan kemandirian spesiesnya.", fill_q_en: "Mammals take care of their _______ to ensure species survival.",
        obs_q_bm: "Katak mempunyai telur yang banyak.", obs_q_en: "Frogs have many eggs.", obs_ans_bm: "Supaya sebahagian telur dapat menetas walaupun dimakan.", obs_ans_en: "So some eggs hatch even if eaten.",
        exp_ana_q_bm: "Kesan burung helang berkurangan?", exp_ana_q_en: "Effect of decreasing eagles?", exp_ana_ans_bm: "Populasi ular atau tikus akan bertambah.", exp_ana_ans_en: "Snake or rat population will increase.",
        graph_q_bm: "perubahan populasi pengguna?", graph_q_en: "consumer population change?", graph_ans_bm: "Bergantung kepada pengeluar", graph_ans_en: "Depends on producers",
        table_q_bm: "haiwan bermigrasi?", table_q_en: "migrating animals?", table_ans_bm: "Burung layang-layang, ikan paus", table_ans_en: "Swallows, whales",
        kbat_q_bm: "Apakah yang akan berlaku jika pengeluar mati akibat kemarau?", kbat_q_en: "What will happen if producers die due to drought?", kbat_ans_bm: "Pengguna primer hilang sumber makanan, menjejaskan seluruh siratan makanan.", kbat_ans_en: "Primary consumers lose food sources, affecting the whole food web.",
        stem_q_bm: "Bina model haiwan rekaan.", stem_q_en: "Build an imaginary animal model.", stem_ans_bm: "Tambah ciri perlindungan (duri/racun).", stem_ans_en: "Add protection features (quills/poison).",
        real_q_bm: "Pembalakan haram.", real_q_en: "Illegal logging.", real_ans_bm: "Memusnahkan habitat haiwan.", real_ans_en: "Destroys animal habitats.",
        game_q_bm: "Pilih ciri perlindungan haiwan.", game_q_en: "Choose animal protection feature.", svg: "svg_y5_animal_survival"
    }
];

const f_t4 = [
    {
        q_bm: "Bagaimanakah buah kelapa dipencarkan?", q_en: "How are coconuts dispersed?",
        correct_bm: "Melalui air", wrong1_bm: "Melalui angin", wrong2_bm: "Melalui haiwan", wrong3_bm: "Melalui mekanisme letupan",
        correct_en: "By water", wrong1_en: "By wind", wrong2_en: "By animals", wrong3_en: "By explosive mechanism",
        tf_true_bm: "Biji benih dipencarkan jauh dari pokok induk untuk mengelakkan persaingan.", tf_true_en: "Seeds are dispersed away from the parent tree to avoid competition.",
        tf_false_bm: "Buah durian dipencarkan oleh angin.", tf_false_en: "Durian fruits are dispersed by wind.",
        exp_bm: "Kelapa ringan, mempunyai rongga udara dan sabut membolehkannya terapung di air.", exp_en: "Coconuts are light, have air cavities and husk allowing them to float on water.",
        exp_false_bm: "Durian dipencarkan oleh haiwan (dan manusia).", exp_false_en: "Durians are dispersed by animals (and humans).",
        hint_bm: "Buah yang jatuh di pantai.", hint_en: "Fruit that falls on the beach.",
        match_q_bm: "Cara Pencaran Biji Benih", match_q_en: "Methods of Seed Dispersal", match_opt1_bm: "Angin - Lalang, Dandelion", match_opt2_bm: "Letupan - Buah Getah, Keembung", match_opt1_en: "Wind - Lalang, Dandelion", match_opt2_en: "Explosive - Rubber fruit, Balsam",
        label_q_bm: "Struktur buah", label_q_en: "Fruit structure", dd_q_bm: "Kelaskan cara pencaran", dd_q_en: "Classify dispersal method",
        fill_q_bm: "Buah yang berwarna terang dan berbau manis dipencarkan oleh _______.", fill_q_en: "Fruits that are brightly colored and sweet-smelling are dispersed by _______.",
        obs_q_bm: "Buah getah kering berbunyi kuat.", obs_q_en: "Dry rubber fruits make a loud sound.", obs_ans_bm: "Ia meletup untuk memencarkan biji benih.", obs_ans_en: "It explodes to disperse seeds.",
        exp_ana_q_bm: "Kaji pertumbuhan anak pokok rapat vs jauh.", exp_ana_q_en: "Study seedling growth close vs far.", exp_ana_ans_bm: "Rapat akan bersaing untuk air dan cahaya.", exp_ana_ans_en: "Close will compete for water and light.",
        graph_q_bm: "jarak pencaran vs persaingan?", graph_q_en: "dispersal distance vs competition?", graph_ans_bm: "Semakin jauh, kurang persaingan", graph_ans_en: "Further away, less competition",
        table_q_bm: "ciri pencaran angin?", table_q_en: "wind dispersal features?", table_ans_bm: "Kecil, ringan, bersayap", table_ans_en: "Small, light, winged",
        kbat_q_bm: "Mengapakah lalang cepat membiak di kawasan tanah lapang?", kbat_q_en: "Why does lalang spread quickly in open fields?", kbat_ans_bm: "Biji benihnya sangat ringan dan mudah dibawa angin ke merata tempat.", kbat_ans_en: "Its seeds are very light and easily carried by wind everywhere.",
        stem_q_bm: "Reka bentuk biji benih payun terjun.", stem_q_en: "Design parachute seeds.", stem_ans_bm: "Guna kertas ringan (mimik angin).", stem_ans_en: "Use light paper (mimic wind).",
        real_q_bm: "Burung memakan betik.", real_q_en: "Bird eating papaya.", real_ans_bm: "Biji benih dibuang bersama najis (pencaran haiwan).", real_ans_en: "Seeds excreted with droppings (animal dispersal).",
        game_q_bm: "Tentukan agen pencaran.", game_q_en: "Determine the dispersal agent.", svg: "svg_y5_plant_survival"
    }
];

const f_t5 = [
    {
        q_bm: "Apakah fungsi suis dalam litar elektrik?", q_en: "What is the function of a switch in an electrical circuit?",
        correct_bm: "Menyambung dan memutuskan litar", wrong1_bm: "Membekalkan tenaga elektrik", wrong2_bm: "Menghasilkan cahaya", wrong3_bm: "Membakar wayar",
        correct_en: "To connect and disconnect the circuit", wrong1_en: "Supply electrical energy", wrong2_en: "Produce light", wrong3_en: "Burn the wire",
        tf_true_bm: "Dalam litar selari, jika satu mentol terbakar, mentol lain masih menyala.", tf_true_en: "In a parallel circuit, if one bulb burns out, the others stay lit.",
        tf_false_bm: "Litar bersiri lebih cerah dari litar selari jika banyak mentol ditambah.", tf_false_en: "A series circuit is brighter than a parallel if many bulbs are added.",
        exp_bm: "Suis mengawal aliran arus. Litar ditutup: arus mengalir. Litar dibuka: arus terputus.", exp_en: "Switch controls current flow. Closed circuit: current flows. Open circuit: current stops.",
        exp_false_bm: "Litar selari kekal cerah walaupun banyak mentol ditambah.", exp_false_en: "Parallel circuits stay bright even if many bulbs are added.",
        hint_bm: "Buka atau tutup lampu.", hint_en: "Turn on or off the light.",
        match_q_bm: "Komponen Elektrik", match_q_en: "Electrical Components", match_opt1_bm: "Sel Kering - Sumber tenaga", match_opt2_bm: "Mentol - Keluar cahaya", match_opt1_en: "Dry Cell - Energy source", match_opt2_en: "Bulb - Gives out light",
        label_q_bm: "Litar bersiri vs selari", label_q_en: "Series vs parallel circuit", dd_q_bm: "Susun litar elektrik", dd_q_en: "Arrange electrical circuit",
        fill_q_bm: "Wayar elektrik diperbuat daripada kuprum kerana ia adalah _______ elektrik yang baik.", fill_q_en: "Electrical wires are made of copper because it is a good electrical _______.",
        obs_q_bm: "Mentol menjadi malap dalam litar bersiri apabila ditambah mentol baharu.", obs_q_en: "Bulb becomes dim in series circuit when a new bulb is added.", obs_ans_bm: "Tenaga dikongsi antara mentol.", obs_ans_en: "Energy is shared between bulbs.",
        exp_ana_q_bm: "Kesan tambah sel kering.", exp_ana_q_en: "Effect of adding dry cells.", exp_ana_ans_bm: "Mentol menjadi lebih cerah.", exp_ana_ans_en: "Bulb becomes brighter.",
        graph_q_bm: "bilangan mentol (bersiri) vs kecerahan?", graph_q_en: "number of bulbs (series) vs brightness?", graph_ans_bm: "Semakin banyak mentol, kecerahan menurun", graph_ans_en: "More bulbs, brightness decreases",
        table_q_bm: "ciri litar selari?", table_q_en: "parallel circuit features?", table_ans_bm: "Banyak laluan arus", table_ans_en: "Multiple current paths",
        kbat_q_bm: "Mengapakah lampu di rumah dipasang menggunakan litar selari?", kbat_q_en: "Why are house lights wired in a parallel circuit?", kbat_ans_bm: "Supaya setiap lampu boleh dikawal secara berasingan dan jika satu rosak, yang lain tidak terjejas.", kbat_ans_en: "So each light can be controlled separately and if one breaks, others are not affected.",
        stem_q_bm: "Reka suis automatik.", stem_q_en: "Design an automatic switch.", stem_ans_bm: "Gunakan klip kertas dan dawai.", stem_ans_en: "Use paper clips and wire.",
        real_q_bm: "Pengendalian plag basah.", real_q_en: "Handling a wet plug.", real_ans_bm: "Elakkan, risiko renjatan elektrik.", real_ans_en: "Avoid, risk of electric shock.",
        game_q_bm: "Bina litar yang berfungsi.", game_q_en: "Build a working circuit.", svg: "svg_y5_electricity"
    }
];

const f_t6 = [
    {
        q_bm: "Apakah itu haba?", q_en: "What is heat?",
        correct_bm: "Satu bentuk tenaga yang menjadikan bahan panas", wrong1_bm: "Darjah kepanasan suatu objek", wrong2_bm: "Cahaya matahari", wrong3_bm: "Sejenis bahan kimia",
        correct_en: "A form of energy that makes materials hot", wrong1_en: "The degree of hotness of an object", wrong2_en: "Sunlight", wrong3_en: "A type of chemical",
        tf_true_bm: "Bahan mengembang apabila menerima haba.", tf_true_en: "Materials expand when receiving heat.",
        tf_false_bm: "Suhu diukur menggunakan pembaris.", tf_false_en: "Temperature is measured using a ruler.",
        exp_bm: "Haba adalah tenaga, manakala suhu adalah ukuran darjah kepanasan (diukur dengan termometer).", exp_en: "Heat is energy, while temperature is the measure of hotness degree (measured with thermometer).",
        exp_false_bm: "Suhu diukur menggunakan termometer.", exp_false_en: "Temperature is measured using a thermometer.",
        hint_bm: "Berkaitan kepanasan dan kesejukan.", hint_en: "Related to hotness and coldness.",
        match_q_bm: "Kesan Haba", match_q_en: "Effects of Heat", match_opt1_bm: "Menerima Haba - Mengembang (suhu naik)", match_opt2_bm: "Kehilangan Haba - Mengecut (suhu turun)", match_opt1_en: "Receiving Heat - Expands (temperature rises)", match_opt2_en: "Losing Heat - Contracts (temperature drops)",
        label_q_bm: "Bilah dwilogam penggera kebakaran", label_q_en: "Bimetallic strip in fire alarm", dd_q_bm: "Aplikasi pengembangan", dd_q_en: "Expansion applications",
        fill_q_bm: "Ruang pada sambungan landasan keretapi membenarkan besi _______ ketika cuaca panas.", fill_q_en: "Gaps on railway tracks allow iron to _______ during hot weather.",
        obs_q_bm: "Bola besi panas tidak muat gelang.", obs_q_en: "Hot iron ball does not fit through ring.", obs_ans_bm: "Besi telah mengembang.", obs_ans_en: "Iron has expanded.",
        exp_ana_q_bm: "Rendam botol kosong berbelon dalam air panas.", exp_ana_q_en: "Submerge empty ballooned bottle in hot water.", exp_ana_ans_bm: "Belon mengembang kerana udara dipanaskan.", exp_ana_ans_en: "Balloon expands because air is heated.",
        graph_q_bm: "suhu air didih atas pemanas?", graph_q_en: "boiling water temp on heater?", graph_ans_bm: "Naik hingga 100°C dan malar", graph_ans_en: "Rises to 100°C and stays constant",
        table_q_bm: "skala termometer?", table_q_en: "thermometer scale?", table_ans_bm: "Darjah Celsius (°C)", table_ans_en: "Degree Celsius (°C)",
        kbat_q_bm: "Mengapakah kabel elektrik dipasang kendur sedikit pada tiang?", kbat_q_en: "Why are electrical cables installed slightly loose on poles?", kbat_ans_bm: "Supaya kabel tidak putus apabila ia mengecut pada waktu malam yang sejuk.", kbat_ans_en: "So the cable does not snap when it contracts during cold nights.",
        stem_q_bm: "Termometer buatan sendiri.", stem_q_en: "Homemade thermometer.", stem_ans_bm: "Guna botol, straw dan air berwarna.", stem_ans_en: "Use bottle, straw and colored water.",
        real_q_bm: "Membuka penutup balang ketat.", real_q_en: "Opening a tight jar lid.", real_ans_bm: "Rendam penutup dalam air panas supaya mengembang.", real_ans_en: "Soak lid in hot water so it expands.",
        game_q_bm: "Padankan kesan pengembangan.", game_q_en: "Match expansion effects.", svg: "svg_y5_heat"
    }
];

const f_t7 = [
    {
        q_bm: "Apakah faktor yang menyebabkan pengaratan?", q_en: "What factors cause rusting?",
        correct_bm: "Air dan udara (oksigen)", wrong1_bm: "Air dan cahaya", wrong2_bm: "Udara dan haba", wrong3_bm: "Asid dan minyak",
        correct_en: "Water and air (oxygen)", wrong1_en: "Water and light", wrong2_en: "Air and heat", wrong3_en: "Acid and oil",
        tf_true_bm: "Mengecat permukaan besi boleh mencegah pengaratan.", tf_true_en: "Painting an iron surface can prevent rusting.",
        tf_false_bm: "Objek plastik boleh berkarat jika terdedah kepada hujan.", tf_false_en: "Plastic objects can rust if exposed to rain.",
        exp_bm: "Besi memerlukan air dan udara (oksigen) serentak untuk berkarat.", exp_en: "Iron requires both water and air (oxygen) to rust.",
        exp_false_bm: "Hanya objek yang diperbuat daripada besi boleh berkarat.", exp_false_en: "Only objects made of iron can rust.",
        hint_bm: "Hujan basah dan angin.", hint_en: "Wet rain and wind.",
        match_q_bm: "Cara Mencegah Pengaratan", match_q_en: "Ways to Prevent Rusting", match_opt1_bm: "Rantai basikal - Sapu gris", match_opt2_bm: "Pagar besi - Mengecat", match_opt1_en: "Bicycle chain - Apply grease", match_opt2_en: "Iron gate - Painting",
        label_q_bm: "Faktor Pengaratan", label_q_en: "Rusting Factors", dd_q_bm: "Syarat karat", dd_q_en: "Conditions for rust",
        fill_q_bm: "Paku besi di dalam tiub mengandungi minyak sawit tidak akan berkarat kerana ketiadaan _______.", fill_q_en: "Iron nails in a tube containing palm oil will not rust due to the absence of _______.",
        obs_q_bm: "Paku dalam air mendidih bertutup minyak.", obs_q_en: "Nail in boiled water covered with oil.", obs_ans_bm: "Tidak berkarat (tiada udara).", obs_ans_en: "Does not rust (no air).",
        exp_ana_q_bm: "Gunakan kalsium klorida kontang dalam eksperimen.", exp_ana_q_en: "Use anhydrous calcium chloride in experiment.", exp_ana_ans_bm: "Untuk menyerap wap air (menghalang air).", exp_ana_ans_en: "To absorb water vapor (blocking water).",
        graph_q_bm: "kadar pengaratan di tepi laut?", graph_q_en: "rusting rate by the sea?", graph_ans_bm: "Lebih cepat berkarat akibat garam", graph_ans_en: "Rusts faster due to salt",
        table_q_bm: "bahan yang berkarat?", table_q_en: "materials that rust?", table_ans_bm: "Paku, jarum, pagar besi", table_ans_en: "Nails, needles, iron gates",
        kbat_q_bm: "Mengapakah bahagian bawah kapal laut dicat dengan cat anti-karat khas?", kbat_q_en: "Why is the bottom of a ship painted with special anti-rust paint?", kbat_ans_bm: "Kerana air laut bergaram mempercepatkan proses pengaratan besi kapal.", kbat_ans_en: "Because salty seawater accelerates the rusting process of the ship's iron.",
        stem_q_bm: "Uji keberkesanan agen pencegah karat.", stem_q_en: "Test effectiveness of rust preventives.", stem_ans_bm: "Salut paku dengan minyak, cat, cuka.", stem_ans_en: "Coat nails with oil, paint, vinegar.",
        real_q_bm: "Menjaga pisau cukur.", real_q_en: "Maintaining a razor.", real_ans_bm: "Lap kering selepas digunakan.", real_ans_en: "Wipe dry after use.",
        game_q_bm: "Pilih objek yang boleh berkarat.", game_q_en: "Choose objects that can rust.", svg: "svg_y5_rusting"
    }
];

const f_t8 = [
    {
        q_bm: "Apakah proses perubahan keadaan air dari cecair kepada gas?", q_en: "What is the process of water state change from liquid to gas?",
        correct_bm: "Penyejatan / Pendidihan", wrong1_bm: "Peleburan", wrong2_bm: "Pembekuan", wrong3_bm: "Kondensasi",
        correct_en: "Evaporation / Boiling", wrong1_en: "Melting", wrong2_en: "Freezing", wrong3_en: "Condensation",
        tf_true_bm: "Pepejal mempunyai bentuk dan isipadu yang tetap.", tf_true_en: "Solids have fixed shape and volume.",
        tf_false_bm: "Gas tidak mempunyai jisim.", tf_false_en: "Gas does not have mass.",
        exp_bm: "Penyejatan mengubah air (cecair) menjadi wap air (gas).", exp_en: "Evaporation changes water (liquid) into water vapor (gas).",
        exp_false_bm: "Gas mempunyai jisim dan memenuhi ruang (contoh: belon ditiup berat).", exp_false_en: "Gas has mass and occupies space (e.g., blown balloon is heavy).",
        hint_bm: "Air mendidih mengeluarkan wap.", hint_en: "Boiling water emits steam.",
        match_q_bm: "Perubahan Keadaan Air", match_q_en: "Water State Changes", match_opt1_bm: "Kondensasi - Gas ke Cecair", match_opt2_bm: "Pembekuan - Cecair ke Pepejal", match_opt1_en: "Condensation - Gas to Liquid", match_opt2_en: "Freezing - Liquid to Solid",
        label_q_bm: "Susunan zarah", label_q_en: "Particle arrangement", dd_q_bm: "Kitaran Air Semulajadi", dd_q_en: "Natural Water Cycle",
        fill_q_bm: "Ais yang diletakkan di ruang bilik akan mengalami proses _______.", fill_q_en: "Ice placed in a room will undergo the process of _______.",
        obs_q_bm: "Titisan air pada luar gelas ais.", obs_q_en: "Water droplets on the outside of an ice glass.", obs_ans_bm: "Kondensasi wap air dari udara sekitar.", obs_ans_en: "Condensation of water vapor from surrounding air.",
        exp_ana_q_bm: "Mengeringkan baju di ampaian.", exp_ana_q_en: "Drying clothes on a clothesline.", exp_ana_ans_bm: "Air tersejat ke udara (Penyejatan).", exp_ana_ans_en: "Water evaporates into the air (Evaporation).",
        graph_q_bm: "suhu vs masa peleburan ais?", graph_q_en: "temp vs time of ice melting?", graph_ans_bm: "Suhu malar di 0°C sehingga cair sepenuhnya", graph_ans_en: "Temp constant at 0°C until fully melted",
        table_q_bm: "ciri-ciri cecair?", table_q_en: "characteristics of liquids?", table_ans_bm: "Bentuk ikut bekas, isipadu tetap", table_ans_en: "Shape follows container, volume fixed",
        kbat_q_bm: "Bagaimanakah kitaran air semula jadi menjamin kelangsungan hidup?", kbat_q_en: "How does the natural water cycle ensure survival?", kbat_ans_bm: "Ia membekalkan air tawar yang bersih ke permukaan bumi berulang kali.", kbat_ans_en: "It supplies clean fresh water to the earth's surface repeatedly.",
        stem_q_bm: "Bina alat penyulingan air.", stem_q_en: "Build a water distillation tool.", stem_ans_bm: "Gunakan plastik untuk perangkap kondensasi wap.", stem_ans_en: "Use plastic to trap vapor condensation.",
        real_q_bm: "Mengurangkan genangan air.", real_q_en: "Reducing water puddles.", real_ans_bm: "Cuaca panas menyejat air.", real_ans_en: "Hot weather evaporates water.",
        game_q_bm: "Padankan keadaan jirim.", game_q_en: "Match state of matter.", svg: "svg_y5_matter"
    }
];

const f_t9 = [
    {
        q_bm: "Berapa lamakah masa untuk Bulan melengkapkan satu pusingan mengelilingi Bumi?", q_en: "How long does it take for the Moon to complete one revolution around the Earth?",
        correct_bm: "Kira-kira 27 1/3 hari (hampir sebulan)", wrong1_bm: "24 jam", wrong2_bm: "365 hari", wrong3_bm: "7 hari",
        correct_en: "About 27 1/3 days (almost a month)", wrong1_en: "24 hours", wrong2_en: "365 days", wrong3_en: "7 days",
        tf_true_bm: "Bulan tidak mengeluarkan cahaya sendiri, ia memantulkan cahaya matahari.", tf_true_en: "The Moon does not produce its own light, it reflects sunlight.",
        tf_false_bm: "Fasa bulan purnama berlaku apabila Bulan berada di antara Bumi dan Matahari.", tf_false_en: "Full moon phase occurs when the Moon is between Earth and Sun.",
        exp_bm: "Bulan beredar mengelilingi Bumi, menyebabkan perubahan fasa yang kita lihat.", exp_en: "The Moon revolves around the Earth, causing the changing phases we see.",
        exp_false_bm: "Anak bulan berlaku apabila Bulan berada di antara Bumi dan Matahari.", exp_false_en: "New moon occurs when the Moon is between Earth and Sun.",
        hint_bm: "Satu putaran takwim Hijrah.", hint_en: "One rotation of the Hijri calendar.",
        match_q_bm: "Fasa Bulan", match_q_en: "Moon Phases", match_opt1_bm: "Bulan Sabit - Nipis melengkung", match_opt2_bm: "Bulan Purnama - Bulat penuh", match_opt1_en: "Crescent - Thinly curved", match_opt2_en: "Full Moon - Full circle",
        label_q_bm: "Buruj", label_q_en: "Constellation", dd_q_bm: "Susun fasa bulan", dd_q_en: "Arrange moon phases",
        fill_q_bm: "Buruj _______ berbentuk seperti seorang pemburu.", fill_q_en: "The _______ constellation looks like a hunter.",
        obs_q_bm: "Permukaan bulan sentiasa sama menghadap Bumi.", obs_q_en: "The moon's surface facing Earth is always the same.", obs_ans_bm: "Masa putaran pada paksi sama dengan masa peredaran.", obs_ans_en: "Rotation time on axis equals revolution time.",
        exp_ana_q_bm: "Kegunaan buruj pada zaman dahulu.", exp_ana_q_en: "Uses of constellations in ancient times.", exp_ana_ans_bm: "Menunjukkan arah dan musim menanam.", exp_ana_ans_en: "Show direction and planting season.",
        graph_q_bm: "kecerahan bulan dari anak bulan ke purnama?", graph_q_en: "moon brightness from new moon to full moon?", graph_ans_bm: "Semakin meningkat", graph_ans_en: "Increasing",
        table_q_bm: "arah buruj?", table_q_en: "constellation directions?", table_ans_bm: "Pari (Selatan), Biduk (Utara)", table_ans_en: "Southern Cross (South), Big Dipper (North)",
        kbat_q_bm: "Mengapakah bentuk Bulan kelihatan berbeza setiap malam?", kbat_q_en: "Why does the shape of the Moon look different every night?", kbat_ans_bm: "Kerana kedudukan Bulan berubah semasa ia beredar mengelilingi Bumi, mengubah bahagian yang disinari matahari.", kbat_ans_en: "Because the Moon's position changes as it revolves around Earth, changing the sunlit part.",
        stem_q_bm: "Bina projektor buruj.", stem_q_en: "Build a constellation projector.", stem_ans_bm: "Tebuk lubang pada cawan kertas dan suluh.", stem_ans_en: "Poke holes in paper cup and shine light.",
        real_q_bm: "Menyambut Awal Muharram.", real_q_en: "Celebrating Awal Muharram.", real_ans_bm: "Ditentukan dengan melihat fasa anak bulan.", real_ans_en: "Determined by sighting the new moon phase.",
        game_q_bm: "Kenal pasti buruj.", game_q_en: "Identify constellations.", svg: "svg_y5_moon_constellation"
    }
];

const f_t10 = [
    {
        q_bm: "Apakah yang dimaksudkan dengan mesin kompleks?", q_en: "What is meant by a complex machine?",
        correct_bm: "Alat yang terdiri daripada gabungan dua atau lebih mesin ringkas", wrong1_bm: "Alat yang menggunakan elektrik sahaja", wrong2_bm: "Mesin yang susah digunakan", wrong3_bm: "Tuas dan baji sahaja",
        correct_en: "A tool consisting of a combination of two or more simple machines", wrong1_en: "A tool that only uses electricity", wrong2_en: "A machine that is hard to use", wrong3_en: "Only lever and wedge",
        tf_true_bm: "Basikal adalah contoh mesin kompleks.", tf_true_en: "A bicycle is an example of a complex machine.",
        tf_false_bm: "Pisau adalah mesin kompleks.", tf_false_en: "A knife is a complex machine.",
        exp_bm: "Mesin kompleks menjadikan kerja jauh lebih mudah dengan menggabungkan mesin ringkas seperti roda dan gandar, skru, dan tuas.", exp_en: "Complex machines make work much easier by combining simple machines like wheel and axle, screw, and lever.",
        exp_false_bm: "Pisau adalah mesin ringkas (baji).", exp_false_en: "A knife is a simple machine (wedge).",
        hint_bm: "Lebih dari satu fungsi.", hint_en: "More than one function.",
        match_q_bm: "Komponen Mesin Basikal", match_q_en: "Bicycle Machine Components", match_opt1_bm: "Roda dan gandar - Tayar dan pedal", match_opt2_bm: "Tuas - Brek tangan", match_opt1_en: "Wheel and axle - Tires and pedals", match_opt2_en: "Lever - Hand brake",
        label_q_bm: "Mesin di gunting kuku", label_q_en: "Machines in nail clippers", dd_q_bm: "Kenal pasti gabungan mesin", dd_q_en: "Identify machine combinations",
        fill_q_bm: "Kereta sorong menggabungkan mesin ringkas tuas dan _______.", fill_q_en: "A wheelbarrow combines the simple machines lever and _______.",
        obs_q_bm: "Membuka botol menggunakan pembuka gabus botol.", obs_q_en: "Opening a bottle using a corkscrew.", obs_ans_bm: "Menggunakan skru, tuas, dan roda gandar.", obs_ans_en: "Uses screw, lever, and wheel axle.",
        exp_ana_q_bm: "Tujuan penciptaan mesin mampan.", exp_ana_q_en: "Purpose of inventing sustainable machines.", exp_ana_ans_bm: "Untuk kelestarian alam dan tahan lama.", exp_ana_ans_en: "For environmental sustainability and durability.",
        graph_q_bm: "masa disiapkan vs jenis mesin?", graph_q_en: "completion time vs machine type?", graph_ans_bm: "Mesin kompleks menjimatkan masa paling banyak", graph_ans_en: "Complex machines save the most time",
        table_q_bm: "mesin dalam pemutar telur?", table_q_en: "machines in an egg beater?", table_ans_bm: "Roda dan gandar, gear", table_ans_en: "Wheel and axle, gear",
        kbat_q_bm: "Bagaimanakah kren membantu pembinaan bangunan pencakar langit?", kbat_q_en: "How does a crane help in building skyscrapers?", kbat_ans_bm: "Kren menggabungkan takal besar dan tuas untuk mengangkat beban yang sangat berat ke tempat tinggi.", kbat_ans_en: "A crane combines large pulleys and levers to lift very heavy loads to high places.",
        stem_q_bm: "Reka kenderaan mainan.", stem_q_en: "Design a toy vehicle.", stem_ans_bm: "Guna roda gandar dan badan aerodinamik.", stem_ans_en: "Use wheel and axle and aerodynamic body.",
        real_q_bm: "Menaikkan bendera.", real_q_en: "Raising a flag.", real_ans_bm: "Menggunakan takal (mudahkan daya tarikan).", real_ans_en: "Using a pulley (eases pulling force).",
        game_q_bm: "Cari mesin ringkas tersembunyi.", game_q_en: "Find hidden simple machines.", svg: "svg_y5_complex_machine"
    }
];

generateTopicData(1, "Inkuiri Dalam Sains", "Kemahiran Saintifik", "KPS & KM", "1.1 KPS", "1.1.1 - 1.1.12", "Mempraktikkan kemahiran saintifik yang lebih kompleks.", "y5_kemahiran_saintifik", f_t1);
generateTopicData(2, "Sains Hayat", "Manusia", "Sistem Rangka & Peredaran Darah", "2.1 Sistem Rangka, 2.2 Peredaran Darah", "2.1.1, 2.2.1", "Memahami sistem rangka manusia dan sistem peredaran darah.", "y5_manusia", f_t2);
generateTopicData(3, "Sains Hayat", "Haiwan", "Kemandirian Spesies", "3.1 Kemandirian, 3.2 Siratan Makanan", "3.1.1, 3.2.1", "Mengaitkan penyesuaian haiwan dengan kemandirian spesies.", "y5_haiwan", f_t3);
generateTopicData(4, "Sains Hayat", "Tumbuhan", "Kemandirian Spesies", "4.1 Kemandirian, 4.2 Pencaran", "4.1.1, 4.2.1", "Mengkaji pencaran biji benih dan perlindungan tumbuhan.", "y5_tumbuhan", f_t4);
generateTopicData(5, "Sains Fizikal", "Elektrik", "Litar Bersiri & Selari", "5.1 Sumber Elektrik, 5.2 Litar", "5.1.1, 5.2.1", "Membezakan dan membina litar bersiri serta selari.", "y5_elektrik", f_t5);
generateTopicData(6, "Sains Fizikal", "Haba", "Suhu & Kesan Haba", "6.1 Haba dan Suhu", "6.1.1", "Mengkaji suhu dan prinsip pengembangan pengecutan bahan.", "y5_haba", f_t6);
generateTopicData(7, "Sains Bahan", "Pengaratan", "Faktor & Pencegahan Karat", "7.1 Pengaratan Bahan", "7.1.1", "Memahami syarat pengaratan besi dan cara mencegahnya.", "y5_pengaratan", f_t7);
generateTopicData(8, "Sains Bahan", "Jirim", "Keadaan Jirim & Perubahan", "8.1 Keadaan Jirim, 8.2 Perubahan", "8.1.1, 8.2.1", "Mengenal pasti keadaan jirim dan proses perubahan air.", "y5_jirim", f_t8);
generateTopicData(9, "Bumi dan Angkasa", "Bumi, Bulan dan Angkasa", "Fasa Bulan & Buruj", "9.1 Fasa Bulan, 9.2 Buruj", "9.1.1, 9.2.1", "Mengkaji buruj di langit dan fasa-fasa peredaran bulan.", "y5_bumi", f_t9);
generateTopicData(10, "Teknologi dan Kehidupan Lestari", "Mesin", "Mesin Kompleks", "10.1 Mesin", "10.1.1", "Menganalisis penggunaan gabungan mesin ringkas dalam alatan.", "y5_mesin", f_t10);

console.log("ALL YEAR 5 REAL DATA GENERATED.");
