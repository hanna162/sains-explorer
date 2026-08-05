const fs = require('fs');

let content = fs.readFileSync('src/pages/VirtualLab.tsx', 'utf8');

// Add imports
if (!content.includes('PlantLab')) {
  content = content.replace(
    "import GenericLab from '../components/labs/GenericLab';",
    "import GenericLab from '../components/labs/GenericLab';\nimport PlantLab from '../components/labs/PlantLab';\nimport AnimalLab from '../components/labs/AnimalLab';\nimport HumanBodyLab from '../components/labs/HumanBodyLab';"
  );
}

// Update the switch statement
// Current code might look like:
/*
        {activeLab === 'lab-1' ? (
          <CircuitLab labData={currentLab} />
        ) : activeLab === 'lab-2' ? (
          <MagnetLab labData={currentLab} />
        ) : (
          <GenericLab labData={currentLab} />
        )}
*/
content = content.replace(
  /} \): \(/g, 
  "} ) : activeLab === 'lab-3' ? (\n          <PlantLab labData={currentLab} />\n        ) : activeLab === 'lab-4' ? (\n          <AnimalLab labData={currentLab} />\n        ) : activeLab === 'lab-11' ? (\n          <HumanBodyLab labData={currentLab} />\n        ) : ("
);

// We need to be careful with the replacement. Let's just do a string replacement on the exact block.
const oldBlock = `        {activeLab === 'lab-1' ? (
          <CircuitLab labData={currentLab} />
        ) : activeLab === 'lab-2' ? (
          <MagnetLab labData={currentLab} />
        ) : (
          <GenericLab labData={currentLab} />
        )}`;

const newBlock = `        {activeLab === 'lab-1' ? (
          <CircuitLab labData={currentLab} />
        ) : activeLab === 'lab-2' ? (
          <MagnetLab labData={currentLab} />
        ) : activeLab === 'lab-3' ? (
          <PlantLab labData={currentLab} />
        ) : activeLab === 'lab-4' ? (
          <AnimalLab labData={currentLab} />
        ) : activeLab === 'lab-11' ? (
          <HumanBodyLab labData={currentLab} />
        ) : (
          <GenericLab labData={currentLab} />
        )}`;

if (content.includes(oldBlock)) {
    content = content.replace(oldBlock, newBlock);
}

fs.writeFileSync('src/pages/VirtualLab.tsx', content);
