// Comprehensive BTEB (Bangladesh Technical Education Board) Curriculum Subject Matrix
// Used as smart suggestions when students select their department and semester.
// Students can freely keep, delete, rename, or add custom/referred subjects!

export const BTEB_CURRICULUM = {
  // Computer Science & Technology (CST)
  cst: {
    '1st Semester': [
      { name: 'Engineering Drawing', code: '61011', color: '#f59e0b', icon: '📐' },
      { name: 'Basic Electricity', code: '66711', color: '#eab308', icon: '⚡' },
      { name: 'Mathematics 1', code: '65911', color: '#f43f5e', icon: '∫' },
      { name: 'Physics 1', code: '65912', color: '#06b6d4', icon: '⚛️' },
      { name: 'Bangla', code: '65711', color: '#10b981', icon: '🇧🇩' },
      { name: 'Physical Education & Life Skills', code: '65812', color: '#8b5cf6', icon: '🏃' }
    ],
    '2nd Semester': [
      { name: 'Python Programming', code: '66621', color: '#14b8a6', icon: '🐍' },
      { name: 'Electronic Engineering Fundamentals', code: '66822', color: '#06b6d4', icon: '🔌' },
      { name: 'Mathematics 2', code: '65921', color: '#f43f5e', icon: '∫' },
      { name: 'Physics 2', code: '65922', color: '#3b82f6', icon: '⚛️' },
      { name: 'English', code: '65712', color: '#8b5cf6', icon: '🗣️' },
      { name: 'Computer Application', code: '66611', color: '#a855f7', icon: '💻' }
    ],
    '3rd Semester': [
      { name: 'Data Structures & Algorithms (DSA)', code: '66631', color: '#3b82f6', icon: '🧩' },
      { name: 'Digital Electronics 1', code: '66831', color: '#06b6d4', icon: '⚡' },
      { name: 'Electrical Circuits & Machines', code: '66731', color: '#eab308', icon: '⚙️' },
      { name: 'Mathematics 3', code: '65931', color: '#f43f5e', icon: '∫' },
      { name: 'Chemistry', code: '65913', color: '#10b981', icon: '🧪' },
      { name: 'Social Science', code: '65811', color: '#f97316', icon: '🌍' }
    ],
    '4th Semester': [
      { name: 'Java Programming', code: '66641', color: '#8b5cf6', icon: '☕' },
      { name: 'Data Communication', code: '66644', color: '#06b6d4', icon: '📡' },
      { name: 'Digital Electronics 2', code: '66842', color: '#3b82f6', icon: '⚡' },
      { name: 'Operating System & IT Support', code: '66642', color: '#14b8a6', icon: '🖥️' },
      { name: 'Web Design & Development 1', code: '66643', color: '#a855f7', icon: '🌐' },
      { name: 'Environmental Studies', code: '69054', color: '#10b981', icon: '🌱' },
      { name: 'Business Communication', code: '65841', color: '#f97316', icon: '💼' }
    ],
    '5th Semester': [
      { name: 'Microprocessor & Microcontroller', code: '66651', color: '#06b6d4', icon: '🤖' },
      { name: 'Database Management Systems (DBMS)', code: '66652', color: '#3b82f6', icon: '🗄️' },
      { name: 'Computer Architecture & Organization', code: '66653', color: '#8b5cf6', icon: '💻' },
      { name: 'Web Development 2 (Backend)', code: '66654', color: '#a855f7', icon: '🌐' },
      { name: 'Operating System 2', code: '66655', color: '#14b8a6', icon: '⚙️' },
      { name: 'Accounting Theory & Practice', code: '65851', color: '#f59e0b', icon: '📊' }
    ],
    '6th Semester': [
      { name: 'Computer Network & Routing', code: '66661', color: '#06b6d4', icon: '🌐' },
      { name: 'System Analysis & Design', code: '66662', color: '#3b82f6', icon: '📐' },
      { name: 'Mobile Application Development', code: '66663', color: '#10b981', icon: '📱' },
      { name: 'Network Security & Cyber Law', code: '66664', color: '#f43f5e', icon: '🛡️' },
      { name: 'E-Commerce & CMS', code: '66665', color: '#f97316', icon: '🛒' },
      { name: 'Industrial Management', code: '65852', color: '#8b5cf6', icon: '🏭' }
    ],
    '7th Semester': [
      { name: 'Network Administration & Server Mgmt', code: '66671', color: '#06b6d4', icon: '🖥️' },
      { name: 'Software Engineering', code: '66672', color: '#3b82f6', icon: '🏗️' },
      { name: 'Cloud Computing & DevOps', code: '66673', color: '#a855f7', icon: '☁️' },
      { name: 'Artificial Intelligence & Machine Learning', code: '66674', color: '#10b981', icon: '🧠' },
      { name: 'Project Work / Capstone', code: '66675', color: '#f59e0b', icon: '🚀' },
      { name: 'Innovation & Entrepreneurship', code: '65853', color: '#f43f5e', icon: '💡' }
    ],
    '8th Semester (Industrial Attachment)': [
      { name: 'Industrial Attachment (Internship)', code: '66681', color: '#10b981', icon: '🏭' },
      { name: 'Comprehensive Viva & Defense', code: '66682', color: '#8b5cf6', icon: '🎓' }
    ]
  },

  // Civil Technology
  civil: {
    '1st Semester': [
      { name: 'Civil Engineering Drawing 1', code: '66411', color: '#f59e0b', icon: '📐' },
      { name: 'Engineering Materials', code: '66412', color: '#f97316', icon: '🧱' },
      { name: 'Mathematics 1', code: '65911', color: '#f43f5e', icon: '∫' },
      { name: 'Physics 1', code: '65912', color: '#06b6d4', icon: '⚛️' },
      { name: 'Bangla', code: '65711', color: '#10b981', icon: '🇧🇩' }
    ],
    '2nd Semester': [
      { name: 'Civil Engineering Drawing 2', code: '66421', color: '#f59e0b', icon: '📐' },
      { name: 'Surveying 1', code: '66422', color: '#10b981', icon: '🔭' },
      { name: 'Mathematics 2', code: '65921', color: '#f43f5e', icon: '∫' },
      { name: 'Physics 2', code: '65922', color: '#06b6d4', icon: '⚛️' },
      { name: 'English', code: '65712', color: '#8b5cf6', icon: '🗣️' }
    ],
    '3rd Semester': [
      { name: 'Surveying 2', code: '66431', color: '#10b981', icon: '🔭' },
      { name: 'Construction Materials & Tech', code: '66432', color: '#f97316', icon: '🏗️' },
      { name: 'Structural Mechanics', code: '66433', color: '#3b82f6', icon: '🏛️' },
      { name: 'Mathematics 3', code: '65931', color: '#f43f5e', icon: '∫' },
      { name: 'Chemistry', code: '65913', color: '#06b6d4', icon: '🧪' }
    ],
    '4th Semester': [
      { name: 'Structural Mechanics 2', code: '66441', color: '#3b82f6', icon: '🏛️' },
      { name: 'Estimating & Costing 1', code: '66442', color: '#f59e0b', icon: '📋' },
      { name: 'Surveying 3 / Leveling', code: '66443', color: '#10b981', icon: '🔭' },
      { name: 'Geotechnical Engineering', code: '66444', color: '#f97316', icon: '⛰️' },
      { name: 'Environmental Studies', code: '69054', color: '#14b8a6', icon: '🌱' }
    ],
    '5th Semester': [
      { name: 'Design of Structure 1 (RCC)', code: '66451', color: '#3b82f6', icon: '🏗️' },
      { name: 'Hydraulics & Water Resources', code: '66452', color: '#06b6d4', icon: '💧' },
      { name: 'Transportation Engineering 1', code: '66453', color: '#8b5cf6', icon: '🛣️' },
      { name: 'Estimating & Costing 2', code: '66454', color: '#f59e0b', icon: '📋' }
    ],
    '6th Semester': [
      { name: 'Design of Structure 2 (Steel & RCC)', code: '66461', color: '#3b82f6', icon: '🏗️' },
      { name: 'Transportation Engineering 2 (Highway)', code: '66462', color: '#8b5cf6', icon: '🛣️' },
      { name: 'Foundation Engineering', code: '66463', color: '#f97316', icon: '🏛️' },
      { name: 'Environmental Engineering', code: '66464', color: '#10b981', icon: '🌍' }
    ],
    '7th Semester': [
      { name: 'Construction Management & Law', code: '66471', color: '#f59e0b', icon: '⚖️' },
      { name: 'Sanitary & Water Supply Engineering', code: '66472', color: '#06b6d4', icon: '🚿' },
      { name: 'Civil Engineering Project', code: '66473', color: '#10b981', icon: '📐' }
    ],
    '8th Semester (Industrial Attachment)': [
      { name: 'Industrial Attachment (Site Internship)', code: '66481', color: '#10b981', icon: '🏗️' },
      { name: 'Comprehensive Defense & Viva', code: '66482', color: '#8b5cf6', icon: '🎓' }
    ]
  },

  // Electrical Technology
  electrical: {
    '1st Semester': [
      { name: 'Electrical Engineering Drawing', code: '66711', color: '#f59e0b', icon: '📐' },
      { name: 'Basic Electricity & Circuits', code: '66712', color: '#eab308', icon: '⚡' },
      { name: 'Mathematics 1', code: '65911', color: '#f43f5e', icon: '∫' },
      { name: 'Physics 1', code: '65912', color: '#06b6d4', icon: '⚛️' },
      { name: 'Bangla', code: '65711', color: '#10b981', icon: '🇧🇩' }
    ],
    '2nd Semester': [
      { name: 'Electrical Circuits 1', code: '66721', color: '#eab308', icon: '⚡' },
      { name: 'Electrical Appliances', code: '66722', color: '#f97316', icon: '🔌' },
      { name: 'Mathematics 2', code: '65921', color: '#f43f5e', icon: '∫' },
      { name: 'Physics 2', code: '65922', color: '#06b6d4', icon: '⚛️' },
      { name: 'English', code: '65712', color: '#8b5cf6', icon: '🗣️' }
    ],
    '3rd Semester': [
      { name: 'Electrical Machines 1', code: '66731', color: '#06b6d4', icon: '⚙️' },
      { name: 'Electronics 1', code: '66831', color: '#3b82f6', icon: '💡' },
      { name: 'Mathematics 3', code: '65931', color: '#f43f5e', icon: '∫' },
      { name: 'Chemistry', code: '65913', color: '#10b981', icon: '🧪' }
    ],
    '4th Semester': [
      { name: 'Electrical Circuits 2 (AC Circuits)', code: '66741', color: '#eab308', icon: '⚡' },
      { name: 'Electrical Appliances & Repair', code: '66742', color: '#f97316', icon: '🔌' },
      { name: 'DC Machines & Transformers', code: '66743', color: '#06b6d4', icon: '⚙️' },
      { name: 'Industrial Electronics', code: '66842', color: '#8b5cf6', icon: '💡' },
      { name: 'Business Communication', code: '65841', color: '#10b981', icon: '💼' }
    ],
    '5th Semester': [
      { name: 'AC Machines 1', code: '66751', color: '#06b6d4', icon: '⚙️' },
      { name: 'Generation of Electrical Power', code: '66752', color: '#eab308', icon: '⚡' },
      { name: 'Microcontroller & Applications', code: '66851', color: '#3b82f6', icon: '🤖' }
    ],
    '6th Semester': [
      { name: 'Transmission & Distribution of Power', code: '66761', color: '#eab308', icon: '⚡' },
      { name: 'Switchgear & Protection', code: '66762', color: '#f43f5e', icon: '🛡️' },
      { name: 'AC Machines 2', code: '66763', color: '#06b6d4', icon: '⚙️' }
    ],
    '7th Semester': [
      { name: 'Electrical Installation & Estimation', code: '66771', color: '#f59e0b', icon: '📋' },
      { name: 'Power Plant Engineering', code: '66772', color: '#eab308', icon: '🏭' },
      { name: 'Electrical Project Work', code: '66773', color: '#10b981', icon: '💡' }
    ],
    '8th Semester (Industrial Attachment)': [
      { name: 'Industrial Attachment (Substation / Grid)', code: '66781', color: '#10b981', icon: '🏭' },
      { name: 'Defense & Viva', code: '66782', color: '#8b5cf6', icon: '🎓' }
    ]
  },

  // Mechanical Technology
  mechanical: {
    '1st Semester': [
      { name: 'Mechanical Engineering Drawing', code: '67011', color: '#f59e0b', icon: '📐' },
      { name: 'Basic Workshop Practice', code: '67012', color: '#f97316', icon: '🔧' },
      { name: 'Mathematics 1', code: '65911', color: '#f43f5e', icon: '∫' },
      { name: 'Physics 1', code: '65912', color: '#06b6d4', icon: '⚛️' }
    ],
    '4th Semester': [
      { name: 'Thermodynamics & Heat Engines', code: '67041', color: '#f43f5e', icon: '🔥' },
      { name: 'Mechanics of Materials', code: '67042', color: '#3b82f6', icon: '⚙️' },
      { name: 'Machine Shop Practice 2', code: '67043', color: '#f97316', icon: '🔧' },
      { name: 'Foundry & Welding Technology', code: '67044', color: '#eab308', icon: '🛡️' }
    ]
  }
};

/**
 * Get recommended subjects based on technology and semester.
 * Returns default engineering subjects if specific department/semester is not indexed.
 */
export function getRecommendedSubjects(technologyId = 'cst', semester = '4th Semester') {
  const techKey = (technologyId || 'cst').toLowerCase();
  const deptData = BTEB_CURRICULUM[techKey] || BTEB_CURRICULUM['cst'];

  if (deptData && deptData[semester]) {
    return deptData[semester].map((s, idx) => ({
      id: `sub-bteb-${Date.now()}-${idx}`,
      name: s.name,
      code: s.code,
      color: s.color,
      icon: s.icon,
      isReferred: false
    }));
  }

  // Fallback default engineering modules
  return [
    { id: `sub-bteb-${Date.now()}-1`, name: 'Core Engineering Mathematics', code: 'MATH', color: '#f43f5e', icon: '∫', isReferred: false },
    { id: `sub-bteb-${Date.now()}-2`, name: 'Departmental Major Theory', code: 'MAJOR-1', color: '#8b5cf6', icon: '📘', isReferred: false },
    { id: `sub-bteb-${Date.now()}-3`, name: 'Specialized Engineering Lab & Workshop', code: 'LAB-1', color: '#06b6d4', icon: '🔬', isReferred: false },
    { id: `sub-bteb-${Date.now()}-4`, name: 'Applied Engineering Technology', code: 'ENG-TECH', color: '#f97316', icon: '⚙️', isReferred: false },
    { id: `sub-bteb-${Date.now()}-5`, name: 'Technical Drawing / Computing Practice', code: 'PRACT', color: '#10b981', icon: '💻', isReferred: false }
  ];
}
