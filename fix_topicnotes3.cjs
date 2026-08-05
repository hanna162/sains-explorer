const fs = require('fs');

let content = fs.readFileSync('src/pages/TopicNotes.tsx', 'utf8');

content = content.replace("<ReactMarkdown remarkPlugins={[remarkGfm]}>{String(note.notaBM)}</ReactMarkdown>", "<ReactMarkdown remarkPlugins={[remarkGfm]} children={note.notaBM || ''} />");
content = content.replace("<ReactMarkdown remarkPlugins={[remarkGfm]}>{String(note.noteEN)}</ReactMarkdown>", "<ReactMarkdown remarkPlugins={[remarkGfm]} children={note.noteEN || ''} />");

fs.writeFileSync('src/pages/TopicNotes.tsx', content);
