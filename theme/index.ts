// ---------------------------------------------------------
// File: mobile/theme/index.ts
// Description: Theme provider with system mode detection
// ---------------------------------------------------------

import { createContext, useContext, useState, useEffect } from "react";
import { Appearance } from "react-native";
import { lightTheme } from "./light";
import { darkTheme } from "./dark";

const ThemeContext = createContext(lightTheme);

export function ThemeProvider({ children }) {
  const colorScheme = Appearance.getColorScheme();
  const [theme, setTheme] = useState(
    colorScheme === "dark" ? darkTheme : lightTheme
  );

  useEffect(() => {
    const listener = Appearance.addChangeListener(({ colorScheme }) => {
      setTheme(colorScheme === "dark" ? darkTheme : lightTheme);
    });

    return () => listener.remove();
  }, []);

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
