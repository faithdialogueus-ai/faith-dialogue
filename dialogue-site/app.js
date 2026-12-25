(function () {
  "use strict";

  var SITE = window.SITE || { name: "Faith Dialogues", tagline: "" };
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
      skip: "Skip to content", langGroup: "Language", menu: "Main menu",
      footer: " — videos and readings from our study sessions.",
      breadcrumb: "Breadcrumb", session: "Session", sessionN: "Session {n}", seriesSession: "{t}, session {n}",
      sessions: function (n) { return n + (n === 1 ? " session" : " sessions"); },
      watch: "Start watching", readPdf: "Read the PDF", download: "Download",
      bible: "Bible", quran: "Qur’an",
      pdfFailed: 'The PDF could not be shown here. <a href="{u}" target="_blank" rel="noopener">Open the PDF</a> in a new tab instead.',
      loadingPdf: "Loading the PDF…", read: "Read", chooseEdition: "Choose a PDF",
      ed_en: "English", ed_en_note: "Only English", "ed_en-tr": "English – Turkish", "ed_en-tr_note": "English and Turkish, side by side",
      ed_tr: "Turkish", ed_tr_note: "Only Turkish", "ed_tr-en": "Turkish – English", "ed_tr-en_note": "Turkish and English, side by side",
      nPages: "{n} pages.", pageOf: "Page {p} of {n}", pagesOf: "Pages {a}–{b} of {n}",
      noSeries: "No series yet. Add the first one in content.js.", newest: "Newest session", seriesTitle: "Series",
      noSessions: "No sessions in this series yet.",
      play: "Play the video", noVideoPlay: 'Your browser cannot play this video. <a href="{u}">Download it</a> instead.',
      videoNotReady: "The video for this session is not ready yet.",
      listenTitle: "Listen to the readings", listenNote: "The PDF read aloud in English.", chooseReading: "Choose a reading",
      noAudioPlay: 'Your browser cannot play this audio. <a href="{u}">Download it</a> instead.', speed: "Speed",
      video: "Video", chooseVideo: "Choose a video", about: "About this session",
      notFound: "This page does not exist. Choose a series from the home page.",
      readText: "Read the text", readTextNote: "Large text, made for phones. While you listen, the verse being read lights up.", readListen: "Listen & read", pdfDownload: "Download as PDF:", startReading: "Start reading", justListen: "Start listening", listenFrom: "Or listen, with the text following along:"
    },
    tr: {
      skip: "İçeriğe geç", langGroup: "Dil", menu: "Ana menü",
      footer: " — çalışma oturumlarımızın videoları ve okumaları.",
      breadcrumb: "Konum", session: "Oturum", sessionN: "{n}. Oturum", seriesSession: "{t}, {n}. oturum",
      sessions: function (n) { return n + " oturum"; },
      watch: "İzlemeye başla", readPdf: "PDF’i oku", download: "İndir",
      bible: "Kitab-ı Mukaddes", quran: "Kur’an",
      pdfFailed: 'PDF burada gösterilemedi. Bunun yerine <a href="{u}" target="_blank" rel="noopener">PDF’i yeni sekmede açın</a>.',
      loadingPdf: "PDF yükleniyor…", read: "Oku", chooseEdition: "Bir PDF seçin",
      ed_en: "İngilizce", ed_en_note: "Yalnızca İngilizce", "ed_en-tr": "İngilizce – Türkçe", "ed_en-tr_note": "İngilizce ve Türkçe, yan yana",
      ed_tr: "Türkçe", ed_tr_note: "Yalnızca Türkçe", "ed_tr-en": "Türkçe – İngilizce", "ed_tr-en_note": "Türkçe ve İngilizce, yan yana",
      nPages: "{n} sayfa.", pageOf: "Sayfa {p} / {n}", pagesOf: "Sayfa {a}–{b} / {n}",
      noSeries: "Henüz seri yok.", newest: "En yeni oturum", seriesTitle: "Seriler",
      noSessions: "Bu seride henüz oturum yok.",
      play: "Videoyu oynat", noVideoPlay: 'Tarayıcınız bu videoyu oynatamıyor. Bunun yerine <a href="{u}">indirin</a>.',
      videoNotReady: "Bu oturumun videosu henüz hazır değil.",
      listenTitle: "Okumaları dinleyin", listenNote: "PDF’teki metinlerin İngilizce sesli okuması.", listenNoteTr: "PDF’teki metinlerin Türkçe sesli okuması.", chooseReading: "Bir okuma seçin",
      noAudioPlay: 'Tarayıcınız bu sesi çalamıyor. Bunun yerine <a href="{u}">indirin</a>.', speed: "Hız",
      video: "Video", chooseVideo: "Bir video seçin", about: "Bu oturum hakkında",
      notFound: "Bu sayfa yok. Ana sayfadan bir seri seçin.",
      readText: "Metni oku", readTextNote: "Telefona uygun büyük yazı. Dinlerken okunan ayet ışıklanır.", readListen: "Dinle ve oku", pdfDownload: "PDF olarak indir:", startReading: "Okumaya başla", justListen: "Dinlemeye başla", listenFrom: "Ya da dinleyin (İngilizce okuma), metin sesle birlikte ilerlesin:"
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

  var ICON_BOOK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 5.5C8.2 4.2 5.8 3.8 3 4v11.5c2.8-.2 5.2.2 7 1.5 1.8-1.3 4.2-1.7 7-1.5V4c-2.8-.2-5.2.2-7 1.5zM10 5.5V17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';

  var ICON_PHONES = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="13" width="4.5" height="7" rx="1.6" fill="currentColor"/><rect x="16.5" y="13" width="4.5" height="7" rx="1.6" fill="currentColor"/></svg>';
  var ICON_DOWN = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v10M5.5 8.5 10 13l4.5-4.5M4 16.5h12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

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
    var text = s.pdf && window.TextReader;
    var pod = window.Podcast && audioTracks(s).length;
    return '<div class="actions actions--cards">' +
      (hasVideo(s) ? '<a class="button button--solid actions__wide" href="' + link(series, s) + '">' + ICON_PLAY + esc(t("watch")) + "</a>" : "") +
      (pod ? '<a class="button button--read" href="' + link(series, s) + '/listen">' + ICON_PHONES + esc(t("justListen")) + "</a>" : "") +
      (text ? '<a class="button button--read" href="' + link(series, s) + '/text">' + ICON_BOOK + esc(t("startReading")) + "</a>" :
        (s.pdf ? '<a class="button" href="' + link(series, s) + '/read">' + ICON_PAGE + esc(t("readPdf")) + "</a>" : "")) +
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

  function pdfFailed(target, url) {
    target.innerHTML = '<p class="notice">' + t("pdfFailed", { u: esc(url) }) + "</p>";
  }

  // ---------- PDF editions: two per language ----------
  // English mode: English only, and English–Turkish side by side.
  // Turkish mode: Turkish only, and Turkish–English side by side.
  // The side-by-side English–Turkish file is s.pdf; the others sit next to it
  // with _EN, _TR and _TR-EN added to the name (or are listed in s.pdfs).
  var ED_IDS = { en: ["en", "en-tr"], tr: ["tr", "tr-en"] };
  var ED_TAGS = { en: ["EN"], tr: ["TR"], "en-tr": ["EN", "TR"], "tr-en": ["TR", "EN"] };
  function editionUrl(s, id) {
    if (s.pdfs && s.pdfs[id]) return s.pdfs[id];
    if (id === "en-tr") return s.pdf;
    return s.pdf.replace(/\.pdf$/i, "_" + id.toUpperCase() + ".pdf");
  }
  function editions(s) {
    return ED_IDS[lang].map(function (id) {
      return { id: id, url: editionUrl(s, id), label: t("ed_" + id), note: t("ed_" + id + "_note"), tags: ED_TAGS[id] };
    });
  }
  function edTags(ed) {
    return '<span class="ed-tags" aria-hidden="true">' + ed.tags.map(function (x, i) {
      return (i ? '<span class="ed-tags__sep"></span>' : "") + '<span class="ed-tags__tag">' + x + "</span>";
    }).join("") + "</span>";
  }

  var readerCleanup = null;

  function renderReader(sr, s, edId, startPage) {
    var eds = editions(s);
    var ed = eds.filter(function (e) { return e.id === edId; })[0] || eds[0];
    var base = link(sr, s) + "/read/" + ed.id;
    if (edId !== ed.id && history.replaceState) history.replaceState(null, "", base + (parseInt(startPage, 10) > 1 ? "/" + startPage : ""));
    document.title = "PDF — " + sessionName(s) + ": " + L(s, "title") + " — " + L(SITE, "name");
    main.innerHTML = crumbs([{ text: L(SITE, "name"), href: "#/" }, { text: L(sr, "title"), href: link(sr) },
        { text: sessionName(s), href: link(sr, s) }, { text: "PDF" }]) +
      '<header class="reader-head">' +
        '<div><h1>' + esc(L(s, "title")) + "</h1>" +
        '<p class="reader-head__note" id="reader-note">' + esc(ed.note) + "</p></div>" +
        '<div class="reader-head__tools">' +
          '<nav class="ed-switch" aria-label="' + esc(t("chooseEdition")) + '">' +
          eds.map(function (e) {
            return '<a href="' + link(sr, s) + "/read/" + e.id + '"' + (e === ed ? ' aria-current="page"' : "") + ">" +
              edTags(e) + "<span>" + esc(e.label) + "</span></a>";
          }).join("") + "</nav>" +
          '<a class="button" href="' + esc(ed.url) + '" download>' + ICON_DOWN + esc(t("download")) + "</a>" +
        "</div>" +
      "</header>" +
      '<div id="reader"><p class="notice">' + esc(t("loadingPdf")) + "</p></div>";

    var reader = document.getElementById("reader");
    var current = Math.max(1, parseInt(startPage, 10) || 1);

    function remember(page) {
      current = page;
      var h = base + (page > 1 ? "/" + page : "");
      if (history.replaceState) history.replaceState(null, "", h);
    }

    loadPdf(ed.url).then(function (doc) {
      if (!document.body.contains(reader)) return;
      var note = document.getElementById("reader-note");
      if (note) note.textContent = ed.note + ". " + t("nPages", { n: doc.numPages });
      if (current > doc.numPages) current = doc.numPages;
      readerCleanup = scrollView(doc, reader, current, remember);
    }).catch(function () { pdfFailed(reader, ed.url); });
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
    main.innerHTML = html + "</ul>" + (window.ScriptureTools ? ScriptureTools.home(lang) : "");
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

  // ---------- one click on the cover starts the video ----------
  // The cover stays up (with a small spinner) until YouTube is really playing,
  // so the visitor never has to press YouTube's own play button as well.
  var ytApi = null;
  function loadYouTubeApi() {
    if (ytApi) return ytApi;
    ytApi = new Promise(function (resolve, reject) {
      if (window.YT && window.YT.Player) return resolve(window.YT);
      var prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () { if (prev) prev(); resolve(window.YT); };
      var tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.onerror = function () { ytApi = null; reject(new Error("YouTube API")); };
      document.head.appendChild(tag);
    });
    return ytApi;
  }

  function ytVars(autoplay) {
    // subtitles on by default, in the site language (user's wish)
    var v = { rel: 0, playsinline: 1, origin: location.origin, hl: lang, cc_load_policy: 1, cc_lang_pref: lang };
    if (autoplay) v.autoplay = 1;
    return v;
  }

  // Load YouTube under the cover as soon as the page opens. Once it is ready the
  // cover lets taps through, so the visitor's own tap lands on YouTube and the
  // video starts with sound in one tap (phones too). The cover lifts when it plays.
  function prepareYouTube(slot) {
    var cover = slot.querySelector(".player__cover");
    if (!cover) return;
    var frameBox = cover.parentNode, id = cover.getAttribute("data-yt"), title = cover.getAttribute("data-title") || "";
    var holder = document.createElement("div");
    holder.className = "player__yt";
    frameBox.insertBefore(holder, cover);
    var st = { player: null, ready: false, want: false, done: false };
    cover._yt = st;
    function reveal() {
      if (st.done) return; st.done = true;
      frameBox.classList.remove("yt-ready");
      if (cover.parentNode) cover.parentNode.removeChild(cover);
    }
    st.reveal = reveal;
    loadYouTubeApi().then(function (YT) {
      if (!document.body.contains(frameBox)) return;
      st.player = new YT.Player(holder, {
        host: "https://www.youtube-nocookie.com", videoId: id, playerVars: ytVars(false),
        events: {
          onReady: function (e) {
            var f = e.target.getIframe && e.target.getIframe();
            if (f) { f.setAttribute("title", title); f.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"); }
            st.ready = true;
            if (st.want) { e.target.playVideo(); setTimeout(reveal, 2500); }
            else frameBox.classList.add("yt-ready");
          },
          onStateChange: function (e) { if (e.data === 1 || e.data === 3) reveal(); },
          onError: reveal
        }
      });
    }).catch(function () { st.failed = true; });
  }

  // A click on the cover before YouTube is ready (or if it failed to load)
  function startYouTube(cover) {
    var st = cover._yt;
    if (st && !st.failed) {
      if (st.done) return;
      cover.classList.add("is-loading");
      if (st.ready && st.player) { st.player.playVideo(); setTimeout(st.reveal, 2500); }
      else { st.want = true; setTimeout(st.reveal, 8000); }
      return;
    }
    var frameBox = cover.parentNode;
    frameBox.innerHTML = youtubeFrame(cover.getAttribute("data-yt"), cover.getAttribute("data-title"), true).replace(/^<div class="player__frame">|<\/div>$/g, "");
  }

  // ---------- one session ----------
  function youtubeFrame(id, title, autoplay) {
    return '<div class="player__frame"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
      '?rel=0&hl=' + lang + "&cc_load_policy=1&cc_lang_pref=" + lang + (autoplay ? "&autoplay=1" : "") + '" title="' + esc(title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
  }

  function playerHTML(s, v) {
    if (v && v.youtube) {
      if (s.poster) {
        // show the session cover first; the YouTube player loads when it is clicked
        return '<div class="player__frame"><button type="button" class="player__cover" data-yt="' + esc(v.youtube) + '" data-title="' + esc(L(v, "label")) + '" aria-label="' + esc(t("play")) + '">' +
          '<img src="' + esc(s.poster) + '" alt=""><span class="vbadge vbadge--big"><span class="vbadge__dot">' + ICON_PLAY + "</span>" + esc(t("watch")) + "</span></button></div>";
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
    return (s.audio || []).filter(function (a) { return a.file; }).map(function (a) {
      // the Turkish page plays the Turkish readings where they exist (fileTr, lengthTr)
      if (lang !== "tr" || !a.fileTr) return a;
      var b = {}; for (var k in a) b[k] = a[k];
      b.file = a.fileTr; b.length = a.lengthTr || a.length; return b;
    });
  }

  function listenHTML(s) {
    var tracks = audioTracks(s);
    if (!tracks.length) return "";
    var h = '<section class="listen" aria-labelledby="listen-title">' +
      '<div class="listen__head"><h2 id="listen-title">' + esc(t("listenTitle")) + "</h2>" +
      "<p>" + esc(L(s, "audioNote") || t(lang === "tr" && tracks.some(function (a) { return a.fileTr; }) ? "listenNoteTr" : "listenNote")) + "</p></div>" +
      '<div class="versions listen__tracks" role="group" aria-label="' + esc(t("chooseReading")) + '">';
    tracks.forEach(function (a, i) {
      h += '<button type="button" data-a="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(L(a, "label")) +
        (a.length ? '<span class="len">' + esc(a.length) + "</span>" : "") + "</button>";
    });
    h += "</div>" +
      '<audio class="listen__audio" id="listen-audio" controls preload="metadata" src="' + esc(tracks[0].file) + '">' +
        t("noAudioPlay", { u: esc(tracks[0].file) }) + "</audio>" +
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
        audio.src = tracks[current].file;
        applyRate();
        var p = audio.play();
        if (p && p.catch) p.catch(function () {});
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

  function textCard(sr, s) {
    if (!s.pdf || !window.TextReader) return "";
    var base = link(sr, s) + "/text";
    var tracks = audioTracks(s).map(function (a) {
      var m = /-(bible|quran|compare)\.mp3$/.exec(a.file || "");
      return m ? { k: m[1], a: a } : null;
    }).filter(Boolean);
    return '<section class="rl" aria-labelledby="rl-title">' +
      '<div class="rl__head"><span class="rl__icon">' + ICON_BOOK + '</span><div><h2 id="rl-title">' + esc(t("readListen")) + "</h2><p>" + esc(t("readTextNote")) + "</p></div></div>" +
      '<div class="rl__go">' +
      (tracks.length && window.Podcast ? '<a class="rl__pod" href="' + link(sr, s) + '/listen">' + ICON_PHONES + "<span>" + esc(t("justListen")) + "</span></a>" : "") +
      '<a class="rl__pod" href="' + base + '">' + ICON_BOOK + "<span>" + esc(t("startReading")) + "</span></a></div>" +
      '<div class="rl__pdf">' + esc(t("pdfDownload")) + " " + editions(s).map(function (e) {
        return '<a href="' + esc(e.url) + '" download>' + ICON_DOWN + esc(e.label) + "</a>";
      }).join("") + "</div></section>";
  }

  function renderText(sr, s, start, startAt) {
    document.title = sessionName(s) + ": " + L(s, "title") + " — " + L(SITE, "name");
    readerCleanup = window.TextReader.render({
      main: main, lang: lang, series: sr, session: s,
      sessionTitle: sessionName(s) + " · " + L(s, "title"), seriesTitle: L(sr, "title"),
      backHref: link(sr, s), pdfHref: link(sr, s) + "/read", start: start, startAt: startAt
    });
  }

  function renderPodcast(sr, s) {
    document.title = sessionName(s) + ": " + L(s, "title") + " — " + L(SITE, "name");
    var i = sr.sessions.indexOf(s), nx = sr.sessions[i + 1];
    readerCleanup = window.Podcast.render({
      main: main, lang: lang, series: sr, session: s, siteName: L(SITE, "name"),
      sessionTitle: sessionName(s) + " · " + L(s, "title"), seriesTitle: L(sr, "title"),
      backHref: link(sr, s), readHref: link(sr, s) + "/text", nextHref: nx ? link(sr, nx) + "/listen" : "",
      poster: s.poster || s.image || ""
    });
  }

  function renderSession(sr, s) {
    document.title = sessionName(s) + ": " + L(s, "title") + " — " + L(SITE, "name");
    var videos = (s.videos || []).filter(function (v) { return v.youtube || v.file; });
    // a video narrated in the page language (lang: "tr") comes first
    videos = videos.filter(function (v) { return v.lang === lang; }).concat(videos.filter(function (v) { return v.lang !== lang; }));
    var card = textCard(sr, s);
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
    html += "</section>" + card + (card ? "" : listenHTML(s)) +
      '<div class="details"><section><h2>' + esc(t("about")) + "</h2><p>" + esc(L(s, "summary")) + "</p>" + readings(s) +
      (L(sr, "sources") ? '<p class="sources">' + esc(L(sr, "sources")) + "</p>" : "") + "</section>";
    if (s.pdf && !card) {
      var eds = editions(s);
      html += '<section class="pdf-panel" aria-labelledby="pdf-title">' +
        '<h2 id="pdf-title">' + esc(t("readPdf")) + "</h2>" +
        '<ul class="editions">' + eds.map(function (e, i) {
          return '<li class="edition">' +
            '<a class="edition__cover" href="' + link(sr, s) + "/read/" + e.id + '" aria-hidden="true" tabindex="-1">' +
              '<div class="pdf-panel__thumb" id="pdf-thumb-' + i + '"></div></a>' +
            '<div class="edition__text">' + edTags(e) +
              '<h3><a href="' + link(sr, s) + "/read/" + e.id + '">' + esc(e.label) + "</a></h3>" +
              '<p>' + esc(e.note) + "</p>" +
              '<div class="edition__actions"><a class="button button--solid button--small" href="' + link(sr, s) + "/read/" + e.id + '">' + ICON_PAGE + esc(t("read")) + "</a>" +
              '<a class="button button--small" href="' + esc(e.url) + '" download>' + ICON_DOWN + esc(t("download")) + "</a></div>" +
            "</div></li>";
        }).join("") + "</ul></section>";
    }
    main.innerHTML = html + "</div>";

    wireListen(sr, s);

    var slot = document.getElementById("player-slot");
    prepareYouTube(slot);
    slot.addEventListener("click", function (e) {
      var cover = e.target.closest(".player__cover");
      if (!cover) return;
      startYouTube(cover);
    });

    if (s.pdf && !card) editions(s).forEach(function (e, i) {
      var thumb = document.getElementById("pdf-thumb-" + i);
      if (thumb) loadPdf(e.url).then(function (doc) {
        if (document.body.contains(thumb)) return drawPage(doc, 1, thumb, 500);
      }).catch(function () { /* the links still work without the preview */ });
    });

    var buttons = main.querySelectorAll(".versions button");
    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener("click", function () {
        var ps = document.getElementById("player-slot");
        ps.innerHTML = playerHTML(s, videos[+b.getAttribute("data-i")]);
        prepareYouTube(ps);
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
    markMenu(parts[0]);
    if (!parts.length) renderHome();
    else if (window.ScriptureTools && ScriptureTools.has(parts)) {
      readerCleanup = ScriptureTools.render({ main: main, lang: lang, parts: parts, siteName: L(SITE, "name"), crumbs: crumbs });
    }
    else {
      var sr = SERIES.filter(function (x) { return x.id === parts[0]; })[0];
      if (!sr) notFound();
      else if (parts.length === 1) renderSeries(sr);
      else {
        var s = sr.sessions.filter(function (x) { return String(x.number) === parts[1]; })[0];
        if (!s) notFound();
        else if (parts[2] === "listen" && window.Podcast && audioTracks(s).length) renderPodcast(sr, s);
        else if (parts[2] === "text" && s.pdf && window.TextReader) renderText(sr, s, parts[3], parts[4]);
        else if (parts[2] === "read" && s.pdf) {
          // #/series/n/read[/edition][/page]; older links #/series/n/read/page still work
          var edId = parts[3] && !/^\d+$/.test(parts[3]) ? parts[3] : null;
          renderReader(sr, s, edId, edId ? parts[4] : parts[3]);
        }
        else {
          renderSession(sr, s);
          if (parts[2] === "watch") {
            var cv = document.querySelector(".player__cover");
            var pl = document.getElementById("player-slot");
            if (cv) cv.click();
            else { var vd = pl && pl.querySelector("video"); if (vd) { var pr = vd.play(); if (pr && pr.catch) pr.catch(function () {}); } }
          }
        }
      }
    }
    if (location.hash && !keepPlace) { main.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  }

  // the menu under the site name: Series, Explore, Ask AI (the last two are in tools.js)
  function markMenu(first) {
    var on = first === "explore" || first === "ask" ? first : "series";
    Array.prototype.forEach.call(document.querySelectorAll("#site-nav a"), function (a) {
      if (a.getAttribute("data-nav") === on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }

  // the parts of the page outside <main>, and the language switch
  function chrome() {
    document.documentElement.lang = lang;
    document.getElementById("site-tagline").textContent = L(SITE, "tagline") || "";
    document.getElementById("footer-text").textContent = L(SITE, "name") + t("footer");
    var skip = document.querySelector(".skip");
    if (skip) skip.textContent = t("skip");
    var nav = document.getElementById("site-nav");
    if (nav && window.ScriptureTools) {
      nav.hidden = false;
      nav.setAttribute("aria-label", t("menu"));
      Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
        var k = a.getAttribute("data-nav");
        a.textContent = k === "series" ? t("seriesTitle") : ScriptureTools.name(k, lang);
      });
    }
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
