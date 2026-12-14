/*
  "Just listen": a podcast-style player for one session. The three readings
  (Bible, Qur'an, side by side & questions) play back to back as one episode,
  keep playing with the screen locked, and show on the lock screen with
  play / pause / skip controls (Media Session).
*/
(function () {
  "use strict";

  var TX = {
    en: {
      back: "Back to the session", listen: "Just listen", english: "English reading",
      play: "Play", pause: "Pause", back15: "Back 15 seconds", fwd15: "Forward 15 seconds",
      prev: "Previous part", next: "Next part", speed: "Speed", parts: "Parts", partsHint: "Tap a part to jump to it", nowPlaying: "Now playing", paused: "Paused",
      nextSession: "Next session", readAlong: "Read along", nowPart: "Part", of: "of",
      tracks: { bible: "Bible", quran: "Qur’an", compare: "Side by side & questions" }
    },
    tr: {
      back: "Oturuma dön", listen: "Sadece dinle", english: "İngilizce okuma", turkish: "Türkçe okuma",
      play: "Oynat", pause: "Duraklat", back15: "15 saniye geri", fwd15: "15 saniye ileri",
      prev: "Önceki bölüm", next: "Sonraki bölüm", speed: "Hız", parts: "Bölümler", partsHint: "Geçmek istediğiniz bölüme dokunun", nowPlaying: "Şimdi çalıyor", paused: "Duraklatıldı",
      nextSession: "Sonraki oturum", readAlong: "Metinle birlikte oku", nowPart: "Bölüm", of: "/",
      tracks: { bible: "Kitab-ı Mukaddes", quran: "Kur’an", compare: "Karşılaştırma ve sorular" }
    }
  };
  var SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];
  var ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    r15: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M4 3.5v4h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="15.2" text-anchor="middle" font-size="7" font-family="sans-serif" font-weight="700" fill="currentColor">15</text></svg>',
    f15: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M20 3.5v4h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="15.2" text-anchor="middle" font-size="7" font-family="sans-serif" font-weight="700" fill="currentColor">15</text></svg>',
    headphones: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="13" width="4.5" height="7" rx="1.6" fill="currentColor"/><rect x="16.5" y="13" width="4.5" height="7" rx="1.6" fill="currentColor"/></svg>'
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmt(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    return Math.floor(sec / 60) + ":" + ("0" + (sec % 60)).slice(-2);
  }
  function parseLen(x) {
    var m = /^(\d+):(\d+)$/.exec(x || "");
    return m ? (+m[1]) * 60 + (+m[2]) : 0;
  }

  /* ctx: { main, lang, series, session, sessionTitle, seriesTitle, backHref, readHref, nextHref, poster } */
  function render(ctx) {
    var lang = ctx.lang === "tr" ? "tr" : "en", T = TX[lang], s = ctx.session;
    var parts = [];
    // the Turkish page plays the Turkish readings where they exist (fileTr, lengthTr)
    var trAudio = lang === "tr" && (s.audio || []).some(function (a) { return a.fileTr; });
    (s.audio || []).forEach(function (a) {
      var m = /-(bible|quran|compare)\.mp3$/.exec(a.file || "");
      var tr = trAudio && a.fileTr;
      if (m) parts.push({ k: m[1], file: tr ? a.fileTr : a.file, len: parseLen(tr ? a.lengthTr : a.length), label: T.tracks[m[1]] });
    });
    var rate = 1; try { var r = parseFloat(localStorage.getItem("audioRate")); if (SPEEDS.indexOf(r) >= 0) rate = r; } catch (e) {}
    var total = parts.reduce(function (n, p) { return n + p.len; }, 0);

    document.body.classList.add("textmode");
    ctx.main.innerHTML =
      '<div class="pc">' +
        '<header class="pc-top"><a class="pc-backlink" href="' + esc(ctx.backHref) + '">' + ICON.back + esc(T.back) + "</a></header>" +
        '<div class="pc-art">' + (ctx.poster ? '<img src="' + esc(ctx.poster) + '" alt="">' : "") + "</div>" +
        '<div class="pc-meta"><h1>' + esc(ctx.sessionTitle) + "</h1><p>" + esc(ctx.seriesTitle) + "</p>" +
          (lang === "tr" ? '<p class="pc-note">' + esc(trAudio ? T.turkish : T.english) + " · " + fmt(total) + "</p>" : '<p class="pc-note">' + fmt(total) + "</p>") + "</div>" +
        '<div class="pc-bar">' +
          '<div class="pc-now"><span class="pc-now__k">' + esc(T.nowPart) + '</span><span class="pc-part"></span><span class="pc-of"></span></div>' +
          '<div class="pc-track">' + parts.map(function (p, i) {
            return '<span class="pc-seg-p" data-seg="' + i + '" style="flex:' + (p.len || 1) + ' 1 0"><i class="pc-seg-f"></i></span>';
          }).join("") + "</div>" +
          '<div class="pc-times"><span class="pc-cur">0:00</span><span class="pc-dur">' + fmt(total) + "</span></div></div>" +
        '<div class="pc-ctrl">' +
          '<button type="button" class="pc-sm" data-act="r15" aria-label="' + esc(T.back15) + '">' + ICON.r15 + "</button>" +
          '<button type="button" class="pc-play" data-act="play" aria-label="' + esc(T.play) + '">' + ICON.play + "</button>" +
          '<button type="button" class="pc-sm" data-act="f15" aria-label="' + esc(T.fwd15) + '">' + ICON.f15 + "</button>" +
        "</div>" +
        '<div class="pc-speeds" role="group" aria-label="' + esc(T.speed) + '"><span class="pc-sl">' + esc(T.speed) + '</span><div class="pc-seg">' +
          SPEEDS.map(function (v) { return '<button type="button" data-speed="' + v + '" class="pc-sp' + (v === rate ? " on" : "") + '" aria-pressed="' + (v === rate) + '">' + v + "×</button>"; }).join("") +
        "</div></div>" +
        '<h2 class="pc-h">' + esc(T.parts) + '<span>' + esc(T.partsHint) + "</span></h2>" +
        '<ol class="pc-parts" aria-label="' + esc(T.parts) + '">' + parts.map(function (p, i) {
          return '<li><button type="button" data-part="' + i + '" class="pc-p pc-p--' + p.k + '"><span class="pc-num">' + (i + 1) + '</span>' +
            '<span class="pc-pl">' + esc(p.label) + '<small><span class="pc-st"></span>' + fmt(p.len) + "</small></span>" +
            '<span class="pc-go">' + ICON.play + '<span class="pc-eq"><i></i><i></i><i></i></span></span></button></li>';
        }).join("") + "</ol>" +
        '<a class="pc-link" href="' + esc(ctx.readHref) + '">' + esc(T.readAlong) + " →</a>" +
        (ctx.nextHref ? '<a class="pc-next" href="' + esc(ctx.nextHref) + '">' + esc(T.nextSession) + " →</a>" : "") +
        '<audio preload="none"></audio>' +
      "</div>";

    var view = ctx.main.querySelector(".pc"), audio = view.querySelector("audio");
    var playBtn = view.querySelector(".pc-play"), segs = view.querySelectorAll(".pc-seg-p");
    var curEl = view.querySelector(".pc-cur"), partEl = view.querySelector(".pc-part");
    var cur = 0;
    function offset(i) { var n = 0; for (var k = 0; k < i; k++) n += parts[k].len; return n; }
    function load(i, at, go) {
      cur = i; audio.src = parts[i].file; audio.defaultPlaybackRate = rate; audio.playbackRate = rate;
      var seek = function () { if (at) audio.currentTime = at; if (go) play(); };
      audio.addEventListener("loadedmetadata", function once() { audio.removeEventListener("loadedmetadata", once); audio.playbackRate = rate; seek(); });
      audio.load();
      mark(); meta();
    }
    function play() { var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
    function mark() {
      Array.prototype.forEach.call(view.querySelectorAll(".pc-p"), function (b) {
        var on = +b.getAttribute("data-part") === cur;
        b.classList.toggle("on", on);
        b.querySelector(".pc-st").textContent = on && audio.src ? (audio.paused ? T.paused : T.nowPlaying) + " · " : "";
      });
      partEl.textContent = parts[cur] ? parts[cur].label : "";
      view.querySelector(".pc-of").textContent = parts.length > 1 ? (cur + 1) + " " + T.of + " " + parts.length : "";
      Array.prototype.forEach.call(segs, function (g, i) { g.classList.toggle("on", i === cur); });
      update();
    }
    function update() {
      var t = offset(cur) + (audio.currentTime || 0);
      Array.prototype.forEach.call(segs, function (g, i) {
        var f = i < cur ? 1 : i > cur ? 0 : (parts[i].len ? Math.min(1, (audio.currentTime || 0) / parts[i].len) : 0);
        g.firstChild.style.width = (100 * f) + "%";
      });
      curEl.textContent = fmt(t);
      if ("mediaSession" in navigator && navigator.mediaSession.setPositionState && audio.duration) {
        try { navigator.mediaSession.setPositionState({ duration: audio.duration, playbackRate: audio.playbackRate, position: audio.currentTime }); } catch (e) {}
      }
    }
    function meta() {
      if (!("mediaSession" in navigator) || !window.MediaMetadata) return;
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: parts[cur].label + " — " + ctx.sessionTitle, artist: ctx.siteName || "", album: ctx.seriesTitle,
          artwork: ctx.poster ? [{ src: new URL(ctx.poster, location.href).href, sizes: "1280x720", type: "image/jpeg" }] : []
        });
      } catch (e) {}
    }
    function jump(sec) {
      var t = (audio.currentTime || 0) + sec;
      if (t < 0 && cur > 0) { var prevLen = parts[cur - 1].len; load(cur - 1, Math.max(0, prevLen + t), !audio.paused); return; }
      if (audio.duration && t > audio.duration && cur < parts.length - 1) { load(cur + 1, 0, !audio.paused); return; }
      audio.currentTime = Math.max(0, t);
    }
    if ("mediaSession" in navigator) {
      var ms = navigator.mediaSession;
      try {
        ms.setActionHandler("play", play);
        ms.setActionHandler("pause", function () { audio.pause(); });
        ms.setActionHandler("seekbackward", function () { jump(-15); });
        ms.setActionHandler("seekforward", function () { jump(15); });
        ms.setActionHandler("previoustrack", function () { if (cur > 0) load(cur - 1, 0, true); else audio.currentTime = 0; });
        ms.setActionHandler("nexttrack", function () { if (cur < parts.length - 1) load(cur + 1, 0, true); });
      } catch (e) {}
    }
    audio.addEventListener("timeupdate", update);
    audio.addEventListener("play", function () { playBtn.innerHTML = ICON.pause; playBtn.setAttribute("aria-label", T.pause); view.classList.add("playing"); meta(); mark(); });
    audio.addEventListener("pause", function () { playBtn.innerHTML = ICON.play; playBtn.setAttribute("aria-label", T.play); view.classList.remove("playing"); mark(); });
    audio.addEventListener("ended", function () { if (cur < parts.length - 1) load(cur + 1, 0, true); });

    Array.prototype.forEach.call(segs, function (g, i) {
      g.addEventListener("click", function (e) {
        var r = g.getBoundingClientRect(), at = Math.max(0, parts[i].len * (e.clientX - r.left) / r.width);
        if (i === cur && audio.readyState >= 1) audio.currentTime = at; else load(i, at, !audio.paused);
      });
    });
    view.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var act = b.getAttribute("data-act"), part = b.getAttribute("data-part"), sp = b.getAttribute("data-speed");
      if (part != null) {
        if (+part === cur && audio.src) { if (audio.paused) play(); else audio.pause(); } else load(+part, 0, true);
        return;
      }
      if (sp != null) {
        rate = +sp; audio.defaultPlaybackRate = rate; audio.playbackRate = rate;
        Array.prototype.forEach.call(view.querySelectorAll(".pc-sp"), function (x) { var o = +x.getAttribute("data-speed") === rate; x.classList.toggle("on", o); x.setAttribute("aria-pressed", String(o)); });
        try { localStorage.setItem("audioRate", String(rate)); } catch (err) {}
        return;
      }
      if (act === "play") { if (audio.paused) { if (!audio.src) load(cur, 0, true); else play(); } else audio.pause(); }
      else if (act === "r15") jump(-15);
      else if (act === "f15") jump(15);
      else if (act === "speed") {
        rate = SPEEDS[(SPEEDS.indexOf(rate) + 1) % SPEEDS.length];
        audio.defaultPlaybackRate = rate; audio.playbackRate = rate; b.textContent = rate + "×";
        try { localStorage.setItem("audioRate", String(rate)); } catch (err) {}
      }
    });
    // "Read along" picks up where the listener is: same part, the verse being heard
    var readLink = view.querySelector(".pc-link");
    if (readLink) readLink.addEventListener("click", function () {
      if (!audio.src || !parts[cur] || !(audio.currentTime > 0)) return;
      readLink.setAttribute("href", ctx.readHref + "/" + parts[cur].k + "/" + audio.currentTime.toFixed(1));
    });
    mark();

    return function cleanup() {
      audio.pause();
      document.body.classList.remove("textmode");
      if ("mediaSession" in navigator) {
        ["play", "pause", "seekbackward", "seekforward", "previoustrack", "nexttrack"].forEach(function (a) {
          try { navigator.mediaSession.setActionHandler(a, null); } catch (e) {}
        });
      }
    };
  }

  window.Podcast = { render: render };
})();
