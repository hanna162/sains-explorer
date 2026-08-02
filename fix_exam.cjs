const fs = require('fs');
let code = fs.readFileSync('src/pages/ExamEngine.tsx', 'utf8');

code = code.replace(
  "import { AITutorEngine } from '../utils/aiTutorEngine';\n",
  ""
);

code = code.replace(
  "XCircle, AlertCircle, Play, Download, Settings, BarChart3",
  "XCircle, Play, Download, BarChart3"
);

fs.writeFileSync('src/pages/ExamEngine.tsx', code);
console.log("Fixed ExamEngine.tsx unused imports");
