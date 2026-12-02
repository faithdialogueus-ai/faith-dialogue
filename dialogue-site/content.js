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
*/
window.SITE = {
  name: "Dialogue",
  tagline: "Christians and Muslims reading the Bible and the Qur’an side by side. Each session has a video and a PDF of the readings."
};

window.SERIES = [
  {
    id: "moses",
    title: "Moses in the Bible and the Qur’an",
    summary: "The life of Moses, read session by session in Exodus and in the Qur’an.",
    image: "assets/moses/series.jpg",
    sources: "Bible quotations: New International Version (NIV). Qur’an quotations: Ali Ünal, The Qur’an with Annotated Interpretation in Modern English.",
    sessions: [
      {
        number: 1,
        title: "Birth and Upbringing",
        summary:
          "Pharaoh oppresses Israel and orders the Hebrew boys killed. The midwives refuse, the mother hides her son in a basket on the Nile, " +
          "and Pharaoh's daughter draws him out of the water. The Qur'an tells how God inspired the mother and returned the child to her.",
        bible: ["Exodus 1:1 – 2:10"],
        quran: ["Al-Qasas 28:3–13", "Ta-Ha 20:37–40"],
        image: "../assets/moses/session1-card.jpg",
        poster: "../assets/moses/session1-poster.jpg",
        pdf: "../pdfs/moses/Moses_Session1_Birth_and_Upbringing.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "7:27", youtube: "ova378OBr-A", file: "" }
        ],
        audio: [
          { label: "Bible", length: "4:14", file: "../assets/moses/session1-bible.mp3" },
          { label: "Qur’an", length: "4:37", file: "../assets/moses/session1-quran.mp3" },
          { label: "Side by side & questions", length: "2:14", file: "../assets/moses/session1-compare.mp3" }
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
        image: "../assets/moses/session2-card.jpg",
        poster: "../assets/moses/session2-poster.jpg",
        pdf: "../pdfs/moses/Moses_Session2_Flight_to_Midian.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "7:54", youtube: "PnkeDSW6vjg", file: "" }
        ],
        audio: [
          { label: "Bible", length: "3:04", file: "../assets/moses/session2-bible.mp3" },
          { label: "Qur’an", length: "5:33", file: "../assets/moses/session2-quran.mp3" },
          { label: "Side by side & questions", length: "3:01", file: "../assets/moses/session2-compare.mp3" }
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
        image: "../assets/moses/session3-card.jpg",
        poster: "../assets/moses/session3-poster.jpg",
        pdf: "../pdfs/moses/Moses_Session3_Burning_Bush.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "10:27", youtube: "8uPDARHZUw4", file: "" }
        ],
        audio: [
          { label: "Bible", length: "8:46", file: "../assets/moses/session3-bible.mp3" },
          { label: "Qur’an", length: "9:00", file: "../assets/moses/session3-quran.mp3" },
          { label: "Side by side & questions", length: "2:07", file: "../assets/moses/session3-compare.mp3" }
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
        image: "assets/moses/session4-card.jpg",
        poster: "assets/moses/session4-poster.jpg",
        pdf: "pdfs/moses/Moses_Session4_Pharaoh_and_the_Signs.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "13:13", youtube: "GrHtM6oQraE", file: "" }
        ],
        audio: [
          { label: "Bible", length: "35:17", file: "../assets/moses/session4-bible.mp3" },
          { label: "Qur’an", length: "15:19", file: "../assets/moses/session4-quran.mp3" },
          { label: "Side by side & questions", length: "2:42", file: "../assets/moses/session4-compare.mp3" }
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
        image: "../assets/moses/session5-card.jpg",
        poster: "../assets/moses/session5-poster.jpg",
        pdf: "../assets/moses/Moses_Session5_Crossing_the_Sea.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [
          { label: "Narrated story", length: "10:36", youtube: "x503ZP5SmtA", file: "" }
        ],
        audio: [
          { label: "Bible", length: "11:37", file: "../assets/moses/session5-bible.mp3" },
          { label: "Qur’an", length: "7:56", file: "../assets/moses/session5-quran.mp3" },
          { label: "Side by side & questions", length: "3:00", file: "../assets/moses/session5-compare.mp3" }
        ]
      }
      /* Next session — remove the comment marks and fill in:
      ,{
        number: 6,
        title: "",
        summary: "",
        bible: [""],
        quran: [""],
        image: "assets/moses/session6-card.jpg",
        poster: "assets/moses/session6-poster.jpg",
        pdf: "pdfs/moses/Moses_Session6.pdf",
        pdfNote: "English and Turkish, side by side",
        videos: [ { label: "Narrated story", length: "", youtube: "", file: "" } ]
      }
      */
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
