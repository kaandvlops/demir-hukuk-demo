import type { Language, MonochromeTone } from "@/types/theme";

export interface EducationRecord {
  period: string;
  institution: string;
  program: string;
  detail: string;
}

export interface CaseDomain {
  id: string;
  number: string;
  jurisdiction: string;
  title: string;
  summary: string;
  points: string[];
}

export interface LegalArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  statuteRef: string;
  takeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export interface LocalizedContent {
  dir: "ltr" | "rtl";
  brand: {
    name: string;
    firm: string;
    monogram: string;
    location: string;
    role: string;
  };
  nav: {
    education: string;
    cases: string;
    articles: string;
    contact: string;
    cta: string;
  };
  tones: Record<MonochromeTone, string>;
  toneSwitcherLabel: string;
  hero: {
    eyebrow: string;
    headline: string;
    lead: string;
    primaryCta: string;
    whatsappCta: string;
    credentials: { label: string; value: string }[];
    portraitCaptionRole: string;
  };
  educationSection: {
    eyebrow: string;
    heading: string;
    intro: string;
    records: EducationRecord[];
    researchLabel: string;
    researchTopics: string[];
  };
  casesSection: {
    eyebrow: string;
    heading: string;
    note: string;
    inquireLabel: string;
    items: CaseDomain[];
  };
  articlesSection: {
    eyebrow: string;
    heading: string;
    hint: string;
    readLabel: string;
    items: LegalArticle[];
  };
  modal: {
    summaryTitle: string;
    closeAria: string;
    footerNote: string;
    ctaPrompt: string;
    callBtn: string;
    consultBtn: string;
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    lead: string;
    trLineLabel: string;
    whatsappLabel: string;
    irLinesLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      topicLabel: string;
      otherTopic: string;
      messageLabel: string;
      messagePlaceholder: string;
      privacyText: string;
      submitBtn: string;
      submittingBtn: string;
      privacyFoot: string;
      errName: string;
      errPhone: string;
      errMessage: string;
      errPrivacy: string;
      successTitle: string;
      successBody: string;
      refLabel: string;
      newRequestBtn: string;
    };
  };
  footer: {
    disclaimer: string;
    copyright: string;
  };
}

export const CONTACT_DATA = {
  trPhoneDisplay: "+90 553 762 26 86",
  trPhoneHref: "tel:+905537622686",
  whatsappHref: "https://wa.me/905537622686",
  irPhone1Display: "+98 914 128 43 73",
  irPhone1Href: "tel:+989141284373",
  irPhone2Display: "+98 936 392 35 26",
  irPhone2Href: "tel:+989363923526",
  emailPrimary: "kazem.dehghan@live.com",
  emailSecondary: "kdehkan@gmail.com",
};

export const MIZAN_CONTENT: Record<Language, LocalizedContent> = {
  tr: {
    dir: "ltr",
    brand: {
      name: "Kazım Dehghan",
      firm: "I.C.I • International Investment Consultant Lawyer",
      monogram: "I.C.I",
      location: "İstanbul, Türkiye",
      role: "Milletlerarası Özel Hukuk Uzmanı • Mizan Hukuk",
    },
    nav: {
      education: "Eğitim",
      cases: "Yürütülen Dosyalar",
      articles: "Yazılar",
      contact: "İletişim",
      cta: "Ön Görüşme",
    },
    tones: {
      white: "Beyaz",
      gray: "Gri",
      black: "Siyah",
    },
    toneSwitcherLabel: "Görünüm",
    hero: {
      eyebrow: "I.C.I • International Investment Consultant Lawyer • İstanbul",
      headline:
        "Türkiye ve uluslararası hukuk süreçlerinizde sade, şeffaf ve güvenilir danışmanlık.",
      lead: "İstanbul Üniversitesi Milletlerarası Özel Hukuk yüksek lisans derecesine ve yargı hukuku lisans eğitimine sahip Kazım Dehghan; Türkiye–İran arasında gayrimenkul, göç, aile, uluslararası ticaret ve yatırım hukuku süreçlerinde doğrudan hukuki rehberlik sunar.",
      primaryCta: "Ön Görüşme Talep Et",
      whatsappCta: "WhatsApp / +90 553 762 26 86",
      credentials: [
        { label: "Yüksek Lisans", value: "İstanbul Ünv. Milletlerarası Özel Hukuk" },
        { label: "Lisans", value: "Yargı Hukuku (Hukuk Lisansı)" },
        { label: "Çalışma Dilleri", value: "Türkçe • Farsça • İngilizce" },
      ],
      portraitCaptionRole: "Kurucu & Hukuk Danışmanı • İstanbul",
    },
    educationSection: {
      eyebrow: "Akademik Geçmiş",
      heading: "Eğitim ve Akademik Çalışmalar",
      intro:
        "İki hukuk sistemine (Türkiye ve İran) ve milletlerarası özel hukuk kurallarına hâkimiyet, sınır ötesi sözleşme ve uyuşmazlıklarda hak kayıplarını önlemenin temelidir.",
      records: [
        {
          period: "Yüksek Lisans (LL.M.)",
          institution: "İstanbul Üniversitesi",
          program: "Milletlerarası Özel Hukuk Anabilim Dalı",
          detail:
            "Yabancılık unsuru taşıyan sözleşmeler, uluslararası yetki, yabancı mahkeme kararlarının tanınması ve tenfizi ile yabancı yatırım hukuku üzerine uzmanlaşma.",
        },
        {
          period: "Lisans (LL.B.)",
          institution: "Hukuk Fakültesi — Yargı Hukuku",
          program: "Medeni, Ceza ve Usul Hukuku",
          detail:
            "Medeni hukuk, borçlar hukuku, ticaret hukuku, ceza hukuku ile medeni ve ceza yargılama usulü temelli lisans eğitimi.",
        },
        {
          period: "Aktif Görev",
          institution: "Mizan Hukuk & Danışmanlık — İstanbul",
          program: "Türkiye ve Uluslararası Hukuk Danışmanlığı",
          detail:
            "Türkiye'de ikamet eden, gayrimenkul edinen, evlilik veya ticari faaliyet yürüten yabancı ve yerli müvekkillere sözleşme inceleme, önleyici hukuk ve süreç takibi.",
        },
      ],
      researchLabel: "Öne Çıkan Akademik ve Hukuki İnceleme Başlıkları",
      researchTopics: [
        "Yabancı Yatırım Uyuşmazlıklarının Çözümü ve Yatırım Teşvik Hukuku",
        "Viyana Satım Sözleşmesi (CISG) ve İran Hukukunda Gecikme Tazminatı (Karşılaştırmalı İnceleme)",
        "Sözleşmeler Hukukunda İrade Özerkliği İlkesinin Yeri",
        "Enerji ve Petrol Hukukunun Tarihsel ve Hukuki Gelişimi",
      ],
    },
    casesSection: {
      eyebrow: "Uzmanlık ve Dosya Tecrübesi",
      heading: "Yürütülen Dava ve Danışmanlık Alanları",
      note: "Mesleki gizlilik kuralları gereği müvekkil kimlikleri paylaşılmaksızın, büromuzda aktif olarak takip edilen başlıca dosya türleri sunulmaktadır.",
      inquireLabel: "Bu konuda görüşme talep et",
      items: [
        {
          id: "gayrimenkul-tapu",
          number: "01",
          jurisdiction: "Türkiye • Tapu & Borçlar Hukuku",
          title: "Gayrimenkul Alım-Satımı, Sözleşme Kontrolü ve Dolandırıcılık Önleme",
          summary:
            "Türkiye'de taşınmaz satın alan yabancı ve yerli yatırımcıların sözleşme öncesi hukuki inceleme, tapu kayıt kontrolü, resmi vekâletname denetimi ve hak kaybı önleme süreçleri.",
          points: [
            "Emlak ofisi ön sözleşmelerinin ve ödeme şartlarının hukuki denetimi",
            "Tapu takyidat, ipotek, haciz ve yetki sınırlarının kontrolü",
            "Vatandaşlık amaçlı taşınmaz ediniminde yasal uygunluk süreci",
          ],
        },
        {
          id: "goc-yabancilar",
          number: "02",
          jurisdiction: "Türkiye • Yabancılar & Göç Hukuku",
          title: "Türkiye'de İkamet İzni, Göç ve Yabancıların Yasal Hakları",
          summary:
            "Türkiye'de geçici veya uzun dönem ikamet eden, eğitim gören ya da iş kuran yabancı uyruklu kişilerin kamu kurumları ve ticari hayattaki hukuki süreçlerinin doğru yönetilmesi.",
          points: [
            "İkamet izni, çalışma izni ve vatandaşlık başvurularında hukuki rehberlik",
            "İdari kararlara itiraz ve yasal süre takibi",
            "Kira, iş ve günlük ticari sözleşmelerde hakların korunması",
          ],
        },
        {
          id: "aile-evlilik",
          number: "03",
          jurisdiction: "Türkiye – İran • Milletlerarası Özel Hukuk",
          title: "Uluslararası Evlilik Tescili, Aile ve Boşanma Süreçleri",
          summary:
            "İran vatandaşı ile yabancı uyruklu kişilerin Türkiye'de evlilik tescili, evrak ve konsolosluk prosedürleri, boşanma, velayet ve yabancı kararların tanıma-tenfiz işlemleri.",
          points: [
            "Yabancı uyruklu evlilik tescilinde gerekli resmi evrakların hazırlanması",
            "Anlaşmalı ve çekişmeli boşanma süreçlerinin takibi",
            "Yurt dışında verilen boşanma kararlarının Türkiye'de tanınması",
          ],
        },
        {
          id: "ticaret-yatirim",
          number: "04",
          jurisdiction: "Uluslararası Ticaret • TTK & CISG",
          title: "Uluslararası Ticaret, Şirket Kuruluşu ve Yatırım Uyuşmazlıkları",
          summary:
            "Türkiye ile İran arasında faaliyet gösteren girişimciler ve şirketler için şirket kuruluşu, uluslararası satım sözleşmeleri, alacak tahsili ve tahkim/uyuşmazlık çözümü.",
          points: [
            "Yabancı sermayeli şirket kuruluşu ve ortaklık sözleşmeleri",
            "Uluslararası mal satımı (CISG) ve ticari teslim uyuşmazlıkları",
            "Yabancı yatırım uyuşmazlıklarında önleyici hukuki danışmanlık",
          ],
        },
        {
          id: "ceza-medeni",
          number: "05",
          jurisdiction: "Türkiye – İran • Karşılaştırmalı Hukuk",
          title: "Medeni Hukuk, Ceza Soruşturmaları ve Karşılaştırmalı Hukuk",
          summary:
            "Ekonomik uyuşmazlıklar, dolandırıcılık şikâyetleri, tazminat davaları ve iki ülke hukukunu ilgilendiren dosyalarda hukuki değerlendirme ve süreç koordinasyonu.",
          points: [
            "Taşınmaz ve ticari işlemlerde dolandırıcılık şikâyet süreçleri",
            "Sözleşme ihlali ve maddi tazminat dosyaları",
            "İran ve Türk hukuku arasında karşılaştırmalı hukuki mütalaa",
          ],
        },
      ],
    },
    articlesSection: {
      eyebrow: "Seçilmiş Yazılar",
      heading: "Hukuki Rehberler ve Değerlendirmeler",
      hint: "Tam metni okumak için başlığa tıklayınız.",
      readLabel: "Oku",
      items: [
        {
          id: "gayrimenkul-sozlesme-guvenligi",
          category: "Gayrimenkul Hukuku",
          title: "Türkiye'de Gayrimenkul Alımında Sözleşme ve Emlak Ofisi Güvenliği",
          excerpt:
            "Taşınmaz satın alırken yetki belgesi, resmi vekâletname sınırları, kapora ve emanet bırakılan kıymetli evraklarda dikkat edilmesi gereken temel kurallar.",
          readTime: "4 dk okuma",
          statuteRef: "TBK & Tapu Kanunu",
          takeaways: [
            "Emlak ofisinin matbu ve logolu kâğıdına sözleşme yazılması tek başına işlemin resmiyet kazandığı anlamına gelmez.",
            "Hisseli taşınmazlarda veya vekâletle yapılan satışlarda resmi vekâletnamenin yetki sınırları mutlaka doğrulanmalıdır.",
            "Emanet bırakılan çek, senet veya kapora tutarlarının iade koşulları sözleşmede açıkça tanımlanmalıdır.",
          ],
          sections: [
            {
              heading: "1. Yetki ve Resmiyet Kontrolü",
              paragraphs: [
                "Türkiye'de taşınmaz edinimi ve vatandaşlık süreçlerinde yoğunlaşan aracılık faaliyetleri nedeniyle, alıcıların imzaladıkları ön protokollerde ciddi hak kayıpları yaşanabilmektedir. İşleme başlamadan önce aracılık yapan emlak işletmesinin yasal yetki belgesine sahip olduğu ve satıcının tapu üzerindeki tasarruf yetkisi mutlaka teyit edilmelidir.",
                "Mülkiyet birden fazla paydaşa aitse veya satış bir vekil aracılığıyla yürütülüyorsa, noter onaylı resmi vekâletnamenin satış ve bedel tahsili yetkilerini açıkça kapsadığı kontrol edilmelidir.",
              ],
            },
            {
              heading: "2. Ödeme, Komisyon ve Kıymetli Evrak Şartları",
              paragraphs: [
                "Aracılık hizmet bedelinin oranı, ne zaman ve hangi şartla hak edileceği yazılı olarak belirlenmelidir. Sözleşme üzerinde sonradan yapılan silinti, kazıntı veya derkenar bulunup bulunmadığı kayıt altına alınmalı; kıymetli evrak veya teminat teslim ediliyorsa teslim şartları netleştirilmelidir.",
                "Karşı tarafın kimliği ve sıfatı bizzat doğrulanmadan ve taraflar hazır bulunmadan sözleşme imzalanmamalı; mümkünse her iki tarafın güvendiği iki tanığın imzasına yer verilmelidir.",
              ],
            },
          ],
        },
        {
          id: "turkiye-goc-yasal-haklar",
          category: "Yabancılar & Göç Hukuku",
          title: "Türkiye'ye Göç ve İkamet Sürecinde Hukuki Risklerden Korunma",
          excerpt:
            "Türkiye'de ikamet, çalışma veya eğitim amacıyla bulunan yabancıların mevzuat ve yerel uygulama bilgisizliğinden kaynaklanan maddi kayıpları önleme yolları.",
          readTime: "4 dk okuma",
          statuteRef: "6458 s. YUKK",
          takeaways: [
            "İkamet, çalışma, kira ve ticari işlemlerde yerel mevzuata uygun hareket etmek sonradan doğabilecek yüksek maliyetli uyuşmazlıkları önler.",
            "Resmi kurumlar ve özel sektörle yapılan her işlemde yazılı belge ve yasal süre takibi esastır.",
            "Süreç başlamadan önce önleyici hukuki danışmanlık almak hak kayıplarının önüne geçer.",
          ],
          sections: [
            {
              heading: "1. Mevzuat ve Uygulama Farklılıkları",
              paragraphs: [
                "Coğrafi yakınlık, kültürel bağlar ve Avrupa-Asya köprüsü konumu nedeniyle Türkiye; eğitim, ticaret ve kalıcı veya geçici yaşam için sıkça tercih edilmektedir. Ancak uygulamada karşılaşılan hukuki sorunların büyük kısmı, Türkiye'deki yasal düzenlemelerin ve resmi kurum prosedürlerinin yeterince bilinmemesinden kaynaklanmaktadır.",
              ],
            },
            {
              heading: "2. Önleyici Hukuki Destek",
              paragraphs: [
                "Kira sözleşmesi imzalama, işyeri açma, resmi başvuru ve ticari ortaklık adımlarından önce hukuki değerlendirme alınması, telafisi güç maddi ve hukuki zararların doğmasını engeller.",
              ],
            },
          ],
        },
        {
          id: "uluslararasi-evlilik-tescili",
          category: "Aile & Milletlerarası Özel Hukuk",
          title: "İran Vatandaşı ile Yabancı Uyruklu Evlilik Tescilinde Temel Belgeler",
          excerpt:
            "Türkiye'de yabancı uyrukluların resmi nikâh ve konsolosluk tescil işlemlerinde evrak hazırlığı, bekârlık belgesi ve tercüme-apostil adımları.",
          readTime: "3 dk okuma",
          statuteRef: "MÖHUK & Evlendirme Yönetmeliği",
          takeaways: [
            "Evlenme ehliyet belgesi (bekârlık belgesi) ve kimlik/pasaport kayıtlarının eksiksiz ve uyumlu olması gerekir.",
            "Yurt dışından temin edilen resmi belgelerin usulüne uygun konsolosluk tasdiki veya apostil ve yeminli tercümesi tamamlanmalıdır.",
            "Evlilik sonrası her iki ülke nüfus ve konsolosluk kayıtlarına tescil adımının takibi önemlidir.",
          ],
          sections: [
            {
              heading: "1. Resmi Nikâh Öncesi Hazırlık",
              paragraphs: [
                "Yabancılık unsuru taşıyan evliliklerde belediye evlendirme daireleri ile ilgili konsoloslukların istediği belgelerdeki küçük bir isim veya tarih uyuşmazlığı süreci aylarca uzatabilmektedir. Evrakların başvuru öncesinde hukuki kontrolden geçirilmesi işlemlerin sağlıklı ve hızlı ilerlemesini sağlar.",
              ],
            },
          ],
        },
        {
          id: "yabanci-yatirim-sozlesmeler",
          category: "Uluslararası Ticaret Hukuku",
          title: "Yabancı Yatırım Uyuşmazlıkları ve Sözleşmelerde İrade Serbestisi",
          excerpt:
            "Sınır ötesi ticari sözleşmelerde uygulanacak hukukun seçimi, yetkili mahkeme veya tahkim şartları ve yatırımcı haklarının sözleşmesel güvencesi.",
          readTime: "5 dk okuma",
          statuteRef: "MÖHUK & CISG",
          takeaways: [
            "Uluslararası ticari sözleşmelerde uygulanacak hukukun ve yetkili uyuşmazlık çözüm merciinin açıkça belirlenmesi kritik öneme sahiptir.",
            "İrade özerkliği ilkesi, kamu düzeni sınırları içinde taraflara öngörülebilir sözleşme mekanizmaları kurma imkânı tanır.",
            "Yabancı yatırım uyuşmazlıklarında tahkim ve uluslararası koruma mekanizmaları baştan planlanmalıdır.",
          ],
          sections: [
            {
              heading: "1. Sözleşmelerde Hukuk Seçimi ve Uyuşmazlık Çözümü",
              paragraphs: [
                "Farklı ülkelerde yerleşik taraflar arasında kurulan ticari ilişkilerde, sözleşmede hangi ülke hukukunun uygulanacağı ve uyuşmazlık halinde hangi mahkeme veya tahkim kurulunun yetkili olacağı açıkça kararlaştırılmadığında uzun ve maliyetli yetki tartışmaları ortaya çıkar.",
                "Milletlerarası özel hukuk ilkeleri çerçevesinde kaleme alınan net bir sözleşme, hem ticari güveni güçlendirir hem de olası uyuşmazlıklarda çözüm süresini kısaltır.",
              ],
            },
          ],
        },
      ],
    },
    modal: {
      summaryTitle: "Temel Noktalar",
      closeAria: "Yazıyı kapat",
      footerNote:
        "Bu metin yalnızca genel bilgilendirme amacıyla hazırlanmış olup somut olaylar için hukuki mütalaa yerine geçmez.",
      ctaPrompt: "Somut dosyanız hakkında değerlendirme için iletişime geçebilirsiniz.",
      callBtn: "Ara",
      consultBtn: "Ön Görüşme Talep Et",
    },
    contactSection: {
      eyebrow: "İletişim",
      heading: "Ön Görüşme ve Doğrudan İletişim",
      lead: "İstanbul'da yüz yüze veya WhatsApp / çevrim içi görüntülü görüşme ile hukuki değerlendirme planlamak için doğrudan ulaşabilir ya da aşağıdaki formu gönderebilirsiniz.",
      trLineLabel: "Türkiye Hattı (Telefon / WhatsApp / Telegram)",
      whatsappLabel: "WhatsApp ile Yazın",
      irLinesLabel: "İran İletişim Hatları",
      emailLabel: "E-posta",
      hoursLabel: "İletişim Saatleri",
      hoursValue: "Haftanın 7 günü randevu ve ön iletişim",
      form: {
        nameLabel: "Ad Soyad *",
        namePlaceholder: "Adınız ve soyadınız",
        phoneLabel: "Telefon / WhatsApp *",
        phonePlaceholder: "+90 5XX XXX XX XX",
        topicLabel: "Konu",
        otherTopic: "Diğer Hukuki Konular",
        messageLabel: "Kısa Özet *",
        messagePlaceholder: "Hukuki konunuzu kısaca özetleyebilirsiniz...",
        privacyText:
          "İletişim bilgilerimin yalnızca ön görüşme planlanması amacıyla kullanılmasını onaylıyorum.",
        submitBtn: "Ön Görüşme Talebi Gönder",
        submittingBtn: "Gönderiliyor...",
        privacyFoot: "Paylaşılan bilgiler gizlilik esasına göre korunur.",
        errName: "Lütfen adınızı ve soyadınızı giriniz.",
        errPhone: "Lütfen geçerli bir telefon veya WhatsApp numarası giriniz.",
        errMessage: "Lütfen konunuz hakkında kısa bir özet yazınız.",
        errPrivacy: "Lütfen gizlilik onayını işaretleyiniz.",
        successTitle: "Talebiniz Alındı",
        successBody:
          "Ön görüşme talebiniz iletilmiştir. En kısa sürede belirttiğiniz numaradan dönüş sağlanacaktır.",
        refLabel: "Referans Kodu",
        newRequestBtn: "Yeni talep oluştur",
      },
    },
    footer: {
      disclaimer:
        "Bu internet sitesi yalnızca bilgilendirme amacıyla hazırlanmıştır; hiçbir içerik hukuki taahhüt veya reklam niteliği taşımaz.",
      copyright: "© 2026 Kazım Dehghan — Mizan Hukuk & Danışmanlık. İstanbul.",
    },
  },

  fa: {
    dir: "rtl",
    brand: {
      name: "کاظم دهقان",
      firm: "دفتر حقوقی میزان",
      monogram: "م",
      location: "استانبول، ترکیه",
      role: "کارشناس ارشد حقوق بین‌الملل خصوصی و مشاور حقوقی",
    },
    nav: {
      education: "تحصیلات",
      cases: "حوزه‌های پرونده",
      articles: "نوشته‌ها",
      contact: "تماس",
      cta: "درخواست مشاوره",
    },
    tones: {
      white: "سفید",
      gray: "خاکستری",
      black: "مشکی",
    },
    toneSwitcherLabel: "نمای صفحه",
    hero: {
      eyebrow: "I.C.I • دفتر حقوقی میزان • استانبول",
      headline:
        "مشاوره حقوقی شفاف، دقیق و مطمئن در امور حقوقی ترکیه و بین‌الملل.",
      lead: "کاظم دهقان، دانش‌آموخته کارشناسی حقوق قضایی و کارشناسی ارشد حقوق بین‌الملل خصوصی از دانشگاه استانبول؛ ارائه‌دهنده مشاوره و پیگیری حقوقی در زمینه معاملات ملکی، مهاجرت و اقامت، ازدواج و خانواده، تجارت بین‌الملل و سرمایه‌گذاری خارجی در ترکیه.",
      primaryCta: "ثبت درخواست مشاوره",
      whatsappCta: "واتساپ / 2686 762 553 90+",
      credentials: [
        { label: "کارشناسی ارشد", value: "حقوق بین‌الملل خصوصی — دانشگاه استانبول" },
        { label: "کارشناسی", value: "حقوق قضایی" },
        { label: "زبان‌های کاری", value: "فارسی • ترکی استانبولی • انگلیسی" },
      ],
      portraitCaptionRole: "بنیان‌گذار و مشاور حقوقی • استانبول",
    },
    educationSection: {
      eyebrow: "سوابق علمی و دانشگاهی",
      heading: "تحصیلات و پژوهش‌های حقوقی",
      intro:
        "تسلط هم‌زمان بر نظام حقوقی ایران، قوانین جمهوری ترکیه و قواعد حقوق بین‌الملل خصوصی، پایه پیشگیری از خسارات مالی و حقوقی در قراردادها و پرونده‌های فرامرزی است.",
      records: [
        {
          period: "کارشناسی ارشد (LL.M.)",
          institution: "دانشگاه استانبول",
          program: "گرایش حقوق بین‌الملل خصوصی",
          detail:
            "تمرکز تخصصی بر قراردادهای دارای عنصر خارجی، صلاحیت قضایی بین‌المللی، شناسایی و اجرای آرای خارجی و حقوق سرمایه‌گذاری خارجی.",
        },
        {
          period: "کارشناسی (LL.B.)",
          institution: "دانشکده حقوق — رشته حقوق قضایی",
          program: "حقوق مدنی، جزا، تجارت و آیین دادرسی",
          detail:
            "آموزش جامع حقوق مدنی، قراردادها، حقوق تجارت، حقوق جزا و آیین دادرسی مدنی و کیفری.",
        },
        {
          period: "فعالیت حرفه‌ای",
          institution: "دفتر حقوقی میزان — استانبول",
          program: "مشاوره حقوقی در جمهوری ترکیه",
          detail:
            "ارائه مشاوره تخصصی، تنظیم و بررسی قراردادها و همراهی حقوقی هموطنان و سرمایه‌گذاران در شهرهای مختلف ترکیه.",
        },
      ],
      researchLabel: "گزیده پژوهش‌ها و مقالات تخصصی",
      researchTopics: [
        "حل و فصل اختلافات در سرمایه‌گذاری خارجی و عوامل تسهیل‌کننده جذب سرمایه",
        "مطالعه تطبیقی خسارت تأخیر تأدیه در حقوق ایران، فقه امامیه و کنوانسیون وین (CISG)",
        "جایگاه حاکمیت اراده در حقوق قراردادها",
        "سیر تحول حقوق نفت و حقوق انرژی",
      ],
    },
    casesSection: {
      eyebrow: "تخصص و سوابق پرونده",
      heading: "حوزه‌های پرونده و خدمات حقوقی",
      note: "با رعایت کامل اصول رازداری حرفه‌ای، عناوین اصلی پرونده‌ها و حوزه‌های تخصصی دفتر حقوقی میزان بدون ذکر نام موکلین ارائه شده است.",
      inquireLabel: "درخواست مشاوره در این موضوع",
      items: [
        {
          id: "gayrimenkul-tapu",
          number: "۰۱",
          jurisdiction: "ترکیه • حقوق املاک و قراردادها",
          title: "معاملات ملکی، بررسی قرارداد و پیشگیری از کلاهبرداری در ترکیه",
          summary:
            "بررسی حقوقی پیش از خرید ملک، استعلام سند (تاپو)، کنترل حدود اختیارات وکالتنامه‌های رسمی و تنظیم قراردادهای مطمئن جهت جلوگیری از تضرر خریداران.",
          points: [
            "بررسی مجوز رسمی بنگاه و اعتبار حقوقی قراردادهای ملکی",
            "کنترل مالکیت مشاع، وکالتنامه‌های رسمی و وضعیت رهن یا توقیف سند",
            "نظارت بر شرایط پرداخت، حق‌الزحمه و اسناد امانی",
          ],
        },
        {
          id: "goc-yabancilar",
          number: "۰۲",
          jurisdiction: "ترکیه • حقوق مهاجرت و اتباع خارجی",
          title: "مهاجرت، اقامت و حمایت از حقوق مقیمان و گردشگران در ترکیه",
          summary:
            "راهنمایی دقیق درباره قوانین، عرف اداری و حقوق قانونی اتباع ایرانی و خارجی مقیم یا تازه‌وارد در ترکیه جهت جلوگیری از ضرر و زیان مادی و اداری.",
          points: [
            "مشاوره حقوقی امور اقامت موقت، دائم، کار و تحصیل در ترکیه",
            "پیگیری مسائل حقوقی مرتبط با ادارات دولتی و قراردادهای روزمره",
            "حمایت حقوقی در قراردادهای اجاره و روابط تجاری",
          ],
        },
        {
          id: "aile-evlilik",
          number: "۰۳",
          jurisdiction: "ایران و ترکیه • حقوق بین‌الملل خصوصی",
          title: "ثبت ازدواج بین‌المللی، حقوق خانواده و پرونده‌های طلاق",
          summary:
            "راهنمایی و تکمیل مدارک ثبت ازدواج تبعه ایرانی با تبعه غیرایرانی، امور کنسولی، پرونده‌های طلاق توافقی و یک‌طرفه و شناسایی آرای خانواده.",
          points: [
            "تهیه و تطبیق مدارک لازم برای ثبت رسمی ازدواج با تبعه غیرایرانی",
            "مشاوره و پیگیری پرونده‌های طلاق، مهریه و حضانت",
            "پیگیری شناسایی و ثبت احکام خانواده در نظام حقوقی دو کشور",
          ],
        },
        {
          id: "ticaret-yatirim",
          number: "۰۴",
          jurisdiction: "تجارت بین‌الملل • قوانین ترکیه و CISG",
          title: "حقوق تجارت بین‌الملل، ثبت شرکت و اختلافات سرمایه‌گذاری",
          summary:
            "مشاوره ثبت شرکت در ترکیه، تنظیم قراردادهای بازرگانی بین‌المللی، وصول مطالبات تجاری و حل‌وفصل اختلافات سرمایه‌گذاری میان ایران و ترکیه.",
          points: [
            "تنظیم قراردادهای تجاری، مشارکت و نمایندگی فروش",
            "حل‌وفصل اختلافات قراردادهای بیع بین‌المللی و خسارت تأخیر",
            "مشاوره پیشگیرانه برای سرمایه‌گذاران و فعالان اقتصادی",
          ],
        },
        {
          id: "ceza-medeni",
          number: "۰۵",
          jurisdiction: "ایران و ترکیه • حقوق تطبیقی",
          title: "حقوق مدنی، جزا و مشاوره تطبیقی حقوق ایران و ترکیه",
          summary:
            "بررسی تخصصی پرونده‌های کیفری و مدنی، پیگیری شکایات کلاهبرداری ملکی و تجاری و ارائه تحلیل حقوقی تطبیقی در موضوعات مرتبط با دو کشور.",
          points: [
            "پیگیری حقوقی پرونده‌های کلاهبرداری و نقض تعهدات قراردادی",
            "دعاوی مطالبه خسارت و مسئولیت مدنی",
            "تحلیل تطبیقی قوانین ایران و ترکیه در پرونده‌های مشترک",
          ],
        },
      ],
    },
    articlesSection: {
      eyebrow: "نوشته‌های برگزیده",
      heading: "راهنماها و مقالات حقوقی",
      hint: "برای مطالعه متن کامل، روی عنوان کلیک کنید.",
      readLabel: "مطالعه",
      items: [
        {
          id: "gayrimenkul-sozlesme-guvenligi",
          category: "حقوق املاک",
          title: "نکات مهم در هنگام معامله در بنگاه‌های معاملات ملکی در ترکیه",
          excerpt:
            "اصول ضروری برای پیشگیری از کلاهبرداری در خرید ملک؛ بررسی مجوز، وکالت رسمی، شرایط چک و سفته امانی و نحوه امضای مطمئن قرارداد.",
          readTime: "۴ دقیقه مطالعه",
          statuteRef: "قانون تعهدات و ثبت ترکیه",
          takeaways: [
            "صرف نوشتن قرارداد روی اوراق چاپی و آرم‌دار بنگاه دلیل بر رسمی بودن معامله نیست.",
            "در املاک مشاع یا معاملات با وکالت، اعتبار وکالتنامه رسمی و حدود اختیارات باید کاملاً بررسی شود.",
            "شرایط تحویل و استرداد چک، سفته و مبالغ امانی باید دقیقاً در متن قرارداد قید شود.",
          ],
          sections: [
            {
              heading: "۱. بررسی مجوز بنگاه و حدود وکالت",
              paragraphs: [
                "با افزایش تبلیغات خرید ملک و اخذ شهروندی در ترکیه، بسیاری از مراجعین به دلیل عدم بررسی حقوقی پیش از امضا با خسارات سنگین مواجه می‌شوند. پیش از هر اقدام، دارای مجوز بودن بنگاه معاملات ملکی و اصالت سند مالکیت باید استعلام شود.",
                "در صورتی که ملک میان چند نفر مشاع باشد یا شخصی به وکالت معامله کند، وجود وکالتنامه رسمی معتبر و حدود کامل اختیارات فروش و دریافت ثمن باید بررسی گردد.",
              ],
            },
            {
              heading: "۲. ثبت دقیق اسناد، خط‌خوردگی و حضور شهود",
              paragraphs: [
                "میزان حق‌الزحمه دلال و شرایط پرداخت آن، نبود قلم‌خوردگی یا حاشیه‌نویسی در سند و مشخصات کامل اسناد تجاری امانی باید صریحاً در قرارداد درج شود. همچنین از امضای سند بدون حضور و احراز هویت طرف مقابل خودداری کرده و امضای دو گواه مورد اعتماد در ذیل قرارداد اخذ شود.",
              ],
            },
          ],
        },
        {
          id: "turkiye-goc-yasal-haklar",
          category: "مهاجرت و اقامت",
          title: "ترکیه و مهاجرت: آگاهی از قوانین برای پیشگیری از زیان مالی",
          excerpt:
            "چرا آشنایی با قوانین و عرف اداری ترکیه برای ایرانیان مقیم، دانشجویان و صاحبان کسب‌وکار پیش از هر اقدام مالی حیاتی است.",
          readTime: "۴ دقیقه مطالعه",
          statuteRef: "قانون اتباع خارجی ترکیه",
          takeaways: [
            "عدم آگاهی از قوانین و عرف رایج در ادارات دولتی و اصناف ترکیه، اصلی‌ترین عامل بروز خسارت مالی مهاجران است.",
            "پیش از امضای قرارداد اجاره، خرید ملک یا شروع کسب‌وکار، دریافت مشاوره حقوقی از بروز دعاوی طولانی جلوگیری می‌کند.",
            "ثبت مکتوب تمام توافقات و رعایت مهلت‌های قانونی در ترکیه ضروری است.",
          ],
          sections: [
            {
              heading: "۱. ضرورت شناخت قوانین پیش از اقدام",
              paragraphs: [
                "ترکیه به دلیل نزدیکی فرهنگی و موقعیت جغرافیایی میان آسیا و اروپا، مقصدی پرطرفدار برای اقامت، تحصیل و کسب‌وکار هموطنان است. با این حال ناآشنایی با مقررات اداری و حقوقی این کشور اغلب موجب مشکلات پیچیده و خسارات مالی می‌شود.",
                "مشاوره حقوقی پیشگیرانه پیش از انعقاد قراردادها یا انجام امور اداری، بهترین راهکار برای حفظ سرمایه و آرامش حقوقی در دوره اقامت است.",
              ],
            },
          ],
        },
        {
          id: "uluslararasi-evlilik-tescili",
          category: "حقوق خانواده",
          title: "مدارک لازم برای ثبت ازدواج تبعه ایرانی با تبعه غیرایرانی در ترکیه",
          excerpt:
            "مراحل و مدارک ضروری برای تسریع روند ثبت رسمی ازدواج بین‌المللی، گواهی تجرد، ترجمه رسمی و تاییدیه‌های کنسولی.",
          readTime: "۳ دقیقه مطالعه",
          statuteRef: "حقوق بین‌الملل خصوصی",
          takeaways: [
            "تطابق کامل مشخصات هویتی در گذرنامه، شناسنامه و گواهی تجرد از طولانی شدن روند ثبت جلوگیری می‌کند.",
            "مدارک صادرشده در خارج باید دارای تاییدیه کنسولی یا آپوستیل و ترجمه رسمی معتبر باشند.",
            "پس از ثبت رسمی در شهرداری، پیگیری ثبت واقعه در مراجع کنسولی هر دو کشور ضروری است.",
          ],
          sections: [
            {
              heading: "۱. آماده‌سازی دقیق اوراق و مدارک",
              paragraphs: [
                "در پرونده‌های ازدواج تبعه ایرانی با تبعه غیرایرانی، کوچک‌ترین نقص در مدارک تجرد یا اختلاف در املای نام‌ها می‌تواند موجب رد درخواست یا تأخیر چندماهه شود. کنترل حقوقی مدارک پیش از مراجعه، روند ثبت را شفاف و سریع می‌کند.",
              ],
            },
          ],
        },
        {
          id: "yabanci-yatirim-sozlesmeler",
          category: "تجارت بین‌الملل",
          title: "حل و فصل اختلافات سرمایه‌گذاری خارجی و حاکمیت اراده در قراردادها",
          excerpt:
            "نقش تعیین قانون حاکم، شرط داوری و شفافیت تعهدات در حفظ امنیت حقوقی قراردادهای تجاری و سرمایه‌گذاری فرامرزی.",
          readTime: "۵ دقیقه مطالعه",
          statuteRef: "حقوق تجارت بین‌الملل و CISG",
          takeaways: [
            "در قراردادهای بین‌المللی تعیین شفاف قانون حاکم و مرجع حل اختلاف (دادگاه یا داوری) اهمیت بنیادین دارد.",
            "اصل حاکمیت اراده به طرفین اجازه می‌دهد چارچوب حقوقی قابل پیش‌بینی و متناسب با معامله طراحی کنند.",
            "پیش‌بینی دقیق شرایط فورس‌ماژور و خسارت تأخیر تأدیه از دعاوی پرهزینه جلوگیری می‌کند.",
          ],
          sections: [
            {
              heading: "۱. امنیت حقوقی در قراردادهای فرامرزی",
              paragraphs: [
                "در معاملات میان بازرگانان و سرمایه‌گذاران دو کشور، سکوت قرارداد درباره قانون حاکم یا مرجع رسیدگی موجب تعارض قوانین و اطاله دادرسی می‌شود. تنظیم حرفه‌ای قرارداد بر پایه اصول حقوق بین‌الملل خصوصی، تضمین‌کننده حقوق طرفین است.",
              ],
            },
          ],
        },
      ],
    },
    modal: {
      summaryTitle: "نکات کلیدی",
      closeAria: "بستن نوشته",
      footerNote:
        "این متن صرفاً جهت اطلاع‌رسانی عمومی تهیه شده و جایگزین مشاوره حقوقی اختصاصی برای پرونده مشخص نیست.",
      ctaPrompt: "برای بررسی دقیق موضوع خود می‌توانید درخواست مشاوره ثبت کنید.",
      callBtn: "تماس تلفنی",
      consultBtn: "درخواست مشاوره",
    },
    contactSection: {
      eyebrow: "پل ارتباطی",
      heading: "مشاوره و تماس مستقیم",
      lead: "برای هماهنگی جلسه حضوری در استانبول یا مشاوره تلفنی و آنلاین (واتساپ و تلگرام) می‌توانید مستقیماً تماس بگیرید یا فرم زیر را ارسال کنید.",
      trLineLabel: "خط ترکیه (تلفن / واتساپ / تلگرام)",
      whatsappLabel: "ارسال پیام در واتساپ",
      irLinesLabel: "خطوط تماس ایران",
      emailLabel: "پست الکترونیک",
      hoursLabel: "پاسخ‌گویی",
      hoursValue: "همه روزهای هفته با هماهنگی قبلی",
      form: {
        nameLabel: "نام و نام خانوادگی *",
        namePlaceholder: "نام و نام خانوادگی شما",
        phoneLabel: "شماره تماس / واتساپ *",
        phonePlaceholder: "0090 5XX XXX XX XX",
        topicLabel: "موضوع حقوقی",
        otherTopic: "سایر موضوعات حقوقی",
        messageLabel: "خلاصه موضوع *",
        messagePlaceholder: "شرح کوتاهی از موضوع حقوقی خود بنویسید...",
        privacyText:
          "تأیید می‌کنم که اطلاعات تماس من صرفاً جهت هماهنگی جلسه مشاوره استفاده شود.",
        submitBtn: "ارسال درخواست مشاوره",
        submittingBtn: "در حال ارسال...",
        privacyFoot: "کلیه اطلاعات ارسالی با رعایت اصل محرمانگی نگهداری می‌شود.",
        errName: "لطفاً نام و نام خانوادگی خود را وارد کنید.",
        errPhone: "لطفاً شماره تماس یا واتساپ معتبر وارد کنید.",
        errMessage: "لطفاً خلاصه کوتاهی از موضوع خود بنویسید.",
        errPrivacy: "لطفاً تیک تأیید محرمانگی را فعال کنید.",
        successTitle: "درخواست شما ثبت شد",
        successBody:
          "درخواست مشاوره شما دریافت شد. در کوتاه‌ترین زمان از طریق شماره اعلام‌شده با شما تماس گرفته خواهد شد.",
        refLabel: "کد پیگیری",
        newRequestBtn: "ثبت درخواست جدید",
      },
    },
    footer: {
      disclaimer:
        "این وب‌سایت صرفاً جهت اطلاع‌رسانی عمومی تهیه شده و هیچ‌یک از مطالب آن به معنای تضمین نتیجه یا تبلیغ تجاری نیست.",
      copyright: "© ۲۰۲۶ کاظم دهقان — دفتر حقوقی میزان. استانبول.",
    },
  },

  en: {
    dir: "ltr",
    brand: {
      name: "Kazem Dehghan",
      firm: "Mizan Legal Consultancy",
      monogram: "M",
      location: "Istanbul, Turkey",
      role: "LL.M. in Private International Law & Legal Consultant",
    },
    nav: {
      education: "Education",
      cases: "Matters",
      articles: "Publications",
      contact: "Contact",
      cta: "Consultation",
    },
    tones: {
      white: "White",
      gray: "Gray",
      black: "Black",
    },
    toneSwitcherLabel: "Tone",
    hero: {
      eyebrow: "I.C.I • International Investment Consultant Lawyer • Istanbul",
      headline:
        "Clear, structured legal counsel for cross-border matters in Turkey.",
      lead: "Holding an LL.M. in Private International Law from Istanbul University and a Bachelor's degree in Judicial Law, Kazem Dehghan advises international and Iranian clients in Turkey on real estate transactions, residency, family law, cross-border trade, and foreign investment.",
      primaryCta: "Request Consultation",
      whatsappCta: "WhatsApp / +90 553 762 26 86",
      credentials: [
        { label: "Master of Laws", value: "Istanbul University — Private International Law" },
        { label: "Bachelor of Laws", value: "Judicial Law (LL.B.)" },
        { label: "Working Languages", value: "Turkish • Persian • English" },
      ],
      portraitCaptionRole: "Founder & Legal Consultant • Istanbul",
    },
    educationSection: {
      eyebrow: "Academic Background",
      heading: "Education & Legal Scholarship",
      intro:
        "Command of both the Turkish and Iranian legal systems alongside private international law provides clear protection against contractual and procedural risks in cross-border affairs.",
      records: [
        {
          period: "Master of Laws (LL.M.)",
          institution: "Istanbul University",
          program: "Private International Law",
          detail:
            "Specialized study in cross-border contracts, international jurisdiction, recognition and enforcement of foreign judgments, and foreign investment law.",
        },
        {
          period: "Bachelor of Laws (LL.B.)",
          institution: "Faculty of Law — Judicial Law",
          program: "Civil, Criminal & Procedural Law",
          detail:
            "Comprehensive legal education in civil obligations, commercial law, criminal law, and civil and criminal procedure.",
        },
        {
          period: "Practice",
          institution: "Mizan Legal Consultancy — Istanbul",
          program: "Legal Consultancy in Turkey",
          detail:
            "Preventive contract review, regulatory guidance, and cross-border legal coordination for foreign residents, families, and investors in Turkey.",
        },
      ],
      researchLabel: "Selected Academic & Legal Research",
      researchTopics: [
        "Dispute Resolution in Foreign Investment & Factors Facilitating Foreign Capital",
        "Comparative Study of Late-Payment Damages under Iranian Law and the Vienna Convention (CISG)",
        "The Principle of Party Autonomy in Contract Law",
        "Evolution of Oil and Energy Law",
      ],
    },
    casesSection: {
      eyebrow: "Experience & Matters",
      heading: "Core Practice & Handled Matter Areas",
      note: "In accordance with client confidentiality and professional rules, representative legal matter categories are presented without client identifiers.",
      inquireLabel: "Inquire about this area",
      items: [
        {
          id: "gayrimenkul-tapu",
          number: "01",
          jurisdiction: "Turkey • Property & Contract Law",
          title: "Real Estate Acquisitions, Contract Review & Fraud Prevention",
          summary:
            "Pre-purchase legal due diligence for foreign property buyers in Turkey, title deed verification, power-of-attorney scope auditing, and secure sales contract drafting.",
          points: [
            "Verification of agency licensing and enforceability of brokerage contracts",
            "Title deed encumbrance checks, co-ownership review, and notarized POA verification",
            "Escrow, payment milestone, and citizenship-investment compliance review",
          ],
        },
        {
          id: "goc-yabancilar",
          number: "02",
          jurisdiction: "Turkey • Immigration & Foreigners Law",
          title: "Residency, Relocation & Legal Rights of Foreign Nationals",
          summary:
            "Structured legal guidance for foreign residents, students, and entrepreneurs in Turkey navigating immigration procedures, leases, and administrative regulations.",
          points: [
            "Short-term, long-term residency, work, and citizenship guidance",
            "Administrative compliance and statutory deadline management",
            "Protection of rights in residential and commercial lease agreements",
          ],
        },
        {
          id: "aile-evlilik",
          number: "03",
          jurisdiction: "Turkey – Iran • Private International Law",
          title: "International Marriage Registration & Cross-Border Family Law",
          summary:
            "Documentation and registration procedures for marriages involving Iranian and foreign nationals in Turkey, consular filings, divorce, and judgment recognition.",
          points: [
            "Preparation and verification of civil status and consular documents",
            "Guidance in uncontested and contested divorce proceedings",
            "Recognition of foreign family court decrees across jurisdictions",
          ],
        },
        {
          id: "ticaret-yatirim",
          number: "04",
          jurisdiction: "Cross-Border Trade • TCC & CISG",
          title: "International Trade, Company Formation & Investment Disputes",
          summary:
            "Commercial contract drafting, company incorporation in Turkey, cross-border sales disputes under CISG, and foreign investment dispute resolution.",
          points: [
            "Foreign-owned company incorporation and shareholder agreements",
            "Cross-border commercial sales and contractual performance claims",
            "Preventive structuring for bilateral Turkey–Iran commercial ventures",
          ],
        },
        {
          id: "ceza-medeni",
          number: "05",
          jurisdiction: "Turkey – Iran • Comparative Law",
          title: "Civil Disputes, Fraud Complaints & Comparative Legal Analysis",
          summary:
            "Legal assessment and coordination in real estate fraud complaints, contractual damages claims, and matters spanning both Turkish and Iranian law.",
          points: [
            "Legal follow-up in property and commercial fraud allegations",
            "Civil liability and breach-of-contract compensation claims",
            "Comparative legal opinions across Turkish and Iranian statutes",
          ],
        },
      ],
    },
    articlesSection: {
      eyebrow: "Selected Publications",
      heading: "Legal Guides & Briefings",
      hint: "Select any title to read the full briefing.",
      readLabel: "Read",
      items: [
        {
          id: "gayrimenkul-sozlesme-guvenligi",
          category: "Real Estate Law",
          title: "Essential Legal Safeguards When Buying Property in Turkey",
          excerpt:
            "Key checks before signing any brokerage contract: agency authorization, official powers of attorney, negotiable instruments held in escrow, and witness attestation.",
          readTime: "4 min read",
          statuteRef: "Turkish Code of Obligations",
          takeaways: [
            "A contract printed on a real estate agency's letterhead does not make a property transfer legally official.",
            "In co-owned properties or agent-led sales, a notarized power of attorney and its exact scope must be verified.",
            "Every deposit, promissory note, or commission term must be recorded unambiguously in writing.",
          ],
          sections: [
            {
              heading: "1. Verifying Authority and Official Standing",
              paragraphs: [
                "With growing foreign interest in Turkish real estate and citizenship-by-investment programs, preventable losses frequently arise from informal brokerage agreements. Buyers should verify the agency's license, confirm title ownership at the land registry, and inspect any notarized powers of attorney before transferring funds.",
              ],
            },
            {
              heading: "2. Recording Payment and Escrow Conditions",
              paragraphs: [
                "Commission fees, conditions for releasing deposited funds or commercial instruments, and any hand-written alterations must be explicitly documented. Agreements should only be executed after confirming the counterparty's identity and authority, ideally attested by two trusted witnesses.",
              ],
            },
          ],
        },
        {
          id: "turkiye-goc-yasal-haklar",
          category: "Immigration Law",
          title: "Relocating to Turkey: Preventing Legal and Financial Pitfalls",
          excerpt:
            "How unfamiliarity with local statutes and administrative practices leads to avoidable disputes for foreign residents—and how preventive counsel mitigates risk.",
          readTime: "4 min read",
          statuteRef: "Law No. 6458 (LFIP)",
          takeaways: [
            "Most disputes faced by foreign nationals stem from unfamiliarity with local statutory deadlines and administrative customs.",
            "Preventive review before signing leases, commercial contracts, or official filings avoids costly litigation.",
            "Clear written documentation is essential in all dealings with private and public institutions.",
          ],
          sections: [
            {
              heading: "1. Bridging Regulatory Gaps",
              paragraphs: [
                "Turkey serves as a natural bridge between Asia and Europe for relocation, study, and business. Understanding local legal rules before committing capital or signing binding contracts protects both residents and investors from avoidable financial losses.",
              ],
            },
          ],
        },
        {
          id: "uluslararasi-evlilik-tescili",
          category: "Family & Private International Law",
          title: "Document Checklist for International Marriage Registration in Turkey",
          excerpt:
            "Core civil status certificates, consular authentication, sworn translations, and post-registration steps for marriages involving Iranian and foreign nationals.",
          readTime: "3 min read",
          statuteRef: "Turkish PIL Act (MÖHUK)",
          takeaways: [
            "Exact consistency of names and dates across passports and single-status certificates prevents months of delay.",
            "Foreign civil documents require proper consular legalization or apostille and sworn Turkish translation.",
            "Post-marriage registration with the relevant consulate ensures cross-border legal recognition.",
          ],
          sections: [
            {
              heading: "1. Preparing Cross-Border Civil Documents",
              paragraphs: [
                "Even minor spelling discrepancies between national identity documents and translated certificates can stall municipal marriage filings. Reviewing the complete document package prior to appointment ensures a smooth registration process.",
              ],
            },
          ],
        },
        {
          id: "yabanci-yatirim-sozlesmeler",
          category: "International Trade Law",
          title: "Foreign Investment Disputes and Party Autonomy in Contracts",
          excerpt:
            "Structuring governing law, arbitration clauses, and remedies for late performance in cross-border commercial agreements.",
          readTime: "5 min read",
          statuteRef: "Private International Law & CISG",
          takeaways: [
            "Explicit choice-of-law and forum or arbitration clauses eliminate costly jurisdictional battles.",
            "Party autonomy allows commercial partners to craft predictable risk-allocation mechanisms within public-policy limits.",
            "Clear remedies for delay and non-performance protect bilateral investment relationships.",
          ],
          sections: [
            {
              heading: "1. Legal Certainty Across Borders",
              paragraphs: [
                "When cross-border agreements remain silent on governing law or dispute resolution, conflict-of-laws disputes can delay recovery significantly. Well-drafted international contracts grounded in private international law principles safeguard commercial predictability.",
              ],
            },
          ],
        },
      ],
    },
    modal: {
      summaryTitle: "Key Points",
      closeAria: "Close article",
      footerNote:
        "This briefing is provided for general informational purposes only and does not constitute formal legal advice for a specific case.",
      ctaPrompt: "For an assessment of your specific matter, you may request a consultation.",
      callBtn: "Call",
      consultBtn: "Request Consultation",
    },
    contactSection: {
      eyebrow: "Contact",
      heading: "Consultation & Direct Lines",
      lead: "Reach out directly by phone or WhatsApp, or send a brief summary below to arrange an in-person consultation in Istanbul or an online session.",
      trLineLabel: "Turkey Direct (Phone / WhatsApp / Telegram)",
      whatsappLabel: "Message on WhatsApp",
      irLinesLabel: "Iran Contact Lines",
      emailLabel: "Email",
      hoursLabel: "Availability",
      hoursValue: "7 days a week by appointment",
      form: {
        nameLabel: "Full Name *",
        namePlaceholder: "Your full name",
        phoneLabel: "Phone / WhatsApp *",
        phonePlaceholder: "+90 5XX XXX XX XX",
        topicLabel: "Legal Matter",
        otherTopic: "Other Legal Matters",
        messageLabel: "Brief Summary *",
        messagePlaceholder: "Briefly describe your legal question or situation...",
        privacyText:
          "I consent to my contact details being used solely to schedule a preliminary consultation.",
        submitBtn: "Send Consultation Request",
        submittingBtn: "Sending...",
        privacyFoot: "All shared information is handled under strict confidentiality.",
        errName: "Please enter your full name.",
        errPhone: "Please enter a valid phone or WhatsApp number.",
        errMessage: "Please include a brief summary of your matter.",
        errPrivacy: "Please confirm the confidentiality notice.",
        successTitle: "Request Received",
        successBody:
          "Your consultation request has been received. We will follow up via the contact number you provided.",
        refLabel: "Reference Code",
        newRequestBtn: "Submit another inquiry",
      },
    },
    footer: {
      disclaimer:
        "This website is prepared strictly for informational purposes and does not constitute legal advertising or a guarantee of outcome.",
      copyright: "© 2026 Kazem Dehghan — Mizan Legal Consultancy. Istanbul.",
    },
  },
};
