(() => {
  "use strict";

  const translations = { tr: {
  "experience.role": "Geliştirici",
  "experience.fullTime": "Tam zamanlı",
  "experience.location": "İzmir, Türkiye",
  "experience.aicado.date": "AĞUSTOS 2024 — MAYIS 2026",
  "experience.aicado.sales": "Satış Büyümesi",
  "experience.aicado.strategy": "Büyüme Stratejileri",
  "experience.tag": "Web geliştirme",
  "certificates.document": "Sertifika",
  "certificates.google": "Google Dijital Atölye",
  "nav.experience": "Deneyim",
  "nav.education": "Eğitim",
  "nav.skills": "Yetkinlikler",
  "nav.certificates": "Sertifikalar",
  "nav.projects": "Projeler",
  "nav.volunteering": "Gönüllülük",
  "skip": "İçeriğe geç",
  "nav.contact": "Konuşalım",
  "hero.hello": "Merhaba, ben",
  "hero.subtitle": "Web ve mobil uygulamalar tasarlayıp geliştiriyorum.",
  "hero.description": "Farklı alanlarda çalışırken işin pek çok yönünü gördüm ve hâlâ öğreniyorum.",
  "hero.work": "Çalışmalarımı keşfet",
  "hero.about": "Beni tanıyın",
  "hero.caption": "Geliştirici bakışı. Tasarımcı özeni.",
  "focus.label": "ODAK ALANLARIM",
  "focus.frontend": "Frontend geliştirme",
  "focus.design": "Kullanıcı odaklı tasarım",
  "focus.ai": "Yapay zekâ ve no-code",
  "about.label": "HAKKIMDA",
  "about.title1": "Merakla başlar.",
  "about.title2": "Özenle geliştiririm.",
  "about.p1": "Kodsuz’da farklı işletmeler için web uygulamaları geliştirdim. Çalıştığım projelerin bir kısmı satış, sipariş ve stok takibi üzerineydi. İşin hem tasarım hem yazılım tarafında yer aldım. Bazen üzerinde çalıştığım şey bir sipariş ekranıydı, bazen de o ekrandaki bilgiyi başka bir sistemden getiren entegrasyondu.",
  "about.p2": "Kendi işlerimde mobil uygulamalara ve oyunlara yöneliyorum. Web tarafında genellikle çözmem gereken belli bir ihtiyaçla başlıyorum. Oyun geliştirirken çıkış noktam biraz farklı. Bazen aklımda yalnızca bir sahne oluyor ve önce onun küçük bir oynanabilir hâlini yapıyorum. Fikrin geri kalanı, onu telefonda denerken şekilleniyor.",
  "about.p3": "Son birkaç yılda yapay zekâ da yaptığım işin bir parçası oldu. Bu alanda en çok, bir modeli zaten kullandığım bir uygulamaya bağlayıp kendi örneklerimle denerken öğreniyorum. Özellikle verdiği yanıtın nerede işe yaradığını, nerede eksik kaldığını görmek ilgimi çekiyor.",
  "about.journey": "Deneyimimi inceleyin",
  "experience.label": "KARİYER",
  "experience.title": "İş deneyimi",
  "experience.intro": "Arayüzden arkasındaki entegrasyonlara kadar faydalı ürünler geliştiriyorum.",
  "experience.date": "HAZİRAN 2023 — KASIM 2026",
  "experience.b0": "Müşteri ihtiyaçlarına uygun web uygulamalarının geliştirilmesi ve özelleştirilmesi.",
  "experience.b1": "Daha iyi kullanıcı deneyimleri için arayüz tasarımının ve kullanılabilirliğin iyileştirilmesi.",
  "experience.b2": "Veritabanı yapılandırması, API bağlantıları ve dış servis entegrasyonları.",
  "experience.b3": "E-ticaret platformları ve iş yönetimi araçlarının geliştirilmesi.",
  "experience.b4": "Yapay zekâ yeteneklerinin web ürünlerine entegre edilmesi.",
  "education.label": "TEMEL",
  "education.title": "Eğitim",
  "education.degree0": "Yazılım Mühendisliği Lisans",
  "education.uni0": "Yaşar Üniversitesi",
  "education.degree1": "Bilgisayar Programcılığı Ön Lisans",
  "education.uni1": "Atatürk Üniversitesi",
  "skills.label": "ARAÇLARIM",
  "skills.title": "Yetkinlikler ve teknolojiler",
  "skills.intro": "Fikirleri hayata geçirirken kullandığım araçlar.",
  "skills.group0": "Frontend ve mobil",
  "skills.group1": "Tasarım ve no-code",
  "skills.group2": "Bulut ve araçlar",
  "skills.group3": "Backend ve veritabanı",
  "skills.group4": "Yapay zekâ ve otomasyon",
  "skills.group5": "Oyun ve 3D",
  "certificates.label": "ÖĞRENMEYE DEVAM",
  "certificates.title": "Sertifikalar",
  "certificates.name0": "Hi-Kod: Oyun Geliştirme",
  "certificates.name1": "Dijital Pazarlamanın Temelleri",
  "certificates.name2": "Konuşan Eller: İşaret Dili",
  "certificates.name3": "Programlamanın Temelleri",
  "projects.label": "SEÇİLİ ÇALIŞMALAR",
  "projects.title": "Fikirden ürüne.",
  "projects.intro": "Yapay zekâ, no-code ve web alanlarında katkı sunduğum projelerden bir seçki.",
  "projects.category0": "YAPAY ZEKÂ PLATFORMU",
  "projects.description0": "Kod yazmadan görsel, metin, ses ve video üretmeye olanak tanıyan üretken yapay zekâ araçları.",
  "projects.preview0": "Aicado önizlemesini büyüt",
  "projects.category1": "NO-CODE TOPLULUĞU",
  "projects.description1": "Türkiye’nin no-code topluluğu için birlikte öğrenme, üretme ve paylaşma alanı.",
  "projects.preview1": "Kodsuz.org önizlemesini büyüt",
  "projects.category2": "ŞABLON PAZAR YERİ",
  "projects.description2": "Daha düzenli ve verimli iş akışları için Notion şablonları ve kaynakları.",
  "projects.preview2": "Notion Insider önizlemesini büyüt",
  "projects.category3": "DİJİTAL ÜRÜNLER",
  "projects.description3": "İşletmelerin ihtiyaçlarıyla büyümek üzere no-code ile geliştirilen dijital ürünler.",
  "projects.preview3": "Kodsuz önizlemesini büyüt",
  "projects.category4": "İYİ YAŞAM PLATFORMU",
  "projects.description4": "Bütünsel iyi yaşam için öğrenme içeriklerini, egzersizleri ve kaynakları buluşturan bir platform.",
  "projects.preview4": "Miboso Wellbeing önizlemesini büyüt",
  "projects.category5": "GÖRÜNTÜLÜ İLETİŞİM",
  "projects.description5": "Jitsi altyapısıyla çalışan, farklı ekranlara uyumlu ve özelleştirilebilir bir video konferans şablonu.",
  "projects.preview5": "MeetFully önizlemesini büyüt",
  "projects.category6": "İŞ YÖNETİMİ",
  "projects.description6": "Hırdavat işletmeleri için satış, stok, sipariş, cari hesap ve katalog süreçlerini masaüstü ve mobilde bir araya getiren iş yönetimi yazılımı.",
  "projects.preview6": "Hırdavatçı AI önizlemesini büyüt",
  "projects.category8": "KURUMSAL WEB SİTELERİ",
  "projects.title8": "Hırdavat ve Kaynak Siteleri",
  "projects.description8": "Hırdavat ve kaynak firmaları için dört web sitesi: ürün katalogları, teklif alma ve test edilmiş ikinci el makineler.",
  "projects.preview8": "Hırdavat sitelerinin önizlemesini büyüt",
  "projects.mobileTitle": "Mobil uygulama geliştirme",
  "projects.mobileIntro": "Kişisel projelerim.",
  "projects.pier10.preview": "Pier 10 önizlemesini büyüt",
  "projects.pier10.category": "MOBİL OYUN",
  "projects.pier10.description": "Kurumuş bir deniz yatağında geçen birinci şahıs gözlem oyunu: her iskelede tuhaflığı fark edip doğru kapıyı seçiyorsun. Unity ile geliştirme aşamasında.",
  "projects.appearoffline.preview": "Appear Offline önizlemesini büyüt",
  "projects.appearoffline.store": "App Store’da Gör",
  "projects.appearoffline.category": "MOBİL OYUN",
  "projects.appearoffline.description": "Bir gece sohbeti oyunu: arkadaşlarınla yazışırken annen baban kapıya gelmeden ekranı kapatman gerekiyor. iOS ve Android için.",
  "projects.eventmap.preview": "Event Map önizlemesini büyüt",
  "projects.eventmap.category": "MOBİL UYGULAMA",
  "projects.eventmap.description": "İzmir’deki etkinlikleri her gün web’den toplayıp tarih, mekân ve fiyat bilgisiyle haritada gösteren uygulama. Flutter, Supabase ve yapay zekâ ile geliştirildi.",
  "projects.category7": "YAPAY ZEKÂ SATIŞ ASİSTANI",
  "projects.description7": "Ziyaretçilerinle konuşarak ürün öneren, soruları yanıtlayan ve sepete ekleyen yapay zekâ satış temsilcisi. Kodsuz.ai altyapısıyla çalışıyor.",
  "projects.preview7": "Reyon AI önizlemesini aç",
  "volunteering.label": "EKRANIN ÖTESİNDE",
  "volunteering.title": "Birlikte fayda üretmek.",
  "volunteering.intro": "Bildiklerimi paylaşmak, başkalarından öğrenmek ve topluluklara katkı sunmak.",
  "volunteering.since": "EKİM 2022’DEN BU YANA",
  "volunteering.pi": "Pi Gençlik Derneği",
  "volunteering.role": "Pixel ve Web Ekibi Üyesi",
  "volunteering.piDescription": "Pixel ekibiyle etkinlikler düzenliyor; derneğin ve diğer gençlik derneklerinin web sitelerini yönetmek için WebMaster ekibine katkı sunuyorum.",
  "volunteering.seminar": "EĞİTİM VE TOPLULUK",
  "volunteering.seminarDescription": "Yaygın eğitim yöntemlerini, çevresel değerleri, açık havada öğrenmeyi ve daha demokratik eğitim yaklaşımlarını ele alan bir seminer.",
  "volunteering.youthpass": "Youthpass belgesini görüntüle (PDF)",
  "volunteering.video": "Videoyu izle",
  "volunteering.quote": "Güzel şeyler,\nbir araya gelince başlar.",
  "contact.label": "İLETİŞİM",
  "contact.title1": "Aklınızda",
  "contact.title2": "bir fikir mi var?",
  "contact.intro": "Bir proje, bir fırsat veya sadece bir merhaba. Sizden haber almak isterim.",
  "contact.copy": "E-postayı kopyala",
  "contact.cv": "CV’mi iste",
  "form.name": "Adınız",
  "form.email": "E-posta adresiniz",
  "form.subject": "Konu nedir?",
  "form.message": "Mesajınız",
  "form.submit": "Mesajı gönder",
  "form.note": "Mesajınız doğrudan e-posta kutuma gelir.",
  "footer.top": "Başa dön",
  "mini.greeting": "Aklınızda bir şey mi var?",
  "mini.here": "Ben buradayım.",
  "mini.email": "Bana mail at",
  "mini.label": "Mini Sıla. Yürütmek için sağ ve sol ok tuşlarını kullanın veya etkileşim için düğmeye basın.",
  "mini.close": "Mini Sıla’yı gizle",
  "nav.label": "Ana menü",
  "menu.open": "Menüyü aç",
  "menu.close": "Menüyü kapat",
  "volunteering.piImage": "Pi Gençlik topluluk buluşması",
  "volunteering.seminarImage": "IS YOUR SCHOOL G.O.D.? seminerinin katılımcıları",
  "volunteering.workshopImage": "Topluluk atölyesi",
  "volunteering.eveningImage": "Açık havada topluluk etkinliği",
  "form.namePlaceholder": "Ad Soyad",
  "form.subjectPlaceholder": "Bir proje, bir fikir, bir fırsat…",
  "form.messagePlaceholder": "Biraz daha anlatın…",
  "preview.close": "Önizlemeyi kapat",
  "preview.watch": "YouTube’da izle",
  "contact.copied": "E-posta adresi kopyalandı.",
  "contact.copyFailed": "Kopyalama kullanılamıyor. Yukarıdaki e-posta adresini seçip kopyalayabilirsiniz.",
  "form.sent": "Mesajınız gönderildi.",
  "form.sending": "Gönderiliyor…",
  "form.error": "Gönderim doğrulanamadı. Tekrar deneyebilir veya e-posta adresimden bana ulaşabilirsiniz.",
  "meta.title": "Sıla Barışık — Yazılım Mühendisi",
  "meta.description": "Sıla Barışık — frontend geliştirme, kullanıcı odaklı tasarım ve yapay zekâ destekli ürünler üzerine çalışan yazılım mühendisi. İzmir, Türkiye."
}, en: {} };

  const root = document.documentElement;
  const languageButton = document.querySelector('.language-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  const preview = document.querySelector('.preview-dialog');
  const previewImage = preview.querySelector('.preview-image');
  const previewWatch = preview.querySelector('.preview-watch');
  const copyStatus = document.querySelector('.copy-status');
  const formStatus = document.querySelector('.form-status');
  const form = document.querySelector('.contact-form');
  const fields = form.querySelector('.contact-fields');
  const validation = document.createElement('p');
  validation.className = 'field-error';
  validation.id = 'contact-field-error';
  let invalidField = null;
  let statusKey = '';
  const translatedNodes = document.querySelectorAll('[data-i18n]');
  const translatedAttributes = [
    ['data-i18n-aria', 'aria-label'],
    ['data-i18n-alt', 'alt'],
    ['data-i18n-placeholder', 'placeholder']
  ];
  let language = 'en';
  let activeProject = null;
  let lastPreviewTrigger = null;

  // Keep the English HTML readable and usable before JavaScript runs.
  translatedNodes.forEach(node => {
    translations.en[node.dataset.i18n] = node.textContent;
  });
  translatedAttributes.forEach(([key, attribute]) => {
    document.querySelectorAll(`[${key}]`).forEach(node => {
      translations.en[node.getAttribute(key)] = node.getAttribute(attribute);
    });
  });
  Object.assign(translations.en, {
    'menu.close': 'Close navigation',
    'contact.copied': 'Email address copied.',
    'contact.copyFailed': 'Copy is unavailable. You can select and copy the email address above.',
    'form.sent': 'Message sent.',
    'form.sending': 'Sending…',
    'form.error': 'Could not confirm sending. Try again or use my email address.',
    'meta.title': document.title,
    'meta.description': document.querySelector('meta[name="description"]').content
  });

  const translate = key => translations[language][key] ?? translations.en[key] ?? '';

  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', translate(open ? 'menu.close' : 'menu.open'));
    navigation.classList.toggle('is-open', open);
  }

  function updatePreview() {
    if (!activeProject) return;
    const card = activeProject.closest('.project-card');
    document.getElementById('preview-title').textContent = card.querySelector('h3').textContent;
    preview.querySelector('.preview-description').textContent = card.querySelector('p').textContent;
    previewWatch.hidden = activeProject.dataset.preview !== 'reyonai';
  }

  function applyLanguage(next) {
    language = next === 'tr' ? 'tr' : 'en';
    root.lang = language;
    translatedNodes.forEach(node => { node.textContent = translate(node.dataset.i18n); });
    translatedAttributes.forEach(([key, attribute]) => {
      document.querySelectorAll(`[${key}]`).forEach(node => {
        node.setAttribute(attribute, translate(node.getAttribute(key)));
      });
    });
    languageButton.textContent = language === 'en' ? 'TR' : 'EN';
    languageButton.setAttribute('aria-label', language === 'en' ? 'Türkçeye geç' : 'Switch to English');
    document.title = translate('meta.title');
    document.querySelector('meta[name="description"]').content = translate('meta.description');
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = translate('meta.description');
    document.querySelector('.contact-links a').href = 'mailto:silabarisik@gmail.com?subject=' + encodeURIComponent(language === 'tr' ? 'CV talebi' : 'CV request');
    copyStatus.textContent = '';
    showStatus(statusKey);
    if (invalidField) validation.textContent = validationMessage(invalidField);
    setMenu(false);
    updatePreview();
    try { localStorage.setItem('sb.lang', language); } catch { /* Storage is optional. */ }
  }

  let savedLanguage = 'en';
  try { savedLanguage = localStorage.getItem('sb.lang') || 'en'; } catch { /* Use English. */ }
  applyLanguage(savedLanguage);
  languageButton.addEventListener('click', () => applyLanguage(language === 'en' ? 'tr' : 'en'));
  document.getElementById('year').textContent = new Date().getFullYear();

  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    const wasOpen = navigation.classList.contains('is-open');
    setMenu(false);
    // Move keyboard focus out of the menu that has just been hidden.
    if (wasOpen) {
      const section = document.querySelector(link.getAttribute('href'));
      if (section) {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
        section.addEventListener('blur', () => section.removeAttribute('tabindex'), { once: true });
      }
    }
  });
  document.querySelector('.header-contact').addEventListener('click', () => setMenu(false));
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', event => {
    if (event.matches) setMenu(false);
  });

  // Native dialog supplies focus containment and Escape-to-close behavior.
  document.querySelectorAll('[data-preview]').forEach(button => {
    button.addEventListener('click', () => {
      activeProject = button;
      lastPreviewTrigger = button;
      const source = button.querySelector('img');
      previewImage.src = source.src;
      previewImage.alt = source.alt;
      previewImage.hidden = false;
      updatePreview();
      preview.showModal();
      document.body.classList.add('preview-open');
    });
  });
  preview.querySelector('.preview-close').addEventListener('click', () => preview.close());
  preview.addEventListener('click', event => {
    if (event.target !== preview) return;
    const bounds = preview.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) preview.close();
  });
  preview.addEventListener('close', () => {
    document.body.classList.remove('preview-open');
    activeProject = null;
    previewImage.hidden = true;
    previewImage.removeAttribute('src');
    lastPreviewTrigger?.focus({ preventScroll: true });
  });

  document.querySelector('.copy-email').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('silabarisik@gmail.com');
      copyStatus.textContent = translate('contact.copied');
    } catch {
      copyStatus.textContent = translate('contact.copyFailed');
    }
  });

  function showStatus(key) {
    statusKey = key;
    formStatus.textContent = key ? translate(key) : '';
  }

  function validationMessage(field) {
    if (!field.value.trim()) return language === 'tr' ? 'Lütfen bu alanı doldurun.' : 'Please fill out this field.';
    if (field.name === 'email' && (field.validity.typeMismatch || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(field.value))) {
      return language === 'tr' ? 'Geçerli bir e-posta adresi girin.' : 'Enter a valid email address.';
    }
    return '';
  }

  function clearValidation() {
    if (!invalidField) return;
    invalidField.removeAttribute('aria-invalid');
    invalidField.removeAttribute('aria-describedby');
    validation.remove();
    invalidField = null;
  }

  form.hidden = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (fields.inert) return;
    clearValidation();
    for (const field of fields.querySelectorAll('input, textarea')) {
      const error = validationMessage(field);
      if (!error) continue;
      invalidField = field;
      validation.textContent = error;
      field.after(validation);
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', validation.id);
      field.focus();
      return;
    }
    const data = new FormData(form);
    const payload = Object.fromEntries([...data].map(([key, value]) => [key, value.trim()]));
    const button = form.querySelector('button[type="submit"]');
    if (button.disabled) return;
    button.disabled = true;
    showStatus('form.sending');
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.status !== 204) throw new Error('Send failed');
      if ([...data].every(([key, value]) => form.elements[key].value === value)) form.reset();
      fields.inert = true;
      form.classList.add('is-confirmed');
      showStatus('form.sent');
      await new Promise(resolve => setTimeout(resolve, 2600));
      form.classList.remove('is-confirmed');
      form.classList.add('is-returning');
      await new Promise(resolve => setTimeout(resolve, 750));
      form.classList.remove('is-returning');
      fields.inert = false;
      showStatus('');
    } catch {
      showStatus('form.error');
    } finally {
      button.disabled = false;
    }
  });
  form.addEventListener('input', event => {
    if (event.target === invalidField) clearValidation();
    if (statusKey === 'form.error') showStatus('');
  });

  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...navigation.querySelectorAll('a')];
  let scrollScheduled = false;
  function updateNavigation() {
    let currentId = '';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 165) currentId = section.id;
    }
    navLinks.forEach(link => {
      if (link.getAttribute('href') === `#${currentId}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scrollScheduled = false;
  }
  window.addEventListener('scroll', () => {
    if (scrollScheduled) return;
    scrollScheduled = true;
    requestAnimationFrame(updateNavigation);
  }, { passive: true });
  updateNavigation();
})();
