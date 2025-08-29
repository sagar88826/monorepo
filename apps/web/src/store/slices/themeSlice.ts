import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Theme = "light" | "dark" | "system";

interface ThemeState {
  theme: Theme;
  systemTheme: "light" | "dark";
  effectiveTheme: "light" | "dark";
}

const getSystemTheme = (): "light" | "dark" => {
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return "light";
};

const getStoredTheme = (): Theme => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("theme") as Theme;
    if (stored && ["light", "dark", "system"].includes(stored)) {
      return stored;
    }
  }
  return "system";
};

const calculateEffectiveTheme = (theme: Theme, systemTheme: "light" | "dark"): "light" | "dark" => {
  return theme === "system" ? systemTheme : theme;
};

const initialState: ThemeState = {
  theme: getStoredTheme(),
  systemTheme: getSystemTheme(),
  effectiveTheme: calculateEffectiveTheme(getStoredTheme(), getSystemTheme()),
};

export const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
      state.effectiveTheme = calculateEffectiveTheme(action.payload, state.systemTheme);

      // Persist to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", action.payload);
      }
    },
    setSystemTheme: (state, action: PayloadAction<"light" | "dark">) => {
      state.systemTheme = action.payload;
      state.effectiveTheme = calculateEffectiveTheme(state.theme, action.payload);
    },
    toggleTheme: (state) => {
      const newTheme = state.effectiveTheme === "light" ? "dark" : "light";
      state.theme = newTheme;
      state.effectiveTheme = newTheme;

      // Persist to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", newTheme);
      }
    },
  },
});

export const { setTheme, setSystemTheme, toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
