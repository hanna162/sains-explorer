const fs = require('fs');

const fixLab = (file) => {
  let code = fs.readFileSync(file, 'utf8');
  // ensure the outer div can stretch properly and not lock scroll
  // It usually starts with <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-900 text-white relative">
  code = code.replace(
    /<div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-900 text-white relative">/,
    '<div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-900 text-white relative min-h-max w-full overflow-y-auto overflow-x-hidden">'
  );
  // sometimes it's slightly different
  code = code.replace(
    /<div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-900 text-white relative h-full">/,
    '<div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-900 text-white relative min-h-max w-full overflow-y-auto overflow-x-hidden">'
  );
  fs.writeFileSync(file, code);
};

fixLab('src/components/labs/CircuitLab.tsx');
fixLab('src/components/labs/MagnetLab.tsx');
fixLab('src/components/labs/GenericLab.tsx');

console.log("Updated Lab components");
