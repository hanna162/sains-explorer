const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'public/interactive_engine/year3/ie_science_year3.json');
let data = JSON.parse(fs.readFileSync(file, 'utf-8'));

let errors = [];
if (data.length !== 1650) {
    errors.push(`Expected 1650 items, got ${data.length}`);
}

const requiredFields = ['id', 'year', 'theme', 'topic', 'subtopic', 'standardKandungan', 'standardPembelajaran', 'objective', 'difficulty', 'bloom', 'pbd', 'question_bm', 'question_en', 'correctAnswer', 'tags'];

data.forEach((item, index) => {
    requiredFields.forEach(field => {
        if (!(field in item)) {
            errors.push(`Item at index ${index} (${item.id}) is missing required field: ${field}`);
        }
    });
});

if (errors.length === 0) {
    console.log('Automated QA Passed: 100%');
} else {
    console.error('QA Failed with errors:');
    errors.slice(0, 10).forEach(e => console.error(e));
}
