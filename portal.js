/* Al Safwah Wi-Fi portal — MikroTik hotspot + Revinate
   لا تحتاج تعديل هذا الملف؛ الإعدادات في config.js */
(function () {
  var C = window.PORTAL_CONFIG || {};
  var HS = window.HS || {};
  C.hotel = C.hotel || { names: {} };
  C.revinate = C.revinate || {};
  C.login = C.login || { mode: 'trial' };

  var LANG_NAMES = { ar: 'العربية', en: 'English', ur: 'اردو', id: 'Bahasa Indonesia', tr: 'Türkçe', fr: 'Français' };
  var RTL = { ar: 1, ur: 1 };

  var I18N = {
    ar: {
      langLabel: 'اللغة',
      welcomePre: 'أهلاً بكم في', welcomeAccent: '{hotel}', welcomePost: '',
      formTitle: 'تسجيل بيانات الضيف',
      firstName: 'الاسم الأول', phFirst: 'مثال: عبدالرحمن',
      lastName: 'اسم العائلة', phLast: 'مثال: الأحمد', optional: 'اختياري',
      room: 'رقم الغرفة', phRoom: 'مثال: 1402',
      phone: 'رقم الجوال',
      email: 'البريد الإلكتروني',
      errFirst: 'اكتب اسمك الأول',
      errRoom: 'اكتب رقم غرفتك',
      errPhone: 'اكتب رقم جوال صحيح',
      errEmail: 'اكتب بريداً إلكترونياً صحيحاً، مثل name@mail.com',
      policyPre: 'بالاتصال بالشبكة، فإنك توافق على', terms: 'شروط الاستخدام', and: 'و', privacy: 'سياسة الخصوصية', policyPost: '.',
      submit: 'اتصل بالإنترنت', connecting: 'جارٍ الاتصال…',
      successTitle: 'تم الاتصال بنجاح', successDesc: 'مرحباً بكم في {hotel}. يمكنك تصفح الإنترنت الآن.',
      sumGuest: 'الضيف', sumRoom: 'الغرفة',
      continue: 'متابعة التصفح', logout: 'قطع الاتصال',
      statusTitle: 'حالة الاتصال', uptime: 'مدة الاتصال', left: 'الوقت المتبقي', data: 'البيانات (رفع / تنزيل)', ip: 'عنوان الجهاز',
      loggedOut: 'تم قطع الاتصال', loggedOutLead: 'شكراً لاستخدامك شبكة الفندق.', reconnect: 'الاتصال مرة أخرى',
      errorTitle: 'تعذّر الاتصال', backToLogin: 'العودة لصفحة الدخول',
      errGeneric: 'لم يكتمل الاتصال. أعد المحاولة أو تواصل مع الاستقبال.',
      errLimit: 'انتهت مدة الجلسة المجانية لهذا الجهاز. تواصل مع الاستقبال لتمديدها.',
      errSessions: 'عدد الأجهزة المتصلة وصل للحد الأقصى. افصل جهازاً أو تواصل مع الاستقبال.',
      errBusy: 'الشبكة مشغولة الآن. أعد المحاولة بعد لحظات.',
      help: 'للمساعدة، الاستقبال:',
      copyright: '© 2026 {hotel}. جميع الحقوق محفوظة.'
    },
    en: {
      langLabel: 'Language',
      welcomePre: 'Welcome to', welcomeAccent: '{hotel}', welcomePost: '',
      formTitle: 'Guest Registration',
      firstName: 'First name', phFirst: 'e.g. Abdulrahman',
      lastName: 'Last name', phLast: 'e.g. Almasaabi', optional: 'optional',
      room: 'Room number', phRoom: 'e.g. 1402',
      phone: 'Mobile number',
      email: 'Email address',
      errFirst: 'Enter your first name',
      errRoom: 'Enter your room number',
      errPhone: 'Enter a valid mobile number',
      errEmail: 'Enter a valid email, like name@mail.com',
      policyPre: 'By connecting to the network, you agree to the', terms: 'Terms of Service', and: 'and', privacy: 'Privacy Policy', policyPost: '.',
      submit: 'Connect to Wi-Fi', connecting: 'Connecting…',
      successTitle: 'Connected successfully', successDesc: 'Welcome to {hotel}. You’re ready to browse.',
      sumGuest: 'Guest', sumRoom: 'Room',
      continue: 'Continue browsing', logout: 'Disconnect',
      statusTitle: 'Connection status', uptime: 'Connected for', left: 'Time left', data: 'Data (up / down)', ip: 'Device address',
      loggedOut: 'You’re disconnected', loggedOutLead: 'Thank you for using the hotel Wi-Fi.', reconnect: 'Connect again',
      errorTitle: 'Couldn’t connect', backToLogin: 'Back to sign-in',
      errGeneric: 'The connection didn’t complete. Try again, or contact reception.',
      errLimit: 'Free session time for this device has ended. Contact reception to extend it.',
      errSessions: 'Too many devices are connected. Disconnect one or contact reception.',
      errBusy: 'The network is busy. Try again in a moment.',
      help: 'Need help? Reception:',
      copyright: '© 2026 {hotel}. All rights reserved.'
    },
    ur: {
      langLabel: 'زبان',
      welcomePre: '', welcomeAccent: '{hotel}', welcomePost: 'میں خوش آمدید',
      formTitle: 'مہمان کی رجسٹریشن',
      firstName: 'پہلا نام', phFirst: 'مثال: احمد',
      lastName: 'خاندانی نام', phLast: 'مثال: خان', optional: 'اختیاری',
      room: 'کمرہ نمبر', phRoom: 'مثال: 1402',
      phone: 'موبائل نمبر',
      email: 'ای میل',
      errFirst: 'اپنا پہلا نام لکھیں',
      errRoom: 'اپنا کمرہ نمبر لکھیں',
      errPhone: 'درست موبائل نمبر لکھیں',
      errEmail: 'درست ای میل لکھیں، جیسے name@mail.com',
      policyPre: 'نیٹ ورک سے منسلک ہو کر آپ', terms: 'شرائطِ استعمال', and: 'اور', privacy: 'رازداری کی پالیسی', policyPost: 'سے اتفاق کرتے ہیں۔',
      submit: 'انٹرنیٹ سے منسلک ہوں', connecting: 'منسلک ہو رہا ہے…',
      successTitle: 'کامیابی سے منسلک ہو گئے', successDesc: '{hotel} میں خوش آمدید۔ اب آپ انٹرنیٹ استعمال کر سکتے ہیں۔',
      sumGuest: 'مہمان', sumRoom: 'کمرہ',
      continue: 'براؤزنگ جاری رکھیں', logout: 'منقطع کریں',
      statusTitle: 'کنکشن کی صورتحال', uptime: 'منسلک رہنے کا وقت', left: 'باقی وقت', data: 'ڈیٹا (اپ لوڈ / ڈاؤن لوڈ)', ip: 'ڈیوائس ایڈریس',
      loggedOut: 'آپ منقطع ہو گئے ہیں', loggedOutLead: 'ہوٹل کا وائی فائی استعمال کرنے کا شکریہ۔', reconnect: 'دوبارہ منسلک ہوں',
      errorTitle: 'منسلک نہیں ہو سکا', backToLogin: 'سائن اِن پر واپس جائیں',
      errGeneric: 'کنکشن مکمل نہیں ہوا۔ دوبارہ کوشش کریں یا ریسیپشن سے رابطہ کریں۔',
      errLimit: 'اس ڈیوائس کا مفت وقت ختم ہو گیا ہے۔ مزید وقت کے لیے ریسیپشن سے رابطہ کریں۔',
      errSessions: 'بہت زیادہ ڈیوائسز منسلک ہیں۔ ایک منقطع کریں یا ریسیپشن سے رابطہ کریں۔',
      errBusy: 'نیٹ ورک مصروف ہے۔ تھوڑی دیر بعد دوبارہ کوشش کریں۔',
      help: 'مدد کے لیے ریسیپشن:',
      copyright: '© 2026 {hotel}۔ جملہ حقوق محفوظ ہیں۔'
    },
    id: {
      langLabel: 'Bahasa',
      welcomePre: 'Selamat datang di', welcomeAccent: '{hotel}', welcomePost: '',
      formTitle: 'Pendaftaran Tamu',
      firstName: 'Nama depan', phFirst: 'Contoh: Ahmad',
      lastName: 'Nama belakang', phLast: 'Contoh: Hidayat', optional: 'opsional',
      room: 'Nomor kamar', phRoom: 'Contoh: 1402',
      phone: 'Nomor ponsel',
      email: 'Alamat email',
      errFirst: 'Masukkan nama depan Anda',
      errRoom: 'Masukkan nomor kamar Anda',
      errPhone: 'Masukkan nomor ponsel yang valid',
      errEmail: 'Masukkan email yang valid, mis. name@mail.com',
      policyPre: 'Dengan terhubung ke jaringan, Anda menyetujui', terms: 'Ketentuan Layanan', and: 'dan', privacy: 'Kebijakan Privasi', policyPost: '.',
      submit: 'Hubungkan ke Wi-Fi', connecting: 'Menghubungkan…',
      successTitle: 'Berhasil terhubung', successDesc: 'Selamat datang di {hotel}. Anda sudah bisa menjelajah internet.',
      sumGuest: 'Tamu', sumRoom: 'Kamar',
      continue: 'Lanjutkan menjelajah', logout: 'Putuskan koneksi',
      statusTitle: 'Status koneksi', uptime: 'Lama terhubung', left: 'Sisa waktu', data: 'Data (unggah / unduh)', ip: 'Alamat perangkat',
      loggedOut: 'Koneksi terputus', loggedOutLead: 'Terima kasih telah menggunakan Wi-Fi hotel.', reconnect: 'Hubungkan lagi',
      errorTitle: 'Gagal terhubung', backToLogin: 'Kembali ke halaman masuk',
      errGeneric: 'Koneksi tidak berhasil. Coba lagi atau hubungi resepsionis.',
      errLimit: 'Waktu gratis untuk perangkat ini telah habis. Hubungi resepsionis untuk memperpanjang.',
      errSessions: 'Terlalu banyak perangkat terhubung. Putuskan salah satu atau hubungi resepsionis.',
      errBusy: 'Jaringan sedang sibuk. Coba lagi sebentar lagi.',
      help: 'Butuh bantuan? Resepsionis:',
      copyright: '© 2026 {hotel}. Hak cipta dilindungi.'
    },
    tr: {
      langLabel: 'Dil',
      welcomePre: '', welcomeAccent: '{hotel}', welcomePost: '’e hoş geldiniz',
      formTitle: 'Misafir Kaydı',
      firstName: 'Adınız', phFirst: 'Örn: Ahmet',
      lastName: 'Soyadınız', phLast: 'Örn: Yılmaz', optional: 'isteğe bağlı',
      room: 'Oda numarası', phRoom: 'Örn: 1402',
      phone: 'Cep telefonu',
      email: 'E-posta adresi',
      errFirst: 'Adınızı yazın',
      errRoom: 'Oda numaranızı yazın',
      errPhone: 'Geçerli bir cep telefonu numarası yazın',
      errEmail: 'Geçerli bir e-posta yazın, ör. name@mail.com',
      policyPre: 'Ağa bağlanarak şunları kabul etmiş olursunuz:', terms: 'Kullanım Koşulları', and: 've', privacy: 'Gizlilik Politikası', policyPost: '.',
      submit: 'Wi-Fi’ye bağlan', connecting: 'Bağlanıyor…',
      successTitle: 'Bağlantı kuruldu', successDesc: 'Hoş geldiniz! Artık internette gezinebilirsiniz.',
      sumGuest: 'Misafir', sumRoom: 'Oda',
      continue: 'Gezinmeye devam et', logout: 'Bağlantıyı kes',
      statusTitle: 'Bağlantı durumu', uptime: 'Bağlantı süresi', left: 'Kalan süre', data: 'Veri (yükleme / indirme)', ip: 'Cihaz adresi',
      loggedOut: 'Bağlantı kesildi', loggedOutLead: 'Otel Wi-Fi ağını kullandığınız için teşekkürler.', reconnect: 'Tekrar bağlan',
      errorTitle: 'Bağlanılamadı', backToLogin: 'Giriş sayfasına dön',
      errGeneric: 'Bağlantı tamamlanamadı. Tekrar deneyin veya resepsiyona başvurun.',
      errLimit: 'Bu cihazın ücretsiz süresi doldu. Uzatmak için resepsiyona başvurun.',
      errSessions: 'Çok fazla cihaz bağlı. Birinin bağlantısını kesin veya resepsiyona başvurun.',
      errBusy: 'Ağ şu anda meşgul. Birazdan tekrar deneyin.',
      help: 'Yardım için resepsiyon:',
      copyright: '© 2026 {hotel}. Tüm hakları saklıdır.'
    },
    fr: {
      langLabel: 'Langue',
      welcomePre: 'Bienvenue à', welcomeAccent: 'l’{hotel}', welcomePost: '',
      formTitle: 'Enregistrement du client',
      firstName: 'Prénom', phFirst: 'Ex. : Ahmed',
      lastName: 'Nom', phLast: 'Ex. : Benali', optional: 'facultatif',
      room: 'Numéro de chambre', phRoom: 'Ex. : 1402',
      phone: 'Numéro de mobile',
      email: 'Adresse e-mail',
      errFirst: 'Saisissez votre prénom',
      errRoom: 'Saisissez votre numéro de chambre',
      errPhone: 'Saisissez un numéro de mobile valide',
      errEmail: 'Saisissez un e-mail valide, ex. name@mail.com',
      policyPre: 'En vous connectant au réseau, vous acceptez les', terms: 'Conditions d’utilisation', and: 'et la', privacy: 'Politique de confidentialité', policyPost: '.',
      submit: 'Se connecter au Wi-Fi', connecting: 'Connexion…',
      successTitle: 'Connexion réussie', successDesc: 'Bienvenue ! Vous pouvez maintenant naviguer sur Internet.',
      sumGuest: 'Client', sumRoom: 'Chambre',
      continue: 'Continuer la navigation', logout: 'Se déconnecter',
      statusTitle: 'État de la connexion', uptime: 'Connecté depuis', left: 'Temps restant', data: 'Données (envoi / réception)', ip: 'Adresse de l’appareil',
      loggedOut: 'Vous êtes déconnecté', loggedOutLead: 'Merci d’avoir utilisé le Wi-Fi de l’hôtel.', reconnect: 'Se reconnecter',
      errorTitle: 'Connexion impossible', backToLogin: 'Retour à la connexion',
      errGeneric: 'La connexion n’a pas abouti. Réessayez ou contactez la réception.',
      errLimit: 'Le temps gratuit de cet appareil est écoulé. Contactez la réception pour le prolonger.',
      errSessions: 'Trop d’appareils sont connectés. Déconnectez-en un ou contactez la réception.',
      errBusy: 'Le réseau est occupé. Réessayez dans un instant.',
      help: 'Besoin d’aide ? Réception :',
      copyright: '© 2026 {hotel}. Tous droits réservés.'
    }
  };

  /* ---------- helpers ---------- */
  function store(k, v) {
    try {
      if (v === undefined) return window.localStorage.getItem(k);
      window.localStorage.setItem(k, v);
    } catch (e) { return null; }
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function isVar(v) { return !v || String(v).indexOf('$(') === 0; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var params = (function () {
    var o = {}; location.search.replace(/[?&]([^=&]+)=([^&]*)/g, function (_, k, v) { o[k] = decodeURIComponent(v); });
    return o;
  })();
  var preview = isVar(HS.linkLoginOnly) || params.preview === '1';
  var langs = (C.languages || ['ar', 'en']).filter(function (l) { return I18N[l]; });

  function pickLang() {
    var cand = [params.lang, store('portal_lang')];
    var nav = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < nav.length; i++) cand.push(String(nav[i]).slice(0, 2).toLowerCase());
    cand.push(C.defaultLang, langs[0]);
    for (var j = 0; j < cand.length; j++) if (cand[j] && langs.indexOf(cand[j]) > -1) return cand[j];
    return 'en';
  }
  var lang = pickLang();
  var theme = store('portal_theme') || C.defaultTheme || 'dark';

  function hotelName() { var n = C.hotel.names || {}; return n[lang] || n.en || ''; }
  function t(key) {
    var s = I18N[lang][key];
    if (s == null) s = I18N.en[key];
    if (s == null) return key;
    return s.replace('{hotel}', hotelName());
  }

  /* ---------- language ---------- */
  function applyLang() {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = RTL[lang] ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });

    var w = $('#welcomeTitle');
    if (w) {
      w.innerHTML = (t('welcomePre') ? esc(t('welcomePre')) + ' ' : '') +
        '<span class="gold-accent">' + esc(t('welcomeAccent')) + '</span>' +
        (t('welcomePost') ? (/^[’']/.test(t('welcomePost')) ? '' : ' ') + esc(t('welcomePost')) : '');
    }
    var policy = '<a href="' + esc(C.termsUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t('terms')) + '</a> ' +
      esc(t('and')) + ' <a href="' + esc(C.privacyUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t('privacy')) + '</a>';
    $$('[data-policy]').forEach(function (el) {
      var post = t('policyPost');
      el.innerHTML = esc(t('policyPre')) + ' ' + policy + (post === '.' ? '.' : ' ' + esc(post));
    });
    $$('[data-terms]').forEach(function (el) { el.href = C.termsUrl; el.textContent = t('terms'); });
    $$('[data-privacy]').forEach(function (el) { el.href = C.privacyUrl; el.textContent = t('privacy'); });
    $$('[data-copyright]').forEach(function (el) { el.textContent = t('copyright'); });

    var help = $('#helpLine');
    if (help) {
      help.hidden = !C.receptionPhone;
      var a = $('a', help);
      if (a) { a.textContent = C.receptionPhone; a.href = 'tel:' + C.receptionPhone; }
    }
    var sel = $('#langSelect');
    if (sel) sel.value = lang;
    renderQuickLinks();
    if (window.__portalAfterLang) window.__portalAfterLang();
  }

  function buildLangSelect() {
    var sel = $('#langSelect');
    if (!sel) return;
    sel.innerHTML = langs.map(function (l) {
      return '<option value="' + l + '" lang="' + l + '"' + (RTL[l] ? ' dir="rtl"' : '') + '>' + LANG_NAMES[l] + '</option>';
    }).join('');
    sel.addEventListener('change', function () {
      lang = sel.value; store('portal_lang', lang); applyLang();
    });
  }

  /* ---------- theme ---------- */
  function applyTheme() {
    var html = document.documentElement;
    html.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    var btn = $('#themeToggleBtn');
    if (btn) btn.setAttribute('aria-checked', theme === 'light' ? 'true' : 'false');
    $$('.brand-logo-img').forEach(function (img) {
      img.src = theme === 'light' ? (C.hotel.logoLight || img.src) : (C.hotel.logoDark || img.src);
    });
  }
  function initTheme() {
    var btn = $('#themeToggleBtn');
    if (btn) btn.addEventListener('click', function () {
      theme = theme === 'dark' ? 'light' : 'dark';
      store('portal_theme', theme);
      applyTheme();
    });
  }

  /* ---------- buttons: pulse + ripple ---------- */
  function initRipple() {
    $$('.portal-submit-btn').forEach(function (btn) {
      btn.addEventListener('pointerdown', function (e) {
        btn.classList.add('btn-pulse');
        var r = btn.getBoundingClientRect();
        var x = (e.clientX || (r.left + r.width / 2)) - r.left;
        var y = (e.clientY || (r.top + r.height / 2)) - r.top;
        var size = Math.max(r.width, r.height) * 1.5;
        var s = document.createElement('span');
        s.className = 'portal-ripple';
        s.style.width = s.style.height = size + 'px';
        s.style.left = (x - size / 2) + 'px';
        s.style.top = (y - size / 2) + 'px';
        btn.appendChild(s);
        setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 700);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
        btn.addEventListener(ev, function () { btn.classList.remove('btn-pulse'); });
      });
    });
  }

  /* ---------- quick links ---------- */
  function renderQuickLinks() {
    var box = $('#quickLinks');
    if (!box) return;
    var links = C.quickLinks || [];
    box.innerHTML = links.map(function (q) {
      return '<li><a href="' + esc(q.url) + '">' + esc(q[lang] || q.en || q.ar) + '</a></li>';
    }).join('');
    box.hidden = !links.length;
  }

  /* ---------- MikroTik login ---------- */
  function goSuccessPreview() {
    if (window.parent !== window) window.parent.postMessage('portal:go:success', '*');
    else location.href = 'alogin.html?preview=1&lang=' + lang;
  }

  function hotspotLogin() {
    if (preview) { setTimeout(goSuccessPreview, 1100); return; }
    if (C.login.mode === 'user') {
      var f = document.forms.sendin;
      var pw = C.login.password || '';
      if (HS.chapId && window.hexMD5) pw = window.hexMD5(HS.chapId + pw + HS.chapChallenge);
      f.username.value = C.login.username || '';
      f.password.value = pw;
      f.submit();
    } else {
      location.href = HS.linkLoginOnly + '?dst=' + HS.linkOrigEsc + '&username=T-' + HS.macEsc;
    }
  }

  function sendToRevinate(data) {
    var fn = C.revinate.submit;
    if (typeof fn !== 'function' || !window.Promise) return { then: function (cb) { cb(); } };
    var timeout = new Promise(function (res) { setTimeout(res, C.revinate.timeoutMs || 4000); });
    var call;
    try { call = Promise.resolve(fn(data)); } catch (e) { call = Promise.resolve(); }
    return Promise.race([call.catch(function () {}), timeout]);
  }

  function friendlyError(raw) {
    var e = String(raw || '').toLowerCase();
    if (!e) return '';
    if (e.indexOf('uptime limit') > -1 || e.indexOf('traffic limit') > -1) return t('errLimit');
    if (e.indexOf('no more sessions') > -1) return t('errSessions');
    if (e.indexOf('already authorizing') > -1 || e.indexOf('radius') > -1 || e.indexOf('pool') > -1) return t('errBusy');
    return t('errGeneric');
  }

  /* ---------- form ---------- */
  function setFieldError(input, key) {
    var group = input.closest('.form-group');
    var msg = $('.field-error', group);
    if (key) {
      group.classList.add('invalid');
      input.setAttribute('aria-invalid', 'true');
      msg.setAttribute('data-i18n', key);
      msg.textContent = t(key);
      msg.hidden = false;
    } else {
      group.classList.remove('invalid');
      input.removeAttribute('aria-invalid');
      msg.removeAttribute('data-i18n');
      msg.hidden = true;
    }
    return !key;
  }

  function initForm() {
    var form = $('#guestWifiForm');
    if (!form) return;
    var btn = $('#submitBtn');
    var routerErr = isVar(HS.error) ? '' : HS.error;
    var alertBox = $('#alert');
    window.__portalAfterLang = function () {
      if (routerErr && alertBox) { alertBox.textContent = friendlyError(routerErr); alertBox.hidden = false; }
    };

    var F = form.elements;
    var digits = function (v) { return v.replace(/[\s\-()]/g, ''); };
    var rules = [
      [F.firstName, function (v) { return v.trim().length >= 2 ? '' : 'errFirst'; }],
      [F.roomNumber, function (v) { return /^[A-Za-z0-9\-]{1,8}$/.test(v.trim()) ? '' : 'errRoom'; }],
      [F.phoneNumber, function (v) { return /^\d{6,14}$/.test(digits(v).replace(/^0+/, '')) ? '' : 'errPhone'; }],
      [F.email, function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'errEmail'; }]
    ];
    rules.forEach(function (r) {
      r[0].addEventListener('input', function () {
        if (r[0].closest('.form-group').classList.contains('invalid')) setFieldError(r[0], r[1](r[0].value));
      });
    });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (btn.classList.contains('is-loading')) return;
      var first = null;
      rules.forEach(function (r) {
        if (!setFieldError(r[0], r[1](r[0].value)) && !first) first = r[0];
      });
      if (first) { first.focus(); return; }

      var data = {
        firstName: F.firstName.value.trim(),
        lastName: F.lastName.value.trim(),
        roomNumber: F.roomNumber.value.trim(),
        countryCode: F.countryCode.value,
        phone: F.countryCode.value + digits(F.phoneNumber.value).replace(/^0+/, ''),
        email: F.email.value.trim(),
        language: lang,
        hotel: (C.hotel.names || {}).en || '',
        source: 'Wi-Fi Portal',
        timestamp: new Date().toISOString()
      };
      store('portal_guest', JSON.stringify({ firstName: data.firstName, roomNumber: data.roomNumber }));

      btn.classList.add('is-loading');
      btn.disabled = true;
      $('#submitBtnText').setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-label', t('connecting'));
      sendToRevinate(data).then(hotspotLogin);
    });
  }

  /* ---------- success page ---------- */
  function initSuccess() {
    var g = {};
    try { g = JSON.parse(store('portal_guest') || '{}') || {}; } catch (e) {}
    if (preview && !g.firstName) g = { firstName: 'Abdulrahman', roomNumber: '1402' };
    var gn = $('#sumGuestVal'), rn = $('#sumRoomVal');
    if (gn) { gn.textContent = g.firstName || ''; gn.closest('.summary-item').hidden = !g.firstName; }
    if (rn) { rn.textContent = g.roomNumber || ''; rn.closest('.summary-item').hidden = !g.roomNumber; }
    var sum = $('.session-summary');
    if (sum) sum.hidden = !g.firstName && !g.roomNumber;
    var c = $('#continueBtn');
    if (c) c.href = C.continueUrl || (isVar(HS.linkRedirect) ? '#' : HS.linkRedirect);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.getAttribute('data-page');
    buildLangSelect();
    initTheme();
    applyTheme();
    if (page === 'login') initForm();
    if (page === 'success') initSuccess();
    applyLang();
    initRipple();
  });

  window.Portal = { t: t, connect: hotspotLogin, config: C };
})();
