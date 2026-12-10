// ═══════════════════════════════════════════════════════════
//  📦  لیست محصولات — عرفان تک
//  
//  ➕ اضافه کردن محصول جدید:
//  ۱. بلوک { ... } را کپی کنید
//  ۲. id را یکی زیاد کنید (4, 5, 6, ...)
//  ۳. عکس را با نام <id>.jpg در images بگذارید
//  ۴. اطلاعات را پر کنید
// ═══════════════════════════════════════════════════════════

const PRODUCTS = [
  {
    id: 1,
    name: "PlayStation 4 Fat",
    nameFa: "پلی استیشن ۴ فت",
    category: "computer",
    price: 0,
    stock: 0,
    description: "",
    descriptionFa: "",
  },
  {
    id: 2,
    name: "Phone Stand for Filming",
    nameFa: "استند موبایل برای فیلم‌برداری",
    category: "mobile",
    price: 0,
    stock: 0,
    description: "",
    descriptionFa: "",
  },
  {
    id: 3,
    name: "Webcam",
    nameFa: "وبکم",
    category: "computer",
    price: 0,
    stock: 0,
    description: "",
    descriptionFa: "",
  },
];

// ─── دسته‌بندی‌ها (نیازی به تغییر نیست) ───
// mobile, audio, computer, networking, security, smart
const CATEGORIES = [
  { id: "mobile",      name: { en: "Mobile Accessories",     fa: "لوازم جانبی موبایل" }, icon: "📱" },
  { id: "audio",       name: { en: "Audio",                   fa: "صوتی" },                icon: "🎧" },
  { id: "computer",    name: { en: "Computer Accessories",    fa: "لوازم جانبی کامپیوتر" }, icon: "⌨️" },
  { id: "networking",  name: { en: "Internet & Networking",   fa: "اینترنت و شبکه" },      icon: "📡" },
  { id: "security",    name: { en: "Security & Surveillance", fa: "امنیت و نظارت" },       icon: "🔒" },
  { id: "smart",       name: { en: "Smart Technology",        fa: "فناوری هوشمند" },       icon: "🏠" },
];