export const DEFAULT_SUBJECTS = [
  { id: "sub-1", name: "Math 2 (Referred)", code: "MATH-2", color: "#f43f5e", icon: "∫" },
  { id: "sub-2", name: "Java Programming", code: "JAVA", color: "#8b5cf6", icon: "☕" },
  { id: "sub-3", name: "OS Power User / IT Support", code: "OS-IT", color: "#06b6d4", icon: "🖥️" },
  { id: "sub-4", name: "n8n Automation", code: "N8N", color: "#f97316", icon: "⚡" },
  { id: "sub-5", name: "DSA / Digital Electronics-II", code: "DSA-DE", color: "#3b82f6", icon: "🧩" },
  { id: "sub-6", name: "Web Design & Development-I", code: "WEB-DEV", color: "#a855f7", icon: "🌐" },
  { id: "sub-7", name: "Computer Peripherals / EVS / Bus. Comm.", code: "CP-EVS", color: "#10b981", icon: "📚" },
  { id: "sub-8", name: "Python Practice (Weekend)", code: "PYTHON", color: "#14b8a6", icon: "🐍" }
];

export const CATEGORIES = [
  { id: "study", label: "একাডেমিক পড়াশোনা (Study)", color: "#3b82f6", bg: "rgba(59, 130, 246, 0.15)" },
  { id: "skill", label: "নিজের স্কিল (Skill)", color: "#10b981", bg: "rgba(16, 185, 129, 0.15)" },
  { id: "college", label: "কলেজ ও ল্যাব (College)", color: "#ec4899", bg: "rgba(236, 72, 153, 0.15)" },
  { id: "commute", label: "রওনা ও বাফার (Commute)", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.15)" },
  { id: "meal", label: "খাবার ও নাস্তা (Meal)", color: "#f97316", bg: "rgba(249, 115, 22, 0.15)" },
  { id: "break", label: "বিরতি ও রিল্যাক্স (Break)", color: "#8b5cf6", bg: "rgba(139, 92, 246, 0.15)" },
  { id: "sleep", label: "ঘুম (Sleep)", color: "#6366f1", bg: "rgba(99, 102, 241, 0.15)" },
  { id: "personal", label: "ব্যক্তিগত / ফ্রেশ হওয়া (Personal)", color: "#eab308", bg: "rgba(234, 179, 8, 0.15)" }
];

// 🏫 কলেজ-ডে (দুপুর ১:৩০ – সন্ধ্যা ৬:০০ ক্লাস)
export const COLLEGE_DAY_SLOTS = [
  { id: "c-1", start: "05:00", end: "05:30", title: "ওঠা, ফ্রেশ হওয়া", category: "personal", subjectId: null },
  { id: "c-2", start: "05:30", end: "06:15", title: "Math 2 (Referred)", category: "study", subjectId: "sub-1" },
  { id: "c-3", start: "06:15", end: "06:45", title: "সকালের নাস্তা", category: "meal", subjectId: null },
  { id: "c-4", start: "06:45", end: "07:45", title: "Java Programming (একাডেমিক, প্রতিদিন প্রায়োরিটি)", category: "study", subjectId: "sub-2" },
  { id: "c-5", start: "07:45", end: "08:30", title: "OS Power User / IT Support (নিজের স্কিল, প্রতিদিন)", category: "skill", subjectId: "sub-3" },
  { id: "c-6", start: "08:30", end: "09:15", title: "n8n Automation (নিজের স্কিল, প্রতিদিন)", category: "skill", subjectId: "sub-4" },
  { id: "c-7", start: "09:15", end: "09:30", title: "বিরতি", category: "break", subjectId: null },
  { id: "c-8", start: "09:30", end: "10:15", title: "DSA / Digital Electronics-II (অল্টারনেট)", category: "study", subjectId: "sub-5" },
  { id: "c-9", start: "10:15", end: "10:45", title: "Web Design & Development-I", category: "study", subjectId: "sub-6" },
  { id: "c-10", start: "10:45", end: "11:30", title: "গোসল, রেডি হওয়া", category: "personal", subjectId: null },
  { id: "c-11", start: "11:30", end: "12:15", title: "দুপুরের খাবার (লাঞ্চ)", category: "meal", subjectId: null },
  { id: "c-12", start: "12:15", end: "13:30", title: "রওনা ও বাফার টাইম", category: "commute", subjectId: null },
  { id: "c-13", start: "13:30", end: "18:00", title: "কলেজ ও ল্যাব ক্লাস", category: "college", subjectId: null },
  { id: "c-14", start: "18:00", end: "19:00", title: "মেসে ফেরা, ফ্রেশ হওয়া, নাস্তা", category: "personal", subjectId: null },
  { id: "c-15", start: "19:00", end: "20:00", title: "হালকা রিভিউ (যেটায় দরকার)", category: "study", subjectId: null },
  { id: "c-16", start: "20:00", end: "21:00", title: "ডিনার ও আড্ডা", category: "meal", subjectId: null },
  { id: "c-17", start: "21:00", end: "21:45", title: "Computer Peripherals / EVS / Bus. Comm. (অল্টারনেট)", category: "study", subjectId: "sub-7" },
  { id: "c-18", start: "21:45", end: "23:00", title: "রিভিউ + রিল্যাক্স", category: "break", subjectId: null },
  { id: "c-19", start: "23:00", end: "05:00", title: "ঘুম", category: "sleep", subjectId: null }
];

// 📖 নরমাল ডে (কলেজ নেই এমন দিন)
export const NORMAL_DAY_SLOTS = [
  { id: "n-1", start: "05:00", end: "05:30", title: "ওঠা, ফ্রেশ হওয়া", category: "personal", subjectId: null },
  { id: "n-2", start: "05:30", end: "06:15", title: "Math 2 (Referred)", category: "study", subjectId: "sub-1" },
  { id: "n-3", start: "06:15", end: "06:45", title: "সকালের নাস্তা", category: "meal", subjectId: null },
  { id: "n-4", start: "06:45", end: "07:45", title: "Java Programming (একাডেমিক প্রায়োরিটি)", category: "study", subjectId: "sub-2" },
  { id: "n-5", start: "07:45", end: "08:30", title: "OS Power User / IT Support (নিজের স্কিল)", category: "skill", subjectId: "sub-3" },
  { id: "n-6", start: "08:30", end: "09:15", title: "n8n Automation (নিজের স্কিল)", category: "skill", subjectId: "sub-4" },
  { id: "n-7", start: "09:15", end: "09:30", title: "বিরতি", category: "break", subjectId: null },
  { id: "n-8", start: "09:30", end: "10:30", title: "DSA + Digital Electronics-II (দুটোই, বেশি সময় আছে)", category: "study", subjectId: "sub-5" },
  { id: "n-9", start: "10:30", end: "11:00", title: "Web Design & Development-I", category: "study", subjectId: "sub-6" },
  { id: "n-10", start: "11:00", end: "11:30", title: "বিরতি", category: "break", subjectId: null },
  { id: "n-11", start: "11:30", end: "12:15", title: "দুপুরের খাবার (লাঞ্চ)", category: "meal", subjectId: null },
  { id: "n-12", start: "12:15", end: "14:00", title: "রেস্ট / ন্যাপ", category: "break", subjectId: null },
  { id: "n-13", start: "14:00", end: "15:00", title: "Computer Peripherals / EVS / Bus. Comm. (অল্টারনেট)", category: "study", subjectId: "sub-7" },
  { id: "n-14", start: "15:00", end: "15:30", title: "চা বিরতি", category: "break", subjectId: null },
  { id: "n-15", start: "15:30", end: "16:30", title: "এক্সট্রা রিভিশন (Java / DSA / OS যেটা দুর্বল লাগছে)", category: "study", subjectId: "sub-2" },
  { id: "n-16", start: "16:30", end: "18:30", title: "ফ্রি টাইম", category: "break", subjectId: null },
  { id: "n-17", start: "18:30", end: "19:30", title: "ডিনার ও আড্ডা", category: "meal", subjectId: null },
  { id: "n-18", start: "19:30", end: "20:30", title: "দিনের রিভিউ", category: "study", subjectId: null },
  { id: "n-19", start: "20:30", end: "22:30", title: "রিল্যাক্স", category: "break", subjectId: null },
  { id: "n-20", start: "22:30", end: "23:00", title: "ঘুমের প্রস্তুতি", category: "personal", subjectId: null },
  { id: "n-21", start: "23:00", end: "05:00", title: "ঘুম", category: "sleep", subjectId: null }
];

// 🚀 উইকেন্ড (শুক্র-শনি: ৩:৩০ – ৪:৩০ স্লটে Python Practice)
export const WEEKEND_DAY_SLOTS = [
  { id: "w-1", start: "05:00", end: "05:30", title: "ওঠা, ফ্রেশ হওয়া", category: "personal", subjectId: null },
  { id: "w-2", start: "05:30", end: "06:15", title: "Math 2 (Referred)", category: "study", subjectId: "sub-1" },
  { id: "w-3", start: "06:15", end: "06:45", title: "সকালের নাস্তা", category: "meal", subjectId: null },
  { id: "w-4", start: "06:45", end: "07:45", title: "Java Programming (একাডেমিক প্রায়োরিটি)", category: "study", subjectId: "sub-2" },
  { id: "w-5", start: "07:45", end: "08:30", title: "OS Power User / IT Support (নিজের স্কিল)", category: "skill", subjectId: "sub-3" },
  { id: "w-6", start: "08:30", end: "09:15", title: "n8n Automation (নিজের স্কিল)", category: "skill", subjectId: "sub-4" },
  { id: "w-7", start: "09:15", end: "09:30", title: "বিরতি", category: "break", subjectId: null },
  { id: "w-8", start: "09:30", end: "10:30", title: "DSA + Digital Electronics-II", category: "study", subjectId: "sub-5" },
  { id: "w-9", start: "10:30", end: "11:00", title: "Web Design & Development-I", category: "study", subjectId: "sub-6" },
  { id: "w-10", start: "11:00", end: "11:30", title: "বিরতি", category: "break", subjectId: null },
  { id: "w-11", start: "11:30", end: "12:15", title: "দুপুরের খাবার (লাঞ্চ)", category: "meal", subjectId: null },
  { id: "w-12", start: "12:15", end: "14:00", title: "রেস্ট / ন্যাপ", category: "break", subjectId: null },
  { id: "w-13", start: "14:00", end: "15:00", title: "Computer Peripherals / EVS / Bus. Comm. (অল্টারনেট)", category: "study", subjectId: "sub-7" },
  { id: "w-14", start: "15:00", end: "15:30", title: "চা বিরতি", category: "break", subjectId: null },
  { id: "w-15", start: "15:30", end: "16:30", title: "🐍 Python Practice (উইকেন্ড স্পেশাল প্র্যাকটিস)", category: "skill", subjectId: "sub-8" },
  { id: "w-16", start: "16:30", end: "18:30", title: "ফ্রি টাইম", category: "break", subjectId: null },
  { id: "w-17", start: "18:30", end: "19:30", title: "ডিনার ও আড্ডা", category: "meal", subjectId: null },
  { id: "w-18", start: "19:30", end: "20:30", title: "দিনের রিভিউ", category: "study", subjectId: null },
  { id: "w-19", start: "20:30", end: "22:30", title: "রিল্যাক্স", category: "break", subjectId: null },
  { id: "w-20", start: "22:30", end: "23:00", title: "ঘুমের প্রস্তুতি", category: "personal", subjectId: null },
  { id: "w-21", start: "23:00", end: "05:00", title: "ঘুম", category: "sleep", subjectId: null }
];

export const DAYS_OF_WEEK = [
  { id: "sat", bangla: "শনি", fullBangla: "শনিবার", english: "Saturday", defaultType: "weekend" },
  { id: "sun", bangla: "রবি", fullBangla: "রবিবার", english: "Sunday", defaultType: "college" },
  { id: "mon", bangla: "সোম", fullBangla: "সোমবার", english: "Monday", defaultType: "normal" },
  { id: "tue", bangla: "মঙ্গল", fullBangla: "মঙ্গলবার", english: "Tuesday", defaultType: "college" },
  { id: "wed", bangla: "বুধ", fullBangla: "বুধবার", english: "Wednesday", defaultType: "normal" },
  { id: "thu", bangla: "বৃহঃ", fullBangla: "বৃহস্পতিবার", english: "Thursday", defaultType: "normal" },
  { id: "fri", bangla: "শুক্র", fullBangla: "শুক্রবার", english: "Friday", defaultType: "weekend" }
];

export const DEFAULT_WEEKLY_ROUTINE = {
  "sat": WEEKEND_DAY_SLOTS,
  "sun": COLLEGE_DAY_SLOTS,
  "mon": NORMAL_DAY_SLOTS,
  "tue": COLLEGE_DAY_SLOTS,
  "wed": NORMAL_DAY_SLOTS,
  "thu": NORMAL_DAY_SLOTS,
  "fri": WEEKEND_DAY_SLOTS
};
