const fs = require('fs');
let code = fs.readFileSync('src/data/mockStudents.ts', 'utf8');

code = code.replace(
  'export function getClassStats() {',
  'export function getClassStats(students: any[] = mockStudents) {'
);

code = code.replace(
  'const activeStudents = mockStudents.filter(s => {',
  'const activeStudents = students.filter(s => {'
);

code = code.replace(
  'const totalXP = mockStudents.reduce((sum, s) => sum + s.progress.xp, 0);',
  'const totalXP = students.reduce((sum, s) => sum + s.progress.xp, 0);'
);

code = code.replace(
  'const totalTime = mockStudents.reduce((sum, s) => sum + s.progress.timeSpentMinutes, 0);',
  'const totalTime = students.reduce((sum, s) => sum + s.progress.timeSpentMinutes, 0);'
);

code = code.replace(
  'mockStudents.forEach(s => {',
  'students.forEach(s => {'
);

code = code.replace(
  'totalStudents: mockStudents.length,',
  'totalStudents: students.length,'
);

fs.writeFileSync('src/data/mockStudents.ts', code);
console.log("Updated mockStudents.ts");
