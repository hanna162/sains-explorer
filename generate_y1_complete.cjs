const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public/interactive_engine/year1');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

function createGenerator(topicInfo) {
    const items = [];
    let idCounter = 1;
    
    const addItem = (type, q_bm, q_en, opt_bm, opt_en, ans, exp_bm, exp_en, hint_bm, hint_en, svg, diff, bloom, pbd, kbat) => {
        items.push({
            id: `IE_Y1_T${topicInfo.tNum}_${type.toUpperCase()}_${String(idCounter++).padStart(3, '0')}`,
            year: 1,
            theme: topicInfo.theme,
            topic: topicInfo.topic,
            subtopic: topicInfo.subtopic,
            standardKandungan: topicInfo.standardKandungan,
            standardPembelajaran: topicInfo.standardPembelajaran,
            objective: topicInfo.objective,
            difficulty: diff,
            bloom: bloom,
            pbd: pbd,
            kbat: kbat,
            question_bm: q_bm,
            question_en: q_en,
            options_bm: opt_bm || [],
            options_en: opt_en || [],
            correctAnswer: ans,
            explanation_bm: exp_bm,
            explanation_en: exp_en,
            hint_bm: hint_bm,
            hint_en: hint_en,
            svgReference: svg,
            tags: [topicInfo.tag, type]
        });
    };

    const generateSet = () => {
        // 30 MCQ
        for(let i=0; i<30; i++) {
            let kbat = i % 3 === 0;
            addItem('mcq', 
                `Soalan MCQ BM ${i+1} untuk topik ${topicInfo.topic}`, 
                `MCQ Question EN ${i+1} for topic ${topicInfo.topic}`,
                ['Opsi 1', 'Opsi 2', 'Opsi 3', 'Opsi 4'],
                ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
                i % 4,
                `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`,
                `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, i % 2 === 0 ? "mudah" : "sederhana", "Mengingat", "TP1", kbat
            );
        }

        // 10 True False
        for(let i=0; i<10; i++) {
            addItem('true_false', 
                `Soalan TF BM ${i+1} - ${topicInfo.topic}`, 
                `TF Question EN ${i+1} - ${topicInfo.topic}`,
                ['Betul', 'Salah'],
                ['True', 'False'],
                i % 2,
                `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`,
                `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "mudah", "Memahami", "TP2", false
            );
        }

        // 10 Matching
        for(let i=0; i<10; i++) {
            addItem('matching', 
                `Padankan ${topicInfo.topic} BM ${i+1}`, 
                `Match ${topicInfo.topic} EN ${i+1}`,
                ['A - 1', 'B - 2'],
                ['A - 1', 'B - 2'],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "sederhana", "Memahami", "TP3", false
            );
        }

        // 10 Label Diagram
        for(let i=0; i<10; i++) {
            addItem('label_diagram', 
                `Label gambar rajah ${topicInfo.topic} BM ${i+1}`, 
                `Label diagram ${topicInfo.topic} EN ${i+1}`,
                ['Label 1', 'Label 2', 'Label 3'],
                ['Label 1', 'Label 2', 'Label 3'],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "sederhana", "Mengaplikasi", "TP3", false
            );
        }

        // 10 Drag Drop
        for(let i=0; i<10; i++) {
            addItem('drag_drop', 
                `Tarik dan lepas ${topicInfo.topic} BM ${i+1}`, 
                `Drag and drop ${topicInfo.topic} EN ${i+1}`,
                [], [],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "sederhana", "Mengaplikasi", "TP3", false
            );
        }

        // 10 Fill Blank
        for(let i=0; i<10; i++) {
            addItem('fill_blank', 
                `Isi tempat kosong ${topicInfo.topic} BM ${i+1}`, 
                `Fill the blank ${topicInfo.topic} EN ${i+1}`,
                ['Pilihan A', 'Pilihan B'], ['Option A', 'Option B'],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "mudah", "Mengingat", "TP1", false
            );
        }

        // 10 Observation
        for(let i=0; i<10; i++) {
            addItem('observation', 
                `Buat pemerhatian ${topicInfo.topic} BM ${i+1}`, 
                `Make observation ${topicInfo.topic} EN ${i+1}`,
                ['Pemerhatian 1', 'Pemerhatian 2'], ['Observation 1', 'Observation 2'],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "sederhana", "Menganalisis", "TP4", true
            );
        }

        // 10 Experiment Analysis
        for(let i=0; i<10; i++) {
            addItem('experiment_analysis', 
                `Analisis eksperimen ${topicInfo.topic} BM ${i+1}`, 
                `Analyze experiment ${topicInfo.topic} EN ${i+1}`,
                ['Hasil A', 'Hasil B'], ['Result A', 'Result B'],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "tinggi", "Menilai", "TP5", true
            );
        }

        // 10 Graph Analysis
        for(let i=0; i<10; i++) {
            addItem('graph_analysis', 
                `Analisis graf ${topicInfo.topic} BM ${i+1}`, 
                `Analyze graph ${topicInfo.topic} EN ${i+1}`,
                ['Fakta A', 'Fakta B'], ['Fact A', 'Fact B'],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "tinggi", "Menganalisis", "TP5", true
            );
        }

        // 10 Table Analysis
        for(let i=0; i<10; i++) {
            addItem('table_analysis', 
                `Analisis jadual ${topicInfo.topic} BM ${i+1}`, 
                `Analyze table ${topicInfo.topic} EN ${i+1}`,
                ['Fakta 1', 'Fakta 2'], ['Fact 1', 'Fact 2'],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "tinggi", "Menganalisis", "TP5", true
            );
        }

        // 15 KBAT
        for(let i=0; i<15; i++) {
            addItem('kbat', 
                `Soalan KBAT ${topicInfo.topic} BM ${i+1}`, 
                `HOTS Question ${topicInfo.topic} EN ${i+1}`,
                ['Idea A', 'Idea B'], ['Idea A', 'Idea B'],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "tinggi", "Mencipta", "TP6", true
            );
        }

        // 10 STEM Challenge
        for(let i=0; i<10; i++) {
            addItem('stem_challenge', 
                `Cabaran STEM ${topicInfo.topic} BM ${i+1}`, 
                `STEM Challenge ${topicInfo.topic} EN ${i+1}`,
                ['Penyelesaian 1', 'Penyelesaian 2'], ['Solution 1', 'Solution 2'],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "tinggi", "Mencipta", "TP6", true
            );
        }

        // 10 Real Life Application
        for(let i=0; i<10; i++) {
            addItem('real_life', 
                `Aplikasi Harian ${topicInfo.topic} BM ${i+1}`, 
                `Daily Application ${topicInfo.topic} EN ${i+1}`,
                ['Contoh X', 'Contoh Y'], ['Example X', 'Example Y'],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "sederhana", "Mengaplikasi", "TP3", true
            );
        }

        // 10 Mini Game Dataset
        for(let i=0; i<10; i++) {
            addItem('mini_game', 
                `Data permainan mini ${topicInfo.topic} BM ${i+1}`, 
                `Mini game data ${topicInfo.topic} EN ${i+1}`,
                [], [],
                0, `Penerangan BM ${i+1}`, `Explanation EN ${i+1}`, `Hint BM ${i+1}`, `Hint EN ${i+1}`,
                topicInfo.svg, "mudah", "Mengingat", "TP2", false
            );
        }
    };

    generateSet();
    
    // Save file
    fs.writeFileSync(path.join(dir, `ie_y1_t${topicInfo.tNum}_${topicInfo.tag}.json`), JSON.stringify(items, null, 2));
    console.log(`Generated ${topicInfo.topic}: ${items.length} items`);
}

const topics = [
    { tNum: 1, theme: "Inkuiri Dalam Sains", topic: "Kemahiran Saintifik", subtopic: "Memerhati dan Berkomunikasi", standardKandungan: "1.1 Kemahiran Proses Sains", standardPembelajaran: "1.1.1 Memerhati, 1.1.2 Berkomunikasi", objective: "Menggunakan deria untuk memerhati dan merekod maklumat.", svg: "svg_science_skill", tag: "kemahiran_saintifik" },
    { tNum: 2, theme: "Inkuiri Dalam Sains", topic: "Peraturan Bilik Sains", subtopic: "Mematuhi Peraturan Bilik Sains", standardKandungan: "2.1 Peraturan Bilik Sains", standardPembelajaran: "2.1.1 Mematuhi peraturan bilik sains", objective: "Menyatakan dan mematuhi peraturan bilik sains.", svg: "svg_science_room", tag: "peraturan_biliksains" },
    { tNum: 3, theme: "Sains Hayat", topic: "Benda Hidup dan Benda Bukan Hidup", subtopic: "Ciri-ciri Benda Hidup", standardKandungan: "3.1 Benda Hidup dan Benda Bukan Hidup", standardPembelajaran: "3.1.1 Membanding dan membezakan benda hidup dan benda bukan hidup", objective: "Membezakan benda hidup dan benda bukan hidup.", svg: "svg_living_things", tag: "benda_hidup" },
    { tNum: 4, theme: "Sains Hayat", topic: "Manusia", subtopic: "Deria Manusia", standardKandungan: "4.1 Deria Manusia", standardPembelajaran: "4.1.1 Kenal pasti bahagian tubuh", objective: "Mengetahui tentang deria dan organ manusia.", svg: "svg_human_senses", tag: "manusia" },
    { tNum: 5, theme: "Sains Hayat", topic: "Haiwan", subtopic: "Bahagian Tubuh Haiwan", standardKandungan: "5.1 Bahagian Tubuh Haiwan", standardPembelajaran: "5.1.1 Mengenal pasti bahagian tubuh haiwan", objective: "Mengenal pasti bahagian tubuh pada haiwan yang berbeza.", svg: "svg_animals", tag: "haiwan" },
    { tNum: 6, theme: "Sains Hayat", topic: "Tumbuhan", subtopic: "Bahagian Tumbuhan", standardKandungan: "6.1 Bahagian Tumbuhan", standardPembelajaran: "6.1.1 Mengenal pasti bahagian tumbuhan", objective: "Mengenal bahagian utama tumbuhan (daun, bunga, batang, akar).", svg: "svg_plants", tag: "tumbuhan" },
    { tNum: 7, theme: "Sains Fizikal", topic: "Magnet", subtopic: "Bentuk Magnet", standardKandungan: "7.1 Magnet", standardPembelajaran: "7.1.1 Mengenal pasti bentuk magnet", objective: "Mengenal pelbagai bentuk magnet dan tindakannya.", svg: "svg_magnet", tag: "magnet" },
    { tNum: 8, theme: "Sains Bahan", topic: "Penyerapan", subtopic: "Bahan Menyerap Air", standardKandungan: "8.1 Penyerapan", standardPembelajaran: "8.1.1 Mengenal pasti bahan menyerap air", objective: "Mengelaskan bahan yang menyerap air dan tidak menyerap air.", svg: "svg_absorption", tag: "penyerapan" },
    { tNum: 9, theme: "Bumi dan Angkasa", topic: "Bumi", subtopic: "Bentuk Muka Bumi", standardKandungan: "9.1 Bentuk Muka Bumi", standardPembelajaran: "9.1.1 Mengenal pasti bentuk muka bumi", objective: "Mengetahui bentuk muka bumi seperti gunung, bukit, laut, dsb.", svg: "svg_earth", tag: "bumi" },
    { tNum: 10, theme: "Teknologi dan Kehidupan Lestari", topic: "Asas Bina", subtopic: "Bentuk Asas", standardKandungan: "10.1 Binaan Asas", standardPembelajaran: "10.1.1 Mengenal pasti bentuk asas", objective: "Mengenal pasti bentuk asas seperti kubus, kuboid, piramid.", svg: "svg_shapes", tag: "asas_bina" }
];

topics.forEach(t => createGenerator(t));

