// energy.feridun.info — language toggle
// Clicking EN / 日本語 sets body[data-lang]; style.css shows the matching
// .lang-en / .lang-ja elements. The choice is remembered in localStorage.

(function () {
  var buttons = document.querySelectorAll("[data-set-lang]");

  function setLang(lang) {
    document.body.setAttribute("data-lang", lang);
    document.documentElement.lang = lang;
    // Pages may give a Japanese tab title via <html data-title-ja="...">.
    var jaTitle = document.documentElement.getAttribute("data-title-ja");
    if (jaTitle) {
      if (!setLang.enTitle) setLang.enTitle = document.title;
      document.title = lang === "ja" ? jaTitle : setLang.enTitle;
    }
    buttons.forEach(function (b) {
      var on = b.getAttribute("data-set-lang") === lang;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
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

// Share row (X / LINE / copy link). Plain links only — no third-party
// scripts, cookies or tracking. It appears in three places:
//   - article pages: bottom of the article, above the back link;
//   - the guide page: inside its <div data-share-row> placeholder;
//   - the homepage: a "Share this site" row at the end of <main>.
(function () {
  var article = document.querySelector("article.post");
  var placeholder = document.querySelector("[data-share-row]");
  var hero = document.querySelector(".hero");
  var main = document.querySelector("main");
  var isHome = !article && !placeholder && hero && main;
  if (!article && !placeholder && !isHome) return;

  function titleFor(lang) {
    // The visible language's <h1>: article title, guide title or hero title.
    var scope = article || hero || document;
    var h = scope.querySelector(".lang-" + lang + " h1") ||
            document.querySelector(".lang-" + lang + " h1");
    return h ? h.textContent.trim() : document.title;
  }

  var row = document.createElement("div");
  row.className = "share-row" + (isHome ? " share-row-home" : "");
  row.innerHTML =
    '<span class="share-label"><span class="lang-en">' +
    (isHome ? "Share this site:" : "Share / discuss:") + '</span>' +
    '<span class="lang-ja">' +
    (isHome ? "このサイトをシェア:" : "シェア・コメント:") + '</span></span>' +
    '<a class="share-btn share-x" target="_blank" rel="noopener" aria-label="Share on X">𝕏</a>' +
    '<a class="share-btn share-line" target="_blank" rel="noopener">LINE</a>' +
    '<button type="button" class="share-btn share-copy">' +
    '<span class="lang-en">Copy link</span><span class="lang-ja">リンクをコピー</span></button>';
  if (article) {
    article.insertBefore(row, article.querySelector(".back-link"));
  } else if (placeholder) {
    placeholder.appendChild(row);
  } else {
    main.appendChild(row);
  }

  // Canonical URL: drop any #anchor and a trailing index.html.
  var url = location.href.split("#")[0].replace(/index\.html$/, "");
  function refresh() {
    var lang = document.body.getAttribute("data-lang") || "en";
    var text = titleFor(lang);
    var xBtn = row.querySelector(".share-x");
    xBtn.href =
      "https://x.com/intent/post?text=" + encodeURIComponent(text) +
      "&url=" + encodeURIComponent(url) + "&hashtags=HomeEnergyTokyo";
    xBtn.setAttribute("aria-label", lang === "ja" ? "Xでシェア" : "Share on X");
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

/* Cloudflare Web Analytics — privacy-friendly visitor counts.
   No cookies, no individual tracking; just page views and referrers.
   Added 2026-12-11. The token is a public site identifier. */
(function () {
  var s = document.createElement("script");
  s.type = "module";
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", '{"token": "94ae435b99a3494d9098b91609c40f2a"}');
  document.body.appendChild(s);
})();
