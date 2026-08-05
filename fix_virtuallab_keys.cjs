const fs = require('fs');
let content = fs.readFileSync('src/pages/VirtualLab.tsx', 'utf8');

content = content.replace(
  'key={lab.id}',
  'key={`vlab-${lab.id}`}'
);

fs.writeFileSync('src/pages/VirtualLab.tsx', content);
