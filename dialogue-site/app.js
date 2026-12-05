(function () {
  "use strict";

  var SITE = window.SITE || { name: "Dialogue", tagline: "" };
  var SERIES = (window.SERIES || []).map(function (s) {
    var copy = Object.assign({}, s);
    copy.sessions = (s.sessions || []).slice().sort(function (a, b) { return a.number - b.number; });
    return copy;
  });
  var main = document.getElementById("main");

  // ---------- language: English or Turkish ----------
  var LANGS = ["en", "tr"];
  var lang = (function () {
    var q = (location.search.match(/[?&]lang=(en|tr)\b/) || [])[1];
    try {
      if (q) { localStorage.setItem("lang", q); return q; }
      var saved = localStorage.getItem("lang");
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) { if (q) return q; }
    return /^tr\b/i.test(navigator.language || "") ? "tr" : "en";
  })();

  var TEXT = {
    en: {
      skip: "Skip to content", langGroup: "Language",
      footer: " — videos and readings from our study sessions.",
      breadcrumb: "Breadcrumb", session: "Session", sessionN: "Session {n}", seriesSession: "{t}, session {n}",
      sessions: function (n) { return n + (n === 1 ? " session" : " sessions"); },
      watch: "Watch the video", readPdf: "Read the PDF", download: "Download",
      bible: "Bible", quran: "Qur’an",
      pdfFailed: 'The PDF could not be shown here. <a href="{u}" target="_blank" rel="noopener">Open the PDF</a> in a new tab instead.',
      howPages: "How to show the pages", book: "Book", allPages: "All pages", loadingPdf: "Loading the PDF…",
      nPages: "{n} pages.", pageOf: "Page {p} of {n}", pagesOf: "Pages {a}–{b} of {n}",
      bookLabel: "PDF pages. Use the arrow keys to turn pages.", prevPage: "Previous page", nextPage: "Next page",
      goToPage: "Go to page", fullScreen: "Full screen", close: "Close",
      noSeries: "No series yet. Add the first one in content.js.", newest: "Newest session", seriesTitle: "Series",
      noSessions: "No sessions in this series yet.",
      play: "Play the video", noVideoPlay: 'Your browser cannot play this video. <a href="{u}">Download it</a> instead.',
      videoNotReady: "The video for this session is not ready yet.",
      listenTitle: "Listen to the readings", listenNote: "The PDF read aloud in English.", listenNoteTr: "The PDF read aloud in Turkish.", chooseReading: "Choose a reading",
      readingLang: "Reading language", audioEn: "English", audioTr: "Turkish",
      noAudioPlay: 'Your browser cannot play this audio. <a href="{u}">Download it</a> instead.', speed: "Speed",
      video: "Video", chooseVideo: "Choose a video", about: "About this session",
      notFound: "This page does not exist. Choose a series from the home page."
    },
    tr: {
      skip: "İçeriğe geç", langGroup: "Dil",
      footer: " — çalışma oturumlarımızın videoları ve okumaları.",
      breadcrumb: "Konum", session: "Oturum", sessionN: "{n}. Oturum", seriesSession: "{t}, {n}. oturum",
      sessions: function (n) { return n + " oturum"; },
      watch: "Videoyu izle", readPdf: "PDF’i oku", download: "İndir",
      bible: "Kitab-ı Mukaddes", quran: "Kur’an",
      pdfFailed: 'PDF burada gösterilemedi. Bunun yerine <a href="{u}" target="_blank" rel="noopener">PDF’i yeni sekmede açın</a>.',
      howPages: "Sayfalar nasıl gösterilsin", book: "Kitap", allPages: "Tüm sayfalar", loadingPdf: "PDF yükleniyor…",
      nPages: "{n} sayfa.", pageOf: "Sayfa {p} / {n}", pagesOf: "Sayfa {a}–{b} / {n}",
      bookLabel: "PDF sayfaları. Sayfa çevirmek için ok tuşlarını kullanın.", prevPage: "Önceki sayfa", nextPage: "Sonraki sayfa",
      goToPage: "Sayfaya git", fullScreen: "Tam ekran", close: "Kapat",
      noSeries: "Henüz seri yok.", newest: "En yeni oturum", seriesTitle: "Seriler",
      noSessions: "Bu seride henüz oturum yok.",
      play: "Videoyu oynat", noVideoPlay: 'Tarayıcınız bu videoyu oynatamıyor. Bunun yerine <a href="{u}">indirin</a>.',
      videoNotReady: "Bu oturumun videosu henüz hazır değil.",
      listenTitle: "Okumaları dinleyin", listenNote: "PDF’teki metinlerin İngilizce sesli okuması.", listenNoteTr: "PDF’teki metinlerin Türkçe sesli okuması.", chooseReading: "Bir okuma seçin",
      readingLang: "Okuma dili", audioEn: "İngilizce", audioTr: "Türkçe",
      noAudioPlay: 'Tarayıcınız bu sesi çalamıyor. Bunun yerine <a href="{u}">indirin</a>.', speed: "Hız",
      video: "Video", chooseVideo: "Bir video seçin", about: "Bu oturum hakkında",
      notFound: "Bu sayfa yok. Ana sayfadan bir seri seçin."
    }
  };
  // a piece of site text, with {name} filled in
  function t(key, vars) {
    var v = (TEXT[lang] && TEXT[lang][key] != null) ? TEXT[lang][key] : TEXT.en[key];
    return String(v).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? vars[k] : m; });
  }
  // a field of the content, in Turkish when the item has a Turkish version of it
  function L(o, k) {
    return lang !== "en" && o && o[lang] && o[lang][k] != null && o[lang][k] !== "" ? o[lang][k] : o[k];
  }
  function sessionName(s) { return t("sessionN", { n: s.number }); }

  var ICON_PLAY = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4.5v11l9-5.5z" fill="currentColor"/></svg>';
  var ICON_PAGE = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.5h7l3 3v12H5z M12 2.5v3h3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function link(series, session) {
    return "#/" + encodeURIComponent(series.id) + (session ? "/" + session.number : "");
  }
  function hasVideo(s) {
    return (s.videos || []).some(function (v) { return v.youtube || v.file; });
  }
  function count(n) { return TEXT[lang].sessions(n); }

  function readings(s) {
    var html = '<dl class="readings">';
    var bible = L(s, "bible"), quran = L(s, "quran");
    if (bible && bible.filter(Boolean).length) html += '<div class="bible"><dt>' + t("bible") + "</dt><dd>" + bible.map(esc).join("<br>") + "</dd></div>";
    if (quran && quran.filter(Boolean).length) html += '<div class="quran"><dt>' + t("quran") + "</dt><dd>" + quran.map(esc).join("<br>") + "</dd></div>";
    return html + "</dl>";
  }
  function actions(series, s) {
    return '<div class="actions">' +
      (hasVideo(s) ? '<a class="button button--solid" href="' + link(series, s) + '">' + ICON_PLAY + esc(t("watch")) + "</a>" : "") +
      (s.pdf ? '<a class="button" href="' + link(series, s) + '/read">' + ICON_PAGE + esc(t("readPdf")) + "</a>" : "") +
      "</div>";
  }

  // ---------- PDF reading (PDF.js, kept in lib/pdfjs) ----------
  var pdfLib = null;
  var pdfDocs = {};

  function loadPdf(url) {
    if (!pdfLib) {
      pdfLib = import("./lib/pdfjs/pdf.min.js").then(function (lib) {
        lib.GlobalWorkerOptions.workerSrc = new URL("lib/pdfjs/pdf.worker.min.js", location.href).href;
        return lib;
      });
    }
    if (!pdfDocs[url]) {
      pdfDocs[url] = pdfLib.then(function (lib) {
        return lib.getDocument({ url: url, standardFontDataUrl: "lib/pdfjs/standard_fonts/" }).promise;
      });
      pdfDocs[url].catch(function () { delete pdfDocs[url]; });
    }
    return pdfDocs[url];
  }

  // draw one page into a canvas that fills its holder's width
  function drawPage(doc, number, holder, maxPixels) {
    return doc.getPage(number).then(function (page) {
      var base = page.getViewport({ scale: 1 });
      var cssWidth = holder.clientWidth || 800;
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      var scale = Math.min(cssWidth * ratio, maxPixels || 1800) / base.width;
      var vp = page.getViewport({ scale: scale });
      var canvas = document.createElement("canvas");
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      canvas.setAttribute("aria-hidden", "true");
      return page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise.then(function () {
        holder.innerHTML = "";
        holder.appendChild(canvas);
        holder.classList.add("is-drawn");
      });
    });
  }

  function pdfFailed(target, s) {
    target.innerHTML = '<p class="notice">' + t("pdfFailed", { u: esc(s.pdf) }) + "</p>";
  }

  var readerMode = (function () { try { return localStorage.getItem("readerMode") || "book"; } catch (e) { return "book"; } })();
  var readerCleanup = null;

  function renderReader(sr, s, startPage) {
    document.title = "PDF — " + sessionName(s) + ": " + L(s, "title") + " — " + L(SITE, "name");
    main.innerHTML = crumbs([{ text: L(SITE, "name"), href: "#/" }, { text: L(sr, "title"), href: link(sr) },
        { text: sessionName(s), href: link(sr, s) }, { text: "PDF" }]) +
      '<header class="reader-head">' +
        '<div><h1>' + esc(L(s, "title")) + "</h1>" +
        '<p class="reader-head__note" id="reader-note">' + esc(L(s, "pdfNote") || "") + "</p></div>" +
        '<div class="actions">' +
          '<div class="modes" role="group" aria-label="' + esc(t("howPages")) + '">' +
            '<button type="button" data-mode="book" aria-pressed="' + (readerMode === "book") + '">' + esc(t("book")) + "</button>" +
            '<button type="button" data-mode="scroll" aria-pressed="' + (readerMode === "scroll") + '">' + esc(t("allPages")) + "</button>" +
          "</div>" +
          '<a class="button" href="' + esc(s.pdf) + '" download>' + esc(t("download")) + "</a>" +
        "</div>" +
      "</header>" +
      '<div id="reader"><p class="notice">' + esc(t("loadingPdf")) + "</p></div>";

    var reader = document.getElementById("reader");
    var current = Math.max(1, parseInt(startPage, 10) || 1);

    function remember(page) {
      current = page;
      var h = link(sr, s) + "/read" + (page > 1 ? "/" + page : "");
      if (history.replaceState) history.replaceState(null, "", h);
    }

    function start(doc) {
      if (readerCleanup) { readerCleanup(); readerCleanup = null; }
      if (current > doc.numPages) current = doc.numPages;
      readerCleanup = readerMode === "book" ? bookView(doc, reader, current, remember) : scrollView(doc, reader, current, remember);
    }

    loadPdf(s.pdf).then(function (doc) {
      if (!document.body.contains(reader)) return;
      var note = document.getElementById("reader-note");
      if (note) note.textContent = (L(s, "pdfNote") ? L(s, "pdfNote") + ". " : "") + t("nPages", { n: doc.numPages });
      start(doc);
      Array.prototype.forEach.call(main.querySelectorAll(".modes button"), function (b) {
        b.addEventListener("click", function () {
          readerMode = b.getAttribute("data-mode");
          try { localStorage.setItem("readerMode", readerMode); } catch (e) {}
          Array.prototype.forEach.call(main.querySelectorAll(".modes button"), function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          start(doc);
        });
      });
    }).catch(function () { pdfFailed(reader, s); });
  }

  // ----- all pages, one under another -----
  function scrollView(doc, reader, startPage, remember) {
    var first = null;
    var html = '<div class="reader">';
    for (var n = 1; n <= doc.numPages; n++) {
      html += '<figure class="sheet" id="page-' + n + '">' +
        '<div class="sheet__paper" data-page="' + n + '"></div>' +
        "<figcaption>" + esc(t("pageOf", { p: n, n: doc.numPages })) + "</figcaption></figure>";
    }
    reader.innerHTML = html + "</div>";
    var observer;
    doc.getPage(1).then(function (p) {
      var vp = p.getViewport({ scale: 1 });
      Array.prototype.forEach.call(reader.querySelectorAll(".sheet__paper"), function (h) { h.style.aspectRatio = vp.width + " / " + vp.height; });
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          var holder = e.target;
          if (e.isIntersecting) {
            if (!holder.dataset.state) {
              holder.dataset.state = "drawing";
              drawPage(doc, +holder.dataset.page, holder).then(function () { holder.dataset.state = "drawn"; }, function () { holder.dataset.state = ""; });
            }
          } else if (holder.dataset.state === "drawn") {
            holder.innerHTML = ""; holder.classList.remove("is-drawn"); holder.dataset.state = "";
          }
        });
      }, { rootMargin: "1600px 0px" });
      Array.prototype.forEach.call(reader.querySelectorAll(".sheet__paper"), function (h) { observer.observe(h); });
      if (startPage > 1) {
        var target = document.getElementById("page-" + startPage);
        if (target) target.scrollIntoView();
      }
    });
    return function () { if (observer) observer.disconnect(); };
  }

  // ----- book: pages turn like a real book -----
  function bookView(doc, reader, startPage, remember) {
    var N = doc.numPages;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reader.innerHTML =
      '<div class="book-wrap" id="book-wrap">' +
        '<div class="book" id="book" tabindex="0" aria-label="' + esc(t("bookLabel")) + '">' +
          '<div class="book__stage" id="book-stage">' +
            '<div class="book__slot book__slot--left" id="slot-left"></div>' +
            '<div class="book__slot book__slot--right" id="slot-right"></div>' +
          "</div>" +
        "</div>" +
        '<div class="book-controls">' +
          '<button type="button" class="turn" id="turn-prev" aria-label="' + esc(t("prevPage")) + '">' +
            '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
          '<div class="book-controls__middle"><span id="book-status" aria-live="polite"></span>' +
            '<input type="range" id="book-range" min="1" max="' + N + '" value="1" aria-label="' + esc(t("goToPage")) + '"></div>' +
          '<button type="button" class="turn" id="turn-next" aria-label="' + esc(t("nextPage")) + '">' +
            '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
          '<button type="button" class="button button--small" id="book-full">' +
            '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5V3h4.5M12.5 3H17v4.5M17 12.5V17h-4.5M7.5 17H3v-4.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            "<span>" + esc(t("fullScreen")) + "</span></button>" +
        "</div>" +
      "</div>";

    var wrap = document.getElementById("book-wrap");
    var book = document.getElementById("book");
    var stage = document.getElementById("book-stage");
    var left = document.getElementById("slot-left");
    var right = document.getElementById("slot-right");
    var status = document.getElementById("book-status");
    var range = document.getElementById("book-range");
    var ratio = 792 / 612;
    var spread = true;      // two pages side by side, or one page on small screens
    var pageW = 400, pageH = 520;
    var pos = startPage;    // the page shown (single) or the right-hand page of the spread
    var busy = false;
    var cache = {};         // page number -> promise of a drawn canvas
    var order = [];

    // which pages are visible for a given page number
    function view(p) {
      if (!spread) return { l: null, r: p, key: p };
      if (p === 1) return { l: null, r: 1, key: 1 };
      var l = p % 2 === 0 ? p : p - 1;
      return { l: l, r: l + 1 <= N ? l + 1 : null, key: l };
    }
    function nextOf(v) {
      if (!spread) return v.r < N ? view(v.r + 1) : null;
      var p = v.r ? v.r + 1 : (v.l ? v.l + 2 : 2);
      if (v.r === null) return null;
      return p <= N ? view(p) : null;
    }
    function prevOf(v) {
      if (!spread) return v.r > 1 ? view(v.r - 1) : null;
      if (v.l === null) return null;
      return v.l - 1 >= 1 ? view(v.l - 1) : null;
    }

    function size() {
      var full = wrap.classList.contains("is-full");
      var w = full ? wrap.clientWidth - 16 : wrap.clientWidth;
      var room = window.innerHeight - (full ? 96 : 120);
      spread = w >= 860;
      if (spread) pageW = Math.min((w - 16) / 2, room / ratio);
      else pageW = w;   // phones: full width; turn the phone sideways for bigger text
      pageW = Math.floor(Math.max(200, pageW));
      pageH = Math.floor(pageW * ratio);
      stage.style.width = (spread ? pageW * 2 : pageW) + "px";
      stage.style.height = pageH + "px";
      book.classList.toggle("book--single", !spread);
    }

    function page(n) {
      if (!n) return Promise.resolve(null);
      if (!cache[n]) {
        cache[n] = doc.getPage(n).then(function (pg) {
          var base = pg.getViewport({ scale: 1 });
          ratio = base.height / base.width;
          var px = Math.min(Math.max(pageW, 500) * Math.min(window.devicePixelRatio || 1, 2) * 1.25, 2200);
          var vp = pg.getViewport({ scale: px / base.width });
          var c = document.createElement("canvas");
          c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
          return pg.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise.then(function () { return c; });
        });
        order.push(n);
        while (order.length > 10) {
          var old = order.shift();
          if (Math.abs(old - pos) > 3) delete cache[old]; else order.push(old);
          if (order.length > 14) break;
        }
      }
      return cache[n];
    }
    function copy(c) {
      var k = document.createElement("canvas");
      k.width = c.width; k.height = c.height;
      k.getContext("2d").drawImage(c, 0, 0);
      return k;
    }
    function fill(slot, canvas, blank) {
      slot.innerHTML = "";
      slot.classList.toggle("is-empty", !canvas && !blank);
      if (canvas) slot.appendChild(copy(canvas));
    }
    function label(v) {
      status.textContent = v.l && v.r ? t("pagesOf", { a: v.l, b: v.r, n: N }) : t("pageOf", { p: v.r || v.l, n: N });
      range.value = v.r || v.l;
      document.getElementById("turn-prev").disabled = !prevOf(v);
      document.getElementById("turn-next").disabled = !nextOf(v);
    }
    function preload(v) {
      var n = nextOf(v), p = prevOf(v);
      [n, p].forEach(function (x) { if (x) { page(x.l); page(x.r); } });
    }
    function show(v) {
      return Promise.all([page(v.l), page(v.r)]).then(function (c) {
        if (spread) fill(left, c[0]);
        fill(right, c[1]);
        pos = v.r || v.l;
        label(v);
        remember(pos);
        preload(v);
      });
    }

    function leaf(side, front, back) {
      var el = document.createElement("div");
      el.className = "leaf leaf--" + side;
      el.innerHTML = '<div class="leaf__face leaf__face--front"></div><div class="leaf__face leaf__face--back"></div>';
      if (front) el.firstChild.appendChild(copy(front));
      if (back) el.lastChild.appendChild(copy(back));
      stage.appendChild(el);
      return el;
    }
    function animate(el, from, to) {
      return new Promise(function (resolve) {
        el.style.transform = "rotateY(" + from + "deg)";
        el.getBoundingClientRect();
        el.classList.add("is-turning");
        el.style.transform = "rotateY(" + to + "deg)";
        var done = false;
        function end() { if (!done) { done = true; resolve(); } }
        el.addEventListener("transitionend", end);
        setTimeout(end, 1000);
      });
    }

    function go(dir) {
      if (busy) return;
      var v = view(pos);
      var to = dir > 0 ? nextOf(v) : prevOf(v);
      if (!to) return;
      busy = true;
      Promise.all([page(v.l), page(v.r), page(to.l), page(to.r)]).then(function (c) {
        var curL = c[0], curR = c[1], newL = c[2], newR = c[3];
        if (reduce) return show(to);
        var el;
        if (spread && dir > 0) {
          // the right page lifts and turns over to the left
          fill(right, newR, true);
          el = leaf("right", curR, newL);
          return animate(el, 0, -180).then(function () { fill(left, newL); el.remove(); return show(to); });
        }
        if (spread && dir < 0) {
          fill(left, newL, true);
          el = leaf("left", curL, newR);
          return animate(el, 0, 180).then(function () { fill(right, newR); el.remove(); return show(to); });
        }
        if (dir > 0) {
          fill(right, newR);
          el = leaf("single", curR, null);
          return animate(el, 0, -180).then(function () { el.remove(); return show(to); });
        }
        el = leaf("single", newR, null);
        return animate(el, -180, 0).then(function () { el.remove(); return show(to); });
      }).then(function () { busy = false; }, function () { busy = false; });
    }

    function jump(p) {
      if (busy) return;
      p = Math.max(1, Math.min(N, p));
      show(view(p));
    }

    // input: buttons, keys, clicks on the pages, swipes, the slider
    document.getElementById("turn-prev").addEventListener("click", function () { go(-1); });
    document.getElementById("turn-next").addEventListener("click", function () { go(1); });
    range.addEventListener("change", function () { jump(+range.value); });
    function onKey(e) {
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { go(1); e.preventDefault(); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { go(-1); e.preventDefault(); }
      if (e.key === "Escape" && wrap.classList.contains("is-full") && !document.fullscreenElement) setFull(false);
    }
    document.addEventListener("keydown", onKey);
    var downX = null, downY = null;
    stage.addEventListener("pointerdown", function (e) { downX = e.clientX; downY = e.clientY; });
    stage.addEventListener("pointerup", function (e) {
      if (downX === null) return;
      var dx = e.clientX - downX, dy = e.clientY - downY;
      downX = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { go(dx < 0 ? 1 : -1); return; }
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
        var r = stage.getBoundingClientRect();
        go(e.clientX - r.left > r.width * (spread ? 0.5 : 0.35) ? 1 : -1);
      }
    });
    var full = document.getElementById("book-full");
    function setFull(on) {
      wrap.classList.toggle("is-full", on);
      document.documentElement.classList.toggle("reading-full", on);
      full.querySelector("span").textContent = on ? t("close") : t("fullScreen");
      full.setAttribute("aria-pressed", String(on));
      if (on && wrap.requestFullscreen && document.fullscreenEnabled && !document.fullscreenElement) {
        wrap.requestFullscreen().catch(function () {});
      }
      if (!on && document.fullscreenElement) document.exitFullscreen().catch(function () {});
      relayout();
      if (!on) wrap.scrollIntoView({ block: "start" });
    }
    full.addEventListener("click", function () { setFull(!wrap.classList.contains("is-full")); });
    function relayout() {
      var was = spread, oldW = pageW;
      size();
      if (was !== spread || Math.abs(pageW - oldW) > 120) { cache = {}; order = []; }
      show(view(pos));
    }
    var resizeTimer = null;
    function onResize() { clearTimeout(resizeTimer); resizeTimer = setTimeout(relayout, 200); }
    window.addEventListener("resize", onResize);
    function onFull() {
      // leaving the browser's full screen (Esc, back button) also closes our full-screen view
      if (!document.fullscreenElement && wrap.classList.contains("is-full")) setFull(false);
      else relayout();
    }
    document.addEventListener("fullscreenchange", onFull);

    doc.getPage(1).then(function (p) {
      var b = p.getViewport({ scale: 1 });
      ratio = b.height / b.width;
      size();
      return show(view(pos));
    }).then(function () {
      // on wide screens, bring the whole book into view
      if (spread) wrap.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    });

    return function () {
      document.documentElement.classList.remove("reading-full");
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFull);
      window.removeEventListener("resize", onResize);
    };
  }

  function crumbs(parts) {
    return '<nav class="crumbs" aria-label="' + esc(t("breadcrumb")) + '">' + parts.map(function (p, i) {
      return (i ? '<span aria-hidden="true">/</span>' : "") + (p.href ? '<a href="' + p.href + '">' + esc(p.text) + "</a>" : "<span>" + esc(p.text) + "</span>");
    }).join("") + "</nav>";
  }

  // ---------- home ----------
  function renderHome() {
    document.title = L(SITE, "name");
    if (!SERIES.length) {
      main.innerHTML = '<p class="notice">' + esc(t("noSeries")) + "</p>";
      return;
    }
    var html = "";
    // the newest session: the last session of the first series that has one
    var latest = null;
    // SITE.latest can pin a specific session, e.g. { series: "moses", session: 5 }
    var pin = window.SITE && SITE.latest;
    if (pin) SERIES.forEach(function (sr) {
      if (latest || sr.id !== pin.series) return;
      sr.sessions.forEach(function (x) { if (!latest && x.number === pin.session) latest = { series: sr, s: x }; });
    });
    SERIES.forEach(function (sr) {
      if (!latest && sr.sessions.length) latest = { series: sr, s: sr.sessions[sr.sessions.length - 1] };
    });
    if (latest) {
      var s = latest.s, sr = latest.series;
      html += '<section class="latest" aria-labelledby="latest-title">' +
        (s.image ? '<a class="latest__img" href="' + link(sr, s) + '" tabindex="-1" aria-hidden="true"><img src="' + esc(s.image) + '" alt=""></a>' : "<div></div>") +
        "<div>" +
          '<p class="latest__kicker">' + esc(t("newest")) + "</p>" +
          '<h2 id="latest-title"><a href="' + link(sr, s) + '">' + esc(L(s, "title")) + "</a></h2>" +
          '<p class="latest__series">' + esc(t("seriesSession", { t: L(sr, "title"), n: s.number })) + "</p>" +
          actions(sr, s) +
        "</div></section>";
    }
    html += '<h2 class="section-title">' + esc(t("seriesTitle")) + '</h2><ul class="series-list">';
    SERIES.forEach(function (sr) {
      html += '<li class="series-item">' +
        (sr.image ? '<a class="series-item__img" href="' + link(sr) + '" tabindex="-1" aria-hidden="true"><img src="' + esc(sr.image) + '" alt="" loading="lazy"></a>' : "<div></div>") +
        '<div><h3><a href="' + link(sr) + '">' + esc(L(sr, "title")) + "</a></h3><p>" + esc(L(sr, "summary")) + "</p></div>" +
        '<span class="series-item__count">' + count(sr.sessions.length) + "</span>" +
        "</li>";
    });
    main.innerHTML = html + "</ul>";
  }

  // ---------- one series ----------
  function renderSeries(sr) {
    document.title = L(sr, "title") + " — " + L(SITE, "name");
    var html = crumbs([{ text: L(SITE, "name"), href: "#/" }, { text: L(sr, "title") }]) +
      '<header class="series-head"><h1>' + esc(L(sr, "title")) + "</h1><p>" + esc(L(sr, "summary")) + "</p>" +
      (L(sr, "sources") ? '<p class="sources">' + esc(L(sr, "sources")) + "</p>" : "") + "</header>";
    if (!sr.sessions.length) {
      main.innerHTML = html + '<p class="notice">' + esc(t("noSessions")) + "</p>";
      return;
    }
    html += '<ol class="sequence' + (sr.sessions.length > 1 ? " sequence--many" : "") + '">';
    sr.sessions.forEach(function (s) {
      html += '<li class="session">' +
        '<div class="session__num" aria-hidden="true">' + esc(s.number) + "<span>" + esc(t("session")) + "</span></div>" +
        '<div class="session__body">' +
          (s.image ? '<a class="session__image" href="' + link(sr, s) + '" tabindex="-1" aria-hidden="true"><img src="' + esc(s.image) + '" alt="" loading="lazy"></a>' : "<div></div>") +
          "<div>" +
            '<h2 class="session__title"><a href="' + link(sr, s) + '">' + esc(sessionName(s)) + ": " + esc(L(s, "title")) + "</a></h2>" +
            '<p class="session__summary">' + esc(L(s, "summary")) + "</p>" +
            readings(s) + actions(sr, s) +
          "</div>" +
        "</div></li>";
    });
    main.innerHTML = html + "</ol>";
  }

  // ---------- one session ----------
  function youtubeFrame(id, title, autoplay) {
    return '<div class="player__frame"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
      '?rel=0' + (lang !== "en" ? "&hl=" + lang + "&cc_load_policy=1&cc_lang_pref=" + lang : "") + (autoplay ? "&autoplay=1" : "") + '" title="' + esc(title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
  }

  function playerHTML(s, v) {
    if (v && v.youtube) {
      if (s.poster) {
        // show the session cover first; the YouTube player loads when it is clicked
        return '<div class="player__frame"><button type="button" class="player__cover" data-yt="' + esc(v.youtube) + '" data-title="' + esc(L(v, "label")) + '" aria-label="' + esc(t("play")) + '">' +
          '<img src="' + esc(s.poster) + '" alt=""><span class="player__play">' + ICON_PLAY + "</span></button></div>";
      }
      return youtubeFrame(v.youtube, L(v, "label"), false);
    }
    if (v && v.file) {
      return '<div class="player__frame"><video controls preload="metadata" playsinline' + (s.poster ? ' poster="' + esc(s.poster) + '"' : "") +
        '><source src="' + esc(v.file) + '" type="video/mp4">' + t("noVideoPlay", { u: esc(v.file) }) + "</video></div>";
    }
    return '<div class="player__empty"' + (s.poster ? ' style="background-image:linear-gradient(rgba(20,26,42,.75),rgba(20,26,42,.75)),url(\'' + esc(s.poster) + "')\"" : "") +
      "><p>" + esc(t("videoNotReady")) + "</p></div>";
  }

  // ---------- listening: the PDF read aloud ----------
  var SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];
  var audioRate = (function () { try { var r = parseFloat(localStorage.getItem("audioRate")); return SPEEDS.indexOf(r) >= 0 ? r : 1; } catch (e) { return 1; } })();

  function audioTracks(s) {
    return (s.audio || []).filter(function (a) { return a.file; });
  }
  // the readings come in English and, where recorded, in Turkish (fileTr, lengthTr)
  var audioLang = (function () { try { var v = localStorage.getItem("audioLang"); return v === "en" || v === "tr" ? v : lang; } catch (e) { return lang; } })();
  function hasTr(s) { return audioTracks(s).some(function (a) { return a.fileTr; }); }
  function aLang(s) { return audioLang === "tr" && hasTr(s) ? "tr" : "en"; }
  function aFile(s, a) { return aLang(s) === "tr" && a.fileTr ? a.fileTr : a.file; }
  function aLen(s, a) { return aLang(s) === "tr" && a.fileTr ? a.lengthTr : a.length; }
  function aNote(s) { return L(s, "audioNote") || t(aLang(s) === "tr" ? "listenNoteTr" : "listenNote"); }

  function listenHTML(s) {
    var tracks = audioTracks(s);
    if (!tracks.length) return "";
    var h = '<section class="listen" aria-labelledby="listen-title">' +
      '<div class="listen__head"><h2 id="listen-title">' + esc(t("listenTitle")) + "</h2>" +
      '<p id="listen-note">' + esc(aNote(s)) + "</p></div>";
    if (hasTr(s)) {
      h += '<div class="listen__lang"><span id="alang-label">' + esc(t("readingLang")) + '</span><div class="modes" role="group" aria-labelledby="alang-label">';
      ["tr", "en"].forEach(function (k) {
        h += '<button type="button" data-alang="' + k + '" aria-pressed="' + (aLang(s) === k) + '">' + esc(t(k === "tr" ? "audioTr" : "audioEn")) + "</button>";
      });
      h += "</div></div>";
    }
    h += '<div class="versions listen__tracks" role="group" aria-label="' + esc(t("chooseReading")) + '">';
    tracks.forEach(function (a, i) {
      h += '<button type="button" data-a="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(L(a, "label")) +
        (aLen(s, a) ? '<span class="len">' + esc(aLen(s, a)) + "</span>" : "") + "</button>";
    });
    h += "</div>" +
      '<audio class="listen__audio" id="listen-audio" controls preload="metadata" src="' + esc(aFile(s, tracks[0])) + '">' +
        t("noAudioPlay", { u: esc(aFile(s, tracks[0])) }) + "</audio>" +
      '<div class="listen__speed"><span id="speed-label">' + esc(t("speed")) + '</span><div class="modes" role="group" aria-labelledby="speed-label">';
    SPEEDS.forEach(function (r) {
      h += '<button type="button" data-rate="' + r + '" aria-pressed="' + (r === audioRate) + '">' + r + "×</button>";
    });
    return h + "</div></div></section>";
  }

  function wireListen(sr, s) {
    var audio = document.getElementById("listen-audio");
    if (!audio) return;
    var tracks = audioTracks(s);
    var current = 0;
    function applyRate() { audio.defaultPlaybackRate = audioRate; audio.playbackRate = audioRate; }
    function describe() {
      if (!("mediaSession" in navigator) || !window.MediaMetadata) return;
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: L(tracks[current], "label") + " — " + sessionName(s) + ": " + L(s, "title"),
          artist: L(SITE, "name"), album: L(sr, "title"),
          artwork: s.poster ? [{ src: new URL(s.poster, location.href).href, sizes: "1280x720", type: "image/jpeg" }] : []
        });
      } catch (e) {}
    }
    applyRate();
    audio.addEventListener("loadedmetadata", applyRate);   // some browsers reset the speed when the file changes
    audio.addEventListener("play", describe);
    Array.prototype.forEach.call(main.querySelectorAll(".listen__tracks button"), function (b, i, all) {
      b.addEventListener("click", function () {
        current = +b.getAttribute("data-a");
        Array.prototype.forEach.call(all, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        audio.src = aFile(s, tracks[current]);
        applyRate();
        var p = audio.play();
        if (p && p.catch) p.catch(function () {});
      });
    });
    Array.prototype.forEach.call(main.querySelectorAll(".listen__lang button"), function (b, i, all) {
      b.addEventListener("click", function () {
        var was = aLang(s);
        audioLang = b.getAttribute("data-alang");
        try { localStorage.setItem("audioLang", audioLang); } catch (e) {}
        Array.prototype.forEach.call(all, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        if (aLang(s) === was) return;
        document.getElementById("listen-note").textContent = aNote(s);
        Array.prototype.forEach.call(main.querySelectorAll(".listen__tracks .len"), function (el, j) { el.textContent = aLen(s, tracks[j]) || ""; });
        var playing = !audio.paused;
        audio.src = aFile(s, tracks[current]);
        applyRate();
        if (playing) { var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
      });
    });
    Array.prototype.forEach.call(main.querySelectorAll(".listen__speed button"), function (b, i, all) {
      b.addEventListener("click", function () {
        audioRate = +b.getAttribute("data-rate");
        try { localStorage.setItem("audioRate", String(audioRate)); } catch (e) {}
        applyRate();
        Array.prototype.forEach.call(all, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      });
    });
  }

  function renderSession(sr, s) {
    document.title = sessionName(s) + ": " + L(s, "title") + " — " + L(SITE, "name");
    var videos = (s.videos || []).filter(function (v) { return v.youtube || v.file; });
    var html = crumbs([{ text: L(SITE, "name"), href: "#/" }, { text: L(sr, "title"), href: link(sr) }, { text: sessionName(s) }]) +
      '<div class="page-head"><p class="page-head__num">' + esc(t("seriesSession", { t: L(sr, "title"), n: s.number })) + "</p><h1>" + esc(L(s, "title")) + "</h1></div>" +
      '<section class="player" aria-label="' + esc(t("video")) + '"><div id="player-slot">' + playerHTML(s, videos[0]) + "</div>";
    if (videos.length > 1) {
      html += '<div class="versions" role="group" aria-label="' + esc(t("chooseVideo")) + '">';
      videos.forEach(function (v, i) {
        html += '<button type="button" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(L(v, "label")) +
          (v.length ? '<span class="len">' + esc(v.length) + "</span>" : "") + "</button>";
      });
      html += "</div>";
    }
    html += "</section>" + listenHTML(s) +
      '<div class="details"><section><h2>' + esc(t("about")) + "</h2><p>" + esc(L(s, "summary")) + "</p>" + readings(s) +
      (L(sr, "sources") ? '<p class="sources">' + esc(L(sr, "sources")) + "</p>" : "") + "</section>";
    if (s.pdf) {
      html += '<section class="pdf-panel" aria-labelledby="pdf-title">' +
        '<a class="pdf-panel__cover" href="' + link(sr, s) + '/read" aria-hidden="true" tabindex="-1"><div class="pdf-panel__thumb" id="pdf-thumb"></div></a>' +
        '<div class="pdf-panel__text"><h2 id="pdf-title">' + esc(t("readPdf")) + "</h2><p>" + esc(L(s, "pdfNote") || "") + "</p>" +
        '<div class="actions"><a class="button button--solid" href="' + link(sr, s) + '/read">' + ICON_PAGE + esc(t("readPdf")) + "</a>" +
        '<a class="button" href="' + esc(s.pdf) + '" download>' + esc(t("download")) + "</a></div></div></section>";
    }
    main.innerHTML = html + "</div>";

    wireListen(sr, s);

    var slot = document.getElementById("player-slot");
    slot.addEventListener("click", function (e) {
      var cover = e.target.closest(".player__cover");
      if (!cover) return;
      slot.innerHTML = youtubeFrame(cover.getAttribute("data-yt"), cover.getAttribute("data-title"), true);
      var frame = slot.querySelector("iframe");
      if (frame) frame.focus();
    });

    var thumb = document.getElementById("pdf-thumb");
    if (thumb) {
      loadPdf(s.pdf).then(function (doc) {
        if (document.body.contains(thumb)) return drawPage(doc, 1, thumb, 700);
      }).catch(function () { /* the buttons still work without the preview */ });
    }

    var buttons = main.querySelectorAll(".versions button");
    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener("click", function () {
        document.getElementById("player-slot").innerHTML = playerHTML(s, videos[+b.getAttribute("data-i")]);
        Array.prototype.forEach.call(buttons, function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      });
    });
  }

  function notFound() {
    document.title = L(SITE, "name");
    main.innerHTML = crumbs([{ text: L(SITE, "name"), href: "#/" }]) +
      '<p class="notice">' + esc(t("notFound")) + "</p>";
  }

  function route(keepPlace) {
    var parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    document.body.classList.toggle("inner", parts.length > 0);
    if (readerCleanup) { readerCleanup(); readerCleanup = null; }
    if (!parts.length) renderHome();
    else {
      var sr = SERIES.filter(function (x) { return x.id === parts[0]; })[0];
      if (!sr) notFound();
      else if (parts.length === 1) renderSeries(sr);
      else {
        var s = sr.sessions.filter(function (x) { return String(x.number) === parts[1]; })[0];
        if (!s) notFound();
        else if (parts[2] === "read" && s.pdf) renderReader(sr, s, parts[3]);
        else renderSession(sr, s);
      }
    }
    if (location.hash && !keepPlace) { main.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }

  // the parts of the page outside <main>, and the language switch
  function chrome() {
    document.documentElement.lang = lang;
    document.getElementById("site-name").textContent = L(SITE, "name");
    document.getElementById("site-tagline").textContent = L(SITE, "tagline") || "";
    document.getElementById("footer-text").textContent = L(SITE, "name") + t("footer");
    var skip = document.querySelector(".skip");
    if (skip) skip.textContent = t("skip");
    var group = document.getElementById("lang-switch");
    if (group) {
      group.setAttribute("aria-label", t("langGroup"));
      Array.prototype.forEach.call(group.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
      });
    }
  }
  var langSwitch = document.getElementById("lang-switch");
  if (langSwitch) {
    langSwitch.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-lang]");
      if (!b || b.getAttribute("data-lang") === lang) return;
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("lang", lang); } catch (err) {}
      if (/[?&]lang=/.test(location.search) && history.replaceState) {
        history.replaceState(null, "", location.pathname + location.search.replace(/([?&])lang=(en|tr)&?/, "$1").replace(/[?&]$/, "") + location.hash);
      }
      var y = window.scrollY;
      chrome();
      route(true);
      window.scrollTo(0, y);
      b.focus();
    });
  }

  chrome();
  window.addEventListener("hashchange", function () { route(); });
  route();
})();
