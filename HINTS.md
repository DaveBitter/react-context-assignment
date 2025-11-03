# Hints & Guidance

Use these hints if you get stuck! Try to solve each task on your own first, but don't hesitate to peek if you need help.

## 📝 Task 1: Create ThemeContext

<details>
<summary>💡 Hint 1: File structure</summary>

Create a new folder `context/` and a file `ThemeContext.tsx` inside it.

</details>

<details>
<summary>💡 Hint 2: What to import</summary>

You'll need these React imports:
```typescript
import { createContext, useContext, useState, ReactNode } from 'react';
```

</details>

<details>
<summary>💡 Hint 3: Define the context shape</summary>

Think about what you need:
- The current theme value (`'light'` or `'dark'`)
- A function to change the theme

Create a TypeScript type for this:
```typescript
type ThemeContextType = {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
};
```

</details>

<details>
<summary>💡 Hint 4: Creating the Context</summary>

Use `createContext` with your type:
```typescript
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
```

Why `undefined`? We want to throw an error if someone tries to use the context outside of a provider.

</details>

<details>
<summary>💡 Hint 5: Creating the Provider</summary>

Create a component that:
1. Uses `useState` to manage the theme
2. Creates a value object with theme and setTheme
3. Wraps children in `ThemeContext.Provider`

```typescript
export function ThemeProvider({ children }: { children: ReactNode }) {
  // Your state here
  // Your value object here
  // Return the provider wrapping children
}
```

</details>

<details>
<summary>💡 Hint 6: Creating the custom hook</summary>

Make it easy to consume:
```typescript
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
```

</details>

---

## 📝 Task 2: Create LanguageContext

<details>
<summary>💡 Hint: It's almost identical to ThemeContext!</summary>

Follow the same pattern as ThemeContext, but:
- Name it `LanguageContext`
- The type is `'en' | 'es' | 'fr'`
- Export `LanguageProvider` and `useLanguage`

The structure is exactly the same, just different names and types.

</details>

---

## 📝 Task 3: Wrap Your App with Providers

<details>
<summary>💡 Hint 1: Where to add providers</summary>

You need to wrap your app at a high level. The best place is `app/layout.tsx`.

</details>

<details>
<summary>💡 Hint 2: Client component</summary>

Context requires client-side rendering, so add this at the top of `layout.tsx`:
```typescript
'use client';
```

</details>

<details>
<summary>💡 Hint 3: Import your providers</summary>

```typescript
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
```

</details>

<details>
<summary>💡 Hint 4: Nesting providers</summary>

Wrap the children with both providers:
```typescript
<ThemeProvider>
  <LanguageProvider>
    {children}
  </LanguageProvider>
</ThemeProvider>
```

Order doesn't matter here since they're independent.

</details>

---

## 📝 Task 4: Replace Prop Drilling with useContext

<details>
<summary>💡 Hint 1: Start with the leaf components</summary>

Begin with components that actually USE the data:
- `Header.tsx` - uses language
- `Footer.tsx` - uses theme and language
- `SettingsPanel.tsx` - uses both theme and language

Work your way up from there.

</details>

<details>
<summary>💡 Hint 2: Example for Header.tsx</summary>

Before:
```typescript
type HeaderProps = {
  language: 'en' | 'es' | 'fr';
};

export default function Header({ language }: HeaderProps) {
  // ...
}
```

After:
```typescript
import { useLanguage } from '@/context/LanguageContext';

export default function Header() {
  const { language } = useLanguage();
  // ...
}
```

</details>

<details>
<summary>💡 Hint 3: For SettingsPanel.tsx</summary>

This component needs BOTH contexts:
```typescript
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';

export default function SettingsPanel() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  // Now you can remove all the props!
}
```

</details>

<details>
<summary>💡 Hint 4: Cleaning up intermediate components</summary>

For `Layout.tsx` and `Content.tsx`:
- Remove ALL theme and language props
- Remove the prop types entirely
- Just use `children` (if needed)

These components don't need to know about theme/language anymore!

</details>

<details>
<summary>💡 Hint 5: Updating page.tsx</summary>

The root page no longer needs to manage state:
```typescript
'use client';

import Layout from '@/components/Layout';

export default function Home() {
  return <Layout />;
}
```

All the state is now in the Context providers!

</details>

---

## 📝 Task 5: Clean Up

<details>
<summary>💡 Hint: What to remove</summary>

Look for:
- Unused type definitions (like `LayoutProps`, `ContentProps`)
- TODO comments you've addressed
- Unused imports
- Props that are no longer being passed

Run the linter to catch any issues:
```bash
npm run lint
```

</details>

---

## 🆘 Still Stuck?

If you've tried the hints and are still struggling:
1. Check the `SOLUTION.md` file for complete working code
2. Read `WHY-CONTEXT.md` to understand the concepts better
3. Compare your code with the original prop-drilling version to see what changed

Remember: The goal is to learn, not to finish quickly. Take your time to understand each step!

## 🎓 Common Mistakes to Avoid

1. **Forgetting 'use client'** - Context needs client components
2. **Not checking for undefined context** - Always validate in your custom hooks
3. **Creating context inside a component** - Context should be module-level
4. **Forgetting to wrap with providers** - Components using context must be descendants of the provider
5. **Passing individual values instead of an object** - `value={{ theme, setTheme }}` not `value={theme}`

