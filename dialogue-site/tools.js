/*
  Scripture tools: Verses, Word-by-Word and Hadith (#/explore/…), and the three
  AI companions (#/ask/…). The data comes from /api, which functions/api passes
  on to the backend. app.js calls has(), home() and render().
*/
(function () {
  "use strict";

  // ---------- text ----------
  var TEXT = {
    en: {
      explore: "Explore", exploreTitle: "Explore the scriptures", exploreNote: "Read the Qur’an, the Bible and the Hadith verse by verse and word by word.",
      ask: "Ask AI", askTitle: "Ask AI", askNote: "Ask a question and get an answer with its sources from the Qur’an, the Hadith and the Bible.",
      tools: "Tools",
      verses: "Verses", versesNote: "Look up a passage in the Qur’an or the Bible, with verses on the same theme.",
      wbw: "Word-by-Word", wbwNote: "Read each Arabic, Hebrew and Greek word with its sound and meaning.",
      hadith: "Hadith", hadithNote: "Sahih al-Bukhari and Sahih Muslim, in Arabic with an English translation.",
      muslim: "Muslim AI Companion", muslimNote: "Ask about the Qur’an and the Hadith, and get an answer with cited sources.",
      bibleai: "Bible AI", bibleaiNote: "Ask about the Bible, and get an answer with cited sources.",
      dialogue: "Dialogue AI", dialogueNote: "Ask one question of both scriptures: what they share, and where they differ.",
      aiCare: "AI can make mistakes or cite the wrong source. Check important answers with trusted scholarship.",
      quran: "Qur’an", bible: "Bible", scripture: "Scripture",
      language: "Language", surah: "Surah", pickSurah: "Select a surah…", ayahs: "Ayahs", from: "From", to: "To",
      translation: "Translation", book: "Book", pickBook: "Select a book…", chapter: "Chapter", versesField: "Verses",
      findVerses: "Find verses", compare: "Compare", loadHadith: "Load hadiths",
      similar: "Similar verses", findingSimilar: "Finding similar verses…", noSimilar: "No similar verses were found.",
      loading: "Loading…", translator: "Translator: {n}", noTranslation: "(no translation available)",
      needSurah: "Please select a surah and the first ayah.", needBook: "Please select a book, a chapter and the first verse.",
      langsCompare: "Languages to compare", add: "Add", remove: "Remove {n}",
      noteQuran: "Word-level data from {a}, shown as it is, without AI. “—” means there is no translation of that word.",
      noteBible: "Word-by-word data for the Hebrew and Greek text, with a short English meaning where there is one. The verse above each row uses the translation you selected.",
      hadithNumbers: "Hadith numbers", available: "1–{n} available", chapters: "Chapters",
      arabic: "Arabic",
      question: "Your question", placeholder: "Ask a question…", askBtn: "Ask", composing: "Composing the answer…",
      topSources: "Top sources", moreSources: "More sources ({n})", noSources: "No specific sources cited.",
      islamSources: "Islamic sources", bibleSources: "Bible sources", open: "Open",
      cached: "Saved answer", noAnswer: "No answer came back. Please try again.",
      synthesized: "Both scriptures", bibleOnly: "Bible only", quranOnly: "Qur’an only",
      retry: "Try again",
      errNone: "There are no verses in that range.", errNoHadith: "There are no hadiths in that range.",
      errInput: "That reference could not be read. Please check the numbers.",
      errBusy: "The AI is busy right now. Please wait a minute and try again.",
      errAi: "The answer could not be prepared. Please try again.",
      errSimilar: "Similar verses could not be found right now.",
      errDown: "The scripture service cannot be reached right now. Please try again in a moment."
    },
    tr: {
      explore: "Keşfet", exploreTitle: "Kutsal metinleri keşfedin", exploreNote: "Kur’an’ı, Kitab-ı Mukaddes’i ve hadisleri ayet ayet, kelime kelime okuyun.",
      ask: "Yapay zekâya sor", askTitle: "Yapay zekâya sorun", askNote: "Bir soru sorun; Kur’an, hadis ve Kitab-ı Mukaddes kaynaklarıyla birlikte yanıt alın.",
      tools: "Araçlar",
      verses: "Ayetler", versesNote: "Kur’an’dan ya da Kitab-ı Mukaddes’ten bir bölümü, aynı konudaki ayetlerle birlikte okuyun.",
      wbw: "Kelime Kelime", wbwNote: "Arapça, İbranice ve Yunanca her kelimeyi okunuşu ve anlamıyla görün.",
      hadith: "Hadis", hadithNote: "Sahih-i Buhârî ve Sahih-i Müslim, Arapça metin ve İngilizce çevirisiyle.",
      muslim: "Müslüman Yapay Zekâ Asistanı", muslimNote: "Kur’an ve hadis hakkında sorun, kaynaklı yanıt alın.",
      bibleai: "Kitab-ı Mukaddes Yapay Zekâsı", bibleaiNote: "Kitab-ı Mukaddes hakkında sorun, kaynaklı yanıt alın.",
      dialogue: "Diyalog Yapay Zekâsı", dialogueNote: "Aynı soruyu iki kitaba birden sorun: neleri paylaşıyorlar, nerede ayrılıyorlar?",
      aiCare: "Yapay zekâ hata yapabilir ya da yanlış kaynak gösterebilir. Önemli yanıtları güvenilir kaynaklardan doğrulayın.",
      quran: "Kur’an", bible: "Kitab-ı Mukaddes", scripture: "Kitap",
      language: "Dil", surah: "Sure", pickSurah: "Bir sure seçin…", ayahs: "Ayetler", from: "İlk", to: "Son",
      translation: "Çeviri", book: "Kitap", pickBook: "Bir kitap seçin…", chapter: "Bölüm", versesField: "Ayetler",
      findVerses: "Ayetleri bul", compare: "Karşılaştır", loadHadith: "Hadisleri getir",
      similar: "Benzer ayetler", findingSimilar: "Benzer ayetler aranıyor…", noSimilar: "Benzer ayet bulunamadı.",
      loading: "Yükleniyor…", translator: "Çeviren: {n}", noTranslation: "(çeviri yok)",
      needSurah: "Lütfen bir sure ve ilk ayeti seçin.", needBook: "Lütfen kitabı, bölümü ve ilk ayeti seçin.",
      langsCompare: "Karşılaştırılacak diller", add: "Ekle", remove: "Kaldır: {n}",
      noteQuran: "Kelime verileri {a} sitesinden, yapay zekâ kullanılmadan, olduğu gibi gösterilir. “—” o kelimenin çevirisi olmadığını gösterir.",
      noteBible: "İbranice ve Yunanca metnin kelime kelime verileri; varsa kısa İngilizce anlamıyla. Her satırın üstündeki ayet, seçtiğiniz çeviridendir. Kitab-ı Mukaddes çevirileri burada yalnızca İngilizcedir.",
      hadithNumbers: "Hadis numaraları", available: "1–{n} arası", chapters: "Bölümler",
      noteTr: "Türkçe çeviriler şimdilik gösterilmiyor: elimizdeki Türkçe metinlerin numaraları Arapça metinle uyuşmuyor. Düzeltildiğinde buraya eklenecek.",
      arabic: "Arapça",
      question: "Sorunuz", placeholder: "Bir soru sorun…", askBtn: "Sor", composing: "Yanıt hazırlanıyor…",
      topSources: "Başlıca kaynaklar", moreSources: "Diğer kaynaklar ({n})", noSources: "Belirli bir kaynak gösterilmedi.",
      islamSources: "İslam kaynakları", bibleSources: "Kitab-ı Mukaddes kaynakları", open: "Aç",
      cached: "Kayıtlı yanıt", noAnswer: "Yanıt gelmedi. Lütfen yeniden deneyin.",
      synthesized: "İki kitap birlikte", bibleOnly: "Yalnızca Kitab-ı Mukaddes", quranOnly: "Yalnızca Kur’an",
      retry: "Yeniden dene",
      errNone: "Bu aralıkta ayet yok.", errNoHadith: "Bu aralıkta hadis yok.",
      errInput: "Bu referans okunamadı. Lütfen numaraları kontrol edin.",
      errBusy: "Yapay zekâ şu anda meşgul. Lütfen bir dakika bekleyip yeniden deneyin.",
      errAi: "Yanıt hazırlanamadı. Lütfen yeniden deneyin.",
      errSimilar: "Benzer ayetler şu anda bulunamadı.",
      errDown: "Metin hizmetine şu anda ulaşılamıyor. Lütfen birazdan yeniden deneyin."
    }
  };

  // Turkish names, in the order of the surahs and of the books. Shown only: the backend is always asked with its own names.
  var SURAHS_TR = "Fâtiha|Bakara|Âl-i İmrân|Nisâ|Mâide|En’âm|A’râf|Enfâl|Tevbe|Yûnus|Hûd|Yûsuf|Ra’d|İbrâhîm|Hicr|Nahl|İsrâ|Kehf|Meryem|Tâ-Hâ|Enbiyâ|Hac|Mü’minûn|Nûr|Furkân|Şuarâ|Neml|Kasas|Ankebût|Rûm|Lokmân|Secde|Ahzâb|Sebe’|Fâtır|Yâsîn|Sâffât|Sâd|Zümer|Mü’min|Fussilet|Şûrâ|Zuhruf|Duhân|Câsiye|Ahkâf|Muhammed|Fetih|Hucurât|Kâf|Zâriyât|Tûr|Necm|Kamer|Rahmân|Vâkıa|Hadîd|Mücâdele|Haşr|Mümtehine|Saff|Cuma|Münâfikûn|Teğâbün|Talâk|Tahrîm|Mülk|Kalem|Hâkka|Meâric|Nûh|Cin|Müzzemmil|Müddessir|Kıyâme|İnsân|Mürselât|Nebe’|Nâziât|Abese|Tekvîr|İnfitâr|Mutaffifîn|İnşikâk|Burûc|Târık|A’lâ|Gâşiye|Fecr|Beled|Şems|Leyl|Duhâ|İnşirâh|Tîn|Alak|Kadir|Beyyine|Zilzâl|Âdiyât|Kâria|Tekâsür|Asr|Hümeze|Fîl|Kureyş|Mâûn|Kevser|Kâfirûn|Nasr|Tebbet|İhlâs|Felak|Nâs".split("|");
  var BOOKS_TR = "Yaratılış|Mısır’dan Çıkış|Levililer|Çölde Sayım|Yasa’nın Tekrarı|Yeşu|Hakimler|Rut|1. Samuel|2. Samuel|1. Krallar|2. Krallar|1. Tarihler|2. Tarihler|Ezra|Nehemya|Ester|Eyüp|Mezmurlar|Süleyman’ın Özdeyişleri|Vaiz|Ezgiler Ezgisi|Yeşaya|Yeremya|Ağıtlar|Hezekiel|Daniel|Hoşea|Yoel|Amos|Ovadya|Yunus|Mika|Nahum|Habakkuk|Sefanya|Hagay|Zekeriya|Malaki|Matta|Markos|Luka|Yuhanna|Elçilerin İşleri|Romalılar|1. Korintliler|2. Korintliler|Galatyalılar|Efesliler|Filipililer|Koloseliler|1. Selanikliler|2. Selanikliler|1. Timoteos|2. Timoteos|Titus|Filimon|İbraniler|Yakup|1. Petrus|2. Petrus|1. Yuhanna|2. Yuhanna|3. Yuhanna|Yahuda|Vahiy".split("|");
  var AYAHS = [7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135, 112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83, 182, 88, 75, 85, 54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13, 14, 11, 11, 18, 12, 12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6];

  var BIBLE_LABELS = { BSB: "Berean Standard Bible (BSB)", KJV: "King James Version (KJV)", ASV: "American Standard Version (ASV)", WEB: "World English Bible (WEB)" };
  var HADITH_BOOKS = { bukhari: { en: "Sahih al-Bukhari", tr: "Sahih-i Buhârî" }, muslim: { en: "Sahih Muslim", tr: "Sahih-i Müslim" } };
  // the languages quran.com has word-by-word data for
  var WORD_LANGS = ["en", "tr", "ur", "id", "bn", "fa", "hi", "ta"];
  // The backend's Turkish ("tr") and Urdu ("ur") hadiths follow another numbering, so most of them
  // sit under the wrong hadith. Add them here once that is corrected; the rest of the page follows.
  var HADITH_LANGS = ["en"];

  // sources are named in the language of the answer
  var SOURCE_LABELS = {
    en: { bukhari: "Sahih al-Bukhari", muslim: "Sahih Muslim", verse: "Qur’an", bible: "Bible" },
    tr: { bukhari: "Sahih-i Buhârî", muslim: "Sahih-i Müslim", verse: "Kur’an-ı Kerim", bible: "Kitab-ı Mukaddes" },
    ar: { bukhari: "صحيح البخاري", muslim: "صحيح مسلم", verse: "القرآن الكريم", bible: "الكتاب المقدس" },
    ha: { bukhari: "Sahih al-Bukhari", muslim: "Sahih Muslim", verse: "Alqur’ani", bible: "Bible" },
    de: { bukhari: "Sahih al-Buchari", muslim: "Sahih Muslim", verse: "Koran", bible: "Bibel" },
    fr: { bukhari: "Sahih al-Boukhâri", muslim: "Sahih Muslim", verse: "Coran", bible: "Bible" },
    id: { bukhari: "Sahih al-Bukhari", muslim: "Sahih Muslim", verse: "Al-Qur’an", bible: "Alkitab" },
    ur: { bukhari: "صحیح البخاری", muslim: "صحیح مسلم", verse: "قرآن کریم", bible: "بائبل" },
    es: { bukhari: "Sahih al-Bukhari", muslim: "Sahih Muslim", verse: "Corán", bible: "Biblia" },
    pt: { bukhari: "Sahih al-Bukhari", muslim: "Sahih Muslim", verse: "Alcorão", bible: "Bíblia" }
  };

  // ---------- the tools ----------
  var svg = function (inner) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + inner + "</svg>"; };
  var ICONS = {
    verses: svg('<path d="M12 6.5C10 5 7 4.6 3.5 4.8v13.4c3.5-.2 6.5.2 8.5 1.8 2-1.6 5-2 8.5-1.8V4.8C17 4.6 14 5 12 6.5zM12 6.5V20"/>'),
    wbw: svg('<rect x="3.5" y="4" width="7" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="7" height="6.5" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="6.5" rx="1.5"/>'),
    hadith: svg('<path d="M6 3.5h9.5L19 7v13.5H6zM15 3.5V7.5h4M9 11.5h7M9 14.5h7M9 17.5h4"/>'),
    muslim: svg('<path d="M4 5h16v11h-9l-4 3.5V16H4z"/><path d="M8 9h8M8 12h5"/>'),
    bibleai: svg('<path d="M4 5h16v11h-9l-4 3.5V16H4z"/><path d="M8 9h8M8 12h5"/>'),
    dialogue: svg('<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>')
  };
  var GROUPS = {
    explore: ["verses", "wbw", "hadith"],
    ask: ["muslim", "bible", "dialogue"]
  };
  // the web address says #/ask/bible; the texts and icons of that tool are under "bibleai"
  function key(group, tool) { return group === "ask" && tool === "bible" ? "bibleai" : tool; }

  // ---------- helpers ----------
  var lang = "en";
  function t(k, vars) {
    var v = TEXT[lang][k] != null ? TEXT[lang][k] : TEXT.en[k];
    return String(v).replace(/\{(\w+)\}/g, function (m, n) { return vars && vars[n] != null ? vars[n] : m; });
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) { return document.getElementById(id); }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function q(params) {
    return "?" + Object.keys(params).map(function (k) { return k + "=" + encodeURIComponent(params[k]); }).join("&");
  }
  function languageName(code) {
    try {
      var names = new Intl.DisplayNames([lang], { type: "language" });
      var name = names.of(code);
      if (name && name !== code) return name.charAt(0).toLocaleUpperCase(lang) + name.slice(1);
    } catch (e) {}
    return code.toUpperCase();
  }
  // the backend's language_name is the translator, or only the language's own English name when it has none
  function translatorOf(l) {
    try { if (l.language_name === new Intl.DisplayNames(["en"], { type: "language" }).of(l.language_code)) return ""; } catch (e) {}
    return l.language_name;
  }
  function surahName(id, name) { return lang === "tr" && SURAHS_TR[id - 1] || name; }

  // Errors carry the status, so the page can say it in the visitor's language.
  function failure(status, detail) { var e = new Error(detail || ""); e.status = status; return e; }
  function getJSON(name, params, seconds) {
    var stop = window.AbortController ? new AbortController() : null;
    var timer = stop && setTimeout(function () { stop.abort(); }, (seconds || 60) * 1000);
    return fetch("/api/" + name + (params ? q(params) : ""), stop ? { signal: stop.signal } : {}).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (data) {
        if (!res.ok || data === null) throw failure(res.ok ? 502 : res.status, data && typeof data.detail === "string" ? data.detail : "");
        return data;
      });
    }).finally(function () { clearTimeout(timer); });
  }
  // lists that do not change are loaded once per visit
  var lists = {};
  function list(name, params) {
    var k = name + (params ? q(params) : "");
    if (!lists[k]) {
      lists[k] = getJSON(name, params);
      lists[k].catch(function () { delete lists[k]; });
    }
    return lists[k];
  }
  function message(err, none) {
    if (err.status === 404) return t(none || "errNone");
    if (err.status === 422) return t("errInput");
    return t("errDown");
  }
  function notice(text, bad) { return '<p class="notice' + (bad ? " tool-error" : "") + '" role="' + (bad ? "alert" : "status") + '">' + esc(text) + "</p>"; }

  // ---------- what each tool remembers while the page is open ----------
  // Kept outside the page, so switching English / Türkçe never loses a search or an answer.
  function passage() { return { surah: "", from: "", to: "" }; }
  function biblePassage() { return { tr: "BSB", book: "", chapter: "", from: "", to: "" }; }
  var state = {
    verses: { q: passage(), b: biblePassage(), lang: null, run: 0 },
    wbw: { q: passage(), b: biblePassage(), langs: null, run: 0 },
    hadith: { book: "bukhari", from: "1", to: "10", langs: null, run: 0, only: HADITH_LANGS },
    muslim: {}, bible: {}, dialogue: {}
  };
  // until the visitor chooses languages, they follow the language of the site
  function chosenLangs(st) {
    return (st.langs || (lang === "tr" ? ["tr", "en"] : ["en"])).filter(function (c) { return !st.only || st.only.indexOf(c) >= 0; });
  }
  function scripture() { try { return localStorage.getItem("scripture") === "bible" ? "bible" : "quran"; } catch (e) { return "quran"; } }
  function setScripture(v) { try { localStorage.setItem("scripture", v); } catch (e) {} }

  // The page on screen. A slow answer that arrives after the visitor has left is
  // kept in state, and drawn only if its tool is on screen again.
  var view = null;
  function repaint(tool) { if (view && view.tool === tool) view.paint(); }

  // ---------- form parts ----------
  function field(label, id, control) { return '<div class="tool-field"><label for="' + id + '">' + esc(label) + "</label>" + control + "</div>"; }
  function numberInput(id, value, label) {
    return '<input id="' + id + '" type="number" min="1" inputmode="numeric" value="' + esc(value) + '"' + (label ? ' aria-label="' + esc(label) + '"' : "") + ">";
  }
  function range(label, a, b, from, to) {
    return '<div class="tool-field" role="group" aria-label="' + esc(label) + '"><span class="tool-field__label">' + esc(label) + '</span><div class="tool-range">' +
      numberInput(a, from, label + ": " + t("from")) + '<span aria-hidden="true">–</span>' + numberInput(b, to, label + ": " + t("to")) + "</div></div>";
  }
  function toggle() {
    var now = scripture();
    return '<div class="modes tool-toggle" role="group" aria-label="' + esc(t("scripture")) + '">' + ["quran", "bible"].map(function (s) {
      return '<button type="button" data-scripture="' + s + '" aria-pressed="' + (s === now) + '">' + esc(t(s)) + "</button>";
    }).join("") + "</div>";
  }
  function options(items, selected) {
    return items.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(selected) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("");
  }
  function passageHTML(st, before) {
    if (scripture() === "bible") {
      return '<div class="tool-row">' +
        field(t("book"), "b-book", '<select id="b-book"><option value="">' + esc(t("pickBook")) + "</option></select>") +
        field(t("chapter"), "b-chapter", numberInput("b-chapter", st.b.chapter)) +
        range(t("versesField"), "b-from", "b-to", st.b.from, st.b.to) +
        field(t("translation"), "b-tr", '<select id="b-tr">' + options([["BSB", BIBLE_LABELS.BSB]], "BSB") + "</select>") + "</div>";
    }
    return '<div class="tool-row">' + (before || "") +
      field(t("surah"), "q-surah", '<select id="q-surah"><option value="">' + esc(t("pickSurah")) + "</option></select>") +
      range(t("ayahs"), "q-from", "q-to", st.q.from, st.q.to) + "</div>";
  }
  function keep(id, obj, prop) {
    var el = $(id);
    if (el) el.addEventListener("input", function () { obj[prop] = el.value; });
  }

  function wirePassage(st, failed) {
    if (scripture() === "bible") {
      var book = $("b-book"), chapter = $("b-chapter"), tr = $("b-tr");
      keep("b-chapter", st.b, "chapter"); keep("b-from", st.b, "from"); keep("b-to", st.b, "to");
      Promise.all([list("bible-books"), list("bible-translations")]).then(function (r) {
        if (!document.body.contains(book)) return;
        book.insertAdjacentHTML("beforeend", options(r[0].map(function (b, i) { return [b.name_en, (i + 1) + ". " + (lang === "tr" && BOOKS_TR[i] || b.name_en)]; }), st.b.book));
        tr.innerHTML = options(r[1].map(function (x) { return [x.translator, BIBLE_LABELS[x.translator] || x.translator]; }), st.b.tr);
      }).catch(failed);
      tr.addEventListener("change", function () { st.b.tr = tr.value; });
      // a new book or chapter fills in the whole chapter
      var fill = function () {
        var b = st.b.book, c = st.b.chapter;
        if (!b || !c) return;
        list("bible-chapter-info", { book: b, chapter: c }).then(function (d) {
          if (st.b.book !== b || st.b.chapter !== c) return;
          st.b.from = "1"; st.b.to = String(d.verse_count || 1);
          if ($("b-from")) { $("b-from").value = st.b.from; $("b-to").value = st.b.to; }
        }).catch(function () { /* the numbers can still be typed in */ });
      };
      book.addEventListener("change", function () { st.b.book = book.value; st.b.chapter = chapter.value = book.value ? "1" : ""; fill(); });
      chapter.addEventListener("change", fill);
      return;
    }
    var surah = $("q-surah");
    keep("q-from", st.q, "from"); keep("q-to", st.q, "to");
    list("surahs").then(function (rows) {
      if (!document.body.contains(surah)) return;
      surah.insertAdjacentHTML("beforeend", options(rows.map(function (s) { return [s.id, s.id + ". " + surahName(s.id, s.transliteration || s.name_en)]; }), st.q.surah));
    }).catch(failed);
    surah.addEventListener("change", function () {
      st.q.surah = surah.value;
      st.q.from = $("q-from").value = surah.value ? "1" : "";
      st.q.to = $("q-to").value = surah.value ? String(AYAHS[surah.value - 1]) : "";
    });
  }
  function wireToggle(changed) {
    each(document.querySelectorAll("[data-scripture]"), function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-scripture");
        if (v === scripture()) return;
        setScripture(v); changed();
        var now = document.querySelector('[data-scripture="' + v + '"]');
        if (now) now.focus();
      });
    });
  }

  // the reference the backend understands, e.g. Al-Baqarah:1-5 or Genesis:1:1-3; null when something is missing
  function reference(st) {
    if (scripture() === "bible") {
      var b = st.b;
      return Promise.resolve(b.book && b.chapter && b.from ? b.book + ":" + b.chapter + ":" + b.from + "-" + (b.to || b.from) : null);
    }
    if (!st.q.surah || !st.q.from) return Promise.resolve(null);
    return list("surahs").then(function (rows) {
      var s = rows.filter(function (x) { return String(x.id) === String(st.q.surah); })[0];
      return (s.transliteration || s.name_en) + ":" + st.q.from + "-" + (st.q.to || st.q.from);
    });
  }

  // names for results: the backend gives a surah's Latin name, Turkish pages show the Turkish one
  var surahIds = {};
  function loadNames() {
    return Promise.all([
      list("surahs").then(function (rows) { rows.forEach(function (s) { surahIds[s.transliteration] = surahIds[s.name_en] = s.id; }); }),
      lang === "tr" ? list("bible-books").then(function (rows) { rows.forEach(function (b, i) { bookIndex[b.name_en] = i; }); }) : null
    ]).catch(function () {});
  }
  var bookIndex = {};
  function surahLabel(name) { return surahIds[name] ? surahName(surahIds[name], name) : name; }
  function bookLabel(name) { return lang === "tr" && bookIndex[name] != null ? BOOKS_TR[bookIndex[name]] : name; }

  // Hebrew for the Old Testament, Greek for the New
  function originalAttrs(text) { return /[\u0590-\u05FF]/.test(text) ? ' class="scr scr--he" lang="he" dir="rtl"' : ' class="scr scr--el" lang="grc"'; }

  // ---------- language tags (Word-by-Word and Hadith) ----------
  function tagsHTML() {
    return '<div class="tool-field tool-langs"><label for="lang-pick">' + esc(t("langsCompare")) + '</label><div class="lang-tags" id="lang-tags"></div>' +
      '<div class="tool-add"><select id="lang-pick"></select><button type="button" class="button button--small" id="lang-add">+ ' + esc(t("add")) + "</button></div>" +
      '<p class="tool-hint" id="lang-who"></p></div>';
  }
  function wireTags(st, load, translator, failed) {
    var pick = $("lang-pick"), langs = [];
    function draw() {
      $("lang-tags").innerHTML = chosenLangs(st).map(function (c) {
        return '<span class="lang-tag">' + esc(languageName(c)) + (chosenLangs(st).length > 1 ?
          '<button type="button" data-remove="' + esc(c) + '" aria-label="' + esc(t("remove", { n: languageName(c) })) + '">×</button>' : "") + "</span>";
      }).join("");
    }
    function who() {
      var l = langs.filter(function (x) { return x.language_code === pick.value; })[0];
      var n = l && translator(l);
      $("lang-who").textContent = n ? t("translator", { n: n }) : "";
    }
    function reload() {
      load().then(function (rows) {
        if (!document.body.contains(pick)) return;
        langs = rows.slice();
        pick.innerHTML = options(langs.map(function (l) { return [l.language_code, languageName(l.language_code)]; })
          .sort(function (a, b) { return a[1].localeCompare(b[1], lang); }), pick.value || lang);
        who();
      }).catch(failed);
    }
    pick.addEventListener("change", who);
    $("lang-add").addEventListener("click", function () {
      var now = chosenLangs(st);
      if (!pick.value || now.indexOf(pick.value) >= 0) return;
      st.langs = now.concat(pick.value); draw();
    });
    $("lang-tags").addEventListener("click", function (e) {
      var b = e.target.closest("[data-remove]");
      if (!b) return;
      st.langs = chosenLangs(st).filter(function (c) { return c !== b.getAttribute("data-remove"); });
      draw(); pick.focus();
    });
    draw(); reload();
    return reload;
  }

  // ---------- Verses ----------
  function verseCards(rows, kind, withReason) {
    return '<div class="verse-list">' + rows.map(function (r) {
      var quran = kind === "quran";
      var missing = r.translation === "[missing translation]";
      return '<article class="verse verse--' + kind + '"><h3>' +
        esc(quran ? surahLabel(r.surah_transliteration || r.surah_name) + " " + r.ayah : bookLabel(r.book_name) + " " + r.chapter + ":" + r.verse) + "</h3>" +
        (quran ? '<p class="scr scr--ar" lang="ar" dir="rtl">' + esc(r.arabic) + "</p>" : "<p" + originalAttrs(r.original) + ">" + esc(r.original) + "</p>") +
        "<p" + (missing ? ' class="tool-missing"' : "") + ' dir="auto">' + esc(missing ? t("noTranslation") : r.translation) + "</p>" +
        (withReason && r.reason ? '<p class="verse__why">' + esc(r.reason) + "</p>" : "") + "</article>";
    }).join("") + "</div>";
  }

  function findSimilar(st) {
    var run = st.run, r = st.result;
    r.similar = "loading"; repaint("verses");
    getJSON(r.kind === "bible" ? "bible-similar" : "similar", r.ask, 60).then(function (rows) { r.similar = rows; }, function () { r.similar = "failed"; })
      .then(function () { if (run === st.run) repaint("verses"); });
  }
  function findVerses() {
    var st = state.verses, run = ++st.run, kind = scripture();
    st.result = null; st.note = null;
    reference(st).then(function (ref) {
      if (run !== st.run) return;
      if (!ref) { st.note = kind === "bible" ? "needBook" : "needSurah"; return repaint("verses"); }
      st.busy = true; repaint("verses");
      var ask = kind === "bible" ? { reference: ref, translation: st.b.tr } : { reference: ref, language: st.lang || lang };
      return Promise.all([getJSON(kind === "bible" ? "bible-verses" : "verses", ask), loadNames()]).then(function (r) {
        if (run !== st.run) return;
        st.busy = false; st.result = { kind: kind, ask: ask, rows: r[0] };
        findSimilar(st);
      });
    }).catch(function (err) {
      if (run !== st.run) return;
      st.busy = false; st.result = { error: err }; repaint("verses");
    });
  }

  function renderVerses(body, deep) {
    var st = state.verses;
    function draw() {
      body.innerHTML = '<form class="tool-panel" id="tool-form">' + toggle() +
        passageHTML(st, field(t("language"), "q-lang", '<select id="q-lang"></select>')) +
        '<p class="tool-hint" id="q-who"></p>' +
        '<button class="button button--solid" type="submit">' + esc(t("findVerses")) + "</button></form>" +
        '<div id="tool-out"></div>';
      function failed(err) { if (view && view.tool === "verses" && !st.result) $("tool-out").innerHTML = notice(message(err), true); }
      wireToggle(draw); wirePassage(st, failed);
      var pick = $("q-lang");
      if (pick) list("languages").then(function (rows) {
        if (!document.body.contains(pick)) return;
        pick.innerHTML = options(rows.map(function (l) { return [l.language_code, languageName(l.language_code)]; })
          .sort(function (a, b) { return a[1].localeCompare(b[1], lang); }), st.lang || lang);
        var who = function () {
          var l = rows.filter(function (x) { return x.language_code === pick.value; })[0], n = l && translatorOf(l);
          $("q-who").textContent = n ? t("translator", { n: n }) : "";
        };
        pick.addEventListener("change", function () { st.lang = pick.value; who(); });
        who();
      }).catch(failed);
      $("tool-form").addEventListener("submit", function (e) { e.preventDefault(); findVerses(); });
      paint();
    }
    function paint() {
      var out = $("tool-out"), r = st.result;
      if (st.note) out.innerHTML = notice(t(st.note), true);
      else if (st.busy) out.innerHTML = notice(t("loading"));
      else if (!r) out.innerHTML = "";
      else if (r.error) out.innerHTML = notice(message(r.error), true);
      else {
        out.innerHTML = '<section><h2 class="section-title">' + esc(t("verses")) + "</h2>" + verseCards(r.rows, r.kind) + "</section>" +
          '<section class="tool-similar"><h2 class="section-title">' + esc(t("similar")) + "</h2>" +
          (r.similar === "loading" ? notice(t("findingSimilar")) :
            r.similar === "failed" ? notice(t("errSimilar"), true) + '<button type="button" class="button button--small" id="similar-again">' + esc(t("retry")) + "</button>" :
              r.similar.length ? verseCards(r.similar, r.kind, true) : notice(t("noSimilar"))) + "</section>";
        var again = $("similar-again");
        if (again) again.addEventListener("click", function () { findSimilar(st); });
      }
    }
    view.paint = paint;
    // a link from a source: #/explore/verses/<surah>/<ayah or range>
    if (deep[0] && deep[1] && st.deep !== deep.join("/")) {
      st.deep = deep.join("/");
      var span = deep[1].split("-");
      setScripture("quran");
      st.q = { surah: "", from: span[0], to: span[1] || span[0] };
      draw();
      loadNames().then(function () {
        st.q.surah = String(surahIds[deep[0]] || "");
        if (view && view.tool === "verses") draw();
        findVerses();
      });
      return;
    }
    draw();
  }

  // ---------- Word-by-Word ----------
  function wordRow(code, words) {
    var ar = code === "ar";
    return '<div class="wbw-row"><div class="wbw-label">' + esc(ar ? t("arabic") : languageName(code)) + '</div><div class="wbw-cells"' + (ar ? ' dir="rtl"' : "") + ">" +
      words.map(function (w, i) {
        var text = ar ? w.arabic_word : (w.translations || {})[code];
        var sound = w.transliteration ? '<span class="wbw-sound" dir="ltr">' + esc(w.transliteration) + "</span>" : "";
        return '<div class="wbw-cell' + (text ? "" : " wbw-cell--none") + '" data-w="' + i + '">' +
          (ar ? '<span class="scr scr--ar" lang="ar">' + esc(text) + "</span>" + sound :
            sound + '<span class="wbw-word" dir="auto">' + esc(text || "—") + "</span>") + "</div>";
      }).join("") + "</div></div>";
  }
  function fullRow(code, tr) {
    return '<div class="wbw-row"><div class="wbw-label">' + esc(languageName(code)) + '</div><p class="wbw-full' + (tr ? "" : " tool-missing") + '" dir="auto">' + esc(tr ? tr.text : t("noTranslation")) + "</p></div>";
  }
  function wbwQuran(v, langs) {
    return '<article class="wbw wbw--quran"><h3>' + esc(surahLabel(v.surah_transliteration || v.surah_name) + " " + v.ayah) + "</h3>" +
      '<p class="scr scr--ar wbw-verse" lang="ar" dir="rtl">' + esc(v.arabic) + "</p>" +
      '<div class="wbw-grid">' + ["ar"].concat(langs).map(function (c) { return wordRow(c, v.words); }).join("") + "</div>" +
      '<div class="wbw-foot">' + langs.map(function (c) { return fullRow(c, (v.translations || {})[c]); }).join("") + "</div></article>";
  }
  function wbwBible(v) {
    var hebrew = v.words.length && /^H/.test(v.words[0].strongs || "");
    return '<article class="wbw wbw--bible"><h3>' + esc(bookLabel(v.book_name) + " " + v.chapter + ":" + v.verse) + "</h3>" +
      (v.translation_text ? '<p class="wbw-verse">' + esc(v.translation_text) + "</p>" : "") +
      '<div class="wbw-grid"><div class="wbw-cells"' + (hebrew ? ' dir="rtl"' : "") + ">" + v.words.map(function (w, i) {
        return '<div class="wbw-cell" data-w="' + i + '"><span' + originalAttrs(w.text_orig) + ">" + esc(w.text_orig) + "</span>" +
          (w.transliteration ? '<span class="wbw-sound" dir="ltr">' + esc(w.transliteration) + "</span>" : "") +
          (w.gloss_en ? '<span class="wbw-word" lang="en" dir="ltr">' + esc(w.gloss_en) + "</span>" : "") + "</div>";
      }).join("") + "</div></div></article>";
  }
  function compareWords() {
    var st = state.wbw, run = ++st.run, kind = scripture();
    st.result = null; st.note = null;
    reference(st).then(function (ref) {
      if (run !== st.run) return;
      if (!ref) { st.note = kind === "bible" ? "needBook" : "needSurah"; return repaint("wbw"); }
      st.busy = true; repaint("wbw");
      var ask = kind === "bible" ? { reference: ref, translation: st.b.tr } : { reference: ref, languages: chosenLangs(st).join(",") };
      // long surahs are looked up verse by verse, which takes a while
      return Promise.all([getJSON(kind === "bible" ? "bible-wbw" : "wbw", ask, 180), loadNames()]).then(function (r) {
        if (run !== st.run) return;
        st.busy = false; st.result = { kind: kind, data: r[0] }; repaint("wbw");
      });
    }).catch(function (err) {
      if (run !== st.run) return;
      st.busy = false; st.result = { error: err }; repaint("wbw");
    });
  }

  function renderWbw(body) {
    var st = state.wbw;
    function draw() {
      var bible = scripture() === "bible";
      body.innerHTML = '<p class="tool-hint tool-source">' + (bible ? esc(t("noteBible")) :
          esc(t("noteQuran")).replace("{a}", '<a href="https://quran.com" target="_blank" rel="noopener">quran.com</a>')) + "</p>" +
        '<form class="tool-panel" id="tool-form">' + toggle() + passageHTML(st) + (bible ? "" : tagsHTML()) +
        '<button class="button button--solid" type="submit">' + esc(t("compare")) + "</button></form>" +
        '<div id="tool-out"></div>';
      function failed(err) { if (view && view.tool === "wbw" && !st.result) $("tool-out").innerHTML = notice(message(err), true); }
      wireToggle(function () { st.run++; st.busy = false; st.result = st.note = null; st.q = passage(); st.b = biblePassage(); draw(); });
      wirePassage(st, failed);
      if (!bible) wireTags(st, function () {
        return list("languages").then(function (rows) { return rows.filter(function (l) { return WORD_LANGS.indexOf(l.language_code) >= 0; }); });
      }, translatorOf, failed);
      $("tool-form").addEventListener("submit", function (e) { e.preventDefault(); compareWords(); });
      // the same word lights up in every language
      var out = $("tool-out");
      function light(e) {
        var cell = e.target.closest && e.target.closest("[data-w]");
        each(out.querySelectorAll(".wbw-cell.on"), function (c) { c.classList.remove("on"); });
        if (cell) each(cell.closest(".wbw-grid").querySelectorAll('[data-w="' + cell.getAttribute("data-w") + '"]'), function (c) { c.classList.add("on"); });
      }
      out.addEventListener("mouseover", light);
      out.addEventListener("mouseleave", light);
      paint();
    }
    function paint() {
      var out = $("tool-out"), r = st.result;
      if (st.note) out.innerHTML = notice(t(st.note), true);
      else if (st.busy) out.innerHTML = notice(t("loading")) + '<div class="tool-wait" aria-hidden="true"><i></i><i></i><i></i></div>';
      else if (!r) out.innerHTML = "";
      else if (r.error) out.innerHTML = notice(message(r.error), true);
      else out.innerHTML = r.data.verses.map(function (v) { return r.kind === "bible" ? wbwBible(v) : wbwQuran(v, r.data.languages); }).join("");
    }
    view.paint = paint;
    draw();
  }

  // ---------- Hadith ----------
  function loadHadiths() {
    var st = state.hadith, run = ++st.run;
    st.busy = true; st.result = null; repaint("hadith");
    getJSON("hadiths", { book: st.book, from: st.from || 1, to: st.to || st.from || 1, languages: chosenLangs(st).join(",") }).then(
      function (d) { return { data: d }; }, function (err) { return { error: err }; }
    ).then(function (r) { if (run === st.run) { st.busy = false; st.result = r; repaint("hadith"); } });
  }
  function hadithBook(slug) { return HADITH_BOOKS[slug] ? HADITH_BOOKS[slug][lang] : slug; }

  function renderHadith(body, deep) {
    var st = state.hadith;
    var follow = HADITH_BOOKS[deep[0]] && /^\d+(-\d+)?$/.test(deep[1] || "") && st.deep !== deep.join("/");
    if (follow) {
      // a link from a source: #/explore/hadith/<book>/<number or range>
      st.deep = deep.join("/"); st.book = deep[0]; st.from = deep[1].split("-")[0]; st.to = deep[1].split("-")[1] || st.from;
    }
    body.innerHTML = '<form class="tool-panel" id="tool-form"><div class="tool-row">' +
        field(t("book"), "h-book", '<select id="h-book">' + options(Object.keys(HADITH_BOOKS).map(function (k) { return [k, hadithBook(k)]; }), st.book) + "</select>") +
        range(t("hadithNumbers"), "h-from", "h-to", st.from, st.to) + '<p class="tool-hint" id="h-count"></p></div>' + (HADITH_LANGS.length > 1 ? tagsHTML() : "") +
        (lang === "tr" && HADITH_LANGS.indexOf("tr") < 0 ? '<p class="tool-hint">' + esc(t("noteTr")) + "</p>" : "") +
        '<button class="button button--solid" type="submit">' + esc(t("loadHadith")) + "</button></form>" +
      '<details class="tool-panel h-chapters" id="h-toc" hidden><summary>' + esc(t("chapters")) + '</summary><div class="h-list" id="h-list"></div></details>' +
      '<div id="tool-out"></div>';

    function failed(err) { if (view && view.tool === "hadith" && !st.result) $("tool-out").innerHTML = notice(message(err), true); }
    var book = $("h-book");
    keep("h-from", st, "from"); keep("h-to", st, "to");
    function setRange(a, b) { st.from = $("h-from").value = String(a); st.to = $("h-to").value = String(b); }
    function bookInfo(reset) {
      var slug = st.book;
      list("hadith-books").then(function (rows) {
        if (st.book !== slug || !document.body.contains(book)) return;
        var total = (rows.filter(function (b) { return b.slug === slug; })[0] || {}).hadith_count;
        $("h-count").textContent = total ? t("available", { n: total.toLocaleString(lang) }) : "";
        if (total) $("h-from").max = $("h-to").max = total;
        if (reset) setRange(1, Math.min(10, total || 10));
      }).catch(failed);
      list("hadith-chapters", { book: slug }).then(function (rows) {
        if (st.book !== slug || !document.body.contains(book)) return;
        $("h-toc").hidden = !rows.length;
        $("h-list").innerHTML = rows.map(function (c) {
          return '<button type="button" data-a="' + c.hadith_start + '" data-b="' + c.hadith_end + '"><span lang="en">' + esc(c.name_en) + "</span><span>" + c.hadith_start + "–" + c.hadith_end + "</span></button>";
        }).join("");
      }).catch(function () { /* the chapters are only a shortcut */ });
    }
    var reload = HADITH_LANGS.length > 1 ? wireTags(st, function () {
      return list("hadith-languages", { book: st.book }).then(function (rows) { return rows.filter(function (l) { return HADITH_LANGS.indexOf(l.language_code) >= 0; }); });
    }, function (l) { return l.translator; }, failed) : function () {};
    book.addEventListener("change", function () { st.book = book.value; bookInfo(true); reload(); });
    $("h-list").addEventListener("click", function (e) {
      var b = e.target.closest("[data-a]");
      if (b) { setRange(b.getAttribute("data-a"), b.getAttribute("data-b")); $("h-from").focus(); }
    });
    $("tool-form").addEventListener("submit", function (e) { e.preventDefault(); loadHadiths(); });

    view.paint = function () {
      var out = $("tool-out"), r = st.result;
      if (st.busy) out.innerHTML = notice(t("loading"));
      else if (!r) out.innerHTML = "";
      else if (r.error) out.innerHTML = notice(message(r.error, "errNoHadith"), true);
      else out.innerHTML = r.data.hadiths.map(function (h) {
        return '<article class="wbw wbw--quran"><h3>' + esc(hadithBook(r.data.book) + " " + h.number) + (h.chapter_en ? ' <span lang="en">' + esc(h.chapter_en) + "</span>" : "") + "</h3>" +
          (h.arabic ? '<p class="scr scr--ar wbw-verse" lang="ar" dir="rtl">' + esc(h.arabic) + "</p>" : "") +
          '<div class="wbw-foot">' + r.data.languages.map(function (c) { return fullRow(c, (h.translations || {})[c]); }).join("") + "</div></article>";
      }).join("");
    };
    bookInfo(false);
    if (follow) loadHadiths(); else view.paint();
  }

  // ---------- the AI companions ----------
  var ASK = { muslim: "qa", bible: "bible-ai", dialogue: "joint-qa" };

  // Muslim AI and Bible AI send events ("data: {…}"), Dialogue AI sends one JSON answer.
  function askBackend(tool, question) {
    return fetch("/api/" + ASK[tool], {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: question, history: [] })
    }).then(function (res) {
      return res.text().then(function (text) {
        var out = null;
        if (/event-stream/.test(res.headers.get("Content-Type") || "")) {
          text.split(/\r?\n\r?\n/).forEach(function (part) {
            if (part.indexOf("data: ") !== 0) return;
            var evt = JSON.parse(part.slice(6));
            if (evt.type === "done") out = evt;
            if (evt.type === "error") throw failure(500, evt.message);
          });
        } else {
          try { out = JSON.parse(text); } catch (e) {}
          if (!res.ok) throw failure(res.status, out && typeof out.detail === "string" ? out.detail : "");
        }
        if (!out || !out.answer) throw failure(500, "empty");
        return out;
      });
    });
  }
  function askError(err) {
    if (/\b429\b|RESOURCE_EXHAUSTED|quota/i.test(err.message)) return "errBusy";
    if (err.message === "empty") return "noAnswer";
    return err.status ? "errAi" : "errDown";
  }

  function sourceRef(c, answerLang) {
    var l = SOURCE_LABELS[answerLang] || SOURCE_LABELS.en, ref = String(c.ref || ""), p = ref.split(":");
    if (c.type === "hadith") return (l[c.book] || c.book || "Hadith") + (c.number ? " " + c.number : "");
    if (c.type === "bible_verse") {
      return l.bible + " – " + (p.length === 3 ? (answerLang === "tr" && bookIndex[p[0]] != null ? BOOKS_TR[bookIndex[p[0]]] : p[0]) + " " + p[1] + ":" + p[2] : ref);
    }
    if (p.length !== 2) return l.verse + " – " + ref;
    var name = answerLang === "tr" && surahIds[p[0]] ? SURAHS_TR[surahIds[p[0]] - 1] : p[0];
    if (answerLang === "tr") return l.verse + " – " + name + " Suresi, " + p[1] + ". ayet";
    if (answerLang === "ar") return l.verse + " – سورة " + name + "، الآية " + p[1];
    return l.verse + " – " + name + " " + p[1];
  }
  // where a source can be read in full on this site
  function sourceLink(c) {
    var p = String(c.ref || "").split(":");
    if (c.type === "verse" && p.length === 2 && surahIds[p[0]] && /^\d+(-\d+)?$/.test(p[1])) return "#/explore/verses/" + encodeURIComponent(p[0]) + "/" + p[1];
    if (c.type === "hadith" && HADITH_BOOKS[c.book] && /^\d+$/.test(String(c.number))) return "#/explore/hadith/" + c.book + "/" + c.number;
    return "";
  }
  function source(c, answerLang) {
    var href = sourceLink(c), bible = c.type === "bible_verse";
    return '<article class="verse verse--' + (bible ? "bible" : "quran") + ' ai-source"><h4>' + esc(sourceRef(c, answerLang)) +
      (href ? ' <a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(t("open")) + " ↗</a>" : "") + "</h4>" +
      (c.arabic ? '<p class="scr scr--ar" lang="ar" dir="rtl">' + esc(c.arabic) + "</p>" : "") +
      (c.original ? "<p" + originalAttrs(c.original) + ">" + esc(c.original) + "</p>" : "") +
      (c.translation ? '<p dir="auto">' + esc(c.translation) + "</p>" : "") + "</article>";
  }
  function sources(title, items, answerLang) {
    return '<section class="ai-sources"><h3>' + esc(title) + "</h3>" +
      (items.length ? items.slice(0, 3).map(function (c) { return source(c, answerLang); }).join("") : '<p class="notice">' + esc(t("noSources")) + "</p>") +
      (items.length > 3 ? '<details><summary>' + esc(t("moreSources", { n: items.length - 3 })) + "</summary>" + items.slice(3).map(function (c) { return source(c, answerLang); }).join("") + "</details>" : "") +
      "</section>";
  }
  function paragraphs(tool, text) {
    var parts = String(text).split(/\n\n+/);
    if (tool === "dialogue") {
      // start a new paragraph where the answer turns from one tradition to the other
      var turn = /([.!?])\s+(?=(?:In Islam|Islamic|The Qur['’]?an|Qur['’]?anic|Muslim|From an Islamic|In Christianity|Christianity|Christian doctrine|Christian theology|The Christian|Biblical|The Bible|In the Bible|Conversely|In contrast|By contrast|However)\b)/gi;
      parts = parts.join("\n\n").replace(turn, "$1\n\n").split(/\n\n+/);
    }
    return parts.filter(function (p) { return p.trim(); }).map(function (p) {
      var html = esc(p.trim());
      if (tool === "dialogue") html = html.replace(/\b(Islam|Islamic|Muslims?|Christianity|Christians?|Biblical|Bible)\b/gi, "<strong>$1</strong>");
      return "<p>" + html + "</p>";
    }).join("");
  }
  function answerHTML(tool, turn) {
    var a = turn.data, al = String(a.lang || "en"), cites = a.citations || [];
    var isBible = function (c) { return c.type === "bible_verse"; };
    var mode = tool === "dialogue" && { synthesized: "synthesized", bible: "bibleOnly", quran: "quranOnly" }[a.mode];
    var answer = '<section class="ai-answer"><h3>' + esc(t(key("ask", tool))) + "</h3>" +
      (mode ? '<p class="ai-mode ai-mode--' + a.mode + '">' + esc(t(mode)) + "</p>" : "") +
      '<div lang="' + esc(al) + '" dir="auto">' + paragraphs(tool, a.answer) + "</div>" +
      (a.cached ? '<p class="tool-hint">' + esc(t("cached")) + "</p>" : "") + "</section>";
    return '<p class="ai-question" dir="auto">' + esc(turn.q) + "</p>" + (tool === "dialogue" ?
      '<div class="ai-body ai-body--three">' + sources(t("islamSources"), cites.filter(function (c) { return !isBible(c); }), al) + answer + sources(t("bibleSources"), cites.filter(isBible), al) + "</div>" :
      '<div class="ai-body">' + sources(t("topSources"), cites, al) + answer + "</div>");
  }

  function renderAsk(body, tool) {
    var st = state[tool], timer = null;
    body.innerHTML = '<div id="tool-out"></div><form class="tool-panel" id="tool-form">' +
      field(t("question"), "ask-q", '<textarea id="ask-q" rows="3" maxlength="2000" placeholder="' + esc(t("placeholder")) + '">' + esc(st.draft || "") + "</textarea>") +
      '<div class="ai-send"><button class="button button--solid" type="submit" id="ask-go">' + esc(t("askBtn")) + '</button><p class="ai-status" id="ask-status"></p></div></form>';
    var input = $("ask-q");
    keep("ask-q", st, "draft");
    function send() {
      var question = input.value.trim();
      if (!question || st.since) return;
      st.since = Date.now(); st.error = null; repaint(tool);
      Promise.all([askBackend(tool, question), loadNames()]).then(function (r) {
        st.turn = { q: question, data: r[0] }; st.draft = "";
      }).catch(function (err) { st.error = askError(err); }).then(function () { st.since = 0; repaint(tool); });
    }
    $("tool-form").addEventListener("submit", function (e) { e.preventDefault(); send(); });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); send(); } });

    var shown = null;
    view.paint = function (again) {
      clearInterval(timer);
      var status = $("ask-status");
      input.disabled = $("ask-go").disabled = !!st.since;
      if (st.since) {
        status.innerHTML = '<span role="status">' + esc(t("composing")) + '</span> <span aria-hidden="true" id="ask-secs"></span>';
        var tick = function () { $("ask-secs").textContent = ((Date.now() - st.since) / 1000).toFixed(1) + "s"; };
        tick(); timer = setInterval(tick, 100);
      } else status.innerHTML = st.error ? '<span class="tool-error" role="alert">' + esc(t(st.error)) + "</span>" : "";
      if (!st.since) input.value = st.draft || "";
      if (st.turn && (again || shown !== st.turn)) { shown = st.turn; $("tool-out").innerHTML = answerHTML(tool, st.turn); }
    };
    view.paint();
    return function () { clearInterval(timer); };
  }

  // ---------- pages ----------
  function cards(group, heading) {
    return '<ul class="tool-cards">' + GROUPS[group].map(function (tool) {
      var k = key(group, tool);
      return '<li class="tool-card tool-card--' + k + '"><span class="tool-card__icon">' + ICONS[k] + "</span><" + heading + '><a href="#/' + group + "/" + tool + '">' + esc(t(k)) + "</a></" + heading + "><p>" + esc(t(k + "Note")) + "</p></li>";
    }).join("") + "</ul>";
  }

  window.ScriptureTools = {
    // true for the addresses this file looks after; no series may be called "explore" or "ask"
    has: function (parts) { return !!GROUPS[parts[0]] && (parts.length === 1 || GROUPS[parts[0]].indexOf(parts[1]) >= 0); },
    name: function (group, siteLang) { lang = siteLang; return t(group); },
    home: function (siteLang) {
      lang = siteLang;
      return ["explore", "ask"].map(function (g) {
        return '<section class="tool-home"><h2 class="section-title">' + esc(t(g + "Title")) + "</h2>" + cards(g, "h3") + "</section>";
      }).join("");
    },
    // opts: main, lang, parts, siteName, crumbs
    render: function (opts) {
      lang = opts.lang;
      var group = opts.parts[0], tool = opts.parts[1], home = { text: opts.siteName, href: "#/" };
      if (!tool) {
        document.title = t(group + "Title") + " — " + opts.siteName;
        opts.main.innerHTML = opts.crumbs([home, { text: t(group) }]) +
          '<header class="series-head"><h1>' + esc(t(group + "Title")) + "</h1><p>" + esc(t(group + "Note")) + "</p></header>" + cards(group, "h2");
        return null;
      }
      var k = key(group, tool), leave = null;
      document.title = t(k) + " — " + opts.siteName;
      opts.main.innerHTML = opts.crumbs([home, { text: t(group), href: "#/" + group }, { text: t(k) }]) +
        '<nav class="tool-tabs" aria-label="' + esc(t("tools")) + '">' + GROUPS[group].map(function (x) {
          return '<a href="#/' + group + "/" + x + '"' + (x === tool ? ' aria-current="page"' : "") + ">" + esc(t(key(group, x))) + "</a>";
        }).join("") + "</nav>" +
        '<header class="tool-head"><h1>' + esc(t(k)) + "</h1><p>" + esc(t(k + "Note")) + (group === "ask" ? " " + esc(t("aiCare")) : "") + "</p></header>" +
        '<div id="tool-body"></div>';
      var body = $("tool-body"), deep = opts.parts.slice(2);
      view = { tool: tool, paint: function () {} };
      if (group === "ask") leave = renderAsk(body, tool);
      else ({ verses: renderVerses, wbw: renderWbw, hadith: renderHadith })[tool](body, deep);
      // a result found in English gets its Turkish names once they are loaded
      var mine = view;
      if (lang === "tr" && (state[tool].result || state[tool].turn)) loadNames().then(function () { if (view === mine) view.paint(true); });
      return function () { view = null; if (leave) leave(); };
    }
  };
})();
