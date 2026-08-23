"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<
  ThemeContextType | undefined
>(undefined);

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setThemeState] =
    useState<Theme>("light");

  useEffect(() => {
    const savedTheme =
      localStorage.getItem("qrhub-theme");

    const initialTheme: Theme =
      savedTheme === "dark" ? "dark" : "light";

    setThemeState(initialTheme);

    document.documentElement.classList.toggle(
      "dark",
      initialTheme === "dark"
    );
  }, []);

  function setTheme(theme: Theme) {
    setThemeState(theme);

    localStorage.setItem(
      "qrhub-theme",
      theme
    );

    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    // Fallback gracefully instead of breaking the entire page
    return {
      theme: "light" as Theme,
      setTheme: () => {},
    };
  }

  return context;
}