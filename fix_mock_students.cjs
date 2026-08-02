const fs = require('fs');
let code = fs.readFileSync('src/data/mockStudents.ts', 'utf8');

code = code.replace(
  'export function getClassStats(students: any[] = mockStudents) {',
  'export function getClassStats(students: Student[] = mockStudents) {'
);

fs.writeFileSync('src/data/mockStudents.ts', code);
console.log("Fixed mockStudents.ts");
