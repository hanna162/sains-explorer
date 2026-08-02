const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public/interactive_engine/year4');
const files = fs.readdirSync(dir).filter(f => f.startsWith('ie_y4_t') && f.endsWith('.json'));
let allData = [];

files.forEach(f => {
    const data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf-8'));
    allData = allData.concat(data);
    fs.unlinkSync(path.join(dir, f));
});

fs.writeFileSync(path.join(dir, 'ie_science_year4.json'), JSON.stringify(allData, null, 2));
console.log(`Merged ${allData.length} items into ie_science_year4.json`);
