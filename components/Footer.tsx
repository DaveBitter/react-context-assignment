// TODO: This component receives theme and language props through prop drilling
// TASK: Replace prop drilling with useContext hooks

type FooterProps = {
  theme: 'light' | 'dark';
  language: 'en' | 'es' | 'fr';
};

export default function Footer({ theme, language }: FooterProps) {
  const translations = {
    en: { footer: 'React Context Learning Demo' },
    es: { footer: 'Demo de aprendizaje de React Context' },
    fr: { footer: 'Démo d\'apprentissage React Context' },
  };

  const t = translations[language];

  return (
    <footer className={`p-6 text-center border-t backdrop-blur-sm ${
      theme === 'light'
        ? 'border-gray-300 bg-white/80'
        : 'border-gray-700 bg-gray-800/50'
    }`}>
      <p className="text-sm text-black dark:text-gray-400">
        {t.footer}
      </p>
    </footer>
  );
}

