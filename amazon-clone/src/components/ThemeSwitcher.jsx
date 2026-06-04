import { useTheme } from "../context/ThemeContext";

function ThemeSwitcher() {
  const {
    toggleDarkMode,
    increaseFont,
    decreaseFont,
    setPrimaryColor
  } = useTheme();

  return (
    <div className="theme-panel">
      <button
        onClick={toggleDarkMode}
      >
        Dark / Light
      </button>

      <button
        onClick={increaseFont}
      >
        A+
      </button>

      <button
        onClick={decreaseFont}
      >
        A-
      </button>

      <input
        type="color"
        onChange={(e) =>
          setPrimaryColor(
            e.target.value
          )
        }
      />
    </div>
  );
}

export default ThemeSwitcher;