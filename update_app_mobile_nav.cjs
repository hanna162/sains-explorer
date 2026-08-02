const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  "import Sidebar from './components/Sidebar';",
  "import Sidebar from './components/Sidebar';\nimport MobileBottomNav from './components/MobileBottomNav';"
);

code = code.replace(
  /<AITutorChat \/>\n          <\/div>\n        <\/div>/,
  `<AITutorChat />\n            <MobileBottomNav />\n          </div>\n        </div>`
);

fs.writeFileSync('src/App.tsx', code);
console.log("Updated App.tsx with MobileBottomNav");
