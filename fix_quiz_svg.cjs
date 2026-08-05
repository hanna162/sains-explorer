const fs = require('fs');

const fixQuiz = (file) => {
  if (!fs.existsSync(file)) return;
  let code = fs.readFileSync(file, 'utf8');
  
  if (!code.includes('currentItem.svgReference')) {
    code = code.replace(
      /<h2 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white mb-8 leading-tight">/g,
      '{currentItem.svgReference && (<div className="mb-6 flex justify-center bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm w-full overflow-hidden" dangerouslySetInnerHTML={{ __html: currentItem.svgReference }} />)}\n          <h2 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white mb-8 leading-tight">'
    );
  }
  
  fs.writeFileSync(file, code);
};

fixQuiz('src/pages/QuizEngine.tsx');
fixQuiz('src/components/QuizEngine.tsx');
console.log("QuizEngine SVG fixed");
