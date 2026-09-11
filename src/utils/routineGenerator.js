// Smart Routine Generator & Handwritten Notes Parser for Polytechnic Students

const PALETTE = [
  '#f43f5e', // rose
  '#8b5cf6', // purple
  '#06b6d4', // cyan
  '#f97316', // orange
  '#3b82f6', // blue
  '#10b981', // emerald
  '#a855f7', // violet
  '#14b8a6', // teal
  '#eab308', // amber
  '#ec4899'  // pink
];

const ICONS = ['📘', '☕', '🖥️', '⚡', '🧩', '🌐', '📚', '📐', '🤖', '🔬', '🔧', '🏗️'];

/**
 * Parse handwritten or raw typed notes into clean Subject objects
 * Handles formats like:
 * - Comma separated: "Math 2, Java, DSA, Web Design, Microprocessor"
 * - Newline separated: "Math 2\nJava Programming\nDSA"
 * - Routine lines: "Sunday: 8:00 Math, 9:00 Java..."
 * - Numbered lists: "1. Math 2 2. Java 3. DSA"
 */
export function parseHandwrittenOrRawNotes(text) {
  if (!text || typeof text !== 'string') return [];

  // Remove routine noise words like "Period 1", "Room 304", "Sunday:", "Shift 1"
  const cleanLine = text
    .replace(/(?:sun|mon|tue|wed|thu|fri|sat)(?:day)?:?/gi, '\n')
    .replace(/(?:period|room|sem|shift)\s*\d+/gi, ' ')
    .replace(/\d{1,2}:\d{2}\s*(?:am|pm)?/gi, ' ');

  // Split by comma, semicolons, or newlines
  const rawItems = cleanLine
    .split(/[\n,;•\t]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const subjectMap = new Map();

  rawItems.forEach((item) => {
    // Strip leading numbers like "1.", "1)", "- "
    let name = item.replace(/^[\d\s.\-)]+/, '').trim();
    if (!name || name.length < 2) return;

    // Check if course code is inside parentheses or at end (e.g. "Java Programming (66641)")
    let code;
    const codeMatch = name.match(/\(([^)]+)\)$/);
    if (codeMatch) {
      code = codeMatch[1].trim();
      name = name.replace(/\(([^)]+)\)$/, '').trim();
    } else {
      // Generate initials or short code
      const words = name.split(/\s+/);
      if (words.length === 1) {
        code = name.slice(0, 4).toUpperCase();
      } else {
        code = words.map((w) => w[0]).join('').slice(0, 4).toUpperCase();
      }
    }

    const key = name.toLowerCase();
    if (!subjectMap.has(key)) {
      const idx = subjectMap.size;
      subjectMap.set(key, {
        id: `sub-gen-${Date.now()}-${idx}`,
        name: name,
        code: code || 'ENG',
        color: PALETTE[idx % PALETTE.length],
        icon: ICONS[idx % ICONS.length]
      });
    }
  });

  return Array.from(subjectMap.values());
}

/**
 * Automatically synthesizes a realistic, balanced weekly routine
 * based on shift, subject list, extra skills, and polytechnic rhythms.
 * Every college day breaks down into authentic polytechnic class periods & lab sessions
 * populated with the student's actual enrolled subjects.
 */
export function generateSmartRoutine({
  shift = 'morning', // 'morning' (1st shift) or 'day' (2nd shift)
  subjects = [],
  extraSkills = [],
  collegeDays = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu']
}) {
  // Combine academic subjects and skills into active subject pool
  const allSubjects = [...subjects];
  extraSkills.forEach((skill) => {
    if (!allSubjects.some((s) => s.name.toLowerCase() === skill.name.toLowerCase())) {
      allSubjects.push({
        id: `skill-${skill.id}-${Date.now()}`,
        name: skill.name,
        code: skill.code || 'SKILL',
        color: skill.color || '#10b981',
        icon: skill.icon || '🚀',
        isSkill: true
      });
    }
  });

  // Separate academic courses and skills
  const academics = allSubjects.filter((s) => !s.isSkill);
  const skills = allSubjects.filter((s) => s.isSkill);
  const referred = allSubjects.filter((s) => s.isReferred);

  // Helper counters to rotate subjects evenly across days and periods
  let acadCursor = 0;
  const getNextAcademic = () => {
    if (academics.length === 0) {
      if (allSubjects.length === 0) return null;
      const s = allSubjects[acadCursor % allSubjects.length];
      acadCursor++;
      return s;
    }
    const s = academics[acadCursor % academics.length];
    acadCursor++;
    return s;
  };

  let skillCursor = 0;
  const getNextSkill = () => {
    if (skills.length > 0) {
      const s = skills[skillCursor % skills.length];
      skillCursor++;
      return s;
    }
    return getNextAcademic();
  };

  let referredCursor = 0;
  const getPriorityReferredOrAcademic = () => {
    if (referred.length > 0) {
      const s = referred[referredCursor % referred.length];
      referredCursor++;
      return s;
    }
    return getNextAcademic();
  };

  // Helper to format subject display name with code if available
  const subLabel = (sub) => {
    if (!sub) return '';
    return sub.code ? `${sub.name} (${sub.code})` : sub.name;
  };

  const days = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];
  const generatedRoutine = {};

  days.forEach((dayKey) => {
    const isCollegeDay = collegeDays.includes(dayKey);
    const isFriday = dayKey === 'fri';

    if (isFriday) {
      // Friday: Universal Weekend in Bangladesh / Jummah / Coding & Rest
      const friStudy1 = getPriorityReferredOrAcademic();
      const friSkill1 = getNextSkill();
      const friStudy2 = getNextAcademic();
      const friSkill2 = getNextSkill();

      generatedRoutine[dayKey] = [
        { id: `${dayKey}-1`, start: '05:30', end: '06:30', title: 'Morning Walk, Fresh up & Light Reading', category: 'personal', subjectId: null },
        { id: `${dayKey}-2`, start: '06:30', end: '07:30', title: 'Breakfast & Relaxed Morning', category: 'meal', subjectId: null },
        { id: `${dayKey}-3`, start: '07:30', end: '09:30', title: friStudy1 ? `${subLabel(friStudy1)} - Weekend Deep Drill` : 'Weekly Theory Deep Problem Solving', category: 'study', subjectId: friStudy1?.id || null },
        { id: `${dayKey}-4`, start: '09:30', end: '11:30', title: friSkill1 ? `${subLabel(friSkill1)} - Practical Sprint Lab` : 'Hands-on Practical Coding Sprint', category: 'skill', subjectId: friSkill1?.id || null },
        { id: `${dayKey}-5`, start: '11:30', end: '14:00', title: 'Bath, Jummah Prayer & Friday Lunch', category: 'personal', subjectId: null },
        { id: `${dayKey}-6`, start: '14:00', end: '15:30', title: 'Midday Nap & Relaxation', category: 'break', subjectId: null },
        { id: `${dayKey}-7`, start: '15:30', end: '17:30', title: 'Outdoor Sports, Hangout & Fresh Air', category: 'break', subjectId: null },
        { id: `${dayKey}-8`, start: '17:30', end: '19:30', title: friStudy2 ? `${subLabel(friStudy2)} - Notes Clean-up & Revision` : 'Weekly Subject Assessment & Notebook Clean-up', category: 'study', subjectId: friStudy2?.id || null },
        { id: `${dayKey}-9`, start: '19:30', end: '21:00', title: friSkill2 ? `${subLabel(friSkill2)} - Tech Innovation Lab` : 'Tech Innovation / Portfolio / Projects', category: 'skill', subjectId: friSkill2?.id || null },
        { id: `${dayKey}-10`, start: '21:00', end: '22:00', title: 'Family Dinner & Leisure', category: 'meal', subjectId: null },
        { id: `${dayKey}-11`, start: '22:00', end: '23:00', title: 'Weekly Plan & Bedtime Prep', category: 'personal', subjectId: null },
        { id: `${dayKey}-12`, start: '23:00', end: '05:30', title: 'Sleep & Recovery', category: 'sleep', subjectId: null }
      ];
    } else if (isCollegeDay) {
      if (shift === 'morning') {
        // 1st Shift (Morning: College 08:00 – 13:15)
        // Rotate unique academic subjects for periods 1-6 and home study
        const morningDrill = getPriorityReferredOrAcademic();
        const p1 = getNextAcademic();
        const p2 = getNextAcademic();
        const p3 = getNextAcademic();
        const p45Lab = getNextAcademic();
        const p6 = getNextAcademic();
        const afternoonPractical = getNextSkill();
        const eveningCore = getPriorityReferredOrAcademic();
        const nightWrap = getNextAcademic();

        generatedRoutine[dayKey] = [
          { id: `${dayKey}-1`, start: '05:00', end: '05:30', title: 'Wake Up & Fresh Up', category: 'personal', subjectId: null },
          { id: `${dayKey}-2`, start: '05:30', end: '06:30', title: morningDrill ? `${subLabel(morningDrill)} - Morning Formula Drill` : 'Early Morning Formula & Notes Revision', category: 'study', subjectId: morningDrill?.id || null },
          { id: `${dayKey}-3`, start: '06:30', end: '07:15', title: 'Breakfast & College Prep', category: 'meal', subjectId: null },
          { id: `${dayKey}-4`, start: '07:15', end: '08:00', title: 'Transit to Polytechnic Campus', category: 'commute', subjectId: null },
          { id: `${dayKey}-5`, start: '08:00', end: '08:45', title: p1 ? `Period 1: ${subLabel(p1)} - Theory Lecture` : '1st Shift Period 1: Academic Lecture', category: 'college', subjectId: p1?.id || null },
          { id: `${dayKey}-6`, start: '08:45', end: '09:30', title: p2 ? `Period 2: ${subLabel(p2)} - Theory Lecture` : '1st Shift Period 2: Class Lecture', category: 'college', subjectId: p2?.id || null },
          { id: `${dayKey}-7`, start: '09:30', end: '10:15', title: p3 ? `Period 3: ${subLabel(p3)} - Class Discussion` : '1st Shift Period 3: Academic Class', category: 'college', subjectId: p3?.id || null },
          { id: `${dayKey}-8`, start: '10:15', end: '10:45', title: 'Tiffin & Campus Refreshment Break', category: 'meal', subjectId: null },
          { id: `${dayKey}-9`, start: '10:45', end: '12:15', title: p45Lab ? `Period 4 & 5: ${subLabel(p45Lab)} (Practical Lab)` : 'Period 4 & 5: Polytechnic Practical Lab Session', category: 'college', subjectId: p45Lab?.id || null },
          { id: `${dayKey}-10`, start: '12:15', end: '13:00', title: p6 ? `Period 6: ${subLabel(p6)} - Class Lecture` : '1st Shift Period 6: Academic Lecture', category: 'college', subjectId: p6?.id || null },
          { id: `${dayKey}-11`, start: '13:00', end: '14:15', title: 'Return to Hostel, Lunch & Dhuhr Prayer', category: 'meal', subjectId: null },
          { id: `${dayKey}-12`, start: '14:15', end: '16:00', title: afternoonPractical ? `${subLabel(afternoonPractical)} - Hands-on Project Lab` : 'Afternoon Practical Skill & Coding Lab', category: afternoonPractical?.isSkill ? 'skill' : 'study', subjectId: afternoonPractical?.id || null },
          { id: `${dayKey}-13`, start: '16:00', end: '17:30', title: 'Recreation, Sports & Refreshment', category: 'break', subjectId: null },
          { id: `${dayKey}-14`, start: '17:30', end: '19:00', title: eveningCore ? `${subLabel(eveningCore)} - Deep Problem Solving` : 'Core Engineering Study & Homework', category: 'study', subjectId: eveningCore?.id || null },
          { id: `${dayKey}-15`, start: '19:00', end: '20:30', title: morningDrill && morningDrill.isReferred ? `${subLabel(morningDrill)} - Referred Topic Mastery` : 'Skill Development & Tech Work', category: 'skill', subjectId: morningDrill?.id || null },
          { id: `${dayKey}-16`, start: '20:30', end: '21:30', title: 'Dinner & Social Time', category: 'meal', subjectId: null },
          { id: `${dayKey}-17`, start: '21:30', end: '22:30', title: nightWrap ? `${subLabel(nightWrap)} - Notes Review & Job Reports` : 'Daily Review & Lab Job Report Completion', category: 'study', subjectId: nightWrap?.id || null },
          { id: `${dayKey}-18`, start: '22:30', end: '23:00', title: 'Wind Down & Bedtime Prep', category: 'personal', subjectId: null },
          { id: `${dayKey}-19`, start: '23:00', end: '05:00', title: 'Sleep & Recovery', category: 'sleep', subjectId: null }
        ];
      } else {
        // 2nd Shift (Day: College 13:30 – 18:00)
        const mDrill = getPriorityReferredOrAcademic();
        const mCore = getNextAcademic();
        const mPractical = getNextSkill();
        const mReport = getNextAcademic();
        const p1 = getNextAcademic();
        const p2 = getNextAcademic();
        const p3 = getNextAcademic();
        const pLab = getNextAcademic();
        const p6 = getNextAcademic();
        const eveningReview = getPriorityReferredOrAcademic();

        generatedRoutine[dayKey] = [
          { id: `${dayKey}-1`, start: '05:00', end: '05:30', title: 'Wake Up & Fresh Up', category: 'personal', subjectId: null },
          { id: `${dayKey}-2`, start: '05:30', end: '06:30', title: mDrill ? `${subLabel(mDrill)} - Morning Revision Drill` : 'Morning Mathematical / Core Study', category: 'study', subjectId: mDrill?.id || null },
          { id: `${dayKey}-3`, start: '06:30', end: '07:00', title: 'Breakfast & Tea Break', category: 'meal', subjectId: null },
          { id: `${dayKey}-4`, start: '07:00', end: '08:30', title: mCore ? `${subLabel(mCore)} - Core Theory & Exercises` : 'Major Subject Deep Study', category: 'study', subjectId: mCore?.id || null },
          { id: `${dayKey}-5`, start: '08:30', end: '09:45', title: mPractical ? `${subLabel(mPractical)} - Hands-on Practice` : 'Engineering Skill & Practical Coding', category: 'skill', subjectId: mPractical?.id || null },
          { id: `${dayKey}-6`, start: '09:45', end: '10:45', title: mReport ? `${subLabel(mReport)} - Lab Report & Job Card Prep` : 'Practical Lab Note / Job Report Prep', category: 'study', subjectId: mReport?.id || null },
          { id: `${dayKey}-7`, start: '10:45', end: '11:45', title: 'Shower & Freshen Up', category: 'personal', subjectId: null },
          { id: `${dayKey}-8`, start: '11:45', end: '12:30', title: 'Lunch & Relaxed Midday Break', category: 'meal', subjectId: null },
          { id: `${dayKey}-9`, start: '12:30', end: '13:30', title: 'Transit to Polytechnic Campus', category: 'commute', subjectId: null },
          { id: `${dayKey}-10`, start: '13:30', end: '14:15', title: p1 ? `Period 1: ${subLabel(p1)} - Theory Lecture` : '2nd Shift Period 1: Academic Lecture', category: 'college', subjectId: p1?.id || null },
          { id: `${dayKey}-11`, start: '14:15', end: '15:00', title: p2 ? `Period 2: ${subLabel(p2)} - Class Lecture` : '2nd Shift Period 2: Class Lecture', category: 'college', subjectId: p2?.id || null },
          { id: `${dayKey}-12`, start: '15:00', end: '15:45', title: p3 ? `Period 3: ${subLabel(p3)} - Class Discussion` : '2nd Shift Period 3: Academic Discussion', category: 'college', subjectId: p3?.id || null },
          { id: `${dayKey}-13`, start: '15:45', end: '16:15', title: 'Asr Prayer & Campus Tiffin Break', category: 'meal', subjectId: null },
          { id: `${dayKey}-14`, start: '16:15', end: '17:45', title: pLab ? `Period 4 & 5: ${subLabel(pLab)} (Practical Lab)` : 'Period 4 & 5: 2nd Shift Workshop / Lab Practical', category: 'college', subjectId: pLab?.id || null },
          { id: `${dayKey}-15`, start: '17:45', end: '18:00', title: p6 ? `Period 6: ${subLabel(p6)} - Wrap-up` : 'Period 6: Daily Class Wrap-up', category: 'college', subjectId: p6?.id || null },
          { id: `${dayKey}-16`, start: '18:00', end: '19:00', title: 'Return, Freshen up & Evening Snacks', category: 'personal', subjectId: null },
          { id: `${dayKey}-17`, start: '19:00', end: '20:30', title: eveningReview ? `${subLabel(eveningReview)} - Today Lecture Review` : 'Today Class Review & Notes Revision', category: 'study', subjectId: eveningReview?.id || null },
          { id: `${dayKey}-18`, start: '20:30', end: '21:30', title: 'Dinner & Social Break', category: 'meal', subjectId: null },
          { id: `${dayKey}-19`, start: '21:30', end: '23:00', title: 'Tomorrow Readiness & Wind Down', category: 'break', subjectId: null },
          { id: `${dayKey}-20`, start: '23:00', end: '05:00', title: 'Sleep & Recovery', category: 'sleep', subjectId: null }
        ];
      }
    } else {
      // Non-College Study Day (e.g. Dedicated Study Sprint)
      const s1 = getPriorityReferredOrAcademic();
      const s2 = getNextAcademic();
      const sk = getNextSkill();
      const s3 = getNextAcademic();

      generatedRoutine[dayKey] = [
        { id: `${dayKey}-1`, start: '05:00', end: '05:30', title: 'Wake Up & Fresh Up', category: 'personal', subjectId: null },
        { id: `${dayKey}-2`, start: '05:30', end: '07:00', title: s1 ? `${subLabel(s1)} - Deep Study Session` : 'Core Academic Revision', category: 'study', subjectId: s1?.id || null },
        { id: `${dayKey}-3`, start: '07:00', end: '07:45', title: 'Breakfast', category: 'meal', subjectId: null },
        { id: `${dayKey}-4`, start: '07:45', end: '09:30', title: s2 ? `${subLabel(s2)} - Problem Solving` : 'Secondary Subject Practice', category: 'study', subjectId: s2?.id || null },
        { id: `${dayKey}-5`, start: '09:30', end: '11:30', title: sk ? `${subLabel(sk)} - Practical Lab Sprint` : 'Practical Lab & Portfolio Sprint', category: 'skill', subjectId: sk?.id || null },
        { id: `${dayKey}-6`, start: '11:30', end: '13:00', title: 'Bath & Lunch', category: 'meal', subjectId: null },
        { id: `${dayKey}-7`, start: '13:00', end: '15:00', title: 'Afternoon Rest & Recharge Nap', category: 'break', subjectId: null },
        { id: `${dayKey}-8`, start: '15:00', end: '17:00', title: s3 ? `${subLabel(s3)} - Question Bank Analysis` : 'Tech Practice & Board Questions', category: 'study', subjectId: s3?.id || null },
        { id: `${dayKey}-9`, start: '17:00', end: '18:30', title: 'Fresh Air & Outdoor Activity', category: 'break', subjectId: null },
        { id: `${dayKey}-10`, start: '18:30', end: '20:30', title: 'Board Exam Model Test & Notes', category: 'study', subjectId: null },
        { id: `${dayKey}-11`, start: '20:30', end: '21:30', title: 'Dinner', category: 'meal', subjectId: null },
        { id: `${dayKey}-12`, start: '21:30', end: '23:00', title: 'Relaxation & Reading', category: 'break', subjectId: null },
        { id: `${dayKey}-13`, start: '23:00', end: '05:00', title: 'Sleep & Recovery', category: 'sleep', subjectId: null }
      ];
    }
  });

  return {
    subjects: allSubjects,
    weeklyRoutine: generatedRoutine
  };
}
