import { useTheme } from "../hooks/useTheme";
import { Moon, Sun } from "./Icons";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
    >
      <span className="theme-toggle__icon" data-dark={dark}>
        {dark ? <Moon /> : <Sun />}
      </span>
    </button>
  );
}
