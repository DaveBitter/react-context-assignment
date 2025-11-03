// TODO: This component doesn't use setTheme/setLanguage but must pass them down (prop drilling!)
// TASK: After implementing Context, remove these unnecessary props

'use client';

import { useEffect } from 'react';
import Header from './Header';
import Content from './Content';
import Footer from './Footer';

type LayoutProps = {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  language: 'en' | 'es' | 'fr';
  setLanguage: (language: 'en' | 'es' | 'fr') => void;
};

export default function Layout({ theme, setTheme, language, setLanguage }: LayoutProps) {
  // Apply dark class to html element to control Tailwind dark mode
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className={`min-h-screen flex flex-col ${
      theme === 'light' 
        ? 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-900' 
        : 'bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100'
    }`}>
      <Header language={language} />
      <Content 
        theme={theme} 
        setTheme={setTheme} 
        language={language} 
        setLanguage={setLanguage} 
      />
      <Footer theme={theme} language={language} />
    </div>
  );
}

