export const STATS = {
  marketSize2024: "$2B",
  cagr: "%34",
  academicBoards: 4,
  earlyAccessCount: "100+",
} as const;

export const HERO_STATS = [
  { value: STATS.marketSize2024, label: "Pazar" },
  { value: STATS.cagr, label: "CAGR" },
  { value: `${STATS.academicBoards}`, label: "Akademik Kurul" },
  { value: STATS.earlyAccessCount, label: "Terapist" },
] as const;

export const PROBLEM_INTRO =
  "Terapistlerin seans sonrası, not alma, özet çıkarma, vaka formülasyonu, ölçek analizi ve süreç takibi konuları ciddi zaman ve mental enerji tüketir.";

export const PROBLEM_HIGHLIGHTS = [
  {
    id: 1,
    icon: "Clock",
    variant: "circle" as const,
    text: "Günde 4–5 seanslık çalışmada 1.5–2 saat yalnızca not alma ve formülasyona gidiyor.",
  },
  {
    id: 2,
    icon: "Users",
    variant: "plain" as const,
    text: "Yoğun tempo altında önemli örüntüler gözden kaçıyor; klinik karar kalitesi düşüyor.",
  },
] as const;

export const SOLUTION_INTRO =
  "Healphia, seans verilerini otomatik olarak analiz edip yapılandırarak terapiste tek ekranda anlamlı klinik çıktılar sunar; böylece terapistin idari yükünü azaltırken klinik odağını güçlendirir.";

export const SOLUTION_COMPARISON = [
  {
    pain: "20–25 dk seans başına dokümantasyon",
    benefit: "5 dk'ya düşen operasyonel yük (%96)",
  },
  {
    pain: "Elle not alma & kopyala-yapıştır",
    benefit: "Seans özetleri otomatik oluşturulur",
  },
  {
    pain: "Vaka formülasyonu saatlerce sürer",
    benefit: "Ekol bazlı AI formülasyonu (BDT/ACT/ŞT)",
  },
  {
    pain: "Ölçek analizleri manuel hesaplanır",
    benefit: "Ölçek analizleri anlık & otomatik",
  },
  {
    pain: "Geçmiş veriler parçalı & dağınık",
    benefit: "Tüm vaka geçmişi tek ekranda",
  },
  {
    pain: "Terapist gün sonunda tükenmiş",
    benefit: "Terapist klinik odağına döner",
  },
] as const;

export const MANAGEMENT_TEAM = [
  {
    id: "hasan-demiroglu",
    role: "Kurucu - Genel Müdür",
    name: "Psk. Hasan Demiroğlu",
    image: "/team/leadership/hasan-demiroglu.png",
  },
  {
    id: "mustafa-bilek",
    role: "Genel Koordinatör",
    name: "Mustafa Bilek",
    image: "/team/leadership/mustafa-bilek.png",
  },
  {
    id: "mehmet-vural",
    role: "CTO",
    name: "Dr. Mehmet Vural",
    image: "/team/leadership/mehmet-vural.png",
  },
] as const;

export const FEATURES = [
  "Speech-to-Text",
  "Ekol Bazlı Analiz",
  "Psikometrik Entegrasyon",
  "Açıklanabilir AI (XAI)",
  "RAG Hafıza Sistemi",
  "Terapist Kontrol Katmanı",
  "Dinamik Vaka Modeli",
  "KVKK Native Mimari",
  "Terapist Paneli",
] as const;

export const BUSINESS_MODEL_CANVAS = [
  {
    title: "Önemli Ortaklıklar",
    bullets: [
      "Akademik danışman üniversiteler (Marmara, Boğaziçi, İbn Haldun, Medipol)",
      "Türkiye lokasyonlu hosting sağlayıcıları",
    ],
  },
  {
    title: "Önemli Aktiviteler",
    bullets: [
      "Klinik veri seti genişletme ve fine-tune Local LLM modelinin geliştirilmesi",
      "Video konferans seans altyapısı geliştirilmesi",
      "Terapist topluluğu büyütme ve pazarlama",
    ],
  },
  {
    title: "Sunulan Değerler",
    bullets: [
      "Terapistler İçin: Haftalık saatlerce süren idari yükü otomatikleştirme, ekol bazlı AI desteği, düşük komisyon",
      "Danışanlar İçin: Kaliteli terapiste kolayca ulaşma, güvenli seans ortamı, kişisel analiz",
      "Klinikler İçin: Ölçeklenebilir AI asistanı, güvenli yerel veri yönetimi",
    ],
  },
  {
    title: "Müşteri İlişkileri",
    bullets: [
      "Terapist topluluğu (Instagram / WhatsApp) üzerinden doğrudan iletişim",
      "Kullanıcı geri bildirimine dayalı ürün geliştirme döngüsü",
      "Akademik kurul denetiminde güven inşası",
    ],
  },
  {
    title: "Hedeflenen Müşteriler",
    bullets: [
      "Klinik psikologlar ve terapistler (B2C)",
      "Psikoloji klinikleri ve üniversite psikoloji birimleri (B2B)",
    ],
  },
  {
    title: "Kanallar",
    bullets: [
      "Kurucunun 50.000 kişilik sosyal medya topluluğu",
      "Healphia'ya ait 100 kişilik aktif WhatsApp grubu",
      "Klinik psikolog dernekleri ve süpervizyon grupları",
      "Anlaşmalı influencerlar",
      "SEO / GEO içerik pazarlaması",
    ],
  },
  {
    title: "Gelir Akışları",
    bullets: [
      "Kanal 1: Kendi danışan komisyonu — %5 (örn. 3.000₺ seans → 150₺)",
      "Kanal 2: Marketplace komisyonu — %25 (platform eşleştirmesi)",
      "Kanal 3: İleri formülasyon aboneliği — $75/ay veya $750/yıl",
    ],
  },
  {
    title: "Maliyet Yapısı",
    bullets: [
      "Değişken: API maliyeti/seans ~$0.85 (LLM inference)",
      "Sabit: Altyapı / hosting, geliştirici ekip, pazarlama",
      "Tahmini break-even: Ay 4–8 (baz senaryo)",
    ],
  },
] as const;

export const COMPETITION = {
  headers: ["ÖZELLİK", "Hiwell", "Terapi365", "Upheal (Global)", "HEALPHIA"],
  rows: [
    { feature: "AI Seans Analizi", values: ["✗", "✗", "≈", "✓"] },
    { feature: "Ekol Bazlı Analiz (CBT/Şema)", values: ["✗", "✗", "✗", "★"] },
    { feature: "Dinamik Vaka Modeli", values: ["✗", "✗", "✗", "✓"] },
    { feature: "Psikometrik Entegrasyon", values: ["✗", "✓", "✗", "✓"] },
    { feature: "KVKK Native Mimari", values: ["✓", "✓", "✗", "★"] },
    { feature: "PII Maskeleme (AI için)", values: ["✗", "✗", "≈", "✓"] },
    { feature: "Komisyon (Terapist için)", values: ["%50", "–", "$69/ay", "%5–25"] },
    { feature: "Terapist Founder", values: ["✗", "✗", "✗", "★"] },
  ],
} as const;

export const DEMO_PATIENT = {
  initials: "BT",
  name: "Burak Tamer",
  session: "14",
  lastSession: "28 Nisan 2026",
} as const;

export const DEMO_SESSION_SUMMARY = [
  {
    title: "Gündem Belirleme ve Duygudurum Kontrolü",
    body: "Seans açılış protokolü ve günlük duygudurum kontrolü ile başladı. Beck Anksiyete puanı: 7.",
  },
  {
    title: "ABC Analizi ve Otomatik Düşüncelerin Tespiti",
    body: "Yönetici toplantısı durumu, kalp çarpıntısı ve «Sesim titrerse herkes yetersizliğimi görür» otomatik düşüncesi işlendi.",
  },
  {
    title: "Bilişsel Müdahale (Kanıt İnceleme ve Sokratik Sorgulama)",
    body: "Zihin okuma ve felaketleştirme çarpıtmaları tanımlandı; kanıt inceleme uygulandı.",
  },
  {
    title: "Alternatif Düşünce Geliştirme",
    body: "«Titreme sadece heyecan, yetersizlik değil» işlevsel alternatif düşünce formüle edildi.",
  },
  {
    title: "Özet, Geri Bildirim ve Ödevlendirme",
    body: "Seans özeti tamamlandı; davranış deneyi ve DKF ödevi planlandı.",
  },
] as const;

export const COMPETITIVE_ADVANTAGE = [
  {
    icon: "Brain",
    variant: "filled" as const,
    text: "ŞT, BDT, ACT ekol bazlı formülasyon yapan tek Türk platform",
  },
  {
    icon: "Sparkles",
    variant: "outline" as const,
    text: "Fine-tune edilmiş Türkçe klinik veri seti",
  },
  {
    icon: "Users",
    variant: "outline" as const,
    text: "Yalnızca %5 seans komisyonu; sektörün en düşük oranı",
  },
  {
    icon: "GraduationCap",
    variant: "outline" as const,
    text: "4 üniversiteden akademisyen; etik kurul onaylı çalışma",
  },
  {
    icon: "Shield",
    variant: "outline" as const,
    text: "KVKK-native mimari, PII maskeleme, Türkiye lokasyonlu altyapı",
  },
  {
    icon: "Check",
    variant: "success" as const,
    text: "Uzman psikolog geri bildirimi + etik kurul sürecindeki makale",
  },
] as const;

