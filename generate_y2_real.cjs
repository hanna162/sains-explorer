const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public/interactive_engine/year2');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function generateTopicData(tNum, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective, tag, facts) {
    const items = [];
    let idCounter = 1;
    
    const addItem = (type, q_bm, q_en, opt_bm, opt_en, ans, exp_bm, exp_en, hint_bm, hint_en, svg, diff, bloom, pbd, kbat) => {
        items.push({
            id: `IE_Y2_T${tNum}_${type.toUpperCase()}_${String(idCounter++).padStart(3, '0')}`,
            year: 2, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective,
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
    
    fs.writeFileSync(path.join(dir, `ie_y2_t${tNum}_${tag}.json`), JSON.stringify(items, null, 2));
    console.log(`Generated Topic ${tNum}: ${items.length} items`);
}

const f_t1 = [
    {
        q_bm: "Kemahiran memerhati menggunakan deria yang mana?", q_en: "Which sense is used for observation skills?",
        correct_bm: "Semua deria yang sesuai", wrong1_bm: "Penglihatan sahaja", wrong2_bm: "Pendengaran sahaja", wrong3_bm: "Sentuhan sahaja",
        correct_en: "All appropriate senses", wrong1_en: "Sight only", wrong2_en: "Hearing only", wrong3_en: "Touch only",
        tf_true_bm: "Kita boleh merekod pemerhatian dalam bentuk jadual.", tf_true_en: "We can record observations in a table.",
        tf_false_bm: "Pemerhatian hanya boleh dilukis.", tf_false_en: "Observations can only be drawn.",
        exp_bm: "Pemerhatian boleh direkod dengan pelbagai cara.", exp_en: "Observations can be recorded in various ways.",
        exp_false_bm: "Boleh direkod dengan menulis, melukis atau jadual.", exp_false_en: "Can be recorded by writing, drawing, or tables.",
        hint_bm: "Banyak cara merekod.", hint_en: "Many ways to record.",
        match_q_bm: "Kaedah komunikasi", match_q_en: "Communication method", match_opt1_bm: "Lisan - Bercakap", match_opt2_bm: "Tulisan - Nota", match_opt1_en: "Verbal - Speaking", match_opt2_en: "Written - Notes",
        label_q_bm: "Carta palang", label_q_en: "Bar chart", dd_q_bm: "Susun data", dd_q_en: "Organize data",
        fill_q_bm: "Kita _______ daun mengikut bentuk urat.", fill_q_en: "We _______ leaves according to vein shape.",
        obs_q_bm: "Tinggi pokok ini bertambah.", obs_q_en: "The tree height increases.", obs_ans_bm: "Pokok membesar.", obs_ans_en: "Tree is growing.",
        exp_ana_q_bm: "Mengapa kita guna pembaris?", exp_ana_q_en: "Why do we use a ruler?", exp_ana_ans_bm: "Untuk mengukur panjang.", exp_ana_ans_en: "To measure length.",
        graph_q_bm: "haiwan mana paling banyak?", graph_q_en: "which animal is most?", graph_ans_bm: "Kucing", graph_ans_en: "Cat",
        table_q_bm: "bilangan daun?", table_q_en: "number of leaves?", table_ans_bm: "Bertambah", table_ans_en: "Increasing",
        kbat_q_bm: "Bagaimana mengukur lilitan batang pokok yang tidak rata?", kbat_q_en: "How to measure an uneven tree trunk circumference?", kbat_ans_bm: "Gunakan tali dan ukur tali tersebut.", kbat_ans_en: "Use a string and measure the string.",
        stem_q_bm: "Cipta alat pengukur.", stem_q_en: "Create a measuring tool.", stem_ans_bm: "Pita pengukur buatan sendiri", stem_ans_en: "Homemade measuring tape",
        real_q_bm: "Menyampaikan maklumat eksperimen.", real_q_en: "Presenting experiment information.", real_ans_bm: "Guna graf.", real_ans_en: "Use graphs.",
        game_q_bm: "Cari padanan data.", game_q_en: "Find data match.", svg: "svg_observation"
    }
];

const f_t2 = [
    {
        q_bm: "Apakah yang perlu dilakukan selepas menjalankan penyiasatan di Bilik Sains?", q_en: "What should be done after conducting an investigation in the Science Room?",
        correct_bm: "Membersih dan menyimpan peralatan.", wrong1_bm: "Terus keluar dari bilik.", wrong2_bm: "Tinggalkan sampah di atas meja.", wrong3_bm: "Bermain dengan radas yang kotor.",
        correct_en: "Clean and store the equipment.", wrong1_en: "Just leave the room.", wrong2_en: "Leave trash on the table.", wrong3_en: "Play with dirty apparatus.",
        tf_true_bm: "Buang sampah cecair yang dibenarkan sahaja ke dalam sinki.", tf_true_en: "Only dispose of permitted liquid waste in the sink.",
        tf_false_bm: "Kertas boleh dibuang ke dalam sinki.", tf_false_en: "Paper can be thrown into the sink.",
        exp_bm: "Peralatan mesti dibersihkan dan disimpan dengan selamat.", exp_en: "Equipment must be cleaned and stored safely.",
        exp_false_bm: "Kertas akan menyumbatkan sinki.", exp_false_en: "Paper will clog the sink.",
        hint_bm: "Tanggungjawab selepas eksperimen.", hint_en: "Responsibility after experiment.",
        match_q_bm: "Tindakan di Bilik Sains", match_q_en: "Actions in Science Room", match_opt1_bm: "Kemalangan - Lapor guru", match_opt2_bm: "Sampah pepejal - Bakul sampah", match_opt1_en: "Accident - Report teacher", match_opt2_en: "Solid waste - Dustbin",
        label_q_bm: "Sinki tersumbat", label_q_en: "Clogged sink", dd_q_bm: "Tindakan betul vs salah", dd_q_en: "Correct vs wrong action",
        fill_q_bm: "Laporkan sebarang _______ kepada guru segera.", fill_q_en: "Report any _______ to the teacher immediately.",
        obs_q_bm: "Cermin tingkap pecah.", obs_q_en: "Broken window glass.", obs_ans_bm: "Laporkan kepada guru.", obs_ans_en: "Report to the teacher.",
        exp_ana_q_bm: "Mengapa dilarang berlari di Bilik Sains?", exp_ana_q_en: "Why is running prohibited in the Science Room?", exp_ana_ans_bm: "Boleh terlanggar kawan atau peralatan.", exp_ana_ans_en: "Might bump into friends or equipment.",
        graph_q_bm: "kekerapan kemalangan", graph_q_en: "accident frequency", graph_ans_bm: "Berkurang jika ikut peraturan", graph_ans_en: "Decreases if rules are followed",
        table_q_bm: "jenis bahan buangan", table_q_en: "types of waste", table_ans_bm: "Sisa toksik", table_ans_en: "Toxic waste",
        kbat_q_bm: "Apakah yang akan terjadi jika tiada guru di dalam Bilik Sains?", kbat_q_en: "What would happen if there is no teacher in the Science Room?", kbat_ans_bm: "Murid tidak dibenarkan masuk untuk elak kemalangan.", kbat_ans_en: "Students are not allowed to enter to avoid accidents.",
        stem_q_bm: "Papan tanda amaran", stem_q_en: "Warning sign", stem_ans_bm: "Gunakan simbol yang jelas", stem_ans_en: "Use clear symbols",
        real_q_bm: "Semasa tumpahan air berlaku", real_q_en: "When water spill occurs", real_ans_bm: "Lap dan keringkan lantai.", real_ans_en: "Wipe and dry the floor.",
        game_q_bm: "Pilih tindakan selamat.", game_q_en: "Select safe action.", svg: "svg_safety2"
    }
];

const f_t3 = [
    {
        q_bm: "Bagaimanakah manusia membiak?", q_en: "How do humans reproduce?",
        correct_bm: "Melahirkan anak", wrong1_bm: "Bertelur", wrong2_bm: "Berbelah bagi", wrong3_bm: "Menghasilkan spora",
        correct_en: "Giving birth", wrong1_en: "Laying eggs", wrong2_en: "Fission", wrong3_en: "Producing spores",
        tf_true_bm: "Manusia membiak secara melahirkan anak.", tf_true_en: "Humans reproduce by giving birth.",
        tf_false_bm: "Manusia membiak dengan bertelur.", tf_false_en: "Humans reproduce by laying eggs.",
        exp_bm: "Manusia melahirkan anak untuk menambah bilangan.", exp_en: "Humans give birth to multiply.",
        exp_false_bm: "Burung dan ikan yang bertelur.", exp_false_en: "Birds and fish lay eggs.",
        hint_bm: "Dari perut ibu.", hint_en: "From mother's womb.",
        match_q_bm: "Peringkat Tumbesaran", match_q_en: "Growth Stages", match_opt1_bm: "Bayi - Kanak-kanak", match_opt2_bm: "Remaja - Dewasa", match_opt1_en: "Baby - Child", match_opt2_en: "Teenager - Adult",
        label_q_bm: "Peringkat dewasa", label_q_en: "Adult stage", dd_q_bm: "Susun peringkat umur", dd_q_en: "Order age stages",
        fill_q_bm: "Seseorang akan mengalami perubahan dari segi saiz, berat dan _______.", fill_q_en: "A person will experience changes in size, weight and _______.",
        obs_q_bm: "Baju bayi sudah tidak muat.", obs_q_en: "Baby clothes no longer fit.", obs_ans_bm: "Bayi telah membesar.", obs_ans_en: "Baby has grown.",
        exp_ana_q_bm: "Ukur tinggi setiap tahun.", exp_ana_q_en: "Measure height every year.", exp_ana_ans_bm: "Ketinggian bertambah.", exp_ana_ans_en: "Height increases.",
        graph_q_bm: "berat badan bertambah", graph_q_en: "body weight increases", graph_ans_bm: "Semakin tua semakin berat (hingga dewasa)", graph_ans_en: "Older gets heavier (until adulthood)",
        table_q_bm: "ciri-ciri diwarisi?", table_q_en: "inherited traits?", table_ans_bm: "Warna mata", table_ans_en: "Eye color",
        kbat_q_bm: "Mengapa wajah kita kadangkala mirip datuk atau nenek kita?", kbat_q_en: "Why do we sometimes look like our grandparents?", kbat_ans_bm: "Ciri fizikal diwarisi daripada keturunan.", kbat_ans_en: "Physical traits are inherited from lineage.",
        stem_q_bm: "Bina carta keluarga.", stem_q_en: "Build a family chart.", stem_ans_bm: "Salasilah keluarga", stem_ans_en: "Family tree",
        real_q_bm: "Memilih saiz kasut baru.", real_q_en: "Choosing new shoe size.", real_ans_bm: "Saiz kaki bertambah.", real_ans_en: "Foot size increases.",
        game_q_bm: "Susun gambar bayi hingga dewasa.", game_q_en: "Arrange pictures from baby to adult.", svg: "svg_human_growth"
    }
];

const f_t4 = [
    {
        q_bm: "Haiwan manakah yang bertelur?", q_en: "Which animal lays eggs?",
        correct_bm: "Ayam", wrong1_bm: "Kucing", wrong2_bm: "Lembu", wrong3_bm: "Gajah",
        correct_en: "Chicken", wrong1_en: "Cat", wrong2_en: "Cow", wrong3_en: "Elephant",
        tf_true_bm: "Katak bertelur di dalam air.", tf_true_en: "Frogs lay eggs in the water.",
        tf_false_bm: "Paus adalah ikan yang bertelur.", tf_false_en: "A whale is a fish that lays eggs.",
        exp_bm: "Burung, amfibia dan reptilia biasanya bertelur.", exp_en: "Birds, amphibians and reptiles usually lay eggs.",
        exp_false_bm: "Paus adalah mamalia yang melahirkan anak.", exp_false_en: "Whales are mammals that give birth.",
        hint_bm: "Bukan mamalia.", hint_en: "Not a mammal.",
        match_q_bm: "Cara Pembiakan", match_q_en: "Reproduction Method", match_opt1_bm: "Bertelur - Katak", match_opt2_bm: "Beranak - Kambing", match_opt1_en: "Lays eggs - Frog", match_opt2_en: "Gives birth - Goat",
        label_q_bm: "Kitar hidup Rama-rama", label_q_en: "Butterfly life cycle", dd_q_bm: "Susun kitar hidup", dd_q_en: "Arrange life cycle",
        fill_q_bm: "Kitar hidup katak bermula daripada _______.", fill_q_en: "The life cycle of a frog starts from _______.",
        obs_q_bm: "Telur katak menetas.", obs_q_en: "Frog eggs hatch.", obs_ans_bm: "Menjadi berudu.", obs_ans_en: "Becomes tadpoles.",
        exp_ana_q_bm: "Bandingkan anak haiwan dan induknya.", exp_ana_q_en: "Compare animal young and its parent.", exp_ana_ans_bm: "Anak kucing serupa dengan ibunya.", exp_ana_ans_en: "Kitten looks like its mother.",
        graph_q_bm: "bilangan telur dihasilkan?", graph_q_en: "number of eggs produced?", graph_ans_bm: "Katak hasilkan banyak telur", graph_ans_en: "Frogs produce many eggs",
        table_q_bm: "haiwan serupa induk?", table_q_en: "animals like parent?", table_ans_bm: "Lembu", table_ans_en: "Cow",
        kbat_q_bm: "Mengapa penyu bertelur dalam kuantiti yang sangat banyak?", kbat_q_en: "Why do turtles lay a huge quantity of eggs?", kbat_ans_bm: "Untuk meningkatkan peluang anak penyu hidup kerana banyak pemangsa.", kbat_ans_en: "To increase survival chances as there are many predators.",
        stem_q_bm: "Bina diorama kitar hidup.", stem_q_en: "Build a life cycle diorama.", stem_ans_bm: "Gunakan bahan kitar semula", stem_ans_en: "Use recycled materials",
        real_q_bm: "Melindungi tempat bertelur penyu.", real_q_en: "Protecting turtle nesting sites.", real_ans_bm: "Jangan ganggu telurnya.", real_ans_en: "Don't disturb the eggs.",
        game_q_bm: "Padankan anak dan induk.", game_q_en: "Match young and parent.", svg: "svg_animal_cycle"
    }
];

const f_t5 = [
    {
        q_bm: "Apakah keperluan asas biji benih untuk bercambah?", q_en: "What are the basic needs for a seed to germinate?",
        correct_bm: "Air, udara dan suhu yang sesuai", wrong1_bm: "Cahaya matahari dan tanah", wrong2_bm: "Baja dan air", wrong3_bm: "Udara dan cahaya",
        correct_en: "Water, air and suitable temperature", wrong1_en: "Sunlight and soil", wrong2_en: "Fertilizer and water", wrong3_en: "Air and light",
        tf_true_bm: "Biji benih tidak memerlukan cahaya untuk bercambah.", tf_true_en: "Seeds do not need light to germinate.",
        tf_false_bm: "Biji benih perlukan baja untuk bercambah.", tf_false_en: "Seeds need fertilizer to germinate.",
        exp_bm: "Air, udara dan suhu sesuai sudah cukup untuk percambahan.", exp_en: "Water, air and suitable temperature are enough for germination.",
        exp_false_bm: "Cahaya diperlukan selepas daun tumbuh.", exp_false_en: "Light is needed after leaves grow.",
        hint_bm: "Tiga keperluan utama.", hint_en: "Three main needs.",
        match_q_bm: "Keperluan Tumbuhan", match_q_en: "Plant Needs", match_opt1_bm: "Percambahan - Air, Udara, Suhu", match_opt2_bm: "Tumbesaran - Cahaya, Air, Udara", match_opt1_en: "Germination - Water, Air, Temp", match_opt2_en: "Growth - Light, Water, Air",
        label_q_bm: "Peringkat percambahan", label_q_en: "Germination stage", dd_q_bm: "Susun tumbesaran kacang hijau", dd_q_en: "Arrange green bean growth",
        fill_q_bm: "Tumbuhan membesar dan menambah bilangan _______.", fill_q_en: "Plants grow and increase the number of _______.",
        obs_q_bm: "Biji benih disiram air setiap hari.", obs_q_en: "Seeds are watered every day.", obs_ans_bm: "Akar mula keluar.", obs_ans_en: "Roots start to emerge.",
        exp_ana_q_bm: "Biji benih dalam kapas kering.", exp_ana_q_en: "Seeds in dry cotton.", exp_ana_ans_bm: "Tidak bercambah kerana tiada air.", exp_ana_ans_en: "Does not germinate due to lack of water.",
        graph_q_bm: "ketinggian anak pokok", graph_q_en: "seedling height", graph_ans_bm: "Meningkat setiap hari", graph_ans_en: "Increases every day",
        table_q_bm: "bilangan daun bertambah", table_q_en: "number of leaves increases", table_ans_bm: "Menunjukkan tumbesaran", table_ans_en: "Shows growth",
        kbat_q_bm: "Mengapa pokok di dalam almari gelap menjadi kuning?", kbat_q_en: "Why does a plant in a dark cupboard turn yellow?", kbat_ans_bm: "Kurang cahaya matahari untuk membuat makanan.", kbat_ans_en: "Lack of sunlight to make food.",
        stem_q_bm: "Menanam taugeh dalam botol.", stem_q_en: "Growing bean sprouts in a bottle.", stem_ans_bm: "Gunakan botol gelap", stem_ans_en: "Use a dark bottle",
        real_q_bm: "Memelihara pokok hiasan.", real_q_en: "Taking care of ornamental plants.", real_ans_bm: "Letak di tempat ada cahaya.", real_ans_en: "Place in an area with light.",
        game_q_bm: "Susun langkah menanam biji benih.", game_q_en: "Arrange steps to plant seeds.", svg: "svg_plant_growth"
    }
];

const f_t6 = [
    {
        q_bm: "Manakah antara berikut sumber cahaya?", q_en: "Which of the following is a light source?",
        correct_bm: "Matahari", wrong1_bm: "Bulan", wrong2_bm: "Cermin", wrong3_bm: "Air",
        correct_en: "Sun", wrong1_en: "Moon", wrong2_en: "Mirror", wrong3_en: "Water",
        tf_true_bm: "Bulan bukan sumber cahaya semula jadi.", tf_true_en: "The moon is not a natural light source.",
        tf_false_bm: "Bulan menghasilkan cahayanya sendiri.", tf_false_en: "The moon produces its own light.",
        exp_bm: "Bulan hanya memantulkan cahaya matahari.", exp_en: "The moon only reflects sunlight.",
        exp_false_bm: "Sumber utama cahaya kita ialah Matahari.", exp_false_en: "Our main light source is the Sun.",
        hint_bm: "Bintang besar di siang hari.", hint_en: "Big star in the daytime.",
        match_q_bm: "Sumber Cahaya", match_q_en: "Light Sources", match_opt1_bm: "Semula jadi - Matahari", match_opt2_bm: "Buatan manusia - Lampu suluh", match_opt1_en: "Natural - Sun", match_opt2_en: "Man-made - Flashlight",
        label_q_bm: "Sumber cahaya", label_q_en: "Light source", dd_q_bm: "Asingkan sumber cahaya", dd_q_en: "Separate light sources",
        fill_q_bm: "Bayang-bayang terbentuk apabila cahaya _______ oleh objek legap.", fill_q_en: "A shadow is formed when light is _______ by an opaque object.",
        obs_q_bm: "Lampu suluh dihalakan pada buku.", obs_q_en: "Flashlight pointed at a book.", obs_ans_bm: "Bayang-bayang buku terbentuk.", obs_ans_en: "Shadow of the book is formed.",
        exp_ana_q_bm: "Objek lutsinar (kaca) vs objek legap (kayu).", exp_ana_q_en: "Transparent object (glass) vs opaque object (wood).", exp_ana_ans_bm: "Kayu menghasilkan bayang-bayang gelap.", exp_ana_ans_en: "Wood produces a dark shadow.",
        graph_q_bm: "kejelasan bayang-bayang", graph_q_en: "shadow clarity", graph_ans_bm: "Objek legap paling jelas", graph_ans_en: "Opaque object is clearest",
        table_q_bm: "objek tembus cahaya", table_q_en: "translucent objects", table_ans_bm: "Kertas surih", table_ans_en: "Tracing paper",
        kbat_q_bm: "Bagaimana mengubah saiz bayang-bayang tangan anda di dinding?", kbat_q_en: "How to change the size of your hand's shadow on the wall?", kbat_ans_bm: "Dekatkan atau jauhkan tangan dari sumber cahaya.", kbat_ans_en: "Move hand closer or further from the light source.",
        stem_q_bm: "Bina panggung wayang kulit.", stem_q_en: "Build a shadow puppet theater.", stem_ans_bm: "Gunakan lampu dan patung", stem_ans_en: "Use light and puppets",
        real_q_bm: "Berjalan pada waktu malam.", real_q_en: "Walking at night.", real_ans_bm: "Gunakan lampu suluh.", real_ans_en: "Use a flashlight.",
        game_q_bm: "Padankan objek dengan kejelasan bayang-bayang.", game_q_en: "Match object with shadow clarity.", svg: "svg_light_shadow"
    }
];

const f_t7 = [
    {
        q_bm: "Apakah fungsi sel kering dalam litar elektrik?", q_en: "What is the function of a dry cell in an electrical circuit?",
        correct_bm: "Membekalkan tenaga elektrik", wrong1_bm: "Menyambung arus", wrong2_bm: "Mengawal arus elektrik", wrong3_bm: "Mengeluarkan cahaya",
        correct_en: "Supplies electrical energy", wrong1_en: "Connects current", wrong2_en: "Controls electrical current", wrong3_en: "Produces light",
        tf_true_bm: "Suis digunakan untuk melengkapkan atau memutuskan litar.", tf_true_en: "A switch is used to complete or break a circuit.",
        tf_false_bm: "Dawai penyambung menghasilkan tenaga elektrik.", tf_false_en: "Connecting wires produce electrical energy.",
        exp_bm: "Sel kering adalah sumber tenaga elektrik.", exp_en: "A dry cell is a source of electrical energy.",
        exp_false_bm: "Dawai hanya menyambungkan komponen.", exp_false_en: "Wires only connect the components.",
        hint_bm: "Sumber kuasa.", hint_en: "Power source.",
        match_q_bm: "Komponen Elektrik", match_q_en: "Electrical Components", match_opt1_bm: "Mentol - Keluarkan cahaya", match_opt2_bm: "Suis - Kawal litar", match_opt1_en: "Bulb - Produces light", match_opt2_en: "Switch - Controls circuit",
        label_q_bm: "Komponen litar", label_q_en: "Circuit components", dd_q_bm: "Bina litar lengkap", dd_q_en: "Build a complete circuit",
        fill_q_bm: "Mentol tidak menyala kerana sel kering _______.", fill_q_en: "The bulb does not light up because the dry cell is _______.",
        obs_q_bm: "Suis ditutup (ON).", obs_q_en: "Switch is closed (ON).", obs_ans_bm: "Mentol menyala.", obs_ans_en: "Bulb lights up.",
        exp_ana_q_bm: "Dawai terputus dalam litar.", exp_ana_q_en: "Wire is broken in the circuit.", exp_ana_ans_bm: "Mentol tidak akan menyala.", exp_ana_ans_en: "Bulb will not light up.",
        graph_q_bm: "bilangan sel kering vs kecerahan", graph_q_en: "number of dry cells vs brightness", graph_ans_bm: "Lebih sel, lebih cerah", graph_ans_en: "More cells, brighter",
        table_q_bm: "bahan konduktor", table_q_en: "conductor materials", table_ans_bm: "Paku besi", table_ans_en: "Iron nail",
        kbat_q_bm: "Mengapa dawai elektrik dibalut dengan getah/plastik?", kbat_q_en: "Why are electrical wires wrapped in rubber/plastic?", kbat_ans_bm: "Untuk mengelakkan kejutan elektrik (penebat).", kbat_ans_en: "To prevent electric shock (insulator).",
        stem_q_bm: "Uji konduktor elektrik.", stem_q_en: "Test electrical conductors.", stem_ans_bm: "Gunakan litar penguji", stem_ans_en: "Use a tester circuit",
        real_q_bm: "Keselamatan elektrik di rumah.", real_q_en: "Electrical safety at home.", real_ans_bm: "Jangan sentuh suis dengan tangan basah.", real_ans_en: "Don't touch switches with wet hands.",
        game_q_bm: "Kenal pasti komponen.", game_q_en: "Identify components.", svg: "svg_circuit"
    }
];

const f_t8 = [
    {
        q_bm: "Kaedah apakah yang sesuai untuk mengasingkan serbuk besi dan pasir?", q_en: "What is the suitable method to separate iron powder and sand?",
        correct_bm: "Menggunakan magnet", wrong1_bm: "Menuras", wrong2_bm: "Mengayak", wrong3_bm: "Mengapung",
        correct_en: "Using a magnet", wrong1_en: "Filtering", wrong2_en: "Sieving", wrong3_en: "Floating",
        tf_true_bm: "Campuran air dan batu boleh diasingkan dengan kaedah menuras.", tf_true_en: "A mixture of water and stones can be separated by filtering.",
        tf_false_bm: "Garam dan gula boleh diasingkan dengan magnet.", tf_false_en: "Salt and sugar can be separated with a magnet.",
        exp_bm: "Magnet menarik bahan magnetik seperti serbuk besi.", exp_en: "A magnet attracts magnetic materials like iron powder.",
        exp_false_bm: "Garam dan gula bukan bahan magnetik.", exp_false_en: "Salt and sugar are not magnetic.",
        hint_bm: "Serbuk besi ditarik oleh apa?", hint_en: "Iron powder is attracted by what?",
        match_q_bm: "Kaedah Pengasingan", match_q_en: "Separation Method", match_opt1_bm: "Klip kertas & pasir - Magnet", match_opt2_bm: "Tepung & kekacang - Ayak", match_opt1_en: "Paper clips & sand - Magnet", match_opt2_en: "Flour & nuts - Sieve",
        label_q_bm: "Alat pengasingan", label_q_en: "Separation tool", dd_q_bm: "Padankan campuran dengan alat", dd_q_en: "Match mixture with tool",
        fill_q_bm: "Kita menggunakan penapis kelapa untuk kaedah _______.", fill_q_en: "We use a coconut strainer for the _______ method.",
        obs_q_bm: "Campuran air dan serbuk teh dituras.", obs_q_en: "Mixture of water and tea powder is filtered.", obs_ans_bm: "Hanya air teh yang lalu ke bawah.", obs_ans_en: "Only tea liquid passes through.",
        exp_ana_q_bm: "Asingkan pasir dan gabus.", exp_ana_q_en: "Separate sand and cork.", exp_ana_ans_bm: "Guna air (terapung).", exp_ana_ans_en: "Use water (flotation).",
        graph_q_bm: "masa mengasingkan saiz bahan", graph_q_en: "time to separate material sizes", graph_ans_bm: "Mengayak lebih cepat untuk tepung", graph_ans_en: "Sieving is faster for flour",
        table_q_bm: "campuran larut air", table_q_en: "water-soluble mixtures", table_ans_bm: "Garam dalam air", table_ans_en: "Salt in water",
        kbat_q_bm: "Bagaimanakah pekerja di tempat pelupusan sampah mengasingkan besi buruk?", kbat_q_en: "How do workers at a junkyard separate scrap iron?", kbat_ans_bm: "Menggunakan kren bermagnet besar.", kbat_ans_en: "Using a large magnetic crane.",
        stem_q_bm: "Bina alat penuras air.", stem_q_en: "Build a water filter.", stem_ans_bm: "Gunakan kapas, pasir, dan batu.", stem_ans_en: "Use cotton, sand, and stones.",
        real_q_bm: "Membancuh kopi serbuk.", real_q_en: "Brewing powder coffee.", real_ans_bm: "Gunakan penapis.", real_ans_en: "Use a filter.",
        game_q_bm: "Asingkan bahan dengan alat yang betul.", game_q_en: "Separate materials with correct tools.", svg: "svg_mixtures"
    }
];

const f_t9 = [
    {
        q_bm: "Apakah yang membentuk awan dalam kitar air semula jadi?", q_en: "What forms clouds in the natural water cycle?",
        correct_bm: "Wap air yang menyejuk", wrong1_bm: "Air hujan", wrong2_bm: "Udara yang panas", wrong3_bm: "Asap kilang",
        correct_en: "Cooling water vapor", wrong1_en: "Rainwater", wrong2_en: "Hot air", wrong3_en: "Factory smoke",
        tf_true_bm: "Air menyejat menjadi wap air apabila dipanaskan oleh matahari.", tf_true_en: "Water evaporates into water vapor when heated by the sun.",
        tf_false_bm: "Hujan turun dari ruang angkasa lepas.", tf_false_en: "Rain falls from outer space.",
        exp_bm: "Wap air naik ke udara dan menyejuk membentuk awan.", exp_en: "Water vapor rises into the air and cools to form clouds.",
        exp_false_bm: "Hujan berasal dari awan di atmosfera bumi.", exp_false_en: "Rain comes from clouds in the earth's atmosphere.",
        hint_bm: "Wap air di langit.", hint_en: "Water vapor in the sky.",
        match_q_bm: "Proses Kitar Air", match_q_en: "Water Cycle Process", match_opt1_bm: "Menyejat - Air menjadi wap", match_opt2_bm: "Hujan - Air turun dari awan", match_opt1_en: "Evaporate - Water becomes vapor", match_opt2_en: "Rain - Water falls from clouds",
        label_q_bm: "Kitar air semula jadi", label_q_en: "Natural water cycle", dd_q_bm: "Susun aliran kitar air", dd_q_en: "Arrange water cycle flow",
        fill_q_bm: "Udara yang bergerak dikenali sebagai _______.", fill_q_en: "Moving air is known as _______.",
        obs_q_bm: "Air yang dipanaskan menghasilkan gas.", obs_q_en: "Heated water produces gas.", obs_ans_bm: "Ia adalah wap air.", obs_ans_en: "It is water vapor.",
        exp_ana_q_bm: "Letakkan ais di dalam gelas yang terdedah.", exp_ana_q_en: "Place ice in an exposed glass.", exp_ana_ans_bm: "Titisan air terbentuk di luar gelas.", exp_ana_ans_en: "Water droplets form outside the glass.",
        graph_q_bm: "kadar penyejatan vs haba", graph_q_en: "evaporation rate vs heat", graph_ans_bm: "Lebih panas, lebih cepat menyejat", graph_ans_en: "Hotter, evaporates faster",
        table_q_bm: "kandungan udara", table_q_en: "air content", table_ans_bm: "Oksigen dan karbon dioksida", table_ans_en: "Oxygen and carbon dioxide",
        kbat_q_bm: "Apa akan terjadi jika bumi tiada kitar air?", kbat_q_en: "What would happen if the earth had no water cycle?", kbat_ans_bm: "Semua hidupan akan mati kehausan dan bumi menjadi kering-kontang.", kbat_ans_en: "All living things would die of thirst and the earth would become barren.",
        stem_q_bm: "Hasilkan model kitar air.", stem_q_en: "Create a water cycle model.", stem_ans_bm: "Gunakan beg plastik berzip dan air", stem_ans_en: "Use a ziplock bag and water",
        real_q_bm: "Mengeringkan pakaian basah.", real_q_en: "Drying wet clothes.", real_ans_bm: "Jemur di bawah cahaya matahari.", real_ans_en: "Hang under sunlight.",
        game_q_bm: "Lengkapkan rajah kitar air.", game_q_en: "Complete the water cycle diagram.", svg: "svg_water_cycle"
    }
];

const f_t10 = [
    {
        q_bm: "Mengapakah manual penting semasa memasang set binaan?", q_en: "Why is a manual important when assembling a building set?",
        correct_bm: "Sebagai panduan langkah demi langkah", wrong1_bm: "Untuk diwarnakan", wrong2_bm: "Supaya kotak nampak menarik", wrong3_bm: "Untuk dibuang",
        correct_en: "As a step-by-step guide", wrong1_en: "To be colored", wrong2_en: "To make the box look attractive", wrong3_en: "To be thrown away",
        tf_true_bm: "Komponen set binaan yang dipasang boleh dileraikan semula.", tf_true_en: "Assembled building set components can be disassembled again.",
        tf_false_bm: "Kita perlu gam komponen set binaan.", tf_false_en: "We need to glue the building set components.",
        exp_bm: "Manual membantu kita memasang dengan betul.", exp_en: "The manual helps us assemble correctly.",
        exp_false_bm: "Komponen set binaan direka untuk dipasang dan dileraikan tanpa gam.", exp_false_en: "Building set components are designed to be assembled and disassembled without glue.",
        hint_bm: "Buku rujukan kecil dalam kotak.", hint_en: "Small reference book in the box.",
        match_q_bm: "Tindakan Set Binaan", match_q_en: "Building Set Action", match_opt1_bm: "Mula - Baca manual", match_opt2_bm: "Akhir - Simpan dalam kotak", match_opt1_en: "Start - Read manual", match_opt2_en: "End - Keep in box",
        label_q_bm: "Komponen binaan", label_q_en: "Building components", dd_q_bm: "Padankan bentuk asas", dd_q_en: "Match basic shapes",
        fill_q_bm: "Selepas bermain, kita mesti _______ komponen ke dalam kotak.", fill_q_en: "After playing, we must _______ the components into the box.",
        obs_q_bm: "Struktur model tidak stabil.", obs_q_en: "Model structure is unstable.", obs_ans_bm: "Pemasangan tidak kukuh.", obs_ans_en: "Assembly is not sturdy.",
        exp_ana_q_bm: "Mengikut manual vs membina sendiri.", exp_ana_q_en: "Following manual vs building freely.", exp_ana_ans_bm: "Manual menjamin hasil yang tepat.", exp_ana_ans_en: "Manual guarantees exact result.",
        graph_q_bm: "masa memasang ikut manual", graph_q_en: "assembly time following manual", graph_ans_bm: "Lebih cepat jika dibaca", graph_ans_en: "Faster if read",
        table_q_bm: "jenis komponen", table_q_en: "types of components", table_ans_bm: "Roda, gandar, penyambung", table_ans_en: "Wheels, axles, connectors",
        kbat_q_bm: "Bolehkah anda mencipta model baharu yang tiada dalam manual?", kbat_q_en: "Can you create a new model not in the manual?", kbat_ans_bm: "Ya, dengan menggunakan daya kreativiti.", kbat_ans_en: "Yes, by using creativity.",
        stem_q_bm: "Bina kereta yang boleh bergerak.", stem_q_en: "Build a moving car.", stem_ans_bm: "Pasangkan roda dan gandar", stem_ans_en: "Attach wheels and axles",
        real_q_bm: "Menjaga kebersihan ruang mainan.", real_q_en: "Keeping play area clean.", real_ans_bm: "Simpan mainan selepas guna.", real_ans_en: "Store toys after use.",
        game_q_bm: "Susun langkah pemasangan.", game_q_en: "Arrange assembly steps.", svg: "svg_building_set"
    }
];

generateTopicData(1, "Inkuiri Dalam Sains", "Kemahiran Saintifik", "Memerhati dan Berkomunikasi", "1.1 Kemahiran Saintifik", "1.1.1, 1.1.2, 1.1.3, 1.1.4", "Memerhati, mengelas, mengukur dan berkomunikasi.", "y2_kemahiran_saintifik", f_t1);
generateTopicData(2, "Inkuiri Dalam Sains", "Peraturan Bilik Sains", "Mematuhi Peraturan Bilik Sains", "2.1 Peraturan Bilik Sains", "2.1.1 Mematuhi peraturan bilik sains", "Mematuhi dan mengamalkan peraturan bilik sains.", "y2_peraturan_biliksains", f_t2);
generateTopicData(3, "Sains Hayat", "Manusia", "Pembiakan dan Tumbesaran", "3.1 Pembiakan dan tumbesaran manusia", "3.1.1, 3.1.2", "Menyatakan cara manusia membiak dan tumbesarannya.", "y2_manusia", f_t3);
generateTopicData(4, "Sains Hayat", "Haiwan", "Pembiakan dan Kitar Hidup", "4.1 Pembiakan dan tumbesaran haiwan", "4.1.1, 4.1.2", "Menyatakan cara haiwan membiak dan kitar hidup.", "y2_haiwan", f_t4);
generateTopicData(5, "Sains Hayat", "Tumbuhan", "Pembiakan dan Tumbesaran", "5.1 Pembiakan dan tumbesaran tumbuhan", "5.1.1, 5.1.2", "Keperluan asas biji benih dan peringkat tumbesaran.", "y2_tumbuhan", f_t5);
generateTopicData(6, "Sains Fizikal", "Terang dan Gelap", "Sumber Cahaya", "6.1 Terang dan gelap", "6.1.1, 6.1.2", "Menyatakan sumber cahaya dan pembentukan bayang-bayang.", "y2_terang_gelap", f_t6);
generateTopicData(7, "Sains Fizikal", "Litar Elektrik", "Komponen Elektrik", "7.1 Litar elektrik", "7.1.1, 7.1.2", "Mengenal pasti komponen dan membina litar elektrik lengkap.", "y2_litar_elektrik", f_t7);
generateTopicData(8, "Sains Bahan", "Campuran", "Kaedah Mengasingkan", "8.1 Campuran", "8.1.1, 8.1.2", "Menyatakan dan mengaplikasi kaedah mengasingkan campuran.", "y2_campuran", f_t8);
generateTopicData(9, "Bumi dan Angkasa", "Bumi", "Kitar Air Semula Jadi", "9.1 Air", "9.1.1, 9.1.2", "Menyatakan kitar air semula jadi dan pergerakan udara.", "y2_bumi", f_t9);
generateTopicData(10, "Teknologi dan Kehidupan Lestari", "Set Binaan", "Pemasangan Komponen", "10.1 Set Binaan", "10.1.1, 10.1.2", "Membaca manual dan memasang serta meleraikan set binaan.", "y2_set_binaan", f_t10);

console.log("ALL YEAR 2 REAL DATA GENERATED.");
