const fs = require('fs');

let animalLab = fs.readFileSync('src/components/labs/AnimalLab.tsx', 'utf8');
animalLab = animalLab.replace(/key=\{animal.id\}/g, "key={category ? category + '-' + animal.id : hab ? hab.id + '-' + animal.id : animal.id}");
// Actually regex replacement could be messy. Let's do it cleaner.
