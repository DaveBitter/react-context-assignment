// TODO: This component manages all state and passes it down through props (prop drilling!)
// TASK: Move this state into Context providers instead

'use client';

import { useState } from 'react';
import Layout from '@/components/Layout';

export default function Home() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [language, setLanguage] = useState<'en' | 'es' | 'fr'>('en');

  return (
    <Layout
      theme={theme}
      setTheme={setTheme}
      language={language}
      setLanguage={setLanguage}
    />
  );
}
