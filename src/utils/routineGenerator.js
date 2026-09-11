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
        code: skill.code,
        color: skill.color,
        icon: skill.icon,
        isSkill: true
      });
    }
  });

  // Helper to pick subjects sequentially or round-robin
  let subIndex = 0;
  const getNextSubject = () => {
    if (allSubjects.length === 0) return null;
    const s = allSubjects[subIndex % allSubjects.length];
    subIndex++;
    return s;
  };

  const getAcademicSubject = () => {
    const academics = allSubjects.filter((s) => !s.isSkill);
    if (academics.length === 0) return getNextSubject();
    const s = academics[subIndex % academics.length];
    subIndex++;
    return s;
  };

  const getSkillSubject = () => {
    const skills = allSubjects.filter((s) => s.isSkill);
    if (skills.length > 0) {
      return skills[Math.floor(Math.random() * skills.length)];
    }
    return getNextSubject();
  };

  const days = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'];
  const generatedRoutine = {};

  days.forEach((dayKey) => {
    const isCollegeDay = collegeDays.includes(dayKey);
    const isFriday = dayKey === 'fri';

    if (isFriday) {
      // Friday: Universal Weekend / Jummah / Coding & Rest
      const skill1 = getSkillSubject();
      const acad1 = getAcademicSubject();
      generatedRoutine[dayKey] = [
        { id: `${dayKey}-1`, start: '05:30', end: '06:30', title: 'Morning Walk, Fresh up & Light Reading', category: 'personal', subjectId: null },
        { id: `${dayKey}-2`, start: '06:30', end: '07:30', title: 'Breakfast & Relaxed Morning', category: 'meal', subjectId: null },
        { id: `${dayKey}-3`, start: '07:30', end: '09:30', title: acad1 ? `${acad1.name} (Deep Problem Solving)` : 'Weekly Core Theory Review', category: 'study', subjectId: acad1?.id || null },
        { id: `${dayKey}-4`, start: '09:30', end: '11:30', title: skill1 ? `${skill1.name} (Hands-on Project Lab)` : 'Practical Skill Development', category: 'skill', subjectId: skill1?.id || null },
        { id: `${dayKey}-5`, start: '11:30', end: '14:00', title: 'Bath, Jummah Prayer & Friday Lunch', category: 'personal', subjectId: null },
        { id: `${dayKey}-6`, start: '14:00', end: '15:30', title: 'Midday Nap & Relaxation', category: 'break', subjectId: null },
        { id: `${dayKey}-7`, start: '15:30', end: '18:00', title: 'Outdoor Sports, Hangout & Fresh Air', category: 'break', subjectId: null },
        { id: `${dayKey}-8`, start: '18:00', end: '19:30', title: 'Weekly Assessment & Notebook Clean-up', category: 'study', subjectId: null },
        { id: `${dayKey}-9`, start: '19:30', end: '21:00', title: 'Tech Innovation / Portfolio / Projects', category: 'skill', subjectId: null },
        { id: `${dayKey}-10`, start: '21:00', end: '22:00', title: 'Family Dinner & Leisure', category: 'meal', subjectId: null },
        { id: `${dayKey}-11`, start: '22:00', end: '23:00', title: 'Weekly Plan & Bedtime Prep', category: 'personal', subjectId: null },
        { id: `${dayKey}-12`, start: '23:00', end: '05:30', title: 'Sleep & Recovery', category: 'sleep', subjectId: null }
      ];
    } else if (isCollegeDay) {
      if (shift === 'morning') {
        // 1st Shift (Morning: College 08:00 – 13:15)
        const c1 = getAcademicSubject();
        const c2 = getAcademicSubject();
        const c3 = getAcademicSubject();
        const afternoonSkill = getSkillSubject();
        const eveningStudy = getAcademicSubject();

        generatedRoutine[dayKey] = [
          { id: `${dayKey}-1`, start: '05:00', end: '05:30', title: 'Wake Up & Fresh Up', category: 'personal', subjectId: null },
          { id: `${dayKey}-2`, start: '05:30', end: '06:30', title: c1 ? `Quick Review: ${c1.name}` : 'Early Morning Formula & Notes Revision', category: 'study', subjectId: c1?.id || null },
          { id: `${dayKey}-3`, start: '06:30', end: '07:15', title: 'Breakfast & College Prep', category: 'meal', subjectId: null },
          { id: `${dayKey}-4`, start: '07:15', end: '08:00', title: 'Transit to Polytechnic Campus', category: 'commute', subjectId: null },
          { id: `${dayKey}-5`, start: '08:00', end: '09:45', title: c1 ? `Polytechnic Class: ${c1.name}` : '1st Shift Morning Period 1 & 2', category: 'college', subjectId: c1?.id || null },
          { id: `${dayKey}-6`, start: '09:45', end: '11:30', title: c2 ? `Polytechnic Lab/Class: ${c2.name}` : '1st Shift Period 3 & 4 (Lab Session)', category: 'college', subjectId: c2?.id || null },
          { id: `${dayKey}-7`, start: '11:30', end: '13:15', title: c3 ? `Polytechnic Class: ${c3.name}` : '1st Shift Period 5 & 6', category: 'college', subjectId: c3?.id || null },
          { id: `${dayKey}-8`, start: '13:15', end: '14:15', title: 'Return to Hostel, Lunch & Dhuhr Prayer', category: 'meal', subjectId: null },
          { id: `${dayKey}-9`, start: '14:15', end: '16:00', title: afternoonSkill ? `${afternoonSkill.name} (Deep Practical Focus)` : 'Practical Skill & Coding Lab', category: 'skill', subjectId: afternoonSkill?.id || null },
          { id: `${dayKey}-10`, start: '16:00', end: '17:30', title: 'Recreation, Tea & Outdoor Refreshment', category: 'break', subjectId: null },
          { id: `${dayKey}-11`, start: '17:30', end: '19:30', title: eveningStudy ? `Engineering Core Study: ${eveningStudy.name}` : 'Core Subject Self-Study', category: 'study', subjectId: eveningStudy?.id || null },
          { id: `${dayKey}-12`, start: '19:30', end: '20:30', title: 'Homework, Practical Files & Job Cards', category: 'study', subjectId: null },
          { id: `${dayKey}-13`, start: '20:30', end: '21:30', title: 'Dinner & Social Time', category: 'meal', subjectId: null },
          { id: `${dayKey}-14`, start: '21:30', end: '22:30', title: 'Daily Wrap-up & Tomorrow Preparation', category: 'personal', subjectId: null },
          { id: `${dayKey}-15`, start: '22:30', end: '05:00', title: 'Sleep & Recovery', category: 'sleep', subjectId: null }
        ];
      } else {
        // 2nd Shift (Day: College 13:30 – 18:00)
        const morningStudy1 = getAcademicSubject();
        const morningStudy2 = getAcademicSubject();
        const morningSkill = getSkillSubject();
        const c1 = getAcademicSubject();
        const c2 = getAcademicSubject();
        const eveningStudy = getAcademicSubject();

        generatedRoutine[dayKey] = [
          { id: `${dayKey}-1`, start: '05:00', end: '05:30', title: 'Wake Up & Fresh Up', category: 'personal', subjectId: null },
          { id: `${dayKey}-2`, start: '05:30', end: '06:30', title: morningStudy1 ? `Morning Focus: ${morningStudy1.name}` : 'Morning Mathematical / Core Study', category: 'study', subjectId: morningStudy1?.id || null },
          { id: `${dayKey}-3`, start: '06:30', end: '07:00', title: 'Breakfast & Tea Break', category: 'meal', subjectId: null },
          { id: `${dayKey}-4`, start: '07:00', end: '08:30', title: morningStudy2 ? `Core Subject: ${morningStudy2.name}` : 'Major Subject Deep Study', category: 'study', subjectId: morningStudy2?.id || null },
          { id: `${dayKey}-5`, start: '08:30', end: '09:45', title: morningSkill ? `Skill Practice: ${morningSkill.name}` : 'Engineering Skill & Practical Coding', category: 'skill', subjectId: morningSkill?.id || null },
          { id: `${dayKey}-6`, start: '09:45', end: '10:45', title: 'Practical Lab Note / Job Report Prep', category: 'study', subjectId: null },
          { id: `${dayKey}-7`, start: '10:45', end: '11:45', title: 'Shower & Freshen Up', category: 'personal', subjectId: null },
          { id: `${dayKey}-8`, start: '11:45', end: '12:30', title: 'Lunch & Relaxed Midday Break', category: 'meal', subjectId: null },
          { id: `${dayKey}-9`, start: '12:30', end: '13:30', title: 'Transit to Campus / Buffer Time', category: 'commute', subjectId: null },
          { id: `${dayKey}-10`, start: '13:30', end: '15:45', title: c1 ? `Polytechnic Classes & Labs (${c1.name})` : '2nd Shift Academic Classes', category: 'college', subjectId: c1?.id || null },
          { id: `${dayKey}-11`, start: '15:45', end: '18:00', title: c2 ? `Polytechnic Lab & Workshop (${c2.name})` : '2nd Shift Workshop / Lab Practical', category: 'college', subjectId: c2?.id || null },
          { id: `${dayKey}-12`, start: '18:00', end: '19:00', title: 'Return, Freshen up & Evening Snacks', category: 'personal', subjectId: null },
          { id: `${dayKey}-13`, start: '19:00', end: '20:30', title: eveningStudy ? `College Class Review: ${eveningStudy.name}` : 'Today Class Review & Notes Revision', category: 'study', subjectId: eveningStudy?.id || null },
          { id: `${dayKey}-14`, start: '20:30', end: '21:30', title: 'Dinner & Social Break', category: 'meal', subjectId: null },
          { id: `${dayKey}-15`, start: '21:30', end: '23:00', title: 'Tomorrow Readiness & Wind Down', category: 'break', subjectId: null },
          { id: `${dayKey}-16`, start: '23:00', end: '05:00', title: 'Sleep & Recovery', category: 'sleep', subjectId: null }
        ];
      }
    } else {
      // Non-College Study Day (e.g. Saturday if college is 5-days, or dedicated sprint day)
      const s1 = getAcademicSubject();
      const s2 = getAcademicSubject();
      const sk = getSkillSubject();

      generatedRoutine[dayKey] = [
        { id: `${dayKey}-1`, start: '05:00', end: '05:30', title: 'Wake Up & Fresh Up', category: 'personal', subjectId: null },
        { id: `${dayKey}-2`, start: '05:30', end: '07:00', title: s1 ? `Deep Study Session: ${s1.name}` : 'Core Academic Revision', category: 'study', subjectId: s1?.id || null },
        { id: `${dayKey}-3`, start: '07:00', end: '07:45', title: 'Breakfast', category: 'meal', subjectId: null },
        { id: `${dayKey}-4`, start: '07:45', end: '09:30', title: s2 ? `Problem Solving: ${s2.name}` : 'Secondary Subject Practice', category: 'study', subjectId: s2?.id || null },
        { id: `${dayKey}-5`, start: '09:30', end: '11:30', title: sk ? `Skill Accelerator: ${sk.name}` : 'Practical Lab & Portfolio Sprint', category: 'skill', subjectId: sk?.id || null },
        { id: `${dayKey}-6`, start: '11:30', end: '13:00', title: 'Bath & Lunch', category: 'meal', subjectId: null },
        { id: `${dayKey}-7`, start: '13:00', end: '15:00', title: 'Afternoon Rest & Recharge Nap', category: 'break', subjectId: null },
        { id: `${dayKey}-8`, start: '15:00', end: '17:00', title: 'Tech Practice & Code/Design Session', category: 'skill', subjectId: null },
        { id: `${dayKey}-9`, start: '17:00', end: '18:30', title: 'Fresh Air & Outdoor Activity', category: 'break', subjectId: null },
        { id: `${dayKey}-10`, start: '18:30', end: '20:30', title: 'Board Exam Question Analysis', category: 'study', subjectId: null },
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
