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

// Share row (X / LINE / copy link) injected at the bottom of article pages.
// Plain links only — no third-party scripts, cookies or tracking.
(function () {
  var article = document.querySelector("article.post");
  if (!article) return;

  function titleFor(lang) {
    var h = article.querySelector(".lang-" + lang + " h1");
    return h ? h.textContent.trim() : document.title;
  }

  var row = document.createElement("div");
  row.className = "share-row";
  row.innerHTML =
    '<span class="share-label"><span class="lang-en">Share / discuss:</span>' +
    '<span class="lang-ja">シェア・コメント:</span></span>' +
    '<a class="share-btn share-x" target="_blank" rel="noopener">𝕏 X</a>' +
    '<a class="share-btn share-line" target="_blank" rel="noopener">LINE</a>' +
    '<button type="button" class="share-btn share-copy">' +
    '<span class="lang-en">Copy link</span><span class="lang-ja">リンクをコピー</span></button>';
  var back = article.querySelector(".back-link");
  article.insertBefore(row, back);

  var url = location.href.split("#")[0];
  function refresh() {
    var lang = document.body.getAttribute("data-lang") || "en";
    var text = titleFor(lang);
    row.querySelector(".share-x").href =
      "https://x.com/intent/post?text=" + encodeURIComponent(text) +
      "&url=" + encodeURIComponent(url) + "&hashtags=HomeEnergyTokyo";
    row.querySelector(".share-line").href =
      "https://social-plugins.line.me/lineit/share?url=" + encodeURIComponent(url);
  }
  refresh();
  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", refresh);
  });

  var copyBtn = row.querySelector(".share-copy");
  copyBtn.addEventListener("click", function () {
    var lang = document.body.getAttribute("data-lang") || "en";
    function done() {
      var original = copyBtn.innerHTML;
      copyBtn.textContent = lang === "ja" ? "コピーしました ✓" : "Copied ✓";
      setTimeout(function () { copyBtn.innerHTML = original; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, done);
    } else {
      var ta = document.createElement("textarea");
      ta.value = url; document.body.appendChild(ta);
      ta.select(); try { document.execCommand("copy"); } catch (e) { /* ignore */ }
      document.body.removeChild(ta); done();
    }
  });
})();
