const fs = require('fs');
let content = fs.readFileSync('src/pages/TopicNotes.tsx', 'utf8');

// I'll just rewrite the action buttons section
const newButtons = `
      {/* Action Buttons at the bottom */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        
        <button onClick={() => alert('Aktiviti module akan dilancarkan nanti.')} className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center justify-center gap-3 hover:border-emerald-500 hover:shadow-md transition-all group text-center">
           <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
             <Puzzle className="w-6 h-6" />
           </div>
           <span className="font-bold text-slate-700 dark:text-slate-300 text-sm">Aktiviti</span>
        </button>

        <Link to={'/virtual-lab'} className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center justify-center gap-3 hover:border-cyan-500 hover:shadow-md transition-all group text-center">
           <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
             <FlaskConical className="w-6 h-6" />
           </div>
           <span className="font-bold text-slate-700 dark:text-slate-300 text-sm">Makmal Maya</span>
        </Link>
        
        <Link to={\`/quiz/\${year}/\${encodeURIComponent(topic || '')}\`} className="bg-indigo-600 p-4 rounded-2xl border border-indigo-500 shadow-md flex flex-col items-center justify-center gap-3 hover:bg-indigo-700 transition-all group text-center">
           <div className="w-12 h-12 bg-white/20 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
             <Play className="w-6 h-6" />
           </div>
           <span className="font-bold text-white text-sm">Mulakan Kuiz</span>
        </Link>

        <Link to={'/exam'} className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center justify-center gap-3 hover:border-rose-500 hover:shadow-md transition-all group text-center">
           <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
             <FileText className="w-6 h-6" />
           </div>
           <span className="font-bold text-slate-700 dark:text-slate-300 text-sm">Peperiksaan</span>
        </Link>

      </div>
    </div>
  );
}
`;

content = content.replace(/\{\/\* Action Buttons at the bottom \*\/\}(.|\n)*\}\n$/, newButtons);

fs.writeFileSync('src/pages/TopicNotes.tsx', content);
