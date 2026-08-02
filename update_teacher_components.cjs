const fs = require('fs');

function updateFile(filename, replacements) {
  if (!fs.existsSync(filename)) return;
  let code = fs.readFileSync(filename, 'utf8');
  for (const rep of replacements) {
    code = code.replace(rep.from, rep.to);
  }
  fs.writeFileSync(filename, code);
  console.log(`Updated ${filename}`);
}

// TeacherDashboard.tsx
updateFile('src/pages/TeacherDashboard.tsx', [
  {
    from: "import { getClassStats, mockStudents } from '../data/mockStudents';",
    to: "import { getClassStats } from '../data/mockStudents';\nimport { useTeacherStore } from '../store/useTeacherStore';"
  },
  {
    from: "const { language, reducedMotion } = useStore();",
    to: "const { language, reducedMotion } = useStore();\n  const { students } = useTeacherStore();"
  },
  {
    from: "const stats = useMemo(() => getClassStats(), []);",
    to: "const stats = useMemo(() => getClassStats(students), [students]);"
  },
  {
    from: "{[...mockStudents].sort",
    to: "{[...students].sort"
  }
]);

// Analytics.tsx
updateFile('src/pages/Analytics.tsx', [
  {
    from: "import { getClassStats } from '../data/mockStudents';",
    to: "import { getClassStats } from '../data/mockStudents';\nimport { useTeacherStore } from '../store/useTeacherStore';"
  },
  {
    from: "const { language, reducedMotion } = useStore();",
    to: "const { language, reducedMotion } = useStore();\n  const { students } = useTeacherStore();"
  },
  {
    from: "const stats = useMemo(() => getClassStats(), []);",
    to: "const stats = useMemo(() => getClassStats(students), [students]);"
  }
]);

// Students.tsx
updateFile('src/pages/Students.tsx', [
  {
    from: "import { mockStudents, generatePBDRecommendation } from '../data/mockStudents';",
    to: "import { generatePBDRecommendation } from '../data/mockStudents';\nimport { useTeacherStore } from '../store/useTeacherStore';"
  },
  {
    from: "const { language, reducedMotion } = useStore();",
    to: "const { language, reducedMotion } = useStore();\n  const { students } = useTeacherStore();"
  },
  {
    from: "const filteredStudents = mockStudents.filter",
    to: "const filteredStudents = students.filter"
  }
]);

// Reports.tsx
updateFile('src/pages/Reports.tsx', [
  {
    from: "import { mockStudents, generatePBDRecommendation } from '../data/mockStudents';",
    to: "import { generatePBDRecommendation } from '../data/mockStudents';\nimport { useTeacherStore } from '../store/useTeacherStore';"
  },
  {
    from: "const { language, reducedMotion } = useStore();",
    to: "const { language, reducedMotion } = useStore();\n  const { students } = useTeacherStore();"
  },
  {
    from: "const rows = mockStudents.map(s => {",
    to: "const rows = students.map(s => {"
  },
  {
    from: "{mockStudents.map(s => {",
    to: "{students.map(s => {"
  },
  {
    from: "{mockStudents.filter(",
    to: "{students.filter("
  },
  {
    from: "{mockStudents.filter(",
    to: "{students.filter("
  } // Doing it multiple times just in case for the last match
]);

