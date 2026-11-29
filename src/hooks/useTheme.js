import { useState, useEffect } from "react";

export function useTheme() {
  // الدالة اللي جوه useState بتتنفذ مرة واحدة بس أول ما الـ hook يشتغل:
  // لو فيه اختيار محفوظ نستخدمه، لو مفيش نشوف إعداد جهاز المستخدم
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  // كل ما الثيم يتغير: نحطه على <html> ونحفظه
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  return { theme, toggleTheme };
}