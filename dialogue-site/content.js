/*
  All the content of the site lives in this file.

  SITE    — the name and short description shown at the top.
  SERIES  — each topic the group studies. A series has one or more sessions.

  Each session:
    number   — the session number inside its series
    title, summary
    bible / quran — the readings (leave a list empty if not used)
    image    — picture for the session list (16:9, e.g. 1280×720)
    poster   — picture shown on the video before it plays
    pdf      — PDF file in the pdfs/ folder
    videos   — one or more videos. Use a YouTube ID (the part after "youtu.be/")
               or a file in the videos/ folder. If both are filled, YouTube is used.
    audio    — the PDF read aloud: one entry per track (label, length, file).

  Turkish: the site has an English / Türkçe switch. Put the Turkish version of
  a field in a "tr" block next to it, for example
    title: "Crossing the Sea",
    tr: { title: "Denizin Yarılması", summary: "…" }
  Anything without a Turkish version is shown in English.
*/
window.SITE = {
  name: "Faith Dialogues",
  // The session shown as "Newest session" on the home page. Remove this line to show the last session added.
  latest: { series: "moses", session: 6 },
  tagline: "Christians and Muslims reading the Bible and the Qur’an side by side. Each session has a video and a PDF of the readings.",
  tr: {
    tagline: "Hristiyanlar ve Müslümanlar, Kitab-ı Mukaddes’i ve Kur’an’ı yan yana okuyor. Her oturumun bir videosu ve okumaların bir PDF’i var."
  }
};

window.SERIES = [
  {
    id: "moses",
    title: "Moses in the Bible and the Qur’an",
    summary: "The life of Moses, read session by session in Exodus and in the Qur’an.",
    image: "assets/moses/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008 (Session 4 uses a working translation). " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. Musa",
      summary: "Hz. Musa’nın hayatı, oturum oturum Çıkış kitabında ve Kur’an’da okunuyor.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. 4. oturumun Türkçesi NIV’den çalışma çevirisidir (Claude ile hazırlanmıştır). " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "Birth and Upbringing",
        summary:
          "Pharaoh oppresses Israel and orders the Hebrew boys killed. The midwives refuse, the mother hides her son in a basket on the Nile, " +
          "and Pharaoh's daughter draws him out of the water. The Qur'an tells how God inspired the mother and returned the child to her.",
        bible: ["Exodus 1:1 – 2:10"],
        quran: ["Al-Qasas 28:3–13", "Ta-Ha 20:37–40"],
        tr: {
          title: "Doğum ve Sarayda Büyümesi",
          summary: "Firavun İsrailoğullarına zulmeder ve İbrani erkek bebeklerin öldürülmesini emreder. Ebeler buna uymaz; anne oğlunu bir sepete koyup Nil’e bırakır, Firavun’un kızı da onu sudan çıkarır. Kur’an, Allah’ın anneye nasıl ilham ettiğini ve çocuğu ona nasıl geri verdiğini anlatır.",
          bible: ["Çıkış 1:1 – 2:10"],
          quran: ["Kasas 28:3–13", "Tâ-Hâ 20:37–40"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/moses/session1-card.jpg",
        poster: "../assets/moses/session1-poster.jpg",
        pdf: "../pdfs/moses/Moses_Session1_Birth_and_Upbringing.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "7:27", youtube: "ova378OBr-A", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:59", file: "../assets/moses/session1-bible.mp3", lengthTr: "4:18", fileTr: "../assets/moses/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "3:43", file: "../assets/moses/session1-quran.mp3", lengthTr: "4:55", fileTr: "../assets/moses/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:13", file: "../assets/moses/session1-compare.mp3", lengthTr: "3:41", fileTr: "../assets/moses/tr/session1-compare.mp3" }
        ]
      },
      {
        number: 2,
        title: "Flight to Midian",
        summary:
          "Moses grows up, kills an Egyptian, and flees to Midian after his own people reject him. At a well he helps the shepherd's daughters, " +
          "marries, and names his son Gershom. The Qur'an adds his repentance, his prayers on the road, and his years of service.",
        bible: ["Exodus 2:11–22", "Acts 7:23–29"],
        quran: ["Al-Qasas 28:14–28", "Ash-Shu’ara 26:18–21"],
        tr: {
          title: "Medyen’e Kaçış",
          summary: "Musa büyür, bir Mısırlıyı öldürür ve kendi halkı onu reddedince Medyen’e kaçar. Bir kuyunun başında çobanın kızlarına yardım eder, evlenir ve oğluna Gerşom adını verir. Kur’an buna Musa’nın tövbesini, yoldaki dualarını ve yıllarca süren hizmetini ekler.",
          bible: ["Çıkış 2:11–22", "Elçilerin İşleri 7:23–29"],
          quran: ["Kasas 28:14–28", "Şuarâ 26:18–21"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/moses/session2-card.jpg",
        poster: "../assets/moses/session2-poster.jpg",
        pdf: "../pdfs/moses/Moses_Session2_Flight_to_Midian.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "7:54", youtube: "PnkeDSW6vjg", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:37", file: "../assets/moses/session2-bible.mp3", lengthTr: "3:09", fileTr: "../assets/moses/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "4:35", file: "../assets/moses/session2-quran.mp3", lengthTr: "5:35", fileTr: "../assets/moses/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:07", file: "../assets/moses/session2-compare.mp3", lengthTr: "4:34", fileTr: "../assets/moses/tr/session2-compare.mp3" }
        ]
      },
      {
        number: 3,
        title: "The Burning Bush and the Call",
        summary:
          "At Horeb, God calls Moses from a bush that burns but is not consumed, reveals his name, and gives him signs: the staff, the hand, " +
          "and water turned to blood. Moses hesitates, and Aaron is given as his helper. The Qur'an tells the same call in Ta-Ha, An-Naml and Al-Qasas.",
        bible: ["Exodus 3–4"],
        quran: ["Ta-Ha 20:9–48", "An-Naml 27:7–12", "Al-Qasas 28:29–35"],
        tr: {
          title: "Yanan Ağaç ve Peygamberlik",
          summary: "Horev’de Allah, yanıp da tükenmeyen bir ağaçtan Musa’ya seslenir, adını bildirir ve ona işaretler verir: asâ, el ve kana dönen su. Musa tereddüt eder; Harun ona yardımcı olarak verilir. Kur’an aynı çağrıyı Tâ-Hâ, Neml ve Kasas surelerinde anlatır.",
          bible: ["Çıkış 3–4"],
          quran: ["Tâ-Hâ 20:9–48", "Neml 27:7–12", "Kasas 28:29–35"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/moses/session3-card.jpg",
        poster: "../assets/moses/session3-poster.jpg",
        pdf: "../pdfs/moses/Moses_Session3_Burning_Bush.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "10:27", youtube: "8uPDARHZUw4", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "8:04", file: "../assets/moses/session3-bible.mp3", lengthTr: "8:29", fileTr: "../assets/moses/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "8:00", file: "../assets/moses/session3-quran.mp3", lengthTr: "9:45", fileTr: "../assets/moses/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:50", file: "../assets/moses/session3-compare.mp3", lengthTr: "4:28", fileTr: "../assets/moses/tr/session3-compare.mp3" }
        ]
      },
      {
        number: 4,
        title: "Pharaoh, the Signs, and the Magicians",
        summary:
          "Moses and Aaron ask Pharaoh to let Israel go. Aaron's staff becomes a serpent, the plagues fall on Egypt, " +
          "the magicians are outdone, and Israel leaves after the Passover. The Qur'an tells the same confrontation, " +
          "with the shining hand and the magicians who come to faith.",
        bible: ["Exodus 5–12"],
        quran: ["Al-A’raf 7:103–135", "Ash-Shu’ara 26:10–51", "Ta-Ha 20:56–76"],
        tr: {
          title: "Firavun’la Yüzleşme, Mucizeler ve Sihirbazlar",
          summary: "Musa ile Harun, Firavun’dan İsrailoğullarını salıvermesini ister. Harun’un asâsı yılana döner, Mısır’a belalar iner, sihirbazlar yenilir ve İsrailoğulları Fısıh’tan sonra Mısır’dan çıkar. Kur’an aynı yüzleşmeyi, parlayan el mucizesi ve iman eden sihirbazlarla birlikte anlatır.",
          bible: ["Çıkış 5–12"],
          quran: ["A’râf 7:103–135", "Şuarâ 26:10–51", "Tâ-Hâ 20:56–76"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "assets/moses/session4-card.jpg",
        poster: "assets/moses/session4-poster.jpg",
        pdf: "pdfs/moses/Moses_Session4_Pharaoh_and_the_Signs.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "13:13", youtube: "GrHtM6oQraE", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "32:17", file: "../assets/moses/session4-bible.mp3", lengthTr: "35:41", fileTr: "../assets/moses/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "13:40", file: "../assets/moses/session4-quran.mp3", lengthTr: "18:20", fileTr: "../assets/moses/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:44", file: "../assets/moses/session4-compare.mp3", lengthTr: "5:18", fileTr: "../assets/moses/tr/session4-compare.mp3" }
        ]
      }
      ,{
        number: 5,
        title: "Crossing the Sea",
        summary:
          "Pharaoh pursues Israel to the sea. God parts the waters, Israel crosses on dry ground, and Pharaoh's army drowns; " +
          "Moses and Miriam sing God's praise. The Qur'an tells the same crossing, Moses' prayer before it, and Pharaoh's " +
          "belief at the moment of drowning, too late, with his body kept as a sign.",
        bible: ["Exodus 13:17 – 15:27", "Psalms 106:7–12; 136:13–15", "Hebrews 11:29"],
        quran: ["Ash-Shu’ara 26:52–68", "Ad-Dukhan 44:23–31", "Ta-Ha 20:77–79", "Yunus 10:88–92", "Al-A’raf 7:136–137", "Al-Baqarah 2:49–50", "Az-Zukhruf 43:55–56"],
        tr: {
          title: "Denizin Yarılması",
          summary: "Firavun İsrailoğullarını denize kadar kovalar. Allah suları yarar, İsrailoğulları kuru yerden geçer ve Firavun’un ordusu boğulur; Musa ile Miryam Allah’a övgüler söyler. Kur’an da aynı geçişi anlatır; ayrıca Musa’nın geçişten önceki duasını, Firavun’un boğulurken artık geç kalmış imanını ve bedeninin bir ibret olarak korunduğunu bildirir.",
          bible: ["Çıkış 13:17 – 15:27", "Mezmurlar 106:7–12; 136:13–15", "İbraniler 11:29"],
          quran: ["Şuarâ 26:52–68", "Duhân 44:23–31", "Tâ-Hâ 20:77–79", "Yunus 10:88–92", "A’râf 7:136–137", "Bakara 2:49–50", "Zuhruf 43:55–56"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/moses/session5-card-v2.jpg",
        poster: "../assets/moses/session5-poster-v2.jpg",
        pdf: "../assets/moses/Moses_Session5_Crossing_the_Sea.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "4:45", youtube: "D2UJxftrECQ", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } },
          { label: "Narrated story (Turkish narration)", length: "5:04", youtube: "afPcZdZ359U", file: "", lang: "tr", tr: { label: "Anlatımlı hikâye (Türkçe)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "10:54", file: "../assets/moses/session5-bible.mp3", lengthTr: "11:26", fileTr: "../assets/moses/tr/session5-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "7:19", file: "../assets/moses/session5-quran.mp3", lengthTr: "8:51", fileTr: "../assets/moses/tr/session5-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "5:08", file: "../assets/moses/session5-compare.mp3", lengthTr: "5:37", fileTr: "../assets/moses/tr/session5-compare.mp3" }
        ]
      }
      ,{
        number: 6,
        title: "Sinai and the Tablets",
        summary:
          "Israel camps at Mount Sinai. God comes down on the mountain in fire and cloud, gives the Ten Commandments, " +
          "and calls Moses up for forty days to receive the tablets of stone; Moses asks to see God's glory. " +
          "The Qur'an tells of Moses' forty nights with his Lord, his request to see Him and the mountain that crumbles, " +
          "the Tablets, the mount raised over the people, and the commandments of Al-An'am 6:151–153.",
        bible: ["Exodus 19–20", "Exodus 24:12–18; 31:18", "Exodus 33:18–23"],
        quran: ["Al-A’raf 7:142–145, 171", "Maryam 19:51–52", "An-Nisa 4:164", "Al-Baqarah 2:63", "Al-An’am 6:151–153"],
        tr: {
          title: "Sina ve Levhalar",
          summary: "İsrailoğulları Sina Dağı’nın eteğinde konaklar. Allah ateş ve bulut içinde dağa iner, On Emir’i verir ve taş levhaları vermek için Musa’yı kırk gün boyunca dağa çağırır; Musa Allah’ın görkemini görmek ister. Kur’an da Musa’nın Rabbiyle buluştuğu kırk geceyi, O’nu görme isteğini ve paramparça olan dağı, Levhalar’ı, halkın üzerine kaldırılan dağı ve En’âm 6:151–153’teki emirleri anlatır.",
          bible: ["Çıkış 19–20", "Çıkış 24:12–18; 31:18", "Çıkış 33:18–23"],
          quran: ["A’râf 7:142–145, 171", "Meryem 19:51–52", "Nisâ 4:164", "Bakara 2:63", "En’âm 6:151–153"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/moses/session6-card-v2.jpg",
        poster: "../assets/moses/session6-poster-v2.jpg",
        pdf: "../pdfs/moses/Moses_Session6_Sinai_and_the_Tablets.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "6:54", youtube: "CzsekrwZlno", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } },
          { label: "Narrated story (Turkish narration)", length: "7:37", youtube: "1zgJN8OwItk", file: "", lang: "tr", tr: { label: "Anlatımlı hikâye (Türkçe)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "8:54", file: "../assets/moses/session6-bible.mp3", lengthTr: "8:51", fileTr: "../assets/moses/tr/session6-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "5:41", file: "../assets/moses/session6-quran.mp3", lengthTr: "6:56", fileTr: "../assets/moses/tr/session6-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:42", file: "../assets/moses/session6-compare.mp3", lengthTr: "4:13", fileTr: "../assets/moses/tr/session6-compare.mp3" }
        ]
      }
      /* Next session — remove the comment marks and fill in:
      ,{
        number: 7,
        title: "",
        summary: "",
        bible: [""],
        quran: [""],
        image: "assets/moses/session7-card.jpg",
        poster: "assets/moses/session7-poster.jpg",
        pdf: "pdfs/moses/Moses_Session7.pdf",
        pdfNote: "English and Turkish, side by side",
        tr: { title: "", summary: "", bible: [""], quran: [""], pdfNote: "İngilizce ve Türkçe, yan yana" },
        videos: [ { label: "Narrated story", length: "", youtube: "", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } } ]
      }
      */
    ]
  }

  ,{
    id: "noah",
    title: "Noah in the Bible and the Qur’an",
    summary: "The story of Noah, read session by session in Genesis and in the Qur’an.",
    image: "../assets/noah/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. Nuh",
      summary: "Hz. Nuh’un hikâyesi, oturum oturum Yaratılış kitabında ve Kur’an’da okunuyor.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "Noah’s Call and a Corrupted World",
        summary:
          "Noah is born, and the world around him fills with wickedness and violence; the Lord is grieved, but Noah finds favor in His eyes. " +
          "The Qur’an gives a whole surah to Noah’s call: night and day, in public and in private, he warns his people and invites them to ask forgiveness, " +
          "while they shut their ears and cling to their idols, for “a thousand years save fifty.”",
        bible: ["Genesis 5:28 – 6:13"],
        quran: ["Nuh 71:1–28", "Al-A’raf 7:59–64", "Al-Ankabut 29:14–15"],
        tr: {
          title: "Nuh’un Çağrısı ve Bozulan Dünya",
          summary: "Nuh doğar; çevresindeki dünya kötülük ve zorbalıkla dolar. RAB’bin yüreği sızlar, ama Nuh O’nun gözünde lütuf bulur. Kur’an, Nuh’un çağrısına bütün bir sure ayırır: Nuh gece gündüz, açıktan ve gizlice halkını uyarır ve onları bağışlanma dilemeye davet eder; halkı ise “bin yıldan elli yıl eksik” bir süre boyunca kulaklarını tıkar ve putlarına sarılır.",
          bible: ["Yaratılış 5:28 – 6:13"],
          quran: ["Nûh 71:1–28", "A’râf 7:59–64", "Ankebût 29:14–15"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/noah/session1-card.jpg",
        poster: "../assets/noah/session1-poster.jpg",
        pdf: "../pdfs/noah/Noah_Session1_Noahs_Call.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "4:31", youtube: "h6oQpNjMrxI", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:29", file: "../assets/noah/session1-bible.mp3", lengthTr: "2:28", fileTr: "../assets/noah/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "5:27", file: "../assets/noah/session1-quran.mp3", lengthTr: "6:30", fileTr: "../assets/noah/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:58", file: "../assets/noah/session1-compare.mp3", lengthTr: "4:35", fileTr: "../assets/noah/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "The Ark and the Debate",
        summary:
          "God tells Noah to build an ark of cypress wood and promises a covenant, and Noah does everything God commands. The Qur’an tells the debate around it: the leaders scorn Noah as a mortal followed by the lowliest, he asks no wage and will not drive away the poor believers, and they mock him as he builds the Ark under God’s eyes.",
        bible: ["Genesis 6:14–22"],
        quran: ["Hud 11:25–39", "Al-Mu’minun 23:23–27", "Ash-Shu’ara 26:105–118", "Yunus 10:71–72"],
        tr: {
          title: "Gemi ve Kavmiyle Tartışma",
          summary: "Tanrı Nuh’a gofer ağacından bir gemi yapmasını söyler ve bir antlaşma vaat eder; Nuh da Tanrı’nın bütün buyruklarını yerine getirir. Kur’an ise etrafındaki tartışmayı anlatır: ileri gelenler Nuh’u ayak takımının uyduğu sıradan bir insan diye küçümser; Nuh ücret istemez, fakir mü’minleri kovmaz ve Allah’ın gözetimi altında gemiyi yaparken halkı onunla alay eder.",
          bible: ["Yaratılış 6:14–22"],
          quran: ["Hûd 11:25–39", "Mü’minûn 23:23–27", "Şuarâ 26:105–118", "Yûnus 10:71–72"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/noah/session2-card.jpg",
        poster: "../assets/noah/session2-poster.jpg",
        pdf: "../pdfs/noah/Noah_Session2_The_Ark.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:37", youtube: "Gd9MeJLv1fo", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "1:28", file: "../assets/noah/session2-bible.mp3", lengthTr: "1:25", fileTr: "../assets/noah/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "7:15", file: "../assets/noah/session2-quran.mp3", lengthTr: "9:48", fileTr: "../assets/noah/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:52", file: "../assets/noah/session2-compare.mp3", lengthTr: "4:16", fileTr: "../assets/noah/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "The Flood and Noah’s Son",
        summary:
          "Noah and his family enter the ark, the Lord shuts them in, and the waters cover the earth until God remembers Noah; the dove returns with an olive leaf. The Qur’an tells of the Ark sailing in God’s name, Noah’s son who seeks refuge on a mountain and drowns, Noah’s plea for him, and the Ark coming to rest on al-Jūdī.",
        bible: ["Genesis 7:1 – 8:19"],
        quran: ["Hud 11:40–49", "Al-Mu’minun 23:28–30", "Ash-Shu’ara 26:119–122", "Yunus 10:73", "Al-Qamar 54:9–15"],
        tr: {
          title: "Tufan ve Nuh’un Oğlu",
          summary: "Nuh ve ailesi gemiye biner, RAB kapıyı ardından kapar ve sular, Tanrı Nuh’u anımsayıncaya dek yeryüzünü kaplar; güvercin bir zeytin yaprağıyla döner. Kur’an, Allah’ın adıyla akıp giden gemiyi, bir dağa sığınmak isteyip boğulan Nuh’un oğlunu, Nuh’un onun için yalvarışını ve geminin Cudi’ye oturmasını anlatır.",
          bible: ["Yaratılış 7:1 – 8:19"],
          quran: ["Hûd 11:40–49", "Mü’minûn 23:28–30", "Şuarâ 26:119–122", "Yûnus 10:73", "Kamer 54:9–15"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/noah/session3-card.jpg",
        poster: "../assets/noah/session3-poster.jpg",
        pdf: "../pdfs/noah/Noah_Session3_The_Flood.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "4:06", youtube: "_9NPsniMi5Q", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "5:26", file: "../assets/noah/session3-bible.mp3", lengthTr: "5:08", fileTr: "../assets/noah/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "5:29", file: "../assets/noah/session3-quran.mp3", lengthTr: "6:46", fileTr: "../assets/noah/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:43", file: "../assets/noah/session3-compare.mp3", lengthTr: "4:14", fileTr: "../assets/noah/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "After the Flood: Covenant and Legacy",
        summary:
          "Noah builds an altar, and God makes a covenant with every living creature, setting the rainbow in the clouds; Genesis also tells of Noah’s vineyard and his death at 950. The New Testament remembers the days of Noah and his faith. The Qur’an greets him with “Peace be upon Noah among all beings” and gives his wife as a warning example.",
        bible: ["Genesis 8:20 – 9:29", "Matthew 24:37–39", "Luke 17:26–27", "Hebrews 11:7", "1 Peter 3:20", "2 Peter 2:5"],
        quran: ["As-Saffat 37:75–82", "Al-Anbiya 21:76–77", "At-Tahrim 66:10"],
        tr: {
          title: "Tufandan Sonra: Antlaşma ve Miras",
          summary: "Nuh bir sunak yapar; Tanrı bütün canlılarla bir antlaşma yapar ve yayını bulutlara yerleştirir. Yaratılış ayrıca Nuh’un bağını ve 950 yaşında ölümünü anlatır. Yeni Antlaşma Nuh’un günlerini ve imanını anar. Kur’an ise onu “Bütün varlıklar içinde selâm olsun Nuh’a!” diye selâmlar ve hanımını bir ibret örneği olarak gösterir.",
          bible: ["Yaratılış 8:20 – 9:29", "Matta 24:37–39", "Luka 17:26–27", "İbraniler 11:7", "1. Petrus 3:20", "2. Petrus 2:5"],
          quran: ["Sâffât 37:75–82", "Enbiyâ 21:76–77", "Tahrîm 66:10"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/noah/session4-card.jpg",
        poster: "../assets/noah/session4-poster.jpg",
        pdf: "../pdfs/noah/Noah_Session4_After_the_Flood.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:32", youtube: "eF1XU23bN9I", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "5:56", file: "../assets/noah/session4-bible.mp3", lengthTr: "6:13", fileTr: "../assets/noah/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:48", file: "../assets/noah/session4-quran.mp3", lengthTr: "2:14", fileTr: "../assets/noah/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:48", file: "../assets/noah/session4-compare.mp3", lengthTr: "4:22", fileTr: "../assets/noah/tr/session4-compare.mp3" }
        ]
      }
    ]
  }

  ,{
    id: "abraham",
    title: "Abraham in the Bible and the Qur’an",
    summary: "The story of Abraham, the friend of God, read session by session in Genesis and in the Qur’an.",
    image: "../assets/abraham/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. İbrahim",
      summary: "Allah’ın dostu Hz. İbrahim’in hikâyesi, oturum oturum Yaratılış kitabında ve Kur’an’da okunuyor.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "The Idols and the Fire",
        summary: "Abraham grows up among people who worship idols. Genesis tells how God called Abram to leave his country and promised that “all peoples on earth will be blessed through you.” In the Qur’an, Abraham watches a star, the moon and the sun set and says, “I love not the things that set”; he breaks the idols, and when his people throw him into the fire, God commands: “O fire, be cool and peaceful for Abraham!”",
        bible: ["Genesis 11:26–12:9", "Joshua 24:2–3", "Acts 7:2–4"],
        quran: ["Al-An‘am 6:74–83", "Al-Anbiya’ 21:51–70"],
        tr: {
          title: "Putlar ve Ateş",
          summary: "İbrahim putlara tapan bir halkın içinde büyür. Yaratılış, Tanrı’nın Avram’ı ülkesini bırakmaya çağırdığını ve “Yeryüzündeki bütün halklar senin aracılığınla kutsanacak” diye vaat ettiğini anlatır. Kur’an’da İbrahim yıldızın, ayın ve güneşin battığını görür ve “Ben, batıp gidenleri sevmem” der; putları kırar, halkı onu ateşe atınca Allah buyurur: “Ey ateş! İbrahim’e karşı serin ve selâmet ol!”",
          bible: ["Yaratılış 11:26–12:9", "Yeşu 24:2–3", "Elçilerin İşleri 7:2–4"],
          quran: ["En‘âm 6:74–83", "Enbiyâ 21:51–70"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/abraham/session1-card.jpg",
        poster: "../assets/abraham/session1-poster.jpg",
        pdf: "../pdfs/abraham/Abraham_Session1_The_Idols_and_the_Fire.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:40", youtube: "QmhWYz0jwDw", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:21", file: "../assets/abraham/session1-bible.mp3", lengthTr: "3:37", fileTr: "../assets/abraham/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "5:15", file: "../assets/abraham/session1-quran.mp3", lengthTr: "6:29", fileTr: "../assets/abraham/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:51", file: "../assets/abraham/session1-compare.mp3", lengthTr: "4:08", fileTr: "../assets/abraham/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "The Journey and the Covenant",
        summary: "Abraham sets out without knowing where he is going. God tells him to count the stars, “Abram believed the Lord, and he credited it to him as righteousness,” and Abram becomes Abraham, “father of many nations.” In the Qur’an he pleads gently with his father, says “I am emigrating to my Lord,” answers a proud king, and asks God to show him how He gives life, “that my heart may be at rest.”",
        bible: ["Genesis 13:14–18; 14:18–20; 15; 17:1–8", "Hebrews 11:8–10", "Romans 4:18–22"],
        quran: ["Maryam 19:41–50", "Al-‘Ankabut 29:24–27", "Al-Baqarah 2:258–260"],
        tr: {
          title: "Yolculuk ve Antlaşma",
          summary: "İbrahim nereye gideceğini bilmeden yola çıkar. Tanrı ona yıldızları saymasını söyler; “Avram RAB’be iman etti, RAB bunu ona doğruluk saydı” ve Avram, “birçok ulusun babası” İbrahim olur. Kur’an’da babasına şefkatle seslenir, “Rabbime hicret ediyorum” der, kibirli bir hükümdara cevap verir ve kalbi tam tatmin olsun diye Allah’tan ölüleri nasıl dirilttiğini göstermesini ister.",
          bible: ["Yaratılış 13:14–18; 14:18–20; 15; 17:1–8", "İbraniler 11:8–10", "Romalılar 4:18–22"],
          quran: ["Meryem 19:41–50", "Ankebût 29:24–27", "Bakara 2:258–260"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/abraham/session2-card.jpg",
        poster: "../assets/abraham/session2-poster.jpg",
        pdf: "../pdfs/abraham/Abraham_Session2_The_Journey_and_the_Covenant.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:23", youtube: "xBqEocCqVlc", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "5:51", file: "../assets/abraham/session2-bible.mp3", lengthTr: "6:00", fileTr: "../assets/abraham/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "5:00", file: "../assets/abraham/session2-quran.mp3", lengthTr: "6:30", fileTr: "../assets/abraham/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:05", file: "../assets/abraham/session2-compare.mp3", lengthTr: "4:17", fileTr: "../assets/abraham/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "Hagar, Ishmael and the House",
        summary: "Hagar flees into the desert and meets “the God who sees me.” Ishmael is born, then Isaac, and Hagar and her son are sent away until God opens her eyes to a well. In the Qur’an Abraham settles some of his offspring “in an uncultivable valley near Your Sacred House,” and with Ishmael raises the foundations of the House, praying: “Our Lord! Accept this from us.”",
        bible: ["Genesis 16:1–16; 21:1–21"],
        quran: ["Ibrahim 14:35–41", "Al-Baqarah 2:124–129", "Al-Hajj 22:26–27"],
        tr: {
          title: "Hacer, İsmail ve Kâbe",
          summary: "Hacer çöle kaçar ve “Beni gören Tanrı” ile karşılaşır. İsmail, ardından İshak doğar; Hacer ile oğlu uzaklaştırılır, ta ki Tanrı Hacer’in gözlerini bir kuyuya açana dek. Kur’an’da İbrahim soyunun bir kısmını “Kutsal Evin’in yanında ekin bitmez bir vadiye” yerleştirir ve İsmail’le birlikte Ev’in temellerini yükseltirken dua eder: “Rabbimiz, bizden bu yaptığımızı kabul buyur.”",
          bible: ["Yaratılış 16:1–16; 21:1–21"],
          quran: ["İbrâhîm 14:35–41", "Bakara 2:124–129", "Hac 22:26–27"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/abraham/session3-card.jpg",
        poster: "../assets/abraham/session3-poster.jpg",
        pdf: "../pdfs/abraham/Abraham_Session3_Hagar_Ishmael_and_the_House.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:54", youtube: "z1uJA7VikFg", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "4:56", file: "../assets/abraham/session3-bible.mp3", lengthTr: "4:52", fileTr: "../assets/abraham/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "4:47", file: "../assets/abraham/session3-quran.mp3", lengthTr: "6:32", fileTr: "../assets/abraham/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:08", file: "../assets/abraham/session3-compare.mp3", lengthTr: "4:05", fileTr: "../assets/abraham/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "The Angel Guests and Lot",
        summary: "Three visitors come to Abraham’s tent, and he hurries to serve them a calf. They bring news of a son, and Sarah laughs. In Genesis Abraham pleads for Sodom, from fifty righteous down to ten; in the Qur’an the guests greet him with “Peace!”, do not eat, and tell him to cease arguing for the people of Lot. Lot is led out before the cities are overthrown.",
        bible: ["Genesis 18:1–33; 19:12–29", "Hebrews 13:2", "Luke 17:28–29, 32"],
        quran: ["Hud 11:69–76, 81–83", "Adh-Dhariyat 51:24–37"],
        tr: {
          title: "Melek Misafirler ve Lut",
          summary: "Üç konuk İbrahim’in çadırına gelir; o da hemen onlara bir dana ikram eder. Bir oğul müjdesi getirirler, Sara güler. Yaratılış’ta İbrahim elli doğru kişiden ona kadar Sodom için yalvarır; Kur’an’da misafirler “Selâm!” der, yemekten yemez ve İbrahim’e Lût kavmi için tartışmaktan vazgeçmesini söyler. Kentler yerle bir edilmeden önce Lut dışarı çıkarılır.",
          bible: ["Yaratılış 18:1–33; 19:12–29", "İbraniler 13:2", "Luka 17:28–29, 32"],
          quran: ["Hûd 11:69–76, 81–83", "Zâriyât 51:24–37"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/abraham/session4-card.jpg",
        poster: "../assets/abraham/session4-poster.jpg",
        pdf: "../pdfs/abraham/Abraham_Session4_The_Angel_Guests_and_Lot.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:23", youtube: "GoVBGCDVtmU", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "7:42", file: "../assets/abraham/session4-bible.mp3", lengthTr: "7:56", fileTr: "../assets/abraham/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "3:55", file: "../assets/abraham/session4-quran.mp3", lengthTr: "4:47", fileTr: "../assets/abraham/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:47", file: "../assets/abraham/session4-compare.mp3", lengthTr: "4:48", fileTr: "../assets/abraham/tr/session4-compare.mp3" }
        ]
      }
      ,{
        number: 5,
        title: "The Sacrifice and the Legacy",
        summary: "God tests Abraham: he is to offer his son. In Genesis Isaac asks, “where is the lamb?” and Abraham answers, “God himself will provide the lamb”; in the Qur’an the son says, “O my dear father! Do as you are commanded,” and God ransoms him “with a sacrifice tremendous in worth.” Both books remember Abraham as the friend of God, and Isaac and Ishmael bury their father together.",
        bible: ["Genesis 22:1–19; 25:7–11", "Hebrews 11:17–19", "James 2:21–23"],
        quran: ["As-Saffat 37:99–113", "Al-Baqarah 2:130–133", "Al ‘Imran 3:67–68", "An-Nisa’ 4:125", "An-Nahl 16:120–123"],
        tr: {
          title: "Kurban ve Miras",
          summary: "Tanrı İbrahim’i dener: oğlunu kurban olarak sunacaktır. Yaratılış’ta İshak “kuzu nerede?” diye sorar, İbrahim de “kuzuyu Tanrı kendisi sağlayacak” der; Kur’an’da oğul “Babacığım, sana ne emrediliyorsa onu yerine getir” der ve Allah ona “çok büyük bir kurbanlık” fidye verir. İki kitap da İbrahim’i Allah’ın dostu olarak anar; İshak ile İsmail babalarını birlikte gömer.",
          bible: ["Yaratılış 22:1–19; 25:7–11", "İbraniler 11:17–19", "Yakup 2:21–23"],
          quran: ["Sâffât 37:99–113", "Bakara 2:130–133", "Âl-i İmrân 3:67–68", "Nisâ 4:125", "Nahl 16:120–123"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/abraham/session5-card.jpg",
        poster: "../assets/abraham/session5-poster.jpg",
        pdf: "../pdfs/abraham/Abraham_Session5_The_Sacrifice_and_the_Legacy.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:29", youtube: "sGbGsK1af4g", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "4:27", file: "../assets/abraham/session5-bible.mp3", lengthTr: "4:34", fileTr: "../assets/abraham/tr/session5-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "5:12", file: "../assets/abraham/session5-quran.mp3", lengthTr: "6:26", fileTr: "../assets/abraham/tr/session5-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:22", file: "../assets/abraham/session5-compare.mp3", lengthTr: "4:18", fileTr: "../assets/abraham/tr/session5-compare.mp3" }
        ]
      }
    ]
  }

  ,{
    id: "joseph",
    title: "Joseph in the Bible and the Qur’an",
    summary: "The story of Joseph, read session by session in Genesis and in Surah Yusuf.",
    image: "../assets/joseph/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. Yusuf",
      summary: "Hz. Yusuf’un hikâyesi, oturum oturum Yaratılış kitabında ve Yusuf Suresi’nde okunuyor.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "The Dreams and the Well",
        summary: "Joseph dreams that the sun, the moon and eleven stars bow down to him, and his brothers’ envy turns to hatred. In Genesis they throw him into a cistern and sell him for twenty shekels of silver. In the Qur’an, which calls this “the best of narratives,” Jacob warns him to keep his dream secret, God speaks to Joseph in the well, and Jacob meets the news with “a becoming patience.”",
        bible: ["Genesis 37:1–36"],
        quran: ["Yusuf 12:1–18"],
        tr: {
          title: "Düşler ve Kuyu",
          summary: "Yusuf güneşin, ayın ve on bir yıldızın önünde eğildiğini görür; kardeşlerinin kıskançlığı nefrete dönüşür. Yaratılış’ta onu bir kuyuya atar ve yirmi gümüşe satarlar. Kendisini “kıssaların en güzeli” olarak tanıtan Kur’an’da Yakup ona rüyasını gizli tutmasını söyler, Allah kuyudaki Yusuf’a vahyeder ve Yakup acı haberi “güzelce sabretmek”le karşılar.",
          bible: ["Yaratılış 37:1–36"],
          quran: ["Yûsuf 12:1–18"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/joseph/session1-card.jpg",
        poster: "../assets/joseph/session1-poster.jpg",
        pdf: "../pdfs/joseph/Joseph_Session1_The_Dreams_and_the_Well.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:31", youtube: "qNXe5OM_UhA", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "5:02", file: "../assets/joseph/session1-bible.mp3", lengthTr: "5:14", fileTr: "../assets/joseph/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "3:40", file: "../assets/joseph/session1-quran.mp3", lengthTr: "4:32", fileTr: "../assets/joseph/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:19", file: "../assets/joseph/session1-compare.mp3", lengthTr: "4:33", fileTr: "../assets/joseph/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "In the House of the Egyptian",
        summary: "Joseph is sold in Egypt, and God is with him in his master’s house. When his master’s wife tries to seduce him, he refuses: “How could I sin against God?” In Genesis his cloak is used against him; in the Qur’an his shirt, torn from behind, proves his innocence, the women of the city cut their hands, and Joseph prays: “Prison is dearer to me.”",
        bible: ["Genesis 39:1–23"],
        quran: ["Yusuf 12:19–34"],
        tr: {
          title: "Mısırlının Evinde",
          summary: "Yusuf Mısır’da satılır; Allah efendisinin evinde de onunla birliktedir. Efendisinin karısı onu ayartmak isteyince reddeder: “Tanrı’ya karşı nasıl günah işlerim?” Yaratılış’ta giysisi onun aleyhine kullanılır; Kur’an’da arkadan yırtılan gömleği suçsuzluğunu gösterir, şehrin kadınları ellerini keser ve Yusuf “zindanı tercih ederim” diye dua eder.",
          bible: ["Yaratılış 39:1–23"],
          quran: ["Yûsuf 12:19–34"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/joseph/session2-card.jpg",
        poster: "../assets/joseph/session2-poster.jpg",
        pdf: "../pdfs/joseph/Joseph_Session2_In_the_House_of_the_Egyptian.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:07", youtube: "ep_x8R9oIlE", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:18", file: "../assets/joseph/session2-bible.mp3", lengthTr: "3:31", fileTr: "../assets/joseph/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "4:14", file: "../assets/joseph/session2-quran.mp3", lengthTr: "5:54", fileTr: "../assets/joseph/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:00", file: "../assets/joseph/session2-compare.mp3", lengthTr: "4:29", fileTr: "../assets/joseph/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "Prison and the King’s Dream",
        summary: "In prison Joseph interprets the dreams of two fellow prisoners and, in the Qur’an, calls them to the One God. Forgotten for years, he is finally brought to explain the king’s dream of seven fat and seven lean cows. In the Qur’an he first asks that his name be cleared; then he is set over the storehouses of Egypt.",
        bible: ["Genesis 40:1 – 41:57"],
        quran: ["Yusuf 12:35–57"],
        tr: {
          title: "Zindan ve Kralın Rüyası",
          summary: "Zindanda Yusuf iki arkadaşının rüyalarını yorumlar ve Kur’an’da onları Tek Allah’a çağırır. Yıllarca unutulduktan sonra, hükümdarın yedi semiz ve yedi zayıf inek rüyasını yorumlamak üzere getirilir. Kur’an’da önce adının temize çıkmasını ister; sonra Mısır’ın hazinelerinin başına getirilir.",
          bible: ["Yaratılış 40:1 – 41:57"],
          quran: ["Yûsuf 12:35–57"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/joseph/session3-card.jpg",
        poster: "../assets/joseph/session3-poster.jpg",
        pdf: "../pdfs/joseph/Joseph_Session3_Prison_and_the_Kings_Dream.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:10", youtube: "kPZ2boo2aAk", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "10:02", file: "../assets/joseph/session3-bible.mp3", lengthTr: "9:48", fileTr: "../assets/joseph/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "6:09", file: "../assets/joseph/session3-quran.mp3", lengthTr: "7:58", fileTr: "../assets/joseph/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:04", file: "../assets/joseph/session3-compare.mp3", lengthTr: "4:18", fileTr: "../assets/joseph/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "The Brothers Come for Grain",
        summary: "Famine drives Joseph’s brothers to Egypt. He knows them, but they do not know him. In Genesis he calls them spies, keeps Simeon, and weeps in secret as they confess their old guilt; Judah pledges himself for Benjamin. In the Qur’an Jacob makes them swear a solemn pledge in God’s Name and says: “In Him have I put my trust.”",
        bible: ["Genesis 42:1 – 43:34"],
        quran: ["Yusuf 12:58–68"],
        tr: {
          title: "Kardeşler Buğday Almaya Geliyor",
          summary: "Kıtlık Yusuf’un kardeşlerini Mısır’a getirir. Yusuf onları tanır, onlar onu tanımaz. Yaratılış’ta onlara casus der, Şimon’u alıkoyar ve eski suçlarını itiraf ederlerken gizlice ağlar; Yahuda Benyamin’e kefil olur. Kur’an’da Yakup onlardan Allah huzurunda sağlam bir söz alır ve “Ancak O’na güvenirim” der.",
          bible: ["Yaratılış 42:1 – 43:34"],
          quran: ["Yûsuf 12:58–68"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/joseph/session4-card.jpg",
        poster: "../assets/joseph/session4-poster.jpg",
        pdf: "../pdfs/joseph/Joseph_Session4_The_Brothers_Come_for_Grain.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:15", youtube: "VOl8T7jvmco", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "9:50", file: "../assets/joseph/session4-bible.mp3", lengthTr: "10:40", fileTr: "../assets/joseph/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "3:03", file: "../assets/joseph/session4-quran.mp3", lengthTr: "4:05", fileTr: "../assets/joseph/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:54", file: "../assets/joseph/session4-compare.mp3", lengthTr: "4:18", fileTr: "../assets/joseph/tr/session4-compare.mp3" }
        ]
      }
      ,{
        number: 5,
        title: "The Cup and the Recognition",
        summary: "Joseph’s cup is found in Benjamin’s sack. In Genesis, Judah offers himself as a slave in the boy’s place; in the Qur’an, Jacob grieves until his eyes turn white, yet says: “Do not despair of God’s Mercy.” Then Joseph makes himself known: “I am Joseph!” — and forgives: “No reproach this day shall be on you.”",
        bible: ["Genesis 44:1 – 45:28"],
        quran: ["Yusuf 12:69–93"],
        tr: {
          title: "Kâse ve Tanışma",
          summary: "Yusuf’un kâsesi Benyamin’in torbasında çıkar. Yaratılış’ta Yahuda çocuğun yerine köle olmayı teklif eder; Kur’an’da Yakup üzüntüden gözlerine ak düşünceye dek ağlar, yine de “Allah’ın rahmetinden ümidinizi kesmeyin” der. Sonra Yusuf kendini tanıtır: “Ben Yusuf’um!” — ve bağışlar: “Bugün size hiçbir kınama yok!”",
          bible: ["Yaratılış 44:1 – 45:28"],
          quran: ["Yûsuf 12:69–93"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/joseph/session5-card.jpg",
        poster: "../assets/joseph/session5-poster.jpg",
        pdf: "../pdfs/joseph/Joseph_Session5_The_Cup_and_the_Recognition.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:07", youtube: "FBjcYr-ehE4", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "8:20", file: "../assets/joseph/session5-bible.mp3", lengthTr: "8:27", fileTr: "../assets/joseph/tr/session5-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "5:26", file: "../assets/joseph/session5-quran.mp3", lengthTr: "7:42", fileTr: "../assets/joseph/tr/session5-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:58", file: "../assets/joseph/session5-compare.mp3", lengthTr: "4:15", fileTr: "../assets/joseph/tr/session5-compare.mp3" }
        ]
      }
      ,{
        number: 6,
        title: "Reunion and Legacy",
        summary: "Jacob comes down to Egypt and father and son meet again; in the Qur’an the dream of long ago comes true. Genesis ends with Joseph’s words: “You intended to harm me, but God intended it for good.” The New Testament remembers his faith, and the Qur’an names him among the Prophets, closing: “in their life-stories there is a significant lesson.”",
        bible: ["Genesis 46:1–7; 46:28 – 47:12; 50:15–26", "Acts 7:9–16", "Hebrews 11:21–22"],
        quran: ["Yusuf 12:94–111", "Ghafir 40:34", "Al-An’am 6:84"],
        tr: {
          title: "Kavuşma ve Miras",
          summary: "Yakup Mısır’a gelir; baba ile oğul yeniden kavuşur. Kur’an’da çok önce görülen rüya gerçekleşir. Yaratılış Yusuf’un şu sözleriyle biter: “Siz bana kötülük düşündünüz, ama Tanrı… iyiliğe çevirdi.” Yeni Antlaşma onun imanını anar; Kur’an onu peygamberler arasında sayar ve “onların kıssalarında… bir ibret vardır” diyerek kapanır.",
          bible: ["Yaratılış 46:1–7; 46:28 – 47:12; 50:15–26", "Elçilerin İşleri 7:9–16", "İbraniler 11:21–22"],
          quran: ["Yûsuf 12:94–111", "Mü’min 40:34", "En’âm 6:84"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/joseph/session6-card.jpg",
        poster: "../assets/joseph/session6-poster.jpg",
        pdf: "../pdfs/joseph/Joseph_Session6_Reunion_and_Legacy.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:31", youtube: "62yOQvRw-qA", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "6:52", file: "../assets/joseph/session6-bible.mp3", lengthTr: "7:16", fileTr: "../assets/joseph/tr/session6-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "5:36", file: "../assets/joseph/session6-quran.mp3", lengthTr: "7:48", fileTr: "../assets/joseph/tr/session6-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:01", file: "../assets/joseph/session6-compare.mp3", lengthTr: "4:22", fileTr: "../assets/joseph/tr/session6-compare.mp3" }
        ]
      }
    ]
  }

  ,{
    id: "adam",
    title: "Adam in the Bible and the Qur’an",
    summary: "The story of Adam, the first human being, read session by session in Genesis and in the Qur’an.",
    image: "../assets/adam/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. Âdem",
      summary: "İlk insan Hz. Âdem’in hikâyesi, oturum oturum Yaratılış kitabında ve Kur’an’da okunuyor.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "The Creation of Adam",
        summary: "God forms the first human being from the earth and breathes life into him. Genesis says humankind is made “in the image of God”; the Qur’an tells how God announced to the angels, “I am setting on the earth a vicegerent,” and taught Adam the names of all things. Paul calls Christ “the last Adam,” and the Qur’an says Jesus is “like Adam” before God.",
        bible: ["Genesis 1:26–31; 2:4–7", "1 Corinthians 15:45–47"],
        quran: ["Al-Baqarah 2:30–33", "Al-Hijr 15:26–29", "As-Sajdah 32:7–9", "Al ‘Imran 3:59"],
        tr: {
          title: "Âdem’in Yaratılışı",
          summary: "Allah ilk insanı topraktan yaratır ve ona hayat üfler. Yaratılış insanın “Tanrı’nın suretinde” yaratıldığını söyler; Kur’an Allah’ın meleklere “Ben, yeryüzünde bir halife var kılacağım” buyurduğunu ve Âdem’e bütün isimleri öğrettiğini anlatır. Pavlus Mesih’e “Son Adem” der; Kur’an ise Allah katında İsa’nın “Âdem gibi” olduğunu söyler.",
          bible: ["Yaratılış 1:26–31; 2:4–7", "1. Korintliler 15:45–47"],
          quran: ["Bakara 2:30–33", "Hicr 15:26–29", "Secde 32:7–9", "Âl-i İmrân 3:59"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/adam/session1-card.jpg",
        poster: "../assets/adam/session1-poster.jpg",
        pdf: "../pdfs/adam/Adam_Session1_The_Creation_of_Adam.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:39", youtube: "ITBNTzv8L84", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:12", file: "../assets/adam/session1-bible.mp3", lengthTr: "2:22", fileTr: "../assets/adam/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "3:17", file: "../assets/adam/session1-quran.mp3", lengthTr: "4:57", fileTr: "../assets/adam/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:50", file: "../assets/adam/session1-compare.mp3", lengthTr: "3:56", fileTr: "../assets/adam/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "The Angels, Iblis and the Garden",
        summary: "God plants a garden in Eden, gives Adam one command, and creates the woman as “a helper suitable for him.” In the Qur’an the angels prostrate before Adam, but Iblis refuses: “I am better than he, for You have created me from fire, and him You have created from clay.” Adam and his spouse are told to dwell in the Garden — and not to approach the tree.",
        bible: ["Genesis 2:8–25"],
        quran: ["Al-Baqarah 2:34–35", "Al-A‘raf 7:11–19", "Al-Hijr 15:30–44", "Al-Kahf 18:50", "An-Nisa’ 4:1"],
        tr: {
          title: "Melekler, İblis ve Bahçe",
          summary: "Allah Aden’de bir bahçe diker, Âdem’e tek bir buyruk verir ve kadını “ona uygun bir yardımcı” olarak yaratır. Kur’an’da melekler Âdem’e secde eder, ama İblis reddeder: “Ben, ondan hayırlıyım. Beni bir tür ateşten yarattın; onu ise bir tür çamurdan yarattın!” Âdem’e eşiyle birlikte cennete yerleşmesi — ama o ağaca yaklaşmamaları — buyrulur.",
          bible: ["Yaratılış 2:8–25"],
          quran: ["Bakara 2:34–35", "A‘râf 7:11–19", "Hicr 15:30–44", "Kehf 18:50", "Nisâ 4:1"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/adam/session2-card.jpg",
        poster: "../assets/adam/session2-poster.jpg",
        pdf: "../pdfs/adam/Adam_Session2_The_Angels_Iblis_and_the_Garden.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:43", youtube: "7XG794w8uI4", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:27", file: "../assets/adam/session2-bible.mp3", lengthTr: "2:27", fileTr: "../assets/adam/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "4:58", file: "../assets/adam/session2-quran.mp3", lengthTr: "6:45", fileTr: "../assets/adam/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:57", file: "../assets/adam/session2-compare.mp3", lengthTr: "4:11", fileTr: "../assets/adam/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "The Forbidden Tree",
        summary: "The serpent in Genesis, and Satan in the Qur’an, lead Adam and his wife to the forbidden tree. God calls, “Where are you?” In Genesis they blame one another and leave the garden; Paul sees sin and death entering the world through one man. In the Qur’an they pray, “Our Lord! We have wronged ourselves,” and God accepts Adam’s repentance and guides him.",
        bible: ["Genesis 3:1–24", "Romans 5:12–19", "1 Corinthians 15:21–22"],
        quran: ["Al-A‘raf 7:20–27", "Ta-Ha 20:115–123", "Al-Baqarah 2:36–39"],
        tr: {
          title: "Yasak Ağaç",
          summary: "Yaratılış’ta yılan, Kur’an’da Şeytan, Âdem ile eşini yasak ağaca yöneltir. Tanrı seslenir: “Neredesin?” Yaratılış’ta birbirlerini suçlarlar ve bahçeden çıkarlar; Pavlus günahın ve ölümün dünyaya bir insan aracılığıyla girdiğini söyler. Kur’an’da “Ey bizim Rabbimiz! Biz, kendi kendimize zulmettik” diye yalvarırlar; Allah Âdem’in tövbesini kabul eder ve onu doğru yola iletir.",
          bible: ["Yaratılış 3:1–24", "Romalılar 5:12–19", "1. Korintliler 15:21–22"],
          quran: ["A‘râf 7:20–27", "Tâhâ 20:115–123", "Bakara 2:36–39"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/adam/session3-card.jpg",
        poster: "../assets/adam/session3-poster.jpg",
        pdf: "../pdfs/adam/Adam_Session3_The_Forbidden_Tree.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:49", youtube: "6Jo05-bgvVI", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "5:16", file: "../assets/adam/session3-bible.mp3", lengthTr: "5:43", fileTr: "../assets/adam/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "5:11", file: "../assets/adam/session3-quran.mp3", lengthTr: "8:03", fileTr: "../assets/adam/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:26", file: "../assets/adam/session3-compare.mp3", lengthTr: "4:42", fileTr: "../assets/adam/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "The Two Sons of Adam",
        summary: "Two brothers bring offerings, and one is accepted. In Genesis, God warns Cain that “sin is crouching at your door,” yet he kills Abel and asks, “Am I my brother’s keeper?” In the Qur’an the brother refuses to raise his hand, a raven teaches the killer to bury the body, and God declares that whoever saves one life has saved all humankind.",
        bible: ["Genesis 4:1–16; 4:25–5:5", "Hebrews 11:4", "1 John 3:11–12"],
        quran: ["Al-Ma’idah 5:27–32", "Al ‘Imran 3:33", "Al-A‘raf 7:172", "Al-Isra’ 17:70"],
        tr: {
          title: "Âdem’in İki Oğlu",
          summary: "İki kardeş sunu getirir; birininki kabul edilir. Yaratılış’ta Tanrı Kayin’i “günah kapıda pusuya yatmış” diye uyarır; yine de Kayin Habil’i öldürür ve “Kardeşimin bekçisi miyim ben?” der. Kur’an’da kardeşi ona el kaldırmayı reddeder, bir karga katile cesedi gömmeyi gösterir ve Allah bir canı kurtaranın bütün insanları kurtarmış gibi olduğunu bildirir.",
          bible: ["Yaratılış 4:1–16; 4:25–5:5", "İbraniler 11:4", "1. Yuhanna 3:11–12"],
          quran: ["Mâide 5:27–32", "Âl-i İmrân 3:33", "A‘râf 7:172", "İsrâ 17:70"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/adam/session4-card.jpg",
        poster: "../assets/adam/session4-poster.jpg",
        pdf: "../pdfs/adam/Adam_Session4_The_Two_Sons_of_Adam.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:54", youtube: "30SWJ9jWcgA", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:49", file: "../assets/adam/session4-bible.mp3", lengthTr: "4:10", fileTr: "../assets/adam/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "3:14", file: "../assets/adam/session4-quran.mp3", lengthTr: "3:59", fileTr: "../assets/adam/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:11", file: "../assets/adam/session4-compare.mp3", lengthTr: "4:23", fileTr: "../assets/adam/tr/session4-compare.mp3" }
        ]
      }
    ]
  }

  ,{
    id: "solomon",
    title: "Solomon in the Bible and the Qur’an",
    summary: "The story of Solomon, son of David, king and prophet, read session by session in the First Book of Kings and in the Qur’an.",
    image: "../assets/solomon/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. Süleyman",
      summary: "Davud’un oğlu, hükümdar ve peygamber Hz. Süleyman’ın hikâyesi, oturum oturum 1. Krallar kitabında ve Kur’an’da okunuyor.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "The Wisdom of Solomon",
        summary: "At Gibeon God says to the young king, “Ask for whatever you want me to give you,” and Solomon asks for a discerning heart. Two mothers bring him one child, and his judgment reveals the true mother. The Qur’an says God granted David and Solomon special knowledge, and Solomon declares, “We have been taught the language of birds.”",
        bible: ["1 Kings 3:3–28; 4:29–34"],
        quran: ["An-Naml 27:15–16", "Sad 38:30, 38:35"],
        tr: {
          title: "Süleyman’ın Hikmeti",
          summary: "Givon’da Tanrı genç krala “Sana ne vermemi istersin?” der; Süleyman sezgi dolu bir yürek ister. İki anne ona tek bir çocuk getirir ve verdiği hüküm gerçek anneyi ortaya çıkarır. Kur’an, Allah’ın Davud’a ve Süleyman’a hususî bir ilim verdiğini söyler; Süleyman “Bize kuşların dili öğretildi” der.",
          bible: ["1. Krallar 3:3–28; 4:29–34"],
          quran: ["Neml 27:15–16", "Sâd 38:30, 38:35"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/solomon/session1-card.jpg",
        poster: "../assets/solomon/session1-poster.jpg",
        pdf: "../pdfs/solomon/Solomon_Session1_The_Wisdom_of_Solomon.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:04", youtube: "5tPP9Oq4_Dw", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "4:57", file: "../assets/solomon/session1-bible.mp3", lengthTr: "5:13", fileTr: "../assets/solomon/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:20", file: "../assets/solomon/session1-quran.mp3", lengthTr: "1:41", fileTr: "../assets/solomon/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:50", file: "../assets/solomon/session1-compare.mp3", lengthTr: "4:03", fileTr: "../assets/solomon/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "The Ant, the Hoopoe and the Queen of Sheba",
        summary: "A queen from the south comes to meet Solomon. In 1 Kings she tests him with hard questions and praises the Lord his God. In the Qur’an an ant warns her people, a hoopoe brings news from Sheba, a letter begins “In the Name of God, the All-Merciful,” and the queen submits “to God, the Lord of the worlds.” Jesus remembers her too.",
        bible: ["1 Kings 10:1–10, 13", "Matthew 12:42"],
        quran: ["An-Naml 27:17–44"],
        tr: {
          title: "Karınca, Hüdhüd ve Sebe Melikesi",
          summary: "Güneyli bir kraliçe Süleyman’la buluşmaya gelir. 1. Krallar’da onu çetin sorularla sınar ve Tanrısı RAB’be övgü sunar. Kur’an’da bir karınca halkını uyarır, Hüdhüd Sebe’den haber getirir, bir mektup “Rahman, Rahîm Allah’ın Adı’yla” başlar ve kraliçe “Âlemlerin Rabbi Allah’a” teslim olur. İsa da onu anar.",
          bible: ["1. Krallar 10:1–10, 13", "Matta 12:42"],
          quran: ["Neml 27:17–44"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/solomon/session2-card.jpg",
        poster: "../assets/solomon/session2-poster.jpg",
        pdf: "../pdfs/solomon/Solomon_Session2_The_Ant_the_Hoopoe_and_the_Queen_of_Sheba.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:15", youtube: "5IEuO181Sfc", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:12", file: "../assets/solomon/session2-bible.mp3", lengthTr: "2:33", fileTr: "../assets/solomon/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "5:39", file: "../assets/solomon/session2-quran.mp3", lengthTr: "7:30", fileTr: "../assets/solomon/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:55", file: "../assets/solomon/session2-compare.mp3", lengthTr: "4:10", fileTr: "../assets/solomon/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "The Temple, the Wind and the Jinn",
        summary: "Solomon builds a house for the Name of the Lord and prays, “The heavens, even the highest heaven, cannot contain you,” asking God to hear even the foreigner. In the Qur’an the wind runs at his command, molten copper flows for him, and the jinn build sanctuaries: “Work, O family of David, in thankfulness to Me!”",
        bible: ["1 Kings 5:1–5; 6:1, 11–14; 8:22–30, 41–43; 9:1–5", "Acts 7:47–50"],
        quran: ["Saba’ 34:12–13", "Al-Anbiya’ 21:81–82", "Sad 38:36–40"],
        tr: {
          title: "Mabet, Rüzgâr ve Cinler",
          summary: "Süleyman RAB’bin adına bir tapınak yapar ve “Sen göklere, göklerin göklerine bile sığmazsın” diye dua eder; Tanrı’dan yabancının duasını da işitmesini ister. Kur’an’da rüzgâr onun emriyle eser, onun için erimiş bakır akıtılır ve cinler kaleler yapar: “Ey Davud ailesi! Çalışın ve Bana şükredin!”",
          bible: ["1. Krallar 5:1–5; 6:1, 11–14; 8:22–30, 41–43; 9:1–5", "Elçilerin İşleri 7:47–50"],
          quran: ["Sebe 34:12–13", "Enbiyâ 21:81–82", "Sâd 38:36–40"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/solomon/session3-card.jpg",
        poster: "../assets/solomon/session3-poster.jpg",
        pdf: "../pdfs/solomon/Solomon_Session3_The_Temple_the_Wind_and_the_Jinn.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:58", youtube: "352Vv69MDeQ", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "4:53", file: "../assets/solomon/session3-bible.mp3", lengthTr: "5:01", fileTr: "../assets/solomon/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:06", file: "../assets/solomon/session3-quran.mp3", lengthTr: "2:43", fileTr: "../assets/solomon/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:12", file: "../assets/solomon/session3-compare.mp3", lengthTr: "4:35", fileTr: "../assets/solomon/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "Trial, Death and Legacy",
        summary: "Here the two books differ. 1 Kings says that in old age Solomon’s heart turned after other gods; the Qur’an says “Solomon never disbelieved” and tells how he was tried and turned to God: “My Lord, forgive me.” His death goes unnoticed until his staff gives way. Jesus says not even Solomon in all his splendor was dressed like the lilies.",
        bible: ["1 Kings 11:1–13, 41–43", "Matthew 6:28–29"],
        quran: ["Sad 38:31–34", "Saba’ 34:14", "Al-Baqarah 2:102"],
        tr: {
          title: "İmtihan, Ölüm ve Miras",
          summary: "Burada iki kitap ayrılır. 1. Krallar, Süleyman’ın yaşlılığında yüreğinin başka ilahlara döndüğünü söyler; Kur’an ise “Süleyman asla küfre düşmedi” der ve onun nasıl imtihan edilip “Rabbim, beni bağışla” diyerek Allah’a yöneldiğini anlatır. Ölümü, asâsı kırılana kadar fark edilmez. İsa, bütün görkemine karşın Süleyman’ın bile kır zambakları gibi giyinmediğini söyler.",
          bible: ["1. Krallar 11:1–13, 41–43", "Matta 6:28–29"],
          quran: ["Sâd 38:31–34", "Sebe 34:14", "Bakara 2:102"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/solomon/session4-card.jpg",
        poster: "../assets/solomon/session4-poster.jpg",
        pdf: "../pdfs/solomon/Solomon_Session4_Trial_Death_and_Legacy.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:38", youtube: "Kv3y8WI_1CE", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:49", file: "../assets/solomon/session4-bible.mp3", lengthTr: "3:08", fileTr: "../assets/solomon/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:51", file: "../assets/solomon/session4-quran.mp3", lengthTr: "3:51", fileTr: "../assets/solomon/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:43", file: "../assets/solomon/session4-compare.mp3", lengthTr: "3:55", fileTr: "../assets/solomon/tr/session4-compare.mp3" }
        ]
      }
    ]
  }

  ,{
    id: "david",
    title: "David in the Bible and the Qur’an",
    summary: "The story of David, the shepherd who became king, singer of the Psalms and a servant who turned to God, read session by session in the Bible and in the Qur’an.",
    image: "../assets/david/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. Davud",
      summary: "Kral olan çoban, Zebur’un sahibi ve Allah’a yönelen kul Hz. Davud’un hikâyesi, oturum oturum Kitab-ı Mukaddes’te ve Kur’an’da okunuyor.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "The Shepherd and the Giant",
        summary: "God sends Samuel to Bethlehem, where the youngest of Jesse’s sons, a shepherd boy, is anointed: “the Lord looks at the heart.” In the Qur’an, the Children of Israel ask for a king, Saul’s army is tested at a river, and a small company prays for steadfastness. In both books David faces Goliath, and the giant falls.",
        bible: ["1 Samuel 16:1–13", "1 Samuel 17:4–11, 32–50"],
        quran: ["Al-Baqarah 2:246–251"],
        tr: {
          title: "Çoban ve Dev",
          summary: "Tanrı Samuel’i Beytlehem’e gönderir; İşay’ın en küçük oğlu, çoban Davut meshedilir: “RAB ise yüreğe bakar.” Kur’an’da İsrail Oğulları bir hükümdar ister, Talût’un ordusu bir nehirle imtihan edilir ve küçük bir topluluk sabır için dua eder. İki kitapta da Davud Calut’un (Golyat) karşısına çıkar ve dev yere serilir.",
          bible: ["1. Samuel 16:1–13", "1. Samuel 17:4–11, 32–50"],
          quran: ["Bakara 2:246–251"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/david/session1-card-v2.jpg",
        poster: "../assets/david/session1-poster-v2.jpg",
        pdf: "../pdfs/david/David_Session1_The_Shepherd_and_the_Giant.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "6:00", youtube: "tj0QeLhlrOg", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "6:16", file: "../assets/david/session1-bible.mp3", lengthTr: "7:09", fileTr: "../assets/david/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:45", file: "../assets/david/session1-quran.mp3", lengthTr: "4:05", fileTr: "../assets/david/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:15", file: "../assets/david/session1-compare.mp3", lengthTr: "4:30", fileTr: "../assets/david/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "King and Psalmist",
        summary: "The shepherd becomes the king who will “shepherd my people Israel,” and dances before the Lord as the ark comes to Jerusalem. The Bible keeps his songs in the Psalms; the Qur’an says God gave David the Zabur, and that the mountains and the birds glorified God with him. God made iron supple for him and gave him wisdom to judge.",
        bible: ["2 Samuel 5:1–5; 6:12–15", "Psalm 23; 148:7–13"],
        quran: ["Saad 38:17–20", "Saba’ 34:10–11", "Al-Anbiya’ 21:78–80", "An-Nisa’ 4:163", "Al-Isra’ 17:55"],
        tr: {
          title: "Hükümdar ve Mezmurlar",
          summary: "Çoban, “Halkım İsrail’i sen güdecek” sözüyle kral olur ve Sandık Yeruşalim’e gelirken RAB’bin önünde oynar. Kitab-ı Mukaddes onun ilahilerini Mezmurlar’da saklar; Kur’an Allah’ın Davud’a Zebur’u verdiğini, dağların ve kuşların onunla birlikte tesbih ettiğini söyler. Allah demiri onun için yumuşattı ve ona hüküm verme hikmeti bahşetti.",
          bible: ["2. Samuel 5:1–5; 6:12–15", "Mezmur 23; 148:7–13"],
          quran: ["Sâd 38:17–20", "Sebe 34:10–11", "Enbiyâ 21:78–80", "Nisâ 4:163", "İsrâ 17:55"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/david/session2-card.jpg",
        poster: "../assets/david/session2-poster.jpg",
        pdf: "../pdfs/david/David_Session2_King_and_Psalmist.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:18", youtube: "3fjmuLrgqFY", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:05", file: "../assets/david/session2-bible.mp3", lengthTr: "3:15", fileTr: "../assets/david/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:50", file: "../assets/david/session2-quran.mp3", lengthTr: "3:52", fileTr: "../assets/david/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:03", file: "../assets/david/session2-compare.mp3", lengthTr: "4:23", fileTr: "../assets/david/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "The Two Litigants",
        summary: "A case is brought before King David: one man has many sheep, the other only one, and the rich man takes it. In Second Samuel the prophet Nathan tells the story and says, “You are the man!”; in the Qur’an two litigants climb into David’s chamber. In both, David understands, turns to God in repentance, and is forgiven. The two traditions read this story differently.",
        bible: ["2 Samuel 11:1–5, 14–17, 26–27; 12:1–13", "Psalm 51:1–4, 10–12", "Matthew 1:6"],
        quran: ["Saad 38:21–26"],
        tr: {
          title: "İki Davacı",
          summary: "Kral Davud’un önüne bir dava gelir: birinin çok koyunu, ötekinin tek bir koyunu vardır ve zengin olan onu alır. 2. Samuel’de peygamber Natan bu hikâyeyi anlatır ve “O adam sensin!” der; Kur’an’da iki davalı Davud’un odasına girer. İkisinde de Davud anlar, tövbe ederek Allah’a yönelir ve bağışlanır. İki gelenek bu kıssayı farklı okur.",
          bible: ["2. Samuel 11:1–5, 14–17, 26–27; 12:1–13", "Mezmur 51:1–4, 10–12", "Matta 1:6"],
          quran: ["Sâd 38:21–26"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/david/session3-card.jpg",
        poster: "../assets/david/session3-poster.jpg",
        pdf: "../pdfs/david/David_Session3_The_Two_Litigants.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:37", youtube: "_2dR_Gz3UWc", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "4:56", file: "../assets/david/session3-bible.mp3", lengthTr: "5:14", fileTr: "../assets/david/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:44", file: "../assets/david/session3-quran.mp3", lengthTr: "2:12", fileTr: "../assets/david/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:23", file: "../assets/david/session3-compare.mp3", lengthTr: "4:46", fileTr: "../assets/david/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "The Promise and the Legacy",
        summary: "God promises David a house and a throne forever, and David charges his son Solomon to walk in God’s ways. The Psalms say the righteous will inherit the land, and the Qur’an says this was written in the Zabur. The New Testament calls Jesus the son of David; the Qur’an names David among Abraham’s guided descendants and together with Jesus, son of Mary.",
        bible: ["2 Samuel 7:8–16", "1 Kings 2:1–4, 10–12", "Psalm 37:11, 29", "Luke 1:30–33; Acts 13:22, 36; Matthew 5:5"],
        quran: ["Al-An‘am 6:83–84, 89–90", "Al-Anbiya’ 21:105", "Al-Ma’idah 5:78"],
        tr: {
          title: "Vaat ve Miras",
          summary: "Tanrı Davut’a sonsuza dek sürecek bir soy ve taht vaat eder; Davut oğlu Süleyman’a Tanrı’nın yollarında yürümesini öğütler. Mezmurlar doğruların ülkeyi miras alacağını söyler; Kur’an bunun Zebur’da yazıldığını bildirir. Yeni Antlaşma İsa’yı Davut oğlu olarak anar; Kur’an Davud’u İbrahim’in doğru yola erdirilen soyundan sayar ve onu Meryem oğlu İsa ile birlikte anar.",
          bible: ["2. Samuel 7:8–16", "1. Krallar 2:1–4, 10–12", "Mezmur 37:11, 29", "Luka 1:30–33; Elçilerin İşleri 13:22, 36; Matta 5:5"],
          quran: ["En‘âm 6:83–84, 89–90", "Enbiyâ 21:105", "Mâide 5:78"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/david/session4-card.jpg",
        poster: "../assets/david/session4-poster.jpg",
        pdf: "../pdfs/david/David_Session4_The_Promise_and_the_Legacy.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:27", youtube: "RX-HpzyB8ak", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:52", file: "../assets/david/session4-bible.mp3", lengthTr: "4:21", fileTr: "../assets/david/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:05", file: "../assets/david/session4-quran.mp3", lengthTr: "3:12", fileTr: "../assets/david/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:50", file: "../assets/david/session4-compare.mp3", lengthTr: "4:07", fileTr: "../assets/david/tr/session4-compare.mp3" }
        ]
      }
    ]
  }

  ,{
    id: "jesus",
    title: "Jesus in the Bible and the Qur’an",
    summary: "Jesus, the Messiah, son of Mary, honored in both books: his family, birth, miracles, teaching, who he is, the end of his earthly life and his return, read session by session in the Gospels and in the Qur’an.",
    image: "../assets/jesus/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. İsa",
      summary: "İki kitabın da şerefle andığı Meryem oğlu Mesih İsa: ailesi, doğumu, mucizeleri, öğretisi, kim olduğu, dünyadaki hayatının sonu ve dönüşü, oturum oturum İnciller’de ve Kur’an’da okunuyor.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "The Family of Imran and the Annunciation",
        summary: "At the Temple, the angel Gabriel tells the old priest Zechariah, “your prayer has been heard,” and then greets Mary in Nazareth: “you will give birth to a son, and you are to give him the name Jesus.” In the Qur’an, the wife of Imran dedicates her child to God and names her Mary; Zechariah finds food with her in the Sanctuary, and the angels bring her “the glad tidings of a Word from Him… the Messiah, Jesus son of Mary.”",
        bible: ["Luke 1:5–25", "Luke 1:26–38", "Luke 1:39–55"],
        quran: ["Al ‘Imran 3:33–47", "Maryam 19:2–21"],
        tr: {
          title: "İmran Ailesi ve Müjde",
          summary: "Tapınakta Melek Cebrail yaşlı kâhin Zekeriya’ya “duan kabul edildi” der, sonra Nasıra’da Meryem’e seslenir: “Bir oğul doğuracak, adını İsa koyacaksın.” Kur’an’da İmran’ın hanımı karnındakini Allah’a adar ve ona Meryem adını verir; Zekeriya mihrapta Meryem’in yanında yiyecek bulur, melekler de ona “Kendisinden bir Kelime’yi… Mesih, Meryem oğlu İsa’yı” müjdeler.",
          bible: ["Luka 1:5–25", "Luka 1:26–38", "Luka 1:39–55"],
          quran: ["Âl-i İmrân 3:33–47", "Meryem 19:2–21"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jesus/session1-card.jpg",
        poster: "../assets/jesus/session1-poster.jpg",
        pdf: "../pdfs/jesus/Jesus_Session1_The_Family_of_Imran_and_the_Annunciation.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "4:33", youtube: "1hnxv4kVDsQ", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "5:39", file: "../assets/jesus/session1-bible.mp3", lengthTr: "6:04", fileTr: "../assets/jesus/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "7:05", file: "../assets/jesus/session1-quran.mp3", lengthTr: "9:24", fileTr: "../assets/jesus/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "5:40", file: "../assets/jesus/session1-compare.mp3", lengthTr: "5:54", fileTr: "../assets/jesus/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "The Birth: the Palm Tree and the Manger",
        summary: "Joseph is told in a dream, “do not be afraid to take Mary home as your wife,” and in Bethlehem Mary lays her baby in a manger “because there was no room for them in the inn,” while angels sing to the shepherds. In the Qur’an, Mary is alone under a date-palm; God gives her a stream and fresh dates, and the newborn speaks from the cradle: “Surely I am ‘abdulLah (a servant of God).”",
        bible: ["Matthew 1:18–25", "Luke 2:1–20"],
        quran: ["Maryam 19:22–36", "Al ‘Imran 3:59", "Al-Anbiya’ 21:91", "At-Tahrim 66:12", "Al-Mu’minun 23:50"],
        tr: {
          title: "Doğum: Hurma Ağacı ve Yemlik",
          summary: "Yusuf’a rüyada “Meryem’i kendine eş olarak almaktan korkma” denir; Beytlehem’de Meryem bebeğini “handa yer yoktu” diye bir yemliğe yatırır, melekler de çobanlara ilahi söyler. Kur’an’da Meryem bir hurma ağacının dibinde yalnızdır; Allah ona akar bir su ve taze hurmalar verir, yeni doğan bebek de beşikte konuşur: “Ben, Allah’ın bir kuluyum.”",
          bible: ["Matta 1:18–25", "Luka 2:1–20"],
          quran: ["Meryem 19:22–36", "Âl-i İmrân 3:59", "Enbiyâ 21:91", "Tahrîm 66:12", "Mü’minûn 23:50"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jesus/session2-card.jpg",
        poster: "../assets/jesus/session2-poster.jpg",
        pdf: "../pdfs/jesus/Jesus_Session2_The_Birth_the_Palm_Tree_and_the_Manger.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "4:06", youtube: "x7Zghd-twJw", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:23", file: "../assets/jesus/session2-bible.mp3", lengthTr: "3:45", fileTr: "../assets/jesus/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "3:33", file: "../assets/jesus/session2-quran.mp3", lengthTr: "4:34", fileTr: "../assets/jesus/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:48", file: "../assets/jesus/session2-compare.mp3", lengthTr: "5:17", fileTr: "../assets/jesus/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "The Miracles: the Blind See, the Dead Rise",
        summary: "Jesus touches a leper and says, “Be clean!”, sends a man born blind to wash in the Pool of Siloam, calls “Lazarus, come out!”, and feeds five thousand with five loaves and two fish. The Qur’an names the same signs, healing the blind and the leper and reviving the dead, each “by God’s leave,” and adds the bird of clay and the table sent down from heaven.",
        bible: ["Mark 1:40–42", "John 9:1–7", "John 11:38–44", "Mark 6:35–44"],
        quran: ["Al ‘Imran 3:48–49", "Al-Ma’idah 5:110–115"],
        tr: {
          title: "Mucizeler: Körler Görür, Ölüler Dirilir",
          summary: "İsa cüzamlıya dokunup “Temiz ol!” der, doğuştan kör adamı Şiloah Havuzu’nda yıkanmaya gönderir, “Lazar, dışarı çık!” diye seslenir ve beş ekmekle iki balıkla beş bin kişiyi doyurur. Kur’an aynı mucizeleri, körü ve cüzzamlıyı iyileştirmeyi ve ölüleri diriltmeyi, her birini “Allah’ın izniyle” anar; çamurdan kuşu ve gökten inen sofrayı da ekler.",
          bible: ["Markos 1:40–42", "Yuhanna 9:1–7", "Yuhanna 11:38–44", "Markos 6:35–44"],
          quran: ["Âl-i İmrân 3:48–49", "Mâide 5:110–115"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jesus/session3-card.jpg",
        poster: "../assets/jesus/session3-poster.jpg",
        pdf: "../pdfs/jesus/Jesus_Session3_The_Miracles_the_Blind_See_the_Dead_Rise.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:52", youtube: "rNlBo6gT5xk", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:31", file: "../assets/jesus/session3-bible.mp3", lengthTr: "3:47", fileTr: "../assets/jesus/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:56", file: "../assets/jesus/session3-quran.mp3", lengthTr: "4:11", fileTr: "../assets/jesus/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:45", file: "../assets/jesus/session3-compare.mp3", lengthTr: "5:17", fileTr: "../assets/jesus/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "The Teaching, the Gospel and the Disciples",
        summary: "In the synagogue of Nazareth Jesus reads Isaiah, “to preach good news to the poor,” and on the mountain he teaches, “Blessed are the merciful… Blessed are the peacemakers.” He calls fishermen: “Come, follow me.” The Qur’an says God gave Jesus the Gospel, “in which there was guidance and a light,” that the disciples answered, “We are the helpers of God,” and that He placed “tenderness and mercy” in the hearts of his followers.",
        bible: ["Luke 4:16–21", "Matthew 5:1–12", "Matthew 4:18–22"],
        quran: ["Al-Ma’idah 5:46–47", "Al ‘Imran 3:50–53", "As-Saff 61:14", "Al-Hadid 57:27", "Al-Ma’idah 5:82–83"],
        tr: {
          title: "Öğreti, İncil ve Havariler",
          summary: "İsa Nasıra’daki havrada Yeşaya’dan “yoksullara Müjde’yi iletmek” sözlerini okur, dağda da “Ne mutlu merhametli olanlara… Ne mutlu barışı sağlayanlara!” diye öğretir. Balıkçıları çağırır: “Ardımdan gelin.” Kur’an, Allah’ın İsa’ya “içinde hidayet ve nur” bulunan İncil’i verdiğini, havarilerin “Biziz Allah yolunun yardımcıları!” dediğini ve ona uyanların kalplerine “şefkat ve merhamet” yerleştirildiğini söyler.",
          bible: ["Luka 4:16–21", "Matta 5:1–12", "Matta 4:18–22"],
          quran: ["Mâide 5:46–47", "Âl-i İmrân 3:50–53", "Saff 61:14", "Hadîd 57:27", "Mâide 5:82–83"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jesus/session4-card.jpg",
        poster: "../assets/jesus/session4-poster.jpg",
        pdf: "../pdfs/jesus/Jesus_Session4_The_Teaching_the_Gospel_and_the_Disciples.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:40", youtube: "aWI0jA7apS4", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:39", file: "../assets/jesus/session4-bible.mp3", lengthTr: "3:05", fileTr: "../assets/jesus/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "3:55", file: "../assets/jesus/session4-quran.mp3", lengthTr: "5:00", fileTr: "../assets/jesus/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:30", file: "../assets/jesus/session4-compare.mp3", lengthTr: "5:07", fileTr: "../assets/jesus/tr/session4-compare.mp3" }
        ]
      }
      ,{
        number: 5,
        title: "Word, Spirit and Messiah: Who Is Jesus?",
        summary: "Both books call Jesus the Messiah and a Word from God, and here the two faiths differ most deeply. John writes, “In the beginning was the Word… and the Word was God,” Peter confesses, “You are the Christ, the Son of the living God,” and Thomas says, “My Lord and my God!” The Qur’an calls Jesus “a Messenger of God, and a Word of His… and a spirit from Him,” and has him say, “Worship God, my Lord and your Lord.” Each side speaks in its own words.",
        bible: ["John 1:1–5, 14", "Matthew 16:13–17", "Philippians 2:5–11", "John 20:28–31"],
        quran: ["An-Nisa’ 4:171–172", "Al-Ma’idah 5:72–75", "Al-Ma’idah 5:116–118", "Az-Zukhruf 43:59", "Al-Ikhlas 112:1–4"],
        tr: {
          title: "Kelime, Ruh ve Mesih: İsa Kimdir?",
          summary: "İki kitap da İsa’ya Mesih ve Allah’tan bir Söz/Kelime der; iki inanç en derin noktada burada ayrılır. Yuhanna “Başlangıçta Söz vardı… ve Söz Tanrı’ydı” diye yazar, Petrus “Sen, yaşayan Tanrı’nın Oğlu Mesih’sin” der, Tomas da “Rabbim ve Tanrım!” diye seslenir. Kur’an İsa’yı “Allah’ın bir rasûlü ve bir kelimesi… Allah’tan bir ruh” olarak anar ve ona “Benim de sizin de Rabbiniz olan Allah’a ibadet edin” dedirtir. Her taraf kendi sözleriyle konuşur.",
          bible: ["Yuhanna 1:1–5, 14", "Matta 16:13–17", "Filipililer 2:5–11", "Yuhanna 20:28–31"],
          quran: ["Nisâ 4:171–172", "Mâide 5:72–75", "Mâide 5:116–118", "Zuhruf 43:59", "İhlâs 112:1–4"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jesus/session5-card.jpg",
        poster: "../assets/jesus/session5-poster.jpg",
        pdf: "../pdfs/jesus/Jesus_Session5_Word_Spirit_and_Messiah_Who_Is_Jesus.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:31", youtube: "veASDLI64l8", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:44", file: "../assets/jesus/session5-bible.mp3", lengthTr: "2:57", fileTr: "../assets/jesus/tr/session5-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "4:10", file: "../assets/jesus/session5-quran.mp3", lengthTr: "5:50", fileTr: "../assets/jesus/tr/session5-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "5:26", file: "../assets/jesus/session5-compare.mp3", lengthTr: "5:48", fileTr: "../assets/jesus/tr/session5-compare.mp3" }
        ]
      }
      ,{
        number: 6,
        title: "The Cross, the Ascension and the Resurrection",
        summary: "Luke tells of the crucifixion, “Father, forgive them, for they do not know what they are doing,” and of the empty tomb: “He is not here; he has risen!” The Qur’an says, “they did not kill him, nor did they crucify him… But God raised him to Himself.” The two accounts are read slowly, side by side, each in its own voice.",
        bible: ["Luke 23:33–46", "Luke 24:1–7", "1 Corinthians 15:3–5"],
        quran: ["An-Nisa’ 4:157–158", "Al ‘Imran 3:54–55", "Maryam 19:33"],
        tr: {
          title: "Çarmıh, Yükseliş ve Diriliş",
          summary: "Luka çarmıhı, “Baba, onları bağışla, çünkü ne yaptıklarını bilmiyorlar” sözünü ve boş mezarı anlatır: “O burada yok, dirildi.” Kur’an ise “onlar İsa’yı öldüremediler… çarmıha geremediler… Fakat Allah O’nu Kendi katına yükseltti” der. İki anlatım, her biri kendi sesiyle, yan yana ve yavaşça okunur.",
          bible: ["Luka 23:33–46", "Luka 24:1–7", "1. Korintliler 15:3–5"],
          quran: ["Nisâ 4:157–158", "Âl-i İmrân 3:54–55", "Meryem 19:33"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jesus/session6-card.jpg",
        poster: "../assets/jesus/session6-poster.jpg",
        pdf: "../pdfs/jesus/Jesus_Session6_The_Cross_the_Ascension_and_the_Resurrection.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:11", youtube: "50fmiSXuO7s", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:53", file: "../assets/jesus/session6-bible.mp3", lengthTr: "3:15", fileTr: "../assets/jesus/tr/session6-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:44", file: "../assets/jesus/session6-quran.mp3", lengthTr: "2:22", fileTr: "../assets/jesus/tr/session6-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:34", file: "../assets/jesus/session6-compare.mp3", lengthTr: "4:53", fileTr: "../assets/jesus/tr/session6-compare.mp3" }
        ]
      }
      ,{
        number: 7,
        title: "The Return and the Common Word",
        summary: "“This same Jesus… will come back,” the angels tell the disciples; the Qur’an calls Jesus “a means to knowledge of the Last Hour.” Jesus names the greatest commandment, “the Lord our God, the Lord is one… Love your neighbor as yourself,” and the Qur’an invites: “come to a word common between us and you.” The series ends looking ahead together.",
        bible: ["Acts 1:9–11", "Deuteronomy 6:4–5", "Mark 12:28–34"],
        quran: ["Az-Zukhruf 43:57–61", "An-Nisa’ 4:159", "Al ‘Imran 3:64", "Al ‘Imran 3:84"],
        tr: {
          title: "Dönüş ve Ortak Söz",
          summary: "Melekler öğrencilere “Aranızdan göğe alınan İsa… geri gelecektir” der; Kur’an da İsa’yı “Kıyamet hakkında gerçek bilgi sahibi olmaya bir vesile” olarak anar. İsa en büyük buyruğu söyler: “Tanrımız Rab tek Rab’dir… Komşunu kendin gibi seveceksin”; Kur’an da çağırır: “Sizinle aramızda aynı olan bir kelimeye gelin.” Seri, birlikte ileriye bakarak sona erer.",
          bible: ["Elçilerin İşleri 1:9–11", "Yasa’nın Tekrarı 6:4–5", "Markos 12:28–34"],
          quran: ["Zuhruf 43:57–61", "Nisâ 4:159", "Âl-i İmrân 3:64", "Âl-i İmrân 3:84"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jesus/session7-card.jpg",
        poster: "../assets/jesus/session7-poster.jpg",
        pdf: "../pdfs/jesus/Jesus_Session7_The_Return_and_the_Common_Word.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:12", youtube: "F_wbV3Kr-UY", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "1:57", file: "../assets/jesus/session7-bible.mp3", lengthTr: "2:15", fileTr: "../assets/jesus/tr/session7-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:18", file: "../assets/jesus/session7-quran.mp3", lengthTr: "3:14", fileTr: "../assets/jesus/tr/session7-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:18", file: "../assets/jesus/session7-compare.mp3", lengthTr: "4:56", fileTr: "../assets/jesus/tr/session7-compare.mp3" }
        ]
      }
    ]
  }

  ,{
    id: "zechariah-john",
    title: "Zechariah and John in the Bible and the Qur’an",
    summary: "The old priest Zechariah and his son John the Baptist (Yahya), honored in both books: a prayer answered in old age, a name chosen by God, a voice in the wilderness who points to Jesus, and a prophet who died for the truth.",
    image: "../assets/zechariah-john/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. Zekeriya ve Hz. Yahya",
      summary: "İki kitabın da şerefle andığı yaşlı kâhin Zekeriya ve oğlu Vaftizci Yahya: ihtiyarlıkta kabul edilen bir dua, Allah’ın seçtiği bir isim, çölde İsa’yı gösteren bir ses ve hakikat uğruna ölen bir peygamber.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "Zechariah’s Prayer and the Glad Tidings",
        summary: "In the temple, at the altar of incense, the angel Gabriel tells the old priest Zechariah, “your prayer has been heard… you are to give him the name John,” and Zechariah falls silent. In the Qur’an, Zechariah sees the food God gives Mary in the Sanctuary and prays in secret, “My Lord, my bones have grown feeble… bestow upon me a successor,” and the angels bring him “the glad tidings of John.”",
        bible: ["Luke 1:5–25"],
        quran: ["Al ‘Imran 3:37–41", "Maryam 19:2–11", "Al-Anbiya’ 21:89–90"],
        tr: {
          title: "Zekeriya’nın Duası ve Müjde",
          summary: "Tapınakta, buhur sunağının yanında Melek Cebrail yaşlı kâhin Zekeriya’ya “Duan kabul edildi… adını Yahya koyacaksın” der ve Zekeriya’nın dili tutulur. Kur’an’da Zekeriya mihrapta Meryem’e verilen rızkı görür ve gizlice niyaz eder: “Rabbim, kemiklerim zayıflayıp inceldi… bana bir yakın nasip et.” Melekler de ona “Allah sana Yahya’yı müjdeliyor” der.",
          bible: ["Luka 1:5–25"],
          quran: ["Âl-i İmrân 3:37–41", "Meryem 19:2–11", "Enbiyâ 21:89–90"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/zechariah-john/session1-card.jpg",
        poster: "../assets/zechariah-john/session1-poster.jpg",
        pdf: "../pdfs/zechariah-john/Zechariah_John_Session1_Zechariahs_Prayer_and_the_Glad_Tidings.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:52", youtube: "_OWE94kf_uo", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:56", file: "../assets/zechariah-john/session1-bible.mp3", lengthTr: "3:04", fileTr: "../assets/zechariah-john/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "3:45", file: "../assets/zechariah-john/session1-quran.mp3", lengthTr: "4:42", fileTr: "../assets/zechariah-john/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "5:41", file: "../assets/zechariah-john/session1-compare.mp3", lengthTr: "6:05", fileTr: "../assets/zechariah-john/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "The Birth and the Name of John",
        summary: "The relatives want to call the baby Zechariah, but his mother says, “No! He is to be called John,” and his father writes, “His name is John,” and sings his song of praise. In the Qur’an, God says, “We have not given this name to anyone before,” and calls the boy: “O John! Hold fast to the Book,” wise from childhood, pure and dutiful to his parents.",
        bible: ["Luke 1:39–45", "Luke 1:57–80"],
        quran: ["Maryam 19:7, 12–15", "Al ‘Imran 3:39", "Al-An‘am 6:84–87"],
        tr: {
          title: "Yahya’nın Doğumu ve Adı",
          summary: "Akrabalar bebeğe Zekeriya adını vermek ister, ama annesi “Hayır, adı Yahya olacak” der; babası da “Adı Yahya’dır” diye yazar ve şükran ilahisini söyler. Kur’an’da Allah “Bu ismi daha önce kimseye vermedik” buyurur ve çocuğa seslenir: “Ey Yahya! Kitaba var gücünle sarıl!” O, çocukken hikmet sahibi, temiz ve anne-babasına iyi davranan biridir.",
          bible: ["Luka 1:39–45", "Luka 1:57–80"],
          quran: ["Meryem 19:7, 12–15", "Âl-i İmrân 3:39", "En‘âm 6:84–87"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/zechariah-john/session2-card.jpg",
        poster: "../assets/zechariah-john/session2-poster.jpg",
        pdf: "../pdfs/zechariah-john/Zechariah_John_Session2_The_Birth_and_the_Name_of_John.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:59", youtube: "seeLlX7g0mo", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:08", file: "../assets/zechariah-john/session2-bible.mp3", lengthTr: "3:36", fileTr: "../assets/zechariah-john/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:24", file: "../assets/zechariah-john/session2-quran.mp3", lengthTr: "3:11", fileTr: "../assets/zechariah-john/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "5:22", file: "../assets/zechariah-john/session2-compare.mp3", lengthTr: "5:58", fileTr: "../assets/zechariah-john/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "A Voice in the Wilderness: John and Jesus",
        summary: "In camel’s hair by the Jordan, John calls the crowds to repentance, tells them to share and be honest, and says, “I am not the Christ.” He baptizes Jesus and points to him: “Look, the Lamb of God!” The Qur’an gives John the task “to confirm a Word from God,” the same words it uses for Jesus, the Messiah.",
        bible: ["Luke 3:1–18", "Matthew 3:1–6, 13–17", "John 1:19–37"],
        quran: ["Al ‘Imran 3:39, 45", "Al-Ma’idah 5:46", "As-Saff 61:6", "Al-An‘am 6:90"],
        tr: {
          title: "Çölde Bir Ses: Yahya ve İsa",
          summary: "Şeria Irmağı kıyısında, deve tüyünden giysisiyle Yahya halkı tövbeye çağırır, paylaşmayı ve dürüstlüğü öğütler ve “Ben Mesih değilim” der. İsa’yı vaftiz eder ve onu gösterir: “İşte Tanrı Kuzusu!” Kur’an Yahya’ya “Allah’tan bir Kelime’yi tasdik etme” görevini verir; Kur’an aynı ifadeyi Mesih İsa için de kullanır.",
          bible: ["Luka 3:1–18", "Matta 3:1–6, 13–17", "Yuhanna 1:19–37"],
          quran: ["Âl-i İmrân 3:39, 45", "Mâide 5:46", "Saf 61:6", "En‘âm 6:90"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/zechariah-john/session3-card.jpg",
        poster: "../assets/zechariah-john/session3-poster.jpg",
        pdf: "../pdfs/zechariah-john/Zechariah_John_Session3_A_Voice_in_the_Wilderness_John_and_Jesus.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:33", youtube: "No_OoX2o5Io", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "5:52", file: "../assets/zechariah-john/session3-bible.mp3", lengthTr: "7:08", fileTr: "../assets/zechariah-john/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:16", file: "../assets/zechariah-john/session3-quran.mp3", lengthTr: "2:45", fileTr: "../assets/zechariah-john/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "5:09", file: "../assets/zechariah-john/session3-compare.mp3", lengthTr: "5:39", fileTr: "../assets/zechariah-john/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "Prison, Martyrdom and Legacy",
        summary: "John tells King Herod, “It is not lawful for you to have her,” and is thrown into prison. Jesus calls him “more than a prophet,” and he is beheaded at a birthday feast. The Qur’an greets him, “Peace be upon him on the day he was born and the day of his death,” and says of those killed in God’s cause, “they are alive.” Christians and Muslims still honor his shrine together in Damascus.",
        bible: ["Luke 3:19–20", "Matthew 11:2–15", "Matthew 14:1–13"],
        quran: ["Maryam 19:15, 33", "Al-An‘am 6:85", "Al ‘Imran 3:169–171", "Al-Baqarah 2:154"],
        tr: {
          title: "Zindan, Şehadet ve Miras",
          summary: "Yahya Kral Hirodes’e “O kadınla evlenmen Kutsal Yasa’ya aykırıdır” der ve zindana atılır. İsa onu “peygamberden de üstün” diye anar; Yahya bir doğum günü şöleninde başı kesilerek öldürülür. Kur’an ona selâm verir: “Selâm olsun O’na doğduğu gün de, vefat ettiği gün de.” Allah yolunda öldürülenler için de “onlar diridirler” der. Hıristiyanlar ve Müslümanlar Şam’daki türbesini bugün de birlikte ziyaret eder.",
          bible: ["Luka 3:19–20", "Matta 11:2–15", "Matta 14:1–13"],
          quran: ["Meryem 19:15, 33", "En‘âm 6:85", "Âl-i İmrân 3:169–171", "Bakara 2:154"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/zechariah-john/session4-card.jpg",
        poster: "../assets/zechariah-john/session4-poster.jpg",
        pdf: "../pdfs/zechariah-john/Zechariah_John_Session4_Prison_Martyrdom_and_Legacy.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:08", youtube: "hfRYUQT72Wc", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:24", file: "../assets/zechariah-john/session4-bible.mp3", lengthTr: "4:00", fileTr: "../assets/zechariah-john/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:32", file: "../assets/zechariah-john/session4-quran.mp3", lengthTr: "2:10", fileTr: "../assets/zechariah-john/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:43", file: "../assets/zechariah-john/session4-compare.mp3", lengthTr: "5:15", fileTr: "../assets/zechariah-john/tr/session4-compare.mp3" }
        ]
      }
    ]
  }

  ,{
    id: "jonah",
    title: "Jonah in the Bible and the Qur’an",
    summary: "Jonah, the prophet of the great fish, honored in both books: his flight and the storm, his prayer from the darkness, the repentance of Nineveh, and God’s mercy wider than a prophet’s anger, read session by session in the Bible and in the Qur’an.",
    image: "../assets/jonah/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. Yunus",
      summary: "İki kitabın da şerefle andığı, büyük balığın peygamberi Yunus: kaçışı ve fırtına, karanlıktan yükselen duası, Ninova’nın tövbesi ve Allah’ın bir peygamberin öfkesinden daha geniş merhameti, oturum oturum Kitab-ı Mukaddes’te ve Kur’an’da okunuyor.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "The Flight and the Storm",
        summary: "God tells Jonah son of Amittai, “Go to the great city of Nineveh,” but Jonah runs away and boards a ship for Tarshish. The Lord sends a great storm, the sailors cast lots, and the lot falls on Jonah: “Pick me up and throw me into the sea.” The Qur’an counts Jonah among the Messengers and says “he left like a runaway slave for a ship fully laden,” cast lots and lost, and “departed in anger” from his people.",
        bible: ["Jonah 1:1–3", "Jonah 1:4–16"],
        quran: ["An-Nisa’ 4:163", "Al-An‘am 6:86–87", "As-Saffat 37:139–142", "Al-Anbiya’ 21:87"],
        tr: {
          title: "Kaçış ve Fırtına",
          summary: "Tanrı Amittay oğlu Yunus’a “Kalk, Ninova’ya, o büyük kente git” der; ama Yunus kaçar ve Tarşiş’e giden bir gemiye biner. RAB şiddetli bir fırtına gönderir, gemiciler kura çeker, kura Yunus’a düşer: “Beni kaldırıp denize atın.” Kur’an Yunus’u gönderilmiş peygamberler arasında sayar ve onun “sahibinden kaçmış bir köle gibi” dolu bir gemiye bindiğini, kura çekip kaybettiğini ve halkına “kızarak” onları terk ettiğini söyler.",
          bible: ["Yunus 1:1–3", "Yunus 1:4–16"],
          quran: ["Nisâ 4:163", "En’âm 6:86–87", "Sâffât 37:139–142", "Enbiyâ 21:87"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jonah/session1-card.jpg",
        poster: "../assets/jonah/session1-poster.jpg",
        pdf: "../pdfs/jonah/Jonah_Session1_The_Flight_and_the_Storm.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:16", youtube: "cTFo9l2FVko", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:31", file: "../assets/jonah/session1-bible.mp3", lengthTr: "2:48", fileTr: "../assets/jonah/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:55", file: "../assets/jonah/session1-quran.mp3", lengthTr: "2:18", fileTr: "../assets/jonah/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:52", file: "../assets/jonah/session1-compare.mp3", lengthTr: "5:20", fileTr: "../assets/jonah/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "Prayer in the Belly of the Fish",
        summary: "“The Lord provided a great fish to swallow Jonah,” and from inside the fish Jonah prays: “In my distress I called to the Lord, and he answered me… Salvation comes from the Lord.” The Qur’an gives the prayer Muslims still repeat today: “There is no deity but You, All-Glorified You are. Surely, I have been one of the wrongdoers,” and God answers: “We saved him from distress. Thus do We save the believers.”",
        bible: ["Jonah 1:17–2:10"],
        quran: ["Al-Anbiya’ 21:87–88", "As-Saffat 37:142–146"],
        tr: {
          title: "Balığın Karnında Dua",
          summary: "“RAB Yunus’u yutacak büyük bir balık sağladı”; Yunus balığın karnından dua eder: “Ya RAB, sıkıntı içinde sana yakardım, yanıtladın beni… Kurtuluş senden gelir, ya RAB!” Kur’an, Müslümanların bugün hâlâ okuduğu duayı verir: “Sen’den başka ilâh yoktur. Sen… mutlak münezzehsin. Ben, gerçekten kendine yazık edenlerden oldum!” Allah da cevap verir: “Kendisini o sıkıntıdan kurtardık. İşte Biz, mü’minleri böyle kurtarırız.”",
          bible: ["Yunus 1:17–2:10"],
          quran: ["Enbiyâ 21:87–88", "Sâffât 37:142–146"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jonah/session2-card.jpg",
        poster: "../assets/jonah/session2-poster.jpg",
        pdf: "../pdfs/jonah/Jonah_Session2_Prayer_in_the_Belly_of_the_Fish.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:41", youtube: "VLQug1t4ElM", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "1:28", file: "../assets/jonah/session2-bible.mp3", lengthTr: "1:30", fileTr: "../assets/jonah/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:28", file: "../assets/jonah/session2-quran.mp3", lengthTr: "1:38", fileTr: "../assets/jonah/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:46", file: "../assets/jonah/session2-compare.mp3", lengthTr: "5:19", fileTr: "../assets/jonah/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "The Repentance of Nineveh",
        summary: "Sent a second time, Jonah proclaims: “Forty more days and Nineveh will be overturned.” The Ninevites believe God, the king sits down in the dust, and God has compassion. The Qur’an says God sent Jonah again to a hundred thousand and more, “and they believed,” and that of all the communities that were warned, none was saved by its belief at the last moment “except the people of Jonah.”",
        bible: ["Jonah 3:1–4", "Jonah 3:5–10"],
        quran: ["Yunus 10:98", "As-Saffat 37:147–148"],
        tr: {
          title: "Ninova’nın Tövbesi",
          summary: "İkinci kez gönderilen Yunus ilan eder: “Kırk gün sonra Ninova yıkılacak!” Ninova halkı Tanrı’ya inanır, kral küle oturur ve Tanrı onlara acır. Kur’an, Allah’ın Yunus’u yüz bini aşkın halkına yeniden gönderdiğini, “onların bu defa iman ettiğini” ve uyarılan kavimler içinde son anda imanı kendilerine fayda veren tek kavmin “Yunus’un halkı” olduğunu söyler.",
          bible: ["Yunus 3:1–4", "Yunus 3:5–10"],
          quran: ["Yûnus 10:98", "Sâffât 37:147–148"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jonah/session3-card.jpg",
        poster: "../assets/jonah/session3-poster.jpg",
        pdf: "../pdfs/jonah/Jonah_Session3_The_Repentance_of_Nineveh.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:29", youtube: "oQhcksp1ZeE", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "1:37", file: "../assets/jonah/session3-bible.mp3", lengthTr: "1:37", fileTr: "../assets/jonah/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "0:53", file: "../assets/jonah/session3-quran.mp3", lengthTr: "1:01", fileTr: "../assets/jonah/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:37", file: "../assets/jonah/session3-compare.mp3", lengthTr: "4:58", fileTr: "../assets/jonah/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "The Plant, Mercy and the Sign of Jonah",
        summary: "Jonah is angry that God spared Nineveh: “I knew that you are a gracious and compassionate God.” God gives him a plant for shade, then lets it wither, and ends the book with a question: “Should I not be concerned about that great city?” The Qur’an also tells of the gourd plant, calls the Prophet to patience, “do not be like the companion of the fish,” and says “his Lord chose him.” Jesus speaks of “the sign of the prophet Jonah.”",
        bible: ["Jonah 4:1–11", "Matthew 12:38–41", "Luke 11:29–32"],
        quran: ["As-Saffat 37:145–146", "Al-Qalam 68:48–50"],
        tr: {
          title: "Kabak Fidanı, Merhamet ve Yunus’un İşareti",
          summary: "Yunus, Tanrı’nın Ninova’yı bağışlamasına öfkelenir: “Biliyordum, sen lütfeden, acıyan… bir Tanrı’sın.” Tanrı ona gölge veren bir keneotu verir, sonra onu kurutur ve kitabı bir soruyla bitirir: “O koca kente acımayayım mı?” Kur’an da kabak fidanını anlatır, Peygamberi sabra çağırır, “balığın yoldaşı zat gibi olma” der ve “Rabbisi O’nu seçti” buyurur. İsa da “Peygamber Yunus’un belirtisi”nden söz eder.",
          bible: ["Yunus 4:1–11", "Matta 12:38–41", "Luka 11:29–32"],
          quran: ["Sâffât 37:145–146", "Kalem 68:48–50"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jonah/session4-card.jpg",
        poster: "../assets/jonah/session4-poster.jpg",
        pdf: "../pdfs/jonah/Jonah_Session4_The_Plant_Mercy_and_the_Sign_of_Jonah.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:58", youtube: "CZjYDsJHP2Y", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:15", file: "../assets/jonah/session4-bible.mp3", lengthTr: "3:46", fileTr: "../assets/jonah/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "0:56", file: "../assets/jonah/session4-quran.mp3", lengthTr: "1:03", fileTr: "../assets/jonah/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:27", file: "../assets/jonah/session4-compare.mp3", lengthTr: "5:02", fileTr: "../assets/jonah/tr/session4-compare.mp3" }
        ]
      }
    ]
  }

  ,{
    id: "jacob",
    title: "Jacob in the Bible and the Qur’an",
    summary: "Jacob, son of Isaac and father of the twelve tribes, honored in both books: the twins and the birthright, the stairway at Bethel, Rachel and Leah, the night he became Israel, and his last testament to his sons, read session by session in the Bible and in the Qur’an. A prequel to our Joseph series.",
    image: "../assets/jacob/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. Yakup",
      summary: "İshak’ın oğlu, on iki kabilenin babası, iki kitabın da şerefle andığı Yakup: ikizler ve ilk oğulluk hakkı, Beytel’deki merdiven, Rahel ve Lea, İsrail adını aldığı gece ve oğullarına son vasiyeti, oturum oturum Kitab-ı Mukaddes’te ve Kur’an’da okunuyor. Hz. Yusuf serimizin öncesi.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "The Twins and the Birthright",
        summary: "Isaac prays for Rebekah, and the Lord answers: “Two nations are in your womb … the older will serve the younger.” Jacob is born grasping Esau’s heel, and later buys his famished brother’s birthright for bread and lentil stew. The Qur’an announces Jacob before his birth, giving Sarah “the glad tidings of (the birth of) Isaac and, after Isaac, of (his son) Jacob,” and calls him an additional gift to Abraham, righteous and a leader.",
        bible: ["Genesis 25:19–34"],
        quran: ["Hud 11:71–72", "Al-Anbiya’ 21:72–73", "Al-‘Ankabut 29:27"],
        tr: {
          title: "İkizler ve İlk Oğulluk Hakkı",
          summary: "İshak Rebeka için yakarır ve RAB yanıtlar: “Rahminde iki ulus var … Büyüğü küçüğüne hizmet edecek.” Yakup Esav’ın topuğunu tutarak doğar; sonra aç kalan ağabeyinin ilk oğulluk hakkını ekmek ve mercimek çorbası karşılığında alır. Kur’an Yakup’u doğmadan müjdeler: “Biz de O’nu İshak’la ve İshak’ın peşinden Yakup’la müjdeledik.” Onu İbrahim’e fazladan bir ihsan, salih bir kul ve önder olarak anar.",
          bible: ["Yaratılış 25:19–34"],
          quran: ["Hûd 11:71–72", "Enbiyâ 21:72–73", "Ankebût 29:27"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jacob/session1-card.jpg",
        poster: "../assets/jacob/session1-poster.jpg",
        pdf: "../pdfs/jacob/Jacob_Session1_The_Twins_and_the_Birthright.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:46", youtube: "RYEgiiiC71I", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:16", file: "../assets/jacob/session1-bible.mp3", lengthTr: "2:24", fileTr: "../assets/jacob/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:31", file: "../assets/jacob/session1-quran.mp3", lengthTr: "1:43", fileTr: "../assets/jacob/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:46", file: "../assets/jacob/session1-compare.mp3", lengthTr: "5:41", fileTr: "../assets/jacob/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "The Blessing and the Stairway at Bethel",
        summary: "Disguised as Esau, Jacob receives his blind father’s blessing, and Esau cries, “Bless me—me too, my father!” Fleeing to Haran, Jacob sleeps with a stone for a pillow and dreams of “a stairway resting on the earth, with its top reaching to heaven.” The Qur’an does not tell these scenes, but remembers Abraham, Isaac and Jacob as servants “endowed with power … and insight,” always mindful of the Hereafter, chosen and truly good.",
        bible: ["Genesis 27:18–38, 41–43", "Genesis 28:10–22"],
        quran: ["Sad 38:45–47", "Maryam 19:49–50"],
        tr: {
          title: "Kutsama ve Beytel’deki Merdiven",
          summary: "Esav kılığına giren Yakup kör babasının kutsamasını alır; Esav “Beni de kutsa, baba, beni de!” diye haykırır. Harran’a kaçan Yakup başının altında bir taşla uyur ve düşünde “yeryüzüne bir merdiven dikildiğini, başının göklere eriştiğini” görür. Kur’an bu sahneleri anlatmaz, ama İbrahim, İshak ve Yakup’u “güçlü ve basiret sahibi”, Âhiret’i hep gözeten, seçkin ve en hayırlı kullar olarak anar.",
          bible: ["Yaratılış 27:18–38, 41–43", "Yaratılış 28:10–22"],
          quran: ["Sâd 38:45–47", "Meryem 19:49–50"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jacob/session2-card.jpg",
        poster: "../assets/jacob/session2-poster.jpg",
        pdf: "../pdfs/jacob/Jacob_Session2_The_Blessing_and_the_Stairway_at_Bethel.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:49", youtube: "KgEfEXCZSn0", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "5:33", file: "../assets/jacob/session2-bible.mp3", lengthTr: "5:55", fileTr: "../assets/jacob/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:08", file: "../assets/jacob/session2-quran.mp3", lengthTr: "1:18", fileTr: "../assets/jacob/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:52", file: "../assets/jacob/session2-compare.mp3", lengthTr: "5:38", fileTr: "../assets/jacob/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "Laban, Rachel and Leah",
        summary: "At a well in Haran Jacob meets Rachel, rolls away the stone and waters her flock, then serves Laban seven years for her, “but they seemed like only a few days to him because of his love for her.” On the wedding night Laban gives him Leah instead. The Qur’an tells a strikingly similar scene about Moses at the wells of Midian, who waters two women’s flock and serves their father eight or ten years; it also forbids marrying two sisters together, “except what has happened … in the past.”",
        bible: ["Genesis 29:1–30", "Genesis 30:22–24"],
        quran: ["Al-Qasas 28:22–28", "An-Nisa’ 4:23"],
        tr: {
          title: "Lavan, Rahel ve Lea",
          summary: "Harran’da bir kuyunun başında Yakup Rahel’le karşılaşır, taşı yuvarlayıp sürüsünü sular, sonra onun için Lavan’a yedi yıl hizmet eder: “Rahel’i sevdiği için, yedi yıl ona birkaç gün gibi geldi.” Düğün gecesi Lavan ona Lea’yı verir. Kur’an, Medyen kuyularında iki kadının sürüsünü sulayan ve babalarına sekiz ya da on yıl hizmet eden Musa hakkında çarpıcı biçimde benzer bir sahne anlatır; iki kız kardeşle birlikte evlenmeyi de yasaklar: “Ancak daha önce geçen geçmiştir.”",
          bible: ["Yaratılış 29:1–30", "Yaratılış 30:22–24"],
          quran: ["Kasas 28:22–28", "Nisâ 4:23"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jacob/session3-card.jpg",
        poster: "../assets/jacob/session3-poster.jpg",
        pdf: "../pdfs/jacob/Jacob_Session3_Laban_Rachel_and_Leah.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:51", youtube: "ZlR6j_RWurU", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "4:11", file: "../assets/jacob/session3-bible.mp3", lengthTr: "4:16", fileTr: "../assets/jacob/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:33", file: "../assets/jacob/session3-quran.mp3", lengthTr: "3:16", fileTr: "../assets/jacob/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "5:28", file: "../assets/jacob/session3-compare.mp3", lengthTr: "6:16", fileTr: "../assets/jacob/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "Peniel: Jacob Becomes Israel",
        summary: "Returning home in fear of Esau, Jacob prays, “I am unworthy of all the kindness and faithfulness you have shown your servant.” Alone by the Jabbok, he wrestles a man till daybreak: “I will not let you go unless you bless me.” He is renamed Israel, and the next morning Esau runs to embrace him. The Qur’an also calls Jacob “Israel” and his descendants “the Children of Israel,” and mentions a food that “Israel … forbade for himself before the Torah was sent down.”",
        bible: ["Genesis 32:6–12", "Genesis 32:22–32", "Genesis 33:1–11"],
        quran: ["Al ‘Imran 3:93", "Maryam 19:58"],
        tr: {
          title: "Peniel: Yakup İsrail Oluyor",
          summary: "Esav’dan korkarak evine dönen Yakup dua eder: “Bana gösterdiğin bunca iyiliğe, güvene layık değilim.” Yabbuk kıyısında yalnız kalınca gün ağarıncaya kadar bir adamla güreşir: “Beni kutsamadıkça seni bırakmam.” Adı İsrail olur; ertesi sabah Esav koşup ona sarılır. Kur’an da Yakup’u “İsrail”, soyunu da “İsrail Oğulları” diye anar ve “Tevrat indirilmeden önce İsrail’in (Yakub’un) kendi nefsine haram kıldığı” bir yiyecekten söz eder.",
          bible: ["Yaratılış 32:6–12", "Yaratılış 32:22–32", "Yaratılış 33:1–11"],
          quran: ["Âl-i İmrân 3:93", "Meryem 19:58"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jacob/session4-card.jpg",
        poster: "../assets/jacob/session4-poster.jpg",
        pdf: "../pdfs/jacob/Jacob_Session4_Peniel_Jacob_Becomes_Israel.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:37", youtube: "dmnvn6JEBuo", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "4:05", file: "../assets/jacob/session4-bible.mp3", lengthTr: "4:18", fileTr: "../assets/jacob/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:04", file: "../assets/jacob/session4-quran.mp3", lengthTr: "1:13", fileTr: "../assets/jacob/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:40", file: "../assets/jacob/session4-compare.mp3", lengthTr: "5:12", fileTr: "../assets/jacob/tr/session4-compare.mp3" }
        ]
      }
      ,{
        number: 5,
        title: "The Last Testament",
        summary: "In Egypt, near death, Jacob makes Joseph swear to bury him with his fathers, blesses Joseph’s sons in the name of “the God who has been my shepherd all my life,” gathers the twelve tribes and is “gathered to his people.” In the Qur’an his last words are a question to his sons: “What will you worship after me?” They answer: “your God and the God of your fathers, Abraham, Ishmael, and Isaac, One God.”",
        bible: ["Genesis 47:28–31", "Genesis 48:1–4, 15–16, 21", "Genesis 49:1–2, 28–33; 50:1"],
        quran: ["Al-Baqarah 2:132–134", "Al-Baqarah 2:136, 140"],
        tr: {
          title: "Son Vasiyet",
          summary: "Mısır’da, ölüm döşeğinde Yakup Yusuf’a kendisini atalarının yanına gömeceğine dair ant içirir, Yusuf’un oğullarını “Bugüne dek yaşamım boyunca bana çobanlık eden Tanrı” adına kutsar, on iki oymağı toplar ve son soluğunu vererek “halkına kavuştu.” Kur’an’da son sözleri oğullarına bir sorudur: “Benden sonra neye ibadet edeceksiniz?” Onlar da şöyle cevap verir: “Senin İlâhın ve ataların İbrahim, İsmail ve İshak’ın İlâhı’na, o tek İlâh’a ibadet ederiz.”",
          bible: ["Yaratılış 47:28–31", "Yaratılış 48:1–4, 15–16, 21", "Yaratılış 49:1–2, 28–33; 50:1"],
          quran: ["Bakara 2:132–134", "Bakara 2:136, 140"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/jacob/session5-card.jpg",
        poster: "../assets/jacob/session5-poster.jpg",
        pdf: "../pdfs/jacob/Jacob_Session5_The_Last_Testament.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:36", youtube: "VeWNUeSsIE8", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:10", file: "../assets/jacob/session5-bible.mp3", lengthTr: "3:20", fileTr: "../assets/jacob/tr/session5-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:12", file: "../assets/jacob/session5-quran.mp3", lengthTr: "3:03", fileTr: "../assets/jacob/tr/session5-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "5:15", file: "../assets/jacob/session5-compare.mp3", lengthTr: "5:48", fileTr: "../assets/jacob/tr/session5-compare.mp3" }
        ]
      }
    ]
  }

  ,{
    id: "job",
    title: "Job in the Bible and the Qur’an",
    summary: "Job, the great example of patience, honored in both books: a blameless man tested by loss and sickness, his cry from the ashes, God’s answer, and the mercy that restored him, read session by session in the Bible and in the Qur’an.",
    image: "../assets/job/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. Eyyub",
      summary: "İki kitabın da şerefle andığı sabır örneği Eyyub: kayıp ve hastalıkla sınanan kusursuz bir adam, külün içinden yükselen yakarışı, Allah’ın cevabı ve onu yeniden bolluğa kavuşturan rahmet, oturum oturum Kitab-ı Mukaddes’te ve Kur’an’da okunuyor.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "The Test of a Blameless Man",
        summary: "Job is “blameless and upright; he feared God and shunned evil.” In a scene in heaven Satan asks, “Does Job fear God for nothing?” and in one day Job loses his flocks, his servants and all his children. He falls to the ground in worship: “The Lord gave and the Lord has taken away; may the name of the Lord be praised.” The Qur’an names Job among the Prophets God guided and says that every believer is tested “through the bad and the good things”; the patient say, “Surely we belong to God, and surely to Him we are bound to return.”",
        bible: ["Job 1:1–5", "Job 1:6–12", "Job 1:13–22"],
        quran: ["An-Nisa’ 4:163", "Al-An‘am 6:84", "Al-Baqarah 2:155–157", "Al-Anbiya’ 21:35", "Al-‘Ankabut 29:2–3"],
        tr: {
          title: "Kusursuz Bir Adamın Sınavı",
          summary: "Eyüp “kusursuz, doğru bir adamdı. Tanrı’dan korkar, kötülükten kaçınırdı.” Gökteki bir sahnede Şeytan, “Eyüp Tanrı’dan boşuna mı korkuyor?” diye sorar ve Eyüp tek bir günde sürülerini, uşaklarını ve bütün çocuklarını kaybeder. Yere kapanıp tapınır: “RAB verdi, RAB aldı, RAB’bin adına övgüler olsun!” Kur’an Eyyub’u Allah’ın doğru yola erdirdiği peygamberler arasında anar ve her mü’minin “şerler ve hayırlar arasında” imtihan edildiğini söyler; sabırlılar, “Biz Allah’ınız ve zaten O’na dönmekteyiz” derler.",
          bible: ["Eyüp 1:1–5", "Eyüp 1:6–12", "Eyüp 1:13–22"],
          quran: ["Nisâ 4:163", "En’âm 6:84", "Bakara 2:155–157", "Enbiyâ 21:35", "Ankebût 29:2–3"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/job/session1-card.jpg",
        poster: "../assets/job/session1-poster.jpg",
        pdf: "../pdfs/job/Job_Session1_The_Test_of_a_Blameless_Man.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:36", youtube: "OXLFyGXHsTs", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:26", file: "../assets/job/session1-bible.mp3", lengthTr: "3:38", fileTr: "../assets/job/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "2:33", file: "../assets/job/session1-quran.mp3", lengthTr: "3:09", fileTr: "../assets/job/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:38", file: "../assets/job/session1-compare.mp3", lengthTr: "5:01", fileTr: "../assets/job/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "Affliction and Patience",
        summary: "Job is struck with painful sores and sits among the ashes. His wife says, “Curse God and die!” but Job answers, “Shall we accept good from God, and not trouble?” Three friends sit with him seven days in silence, and then Job cries out his pain. The Qur’an keeps his prayer: “Truly, affliction has visited me; and You are the Most Merciful of the merciful,” and “Satan has caused me to be afflicted.” Patience, Muslims say, is to bring one’s pain to God alone; and “surely, with hardship comes ease.”",
        bible: ["Job 2:1–10", "Job 2:11–13", "Job 3:1–3, 11, 20–24"],
        quran: ["Sad 38:41", "Al-Anbiya’ 21:83", "Yusuf 12:86", "Al-Baqarah 2:153, 2:214", "Ash-Sharh 94:5–6"],
        tr: {
          title: "Dert ve Sabır",
          summary: "Eyüp’ün bedeninde kötü çıbanlar çıkar ve kül içinde oturur. Karısı, “Tanrı’ya söv de öl bari!” der; Eyüp ise “Tanrı’dan gelen iyiliği kabul edelim de kötülüğü kabul etmeyelim mi?” diye karşılık verir. Üç dostu yedi gün sessizce yanında oturur, sonra Eyüp acısını haykırır. Kur’an onun duasını saklar: “Rabbim, bu dert bana iyice dokundu. Sen, Merhametlilerin En Merhametlisisin!” ve “şeytan yüzünden … büyük bir ızdıraba düçar oldum.” Müslümanlara göre sabır, derdini yalnız Allah’a açmaktır; “her güçlükle beraber bir kolaylık vardır.”",
          bible: ["Eyüp 2:1–10", "Eyüp 2:11–13", "Eyüp 3:1–3, 11, 20–24"],
          quran: ["Sâd 38:41", "Enbiyâ 21:83", "Yûsuf 12:86", "Bakara 2:153, 2:214", "İnşirâh 94:5–6"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/job/session2-card.jpg",
        poster: "../assets/job/session2-poster.jpg",
        pdf: "../pdfs/job/Job_Session2_Affliction_and_Patience.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:58", youtube: "L41kJF_CUmk", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:02", file: "../assets/job/session2-bible.mp3", lengthTr: "3:09", fileTr: "../assets/job/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:54", file: "../assets/job/session2-quran.mp3", lengthTr: "2:18", fileTr: "../assets/job/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:29", file: "../assets/job/session2-compare.mp3", lengthTr: "5:18", fileTr: "../assets/job/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "The Cry and the Answer",
        summary: "In his darkness Job says, “I know that my Redeemer lives … in my flesh I will see God.” At last “the Lord answered Job out of the storm”: “Where were you when I laid the earth’s foundation?” Job answers, “My ears had heard of you but now my eyes have seen you.” In the Qur’an God answers Job’s prayer, tells him “Strike the ground with your foot: here is cool water to wash with and to drink,” and removes all his afflictions, for “surely I am near: I answer the prayer of the suppliant.”",
        bible: ["Job 19:21, 23–27", "Job 38:1–11", "Job 42:1–6"],
        quran: ["Al-Anbiya’ 21:83–84", "Sad 38:41–42", "An-Naml 27:62", "Al-Baqarah 2:186"],
        tr: {
          title: "Yakarış ve Cevap",
          summary: "Karanlığının içinde Eyüp şöyle der: “Oysa ben kurtarıcımın yaşadığını … biliyorum … Yeni bedenimle Tanrı’yı göreceğim.” Sonunda “RAB kasırganın içinden Eyüp’ü … yanıtladı”: “Ben dünyanın temelini atarken sen neredeydin?” Eyüp cevap verir: “Kulaktan duymaydı bildiklerim senin hakkında, şimdiyse gözlerimle gördüm seni.” Kur’an’da Allah Eyyub’un duasını kabul eder, “Ayağınla yere vur! İşte, yıkanmak ve içmek için soğuk bir su kaynağı!” der ve bütün derdini giderir; çünkü “Ben çok yakınım. … dua edenin duasına cevap veririm.”",
          bible: ["Eyüp 19:21, 23–27", "Eyüp 38:1–11", "Eyüp 42:1–6"],
          quran: ["Enbiyâ 21:83–84", "Sâd 38:41–42", "Neml 27:62", "Bakara 2:186"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/job/session3-card.jpg",
        poster: "../assets/job/session3-poster.jpg",
        pdf: "../pdfs/job/Job_Session3_The_Cry_and_the_Answer.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:43", youtube: "fE8BYcDWqps", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "2:25", file: "../assets/job/session3-bible.mp3", lengthTr: "2:30", fileTr: "../assets/job/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:51", file: "../assets/job/session3-quran.mp3", lengthTr: "2:09", fileTr: "../assets/job/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:16", file: "../assets/job/session3-compare.mp3", lengthTr: "5:01", fileTr: "../assets/job/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "Restoration and the Legacy of Patience",
        summary: "God tells Job’s friends, “you have not spoken of me what is right, as my servant Job has.” Job prays for them, and the Lord gives him twice as much as before, with seven sons and three daughters. The Qur’an says God restored “his household and the like thereof along with them” and praises him: “We found him full of patience and constancy. How excellent a servant!” Ezekiel names Noah, Daniel and Job; James writes, “You have heard of Job’s perseverance”; and the Qur’an calls believers to “encourage each other to patience.”",
        bible: ["Job 42:7–17", "Ezekiel 14:12–14", "James 5:7–11"],
        quran: ["Sad 38:43–44", "Az-Zumar 39:10", "Al ‘Imran 3:200"],
        tr: {
          title: "Yeniden Bolluk ve Sabrın Mirası",
          summary: "Tanrı Eyüp’ün dostlarına, “kulum Eyüp gibi hakkımda doğruyu konuşmadınız” der. Eyüp onlar için dua eder ve RAB ona önceki varlığının iki katını, yedi oğul ve üç kızla birlikte verir. Kur’an, Allah’ın ona “ailesini ve bir o kadarını daha” bağışladığını söyler ve onu över: “Biz O’nu gerçekten sabırlı bulduk. Ne güzel kuldu O!” Hezekiel Nuh, Daniel ve Eyüp’ü anar; Yakup, “Eyüp’ün nasıl dayandığını duydunuz” diye yazar; Kur’an da mü’minleri “birbirinize sabır tavsiyesinde bulunun” diye çağırır.",
          bible: ["Eyüp 42:7–17", "Hezekiel 14:12–14", "Yakup 5:7–11"],
          quran: ["Sâd 38:43–44", "Zümer 39:10", "Âl-i İmrân 3:200"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/job/session4-card.jpg",
        poster: "../assets/job/session4-poster.jpg",
        pdf: "../pdfs/job/Job_Session4_Restoration_and_the_Legacy_of_Patience.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:47", youtube: "JrkXgwBszSk", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "3:05", file: "../assets/job/session4-bible.mp3", lengthTr: "3:26", fileTr: "../assets/job/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:40", file: "../assets/job/session4-quran.mp3", lengthTr: "2:07", fileTr: "../assets/job/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:15", file: "../assets/job/session4-compare.mp3", lengthTr: "4:52", fileTr: "../assets/job/tr/session4-compare.mp3" }
        ]
      }
    ]
  }

  ,{
    id: "elijah-elisha",
    title: "Elijah and Elisha in the Bible and the Qur’an",
    summary: "Elijah, the prophet of Mount Carmel, and Elisha, who received his cloak, honored in both books: the drought and the widow, the fire on Carmel, the gentle whisper and the chariot of fire, and the legacy Elisha carried on, read session by session in the Bible and in the Qur’an.",
    image: "../assets/elijah-elisha/series-v2.jpg",
    sources: "Bible quotations: New International Version (NIV); Turkish: Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
      "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
      "Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    tr: {
      title: "Kitab-ı Mukaddes ve Kur’an’da Hz. İlyas ve Hz. Elyesa",
      summary: "İki kitabın da şerefle andığı, Karmel Dağı’nın peygamberi İlyas ve onun cüppesini alan Elyesa: kuraklık ve dul kadın, Karmel’deki ateş, ince ses ve ateşten araba, Elyesa’nın sürdürdüğü miras, oturum oturum Kitab-ı Mukaddes’te ve Kur’an’da okunuyor.",
      sources: "Kitab-ı Mukaddes: New International Version (NIV); Türkçesi Kutsal Kitap, Yeni Çeviri © The Bible Society in Turkey (Kitab-ı Mukaddes Şirketi) & " +
        "The Translation Trust / Yeni Yaşam Yayınları, 2001, 2008. " +
        "Kur’an: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English; Türkçesi Ali Ünal, Kur’ân-ı Kerîm ve Açıklamalı Meali."
    },
    sessions: [
      {
        number: 1,
        title: "The Drought and the Widow",
        summary: "King Ahab of Israel serves Baal, and Elijah the Tishbite stands before him: “As the Lord, the God of Israel, lives, whom I serve, there will be neither dew nor rain.” Ravens feed the prophet by a brook, and a poor widow of Zarephath shares her last flour and oil, which do not run out; when her son dies, “the Lord heard Elijah’s cry.” The Qur’an says “surely Ilyas (Elijah) was one of the Messengers,” who asked his people, “Will you continue to invoke Ba‘l, and forsake the Creator?”",
        bible: ["1 Kings 16:29–33", "1 Kings 17:1–24"],
        quran: ["As-Saffat 37:123–126", "Al-An‘am 6:85"],
        tr: {
          title: "Kuraklık ve Dul Kadın",
          summary: "İsrail Kralı Ahav Baal’a tapar; Tişbeli İlyas onun karşısına çıkar: “Hizmet ettiğim İsrail’in Tanrısı yaşayan RAB’bin adıyla derim ki, … ne yağmur yağacak, ne de çiy düşecek.” Kargalar peygamberi dere kenarında besler; Sarefatlı yoksul bir dul kadın son ununu ve yağını onunla paylaşır ve bunlar tükenmez; oğlu ölünce “RAB İlyas’ın yalvarışını duydu.” Kur’an, “İlyas da, şüphesiz … gönderilmiş peygamberlerdendi” der; o, halkına “İlâh olarak Ba’l’e yalvaracak ve terk mi edeceksiniz … Yaratan’ı?” diye sormuştu.",
          bible: ["1 Krallar 16:29–33", "1 Krallar 17:1–24"],
          quran: ["Sâffât 37:123–126", "En’âm 6:85"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/elijah-elisha/session1-card.jpg",
        poster: "../assets/elijah-elisha/session1-poster.jpg",
        pdf: "../pdfs/elijah-elisha/ElijahElisha_Session1_The_Drought_and_the_Widow.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:21", youtube: "giJgxR1Y6Ds", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "4:19", file: "../assets/elijah-elisha/session1-bible.mp3", lengthTr: "4:26", fileTr: "../assets/elijah-elisha/tr/session1-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "0:54", file: "../assets/elijah-elisha/session1-quran.mp3", lengthTr: "1:09", fileTr: "../assets/elijah-elisha/tr/session1-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "3:32", file: "../assets/elijah-elisha/session1-compare.mp3", lengthTr: "3:50", fileTr: "../assets/elijah-elisha/tr/session1-compare.mp3" }
        ]
      }
      ,{
        number: 2,
        title: "Fire on Mount Carmel",
        summary: "On Mount Carmel Elijah faces four hundred and fifty prophets of Baal: “How long will you waver between two opinions? If the Lord is God, follow him.” Baal is silent all day; Elijah prays to the “God of Abraham, Isaac and Israel,” the fire of the Lord falls, and then the rain returns. The Qur’an gives Elijah’s call to “God, your Lord and the Lord of your forefathers,” and an everlasting greeting: “Peace be upon Il-Yāsīn.”",
        bible: ["1 Kings 18:16–40", "1 Kings 18:41–46"],
        quran: ["As-Saffat 37:123–132"],
        tr: {
          title: "Karmel Dağı’nda Ateş",
          summary: "Karmel Dağı’nda İlyas Baal’ın dört yüz elli peygamberinin karşısına çıkar: “Daha ne zamana kadar böyle iki taraf arasında dalgalanacaksınız? Eğer RAB Tanrı’ysa, O’nu izleyin.” Baal bütün gün susar; İlyas “İbrahim’in, İshak’ın ve İsrail’in Tanrısı”na dua eder, gökten RAB’bin ateşi düşer, ardından yağmur geri gelir. Kur’an İlyas’ın “Sizin de Rabbiniz, … atalarınızın da Rabbi olan Allah”a çağrısını ve kalıcı bir selâmı verir: “Selâm olsun İlyâsîn’e!”",
          bible: ["1 Krallar 18:16–40", "1 Krallar 18:41–46"],
          quran: ["Sâffât 37:123–132"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/elijah-elisha/session2-card.jpg",
        poster: "../assets/elijah-elisha/session2-poster.jpg",
        pdf: "../pdfs/elijah-elisha/ElijahElisha_Session2_Fire_on_Mount_Carmel.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:58", youtube: "03q9cXtIbGo", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "5:16", file: "../assets/elijah-elisha/session2-bible.mp3", lengthTr: "5:59", fileTr: "../assets/elijah-elisha/tr/session2-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:17", file: "../assets/elijah-elisha/session2-quran.mp3", lengthTr: "1:25", fileTr: "../assets/elijah-elisha/tr/session2-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "5:10", file: "../assets/elijah-elisha/session2-compare.mp3", lengthTr: "5:40", fileTr: "../assets/elijah-elisha/tr/session2-compare.mp3" }
        ]
      }
      ,{
        number: 3,
        title: "The Gentle Whisper and the Chariot of Fire",
        summary: "Tired and afraid, Elijah asks to die under a broom tree; an angel feeds him, and at Horeb God is not in the wind, the earthquake or the fire, but in “a gentle whisper.” Elijah throws his cloak around Elisha, and is later taken up “in a whirlwind” by a chariot of fire: “The spirit of Elijah is resting on Elisha.” The Qur’an names Elijah and Elisha one after the other among the prophets God “chose and guided.”",
        bible: ["1 Kings 19:1–21", "2 Kings 2:1–15"],
        quran: ["As-Saffat 37:129–132", "Al-An‘am 6:84–87"],
        tr: {
          title: "İnce Ses ve Ateşten Araba",
          summary: "Yorgun ve korkmuş İlyas bir retem çalısının altında ölmek ister; bir melek onu besler. Horev’de RAB rüzgârda, depremde ya da ateşte değil, “ince, yumuşak bir ses”tedir. İlyas cüppesini Elişa’nın üzerine atar; sonra ateşten bir araba ile “kasırgayla göklere alınır”: “İlyas’ın ruhu Elişa’nın üzerinde!” Kur’an İlyas ile Elyesa’yı Allah’ın “seçtiği ve doğru yola ilettiği” peygamberler arasında art arda anar.",
          bible: ["1 Krallar 19:1–21", "2 Krallar 2:1–15"],
          quran: ["Sâffât 37:129–132", "En’âm 6:84–87"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/elijah-elisha/session3-card.jpg",
        poster: "../assets/elijah-elisha/session3-poster.jpg",
        pdf: "../pdfs/elijah-elisha/ElijahElisha_Session3_The_Gentle_Whisper_and_the_Chariot_of_Fire.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "3:11", youtube: "vYdWt3W-el4", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "6:43", file: "../assets/elijah-elisha/session3-bible.mp3", lengthTr: "7:10", fileTr: "../assets/elijah-elisha/tr/session3-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:29", file: "../assets/elijah-elisha/session3-quran.mp3", lengthTr: "1:59", fileTr: "../assets/elijah-elisha/tr/session3-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:54", file: "../assets/elijah-elisha/session3-compare.mp3", lengthTr: "5:13", fileTr: "../assets/elijah-elisha/tr/session3-compare.mp3" }
        ]
      }
      ,{
        number: 4,
        title: "Elisha and the Legacy of Elijah",
        summary: "Elisha feeds a hundred men with twenty loaves and heals Naaman, a foreign commander, in the Jordan, but refuses any reward: “I will not accept a thing.” Malachi promises, “I will send you the prophet Elijah,” and Jesus says “Elijah has already come,” speaking of John the Baptist. The Qur’an remembers Elisha (al-Yasa‘) as “of the truly good” and tells the Prophet: “Follow, then, their guidance… I ask of you no wage for it.”",
        bible: ["2 Kings 4:42–44; 5:1–16", "Malachi 4:5–6", "Luke 4:24–27", "Matthew 17:1–3, 10–13"],
        quran: ["Sad 38:45–48", "Al-An‘am 6:88–90"],
        tr: {
          title: "Elyesa ve İlyas’ın Mirası",
          summary: "Elişa yirmi ekmekle yüz kişiyi doyurur ve yabancı bir komutan olan Naaman’ı Şeria Irmağı’nda iyileştirir, ama hiçbir karşılık kabul etmez: “hiçbir şey alamam.” Malaki “size Peygamber İlyas’ı göndereceğim” diye vaat eder; İsa da Vaftizci Yahya’dan söz ederek “İlyas zaten geldi” der. Kur’an Elyesa’yı “en hayırlı zatlar” arasında anar ve Peygamber’e şöyle der: “sen de … aynı doğru yolu takip et … sizden hiçbir karşılık beklemiyorum.”",
          bible: ["2 Krallar 4:42–44; 5:1–16", "Malaki 4:5–6", "Luka 4:24–27", "Matta 17:1–3, 10–13"],
          quran: ["Sâd 38:45–48", "En’âm 6:88–90"],
          pdfNote: "İngilizce ve Türkçe, yan yana"
        },
        image: "../assets/elijah-elisha/session4-card.jpg",
        poster: "../assets/elijah-elisha/session4-poster.jpg",
        pdf: "../pdfs/elijah-elisha/ElijahElisha_Session4_Elisha_and_the_Legacy_of_Elijah.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "2:55", youtube: "BrnWLqO5EME", file: "", tr: { label: "Anlatımlı hikâye (İngilizce, Türkçe altyazılı)" } }
        ],
        audio: [
          { label: "Bible", tr: { label: "Kitab-ı Mukaddes" }, length: "5:16", file: "../assets/elijah-elisha/session4-bible.mp3", lengthTr: "6:04", fileTr: "../assets/elijah-elisha/tr/session4-bible.mp3" },
          { label: "Qur’an", tr: { label: "Kur’an" }, length: "1:41", file: "../assets/elijah-elisha/session4-quran.mp3", lengthTr: "2:28", fileTr: "../assets/elijah-elisha/tr/session4-quran.mp3" },
          { label: "Side by side & questions", tr: { label: "Karşılaştırma ve sorular" }, length: "4:36", file: "../assets/elijah-elisha/session4-compare.mp3", lengthTr: "5:11", fileTr: "../assets/elijah-elisha/tr/session4-compare.mp3" }
        ]
      }
    ]
  }

  /* A new series — remove the comment marks and fill in:
  ,{
    id: "abraham",                     // short name used in the web address
    title: "Abraham in the Bible and the Qur’an",
    summary: "",
    image: "assets/abraham/series.jpg",
    sources: "",
    sessions: []
  }
  */
];

/* Series are listed in historical order (Adam → Solomon). When you add a new series,
   put its id in the right place in this list; ids not listed go to the end. */
(function () {
  var order = ["adam", "noah", "abraham", "jacob", "joseph", "job", "moses", "david", "solomon", "elijah-elisha", "jonah", "zechariah-john", "jesus"];
  function rank(s) { var i = order.indexOf(s.id); return i < 0 ? order.length : i; }
  window.SERIES.sort(function (a, b) { return rank(a) - rank(b); });
})();
