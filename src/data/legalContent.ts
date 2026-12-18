export interface EducationItem {
  period: string;
  institution: string;
  department: string;
  degree: string;
  detail: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface CaseExperienceItem {
  id: string;
  number: string;
  category: string;
  practiceTitle: string;
  court: string;
  title: string;
  scope: string;
  statute: string;
}

export interface PracticeArea {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  statute: string;
  summary: string;
  highlights: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  statuteRef: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const LAWYER_PROFILE = {
  fullName: "Av. Kerem Demir",
  firmName: "Demir Hukuk & Danışmanlık",
  monogram: "KD",
  barAssociation: "İstanbul Barosu",
  barRegistryNo: "54218",
  tbbRegistryNo: "118492",
  experienceYears: "12+ Yıl",
  district: "Levent, Beşiktaş / İstanbul",
  fullAddress:
    "Büyükdere Cad. No: 185, Kanyon Ofis Kat: 14, 34394 Levent, Beşiktaş / İstanbul",
  phoneDisplay: "+90 (212) 279 44 10",
  phoneHref: "tel:+902122794410",
  email: "bilgi@demirhukuk.av.tr",
  emailHref: "mailto:bilgi@demirhukuk.av.tr",
  workingHours: "Pazartesi – Cuma: 09:00 – 18:30",
  metroInfo: "M2 Levent Metro (Kanyon Çıkışı) — 2 dk yürüme mesafesi",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Buyukdere+Caddesi+185+Levent+Besiktas+Istanbul",
  heroHeadline:
    "Hukuki uyuşmazlıklarınızda sade, öngörülebilir ve titiz temsil.",
  heroSummary:
    "İstanbul Üniversitesi Hukuk Fakültesi mezunu ve Galatasaray Üniversitesi Özel Hukuk yüksek lisans derecesine sahip Av. Kerem Demir; 12 yılı aşkın süredir ticaret, gayrimenkul, ceza, iş, aile ve miras hukuku davalarında doğrudan dosya takibi ve hukuki danışmanlık yürütmektedir.",
  education: [
    {
      period: "2008 – 2012",
      institution: "İstanbul Üniversitesi",
      department: "Hukuk Fakültesi",
      degree: "Hukuk Lisans Derecesi",
      detail:
        "Borçlar Hukuku, Ticaret Hukuku, Medeni Usul Hukuku ve Ceza Muhakemesi ağırlıklı lisans eğitimi.",
    },
    {
      period: "2013 – 2015",
      institution: "Galatasaray Üniversitesi",
      department: "Sosyal Bilimler Enstitüsü — Özel Hukuk Anabilim Dalı",
      degree: "Özel Hukuk Yüksek Lisans (LL.M.)",
      detail:
        "Yüksek Lisans Tezi: Ticari Sözleşmelerde Sorumluluk Sınırları ve Aşırı İfa Güçlüğü Nedeniyle Uyarlama.",
    },
    {
      period: "2013 – Günümüz",
      institution: "İstanbul Barosu",
      department: "Sicil No: 54218 • TBB Sicil: 118492",
      degree: "Serbest Avukatlık ve Kurumsal Danışmanlık",
      detail:
        "Levent merkezli Demir Hukuk & Danışmanlık bünyesinde aktif dava, arabuluculuk ve önleyici hukuk çalışmaları.",
    },
  ] as EducationItem[],
  certifications: [
    {
      title: "Hukuk Uyuşmazlıklarında Arabuluculuk ve Taraf Vekilliği",
      issuer: "İstanbul Üniversitesi Sürekli Eğitim Merkezi",
      year: "2019",
    },
    {
      title: "Ceza Muhakemesi ve Ekonomik Suçlar İleri Uygulama Programı",
      issuer: "İstanbul Barosu SEM",
      year: "2021",
    },
    {
      title: "Kira Hukuku, Taşınmaz Değerleme ve Kentsel Dönüşüm Çalıştayı",
      issuer: "Türkiye Barolar Birliği Eğitim Merkezi",
      year: "2023",
    },
    {
      title: "İngilizce Sözleşme ve Ticaret Hukuku Terminolojisi (C1)",
      issuer: "Akademik & Mesleki Yetkinlik",
      year: "Sürekli",
    },
  ] as CertificationItem[],
  bioParagraphs: [
    "Av. Kerem Demir, 2012 yılında İstanbul Üniversitesi Hukuk Fakültesi'nden mezun olmuş, ardından Galatasaray Üniversitesi'nde Özel Hukuk alanında yüksek lisansını tamamlamıştır. 2013 yılından bu yana İstanbul Barosu'na kayıtlı olarak aktif avukatlık yapmaktadır.",
    "Çalışma yaklaşımı; müvekkile karmaşık hukuki kavramlar yerine somut hukuki durumu, hak düşürücü süreleri ve olası riskleri yalın biçimde aktarmak, dava öncesinden kararın infazına kadar her dosyayı bizzat ve düzenli bilgilendirme ile takip etmektir.",
  ],
  tbbDisclaimer:
    "Bu internet sitesi, Türkiye Barolar Birliği Reklam Yasağı Yönetmeliği hükümlerine uygun olarak yalnızca bilgilendirme amacıyla hazırlanmıştır. Sitede yer alan hiçbir bilgi, deneyim özeti veya makale hukuki danışmanlık, sonuç taahhüdü veya reklam niteliği taşımaz.",
};

export const CASE_EXPERIENCES: CaseExperienceItem[] = [
  {
    id: "dava-ticaret",
    number: "01",
    category: "Ticaret & Şirketler Hukuku",
    practiceTitle: "Ticaret ve Şirketler Hukuku",
    court: "Asliye Ticaret Mahkemesi & Zorunlu Arabuluculuk",
    title: "Ortaklık Uyuşmazlıkları, Pay Devri ve Genel Kurul İptal Davaları",
    scope:
      "Anonim ve limited şirketlerde ortaklıktan çıkma/çıkarılma, yönetim kurulu sorumluluk davaları, ticari sözleşme ihlallerinden doğan tazminat ve ticari alacak takibi dosyalarının yürütülmesi.",
    statute: "6102 s. TTK",
  },
  {
    id: "dava-gayrimenkul",
    number: "02",
    category: "Gayrimenkul & Kira Hukuku",
    practiceTitle: "Gayrimenkul ve Kira Hukuku",
    court: "Sulh Hukuk & Asliye Hukuk Mahkemeleri",
    title: "5 Yılı Aşan İşyeri / Konut Kira Tespit, Tahliye ve Tapu Davaları",
    scope:
      "Levent, Beşiktaş ve Şişli hattındaki ticari taşınmazlar ile konut kiralarına ilişkin kira tespit, ihtiyaç nedeniyle tahliye, tahliye taahhütnamesi takibi ve tapu iptal-tescil davaları.",
    statute: "6098 s. TBK",
  },
  {
    id: "dava-ceza",
    number: "03",
    category: "Ceza Hukuku",
    practiceTitle: "Ceza Hukuku",
    court: "Ağır Ceza & Asliye Ceza Mahkemeleri",
    title: "Soruşturma Müdafiliği, Ekonomik Suçlar ve Ağır Ceza Yargılamaları",
    scope:
      "Emniyet ve savcılık ifade aşamasından itibaren müdafilik, ticari faaliyetlerden kaynaklanan güveni kötüye kullanma ve vergi suçu iddiaları ile ağır ceza ve istinaf/temyiz savunmaları.",
    statute: "5237 s. TCK & CMK",
  },
  {
    id: "dava-aile",
    number: "04",
    category: "Aile ve Boşanma Hukuku",
    practiceTitle: "Aile ve Boşanma Hukuku",
    court: "Aile Mahkemeleri",
    title: "Çekişmeli / Anlaşmalı Boşanma ve Mal Rejimi Tasfiyesi Dosyaları",
    scope:
      "Kapsamlı mal varlığı içeren edinilmiş mallara katılma rejimi tasfiyesi, velayet ve kişisel ilişki düzenlemeleri, nafaka uyarlama ve yüksek özen gerektiren anlaşmalı boşanma protokolleri.",
    statute: "4721 s. TMK",
  },
  {
    id: "dava-is",
    number: "05",
    category: "İş ve Sosyal Güvenlik Hukuku",
    practiceTitle: "İş ve Sosyal Güvenlik Hukuku",
    court: "İş Mahkemeleri & Arabuluculuk",
    title: "İşe İade, Yönetici Fesih Süreçleri ve İşçilik Alacakları",
    scope:
      "Üst düzey yönetici ve çalışanların işe iade davaları, kıdem-ihbar-prim alacakları, rekabet yasağı uyuşmazlıkları ile şirketler için hukuka uygun fesih prosedürü danışmanlığı.",
    statute: "4857 s. İş Kanunu",
  },
  {
    id: "dava-miras",
    number: "06",
    category: "Miras Hukuku",
    practiceTitle: "Miras Hukuku",
    court: "Asliye Hukuk & Sulh Hukuk Mahkemeleri",
    title: "Muris Muvazaası, Tenkis ve Ortaklığın Giderilmesi Davaları",
    scope:
      "Mirasçılardan mal kaçırma (muris muvazaası) kaynaklı tapu iptal-tescil davaları, saklı pay ihlallerinde tenkis talepleri, tereke tespiti ve taşınmaz ortaklığının giderilmesi süreçleri.",
    statute: "TMK Miras Hükümleri",
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "aile-hukuku",
    number: "01",
    title: "Aile ve Boşanma Hukuku",
    shortTitle: "Aile & Boşanma",
    statute: "4721 s. TMK",
    summary:
      "Anlaşmalı ve çekişmeli boşanma, velayet, nafaka ve mal rejimi tasfiyesi süreçlerinde gizlilik odaklı temsil.",
    highlights: [
      "Anlaşmalı boşanma protokolü hazırlama",
      "Çekişmeli boşanma ve tazminat davaları",
      "Velayet ve nafaka uyarlama süreçleri",
      "Edinilmiş mallara katılma tasfiyesi",
    ],
  },
  {
    id: "ceza-hukuku",
    number: "02",
    title: "Ceza Hukuku",
    shortTitle: "Ceza Hukuku",
    statute: "5237 s. TCK & CMK",
    summary:
      "Soruşturma aşamasındaki ilk ifadeden ağır ceza ve istinaf yargılamalarına kadar savunma hakkının korunması.",
    highlights: [
      "Emniyet ve savcılık soruşturma müdafiliği",
      "Ağır ceza ve asliye ceza savunmaları",
      "Ekonomik ve ticari suç yargılamaları",
      "İstinaf, temyiz ve bireysel başvuru",
    ],
  },
  {
    id: "is-hukuku",
    number: "03",
    title: "İş ve Sosyal Güvenlik Hukuku",
    shortTitle: "İş Hukuku",
    statute: "4857 s. İş Kanunu",
    summary:
      "Zorunlu arabuluculuk ve iş mahkemesi aşamalarında işçi ve işveren uyuşmazlıklarının sistemli yönetimi.",
    highlights: [
      "İşe iade davaları ve arabuluculuk",
      "Kıdem, ihbar, fazla mesai ve prim alacakları",
      "İş kazası kaynaklı tazminat süreçleri",
      "Kurumsal iş sözleşmesi ve fesih incelemesi",
    ],
  },
  {
    id: "gayrimenkul-hukuku",
    number: "04",
    title: "Gayrimenkul ve Kira Hukuku",
    shortTitle: "Gayrimenkul & Kira",
    statute: "6098 s. TBK",
    summary:
      "Konut ve işyeri kira tespit, tahliye, tapu iptal-tescil ve inşaat sözleşmesi uyuşmazlıklarının çözümü.",
    highlights: [
      "5 yıl üzeri kira tespit ve uyarlama davaları",
      "İhtiyaç ve taahhütname kaynaklı tahliye",
      "Tapu iptal-tescil ve el atmanın önlenmesi",
      "Kat karşılığı inşaat ve kentsel dönüşüm",
    ],
  },
  {
    id: "ticaret-hukuku",
    number: "05",
    title: "Ticaret ve Şirketler Hukuku",
    shortTitle: "Ticaret & Şirketler",
    statute: "6102 s. TTK",
    summary:
      "Şirketlerin sözleşme yönetimi, ortaklık uyuşmazlıkları ve ticari alacak süreçlerinde önleyici hukuk ve dava takibi.",
    highlights: [
      "Şirket kuruluşu ve genel kurul işlemleri",
      "Ticari sözleşme hazırlama ve revizyonu",
      "Ortaklık ve yönetim kurulu davaları",
      "Ticari alacak ve zorunlu arabuluculuk",
    ],
  },
  {
    id: "miras-hukuku",
    number: "06",
    title: "Miras Hukuku",
    shortTitle: "Miras Hukuku",
    statute: "TMK Miras Hükümleri",
    summary:
      "Tereke tespiti, yasal miras paylarının korunması ve mirasçılar arası taşınmaz paylaşımı uyuşmazlıkları.",
    highlights: [
      "Muris muvazaası tapu iptal davaları",
      "Saklı pay ihlali ve tenkis davaları",
      "Ortaklığın giderilmesi (izale-i şüyu)",
      "Vasiyetname ve mirasın reddi işlemleri",
    ],
  },
];

export const LEGAL_PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Ön Değerlendirme",
    duration: "İlk Görüşme",
    description:
      "Olay özeti, belgeler ve hak düşürücü süreler yüz yüze veya çevrim içi randevuda incelenir.",
  },
  {
    number: "02",
    title: "Hukuki Yol Haritası",
    duration: "Strateji & Ücret",
    description:
      "Güncel mevzuat ve Yargıtay kararlarına göre izlenecek yol, olası riskler ve ücret çerçevesi şeffafça paylaşılır.",
  },
  {
    number: "03",
    title: "Başvuru ve Dava Takibi",
    duration: "Aktif Süreç",
    description:
      "Arabuluculuk, ihtarname, dilekçe ve duruşma süreçleri usul kurallarına tam riayetle yürütülür.",
  },
  {
    number: "04",
    title: "Düzenli Bilgilendirme",
    duration: "Sonuçlandırma",
    description:
      "Her duruşma ve bilirkişi raporu sonrası yazılı bilgi verilir; kesinleşen kararların icra aşaması tamamlanır.",
  },
];

export const LEGAL_ARTICLES: LegalArticle[] = [
  {
    id: "kira-tespit-5-yil",
    category: "Gayrimenkul & Kira Hukuku",
    title: "Kira Tespit Davalarında 5 Yıl Şartı ve Yargıtay Uygulaması",
    excerpt:
      "TBK m. 344 uyarınca 5 yılı dolduran konut ve işyeri kira sözleşmelerinde rayiç bedel tespiti, ihtarname süreleri ve hakkaniyet indirimi.",
    readTime: "6 dk okuma",
    date: "14 Kasım 2026",
    statuteRef: "TBK m. 344 – 345",
    keyTakeaways: [
      "Beş yıldan uzun süreli veya beş yıldan sonra yenilenen kira sözleşmelerinde kira bedeli, TÜFE sınırına bağlı olmaksızın emsal rayiçlere göre belirlenebilir.",
      "Yeni kira döneminin başından itibaren geçerli olması için dönem bitiminden en az 30 gün önce dava açılmalı veya yazılı ihtar gönderilmelidir.",
      "Kira uyuşmazlıklarında dava açılmadan önce zorunlu arabuluculuğa başvurulması dava şartıdır.",
    ],
    sections: [
      {
        heading: "1. Türk Borçlar Kanunu m. 344 Kapsamında 5 Yıl Kuralı",
        paragraphs: [
          "Konut ve çatılı işyeri kiralarında yenilenen kira dönemlerinde uygulanacak artış oranı, kural olarak bir önceki kira yılında TÜFE on iki aylık ortalamalarını geçmemek üzere belirlenir. Ancak sözleşme süresinin beş yılı aşması halinde kanun koyucu, kira bedelinin piyasa rayicinden kopmasını önlemek amacıyla farklı bir tespit rejimi öngörmüştür.",
          "TBK m. 344/3 hükmüne göre, beş yıldan uzun süreli veya beş yıldan sonra yenilenen kira sözleşmelerinde yeni kira bedeli; hâkim tarafından TÜFE oranı, kiralananın durumu ve emsal kira bedelleri göz önünde tutularak hakkaniyete uygun biçimde belirlenir.",
        ],
      },
      {
        heading: "2. Dava Açma Süresi ve İhtarname Şartı (TBK m. 345)",
        paragraphs: [
          "Yeni kira döneminin başlangıcından en geç otuz gün önceki bir tarihte dava açılmışsa ya da kiraya veren tarafından kira bedelinin artırılacağına ilişkin yazılı bildirim kiracıya ulaşmışsa, yeni dönem içinde açılacak davada belirlenen bedel o dönemin başından itibaren geçerli olur.",
          "Sözleşmede yeni kira döneminde kiranın artırılacağına dair açık bir hüküm bulunması halinde ise otuz günlük ön ihtar aranmaksızın, yeni kira döneminin sonuna kadar açılan davalarda da yeni kira bedeli dönem başından itibaren hüküm ifade eder.",
        ],
      },
      {
        heading: "3. Emsal Araştırması, Hakkaniyet İndirimi ve Arabuluculuk",
        paragraphs: [
          "Mahkeme benzer taşınmazların güncel kira sözleşmelerini inceleyerek bilirkişi raporu alır. Yerleşik Yargıtay içtihatları gereği kiracının eski kiracı sıfatı gözetilerek tespit edilen rayiç bedelden genellikle %10 ile %20 arasında hakkaniyet indirimi uygulanır. Dava öncesinde arabuluculuğa başvuru zorunludur.",
        ],
      },
    ],
  },
  {
    id: "ise-iade-davasi-surecleri",
    category: "İş ve Sosyal Güvenlik Hukuku",
    title: "İşe İade Davası Süreçleri, Arabuluculuk ve Hak Düşürücü Süreler",
    excerpt:
      "İş güvencesi şartları, fesih tebliğinden itibaren 1 aylık zorunlu arabuluculuk süresi, 2 haftalık dava süresi ve tazminat esasları.",
    readTime: "5 dk okuma",
    date: "29 Ekim 2026",
    statuteRef: "4857 s. İş Kanunu m. 18 – 21",
    keyTakeaways: [
      "İş güvencesi için işyerinde en az 30 işçi çalışması ve işçinin en az 6 aylık kıdeminin bulunması gerekir.",
      "Fesih bildiriminin tebliğinden itibaren 1 ay içinde zorunlu arabuluculuğa başvurulması hak düşürücü süredir.",
      "Arabuluculukta anlaşma sağlanamaması halinde son tutanaktan itibaren 2 hafta içinde iş mahkemesinde dava açılmalıdır.",
    ],
    sections: [
      {
        heading: "1. İşe İade Davasının Ön Koşulları",
        paragraphs: [
          "4857 sayılı İş Kanunu'nun 18. maddesi uyarınca işe iade davası açılabilmesi için işçinin belirsiz süreli iş sözleşmesiyle çalışması, aynı işverene bağlı işyerlerinde toplam en az otuz işçinin istihdam edilmesi ve işçinin en az altı aylık kıdeme sahip olması temel koşullardır.",
        ],
      },
      {
        heading: "2. Zorunlu Arabuluculuk ve Hak Düşürücü Süreler",
        paragraphs: [
          "İş sözleşmesi geçerli bir sebep gösterilmeden feshedilen işçi, fesih bildiriminin tebliğinden itibaren bir ay içinde arabulucuya başvurmak zorundadır. Anlaşma sağlanamaması durumunda son tutanağın düzenlenmesinden itibaren iki hafta içerisinde yetkili iş mahkemesinde dava açılmalıdır.",
        ],
      },
      {
        heading: "3. Mahkeme Kararı Sonrası İşe Başvuru",
        paragraphs: [
          "Karar kesinleştiğinde işçi on iş günü içinde işverene başvurmalıdır. İşveren bir ay içinde işe başlatmazsa dört ila sekiz aylık ücret tutarında işe başlatmama tazminatı ile en çok dört aya kadar boşta geçen süre ücretini ödemekle yükümlü olur.",
        ],
      },
    ],
  },
  {
    id: "anlasmali-bosanma-protokolu",
    category: "Aile ve Boşanma Hukuku",
    title: "Anlaşmalı Boşanma Protokolü Hazırlarken Dikkat Edilmesi Gerekenler",
    excerpt:
      "TMK m. 166/3 kapsamında 1 yıl evlilik şartı, velayet, nafaka, tazminat ve mal paylaşımı maddelerinin infaz edilebilir düzenlenmesi.",
    readTime: "5 dk okuma",
    date: "12 Ekim 2026",
    statuteRef: "4721 s. TMK m. 166/3",
    keyTakeaways: [
      "Anlaşmalı boşanma için evliliğin resmi nikâh tarihinden itibaren en az 1 yıl sürmüş olması zorunludur.",
      "Protokolde mali sonuçlar (nafaka, tazminat) ve çocukların durumu (velayet, kişisel ilişki) açıkça yer almalıdır.",
      "Tarafların duruşmada bizzat hazır bulunarak iradelerini hâkim huzurunda teyit etmeleri şarttır.",
    ],
    sections: [
      {
        heading: "1. Kanuni Şartlar ve Protokolün Kapsamı",
        paragraphs: [
          "Türk Medeni Kanunu'nun 166/3 maddesi uyarınca en az bir yıl sürmüş evliliklerde eşlerin birlikte başvurması ya da bir eşin diğerinin davasını kabul etmesi halinde hâkim tarafları bizzat dinler ve protokolü uygun bulursa boşanmaya karar verir.",
          "İleride icra veya yeni dava uyuşmazlıkları yaşanmaması için nafaka miktarı, ödeme günü, yıllık artış endeksi ve taşınmaz/araç devir tarihleri net biçimde kaleme alınmalıdır.",
        ],
      },
      {
        heading: "2. Velayet, Kişisel İlişki ve Nafaka",
        paragraphs: [
          "Müşterek çocukların velayeti ve kişisel ilişki günleri çocuğun üstün yararı gözetilerek saatleri de belirtilmek suretiyle düzenlenmelidir. Yoksulluk nafakasından kesin feragat halinde ileride yeniden talep edilemeyeceği göz önünde bulundurulmalıdır.",
        ],
      },
    ],
  },
  {
    id: "ticari-sozlesmelerde-risk-yonetimi",
    category: "Ticaret ve Şirketler Hukuku",
    title: "Ticari Sözleşmelerde Sorumluluk Sınırları ve Uyuşmazlık Önleme",
    excerpt:
      "Şirketler arası sözleşmelerde cezai şart, mücbir sebep, gizlilik ve yetkili mahkeme hükümlerinin önleyici hukuk yaklaşımıyla düzenlenmesi.",
    readTime: "4 dk okuma",
    date: "27 Eylül 2026",
    statuteRef: "6102 s. TTK & TBK",
    keyTakeaways: [
      "Tacirler TTK m. 18/2 gereği tüm ticari faaliyetlerinde basiretli bir iş insanı gibi hareket etmekle yükümlüdür.",
      "Tacir sıfatını haiz borçlu kural olarak aşırı olduğu gerekçesiyle cezai şartın indirilmesini talep edemez.",
      "Yetki sözleşmesi yalnızca tacirler ve kamu tüzel kişileri arasında geçerlidir ve yazılı şekil şartına tabidir.",
    ],
    sections: [
      {
        heading: "1. Sözleşme Müzakeresinde Önleyici Hukuk",
        paragraphs: [
          "Ticari davaların büyük bölümü eksik veya standart metinlerle imzalanan sözleşmelerden kaynaklanır. Edim kapsamı, teslim süreleri, ödeme vadeleri ve temerrüt sonuçlarının baştan açıkça belirlenmesi ticari riskleri azaltır.",
        ],
      },
      {
        heading: "2. Cezai Şart ve Fesih Hükümleri",
        paragraphs: [
          "TTK m. 22 gereği tacirler için cezai şart hükümleri son derece bağlayıcıdır. Bu nedenle cezai şart oranları, fesih bildirim süreleri ve uyuşmazlık çözüm mekanizmaları imza öncesinde hukuki incelemeden geçirilmelidir.",
        ],
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Ön görüşme nasıl planlanır ve neleri kapsar?",
    answer:
      "Levent'teki ofisimizde yüz yüze veya şehir/yurt dışındaki müvekkillerimiz için çevrim içi randevu oluşturulabilir. Görüşmede olay özeti, mevcut belgeler ve hak düşürücü süreler incelenerek izlenebilecek hukuki yollar şeffafça aktarılır.",
  },
  {
    id: "faq-2",
    question: "Avukatlık ücretleri ve yargılama giderleri nasıl belirlenir?",
    answer:
      "Avukatlık Kanunu ve Türkiye Barolar Birliği Avukatlık Asgari Ücret Tarifesi esas alınır. Dosyanın kapsamına göre belirlenen vekâlet ücreti ve yargılama harçları sürecin başında yazılı sözleşme ile netleştirilir.",
  },
  {
    id: "faq-3",
    question: "Dava açmadan önce arabuluculuğa başvurmak zorunlu mu?",
    answer:
      "İş hukuku alacakları ve işe iade, ticari davalar, kira uyuşmazlıkları, ortaklığın giderilmesi ve tüketici uyuşmazlıklarında dava açmadan önce arabuluculuğa başvuru yasal dava şartıdır.",
  },
  {
    id: "faq-4",
    question: "İstanbul dışından veya yurt dışından vekâletname verilebilir mi?",
    answer:
      "Evet. Türkiye'deki herhangi bir noterlikten veya yurt dışında Türkiye Cumhuriyeti Konsolosluklarından düzenlenecek vekâletname ile temsil süreçleri yürütülebilir.",
  },
  {
    id: "faq-5",
    question: "Dosyamın güncel aşamasını nasıl takip edebilirim?",
    answer:
      "UYAP üzerinden dosya hareketleri, duruşma zabıtları ve bilirkişi raporları düzenli incelenir; her önemli aşama sonrasında müvekkile yazılı bilgilendirme yapılır.",
  },
];
