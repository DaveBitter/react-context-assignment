# Complete Solution

⚠️ **Try to solve the assignment yourself before looking at this!**

This file contains the complete working solution. Use it to:

- Check your work after you're done
- Get unstuck if you're completely lost
- Understand the final architecture

---

## File 1: `context/ThemeContext.tsx`

```typescript
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type ThemeContextType = {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
```

### 🔍 What's happening here?

1. **Type Definition**: Defines what data the context provides
2. **Context Creation**: Creates the context with initial value of `undefined`
3. **Provider Component**: Manages the state and provides it to children
4. **Custom Hook**: Makes it easy and safe to consume the context

---

## File 2: `context/LanguageContext.tsx`

```typescript
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type LanguageContextType = {
  language: "en" | "es" | "fr";
  setLanguage: (language: "en" | "es" | "fr") => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<"en" | "es" | "fr">("en");

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
```

### 🔍 What's happening here?

Same pattern as ThemeContext, just for language state. Notice how we keep contexts separate - this is a best practice for maintainability.

---

## File 3: `app/layout.tsx`

```typescript
"use client";

import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### 🔍 What's happening here?

1. **'use client'**: Context requires client-side rendering
2. **Nested Providers**: Both providers wrap the app
3. **Clean Structure**: The layout doesn't manage any state, just provides the contexts

**Note**: You might need to remove the `metadata` export since client components can't export metadata. For a real app, you'd handle this differently, but for this learning exercise it's fine.

---

## File 4: `app/page.tsx`

```typescript
"use client";

import Layout from "@/components/Layout";

export default function Home() {
  return <Layout />;
}
```

### 🔍 What's happening here?

Super clean! No state management, no props. The state is managed by the Context providers.

---

## File 5: `components/Layout.tsx`

```typescript
"use client";

import { useEffect } from "react";
import Header from "./Header";
import Content from "./Content";
import Footer from "./Footer";
import { useTheme } from "@/context/ThemeContext";

export default function Layout() {
  const { theme } = useTheme();

  // Apply dark class to html element to control Tailwind dark mode
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div
      className={`min-h-screen flex flex-col ${
        theme === "light"
          ? "bg-gradient-to-br from-gray-100 to-gray-200 text-gray-900"
          : "bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100"
      }`}
    >
      <Header />
      <Content />
      <Footer />
    </div>
  );
}
```

### 🔍 What's happening here?

- No more props! Layout gets theme directly from context
- `useEffect` applies the `dark` class to the html element based on theme state
- This allows Tailwind's `dark:` classes to work based on your app state instead of system preferences
- Components are passed without any props
- Much cleaner and more maintainable

---

## File 6: `components/Header.tsx`

```typescript
import { useLanguage } from "@/context/LanguageContext";

export default function Header() {
  const { language } = useLanguage();

  const translations = {
    en: {
      title: "React Context Learning Demo",
      subtitle: "Learn how to eliminate prop drilling with Context API",
    },
    es: {
      title: "Demo de React Context",
      subtitle: "Aprende a eliminar el prop drilling con la API de Context",
    },
    fr: {
      title: "Démo React Context",
      subtitle: "Apprenez à éliminer le prop drilling avec l'API Context",
    },
  };

  const t = translations[language];

  return (
    <header className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-300 dark:border-gray-700">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-black dark:text-white">
          {t.title}
        </h1>
        <p className="text-black dark:text-gray-300">{t.subtitle}</p>
      </div>
    </header>
  );
}
```

### 🔍 What's happening here?

- Uses `useLanguage()` hook instead of receiving props
- No need to pass language down from parent
- Component is self-sufficient

---

## File 7: `components/Content.tsx`

```typescript
import SettingsPanel from "./SettingsPanel";
import { useLanguage } from "@/context/LanguageContext";

export default function Content() {
  const { language } = useLanguage();

  const translations = {
    en: {
      congrats: "Congratulations! 🎉",
      congratsDesc:
        "You've successfully refactored the app to use React Context! Notice how this Content component no longer receives unnecessary props.",
      completed: "What You Accomplished",
      step1: "✅ Created ThemeContext and LanguageContext",
      step2: "✅ Set up Context Providers",
      step3: "✅ Replaced prop drilling with useContext hooks",
      step4: "✅ Cleaned up component props",
      step5: "✅ Maintained all functionality while improving code quality",
    },
    es: {
      congrats: "¡Felicitaciones! 🎉",
      congratsDesc:
        "¡Has refactorizado exitosamente la app para usar React Context! Nota cómo este componente Content ya no recibe props innecesarios.",
      completed: "Lo Que Lograste",
      step1: "✅ Creaste ThemeContext y LanguageContext",
      step2: "✅ Configuraste Context Providers",
      step3: "✅ Reemplazaste prop drilling con hooks useContext",
      step4: "✅ Limpiaste los props de componentes",
      step5:
        "✅ Mantuviste toda la funcionalidad mejorando la calidad del código",
    },
    fr: {
      congrats: "Félicitations! 🎉",
      congratsDesc:
        "Vous avez réussi à refactoriser l'app pour utiliser React Context! Remarquez comment ce composant Content ne reçoit plus de props inutiles.",
      completed: "Ce Que Vous Avez Accompli",
      step1: "✅ Créé ThemeContext et LanguageContext",
      step2: "✅ Configuré les Context Providers",
      step3: "✅ Remplacé le prop drilling par des hooks useContext",
      step4: "✅ Nettoyé les props des composants",
      step5:
        "✅ Maintenu toutes les fonctionnalités en améliorant la qualité du code",
    },
  };

  const t = translations[language];

  return (
    <main className="flex-1 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <section className="p-6 bg-green-50 dark:bg-green-900/20 rounded-xl border-2 border-green-600 dark:border-green-800 shadow-sm">
          <h2 className="text-xl font-bold mb-3 text-black dark:text-green-100">
            🎉 {t.congrats}
          </h2>
          <p className="text-black dark:text-green-200 leading-relaxed">
            {t.congratsDesc}
          </p>
        </section>

        <section className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border-2 border-blue-600 dark:border-blue-800 shadow-sm">
          <h2 className="text-xl font-bold mb-4 text-black dark:text-blue-100">
            ✨ {t.completed}
          </h2>
          <ul className="space-y-2 text-black dark:text-blue-200">
            <li className="leading-relaxed">{t.step1}</li>
            <li className="leading-relaxed">{t.step2}</li>
            <li className="leading-relaxed">{t.step3}</li>
            <li className="leading-relaxed">{t.step4}</li>
            <li className="leading-relaxed">{t.step5}</li>
          </ul>
        </section>

        <SettingsPanel />
      </div>
    </main>
  );
}
```

### 🔍 What's happening here?

- Only gets language from context (because it needs it)
- Doesn't receive theme or any setters
- Passes nothing to SettingsPanel - it gets its own data from context!

---

## File 8: `components/Footer.tsx`

```typescript
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { theme } = useTheme();
  const { language } = useLanguage();

  const translations = {
    en: { footer: "React Context Learning Demo" },
    es: { footer: "Demo de aprendizaje de React Context" },
    fr: { footer: "Démo d'apprentissage React Context" },
  };

  const t = translations[language];

  return (
    <footer
      className={`p-6 text-center border-t backdrop-blur-sm ${
        theme === "light"
          ? "border-gray-300 bg-white/80"
          : "border-gray-700 bg-gray-800/50"
      }`}
    >
      <p className="text-sm text-black dark:text-gray-400">{t.footer}</p>
    </footer>
  );
}
```

### 🔍 What's happening here?

- Uses both contexts
- No props needed
- Gets exactly what it needs, when it needs it

---

## File 9: `components/SettingsPanel.tsx`

```typescript
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function SettingsPanel() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();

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
```

### 🔍 What's happening here?

- Uses both contexts with their setter functions
- No props at all!
- Can update global state directly
- Much cleaner component interface

---

## 📊 Before vs After Comparison

### Before (Prop Drilling)

```
page.tsx (manages state, passes 4 props)
  ↓
Layout.tsx (receives 4 props, passes 4 props)
  ↓
Content.tsx (receives 4 props, passes 4 props)
  ↓
SettingsPanel.tsx (receives 4 props, uses all)
```

**Total props passed**: 12 times across 4 components

### After (Context)

```
Providers (manage state)
  ↓
All components independently access what they need

page.tsx → 0 props
Layout.tsx → 0 props
Content.tsx → 0 props
SettingsPanel.tsx → 0 props
```

**Total props passed**: 0 times!

---

## 🎓 Key Learnings

1. **Separation of Concerns**: State management is separated from UI components
2. **Cleaner APIs**: Components only expose what they truly need
3. **Better Scalability**: Adding new features doesn't require updating every component
4. **Maintainability**: Changes to state structure only affect providers and consumers
5. **Flexibility**: Components can be moved around without worrying about prop threading

---

## 🚀 Next Steps

Now that you understand Context, try:

1. Adding a third piece of global state (e.g., username)
2. Persisting theme/language to localStorage
3. Combining contexts into one AppContext
4. Creating a more complex nested component structure

Congratulations on completing the assignment! 🎉
