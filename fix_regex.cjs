const fs = require('fs');

function fix(file) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/import\s*\{\s*import\s*SvgRenderer\s*from\s*'[^']+'\s*;/g, "import SvgRenderer from '../components/SvgRenderer';\nimport { ");
  fs.writeFileSync(file, content);
}

fix('src/pages/ExamEngine.tsx');
fix('src/pages/QuizEngine.tsx');
