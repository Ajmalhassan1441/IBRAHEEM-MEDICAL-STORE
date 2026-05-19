'use client';

import { useTheme } from '../context/ThemeContext';

interface ModeToggleProps {
  showLabel?: boolean;
}

export default function ModeToggle({ showLabel = false }: ModeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition flex items-center gap-2"
      aria-label="Toggle theme"
    >
      {theme === 'day' ? (
        <>
          <span className="text-xl">🌙</span>
          {showLabel && <span className="text-sm">Dark Mode</span>}
        </>
      ) : (
        <>
          <span className="text-xl">☀️</span>
          {showLabel && <span className="text-sm">Light Mode</span>}
        </>
      )}
    </button>
  );
}