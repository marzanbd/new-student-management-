// Comprehensive Polytechnic Data for Bangladesh Technical Education Board (BTEB)

export const POLYTECHNIC_INSTITUTES = [
  'Dhaka Polytechnic Institute',
  'Chittagong Polytechnic Institute',
  'Rajshahi Polytechnic Institute',
  'Khulna Polytechnic Institute',
  'Sylhet Polytechnic Institute',
  'Rangpur Polytechnic Institute',
  'Barisal Polytechnic Institute',
  'Mymensingh Polytechnic Institute',
  'Comilla Polytechnic Institute',
  'Feni Polytechnic Institute',
  'Bogra Polytechnic Institute',
  'Pabna Polytechnic Institute',
  'Dinajpur Polytechnic Institute',
  'Faridpur Polytechnic Institute',
  'Jessore Polytechnic Institute',
  'Kushtia Polytechnic Institute',
  'Tangail Polytechnic Institute',
  'Sirajganj Polytechnic Institute',
  'Sherpur Polytechnic Institute',
  'Brahmanbaria Polytechnic Institute',
  'Chandpur Polytechnic Institute',
  'Cox\'s Bazar Polytechnic Institute',
  'Lakshmipur Polytechnic Institute',
  'Noakhali Polytechnic Institute',
  'Kishoreganj Polytechnic Institute',
  'Munshiganj Polytechnic Institute',
  'Narsingdi Polytechnic Institute',
  'Gopalganj Polytechnic Institute',
  'Shariatpur Polytechnic Institute',
  'Madaripur Polytechnic Institute',
  'Satkhira Polytechnic Institute',
  'Jhenaidah Polytechnic Institute',
  'Magura Polytechnic Institute',
  'Meherpur Polytechnic Institute',
  'Chuadanga Polytechnic Institute',
  'Natore Polytechnic Institute',
  'Naogaon Polytechnic Institute',
  'Joypurhat Polytechnic Institute',
  'Chapai Nawabganj Polytechnic Institute',
  'Gaibandha Polytechnic Institute',
  'Kurigram Polytechnic Institute',
  'Lalmonirhat Polytechnic Institute',
  'Nilphamari Polytechnic Institute',
  'Panchagarh Polytechnic Institute',
  'Thakurgaon Polytechnic Institute',
  'Habiganj Polytechnic Institute',
  'Moulvibazar Polytechnic Institute',
  'Sunamganj Polytechnic Institute',
  'Patuakhali Polytechnic Institute',
  'Bhola Polytechnic Institute',
  'Barguna Polytechnic Institute',
  'Jhalokati Polytechnic Institute',
  'Dhaka Mohila Polytechnic Institute',
  'Chittagong Mohila Polytechnic Institute',
  'Rajshahi Mohila Polytechnic Institute',
  'Khulna Mohila Polytechnic Institute',
  'Bangladesh Institute of Glass & Ceramics',
  'Graphic Arts Institute',
  'Bangladesh Survey Institute',
  'Feni Computer Institute',
  'Other / Private Polytechnic'
];

export const POLYTECHNIC_TECHNOLOGIES = [
  { id: 'cst', name: 'Computer Science & Technology (CST) - Code: 85', shortName: 'Computer (CST)', code: '85' },
  { id: 'civil', name: 'Civil Technology - Code: 64', shortName: 'Civil', code: '64' },
  { id: 'electrical', name: 'Electrical Technology - Code: 67', shortName: 'Electrical', code: '67' },
  { id: 'mechanical', name: 'Mechanical Technology - Code: 70', shortName: 'Mechanical', code: '70' },
  { id: 'electronics', name: 'Electronics Technology - Code: 68', shortName: 'Electronics', code: '68' },
  { id: 'power', name: 'Power Technology - Code: 71', shortName: 'Power', code: '71' },
  { id: 'automobile', name: 'Automobile Technology - Code: 62', shortName: 'Automobile', code: '62' },
  { id: 'architecture', name: 'Architecture Technology - Code: 61', shortName: 'Architecture', code: '61' },
  { id: 'telecom', name: 'Telecommunication Technology - Code: 94', shortName: 'Telecom', code: '94' },
  { id: 'textile', name: 'Textile Engineering - Code: 11', shortName: 'Textile', code: '11' },
  { id: 'food', name: 'Food Technology - Code: 69', shortName: 'Food', code: '69' },
  { id: 'chemical', name: 'Chemical Technology - Code: 63', shortName: 'Chemical', code: '63' },
  { id: 'environmental', name: 'Environmental Technology - Code: 90', shortName: 'Environmental', code: '90' },
  { id: 'rac', name: 'Refrigeration & Air Conditioning (RAC) - Code: 72', shortName: 'RAC', code: '72' },
  { id: 'electro_medical', name: 'Electro-Medical Technology - Code: 86', shortName: 'Electro-Medical', code: '86' },
  { id: 'mechatronics', name: 'Mechatronics Technology - Code: 92', shortName: 'Mechatronics', code: '92' },
  { id: 'other', name: 'Other / General Engineering - Code: GEN', shortName: 'General', code: 'GEN' }
];

export const SEMESTERS = [
  '1st Semester',
  '2nd Semester',
  '3rd Semester',
  '4th Semester',
  '5th Semester',
  '6th Semester',
  '7th Semester',
  '8th Semester (Industrial Attachment)'
];

export const SHIFTS = [
  {
    id: 'morning',
    name: '1st Shift (Morning)',
    classTimeRange: '08:00 AM – 01:15 PM',
    description: 'Classes in the morning. Afternoon & evening dedicated for self-study and practical skill development.',
    collegeStart: '08:00',
    collegeEnd: '13:15'
  },
  {
    id: 'day',
    name: '2nd Shift (Day / Afternoon)',
    classTimeRange: '01:30 PM – 06:00 PM',
    description: 'Morning dedicated for self-study. Classes in the afternoon, followed by evening review.',
    collegeStart: '13:30',
    collegeEnd: '18:00'
  }
];

// Optional Skill Badges for Polytechnic students to add to their routine
export const POPULAR_SKILLS = [
  { id: 'java', name: 'Java Programming', code: 'JAVA', color: '#8b5cf6', icon: '☕' },
  { id: 'python', name: 'Python Practice', code: 'PYTHON', color: '#14b8a6', icon: '🐍' },
  { id: 'web', name: 'Web Development (HTML/CSS/JS/React)', code: 'WEB', color: '#a855f7', icon: '🌐' },
  { id: 'autocad', name: 'AutoCAD / Engineering Drawing', code: 'CAD', color: '#f59e0b', icon: '📐' },
  { id: 'arduino', name: 'Arduino / Embedded Systems', code: 'EMBED', color: '#06b6d4', icon: '🤖' },
  { id: 'n8n', name: 'n8n Automation & Workflows', code: 'N8N', color: '#f97316', icon: '⚡' },
  { id: 'dsa', name: 'Data Structures & Algorithms', code: 'DSA', color: '#3b82f6', icon: '🧩' },
  { id: 'english', name: 'Spoken English & Communication', code: 'ENG', color: '#10b981', icon: '🗣️' },
  { id: 'circuit', name: 'Circuit Simulation & Proteus', code: 'CIRC', color: '#ec4899', icon: '⚡' },
  { id: 'freelance', name: 'Freelancing & Tech Projects', code: 'WORK', color: '#6366f1', icon: '💼' }
];
