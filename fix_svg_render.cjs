const fs = require('fs');

function fixFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Add import if not exists
  if (!content.includes('SvgRenderer')) {
    // Find the last import
    const lastImportIndex = content.lastIndexOf('import ');
    const endOfLastImport = content.indexOf('\n', lastImportIndex) + 1;
    let importPath = '../components/SvgRenderer';
    if (filePath.includes('src/components/')) {
        importPath = './SvgRenderer';
    }
    content = content.slice(0, endOfLastImport) + `import SvgRenderer from '${importPath}';\n` + content.slice(endOfLastImport);
  }

  // Replace dangerouslySetInnerHTML in ExamEngine.tsx
  content = content.replace(
    /\{q\.svgReference && \(\<div className="mb-6 flex justify-center bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm" dangerouslySetInnerHTML=\{\{ __html: q\.svgReference \}\} \/\>\)\}/g,
    '{q.svgReference && <SvgRenderer svgId={q.svgReference} />}'
  );
  
  content = content.replace(
    /\{q\.svgReference && \(\<div className="mb-4 flex justify-center bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700" dangerouslySetInnerHTML=\{\{ __html: q\.svgReference \}\} \/\>\)\}/g,
    '{q.svgReference && <SvgRenderer svgId={q.svgReference} />}'
  );

  // Replace dangerouslySetInnerHTML in QuizEngine.tsx
  content = content.replace(
    /\{currentItem\.svgReference && \(\<div className="mb-6 flex justify-center bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm w-full overflow-hidden" dangerouslySetInnerHTML=\{\{ __html: currentItem\.svgReference \}\} \/\>\)\}/g,
    '{currentItem.svgReference && <SvgRenderer svgId={currentItem.svgReference} />}'
  );

  fs.writeFileSync(filePath, content);
}

fixFile('src/pages/ExamEngine.tsx');
fixFile('src/pages/QuizEngine.tsx');

console.log('Fixed SVG rendering in ExamEngine and QuizEngine');
