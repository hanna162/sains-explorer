const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Import
code = code.replace(
  "import Profile from './pages/Profile';",
  "import Profile from './pages/Profile';\nimport VirtualLab from './pages/VirtualLab';"
);

// Route
const newRoute = `        <Route path="/virtual-lab" element={
          <motion.div {...transitionProps} className="h-full">
            <VirtualLab />
          </motion.div>
        } />`;

code = code.replace(
  /<Route path="\/leaderboard"/,
  `${newRoute}\n        <Route path="/leaderboard"`
);

fs.writeFileSync('src/App.tsx', code);
console.log("Updated App.tsx routes with Virtual Lab");
