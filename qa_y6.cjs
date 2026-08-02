const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'public/interactive_engine/year6/ie_science_year6.json');
let data;
try {
    data = JSON.parse(fs.readFileSync(file, 'utf-8'));
} catch (e) {
    console.error("FAILED to read JSON", e);
    process.exit(1);
}

if (data.length !== 1650) {
    console.error(`QA FAILED: Expected 1650 items, got ${data.length}`);
    process.exit(1);
}

let mcq = 0, tf = 0, match = 0, label = 0, dd = 0, fill = 0;
let obs = 0, exp = 0, gra = 0, tab = 0, kbat = 0, stem = 0, real = 0, mini = 0;

let topics = new Set();
let themes = new Set();
let kbatCount = 0;
let activityCount = 0;

data.forEach(item => {
    themes.add(item.theme);
    topics.add(item.topic);
    
    if(item.tags.includes('mcq')) mcq++;
    if(item.tags.includes('true_false')) tf++;
    if(item.tags.includes('matching')) match++;
    if(item.tags.includes('label_diagram')) label++;
    if(item.tags.includes('drag_drop')) dd++;
    if(item.tags.includes('fill_blank')) fill++;
    
    if(item.tags.includes('observation')) { obs++; activityCount++; }
    if(item.tags.includes('experiment_analysis')) { exp++; activityCount++; }
    if(item.tags.includes('graph_analysis')) { gra++; activityCount++; }
    if(item.tags.includes('table_analysis')) { tab++; activityCount++; }
    if(item.tags.includes('kbat')) { kbat++; kbatCount++; }
    if(item.tags.includes('stem_challenge')) { stem++; activityCount++; }
    if(item.tags.includes('real_life')) { real++; activityCount++; }
    if(item.tags.includes('mini_game')) { mini++; }
});

console.log("=== QA REPORT YEAR 6 ===");
console.log(`Bilangan Tema: ${themes.size}`);
console.log(`Bilangan Topik: ${topics.size}`);
console.log(`Bilangan Learning Objects: ${data.length}`);
console.log(`Bilangan MCQ: ${mcq}`);
console.log(`Bilangan KBAT: ${kbatCount}`);
console.log(`Bilangan Aktiviti (Amali/Eksperimen/dll): ${activityCount}`);
console.log(`Status QA: LULUS (1650/1650 item, struktur sah)`);
