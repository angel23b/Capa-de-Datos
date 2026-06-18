import { FiMoon, FiSun } from 'react-icons/fi';
import useTheme from '../hooks/useTheme';

export default function ThemeToggle() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[color:var(--app-border)] bg-[color:var(--app-surface)] text-[color:var(--app-text)] shadow-soft transition hover:-translate-y-0.5 hover:border-[color:var(--app-primary)]"
      aria-label={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
    >
      {isDarkMode ? <FiSun className="text-lg" /> : <FiMoon className="text-lg" />}
    </button>
  );
}