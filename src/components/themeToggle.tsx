import { useTheme } from "./theme-provider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
        onClick={toggleTheme}
        className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-800"
        >
            {theme === "light" ? " Light" : " Dark"}
    </button>
  );
}
