// TODO: This component doesn't use theme/language but must pass them down (prop drilling!)
// TASK: After implementing Context, remove these unnecessary props

import SettingsPanel from './SettingsPanel';

type ContentProps = {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  language: 'en' | 'es' | 'fr';
  setLanguage: (language: 'en' | 'es' | 'fr') => void;
};

export default function Content({ theme, setTheme, language, setLanguage }: ContentProps) {
  const translations = {
    en: {
      problem: 'The Problem',
      problemDesc: 'Notice how this Content component receives theme and language props even though it doesn\'t use them. It only needs to pass them down to SettingsPanel. This is prop drilling!',
      instructions: 'Your Task',
      step1: '1. Create a ThemeContext to manage theme state',
      step2: '2. Create a LanguageContext to manage language state',
      step3: '3. Wrap your app with the context providers',
      step4: '4. Replace all prop drilling with useContext hooks',
      step5: '5. Remove unnecessary props from intermediate components',
    },
    es: {
      problem: 'El Problema',
      problemDesc: '¡Observa cómo este componente Content recibe props de tema e idioma aunque no los usa! Solo necesita pasarlos a SettingsPanel. ¡Esto es prop drilling!',
      instructions: 'Tu Tarea',
      step1: '1. Crear un ThemeContext para manejar el estado del tema',
      step2: '2. Crear un LanguageContext para manejar el estado del idioma',
      step3: '3. Envolver tu app con los context providers',
      step4: '4. Reemplazar todo el prop drilling con hooks useContext',
      step5: '5. Eliminar props innecesarios de componentes intermedios',
    },
    fr: {
      problem: 'Le Problème',
      problemDesc: 'Remarquez comment ce composant Content reçoit les props theme et language même s\'il ne les utilise pas. Il doit seulement les transmettre à SettingsPanel. C\'est du prop drilling!',
      instructions: 'Votre Tâche',
      step1: '1. Créer un ThemeContext pour gérer l\'état du thème',
      step2: '2. Créer un LanguageContext pour gérer l\'état de la langue',
      step3: '3. Envelopper votre app avec les context providers',
      step4: '4. Remplacer tout le prop drilling par des hooks useContext',
      step5: '5. Supprimer les props inutiles des composants intermédiaires',
    },
  };

  const t = translations[language];

  return (
    <main className="flex-1 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <section className="p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border-2 border-yellow-600 dark:border-yellow-800 shadow-sm">
          <h2 className="text-xl font-bold mb-3 text-black dark:text-yellow-100">⚠️ {t.problem}</h2>
          <p className="text-black dark:text-yellow-200 leading-relaxed">{t.problemDesc}</p>
        </section>

        <section className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border-2 border-blue-600 dark:border-blue-800 shadow-sm">
          <h2 className="text-xl font-bold mb-4 text-black dark:text-blue-100">🎯 {t.instructions}</h2>
          <ul className="space-y-2 text-black dark:text-blue-200">
            <li className="leading-relaxed">{t.step1}</li>
            <li className="leading-relaxed">{t.step2}</li>
            <li className="leading-relaxed">{t.step3}</li>
            <li className="leading-relaxed">{t.step4}</li>
            <li className="leading-relaxed">{t.step5}</li>
          </ul>
        </section>

        <SettingsPanel
          theme={theme}
          setTheme={setTheme}
          language={language}
          setLanguage={setLanguage}
        />
      </div>
    </main>
  );
}

