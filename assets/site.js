/* help.eworldq8.com, the language of every page
   Runs on every page. Two mechanisms: short strings are swapped through
   data-t from UI, and long generated content, the guides, ships both
   languages in the markup as data-lang blocks and this shows the right one.
   Either way the page reads in English with no script at all. */

(function () {
  "use strict";

  let lang = "en";
  try { const v = localStorage.getItem("help-lang"); if (v === "ar" || v === "en") lang = v; }
  catch (e) { /* storage blocked */ }
  /* a link can carry the language, so an Arabic reader can be sent
     straight to the Arabic page: help.eworldq8.com/?lang=ar */
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "ar" || q === "en") { lang = q; try { localStorage.setItem("help-lang", q); } catch (e) { /* blocked */ } }
  } catch (e) { /* no URL API */ }

  const t = (v) => (v && typeof v === "object" ? (v[lang] || v.en) : v);

  function apply() {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = root.getAttribute("data-title-" + lang) || document.title;
    document.body.classList.toggle("is-ar", lang === "ar");

    /* UI is a top level const, which is not a window property; checking
       window.UI was always undefined and silently swapped nothing */
    const strings = (typeof UI === "object" && UI) ? UI : {};
    document.querySelectorAll("[data-t]").forEach((n) => {
      const v = strings[n.dataset.t];
      if (v) n.textContent = t(v);
    });
    document.querySelectorAll("[data-lang]").forEach((n) => {
      n.hidden = n.dataset.lang !== lang;
    });

    const btn = document.getElementById("lang");
    if (btn) {
      btn.textContent = lang === "ar" ? "English" : "العربية";
      btn.lang = lang === "ar" ? "en" : "ar";
      btn.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    }
    document.dispatchEvent(new CustomEvent("lang:applied", { detail: { lang } }));
  }

  window.HelpLang = {
    get: () => lang,
    t: t,
    set: (next) => {
      lang = next;
      try { localStorage.setItem("help-lang", next); } catch (e) { /* blocked */ }
      apply();
    },
  };

  const btn = document.getElementById("lang");
  if (btn) btn.addEventListener("click", () => window.HelpLang.set(lang === "ar" ? "en" : "ar"));
  apply();

  /* the header takes the colour of the chapter beneath it, switching as each
     chapter's edge passes under it; only the header moves, never the page */
  const top = document.getElementById("top");
  if (top) {
    let ticking = false;
    const place = () => {
      ticking = false;
      /* read live: the sheets inside the services chapter are rendered later,
         and the last element in document order that sits under the header is
         the one on top */
      const chapters = Array.from(document.querySelectorAll("[data-field]")).filter((n) => n !== top);
      const y = top.offsetHeight * 0.5;
      let field = null;
      for (const c of chapters) { const r = c.getBoundingClientRect(); if (r.top <= y && r.bottom > y) field = c.dataset.field; }
      if (!field && chapters.length) field = (chapters[0].getBoundingClientRect().top > y) ? chapters[0].dataset.field : chapters[chapters.length - 1].dataset.field;
      if (field && top.dataset.field !== field) top.dataset.field = field;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(place); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("lang:applied", onScroll);
    place();
  }

  /* ---------------- picture credits, in the footer ---------------- */
  const cred = document.getElementById("credits");
  if (cred) {
    fetch(document.querySelector('link[rel="stylesheet"][href$="styles.css"]').getAttribute("href").replace("styles.css", "credits.json"))
      .then((r) => r.json())
      .then((d) => {
        const items = Array.isArray(d) ? d : (d.items || []);
        if (!items.length) return;
        const t = (v) => window.HelpLang.t(v);
        /* one line, the source named once: Title by Author (licence); ... */
        const one = (i) => (i.title || i.file) + (i.creator ? " by " + i.creator : "") + (i.license ? " (" + i.license + ")" : "");
        /* the list is in English on the Arabic page too, so it keeps its own direction */
        const list = document.createElement("span");
        list.lang = "en"; list.dir = "ltr"; list.textContent = items.map(one).join("; ") + ".";
        const render = () => {
          cred.textContent = (typeof UI === "object" && UI.credits ? t(UI.credits) : "Pictures from Wikimedia Commons") + ":";
          cred.appendChild(list);
        };
        render();
        document.addEventListener("lang:applied", render);
      }).catch(() => {});
  }
})();
