export const DEFAULT_SUBJECTS = [
  { id: "sub-1", name: "Math 2 (Referred)", code: "MATH-2", color: "#f43f5e", icon: "∫" },
  { id: "sub-2", name: "Java Programming", code: "JAVA", color: "#8b5cf6", icon: "☕" },
  { id: "sub-3", name: "OS Power User / IT Support", code: "OS-IT", color: "#06b6d4", icon: "🖥️" },
  { id: "sub-4", name: "n8n Automation", code: "N8N", color: "#f97316", icon: "⚡" },
  { id: "sub-5", name: "DSA / Digital Electronics II", code: "DSA-DE", color: "#3b82f6", icon: "🧩" },
  { id: "sub-6", name: "Web Design & Development I", code: "WEB-DEV", color: "#a855f7", icon: "🌐" },
  { id: "sub-7", name: "Computer Peripherals / EVS / Bus. Comm.", code: "CP-EVS", color: "#10b981", icon: "📚" },
  { id: "sub-8", name: "Python Practice (Weekend)", code: "PYTHON", color: "#14b8a6", icon: "🐍" }
];

export const CATEGORIES = [
  { id: "study", label: "Academic Study", color: "#e2e8f0", bg: "rgba(255, 255, 255, 0.08)" },
  { id: "skill", label: "Practical Skill", color: "#10b981", bg: "rgba(16, 185, 129, 0.12)" },
  { id: "college", label: "College & Lab", color: "#ec4899", bg: "rgba(236, 72, 153, 0.12)" },
  { id: "commute", label: "Transit & Buffer", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.12)" },
  { id: "meal", label: "Meal & Refreshment", color: "#f97316", bg: "rgba(249, 115, 22, 0.12)" },
  { id: "break", label: "Rest & Recharge", color: "#8b5cf6", bg: "rgba(139, 92, 246, 0.12)" },
  { id: "sleep", label: "Sleep & Recovery", color: "#94a3b8", bg: "rgba(148, 163, 184, 0.12)" },
  { id: "personal", label: "Personal & Morning", color: "#eab308", bg: "rgba(234, 179, 8, 0.12)" }
];

// 2nd Shift College Day (Class 1:30 PM – 6:00 PM) - Original baseline
export const COLLEGE_DAY_SLOTS = [
  { id: "c-1", start: "05:00", end: "05:30", title: "Wake Up & Fresh Up", category: "personal", subjectId: null },
  { id: "c-2", start: "05:30", end: "06:15", title: "Math 2 (Referred)", category: "study", subjectId: "sub-1" },
  { id: "c-3", start: "06:15", end: "06:45", title: "Breakfast & Morning Routine", category: "meal", subjectId: null },
  { id: "c-4", start: "06:45", end: "07:45", title: "Java Programming (Daily Priority)", category: "study", subjectId: "sub-2" },
  { id: "c-5", start: "07:45", end: "08:30", title: "OS Power User / IT Support", category: "skill", subjectId: "sub-3" },
  { id: "c-6", start: "08:30", end: "09:15", title: "n8n Automation Workflows", category: "skill", subjectId: "sub-4" },
  { id: "c-7", start: "09:15", end: "09:30", title: "Recharge Break", category: "break", subjectId: null },
  { id: "c-8", start: "09:30", end: "10:15", title: "DSA / Digital Electronics II", category: "study", subjectId: "sub-5" },
  { id: "c-9", start: "10:15", end: "10:45", title: "Web Design & Development I", category: "study", subjectId: "sub-6" },
  { id: "c-10", start: "10:45", end: "11:30", title: "Shower & Get Ready", category: "personal", subjectId: null },
  { id: "c-11", start: "11:30", end: "12:15", title: "Lunch", category: "meal", subjectId: null },
  { id: "c-12", start: "12:15", end: "13:30", title: "Transit to College / Buffer", category: "commute", subjectId: null },
  { id: "c-13", start: "13:30", end: "18:00", title: "Polytechnic Classes & Labs", category: "college", subjectId: null },
  { id: "c-14", start: "18:00", end: "19:00", title: "Return to Hostel, Refresh & Snacks", category: "personal", subjectId: null },
  { id: "c-15", start: "19:00", end: "20:00", title: "Targeted Daily Review", category: "study", subjectId: null },
  { id: "c-16", start: "20:00", end: "21:00", title: "Dinner & Social Break", category: "meal", subjectId: null },
  { id: "c-17", start: "21:00", end: "21:45", title: "Computer Peripherals / EVS / Bus. Comm.", category: "study", subjectId: "sub-7" },
  { id: "c-18", start: "21:45", end: "23:00", title: "Day Wrap-up & Relaxation", category: "break", subjectId: null },
  { id: "c-19", start: "23:00", end: "05:00", title: "Sleep & Recovery", category: "sleep", subjectId: null }
];

// 1st Shift College Day (Class 8:00 AM – 1:15 PM)
export const COLLEGE_MORNING_DAY_SLOTS = [
  { id: "cm-1", start: "05:00", end: "05:30", title: "Wake Up & Fresh Up", category: "personal", subjectId: null },
  { id: "cm-2", start: "05:30", end: "06:30", title: "Early Morning Study & Revision", category: "study", subjectId: "sub-1" },
  { id: "cm-3", start: "06:30", end: "07:15", title: "Breakfast & Morning Prep", category: "meal", subjectId: null },
  { id: "cm-4", start: "07:15", end: "08:00", title: "Transit to Polytechnic", category: "commute", subjectId: null },
  { id: "cm-5", start: "08:00", end: "13:15", title: "Polytechnic 1st Shift Classes & Labs", category: "college", subjectId: null },
  { id: "cm-6", start: "13:15", end: "14:15", title: "Return, Lunch & Prayer / Rest", category: "meal", subjectId: null },
  { id: "cm-7", start: "14:15", end: "16:00", title: "Afternoon Deep Practical / Programming", category: "skill", subjectId: "sub-2" },
  { id: "cm-8", start: "16:00", end: "17:30", title: "Recreation, Sports & Refreshment", category: "break", subjectId: null },
  { id: "cm-9", start: "17:30", end: "19:00", title: "Core Engineering Study & Homework", category: "study", subjectId: "sub-5" },
  { id: "cm-10", start: "19:00", end: "20:30", title: "Skill Development & Tech Projects", category: "skill", subjectId: "sub-4" },
  { id: "cm-11", start: "20:30", end: "21:30", title: "Dinner & Family / Social Time", category: "meal", subjectId: null },
  { id: "cm-12", start: "21:30", end: "22:30", title: "Next Day Prep & Daily Wrap-up", category: "study", subjectId: "sub-6" },
  { id: "cm-13", start: "22:30", end: "23:00", title: "Wind Down & Read", category: "personal", subjectId: null },
  { id: "cm-14", start: "23:00", end: "05:00", title: "Sleep & Recovery", category: "sleep", subjectId: null }
];

// Normal Day (Non-College Day)
export const NORMAL_DAY_SLOTS = [
  { id: "n-1", start: "05:00", end: "05:30", title: "Wake Up & Fresh Up", category: "personal", subjectId: null },
  { id: "n-2", start: "05:30", end: "06:15", title: "Math 2 (Referred)", category: "study", subjectId: "sub-1" },
  { id: "n-3", start: "06:15", end: "06:45", title: "Breakfast & Morning Routine", category: "meal", subjectId: null },
  { id: "n-4", start: "06:45", end: "07:45", title: "Java Programming (Daily Priority)", category: "study", subjectId: "sub-2" },
  { id: "n-5", start: "07:45", end: "08:30", title: "OS Power User / IT Support", category: "skill", subjectId: "sub-3" },
  { id: "n-6", start: "08:30", end: "09:15", title: "n8n Automation Workflows", category: "skill", subjectId: "sub-4" },
  { id: "n-7", start: "09:15", end: "09:30", title: "Recharge Break", category: "break", subjectId: null },
  { id: "n-8", start: "09:30", end: "10:30", title: "DSA + Digital Electronics II (Deep Session)", category: "study", subjectId: "sub-5" },
  { id: "n-9", start: "10:30", end: "11:00", title: "Web Design & Development I", category: "study", subjectId: "sub-6" },
  { id: "n-10", start: "11:00", end: "11:30", title: "Short Walk & Break", category: "break", subjectId: null },
  { id: "n-11", start: "11:30", end: "12:15", title: "Lunch", category: "meal", subjectId: null },
  { id: "n-12", start: "12:15", end: "14:00", title: "Midday Rest / Power Nap", category: "break", subjectId: null },
  { id: "n-13", start: "14:00", end: "15:00", title: "Computer Peripherals / EVS / Bus. Comm.", category: "study", subjectId: "sub-7" },
  { id: "n-14", start: "15:00", end: "15:30", title: "Afternoon Tea & Fresh Air", category: "break", subjectId: null },
  { id: "n-15", start: "15:30", end: "16:30", title: "Focused Revision (Java / DSA / OS)", category: "study", subjectId: "sub-2" },
  { id: "n-16", start: "16:30", end: "18:30", title: "Free Time / Outdoor Activity", category: "break", subjectId: null },
  { id: "n-17", start: "18:30", end: "19:30", title: "Dinner & Chat", category: "meal", subjectId: null },
  { id: "n-18", start: "19:30", end: "20:30", title: "Evening Study Review & Practice", category: "study", subjectId: null },
  { id: "n-19", start: "20:30", end: "22:30", title: "Leisure & Wind Down", category: "break", subjectId: null },
  { id: "n-20", start: "22:30", end: "23:00", title: "Bedtime Preparation", category: "personal", subjectId: null },
  { id: "n-21", start: "23:00", end: "05:00", title: "Sleep & Recovery", category: "sleep", subjectId: null }
];

// Weekend Day (Friday / Saturday - Python & Project Focus)
export const WEEKEND_DAY_SLOTS = [
  { id: "w-1", start: "05:00", end: "05:30", title: "Wake Up & Fresh Up", category: "personal", subjectId: null },
  { id: "w-2", start: "05:30", end: "06:15", title: "Math 2 (Referred)", category: "study", subjectId: "sub-1" },
  { id: "w-3", start: "06:15", end: "06:45", title: "Breakfast & Morning Routine", category: "meal", subjectId: null },
  { id: "w-4", start: "06:45", end: "07:45", title: "Java Programming (Daily Priority)", category: "study", subjectId: "sub-2" },
  { id: "w-5", start: "07:45", end: "08:30", title: "OS Power User / IT Support", category: "skill", subjectId: "sub-3" },
  { id: "w-6", start: "08:30", end: "09:15", title: "n8n Automation Workflows", category: "skill", subjectId: "sub-4" },
  { id: "w-7", start: "09:15", end: "09:30", title: "Recharge Break", category: "break", subjectId: null },
  { id: "w-8", start: "09:30", end: "10:30", title: "DSA + Digital Electronics II", category: "study", subjectId: "sub-5" },
  { id: "w-9", start: "10:30", end: "11:00", title: "Web Design & Development I", category: "study", subjectId: "sub-6" },
  { id: "w-10", start: "11:00", end: "11:30", title: "Short Break", category: "break", subjectId: null },
  { id: "w-11", start: "11:30", end: "12:15", title: "Lunch", category: "meal", subjectId: null },
  { id: "w-12", start: "12:15", end: "14:00", title: "Midday Rest / Power Nap", category: "break", subjectId: null },
  { id: "w-13", start: "14:00", end: "15:00", title: "Computer Peripherals / EVS / Bus. Comm.", category: "study", subjectId: "sub-7" },
  { id: "w-14", start: "15:00", end: "15:30", title: "Afternoon Tea", category: "break", subjectId: null },
  { id: "w-15", start: "15:30", end: "16:30", title: "Python Coding Practice (Weekend Focus)", category: "skill", subjectId: "sub-8" },
  { id: "w-16", start: "16:30", end: "18:30", title: "Free Time / Recreation", category: "break", subjectId: null },
  { id: "w-17", start: "18:30", end: "19:30", title: "Dinner & Refreshment", category: "meal", subjectId: null },
  { id: "w-18", start: "19:30", end: "20:30", title: "Weekend Code Review & Weekly Prep", category: "study", subjectId: null },
  { id: "w-19", start: "20:30", end: "22:30", title: "Relaxation & Hobbies", category: "break", subjectId: null },
  { id: "w-20", start: "22:30", end: "23:00", title: "Bedtime Preparation", category: "personal", subjectId: null },
  { id: "w-21", start: "23:00", end: "05:00", title: "Sleep & Recovery", category: "sleep", subjectId: null }
];

export const DAYS_OF_WEEK = [
  { id: "sat", shortName: "Sat", name: "Saturday", defaultType: "weekend" },
  { id: "sun", shortName: "Sun", name: "Sunday", defaultType: "college" },
  { id: "mon", shortName: "Mon", name: "Monday", defaultType: "normal" },
  { id: "tue", shortName: "Tue", name: "Tuesday", defaultType: "college" },
  { id: "wed", shortName: "Wed", name: "Wednesday", defaultType: "normal" },
  { id: "thu", shortName: "Thu", name: "Thursday", defaultType: "normal" },
  { id: "fri", shortName: "Fri", name: "Friday", defaultType: "weekend" }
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

// PERMANENT RESERVED CREATOR ACCOUNT & ROUTINE
// This account is permanently preserved so the author can use it anytime anywhere without it ever being lost or overridden!
export const RESERVED_CREATOR_ACCOUNT = {
  id: "usr-creator-cst4th",
  name: "CST 4th Semester Author",
  email: "creator@polyroutine.com",
  department: "Computer Science & Technology (CST)",
  semester: "4th Semester",
  shift: "day",
  polytechnic: "Dhaka Polytechnic Institute",
  targetGpa: "3.85",
  isCreatorReserved: true,
  createdAt: "2026-09-11T00:00:00.000Z"
};

export const RESERVED_CREATOR_ROUTINE = {
  profile: RESERVED_CREATOR_ACCOUNT,
  subjects: DEFAULT_SUBJECTS,
  weeklyRoutine: DEFAULT_WEEKLY_ROUTINE
};
