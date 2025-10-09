import { useEffect, useState } from "react";

export default function useTheme() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("theme", theme);
  }, [theme]);
  // Theme:- Light or Dark
  function toggleTheme() {
    setTheme((pre) => (pre === "light" ? "dark" : "light"));
  }

  return { theme, setTheme: toggleTheme };
}
