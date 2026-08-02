const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public/interactive_engine/year3');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function generateTopicData(tNum, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective, tag, facts) {
    const items = [];
    let idCounter = 1;
    
    const addItem = (type, q_bm, q_en, opt_bm, opt_en, ans, exp_bm, exp_en, hint_bm, hint_en, svg, diff, bloom, pbd, kbat) => {
        items.push({
            id: `IE_Y3_T${tNum}_${type.toUpperCase()}_${String(idCounter++).padStart(3, '0')}`,
            year: 3, theme, topic, subtopic, standardKandungan, standardPembelajaran, objective,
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
    
    fs.writeFileSync(path.join(dir, `ie_y3_t${tNum}_${tag}.json`), JSON.stringify(items, null, 2));
    console.log(`Generated Topic ${tNum}: ${items.length} items`);
}

// ---------------------------------------------------------
// DATASETS FOR YEAR 3
// ---------------------------------------------------------

const f_t1 = [
    {
        q_bm: "Kemahiran proses sains manakah yang melibatkan penggunaan deria?", q_en: "Which science process skill involves the use of senses?",
        correct_bm: "Memerhati", wrong1_bm: "Meramal", wrong2_bm: "Membuat inferens", wrong3_bm: "Mengelaskan",
        correct_en: "Observing", wrong1_en: "Predicting", wrong2_en: "Making inferences", wrong3_en: "Classifying",
        tf_true_bm: "Memerhati boleh melibatkan deria penglihatan, pendengaran, bau, rasa, dan sentuhan.", tf_true_en: "Observing can involve the senses of sight, hearing, smell, taste, and touch.",
        tf_false_bm: "Kita hanya menggunakan mata untuk membuat pemerhatian.", tf_false_en: "We only use our eyes to make observations.",
        exp_bm: "Pemerhatian ialah proses mengumpul maklumat menggunakan kelima-lima deria.", exp_en: "Observation is the process of gathering information using all five senses.",
        exp_false_bm: "Kita menggunakan pelbagai deria untuk memerhati.", exp_false_en: "We use various senses to observe.",
        hint_bm: "Menggunakan organ deria kita.", hint_en: "Using our sensory organs.",
        match_q_bm: "Kemahiran Sains", match_q_en: "Science Skill", match_opt1_bm: "Memerhati - Guna deria", match_opt2_bm: "Mengelas - Kumpul ikut ciri", match_opt1_en: "Observing - Use senses", match_opt2_en: "Classifying - Group by traits",
        label_q_bm: "Kemahiran Sains", label_q_en: "Science skill", dd_q_bm: "Padankan tindakan dengan kemahiran.", dd_q_en: "Match action with skill.",
        fill_q_bm: "Kita menggunakan alat penimbang untuk kemahiran _______.", fill_q_en: "We use a weighing scale for the skill of _______.",
        obs_q_bm: "Pemerhatian terhadap seekor ikan.", obs_q_en: "Observation of a fish.", obs_ans_bm: "Ikan mempunyai sisik.", obs_ans_en: "The fish has scales.",
        exp_ana_q_bm: "Mengapakah daun ini layu?", exp_ana_q_en: "Why are these leaves wilted?", exp_ana_ans_bm: "Membuat inferens: Tumbuhan kekurangan air.", exp_ana_ans_en: "Making inference: The plant lacks water.",
        graph_q_bm: "kemahiran yang sesuai?", graph_q_en: "suitable skill?", graph_ans_bm: "Berkomunikasi", graph_ans_en: "Communicating",
        table_q_bm: "contoh maklumat?", table_q_en: "example of information?", table_ans_bm: "Data direkod dalam jadual.", table_ans_en: "Data recorded in a table.",
        kbat_q_bm: "Apakah yang akan terjadi jika kita membuat ramalan tanpa pemerhatian awal?", kbat_q_en: "What would happen if we make predictions without initial observations?", kbat_ans_bm: "Ramalan mungkin tidak tepat kerana tiada bukti yang menyokong.", kbat_ans_en: "The prediction might be inaccurate because there is no supporting evidence.",
        stem_q_bm: "Reka carta pemerhatian cuaca.", stem_q_en: "Design a weather observation chart.", stem_ans_bm: "Jadual rekod cuaca mingguan", stem_ans_en: "Weekly weather record table",
        real_q_bm: "Membeli buah di pasar.", real_q_en: "Buying fruits at the market.", real_ans_bm: "Memerhati warna dan bau.", real_ans_en: "Observe color and smell.",
        game_q_bm: "Padankan situasi dengan kemahiran.", game_q_en: "Match situation with skill.", svg: "svg_y3_skills"
    },
    {
        q_bm: "Nyatakan maksud membuat inferens.", q_en: "State the meaning of making inferences.",
        correct_bm: "Menyatakan sebab bagi pemerhatian", wrong1_bm: "Menjangka apa yang akan berlaku", wrong2_bm: "Mengumpulkan objek mengikut ciri", wrong3_bm: "Mengukur objek",
        correct_en: "Stating a reason for an observation", wrong1_en: "Expecting what will happen", wrong2_en: "Grouping objects by characteristics", wrong3_en: "Measuring objects",
        tf_true_bm: "Inferens adalah kesimpulan awal berdasarkan pemerhatian.", tf_true_en: "An inference is an initial conclusion based on observation.",
        tf_false_bm: "Inferens bermaksud meramal masa depan.", tf_false_en: "Inference means predicting the future.",
        exp_bm: "Inferens adalah penerangan atau sebab munasabah bagi sesuatu pemerhatian.", exp_en: "An inference is a reasonable explanation or reason for an observation.",
        exp_false_bm: "Meramal ialah kemahiran menjangka, bukan inferens.", exp_false_en: "Predicting is the skill of expecting, not inference.",
        hint_bm: "Memberi sebab.", hint_en: "Giving a reason.",
        match_q_bm: "Pemerhatian & Inferens", match_q_en: "Observation & Inference", match_opt1_bm: "Lantai basah - Hujan baru turun", match_opt2_bm: "Pokok mati - Tidak disiram", match_opt1_en: "Wet floor - It just rained", match_opt2_en: "Dead plant - Not watered",
        label_q_bm: "Inferens", label_q_en: "Inference", dd_q_bm: "Susun proses inferens.", dd_q_en: "Order inference process.",
        fill_q_bm: "_______ ialah penerangan awal terhadap sesuatu pemerhatian.", fill_q_en: "_______ is an initial explanation of an observation.",
        obs_q_bm: "Kucing ini kurus.", obs_q_en: "This cat is thin.", obs_ans_bm: "Mungkin kucing ini kurang makan (Inferens).", obs_ans_en: "Maybe this cat lacks food (Inference).",
        exp_ana_q_bm: "Ais melebur apabila dibiarkan.", exp_ana_q_en: "Ice melts when left out.", exp_ana_ans_bm: "Ais menerima haba (Inferens).", exp_ana_ans_en: "Ice receives heat (Inference).",
        graph_q_bm: "kenapa jualan aiskrim meningkat?", graph_q_en: "why did ice cream sales increase?", graph_ans_bm: "Cuaca panas", graph_ans_en: "Hot weather",
        table_q_bm: "apakah sebab keputusan berbeza?", table_q_en: "what is the reason for different results?", table_ans_bm: "Inferens tentang pemboleh ubah", table_ans_en: "Inference about variables",
        kbat_q_bm: "Bagaimanakah kamu boleh mengesahkan inferens kamu adalah betul?", kbat_q_en: "How can you confirm your inference is correct?", kbat_ans_bm: "Dengan menjalankan eksperimen atau penyiasatan lanjut.", kbat_ans_en: "By conducting further experiments or investigations.",
        stem_q_bm: "Detektif misteri sains.", stem_q_en: "Science mystery detective.", stem_ans_bm: "Cari bukti untuk buat inferens.", stem_ans_en: "Find evidence to make inferences.",
        real_q_bm: "Kawan tidak hadir ke sekolah.", real_q_en: "Friend is absent from school.", real_ans_bm: "Mungkin dia sakit.", real_ans_en: "Maybe he is sick.",
        game_q_bm: "Cari sebab (inferens).", game_q_en: "Find the reason (inference).", svg: "svg_y3_inference"
    }
];

const f_t2 = [
    {
        q_bm: "Apakah yang patut anda buat dengan bahan sisa cecair (bahan kimia) selepas eksperimen?", q_en: "What should you do with liquid chemical waste after an experiment?",
        correct_bm: "Buang ke dalam bekas khas atau seperti arahan guru.", wrong1_bm: "Buang ke dalam sinki.", wrong2_bm: "Bawa pulang ke rumah.", wrong3_bm: "Tinggalkan di atas meja.",
        correct_en: "Dispose in a special container or as instructed by teacher.", wrong1_en: "Throw it into the sink.", wrong2_en: "Take it home.", wrong3_en: "Leave it on the table.",
        tf_true_bm: "Tidak semua cecair boleh dibuang ke dalam sinki.", tf_true_en: "Not all liquids can be disposed of in the sink.",
        tf_false_bm: "Semua sisa eksperimen boleh dibuang ke dalam tong sampah.", tf_false_en: "All experiment waste can be thrown into the dustbin.",
        exp_bm: "Bahan kimia tertentu berbahaya dan perlukan pelupusan khas.", exp_en: "Certain chemicals are dangerous and need special disposal.",
        exp_false_bm: "Sisa cecair kimia tidak boleh dibuang merata-rata.", exp_false_en: "Liquid chemical waste cannot be disposed of anywhere.",
        hint_bm: "Tanya guru dahulu.", hint_en: "Ask the teacher first.",
        match_q_bm: "Pelupusan Sisa", match_q_en: "Waste Disposal", match_opt1_bm: "Kertas - Tong sampah", match_opt2_bm: "Sisa cecair khas - Bekas sisa cecair", match_opt1_en: "Paper - Dustbin", match_opt2_en: "Special liquid waste - Liquid waste container",
        label_q_bm: "Tong sisa", label_q_en: "Waste bin", dd_q_bm: "Asingkan jenis sisa.", dd_q_en: "Separate types of waste.",
        fill_q_bm: "Tanya _______ sebelum membuang sebarang sisa eksperimen.", fill_q_en: "Ask the _______ before disposing of any experiment waste.",
        obs_q_bm: "Murid menuang bahan tidak diketahui ke dalam sinki.", obs_q_en: "A student pours an unknown substance into the sink.", obs_ans_bm: "Ini melanggar peraturan bilik sains.", obs_ans_en: "This breaks science room rules.",
        exp_ana_q_bm: "Peralatan kaca pecah di lantai.", exp_ana_q_en: "Glass equipment broke on the floor.", exp_ana_ans_bm: "Laporkan segera kepada guru.", exp_ana_ans_en: "Report immediately to the teacher.",
        graph_q_bm: "kemalangan paling kerap disebabkan?", graph_q_en: "most frequent accidents caused by?", graph_ans_bm: "Kecuaian mematuhi peraturan.", graph_ans_en: "Carelessness in following rules.",
        table_q_bm: "alat perlindungan?", table_q_en: "protective gear?", table_ans_bm: "Gogal keselamatan", table_ans_en: "Safety goggles",
        kbat_q_bm: "Kenapa kita dilarang merasa sebarang bahan kimia di dalam makmal?", kbat_q_en: "Why are we forbidden to taste any chemicals in the lab?", kbat_ans_bm: "Kerana bahan kimia mungkin beracun atau menghakis.", kbat_ans_en: "Because chemicals might be poisonous or corrosive.",
        stem_q_bm: "Reka poster peraturan.", stem_q_en: "Design a rules poster.", stem_ans_bm: "Senaraikan Do's and Don'ts.", stem_ans_en: "List Do's and Don'ts.",
        real_q_bm: "Bilik sains terbakar.", real_q_en: "Science room is on fire.", real_ans_bm: "Keluar dengan tenang ikut laluan kecemasan.", real_ans_en: "Exit calmly following emergency route.",
        game_q_bm: "Pilih cara buang sisa.", game_q_en: "Choose waste disposal method.", svg: "svg_y3_science_room"
    }
];

const f_t3 = [
    {
        q_bm: "Apakah fungsi gigi kacip?", q_en: "What is the function of incisors?",
        correct_bm: "Memotong makanan", wrong1_bm: "Meniat makanan", wrong2_bm: "Melumatkan makanan", wrong3_bm: "Mengoyakkan makanan",
        correct_en: "Cutting food", wrong1_en: "Tearing food", wrong2_en: "Grinding food", wrong3_en: "Tearing food",
        tf_true_bm: "Manusia mempunyai 3 jenis gigi: kacip, taring, dan geraham.", tf_true_en: "Humans have 3 types of teeth: incisors, canines, and molars.",
        tf_false_bm: "Gigi kacip digunakan untuk melumatkan makanan.", tf_false_en: "Incisors are used for grinding food.",
        exp_bm: "Gigi kacip mempunyai permukaan yang rata untuk memotong.", exp_en: "Incisors have flat surfaces for cutting.",
        exp_false_bm: "Gigi geraham yang melumatkan makanan.", exp_false_en: "Molars grind the food.",
        hint_bm: "Gigi depan.", hint_en: "Front teeth.",
        match_q_bm: "Jenis gigi dan fungsinya", match_q_en: "Tooth types and functions", match_opt1_bm: "Kacip - Memotong", match_opt2_bm: "Taring - Mengoyak", match_opt1_en: "Incisor - Cutting", match_opt2_en: "Canine - Tearing",
        label_q_bm: "Gigi", label_q_en: "Teeth", dd_q_bm: "Labelkan kedudukan gigi.", dd_q_en: "Label teeth positions.",
        fill_q_bm: "Gigi _______ berada di bahagian belakang mulut kita.", fill_q_en: "_______ teeth are located at the back of our mouth.",
        obs_q_bm: "Melihat susunan gigi di cermin.", obs_q_en: "Looking at teeth arrangement in the mirror.", obs_ans_bm: "Gigi geraham lebih besar.", obs_ans_en: "Molars are bigger.",
        exp_ana_q_bm: "Makan buah epal.", exp_ana_q_en: "Eating an apple.", exp_ana_ans_bm: "Kita gigit guna gigi kacip dahulu.", exp_ana_ans_en: "We bite using incisors first.",
        graph_q_bm: "bilangan gigi susu vs kekal?", graph_q_en: "number of milk vs permanent teeth?", graph_ans_bm: "Kekal ada 32, susu 20", graph_ans_en: "Permanent has 32, milk 20",
        table_q_bm: "jenis makanan?", table_q_en: "food type?", table_ans_bm: "Sayuran bantu baiki gigi", table_ans_en: "Vegetables help repair teeth",
        kbat_q_bm: "Jika kita kehilangan semua gigi geraham, apakah masalah yang kita hadapi?", kbat_q_en: "If we lost all our molars, what problem would we face?", kbat_ans_bm: "Kita tidak dapat melumatkan makanan, pencernaan menjadi sukar.", kbat_ans_en: "We cannot grind food, digestion becomes difficult.",
        stem_q_bm: "Model rahang gigi.", stem_q_en: "Jaw and teeth model.", stem_ans_bm: "Gunakan tanah liat putih.", stem_ans_en: "Use white clay.",
        real_q_bm: "Menjaga kebersihan gigi.", real_q_en: "Keeping teeth clean.", real_ans_bm: "Berus gigi dua kali sehari.", real_ans_en: "Brush teeth twice a day.",
        game_q_bm: "Padankan bentuk gigi.", game_q_en: "Match teeth shapes.", svg: "svg_y3_teeth"
    },
    {
        q_bm: "Apakah organ pencernaan di mana makanan mula diserap ke dalam badan?", q_en: "What is the digestive organ where food starts being absorbed into the body?",
        correct_bm: "Usus", wrong1_bm: "Mulut", wrong2_bm: "Esofagus", wrong3_bm: "Perut",
        correct_en: "Intestines", wrong1_en: "Mouth", wrong2_en: "Esophagus", wrong3_en: "Stomach",
        tf_true_bm: "Pencernaan bermula di dalam mulut.", tf_true_en: "Digestion begins in the mouth.",
        tf_false_bm: "Esofagus bertindak menghancurkan makanan.", tf_false_en: "The esophagus crushes food.",
        exp_bm: "Makanan yang tercerna diserap di dalam usus.", exp_en: "Digested food is absorbed in the intestines.",
        exp_false_bm: "Esofagus hanya laluan, perut dan gigi menghancurkan makanan.", exp_false_en: "Esophagus is just a pathway, stomach and teeth crush food.",
        hint_bm: "Laluan berliku selepas perut.", hint_en: "Winding path after stomach.",
        match_q_bm: "Organ Pencernaan", match_q_en: "Digestive Organs", match_opt1_bm: "Perut - Menghancurkan makanan", match_opt2_bm: "Mulut - Mengunyah", match_opt1_en: "Stomach - Crushing food", match_opt2_en: "Mouth - Chewing",
        label_q_bm: "Sistem pencernaan", label_q_en: "Digestive system", dd_q_bm: "Susun aliran makanan.", dd_q_en: "Order food flow.",
        fill_q_bm: "Makanan disalurkan dari mulut ke perut melalui _______.", fill_q_en: "Food is channelled from mouth to stomach through _______.",
        obs_q_bm: "Aliran makanan tersekat.", obs_q_en: "Food flow is blocked.", obs_ans_bm: "Berlaku tercekik.", obs_ans_en: "Choking occurs.",
        exp_ana_q_bm: "Proses mengunyah lebih lama.", exp_ana_q_en: "Chewing process takes longer.", exp_ana_ans_bm: "Makanan lebih mudah dicerna di perut.", exp_ana_ans_en: "Food is easier digested in stomach.",
        graph_q_bm: "masa pencernaan makanan?", graph_q_en: "food digestion time?", graph_ans_bm: "Sayur lebih cepat dari daging", graph_ans_en: "Vegetables faster than meat",
        table_q_bm: "kelas makanan?", table_q_en: "food classes?", table_ans_bm: "Karbohidrat beri tenaga", table_ans_en: "Carbohydrates give energy",
        kbat_q_bm: "Mengapa kita disarankan minum air secukupnya untuk sistem pencernaan?", kbat_q_en: "Why are we advised to drink enough water for the digestive system?", kbat_ans_bm: "Untuk mengelakkan sembelit dan memudahkan pergerakan sisa.", kbat_ans_en: "To prevent constipation and ease waste movement.",
        stem_q_bm: "Model sistem pencernaan.", stem_q_en: "Digestive system model.", stem_ans_bm: "Gunakan tiub getah dan belon.", stem_ans_en: "Use rubber tubing and balloons.",
        real_q_bm: "Tabiat makan yang sihat.", real_q_en: "Healthy eating habits.", real_ans_bm: "Kunyah makanan dengan lumat.", real_ans_en: "Chew food finely.",
        game_q_bm: "Susun organ pencernaan.", game_q_en: "Arrange digestive organs.", svg: "svg_y3_digestion"
    }
];

const f_t4 = [
    {
        q_bm: "Apakah maksud haiwan herbivor?", q_en: "What is the meaning of a herbivorous animal?",
        correct_bm: "Haiwan yang makan tumbuhan sahaja", wrong1_bm: "Haiwan yang makan haiwan lain sahaja", wrong2_bm: "Haiwan yang makan tumbuh-tumbuhan dan haiwan lain", wrong3_bm: "Haiwan yang makan serangga sahaja",
        correct_en: "Animals that eat only plants", wrong1_en: "Animals that eat only other animals", wrong2_en: "Animals that eat both plants and other animals", wrong3_en: "Animals that eat only insects",
        tf_true_bm: "Kambing adalah contoh haiwan herbivor.", tf_true_en: "A goat is an example of a herbivorous animal.",
        tf_false_bm: "Harimau adalah haiwan herbivor.", tf_false_en: "A tiger is a herbivorous animal.",
        exp_bm: "Herbivor bermaksud haiwan yang bergantung kepada tumbuhan untuk makanan.", exp_en: "Herbivore means animals that rely on plants for food.",
        exp_false_bm: "Harimau makan daging (Karnivor).", exp_false_en: "Tiger eats meat (Carnivore).",
        hint_bm: "Haiwan yang makan rumput/daun.", hint_en: "Animals that eat grass/leaves.",
        match_q_bm: "Tabiat Pemakanan Haiwan", match_q_en: "Animal Feeding Habits", match_opt1_bm: "Herbivor - Gajah", match_opt2_bm: "Karnivor - Singa", match_opt1_en: "Herbivore - Elephant", match_opt2_en: "Carnivore - Lion",
        label_q_bm: "Kelas tabiat pemakanan", label_q_en: "Feeding habit class", dd_q_bm: "Kelaskan haiwan ini.", dd_q_en: "Classify these animals.",
        fill_q_bm: "Beruang yang makan ikan dan buah-buahan adalah contoh haiwan _______.", fill_q_en: "A bear that eats fish and fruits is an example of a/an _______ animal.",
        obs_q_bm: "Perhatikan gigi singa.", obs_q_en: "Observe a lion's teeth.", obs_ans_bm: "Mempunyai gigi taring yang tajam.", obs_ans_en: "Has sharp canine teeth.",
        exp_ana_q_bm: "Mengapa arnab tiada gigi taring yang besar?", exp_ana_q_en: "Why don't rabbits have large canines?", exp_ana_ans_bm: "Kerana ia hanya memotong dan melumat tumbuhan.", exp_ana_ans_en: "Because it only cuts and grinds plants.",
        graph_q_bm: "populasi haiwan di padang rumput?", graph_q_en: "animal population in grassland?", graph_ans_bm: "Herbivor lebih banyak dari karnivor", graph_ans_en: "Herbivores are more than carnivores",
        table_q_bm: "haiwan omnivor?", table_q_en: "omnivorous animals?", table_ans_bm: "Ayam, Monyet", table_ans_en: "Chicken, Monkey",
        kbat_q_bm: "Apa yang akan berlaku sekiranya semua haiwan herbivor di hutan mati?", kbat_q_en: "What would happen if all herbivorous animals in the forest died?", kbat_ans_bm: "Haiwan karnivor juga akan mati kelaparan.", kbat_ans_en: "Carnivorous animals would also starve to death.",
        stem_q_bm: "Bina diorama rantaian makanan.", stem_q_en: "Build a food chain diorama.", stem_ans_bm: "Tunjukkan aliran tenaga pemakanan.", stem_ans_en: "Show feeding energy flow.",
        real_q_bm: "Di zoo, penjaga haiwan memberi makan.", real_q_en: "At the zoo, zookeeper feeds animals.", real_ans_bm: "Beri makanan ikut kelas haiwan.", real_ans_en: "Feed according to animal class.",
        game_q_bm: "Kelaskan makanan haiwan.", game_q_en: "Classify animal foods.", svg: "svg_y3_animal_diet"
    }
];

const f_t5 = [
    {
        q_bm: "Bagaimanakah pokok pisang membiak?", q_en: "How does a banana tree reproduce?",
        correct_bm: "Anak pokok", wrong1_bm: "Keratan batang", wrong2_bm: "Spora", wrong3_bm: "Biji benih",
        correct_en: "Suckers", wrong1_en: "Stem cutting", wrong2_en: "Spores", wrong3_en: "Seeds",
        tf_true_bm: "Paku pakis membiak melalui spora.", tf_true_en: "Ferns reproduce via spores.",
        tf_false_bm: "Pokok mangga membiak melalui daun.", tf_false_en: "Mango trees reproduce via leaves.",
        exp_bm: "Terdapat tumbuhan yang membiak melalui anak pokok seperti pisang dan buluh.", exp_en: "There are plants that reproduce via suckers like bananas and bamboo.",
        exp_false_bm: "Mangga membiak melalui biji benih.", exp_false_en: "Mangoes reproduce via seeds.",
        hint_bm: "Tumbuh di sebelah pokok induk.", hint_en: "Grows next to the parent plant.",
        match_q_bm: "Cara Pembiakan Tumbuhan", match_q_en: "Plant Reproduction Methods", match_opt1_bm: "Biji benih - Durian", match_opt2_bm: "Spora - Cendawan", match_opt1_en: "Seed - Durian", match_opt2_en: "Spore - Mushroom",
        label_q_bm: "Cara pembiakan", label_q_en: "Reproduction method", dd_q_bm: "Padankan tumbuhan dan caranya.", dd_q_en: "Match plants to their method.",
        fill_q_bm: "Pokok ubi kayu boleh ditanam menggunakan cara _______.", fill_q_en: "Tapioca plants can be grown using _______.",
        obs_q_bm: "Terdapat serbuk perang di belakang daun paku pakis.", obs_q_en: "There is brown powder on the back of fern leaves.", obs_ans_bm: "Itu adalah spora.", obs_ans_en: "Those are spores.",
        exp_ana_q_bm: "Tanam sehelai daun setawar.", exp_ana_q_en: "Plant a bryophyllum leaf.", exp_ana_ans_bm: "Anak pokok tumbuh dari daun.", exp_ana_ans_en: "New plantlets grow from the leaf.",
        graph_q_bm: "tempoh membesar anak pokok?", graph_q_en: "growth period of seedlings?", graph_ans_bm: "Keratan batang lebih cepat dari biji", graph_ans_en: "Stem cuttings faster than seeds",
        table_q_bm: "pembiakan melalui daun?", table_q_en: "reproduction via leaves?", table_ans_bm: "Begonia, Setawar", table_ans_en: "Begonia, Bryophyllum",
        kbat_q_bm: "Mengapakah tumbuhan perlu membiak?", kbat_q_en: "Why do plants need to reproduce?", kbat_ans_bm: "Untuk memastikan spesiesnya tidak pupus dan sentiasa ada.", kbat_ans_en: "To ensure its species does not go extinct and is always present.",
        stem_q_bm: "Projek pertanian mini.", stem_q_en: "Mini agriculture project.", stem_ans_bm: "Tanam pokok guna keratan batang.", stem_ans_en: "Plant a tree using stem cuttings.",
        real_q_bm: "Menanam cili di kebun.", real_q_en: "Planting chili in the garden.", real_ans_bm: "Gunakan biji cili dari buah.", real_ans_en: "Use chili seeds from the fruit.",
        game_q_bm: "Kelaskan cara pembiakan tumbuhan.", game_q_en: "Classify plant reproduction methods.", svg: "svg_y3_plant_reproduction"
    }
];

const f_t6 = [
    {
        q_bm: "Unit piawai untuk mengukur panjang ialah...", q_en: "The standard unit for measuring length is...",
        correct_bm: "Meter dan sentimeter", wrong1_bm: "Kilogram dan gram", wrong2_bm: "Liter dan mililiter", wrong3_bm: "Celsius",
        correct_en: "Meter and centimeter", wrong1_en: "Kilogram and gram", wrong2_en: "Liter and milliliter", wrong3_en: "Celsius",
        tf_true_bm: "Luas diukur menggunakan ukuran unit persegi (contoh: cm²).", tf_true_en: "Area is measured using square units (e.g., cm²).",
        tf_false_bm: "Kita mengukur isipadu cecair menggunakan pembaris.", tf_false_en: "We measure liquid volume using a ruler.",
        exp_bm: "Panjang diukur dengan sentimeter (cm) dan meter (m).", exp_en: "Length is measured in centimeters (cm) and meters (m).",
        exp_false_bm: "Isipadu cecair diukur guna silinder penyukat.", exp_false_en: "Liquid volume is measured using a measuring cylinder.",
        hint_bm: "Digunakan pada pembaris.", hint_en: "Used on a ruler.",
        match_q_bm: "Alat Pengukur", match_q_en: "Measuring Tools", match_opt1_bm: "Panjang - Pembaris", match_opt2_bm: "Isipadu air - Silinder penyukat", match_opt1_en: "Length - Ruler", match_opt2_en: "Water volume - Measuring cylinder",
        label_q_bm: "Ukuran", label_q_en: "Measurement", dd_q_bm: "Padankan unit ukuran.", dd_q_en: "Match measurement units.",
        fill_q_bm: "1 meter bersamaan dengan _______ sentimeter.", fill_q_en: "1 meter is equal to _______ centimeters.",
        obs_q_bm: "Membaca aras air pada silinder penyukat.", obs_q_en: "Reading water level on a measuring cylinder.", obs_ans_bm: "Mata mesti separas dengan meniskus.", obs_ans_en: "Eyes must be level with the meniscus.",
        exp_ana_q_bm: "Bagaimana mengira luas buku?", exp_ana_q_en: "How to calculate the area of a book?", exp_ana_ans_bm: "Ukur panjang darab lebar.", exp_ana_ans_en: "Measure length times width.",
        graph_q_bm: "isipadu air dalam bekas?", graph_q_en: "volume of water in container?", graph_ans_bm: "Bekas besar isipadu banyak", graph_ans_en: "Large container holds more volume",
        table_q_bm: "unit isipadu cecair?", table_q_en: "liquid volume units?", table_ans_bm: "Mililiter (ml)", table_ans_en: "Milliliter (ml)",
        kbat_q_bm: "Bagaimanakah kamu boleh mengukur isipadu seketul batu yang tidak sekata?", kbat_q_en: "How can you measure the volume of an irregular stone?", kbat_ans_bm: "Menggunakan kaedah sesaran air dalam silinder penyukat.", kbat_ans_en: "Using the water displacement method in a measuring cylinder.",
        stem_q_bm: "Cipta penimbang air hujan.", stem_q_en: "Create a rain gauge.", stem_ans_bm: "Gunakan botol bersenggat.", stem_ans_en: "Use a marked bottle.",
        real_q_bm: "Menyukat ubat cecair.", real_q_en: "Measuring liquid medicine.", real_ans_bm: "Gunakan cawan penyukat (ml).", real_ans_en: "Use a measuring cup (ml).",
        game_q_bm: "Pilih unit yang betul.", game_q_en: "Choose the correct unit.", svg: "svg_y3_measurement"
    }
];

const f_t7 = [
    {
        q_bm: "Kenapa gabus timbul di permukaan air?", q_en: "Why does cork float on the water surface?",
        correct_bm: "Kerana ia kurang tumpat berbanding air", wrong1_bm: "Kerana ia lebih tumpat berbanding air", wrong2_bm: "Kerana ia berat", wrong3_bm: "Kerana ia menyerap air",
        correct_en: "Because it is less dense than water", wrong1_en: "Because it is denser than water", wrong2_en: "Because it is heavy", wrong3_en: "Because it absorbs water",
        tf_true_bm: "Batu tenggelam kerana ia lebih tumpat daripada air.", tf_true_en: "A stone sinks because it is denser than water.",
        tf_false_bm: "Semua objek besar akan tenggelam dalam air.", tf_false_en: "All large objects will sink in water.",
        exp_bm: "Ketumpatan menentukan sama ada objek timbul atau tenggelam, bukan saiznya.", exp_en: "Density determines whether an object floats or sinks, not its size.",
        exp_false_bm: "Kapal laut besar tapi timbul kerana kurang tumpat keseluruhannya.", exp_false_en: "A ship is big but floats because its overall density is low.",
        hint_bm: "Berkaitan dengan ketumpatan.", hint_en: "Related to density.",
        match_q_bm: "Timbul atau Tenggelam", match_q_en: "Float or Sink", match_opt1_bm: "Timbul - Kayu", match_opt2_bm: "Tenggelam - Duit syiling", match_opt1_en: "Float - Wood", match_opt2_en: "Sink - Coin",
        label_q_bm: "Objek air", label_q_en: "Water objects", dd_q_bm: "Asingkan objek timbul tenggelam.", dd_q_en: "Separate floating and sinking objects.",
        fill_q_bm: "Objek yang _______ tumpat dari air akan timbul.", fill_q_en: "Objects that are _______ dense than water will float.",
        obs_q_bm: "Memasukkan telur ke dalam air biasa.", obs_q_en: "Putting an egg in normal water.", obs_ans_bm: "Telur tenggelam.", obs_ans_en: "The egg sinks.",
        exp_ana_q_bm: "Bila garam ditambah ke dalam air, telur akan timbul. Mengapa?", exp_ana_q_en: "When salt is added to water, the egg floats. Why?", exp_ana_ans_bm: "Air garam lebih tumpat daripada telur.", exp_ana_ans_en: "Saltwater is denser than the egg.",
        graph_q_bm: "tahap ketumpatan cecair?", graph_q_en: "liquid density level?", graph_ans_bm: "Cecair tumpat di bawah", graph_ans_en: "Denser liquid at the bottom",
        table_q_bm: "objek kurang tumpat?", table_q_en: "less dense objects?", table_ans_bm: "Plastik, gabus", table_ans_en: "Plastic, cork",
        kbat_q_bm: "Bagaimanakah kapal laut yang berat dan diperbuat dari besi boleh timbul di laut?", kbat_q_en: "How can a heavy ship made of iron float on the sea?", kbat_ans_bm: "Kerana kapal mempunyai ruang udara yang menjadikannya kurang tumpat berbanding air laut.", kbat_ans_en: "Because the ship has air spaces making it less dense than seawater.",
        stem_q_bm: "Bina bot mainan.", stem_q_en: "Build a toy boat.", stem_ans_bm: "Gunakan bahan kalis air dan ada ruang udara.", stem_ans_en: "Use waterproof materials and air spaces.",
        real_q_bm: "Belajar berenang.", real_q_en: "Learning to swim.", real_ans_bm: "Guna pelampung yang berisi udara.", real_ans_en: "Use an air-filled float.",
        game_q_bm: "Eksperimen timbul tenggelam.", game_q_en: "Float sink experiment.", svg: "svg_y3_density"
    }
];

const f_t8 = [
    {
        q_bm: "Bahan berasid akan menukarkan warna kertas litmus biru kepada warna apa?", q_en: "Acidic substances will change blue litmus paper to what color?",
        correct_bm: "Merah", wrong1_bm: "Kekal biru", wrong2_bm: "Kuning", wrong3_bm: "Hijau",
        correct_en: "Red", wrong1_en: "Remains blue", wrong2_en: "Yellow", wrong3_en: "Green",
        tf_true_bm: "Air mineral bersifat neutral kerana tiada perubahan warna pada kertas litmus.", tf_true_en: "Mineral water is neutral because there is no color change on litmus paper.",
        tf_false_bm: "Bahan beralkali menukarkan kertas litmus merah kepada merah.", tf_false_en: "Alkaline substances turn red litmus paper to red.",
        exp_bm: "Asid menukarkan kertas litmus biru kepada merah.", exp_en: "Acids turn blue litmus paper red.",
        exp_false_bm: "Alkali menukarkan kertas litmus merah kepada biru.", exp_false_en: "Alkaline turns red litmus paper to blue.",
        hint_bm: "Warna amaran (bahaya).", hint_en: "Warning color (danger).",
        match_q_bm: "Sifat Kimia Bahan", match_q_en: "Chemical Properties", match_opt1_bm: "Asid - Limau", match_opt2_bm: "Alkali - Sabun", match_opt1_en: "Acid - Lime", match_opt2_en: "Alkaline - Soap",
        label_q_bm: "Bahan", label_q_en: "Substance", dd_q_bm: "Asingkan bahan berasid, beralkali, neutral.", dd_q_en: "Separate acidic, alkaline, neutral substances.",
        fill_q_bm: "Bahan _______ biasanya berasa pahit dan licin.", fill_q_en: "_______ substances usually taste bitter and feel slippery.",
        obs_q_bm: "Uji air garam dengan kertas litmus.", obs_q_en: "Test salt water with litmus paper.", obs_ans_bm: "Tiada perubahan warna (Neutral).", obs_ans_en: "No color change (Neutral).",
        exp_ana_q_bm: "Uji syampu dengan litmus merah.", exp_ana_q_en: "Test shampoo with red litmus.", exp_ana_ans_bm: "Menjadi biru (Alkali).", exp_ana_ans_en: "Turns blue (Alkaline).",
        graph_q_bm: "kuantiti asid perlukan alkali?", graph_q_en: "quantity of acid needing alkaline?", graph_ans_bm: "Proses peneutralan", graph_ans_en: "Neutralization process",
        table_q_bm: "bahan neutral?", table_q_en: "neutral substances?", table_ans_bm: "Air gula, minyak", table_ans_en: "Sugar water, oil",
        kbat_q_bm: "Jari kamu terkena asid lemah (jus limau). Apakah bahan yang paling sesuai untuk meneutralkannya?", kbat_q_en: "Your finger got touched by weak acid (lime juice). What is the most suitable substance to neutralize it?", kbat_ans_bm: "Cuci dengan bahan alkali lemah seperti sabun.", kbat_ans_en: "Wash with a weak alkaline substance like soap.",
        stem_q_bm: "Uji tanah kebun.", stem_q_en: "Test garden soil.", stem_ans_bm: "Gunakan ekstrak kubis ungu sebagai penunjuk.", stem_ans_en: "Use purple cabbage extract as an indicator.",
        real_q_bm: "Sakit perut (gastrik).", real_q_en: "Stomach ache (gastric).", real_ans_bm: "Makan ubat antasid (alkali).", real_ans_en: "Take antacid medicine (alkaline).",
        game_q_bm: "Uji litmus paper maya.", game_q_en: "Virtual litmus paper test.", svg: "svg_y3_acid_alkali"
    }
];

const f_t9 = [
    {
        q_bm: "Apakah pusat bagi Sistem Suria kita?", q_en: "What is the center of our Solar System?",
        correct_bm: "Matahari", wrong1_bm: "Bumi", wrong2_bm: "Bulan", wrong3_bm: "Utarid",
        correct_en: "Sun", wrong1_en: "Earth", wrong2_en: "Moon", wrong3_en: "Mercury",
        tf_true_bm: "Semua planet beredar mengelilingi Matahari mengikut orbit masing-masing.", tf_true_en: "All planets revolve around the Sun in their respective orbits.",
        tf_false_bm: "Musytari adalah planet yang paling panas.", tf_false_en: "Jupiter is the hottest planet.",
        exp_bm: "Matahari adalah bintang di tengah sistem suria yang dikelilingi oleh planet.", exp_en: "The Sun is the star at the center of the solar system surrounded by planets.",
        exp_false_bm: "Zuhrah adalah planet paling panas kerana memerangkap haba.", exp_false_en: "Venus is the hottest planet because it traps heat.",
        hint_bm: "Bintang besar yang panas.", hint_en: "Big hot star.",
        match_q_bm: "Planet dan Ciri", match_q_en: "Planet and Feature", match_opt1_bm: "Paling besar - Musytari", match_opt2_bm: "Planet bergelang - Zuhal", match_opt1_en: "Biggest - Jupiter", match_opt2_en: "Ringed planet - Saturn",
        label_q_bm: "Sistem Suria", label_q_en: "Solar System", dd_q_bm: "Susun planet ikut urutan.", dd_q_en: "Order the planets.",
        fill_q_bm: "Bumi adalah planet ke-_______ dari Matahari.", fill_q_en: "Earth is the _______ planet from the Sun.",
        obs_q_bm: "Lihat gambar rajah orbit planet.", obs_q_en: "Look at the planet orbit diagram.", obs_ans_bm: "Orbit berbentuk elips.", obs_ans_en: "The orbit is elliptical.",
        exp_ana_q_bm: "Jika Bumi lebih dekat dengan Matahari?", exp_ana_q_en: "If Earth is closer to the Sun?", exp_ana_ans_bm: "Suhu Bumi akan terlalu panas.", exp_ana_ans_en: "Earth's temperature will be too hot.",
        graph_q_bm: "masa putaran planet?", graph_q_en: "planet revolution time?", graph_ans_bm: "Planet lebih jauh ambil masa lebih lama.", graph_ans_en: "Further planets take longer time.",
        table_q_bm: "planet paling sejuk?", table_q_en: "coldest planet?", table_ans_bm: "Neptun", table_ans_en: "Neptune",
        kbat_q_bm: "Mengapakah hidupan hanya wujud di Bumi dan bukan di planet lain?", kbat_q_en: "Why does life only exist on Earth and not other planets?", kbat_ans_bm: "Kerana Bumi mempunyai air, oksigen dan suhu yang sesuai (jarak ideal dari Matahari).", kbat_ans_en: "Because Earth has water, oxygen and suitable temperature (ideal distance from Sun).",
        stem_q_bm: "Bina model sistem suria.", stem_q_en: "Build a solar system model.", stem_ans_bm: "Guna bola polistirena pelbagai saiz.", stem_ans_en: "Use various sized polystyrene balls.",
        real_q_bm: "Menyerap tenaga haba.", real_q_en: "Absorbing heat energy.", real_ans_bm: "Panel solar (tenaga suria).", real_ans_en: "Solar panels (solar energy).",
        game_q_bm: "Padankan ciri planet.", game_q_en: "Match planet features.", svg: "svg_y3_solar_system"
    }
];

const f_t10 = [
    {
        q_bm: "Apakah fungsi utama takal?", q_en: "What is the main function of a pulley?",
        correct_bm: "Memudahkan kerja mengangkat beban", wrong1_bm: "Menghasilkan tenaga elektrik", wrong2_bm: "Memotong objek yang keras", wrong3_bm: "Menggerakkan kenderaan di jalan raya",
        correct_en: "Makes lifting loads easier", wrong1_en: "Produces electrical energy", wrong2_en: "Cuts hard objects", wrong3_en: "Moves vehicles on the road",
        tf_true_bm: "Takal terdiri daripada sebuah roda beralur dan tali.", tf_true_en: "A pulley consists of a grooved wheel and a rope.",
        tf_false_bm: "Takal menjadikan beban lebih berat.", tf_false_en: "A pulley makes the load heavier.",
        exp_bm: "Takal digunakan untuk menaikkan atau menurunkan beban dengan lebih mudah.", exp_en: "Pulleys are used to lift or lower loads more easily.",
        exp_false_bm: "Takal mengubah arah daya, kerja jadi mudah.", exp_false_en: "A pulley changes the direction of force, making work easy.",
        hint_bm: "Mesin untuk angkat barang berat.", hint_en: "Machine to lift heavy things.",
        match_q_bm: "Komponen Takal", match_q_en: "Pulley Components", match_opt1_bm: "Tali - Menarik beban", match_opt2_bm: "Roda beralur - Tempat tali bergerak", match_opt1_en: "Rope - Pulls the load", match_opt2_en: "Grooved wheel - Where rope moves",
        label_q_bm: "Takal", label_q_en: "Pulley", dd_q_bm: "Label bahagian takal.", dd_q_en: "Label pulley parts.",
        fill_q_bm: "Tiang bendera menggunakan _______ untuk menaikkan bendera.", fill_q_en: "Flagpoles use a _______ to raise the flag.",
        obs_q_bm: "Penggunaan kran di tapak pembinaan.", obs_q_en: "Use of a crane at a construction site.", obs_ans_bm: "Kren menggunakan takal.", obs_ans_en: "Cranes use pulleys.",
        exp_ana_q_bm: "Angkat beban terus vs guna takal.", exp_ana_q_en: "Lift load directly vs using pulley.", exp_ana_ans_bm: "Guna takal rasa lebih ringan.", exp_ana_ans_en: "Using a pulley feels lighter.",
        graph_q_bm: "daya tarik vs beban?", graph_q_en: "pulling force vs load?", graph_ans_bm: "Daya diperlukan berkurang dengan takal", graph_ans_en: "Force needed reduces with pulley",
        table_q_bm: "contoh alat guna takal?", table_q_en: "examples of tools using pulley?", table_ans_bm: "Kren, joran pancing", table_ans_en: "Crane, fishing rod",
        kbat_q_bm: "Bagaimanakah kita boleh mengangkat beban yang lebih berat dari berat badan kita sendiri dengan mudah?", kbat_q_en: "How can we lift a load heavier than our own body weight easily?", kbat_ans_bm: "Dengan menggunakan sistem takal gabungan (takal majmuk).", kbat_ans_en: "By using a combined pulley system (compound pulley).",
        stem_q_bm: "Bina kerek perigi.", stem_q_en: "Build a well hoist.", stem_ans_bm: "Guna roda kayu kecil dan benang.", stem_ans_en: "Use a small wooden wheel and string.",
        real_q_bm: "Bidai tingkap (blinds).", real_q_en: "Window blinds.", real_ans_bm: "Tarik tali untuk naikkan bidai.", real_ans_en: "Pull string to raise blinds.",
        game_q_bm: "Bina sistem takal.", game_q_en: "Build a pulley system.", svg: "svg_y3_pulley"
    }
];

generateTopicData(1, "Inkuiri Dalam Sains", "Kemahiran Saintifik", "Memerhati, Mengelas, Mengukur, Inferens, Meramal, Berkomunikasi", "1.1 Kemahiran Proses Sains", "1.1.1 - 1.1.6", "Menguasai 6 kemahiran proses sains asas.", "y3_kemahiran_saintifik", f_t1);
generateTopicData(2, "Inkuiri Dalam Sains", "Peraturan Bilik Sains", "Mematuhi Peraturan Bilik Sains", "2.1 Peraturan Bilik Sains", "2.1.1 Mematuhi peraturan bilik sains", "Memahami arahan keselamatan dan pelupusan sisa bilik sains.", "y3_peraturan_biliksains", f_t2);
generateTopicData(3, "Sains Hayat", "Manusia", "Gigi Manusia, Kelas Makanan, Pencernaan", "3.1 Gigi, 3.2 Kelas Makanan, 3.3 Pencernaan", "3.1.1, 3.2.1, 3.3.1", "Mengetahui jenis gigi, makanan berkhasiat dan organ pencernaan.", "y3_manusia", f_t3);
generateTopicData(4, "Sains Hayat", "Haiwan", "Tabiat Pemakanan Haiwan", "4.1 Tabiat Pemakanan", "4.1.1, 4.1.2, 4.1.3", "Mengelaskan haiwan mengikut herbivor, karnivor dan omnivor.", "y3_haiwan", f_t4);
generateTopicData(5, "Sains Hayat", "Tumbuhan", "Pembiakan Tumbuhan", "5.1 Pembiakan Tumbuhan", "5.1.1, 5.1.2", "Mengenal pasti cara tumbuhan membiak (biji benih, spora dll).", "y3_tumbuhan", f_t5);
generateTopicData(6, "Sains Fizikal", "Pengukuran", "Mengukur Luas dan Isipadu", "6.1 Pengukuran", "6.1.1, 6.1.2", "Mengukur luas permukaan dan isipadu menggunakan alat piawai.", "y3_pengukuran", f_t6);
generateTopicData(7, "Sains Fizikal", "Ketumpatan", "Timbul dan Tenggelam", "7.1 Objek timbul dan tenggelam", "7.1.1, 7.1.2", "Mengkaji ketumpatan objek berbanding ketumpatan air.", "y3_ketumpatan", f_t7);
generateTopicData(8, "Sains Bahan", "Asid dan Alkali", "Sifat Kimia Bahan", "8.1 Asid dan Alkali", "8.1.1, 8.1.2", "Mengenal pasti bahan berasid, beralkali dan neutral menggunakan kertas litmus.", "y3_asid_alkali", f_t8);
generateTopicData(9, "Bumi dan Angkasa", "Sistem Suria", "Ahli Sistem Suria", "9.1 Sistem Suria", "9.1.1, 9.1.2", "Menyatakan pusat sistem suria dan urutan planet.", "y3_sistem_suria", f_t9);
generateTopicData(10, "Teknologi dan Kehidupan Lestari", "Mesin", "Takal", "10.1 Takal", "10.1.1, 10.1.2", "Memahami fungsi takal dan aplikasinya dalam kehidupan seharian.", "y3_mesin", f_t10);

console.log("ALL YEAR 3 REAL DATA GENERATED.");
