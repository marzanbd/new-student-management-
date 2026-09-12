// Comprehensive BTEB (Bangladesh Technical Education Board) Probidhan-2022 Curriculum Matrix
// 17 Technologies with official technology codes and authentic 5-digit course codes across Semesters 1-8.

export const BTEB_TECHNOLOGY_REGISTRY = [
  { id: 'cst', name: 'Computer Science & Technology', shortName: 'Computer (CST)', code: '85', oldCode: '66' },
  { id: 'civil', name: 'Civil Technology', shortName: 'Civil', code: '64' },
  { id: 'electrical', name: 'Electrical Technology', shortName: 'Electrical', code: '67' },
  { id: 'mechanical', name: 'Mechanical Technology', shortName: 'Mechanical', code: '70' },
  { id: 'electronics', name: 'Electronics Technology', shortName: 'Electronics', code: '68' },
  { id: 'power', name: 'Power Technology', shortName: 'Power', code: '71' },
  { id: 'automobile', name: 'Automobile Technology', shortName: 'Automobile', code: '62' },
  { id: 'architecture', name: 'Architecture Technology', shortName: 'Architecture', code: '61' },
  { id: 'telecom', name: 'Telecommunication Technology', shortName: 'Telecom', code: '94' },
  { id: 'textile', name: 'Textile Engineering', shortName: 'Textile', code: '11' },
  { id: 'food', name: 'Food Technology', shortName: 'Food', code: '69' },
  { id: 'chemical', name: 'Chemical Technology', shortName: 'Chemical', code: '63' },
  { id: 'environmental', name: 'Environmental Technology', shortName: 'Environmental', code: '90' },
  { id: 'rac', name: 'Refrigeration & Air Conditioning (RAC)', shortName: 'RAC', code: '72' },
  { id: 'electro_medical', name: 'Electro-Medical Technology', shortName: 'Electro-Medical', code: '86' },
  { id: 'mechatronics', name: 'Mechatronics Technology', shortName: 'Mechatronics', code: '92' },
  { id: 'other', name: 'Other / General Engineering', shortName: 'General', code: 'GEN' }
];

export const BTEB_CURRICULUM = {
  // 1. Computer Science & Technology (CST) - Tech Code: 85 / 66
  cst: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '28511', name: 'Computer Office Application', color: '#8b5cf6', icon: '💻' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25812', name: 'Physical Education & Life Skills Development', color: '#a855f7', icon: '🏃' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '28521', name: 'Python Programming', color: '#10b981', icon: '🐍' },
      { code: '28522', name: 'Computer Graphics Design-I', color: '#ec4899', icon: '🎨' },
      { code: '26811', name: 'Basic Electronics', color: '#06b6d4', icon: '🔌' }
    ],
    '3rd Semester': [
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '28531', name: 'Application Development Using Python', color: '#10b981', icon: '🐍' },
      { code: '28532', name: 'Computer Graphics Design-II', color: '#ec4899', icon: '🎨' },
      { code: '28533', name: 'IT Support Services', color: '#3b82f6', icon: '🖥️' },
      { code: '26831', name: 'Digital Electronics-I', color: '#eab308', icon: '⚡' }
    ],
    '4th Semester': [
      { code: '25831', name: 'Business Communication', color: '#f97316', icon: '💼' },
      { code: '28541', name: 'Java Programming', color: '#8b5cf6', icon: '☕' },
      { code: '28542', name: 'Data Structure & Algorithm', color: '#3b82f6', icon: '🧩' },
      { code: '28543', name: 'Computer Peripherals & Interfacing', color: '#14b8a6', icon: '🔌' },
      { code: '28544', name: 'Web Design & Development-I', color: '#a855f7', icon: '🌐' },
      { code: '26841', name: 'Digital Electronics-II', color: '#06b6d4', icon: '⚡' },
      { code: '29041', name: 'Environmental Studies', color: '#10b981', icon: '🌱' }
    ],
    '5th Semester': [
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '28551', name: 'Application Development Using Java', color: '#8b5cf6', icon: '☕' },
      { code: '28552', name: 'Web Design & Development-II', color: '#a855f7', icon: '🌐' },
      { code: '28553', name: 'Computer Architecture & Microprocessor', color: '#06b6d4', icon: '🤖' },
      { code: '28554', name: 'Data Communication', color: '#3b82f6', icon: '📡' },
      { code: '28555', name: 'Operating System', color: '#14b8a6', icon: '🖥️' },
      { code: '28556', name: 'Project Work-I', color: '#ec4899', icon: '🚀' }
    ],
    '6th Semester': [
      { code: '25851', name: 'Principles of Marketing', color: '#f97316', icon: '📈' },
      { code: '25852', name: 'Industrial Management', color: '#8b5cf6', icon: '🏭' },
      { code: '28561', name: 'Database Management System', color: '#3b82f6', icon: '🗄️' },
      { code: '28562', name: 'Computer Networking', color: '#06b6d4', icon: '🌐' },
      { code: '28563', name: 'Sensor & IoT System', color: '#eab308', icon: '📡' },
      { code: '28564', name: 'Microcontroller Based System Design & Development', color: '#14b8a6', icon: '🤖' },
      { code: '28565', name: 'Surveillance Security System', color: '#f43f5e', icon: '🛡️' },
      { code: '28566', name: 'Web Development Project', color: '#a855f7', icon: '💻' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '28571', name: 'Digital Marketing Technique', color: '#ec4899', icon: '📱' },
      { code: '28572', name: 'Network Administration & Services', color: '#3b82f6', icon: '🖥️' },
      { code: '28573', name: 'Cyber Security & Ethics', color: '#f43f5e', icon: '🛡️' },
      { code: '28574', name: 'Apps Development Project', color: '#10b981', icon: '📲' },
      { code: '28575', name: 'Multimedia & Animation', color: '#8b5cf6', icon: '🎬' },
      { code: '28576', name: 'Project Work-II', color: '#06b6d4', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '28581', name: 'Industrial Attachment / Training', color: '#10b981', icon: '🏭' }
    ]
  },

  // 2. Civil Technology - Tech Code: 64
  civil: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '26411', name: 'Civil Engineering Materials', color: '#eab308', icon: '🧱' },
      { code: '26711', name: 'Basic Electricity', color: '#06b6d4', icon: '⚡' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25812', name: 'Physical Education & Life Skills Development', color: '#a855f7', icon: '🏃' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '26421', name: 'Civil Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '26811', name: 'Basic Electronics', color: '#8b5cf6', icon: '🔌' },
      { code: '27011', name: 'Basic Workshop Practice', color: '#f97316', icon: '🔧' }
    ],
    '3rd Semester': [
      { code: '25831', name: 'Business Communication', color: '#f97316', icon: '💼' },
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '26431', name: 'Structural Mechanics', color: '#3b82f6', icon: '🏛️' },
      { code: '26432', name: 'Surveying-I', color: '#10b981', icon: '🔭' },
      { code: '26433', name: 'Construction Process-I', color: '#eab308', icon: '🏗️' },
      { code: '28511', name: 'Computer Office Application', color: '#8b5cf6', icon: '💻' }
    ],
    '4th Semester': [
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '26441', name: 'Construction Process-II', color: '#eab308', icon: '🏗️' },
      { code: '26442', name: 'Estimating & Costing-I', color: '#3b82f6', icon: '📋' },
      { code: '26443', name: 'Civil CAD-I', color: '#8b5cf6', icon: '📐' },
      { code: '26444', name: 'Surveying-II', color: '#10b981', icon: '🔭' },
      { code: '26445', name: 'Geotechnical Engineering', color: '#f97316', icon: '⛰️' },
      { code: '26446', name: 'Hydrology', color: '#06b6d4', icon: '💧' },
      { code: '26521', name: 'Wood Workshop Practice', color: '#d97706', icon: '🪵' }
    ],
    '5th Semester': [
      { code: '25852', name: 'Industrial Management', color: '#8b5cf6', icon: '🏭' },
      { code: '26451', name: 'Foundation Engineering', color: '#f97316', icon: '🏛️' },
      { code: '26452', name: 'Civil CAD-II', color: '#f59e0b', icon: '📐' },
      { code: '26453', name: 'Surveying-III', color: '#10b981', icon: '🔭' },
      { code: '26454', name: 'Theory of Structure', color: '#3b82f6', icon: '🏗️' },
      { code: '26455', name: 'Water Supply Engineering', color: '#06b6d4', icon: '🚿' },
      { code: '26456', name: 'Hydraulics', color: '#14b8a6', icon: '💧' }
    ],
    '6th Semester': [
      { code: '26461', name: 'Water Resources Engineering', color: '#06b6d4', icon: '🌊' },
      { code: '26462', name: 'Advance Surveying', color: '#10b981', icon: '🔭' },
      { code: '26463', name: 'Transportation Engineering-I', color: '#8b5cf6', icon: '🛣️' },
      { code: '26464', name: 'Design of Structure-I', color: '#3b82f6', icon: '🏛️' },
      { code: '28861', name: 'Advanced Construction', color: '#eab308', icon: '🏗️' },
      { code: '28863', name: 'Steel Structures', color: '#64748b', icon: '🔩' },
      { code: '29041', name: 'Environmental Studies', color: '#14b8a6', icon: '🌱' }
    ],
    '7th Semester': [
      { code: '25851', name: 'Principles of Marketing', color: '#f97316', icon: '📈' },
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '26471', name: 'Civil Engineering Project', color: '#10b981', icon: '🚀' },
      { code: '26472', name: 'Sanitary Engineering', color: '#06b6d4', icon: '🚿' },
      { code: '26473', name: 'Transportation Engineering-II', color: '#8b5cf6', icon: '🛣️' },
      { code: '26474', name: 'Design of Structure-II', color: '#3b82f6', icon: '🏛️' },
      { code: '26475', name: 'Estimating & Costing-II', color: '#f59e0b', icon: '📋' },
      { code: '28871', name: 'Construction Management & Documentation', color: '#64748b', icon: '📄' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '26481', name: 'Industrial Attachment & Project Presentation', color: '#10b981', icon: '🏗️' }
    ]
  },

  // 3. Electrical Technology - Tech Code: 67
  electrical: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25812', name: 'Physical Education & Life Skills Development', color: '#a855f7', icon: '🏃' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' },
      { code: '26712', name: 'Electrical Engineering Materials', color: '#f97316', icon: '🔌' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '26721', name: 'Electrical Circuits-I', color: '#eab308', icon: '⚡' },
      { code: '26722', name: 'Electrical Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '26811', name: 'Basic Electronics', color: '#8b5cf6', icon: '🔌' }
    ],
    '3rd Semester': [
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '26731', name: 'Electrical Circuits-II', color: '#eab308', icon: '⚡' },
      { code: '26732', name: 'Advanced Electricity', color: '#f97316', icon: '🔋' },
      { code: '26733', name: 'Electrical Engineering Drawing (Advanced)', color: '#f59e0b', icon: '📐' },
      { code: '25811', name: 'Social Science', color: '#3b82f6', icon: '🌍' }
    ],
    '4th Semester': [
      { code: '25831', name: 'Business Communication', color: '#f97316', icon: '💼' },
      { code: '26741', name: 'Electrical Installation, Planning & Estimating', color: '#f59e0b', icon: '📋' },
      { code: '26742', name: 'DC Machines', color: '#06b6d4', icon: '⚙️' },
      { code: '26845', name: 'Industrial Electronics', color: '#8b5cf6', icon: '💡' },
      { code: '27044', name: 'Applied Mechanics', color: '#3b82f6', icon: '🔧' },
      { code: '28511', name: 'Computer Office Application', color: '#10b981', icon: '💻' }
    ],
    '5th Semester': [
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '26751', name: 'Electrical & Electronic Measurement-I', color: '#06b6d4', icon: '📟' },
      { code: '26752', name: 'Generation of Electrical Power', color: '#eab308', icon: '🏭' },
      { code: '26753', name: 'Renewable Energy', color: '#10b981', icon: '☀️' },
      { code: '26856', name: 'Digital Electronics & Microprocessor', color: '#8b5cf6', icon: '🤖' },
      { code: '29041', name: 'Environmental Studies', color: '#14b8a6', icon: '🌱' }
    ],
    '6th Semester': [
      { code: '28567', name: 'Programming in C', color: '#3b82f6', icon: '💻' },
      { code: '26761', name: 'AC Machine-I', color: '#06b6d4', icon: '⚙️' },
      { code: '26762', name: 'Transmission and Distribution of Electrical Power-I', color: '#eab308', icon: '⚡' },
      { code: '26763', name: 'Electrical & Electronic Measurements-II', color: '#f59e0b', icon: '📟' },
      { code: '26842', name: 'Communication Engineering', color: '#8b5cf6', icon: '📡' },
      { code: '29041', name: 'Environmental Studies', color: '#10b981', icon: '🌱' }
    ],
    '7th Semester': [
      { code: '25831', name: 'Business Communication', color: '#f97316', icon: '💼' },
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '26771', name: 'AC Machine-II', color: '#06b6d4', icon: '⚙️' },
      { code: '26772', name: 'Transmission and Distribution of Electrical Power-II', color: '#eab308', icon: '⚡' },
      { code: '26773', name: 'Switch Gear and Protection', color: '#f43f5e', icon: '🛡️' },
      { code: '26774', name: 'Electrical Engineering Project', color: '#10b981', icon: '🚀' },
      { code: '26875', name: 'Automation Engineering & PLC', color: '#8b5cf6', icon: '🤖' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '26781', name: 'Industrial Attachment', color: '#10b981', icon: '🏭' }
    ]
  },

  // 4. Mechanical Technology - Tech Code: 70
  mechanical: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25812', name: 'Physical Education & Life Skills Development', color: '#a855f7', icon: '🏃' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' },
      { code: '27011', name: 'Basic Workshop Practice', color: '#f97316', icon: '🔧' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '26811', name: 'Basic Electronics', color: '#8b5cf6', icon: '🔌' },
      { code: '27012', name: 'Machine Shop Practice-I', color: '#f97316', icon: '⚙️' },
      { code: '27021', name: 'Mechanical Engineering Drawing', color: '#f59e0b', icon: '📐' }
    ],
    '3rd Semester': [
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25831', name: 'Business Communication', color: '#3b82f6', icon: '💼' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '27031', name: 'Mechanical Engineering Materials', color: '#64748b', icon: '🧱' },
      { code: '28511', name: 'Computer Office Application', color: '#8b5cf6', icon: '💻' }
    ],
    '4th Semester': [
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '26811', name: 'Advanced Electronics', color: '#8b5cf6', icon: '🔌' },
      { code: '27041', name: 'Engineering Mechanics', color: '#3b82f6', icon: '⚙️' },
      { code: '27042', name: 'Machine Shop Practice-III', color: '#f97316', icon: '🔧' }
    ],
    '5th Semester': [
      { code: '25852', name: 'Industrial Management', color: '#8b5cf6', icon: '🏭' },
      { code: '27051', name: 'Fluid Mechanics & Machineries', color: '#06b6d4', icon: '💧' },
      { code: '27052', name: 'Mechanical Estimating & Costing', color: '#f59e0b', icon: '📋' },
      { code: '27053', name: 'Advanced Welding-I', color: '#f97316', icon: '🔥' },
      { code: '27054', name: 'Foundry & Pattern Making', color: '#64748b', icon: '⚙️' },
      { code: '27055', name: 'Manufacturing Process', color: '#3b82f6', icon: '🏭' },
      { code: '28567', name: 'Programming in C', color: '#10b981', icon: '💻' }
    ],
    '6th Semester': [
      { code: '25851', name: 'Principles of Marketing', color: '#f97316', icon: '📈' },
      { code: '26211', name: 'Automobile Fundamentals', color: '#06b6d4', icon: '🚗' },
      { code: '27061', name: 'Strength of Materials', color: '#3b82f6', icon: '🔩' },
      { code: '27062', name: 'Mechanical Measurement & Metrology', color: '#f59e0b', icon: '📏' },
      { code: '27063', name: 'CAD & CAM', color: '#8b5cf6', icon: '🖥️' },
      { code: '27064', name: 'Advanced Welding-II', color: '#f97316', icon: '🔥' },
      { code: '27065', name: 'Plant Engineering & Maintenance', color: '#10b981', icon: '🏭' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '27071', name: 'Design of Machine Elements', color: '#3b82f6', icon: '⚙️' },
      { code: '27072', name: 'Tool Design', color: '#64748b', icon: '📐' },
      { code: '27073', name: 'Heat Treatment of Metal', color: '#f43f5e', icon: '🔥' },
      { code: '27074', name: 'Mechanical Engineering Project', color: '#10b981', icon: '🚀' },
      { code: '27075', name: 'Production Planning & Control', color: '#8b5cf6', icon: '📊' },
      { code: '29231', name: 'Mechatronics & PLC', color: '#06b6d4', icon: '🤖' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '27081', name: 'Industrial Attachment + Project Presentation', color: '#10b981', icon: '🏭' }
    ]
  },

  // 5. Electronics Technology - Tech Code: 68
  electronics: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' },
      { code: '26811', name: 'Basic Electronics', color: '#8b5cf6', icon: '🔌' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25812', name: 'Physical Education', color: '#a855f7', icon: '🏃' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '26721', name: 'Electrical Circuits-I', color: '#eab308', icon: '⚡' },
      { code: '26821', name: 'Electronic Devices and Circuits', color: '#06b6d4', icon: '💡' }
    ],
    '3rd Semester': [
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '26831', name: 'Advanced Electronic Devices & Circuits', color: '#8b5cf6', icon: '💡' },
      { code: '26832', name: 'Power Electronics / PCB Design', color: '#eab308', icon: '⚡' }
    ],
    '4th Semester': [
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '26741', name: 'Electrical Installation Planning', color: '#06b6d4', icon: '📋' },
      { code: '26841', name: 'Digital Electronics', color: '#3b82f6', icon: '⚡' },
      { code: '26842', name: 'Communication Engineering', color: '#8b5cf6', icon: '📡' },
      { code: '26845', name: 'Industrial Electronics', color: '#f97316', icon: '🏭' }
    ],
    '5th Semester': [
      { code: '26851', name: 'Television & Video Engineering', color: '#8b5cf6', icon: '📺' },
      { code: '26852', name: 'Electronic Measuring Instruments', color: '#f59e0b', icon: '📟' },
      { code: '26853', name: 'Advanced Digital Electronics', color: '#3b82f6', icon: '⚡' },
      { code: '29041', name: 'Environmental Studies', color: '#10b981', icon: '🌱' }
    ],
    '6th Semester': [
      { code: '26861', name: 'Microprocessor & Interfacing', color: '#06b6d4', icon: '🤖' },
      { code: '26862', name: 'Instrumentation & Process Control', color: '#f97316', icon: '⚙️' },
      { code: '26863', name: 'Opto-Electronics & Fiber Optics', color: '#3b82f6', icon: '💡' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '26871', name: 'Biomedical Electronics', color: '#10b981', icon: '🩺' },
      { code: '26872', name: 'Electronics Engineering Project', color: '#8b5cf6', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '26881', name: 'Industrial Attachment', color: '#10b981', icon: '🏭' }
    ]
  },

  // 6. Power Technology - Tech Code: 71
  power: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '27111', name: 'Power Engineering Fundamentals', color: '#eab308', icon: '⚡' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' },
      { code: '27011', name: 'Basic Workshop Practice', color: '#f97316', icon: '🔧' },
      { code: '27121', name: 'Power Equipment Management & Safety', color: '#f43f5e', icon: '🛡️' },
      { code: '28511', name: 'Computer Office Application', color: '#8b5cf6', icon: '💻' }
    ],
    '3rd Semester': [
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '26811', name: 'Basic Electronics', color: '#8b5cf6', icon: '🔌' },
      { code: '27131', name: 'Engineering Thermodynamics', color: '#f43f5e', icon: '🔥' },
      { code: '27012', name: 'Machine Shop Practice-I', color: '#64748b', icon: '⚙️' }
    ],
    '4th Semester': [
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '27041', name: 'Engineering Mechanics', color: '#3b82f6', icon: '⚙️' },
      { code: '27043', name: 'Metallurgy', color: '#64748b', icon: '🧱' },
      { code: '27141', name: 'IC Engine Details', color: '#f43f5e', icon: '🚗' },
      { code: '27142', name: 'Fuels & Lubricants', color: '#eab308', icon: '🛢️' },
      { code: '26262', name: 'Suspension, Brake, Steering & Transmission', color: '#f97316', icon: '🚙' },
      { code: '28567', name: 'Programming in C', color: '#10b981', icon: '💻' }
    ],
    '5th Semester': [
      { code: '25831', name: 'Business Communication', color: '#f97316', icon: '💼' },
      { code: '25852', name: 'Industrial Management', color: '#8b5cf6', icon: '🏭' },
      { code: '26241', name: 'Automotive Body Building', color: '#3b82f6', icon: '🚗' },
      { code: '27051', name: 'Fluid Mechanics & Machineries', color: '#06b6d4', icon: '💧' },
      { code: '27151', name: 'Principle of Hybrid & Electric Vehicle', color: '#10b981', icon: '🔋' },
      { code: '27152', name: 'Power Plant Engineering', color: '#eab308', icon: '🏭' },
      { code: '27053', name: 'Advanced Welding-I', color: '#f43f5e', icon: '🔥' }
    ],
    '6th Semester': [
      { code: '26764', name: 'Transmission and Distribution of Electrical Power', color: '#eab308', icon: '⚡' },
      { code: '27061', name: 'Strength of Materials', color: '#3b82f6', icon: '🔩' },
      { code: '27062', name: 'Mechanical Measurement & Metrology', color: '#f59e0b', icon: '📏' },
      { code: '27065', name: 'Plant Engineering & Maintenance', color: '#8b5cf6', icon: '🏭' },
      { code: '27161', name: 'Engine Overhauling, Inspection & Testing', color: '#f43f5e', icon: '🔧' },
      { code: '29041', name: 'Environmental Studies', color: '#10b981', icon: '🌱' }
    ],
    '7th Semester': [
      { code: '25851', name: 'Principles of Marketing', color: '#f97316', icon: '📈' },
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '27071', name: 'Design of Machine Elements', color: '#3b82f6', icon: '⚙️' },
      { code: '27073', name: 'Heat Treatment of Metal', color: '#f43f5e', icon: '🔥' },
      { code: '27171', name: 'Service Station Operation & Estimating', color: '#64748b', icon: '📋' },
      { code: '27172', name: 'Hybrid & Electric Vehicle / Automotive Electricity', color: '#10b981', icon: '🚗' },
      { code: '27173', name: 'Power Engineering Project', color: '#8b5cf6', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '27181', name: 'Industrial Attachment', color: '#10b981', icon: '🏭' }
    ]
  },

  // 7. Automobile Technology - Tech Code: 62
  automobile: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '26211', name: 'Automobile Fundamentals', color: '#f97316', icon: '🚗' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '26221', name: 'Automotive Engine System-I', color: '#f43f5e', icon: '🔧' },
      { code: '27011', name: 'Basic Workshop Practice', color: '#64748b', icon: '⚙️' },
      { code: '25812', name: 'Physical Education & Life Skills Development', color: '#a855f7', icon: '🏃' }
    ],
    '3rd Semester': [
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '26231', name: 'Automotive Engine System-II', color: '#f43f5e', icon: '🚗' },
      { code: '26811', name: 'Basic Electronics', color: '#8b5cf6', icon: '🔌' },
      { code: '27012', name: 'Machine Shop Practice-I', color: '#64748b', icon: '⚙️' },
      { code: '27022', name: 'Mechanical Engineering Materials', color: '#3b82f6', icon: '🧱' },
      { code: '28511', name: 'Computer Office Application', color: '#10b981', icon: '💻' }
    ],
    '4th Semester': [
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '26241', name: 'Automotive Body Building', color: '#3b82f6', icon: '🚙' },
      { code: '27041', name: 'Engineering Mechanics', color: '#06b6d4', icon: '⚙️' },
      { code: '27131', name: 'Engineering Thermodynamics', color: '#f43f5e', icon: '🔥' },
      { code: '27142', name: 'Fuels & Lubricants', color: '#eab308', icon: '🛢️' },
      { code: '27043', name: 'Metallurgy', color: '#64748b', icon: '🧱' },
      { code: '29041', name: 'Environmental Studies', color: '#10b981', icon: '🌱' }
    ],
    '5th Semester': [
      { code: '25852', name: 'Industrial Management', color: '#8b5cf6', icon: '🏭' },
      { code: '26251', name: 'Automobile Air-Conditioning', color: '#06b6d4', icon: '❄️' },
      { code: '26252', name: 'Advance Automotive Mechanisms', color: '#f97316', icon: '⚙️' },
      { code: '27051', name: 'Fluid Mechanics & Machineries', color: '#3b82f6', icon: '💧' },
      { code: '27052', name: 'Mechanical Estimating & Costing', color: '#f59e0b', icon: '📋' },
      { code: '27053', name: 'Advanced Welding-I', color: '#f43f5e', icon: '🔥' },
      { code: '27055', name: 'Manufacturing Process', color: '#10b981', icon: '🏭' }
    ],
    '6th Semester': [
      { code: '26261', name: 'Automotive Suspension, Brake & Steering', color: '#f43f5e', icon: '🚗' },
      { code: '26262', name: 'Automotive Electrical & Electronic System', color: '#eab308', icon: '⚡' },
      { code: '26263', name: 'Advanced Automotive Transmission', color: '#3b82f6', icon: '⚙️' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '26271', name: 'Vehicle Automation & Testing', color: '#10b981', icon: '🤖' },
      { code: '26272', name: 'Automobile Engineering Project', color: '#8b5cf6', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '26281', name: 'Industrial Attachment', color: '#10b981', icon: '🏭' }
    ]
  },

  // 8. Architecture Technology - Tech Code: 61
  architecture: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25812', name: 'Physical Education & Life Skills Development', color: '#a855f7', icon: '🏃' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '26111', name: 'Creativity and Concept Development', color: '#ec4899', icon: '🎨' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '26121', name: 'Architectural Design-I', color: '#f59e0b', icon: '🏛️' },
      { code: '26411', name: 'Civil Engineering Materials', color: '#64748b', icon: '🧱' },
      { code: '28511', name: 'Computer Office Application', color: '#8b5cf6', icon: '💻' }
    ],
    '3rd Semester': [
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '26131', name: 'Architectural Design-II', color: '#f59e0b', icon: '🏛️' },
      { code: '26132', name: 'Architectural Graphics', color: '#ec4899', icon: '🎨' },
      { code: '26133', name: 'Working Drawing-I', color: '#3b82f6', icon: '📐' },
      { code: '26134', name: 'Climatology', color: '#10b981', icon: '⛅' },
      { code: '26135', name: 'Computer Aided Drawing-I', color: '#8b5cf6', icon: '🖥️' }
    ],
    '4th Semester': [
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '26141', name: 'Architectural Design-III', color: '#3b82f6', icon: '🏛️' },
      { code: '26142', name: 'History of Architecture-I', color: '#d97706', icon: '📜' },
      { code: '26143', name: 'Working Drawing-II', color: '#06b6d4', icon: '📐' },
      { code: '26434', name: 'Basic Construction Process', color: '#eab308', icon: '🏗️' },
      { code: '26447', name: 'Basic Estimating & Costing', color: '#64748b', icon: '📋' }
    ],
    '5th Semester': [
      { code: '25831', name: 'Business Communication', color: '#f97316', icon: '💼' },
      { code: '26151', name: 'Architectural Design-IV', color: '#3b82f6', icon: '🏛️' },
      { code: '26152', name: 'History of Architecture-II', color: '#d97706', icon: '📜' },
      { code: '26153', name: 'Model Making', color: '#ec4899', icon: '✂️' },
      { code: '26154', name: 'Presentation and Visual Technique', color: '#8b5cf6', icon: '🎨' },
      { code: '26431', name: 'Structural Mechanics', color: '#06b6d4', icon: '⚙️' },
      { code: '26457', name: 'Water Supply and Sanitary Engineering', color: '#10b981', icon: '🚿' }
    ],
    '6th Semester': [
      { code: '26161', name: 'Architectural Design-V', color: '#3b82f6', icon: '🏛️' },
      { code: '26162', name: 'Landscape Architecture', color: '#10b981', icon: '🌳' },
      { code: '26163', name: 'Interior Design & Decoration', color: '#ec4899', icon: '🛋️' },
      { code: '26164', name: 'Computer 3D Rendering & Animation', color: '#8b5cf6', icon: '🖥️' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '26171', name: 'Urban Planning & Housing', color: '#06b6d4', icon: '🏙️' },
      { code: '26172', name: 'Architectural Project & Defense', color: '#10b981', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '26181', name: 'Industrial Attachment', color: '#10b981', icon: '🏛️' }
    ]
  },

  // 9. Telecommunication Technology - Tech Code: 94
  telecom: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' },
      { code: '29411', name: 'Basics of Telecommunication', color: '#8b5cf6', icon: '📡' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25812', name: 'Physical Education', color: '#a855f7', icon: '🏃' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '26721', name: 'Electrical Circuits-I', color: '#eab308', icon: '⚡' },
      { code: '26811', name: 'Basic Electronics', color: '#8b5cf6', icon: '🔌' }
    ],
    '3rd Semester': [
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '26731', name: 'Electrical Circuits-II', color: '#eab308', icon: '⚡' },
      { code: '26821', name: 'Electronic Devices and Circuits', color: '#06b6d4', icon: '💡' },
      { code: '28511', name: 'Computer Office Application', color: '#10b981', icon: '💻' },
      { code: '29431', name: 'Telecom Workshop and Outside Plant', color: '#f97316', icon: '🔧' }
    ],
    '4th Semester': [
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '26741', name: 'Electrical Installation, Planning & Estimating', color: '#64748b', icon: '📋' },
      { code: '26845', name: 'Digital Electronics', color: '#3b82f6', icon: '⚡' },
      { code: '29441', name: 'Radio and TV Engineering', color: '#8b5cf6', icon: '📻' },
      { code: '29442', name: 'IT Support and IoT Basics', color: '#10b981', icon: '🌐' },
      { code: '29443', name: 'Data Communications and Networking', color: '#06b6d4', icon: '📡' },
      { code: '28567', name: 'Programming in C', color: '#f43f5e', icon: '💻' }
    ],
    '5th Semester': [
      { code: '29451', name: 'Mobile Communication Systems', color: '#3b82f6', icon: '📱' },
      { code: '29452', name: 'Optical Fiber Communication', color: '#10b981', icon: '💡' },
      { code: '29453', name: 'Microwave Engineering', color: '#f59e0b', icon: '📡' }
    ],
    '6th Semester': [
      { code: '29461', name: 'Satellite Communication', color: '#06b6d4', icon: '🛰️' },
      { code: '29462', name: 'Wireless Network & Security', color: '#f43f5e', icon: '🛡️' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '29471', name: 'Telecommunication Project Work', color: '#8b5cf6', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '29481', name: 'Industrial Attachment', color: '#10b981', icon: '🏭' }
    ]
  },

  // 10. Textile Engineering - Tech Code: 11
  textile: {
    '1st Semester': [
      { code: '21111', name: 'General Textile Processing-I', color: '#ec4899', icon: '🧵' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25812', name: 'Physical Education & Life Skills Development', color: '#a855f7', icon: '🏃' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '25914', name: 'Chemistry-I', color: '#14b8a6', icon: '🧪' }
    ],
    '2nd Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '21121', name: 'General Textile Processing-II', color: '#ec4899', icon: '🧵' },
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '25924', name: 'Chemistry-II', color: '#14b8a6', icon: '🧪' }
    ],
    '3rd Semester': [
      { code: '21131', name: 'Natural Textile Fibre', color: '#10b981', icon: '🌱' },
      { code: '21132', name: 'Yarn Manufacturing-I', color: '#ec4899', icon: '🧵' },
      { code: '21231', name: 'Fabric Manufacturing-I', color: '#8b5cf6', icon: '👕' },
      { code: '25831', name: 'Business Communication', color: '#f97316', icon: '💼' },
      { code: '25916', name: 'Statistics', color: '#f59e0b', icon: '📊' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' },
      { code: '27011', name: 'Basic Workshop Practice', color: '#64748b', icon: '🔧' },
      { code: '28511', name: 'Computer Office Application', color: '#3b82f6', icon: '💻' }
    ],
    '4th Semester': [
      { code: '21141', name: 'Man Made Fibre & Filament', color: '#06b6d4', icon: '🧵' },
      { code: '21142', name: 'Yarn Manufacturing-II', color: '#ec4899', icon: '🧵' },
      { code: '21241', name: 'Fabric Manufacturing-II', color: '#8b5cf6', icon: '👕' },
      { code: '21341', name: 'Wet Processing-I', color: '#3b82f6', icon: '💧' },
      { code: '21342', name: 'Sustainability in Textile Industry', color: '#10b981', icon: '🌱' },
      { code: '21441', name: 'Apparel Manufacturing-I', color: '#f59e0b', icon: '👔' },
      { code: '26811', name: 'Basic Electronics', color: '#eab308', icon: '🔌' }
    ],
    '5th Semester': [
      { code: '21151', name: 'Textile Testing & Quality Control-I', color: '#f43f5e', icon: '🔬' },
      { code: '21251', name: 'Fabric Structure & Design', color: '#8b5cf6', icon: '👕' },
      { code: '21351', name: 'Wet Processing-II', color: '#06b6d4', icon: '💧' },
      { code: '21451', name: 'Apparel Manufacturing-II', color: '#f59e0b', icon: '👔' },
      { code: '21452', name: 'Compliance in Textile Industry', color: '#10b981', icon: '📋' },
      { code: '21861', name: 'General Maintenance & Utility Service', color: '#64748b', icon: '⚙️' }
    ],
    '6th Semester': [
      { code: '21161', name: 'Advanced Yarn & Fabric Testing', color: '#f43f5e', icon: '🔬' },
      { code: '21162', name: 'Textile Merchandising & Marketing', color: '#f97316', icon: '📈' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '21171', name: 'Textile Production Planning & Project', color: '#8b5cf6', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '21181', name: 'Industrial Training & Project', color: '#10b981', icon: '🏭' }
    ]
  },

  // 11. Food Technology - Tech Code: 69
  food: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25812', name: 'Physical Education', color: '#a855f7', icon: '🏃' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '26911', name: 'Food Engineering Fundamentals', color: '#eab308', icon: '🍲' },
      { code: '26912', name: 'Food Safety & Hygiene Management', color: '#10b981', icon: '🛡️' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' },
      { code: '26921', name: 'Food Science & Nutrition', color: '#10b981', icon: '🥗' },
      { code: '26922', name: 'Food Plant Layout & Design', color: '#f59e0b', icon: '🏭' },
      { code: '27011', name: 'Basic Workshop Practice', color: '#64748b', icon: '🔧' }
    ],
    '3rd Semester': [
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '26931', name: 'Catering Management', color: '#ec4899', icon: '🍽️' },
      { code: '26932', name: 'Food Industrial Chemistry', color: '#14b8a6', icon: '🧪' }
    ],
    '4th Semester': [
      { code: '25831', name: 'Business Communication', color: '#f97316', icon: '💼' },
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '26941', name: 'Food Microbiology-I', color: '#10b981', icon: '🔬' },
      { code: '26942', name: 'Food Preservation-I', color: '#06b6d4', icon: '🥫' },
      { code: '26943', name: 'Food Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '26944', name: 'Food Packaging', color: '#8b5cf6', icon: '📦' },
      { code: '26945', name: 'Dairy Products', color: '#eab308', icon: '🥛' },
      { code: '27041', name: 'Engineering Mechanics', color: '#3b82f6', icon: '⚙️' }
    ],
    '5th Semester': [
      { code: '25852', name: 'Industrial Management', color: '#8b5cf6', icon: '🏭' },
      { code: '26355', name: 'Refrigeration & Cold Storage', color: '#06b6d4', icon: '❄️' },
      { code: '26951', name: 'Food Microbiology-II', color: '#10b981', icon: '🔬' },
      { code: '26952', name: 'Food Preservation-II', color: '#3b82f6', icon: '🥫' },
      { code: '26953', name: 'Food Biotechnology', color: '#ec4899', icon: '🧬' },
      { code: '26954', name: 'Food & Beverage Products', color: '#f59e0b', icon: '🍹' },
      { code: '26955', name: 'Food Industrial Instrumentation & Process Control', color: '#64748b', icon: '📟' }
    ],
    '6th Semester': [
      { code: '26961', name: 'Food Engineering Operation-I', color: '#06b6d4', icon: '🍲' },
      { code: '26962', name: 'Bakery & Confectionery Technology', color: '#f59e0b', icon: '🍞' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '26971', name: 'Food Quality Control & Project', color: '#10b981', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '26981', name: 'Industrial Attachment', color: '#10b981', icon: '🏭' }
    ]
  },

  // 12. Chemical Technology - Tech Code: 63
  chemical: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25812', name: 'Physical Education', color: '#a855f7', icon: '🏃' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '26311', name: 'Chemical Engineering Fundamentals', color: '#eab308', icon: '⚗️' },
      { code: '26312', name: 'Safety in Chemical Industry', color: '#f43f5e', icon: '🛡️' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '26811', name: 'Basic Electronics', color: '#8b5cf6', icon: '🔌' },
      { code: '27011', name: 'Basic Workshop Practice', color: '#64748b', icon: '🔧' }
    ],
    '3rd Semester': [
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '26333', name: 'Chemical Engineering Materials', color: '#64748b', icon: '🧱' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' }
    ],
    '4th Semester': [
      { code: '25831', name: 'Business Communication', color: '#f97316', icon: '💼' },
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '26341', name: 'Chemical Engineering Operation-II', color: '#06b6d4', icon: '⚗️' },
      { code: '26342', name: 'Chemical Process Industries-I', color: '#8b5cf6', icon: '🏭' },
      { code: '26343', name: 'Oil, Fats & Waxes', color: '#eab308', icon: '🛢️' },
      { code: '26344', name: 'Analytical Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '27041', name: 'Engineering Mechanics', color: '#3b82f6', icon: '⚙️' },
      { code: '28511', name: 'Computer Office Application', color: '#10b981', icon: '💻' }
    ],
    '5th Semester': [
      { code: '25852', name: 'Industrial Management', color: '#8b5cf6', icon: '🏭' },
      { code: '26351', name: 'Chemical Engineering Operation-III', color: '#06b6d4', icon: '⚗️' },
      { code: '26355', name: 'Refrigeration & Cold Storage', color: '#10b981', icon: '❄️' }
    ],
    '6th Semester': [
      { code: '26361', name: 'Petroleum & Natural Gas Processing', color: '#f97316', icon: '⛽' },
      { code: '26362', name: 'Instrumental Analysis & Chemical Safety', color: '#f43f5e', icon: '🔬' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '26371', name: 'Chemical Engineering Plant Project', color: '#8b5cf6', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '26381', name: 'Industrial Attachment', color: '#10b981', icon: '🏭' }
    ]
  },

  // 13. Environmental Technology - Tech Code: 90
  environmental: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' },
      { code: '29011', name: 'Basic Environmental Engineering', color: '#10b981', icon: '🌱' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '26811', name: 'Basic Electronics', color: '#8b5cf6', icon: '🔌' }
    ],
    '3rd Semester': [
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' }
    ],
    '4th Semester': [
      { code: '29041', name: 'Water & Wastewater Treatment', color: '#06b6d4', icon: '💧' },
      { code: '29042', name: 'Environmental Microbiology', color: '#10b981', icon: '🔬' }
    ],
    '5th Semester': [
      { code: '29051', name: 'HSE & Environmental Legislation', color: '#f43f5e', icon: '⚖️' },
      { code: '29052', name: 'GIS & Remote Sensing Applications', color: '#8b5cf6', icon: '🗺️' }
    ],
    '6th Semester': [
      { code: '29061', name: 'Air Pollution Control & Solid Waste', color: '#f97316', icon: '🏭' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '29071', name: 'EIA, Disaster Management & Project', color: '#10b981', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '29081', name: 'Industrial Attachment', color: '#10b981', icon: '🏭' }
    ]
  },

  // 14. Refrigeration & Air Conditioning (RAC) - Tech Code: 72
  rac: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' },
      { code: '27211', name: 'RAC Fundamentals', color: '#06b6d4', icon: '❄️' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25812', name: 'Physical Education', color: '#a855f7', icon: '🏃' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '27021', name: 'Mechanical Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '27031', name: 'Mechanical Engineering Materials', color: '#64748b', icon: '🧱' }
    ],
    '3rd Semester': [
      { code: '25831', name: 'Business Communication', color: '#f97316', icon: '💼' },
      { code: '27231', name: 'Refrigeration Cycles & Components', color: '#06b6d4', icon: '❄️' }
    ],
    '4th Semester': [
      { code: '27241', name: 'Domestic Refrigeration & Air Conditioning', color: '#06b6d4', icon: '🏠' },
      { code: '27243', name: 'Cooling & Heating Load Calculation', color: '#f59e0b', icon: '🌡️' }
    ],
    '5th Semester': [
      { code: '27251', name: 'Heating Ventilation & Air Conditioning (HVAC)', color: '#06b6d4', icon: '🏢' },
      { code: '27252', name: 'Commercial & Industrial RAC', color: '#3b82f6', icon: '🏭' },
      { code: '27254', name: 'Commercial and Industrial Refrigeration', color: '#10b981', icon: '❄️' },
      { code: '28567', name: 'Programming in C', color: '#8b5cf6', icon: '💻' }
    ],
    '6th Semester': [
      { code: '27261', name: 'Advanced RAC & Cold Storage Plants', color: '#06b6d4', icon: '❄️' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '27271', name: 'RAC System Design, Installation & Project', color: '#10b981', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '27281', name: 'Industrial Attachment', color: '#10b981', icon: '🏭' }
    ]
  },

  // 15. Electro-Medical Technology - Tech Code: 86
  electro_medical: {
    '1st Semester': [
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25812', name: 'Physical Education & Life Skills Development', color: '#a855f7', icon: '🏃' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' },
      { code: '28611', name: 'Human Anatomy and Physiology', color: '#f43f5e', icon: '🫀' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '26721', name: 'Electrical Circuits-I', color: '#eab308', icon: '⚡' },
      { code: '26811', name: 'Basic Electronics', color: '#8b5cf6', icon: '🔌' },
      { code: '28621', name: 'Basic Biomedical Engineering', color: '#10b981', icon: '🩺' }
    ],
    '3rd Semester': [
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '28511', name: 'Computer Office Application', color: '#3b82f6', icon: '💻' }
    ],
    '4th Semester': [
      { code: '28641', name: 'Medical Transducers & Sensors', color: '#06b6d4', icon: '📟' },
      { code: '28642', name: 'Operating Room Equipment', color: '#f43f5e', icon: '🏥' },
      { code: '28643', name: 'Biomedical Signal Processing', color: '#8b5cf6', icon: '📈' },
      { code: '26845', name: 'Digital Electronics', color: '#eab308', icon: '⚡' }
    ],
    '5th Semester': [
      { code: '28651', name: 'Biomedical Instrumentation', color: '#3b82f6', icon: '🩺' },
      { code: '28652', name: 'Anesthesia & Respiratory Equipment', color: '#06b6d4', icon: '🫁' },
      { code: '28653', name: 'ICU Equipment & Medical Laser', color: '#f43f5e', icon: '💡' }
    ],
    '6th Semester': [
      { code: '28661', name: 'Medical Imaging & Radiology Equipment', color: '#8b5cf6', icon: '🩻' },
      { code: '28662', name: 'Hospital Management & Clinical Engineering', color: '#10b981', icon: '🏥' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '28671', name: 'Biomedical Engineering Project', color: '#10b981', icon: '🚀' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '28681', name: 'Hospital / Industrial Attachment', color: '#10b981', icon: '🏥' }
    ]
  },

  // 16. Mechatronics Technology - Tech Code: 92
  mechatronics: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25812', name: 'Physical Education & Life Skills Development', color: '#a855f7', icon: '🏃' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' },
      { code: '27011', name: 'Basic Workshop Practice', color: '#f97316', icon: '🔧' }
    ],
    '2nd Semester': [
      { code: '25721', name: 'Bangla-II', color: '#10b981', icon: '📖' },
      { code: '25722', name: 'English-II', color: '#3b82f6', icon: '🗣️' },
      { code: '25921', name: 'Mathematics-II', color: '#f43f5e', icon: '∫' },
      { code: '25922', name: 'Physics-II', color: '#06b6d4', icon: '⚛️' },
      { code: '26811', name: 'Basic Electronics', color: '#8b5cf6', icon: '🔌' },
      { code: '27012', name: 'Machine Shop Practice-I', color: '#64748b', icon: '⚙️' },
      { code: '27021', name: 'Mechanical Engineering Drawing', color: '#f59e0b', icon: '📐' }
    ],
    '3rd Semester': [
      { code: '25811', name: 'Social Science', color: '#f97316', icon: '🌍' },
      { code: '25831', name: 'Business Communication', color: '#3b82f6', icon: '💼' },
      { code: '25913', name: 'Chemistry', color: '#14b8a6', icon: '🧪' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '28511', name: 'Computer Office Application', color: '#10b981', icon: '💻' },
      { code: '26821', name: 'Electronic Devices and Circuits', color: '#06b6d4', icon: '💡' },
      { code: '27031', name: 'Mechanical Engineering Materials', color: '#64748b', icon: '🧱' },
      { code: '29232', name: 'Basic Mechatronics', color: '#8b5cf6', icon: '🤖' }
    ],
    '4th Semester': [
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '28567', name: 'Programming in C', color: '#3b82f6', icon: '💻' },
      { code: '27032', name: 'Machine Shop Practice-II', color: '#64748b', icon: '🔧' },
      { code: '27041', name: 'Engineering Mechanics', color: '#06b6d4', icon: '⚙️' },
      { code: '27131', name: 'Engineering Thermodynamics', color: '#f43f5e', icon: '🔥' },
      { code: '29041', name: 'Environmental Studies', color: '#10b981', icon: '🌱' },
      { code: '29241', name: 'Electrical Circuits & Machine', color: '#eab308', icon: '⚡' }
    ],
    '5th Semester': [
      { code: '25851', name: 'Principles of Marketing', color: '#f97316', icon: '📈' },
      { code: '25852', name: 'Industrial Management', color: '#8b5cf6', icon: '🏭' },
      { code: '26845', name: 'Digital Electronics', color: '#3b82f6', icon: '⚡' },
      { code: '27051', name: 'Fluid Mechanics & Machineries', color: '#06b6d4', icon: '💧' },
      { code: '27055', name: 'Manufacturing Process', color: '#64748b', icon: '🏭' },
      { code: '27152', name: 'Power Plant Engineering', color: '#eab308', icon: '⚡' },
      { code: '29251', name: 'Programmable Logic Controller', color: '#10b981', icon: '🤖' }
    ],
    '6th Semester': [
      { code: '26833', name: 'Industrial Electronics', color: '#f59e0b', icon: '⚡' },
      { code: '27061', name: 'Strength of Materials', color: '#3b82f6', icon: '🔩' },
      { code: '27062', name: 'Mechanical Measurement & Metrology', color: '#64748b', icon: '📏' },
      { code: '27063', name: 'CAD & CAM', color: '#8b5cf6', icon: '🖥️' },
      { code: '29261', name: 'Microprocessor & Microcontroller Applications', color: '#06b6d4', icon: '🤖' },
      { code: '29262', name: 'Instrumentation & Control System', color: '#10b981', icon: '📟' }
    ],
    '7th Semester': [
      { code: '25853', name: 'Innovation & Entrepreneurship', color: '#f59e0b', icon: '💡' },
      { code: '27071', name: 'Design of Machine Elements', color: '#3b82f6', icon: '⚙️' },
      { code: '27075', name: 'Production Planning & Control', color: '#64748b', icon: '📊' },
      { code: '27172', name: 'Automotive Electricity, Electronics & Communication System', color: '#eab308', icon: '🚗' },
      { code: '29271', name: 'Mechatronics Engineering Project', color: '#8b5cf6', icon: '🚀' },
      { code: '29272', name: 'Industrial Automation System Design', color: '#06b6d4', icon: '🏭' },
      { code: '29273', name: 'Networks & Communications', color: '#3b82f6', icon: '🌐' },
      { code: '29274', name: 'Robotics, Manufacture & Process Engineering', color: '#10b981', icon: '🤖' }
    ],
    '8th Semester (Industrial Attachment)': [
      { code: '29281', name: 'Industrial Attachment + Project Presentation', color: '#10b981', icon: '🏭' }
    ]
  },

  // 17. Other / General Engineering
  other: {
    '1st Semester': [
      { code: '21011', name: 'Engineering Drawing', color: '#f59e0b', icon: '📐' },
      { code: '25711', name: 'Bangla-I', color: '#10b981', icon: '📖' },
      { code: '25712', name: 'English-I', color: '#3b82f6', icon: '🗣️' },
      { code: '25911', name: 'Mathematics-I', color: '#f43f5e', icon: '∫' },
      { code: '25912', name: 'Physics-I', color: '#06b6d4', icon: '⚛️' },
      { code: '26711', name: 'Basic Electricity', color: '#eab308', icon: '⚡' }
    ],
    '4th Semester': [
      { code: '25841', name: 'Accounting', color: '#f59e0b', icon: '📊' },
      { code: '25931', name: 'Mathematics-III', color: '#f43f5e', icon: '∫' },
      { code: '27041', name: 'Engineering Mechanics', color: '#3b82f6', icon: '⚙️' },
      { code: '29041', name: 'Environmental Studies', color: '#10b981', icon: '🌱' }
    ]
  }
};

// Optional Skills for Polytechnic Students
export const BTEB_OPTIONAL_SKILLS = [
  { id: 'python', name: 'Python Programming', code: 'PY', color: '#14b8a6', icon: '🐍' },
  { id: 'web', name: 'Full-Stack Web Development', code: 'WEB', color: '#8b5cf6', icon: '🌐' },
  { id: 'java', name: 'Java & Object-Oriented Programming', code: 'JAVA', color: '#f43f5e', icon: '☕' },
  { id: 'autocad', name: 'AutoCAD / CAD-CAM Modeling', code: 'CAD', color: '#f59e0b', icon: '📐' },
  { id: 'arduino', name: 'Arduino, Embedded Systems & IoT', code: 'IOT', color: '#06b6d4', icon: '🤖' },
  { id: 'n8n', name: 'n8n AI Workflow Automation', code: 'N8N', color: '#f97316', icon: '⚡' },
  { id: 'dsa', name: 'Data Structures & Algorithms (DSA)', code: 'DSA', color: '#3b82f6', icon: '🧩' },
  { id: 'english', name: 'Professional English & Presentation', code: 'ENG', color: '#10b981', icon: '🗣️' },
  { id: 'circuit', name: 'PCB Design & Circuit Simulation', code: 'PCB', color: '#ec4899', icon: '🔌' },
  { id: 'freelance', name: 'Tech Freelancing & Project Portfolio', code: 'WORK', color: '#6366f1', icon: '💼' }
];

// Master aggregation map for BTEB course codes and titles
const subjectMap = new Map();

Object.entries(BTEB_CURRICULUM).forEach(([deptKey, semesters]) => {
  const deptObj = BTEB_TECHNOLOGY_REGISTRY.find((d) => d.id === deptKey);
  const deptLabel = deptObj?.shortName || deptKey.toUpperCase();

  Object.entries(semesters).forEach(([semName, subs]) => {
    subs.forEach((s) => {
      const key = `${s.code}-${s.name}`.toLowerCase();
      if (!subjectMap.has(key)) {
        subjectMap.set(key, {
          code: s.code,
          name: s.name,
          color: s.color,
          icon: s.icon,
          departments: new Set([deptLabel]),
          semesters: new Set([semName]),
          deptKeys: new Set([deptKey])
        });
      } else {
        const entry = subjectMap.get(key);
        entry.departments.add(deptLabel);
        entry.semesters.add(semName);
        entry.deptKeys.add(deptKey);
      }
    });
  });
});

export const ALL_BTEB_SUBJECTS_CATALOG = Array.from(subjectMap.values()).map((entry) => {
  const deptCount = entry.departments.size;
  const isCommonCode =
    entry.code.startsWith('257') || // Bangla, English
    entry.code.startsWith('258') || // Social Science, Accounting, Management, etc.
    entry.code.startsWith('259') || // Math, Physics, Chemistry
    entry.code === '21011' || // Engineering Drawing
    entry.code === '26711' || // Basic Electricity
    entry.code === '26811' || // Basic Electronics
    entry.code === '28511' || // Computer Office Application
    entry.code === '29041'; // Environmental Studies

  const isMultiDept = deptCount >= 2 || isCommonCode;
  const departmentName = isMultiDept ? 'Common / All Techs' : Array.from(entry.departments)[0];
  const semesterLabel = Array.from(entry.semesters).join(', ');

  return {
    code: entry.code,
    name: entry.name,
    color: entry.color,
    icon: entry.icon,
    isCommon: isMultiDept,
    departmentName,
    departmentId: isMultiDept ? 'common' : Array.from(entry.deptKeys)[0],
    semester: semesterLabel,
    availableDepartments: Array.from(entry.departments)
  };
});

/**
 * Get recommended subjects based on technology and semester.
 */
export function getRecommendedSubjects(technologyId = 'cst', semester = '4th Semester') {
  const techKey = (technologyId || 'cst').toLowerCase();
  const deptData = BTEB_CURRICULUM[techKey] || BTEB_CURRICULUM['cst'];

  if (deptData && deptData[semester]) {
    return deptData[semester].map((s, idx) => ({
      id: `sub-bteb-${s.code}-${idx}`,
      name: s.name,
      code: s.code,
      color: s.color,
      icon: s.icon,
      isReferred: false
    }));
  }

  return [
    { id: `sub-bteb-21011`, name: 'Engineering Drawing', code: '21011', color: '#f59e0b', icon: '📐', isReferred: false },
    { id: `sub-bteb-25911`, name: 'Mathematics-I', code: '25911', color: '#f43f5e', icon: '∫', isReferred: false },
    { id: `sub-bteb-26711`, name: 'Basic Electricity', code: '26711', color: '#eab308', icon: '⚡', isReferred: false },
    { id: `sub-bteb-25712`, name: 'English-I', code: '25712', color: '#3b82f6', icon: '🗣️', isReferred: false }
  ];
}

/**
 * Live search across the entire BTEB curriculum by code or title
 */
export function searchBtebSubjects(query) {
  if (!query || typeof query !== 'string' || query.trim().length === 0) {
    return [];
  }
  const clean = query.trim().toLowerCase();

  // Legacy 2016 code alias mapper (e.g. 66641 -> 28541, 65911 -> 25911)
  let altCode = '';
  if (/^666\d{2}$/.test(clean)) altCode = '285' + clean.slice(3);
  else if (/^659\d{2}$/.test(clean)) altCode = '259' + clean.slice(3);
  else if (/^658\d{2}$/.test(clean)) altCode = '258' + clean.slice(3);
  else if (/^657\d{2}$/.test(clean)) altCode = '257' + clean.slice(3);
  else if (/^667\d{2}$/.test(clean)) altCode = '267' + clean.slice(3);
  else if (/^668\d{2}$/.test(clean)) altCode = '268' + clean.slice(3);
  else if (/^670\d{2}$/.test(clean)) altCode = '270' + clean.slice(3);
  else if (/^664\d{2}$/.test(clean)) altCode = '264' + clean.slice(3);

  return ALL_BTEB_SUBJECTS_CATALOG.filter((s) => {
    const codeLow = s.code.toLowerCase();
    const nameLow = s.name.toLowerCase();
    const deptLow = s.departmentName.toLowerCase();

    return (
      codeLow.includes(clean) ||
      (altCode && codeLow.includes(altCode)) ||
      nameLow.includes(clean) ||
      deptLow.includes(clean)
    );
  })
    .sort((a, b) => {
      const aCodeExact = a.code.toLowerCase() === clean || (altCode && a.code.toLowerCase() === altCode);
      const bCodeExact = b.code.toLowerCase() === clean || (altCode && b.code.toLowerCase() === altCode);
      if (aCodeExact && !bCodeExact) return -1;
      if (!aCodeExact && bCodeExact) return 1;

      const aCodeStarts = a.code.toLowerCase().startsWith(clean) || (altCode && a.code.toLowerCase().startsWith(altCode));
      const bCodeStarts = b.code.toLowerCase().startsWith(clean) || (altCode && b.code.toLowerCase().startsWith(altCode));
      if (aCodeStarts && !bCodeStarts) return -1;
      if (!aCodeStarts && bCodeStarts) return 1;

      const aNameStarts = a.name.toLowerCase().startsWith(clean);
      const bNameStarts = b.name.toLowerCase().startsWith(clean);
      if (aNameStarts && !bNameStarts) return -1;
      if (!aNameStarts && bNameStarts) return 1;

      return 0;
    })
    .slice(0, 20);
}
