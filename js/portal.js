/**
 * Al Safwah Hotel - Captive Portal Controller
 * Features:
 * - Theme Switcher: Sliding Pill Switch with Stroke Sun and Crescent Moon (Zero Text)
 *   Colors harmonized with Brand Theme: Deep Burgundy & Royal Gold
 * - Layout: Theme Toggle and Language Button on opposite sides
 * - Enlarged Brand Logo
 * - Clean Background (Patterns removed in Dark and Light modes)
 * - Language Switcher: English (Default LTR) <-> Arabic (RTL)
 * - Preferred Language Dropdown: Strictly English and Arabic
 * - Complete Country Calling Codes
 * - Tactile pulse & coordinates ripple effect
 * - Revinate API payload construction
 */

document.addEventListener('DOMContentLoaded', () => {
  let currentLang = 'en';
  let currentTheme = 'dark';

  const i18n = {
    en: {
      langToggle: 'العربية',
      welcomeTitle: 'Welcome to <span class="gold-accent">Al Safwah Hotel Wi-Fi</span>',
      formTitle: 'Guest Registration',
      labelFirstName: 'First Name',
      phFirstName: 'abdulrahman',
      labelLastName: 'Last Name',
      phLastName: 'almasaabi',
      labelPhone: 'Phone Number',
      phPhone: '50 123 4567',
      labelEmail: 'Email Address',
      phEmail: 'almasaabi@example.com',
      labelLanguage: 'Preferred Language',
      labelRoom: 'Room Number (Optional)',
      phRoom: 'e.g. 1402',
      policyNotice: 'By connecting to the network, you agree to the <a href="https://sadaa.com.sa/terms-and-conditions/" target="_blank" rel="noopener noreferrer">Terms of Service</a> and <a href="https://sadaa.com.sa/privacy-policy/" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.',
      btnSubmit: 'Sign Me Up & Connect',
      btnConnecting: 'Connecting to Wi-Fi...',
      successTitle: 'Connected Successfully',
      successDesc: 'Welcome to Al Safwah Hotel. Your high-speed 1 Gbps connection is now active throughout the property.',
      sumGuest: 'Guest Name',
      sumPhone: 'Phone Number',
      sumEmail: 'Email',
      sumRoom: 'Room Number',
      sumSpeed: 'Connection Speed',
      sumSpeedVal: '1,000 Mbps Ultra Fast',
      reconnectBtn: 'Disconnect / Switch Profile',
      footerCopyright: '© 2026 Al Safwah Hotel. All rights reserved.',
      footerTerms: 'Terms of Service',
      footerPrivacy: 'Privacy Policy'
    },
    ar: {
      langToggle: 'English',
      welcomeTitle: 'أهلاً بكم في <span class="gold-accent">شبكة فندق الصفوة</span>',
      formTitle: 'تسجيل بيانات الضيف',
      labelFirstName: 'الاسم الأول',
      phFirstName: 'عبدالرحمن',
      labelLastName: 'اسم العائلة',
      phLastName: 'المصعبي',
      labelPhone: 'رقم الجوال',
      phPhone: '50 123 4567',
      labelEmail: 'البريد الإلكتروني',
      phEmail: 'almasaabi@example.com',
      labelLanguage: 'لغة التواصل المفضلة',
      labelRoom: 'رقم الغرفة (اختياري)',
      phRoom: 'مثال: 1402',
      policyNotice: 'بالاتصال بالشبكة، فإنك توافق على <a href="https://sadaa.com.sa/terms-and-conditions/" target="_blank" rel="noopener noreferrer">شروط الاستخدام</a> و <a href="https://sadaa.com.sa/privacy-policy/" target="_blank" rel="noopener noreferrer">سياسة الخصوصية</a>.',
      btnSubmit: 'اتصال بالإنترنت',
      btnConnecting: 'جاري الاتصال والتحقق...',
      successTitle: 'تم الاتصال بنجاح',
      successDesc: 'مرحباً بكم في فندق الصفوة. خدمة الإنترنت فائق السرعة (1 جيجابت) مفعلة الآن في كافة مرافق الفندق.',
      sumGuest: 'اسم الضيف',
      sumPhone: 'رقم الجوال',
      sumEmail: 'البريد الإلكتروني',
      sumRoom: 'رقم الغرفة',
      sumSpeed: 'سرعة الاتصال',
      sumSpeedVal: '1,000 ميجابت / فائقة السرعة',
      reconnectBtn: 'قطع الاتصال / تبديل الحساب',
      footerCopyright: '© 2026 فندق الصفوة. جميع الحقوق محفوظة.',
      footerTerms: 'شروط الاستخدام',
      footerPrivacy: 'سياسة الخصوصية'
    }
  };

  const langToggleBtn = document.getElementById('langToggleBtn');
  const langTextSpan = document.getElementById('langTextSpan');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const brandLogoImg = document.getElementById('brandLogoImg');
  const guestForm = document.getElementById('guestWifiForm');
  const submitBtn = document.getElementById('submitBtn');
  const formWrapper = document.getElementById('formWrapper');
  const successScreen = document.getElementById('successScreen');
  const reconnectBtn = document.getElementById('reconnectBtn');
  const languageSelect = document.getElementById('languageSelect');

  function applyLanguage(lang) {
    currentLang = lang;
    const isRtl = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.body.setAttribute('dir', isRtl ? 'rtl' : 'ltr');

    const texts = i18n[lang];

    langTextSpan.textContent = texts.langToggle;
    document.getElementById('welcomeTitle').innerHTML = texts.welcomeTitle;
    document.getElementById('formTitle').textContent = texts.formTitle;

    document.getElementById('labelFirstName').childNodes[0].textContent = texts.labelFirstName + ' ';
    document.getElementById('firstName').placeholder = texts.phFirstName;

    document.getElementById('labelLastName').childNodes[0].textContent = texts.labelLastName + ' ';
    document.getElementById('lastName').placeholder = texts.phLastName;

    document.getElementById('labelPhone').childNodes[0].textContent = texts.labelPhone + ' ';
    document.getElementById('phoneNumber').placeholder = texts.phPhone;

    document.getElementById('labelEmail').childNodes[0].textContent = texts.labelEmail + ' ';
    document.getElementById('email').placeholder = texts.phEmail;

    document.getElementById('labelLanguage').textContent = texts.labelLanguage;
    document.getElementById('labelRoom').textContent = texts.labelRoom;
    document.getElementById('roomNumber').placeholder = texts.phRoom;

    document.getElementById('policyNotice').innerHTML = texts.policyNotice;
    document.getElementById('submitBtnText').textContent = texts.btnSubmit;

    document.getElementById('successTitle').textContent = texts.successTitle;
    document.getElementById('successDesc').textContent = texts.successDesc;
    document.getElementById('sumGuestLabel').textContent = texts.sumGuest;
    document.getElementById('sumPhoneLabel').textContent = texts.sumPhone;
    document.getElementById('sumEmailLabel').textContent = texts.sumEmail;
    document.getElementById('sumRoomLabel').textContent = texts.sumRoom;
    document.getElementById('sumSpeedLabel').textContent = texts.sumSpeed;
    document.getElementById('sumSpeedVal').textContent = texts.sumSpeedVal;
    document.getElementById('reconnectBtnText').textContent = texts.reconnectBtn;

    document.getElementById('footerCopyright').textContent = texts.footerCopyright;
    document.getElementById('footerTerms').textContent = texts.footerTerms;
    document.getElementById('footerPrivacy').textContent = texts.footerPrivacy;

    if (languageSelect) {
      languageSelect.value = lang === 'ar' ? 'ar' : 'en';
    }
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);

    themeToggleBtn.setAttribute('aria-checked', theme === 'light' ? 'true' : 'false');
    themeToggleBtn.setAttribute('title', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');

    if (brandLogoImg) {
      if (theme === 'light') {
        brandLogoImg.src = brandLogoImg.getAttribute('data-light-src') || 'assets/logo_burgundy.svg';
      } else {
        brandLogoImg.src = brandLogoImg.getAttribute('data-dark-src') || 'assets/logo.svg';
      }
    }
  }

  langToggleBtn.addEventListener('click', () => {
    const nextLang = currentLang === 'en' ? 'ar' : 'en';
    applyLanguage(nextLang);
  });

  if (languageSelect) {
    languageSelect.addEventListener('change', (e) => {
      const chosen = e.target.value;
      if (chosen === 'ar' && currentLang !== 'ar') {
        applyLanguage('ar');
      } else if (chosen === 'en' && currentLang !== 'en') {
        applyLanguage('en');
      }
    });
  }

  themeToggleBtn.addEventListener('click', () => {
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });

  submitBtn.addEventListener('pointerdown', (e) => {
    submitBtn.classList.add('btn-pulse');
    createRipple(e);
  });

  ['pointerup', 'pointerleave', 'pointercancel'].forEach(evt => {
    submitBtn.addEventListener(evt, () => {
      submitBtn.classList.remove('btn-pulse');
    });
  });

  function createRipple(e) {
    const rect = submitBtn.getBoundingClientRect();
    const x = (e.clientX || (rect.left + rect.width / 2)) - rect.left;
    const y = (e.clientY || (rect.top + rect.height / 2)) - rect.top;

    const ripple = document.createElement('span');
    ripple.className = 'portal-ripple';
    const size = Math.max(rect.width, rect.height) * 1.5;
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x - size / 2}px`;
    ripple.style.top = `${y - size / 2}px`;

    submitBtn.appendChild(ripple);
    setTimeout(() => {
      ripple.remove();
    }, 700);
  }

  guestForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const countryCode = document.getElementById('countryCode').value;
    const phoneNumber = document.getElementById('phoneNumber').value.trim();
    const email = document.getElementById('email').value.trim();
    const languageCode = document.getElementById('languageSelect').value;
    const roomNumber = document.getElementById('roomNumber').value.trim();

    if (!firstName) {
      alert(currentLang === 'ar' ? 'يرجى إدخال الاسم الأول' : 'Please enter your first name');
      document.getElementById('firstName').focus();
      return;
    }
    if (!lastName) {
      alert(currentLang === 'ar' ? 'يرجى إدخال اسم العائلة' : 'Please enter your last name');
      document.getElementById('lastName').focus();
      return;
    }
    if (!phoneNumber || phoneNumber.length < 6) {
      alert(currentLang === 'ar' ? 'يرجى إدخال رقم جوال صحيح' : 'Please provide a valid phone number');
      document.getElementById('phoneNumber').focus();
      return;
    }
    if (!email || !email.includes('@')) {
      alert(currentLang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Please provide a valid email address');
      document.getElementById('email').focus();
      return;
    }

    const revinatePayload = {
      hotel: "Al Safwah Hotel",
      portalSource: "CaptiveWiFi_Revinate_V2",
      themeMode: currentTheme,
      guestProfile: {
        firstName: firstName,
        lastName: lastName,
        phone: `${countryCode}${phoneNumber}`,
        email: email,
        language: languageCode,
        roomNumber: roomNumber || null,
        policyAgreed: true,
        captiveTimestamp: new Date().toISOString()
      }
    };

    console.log("Revinate API Payload:", revinatePayload);

    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;

      formWrapper.style.display = 'none';
      document.querySelector('.welcome-section').style.display = 'none';
      successScreen.style.display = 'block';

      const fullName = `${firstName} ${lastName}`.trim();
      document.getElementById('sumGuestVal').textContent = fullName;
      document.getElementById('sumPhoneVal').textContent = `${countryCode} ${phoneNumber}`;
      document.getElementById('sumEmailVal').textContent = email;
      document.getElementById('sumRoomVal').textContent = roomNumber || (currentLang === 'ar' ? 'غير محدد' : 'Not specified');

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1100);
  });

  reconnectBtn.addEventListener('click', () => {
    successScreen.style.display = 'none';
    formWrapper.style.display = 'block';
    document.querySelector('.welcome-section').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  applyTheme('dark');
  applyLanguage('en');
});
