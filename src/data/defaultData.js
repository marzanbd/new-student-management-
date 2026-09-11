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

// 2nd Shift College Day (Class 1:30 PM – 6:00 PM) - Period-wise authentic subjects
export const COLLEGE_DAY_SLOTS = [
  { id: "c-1", start: "05:00", end: "05:30", title: "Wake Up & Fresh Up", category: "personal", subjectId: null },
  { id: "c-2", start: "05:30", end: "06:30", title: "Math 2 (Referred) - Morning Formula Drill", category: "study", subjectId: "sub-1" },
  { id: "c-3", start: "06:30", end: "07:00", title: "Breakfast & Morning Routine", category: "meal", subjectId: null },
  { id: "c-4", start: "07:00", end: "08:30", title: "Java Programming (Core Theory & Syntax)", category: "study", subjectId: "sub-2" },
  { id: "c-5", start: "08:30", end: "09:45", title: "Web Design & Development I (Practical Coding)", category: "skill", subjectId: "sub-6" },
  { id: "c-6", start: "09:45", end: "10:45", title: "DSA / Digital Electronics II (Lab Report Prep)", category: "study", subjectId: "sub-5" },
  { id: "c-7", start: "10:45", end: "11:45", title: "Shower & Get Ready", category: "personal", subjectId: null },
  { id: "c-8", start: "11:45", end: "12:30", title: "Lunch & Rest", category: "meal", subjectId: null },
  { id: "c-9", start: "12:30", end: "13:30", title: "Transit to Polytechnic Campus", category: "commute", subjectId: null },
  { id: "c-10", start: "13:30", end: "14:15", title: "Period 1: Java Programming - Theory Lecture", category: "college", subjectId: "sub-2" },
  { id: "c-11", start: "14:15", end: "15:00", title: "Period 2: DSA / Digital Electronics II - Lecture", category: "college", subjectId: "sub-5" },
  { id: "c-12", start: "15:00", end: "15:45", title: "Period 3: Web Design & Development I", category: "college", subjectId: "sub-6" },
  { id: "c-13", start: "15:45", end: "16:15", title: "Asr Prayer & Campus Tiffin Break", category: "meal", subjectId: null },
  { id: "c-14", start: "16:15", end: "17:45", title: "Period 4 & 5: Java Programming Practical Lab", category: "college", subjectId: "sub-2" },
  { id: "c-15", start: "17:45", end: "18:00", title: "Period 6: Computer Peripherals / EVS Wrap-up", category: "college", subjectId: "sub-7" },
  { id: "c-16", start: "18:00", end: "19:00", title: "Return to Hostel, Refresh & Snacks", category: "personal", subjectId: null },
  { id: "c-17", start: "19:00", end: "20:30", title: "Today Class Review & Notes Revision", category: "study", subjectId: "sub-5" },
  { id: "c-18", start: "20:30", end: "21:30", title: "Dinner & Social Break", category: "meal", subjectId: null },
  { id: "c-19", start: "21:30", end: "23:00", title: "Day Wrap-up & Tomorrow Prep", category: "break", subjectId: null },
  { id: "c-20", start: "23:00", end: "05:00", title: "Sleep & Recovery", category: "sleep", subjectId: null }
];

// 1st Shift College Day (Class 8:00 AM – 1:15 PM) - Period-wise authentic subjects
export const COLLEGE_MORNING_DAY_SLOTS = [
  { id: "cm-1", start: "05:00", end: "05:30", title: "Wake Up & Fresh Up", category: "personal", subjectId: null },
  { id: "cm-2", start: "05:30", end: "06:30", title: "Math 2 (Referred) - Morning Formula Drill", category: "study", subjectId: "sub-1" },
  { id: "cm-3", start: "06:30", end: "07:15", title: "Breakfast & College Prep", category: "meal", subjectId: null },
  { id: "cm-4", start: "07:15", end: "08:00", title: "Transit to Polytechnic Campus", category: "commute", subjectId: null },
  { id: "cm-5", start: "08:00", end: "08:45", title: "Period 1: Java Programming - Theory Lecture", category: "college", subjectId: "sub-2" },
  { id: "cm-6", start: "08:45", end: "09:30", title: "Period 2: DSA / Digital Electronics II - Lecture", category: "college", subjectId: "sub-5" },
  { id: "cm-7", start: "09:30", end: "10:15", title: "Period 3: Web Design & Development I", category: "college", subjectId: "sub-6" },
  { id: "cm-8", start: "10:15", end: "10:45", title: "Tiffin & Campus Refreshment Break", category: "meal", subjectId: null },
  { id: "cm-9", start: "10:45", end: "12:15", title: "Period 4 & 5: Java Programming Practical Lab", category: "college", subjectId: "sub-2" },
  { id: "cm-10", start: "12:15", end: "13:00", title: "Period 6: Computer Peripherals / EVS Class", category: "college", subjectId: "sub-7" },
  { id: "cm-11", start: "13:00", end: "14:15", title: "Return to Hostel, Lunch & Dhuhr Prayer", category: "meal", subjectId: null },
  { id: "cm-12", start: "14:15", end: "16:00", title: "Web Design & Development I (Hands-on Lab)", category: "skill", subjectId: "sub-6" },
  { id: "cm-13", start: "16:00", end: "17:30", title: "Recreation, Sports & Refreshment", category: "break", subjectId: null },
  { id: "cm-14", start: "17:30", end: "19:00", title: "DSA / Digital Electronics II - Problem Solving", category: "study", subjectId: "sub-5" },
  { id: "cm-15", start: "19:00", end: "20:30", title: "n8n Automation & Practical Skill Projects", category: "skill", subjectId: "sub-4" },
  { id: "cm-16", start: "20:30", end: "21:30", title: "Dinner & Family / Social Time", category: "meal", subjectId: null },
  { id: "cm-17", start: "21:30", end: "22:30", title: "Computer Peripherals & Lab Notes Completion", category: "study", subjectId: "sub-7" },
  { id: "cm-18", start: "22:30", end: "23:00", title: "Wind Down & Read", category: "personal", subjectId: null },
  { id: "cm-19", start: "23:00", end: "05:00", title: "Sleep & Recovery", category: "sleep", subjectId: null }
];

// Normal Day (Non-College Study Day)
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

// Friday Universal Weekend & Jummah (Polytechnic Holiday in Bangladesh)
export const FRIDAY_WEEKEND_SLOTS = [
  { id: "fri-1", start: "05:30", end: "06:30", title: "Morning Walk, Fresh up & Light Reading", category: "personal", subjectId: null },
  { id: "fri-2", start: "06:30", end: "07:30", title: "Breakfast & Relaxed Morning", category: "meal", subjectId: null },
  { id: "fri-3", start: "07:30", end: "09:30", title: "Java Programming (Deep Algorithm Practice)", category: "study", subjectId: "sub-2" },
  { id: "fri-4", start: "09:30", end: "11:30", title: "Web Design & Development I (Project Sprint)", category: "skill", subjectId: "sub-6" },
  { id: "fri-5", start: "11:30", end: "14:00", title: "Bath, Jummah Prayer & Friday Feast / Lunch", category: "personal", subjectId: null },
  { id: "fri-6", start: "14:00", end: "15:30", title: "Midday Nap & Relaxation", category: "break", subjectId: null },
  { id: "fri-7", start: "15:30", end: "17:30", title: "Outdoor Sports, Hangout & Fresh Air", category: "break", subjectId: null },
  { id: "fri-8", start: "17:30", end: "19:30", title: "DSA / Digital Electronics II (Weekly Assessment)", category: "study", subjectId: "sub-5" },
  { id: "fri-9", start: "19:30", end: "21:00", title: "Python Practice & Portfolio Coding Sprint", category: "skill", subjectId: "sub-8" },
  { id: "fri-10", start: "21:00", end: "22:00", title: "Family Dinner & Leisure", category: "meal", subjectId: null },
  { id: "fri-11", start: "22:00", end: "23:00", title: "Weekly Schedule Planning & Bedtime Prep", category: "personal", subjectId: null },
  { id: "fri-12", start: "23:00", end: "05:30", title: "Sleep & Recovery", category: "sleep", subjectId: null }
];

// Weekend Day (Saturday Study & Skill Sprint)
export const WEEKEND_DAY_SLOTS = [
  { id: "w-1", start: "05:00", end: "05:30", title: "Wake Up & Fresh Up", category: "personal", subjectId: null },
  { id: "w-2", start: "05:30", end: "06:15", title: "Math 2 (Referred) - Problem Solving", category: "study", subjectId: "sub-1" },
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
  { id: "sat", shortName: "Sat", name: "Saturday", defaultType: "college" },
  { id: "sun", shortName: "Sun", name: "Sunday", defaultType: "college" },
  { id: "mon", shortName: "Mon", name: "Monday", defaultType: "college" },
  { id: "tue", shortName: "Tue", name: "Tuesday", defaultType: "college" },
  { id: "wed", shortName: "Wed", name: "Wednesday", defaultType: "college" },
  { id: "thu", shortName: "Thu", name: "Thursday", defaultType: "college" },
  { id: "fri", shortName: "Fri", name: "Friday", defaultType: "weekend" }
];

export const DEFAULT_WEEKLY_ROUTINE = {
  "sat": COLLEGE_MORNING_DAY_SLOTS,
  "sun": COLLEGE_MORNING_DAY_SLOTS,
  "mon": COLLEGE_MORNING_DAY_SLOTS,
  "tue": COLLEGE_MORNING_DAY_SLOTS,
  "wed": COLLEGE_MORNING_DAY_SLOTS,
  "thu": COLLEGE_MORNING_DAY_SLOTS,
  "fri": FRIDAY_WEEKEND_SLOTS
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
