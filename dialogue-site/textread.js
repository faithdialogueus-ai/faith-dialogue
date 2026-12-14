/*
  Phone-friendly reading view: the session text as large, single-column verses,
  with the audio reading below. While the audio plays, the verse being read is
  highlighted and the page follows it.

  Text + timings: read/<series>-<n>.json (made from the PDF sources; the "t"
  fields are [track, start, end] in seconds inside that track's mp3). Where a
  session also has Turkish readings (audio items with fileTr), the Turkish page
  plays those and follows the "tt" timings instead.
*/
(function () {
  "use strict";

  var TX = {
    en: {
      back: "Back to the session", backShort: "Session", full: "Full screen", fullExit: "Exit full screen", display: "Display", textSize: "Text size", page: "Page", dark: "Dark", light: "Light", lang: "Language", parts: "Parts", b: "Bible", q: "Qur’an", c: "Side by side", s: "Questions",
      only1: "English", both: "Both", only2: "Türkçe", follow: "Follow the reader", followShort: "Follow", smaller: "Smaller text", bigger: "Bigger text",
      theme: "Light or dark page", loading: "Loading the text…", failed: "The text could not be loaded.",
      play: "Play", pause: "Pause", prev: "Previous verse", next: "Next verse", speed: "Speed",
      readingEn: "English reading", backTo: "Back to the verse being read", tapHint: "Tap a verse to hear it.", tapShort: "Tap a verse", hint: "Tap any verse: the reading starts there and the verse lights up as it is read.", hintOk: "Got it",
      question: "Question {n}", pdf: "PDF editions", sources: "Sources",
      tracks: { bible: "Bible", quran: "Qur’an", compare: "Side by side & questions" }
    },
    tr: {
      back: "Oturuma dön", backShort: "Oturum", full: "Tam ekran", fullExit: "Tam ekrandan çık", display: "Görünüm", textSize: "Yazı boyutu", page: "Sayfa", dark: "Koyu", light: "Açık", lang: "Dil", parts: "Bölümler", b: "Kitab-ı Mukaddes", q: "Kur’an", c: "Karşılaştırma", s: "Sorular",
      only1: "Türkçe", both: "İki dil", only2: "English", follow: "Okuyucuyu takip et", followShort: "Takip", smaller: "Yazıyı küçült", bigger: "Yazıyı büyüt",
      theme: "Açık ya da koyu sayfa", loading: "Metin yükleniyor…", failed: "Metin yüklenemedi.",
      play: "Oynat", pause: "Duraklat", prev: "Önceki ayet", next: "Sonraki ayet", speed: "Hız",
      readingEn: "İngilizce", backTo: "Okunan ayete dön", tapHint: "Dinlemek için bir ayete dokunun.", tapShort: "Bir ayete dokunun", hint: "Herhangi bir ayete dokunun: okuma oradan başlar, okunan ayet ışıklanır.", hintOk: "Anladım",
      question: "{n}. Soru", pdf: "PDF sürümleri", sources: "Kaynaklar",
      tracks: { bible: "Kitab-ı Mukaddes", quran: "Kur’an", compare: "Karşılaştırma ve sorular" }
    }
  };
  var TRACK_OF = { b: "bible", q: "quran", c: "compare", s: "compare" };
  var SIZES = [17, 19, 21, 24, 27, 30];
  var SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    return Math.floor(sec / 60) + ":" + ("0" + (sec % 60)).slice(-2);
  }

  var ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zM19 5v14L9 12z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM5 5v14l10-7z" fill="currentColor"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    full: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    unfull: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v13M6 12l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  var cache = {};
  function load(url) {
    if (!cache[url]) {
      cache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
      cache[url].catch(function () { delete cache[url]; });
    }
    return cache[url];
  }

  /* ctx: { main, lang, series, session, sessionTitle, seriesTitle, backHref, pdfHref, setTitle } */
  function render(ctx) {
    var lang = ctx.lang === "tr" ? "tr" : "en";
    var T = TX[lang];
    var other = lang === "tr" ? "en" : "tr";
    var s = ctx.session;
    var url = "read/" + ctx.series.id + "-" + s.number + ".json";
    var files = {};
    var trAudio = lang === "tr" && (s.audio || []).some(function (a) { return a.fileTr; });
    (s.audio || []).forEach(function (a) {
      var m = /-(bible|quran|compare)\.mp3$/.exec(a.file || "");
      if (m) files[m[1]] = trAudio && a.fileTr ? a.fileTr : a.file;
    });

    var show = store("textShow") || "both";           // one | both | other
    var size = +store("textSize"); if (SIZES.indexOf(size) < 0) size = SIZES[1];
    var light = store("textTheme") === "light";
    var follow = store("textFollow") !== "off";
    var rate = parseFloat(store("audioRate")); if (SPEEDS.indexOf(rate) < 0) rate = 1;

    document.body.classList.add("textmode");
    ctx.main.innerHTML =
      '<div class="tr-view" data-show="' + show + '"' + (light ? ' data-theme="light"' : "") + ' style="--tsize:' + size + 'px">' +
        '<div class="tr-head">' +
        '<header class="tr-top">' +
          '<a class="tr-backpill" href="' + esc(ctx.backHref) + '" aria-label="' + esc(T.back) + '">' + ICON.back + "<span>" + esc(T.backShort) + "</span></a>" +
          '<div class="tr-title"><h1>' + esc(ctx.sessionTitle) + "</h1><p>" + esc(ctx.seriesTitle) + "</p></div>" +
          '<button type="button" class="tr-fs" data-act="full" aria-label="' + esc(T.full) + '">' + ICON.full + "</button>" +
          '<button type="button" class="tr-aa" data-act="menu" aria-expanded="false" aria-label="' + esc(T.display) + '">A<small>a</small></button>' +
          '<div class="tr-pop" hidden>' +
            '<p class="tr-pop__l">' + esc(T.textSize) + "</p>" +
            '<div class="tr-pop__size"><button type="button" data-act="smaller" aria-label="' + esc(T.smaller) + '">A−</button>' +
              '<span class="tr-pop__prev">Aa</span>' +
              '<button type="button" data-act="bigger" aria-label="' + esc(T.bigger) + '">A+</button></div>' +
            '<p class="tr-pop__l">' + esc(T.page) + "</p>" +
            '<div class="tr-pop__seg"><button type="button" data-act="dark">' + esc(T.dark) + '</button><button type="button" data-act="light">' + ICON.sun + esc(T.light) + "</button></div>" +
          "</div>" +
        "</header>" +
        '<nav class="tr-tabs" aria-label="' + esc(T.parts) + '"></nav>' +
        '<div class="tr-tools">' +
          '<div class="tr-seg" role="group" aria-label="' + esc(T.lang) + '">' +
            '<button type="button" data-show="one">' + esc(T.only1) + "</button>" +
            '<button type="button" data-show="both">' + esc(T.both) + "</button>" +
            '<button type="button" data-show="other">' + esc(T.only2) + "</button>" +
          "</div>" +
        "</div>" +
        "</div>" +
        '<div class="tr-body" lang="' + lang + '"><p class="tr-loading">' + esc(T.loading) + "</p></div>" +
        '<button type="button" class="tr-fsexit" data-act="full" aria-label="' + esc(T.fullExit) + '">' + ICON.unfull + "</button>" +
        '<button type="button" class="tr-return" hidden>' + ICON.down + esc(T.backTo) + "</button>" +
        '<div class="tr-player rp" hidden>' +
          '<div class="rp-head">' +
            '<div class="rp-now"><span class="rp-kick"><i class="rp-dot"></i><span class="rp-track"></span></span><b class="rp-label"></b></div>' +
            '<span class="rp-time"></span>' +
          "</div>" +
          '<div class="tr-prog rp-prog"><i></i></div>' +
          '<div class="rp-row">' +
            '<div class="rp-ctl">' +
              '<button type="button" class="tr-ic rp-ic" data-act="prev" aria-label="' + esc(T.prev) + '">' + ICON.prev + "</button>" +
              '<button type="button" class="tr-play rp-play" data-act="play" aria-label="' + esc(T.play) + '">' + ICON.play + "</button>" +
              '<button type="button" class="tr-ic rp-ic" data-act="next" aria-label="' + esc(T.next) + '">' + ICON.next + "</button>" +
            "</div>" +
            '<div class="rp-side">' +
              '<label class="tr-follow rp-follow"><span class="rp-follow__t">' + esc(T.follow) + '</span><input type="checkbox"' + (follow ? " checked" : "") + '><span class="tr-sw rp-sw" aria-hidden="true"></span></label>' +
              '<div class="tr-spds rp-spds" role="group" aria-label="' + esc(T.speed) + '">' + SPEEDS.map(function (v) {
                return '<button type="button" data-speed="' + v + '" aria-pressed="' + (v === rate) + '">' + v + '<span class="rp-x">×</span></button>';
              }).join("") + "</div>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<audio preload="none"></audio>' +
      "</div>";

    var view = ctx.main.querySelector(".tr-view");
    var body = view.querySelector(".tr-body");
    var tabs = view.querySelector(".tr-tabs");
    var player = view.querySelector(".tr-player");
    var audio = view.querySelector("audio");
    var bar = player.querySelector(".tr-prog i");
    var info = player.querySelector(".rp-label");
    var infoTrack = player.querySelector(".rp-track");
    var infoTime = player.querySelector(".rp-time");
    var playBtn = player.querySelector(".tr-play");
    var retBtn = view.querySelector(".tr-return");
    var followBox = player.querySelector(".tr-follow input");

    function setFull(on) {
      view.classList.toggle("tr-full", on);
      document.body.classList.toggle("tr-fullbody", on);
      var d = document, el = d.documentElement;
      try {
        if (on && !d.fullscreenElement && !d.webkitFullscreenElement) {
          var r = (el.requestFullscreen || el.webkitRequestFullscreen || function () {}).call(el);
          if (r && r.catch) r.catch(function () {});
        } else if (!on && (d.fullscreenElement || d.webkitFullscreenElement)) {
          var x = (d.exitFullscreen || d.webkitExitFullscreen || function () {}).call(d);
          if (x && x.catch) x.catch(function () {});
        }
      } catch (e) {}
    }
    function onFsChange() {
      if (!document.fullscreenElement && !document.webkitFullscreenElement && view.classList.contains("tr-full")) setFull(false);
    }
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);
    function markPop() {
      var d = view.querySelector('.tr-pop [data-act="dark"]'), l = view.querySelector('.tr-pop [data-act="light"]');
      if (d) { d.setAttribute("aria-pressed", String(!light)); l.setAttribute("aria-pressed", String(light)); }
      var sm = view.querySelector('.tr-pop [data-act="smaller"]'), bg = view.querySelector('.tr-pop [data-act="bigger"]');
      if (sm) { sm.disabled = size === SIZES[0]; bg.disabled = size === SIZES[SIZES.length - 1]; }
    }
    document.addEventListener("click", function (e) {
      var pop = view.querySelector(".tr-pop");
      if (pop && !pop.hidden && !e.target.closest(".tr-pop, .tr-aa")) { pop.hidden = true; view.querySelector(".tr-aa").setAttribute("aria-expanded", "false"); }
    });
    function mark() {
      Array.prototype.forEach.call(view.querySelectorAll(".tr-seg button"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-show") === show));
      });
    }
    mark();

    // ---------- text ----------
    function two(en, tr, cls) {
      var a = lang === "tr" ? tr : en, b = lang === "tr" ? en : tr;
      if (a === b || !b) return '<p class="' + cls + ' l1 same">' + esc(a) + "</p>";
      return '<p class="' + cls + ' l1" lang="' + lang + '">' + esc(a) + '</p><p class="' + cls + ' l2" lang="' + other + '">' + esc(b) + "</p>";
    }
    function pair(p) { return p ? two(p[0], p[1] || p[0], "tr-h") : ""; }

    var items = [];   // timed items, in reading order per track: {el, track, start, end, label}
    function timed(t, label) {
      if (!t) return "";
      items.push({ track: { b: "bible", q: "quran", c: "compare" }[t[0]] || t[0], start: t[1], end: t[2], label: label });
      return ' data-i="' + (items.length - 1) + '"';
    }

    function useTr(o) {   // Turkish readings: their timings are kept in "tt"
      if (Array.isArray(o)) { o.forEach(useTr); return; }
      if (!o || typeof o !== "object") return;
      if (o.tt) o.t = o.tt;
      Object.keys(o).forEach(function (k) { if (k !== "t" && k !== "tt") useTr(o[k]); });
    }
    function build(doc) {
      if (trAudio) { doc = JSON.parse(JSON.stringify(doc)); useTr(doc.blocks); }
      var h = "", partsSeen = [], secLabel = "", curPart = "x";
      doc.blocks.forEach(function (b) {
        if (b.k === "part") {
          curPart = b.p;
          if (TRACK_OF[b.p] && partsSeen.indexOf(b.p) < 0) partsSeen.push(b.p);
          h += '<section class="tr-part tr-part--' + b.p + '" id="tr-part-' + b.p + '"' + timed(b.t, T[b.p] || T.s) + "><h2>" +
            esc(lang === "tr" ? (b.tr || b.en) : b.en.replace(/^Part [IVX]+ · /, "")) .replace(/^([IVX]+\. Bölüm) · /, "") + "</h2></section>";
        } else if (b.k === "sec") {
          var en = b.en.split(" · "), tr = b.tr.split(" · ");
          secLabel = "";
          (lang === "tr" ? tr : en).forEach(function (x) { if (!secLabel && /\d+:\d+/.test(x)) secLabel = x.replace(/\s*\d+:\d+.*$/, ""); });
          h += '<div class="tr-sec tr-sec--' + b.p + '"' + timed(b.t, (lang === "tr" ? tr : en).join(" · ")) + ">" +
            '<h3 lang="' + lang + '">' + esc((lang === "tr" ? tr : en)[0]) + "</h3>" +
            '<p class="l1">' + esc((lang === "tr" ? tr : en).slice(1).join(" · ")) + "</p>" +
            '<p class="l2" lang="' + other + '">' + esc((lang === "tr" ? en : tr).join(" · ")) + "</p></div>";
        } else if (b.k === "tab") {
          var hdr = b.hdr || [];
          h += '<p class="tr-src">' + esc(lang === "tr" ? (hdr[2] || "") : (hdr[1] || "")) + '<span class="l2"> · ' + esc(lang === "tr" ? (hdr[1] || "") : (hdr[2] || "")) + "</span></p>";
          b.rows.forEach(function (r) {
            h += '<div class="tr-v tr-v--' + b.p + '"' + timed(r.t, /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(r.n) || !secLabel ? r.n : secLabel + " " + r.n) + '><span class="tr-n">' + esc(r.n) + '<i class="tr-pl" aria-hidden="true">' + ICON.play + "</i></span><div>" + two(r.en, r.tr, "tr-t") + "</div></div>";
          });
        } else if (b.k === "cmp") {
          h += '<div class="tr-cmp">';
          b.rows.forEach(function (r) {
            h += '<article class="tr-card tr-cmpcard"' + timed(r.t, lang === "tr" ? r.tr[0] : r.en[0]) + ">" + two(r.en[0], r.tr[0], "tr-card__h") +
              '<div class="tr-card__col tr-card__col--b"><span class="tr-lab">' + esc(TX[lang].b) + "</span>" + two(r.en[1], r.tr[1], "tr-t") + "</div>" +
              '<div class="tr-card__col tr-card__col--q"><span class="tr-lab">' + esc(TX[lang].q) + "</span>" + two(r.en[2], r.tr[2], "tr-t") + "</div></article>";
          });
          if (b.note) h += '<div class="tr-note">' + two(b.note[0], b.note[1], "tr-t") + "</div>";
          h += "</div>";
        } else if (b.k === "voices") {
          h += '<div class="tr-voices"><h3' + timed(b.t, b.title[lang === "tr" ? 1 : 0]) + ">" + esc(b.title[lang === "tr" ? 1 : 0] || b.title[0]) + "</h3>";
          b.v.forEach(function (v) {
            h += '<article class="tr-card tr-voice"' + timed(v.t, v.h[lang === "tr" ? 1 : 0]) + ">" + pair(v.h) + two(v.en, v.tr, "tr-t") + "</article>";
          });
          h += "</div>";
        } else if (b.k === "qs") {
          b.q.forEach(function (q, i) {
            var lab = T.question.replace("{n}", i + 1);
            h += '<div class="tr-q"' + timed(q.t, lab) + '><span class="tr-qn">' + (i + 1) + "</span><div>" + two(q.en, q.tr, "tr-t") + "</div></div>";
          });
        } else if (b.k === "note") {
          h += '<aside class="tr-note">' + pair(b.h) + two(b.en, b.tr, "tr-t") + "</aside>";
        }
      });
      h += '<footer class="tr-foot">' +
        (ctx.pdfHref ? '<a class="button button--small" href="' + esc(ctx.pdfHref) + '">' + esc(T.pdf) + "</a>" : "") +
        (doc.sources && doc.sources.length ? "<h4>" + esc(T.sources) + "</h4><p>" + doc.sources.map(function (x) {
          return esc(x.replace(/<\/?i>/g, "")).replace(/&amp;amp;/g, "&amp;");
        }).join("<br>") + "</p>" : "") + "</footer>";
      if (store("textHint") !== "seen" && items.some(function (it) { return files[it.track]; })) {
        h = '<div class="tr-hint"><span class="tr-hint__ic">' + ICON.play + "</span><p>" + esc(T.hint) + '</p><button type="button" data-act="hint">' + esc(T.hintOk) + "</button></div>" + h;
      }
      body.innerHTML = h;
      tabs.innerHTML = partsSeen.map(function (p) {
        return '<a href="#tr-part-' + p + '" data-p="' + p + '" class="tr-tab tr-tab--' + p + '">' + esc(T[p]) + "</a>";
      }).join("");
      items.forEach(function (it, i) { it.el = body.querySelector('[data-i="' + i + '"]'); });
      var hasAudio = items.some(function (it) { return files[it.track]; });
      if (hasAudio) {
        player.hidden = false; view.classList.add("has-player");
        setTrack(items.filter(function (it) { return files[it.track]; })[0].track);
        setInfo(null);
      }
      watchParts();
      if (ctx.start && files[ctx.start]) {
        var firstIt = items.filter(function (it) { return it.track === ctx.start; })[0];
        if (firstIt) {
          var part = { bible: "b", quran: "q", compare: "c" }[ctx.start];
          var pel = document.getElementById("tr-part-" + part);
          if (pel) window.scrollTo(0, pel.getBoundingClientRect().top + window.scrollY - offsetTop() + 2);
          var at = parseFloat(ctx.startAt);
          if (at > 0) {
            // coming from the listen screen: resume at the start of the verse being heard
            var hit = null;
            items.forEach(function (it) { if (it.track === ctx.start && it.el && it.start <= at + 0.05 && (!hit || it.start >= hit.start)) hit = it; });
            if (hit) { seekTo(hit); if (hit.el) scrollToItem(hit.el); return; }
          }
          setTrack(ctx.start); audio.currentTime = 0; play();
        }
      }
    }

    // ---------- tabs follow the scroll ----------
    var partObserver = null;   // set once the text is built
    function watchParts() { partObserver = true; onScroll(); }
    function onScroll() {
      if (!partObserver) return;
      var secs = body.querySelectorAll(".tr-part"), cur = null;
      Array.prototype.forEach.call(secs, function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.35) cur = el.id.replace("tr-part-", "");
      });
      if (!cur && secs[0]) cur = secs[0].id.replace("tr-part-", "");
      Array.prototype.forEach.call(tabs.querySelectorAll("a"), function (a) { a.classList.toggle("on", a.getAttribute("data-p") === cur); });
      if (cur && audio.paused && TRACK_OF[cur] && files[TRACK_OF[cur]] && TRACK_OF[cur] !== track) { setTrack(TRACK_OF[cur]); setInfo(null); }
    }
    tabs.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-p]"); if (!a) return;
      e.preventDefault();
      var el = document.getElementById("tr-part-" + a.getAttribute("data-p"));
      if (el) { userScrolled(); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offsetTop() + 2, behavior: "smooth" }); }
    });
    function offsetTop() {
      var head = view.querySelector(".tr-head");
      return (head ? head.offsetHeight : 0) + 8;
    }

    // ---------- audio + highlight ----------
    var track = null, current = -1, following = true;
    function setTrack(k) {
      if (track === k) return;
      track = k; current = -1; bar.style.width = "0%";
      audio.src = files[k];
      audio.defaultPlaybackRate = rate; audio.playbackRate = rate;
      clearMarks();
    }
    function clearMarks() {
      Array.prototype.forEach.call(body.querySelectorAll(".now, .done"), function (el) { el.classList.remove("now", "done"); });
    }
    function setInfo(it) {
      player.setAttribute("data-track", track || "");
      infoTrack.textContent = TX[lang].tracks[track] + (lang === "tr" && !trAudio ? " · " + T.readingEn : "");
      info.textContent = it ? withBook(it) : TX[lang].tracks[track];
      if (!it && audio.paused && !audio.currentTime) { infoTime.textContent = T.tapShort; infoTime.classList.add("hint"); return; }
      infoTime.classList.remove("hint");
      infoTime.textContent = fmt(audio.currentTime) + (audio.duration ? " / " + fmt(audio.duration) : "");
    }
    // "13:17" alone says little: put the book in front ("Mısır’dan Çıkış 13:17")
    function withBook(it) {
      if (!it.el || /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(it.label)) return it.label;
      for (var el = it.el.previousElementSibling, n = 0; el && n < 200; el = el.previousElementSibling, n++) {
        if (el.classList.contains("tr-src")) {
          var t = el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild.nodeValue : "";
          var book = t.split(" · ")[0].trim();
          return book ? book + " " + it.label : it.label;
        }
        if (el.classList.contains("tr-part")) break;
      }
      return it.label;
    }
    function trackItems() { return items.filter(function (it) { return it.track === track; }); }
    function find(time) {
      var list = trackItems(), hit = -1;
      for (var i = 0; i < list.length; i++) { if (list[i].start <= time + 0.05) hit = items.indexOf(list[i]); else break; }
      return hit;
    }
    function highlight(force) {
      var i = find(audio.currentTime);
      bar.style.width = (audio.duration ? 100 * audio.currentTime / audio.duration : 0) + "%";
      if (i !== current || force) {
        if (items[current] && items[current].el) { items[current].el.classList.remove("now"); }
        current = i;
        trackItems().forEach(function (it) {
          if (!it.el) return;
          it.el.classList.toggle("done", !audio.paused && it.start < (items[i] ? items[i].start : -1));
        });
        var it = items[i];
        if (it && it.el) {
          it.el.classList.add("now");
          if (follow && following && !audio.paused) scrollToItem(it.el);
        }
      }
      setInfo(items[current]);
    }
    function scrollToItem(el) {
      var r = el.getBoundingClientRect();
      var top = offsetTop(), bottom = window.innerHeight - (player.offsetHeight || 0) - 12;
      var target = r.height > (bottom - top) * 0.8 ? top + 8 : top + (bottom - top - r.height) * 0.3;
      if (r.top >= top && r.bottom <= bottom && Math.abs(r.top - target) < (bottom - top) * 0.35) return;
      var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: window.scrollY + r.top - target, behavior: reduce ? "auto" : "smooth" });
    }
    function userScrolled() {
      if (audio.paused || !follow) return;
      following = false;
      retBtn.hidden = false;
    }
    window.addEventListener("wheel", userScrolled, { passive: true });
    window.addEventListener("touchmove", userScrolled, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    retBtn.addEventListener("click", function () {
      following = true; retBtn.hidden = true;
      if (items[current] && items[current].el) scrollToItem(items[current].el);
    });

    var raf = 0;
    function tick() { highlight(false); raf = audio.paused ? 0 : requestAnimationFrame(tick); }
    audio.addEventListener("play", function () {
      playBtn.innerHTML = ICON.pause; playBtn.setAttribute("aria-label", T.pause);
      view.classList.add("playing"); following = true; retBtn.hidden = true;
      if (!raf) raf = requestAnimationFrame(tick);
      describe();
    });
    audio.addEventListener("pause", function () {
      playBtn.innerHTML = ICON.play; playBtn.setAttribute("aria-label", T.play);
      view.classList.remove("playing"); retBtn.hidden = true;
      highlight(true);
    });
    audio.addEventListener("ended", function () {
      // go on to the next part's reading
      var order = ["bible", "quran", "compare"].filter(function (k) { return files[k]; });
      var nxt = order[order.indexOf(track) + 1];
      if (nxt) { setTrack(nxt); play(); }
    });
    audio.addEventListener("loadedmetadata", function () { audio.playbackRate = rate; setInfo(items[current]); });
    audio.addEventListener("seeked", function () { highlight(true); });

    function describe() {
      if (!("mediaSession" in navigator) || !window.MediaMetadata) return;
      try {
        navigator.mediaSession.metadata = new MediaMetadata({ title: TX[lang].tracks[track] + " — " + ctx.sessionTitle, album: ctx.seriesTitle });
      } catch (e) {}
    }
    function play() { var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
    function hideHint() {
      store("textHint", "seen");
      var el = body.querySelector(".tr-hint"); if (el) el.parentNode.removeChild(el);
    }
    function seekTo(it) {
      hideHint();
      if (!it || !files[it.track]) return;
      setTrack(it.track);
      var go = function () { audio.currentTime = it.start + 0.01; following = true; retBtn.hidden = true; play(); highlight(true); };
      if (audio.readyState >= 1) go();
      else { audio.addEventListener("loadedmetadata", function once() { audio.removeEventListener("loadedmetadata", once); go(); }); audio.load(); }
    }
    function step(d) {
      var list = trackItems(), idx = list.indexOf(items[current]);
      if (d < 0 && items[current] && audio.currentTime - items[current].start > 2) { seekTo(items[current]); return; }
      var nxt = list[Math.max(0, Math.min(list.length - 1, idx + d))];
      if (nxt) seekTo(nxt);
    }

    body.addEventListener("click", function (e) {
      if (e.target.closest("a, button")) return;
      var el = e.target.closest("[data-i]");
      if (!el || (window.getSelection && String(window.getSelection()).length)) return;
      seekTo(items[+el.getAttribute("data-i")]);
    });
    player.querySelector(".tr-prog").addEventListener("click", function (e) {
      if (!audio.duration) return;
      var r = this.getBoundingClientRect();
      audio.currentTime = audio.duration * (e.clientX - r.left) / r.width;
    });

    view.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var act = b.getAttribute("data-act"), sh = b.getAttribute("data-show"), sp = b.getAttribute("data-speed");
      if (sp) {
        rate = +sp; audio.defaultPlaybackRate = rate; audio.playbackRate = rate; store("audioRate", String(rate));
        Array.prototype.forEach.call(view.querySelectorAll(".tr-spds button"), function (x) { x.setAttribute("aria-pressed", String(+x.getAttribute("data-speed") === rate)); });
      } else if (sh) { show = sh; store("textShow", sh); view.setAttribute("data-show", sh); mark(); }
      else if (act === "smaller" || act === "bigger") {
        var i = SIZES.indexOf(size) + (act === "bigger" ? 1 : -1);
        size = SIZES[Math.max(0, Math.min(SIZES.length - 1, i))];
        store("textSize", String(size)); view.style.setProperty("--tsize", size + "px"); markPop();
      } else if (act === "hint") {
        hideHint();
      } else if (act === "full") {
        setFull(!view.classList.contains("tr-full"));
      } else if (act === "menu") {
        var pop = view.querySelector(".tr-pop"); pop.hidden = !pop.hidden; b.setAttribute("aria-expanded", String(!pop.hidden)); markPop();
      } else if (act === "theme" || act === "dark" || act === "light") {
        light = act === "theme" ? !light : act === "light"; store("textTheme", light ? "light" : "dark");
        if (light) view.setAttribute("data-theme", "light"); else view.removeAttribute("data-theme");
        markPop();
      } else if (act === "play") {
        if (!audio.paused) { audio.pause(); return; }
        if (current < 0 || audio.currentTime === 0) {
          // start at the first verse on screen in this part
          var list = trackItems(), first = null, top = offsetTop();
          for (var k = 0; k < list.length; k++) {
            if (list[k].el && list[k].el.getBoundingClientRect().bottom > top) { first = list[k]; break; }
          }
          if (first && list.indexOf(first) > 0) { seekTo(first); return; }
        }
        play();
      } else if (act === "prev") step(-1);
      else if (act === "next") step(1);
      else if (act === "speed") {
        rate = SPEEDS[(SPEEDS.indexOf(rate) + 1) % SPEEDS.length];
        audio.defaultPlaybackRate = rate; audio.playbackRate = rate; store("audioRate", String(rate));
        b.textContent = rate + "×";
      }
    });
    followBox.addEventListener("change", function () {
      follow = followBox.checked; store("textFollow", follow ? "on" : "off");
      view.classList.toggle("nofollow", !follow);
      if (follow) { following = true; retBtn.hidden = true; if (items[current] && items[current].el && !audio.paused) scrollToItem(items[current].el); }
    });
    view.classList.toggle("nofollow", !follow);

    load(url).then(build).catch(function () {
      body.innerHTML = '<p class="tr-loading">' + esc(T.failed) + (ctx.pdfHref ? ' <a href="' + esc(ctx.pdfHref) + '">' + esc(T.pdf) + "</a>" : "") + "</p>";
    });

    return function cleanup() {
      audio.pause();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("wheel", userScrolled);
      window.removeEventListener("touchmove", userScrolled);
      window.removeEventListener("scroll", onScroll);
      document.body.classList.remove("textmode");
      if (view.classList.contains("tr-full")) setFull(false);
      document.removeEventListener("fullscreenchange", onFsChange);
      document.removeEventListener("webkitfullscreenchange", onFsChange);
    };
  }

  window.TextReader = { render: render };
})();
