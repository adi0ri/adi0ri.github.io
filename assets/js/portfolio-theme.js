(() => {
  const root = document.documentElement;
  const key = "aditya-portfolio-theme";

  try {
    if (localStorage.getItem(key) === "dark") root.dataset.theme = "dark";
  } catch {
    // The site can still switch themes when browser storage is unavailable.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-control");
    if (!button) return;

    const updateLabel = () => {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      button.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
      button.title = `Switch to ${nextTheme} theme`;
    };

    updateLabel();
    button.hidden = false;
    button.addEventListener("click", () => {
      const theme = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = theme;
      updateLabel();
      try {
        localStorage.setItem(key, theme);
      } catch {
        // The active page keeps its selected theme.
      }
    });
  });
})();
