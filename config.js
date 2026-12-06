/* ============================================================
   إعدادات بوابة الواي فاي — عدّل هذا الملف فقط
   Wi-Fi portal settings — this is the only file you need to edit
   ============================================================ */
window.PORTAL_CONFIG = {

  /* اسم الفندق بكل لغة (اللغات غير الموجودة تستخدم الإنجليزي) */
  hotel: {
    names: {
      ar: 'فندق الصفوة',
      en: 'Al Safwah Hotel',
      ur: 'الصفوہ ہوٹل',
      id: 'Hotel Al Safwah',
      tr: 'Al Safwah Otel',
      fr: 'Hôtel Al Safwah'
    },
    logoDark: 'img/logo.svg',          // الشعار الذهبي (الوضع الداكن)
    logoLight: 'img/logo_burgundy.svg' // الشعار العنابي (الوضع الفاتح)
  },

  /* اللغات الظاهرة في القائمة المنسدلة أعلى الصفحة (بالترتيب) */
  languages: ['ar', 'en', 'ur', 'id', 'tr', 'fr'],

  /* اللغة الافتراضية إذا لم تكن لغة جهاز النزيل من القائمة */
  defaultLang: 'ar',

  /* الوضع الافتراضي: 'dark' (عنابي) أو 'light' (أبيض) */
  defaultTheme: 'dark',

  /* روابط الشروط والخصوصية (أضف نطاق sadaa.com.sa للـ walled garden) */
  termsUrl: 'https://sadaa.com.sa/terms-and-conditions/',
  privacyUrl: 'https://sadaa.com.sa/privacy-policy/',

  /* طريقة الدخول للشبكة بعد تعبئة النموذج
     'trial' : مستخدم تجريبي لكل جهاز (لا يحتاج إنشاء مستخدمين) — موصى به
     'user'  : مستخدم مشترك واحد (اسم وكلمة مرور تُنشأ في ميكروتيك) */
  login: {
    mode: 'trial',
    username: 'guest',
    password: 'CHANGE-ME'
  },

  /* ربط Revinate: دالة تستقبل بيانات النزيل وترسلها.
     تُستدعى بعد التحقق من النموذج وقبل الدخول للشبكة.
     إذا لم ترجع خلال timeoutMs يكمل النزيل الدخول حتى لا يعلق.
     data = { firstName, lastName, roomNumber, phone, countryCode, email, language, hotel, source, timestamp } */
  revinate: {
    submit: null,      // سيتم ضبطها بعد استلام سكربت Revinate
    timeoutMs: 4000
  },

  /* رقم الاستقبال يظهر أسفل الصفحة (اتركه فارغاً لإخفائه) */
  receptionPhone: '',

  /* روابط سريعة تظهر بعد الاتصال (اتركها [] لإخفائها).
     النص بالعربي والإنجليزي، وباقي اللغات تعرض الإنجليزي */
  quickLinks: [
    // { ar: 'قائمة طعام خدمة الغرف', en: 'In-room dining menu', url: 'https://...' }
  ],

  /* إلى أين يذهب النزيل بعد "متابعة التصفح".
     اتركه فارغاً لإرجاعه للصفحة التي كان يحاول فتحها */
  continueUrl: ''
};
