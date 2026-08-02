const fs = require('fs');
let code = fs.readFileSync('src/pages/VirtualLab.tsx', 'utf8');

code = code.replace(
  /<div className="h-full flex flex-col bg-slate-900 rounded-3xl overflow-hidden relative">/,
  '<div className="h-full min-h-[80vh] flex flex-col bg-slate-900 rounded-3xl overflow-y-auto overflow-x-hidden relative w-full">'
);

fs.writeFileSync('src/pages/VirtualLab.tsx', code);
console.log("Updated VirtualLab.tsx scroll");
