const fs = require('fs');
let code = fs.readFileSync('src/components/Navbar.tsx', 'utf8');

// Import useNavigate, useLocation from react-router-dom
code = code.replace(
  "import { Link } from 'react-router-dom';",
  "import { Link, useNavigate, useLocation } from 'react-router-dom';"
);

// Import ArrowLeft from lucide-react
code = code.replace(
  "import { Settings, User, Volume2, VolumeX, Sun, Moon, Type, Globe, Coins, Star, Flame, EyeOff, Eye } from 'lucide-react';",
  "import { Settings, User, Volume2, VolumeX, Sun, Moon, Type, Globe, Coins, Star, Flame, EyeOff, Eye, ArrowLeft, Home } from 'lucide-react';"
);

// Hook injection
code = code.replace(
  "const { role, progress, language, toggleLanguage, theme, setTheme, textSize, setTextSize, soundEnabled, toggleSound, reducedMotion, toggleReducedMotion } = useStore();",
  "const { role, progress, language, toggleLanguage, theme, setTheme, textSize, setTextSize, soundEnabled, toggleSound, reducedMotion, toggleReducedMotion } = useStore();\n  const navigate = useNavigate();\n  const location = useLocation();\n\n  const isHome = ['/dashboard', '/teacher-dashboard', '/parent-dashboard'].includes(location.pathname);\n  \n  const handleBack = () => {\n    if (window.history.length > 2) {\n      navigate(-1);\n    } else {\n      navigate(role === 'guru' ? '/teacher-dashboard' : role === 'ibubapa' ? '/parent-dashboard' : '/dashboard');\n    }\n  };\n"
);

// Add Back Button before the Title
const backButtonHtml = `
        {!isHome && (
          <button 
            onClick={handleBack}
            className="p-2 mr-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-full transition-colors text-slate-600 dark:text-slate-300 active:scale-95"
            title="Kembali"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
`;

code = code.replace(
  /<h2 className="font-black text-lg hidden sm:block text-slate-800 dark:text-white">/,
  backButtonHtml + '\n        <h2 className="font-black text-lg hidden sm:block text-slate-800 dark:text-white">'
);

fs.writeFileSync('src/components/Navbar.tsx', code);
console.log("Updated Navbar.tsx with Back button");
