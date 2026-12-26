/* ==========================================================
   QUWA'A — SITE CONFIG  (edit everything here)
   ========================================================== */
const CONFIG = {
  // 1. YOUR PHOTO — put your image in the /assets folder and set the path here.
  //    Portrait, roughly 3:4 works best. If the file is missing, a neutral placeholder shows.
  photo: "assets/profile.jpg",
  photoAlt: "Portrait of the founder of QUWA'A",

  // 2. PAYHIP PRODUCT LINKS — replace each placeholder with your real product URL.
  links: {
    three: "https://payhip.com/b/FZ6QK", // 3-day product link
    four:  "https://payhip.com/b/JFtXH", // 4-day product link
    five:  "https://payhip.com/b/nxC63", // 5-day product link
    store: "https://payhip.com/QUWAAOFFICIAL"
  },

  // 3. PRICES
  prices: { original: "$29.99", current: "$14.99" },

  // 4. THEME COLOURS ("dark" or "cream" opens first for new visitors)
  defaultTheme: "dark",
  themes: {
    dark:  { bg: "#101010", text: "#FFFFFF", muted: "#A0A0A0", line: "#2B2B2B", surface: "#161616", btnBg: "#FFFFFF", btnText: "#101010" },
    cream: { bg: "#F2EBDD", text: "#29231E", muted: "#70655A", line: "#D8CCB6", surface: "#EDE4D2", btnBg: "#29231E", btnText: "#F2EBDD" }
  },

  // 5. HEADINGS & DESCRIPTIONS
  copy: {
    hero: {
      h: ["DON'T KNOW HOW", "FITNESS", "ACTUALLY", "WORKS?"],
      p: "Building muscle isn't about spending every single day in the gym. It's about understanding how your body grows, training with purpose, and staying consistent.",
      caption: "90 days progression using tracker",
      scroll: "SCROLL TO UNDERSTAND"
    },
    grow: {
      h: "YOUR BODY DOESN'T CHANGE OVERNIGHT.",
      p: "Muscle growth is a process. Your training creates the stimulus, nutrition provides the resources, and recovery allows your body to adapt.",
      items: [
        { t: "TRAINING",  d: "Resistance training challenges your muscles and gives your body a reason to adapt and grow." },
        { t: "NUTRITION", d: "Your body needs sufficient calories, protein and nutrients to support muscle development." },
        { t: "RECOVERY",  d: "Muscles adapt between workouts. Sleep and rest are just as important as training." }
      ]
    },
    consistency: {
      h: "THE SECRET ISN'T TRAINING MORE. IT'S SHOWING UP CONSISTENTLY.",
      p: [
        "You don't need to spend six days a week in the gym to build a strong physique.",
        "You need a routine that fits your lifestyle, allows your body to recover, and gives you enough structure to keep progressing.",
        "Three days. Four days. Five days.",
        "The best routine is the one you can realistically follow week after week."
      ]
    },
    routines: {
      h: "HOW MANY DAYS CAN YOU COMMIT?",
      p: "Choose a routine that fits your lifestyle. Each training frequency offers a different approach to building muscle.",
      items: [
        { days: "3 DAYS / WEEK", name: "FULL BODY SPLIT",
          desc: "Train your entire body across three weekly sessions, allowing recovery days between workouts.",
          bullets: ["Three training sessions per week.", "Each session targets the major muscle groups.", "Recovery days between training sessions.", "Suitable for people with limited availability."],
          sched: [["MONDAY", "FULL BODY A"], ["WEDNESDAY", "FULL BODY B"], ["FRIDAY", "FULL BODY C"]] },
        { days: "4 DAYS / WEEK", name: "UPPER / LOWER SPLIT",
          desc: "Divide your training into upper-body and lower-body sessions, giving you a balanced training structure.",
          bullets: ["Four training sessions per week.", "Two upper-body sessions.", "Two lower-body sessions.", "Dedicated recovery days."],
          sched: [["MONDAY", "UPPER"], ["TUESDAY", "LOWER"], ["THURSDAY", "UPPER"], ["FRIDAY", "LOWER"]] },
        { days: "5 DAYS / WEEK", name: "PUSH / PULL / LEGS + UPPER / LOWER",
          desc: "Train across five sessions with a dedicated structure for pushing, pulling, legs and additional upper/lower body work.",
          bullets: ["Five training sessions per week.", "Dedicated push, pull and leg sessions.", "Additional upper and lower body sessions.", "Requires more time and sufficient recovery."],
          sched: [["MONDAY", "PUSH"], ["TUESDAY", "PULL"], ["WEDNESDAY", "LEGS"], ["THURSDAY", "REST"], ["FRIDAY", "UPPER"], ["SATURDAY", "LOWER"], ["SUNDAY", "REST"]] }
      ]
    },
    guides: {
      h: "CHOOSE YOUR PLAN. COMMIT TO YOUR PROGRESS.",
      p: "Choose the training structure that fits your lifestyle and get the guidance you need to stay consistent.",
      offer: "LIMITED-TIME OFFER",
      tracker: "Includes a FREE 90-Day Consistency Tracker.",
      items: [
        { key: "three", title: "3-DAY FULL BODY GUIDE",             desc: "Your complete three-day training structure.", btn: "GET THE 3-DAY GUIDE" },
        { key: "four",  title: "4-DAY UPPER / LOWER GUIDE",         desc: "Your complete four-day training structure.",  btn: "GET THE 4-DAY GUIDE" },
        { key: "five",  title: "5-DAY PPL + UPPER / LOWER GUIDE",   desc: "Your complete five-day training structure.",  btn: "GET THE 5-DAY GUIDE" }
      ]
    },
    store: {
      tag: "OFFICIAL STORE",
      h: "VISIT OUR DIGITAL STORE.",
      p: "All QUWA'A guides in one place. Browse the store and pick what fits your training.",
      btn: "VISIT THE STORE",
      label: "Digital Store"
    },
    final: { h: "STOP STARTING OVER.", p: "Choose your routine. Stay consistent. Give yourself the time to grow.", btn: "FREE PERSONAL FITNESS CONSULTATION", link: "https://forms.gle/JZU55PAZgDScgqfY7" },
    footer: { tagline: "STRENGTH. DISCIPLINE. GROWTH.", instagram: "https://www.instagram.com/quwaa1/", instagramLabel: "@quwaa1", email: "quwaa.official@gmail.com" }
  }
};

/* ---- applies themes before first paint (no need to edit) ---- */
(() => {
  const v = o => `--bg:${o.bg};--text:${o.text};--muted:${o.muted};--line:${o.line};--surface:${o.surface};--btnBg:${o.btnBg};--btnText:${o.btnText}`;
  const s = document.createElement("style");
  s.textContent = `[data-theme=dark]{${v(CONFIG.themes.dark)}}[data-theme=cream]{${v(CONFIG.themes.cream)}}`;
  document.head.appendChild(s);
  let t = CONFIG.defaultTheme;
  try { t = localStorage.getItem("quwaa-theme") || t; } catch (e) {}
  document.documentElement.dataset.theme = t;
  document.documentElement.classList.add("js");
})();
