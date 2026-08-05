const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

// Add lazy import
content = content.replace(
  "const LearningPath = lazy(() => import('./pages/LearningPath'));",
  "const LearningPath = lazy(() => import('./pages/LearningPath'));\nconst TopicNotes = lazy(() => import('./pages/TopicNotes'));"
);

// Add route
content = content.replace(
  '<Route path="/learn" element={wrapRoute(LearningPath)} />',
  '<Route path="/learn" element={wrapRoute(LearningPath)} />\n        <Route path="/notes/:year/:topic" element={wrapRoute(TopicNotes)} />'
);

fs.writeFileSync('src/App.tsx', content);

let lp = fs.readFileSync('src/pages/LearningPath.tsx', 'utf8');
lp = lp.replace(/\/quiz\/\$\{selectedYear\}\/\$\{encodeURIComponent\(topic\)\}/g, '/notes/${selectedYear}/${encodeURIComponent(topic)}');
fs.writeFileSync('src/pages/LearningPath.tsx', lp);
