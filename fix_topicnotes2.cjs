const fs = require('fs');
let content = fs.readFileSync('src/pages/TopicNotes.tsx', 'utf8');

// The rendering of petaMinda needs to be a recursive tree.
// I will create a small component inside the file.
const recursivePetaMinda = `
const MindMapNode = ({ node }: { node: any }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 rounded-lg shadow-sm border border-indigo-200 dark:border-indigo-800 text-sm md:text-base font-semibold text-center max-w-xs">
        {node.title}
      </div>
      {node.children && node.children.length > 0 && (
        <div className="flex flex-col items-center mt-2">
          <div className="w-px h-6 bg-indigo-300 dark:bg-indigo-700"></div>
          <div className="flex space-x-4">
            {node.children.map((child: any, index: number) => (
              <div key={index} className="flex flex-col items-center">
                {/* Horizontal connection logic - simplified for tailwind */}
                <div className={\`h-px bg-indigo-300 dark:bg-indigo-700 w-full \${node.children.length === 1 ? 'hidden' : ''} \${index === 0 ? 'w-1/2 ml-auto' : index === node.children.length - 1 ? 'w-1/2 mr-auto' : ''}\`}></div>
                <div className="w-px h-4 bg-indigo-300 dark:bg-indigo-700"></div>
                <MindMapNode node={child} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
`;

content = content.replace("export default function TopicNotes() {", recursivePetaMinda + "\nexport default function TopicNotes() {");

const oldPetaMindaRender = `{typeof note.petaMinda === 'string' ? (
                 <pre className="font-mono text-xs md:text-sm text-slate-600 dark:text-slate-400 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-inner overflow-x-auto whitespace-pre-wrap">
                   {note.petaMinda}
                 </pre>
               ) : (
                 <div className="text-slate-600 dark:text-slate-400 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-inner">
                   {/* Peta Minda object rendering placeholder */}
                   <pre className="whitespace-pre-wrap">{JSON.stringify(note.petaMinda, null, 2)}</pre>
                 </div>
               )}`;

const newPetaMindaRender = `
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl overflow-x-auto flex justify-center w-full">
                 {typeof note.petaMinda === 'string' ? (
                   <pre className="font-mono text-xs md:text-sm text-slate-600 dark:text-slate-400 whitespace-pre-wrap">
                     {note.petaMinda}
                   </pre>
                 ) : (
                   <div className="py-4">
                     <MindMapNode node={note.petaMinda} />
                   </div>
                 )}
               </div>
`;

content = content.replace(oldPetaMindaRender, newPetaMindaRender);

// Wait, the file might not have the old placeholder. Let me just replace the whole section.
fs.writeFileSync('src/pages/TopicNotes.tsx', content);
