import { useState, useEffect, useRef } from 'react';
import { useRoutine } from '../context/useRoutine';
import { motion, AnimatePresence, useScroll, useSpring, useInView } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Sun,
  Moon,
  Check,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  ChevronDown,
  Clock,
  Star,
  Play,
  RotateCcw,
  Cloud,
  ShieldCheck,
  LogIn,
  UserPlus,
  LogOut,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  Building
} from 'lucide-react';
import {
  POLYTECHNIC_INSTITUTES,
  POLYTECHNIC_TECHNOLOGIES,
  SEMESTERS
} from '../data/polytechnicData';

// -------------------------------------------------------------
// Animated Counter for Scroll Metrics
// -------------------------------------------------------------
function AnimatedCounter({ target, suffix = '', duration = 1.6 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = parseInt(target, 10);
    if (isNaN(end)) return;
    const totalFrames = Math.round(duration * 60);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out cubic
      const current = Math.round(start + (end - start) * (1 - Math.pow(1 - progress, 3)));
      setCount(current);

      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(counter);
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="font-mono font-extrabold">
      {count}{suffix}
    </span>
  );
}

// -------------------------------------------------------------
// Main LandingPage Component
// -------------------------------------------------------------
export default function LandingPage({ onOpenAuth, onOpenGenerator }) {
  const { theme, setTheme, currentUser, logout, switchViewMode, login, googleLogin, signup } = useRoutine();

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // 1. Rotating Hero Department Titles
  const HERO_DEPARTMENTS = [
    { title: 'Computer Science & Technology (CST)', icon: '💻' },
    { title: 'Civil Engineering Technology', icon: '🏗️' },
    { title: 'Electrical Power & Electronics', icon: '⚡' },
    { title: 'Mechanical & Automobile Tech', icon: '⚙️' },
    { title: 'Architecture & Interior Design', icon: '📐' },
    { title: 'Electronics & Robotics Technology', icon: '🤖' }
  ];
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_DEPARTMENTS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [HERO_DEPARTMENTS.length]);

  // 2. Feature Carousel Slider State
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isSliderPaused, setIsSliderPaused] = useState(false);

  const featureSlides = [
    {
      id: 'shifts',
      tag: 'SHIFT-AWARE TIMETABLE ENGINE',
      badge: '1st & 2nd Shift Rhythms',
      title: 'Conflict-Free 1st & 2nd Shift Timetable Generator',
      description:
        'Bangladesh Polytechnic classes follow strict shifts. PolyRoutine dynamically structures your schedule around 1st Shift (Morning 08:00 AM – 01:15 PM) or 2nd Shift (Day 01:30 PM – 06:00 PM), preventing overlaps between college lectures, laboratory practicals, and self-study blocks.',
      metrics: '100% Conflict Free',
      color: 'from-emerald-500/20 to-teal-500/20'
    },
    {
      id: 'focus',
      tag: 'DEEP WORK ACCELERATOR',
      badge: '5 Hours Study Target',
      title: 'Built-in Pomodoro Focus Timer & Habit Analytics',
      description:
        'Eliminate procrastination with a circular distraction-free countdown timer. Log 25-minute deep focus sprints linked directly with your semester subjects, practical lab reports, and Math exercises toward your 5-hour daily study goal.',
      metrics: '5h Daily Target',
      color: 'from-indigo-500/20 to-purple-500/20'
    },
    {
      id: 'parser',
      tag: 'BLACKBOARD TO DIGITAL',
      badge: 'AI Notes Parser',
      title: 'Handwritten & Blackboard Notes Converter',
      description:
        'Don\'t waste time typing each slot manually. Paste rough notes written on the blackboard by your teacher. Our smart parser identifies subject titles and 5-digit BTEB course codes (e.g. Math-2 65921, OOP 66641) and compiles your complete weekly schedule.',
      metrics: 'Instant Parser',
      color: 'from-amber-500/20 to-orange-500/20'
    },
    {
      id: 'cloud',
      tag: 'CAMPUS PERSISTENCE',
      badge: 'Offline PWA + Firestore',
      title: '100% Offline-First with Realtime Cloud Sync',
      description:
        'Designed to work inside campus workshops and classrooms where mobile internet is weak. Everything persists with zero latency in your browser. When you get online, it automatically backs up to Google Firebase Cloud Firestore.',
      metrics: 'Realtime Cloud Sync',
      color: 'from-sky-500/20 to-blue-500/20'
    },
    {
      id: 'curriculum',
      tag: 'ACADEMIC LIFECYCLE',
      badge: '1st to 8th Semester',
      title: 'Full 4-Year Diploma Engineering Roadmap',
      description:
        'From 1st Semester admission fundamentals to 8th Semester Industrial Attachment. Track course credit hours, calculate continuous assessment marks, and monitor your path to a 4.00 board GPA.',
      metrics: 'All 8 Semesters',
      color: 'from-rose-500/20 to-pink-500/20'
    }
  ];

  useEffect(() => {
    if (isSliderPaused) return;
    const interval = setInterval(() => {
      setSlideDirection(1);
      setActiveSlide((prev) => (prev + 1) % featureSlides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isSliderPaused, featureSlides.length]);

  const handleNextSlide = () => {
    setSlideDirection(1);
    setActiveSlide((prev) => (prev + 1) % featureSlides.length);
  };

  const handlePrevSlide = () => {
    setSlideDirection(-1);
    setActiveSlide((prev) => (prev === 0 ? featureSlides.length - 1 : prev - 1));
  };

  // 3. Interactive Live Timetable Explorer State
  const [liveShift, setLiveShift] = useState('morning');
  const [liveDay, setLiveDay] = useState('sun');

  const interactiveScheduleData = {
    morning: {
      sun: [
        { time: '08:00 – 09:30 AM', title: 'Engineering Mathematics II', code: '65921', room: 'Room 304', type: 'lecture' },
        { time: '09:45 – 11:15 AM', title: 'Java Object Oriented Programming', code: '66641', room: 'Computer Lab 2', type: 'lab' },
        { time: '11:30 – 01:00 PM', title: 'Data Structures & Algorithms', code: '66642', room: 'Room 402', type: 'lecture' },
        { time: '01:15 – 02:30 PM', title: 'Lunch & Dhuhr Prayer Break', code: 'BREAK', room: 'Campus', type: 'break' },
        { time: '03:00 – 05:00 PM', title: 'Self Study: Math Problem Solving', code: 'FOCUS', room: 'Study Desk', type: 'study' },
        { time: '07:30 – 09:30 PM', title: 'Practical Lab Report & Code Review', code: 'ASSIGN', room: 'Workstation', type: 'study' }
      ],
      mon: [
        { time: '08:00 – 09:30 AM', title: 'Electrical Circuit & Machines', code: '66731', room: 'Electrical Lab', type: 'lab' },
        { time: '09:45 – 11:15 AM', title: 'Digital Electronics II', code: '66842', room: 'Electronics Lab', type: 'lab' },
        { time: '11:30 – 01:00 PM', title: 'Environmental Studies', code: '69054', room: 'Room 205', type: 'lecture' },
        { time: '01:15 – 02:30 PM', title: 'Lunch & Break', code: 'BREAK', room: 'Campus', type: 'break' },
        { time: '04:00 – 06:00 PM', title: 'Deep Work: Java OOP Practical Job', code: 'FOCUS', room: 'Laptop', type: 'study' },
        { time: '08:00 – 10:00 PM', title: 'Exam Revision: Digital Logic', code: 'STUDY', room: 'Desk', type: 'study' }
      ],
      tue: [
        { time: '08:00 – 09:30 AM', title: 'Web Development & Design', code: '66643', room: 'Software Lab 1', type: 'lab' },
        { time: '09:45 – 11:15 AM', title: 'Engineering Mathematics II', code: '65921', room: 'Room 304', type: 'lecture' },
        { time: '11:30 – 01:00 PM', title: 'Operating Systems Principles', code: '66644', room: 'Room 308', type: 'lecture' },
        { time: '03:00 – 05:30 PM', title: 'Algorithms Coding Practicals', code: 'FOCUS', room: 'Laptop', type: 'study' },
        { time: '08:00 – 09:30 PM', title: 'Assignment Writing & Notebooks', code: 'ASSIGN', room: 'Desk', type: 'study' }
      ],
      wed: [
        { time: '08:00 – 10:30 AM', title: 'Data Structures Hands-on Lab', code: '66642', room: 'Computer Lab 3', type: 'lab' },
        { time: '10:45 – 12:15 PM', title: 'Business Communication English', code: '65821', room: 'Room 102', type: 'lecture' },
        { time: '12:30 – 01:15 PM', title: 'Class Advisory & Project Guidance', code: 'ADVISE', room: 'Dept Office', type: 'lecture' },
        { time: '03:30 – 05:30 PM', title: 'Math Formulas & Practice Set', code: 'FOCUS', room: 'Study Desk', type: 'study' },
        { time: '08:00 – 10:00 PM', title: 'Weekly Progress Review & Tasks', code: 'REVIEW', room: 'Workstation', type: 'study' }
      ],
      thu: [
        { time: '08:00 – 09:30 AM', title: 'Digital Electronics II Theory', code: '66842', room: 'Room 205', type: 'lecture' },
        { time: '09:45 – 11:15 AM', title: 'Web Development Project Lab', code: '66643', room: 'Lab 1', type: 'lab' },
        { time: '11:30 – 01:00 PM', title: 'Practical Report Viva Session', code: 'VIVA', room: 'Dept Lab', type: 'lab' },
        { time: '04:00 – 06:00 PM', title: 'Pomodoro 5h Goal Sprint', code: 'FOCUS', room: 'Workstation', type: 'study' }
      ],
      sat: [
        { time: '08:00 – 09:30 AM', title: 'Java OOP Advanced Topics', code: '66641', room: 'Room 304', type: 'lecture' },
        { time: '09:45 – 11:15 AM', title: 'Data Structures Problem Set', code: '66642', room: 'Room 304', type: 'lecture' },
        { time: '11:30 – 01:00 PM', title: 'Hardware Workshop & Troubleshooting', code: '66645', room: 'Hardware Lab', type: 'lab' },
        { time: '03:00 – 05:00 PM', title: 'Weekend Project Build', code: 'DEV', room: 'Laptop', type: 'study' }
      ],
      fri: [
        { time: '09:00 – 11:30 AM', title: 'Friday Morning Code Sprint', code: 'DEV', room: 'Workstation', type: 'study' },
        { time: '01:00 – 02:30 PM', title: 'Jumu\'ah Prayer & Family Time', code: 'BREAK', room: 'Home', type: 'break' },
        { time: '04:30 – 06:30 PM', title: 'Weekly Syllabus Revision & Quiz', code: 'QUIZ', room: 'Study Desk', type: 'study' }
      ]
    },
    day: {
      sun: [
        { time: '06:00 – 08:30 AM', title: 'Dawn Deep Work: Math & Calculus', code: '65921', room: 'Quiet Desk', type: 'study' },
        { time: '09:00 – 11:30 AM', title: 'Technical Skill: Java OOP Coding', code: '66641', room: 'Laptop', type: 'study' },
        { time: '01:30 – 03:00 PM', title: 'Campus Class: Engineering Math II', code: '65921', room: 'Room 304', type: 'lecture' },
        { time: '03:15 – 04:45 PM', title: 'Campus Class: Data Structures', code: '66642', room: 'Room 402', type: 'lecture' },
        { time: '05:00 – 06:00 PM', title: 'Campus Class: Digital Electronics', code: '66842', room: 'Room 205', type: 'lecture' },
        { time: '07:30 – 09:30 PM', title: 'Evening Review & Assignment Notes', code: 'ASSIGN', room: 'Workstation', type: 'study' }
      ],
      mon: [
        { time: '06:00 – 08:30 AM', title: 'Dawn Study: Digital Circuit Analysis', code: '66842', room: 'Desk', type: 'study' },
        { time: '09:00 – 11:30 AM', title: 'Web Development Project Practice', code: '66643', room: 'Laptop', type: 'study' },
        { time: '01:30 – 03:45 PM', title: 'Campus Lab: Java Programming Lab', code: '66641', room: 'Computer Lab 2', type: 'lab' },
        { time: '04:00 – 06:00 PM', title: 'Campus Class: Environmental Studies', code: '69054', room: 'Room 205', type: 'lecture' },
        { time: '08:00 – 10:00 PM', title: 'Lab Notebook & Practical Records', code: 'NOTE', room: 'Desk', type: 'study' }
      ],
      tue: [
        { time: '06:00 – 08:30 AM', title: 'Dawn Problem Solving: Algorithms', code: '66642', room: 'Quiet Desk', type: 'study' },
        { time: '09:00 – 11:30 AM', title: 'Core Programming Practice', code: 'CODE', room: 'Workstation', type: 'study' },
        { time: '01:30 – 03:45 PM', title: 'Campus Lab: Digital Electronics Lab', code: '66842', room: 'Lab 3', type: 'lab' },
        { time: '04:00 – 06:00 PM', title: 'Campus Class: Operating Systems', code: '66644', room: 'Room 308', type: 'lecture' },
        { time: '08:00 – 09:30 PM', title: 'Daily Focus Target Wrap-Up', code: 'FOCUS', room: 'Desk', type: 'study' }
      ],
      wed: [
        { time: '06:00 – 08:30 AM', title: 'Dawn Study: Math Derivatives', code: '65921', room: 'Desk', type: 'study' },
        { time: '09:00 – 11:30 AM', title: 'Practical Job Sheet Preparation', code: 'PREP', room: 'Desk', type: 'study' },
        { time: '01:30 – 03:00 PM', title: 'Campus Class: Web Design Theory', code: '66643', room: 'Room 102', type: 'lecture' },
        { time: '03:15 – 06:00 PM', title: 'Campus Lab: Data Structures Lab', code: '66642', room: 'Lab 2', type: 'lab' },
        { time: '08:00 – 10:00 PM', title: 'Assignments & Pomodoro Review', code: 'REVIEW', room: 'Workstation', type: 'study' }
      ],
      thu: [
        { time: '06:00 – 08:30 AM', title: 'Dawn Study: English Tech Writing', code: '65821', room: 'Desk', type: 'study' },
        { time: '09:00 – 11:30 AM', title: 'Portfolio & Project Development', code: 'DEV', room: 'Laptop', type: 'study' },
        { time: '01:30 – 03:30 PM', title: 'Campus Lab: Web Development Lab', code: '66643', room: 'Lab 1', type: 'lab' },
        { time: '03:45 – 05:45 PM', title: 'Department Practical Viva & Sign', code: 'SIGN', room: 'Office', type: 'lecture' }
      ],
      sat: [
        { time: '06:00 – 08:30 AM', title: 'Dawn Deep Work: Core Theory', code: 'THEORY', room: 'Desk', type: 'study' },
        { time: '09:00 – 11:30 AM', title: 'Weekly Coding Assignments', code: 'CODE', room: 'Laptop', type: 'study' },
        { time: '01:30 – 04:00 PM', title: 'Campus Hardware Troubleshooting Lab', code: '66645', room: 'Hardware Lab', type: 'lab' },
        { time: '04:15 – 06:00 PM', title: 'Campus Lecture: Industrial Practice', code: '65921', room: 'Room 304', type: 'lecture' }
      ],
      fri: [
        { time: '08:00 – 11:00 AM', title: 'Friday Morning Deep Learning', code: 'FOCUS', room: 'Workstation', type: 'study' },
        { time: '01:00 – 02:30 PM', title: 'Jumu\'ah Prayer & Family', code: 'BREAK', room: 'Home', type: 'break' },
        { time: '04:30 – 07:00 PM', title: 'Next Week Class Preparation', code: 'PREP', room: 'Study Desk', type: 'study' }
      ]
    }
  };

  // 4. Student Testimonials Carousel State
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const testimonials = [
    {
      name: 'Rakib Hasan',
      dept: 'Computer Science & Technology (CST)',
      poly: 'Dhaka Polytechnic Institute',
      shift: '1st Shift (Morning)',
      gpa: '3.94',
      quote:
        'Being in 1st Shift, campus classes ended at 1:15 PM, but I used to waste my entire afternoon. PolyRoutine automatically locked in my programming lab practicals and Math revision blocks. My GPA jumped to 3.94!'
    },
    {
      name: 'Tanvir Ahmed',
      dept: 'Civil Engineering Technology',
      poly: 'Chittagong Polytechnic Institute',
      shift: '2nd Shift (Day)',
      gpa: '3.88',
      quote:
        '2nd Shift students struggle to study at night after tiring classes up to 6:00 PM. PolyRoutine scheduled my high-focus Surveying and Mechanics sessions at dawn before college. Truly a lifesaver.'
    },
    {
      name: 'Sumaiya Akter',
      dept: 'Electrical Engineering Technology',
      poly: 'Rajshahi Polytechnic Institute',
      shift: '1st Shift (Morning)',
      gpa: '3.91',
      quote:
        'I simply copied the rough handwritten codes our teacher scribbled on the blackboard, and the notes parser generated my entire weekly timetable with zero overlapping slots. Works completely offline on campus too!'
    },
    {
      name: 'Mehedi Hasan',
      dept: 'Mechanical Technology',
      poly: 'Khulna Polytechnic Institute',
      shift: '2nd Shift (Day)',
      gpa: '3.85',
      quote:
        'The integrated Pomodoro timer with the 5-hour daily study target stopped my procrastination completely. Best app built specifically for Bangladesh diploma engineers.'
    },
    {
      name: 'Nusrat Jahan',
      dept: 'Architecture & Interior Design',
      poly: 'Dhaka Mohila Polytechnic Institute',
      shift: '1st Shift (Morning)',
      gpa: '3.96',
      quote:
        'Architectural drafting requires uninterrupted hours. PolyRoutine balanced my studio drawing slots with my board theory preparation. Clean design, dark mode, and zero clutter.'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  // 5. Technology Filter State
  const [techFilter, setTechFilter] = useState('all');
  const TECHNOLOGIES_LIST = [
    { name: 'Computer Technology (CST)', cat: 'software', desc: 'Java, Python, DSA, Web Dev, OS, DBMS & Microprocessors', icon: '💻', code: '666' },
    { name: 'Civil Engineering', cat: 'core', desc: 'Surveying, Structural Mechanics, CAD Drafting, Concrete & Estimation', icon: '🏗️', code: '664' },
    { name: 'Electrical Technology', cat: 'core', desc: 'AC/DC Machines, Circuit Analysis, Power Systems & Transmission', icon: '⚡', code: '667' },
    { name: 'Mechanical Technology', cat: 'core', desc: 'Thermodynamics, Machine Shop, Fluid Mechanics, Hydraulics & CAD', icon: '⚙️', code: '670' },
    { name: 'Electronics Technology', cat: 'software', desc: 'Digital Logic, Microcontrollers, Embedded Systems, IoT & Telecomm', icon: '🤖', code: '668' },
    { name: 'Architecture Technology', cat: 'design', desc: 'Architectural Graphics, 3D Modeling, Building Construction & Planning', icon: '📐', code: '661' },
    { name: 'Power Technology', cat: 'core', desc: 'Power Generation, Boilers, Substation Equipment & Renewable Energy', icon: '🔋', code: '671' },
    { name: 'Automobile Engineering', cat: 'core', desc: 'Engine Overhaul, Transmission Systems, Auto Electronics & Diagnostics', icon: '🚗', code: '662' },
    { name: 'Chemical Technology', cat: 'specialized', desc: 'Industrial Chemistry, Organic Reactions, Process Equipment & Safety', icon: '🧪', code: '663' },
    { name: 'Food Technology', cat: 'specialized', desc: 'Food Processing, Quality Control, Preservation & Biochemical Analysis', icon: '🍲', code: '669' },
    { name: 'Textile Technology', cat: 'specialized', desc: 'Yarn Manufacturing, Weaving, Fabric Testing & Dyeing Processes', icon: '🧵', code: '672' },
    { name: 'Telecommunication', cat: 'software', desc: 'Microwave Engineering, Satellite Links, Optical Fiber & Networking', icon: '📡', code: '694' }
  ];

  const filteredTechnologies = TECHNOLOGIES_LIST.filter((tech) => {
    if (techFilter === 'all') return true;
    return tech.cat === techFilter;
  });

  // 6. Interactive FAQ Accordion State
  const [activeFaq, setActiveFaq] = useState(null);
  const FAQS = [
    {
      q: 'Does PolyRoutine accurately distinguish between 1st Shift and 2nd Shift?',
      a: 'Yes, absolutely! PolyRoutine is built specifically around Bangladesh Polytechnic shift regulations. 1st Shift runs from 08:00 AM to 01:15 PM, leaving afternoons and evenings for core self-study. 2nd Shift runs from 01:30 PM to 06:00 PM, placing deep study sessions in the quiet morning dawn hours.'
    },
    {
      q: 'Can I paste raw blackboard notes written by my teacher?',
      a: 'Yes. Our smart regex parser extracts subject names and 5-digit BTEB course codes (e.g. 66641, 65921) directly from rough notes, blackboard photos, or syllabi, allocating them automatically across the 7-day schedule.'
    },
    {
      q: 'Does it work offline when I am inside the polytechnic campus?',
      a: '100% offline. All schedule data, completed checkmarks, and focus records reside in your browser localStorage. When you connect to the internet, it seamlessly synchronizes with your Google Firebase Cloud Firestore.'
    },
    {
      q: 'Is PolyRoutine free for all polytechnic students in Bangladesh?',
      a: 'PolyRoutine is 100% free and open to all diploma engineering students across Dhaka, Chittagong, Rajshahi, Khulna, Sylhet, Barisal, Rangpur, and all other Government and Private polytechnic institutes.'
    },
    {
      q: 'Can I track my 5-hour daily study target with the Pomodoro timer?',
      a: 'Yes. The built-in Pomodoro focus timer logs active study minutes directly against your daily 5-hour (300-minute) target. You can link Pomodoro sessions with specific subjects or assignment reports.'
    }
  ];

  // 7. Dedicated On-Page Auth Form State (Direct on-page Sign In / Sign Up)
  const [onPageAuthTab, setOnPageAuthTab] = useState('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authDept, setAuthDept] = useState('Computer Science & Technology (CST)');
  const [authShift, setAuthShift] = useState('morning');
  const [authSemester, setAuthSemester] = useState('4th Semester');
  const [authPoly, setAuthPoly] = useState('Dhaka Polytechnic Institute');
  const [showAuthPassword, setShowAuthPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [onPageErrorMessage, setOnPageErrorMessage] = useState('');

  const handleOnPageSignIn = async (e) => {
    e.preventDefault();
    setOnPageErrorMessage('');
    if (!authEmail.trim() || !authPassword) {
      setOnPageErrorMessage('ইমেইল এবং পাসওয়ার্ড দুটিই পূরণ করুন। (Please enter email & password)');
      return;
    }
    setAuthLoading(true);
    try {
      await login(authEmail.trim(), authPassword);
      setAuthLoading(false);
      try {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      } catch {
        // ignore
      }
      switchViewMode('app');
    } catch (err) {
      setAuthLoading(false);
      setOnPageErrorMessage(err?.message || 'লগইন ব্যর্থ হয়েছে।');
    }
  };

  const handleOnPageSignUp = async (e) => {
    e.preventDefault();
    setOnPageErrorMessage('');
    if (!authName.trim() || !authEmail.trim() || !authPassword) {
      setOnPageErrorMessage('অনুগ্রহ করে সকল প্রয়োজনীয় তথ্য পূরণ করুন। (Please fill all fields)');
      return;
    }
    if (authPassword.length < 6) {
      setOnPageErrorMessage('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে। (Password min 6 chars)');
      return;
    }
    setAuthLoading(true);
    try {
      await signup({
        name: authName.trim(),
        email: authEmail.trim(),
        password: authPassword,
        department: authDept,
        semester: authSemester,
        shift: authShift,
        polytechnic: authPoly.trim() || 'Polytechnic Institute'
      });
      setAuthLoading(false);
      try {
        confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
      } catch {
        // ignore
      }
      switchViewMode('app');
    } catch (err) {
      setAuthLoading(false);
      setOnPageErrorMessage(err?.message || 'রেজিস্ট্রেশন ব্যর্থ হয়েছে।');
    }
  };

  // Actions
  const handleStartOnboarding = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
    setTimeout(() => {
      switchViewMode('app');
      setTimeout(() => {
        onOpenGenerator?.();
      }, 300);
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-main)] flex flex-col antialiased selection:bg-slate-800 selection:text-white dark:selection:bg-white dark:selection:text-black overflow-x-hidden relative">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-500 z-50 origin-left shadow-xs"
      />

      {/* 1. Public Header with ALWAYS Visible Sign In & Sign Up */}
      <header className="sticky top-0 z-40 bg-[var(--bg-base)]/90 backdrop-blur-md border-b border-[var(--surface-border)] px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 12, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-bold text-xs flex items-center justify-center shadow-sm cursor-pointer"
            >
              PR
            </motion.div>
            <div>
              <span className="font-heading font-bold text-sm tracking-tight text-[var(--text-main)]">
                PolyRoutine
              </span>
              <span className="hidden sm:inline-block ml-2 badge-minimal text-[10px] font-mono">
                BTEB Edition
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 text-xs text-[var(--text-muted)] font-medium">
            <a href="#simulator" className="hover:text-[var(--text-main)] transition-colors">Shift Simulator</a>
            <a href="#features-slider" className="hover:text-[var(--text-main)] transition-colors">Features Slider</a>
            <a href="#technologies" className="hover:text-[var(--text-main)] transition-colors">Technologies</a>
            <a href="#testimonials" className="hover:text-[var(--text-main)] transition-colors">Reviews</a>
            <a href="#auth-section" className="hover:text-[var(--text-main)] transition-colors">Sign In / Join</a>
            <a href="#faq" className="hover:text-[var(--text-main)] transition-colors">FAQ</a>
          </nav>

          {/* User Controls: ALWAYS EXPLICIT SIGN IN AND SIGN UP */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] transition-all cursor-pointer mr-1"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </motion.button>

            {currentUser ? (
              // Logged in user controls
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => switchViewMode('app')}
                  className="btn-primary text-xs py-2 px-3 flex items-center gap-1.5 shadow-sm"
                >
                  <span>Workstation</span>
                  <ArrowRight size={13} />
                </motion.button>

                <button
                  onClick={logout}
                  className="p-2 rounded-lg border border-[var(--surface-border)] text-xs text-rose-500 hover:bg-rose-500/10 transition-all cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut size={13} />
                </button>
              </div>
            ) : (
              // Non-logged-in visitor controls: EXPLICIT Sign In & Sign Up buttons
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onOpenAuth?.('signin')}
                  className="px-3 py-1.5 rounded-lg border border-[var(--surface-border-strong)] bg-[var(--surface-card)] hover:bg-[var(--surface-card-hover)] text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <LogIn size={13} />
                  <span>Sign In</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onOpenAuth?.('signup')}
                  className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5 cursor-pointer shadow-md font-bold"
                >
                  <UserPlus size={13} />
                  <span>Create Account</span>
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 2. Hero Section with Scroll-Ready Entrance & Rotating Headline */}
      <section className="relative pt-14 sm:pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--surface-border-strong)] bg-[var(--surface-card)] text-xs text-[var(--text-muted)] shadow-xs"
        >
          <Sparkles size={13} className="text-amber-500 animate-pulse" />
          <span className="font-medium text-[var(--text-main)]">
            Built for 50+ Bangladesh Polytechnic Institutes • 1st & 2nd Shift Aware
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-3"
        >
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text-main)] max-w-4xl mx-auto leading-tight">
            The Universal Timetable & Focus Workstation for
          </h1>

          {/* Dynamic Rotating Department Badge */}
          <div className="h-14 sm:h-16 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={heroIndex}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl border border-[var(--surface-border-strong)] bg-[var(--surface-card)] shadow-xl"
              >
                <span className="text-2xl">{HERO_DEPARTMENTS[heroIndex].icon}</span>
                <span className="text-base sm:text-2xl font-bold bg-gradient-to-r from-emerald-500 via-sky-500 to-indigo-500 bg-clip-text text-transparent">
                  {HERO_DEPARTMENTS[heroIndex].title}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm sm:text-base text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed"
        >
          Stop struggling with scattered notes and conflicting class times. Generate conflict-free weekly schedules tailored for <strong>1st Shift (Morning)</strong> or <strong>2nd Shift (Day)</strong>, convert rough blackboard notes into timetables, and reach 5 hours of deep study daily.
        </motion.p>

        {/* Hero Call-to-Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
        >
          <motion.button
            whileHover={{ scale: 1.04, translateY: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => switchViewMode('auth', 'signup')}
            className="btn-primary text-sm py-3 px-6 w-full sm:w-auto font-semibold shadow-xl flex items-center justify-center gap-2 group transition-all cursor-pointer"
          >
            <Sparkles size={15} className="text-amber-400 group-hover:rotate-12 transition-transform" />
            <span>Create My Polytechnic Routine (রেজিস্ট্রেশন)</span>
            <ArrowRight size={15} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => switchViewMode('auth', 'signin')}
            className="btn-secondary text-sm py-3 px-6 w-full sm:w-auto font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogIn size={15} />
            <span>Sign In to Workstation (লগইন)</span>
          </motion.button>
        </motion.div>

        {/* Feature Checkpoints */}
        <div className="flex items-center justify-center gap-6 pt-4 text-xs text-[var(--text-muted)] font-mono flex-wrap">
          <span className="flex items-center gap-1.5 font-medium">
            <Check size={14} className="text-emerald-500" /> 1st & 2nd Shift Built-in
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <Check size={14} className="text-emerald-500" /> 17 Engineering Technologies
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <Check size={14} className="text-emerald-500" /> 100% Offline Campus Mode
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <Check size={14} className="text-emerald-500" /> Realtime Cloud Sync
          </span>
        </div>
      </section>

      {/* 3. Polytechnic Campus Trust Banner & Animated Metrics Counters */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="py-10 border-y border-[var(--surface-border)] bg-[var(--surface-card)] overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-6">
          {/* Animated Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-6 border-b border-[var(--surface-border)] text-center">
            <div className="space-y-1">
              <div className="text-2xl sm:text-4xl text-[var(--text-main)]">
                <AnimatedCounter target="50" suffix="+" />
              </div>
              <div className="text-xs text-[var(--text-muted)] font-medium">Polytechnic Institutes</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-4xl text-[var(--text-main)]">
                <AnimatedCounter target="17" suffix=" Depts" />
              </div>
              <div className="text-xs text-[var(--text-muted)] font-medium">Engineering Technologies</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-4xl text-[var(--text-main)]">
                <AnimatedCounter target="8" suffix=" Semesters" />
              </div>
              <div className="text-xs text-[var(--text-muted)] font-medium">Complete Diploma Journey</div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-4xl text-emerald-500">
                <AnimatedCounter target="100" suffix="%" />
              </div>
              <div className="text-xs text-[var(--text-muted)] font-medium">Shift-Aware Conflict Free</div>
            </div>
          </div>

          <div className="text-center text-[11px] font-mono uppercase tracking-widest text-[var(--text-subtle)] font-bold">
            Trusted by diploma students across Bangladesh
          </div>

          <div className="flex items-center justify-center gap-2.5 sm:gap-4 flex-wrap text-xs font-semibold text-[var(--text-muted)]">
            {[
              'Dhaka Polytechnic',
              'Chittagong Polytechnic',
              'Rajshahi Polytechnic',
              'Khulna Polytechnic',
              'Sylhet Polytechnic',
              'Rangpur Polytechnic',
              'Comilla Polytechnic',
              'Mymensingh Polytechnic',
              'Dhaka Mohila Polytechnic'
            ].map((name, i) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-3 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--surface-border)] cursor-default transition-all shadow-xs"
              >
                {name}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 4. Interactive Live Schedule Simulator (SCROLL ANIMATED) */}
      <motion.section
        id="simulator"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-6"
      >
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full badge-minimal text-[10px] font-mono">
            <span>INTERACTIVE SCHEDULE SIMULATOR</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
            Experience the Shift Timetable in Real Time
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Toggle between 1st Shift (Morning) and 2nd Shift (Day) and select days to see how PolyRoutine arranges classes, labs, and Pomodoro study hours.
          </p>
        </div>

        {/* Live Simulator Card */}
        <div className="clean-card p-5 sm:p-7 space-y-5 border-[var(--surface-border-strong)] bg-[var(--surface-card)] shadow-xl">
          {/* Shift Switcher + Day Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--surface-border)]">
            {/* Shift Pill Switcher */}
            <div className="flex items-center p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)]">
              <button
                type="button"
                onClick={() => setLiveShift('morning')}
                className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  liveShift === 'morning'
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                <Sun size={13} />
                <span>1st Shift (Morning 08:00 – 01:15)</span>
              </button>

              <button
                type="button"
                onClick={() => setLiveShift('day')}
                className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  liveShift === 'day'
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
              >
                <Moon size={13} />
                <span>2nd Shift (Day 01:30 – 06:00)</span>
              </button>
            </div>

            {/* Day Selector Chips */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
              {['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setLiveDay(d)}
                  className={`py-1 px-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    liveDay === d
                      ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)] bg-[var(--bg-base)] border border-[var(--surface-border)]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Schedule List with Stagger Motion */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)] pb-1">
              <span className="font-semibold text-[var(--text-main)]">
                {liveShift === 'morning' ? '☀️ 1st Shift Rhythms' : '🌤️ 2nd Shift Rhythms'} • {liveDay.toUpperCase()} Schedule
              </span>
              <span className="pill-code text-[10px]">
                {interactiveScheduleData[liveShift][liveDay]?.length || 0} Scheduled Blocks
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${liveShift}-${liveDay}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
              >
                {(interactiveScheduleData[liveShift][liveDay] || []).map((slot, idx) => {
                  const isLab = slot.type === 'lab';
                  const isStudy = slot.type === 'study';
                  const isBreak = slot.type === 'break';

                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.02, y: -2 }}
                      className={`p-3.5 rounded-xl border transition-all text-left space-y-2 shadow-xs ${
                        isLab
                          ? 'border-emerald-500/30 bg-emerald-500/5'
                          : isStudy
                          ? 'border-indigo-500/30 bg-indigo-500/5'
                          : isBreak
                          ? 'border-amber-500/30 bg-amber-500/5'
                          : 'border-[var(--surface-border)] bg-[var(--bg-base)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] text-[var(--text-muted)] font-semibold flex items-center gap-1">
                          <Clock size={11} /> {slot.time}
                        </span>
                        <span className="pill-code text-[9px] uppercase font-mono">
                          {slot.code}
                        </span>
                      </div>

                      <div>
                        <div className="font-bold text-xs text-[var(--text-main)] truncate">
                          {slot.title}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                          {slot.room}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--text-muted)] border-t border-[var(--surface-border)]">
            <span className="flex items-center gap-1.5">
              <Sparkles size={13} className="text-amber-500" />
              <span>Timetables dynamically recalculate when switching between Morning and Day shifts.</span>
            </span>
            <button
              onClick={handleStartOnboarding}
              className="text-xs font-semibold text-[var(--text-main)] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Build this routine for my semester</span>
              <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </motion.section>

      {/* 5. Enterprise Feature Showcase Slider (SCROLL ANIMATED) */}
      <motion.section
        id="features-slider"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8"
        onMouseEnter={() => setIsSliderPaused(true)}
        onMouseLeave={() => setIsSliderPaused(false)}
      >
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full badge-minimal text-[10px] font-mono">
            <span>CORE CAPABILITIES SLIDER</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
            Engineered for Top GPA & Hands-on Mastery
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Explore the specialized tools built inside PolyRoutine. Hover over the slider to pause.
          </p>
        </div>

        {/* Feature Tab Navigation Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {featureSlides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => {
                setSlideDirection(idx > activeSlide ? 1 : -1);
                setActiveSlide(idx);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeSlide === idx
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-md'
                  : 'bg-[var(--surface-card)] text-[var(--text-muted)] border border-[var(--surface-border)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)]'
              }`}
            >
              {slide.badge}
            </button>
          ))}
        </div>

        {/* Main Slider Display Card */}
        <div className="clean-card p-6 sm:p-9 relative overflow-hidden bg-[var(--surface-card)] border-[var(--surface-border-strong)] shadow-xl">
          {/* Animated Slide Progress Bar */}
          <div className="w-full bg-[var(--surface-border)] h-1 rounded-full overflow-hidden mb-6">
            <motion.div
              key={activeSlide}
              initial={{ width: '0%' }}
              animate={{ width: isSliderPaused ? '100%' : '100%' }}
              transition={{ duration: isSliderPaused ? 0 : 5.5, ease: 'linear' }}
              className="bg-[var(--accent-primary)] h-full rounded-full"
            />
          </div>

          <AnimatePresence mode="wait" custom={slideDirection}>
            <motion.div
              key={activeSlide}
              custom={slideDirection}
              initial={{ opacity: 0, x: slideDirection > 0 ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDirection > 0 ? -30 : 30 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
            >
              {/* Left Column: Description & Metadata */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full pill-code text-xs font-semibold">
                  <span>{featureSlides[activeSlide].tag}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-main)] leading-snug">
                  {featureSlides[activeSlide].title}
                </h3>

                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {featureSlides[activeSlide].description}
                </p>

                <div className="pt-2 flex items-center gap-3">
                  <span className="text-xs font-mono font-semibold px-3 py-1.5 rounded-lg border border-[var(--surface-border-strong)] bg-[var(--bg-base)] text-[var(--text-main)] shadow-xs">
                    ⚡ {featureSlides[activeSlide].metrics}
                  </span>

                  <button
                    onClick={handleStartOnboarding}
                    className="btn-primary text-xs py-2 px-4 cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <span>Launch Feature</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Micro-Preview for Each Slide */}
              <div className="clean-card p-5 border-[var(--surface-border-strong)] bg-[var(--bg-base)] space-y-3.5 shadow-inner">
                {activeSlide === 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-[var(--surface-border)] pb-2 text-xs font-mono">
                      <span className="font-bold text-[var(--text-main)]">SHIFT HARMONIZER PREVIEW</span>
                      <span className="text-emerald-500 font-semibold">ACTIVE</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-between">
                        <span>1st Shift Morning Classes</span>
                        <span className="font-mono font-bold text-[var(--text-main)]">08:00 AM – 01:15 PM</span>
                      </div>
                      <div className="p-2.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-between">
                        <span>2nd Shift Day Classes</span>
                        <span className="font-mono font-bold text-[var(--text-main)]">01:30 PM – 06:00 PM</span>
                      </div>
                      <div className="p-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 flex items-center justify-between font-semibold">
                        <span>Autonomous Conflict Resolution</span>
                        <span>0 Overlaps</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeSlide === 1 && (
                  <div className="space-y-3 text-center py-2">
                    <div className="w-24 h-24 mx-auto rounded-full border-4 border-indigo-500/30 border-t-indigo-500 flex flex-col items-center justify-center animate-pulse">
                      <span className="font-mono text-xl font-extrabold text-[var(--text-main)]">25:00</span>
                      <span className="text-[9px] uppercase tracking-wider text-[var(--text-muted)]">Focus Cycle</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={handleStartOnboarding}
                        className="px-3 py-1 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-text)] text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Play size={11} className="fill-current" />
                        <span>Start Pomodoro</span>
                      </button>
                      <button
                        onClick={handleStartOnboarding}
                        className="p-1 rounded-lg border border-[var(--surface-border)] text-[var(--text-muted)] cursor-pointer"
                      >
                        <RotateCcw size={13} />
                      </button>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] font-mono">
                      Tracks towards 300 minutes (5 hours) daily goal
                    </p>
                  </div>
                )}

                {activeSlide === 2 && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between border-b border-[var(--surface-border)] pb-2 text-xs font-mono">
                      <span className="font-bold text-[var(--text-main)]">NOTES REGEX PARSER TEST</span>
                      <span className="text-amber-500 font-semibold">TRY IT</span>
                    </div>
                    <div className="p-3 rounded-lg bg-[var(--surface-card)] border border-[var(--surface-border)] text-xs font-mono text-[var(--text-muted)] leading-relaxed">
                      Math 2 (65921) Sun 8:00 AM, Java OOP (66641) Room 302, Data Structures Lab 2
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      <Check size={14} />
                      <span>Parsed 3 Subjects & Allocated 12 Weekly Slots</span>
                    </div>
                  </div>
                )}

                {activeSlide === 3 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-[var(--surface-border)] pb-2 text-xs font-mono">
                      <span className="font-bold text-[var(--text-main)]">CLOUD & OFFLINE ENGINE</span>
                      <span className="text-sky-500 font-semibold">SYNC READY</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <Cloud size={14} className="text-sky-500" />
                          <span>Firebase Firestore</span>
                        </span>
                        <span className="font-mono text-[11px] text-emerald-500 font-semibold">Live Connected</span>
                      </div>
                      <div className="p-2.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <ShieldCheck size={14} className="text-emerald-500" />
                          <span>Local Offline Cache</span>
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-muted)] font-semibold">Zero Latency</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeSlide === 4 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-[var(--surface-border)] pb-2 text-xs font-mono">
                      <span className="font-bold text-[var(--text-main)]">BTEB CURRICULUM LIFECYCLE</span>
                      <span className="text-amber-500 font-semibold">4.00 TARGET</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] space-y-1">
                        <div className="font-bold text-[var(--text-main)]">Semesters 1–4</div>
                        <div className="text-[10px] text-[var(--text-muted)]">Core Theories, Lab Practicals & Drawing</div>
                      </div>
                      <div className="p-2.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] space-y-1">
                        <div className="font-bold text-[var(--text-main)]">Semesters 5–8</div>
                        <div className="text-[10px] text-[var(--text-muted)]">Advanced Engineering & Industrial Attachment</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          <div className="flex items-center justify-between mt-8 pt-4 border-t border-[var(--surface-border)]">
            <div className="flex items-center gap-2">
              {featureSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSlideDirection(idx > activeSlide ? 1 : -1);
                    setActiveSlide(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx
                      ? 'w-8 bg-[var(--text-main)]'
                      : 'w-2 bg-[var(--surface-border-strong)] hover:bg-[var(--text-muted)]'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevSlide}
                className="p-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] transition-colors cursor-pointer"
                aria-label="Previous Slide"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNextSlide}
                className="p-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] transition-colors cursor-pointer"
                aria-label="Next Slide"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 6. Filterable Engineering Technologies Grid (SCROLL ANIMATED) */}
      <motion.section
        id="technologies"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8"
      >
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full badge-minimal text-[10px] font-mono">
            <span>UNIVERSAL BTEB COVERAGE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
            Supported Engineering Technologies
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Tailored curriculums for Government and Private Polytechnic technologies across Bangladesh.
          </p>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {[
            { id: 'all', label: 'All Technologies (12)' },
            { id: 'software', label: 'Computing & IT' },
            { id: 'core', label: 'Core Engineering' },
            { id: 'specialized', label: 'Specialized Tech' },
            { id: 'design', label: 'Architecture & Design' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setTechFilter(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                techFilter === cat.id
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-xs'
                  : 'bg-[var(--surface-card)] text-[var(--text-muted)] border border-[var(--surface-border)] hover:text-[var(--text-main)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Filtered Grid with Animated Staggered Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
        >
          <AnimatePresence>
            {filteredTechnologies.map((dept, index) => (
              <motion.div
                layout
                key={dept.code}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: index * 0.03 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="clean-card p-4 space-y-2 cursor-pointer border-[var(--surface-border)] hover:border-[var(--surface-border-strong)] transition-all shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{dept.icon}</span>
                  <span className="pill-code text-[10px]">Code: {dept.code}</span>
                </div>
                <h3 className="text-xs font-bold text-[var(--text-main)]">{dept.name}</h3>
                <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">{dept.desc}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.section>

      {/* 7. Student Testimonials Carousel Slider (SCROLL ANIMATED) */}
      <motion.section
        id="testimonials"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8"
      >
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full badge-minimal text-[10px] font-mono">
            <span>VERIFIED STUDENT REVIEWS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
            What Polytechnic Students Are Saying
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Real stories from 1st and 2nd Shift students achieving top GPAs.
          </p>
        </div>

        {/* Testimonial Slider Card */}
        <div className="clean-card p-6 sm:p-8 relative bg-[var(--surface-card)] border-[var(--surface-border-strong)] shadow-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonialIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-4 max-w-3xl mx-auto text-center"
            >
              {/* Star Rating */}
              <div className="flex items-center justify-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-current" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm sm:text-base text-[var(--text-main)] font-medium leading-relaxed italic">
                "{testimonials[testimonialIndex].quote}"
              </p>

              {/* Author Info */}
              <div className="pt-2 border-t border-[var(--surface-border)]">
                <div className="font-bold text-xs sm:text-sm text-[var(--text-main)]">
                  {testimonials[testimonialIndex].name}
                </div>
                <div className="text-xs text-[var(--text-muted)] font-mono mt-0.5">
                  {testimonials[testimonialIndex].dept} • {testimonials[testimonialIndex].poly}
                </div>
                <div className="inline-flex items-center gap-2 mt-2">
                  <span className="pill-code text-[10px]">{testimonials[testimonialIndex].shift}</span>
                  <span className="badge-minimal text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                    Target GPA: {testimonials[testimonialIndex].gpa}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Testimonial Slider Controls */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-[var(--surface-border)]">
            <div className="flex items-center gap-1.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setTestimonialIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    testimonialIndex === idx
                      ? 'w-6 bg-[var(--text-main)]'
                      : 'w-2 bg-[var(--surface-border-strong)] hover:bg-[var(--text-muted)]'
                  }`}
                  aria-label={`Testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setTestimonialIndex((prev) =>
                    prev === 0 ? testimonials.length - 1 : prev - 1
                  )
                }
                className="p-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] transition-colors cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                onClick={() =>
                  setTestimonialIndex((prev) => (prev + 1) % testimonials.length)
                }
                className="p-2 rounded-lg border border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--surface-border-strong)] transition-colors cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 8. Dedicated On-Page Direct Auth Section (LOGIN & SIGNUP VISIBLE RIGHT HERE!) */}
      <motion.section
        id="auth-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 px-4 sm:px-6 lg:px-8 max-w-xl mx-auto w-full space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full badge-minimal text-[10px] font-mono">
            <span>DIRECT ACCESS GATEWAY</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
            Sign In or Create Your Account
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Access your timetable, track shift study hours, and sync across all your devices.
          </p>
        </div>

        <div className="clean-card p-6 sm:p-8 space-y-5 bg-[var(--surface-card)] border-[var(--surface-border-strong)] shadow-2xl">
          {/* Tab Selector */}
          <div className="flex items-center p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--surface-border)]">
            <button
              type="button"
              onClick={() => {
                setOnPageAuthTab('signin');
                setOnPageErrorMessage('');
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                onPageAuthTab === 'signin'
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <LogIn size={13} />
              <span>Sign In (লগইন)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setOnPageAuthTab('signup');
                setOnPageErrorMessage('');
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                onPageAuthTab === 'signup'
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              <UserPlus size={13} />
              <span>Create Account (রেজিস্ট্রেশন)</span>
            </button>
          </div>

          {/* Dedicated Full Page Link Banner */}
          <div className="flex items-center justify-between p-3 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-muted)]">
            <span>আলাদা ফুল-স্ক্রিন পেজে যেতে চান?</span>
            <button
              type="button"
              onClick={() => switchViewMode('auth', onPageAuthTab)}
              className="text-[var(--text-main)] font-semibold flex items-center gap-1 hover:underline cursor-pointer"
            >
              <span>Dedicated Auth Page</span>
              <ArrowRight size={12} />
            </button>
          </div>

          {/* Error Alert */}
          {onPageErrorMessage && (
            <div className="p-3 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
              <span className="flex-1 text-[11px] font-medium">{onPageErrorMessage}</span>
            </div>
          )}

          {/* Google Sign In */}
          <button
            type="button"
            disabled={authLoading}
            onClick={async () => {
              setOnPageErrorMessage('');
              setAuthLoading(true);
              try {
                await googleLogin();
                setAuthLoading(false);
                switchViewMode('app');
              } catch (err) {
                setAuthLoading(false);
                setOnPageErrorMessage(err?.message || 'Google Sign-In failed.');
              }
            }}
            className="w-full py-2.5 px-4 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] hover:bg-[var(--surface-card-hover)] hover:border-[var(--surface-border-strong)] text-xs font-semibold text-[var(--text-main)] flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-xs"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.1 9 5 12 5z"/>
              <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"/>
              <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2s.7 5.5 1.9 7.9l3.7-2.9z"/>
              <path fill="#34A853" d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.1-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="relative flex items-center justify-center text-[10px] text-[var(--text-subtle)] uppercase tracking-wider my-1">
            <span className="w-full border-t border-[var(--surface-border)]" />
            <span className="bg-[var(--surface-card)] px-3 shrink-0">or with email</span>
            <span className="w-full border-t border-[var(--surface-border)]" />
          </div>

          {/* Sign In Form */}
          {onPageAuthTab === 'signin' && (
            <form onSubmit={handleOnPageSignIn} className="space-y-3.5 pt-1">
              <div>
                <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                    <Mail size={15} />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="student@gmail.com"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                  Password
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                    <Lock size={15} />
                  </div>
                  <input
                    type={showAuthPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[var(--accent-primary)]/20 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAuthPassword(!showAuthPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors p-1"
                    title={showAuthPassword ? 'Hide password' : 'Show password'}
                  >
                    {showAuthPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="btn-primary w-full py-3 text-xs sm:text-sm font-bold cursor-pointer flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 mt-2"
              >
                <span>{authLoading ? 'Signing In...' : 'Sign In to Workstation'}</span>
                <ArrowRight size={14} />
              </button>
            </form>
          )}

          {/* Sign Up Form */}
          {onPageAuthTab === 'signup' && (
            <form onSubmit={handleOnPageSignUp} className="space-y-3 pt-1">
              <div>
                <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                  Full Name (পূর্ণ নাম)
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                    <User size={15} />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tanvir Ahmed"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                    Department
                  </label>
                  <select
                    value={authDept}
                    onChange={(e) => setAuthDept(e.target.value)}
                    className="w-full py-2.5 px-3 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer"
                  >
                    {POLYTECHNIC_TECHNOLOGIES.map((tech) => (
                      <option key={tech.id} value={tech.name}>
                        {tech.shortName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                    Semester
                  </label>
                  <select
                    value={authSemester}
                    onChange={(e) => setAuthSemester(e.target.value)}
                    className="w-full py-2.5 px-3 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer"
                  >
                    {SEMESTERS.map((sem, idx) => (
                      <option key={idx} value={sem}>
                        {sem.replace(' (Industrial Attachment)', '')}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Shift Selector */}
              <div>
                <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                  College Shift
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAuthShift('morning')}
                    className={`py-2 px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                      authShift === 'morning'
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold shadow-sm'
                        : 'border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    <Sun size={13} />
                    <span>1st Shift (Morning)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAuthShift('day')}
                    className={`py-2 px-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                      authShift === 'day'
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-semibold shadow-sm'
                        : 'border-[var(--surface-border)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    <Moon size={13} />
                    <span>2nd Shift (Day)</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                  Polytechnic Institute
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                    <Building size={15} />
                  </div>
                  <input
                    type="text"
                    list="landing-institutes"
                    placeholder="e.g. Dhaka Polytechnic Institute"
                    value={authPoly}
                    onChange={(e) => setAuthPoly(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                  <datalist id="landing-institutes">
                    {POLYTECHNIC_INSTITUTES.map((inst, idx) => (
                      <option key={idx} value={inst} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                    <Mail size={15} />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="student@gmail.com"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                  Password (Min 6 chars)
                </label>
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[var(--text-muted)]">
                    <Lock size={15} />
                  </div>
                  <input
                    type={showAuthPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[var(--surface-border)] bg-[var(--bg-base)] text-xs text-[var(--text-main)] placeholder:text-[var(--text-subtle)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAuthPassword(!showAuthPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer p-1"
                    title={showAuthPassword ? 'Hide password' : 'Show password'}
                  >
                    {showAuthPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="btn-primary w-full py-3 text-xs sm:text-sm font-bold cursor-pointer flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 mt-2"
              >
                <span>{authLoading ? 'Creating Account...' : 'Create Account & Setup Routine'}</span>
                <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>
      </motion.section>

      {/* 9. Interactive FAQ Accordion (SCROLL ANIMATED) */}
      <motion.section
        id="faq"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-8"
      >
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full badge-minimal text-[10px] font-mono">
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)]">
            Got Questions? We Have Answers.
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="clean-card overflow-hidden border-[var(--surface-border)] hover:border-[var(--surface-border-strong)] transition-all"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold text-[var(--text-main)]">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[var(--text-main)]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs text-[var(--text-muted)] leading-relaxed border-t border-[var(--surface-border)] pt-3">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* 10. Final Call to Action with Confetti Burst (SCROLL ANIMATED) */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center space-y-6"
      >
        <div className="clean-card p-8 sm:p-12 border-[var(--surface-border-strong)] bg-gradient-to-b from-[var(--surface-card)] via-[var(--bg-base)] to-[var(--surface-card)] shadow-2xl space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full badge-minimal text-xs font-mono">
            <span>GET STARTED FOR FREE</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-main)]">
            Ready to Take Command of Your Semester?
          </h2>

          <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-xl mx-auto leading-relaxed">
            Join thousands of diploma engineering students across Bangladesh managing their shifts, blackboard notes, and 5 hours of daily deep study.
          </p>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleStartOnboarding}
              className="btn-primary text-sm py-3 px-8 font-semibold shadow-xl flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
            >
              <Sparkles size={15} className="text-amber-400" />
              <span>Create My Routine Now</span>
              <ArrowRight size={15} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenAuth?.('signin')}
              className="btn-secondary text-sm py-3 px-8 font-semibold flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto"
            >
              <LogIn size={14} />
              <span>Sign In / Create Account</span>
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* 11. Enterprise Footer */}
      <footer className="border-t border-[var(--surface-border)] bg-[var(--surface-card)] py-8 px-4 sm:px-8 text-xs text-[var(--text-muted)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-[var(--accent-primary)] text-[var(--accent-primary-text)] font-bold text-[10px] flex items-center justify-center">
              PR
            </div>
            <span className="font-semibold text-[var(--text-main)]">PolyRoutine</span>
            <span className="text-[11px] text-[var(--text-subtle)] font-mono">
              • BTEB Diploma Engineering Workstation
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span>1st Shift (Morning)</span>
            <span>•</span>
            <span>2nd Shift (Day)</span>
            <span>•</span>
            <span>100% Offline-Ready</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
