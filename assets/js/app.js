const LOC = [
  ["6922e09d", "history"],
  ["6922dffd", "vision"],
  ["6922dfd2", "functions"],
  ["6922dd6c", "citizen-charter"],
  ["officers", "officers"],
  ["organograms", "organogram"],
  ["laws", "laws"],
  ["annual-reports", "annual-reports"],
  ["tenders", "tenders"],
  ["jobs", "jobs"],
  ["go-ultimates/6ae98b", "notice-passport"],
  ["go-ultimates", "office-orders"],
  ["6b050677", "notice-leave"],
  ["6abf70ae", "notice-hsc"],
  ["695b97ff", "books-2026"],
  ["6922df2c", "books-2025"],
  ["6922de68", "books-2024"],
  ["6922dd35", "books-2023"],
  ["6922dce3", "books-2022"],
  ["6922dbc9", "books-2021"],
  ["69afb72b", "teacher-guide"],
  ["6922dff5", "syllabus"],
  ["69f6fbff", "ebtedayi-assessment"],
  ["6988638a", "primary-assessment"],
  ["6922dd0b", "curriculum-primary"],
  ["6922db5b", "curriculum-secondary"],
  ["6922dbc6", "curriculum-higher"],
  ["6922dba5933eb65569e0b870", "helpdesk"],
  ["internal-eservices", "eservices"],
  ["notices?archived", "notices"],
  ["notices", "notices"],
];
function loc(u) {
  const k = u.split("nctb.gov.bd/pages/")[1];
  const h = k && LOC.find((x) => k.includes(x[0]));
  return h
    ? (location.pathname.includes("/pages/") ? "" : "pages/") + h[1] + ".html"
    : u;
}
const M = {
  "স্বয়ংক্রিয় সহায়ক": "Automated assistant",
  মিনা: "Mina",
  "সব জরুরি নম্বর দেখুন": "See all emergency numbers",
  "জরুরি যোগাযোগ": "Emergency contacts",
  "নম্বরে চাপ দিলে কল করা যাবে।": "Tap a number to call.",
  "অভ্যন্তরীণ ই-সেবাসমূহ": "Internal e-services",
  সকল: "All",
  "সকল ই-সেবা (মূল ওয়েবসাইট)": "All e-services (official site)",
  "সরকারি তথ্য ও সেবা": "Government information and services",
  "জরুরি সেবা": "National emergency service",
  "ফায়ার সার্ভিস হটলাইন": "Fire service",
  "বিআরটিএ সার্ভিস পোর্টাল (বিএসপি)": "BRTA service portal",
  "সুপ্রীম কোর্ট হেল্পলাইন": "Supreme Court helpline",
  "নারী ও শিশু নির্যাতন প্রতিরোধ": "Violence against women and children",
  দুদক: "Anti-Corruption Commission",
  "দুর্যোগের আগাম বার্তা": "Disaster early warning",
  "স্মার্ট ভূমি সেবা": "Smart land service",
  "শিশু সহায়তা লাইন": "Child helpline",
  "বাংলাদেশ কর্মচারী কল্যাণ বোর্ড হটলাইন": "Employees Welfare Board",
  "মাদকদ্রব্য নিয়ন্ত্রণ হটলাইন": "Narcotics control",
  "জরুরী অভ্যন্তরীণ নৌ-পরিবহন হটলাইন": "Inland water transport",
  "পাসপোর্ট বাতায়ন হটলাইন": "Passport hotline",
  "বাংলাদেশ মুক্তিযোদ্ধা কল্যাণ ট্রাস্ট": "Freedom Fighters Welfare Trust",
  "প্রবাসী কল সেন্টার": "Expatriates call centre",
  "ই-জিপি ইমার্জেন্সি হটলাইন": "e-GP emergency",
  "বাংলাদেশ টেলিযোগাযোগ সেবা সংক্রান্ত হটলাইন": "Telecom services",
  "বিদ্যুৎ বিভাগ সেবা সংক্রান্ত হটলাইন": "Power Division services",
  "লিগ্যাল এইড হেল্পলাইন": "Legal aid",
  "শ্রমিক হেল্পলাইন": "Workers' helpline",
  "সর্বজনীন পেনশন স্কিম হটলাইন": "Universal pension scheme",
  "বাংলাদেশ কোস্ট গার্ড হটলাইন": "Coast Guard",
  "কারিগরি সহায়তা": "Technical support",
  "নোটিশ বোর্ড": "Notice board",
  "জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (এনসিটিবি)":
    "National Curriculum and Textbook Board (NCTB)",
  "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার":
    "Government of the People's Republic of Bangladesh",
  "ফন্ট ছোট করুন": "Decrease font size",
  "ফন্ট বড় করুন": "Increase font size",
  "রং বদল": "Theme",
  "জাতীয় শিক্ষাক্রম ও": "National Curriculum and",
  "পাঠ্যপুস্তক বোর্ড": "Textbook Board",
  মেনু: "Menu",
  হোম: "Home",
  পাঠ্যপুস্তক: "Textbooks",
  শিক্ষাক্রম: "Curriculum",
  নোটিশ: "Notices",
  এনসিটিবি: "NCTB",
  যোগাযোগ: "Contact",
  "খুঁজুন ও বাছাই করুন": "Search and filter",
  "নোটিশের শিরোনাম লিখুন": "Type a notice title",
  "নোটিশ খুঁজুন": "Search notices",
  "নোটিশ ও আবেদন": "Notices and applications",
  "জরুরি নম্বর:": "Emergency numbers:",
  "সরকারি তথ্য ৩৩৩": "Government information 333",
  "জরুরি সেবা ৯৯৯": "Emergency service 999",
  "ফায়ার সার্ভিস ১০২": "Fire service 102",
  "ওয়েব মেইল": "Webmail",
  মাইগভ: "MyGov",
  "জাতীয় তথ্য বাতায়ন": "National Web Portal",
  "মিনাকে জিজ্ঞেস করুন": "Ask Mina",
  "মিনা সহায়ক": "Mina assistant",
  "মিনা, আপনার সহায়ক": "Mina, your assistant",
  মুছুন: "Clear",
  বন্ধ: "Close",
  "মিনাকে প্রশ্ন": "Ask Mina",
  "আপনার প্রশ্ন লিখুন": "Type your question",
  পাঠান: "Send",
  "আপনার শ্রেণির বই ও নির্দেশিকা খুঁজুন":
    "Find books and guides for your class",
  "যেমন: বই, সিলেবাস, টেন্ডার": "e.g. books, syllabus, tender",
  "সাইটে খুঁজুন": "Search the site",
  "১৯৭১: মহান মুক্তিযুদ্ধ": "1971: The Great Liberation War",
  "২৬ মার্চ স্বাধীনতার ঘোষণা থেকে ১৬ ডিসেম্বরের বিজয়। লাখো শহিদের আত্মত্যাগে অর্জিত স্বাধীন বাংলাদেশ। আমরা গভীর শ্রদ্ধায় স্মরণ করি।":
    "From the declaration of independence on 26 March to victory on 16 December. Independent Bangladesh was won through the sacrifice of countless martyrs. We remember them with deep respect.",
  "জুলাই ২০২৪: গণহত্যার স্মরণ ও গণঅভ্যুত্থান":
    "July 2024: Remembering the massacre and mass uprising",
  "জাতিসংঘের মানবাধিকার দপ্তরের হিসাবে, ১ জুলাই থেকে ১৫ আগস্ট ২০২৪ সময়ে ১,৪০০ পর্যন্ত মানুষ নিহত হয়ে থাকতে পারেন। শহিদদের প্রতি শ্রদ্ধা।":
    "The UN human rights office estimates that as many as 1,400 people may have been killed between 1 July and 15 August 2024. We pay tribute to the martyrs.",
  "জাতিসংঘের প্রতিবেদন পড়ুন": "Read the UN report",
  "শ্রেণি বেছে নিন": "Choose a class",
  "শ্রেণি বাছাই করুন": "Choose a class",
  "সর্বশেষ নোটিশ": "Latest notices",
  "সব নোটিশ": "All notices",
  "প্রয়োজনীয় সেবা": "Essential services",
  "শিক্ষাক্রম ও মূল্যায়ন": "Curriculum and assessment",
  "স্তর অনুযায়ী শিক্ষাক্রম": "Curriculum by level",
  "প্রাক-প্রাথমিক ও প্রাথমিক": "Pre-primary and primary",
  মাধ্যমিক: "Secondary",
  "উচ্চ মাধ্যমিক": "Higher secondary",
  "সহায়িকা, সিলেবাস ও মূল্যায়ন": "Guides, syllabus and assessment",
  "যোগাযোগ ও সহায়তা": "Contact and help",
  "কার সাথে যোগাযোগ করবেন": "Who to contact",
  "কর্মকর্তাবৃন্দের তালিকা": "List of officers",
  হেল্পডেস্ক: "Helpdesk",
  "সাধারণ প্রশ্ন": "Common questions",
  "বই কোথায় পাব?": "Where do I get books?",
  "পাঠ্যপুস্তক পাতায় শ্রেণি বেছে নিন।":
    "Choose your class on the Textbooks page.",
  "পুরনো নোটিশ কোথায়?": "Where are old notices?",
  "আর্কাইভ নোটিশ দেখুন": "See archived notices",
  "শ্রেণি অনুযায়ী": "By class",
  "আগের বছরের বই": "Books from earlier years",
  "২০২৫ শিক্ষাবর্ষ": "Academic year 2025",
  "২০২৪ শিক্ষাবর্ষ": "Academic year 2024",
  "২০২৩ শিক্ষাবর্ষ": "Academic year 2023",
  "২০২২ শিক্ষাবর্ষ": "Academic year 2022",
  "২০২১ শিক্ষাবর্ষ": "Academic year 2021",
  "এনসিটিবি সম্পর্কে": "About NCTB",
  প্রতিষ্ঠান: "Organisation",
  "লক্ষ্য ও কাঠামো": "Goals and structure",
  "ভিশন ও মিশন": "Vision and mission",
  কার্যাবলী: "Functions",
  অর্গানোগ্রাম: "Organogram",
  "পাঠ্যপুস্তক ও শিক্ষাক্রম": "Textbooks and curriculum",
  "২০২৬ শিক্ষাবর্ষের পাঠ্যপুস্তক": "Textbooks for academic year 2026",
  বই: "Books",
  "২০২৫ শিক্ষাবর্ষের পাঠ্যপুস্তক": "Textbooks for academic year 2025",
  "শিক্ষক সহায়িকা ২০২৬": "Teacher's guides 2026",
  "পুনর্বিন্যাসকৃত পাঠ্যসূচি": "Revised syllabus",
  সিলেবাস: "Syllabus",
  "ইবতেদায়ি মূল্যায়ন নির্দেশিকা ২০২৬": "Ebtedayi assessment guidelines 2026",
  "সকল নোটিশ": "All notices",
  টেন্ডার: "Tenders",
  "চাকুরি বিজ্ঞপ্তি": "Job circulars",
  চাকরি: "Jobs",
  "অফিস আদেশ": "Office orders",
  "পাঠ্যপুস্তকের চাহিদা ও বিতরণ": "Textbook demand and distribution",
  ইতিহাস: "History",
  কর্মকর্তাবৃন্দ: "Officers",
  "সিটিজেন চার্টার": "Citizen's charter",
  "আইন ও বিধি": "Acts and rules",
  "বার্ষিক প্রতিবেদন": "Annual reports",
  প্রাক: "Pre",
  "প্রাথমিক শিক্ষাক্রম": "Primary curriculum",
  "মাধ্যমিক শিক্ষাক্রম": "Secondary curriculum",
  "উচ্চ মাধ্যমিক শিক্ষাক্রম": "Higher secondary curriculum",
  "২০২৬ সালের পাঠ্যপুস্তক": "2026 textbooks",
  "শিক্ষক সহায়িকা": "Teacher's guides",
  "মূল্যায়ন নির্দেশিকা ২০২৬": "Assessment guidelines 2026",
  শ্রেণি: "Class",
  "প্রাক-প্রাথমিক": "Pre-primary",
  সাধারণ: "General",
  "কর্মস্থল ত্যাগের অনুমতি সংক্রান্ত অফিস আদেশ":
    "Office order on permission to leave the duty station",
  "বিভিন্ন আদেশ": "Other orders",
  "জনাব মোহাম্মদ রিপন ভূঞা এর অফিসিয়াল ই-পাসপোর্ট করার অনুমতি":
    "Permission for Mr Mohammad Ripon Bhuiyan to get an official e-passport",
  "২০২৬-২৭ শিক্ষাবর্ষের উচ্চ মাধ্যমিক ও সমমান শ্রেণির পাঠ্যসূচি":
    "Higher secondary syllabus for academic year 2026-27",
  সব: "All",
  "কিছু পাওয়া যায়নি। মিনাকে জিজ্ঞেস করুন।": "Nothing found. Ask Mina.",
  "আসসালামু আলাইকুম! আমি মিনা। বই, সিলেবাস, নোটিশ বা আবেদন খুঁজতে সাহায্য করতে পারি।":
    "Assalamu alaikum! I am Mina. I can help you find books, syllabus, notices or applications.",
  "শ্রেণির জন্য সাধারণ তালিকা থেকে বেছে নিন।":
    ": please choose from the general list for this class.",
  "এগুলো কাজে লাগতে পারে:": "These may help:",
  "দুঃখিত, বুঝতে পারিনি। নিচের একটি বিষয় বেছে নিন।":
    "Sorry, I did not understand. Choose a topic below.",
  "মিনা লিখছে…": "Mina is typing…",
  "অ−": "A−",
  "অ+": "A+",
  "জুলাই ২০২৪": "July 2024",
  "১৯৭১": "1971",
  "সর্বস্বত্ব সংরক্ষিত": "All rights reserved",
  "পরিকল্পনা এবং বাস্তবায়ন": "Planning and implementation",
  "মন্ত্রিপরিষদ বিভাগ, এটুআই ও আইসিটি বিভাগ":
    "Cabinet Division, a2i and ICT Division",
  "দ্রুত লিংক": "Quick links",
  "ওপরে যান": "Back to top",
};

const $ = (s) => document.querySelector(s),
  P = "https://nctb.gov.bd/pages/",
  S = P + "static-pages/";
const books = S + "695b97ffc4774958d7b70329";
const guide =
  S +
  "primary-and-secondary-level-teachers-guide-list-for-the-academic-year-2026-c7wlhh-69afb72b7ce407d4d4fdd16e";
const groups = {
  "পাঠ্যপুস্তক ও শিক্ষাক্রম": [
    ["২০২৬ শিক্ষাবর্ষের পাঠ্যপুস্তক", books, "বই book download ডাউনলোড pdf"],
    [
      "২০২৫ শিক্ষাবর্ষের পাঠ্যপুস্তক",
      S + "6922df2c933eb65569e20586",
      "বই পুরনো",
    ],
    ["শিক্ষক সহায়িকা ২০২৬", guide, "teacher guide গাইড"],
    [
      "পুনর্বিন্যাসকৃত পাঠ্যসূচি",
      S + "6922dff5933eb65569e24d31",
      "সিলেবাস syllabus ssc hsc মান বন্টন",
    ],
    [
      "ইবতেদায়ি মূল্যায়ন নির্দেশিকা ২০২৬",
      S +
        "ebtedayi-level-assessment-guidelines-2026-ezczi2-69f6fbff671bb4a704bb0f16",
      "মাদ্রাসা",
    ],
  ],
  "নোটিশ ও আবেদন": [
    ["সকল নোটিশ", P + "notices", "notice"],
    ["টেন্ডার", P + "tenders", "tender দরপত্র"],
    ["চাকুরি বিজ্ঞপ্তি", P + "jobs", "চাকরি job নিয়োগ"],
    ["অফিস আদেশ", P + "go-ultimates", "noc ছুটি প্রশিক্ষণ"],
    [
      "পাঠ্যপুস্তকের চাহিদা ও বিতরণ",
      "https://nctb.ihealthscreen.org/",
      "চাহিদা বিতরণ",
    ],
  ],
  "এনসিটিবি সম্পর্কে": [
    ["ইতিহাস", S + "6922e09d933eb65569e27d8c", "about"],
    ["কর্মকর্তাবৃন্দ", P + "officers", "officer যোগাযোগ চেয়ারম্যান"],
    ["সিটিজেন চার্টার", S + "6922dd6c933eb65569e14fcc", "citizen সেবা"],
    ["আইন ও বিধি", P + "laws", "law নীতিমালা"],
    ["বার্ষিক প্রতিবেদন", P + "annual-reports", "report বাজেট"],
  ],
};
const all = Object.values(groups).flat();
const a = ([t, u], c = "link") => `<a class="${c}" href="${loc(u)}">${t}</a>`;
const find = (v) => {
  const w = v
    .toLowerCase()
    .split(/\s+/)
    .filter((x) => x.length > 1);
  return w.length
    ? all
        .filter(([t, , k]) =>
          w.some((x) => (t + " " + k).toLowerCase().includes(x)),
        )
        .slice(0, 5)
    : [];
};

const names = [
  "প্রাক",
  "১",
  "২",
  "৩",
  "৪",
  "৫",
  "৬",
  "৭",
  "৮",
  "৯",
  "১০",
  "১১",
  "১২",
];
const colors = [
  "#8a3f78",
  "#b92b37",
  "#b0561b",
  "#86660a",
  "#4a7023",
  "#0a6b4c",
  "#086a73",
  "#1c5f99",
  "#3d4f9e",
  "#614397",
  "#8c3360",
  "#7a4a32",
  "#3f5963",
];
if ($("#shelf")) {
  $("#shelf").innerHTML = names
    .map(
      (n, i) =>
        `<button class="book" style="--c:${colors[i]};--h:${110 + (i % 3) * 14}px" aria-pressed="false" data-i="${i}">${n}</button>`,
    )
    .join("");
  function pick(i) {
    document
      .querySelectorAll(".book")
      .forEach((b, j) => b.setAttribute("aria-pressed", i == j));
    const level =
      i < 6
        ? ["প্রাথমিক শিক্ষাক্রম", S + "6922dd0b933eb65569e13492"]
        : i < 11
          ? ["মাধ্যমিক শিক্ষাক্রম", P + "files/6922db5b933eb65569e09a2c"]
          : ["উচ্চ মাধ্যমিক শিক্ষাক্রম", P + "files/6922dbc6933eb65569e0c702"];
    const l = [["২০২৬ সালের পাঠ্যপুস্তক", books], level];
    if (i < 11) l.push(["শিক্ষক সহায়িকা", guide]);
    if (i > 0 && i < 6)
      l.push(["মূল্যায়ন নির্দেশিকা ২০২৬", S + "6988638a3121d2f262f0eab3"]);
    if (i > 8)
      l.push(["পুনর্বিন্যাসকৃত পাঠ্যসূচি", S + "6922dff5933eb65569e24d31"]);
    $("#panel").innerHTML =
      `<h2>${i ? names[i] + " শ্রেণি" : "প্রাক-প্রাথমিক"}</h2><div class="grid">${l.map((x) => a(x)).join("")}</div>`;
  }
  $("#shelf").onclick = (e) => {
    if (e.target.dataset.i) pick(+e.target.dataset.i);
  };
  pick(1);
}

const notices = [
  [
    "২২-১১-২০২৬",
    "সাধারণ",
    "কর্মস্থল ত্যাগের অনুমতি সংক্রান্ত অফিস আদেশ",
    P +
      "notices/কর্মস্থল-ত্যাগের-অনুমতি-সংক্রান্ত-অফিস-আদেশ-স্মারক-নং-৪১৬০-y3t62v-6b0506778fe07d539bf6a80d",
  ],
  [
    "০৩-১১-২০২৬",
    "বিভিন্ন আদেশ",
    "জনাব মোহাম্মদ রিপন ভূঞা এর অফিসিয়াল ই-পাসপোর্ট করার অনুমতি",
    P + "go-ultimates/6ae98b658cb45cdad569c52e",
  ],
  [
    "০১-১০-২০২৬",
    "সাধারণ",
    "২০২৬-২৭ শিক্ষাবর্ষের উচ্চ মাধ্যমিক ও সমমান শ্রেণির পাঠ্যসূচি",
    P +
      "notices/২০২৬-সালের-শিক্ষাবর্ষের-উচ্চ-মাধ্যমিক-ও-সমমান-শ্রেণীর-জন্য-নির্ধারিত-পাঠ্যসূচি-2yvrhr-6abf70ae2e520f8fc8858d74",
  ],
];
function show(t) {
  if ($("#tabs"))
    $("#tabs").innerHTML = ["সব", "সাধারণ", "বিভিন্ন আদেশ"]
      .map(
        (x) => `<button data-t="${x}" aria-pressed="${x == t}">${x}</button>`,
      )
      .join("");
  $("#list").innerHTML = notices
    .filter(
      (n) =>
        (t == "সব" || n[1] == t) &&
        (n[2] + " " + (M[n[2]] || ""))
          .toLowerCase()
          .includes($("#nq") ? $("#nq").value.trim().toLowerCase() : ""),
    )
    .slice(0, $("#nq") ? 99 : 2)
    .map(
      ([d, , h, u]) =>
        `<a class="notice" href="${loc(u)}"><time>${d}</time><span>${h}</span></a>`,
    )
    .join("");
}
if ($("#tabs")) {
  $("#tabs").onclick = (e) => {
    if (e.target.tagName == "BUTTON") show(e.target.dataset.t);
  };
  let cur = "সব";
  $("#tabs").addEventListener("click", (e) => {
    if (e.target.tagName == "BUTTON") cur = e.target.dataset.t;
  });
  if ($("#nq")) $("#nq").oninput = () => show(cur);
  show(cur);
}

if ($("#quick"))
  $("#quick").innerHTML = [all[0], all[2], all[3], all[9], all[6], all[7]]
    .map((x) => a(x))
    .join("");
document.querySelectorAll("[data-group]").forEach(
  (e) =>
    (e.innerHTML = Object.values(groups)
      [e.dataset.group].map((x) => a(x))
      .join("")),
);
if ($("#q"))
  $("#q").oninput = (e) => {
    const v = e.target.value.trim(),
      r = find(v);
    $("#results").innerHTML = r.length
      ? r.map((x) => a(x, "")).join("")
      : v.length > 1
        ? "<p>কিছু পাওয়া যায়নি। মিনাকে জিজ্ঞেস করুন।</p>"
        : "";
  };
const get = (s, k) => {
    try {
      return s.getItem(k);
    } catch (e) {
      return null;
    }
  },
  set = (s, k, v) => {
    try {
      s.setItem(k, v);
    } catch (e) {}
  };
let size = +get(localStorage, "size") || 100;
const zoom = () => (document.querySelector("main").style.zoom = size + "%");
zoom();
document.querySelectorAll("[data-size]").forEach(
  (b) =>
    (b.onclick = () => {
      size = Math.min(130, Math.max(90, size + 10 * b.dataset.size));
      set(localStorage, "size", size);
      zoom();
    }),
);
if (get(localStorage, "dark") == "1")
  document.documentElement.classList.add("dark");
$("#theme").onclick = () =>
  set(
    localStorage,
    "dark",
    document.documentElement.classList.toggle("dark") ? "1" : "0",
  );
$("#menu").onclick = () =>
  $("#menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));

// মিনা: নিয়মভিত্তিক সহায়ক
const hello =
  "আসসালামু আলাইকুম! আমি মিনা। বই, সিলেবাস, নোটিশ বা আবেদন খুঁজতে সাহায্য করতে পারি।";
let chat = [];
try {
  chat = JSON.parse(get(sessionStorage, "mina")) || [];
} catch (e) {}
function bubble(who, text, links = []) {
  const d = document.createElement("div");
  d.className = who;
  d.textContent = text;
  d.insertAdjacentHTML("beforeend", links.map((i) => a(all[i], "")).join(""));
  $("#log").append(d);
  $("#log").scrollTop = 1e6;
}
const add = (m) => {
  chat.push(m);
  set(sessionStorage, "mina", JSON.stringify(chat.slice(-30)));
  bubble(...m);
};
const draw = () => {
  $("#log").innerHTML = "";
  bubble("", hello);
  chat.forEach((m) => bubble(...m));
};
draw();
const rules = [
  [
    /হ্যালো|সালাম|hello|^hi\b/i,
    "ওয়ালাইকুম আসসালাম! কোন বিষয়ে সাহায্য লাগবে?",
    [],
  ],
  [/ধন্যবাদ|thank/i, "আপনাকে স্বাগতম!", []],
  [/বই|book|boi/i, "পাঠ্যপুস্তকের তালিকা এখানে:", [0, 1]],
  [/সিলেবাস|syllabus|পাঠ্যসূচি/i, "পাঠ্যসূচি এখানে দেখুন:", [3]],
  [/সহায়িকা|guide|শিক্ষক/i, "শিক্ষকদের জন্য:", [2]],
  [/নোটিশ|notice/i, "সর্বশেষ নোটিশ:", [5]],
  [/চাকরি|চাকুরি|job|chakri/i, "চাকুরি বিজ্ঞপ্তি:", [7]],
  [/টেন্ডার|tender|দরপত্র/i, "টেন্ডারের পাতা:", [6]],
];
function reply(v) {
  const c = v.match(
    /(?:class|শ্রেণি)\s*([0-9০-৯]+)|([0-9০-৯]+)\s*(?:class|শ্রেণি)/i,
  );
  const r = rules.find((x) => x[0].test(v));
  if (r)
    return [
      "",
      (c
        ? (c[1] || c[2]) + " শ্রেণির জন্য সাধারণ তালিকা থেকে বেছে নিন। "
        : "") + r[1],
      r[2],
    ];
  const f = find(v).map((x) => all.indexOf(x));
  return f.length
    ? ["", "এগুলো কাজে লাগতে পারে:", f]
    : ["", "দুঃখিত, বুঝতে পারিনি। নিচের একটি বিষয় বেছে নিন।", []];
}
function send(v) {
  add(["me", v]);
  const t = document.createElement("div");
  t.textContent = "মিনা লিখছে…";
  $("#log").append(t);
  $("#log").scrollTop = 1e6;
  setTimeout(() => {
    t.remove();
    add(reply(v));
  }, 450);
}
$("#chips").innerHTML = ["বই", "সিলেবাস", "নোটিশ", "চাকরি", "টেন্ডার"]
  .map((x) => `<button type="button">${x}</button>`)
  .join("");
$("#chips").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) send(b.textContent.trim());
};
$("#ask").onsubmit = (e) => {
  e.preventDefault();
  const v = $("#msg").value.trim();
  if (v) send(v);
  $("#msg").value = "";
};
const toggle = (o) => {
  $("#chat").hidden = !o;
  $("#fab").setAttribute("aria-expanded", o);
  if (o) $("#msg").focus();
};
$("#fab").onclick = () => toggle($("#chat").hidden);
$("#close").onclick = () => toggle(false);
$("#clear").onclick = () => {
  chat = [];
  set(sessionStorage, "mina", "[]");
  draw();
};
document.addEventListener("keydown", (e) => {
  if (e.key == "Escape") toggle(false);
});

// আইকন
const iconFor = (t) =>
  /নোটিশ/.test(t)
    ? "bell"
    : /টেন্ডার/.test(t)
      ? "gavel"
      : /চাকুরি/.test(t)
        ? "briefcase"
        : /মেইল/.test(t)
          ? "mail"
          : /কর্মকর্তা/.test(t)
            ? "users"
            : /আইন/.test(t)
              ? "scale"
              : /সহায়িকা/.test(t)
                ? "presentation"
                : /পাঠ্যসূচি|মূল্যায়ন|শিক্ষাক্রম/.test(t)
                  ? "clipboard-list"
                  : /পুস্তক|শিক্ষাবর্ষ/.test(t)
                    ? "book-open"
                    : "file-text";
function icons() {
  if (!window.lucide) return;
  document.querySelectorAll("a.link").forEach((e) => {
    if (!e.querySelector("svg,[data-lucide]"))
      e.insertAdjacentHTML(
        "afterbegin",
        `<i data-lucide="${iconFor(e.textContent)}"></i>`,
      );
  });
  lucide.createIcons();
}
icons();
if ($("#panel"))
  new MutationObserver(icons).observe($("#panel"), { childList: true });

// ভাষা পরিবর্তন
const keys = Object.keys(M).sort((x, y) => y.length - x.length),
  orig = new WeakMap();
let lang = get(localStorage, "lang") || "bn";
const toEn = (s) => {
  const t = s.trim();
  if (M[t]) return s.replace(t, M[t]);
  keys.forEach((x) => {
    if (x.length > 2) s = s.split(x).join(M[x]);
  });
  return s.replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d));
};
function swap(o, prop) {
  let v = orig.get(o) || {};
  const now = o[prop];
  if (!v[prop] || (now !== v[prop].bn && now !== v[prop].en))
    v[prop] = { bn: now, en: toEn(now) };
  orig.set(o, v);
  if (now !== v[prop][lang]) o[prop] = v[prop][lang];
}
const watch = new MutationObserver(() => translate());
function translate() {
  watch.disconnect();
  const title = document.querySelector("title");
  if (title) {
    const bangla =
      title.dataset.bn || title.textContent.replace(/\s+/g, " ").trim();
    title.dataset.bn = bangla;
    title.textContent = lang == "en" ? toEn(bangla) : bangla;
  }
  const w = document.createTreeWalker(document.body, 4);
  let n;
  while ((n = w.nextNode()))
    if (!n.parentElement.closest("script,.me,#lang")) swap(n, "nodeValue");
  document.querySelectorAll("input,[aria-label]").forEach((e) =>
    ["placeholder", "ariaLabel"].forEach((x) => {
      if (e[x]) swap(e, x);
    }),
  );
  document.documentElement.lang = lang;
  $("#lang").textContent = lang == "bn" ? "English" : "বাংলা";
  watch.observe(document.body, { childList: true, subtree: true });
}
$("#lang").onclick = () => {
  lang = lang == "bn" ? "en" : "bn";
  set(localStorage, "lang", lang);
  translate();
};
translate();

// মিনার আইকন
const chipIcons = ["book-open", "clipboard-list", "bell", "briefcase", "gavel"];
document
  .querySelectorAll("#chips button")
  .forEach((b, i) =>
    b.insertAdjacentHTML("afterbegin", `<i data-lucide="${chipIcons[i]}"></i>`),
  );
const chatIcons = () => {
  if (!window.lucide) return;
  document.querySelectorAll("#log a").forEach((e) => {
    if (!e.querySelector("svg,[data-lucide]"))
      e.insertAdjacentHTML(
        "afterbegin",
        '<i data-lucide="arrow-up-right"></i>',
      );
  });
  lucide.createIcons();
};
new MutationObserver(chatIcons).observe($("#log"), { childList: true });
chatIcons();

// স্লাইডার
const sl = $(".slider");
if (sl) {
  const tr = sl.querySelector(".track"),
    sb = sl.querySelector(".pause");
  let i = 0,
    stop = matchMedia("(prefers-reduced-motion:reduce)").matches,
    hold = false;
  const go = (n) => {
    i = (n + 2) % 2;
    tr.style.transform = `translateX(-${i * 100}%)`;
    [...tr.children].forEach((s, k) => (s.tabIndex = k == i ? 0 : -1));
  };
  sl.querySelector(".prev").onclick = () => go(i - 1);
  sl.querySelector(".next").onclick = () => go(i + 1);
  sb.textContent = stop ? "▶" : "❚❚";
  sb.onclick = () => {
    stop = !stop;
    sb.textContent = stop ? "▶" : "❚❚";
  };
  sl.onmouseenter = sl.onfocusin = () => (hold = true);
  sl.onmouseleave = sl.onfocusout = () => (hold = false);
  setInterval(() => {
    if (!stop && !hold) go(i + 1);
  }, 5000);
  go(0);
}
document
  .querySelectorAll(".ask-mina")
  .forEach((b) => (b.onclick = () => toggle(true)));

// অভিযোগ/পরামর্শ ফরম
if (document.getElementById("fb"))
  (() => {
    // সার্ভার প্রস্তুত হলে এখানে তার ঠিকানা দিন, যেমন "/api/feedback"
    const ENDPOINT = "";
    const f = document.getElementById("fb"),
      d = document.getElementById("done"),
      n = f.elements,
      c = document.getElementById("count");
    const show = (t, m) => {
      d.querySelector("#dt").textContent = t;
      d.querySelector("#dm").textContent = m;
      d.querySelector(".tick").hidden = t.startsWith("জমা হয়নি");
      d.showModal();
    };
    n.details.oninput = () =>
      (c.textContent = n.details.value.length + " / 1500");
    n.file.onchange = () =>
      n.file.setCustomValidity(
        n.file.files[0]?.size > 2 * 1048576 ? "ফাইলটি ২ MB-এর বেশি।" : "",
      );
    f.onreset = () => {
      n.file.setCustomValidity("");
      c.textContent = "0 / 1500";
    };
    d.querySelector("button").onclick = () => d.close();
    f.onsubmit = async (e) => {
      e.preventDefault();
      const b = f.querySelector(".ask-send"),
        type = n.type.value,
        name = n.name.value.trim();
      if (!ENDPOINT) {
        show(
          "ফরম যাচাই সম্পন্ন",
          `ধন্যবাদ, ${name}। আপনার ${type} সঠিকভাবে পূরণ হয়েছে। এটি প্রদর্শনী সংস্করণ, তাই বার্তাটি এখনো কোনো দপ্তরে পাঠানো হয়নি।`,
        );
        return;
      }
      b.disabled = true;
      try {
        const r = await fetch(ENDPOINT, {
          method: "POST",
          body: new FormData(f),
        });
        if (!r.ok) throw 0;
        f.reset();
        show(
          "সফলভাবে জমা হয়েছে",
          `ধন্যবাদ, ${name}। আপনার ${type} আমরা গ্রহণ করেছি। প্রয়োজনে আপনার সাথে যোগাযোগ করা হবে।`,
        );
      } catch (x) {
        show(
          "জমা হয়নি",
          "সংযোগে সমস্যা হয়েছে। আপনার লেখা ফরমে রয়েছে, কিছুক্ষণ পরে আবার চেষ্টা করুন।",
        );
      }
      b.disabled = false;
    };
  })();
