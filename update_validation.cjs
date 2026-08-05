const fs = require('fs');
let content = fs.readFileSync('src/pages/TopicNotes.tsx', 'utf8');

// Insert EmptyFallback and hasData at the top
const injection = `
const EmptyFallback = ({ type = 'text' }: { type?: 'card' | 'text' }) => {
  const { language } = useStore();
  const msg = language === 'bm' ? 'Maklumat sedang dikemas kini' : 'Information is being updated';
  if (type === 'card') {
    return (
       <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-slate-500 dark:text-slate-400 text-sm italic border border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center w-full min-h-[100px]">
         {msg}
       </div>
    );
  }
  return <span className="text-slate-400 dark:text-slate-500 italic text-sm">{msg}</span>;
}

const hasData = (data: any) => {
  if (!data) return false;
  if (Array.isArray(data)) return data.length > 0;
  if (typeof data === 'string') return data.trim() !== '';
  return true;
}
`;

content = content.replace('const MindMapNode', injection + '\nconst MindMapNode');

// 5. SVG
content = content.replace(
  /{note\.svg && \(\s*<motion\.div([\s\S]*?)<SvgRenderer svgId={note\.svg} \/>([\s\S]*?)<\/motion\.div>\s*\)}/,
  `<motion.div$1{hasData(note.svg) ? <SvgRenderer svgId={note.svg} /> : <EmptyFallback type="card" />}$2</motion.div>`
);

// SVG Modal condition
content = content.replace(
  /\{isFullscreenSVG && note\.svg && \(/,
  `{isFullscreenSVG && hasData(note.svg) && (`
);

// 3. Nota BM
content = content.replace(
  /<ReactMarkdown remarkPlugins={\[remarkGfm\]}>{note\.notaBM as string}<\/ReactMarkdown>/,
  `{hasData(note.notaBM) ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.notaBM as string}</ReactMarkdown> : <EmptyFallback type="card" />}`
);

// 4. Note EN
content = content.replace(
  /<ReactMarkdown remarkPlugins={\[remarkGfm\]}>{note\.noteEN as string}<\/ReactMarkdown>/,
  `{hasData(note.noteEN) ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.noteEN as string}</ReactMarkdown> : <EmptyFallback type="card" />}`
);

// 10. Ringkasan
content = content.replace(
  /{note\.ringkasan && \(\s*<motion\.div([\s\S]*?)<p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium text-lg">\s*\{note\.ringkasan\}\s*<\/p>([\s\S]*?)<\/motion\.div>\s*\)}/,
  `<motion.div$1{hasData(note.ringkasan) ? <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium text-lg">{note.ringkasan}</p> : <EmptyFallback type="card" />}$2</motion.div>`
);

// 6. Fakta Penting
content = content.replace(
  /{note\.faktaPenting && \(\s*<div([\s\S]*?)<ul className="space-y-3">([\s\S]*?)<\/ul>\s*<\/div>\s*\)}/,
  `<div$1{hasData(note.faktaPenting) ? <ul className="space-y-3">$2</ul> : <EmptyFallback type="card" />}</div>`
);

// 6. Tips Mengingat
content = content.replace(
  /{note\.tipsMengingat && \(\s*<div([\s\S]*?)<div className="bg-white\/50 dark:bg-slate-800\/50 p-4 rounded-xl text-emerald-900 dark:text-emerald-300 text-sm font-bold leading-relaxed">\s*\{note\.tipsMengingat\}\s*<\/div>\s*<\/div>\s*\)}/,
  `<div$1{hasData(note.tipsMengingat) ? <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-emerald-900 dark:text-emerald-300 text-sm font-bold leading-relaxed">{note.tipsMengingat}</div> : <EmptyFallback type="card" />}</div>`
);

// 6. Kesalahan Lazim
content = content.replace(
  /{note\.kesalahanLazim && \(\s*<div([\s\S]*?)<div className="bg-white\/50 dark:bg-slate-800\/50 p-4 rounded-xl text-rose-900 dark:text-rose-300 text-sm font-bold leading-relaxed">\s*\{note\.kesalahanLazim\}\s*<\/div>\s*<\/div>\s*\)}/,
  `<div$1{hasData(note.kesalahanLazim) ? <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-rose-900 dark:text-rose-300 text-sm font-bold leading-relaxed">{note.kesalahanLazim}</div> : <EmptyFallback type="card" />}</div>`
);

// 6. Contoh Kehidupan
content = content.replace(
  /{note\.contohKehidupan && \(\s*<div([\s\S]*?)<div className="bg-white\/50 dark:bg-slate-800\/50 p-4 rounded-xl text-teal-900 dark:text-teal-300 text-sm font-medium leading-relaxed">\s*\{note\.contohKehidupan\}\s*<\/div>\s*\{note\.aplikasiDunia && \(([\s\S]*?)\)\}\s*<\/div>\s*\)}/,
  `<div$1{hasData(note.contohKehidupan) ? <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-teal-900 dark:text-teal-300 text-sm font-medium leading-relaxed">{note.contohKehidupan}</div> : <EmptyFallback type="card" />}{hasData(note.aplikasiDunia) ? $2 : null}</div>`
);

// 6. STEM Corner
content = content.replace(
  /{note\.stemCorner && \(\s*<div([\s\S]*?)<div className="bg-white\/50 dark:bg-slate-800\/50 p-4 rounded-xl text-cyan-900 dark:text-cyan-300 text-sm font-medium leading-relaxed">\s*\{note\.stemCorner\}\s*<\/div>\s*\{note\.aktivitiRumah && \(([\s\S]*?)\)\}\s*<\/div>\s*\)}/,
  `<div$1{hasData(note.stemCorner) ? <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-cyan-900 dark:text-cyan-300 text-sm font-medium leading-relaxed">{note.stemCorner}</div> : <EmptyFallback type="card" />}{hasData(note.aktivitiRumah) ? $2 : null}</div>`
);

// 6. KBAT
content = content.replace(
  /{note\.kbat && \(\s*<div([\s\S]*?)<div className="bg-white\/50 dark:bg-slate-800\/50 p-4 rounded-xl text-orange-900 dark:text-orange-300 text-sm font-bold italic leading-relaxed">\s*"{note\.kbat}"\s*<\/div>\s*<\/div>\s*\)}/,
  `<div$1{hasData(note.kbat) ? <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl text-orange-900 dark:text-orange-300 text-sm font-bold italic leading-relaxed">"{note.kbat}"</div> : <EmptyFallback type="card" />}</div>`
);

// 9. Peta Minda
content = content.replace(
  /{note\.petaMinda && \(\s*<motion\.div([\s\S]*?)<div className="p-8 overflow-x-auto bg-slate-50\/50 dark:bg-slate-900\/30 min-h-\[400px\] flex justify-center items-center">([\s\S]*?)<\/div>\s*<\/motion\.div>\s*\)}/,
  `<motion.div$1<div className="p-8 overflow-x-auto bg-slate-50/50 dark:bg-slate-900/30 min-h-[400px] flex justify-center items-center">{hasData(note.petaMinda) ? $2 : <EmptyFallback type="card" />}</div></motion.div>`
);

// 8. Flashcard
content = content.replace(
  /\{\(note\.flashcardBM\?\.length > 0 \|\| note\.flashcardEN\?\.length > 0\) && \(/,
  `{true && (`
);

content = content.replace(
  /{note\.flashcardBM\?\.length > 0 && \(\s*<div([\s\S]*?)<h4 className="font-bold text-indigo-800 dark:text-indigo-400 mb-4 text-center">BM<\/h4>([\s\S]*?)<\/div>\s*\)}/,
  `<div$1<h4 className="font-bold text-indigo-800 dark:text-indigo-400 mb-4 text-center">BM</h4>{hasData(note.flashcardBM) ? $2 : <EmptyFallback type="card" />}</div>`
);

content = content.replace(
  /{note\.flashcardEN\?\.length > 0 && \(\s*<div([\s\S]*?)<h4 className="font-bold text-slate-800 dark:text-slate-400 mb-4 text-center">English<\/h4>([\s\S]*?)<\/div>\s*\)}/,
  `<div$1<h4 className="font-bold text-slate-800 dark:text-slate-400 mb-4 text-center">English</h4>{hasData(note.flashcardEN) ? $2 : <EmptyFallback type="card" />}</div>`
);

// 7. Glosari
content = content.replace(
  /\{\(note\.glosariBM\?\.length > 0 \|\| note\.glossaryEN\?\.length > 0\) && \(/,
  `{true && (`
);
content = content.replace(
  /<table className="w-full text-left border-collapse">([\s\S]*?)<\/table>/,
  `{hasData(note.glosariBM) || hasData(note.glossaryEN) ? <table className="w-full text-left border-collapse">$1</table> : <EmptyFallback type="card" />}`
);

fs.writeFileSync('src/pages/TopicNotes.tsx', content);
