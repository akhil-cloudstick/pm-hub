import { useTheme } from '../theme/ThemeProvider';
import './ThemeToggle.css';

export function ThemeToggle() {
  const { mode, setMode } = useTheme();
  return (
    <div className="th-mode-toggle">
      <button type="button" className={mode === 'light' ? 'active' : ''} onClick={() => setMode('light')}>
        ☀ Light
      </button>
      <button type="button" className={mode === 'dark' ? 'active' : ''} onClick={() => setMode('dark')}>
        ● Dark
      </button>
    </div>
  );
}
