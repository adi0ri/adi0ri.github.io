(function () {
  "use strict";

  var root = document.documentElement;
  var key = "aditya-portfolio-theme";

  try {
    if (localStorage.getItem(key) === "dark") root.setAttribute("data-theme", "dark");
  } catch (error) {
    // The site can still switch themes when browser storage is unavailable.
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme-control");
    if (!button) return;

    function updateLabel() {
      var nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      var label = "Switch to " + nextTheme + " theme";
      button.setAttribute("aria-label", label);
      button.title = label;
    }

    updateLabel();
    button.hidden = false;
    button.addEventListener("click", function () {
      var theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", theme);
      updateLabel();
      try {
        localStorage.setItem(key, theme);
      } catch (error) {
        // The active page keeps its selected theme.
      }
    });
  });
}());
