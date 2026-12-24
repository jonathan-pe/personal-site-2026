"use client";

function switchTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch {
    // Storage can be blocked. The switch still works for this visit.
  }
}

export function ThemeSwitch() {
  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-label="Switch between light and dark"
      title="Switch between light and dark"
      className="flex h-11 items-center rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span className="flex h-9 w-17 rounded-[10px] bg-screen p-1">
        <span className="h-7 w-7.5 rounded-[7px] bg-primary transition-transform duration-350 ease-[cubic-bezier(.3,1.6,.5,1)] motion-reduce:transition-none dark:translate-x-7.5" />
      </span>
    </button>
  );
}
