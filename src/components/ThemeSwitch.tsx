import { useTheme, type ThemeChoice } from '../state/themeContext';

const CHOICES: ThemeChoice[] = ['light', 'dark', 'system'];

export function ThemeSwitch() {
  const { choice, setChoice } = useTheme();
  return (
    <div role="group" aria-label="Theme" className="mt-3 flex gap-1">
      {CHOICES.map((c) => (
        <button key={c} type="button"
          aria-pressed={choice === c}
          onClick={() => setChoice(c)}
          className="rounded px-2 py-1 text-sm capitalize
            hover:bg-brand-700 aria-pressed:bg-white
            aria-pressed:text-brand-800">
          {c}
        </button>
      ))}
    </div>
  );
}
