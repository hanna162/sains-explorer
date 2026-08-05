const fs = require('fs');
let content = fs.readFileSync('src/components/AITutorChat.tsx', 'utf8');

const eventListener = `
  useEffect(() => {
    const handleOpenTutor = () => {
      setIsOpen(true);
      if (messages.length === 0) {
        setMessages([{
          role: 'tutor',
          content: language === 'bm' 
            ? "Hai! Saya AI Science Tutor anda. Ada soalan tentang sains? Tanya saja saya!"
            : "Hi! I am your AI Science Tutor. Have any questions about science? Just ask me!"
        }]);
      }
    };
    
    document.addEventListener('open-ai-tutor', handleOpenTutor);
    return () => document.removeEventListener('open-ai-tutor', handleOpenTutor);
  }, [language, messages.length]);
`;

content = content.replace(
  "useEffect(() => {",
  eventListener + "\n  useEffect(() => {"
);

fs.writeFileSync('src/components/AITutorChat.tsx', content);
