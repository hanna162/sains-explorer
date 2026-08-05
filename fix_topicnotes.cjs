const fs = require('fs');
let content = fs.readFileSync('src/pages/TopicNotes.tsx', 'utf8');

// Replace the imports to include react-markdown
content = content.replace("import React, { useState, useEffect } from 'react';", "import React, { useState, useEffect } from 'react';\nimport ReactMarkdown from 'react-markdown';\nimport remarkGfm from 'remark-gfm';");

// Replace the rendering of notaBM and noteEN to use ReactMarkdown
content = content.replace("{note.notaBM}", "<ReactMarkdown remarkPlugins={[remarkGfm]} className=\"prose prose-slate dark:prose-invert max-w-none prose-headings:font-black prose-a:text-indigo-600 prose-p:text-justify\">\n               {note.notaBM}\n             </ReactMarkdown>");
content = content.replace("{note.noteEN}", "<ReactMarkdown remarkPlugins={[remarkGfm]} className=\"prose prose-slate dark:prose-invert max-w-none prose-headings:font-black prose-a:text-indigo-600 prose-p:text-justify\">\n               {note.noteEN}\n             </ReactMarkdown>");

// Also make sure to add markdown-body styling and tailwind typography if necessary
fs.writeFileSync('src/pages/TopicNotes.tsx', content);
