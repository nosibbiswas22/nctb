export const linkGroups = [
 {
  "title": "পাঠ্যপুস্তক ও শিক্ষাক্রম",
  "links": [
   {
    "title": "২০২৬ শিক্ষাবর্ষের পাঠ্যপুস্তক",
    "url": "/books",
    "keywords": "বই book download ডাউনলোড pdf"
   },
   {
    "title": "২০২৫ শিক্ষাবর্ষের পাঠ্যপুস্তক",
    "url": "/books-2025",
    "keywords": "বই পুরনো"
   },
   {
    "title": "শিক্ষক সহায়িকা ২০২৬",
    "url": "/teacher-guide",
    "keywords": "teacher guide গাইড"
   },
   {
    "title": "পুনর্বিন্যাসকৃত পাঠ্যসূচি",
    "url": "/syllabus",
    "keywords": "সিলেবাস syllabus ssc hsc মান বন্টন"
   },
   {
    "title": "ইবতেদায়ি মূল্যায়ন নির্দেশিকা ২০২৬",
    "url": "/ebtedayi-assessment",
    "keywords": "মাদ্রাসা"
   }
  ]
 },
 {
  "title": "নোটিশ ও আবেদন",
  "links": [
   {
    "title": "সকল নোটিশ",
    "url": "/notices",
    "keywords": "notice"
   },
   {
    "title": "টেন্ডার",
    "url": "/tenders",
    "keywords": "tender দরপত্র"
   },
   {
    "title": "চাকুরি বিজ্ঞপ্তি",
    "url": "/jobs",
    "keywords": "চাকরি job নিয়োগ"
   },
   {
    "title": "অফিস আদেশ",
    "url": "/office-orders",
    "keywords": "noc ছুটি প্রশিক্ষণ"
   },
   {
    "title": "পাঠ্যপুস্তকের চাহিদা ও বিতরণ",
    "url": "https://nctb.ihealthscreen.org/",
    "keywords": "চাহিদা বিতরণ"
   }
  ]
 },
 {
  "title": "এনসিটিবি সম্পর্কে",
  "links": [
   {
    "title": "ইতিহাস",
    "url": "/history",
    "keywords": "about"
   },
   {
    "title": "কর্মকর্তাবৃন্দ",
    "url": "/officers",
    "keywords": "officer যোগাযোগ চেয়ারম্যান"
   },
   {
    "title": "সিটিজেন চার্টার",
    "url": "/citizen-charter",
    "keywords": "citizen সেবা"
   },
   {
    "title": "আইন ও বিধি",
    "url": "/laws",
    "keywords": "law নীতিমালা"
   },
   {
    "title": "বার্ষিক প্রতিবেদন",
    "url": "/annual-reports",
    "keywords": "report বাজেট"
   }
  ]
 }
];
export const classes = [
 {
  "label": "প্রাক",
  "color": "#8a3f78"
 },
 {
  "label": "১",
  "color": "#b92b37"
 },
 {
  "label": "২",
  "color": "#b0561b"
 },
 {
  "label": "৩",
  "color": "#86660a"
 },
 {
  "label": "৪",
  "color": "#4a7023"
 },
 {
  "label": "৫",
  "color": "#0a6b4c"
 },
 {
  "label": "৬",
  "color": "#086a73"
 },
 {
  "label": "৭",
  "color": "#1c5f99"
 },
 {
  "label": "৮",
  "color": "#3d4f9e"
 },
 {
  "label": "৯",
  "color": "#614397"
 },
 {
  "label": "১০",
  "color": "#8c3360"
 },
 {
  "label": "১১",
  "color": "#7a4a32"
 },
 {
  "label": "১২",
  "color": "#3f5963"
 }
];
export const classUrls = {
 "guide": "/teacher-guide",
 "primary": "/curriculum-primary",
 "secondary": "/curriculum-secondary",
 "higher": "/curriculum-higher",
 "assessment": "/primary-assessment",
 "syllabus": "/syllabus"
};
export const notices = [
 {
  "date": "২২-১১-২০২৬",
  "type": "সাধারণ",
  "title": "কর্মস্থল ত্যাগের অনুমতি সংক্রান্ত অফিস আদেশ",
  "url": "/notice-leave"
 },
 {
  "date": "০৩-১১-২০২৬",
  "type": "বিভিন্ন আদেশ",
  "title": "জনাব মোহাম্মদ রিপন ভূঞা এর অফিসিয়াল ই-পাসপোর্ট করার অনুমতি",
  "url": "/notice-passport"
 },
 {
  "date": "০১-১০-২০২৬",
  "type": "সাধারণ",
  "title": "২০২৬-২৭ শিক্ষাবর্ষের উচ্চ মাধ্যমিক ও সমমান শ্রেণির পাঠ্যসূচি",
  "url": "/notice-hsc"
 }
];
export const chatRules = [
 {
  "pattern": "হ্যালো|সালাম|hello|^hi\\b",
  "text": "ওয়ালাইকুম আসসালাম! কোন বিষয়ে সাহায্য লাগবে?",
  "links": []
 },
 {
  "pattern": "ধন্যবাদ|thank",
  "text": "আপনাকে স্বাগতম!",
  "links": []
 },
 {
  "pattern": "বই|book|boi",
  "text": "পাঠ্যপুস্তকের তালিকা এখানে:",
  "links": [
   0,
   1
  ]
 },
 {
  "pattern": "সিলেবাস|syllabus|পাঠ্যসূচি",
  "text": "পাঠ্যসূচি এখানে দেখুন:",
  "links": [
   3
  ]
 },
 {
  "pattern": "সহায়িকা|guide|শিক্ষক",
  "text": "শিক্ষকদের জন্য:",
  "links": [
   2
  ]
 },
 {
  "pattern": "নোটিশ|notice",
  "text": "সর্বশেষ নোটিশ:",
  "links": [
   5
  ]
 },
 {
  "pattern": "চাকরি|চাকুরি|job|chakri",
  "text": "চাকুরি বিজ্ঞপ্তি:",
  "links": [
   7
  ]
 },
 {
  "pattern": "টেন্ডার|tender|দরপত্র",
  "text": "টেন্ডারের পাতা:",
  "links": [
   6
  ]
 }
];
