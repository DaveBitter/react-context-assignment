// TODO: This component receives theme and language props + setters through prop drilling
// TASK: Replace prop drilling with useContext hooks

type SettingsPanelProps = {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  language: "en" | "es" | "fr";
  setLanguage: (language: "en" | "es" | "fr") => void;
};

export default function SettingsPanel({
  theme,
  setTheme,
  language,
  setLanguage,
}: SettingsPanelProps) {
  const translations = {
    en: { settings: "Settings", theme: "Theme", language: "Language" },
    es: { settings: "Configuración", theme: "Tema", language: "Idioma" },
    fr: { settings: "Paramètres", theme: "Thème", language: "Langue" },
  };

  const t = translations[language];

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
      <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-gray-100">
        ⚙️ {t.settings}
      </h3>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-3 text-gray-700 dark:text-gray-300">
            {t.theme}
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setTheme("light")}
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                theme === "light"
                  ? "bg-linear-to-r from-blue-500 to-indigo-500 text-white shadow-md scale-105"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              ☀️ Light
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                theme === "dark"
                  ? "bg-linear-to-r from-blue-500 to-indigo-500 text-white shadow-md scale-105"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              🌙 Dark
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-3 text-gray-700 dark:text-gray-300">
            {t.language}
          </label>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => setLanguage("en")}
              className={`px-4 py-3 rounded-lg font-medium transition-all ${
                language === "en"
                  ? "bg-linear-to-r from-blue-500 to-indigo-500 text-white shadow-md scale-105"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              🇬🇧 English
            </button>
            <button
              onClick={() => setLanguage("es")}
              className={`px-4 py-3 rounded-lg font-medium transition-all ${
                language === "es"
                  ? "bg-linear-to-r from-blue-500 to-indigo-500 text-white shadow-md scale-105"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              🇪🇸 Español
            </button>
            <button
              onClick={() => setLanguage("fr")}
              className={`px-4 py-3 rounded-lg font-medium transition-all ${
                language === "fr"
                  ? "bg-linear-to-r from-blue-500 to-indigo-500 text-white shadow-md scale-105"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              🇫🇷 Français
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
