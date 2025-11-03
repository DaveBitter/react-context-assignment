// TODO: This component receives language prop through prop drilling
// TASK: Replace prop drilling with useContext hook

type HeaderProps = {
  language: 'en' | 'es' | 'fr';
};

export default function Header({ language }: HeaderProps) {
  const translations = {
    en: { title: 'React Context Learning Demo', subtitle: 'Learn how to eliminate prop drilling with Context API' },
    es: { title: 'Demo de React Context', subtitle: 'Aprende a eliminar el prop drilling con la API de Context' },
    fr: { title: 'Démo React Context', subtitle: 'Apprenez à éliminer le prop drilling avec l\'API Context' },
  };

  const t = translations[language];

  return (
    <header className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-300 dark:border-gray-700">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-black dark:text-white">{t.title}</h1>
        <p className="text-black dark:text-gray-300">{t.subtitle}</p>
      </div>
    </header>
  );
}

