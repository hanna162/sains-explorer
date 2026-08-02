const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Import
code = code.replace(
  "import ExamEngine from './pages/ExamEngine';",
  "import ExamEngine from './pages/ExamEngine';\nimport ParentDashboard from './pages/ParentDashboard';\nimport HomeLearning from './pages/HomeLearning';"
);

// Route
const newRoute = `        <Route path="/parent-dashboard" element={
          <motion.div {...transitionProps} className="h-full">
            <ParentDashboard />
          </motion.div>
        } />
        <Route path="/home-learning" element={
          <motion.div {...transitionProps} className="h-full">
            <HomeLearning />
          </motion.div>
        } />`;

code = code.replace(
  /<Route path="\/leaderboard"/,
  `${newRoute}\n        <Route path="/leaderboard"`
);

fs.writeFileSync('src/App.tsx', code);
console.log("Updated App.tsx routes with Parent views");
