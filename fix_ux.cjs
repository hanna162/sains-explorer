const fs = require('fs');

const fixUX = (file) => {
  if (!fs.existsSync(file)) return;
  let code = fs.readFileSync(file, 'utf8');
  // Add min-h-[44px] to buttons that are small
  code = code.replace(/className="p-2 /g, 'className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center ');
  code = code.replace(/className="px-4 py-2 /g, 'className="px-4 py-2 min-h-[44px] flex items-center justify-center ');
  fs.writeFileSync(file, code);
};

fixUX('src/pages/Students.tsx');
fixUX('src/pages/Classes.tsx');
fixUX('src/pages/ItemAnalysis.tsx');
fixUX('src/pages/ParentDashboard.tsx');
fixUX('src/components/Navbar.tsx');
fixUX('src/components/Sidebar.tsx');

console.log("UX issues fixed");
