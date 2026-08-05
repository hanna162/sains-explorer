const fs = require('fs');
let content = fs.readFileSync('src/pages/TopicNotes.tsx', 'utf8');

// Fix Peta Minda
content = content.replace(
  /{hasData\(note\.petaMinda\) \?\s*\{typeof note\.petaMinda === 'string' \? \(/g,
  `{hasData(note.petaMinda) ? (\n            typeof note.petaMinda === 'string' ? (`
);

// We need to fix the matching closing braces.
// Originally we had `)} \n : <EmptyFallback type="card" />}`
// We need it to be `)) : <EmptyFallback type="card" />}`
content = content.replace(
  /}\)\}\s*: <EmptyFallback type="card" \/>\}<\/div><\/motion\.div>/g,
  `) : <EmptyFallback type="card" />}\n          </div>\n        </motion.div>`
);
// Wait, the replaced string in Peta Minda was:
// `) : (\n              <div className="py-8 w-full flex justify-center min-w-max">\n                <MindMapNode node={note.petaMinda} />\n              </div>\n            )}\n           : <EmptyFallback type="card" />}`
// Let's just use string replace.
content = content.replace(
  `{hasData(note.petaMinda) ? \n            {typeof note.petaMinda === 'string' ? (`,
  `{hasData(note.petaMinda) ? (\n            typeof note.petaMinda === 'string' ? (`
);
content = content.replace(
  `            )}\n           : <EmptyFallback type="card" />}</div></motion.div>`,
  `            )) : <EmptyFallback type="card" />}\n          </div>\n        </motion.div>`
);

// Fix Flashcards
content = content.replace(
  /{hasData\(note\.flashcardBM\) \?\s*<div className="relative/g,
  `{hasData(note.flashcardBM) ? <>\n                <div className="relative`
);
content = content.replace(
  /<\/div>\s*: <EmptyFallback type="card" \/>\}<\/div>\s*\/\* EN Flashcards \*\//g,
  `</div>\n              </> : <EmptyFallback type="card" />}\n              </div>\n\n            {/* EN Flashcards */}`
);

content = content.replace(
  /{hasData\(note\.flashcardEN\) \?\s*<div className="relative/g,
  `{hasData(note.flashcardEN) ? <>\n                <div className="relative`
);
content = content.replace(
  /<\/div>\s*: <EmptyFallback type="card" \/>\}<\/div>\s*<\/div>\s*<\/div>\s*\)}/g,
  `</div>\n              </> : <EmptyFallback type="card" />}\n              </div>\n          </div>\n        </div>\n      )}`
);

fs.writeFileSync('src/pages/TopicNotes.tsx', content);
