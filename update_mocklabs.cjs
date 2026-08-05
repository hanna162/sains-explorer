const fs = require('fs');

const file = 'src/data/mockLabs.ts';
let content = fs.readFileSync(file, 'utf8');

if (!content.includes('lab-11')) {
  const newLab = `  {
    id: 'lab-11',
    title_bm: 'Tubuh Manusia',
    title_en: 'Human Body',
    icon: 'Activity',
    description_bm: 'Teroka organ deria dan sistem tubuh manusia.',
    description_en: 'Explore human sensory organs and body systems.',
    color: 'bg-rose-500'
  }
];`;
  content = content.replace('];', ',\n' + newLab);
  fs.writeFileSync(file, content);
}
