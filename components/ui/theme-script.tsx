// Inline theme script prevents a flash of the wrong theme on initial load.
export function ThemeScript() {
  const code = `
    (function() {
      const storageKey = "portfolio-theme";
      const root = document.documentElement;
      const stored = localStorage.getItem(storageKey);
      const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const theme = stored || (systemDark ? "dark" : "light");
      root.classList.remove("light", "dark");
      root.classList.add(theme);
      root.style.colorScheme = theme;
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
