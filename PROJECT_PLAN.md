# 🚀 PolyRoutine (routine-app) - Enterprise Overhaul & Master Blueprint

> **Project Mission**: পলিটেকনিক ও ডিপ্লোমা ইঞ্জিনিয়ারিং শিক্ষার্থীদের জন্য আধুনিক, আল্ট্রা-স্লিক, এন্টারপ্রাইজ-গ্রেড (Linear/Raycast aesthetic) শিডিউলিং, টাস্ক ট্র্যাকিং, পোমোডোরো ফোকাস এবং একাডেমিক জিপিএ আর্কিটেকচার।

---

## 🏗️ আর্কিটেকচার ও টেক স্ট্যাক (Tech Stack)
- **Framework**: React 19 + Vite 8
- **Styling**: Tailwind CSS v4 + Custom Enterprise Design System (Tokens, CSS variables)
- **Motion & Physics**: Framer Motion (Page transitions, micro-interactions, layout morphing)
- **Drag & Drop**: `@dnd-kit/core` & `@dnd-kit/sortable`
- **Database & Persistence**: Offline-first LocalStorage + Firebase Firestore Realtime Cloud Sync
- **Focus Engine**: HTML5 Web Audio API (Synthesized White Noise, Pink Noise, Alpha Waves, Rain Generator)
- **Visuals**: Lucide Icons + Canvas Confetti

---

## 📋 এক্সিকিউশন প্ল্যান (8-Step Roadmap)

### ধাপ ১: Design System & Styling Tokens রিভ্যাম্প (`src/index.css`)
- [ ] **Ultra-sharp Contrast**: ডার্ক এবং লাইট মোডের ডিপ কনট্রাস্ট কালার প্যালেট তৈরি (Minimal Carbon `#090a0f` & Crisp White `#ffffff`)।
- [ ] **Glassmorphism & Depth**: Linear স্টাইলের কার্ড বর্ডার (`border-white/[0.08]`), স্লিক ব্যাকড্রপ-ব্লার (`backdrop-blur-xl`), সফট ইনার শ্যাডো এবং নিয়ন গ্লো অ্যাকসেন্ট।
- [ ] **Typography & Micro-tokens**: কোড পিল, ব্যাজ, স্ট্যাটাস ডট এবং মাইক্রো বাটন স্টেট।
- [ ] **Custom Animations**: Pulse glow, radar ping, spring bounce, shimmer skeleton লোডার।

### ধাপ ২: ফ্রেমার মোশন ও পেজ ট্রানজিশন (`App.jsx`, `Navigation.jsx`, `Header.jsx`)
- [ ] **AnimatePresence Tab Switching**: ট্যাব পরিবর্তনের সময় ডাইনামিক `fade & slide` ফ্রেমার মোশন ট্রানজিশন।
- [ ] **Magnetic Sliding Dock**: সাইডবার এবং মোবাইল ডকে একটিভ ইন্ডিকেটর বাবলকে `layoutId="activeTabIndicator"` দিয়ে ফ্লুইড ও স্প্রিং রূপ দেওয়া।
- [ ] **Live Class Radar**: হেডারে লাইভ ক্লাস চলাকালীন পালসিং রাডার উইজেট এবং কাউন্টডাউন ইন্ডিকেটর।

### ধাপ ৩: আল্ট্রা-স্লিক ড্যাশবোর্ড (`src/views/Dashboard.jsx`)
- [ ] **Live Visual Day Clock & Arc**: বর্তমান সময় অনুযায়ী ক্লাসের বাকি সময় ও পরবর্তী সেশনের কাউন্টডাউন আর্টওয়ার্ক।
- [ ] **GitHub-style Study Streak Heatmap**: প্রতিদিনের ৫ ঘণ্টার ফোকাস টার্গেট ট্র্যাক করার জন্য ভিজ্যুয়াল হিটম্যাপ।
- [ ] **Quick Command Ribbon**: এক ক্লিকে টাস্ক তৈরি, সাবজেক্ট ড্রিল-ডাউন বা পোমোডোরো শুরু করার অ্যাকশন বার।
- [ ] **Confetti & Delight**: স্লট বা ডেইলি টার্গেট কমপ্লিট করলে স্মুথ সেলিব্রেশন ইফেক্ট।

### ধাপ ৪: ভিজ্যুয়াল টাইমলাইন ও শিডিউল এডিটর (`src/views/RoutineEditor.jsx`)
- [ ] **Dual View Engine**: ক্লাসিক কার্ড লিস্ট ভিউ এবং গুগল ক্যালেন্ডার স্টাইল **Visual Time-Block Canvas** (০৮:০০ AM – ০৬:০০ PM)।
- [ ] **Time Conflict Auto-Detection**: ক্লাস বা ল্যাবের সময় ওভারল্যাপ হলে ইনস্ট্যান্ট সতর্কবার্তা ও স্মার্ট অ্যাডজাস্টমেন্ট।
- [ ] **One-Click Shift Switching**: ১ম শিফট (মর্নিং) ও ২য় শিফট (ডে)-এর মধ্যে ইনস্ট্যান্ট অপ্টিমাইজড শিডিউল জেনারেশন।

### ধাপ ৫: কানবান বোর্ড ও টাস্ক স্টুডিও (`src/views/TasksView.jsx`)
- [ ] **Interactive Kanban Board**: `To-Do` 📋, `In Progress` ⏳, `Completed` ✅ কলামে ড্র্যাগ-অ্যান্ড-ড্রপ সুবিধা।
- [ ] **Priority Matrix Filter**: Urgent, High, Medium, Low প্রায়োরিটি ফিল্টারিং ও ব্যাজ।
- [ ] **Direct Pomodoro Trigger**: সরাসরি টাস্ক কার্ড থেকে এক ক্লিকে ফোকাস সেশনে যাওয়ার সুবিধা।

### ধাপ ৬: সাউন্ডস্কেপ সমৃদ্ধ পোমোডোরো স্টুডিও (`src/components/PomodoroModal.jsx`)
- [ ] **Web Audio API Soundscapes**: কোনো এক্সটার্নাল MP3 ছাড়াই ব্রাউজার সিন্থেসাইজার দিয়ে হোয়াইট নয়েজ, ড্রপলেট ও আলফা ওয়েভ সাউন্ড জেনারেশন।
- [ ] **Minimalist Fullscreen Zen Mode**: পড়ার টেবিলে ফোকাস বাড়ানোর জন্য ফ্লিপ-ক্লক বা ডাইনামিক রিং স্টাইল ফুলস্ক্রিন ভিউ।
- [ ] **Task Binding**: কোন সাবজেক্টের জন্য কত মিনিট পড়া হলো তা স্বয়ংক্রিয়ভাবে অ্যানালিটিক্সে সেভ হওয়া।

### ধাপ ৭: BTEB সাবজেক্ট ও সিজিপিএ হাব (`src/views/SubjectsManager.jsx`, `src/views/Profile.jsx`)
- [ ] **BTEB T-P-C Breakdown**: থিওরি, প্র্যাকটিক্যাল ও ক্রেডিট আওয়ার অনুযায়ী সেমিস্টার লোড ক্যালকুলেশন।
- [ ] **Continuous Assessment Tracker**: কুইজ, মিডটার্ম ও প্র্যাকটিক্যাল মার্কস ট্র্যাকিং।
- [ ] **Animated Backup & Export**: এক ক্লিকে অফলাইন ব্যাকআপ ডাউনলোড এবং প্রিভিউ সহ ইমপোর্ট।

### ধাপ ৮: কোয়ালিটি ও প্রোডাকশন টেস্ট
- [ ] টাইপ ও লিন্ট এরর ফিক্স।
- [ ] `npm run build` চালিয়ে ১০০% এরর-ফ্রি প্রোডাকশন ভ্যালিডেশন।

---

*Document Generated: 2026-09-12 | Project Workspace: `d:\4th semister\routine-app`*
