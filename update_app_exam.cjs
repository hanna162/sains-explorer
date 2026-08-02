const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Import
code = code.replace(
  "import VirtualLab from './pages/VirtualLab';",
  "import VirtualLab from './pages/VirtualLab';\nimport ExamEngine from './pages/ExamEngine';"
);

// Route
const newRoute = `        <Route path="/exam" element={
          <motion.div {...transitionProps} className="h-full">
            <ExamEngine />
          </motion.div>
        } />`;

code = code.replace(
  /<Route path="\/leaderboard"/,
  `${newRoute}\n        <Route path="/leaderboard"`
);

fs.writeFileSync('src/App.tsx', code);
console.log("Updated App.tsx routes with Exam Engine");
