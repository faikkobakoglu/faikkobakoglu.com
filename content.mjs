// Sitenin bütün metinleri ve proje verileri burada.
// Yeni bir proje eklemek için `projects` listesine bir nesne eklemen yeterli.

export const site = {
  domain: 'https://faikkobakoglu.com',
  name: 'Faik Kobakoğlu',     // Türkçe sayfalar
  nameEn: 'Faik Kobakoglu',   // İngilizce sayfalar
  email: 'hello@faikkobakoglu.com', // Cloudflare Email Routing ile Gmail'e yönlenecek
  github: 'https://github.com/faikkobakoglu',
  year: 2026,
};

// Dil başına arayüz metinleri. Varsayılan dil İngilizce ("/"), Türkçe "/tr/" altında.
export const ui = {
  en: {
    htmlLang: 'en',
    prefix: '',
    nav: { projects: 'projects', about: 'about', contact: 'contact' },
    langName: 'English',
    heroCmd: 'whoami',
    heroTitle: 'Faik Kobakoglu.<br><span class="accent">Chemist</span>, app developer, maker.',
    heroText: 'From analytical instruments to mobile apps, from CAD drawings to 3D prints — I share what I build here, along with how I built it.',
    ctaProjects: 'See projects',
    ctaContact: 'Get in touch',
    projectsTitle: 'Projects',
    projectsCount: (n) => `${n} published`,
    aboutLabel: '// about',
    aboutTitle: 'Measure, build, write.',
    aboutText: [
      'I am a chemist by profession, working with GC-MS and HPLC instruments. I like measuring things, keeping them in order and building tools that actually work — and I develop my apps with the same mindset.',
      'Alongside software, I design my own hardware with 3D printing, laser cutting and CAD.',
    ],
    contactLabel: '// contact',
    contactTitle: 'Say hello.',
    contactText: 'Questions, ideas or feedback about my apps — I read every email.',
    status: { live: 'live', soon: 'coming soon' },
    details: 'Details',
    download: 'Download on the App Store',
    support: 'Support',
    privacy: 'Privacy Policy',
    backToProjects: '← all projects',
    notFoundTitle: 'Page not found',
    notFoundText: 'The page you are looking for does not exist or has moved.',
    home: 'Home',
    lastUpdated: 'Last updated',
  },
  tr: {
    htmlLang: 'tr',
    prefix: '/tr',
    nav: { projects: 'projeler', about: 'hakkımda', contact: 'iletişim' },
    langName: 'Türkçe',
    heroCmd: 'whoami',
    heroTitle: 'Faik Kobakoğlu.<br><span class="accent">Kimyager</span>, uygulama geliştirici, maker.',
    heroText: 'Analiz cihazlarından mobil uygulamalara, CAD çizimlerinden 3D baskıya kadar yaptığım her şeyi burada, nasıl yaptığımla birlikte paylaşıyorum.',
    ctaProjects: 'Projeleri gör',
    ctaContact: 'Bana yaz',
    projectsTitle: 'Projeler',
    projectsCount: (n) => `${n} yayında`,
    aboutLabel: '// hakkımda',
    aboutTitle: 'Ölçen, kuran, yazan.',
    aboutText: [
      'Mesleğim kimyagerlik; GC-MS ve HPLC cihazlarıyla analiz yapıyorum. Ölçmeyi, düzeni ve işe yarayan araçları seviyorum; uygulamalarımı da bu bakışla geliştiriyorum.',
      'Yazılımın yanında 3D yazıcı, lazer kesim ve CAD ile kendi donanımlarımı tasarlıyorum.',
    ],
    contactLabel: '// iletişim',
    contactTitle: 'Merhaba de.',
    contactText: 'Uygulamalarımla ilgili soru, fikir ya da geri bildirimin varsa yaz; her e-postayı okuyorum.',
    status: { live: 'yayında', soon: 'yakında' },
    details: 'Detaylar',
    download: "App Store'dan indir",
    support: 'Destek',
    privacy: 'Gizlilik Politikası',
    backToProjects: '← tüm projeler',
    notFoundTitle: 'Sayfa bulunamadı',
    notFoundText: 'Aradığın sayfa yok ya da taşınmış.',
    home: 'Ana sayfa',
    lastUpdated: 'Son güncelleme',
  },
};

// Projeler: sadece yayındakiler listeye girer (published: true).
export const projects = [
  {
    slug: 'ftv',
    published: true,
    name: 'fTV',
    tech: 'swift · swiftui · tvos',
    appStore: 'https://apps.apple.com/app/id6833165221',
    supportEmail: 'ftv.support.app@gmail.com',
    en: {
      summary: 'A clean, fast player for your own M3U and Xtream playlists on iPhone, iPad and Apple TV. Collects no data.',
      tagline: 'Your playlists, on the big screen.',
      intro: 'fTV is a media player that lets you watch your own M3U and Xtream playlists on iPhone, iPad and Apple TV with a simple, fast interface.',
      availability: 'On the App Store for iPhone, iPad, Mac and Apple TV. An Android and Google TV version is in the works. Try it free for 7 days, then pay once if you like it.',
      features: [
        ['iPhone, iPad and Apple TV', 'One app, on all your devices.'],
        ['Picture in Picture and AirPlay', 'Keep watching while you do other things, or send the stream to the big screen.'],
        ['Collects no data', 'No account, no tracking. Your playlists stay on your device.'],
      ],
      buildTitle: 'Behind the build',
      build: [
        'fTV is written in Swift and SwiftUI. A single Xcode project holds both the iOS and tvOS targets, so the iPhone, iPad and Apple TV apps share the same code.',
        'Typing a long playlist URL with a TV remote is painful, so fTV has an “Add with phone” feature: you send the source from your phone or computer to the TV over your home network.',
      ],
      disclaimer: 'fTV does not provide any streams, channels or content. You need to add your own playlist to use the app.',
    },
    tr: {
      summary: 'Kendi M3U ve Xtream listelerin için iPhone, iPad ve Apple TV’de sade ve hızlı bir oynatıcı. Veri toplamaz.',
      tagline: 'Listeleriniz, büyük ekranda.',
      intro: "fTV, kendi M3U ve Xtream oynatma listelerinizi iPhone, iPad ve Apple TV'de sade ve hızlı bir arayüzle izlemenizi sağlayan bir medya oynatıcıdır.",
      availability: "iPhone, iPad, Mac ve Apple TV için App Store'da. Android ve Google TV sürümü hazırlanıyor. 7 gün ücretsiz dene, beğenirsen tek seferlik öde.",
      features: [
        ['iPhone, iPad ve Apple TV', 'Tek uygulama, tüm cihazlarınızda.'],
        ['Picture in Picture ve AirPlay', 'Başka işler yaparken izlemeye devam edin, yayını büyük ekrana gönderin.'],
        ['Veri toplamaz', 'Hesap yok, takip yok. Listeleriniz yalnızca cihazınızda kalır.'],
      ],
      buildTitle: 'Nasıl yaptım',
      build: [
        'fTV, Swift ve SwiftUI ile yazıldı. Tek bir Xcode projesinde hem iOS hem tvOS hedefi var; iPhone, iPad ve Apple TV uygulamaları aynı kodu paylaşıyor.',
        'TV kumandasıyla uzun bir liste adresi yazmak eziyet; bu yüzden fTV\'de “Telefonla ekle” özelliği var: kaynağı telefonundan ya da bilgisayarından ev ağı üzerinden TV\'ye gönderiyorsun.',
      ],
      disclaimer: 'fTV herhangi bir yayın, kanal veya içerik sağlamaz. Uygulamayı kullanmak için kendi oynatma listenizi eklemeniz gerekir.',
    },
    // Gizlilik ve destek sayfaları (App Store linkleri bunlara gidecek)
    privacy: {
      updated: { en: 'December 13, 2026', tr: '13 Aralık 2026' },
      en: [
        [null, 'fTV is a media player app developed by Faik Kobakoglu. This policy explains how fTV handles your data.'],
        ['Data collection', 'fTV does not collect personal data. No account is required to use the app, and it contains no analytics, advertising or tracking.'],
        ['Data stored on your device', 'The sources you add (M3U links, Xtream Codes details), your favorites, watch progress and settings are stored only on your device. They are never sent to the developer or to third parties. Deleting the app deletes this data. On Android, if device backup is turned on, this data may be included in the Android backup in your own Google account; the developer has no access to it.'],
        ['Transfer over your home network', 'When you use “Add with phone”, source details are sent from your phone or computer directly to the device running fTV over your home network. They do not leave your network.'],
        ['Purchases', 'The free trial and fTV Pro purchases are processed by the store you downloaded the app from (Apple App Store or Google Play). fTV has no access to your payment details.'],
        ['Content', 'fTV does not provide any streams, channels or content. Everything you play comes from sources you add yourself, and you are responsible for using those sources lawfully.'],
        ["Children's privacy", 'fTV is not directed at children and does not knowingly collect personal data from anyone.'],
        ['Changes', 'If this policy changes, the new version will be published on this page with an updated “Last updated” date.'],
        ['Contact', 'Questions: <a href="mailto:ftv.support.app@gmail.com">ftv.support.app@gmail.com</a>'],
      ],
      tr: [
        [null, 'fTV, Faik Kobakoğlu tarafından geliştirilen bir medya oynatıcı uygulamasıdır. Bu politika, fTV\'nin verilerinizi nasıl ele aldığını açıklar.'],
        ['Toplanan veriler', 'fTV kişisel veri toplamaz. Uygulamayı kullanmak için hesap oluşturmanız gerekmez. Uygulamada analitik, reklam veya izleme aracı bulunmaz.'],
        ['Cihazınızda saklanan veriler', 'Eklediğiniz kaynaklar (M3U bağlantıları, Xtream Codes bilgileri), favorileriniz, izleme ilerlemeniz ve ayarlarınız yalnızca cihazınızda saklanır. Bu bilgiler geliştiriciye veya üçüncü taraflara gönderilmez. Uygulamayı sildiğinizde bu veriler de silinir. Android\'de cihaz yedeklemesi açıksa bu veriler, Google hesabınızdaki Android yedeğine dahil olabilir; geliştirici bu yedeğe erişemez.'],
        ['Ev ağı üzerinden aktarım', '“Telefonla ekle” özelliğini kullandığınızda kaynak bilgileri telefonunuzdan veya bilgisayarınızdan ev ağınız üzerinden doğrudan fTV\'nin çalıştığı cihaza gönderilir. Bu bilgiler ağınızın dışına çıkmaz.'],
        ['Satın almalar', 'Ücretsiz deneme ve fTV Pro satın alımları, uygulamayı indirdiğiniz mağaza (Apple App Store veya Google Play) tarafından işlenir. fTV ödeme bilgilerinize erişemez.'],
        ['İçerik', 'fTV herhangi bir yayın, kanal veya içerik sağlamaz. Oynatılan tüm içerik, kullanıcının kendi eklediği kaynaklardan gelir. Bu kaynakların yasal kullanımından kullanıcı sorumludur.'],
        ['Çocukların gizliliği', 'fTV çocuklara yönelik değildir ve hiçbir kullanıcıdan bilerek kişisel veri toplamaz.'],
        ['Değişiklikler', 'Bu politika güncellenirse yeni sürüm bu sayfada yayınlanır ve “Son güncelleme” tarihi değiştirilir.'],
        ['İletişim', 'Sorularınız için: <a href="mailto:ftv.support.app@gmail.com">ftv.support.app@gmail.com</a>'],
      ],
    },
    support: {
      en: {
        intro: 'fTV is a media player for watching M3U and Xtream playlists on iPhone, iPad and Apple TV. The app does not provide content; you need to add your own playlist to use it.',
        faqTitle: 'Frequently asked questions',
        faq: [
          ['How do I add my playlist?', 'In Settings, enter your M3U link or your Xtream server details (server address, username, password).'],
          ["Channels or content won't open", 'Check that your link is correct and working. The problem usually comes from the playlist provider. Also check your internet connection.'],
          ['Does fTV sell channels or content?', 'No. fTV is only a player; it does not provide or sell any streams, channels or playlists.'],
          ['Where is my data stored?', 'Your playlists and settings are stored only on your device. See the Privacy Policy for details.'],
        ],
        contactTitle: 'Contact us',
        contactText: 'If you have a problem or a suggestion, send an email. If possible, include your device model and operating system version.',
      },
      tr: {
        intro: "fTV, M3U ve Xtream oynatma listelerini iPhone, iPad ve Apple TV'de izlemenizi sağlayan bir medya oynatıcıdır. Uygulama içerik sağlamaz; kullanmak için kendi oynatma listenizi eklemeniz gerekir.",
        faqTitle: 'Sık sorulan sorular',
        faq: [
          ['Listemi nasıl eklerim?', 'Ayarlar bölümünden M3U bağlantınızı veya Xtream sunucu bilgilerinizi (sunucu adresi, kullanıcı adı, şifre) girin.'],
          ['Kanallar veya içerikler açılmıyor', 'Bağlantınızın doğru ve çalışır durumda olduğunu kontrol edin. Sorun genellikle liste sağlayıcısından kaynaklanır. İnternet bağlantınızı da kontrol edin.'],
          ['fTV kanal veya içerik satıyor mu?', 'Hayır. fTV yalnızca bir oynatıcıdır; herhangi bir yayın, kanal veya liste sağlamaz ya da satmaz.'],
          ['Verilerim nerede saklanıyor?', "Listeleriniz ve ayarlarınız yalnızca cihazınızda saklanır. Ayrıntılar için Gizlilik Politikası'na bakın."],
        ],
        contactTitle: 'Bize ulaşın',
        contactText: 'Sorun yaşıyorsanız veya öneriniz varsa e-posta gönderin. Mümkünse cihaz modelinizi ve işletim sistemi sürümünüzü belirtin.',
      },
    },
  },
];
