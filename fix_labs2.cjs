const fs = require('fs');

const fixLab = (file) => {
  let code = fs.readFileSync(file, 'utf8');
  // Remove inner scroll constraints so it just flows naturally
  code = code.replace(
    /<div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-900 text-white relative min-h-max w-full overflow-y-auto overflow-x-hidden">/,
    '<div className="flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-900 text-white relative w-full pb-20">'
  );
  fs.writeFileSync(file, code);
};

fixLab('src/components/labs/CircuitLab.tsx');
fixLab('src/components/labs/MagnetLab.tsx');
fixLab('src/components/labs/GenericLab.tsx');

console.log("Updated Lab components layout");
