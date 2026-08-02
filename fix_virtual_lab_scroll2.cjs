const fs = require('fs');
let code = fs.readFileSync('src/pages/VirtualLab.tsx', 'utf8');

code = code.replace(
  /<div className="h-full min-h-\[80vh\] flex flex-col bg-slate-900 rounded-3xl overflow-y-auto overflow-x-hidden relative w-full">/,
  '<div className="flex flex-col bg-slate-900 rounded-3xl relative min-h-[100vh] sm:min-h-[80vh] w-full">'
);

fs.writeFileSync('src/pages/VirtualLab.tsx', code);
console.log("Updated VirtualLab.tsx height");
