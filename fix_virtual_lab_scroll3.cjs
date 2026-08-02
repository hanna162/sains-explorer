const fs = require('fs');
let code = fs.readFileSync('src/pages/VirtualLab.tsx', 'utf8');

code = code.replace(
  /<div className="flex flex-col bg-slate-900 rounded-3xl relative min-h-\[100vh\] sm:min-h-\[80vh\] w-full">/,
  '<div className="flex flex-col bg-slate-900 rounded-3xl relative min-h-[100vh] sm:min-h-[80vh] w-full overflow-hidden pb-16">'
);

fs.writeFileSync('src/pages/VirtualLab.tsx', code);
console.log("Updated VirtualLab.tsx with overflow-hidden for corners");
