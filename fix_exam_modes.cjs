const fs = require('fs');
let code = fs.readFileSync('src/pages/ExamEngine.tsx', 'utf8');

code = code.replace(
  "const [difficulty, setDifficulty] = useState<Difficulty>('Campuran');",
  "const [difficulty, setDifficulty] = useState<Difficulty>('Campuran');\n  const [mode, setMode] = useState('Peperiksaan');"
);

const modeSelectHtml = `
            <div className="space-y-2">
              <label className="font-bold text-slate-700 dark:text-slate-300">Mod Peperiksaan</label>
              <select 
                value={mode}
                onChange={e => setMode(e.target.value)}
                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
              >
                <option value="Latihan">Latihan</option>
                <option value="Ujian">Ujian</option>
                <option value="Peperiksaan">Peperiksaan</option>
                <option value="Ulang Kaji">Ulang Kaji</option>
              </select>
            </div>
`;

code = code.replace(
  /<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">/,
  `<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">\n${modeSelectHtml}`
);

fs.writeFileSync('src/pages/ExamEngine.tsx', code);
console.log("Fixed ExamEngine.tsx modes");
