import { useTheme } from "../hooks/useTheme";
import { Button } from "@repo/ui";
import { Moon, Sun, Monitor } from "lucide-react";

export function ThemeSwitcher() {
  const { theme, effectiveTheme, setTheme } = useTheme();

  const themes = [
    { value: "light" as const, label: "Light", icon: Sun },
    { value: "dark" as const, label: "Dark", icon: Moon },
    { value: "system" as const, label: "System", icon: Monitor },
  ];

  const currentTheme = themes.find((t) => t.value === theme);
  const CurrentIcon = currentTheme?.icon || Monitor;

  const cycleTheme = () => {
    const currentIndex = themes.findIndex((t) => t.value === theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex].value);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={cycleTheme}
      className="min-w-[100px] gap-2"
      title={`Current: ${currentTheme?.label} (${effectiveTheme})`}
    >
      <CurrentIcon className="h-4 w-4" />
      {currentTheme?.label}
    </Button>
  );
}
