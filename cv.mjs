// Hakkımda / CV sayfası (/about/ ve /tr/about/).
// Telefon numarası ve ev adresi bilerek yok: bu sayfa herkese açık.

export const links = {
  linkedin: 'https://www.linkedin.com/in/faik-kobakoglu',
  github: 'https://github.com/faikkobakoglu',
};

export const cv = {
  en: {
    pageTitle: 'About',
    cmd: 'cat about.md',
    headline: 'Software Developer · AI-Assisted Development · iOS (Swift/SwiftUI)',
    location: 'Istanbul, Turkey',
    printLabel: 'Save as PDF',
    fullCv: 'Full CV →',
    sections: { summary: 'summary', experience: 'experience', projects: 'projects', skills: 'skills', education: 'education' },
    summary: 'Software developer with a Management Information Systems degree and 9 years of laboratory experience. I analyze business needs and turn them into working prototypes and MVPs with AI-assisted development. PeakGuard, which I built, became an official company project; fTV, written in Swift/SwiftUI, is live on the App Store.',
    experience: [
      {
        role: 'Senior Analyst',
        org: 'SGS Turkey',
        orgFull: 'SGS Supervise Gözetme Etüd Kontrol Servisleri A.Ş. · Istanbul',
        period: 'Nov 2017 – Present',
        items: [
          '<strong>PeakGuard (Project Owner):</strong> Built a decision-support app for peak integration and calibration checks on GC-MS/HPLC data and presented it to senior management; it was officially adopted and I now productize it with IT in the Innovation Team.',
          'Compound identification and quantification with GC-MS, HPLC and LC-MS/MS; mass spectrum interpretation with the NIST library and HPLC confirmation analyses.',
          'Method validation, calibration curves, control standards and result reporting under ISO/IEC 17025.',
          'Work to Good Laboratory Practice (GLP) principles in a high-volume lab; take part in TÜRKAK accreditation audits and support the training of new staff.',
        ],
      },
      {
        role: 'Production Assistant',
        org: 'PMS Plastik',
        orgFull: 'PMS Plastik San. Tic. Ltd. Şti.',
        period: 'Jan 2015 – Jan 2016',
        items: ['Monitored production stages of plastic products and ran the quality control process.'],
      },
    ],
    projects: [
      {
        name: 'fTV – IPTV Player (iOS / tvOS)',
        meta: 'Live on the App Store',
        href: '/projects/ftv/',
        items: [
          'Built a native iOS and tvOS app with Swift and SwiftUI and published it on the App Store for iPhone, iPad, Mac and Apple TV.',
          'Managed the App Store Connect release, in-app purchase and the privacy and support pages.',
        ],
      },
      {
        name: 'Other projects',
        meta: 'AI-assisted development with Claude Code',
        items: [
          '<strong>Certra:</strong> Lab reference standard and stock solution tracking with expiry alerts.',
          '<strong>Tomar</strong> (Python/PySide6 PDF editor) and <strong>Papyra</strong> (scanning and conversion) in development.',
        ],
      },
    ],
    skills: [
      ['Languages', 'Swift, Python, SQL, JavaScript, object-oriented programming (OOP)'],
      ['Mobile', 'SwiftUI, Core Data, JSON, Xcode, App Store Connect, tvOS'],
      ['AI & LLM tools', 'Claude Code, Claude, Cursor, GitHub Copilot; prompt and agent steering, rapid prototyping (PoC/MVP)'],
      ['Tools', 'Git, GitHub, Azure DevOps, Cloudflare Pages'],
      ['Laboratory', 'GC-MS, HPLC, LC-MS/MS, ISO/IEC 17025, GLP, method validation'],
      ['Spoken languages', 'English (B2) · Turkish (native)'],
    ],
    education: [
      ['B.Sc., Management Information Systems', 'Anadolu University', '2026'],
      ['B.Sc., Chemistry', 'Namık Kemal University', '2017'],
    ],
  },
  tr: {
    pageTitle: 'Hakkımda',
    cmd: 'cat hakkimda.md',
    headline: 'Yazılım Geliştirici · AI Destekli Geliştirme · iOS (Swift/SwiftUI)',
    location: 'İstanbul',
    printLabel: 'PDF olarak kaydet',
    fullCv: 'CV’nin tamamı →',
    sections: { summary: 'profil', experience: 'deneyim', projects: 'projeler', skills: 'yetkinlikler', education: 'eğitim' },
    summary: "Yönetim Bilişim Sistemleri mezunu, 9 yıllık laboratuvar deneyimine sahip yazılım geliştirici. İş ihtiyaçlarını analiz edip AI destekli geliştirmeyle çalışan prototip ve MVP'lere dönüştürüyorum. Geliştirdiğim PeakGuard şirketin resmî projesi oldu; Swift/SwiftUI ile yazdığım fTV App Store'da yayında.",
    experience: [
      {
        role: 'Senior Analyst',
        org: 'SGS Türkiye',
        orgFull: 'SGS Supervise Gözetme Etüd Kontrol Servisleri A.Ş. · İstanbul',
        period: 'Kasım 2017 – Günümüz',
        items: [
          "<strong>PeakGuard (Proje Sahibi):</strong> GC-MS/HPLC verisinde pik entegrasyonu ve kalibrasyon kontrolü yapan karar destek uygulamasını geliştirip üst yönetime sundum; proje resmî olarak kabul edildi, İnovasyon Takımı'nda BT ekibiyle ürünleştiriyoruz.",
          'GC-MS, HPLC ve LC-MS/MS ile bileşik tanımlama ve miktar tayini; NIST kütüphanesiyle kütle spektrumu yorumlama ve HPLC ile doğrulama analizleri.',
          'ISO/IEC 17025 kapsamında metot validasyonu, kalibrasyon eğrileri, kontrol standartları ve sonuç raporlama.',
          'Yüksek iş hacimli laboratuvarda İyi Laboratuvar Uygulamaları (GLP) prensiplerine uygun çalışma; TÜRKAK akreditasyon denetimlerine katılım ve yeni personelin eğitimine destek.',
        ],
      },
      {
        role: 'Üretim Asistanı',
        org: 'PMS Plastik',
        orgFull: 'PMS Plastik San. Tic. Ltd. Şti.',
        period: 'Ocak 2015 – Ocak 2016',
        items: ['Plastik ürünlerin üretim aşamalarını takip ettim ve kalite kontrol sürecini yürüttüm.'],
      },
    ],
    projects: [
      {
        name: 'fTV – IPTV Player (iOS / tvOS)',
        meta: "App Store'da yayında",
        href: '/projects/ftv/',
        items: [
          "Swift ve SwiftUI ile native iOS ve tvOS uygulaması geliştirip iPhone, iPad, Mac ve Apple TV için App Store'da yayınladım.",
          'App Store Connect yayın sürecini, uygulama içi satın almayı ve gizlilik/destek sayfalarını yönettim.',
        ],
      },
      {
        name: 'Diğer projeler',
        meta: 'Claude Code ile AI destekli geliştirme',
        items: [
          '<strong>Certra:</strong> Laboratuvar referans standart ve stok çözelti takibi, son kullanma uyarıları.',
          '<strong>Tomar</strong> (Python/PySide6 PDF düzenleyici) ve <strong>Papyra</strong> (tarama ve dönüştürme) geliştirme aşamasında.',
        ],
      },
    ],
    skills: [
      ['Diller', 'Swift, Python, SQL, JavaScript, nesne yönelimli programlama (OOP)'],
      ['Mobil', 'SwiftUI, Core Data, JSON, Xcode, App Store Connect, tvOS'],
      ['AI ve LLM araçları', 'Claude Code, Claude, Cursor, GitHub Copilot; prompt ve ajan yönlendirme, hızlı prototipleme (PoC/MVP)'],
      ['Araçlar', 'Git, GitHub, Azure DevOps, Cloudflare Pages'],
      ['Laboratuvar', 'GC-MS, HPLC, LC-MS/MS, ISO/IEC 17025, GLP, metot validasyonu'],
      ['Yabancı dil', 'İngilizce (B2) · Türkçe ana dil'],
    ],
    education: [
      ['Yönetim Bilişim Sistemleri (Lisans)', 'Anadolu Üniversitesi', '2026'],
      ['Kimya (Lisans)', 'Namık Kemal Üniversitesi', '2017'],
    ],
  },
};
