import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const ThemeContext = createContext();

const defaultTheme = {
  darkMode: false,
  fontSize: 16,
  primaryColor: "#232f3e"
};

export function ThemeProvider({
  children
}) {
  const [theme, setTheme] =
    useState(defaultTheme);

  useEffect(() => {
    const savedTheme =
      JSON.parse(
        localStorage.getItem("theme")
      ) || defaultTheme;

    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "theme",
      JSON.stringify(theme)
    );

    document.documentElement.style.setProperty(
      "--primary-color",
      theme.primaryColor
    );

    document.documentElement.style.setProperty(
      "--font-size",
      `${theme.fontSize}px`
    );

    if (theme.darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [theme]);

  const toggleDarkMode = () => {
    setTheme((prev) => ({
      ...prev,
      darkMode: !prev.darkMode
    }));
  };

  const increaseFont = () => {
    setTheme((prev) => ({
      ...prev,
      fontSize: Math.min(
        prev.fontSize + 1,
        24
      )
    }));
  };

  const decreaseFont = () => {
    setTheme((prev) => ({
      ...prev,
      fontSize: Math.max(
        prev.fontSize - 1,
        12
      )
    }));
  };

  const setPrimaryColor = (color) => {
    setTheme((prev) => ({
      ...prev,
      primaryColor: color
    }));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleDarkMode,
        increaseFont,
        decreaseFont,
        setPrimaryColor
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () =>
  useContext(ThemeContext);