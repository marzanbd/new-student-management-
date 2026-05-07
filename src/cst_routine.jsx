import { useState, useEffect, useRef } from "react";
import { Clock } from "lucide-react";

// Map JS getDay() (Sun=0...Sat=6) → our days array index (শনি=0...শুক্র=6)
const jsToRoutineDay = [1, 2, 3, 4, 5, 6, 0]; // Sun→রবি, Mon→সোম, ... Sat→শনি

function getTodayKey() {
  const days = ["শনি", "রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র"];
  return days[jsToRoutineDay[new Date().getDay()]];
}

// Parse a time string like "৫:২০" or "৭:৩০" to minutes from midnight
function parseTimeToMinutes(timeStr) {
  const banglaToEn = { '০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9' };
  const en = timeStr.replace(/[০-৯]/g, c => banglaToEn[c] || c);
  const match = en.match(/(\d+):(\d+)\s*(AM|PM)?/i);
  if (!match) return -1;
  let h = parseInt(match[1]);
  let m = parseInt(match[2]);
  const period = (match[3] || "").toUpperCase();
  if (period === "PM" && h !== 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  return h * 60 + m;
}

function getCurrentSlotIndex(schedule) {
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  let activeIdx = -1;
  for (let i = 0; i < schedule.length; i++) {
    const startTime = schedule[i].time.split("–")[0].trim();
    const startMins = parseTimeToMinutes(startTime);
    if (startMins !== -1 && startMins <= nowMins) activeIdx = i;
    else if (startMins > nowMins) break;
  }
  return activeIdx;
}

const days = ["শনি", "রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র"];
const fullDays = ["শনিবার", "রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার"];

const subjectColors = {
  "Math 2": { bg: "bg-rose-500/10", text: "text-rose-400", border: "border-rose-500/20", dot: "bg-rose-500" },
  "Math 3": { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/20", dot: "bg-orange-500" },
  "Chemistry": { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20", dot: "bg-amber-500" },
  "Python Prog.": { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20", dot: "bg-emerald-500" },
  "Python Dev.": { bg: "bg-teal-500/10", text: "text-teal-400", border: "border-teal-500/20", dot: "bg-teal-500" },
  "Digital Elec.": { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20", dot: "bg-blue-500" },
  "Physics 2": { bg: "bg-indigo-500/10", text: "text-indigo-400", border: "border-indigo-500/20", dot: "bg-indigo-500" },
  "Social Science": { bg: "bg-pink-500/10", text: "text-pink-400", border: "border-pink-500/20", dot: "bg-pink-500" },
  "IT Support": { bg: "bg-cyan-500/10", text: "text-cyan-400", border: "border-cyan-500/20", dot: "bg-cyan-500" },
  "Web Development": { bg: "bg-violet-500/10", text: "text-violet-400", border: "border-violet-500/20", dot: "bg-violet-500" },
  "নামাজ": { bg: "bg-zinc-500/10", text: "text-zinc-400", border: "border-zinc-500/20", dot: "bg-zinc-400" },
  "খাওয়া/বিশ্রাম": { bg: "bg-zinc-500/10", text: "text-zinc-400", border: "border-zinc-500/20", dot: "bg-zinc-400" },
  "ঘুম": { bg: "bg-zinc-500/10", text: "text-zinc-400", border: "border-zinc-500/20", dot: "bg-zinc-400" },
  "ফ্রেশ আপ": { bg: "bg-zinc-500/10", text: "text-zinc-400", border: "border-zinc-500/20", dot: "bg-zinc-400" },
};

const weeklySchedule = {
  "শনি": [
    { time: "৫:০০ AM", label: "ফজর নামাজ", type: "নামাজ" },
    { time: "৫:২০–৭:০০ AM", label: "Math 2 (Failed – Priority)", type: "Math 2" },
    { time: "৭:০০–৭:৩০ AM", label: "সকালের খাবার + ফ্রেশ আপ", type: "খাওয়া/বিশ্রাম" },
    { time: "৭:৩০–৯:৩০ AM", label: "Math 3", type: "Math 3" },
    { time: "৯:৩০–১০:০০ AM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১০:০০–১২:০০ PM", label: "Python Prog.", type: "Python Prog." },
    { time: "১২:৩০ PM", label: "যোহর নামাজ", type: "নামাজ" },
    { time: "১২:৪৫–১:৩০ PM", label: "দুপুরের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১:৩০–৩:৩০ PM", label: "Chemistry (Failed – Priority)", type: "Chemistry" },
    { time: "৩:৩০–৪:০০ PM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৪:০০ PM", label: "আসর নামাজ", type: "নামাজ" },
    { time: "৪:২০–৬:০০ PM", label: "Digital Electronics", type: "Digital Elec." },
    { time: "৬:৩০ PM", label: "মাগরিব নামাজ", type: "নামাজ" },
    { time: "৬:৪৫–৭:৩০ PM", label: "রাতের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৮:০০ PM", label: "ইশা নামাজ", type: "নামাজ" },
    { time: "৮:৩০–১০:০০ PM", label: "Math 2 রিভিশন", type: "Math 2" },
    { time: "১০:০০–১১:০০ PM", label: "Social Science (quick read)", type: "Social Science" },
    { time: "১১:০০ PM", label: "ঘুম", type: "ঘুম" },
  ],
  "রবি": [
    { time: "৫:০০ AM", label: "ফজর নামাজ", type: "নামাজ" },
    { time: "৫:২০–৭:০০ AM", label: "Math 2 Practice", type: "Math 2" },
    { time: "৭:০০–৭:৩০ AM", label: "সকালের খাবার + ফ্রেশ আপ", type: "খাওয়া/বিশ্রাম" },
    { time: "৭:৩০–৯:৩০ AM", label: "Chemistry", type: "Chemistry" },
    { time: "৯:৩০–১০:০০ AM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১০:০০–১২:০০ PM", label: "Python Dev.", type: "Python Dev." },
    { time: "১২:৩০ PM", label: "যোহর নামাজ", type: "নামাজ" },
    { time: "১২:৪৫–১:৩০ PM", label: "দুপুরের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১:৩০–৩:৩০ PM", label: "Math 3", type: "Math 3" },
    { time: "৩:৩০–৪:০০ PM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৪:০০ PM", label: "আসর নামাজ", type: "নামাজ" },
    { time: "৪:২০–৬:০০ PM", label: "Physics 2", type: "Physics 2" },
    { time: "৬:৩০ PM", label: "মাগরিব নামাজ", type: "নামাজ" },
    { time: "৬:৪৫–৭:৩০ PM", label: "রাতের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৮:০০ PM", label: "ইশা নামাজ", type: "নামাজ" },
    { time: "৮:৩০–১০:০০ PM", label: "IT Support", type: "IT Support" },
    { time: "১০:০০–১১:০০ PM", label: "দিনের সব বিষয় রিভিশন", type: "খাওয়া/বিশ্রাম" },
    { time: "১১:০০ PM", label: "ঘুম", type: "ঘুম" },
  ],
  "সোম": [
    { time: "৫:০০ AM", label: "ফজর নামাজ", type: "নামাজ" },
    { time: "৫:২০–৭:০০ AM", label: "Math 2 (নতুন অধ্যায়)", type: "Math 2" },
    { time: "৭:০০–৭:৩০ AM", label: "সকালের খাবার + ফ্রেশ আপ", type: "খাওয়া/বিশ্রাম" },
    { time: "৭:৩০–৯:৩০ AM", label: "Digital Electronics", type: "Digital Elec." },
    { time: "৯:৩০–১০:০০ AM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১০:০০–১২:০০ PM", label: "Python Prog. (Lab Practice)", type: "Python Prog." },
    { time: "১২:৩০ PM", label: "যোহর নামাজ", type: "নামাজ" },
    { time: "১২:৪৫–১:৩০ PM", label: "দুপুরের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১:৩০–৩:৩০ PM", label: "Chemistry", type: "Chemistry" },
    { time: "৩:৩০–৪:০০ PM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৪:০০ PM", label: "আসর নামাজ", type: "নামাজ" },
    { time: "৪:২০–৬:০০ PM", label: "Math 3", type: "Math 3" },
    { time: "৬:৩০ PM", label: "মাগরিব নামাজ", type: "নামাজ" },
    { time: "৬:৪৫–৭:৩০ PM", label: "রাতের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৮:০০ PM", label: "ইশা নামাজ", type: "নামাজ" },
    { time: "৮:৩০–১০:৩০ PM", label: "Python Dev.", type: "Python Dev." },
    { time: "১০:৩০–১১:০০ PM", label: "Social Science", type: "Social Science" },
    { time: "১১:০০ PM", label: "ঘুম", type: "ঘুম" },
  ],
  "মঙ্গল": [
    { time: "৫:০০ AM", label: "ফজর নামাজ", type: "নামাজ" },
    { time: "৫:২০–৭:০০ AM", label: "Math 3", type: "Math 3" },
    { time: "৭:০০–৭:৩০ AM", label: "সকালের খাবার + ফ্রেশ আপ", type: "খাওয়া/বিশ্রাম" },
    { time: "৭:৩০–৯:৩০ AM", label: "Math 2 Practice Set", type: "Math 2" },
    { time: "৯:৩০–১০:০০ AM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১০:০০–১২:০০ PM", label: "Physics 2", type: "Physics 2" },
    { time: "১২:৩০ PM", label: "যোহর নামাজ", type: "নামাজ" },
    { time: "১২:৪৫–১:৩০ PM", label: "দুপুরের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১:৩০–৩:৩০ PM", label: "Python Prog.", type: "Python Prog." },
    { time: "৩:৩০–৪:০০ PM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৪:০০ PM", label: "আসর নামাজ", type: "নামাজ" },
    { time: "৪:২০–৬:০০ PM", label: "Chemistry রিভিশন", type: "Chemistry" },
    { time: "৬:৩০ PM", label: "মাগরিব নামাজ", type: "নামাজ" },
    { time: "৬:৪৫–৭:৩০ PM", label: "রাতের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৮:০০ PM", label: "ইশা নামাজ", type: "নামাজ" },
    { time: "৮:৩০–১০:০০ PM", label: "IT Support", type: "IT Support" },
    { time: "১০:০০–১১:০০ PM", label: "Digital Electronics রিভিশন", type: "Digital Elec." },
    { time: "১১:০০ PM", label: "ঘুম", type: "ঘুম" },
  ],
  "বুধ": [
    { time: "৫:০০ AM", label: "ফজর নামাজ", type: "নামাজ" },
    { time: "৫:২০–৭:০০ AM", label: "Math 2 Mock Test", type: "Math 2" },
    { time: "৭:০০–৭:৩০ AM", label: "সকালের খাবার + ফ্রেশ আপ", type: "খাওয়া/বিশ্রাম" },
    { time: "৭:৩০–৯:৩০ AM", label: "Python Dev.", type: "Python Dev." },
    { time: "৯:৩০–১০:০০ AM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১০:০০–১২:০০ PM", label: "Digital Electronics", type: "Digital Elec." },
    { time: "১২:৩০ PM", label: "যোহর নামাজ", type: "নামাজ" },
    { time: "১২:৪৫–১:৩০ PM", label: "দুপুরের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১:৩০–৩:৩০ PM", label: "Math 3", type: "Math 3" },
    { time: "৩:৩০–৪:০০ PM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৪:০০ PM", label: "আসর নামাজ", type: "নামাজ" },
    { time: "৪:২০–৬:০০ PM", label: "Chemistry Lab Q&A", type: "Chemistry" },
    { time: "৬:৩০ PM", label: "মাগরিব নামাজ", type: "নামাজ" },
    { time: "৬:৪৫–৭:৩০ PM", label: "রাতের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৮:০০ PM", label: "ইশা নামাজ", type: "নামাজ" },
    { time: "৮:৩০–১০:৩০ PM", label: "Social Science + IT Support", type: "Social Science" },
    { time: "১০:৩০–১১:০০ PM", label: "সাপ্তাহিক রিভিশন নোট", type: "খাওয়া/বিশ্রাম" },
    { time: "১১:০০ PM", label: "ঘুম", type: "ঘুম" },
  ],
  "বৃহঃ": [
    { time: "৫:০০ AM", label: "ফজর নামাজ", type: "নামাজ" },
    { time: "৫:২০–৭:০০ AM", label: "Math 2 + Math 3 রিভিশন", type: "Math 2" },
    { time: "৭:০০–৭:৩০ AM", label: "সকালের খাবার + ফ্রেশ আপ", type: "খাওয়া/বিশ্রাম" },
    { time: "৭:৩০–৯:৩০ AM", label: "Physics 2", type: "Physics 2" },
    { time: "৯:৩০–১০:০০ AM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১০:০০–১২:০০ PM", label: "Python Prog. + Dev. রিভিশন", type: "Python Prog." },
    { time: "১২:৩০ PM", label: "যোহর নামাজ", type: "নামাজ" },
    { time: "১২:৪৫–১:৩০ PM", label: "দুপুরের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "১:৩০–৩:৩০ PM", label: "সব বিষয়ের উইক পয়েন্ট চিহ্নিত", type: "খাওয়া/বিশ্রাম" },
    { time: "৩:৩০–৪:০০ PM", label: "বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৪:০০ PM", label: "আসর নামাজ", type: "নামাজ" },
    { time: "৪:২০–৬:০০ PM", label: "Digital Electronics Practice", type: "Digital Elec." },
    { time: "৬:৩০ PM", label: "মাগরিব নামাজ", type: "নামাজ" },
    { time: "৬:৪৫–৭:৩০ PM", label: "রাতের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৮:০০ PM", label: "ইশা নামাজ", type: "নামাজ" },
    { time: "৮:৩০–১০:৩০ PM", label: "Chemistry সব Chapter রিভিশন", type: "Chemistry" },
    { time: "১০:৩০–১১:০০ PM", label: "পরদিনের পরিকল্পনা", type: "খাওয়া/বিশ্রাম" },
    { time: "১১:০০ PM", label: "ঘুম", type: "ঘুম" },
  ],
  "শুক্র": [
    { time: "৫:০০ AM", label: "ফজর নামাজ", type: "নামাজ" },
    { time: "৫:২০–৮:০০ AM", label: "Math 2 Full Practice (১ সপ্তাহের সব)", type: "Math 2" },
    { time: "৮:০০–৯:০০ AM", label: "সকালের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৯:০০–১০:৩০ AM", label: "Chemistry সাপ্তাহিক রিভিশন", type: "Chemistry" },
    { time: "১০:৩০–১১:৩০ AM", label: "Social Science + IT Support", type: "Social Science" },
    { time: "১১:৩০–১২:০০ PM", label: "জুম্মার প্রস্তুতি", type: "নামাজ" },
    { time: "১২:৩০ PM", label: "জুম্মার নামাজ", type: "নামাজ" },
    { time: "১:৩০–২:৩০ PM", label: "দুপুরের খাবার + বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "২:৩০–৪:০০ PM", label: "Python পুরো সপ্তাহের কোড রিভিউ", type: "Python Dev." },
    { time: "৪:০০ PM", label: "আসর নামাজ", type: "নামাজ" },
    { time: "৪:২০–৫:৩০ PM", label: "পারিবারিক সময় / বিশ্রাম", type: "খাওয়া/বিশ্রাম" },
    { time: "৬:৩০ PM", label: "মাগরিব নামাজ", type: "নামাজ" },
    { time: "৬:৪৫–৭:৩০ PM", label: "রাতের খাবার", type: "খাওয়া/বিশ্রাম" },
    { time: "৮:০০ PM", label: "ইশা নামাজ", type: "নামাজ" },
    { time: "৮:৩০–১০:০০ PM", label: "পুরো সপ্তাহের নোট রিভিশন", type: "খাওয়া/বিশ্রাম" },
    { time: "১০:০০ PM", label: "ঘুম (আগে)", type: "ঘুম" },
  ],
};

const phases = [
  {
    phase: "Phase 1",
    duration: "Month 1 (Day 1–30)",
    title: "Foundation Building",
    color: "bg-rose-500",
    tasks: [
      "Math 2: Understand every chapter from start",
      "Chemistry: Memorize basics and formulas",
      "Python Prog: Basic syntax + functions practice",
      "Math 3 & Digital Elec: Finish Chapters 1-3",
      "Other Subjects: Quick read through entire book",
    ]
  },
  {
    phase: "Phase 2",
    duration: "Month 2 (Day 31–65)",
    title: "Skill Enhancement",
    color: "bg-amber-500",
    tasks: [
      "Math 2 + Math 3: Daily Practice Set solving",
      "Chemistry: Lab Q&A + Numerical practice",
      "Python: Build mini projects",
      "Digital Elec: Logic Gates + Circuit design",
      "Solve Previous Year Questions",
    ]
  },
  {
    phase: "Phase 3",
    duration: "Month 3 (Day 66–100)",
    title: "Final Push",
    color: "bg-emerald-500",
    tasks: [
      "Mock Tests every single day",
      "Focus on Board Question patterns",
      "Identify and give extra time to weak areas",
      "Create Short Notes for all subjects",
      "Last 10 Days: Pure Revision + Rest",
    ]
  }
];

export function RoutineView() {
  const [activeDay, setActiveDay] = useState(getTodayKey);
  const [activeTab, setActiveTab] = useState("routine");
  const [currentSlot, setCurrentSlot] = useState(-1);
  const activeSlotRef = useRef(null);

  // Update current slot every minute
  useEffect(() => {
    const update = () => {
      const schedule = weeklySchedule[activeDay];
      if (schedule) setCurrentSlot(getCurrentSlotIndex(schedule));
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, [activeDay]);

  // Scroll to active slot
  useEffect(() => {
    if (activeSlotRef.current) {
      activeSlotRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [currentSlot, activeTab]);

  const todayKey = getTodayKey();

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-500">
      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 p-1 bg-zinc-900/50 rounded-2xl border border-white/5 w-fit">
        {[
          { id: "routine", label: "Daily Routine" },
          { id: "phase", label: "Phase Plan" },
          { id: "hours", label: "Weekly Hours" },
          { id: "prompt", label: "AI Prompt" },
        ].map(tab => (
          <button 
            key={tab.id} 
            onClick={() => setActiveTab(tab.id)} 
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${
              activeTab === tab.id 
                ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20" 
                : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Routine Tab */}
      {activeTab === "routine" && (
        <div className="space-y-8">
          {/* Day Selector */}
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
            {days.map(d => (
              <button 
                key={d} 
                onClick={() => setActiveDay(d)} 
                className={`relative px-5 py-2.5 rounded-xl text-xs font-black tracking-tighter transition-all duration-200 border-2 ${
                  activeDay === d 
                    ? "bg-indigo-500/10 border-indigo-500/50 text-indigo-400" 
                    : "bg-zinc-900/40 border-white/5 text-zinc-500 hover:border-zinc-700 hover:text-zinc-400"
                }`}
              >
                {d}
                {d === todayKey && (
                  <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-zinc-950" />
                )}
              </button>
            ))}
          </div>

          {/* Timeline View */}
          <div className="p-8 lg:p-12 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-sm relative overflow-hidden">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-1.5 h-6 bg-indigo-500 rounded-full" />
              <h3 className="text-xl font-black text-white">{fullDays[days.indexOf(activeDay)]} Schedule</h3>
            </div>

            <div className="relative">
              {/* Vertical Connecting Line */}
              <div className="absolute left-3 top-2 bottom-2 w-px bg-zinc-800" />

              <div className="space-y-10 relative">
                {weeklySchedule[activeDay] ? weeklySchedule[activeDay].map((item, i) => {
                  const theme = subjectColors[item.type] || subjectColors["ঘুম"];
                  const isActive = i === currentSlot && activeDay === todayKey;
                  return (
                    <div
                      key={i}
                      ref={isActive ? activeSlotRef : null}
                      className={`flex gap-8 group transition-all duration-300 ${
                        isActive ? "scale-[1.01]" : ""
                      }`}
                    >
                      {/* Timeline Node */}
                      <div className="relative">
                        <div className={`w-6 h-6 rounded-full border-4 border-zinc-950 ${theme.dot} transition-transform duration-300 group-hover:scale-125 z-10 relative ${
                          isActive ? "scale-125 ring-2 ring-offset-2 ring-offset-zinc-950 ring-emerald-400" : ""
                        }`} />
                      </div>

                      {/* Content Card */}
                      <div className={`flex-1 p-5 rounded-2xl border transition-all duration-300 group-hover:translate-x-2 ${
                        isActive
                          ? `${theme.bg} ${theme.border} ring-1 ring-emerald-500/40 shadow-lg shadow-emerald-500/5`
                          : `${theme.bg} ${theme.border}`
                      }`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="space-y-1">
                            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 block">{item.time}</span>
                            <h4 className={`text-base font-bold ${theme.text}`}>{item.label}</h4>
                          </div>
                          <div className="flex items-center gap-2">
                            {isActive && (
                              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 animate-pulse">
                                ⚡ NOW
                              </span>
                            )}
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${theme.border} w-fit`}>
                              {item.type}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }) : (
                  <div className="text-zinc-500 p-12 text-center font-bold">
                    Schedule data for this day is coming soon...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Phase Tab */}
      {activeTab === "phase" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {phases.map((p, i) => (
            <div key={i} className="p-8 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-sm flex flex-col group hover:bg-zinc-900/60 transition-all">
              <div className="flex justify-between items-start mb-6">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black text-white uppercase tracking-widest ${p.color}`}>
                  {p.phase}
                </span>
                <span className="text-xs font-bold text-zinc-500">{p.duration}</span>
              </div>
              <h4 className="text-xl font-black text-white mb-6 tracking-tight">{p.title}</h4>
              <ul className="space-y-4 flex-1">
                {p.tasks.map((task, j) => (
                  <li key={j} className="flex gap-3 text-sm font-medium text-zinc-400 leading-relaxed">
                    <span className="text-indigo-400 mt-1.5">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </span>
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Hours Tab Placeholder */}
      {activeTab === "hours" && (
        <div className="p-12 rounded-3xl bg-zinc-900/40 border border-white/5 border-dashed flex flex-col items-center justify-center text-center">
          <Clock className="text-zinc-700 mb-4" size={48} />
          <h4 className="text-white font-bold mb-2">Time Distribution</h4>
          <p className="text-zinc-500 text-sm max-w-xs">Detailed analytics of your study hours will appear here after your first session.</p>
        </div>
      )}

      {/* Prompt Tab */}
      {activeTab === "prompt" && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="p-8 rounded-3xl bg-zinc-900/40 border border-indigo-500/20 backdrop-blur-sm">
            <h4 className="text-lg font-bold text-indigo-400 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              Professional AI Routine Generator Prompt
            </h4>
            <div className="bg-zinc-950/80 p-6 rounded-2xl border border-white/5 font-mono text-sm text-zinc-400 leading-relaxed overflow-auto max-h-[400px] selection:bg-indigo-500/30">
{`আমি একজন CST ডিপ্লোমা ছাত্র, 3rd semester। আমার final exam আর [X] মাস [Y] দিন পরে। আমার বিষয়গুলো হলো:

Hard (Failed): [বিষয়ের নাম]
Hard: [বিষয়ের নাম]
Medium (Failed): [বিষয়ের নাম]  
Medium: [বিষয়ের নাম]
Easy: [বিষয়ের নাম]

CRITICAL RULE: The user is a Web Developer. You MUST allocate a dedicated continuous block of 1 to 2 hours every day strictly for "Web Development Work". Place this slot at a logical time (e.g., late afternoon or evening) that balances well with the existing study subjects.

আমার জন্য একটি সম্পূর্ণ সাপ্তাহিক পড়ার রুটিন তৈরি করো যেখানে:
1. ফজর, যোহর, আসর, মাগরিব, ইশা নামাজের সময় থাকবে
2. সকালের নাস্তা (৭:০০), দুপুরের খাবার (১২:৪৫), রাতের খাবার (৬:৪৫) থাকবে
3. রাত ১১টায় ঘুমের সময় থাকবে
4. Failed subject গুলোতে বেশি সময় দেওয়া হবে (৭ ঘণ্টা/সপ্তাহ)
5. Hard বিষয়ে ৪-৫ ঘণ্টা/সপ্তাহ
6. Medium বিষয়ে ৩-৪ ঘণ্টা/সপ্তাহ
7. Easy বিষয়ে ২ ঘণ্টা/সপ্তাহ
8. শুক্রবার হালকা রুটিন এবং বিশ্রাম থাকবে
9. ৩টি Phase এ পরিকল্পনা: Phase 1 (ভিত্তি), Phase 2 (চর্চা), Phase 3 (রিভিশন)
10. প্রতিদিনের শেষে পরদিনের পরিকল্পনার সময় থাকবে

রুটিনটি বাংলায় দাও এবং প্রতিটি বিষয়ের জন্য কী পড়তে হবে তার সংক্ষিপ্ত নির্দেশনাও দাও।`}
            </div>
            <button 
              onClick={() => {
                const text = document.querySelector('div.font-mono').innerText;
                navigator.clipboard.writeText(text);
                alert("Prompt copied to clipboard!");
              }}
              className="mt-6 px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/20 text-sm"
            >
              Copy Professional Prompt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
