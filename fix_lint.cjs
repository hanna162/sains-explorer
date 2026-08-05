const fs = require('fs');

// Fix TopicNotes.tsx
let content = fs.readFileSync('src/pages/TopicNotes.tsx', 'utf8');

// remove duplicate imports
content = content.replace("import ReactMarkdown from 'react-markdown';\nimport remarkGfm from 'remark-gfm';\nimport ReactMarkdown from 'react-markdown';\nimport remarkGfm from 'remark-gfm';", "import ReactMarkdown from 'react-markdown';\nimport remarkGfm from 'remark-gfm';");
content = content.replace("import ReactMarkdown from 'react-markdown';\nimport remarkGfm from 'remark-gfm';", "");
content = content.replace("import React, { useState, useEffect } from 'react';", "import React, { useState, useEffect } from 'react';\nimport ReactMarkdown from 'react-markdown';\nimport remarkGfm from 'remark-gfm';");

// Fix ReactMarkdown wrapper
const rmBMOld = `<ReactMarkdown remarkPlugins={[remarkGfm]} className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-black prose-a:text-indigo-600 prose-p:text-justify">
               {note.notaBM}
             </ReactMarkdown>`;
const rmBMNew = `<div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-black prose-a:text-indigo-600 prose-p:text-justify">
               <ReactMarkdown remarkPlugins={[remarkGfm]}>{String(note.notaBM)}</ReactMarkdown>
             </div>`;
content = content.replace(rmBMOld, rmBMNew);

const rmENOld = `<ReactMarkdown remarkPlugins={[remarkGfm]} className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-black prose-a:text-indigo-600 prose-p:text-justify">
               {note.noteEN}
             </ReactMarkdown>`;
const rmENNew = `<div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-black prose-a:text-indigo-600 prose-p:text-justify">
               <ReactMarkdown remarkPlugins={[remarkGfm]}>{String(note.noteEN)}</ReactMarkdown>
             </div>`;
content = content.replace(rmENOld, rmENNew);

fs.writeFileSync('src/pages/TopicNotes.tsx', content);

// Fix variants in other files (transition type 'string' should be "spring" or "tween" or not typed as string if we just use them directly, but let's just assert as any for the variant)
const fixVariants = (file) => {
    let fContent = fs.readFileSync(file, 'utf8');
    fContent = fContent.replace(/type: "spring"/g, 'type: "spring" as const');
    fs.writeFileSync(file, fContent);
}

const filesToFix = ['src/pages/TeacherDashboard.tsx', 'src/pages/VirtualLab.tsx', 'src/pages/ParentDashboard.tsx', 'src/pages/AITutor.tsx', 'src/pages/StudentDashboard.tsx'];
for (const file of filesToFix) {
    if (fs.existsSync(file)) {
        fixVariants(file);
    }
}
