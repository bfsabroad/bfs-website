/* =====================================================================
   আমাদের লিডারশিপ — About Us পেজের টিম (এই ফাইলটা শুধু এখানেই বদলান)
   =====================================================================

   কীভাবে বদলাবেন:
   • name   = নাম (ইংরেজিতে লিখলেই হবে, দুই ভাষাতেই একই দেখাবে)
   • role   = পদ। bn = বাংলা, en = English
   • photo  = ছবির ঠিকানা। ছবিটা images/team/ ফোল্ডারে রাখুন,
              তারপর এখানে "images/team/ফাইলের-নাম.jpg" লিখুন।
              ছবি না থাকলে "" রাখুন — নামের প্রথম অক্ষর দেখাবে।
              ছবি খাড়া (portrait) হলে সবচেয়ে ভালো দেখায়, যেমন 800×1000।
   • bio    = ছোট পরিচিতি (ঐচ্ছিক)। না চাইলে "" রাখুন।
   • show   = false দিলে ওই ব্যক্তি ওয়েবসাইটে দেখাবে না (মুছতে হবে না)।

   প্রথম জন বড় কার্ডে উপরে দেখায়, বাকিরা নিচে সারিতে।
   নতুন কাউকে যোগ করতে একটা { ... }, ব্লক কপি করে নিচে পেস্ট করুন।
   ⚠️ প্রতিটা লেখা " " এর ভেতরে থাকবে, আর প্রতিটা } এর পরে কমা (,) থাকবে।
   ===================================================================== */

const LEADERS_TITLE = { bn: "আমাদের লিডারশিপ", en: "Our leadership" };
const LEADERS_SUB = { bn: "যাঁরা আপনার মালয়েশিয়া যাত্রার প্রতিটা ধাপে পাশে থাকেন", en: "The people who stand with you at every step of your Malaysia journey" };

const TEAM = [
  {
    name: "Ummay Sadia Sami",
    role: { bn: "সিইও ও প্রতিষ্ঠাতা", en: "CEO & Founder" },
    photo: "images/team/ummay-sadia-sami.jpg",
    bio: { bn: "", en: "" },
    show: true,
  },
  {
    name: "Maria Sharker",
    role: { bn: "জেনারেল ম্যানেজার ও হেড অফ স্টুডেন্ট কাউন্সেলর", en: "General Manager & Head of Student Counselor" },
    photo: "images/team/maria-sharker.jpg",
    bio: { bn: "", en: "" },
    show: true,
  },
  {
    name: "Irfan Ahmed",
    role: { bn: "অফিস ইন-চার্জ", en: "Office In-Charge" },
    photo: "images/team/irfan-ahmed.jpg",
    bio: { bn: "", en: "" },
    show: true,
  },
  {
    name: "Jihadul Islam Jihad",
    role: { bn: "সিনিয়র স্টুডেন্ট কাউন্সেলর", en: "Senior Student Counselor" },
    photo: "images/team/jihadul-islam-jihad.jpg",
    bio: { bn: "", en: "" },
    show: true,
  },
  {
    name: "Raisa",
    role: { bn: "সিনিয়র স্টুডেন্ট কাউন্সেলর", en: "Senior Student Counselor" },
    photo: "images/team/raisa.jpg",
    bio: { bn: "", en: "" },
    show: true,
  },
  {
    name: "Raisul Islam Ratul",
    role: { bn: "সিনিয়র স্টুডেন্ট কাউন্সেলর", en: "Senior Student Counselor" },
    photo: "images/team/raisul-islam-ratul.jpg",
    bio: { bn: "", en: "" },
    show: true,
  },
  {
    name: "MD Shahin",
    role: { bn: "সিনিয়র স্টুডেন্ট কাউন্সেলর", en: "Senior Student Counselor" },
    photo: "images/team/md-shahin.jpg",
    bio: { bn: "", en: "" },
    show: true,
  },
  {
    name: "Gazi MD Adnan Ehsan",
    role: { bn: "স্পোকেন ইংলিশ ও IELTS ইন্সট্রাক্টর", en: "Spoken English & IELTS Instructor" },
    photo: "images/team/gazi-md-adnan-ehsan.jpg",
    bio: { bn: "", en: "" },
    show: true,
  },
  {
    name: "MD Delowar Hossain",
    role: { bn: "ক্রিয়েটিভ টিম লিড", en: "Creative Team Lead" },
    photo: "images/team/md-delowar-hossain.jpg",
    bio: { bn: "", en: "" },
    show: true,
  },
];
