const fs = require('fs');

const fixExam = (file) => {
  if (!fs.existsSync(file)) return;
  let code = fs.readFileSync(file, 'utf8');
  
  // Add SVG rendering before the question text in ExamEngine
  if (code.includes('q.question_bm : q.question_en}')) {
    if (!code.includes('q.svgReference')) {
      code = code.replace(
        /<h2 className="text-2xl font-bold text-slate-800 dark:text-white leading-relaxed mb-8">/g,
        '{q.svgReference && (<div className="mb-6 flex justify-center bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm" dangerouslySetInnerHTML={{ __html: q.svgReference }} />)}\n            <h2 className="text-2xl font-bold text-slate-800 dark:text-white leading-relaxed mb-8">'
      );
      code = code.replace(
        /<h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">/g,
        '{q.svgReference && (<div className="mb-4 flex justify-center bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700" dangerouslySetInnerHTML={{ __html: q.svgReference }} />)}\n                      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">'
      );
    }
  }
  
  fs.writeFileSync(file, code);
};

fixExam('src/pages/ExamEngine.tsx');
fixExam('src/pages/ItemAnalysis.tsx'); // Just in case
console.log("ExamEngine SVG fixed");
