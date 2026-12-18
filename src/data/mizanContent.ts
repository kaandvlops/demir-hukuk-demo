import type { Language } from "@/types/theme";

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
  hero: {
    eyebrow: string;
    subtitle: string;
    paragraphs: string[];
    primaryCta: string;
    whatsappCta: string;
    quickFacts: { label: string; value: string }[];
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
      firm: "I.C.I • Hukuk & Yatırım Danışmanlığı",
      monogram: "I.C.I",
      location: "İstanbul, Türkiye",
      role: "Hukuk Danışmanı • İstanbul",
    },
    nav: {
      education: "Hakkımda",
      cases: "Hizmetler",
      articles: "Rehberler",
      contact: "İletişim",
      cta: "Görüşme Al",
    },
    hero: {
      eyebrow: "I.C.I • Uluslararası Yatırım ve Hukuk Danışmanlığı",
      subtitle: "Milletlerarası Özel Hukuk Uzmanı & Hukuk Danışmanı",
      paragraphs: [
        "İstanbul Üniversitesi Milletlerarası Özel Hukuk yüksek lisans mezunu ve Yargı Hukuku lisans derecesine sahip Kazım Dehghan; Türkiye'de yaşayan, yatırım yapan veya İran–Türkiye arasında hukuki işlemi bulunan kişilere birebir danışmanlık vermektedir.",
        "Ev ve işyeri alımında tapu–sözleşme kontrolü, oturma izni, uluslararası evlilik ve aile işlemleri, şirket kuruluşu ile ticari uyuşmazlıklarda; karmaşık hukuk dilini sadeleştirerek imza öncesinde tüm riskleri ve haklarınızı açıkça ortaya koyar.",
      ],
      primaryCta: "Ön Görüşme Planla",
      whatsappCta: "WhatsApp / +90 553 762 26 86",
      quickFacts: [
        { label: "Eğitim", value: "İstanbul Ünv. (Yüksek Lisans) • Yargı Hukuku" },
        { label: "Başlıca Alanlar", value: "Gayrimenkul, Göç, Aile & Ticaret" },
        { label: "Hizmet Dilleri", value: "Türkçe, Farsça, İngilizce" },
        { label: "Görüşme", value: "İstanbul Ofis & Çevrim İçi" },
      ],
      portraitCaptionRole: "Hukuk Danışmanı • İstanbul",
    },
    educationSection: {
      eyebrow: "Beni Tanıyın",
      heading: "Eğitimim ve Çalışma Anlayışım",
      intro:
        "Başka bir ülkede ev almak, iş kurmak ya da resmi bir dava yürütmek insanı haklı olarak tedirgin eder. Hem İran hem Türkiye hukukunu bilmem sayesinde, süreci sizin anlayacağınız dilden anlatır ve sonradan sürpriz yaşamamanız için en baştan sağlam adımlar atarım.",
      records: [
        {
          period: "Yüksek Lisans",
          institution: "İstanbul Üniversitesi",
          program: "Milletlerarası Özel Hukuk (LL.M.)",
          detail:
            "Yabancıların Türkiye'deki hakları, sınır ötesi sözleşmeler, yabancı yatırımların korunması ve iki ülke arasındaki mahkeme kararlarının geçerliliği üzerine uzmanlaştım.",
        },
        {
          period: "Lisans",
          institution: "Hukuk Fakültesi — Yargı Hukuku",
          program: "Temel Hukuk ve Mahkeme Süreçleri",
          detail:
            "Medeni hukuk, ticaret, ceza ve dava süreçleri üzerine temel hukuk eğitimimi tamamladım. İran ve Türkiye hukuk sistemlerini birlikte okuyabilmem müvekkillerime önemli bir avantaj sağlar.",
        },
        {
          period: "Çalışma Şeklim",
          institution: "Doğrudan ve Şeffaf İletişim",
          program: "İstanbul Merkezli Birebir Danışmanlık",
          detail:
            "Dosyanızı aracı kişilere değil, doğrudan benimle konuşursunuz. Hangi belgenin neden gerektiğini, sürenin ne kadar olduğunu ve ne kadar masraf çıkacağını baştan açıkça paylaşırım.",
        },
      ],
      researchLabel: "Üzerinde Çalıştığım ve Yazdığım Başlıca Hukuk Konuları",
      researchTopics: [
        "Yabancı yatırımcıların haklarını koruma ve anlaşmazlıkları çözme yolları",
        "Uluslararası ticarette ödeme gecikmeleri ve tazminat hakları",
        "Sözleşmelerde tarafların hakları ve yasal sınırları",
        "Enerji ve petrol sektöründe hukuki kurallar",
      ],
    },
    casesSection: {
      eyebrow: "Çalışma Alanları",
      heading: "Hangi Konularda Size Yardımcı Oluyorum?",
      note: "Aşağıdaki başlıklar, bugüne kadar en sık karşılaştığım ve doğrudan destek verdiğim gerçek konulardır. Sizin durumunuzu dinleyip en güvenli yolu birlikte belirliyoruz.",
      inquireLabel: "Bu konu hakkında soru sor",
      items: [
        {
          id: "gayrimenkul-tapu",
          number: "01",
          jurisdiction: "Türkiye • Ev & İşyeri Alımı",
          title: "Ev veya İşyeri Alırken Paranızı ve Tapunuzu Güvenceye Alın",
          summary:
            "Türkiye'de mülk alırken yapılan en büyük hata, sözleşmeyi avukata göstermeden imzalamaktır. Ödeme yapmadan önce evin tapusunu, borç/haciz durumunu ve satıcının yetkisini tek tek kontrol ediyorum.",
          points: [
            "Emlakçı sözleşmesini ve kapora şartlarını imzalamadan önce inceleme",
            "Tapuda borç, ipotek, haciz veya başka ortak olup olmadığını kontrol etme",
            "Vatandaşlık için ev alımında yasal şartların eksiksiz yerine getirilmesi",
          ],
        },
        {
          id: "goc-yabancilar",
          number: "02",
          jurisdiction: "Türkiye • Oturma İzni & Yaşam",
          title: "Türkiye'de Oturma İzni, Çalışma ve Günlük Hukuki Sorunlar",
          summary:
            "Yeni bir ülkede yaşarken kuralları ve süreleri bilmemek ciddi para ve zaman kaybına yol açar. İkamet başvurunuzdan kira sözleşmenize kadar resmi işlemlerinizi hatasız ilerletiyoruz.",
          points: [
            "Kısa ve uzun dönem oturma izni, çalışma izni ve vatandaşlık süreçleri",
            "Ret kararlarına itiraz ve yasal sürelerin kaçırılmadan takibi",
            "Ev veya işyeri kiralarken haklarınızı koruyan sözleşme kontrolü",
          ],
        },
        {
          id: "aile-evlilik",
          number: "03",
          jurisdiction: "Türkiye – İran • Aile & Evlilik",
          title: "Yabancı Uyruklular İçin Evlilik, Boşanma ve Aile İşlemleri",
          summary:
            "Farklı ülke vatandaşlarının Türkiye'de nikâh yapması veya boşanma kararı aldırması, küçük bir evrak eksiği yüzünden aylarca uzayabiliyor. Tüm belgeleri baştan doğru hazırlayıp süreci hızlandırıyorum.",
          points: [
            "İranlı ve yabancı uyrukluların Türkiye'de resmi evlilik evraklarının hazırlanması",
            "Anlaşmalı veya çekişmeli boşanma, velayet ve nafaka süreçleri",
            "Yurt dışında alınan boşanma kararlarının Türkiye'de geçerli kılınması",
          ],
        },
        {
          id: "ticaret-yatirim",
          number: "04",
          jurisdiction: "Türkiye – İran • İş & Ticaret",
          title: "Şirket Kurma, Ortaklık ve Uluslararası Ticaret İşleri",
          summary:
            "Türkiye'de iş kurarken veya iki ülke arasında mal alıp satarken sözleşmenin baştan sağlam yazılması sizi büyük zararlardan korur. Şirket kuruluşundan alacak takibine kadar yanınızdayım.",
          points: [
            "Yabancı ortaklı şirket kuruluşu ve ortaklık sözleşmelerinin hazırlanması",
            "İthalat, ihracat ve alım-satım sözleşmelerinde risklerin önlenmesi",
            "Ödenmeyen ticari alacakların ve ortaklık anlaşmazlıklarının çözümü",
          ],
        },
        {
          id: "ceza-medeni",
          number: "05",
          jurisdiction: "Türkiye – İran • Hak Arama",
          title: "Dolandırıcılık, Zarar Tazmini ve İki Ülke Arasındaki Davalar",
          summary:
            "Ev alımında, kirada veya ticarette haksızlığa uğradıysanız ne yapabileceğinizi açıkça konuşuyoruz. Hem Türkiye hem İran tarafını ilgilendiren sorunlarda süreci adım adım takip ediyorum.",
          points: [
            "Emlak veya ticaret kaynaklı dolandırıcılık durumlarında şikâyet ve hak takibi",
            "Sözleşmeye uyulmaması nedeniyle doğan maddi zararların talep edilmesi",
            "Hem İran hem Türkiye'yi ilgilendiren dosyalarda hukuki yol haritası",
          ],
        },
      ],
    },
    articlesSection: {
      eyebrow: "Kısa Rehberler",
      heading: "Sık Karşılaşılan Durumlar İçin Bilmeniz Gerekenler",
      hint: "Okumak istediğiniz başlığa tıklayın.",
      readLabel: "Oku",
      items: [
        {
          id: "gayrimenkul-sozlesme-guvenligi",
          category: "Ev & İşyeri Alımı",
          title: "Türkiye'de Ev Alırken Dolandırılmamak İçin İmza Öncesi 5 Kontrol",
          excerpt:
            "Emlakçıda imzalanan kâğıt tek başına tapu garantisi vermez. Para göndermeden önce mutlaka kontrol etmeniz gereken 5 basit ama hayati adım.",
          readTime: "3 dk okuma",
          statuteRef: "Pratik Rehber",
          takeaways: [
            "Emlak ofisinin logolu kâğıdına imza atmak, mülkün size resmi olarak geçtiği anlamına gelmez.",
            "Satışı ev sahibi değil de vekili yapıyorsa, noter vekâletnamesinin gerçekten satış yetkisi verip vermediği mutlaka kontrol edilmelidir.",
            "Verdiğiniz kapora, çek veya senedin hangi durumda geri ödeneceği açıkça yazılmadan imza atmayın.",
          ],
          sections: [
            {
              heading: "1. Karşınızdaki Kişinin Gerçek Yetkisini Doğrulayın",
              paragraphs: [
                "Türkiye'de ev veya vatandaşlık amacıyla taşınmaz alırken yaşanan mağduriyetlerin büyük bölümü, karşı tarafın yetkisini kontrol etmeden kapora ödenmesinden kaynaklanır. Öncelikle emlak işletmesinin yasal yetki belgesi ve satıcının gerçekten tapu sahibi olup olmadığı teyit edilmelidir.",
                "Ev birden fazla kişinin üzerine kayıtlıysa ya da satış bir vekil üzerinden yapılıyorsa, noter onaylı vekâletnamenin satış ve para alma yetkisini açıkça içerdiğinden emin olunmalıdır.",
              ],
            },
            {
              heading: "2. Ödeme ve Emanet Şartlarını Açıkça Yazın",
              paragraphs: [
                "Emlak komisyonunun ne kadar olduğu, ne zaman ödeneceği ve bırakılan kapora ya da evrakların satış olmazsa nasıl iade edileceği sözleşmede net bir dille yazılmalıdır. Üzerinde sonradan düzeltme yapılmış veya karşı tarafın kimliği görülmeden hazırlanmış hiçbir belgeyi imzalamayın; mümkünse güvendiğiniz iki kişi de şahit olarak imza atsın.",
              ],
            },
          ],
        },
        {
          id: "turkiye-goc-yasal-haklar",
          category: "Türkiye'de Yaşam",
          title: "Türkiye'ye Yeni Taşınanların En Sık Yaptığı Hukuki Hatalar",
          excerpt:
            "Oturma izni, kira sözleşmesi veya iş kurma aşamasında kulaktan dolma bilgilerle hareket etmenin doğurduğu sorunlar ve basit çözümleri.",
          readTime: "3 dk okuma",
          statuteRef: "Pratik Rehber",
          takeaways: [
            "Arkadaş tavsiyesi veya internet duyumları yerine güncel yasal kuralları teyit etmek sizi büyük kayıplardan korur.",
            "Kira ve iş sözleşmelerinde sözlü vaatler değil, yalnızca yazılı ve imzalı maddeler geçerlidir.",
            "Resmi kurumların verdiği süreleri kaçırmamak için belgelerinizi en baştan düzenli tutun.",
          ],
          sections: [
            {
              heading: "Neden Baştan Bilgi Almak Önemlidir?",
              paragraphs: [
                "Türkiye eğitim, yaşam ve iş kurmak için çok cazip bir ülke; ancak kurallar ve resmi prosedürler zaman içinde değişebiliyor. Çoğu kişi bir sorun çıktıktan sonra hukuki destek arıyor — oysa imza atmadan önce yapılacak kısa bir kontrol, sonradan aylarca sürecek davaların ve maddi kayıpların önüne geçer.",
              ],
            },
          ],
        },
        {
          id: "uluslararasi-evlilik-tescili",
          category: "Evlilik & Aile",
          title: "İran Vatandaşı ile Yabancı Evliliğinde Hangi Belgeler Gerekir?",
          excerpt:
            "Belediye nikâhı ve konsolosluk işlemlerinde zaman kaybetmemek için bekârlık belgesi, çeviri ve onay adımlarının sade özeti.",
          readTime: "3 dk okuma",
          statuteRef: "Evlilik Rehberi",
          takeaways: [
            "Pasaport, kimlik ve bekârlık belgesindeki isim-tarih bilgilerinin harfiyen aynı olması gerekir.",
            "Yurt dışından alınan belgelerin konsolosluk onayı ve yeminli Türkçe tercümesi eksiksiz yapılmalıdır.",
            "Nikâh sonrası evliliğin her iki ülkenin nüfus kayıtlarına da işlenmesi ilerideki sorunları önler.",
          ],
          sections: [
            {
              heading: "Evraklarda Küçük Hatalar Süreci Uzatır",
              paragraphs: [
                "Belediyelerin ve konsoloslukların istediği belgelerde tek bir harf farkı ya da eksik mühür bile işlemin haftalarca ertelenmesine neden olabiliyor. Randevudan önce belgelerin tek tek kontrol edilmesi işlemin sorunsuz bitmesini sağlar.",
              ],
            },
          ],
        },
        {
          id: "yabanci-yatirim-sozlesmeler",
          category: "İş & Ortaklık",
          title: "Ortaklık veya Ticaret Yaparken Sözleşmede Mutlaka Olması Gerekenler",
          excerpt:
            "Güvenle başlayan ticari ilişkilerin anlaşmazlığa dönüşmemesi için ödeme, teslimat ve anlaşmazlık şartlarının sade anlatımı.",
          readTime: "4 dk okuma",
          statuteRef: "Ticaret Rehberi",
          takeaways: [
            "İşler yolundayken her şey kolaydır; sözleşme, bir sorun çıktığında iki tarafı da korumak için yapılır.",
            "Ödeme tarihi, teslim şartları ve bir taraf vazgeçerse ne olacağı mutlaka net rakamlarla yazılmalıdır.",
            "İki farklı ülkeden taraflar varsa, anlaşmazlık halinde hangi ülke mahkemesinin bakacağı baştan belirtilmelidir.",
          ],
          sections: [
            {
              heading: "İyi Bir Sözleşme İşi Yavaşlatmaz, Güvene Alır",
              paragraphs: [
                "Ticarette yaşanan sorunların çoğu, başta 'nasıl olsa anlaşırız' denilerek yazılmayan detaylardan çıkar. Açık ve anlaşılır bir sözleşme, hem hakkınızı korur hem de ticari ortağınızla ilişkinizi sağlıklı tutar.",
              ],
            },
          ],
        },
      ],
    },
    modal: {
      summaryTitle: "Kısaca Bilmeniz Gerekenler",
      closeAria: "Yazıyı kapat",
      footerNote:
        "Bu yazı genel bilgilendirme amaçlıdır. Her durumun kendi detayları farklı olabileceğinden, karar vermeden önce birebir değerlendirme yapılması önerilir.",
      ctaPrompt: "Kendi durumunuzla ilgili kısa bir sorunuz varsa doğrudan ulaşabilirsiniz.",
      callBtn: "Telefonla Ara",
      consultBtn: "Soru Sor / Görüşme Al",
    },
    contactSection: {
      eyebrow: "İletişim",
      heading: "Bana Doğrudan Ulaşın",
      lead: "Hukuki bir adım atmadan önce aklınızdaki soruyu sormaktan çekinmeyin. WhatsApp'tan yazabilir, telefonla arayabilir veya yan taraftan kısa bir not bırakabilirsiniz — size bizzat dönüş yaparım.",
      trLineLabel: "Türkiye Hattı (Telefon / WhatsApp / Telegram)",
      whatsappLabel: "WhatsApp'tan Yaz",
      irLinesLabel: "İran İletişim Hatları",
      emailLabel: "E-posta",
      hoursLabel: "Ulaşılabilirlik",
      hoursValue: "Haftanın 7 günü randevu ve ön görüşme",
      form: {
        nameLabel: "Adınız Soyadınız *",
        namePlaceholder: "Örn. Ali Yılmaz",
        phoneLabel: "Telefon veya WhatsApp Numaranız *",
        phonePlaceholder: "+90 5XX XXX XX XX",
        topicLabel: "Hangi konuda yardıma ihtiyacınız var?",
        otherTopic: "Başka bir konu",
        messageLabel: "Durumunuzu Kısaca Anlatın *",
        messagePlaceholder:
          "Örn. İstanbul'da bir daire almak istiyorum, sözleşmeyi imza öncesi kontrol ettirmek istiyorum...",
        privacyText:
          "Bilgilerimin sadece bana geri dönüş yapılması için kullanılmasını onaylıyorum.",
        submitBtn: "Mesaj Gönder",
        submittingBtn: "Gönderiliyor...",
        privacyFoot: "Paylaştığınız her bilgi tamamen gizli tutulur.",
        errName: "Lütfen adınızı ve soyadınızı yazın.",
        errPhone: "Lütfen size ulaşabileceğimiz geçerli bir numara yazın.",
        errMessage: "Lütfen konunuzu birkaç kelimeyle özetleyin.",
        errPrivacy: "Lütfen gizlilik onay kutusunu işaretleyin.",
        successTitle: "Mesajınız Bana Ulaştı",
        successBody:
          "İlginiz için teşekkür ederim. Bıraktığınız numaradan en kısa sürede bizzat dönüş yapacağım.",
        refLabel: "Takip Kodunuz",
        newRequestBtn: "Yeni mesaj gönder",
      },
    },
    footer: {
      disclaimer:
        "Bu sitedeki bilgiler ziyaretçileri bilgilendirmek amacıyla sade bir dille hazırlanmıştır; kesin sonuç vaadi veya reklam niteliği taşımaz.",
      copyright: "© 2026 Kazım Dehghan — I.C.I Hukuk Danışmanlığı. İstanbul.",
    },
  },

  fa: {
    dir: "rtl",
    brand: {
      name: "کاظم دهقان",
      firm: "I.C.I • دفتر حقوقی میزان",
      monogram: "I.C.I",
      location: "استانبول، ترکیه",
      role: "مشاور حقوقی در ترکیه • استانبول",
    },
    nav: {
      education: "درباره من",
      cases: "خدمات",
      articles: "راهنماها",
      contact: "تماس",
      cta: "درخواست مشاوره",
    },
    hero: {
      eyebrow: "I.C.I • دفتر حقوقی میزان • مشاوره حقوقی و سرمایه‌گذاری",
      subtitle: "کارشناس ارشد حقوق بین‌الملل خصوصی و مشاور حقوقی در ترکیه",
      paragraphs: [
        "کاظم دهقان، دانش‌آموخته کارشناسی حقوق قضایی و کارشناسی ارشد حقوق بین‌الملل خصوصی از دانشگاه استانبول، به‌صورت مستقیم به افراد، خانواده‌ها و سرمایه‌گذارانی که در ترکیه و میان ایران و ترکیه امور حقوقی دارند مشاوره ارائه می‌دهد.",
        "در خرید ملک و بررسی سند و قرارداد، امور اقامت و کار، ثبت ازدواج بین‌المللی و خانواده، ثبت شرکت و اختلافات تجاری؛ پیش از هر امضا و پرداخت، قوانین و ریسک‌ها را به زبان ساده و شفاف بررسی و همراهی می‌کند.",
      ],
      primaryCta: "هماهنگی مشاوره",
      whatsappCta: "واتساپ / 2686 762 553 90+",
      quickFacts: [
        { label: "تحصیلات", value: "دانشگاه استانبول (ارشد) • حقوق قضایی" },
        { label: "حوزه‌های اصلی", value: "ملک، اقامت، خانواده و تجارت" },
        { label: "زبان‌های کاری", value: "فارسی، ترکی استانبولی، انگلیسی" },
        { label: "نحوه مشاوره", value: "حضوری در استانبول و آنلاین" },
      ],
      portraitCaptionRole: "مشاور حقوقی • استانبول",
    },
    educationSection: {
      eyebrow: "آشنایی با من",
      heading: "تحصیلات و روش کاری من",
      intro:
        "تصمیم‌گیری مالی یا حقوقی در یک کشور دیگر طبیعی است که با نگرانی همراه باشد. چون هم با قوانین ایران آشنا هستم و هم قوانین ترکیه را به‌صورت دانشگاهی و عملی می‌شناسم، مسیر قانونی را ساده و بدون اصطلاحات پیچیده برایتان توضیح می‌دهم.",
      records: [
        {
          period: "کارشناسی ارشد",
          institution: "دانشگاه استانبول",
          program: "حقوق بین‌الملل خصوصی (LL.M.)",
          detail:
            "تخصص در حقوق اتباع خارجی در ترکیه، قراردادهای بین‌المللی، حمایت از سرمایه‌گذاری خارجی و اعتبار احکام دادگاه‌ها میان دو کشور.",
        },
        {
          period: "کارشناسی",
          institution: "دانشکده حقوق — حقوق قضایی",
          program: "قوانین مدنی، تجارت، جزا و دادرسی",
          detail:
            "پایه حقوقی و شناخت دقیق نظام قضایی ایران؛ این موضوع کمک می‌کند پرونده‌هایی که به هر دو کشور مربوط هستند بدون خطا بررسی شوند.",
        },
        {
          period: "شیوه همکاری",
          institution: "گفتگوی مستقیم و شفاف",
          program: "مشاوره حضوری در استانبول و آنلاین",
          detail:
            "پرونده خود را با واسطه نه، بلکه مستقیماً با خود من مطرح می‌کنید. از ابتدا درباره مدارک لازم، زمان احتمالی و هزینه‌ها شفاف صحبت می‌کنیم.",
        },
      ],
      researchLabel: "موضوعات تخصصی که در آن‌ها پژوهش و تجربه دارم",
      researchTopics: [
        "حفاظت از سرمایه خارجی و روش‌های حل اختلاف سرمایه‌گذاران",
        "خسارت تأخیر پرداخت در معاملات و قراردادهای بین‌المللی",
        "حقوق و حدود اختیار طرفین در نوشتن قراردادهای مطمئن",
        "قوانین حوزه انرژی و قراردادهای مرتبط",
      ],
    },
    casesSection: {
      eyebrow: "زمینه‌های همراهی",
      heading: "در چه موضوعاتی به شما کمک می‌کنم؟",
      note: "موارد زیر پرتکرارترین مسائلی هستند که هموطنان در ترکیه با آن روبه‌رو می‌شوند. ابتدا وضعیت شما را دقیق می‌شنویم و سپس مطمئن‌ترین مسیر را انتخاب می‌کنیم.",
      inquireLabel: "درباره این موضوع سؤال بپرسید",
      items: [
        {
          id: "gayrimenkul-tapu",
          number: "۰۱",
          jurisdiction: "ترکیه • خرید ملک و خانه",
          title: "خرید امن خانه یا مغازه در ترکیه بدون ریسک کلاهبرداری",
          summary:
            "بزرگ‌ترین اشتباه هنگام خرید ملک، امضا کردن قرارداد بدون بررسی حقوقی است. پیش از آنکه پولی پرداخت کنید، سند ملک، بدهی یا رهن احتمالی و اختیار واقعی فروشنده را دقیق بررسی می‌کنم.",
          points: [
            "بررسی قرارداد بنگاه و شرایط پیش‌پرداخت پیش از امضا",
            "استعلام وضعیت سند، بدهی، رهن و وجود شرکای دیگر",
            "کنترل کامل شرایط قانونی برای خرید ملک جهت اقامت یا شهروندی",
          ],
        },
        {
          id: "goc-yabancilar",
          number: "۰۲",
          jurisdiction: "ترکیه • اقامت و زندگی",
          title: "اقامت، کار و حل مشکلات روزمره حقوقی در ترکیه",
          summary:
            "ناآشنایی با قوانین و مهلت‌های اداری ترکیه اغلب باعث خسارت مالی یا رد شدن درخواست‌ها می‌شود. از قرارداد اجاره تا امور اقامت و ادارات دولتی، قدم‌به‌قدم کنارتان هستم.",
          points: [
            "راهنمایی دقیق برای اقامت موقت، دائم، اجازه کار و شهروندی",
            "پیگیری اعتراض به تصمیمات اداری و رعایت مهلت‌های قانونی",
            "بررسی قرارداد اجاره خانه یا محل کار برای جلوگیری از ضرر",
          ],
        },
        {
          id: "aile-evlilik",
          number: "۰۳",
          jurisdiction: "ایران و ترکیه • خانواده و ازدواج",
          title: "ثبت ازدواج بین‌المللی، طلاق و امور خانواده",
          summary:
            "یک نقص کوچک در مدارک ازدواج یا طلاق میان اتباع دو کشور می‌تواند کار را ماه‌ها عقب بیندازد. مدارک را از ابتدا کامل و دقیق آماده می‌کنیم تا روند کار بی‌دردسر پیش برود.",
          points: [
            "آماده‌سازی و کنترل مدارک ثبت ازدواج تبعه ایرانی با غیرایرانی",
            "همراهی در پرونده‌های طلاق توافقی، یک‌طرفه و حضانت",
            "پیگیری ثبت و اعتبار احکام خانواده در هر دو کشور",
          ],
        },
        {
          id: "ticaret-yatirim",
          number: "۰۴",
          jurisdiction: "ایران و ترکیه • کسب‌وکار و تجارت",
          title: "ثبت شرکت، شراکت و معاملات تجاری میان دو کشور",
          summary:
            "نوشتن یک قرارداد روشن در شروع کار، جلوی ضررهای سنگین آینده را می‌گیرد. در ثبت شرکت، قراردادهای خرید و فروش و پیگیری مطالبات تجاری همراه شما هستم.",
          points: [
            "ثبت شرکت در ترکیه و تنظیم قرارداد شراکت شفاف",
            "بررسی قراردادهای صادرات، واردات و نمایندگی",
            "پیگیری مطالبات پرداخت‌نشده و حل اختلاف میان شرکا",
          ],
        },
        {
          id: "ceza-medeni",
          number: "۰۵",
          jurisdiction: "ایران و ترکیه • پیگیری حق",
          title: "پیگیری کلاهبرداری، جبران خسارت و پرونده‌های دوکشوری",
          summary:
            "اگر در خرید ملک، اجاره یا تجارت متضرر شده‌اید، راه‌های واقعی و قانونی برای پیگیری حقتان را شفاف بررسی می‌کنیم و پرونده را تا نتیجه دنبال می‌کنیم.",
          points: [
            "پیگیری شکایات کلاهبرداری ملکی و معاملاتی",
            "مطالبه خسارت در صورت نقض قرارداد توسط طرف مقابل",
            "بررسی هماهنگ پرونده‌هایی که به هر دو کشور ایران و ترکیه مربوط هستند",
          ],
        },
      ],
    },
    articlesSection: {
      eyebrow: "راهنماهای کاربردی",
      heading: "نکات مهمی که بهتر است پیش از هر اقدامی بدانید",
      hint: "برای خواندن متن کامل، روی هر عنوان کلیک کنید.",
      readLabel: "بخوانید",
      items: [
        {
          id: "gayrimenkul-sozlesme-guvenligi",
          category: "خرید ملک",
          title: "۵ نکته ساده برای جلوگیری از کلاهبرداری هنگام خرید ملک در ترکیه",
          excerpt:
            "نوشتن قرارداد روی برگه بنگاه به تنهایی سند رسمی نیست. پیش از واریز پول، این ۵ مورد ساده اما حیاتی را حتماً بررسی کنید.",
          readTime: "۳ دقیقه مطالعه",
          statuteRef: "راهنمای کاربردی",
          takeaways: [
            "امضای قرارداد روی برگه چاپی و آرم‌دار بنگاه به معنای انتقال رسمی مالکیت نیست.",
            "اگر فروشنده وکیل مالک است، حتماً وکالتنامه رسمی و حدود اختیار او را چک کنید.",
            "شرایط بازگشت پیش‌پرداخت، چک یا سفته باید روشن و بدون ابهام در قرارداد نوشته شود.",
          ],
          sections: [
            {
              heading: "۱. اول هویت و اختیار واقعی طرف مقابل را مطمئن شوید",
              paragraphs: [
                "بیشتر ضررهای خرید ملک در ترکیه زمانی رخ می‌دهد که خریدار پیش از بررسی سند و اختیار فروشنده، پیش‌پرداخت واریز می‌کند. همیشه مجوز رسمی بنگاه و مالکیت واقعی فروشنده را بررسی کنید.",
                "اگر ملک چند مالک دارد یا فردی به وکالت معامله می‌کند، باید از وجود وکالتنامه رسمی معتبر با حق فروش و دریافت پول مطمئن شوید.",
              ],
            },
            {
              heading: "۲. همه جزئیات مالی را شفاف بنویسید",
              paragraphs: [
                "میزان کمیسیون، زمان پرداخت و تکلیف پول یا چک امانی در صورت انجام نشدن معامله باید کاملاً نوشته شود. هیچ برگه‌ای را بدون حضور طرف مقابل امضا نکنید و بهتر است دو شاهد مورد اعتماد نیز زیر قرارداد را امضا کنند.",
              ],
            },
          ],
        },
        {
          id: "turkiye-goc-yasal-haklar",
          category: "اقامت و زندگی",
          title: "رایج‌ترین اشتباهات حقوقی ایرانیان پس از مهاجرت به ترکیه",
          excerpt:
            "چرا تکیه به شنیده‌ها در قرارداد اجاره، اقامت و کسب‌وکار می‌تواند هزینه سنگینی ایجاد کند و چطور از آن پیشگیری کنیم.",
          readTime: "۳ دقیقه مطالعه",
          statuteRef: "راهنمای کاربردی",
          takeaways: [
            "قوانین اقامت و اجاره در ترکیه مدام به‌روز می‌شوند؛ به اطلاعات قدیمی یا شنیده‌ها اکتفا نکنید.",
            "در ترکیه قول شفاهی اعتبار ندارد؛ هر توافقی باید مکتوب و امضا شده باشد.",
            "یک مشاوره کوتاه پیش از امضا، از ماه‌ها دردسر و هزینه جلوگیری می‌کند.",
          ],
          sections: [
            {
              heading: "چرا پیشگیری بسیار کم‌هزینه‌تر است؟",
              paragraphs: [
                "بسیاری از هموطنان زمانی سراغ مشاور حقوقی می‌آیند که قرارداد امضا شده و مشکل ایجاد شده است. در حالی که یک بررسی ساده پیش از امضا یا پرداخت، جلوی بخش بزرگی از خسارت‌های مالی را می‌گیرد.",
              ],
            },
          ],
        },
        {
          id: "uluslararasi-evlilik-tescili",
          category: "ازدواج و خانواده",
          title: "برای ثبت ازدواج تبعه ایرانی با غیرایرانی چه مدارکی لازم است؟",
          excerpt:
            "مرور ساده مدارک اصلی مانند گواهی تجرد، ترجمه رسمی و تایید کنسولی برای جلوگیری از معطلی در شهرداری.",
          readTime: "۳ دقیقه مطالعه",
          statuteRef: "راهنمای ازدواج",
          takeaways: [
            "املای نام و تاریخ تولد در گذرنامه، شناسنامه و گواهی تجرد باید دقیقاً یکسان باشد.",
            "مدارک خارجی باید تاییدیه کنسولی و ترجمه رسمی معتبر ترکی داشته باشند.",
            "ثبت ازدواج پس از عقد در کنسولگری نیز برای امور آینده بسیار مهم است.",
          ],
          sections: [
            {
              heading: "جلوگیری از تأخیرهای غیرضروری",
              paragraphs: [
                "حتی یک اشتباه کوچک در ترجمه یا نقص مهر می‌تواند نوبت ثبت ازدواج را هفته‌ها به تعویق بیندازد. بررسی مدارک پیش از مراجعه، کار شما را بسیار ساده‌تر و سریع‌تر می‌کند.",
              ],
            },
          ],
        },
        {
          id: "yabanci-yatirim-sozlesmeler",
          category: "تجارت و شراکت",
          title: "در قرارداد شراکت یا تجارت چه بندهایی حتماً باید نوشته شود؟",
          excerpt:
            "چگونه با چند بند روشن درباره پرداخت، تحویل و حل اختلاف، از سرمایه و شراکت خود محافظت کنید.",
          readTime: "۴ دقیقه مطالعه",
          statuteRef: "راهنمای تجارت",
          takeaways: [
            "قرارداد برای روزهای خوب نیست؛ برای زمانی است که اختلافی پیش می‌آید تا حق هر دو طرف روشن باشد.",
            "تاریخ پرداخت، شرایط تحویل و تکلیف فسخ باید دقیق و با عدد مشخص شود.",
            "در معاملات بین دو کشور، تعیین دادگاه یا مرجع حل اختلاف از ابتدا بسیار مهم است.",
          ],
          sections: [
            {
              heading: "قرارداد روشن یعنی آرامش در کار",
              paragraphs: [
                "وقتی تعهدات هر دو طرف از روز اول شفاف نوشته شود، هم اعتماد بیشتر می‌شود و هم در صورت بروز مشکل، راه حل مشخص است.",
              ],
            },
          ],
        },
      ],
    },
    modal: {
      summaryTitle: "خلاصه نکات مهم",
      closeAria: "بستن نوشته",
      footerNote:
        "این نوشته صرفاً برای آگاهی عمومی به زبان ساده آماده شده است؛ برای تصمیم‌گیری دقیق درباره پرونده خود، بررسی اختصاصی توصیه می‌شود.",
      ctaPrompt: "اگر درباره وضعیت خود سؤالی دارید، می‌توانید مستقیم پیام بگذارید.",
      callBtn: "تماس تلفنی",
      consultBtn: "پرسیدن سؤال / مشاوره",
    },
    contactSection: {
      eyebrow: "تماس مستقیم",
      heading: "مستقیماً با من در تماس باشید",
      lead: "پیش از هر تصمیم حقوقی یا مالی، با خیال راحت سؤالتان را بپرسید. می‌توانید در واتساپ پیام بدهید، تماس بگیرید یا فرم کوتاه روبه‌رو را پر کنید — شخصاً پاسخ می‌دهم.",
      trLineLabel: "خط ترکیه (تلفن / واتساپ / تلگرام)",
      whatsappLabel: "پیام در واتساپ",
      irLinesLabel: "خطوط تماس ایران",
      emailLabel: "ایمیل",
      hoursLabel: "زمان پاسخ‌گویی",
      hoursValue: "همه روزهای هفته با هماهنگی",
      form: {
        nameLabel: "نام و نام خانوادگی *",
        namePlaceholder: "نام شما",
        phoneLabel: "شماره تماس یا واتساپ *",
        phonePlaceholder: "+90 5XX XXX XX XX",
        topicLabel: "در چه موردی نیاز به راهنمایی دارید؟",
        otherTopic: "موضوع دیگر",
        messageLabel: "کوتاه درباره موضوعتان بنویسید *",
        messagePlaceholder:
          "مثلاً قصد خرید خانه در استانبول دارم و می‌خواهم پیش از امضا قرارداد بررسی شود...",
        privacyText:
          "تأیید می‌کنم اطلاعات من فقط برای پاسخ‌گویی و هماهنگی مشاوره استفاده شود.",
        submitBtn: "ارسال پیام",
        submittingBtn: "در حال ارسال...",
        privacyFoot: "تمام اطلاعات شما کاملاً محرمانه می‌ماند.",
        errName: "لطفاً نام خود را وارد کنید.",
        errPhone: "لطفاً شماره تماس یا واتساپ معتبر وارد کنید.",
        errMessage: "لطفاً در چند کلمه موضوع خود را بنویسید.",
        errPrivacy: "لطفاً تیک محرمانگی را فعال کنید.",
        successTitle: "پیام شما رسید",
        successBody:
          "ممنون از پیام شما. در اولین فرصت از طریق شماره‌ای که گذاشتید شخصاً با شما تماس می‌گیرم.",
        refLabel: "کد پیگیری",
        newRequestBtn: "ارسال پیام جدید",
      },
    },
    footer: {
      disclaimer:
        "مطالب این سایت با زبان ساده برای اطلاع‌رسانی عمومی نوشته شده و به معنای تضمین نتیجه یا تبلیغ تجاری نیست.",
      copyright: "© ۲۰۲۶ کاظم دهقان — I.C.I دفتر حقوقی میزان. استانبول.",
    },
  },

  en: {
    dir: "ltr",
    brand: {
      name: "Kazem Dehghan",
      firm: "I.C.I • Legal & Investment Consultancy",
      monogram: "I.C.I",
      location: "Istanbul, Turkey",
      role: "Legal Consultant • Istanbul",
    },
    nav: {
      education: "About",
      cases: "Services",
      articles: "Guides",
      contact: "Contact",
      cta: "Book a Call",
    },
    hero: {
      eyebrow: "I.C.I • International Investment & Legal Consultancy",
      subtitle: "Private International Law Specialist & Legal Consultant",
      paragraphs: [
        "Holding a Master's degree in Private International Law from Istanbul University and a Bachelor's degree in Judicial Law, Kazem Dehghan advises individuals, families, and investors handling legal matters in Turkey and between Turkey and Iran.",
        "Covering property contract and title checks, residency permits, international marriage and family filings, company formation, and commercial disputes—he explains every legal requirement and risk clearly before you sign or transfer funds.",
      ],
      primaryCta: "Schedule a Consultation",
      whatsappCta: "WhatsApp / +90 553 762 26 86",
      quickFacts: [
        { label: "Education", value: "Istanbul University (LL.M.) • Judicial Law" },
        { label: "Focus Areas", value: "Real Estate, Residency, Family & Trade" },
        { label: "Languages", value: "Turkish, Persian, English" },
        { label: "Consultations", value: "Istanbul Office & Online" },
      ],
      portraitCaptionRole: "Legal Consultant • Istanbul",
    },
    educationSection: {
      eyebrow: "About Me",
      heading: "Background & How I Work",
      intro:
        "Buying a home, relocating, or handling a legal dispute in another country can feel overwhelming. Because I understand both Turkish and Iranian law, I walk you through every step clearly—without legal jargon or hidden surprises.",
      records: [
        {
          period: "Master's Degree",
          institution: "Istanbul University",
          program: "Private International Law (LL.M.)",
          detail:
            "Focused on the legal rights of foreign nationals in Turkey, cross-border contracts, investment protection, and recognition of legal decisions between countries.",
        },
        {
          period: "Bachelor's Degree",
          institution: "Faculty of Law — Judicial Law",
          program: "Civil, Commercial & Court Procedure",
          detail:
            "Core training in civil obligations, commercial disputes, criminal law, and Iranian legal procedure—allowing seamless coordination on two-country matters.",
        },
        {
          period: "Direct Approach",
          institution: "One-on-One, Transparent Advice",
          program: "In-Person in Istanbul & Online",
          detail:
            "You speak directly with me, not through middlemen. From day one, I explain what documents are needed, realistic timelines, and expected costs.",
        },
      ],
      researchLabel: "Key Legal Topics I Have Researched & Written On",
      researchTopics: [
        "Protecting foreign investors and resolving investment disputes",
        "Late-payment rights and compensation in cross-border trade",
        "Party rights and clear boundaries in written contracts",
        "Legal frameworks in energy and oil agreements",
      ],
    },
    casesSection: {
      eyebrow: "Practice Areas",
      heading: "How I Can Help You",
      note: "These are the everyday situations where I most often assist clients. Tell me what you are facing, and we will map out the safest next step together.",
      inquireLabel: "Ask about this topic",
      items: [
        {
          id: "gayrimenkul-tapu",
          number: "01",
          jurisdiction: "Turkey • Buying Property",
          title: "Buy a Home or Commercial Property Safely",
          summary:
            "The biggest mistake foreign buyers make is signing an agency contract before a lawyer checks it. Before you transfer money, I verify the title deed, check for debts or liens, and confirm the seller's legal right to sell.",
          points: [
            "Reviewing agency agreements and deposit terms before you sign",
            "Checking title deeds for mortgages, debts, seizures, or co-owners",
            "Ensuring full legal compliance for citizenship-by-investment purchases",
          ],
        },
        {
          id: "goc-yabancilar",
          number: "02",
          jurisdiction: "Turkey • Residency & Daily Life",
          title: "Residency Permits, Leases & Everyday Legal Matters",
          summary:
            "Missing a rule or deadline in a new country can cost time and money. From residency applications to apartment leases and government paperwork, I help you get it right the first time.",
          points: [
            "Short-term, long-term residency, work permit, and citizenship guidance",
            "Appealing administrative rejections within strict legal deadlines",
            "Reviewing residential and commercial lease agreements",
          ],
        },
        {
          id: "aile-evlilik",
          number: "03",
          jurisdiction: "Turkey – Iran • Marriage & Family",
          title: "International Marriage, Divorce & Family Matters",
          summary:
            "A single missing stamp or spelling mismatch can delay an international marriage or family filing for months. I check every document in advance and guide you calmly through the process.",
          points: [
            "Preparing complete paperwork for marriages between Iranian and foreign nationals",
            "Uncontested and contested divorce, custody, and support matters",
            "Having foreign family court decisions officially recognized in Turkey",
          ],
        },
        {
          id: "ticaret-yatirim",
          number: "04",
          jurisdiction: "Turkey – Iran • Business & Trade",
          title: "Company Setup, Partnerships & Cross-Border Trade",
          summary:
            "A clear agreement written at the start protects your business later. I assist entrepreneurs and companies with incorporation in Turkey, solid trade contracts, and unpaid commercial claims.",
          points: [
            "Setting up a company in Turkey and drafting clear partner agreements",
            "Protecting your terms in import, export, and supplier contracts",
            "Resolving unpaid invoices and partnership disagreements",
          ],
        },
        {
          id: "ceza-medeni",
          number: "05",
          jurisdiction: "Turkey – Iran • Protecting Your Rights",
          title: "Fraud Complaints, Compensation & Cross-Border Disputes",
          summary:
            "If you have been misled in a property purchase, rental, or business deal, I explain your real legal options honestly and help coordinate steps across both Turkey and Iran.",
          points: [
            "Filing complaints and pursuing recovery in property or trade fraud",
            "Claiming financial compensation when a contract is breached",
            "Coordinated guidance for legal issues spanning Turkey and Iran",
          ],
        },
      ],
    },
    articlesSection: {
      eyebrow: "Practical Guides",
      heading: "Helpful Things to Know Before You Act",
      hint: "Click any title to read the short guide.",
      readLabel: "Read",
      items: [
        {
          id: "gayrimenkul-sozlesme-guvenligi",
          category: "Buying Property",
          title: "5 Simple Checks Before Buying Property in Turkey",
          excerpt:
            "A signed agency sheet does not transfer ownership. Here are 5 practical checks to protect your money before sending any deposit.",
          readTime: "3 min read",
          statuteRef: "Practical Guide",
          takeaways: [
            "Signing a printed real estate agency form does not legally transfer a property title.",
            "If an agent or representative is selling on behalf of the owner, always verify their notarized power of attorney.",
            "Never hand over a deposit or promissory note without clear written refund terms.",
          ],
          sections: [
            {
              heading: "1. Confirm Who Truly Has the Right to Sell",
              paragraphs: [
                "Most losses in Turkish real estate happen before the buyer ever reaches the title deed office. Always verify that the agency is licensed, that the seller is the registered owner, and—if someone is acting by power of attorney—that their notarized document explicitly allows selling and collecting payment.",
              ],
            },
            {
              heading: "2. Put Every Payment Condition in Writing",
              paragraphs: [
                "Commission rates, payment dates, and exact refund rules if the deal falls through must be written clearly. Avoid signing altered documents or papers without confirming the other party's ID, and have two trusted witnesses sign when possible.",
              ],
            },
          ],
        },
        {
          id: "turkiye-goc-yasal-haklar",
          category: "Living in Turkey",
          title: "Common Legal Mistakes Newcomers Make in Turkey",
          excerpt:
            "Why relying on word of mouth for leases, permits, or business deals leads to avoidable trouble—and how to stay protected.",
          readTime: "3 min read",
          statuteRef: "Practical Guide",
          takeaways: [
            "Rules for residency and rentals change frequently—verify current requirements instead of relying on rumors.",
            "Verbal promises rarely hold up; make sure every important term is written and signed.",
            "A quick review before signing costs far less than fixing a dispute later.",
          ],
          sections: [
            {
              heading: "Prevention Saves Time and Money",
              paragraphs: [
                "Most people seek legal help only after a problem starts. A brief review before signing a lease, transferring a deposit, or opening a business prevents the majority of avoidable disputes.",
              ],
            },
          ],
        },
        {
          id: "uluslararasi-evlilik-tescili",
          category: "Marriage & Family",
          title: "What Documents Are Needed for an International Marriage in Turkey?",
          excerpt:
            "A straightforward overview of single-status certificates, sworn translations, and consular steps so your filing isn't delayed.",
          readTime: "3 min read",
          statuteRef: "Marriage Guide",
          takeaways: [
            "Names and birthdates must match exactly across passports, IDs, and single-status certificates.",
            "Foreign records need proper consular legalization or apostille plus sworn Turkish translation.",
            "Registering the marriage with your consulate afterward prevents future paperwork issues.",
          ],
          sections: [
            {
              heading: "Avoid Unnecessary Delays",
              paragraphs: [
                "Even a minor spelling difference between translated records can postpone a marriage appointment for weeks. Checking the full file before booking keeps the process smooth.",
              ],
            },
          ],
        },
        {
          id: "yabanci-yatirim-sozlesmeler",
          category: "Business & Trade",
          title: "What Every Business or Partnership Contract Should Clearly State",
          excerpt:
            "Simple, clear clauses on payment, delivery, and resolving disagreements that protect both sides from day one.",
          readTime: "4 min read",
          statuteRef: "Business Guide",
          takeaways: [
            "Contracts aren't for good days—they protect both sides fairly if something unexpected happens.",
            "Write down exact payment dates, delivery terms, and exit rules in plain numbers.",
            "For cross-border deals, agree up front on which country's law and courts apply.",
          ],
          sections: [
            {
              heading: "Clear Agreements Build Trust",
              paragraphs: [
                "When responsibilities are written down plainly from the start, misunderstandings drop dramatically and both partners know where they stand.",
              ],
            },
          ],
        },
      ],
    },
    modal: {
      summaryTitle: "Key Takeaways",
      closeAria: "Close guide",
      footerNote:
        "This guide is written in plain language for general information. Because every situation has unique details, please seek individual review before taking action.",
      ctaPrompt: "Have a question about your own situation? Feel free to reach out directly.",
      callBtn: "Call",
      consultBtn: "Ask / Book Consultation",
    },
    contactSection: {
      eyebrow: "Direct Contact",
      heading: "Reach Out Directly",
      lead: "Feel free to ask your question before making any legal or financial commitment. You can message me on WhatsApp, call directly, or leave a short note below—I reply personally.",
      trLineLabel: "Turkey Direct (Phone / WhatsApp / Telegram)",
      whatsappLabel: "Message on WhatsApp",
      irLinesLabel: "Iran Contact Lines",
      emailLabel: "Email",
      hoursLabel: "Availability",
      hoursValue: "7 days a week by appointment",
      form: {
        nameLabel: "Your Name *",
        namePlaceholder: "e.g. John Smith",
        phoneLabel: "Phone or WhatsApp Number *",
        phonePlaceholder: "+90 5XX XXX XX XX",
        topicLabel: "What do you need help with?",
        otherTopic: "Another topic",
        messageLabel: "Tell me briefly about your situation *",
        messagePlaceholder:
          "e.g. I am planning to buy an apartment in Istanbul and would like the contract checked before signing...",
        privacyText:
          "I agree that my contact details will only be used to reply to my inquiry.",
        submitBtn: "Send Message",
        submittingBtn: "Sending...",
        privacyFoot: "Everything you share stays strictly confidential.",
        errName: "Please enter your name.",
        errPhone: "Please enter a valid phone or WhatsApp number.",
        errMessage: "Please write a few words about your question.",
        errPrivacy: "Please tick the privacy confirmation box.",
        successTitle: "Message Received",
        successBody:
          "Thank you for reaching out. I will get back to you personally via the number you shared.",
        refLabel: "Reference Code",
        newRequestBtn: "Send another message",
      },
    },
    footer: {
      disclaimer:
        "The information on this site is written in plain language for general guidance and does not constitute advertising or a guarantee of outcome.",
      copyright: "© 2026 Kazem Dehghan — I.C.I Legal Consultancy. Istanbul.",
    },
  },
};
