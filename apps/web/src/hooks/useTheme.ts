import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import { setTheme, setSystemTheme, toggleTheme, Theme } from "../store/slices/themeSlice";

export const useTheme = () => {
  const dispatch = useDispatch();
  const { theme, systemTheme, effectiveTheme } = useSelector((state: RootState) => state.theme);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (e: MediaQueryListEvent) => {
      dispatch(setSystemTheme(e.matches ? "dark" : "light"));
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [dispatch]);

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;

    // Remove existing theme classes
    root.classList.remove("light", "dark");

    // Add current theme class
    root.classList.add(effectiveTheme);

    // Set data attribute for CSS
    root.setAttribute("data-theme", effectiveTheme);

    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", effectiveTheme === "dark" ? "#1a1a1a" : "#ffffff");
    }
  }, [effectiveTheme]);

  const changeTheme = (newTheme: Theme) => {
    dispatch(setTheme(newTheme));
  };

  const toggle = () => {
    dispatch(toggleTheme());
  };

  return {
    theme,
    systemTheme,
    effectiveTheme,
    setTheme: changeTheme,
    toggleTheme: toggle,
    isDark: effectiveTheme === "dark",
    isLight: effectiveTheme === "light",
  };
};
