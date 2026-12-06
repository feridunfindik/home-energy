// energy.feridun.info — language toggle
// Clicking EN / 日本語 sets body[data-lang]; style.css shows the matching
// .lang-en / .lang-ja elements. The choice is remembered in localStorage.

(function () {
  var buttons = document.querySelectorAll("[data-set-lang]");

  function setLang(lang) {
    document.body.setAttribute("data-lang", lang);
    document.documentElement.lang = lang;
    buttons.forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-set-lang") === lang);
    });
    try { localStorage.setItem("energy-site-lang", lang); } catch (e) { /* private mode */ }
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      setLang(b.getAttribute("data-set-lang"));
    });
  });

  // Restore previous choice; default to Japanese for ja browsers, else English.
  var saved = null;
  try { saved = localStorage.getItem("energy-site-lang"); } catch (e) { /* ignore */ }
  setLang(saved || (navigator.language && navigator.language.startsWith("ja") ? "ja" : "en"));
})();
