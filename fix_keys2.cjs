const fs = require('fs');
let content = fs.readFileSync('src/components/labs/AnimalLab.tsx', 'utf8');

// The first map: dietAnimals.filter(a => !a.placed).map(animal => (
// key={animal.id} -> key={'unplaced-' + animal.id}
content = content.replace(
  '<div key={animal.id} className="p-4 bg-slate-700 rounded-xl flex flex-col items-center gap-2 border border-slate-600 cursor-pointer hover:bg-slate-600">',
  '<div key={`top-${animal.id}`} className="p-4 bg-slate-700 rounded-xl flex flex-col items-center gap-2 border border-slate-600 cursor-pointer hover:bg-slate-600">'
);

content = content.replace(
  '<div key={animal.id} className="p-2 bg-slate-700 rounded-lg flex items-center gap-2 text-sm font-bold">',
  '<div key={`placed-${category}-${animal.id}`} className="p-2 bg-slate-700 rounded-lg flex items-center gap-2 text-sm font-bold">'
);

content = content.replace(
  '<button \n                        key={animal.id}\n                        onClick={() => handleDietDrop(animal.id, category)}',
  '<button \n                        key={`btn-${category}-${animal.id}`}\n                        onClick={() => handleDietDrop(animal.id, category)}'
);

// Habitats
content = content.replace(
  '<div key={animal.id} className="p-4 bg-slate-700 rounded-xl flex flex-col items-center gap-2 border border-slate-600">',
  '<div key={`top-hab-${animal.id}`} className="p-4 bg-slate-700 rounded-xl flex flex-col items-center gap-2 border border-slate-600">'
);

content = content.replace(
  '<div key={animal.id} className="p-2 bg-slate-800 rounded-lg flex items-center gap-2 text-sm font-bold">',
  '<div key={`placed-hab-${hab.id}-${animal.id}`} className="p-2 bg-slate-800 rounded-lg flex items-center gap-2 text-sm font-bold">'
);

content = content.replace(
  '<button \n                        key={animal.id}\n                        onClick={() => handleHabitatDrop(animal.id, hab.id)}',
  '<button \n                        key={`btn-hab-${hab.id}-${animal.id}`}\n                        onClick={() => handleHabitatDrop(animal.id, hab.id)}'
);

fs.writeFileSync('src/components/labs/AnimalLab.tsx', content);
