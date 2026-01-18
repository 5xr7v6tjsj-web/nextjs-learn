"use client";

import { createContext, useContext } from "react";

type Theme = {
  color: {
    primary: string;
    secondary: string;
  };
};

const lightTheme: Theme = {
  color: {
    primary: "#0000ff",
    secondary: "#f0f0f0",
  },
};

const darkTheme: Theme = {
  color: {
    primary: "#000000",
    secondary: "#1a1a1a",
  },
};

const ThemeContext = createContext<Theme>(lightTheme);

export const ThemeProvider = ({
  children,
  isDarkMode,
}: {
  children: React.ReactNode;
  isDarkMode: boolean;
}) => {
  return (
    <ThemeContext.Provider value={isDarkMode ? darkTheme : lightTheme}>
      {children}
    </ThemeContext.Provider>
  );
};
export const useTheme = () => {
  return useContext(ThemeContext);
};
