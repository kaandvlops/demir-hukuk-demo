export type PracticeIconName =
  | "scale"
  | "shield"
  | "briefcase"
  | "building"
  | "landmark"
  | "scroll";

export interface PracticeArea {
  id: string;
  roman: string;
  number: string;
  title: string;
  shortTitle: string;
  statute: string;
  summary: string;
  highlights: string[];
  icon: PracticeIconName;
  bentoSpan?: "wide" | "tall" | "normal";
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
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
  monogram: "DH",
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
  metroInfo: "M2 Levent Metro İstasyonu (Kanyon Çıkışı) — 2 dk yürüme mesafesi",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Buyukdere+Caddesi+185+Levent+Besiktas+Istanbul",
  education: [
    {
      period: "2008 – 2012",
      institution: "İstanbul Üniversitesi Hukuk Fakültesi",
      degree: "Lisans Derecesi (Hukuk)",
    },
    {
      period: "2013 – 2015",
      institution: "Galatasaray Üniversitesi Sosyal Bilimler Enstitüsü",
      degree: "Özel Hukuk Yüksek Lisans (LL.M.)",
    },
    {
      period: "2013 – Günümüz",
      institution: "İstanbul Barosu — Sicil No: 54218",
      degree: "Serbest Avukatlık ve Hukuki Danışmanlık",
    },
  ],
  bioParagraphs: [
    "Av. Kerem Demir, 2012 yılında İstanbul Üniversitesi Hukuk Fakültesi'nden mezun olmuş, ardından Galatasaray Üniversitesi'nde Özel Hukuk alanında yüksek lisans çalışmalarını tamamlamıştır. 2013 yılından bu yana İstanbul Barosu'na kayıtlı olarak mesleki faaliyetlerini sürdürmektedir.",
    "12 yılı aşkın mesleki birikimiyle Levent merkezli Demir Hukuk & Danışmanlık bünyesinde; bireysel ve kurumsal müvekkillerin hukuki uyuşmazlıklarının çözümünde mevzuata hâkim, öngörülebilir ve düzenli bilgilendirmeye dayalı bir çalışma disiplini benimsemektedir.",
    "Her hukuki meselenin kendine özgü somut vakıaları ve usul kuralları bulunduğu bilinciyle; dava öncesi risk analizinden alternatif uyuşmazlık çözümlerine, yargılama aşamasından kararların icrasına kadar tüm süreçler şeffaf biçimde yürütülmektedir.",
  ],
  philosophyQuote:
    "Hukuki temsil; yalnızca uyuşmazlık doğduktan sonra dava yürütmek değil, müvekkile haklarını ve hukuki risklerini yalın, şeffaf ve zamanında ortaya koyabilmektir.",
  tbbDisclaimer:
    "Bu internet sitesi, Türkiye Barolar Birliği Reklam Yasağı Yönetmeliği hükümlerine tam uyum içerisinde yalnızca bilgilendirme amacıyla hazırlanmıştır. Sitede yer alan hiçbir bilgi, makale veya değerlendirme hukuki danışmanlık, reklam veya iş temini niteliği taşımaz.",
};

export const TRUST_CREDENTIALS = [
  {
    label: "Baro Kaydı",
    value: "İstanbul Barosu",
    detail: "Sicil No: 54218 • TBB: 118492",
  },
  {
    label: "Akademik Eğitim",
    value: "İstanbul Ünv. Hukuk",
    detail: "Galatasaray Ünv. Özel Hukuk YL",
  },
  {
    label: "Mesleki Deneyim",
    value: "12+ Yıl Tecrübe",
    detail: "Dava Takibi ve Önleyici Hukuk",
  },
  {
    label: "Ofis Merkezi",
    value: "Levent, Beşiktaş",
    detail: "Büyükdere Cd. • Randevulu Görüşme",
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "aile-hukuku",
    roman: "I",
    number: "01",
    title: "Aile ve Boşanma Hukuku",
    shortTitle: "Aile & Boşanma",
    statute: "4721 s. Türk Medeni Kanunu",
    summary:
      "Evlilik birliğinin sona ermesi ve aile içi hukuki uyuşmazlıklarda tarafların ve müşterek çocukların haklarını koruyan, gizliliğe özen gösteren hukuki temsil.",
    highlights: [
      "Anlaşmalı boşanma protokolü hazırlanması ve dava takibi",
      "Çekişmeli boşanma, maddi ve manevi tazminat davaları",
      "Velayet, kişisel ilişki tesisi ve nafaka uyarlama süreçleri",
      "Edinilmiş mallara katılma rejiminin tasfiyesi davaları",
    ],
    icon: "scale",
    bentoSpan: "wide",
  },
  {
    id: "ceza-hukuku",
    roman: "II",
    number: "02",
    title: "Ceza Hukuku",
    shortTitle: "Ceza Hukuku",
    statute: "5237 s. TCK & 5271 s. CMK",
    summary:
      "Soruşturma aşamasındaki ilk ifadeden ağır ceza ve asliye ceza yargılamalarına kadar savunma hakkının titizlikle korunması ve müdafilik hizmeti.",
    highlights: [
      "Emniyet ve savcılık soruşturma süreçlerinde müdafilik",
      "Ağır ceza ve asliye ceza mahkemelerinde savunma temsili",
      "Ekonomik, ticari ve bilişim kaynaklı suçlarda hukuki destek",
      "İstinaf, temyiz ve bireysel başvuru süreçlerinin yürütülmesi",
    ],
    icon: "shield",
    bentoSpan: "normal",
  },
  {
    id: "is-hukuku",
    roman: "III",
    number: "03",
    title: "İş ve Sosyal Güvenlik Hukuku",
    shortTitle: "İş Hukuku",
    statute: "4857 s. İş Kanunu & 7036 s. Kanun",
    summary:
      "İşçi ve işveren arasındaki sözleşmesel ilişkilerde hem zorunlu arabuluculuk hem de iş mahkemesi aşamalarında sistematik hukuki süreç yönetimi.",
    highlights: [
      "İşe iade davaları ve zorunlu arabuluculuk başvuruları",
      "Kıdem, ihbar, fazla mesai ve yıllık izin alacakları",
      "İş kazası ve meslek hastalığı kaynaklı tazminat süreçleri",
      "İşverenler için iş sözleşmesi ve fesih prosedürü incelemesi",
    ],
    icon: "briefcase",
    bentoSpan: "normal",
  },
  {
    id: "gayrimenkul-hukuku",
    roman: "IV",
    number: "04",
    title: "Gayrimenkul ve Kira Hukuku",
    shortTitle: "Gayrimenkul & Kira",
    statute: "6098 s. Türk Borçlar Kanunu",
    summary:
      "Konut ve çatılı işyeri kiralarından tapu mülkiyet uyuşmazlıklarına kadar taşınmaz hukukuna ilişkin tüm dava ve sözleşme süreçleri.",
    highlights: [
      "Kira tespit, kira uyarlama ve ihtiyaç nedeniyle tahliye davaları",
      "Tahliye taahhütnamesi ve kira sözleşmesi hukuki incelemesi",
      "Tapu iptal ve tescil ile el atmanın önlenmesi davaları",
      "Kat karşılığı inşaat sözleşmeleri ve kentsel dönüşüm süreçleri",
    ],
    icon: "building",
    bentoSpan: "normal",
  },
  {
    id: "ticaret-hukuku",
    roman: "V",
    number: "05",
    title: "Ticaret ve Şirketler Hukuku",
    shortTitle: "Ticaret & Şirketler",
    statute: "6102 s. Türk Ticaret Kanunu",
    summary:
      "Anonim ve limited şirketlerin günlük ticari faaliyetlerinde karşılaşabileceği hukuki risklerin önceden tespiti ve ticari uyuşmazlıkların çözümü.",
    highlights: [
      "Şirket kuruluşu, esas sözleşme ve genel kurul süreçleri",
      "Ticari alım-satım, distribütörlük ve hizmet sözleşmeleri",
      "Ortaklık uyuşmazlıkları ve yönetim kurulu sorumluluk davaları",
      "Ticari alacak tahsili ve zorunlu ticari arabuluculuk takibi",
    ],
    icon: "landmark",
    bentoSpan: "normal",
  },
  {
    id: "miras-hukuku",
    roman: "VI",
    number: "06",
    title: "Miras Hukuku",
    shortTitle: "Miras Hukuku",
    statute: "TMK Miras Hükümleri",
    summary:
      "Terekenin tespiti, yasal miras paylarının korunması ve mirasçılar arasındaki mal paylaşımı uyuşmazlıklarının hukuki güvenceyle çözümlenmesi.",
    highlights: [
      "Muris muvazaası nedeniyle tapu iptal ve tescil davaları",
      "Saklı pay ihlallerine karşı tenkis ve denkleştirme davaları",
      "Ortaklığın giderilmesi (izale-i şüyu) ve tereke tespiti",
      "Vasiyetname düzenlenmesi ve mirasın reddi işlemleri",
    ],
    icon: "scroll",
    bentoSpan: "wide",
  },
];

export const LEGAL_PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Ön Değerlendirme ve Dosya İncelemesi",
    duration: "İlk Görüşme",
    description:
      "Hukuki uyuşmazlığınıza konu olaylar, mevcut belgeler, sözleşmeler ve hak düşürücü süreler yüz yüze veya çevrim içi randevu ile ayrıntılı biçimde incelenir.",
    deliverable: "Somut olay ve belge kontrol listesi",
  },
  {
    number: "02",
    title: "Hukuki Yol Haritası ve Şeffaf Bilgilendirme",
    duration: "Strateji Aşaması",
    description:
      "Güncel mevzuat ve yerleşik Yargıtay içtihatları ışığında izlenebilecek hukuki seçenekler, olası riskler, tahmini yargılama giderleri ve ücret çerçevesi açıkça paylaşılır.",
    deliverable: "Yazılı süreç planı ve vekâlet çerçevesi",
  },
  {
    number: "03",
    title: "Arabuluculuk, Başvuru ve Dava Yönetimi",
    duration: "Aktif Takip",
    description:
      "Zorunlu veya ihtiyari arabuluculuk başvuruları, ihtarname keşidesi, dava dilekçelerinin hazırlanması ve duruşma temsili usul kurallarına tam riayetle yürütülür.",
    deliverable: "UYAP üzerinden düzenli dosya ve süre takibi",
  },
  {
    number: "04",
    title: "Düzenli Raporlama ve Sonuçlandırma",
    duration: "Sürekli İletişim",
    description:
      "Her duruşma, bilirkişi raporu veya ara karar sonrasında müvekkil yazılı olarak bilgilendirilir; kesinleşen kararların icra ve tescil aşamaları tamamlanır.",
    deliverable: "Aşama bazlı yazılı müvekkil raporu",
  },
];

export const LEGAL_ARTICLES: LegalArticle[] = [
  {
    id: "kira-tespit-5-yil",
    category: "Gayrimenkul & Kira Hukuku",
    title: "Kira Tespit Davalarında 5 Yıl Şartı ve Yargıtay Uygulaması",
    excerpt:
      "Türk Borçlar Kanunu madde 344 uyarınca 5 yılı dolduran konut ve işyeri kira sözleşmelerinde rayiç bedel tespiti, ihtarname süreleri ve hakkaniyet indiriminin esasları.",
    readTime: "6 dk okuma",
    date: "14 Kasım 2026",
    statuteRef: "TBK m. 344 – 345",
    keyTakeaways: [
      "Beş yıldan uzun süreli veya beş yıldan sonra yenilenen kira sözleşmelerinde kira bedeli, TÜFE oranıyla sınırlı olmaksızın emsal rayiçlere göre belirlenebilir.",
      "Yeni kira döneminin başlangıcından itibaren geçerli olması için davanın dönem bitiminden en az 30 gün önce açılması veya yazılı bildirimde bulunulması gerekir.",
      "Kira uyuşmazlıklarında dava açılmadan önce zorunlu arabuluculuk yoluna başvurulması dava şartıdır.",
    ],
    sections: [
      {
        heading: "1. Türk Borçlar Kanunu m. 344 Kapsamında 5 Yıl Kuralı",
        paragraphs: [
          "Konut ve çatılı işyeri kiralarında taraflar arasındaki yenilenen kira dönemlerinde uygulanacak artış oranı, kural olarak bir önceki kira yılında tüketici fiyat endeksindeki (TÜFE) on iki aylık ortalamalara göre değişim oranını geçmemek üzere belirlenir. Ancak sözleşme süresinin beş yılı aşması halinde kanun koyucu, kira bedelinin piyasa koşullarından aşırı biçimde kopmasını önlemek amacıyla farklı bir tespit rejimi öngörmüştür.",
          "TBK m. 344/3 hükmüne göre, taraflarca bu konuda bir anlaşma yapılıp yapılmadığına bakılmaksızın beş yıldan uzun süreli veya beş yıldan sonra yenilenen kira sözleşmelerinde yeni kira yılında uygulanacak kira bedeli; hâkim tarafından tüketici fiyat endeksindeki on iki aylık ortalamalara göre değişim oranı, kiralananın durumu ve emsal kira bedelleri göz önünde tutularak hakkaniyete uygun biçimde belirlenir.",
        ],
      },
      {
        heading: "2. Dava Açma Süresi ve İhtarname Şartı (TBK m. 345)",
        paragraphs: [
          "Kira tespit davası her zaman açılabilir; ancak mahkemenin belirleyeceği yeni kira bedelinin hangi kira döneminden itibaren geçerli olacağı TBK m. 345'teki sürelere bağlıdır. Yeni kira döneminin başlangıcından en geç otuz gün önceki bir tarihte dava açılmışsa ya da kiraya veren tarafından kira bedelinin artırılacağına ilişkin yazılı bir bildirim (örneğin noter ihtarnamesi) kiracıya ulaşmışsa, yeni dönem içinde açılacak davada belirlenen bedel o dönemin başından itibaren geçerli olur.",
          "Sözleşmede yeni kira döneminde kiranın artırılacağına dair açık bir hüküm (artış şartı) bulunması halinde ise otuz günlük ön ihtar zorunluluğu aranmaksızın, yeni kira döneminin sonuna kadar açılan davalarda da yeni kira bedeli dönem başından itibaren hüküm ifade eder.",
        ],
      },
      {
        heading: "3. Emsal Araştırması, Hakkaniyet İndirimi ve Arabuluculuk",
        paragraphs: [
          "Mahkeme, kiralananın bulunduğu bölgedeki benzer nitelikli taşınmazların güncel kira sözleşmelerini inceleyerek bilirkişi raporu alır. Yerleşik Yargıtay içtihatları uyarınca, kiracının mevcut eski kiracı sıfatı gözetilerek tespit edilen serbest piyasa rayiç bedeli üzerinden genellikle %10 ile %20 arasında değişen bir hakkaniyet indirimi uygulanır.",
          "1 Eylül 2023 tarihinden itibaren yürürlüğe giren yasal düzenleme gereği kira ilişkisinden kaynaklanan uyuşmazlıklarda dava açmadan önce arabuluculuğa başvurulması zorunlu dava şartıdır. Arabuluculuk sürecinin usulüne uygun tamamlanmaması halinde dava usulden reddedilmektedir.",
        ],
      },
    ],
  },
  {
    id: "ise-iade-davasi-surecleri",
    category: "İş ve Sosyal Güvenlik Hukuku",
    title: "İşe İade Davası Süreçleri, Arabuluculuk ve Hak Düşürücü Süreler",
    excerpt:
      "Belirsiz süreli iş sözleşmesi feshedilen çalışanın iş güvencesi şartları, 1 aylık zorunlu arabuluculuk süresi ve boşta geçen süre tazminatına ilişkin temel hukuki bilgiler.",
    readTime: "5 dk okuma",
    date: "29 Ekim 2026",
    statuteRef: "4857 s. İş Kanunu m. 18 – 21",
    keyTakeaways: [
      "İş güvencesinden yararlanmak için işyerinde en az 30 işçi çalışması ve işçinin en az 6 aylık kıdeminin bulunması gerekir.",
      "Fesih bildiriminin tebliğinden itibaren 1 ay içinde zorunlu arabuluculuğa başvurulması hak düşürücü süredir.",
      "Arabuluculukta anlaşma sağlanamaması halinde son tutanağın düzenlenmesinden itibaren 2 hafta içinde iş mahkemesinde dava açılmalıdır.",
    ],
    sections: [
      {
        heading: "1. İşe İade Davasının Ön Koşulları",
        paragraphs: [
          "4857 sayılı İş Kanunu'nun 18. maddesi uyarınca işe iade davası açılabilmesi için belirli kanuni şartların bir arada bulunması gerekmektedir. İşçinin belirsiz süreli iş sözleşmesiyle çalışıyor olması, aynı işverene bağlı işyerlerinde toplam en az otuz işçinin istihdam edilmesi ve işçinin en az altı aylık kıdeme sahip olması temel koşullardır.",
          "Bunun yanı sıra işletmenin bütününü sevk ve idare eden işveren vekilleri ve yardımcıları ile işyerinin bütününü sevk ve idare edip işe alma ve işten çıkarma yetkisi bulunan işveren vekilleri iş güvencesi hükümlerinin kapsamı dışında bırakılmıştır.",
        ],
      },
      {
        heading: "2. Zorunlu Arabuluculuk ve Hak Düşürücü Süreler",
        paragraphs: [
          "İş sözleşmesi geçerli bir sebep gösterilmeden veya gösterilen sebep gerçeği yansıtmadan feshedilen işçi, fesih bildiriminin kendisine tebliğ edildiği tarihten itibaren bir ay içinde arabulucuya başvurmak zorundadır. Bu süre hak düşürücü nitelikte olup, sürenin geçirilmesi halinde işe iade talep hakkı ortadan kalkar.",
          "Arabuluculuk görüşmeleri sonunda anlaşmaya varılamaması durumunda, son tutanağın düzenlendiği tarihten itibaren iki hafta içerisinde yetkili iş mahkemesinde işe iade davası ikame edilmelidir.",
        ],
      },
      {
        heading: "3. Mahkeme Kararı Sonrası İşe Başvuru ve Mali Sonuçlar",
        paragraphs: [
          "Feshin geçersizliğine karar verilip karar kesinleştiğinde, işçi kesinleşmiş kararın kendisine tebliğinden itibaren on iş günü içinde işverene işe başlama başvurusunda bulunmalıdır. İşveren, işçiyi bir ay içinde işe başlatmazsa mahkemenin belirlediği en az dört, en çok sekiz aylık ücreti tutarında işe başlatmama tazminatı ile kararın kesinleşmesine kadar en çok dört aya kadar doğmuş bulunan boşta geçen süre ücretini ödemekle yükümlü olur.",
        ],
      },
    ],
  },
  {
    id: "anlasmali-bosanma-protokolu",
    category: "Aile ve Boşanma Hukuku",
    title: "Anlaşmalı Boşanma Protokolü Hazırlarken Dikkat Edilmesi Gerekenler",
    excerpt:
      "TMK m. 166/3 çerçevesinde evlilik birliğinin anlaşmalı olarak sona erdirilmesinde velayet, nafaka, tazminat ve mal paylaşımı hükümlerinin açık ve infaz edilebilir düzenlenmesi.",
    readTime: "5 dk okuma",
    date: "12 Ekim 2026",
    statuteRef: "4721 s. TMK m. 166/3",
    keyTakeaways: [
      "Anlaşmalı boşanma için evliliğin resmi nikâh tarihinden itibaren en az 1 yıl sürmüş olması zorunludur.",
      "Protokolde mali sonuçlar (nafaka, maddi-manevi tazminat) ile çocukların durumu (velayet, kişisel ilişki) açıkça ve tereddüde yer vermeyecek şekilde yer almalıdır.",
      "Tarafların duruşmada bizzat hazır bulunarak protokol üzerindeki iradelerini hâkim huzurunda sözlü olarak teyit etmeleri şarttır.",
    ],
    sections: [
      {
        heading: "1. Kanuni Şartlar ve Protokolün Hukuki Niteliği",
        paragraphs: [
          "Türk Medeni Kanunu'nun 166. maddesinin üçüncü fıkrasına göre, en az bir yıl sürmüş evliliklerde eşlerin birlikte başvurması ya da bir eşin diğerinin davasını kabul etmesi halinde evlilik birliği temelinden sarsılmış sayılır. Bu kapsamda boşanma kararı verilebilmesi için hâkimin tarafları bizzat dinlemesi ve boşanmanın mali sonuçları ile çocukların durumuna ilişkin protokolü uygun bulması gerekir.",
          "Uygulamada sıklıkla karşılaşılan hatalardan biri, protokolde muğlak ifadeler kullanılması veya mal rejimi tasfiyesinin boşanmanın mali sonuçlarıyla karıştırılmasıdır. İleride yeni davalara ve icra uyuşmazlıklarına sebebiyet vermemek adına her başlığın net rakamlar, ödeme günleri ve yıllık artış endeksleriyle kaleme alınması önem taşır.",
        ],
      },
      {
        heading: "2. Velayet, Kişisel İlişki ve Nafaka Düzenlemeleri",
        paragraphs: [
          "Müşterek çocukların velayetinin hangi ebeveynde kalacağı ve diğer ebeveyn ile kurulacak kişisel ilişki günleri (hafta sonları, dini bayramlar, sömestr ve yaz tatilleri) çocuğun üstün yararı gözetilerek saatleri de belirlenmek suretiyle düzenlenmelidir. Hâkim, çocukların menfaatini ilgilendiren maddelerde gerekli gördüğü değişiklikleri tarafların onayına sunabilir.",
          "Yoksulluk nafakası ve iştirak nafakası talepleri ile bu taleplerden feragat edilip edilmediği açıkça yazılmalıdır. Yoksulluk nafakasından kesin olarak feragat edilmesi halinde ileride yeniden talep edilmesi mümkün olmadığından, tarafların hukuki sonuçları bilerek karar vermesi gerekir.",
        ],
      },
      {
        heading: "3. Mal Rejimi Tasfiyesi ve Taşınmaz Devri Hükümleri",
        paragraphs: [
          "Taşınmaz veya araç devri içeren protokol maddelerinde ada, parsel, bağımsız bölüm veya plaka bilgilerinin eksiksiz belirtilmesi ve devrin hangi tarihe kadar, tapu harçlarının kimin tarafından karşılanarak yapılacağının kararlaştırılması kararın infaz edilebilirliği açısından kritik öneme sahiptir.",
        ],
      },
    ],
  },
  {
    id: "ticari-sozlesmelerde-risk-yonetimi",
    category: "Ticaret ve Şirketler Hukuku",
    title: "Ticari Sözleşmelerde Sorumluluk Sınırları ve Uyuşmazlık Önleme",
    excerpt:
      "Şirketler arası hizmet, tedarik ve ortaklık sözleşmelerinde cezai şart, mücbir sebep, gizlilik ve yetkili mahkeme hükümlerinin önleyici hukuk perspektifiyle yapılandırılması.",
    readTime: "4 dk okuma",
    date: "27 Eylül 2026",
    statuteRef: "6102 s. TTK & 6098 s. TBK",
    keyTakeaways: [
      "Tacir sıfatını haiz taraflar, TTK m. 18/2 gereği tüm ticari faaliyetlerinde basiretli bir iş insanı gibi hareket etmekle yükümlüdür.",
      "Cezai şart maddeleri tacirler açısından indirime tabi kılınması güç hükümler içerdiğinden imza öncesi dikkatle değerlendirilmelidir.",
      "Yetki sözleşmesi yalnızca tacirler ve kamu tüzel kişileri arasında geçerli olup yazılı şekil şartına tabidir.",
    ],
    sections: [
      {
        heading: "1. Önleyici Hukukun Ticari Hayattaki Rolü",
        paragraphs: [
          "Ticari uyuşmazlıkların önemli bir bölümü, iş ilişkisi başlangıcında standart veya eksik sözleşme metinlerinin imzalanmasından kaynaklanmaktadır. Sözleşme müzakere aşamasında edimlerin kapsamı, teslim süreleri, ödeme vadeleri ve temerrüt sonuçlarının açıkça belirlenmesi, uzun sürecek ticari davaların önüne geçilmesinde belirleyici rol oynar.",
        ],
      },
      {
        heading: "2. Cezai Şart, Fesih ve Mücbir Sebep Maddeleri",
        paragraphs: [
          "Türk Ticaret Kanunu'nun 22. maddesi uyarınca tacir sıfatını haiz borçlu, aşırı olduğu gerekçesiyle sözleşmede kararlaştırılan ücret veya cezanın indirilmesini mahkemeden isteyemez (ekonomik mahvına yol açacak istisnai haller saklıdır). Bu nedenle ticari sözleşmelerde yer alan cezai şart oranları, fesih bildirim süreleri ve mücbir sebep tanımları şirketin operasyonel kapasitesiyle uyumlu biçimde düzenlenmelidir.",
        ],
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Ön görüşme randevusu nasıl planlanır ve neleri kapsar?",
    answer:
      "Levent'teki ofisimizde yüz yüze veya şehir/yurt dışındaki müvekkillerimiz için çevrim içi görüntülü görüşme şeklinde ön randevu oluşturulabilir. İlk görüşmede hukuki sorununuzun özeti dinlenir, mevcut belge ve süreler incelenir ve izlenebilecek yasal yollar hakkında çerçeve bilgilendirme yapılır.",
  },
  {
    id: "faq-2",
    question: "Avukatlık ücretleri ve yargılama giderleri nasıl belirlenir?",
    answer:
      "Avukatlık Kanunu ve Türkiye Barolar Birliği tarafından her yıl yayımlanan Avukatlık Asgari Ücret Tarifesi esas alınır. Dosyanın kapsamı, iş yükü ve hukuki niteliğine göre belirlenecek vekâlet ücreti ile mahkeme harç ve masrafları işin başında yazılı sözleşme ile şeffaf biçimde tarafların bilgisine sunulur.",
  },
  {
    id: "faq-3",
    question: "Dava açmadan önce arabuluculuğa başvurmak zorunlu mu?",
    answer:
      "Güncel mevzuat uyarınca işçi-işveren alacakları ve işe iade talepleri, ticari davalar, tüketici uyuşmazlıkları, kira ilişkisinden doğan davalar, ortaklığın giderilmesi ve kat mülkiyeti kaynaklı belirli uyuşmazlıklarda dava açılmadan önce arabuluculuğa başvurulması zorunlu dava şartıdır. Somut dosyanızın bu kapsamda olup olmadığı ilk incelemede tespit edilir.",
  },
  {
    id: "faq-4",
    question: "İstanbul dışından veya yurt dışından vekâletname verebilir miyim?",
    answer:
      "Evet. Türkiye'deki herhangi bir noterlikten veya yurt dışında Türkiye Cumhuriyeti Konsolosluklarından (ya da apostil şerhli yerel noterliklerden) düzenlenecek vekâletname ile hukuki temsil süreçleri yürütülebilir. Dosya türüne göre gerekli özel yetkileri içeren vekâletname bilgileri randevu sonrası tarafınıza iletilir.",
  },
  {
    id: "faq-5",
    question: "Davamın veya dosyamın güncel aşamasını nasıl takip edebilirim?",
    answer:
      "Yürütülen tüm dava ve icra dosyalarında UYAP üzerinden yapılan her işlem, duruşma zaptı, bilirkişi raporu ve ara karar düzenli olarak incelenir; müvekkillerimiz her önemli aşama sonrasında yazılı olarak bilgilendirilir.",
  },
  {
    id: "faq-6",
    question: "Şirketler için sürekli hukuki danışmanlık hizmeti sunuyor musunuz?",
    answer:
      "Anonim ve limited şirketler için sözleşme inceleme, iş hukuku süreç yönetimi, ticari alacak takibi ve önleyici hukuki risk değerlendirmesi konularında aylık kurumsal danışmanlık sözleşmesi çerçevesinde düzenli hukuki destek sağlanmaktadır.",
  },
];
