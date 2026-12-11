import { DemoSpec, MenuDish, AutomationTask, VideoProject } from '../types/portfolio';

export const DEMO_SPECS: Record<'restaurant' | 'automation' | 'video', DemoSpec> = {
  restaurant: {
    id: 'restaurant',
    route: 'demo-restaurant',
    hashPath: '#/demos/restaurant',
    badge: { tr: 'DEMO 01 · KONAKLAMA & KURUMSAL WEB', en: 'DEMO 01 · HOSPITALITY & BRAND WEB' },
    title: { tr: 'Aurelia & Oak — Gastronomi & Rezervasyon Platformu', en: 'Aurelia & Oak — Gastronomy & Booking Platform' },
    subtitle: {
      tr: 'Restoran, kafe, otel ve klinik işletmeleri için yüksek dönüşümlü vitrin ve yerel rezervasyon simülasyonu.',
      en: 'High-conversion digital showcase and local booking simulation for restaurants, hotels, and clinics.',
    },
    problem: {
      tr: 'Yavaş açılan, mobilde menüsü okunamayan ve müşteriyi telefon aramasına mecbur bırakan klasik işletme siteleri masa ve randevu kaybına yol açar.',
      en: 'Slow websites with unreadable mobile menus that force phone calls result in lost table and appointment bookings.',
    },
    sectors: [
      { tr: 'Restoran & Fine Dining', en: 'Restaurants & Fine Dining' },
      { tr: 'Butik Otel & Kafe', en: 'Boutique Hotels & Cafes' },
      { tr: 'Klinik & Estetik Merkezi', en: 'Clinics & Wellness Studios' },
      { tr: 'Kurumsal Hizmet Firmaları', en: 'Corporate Service Brands' },
    ],
    customization: {
      tr: 'Gerçek projede rezervasyon motoru WhatsApp Business API, Google Takvim, POS veya özel yönetim panelinize bağlanır; menü ve fiyatlar tek tıkla güncellenebilir hale getirilir.',
      en: 'In production, the booking engine connects to WhatsApp Business API, Google Calendar, POS, or a custom admin panel with one-click menu management.',
    },
    tech: ['React 18', 'TypeScript', 'Tailwind CSS', 'LocalStorage', 'iCalendar (.ics)', 'Schema.org SEO'],
  },
  automation: {
    id: 'automation',
    route: 'demo-automation',
    hashPath: '#/demos/automation',
    badge: { tr: 'DEMO 02 · VERİ İŞLEME & İŞ AKIŞI PANELİ', en: 'DEMO 02 · DATA OPS & WORKFLOW ENGINE' },
    title: { tr: 'FlowForge Ops — Otomasyon & Veri Yönetim Stüdyosu', en: 'FlowForge Ops — Automation & Data Operations Studio' },
    subtitle: {
      tr: 'Gerçek CSV yükleme, tekrarlayan kayıt temizleme, domain ayıklama, kural bazlı filtreleme ve entegrasyon simülasyonu.',
      en: 'Real CSV ingestion, deduplication, domain extraction, rule-based filtering, and integration pipeline simulation.',
    },
    problem: {
      tr: 'Binlerce satırlık müşteri listelerini, e-ticaret siparişlerini veya potansiyel müşteri URL’lerini Excel’de elle temizlemek saatler alır ve insan hatasına açıktır.',
      en: 'Manually cleaning thousands of customer rows, e-commerce orders, or lead URLs in spreadsheets wastes hours and introduces errors.',
    },
    sectors: [
      { tr: 'E-Ticaret & Pazaryeri Satıcıları', en: 'E-Commerce & Marketplace Sellers' },
      { tr: 'B2B Satış & Lead Ajansları', en: 'B2B Sales & Lead Agencies' },
      { tr: 'Lojistik & Muhasebe Operasyonları', en: 'Logistics & Accounting Ops' },
      { tr: 'Veri Analizi Ekipleri', en: 'Data Operations Teams' },
    ],
    customization: {
      tr: 'Müşteri projesinde Python (FastAPI / Pandas) veya Node.js arka ucuyla Shopify, Trendyol, Netgsm/Twilio SMS ve CRM sistemlerinize tam otomatik webhook ve zamanlanmış görevler kurulur.',
      en: 'In client builds, a Python (FastAPI / Pandas) or Node.js backend connects directly to Shopify, marketplace APIs, SMS gateways, and CRMs with scheduled workers.',
    },
    tech: ['TypeScript', 'RFC-4180 CSV Engine', 'Regex Parser', 'LocalStorage State', 'Pipeline Simulator'],
  },
  video: {
    id: 'video',
    route: 'demo-video',
    hashPath: '#/demos/video',
    badge: { tr: 'DEMO 03 · PROGRAMATİK MEDYA & CANVAS MOTORU', en: 'DEMO 03 · PROGRAMMATIC MEDIA & CANVAS ENGINE' },
    title: { tr: 'Kinetic Frame — Kod Tabanlı Video Üretim Stüdyosu', en: 'Kinetic Frame — Code-Driven Video Production Studio' },
    subtitle: {
      tr: 'YouTube Shorts, ürün reklamları ve kurumsal tanıtımlar için çok sahneli zaman çizelgesi, canlı önizleme ve tarayıcı içi WebM dışa aktarımı.',
      en: 'Multi-scene timeline, live playback preview, and in-browser WebM export for YouTube Shorts, product ads, and corporate promos.',
    },
    problem: {
      tr: 'Sosyal medya içerik üreticileri ve e-ticaret markaları her yeni ürün veya sıralama videosu için kurgu programlarında saatlerce aynı şablonu tekrar düzenler.',
      en: 'Creators and e-commerce brands spend hours manually re-editing the same templates for every product promo or ranking short.',
    },
    sectors: [
      { tr: 'YouTube & TikTok İçerik Üreticileri', en: 'YouTube & TikTok Creators' },
      { tr: 'Performans Pazarlama Ajansları', en: 'Performance Marketing Agencies' },
      { tr: 'E-Ticaret Ürün Katalogları', en: 'E-Commerce Product Catalogs' },
      { tr: 'Kurumsal İletişim Ekipleri', en: 'Corporate Communications' },
    ],
    customization: {
      tr: 'İsteğe bağlı olarak Python (MoviePy / FFmpeg) sunucu render hattı, TTS seslendirme veya yapay zekâ senaryo API’leri ile toplu otomatik video fabrikasına dönüştürülebilir.',
      en: 'Optionally extendable with a Python (MoviePy / FFmpeg) server render pipeline, TTS voiceovers, or AI script APIs for batch video generation.',
    },
    tech: ['HTML5 Canvas 2D', 'MediaRecorder API', 'RequestAnimationFrame', 'JSON Schema', 'TypeScript'],
  },
};

export const RESTAURANT_MENU: MenuDish[] = [
  {
    id: 'dish-1',
    category: 'starters',
    dietary: ['veg', 'signature'],
    price: 340,
    prepTime: '12 dk',
    image: 'images/restaurant/sourdough.jpg',
    name: { tr: 'Odun Ateşinde Ekşi Mayalı Brioche & Hatay Zeytinyağı', en: 'Wood-Fired Sourdough Brioche & Hatay Olive Oil' },
    shortDesc: {
      tr: '48 saat soğuk fermantasyon brioche, isli deniz tuzu tereyağı ve erken hasat soğuk sıkım zeytinyağı.',
      en: '48-hour cold-fermented brioche, smoked sea-salt butter, and early-harvest cold-pressed olive oil.',
    },
    ingredients: {
      tr: 'Atalık karakılçık unu, doğal ekşi maya, kültür tereyağı, Samandağ erken hasat zeytinyağı, kavrulmuş susam.',
      en: 'Heirloom wheat flour, natural levain, cultured butter, early-harvest olive oil, toasted sesame.',
    },
    pairing: { tr: 'Soğuk demleme beyaz çay veya taze sıkım nar & biberiye tonik', en: 'Cold-brew white tea or fresh pomegranate & rosemary tonic' },
    allergens: { tr: 'Gluten, Süt Ürünü, Susam', en: 'Gluten, Dairy, Sesame' },
  },
  {
    id: 'dish-2',
    category: 'starters',
    dietary: ['gf'],
    price: 520,
    prepTime: '15 dk',
    image: 'images/restaurant/octopus.jpg',
    name: { tr: 'Kömür Izgara Ahtapot & Nohut Humus', en: 'Charcoal-Grilled Octopus & Chickpea Emulsion' },
    shortDesc: {
      tr: 'Ağır ateşte dinlendirilmiş Ege ahtapotu, narenciye yağında sote kapari ve ipeksi nohut kreması.',
      en: 'Slow-braised Aegean octopus, citrus-infused capers, and silky chickpea emulsion.',
    },
    ingredients: {
      tr: 'Ege ahtapotu, tahinli nohut kreması, kapari çiçeği, kırmızı yağ biberi özü, taze kekik.',
      en: 'Aegean octopus, tahini chickpea puree, caper berries, roasted red pepper oil, fresh thyme.',
    },
    pairing: { tr: 'Narenciye notalı sek beyaz veya mineral maden suyu', en: 'Citrus-forward dry white or mineral sparkling water' },
    allergens: { tr: 'Kabuklu / Deniz Ürünü, Susam', en: 'Molluscs, Sesame' },
  },
  {
    id: 'dish-3',
    category: 'mains',
    dietary: ['gf', 'signature'],
    price: 1180,
    prepTime: '24 dk',
    image: 'images/restaurant/steak-photo.webp',
    name: { tr: '28 Gün Dinlendirilmiş Dana Bonfile & Kemik İliği Jus', en: '28-Day Dry-Aged Beef Tenderloin & Marrow Jus' },
    shortDesc: {
      tr: 'Döküm tavada mühürlenmiş yerli dana bonfile, trüflü kereviz püresi ve 18 saat çektirilmiş jus sos.',
      en: 'Cast-iron seared beef tenderloin, black truffle celeriac puree, and 18-hour reduced marrow jus.',
    },
    ingredients: {
      tr: '240g dinlendirilmiş dana bonfile, kereviz kökü, siyah trüf yağı, arpacık soğan, taze biberiye.',
      en: '240g dry-aged beef tenderloin, celeriac root, black truffle oil, shallots, fresh rosemary.',
    },
    pairing: { tr: 'Fıçı dinlendirilmiş koyu kırmızı veya vişne & meşe infüzyonu', en: 'Oak-aged full-bodied red or sour cherry & oak infusion' },
    allergens: { tr: 'Süt Ürünü, Kereviz', en: 'Dairy, Celery' },
  },
  {
    id: 'dish-4',
    category: 'mains',
    dietary: ['gf'],
    price: 890,
    prepTime: '20 dk',
    image: 'images/restaurant/seabass.jpg',
    name: { tr: 'Yabani Deniz Levreği & Rezene Konfi', en: 'Wild-Caught Sea Bass & Fennel Confit' },
    shortDesc: {
      tr: 'Çıtır derili tava levrek fileto, safranlı deniz mahsulleri velouté ve ağır pişmiş rezene.',
      en: 'Crispy-skin pan-seared sea bass fillet, saffron seafood velouté, and slow-cooked fennel.',
    },
    ingredients: {
      tr: 'Olta levreği, taze rezene, Safranbolu safranı, limon kabuğu rendesi, deniz börülcesi.',
      en: 'Line-caught sea bass, fresh fennel bulb, saffron threads, lemon zest, sea samphire.',
    },
    pairing: { tr: 'Yeşil elma & rezene soğuk infüzyon', en: 'Green apple & fennel cold infusion' },
    allergens: { tr: 'Balık, Süt Ürünü', en: 'Fish, Dairy' },
  },
  {
    id: 'dish-5',
    category: 'mains',
    dietary: ['veg', 'gf'],
    price: 680,
    prepTime: '18 dk',
    image: 'images/restaurant/risotto.jpg',
    name: { tr: 'Yabani Porçini & 24 Aylık Eski Kaşar Risotto', en: 'Wild Porcini & 24-Month Aged Kars Gruyère Risotto' },
    shortDesc: {
      tr: 'Acquerello Carnaroli pirinci, fırınlanmış orman mantarları ve Kars gravyeri köpüğü.',
      en: 'Acquerello Carnaroli rice, roasted forest mushrooms, and aged Kars Gruyère foam.',
    },
    ingredients: {
      tr: 'Carnaroli pirinci, kurutulmuş ve taze porçini mantarı, sebze suyu, 24 aylık Kars gravyeri.',
      en: 'Carnaroli rice, dried and fresh porcini mushrooms, vegetable stock, 24-month aged Gruyère.',
    },
    pairing: { tr: 'Kavrulmuş kestane ve adaçayı çayı', en: 'Roasted chestnut and sage infusion' },
    allergens: { tr: 'Süt Ürünü', en: 'Dairy' },
  },
  {
    id: 'dish-6',
    category: 'desserts',
    dietary: ['veg', 'signature'],
    price: 390,
    prepTime: '10 dk',
    image: 'images/restaurant/tart.jpg',
    name: { tr: '%72 Bitter Çikolata Ganaj Tart & Kavrulmuş Fındık', en: '72% Single-Origin Dark Chocolate Tart & Hazelnut' },
    shortDesc: {
      tr: 'Kakaolu pâte sucrée taban, kadifemsi tek kökenli ganaj, Giresun fındık pralini ve deniz tuzu.',
      en: 'Cocoa pâte sucrée crust, velvety single-origin ganache, Giresun hazelnut praline, and sea salt.',
    },
    ingredients: {
      tr: '%72 bitter kuvertür, Giresun kavrulmuş fındık, organik krema, Maldon deniz tuzu.',
      en: '72% dark couverture chocolate, roasted Giresun hazelnuts, organic cream, flaky sea salt.',
    },
    pairing: { tr: 'Çift shot tek kökenli Etiyopya espresso', en: 'Double-shot single-origin Ethiopian espresso' },
    allergens: { tr: 'Gluten, Süt Ürünü, Sert Kabuklu Yemiş (Fındık)', en: 'Gluten, Dairy, Tree Nuts (Hazelnut)' },
  },
];

export const INITIAL_TASKS: AutomationTask[] = [
  {
    id: 'task-101',
    name: 'Müşteri CSV Tekrar Temizleme (E-Posta Bazlı)',
    type: 'csv-dedupe',
    schedule: 'Manuel / Dosya Yüklendiğinde',
    status: 'active',
    lastRun: 'Bugün 14:20',
    processedCount: 1420,
  },
  {
    id: 'task-102',
    name: 'Rakip & Lead URL Listesinden Domain Ayıklama',
    type: 'domain-extract',
    schedule: 'Her Gün 09:00',
    status: 'active',
    lastRun: 'Bugün 09:00',
    processedCount: 640,
  },
  {
    id: 'task-103',
    name: 'Yüksek Tutarlı Siparişleri Filtrele & Dışa Aktar',
    type: 'rule-filter',
    schedule: 'Manuel Kural Tetikleyici',
    status: 'active',
    lastRun: 'Dün 19:45',
    processedCount: 318,
  },
  {
    id: 'task-104',
    name: 'Shopify Yeni Sipariş → SMS Bildirim Akışı (Simülasyon)',
    type: 'shopify-webhook',
    schedule: 'Webhook (orders/create)',
    status: 'paused',
    lastRun: 'Simülasyon Hazır',
    processedCount: 85,
  },
];

export const INITIAL_SAMPLE_CSV = `id,musteri_adi,email,sehir,siparis_tutari,durum
1001,Ahmet Yılmaz,ahmet@ornekfirma.com,İstanbul,2450,Onaylandı
1002,Zeynep Kaya,zeynep@butikmagaza.com,Ankara,1890,Onaylandı
1003,Ahmet Yılmaz (Tekrar),ahmet@ornekfirma.com,İstanbul,2450,Onaylandı
1004,Mehmet Demir,mehmet@teknoloji.io,İzmir,4200,Hazırlanıyor
1005,Elif Arslan,elif@tasarimstudio.net,Adana,950,Onaylandı
1006,Zeynep Kaya,zeynep@butikmagaza.com,Ankara,1890,Onaylandı
1007,Caner Özkan,caner@lojistik.com.tr,Bursa,5120,Kargoda
1008,Selin Aydın,selin@kozmetik.shop,Antalya,1340,İptal`;

export const INITIAL_VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'proj-country-battle',
    name: 'YouTube Shorts — Ülke Ekonomileri Karşılaştırması',
    ratio: '9:16',
    scenes: [
      {
        id: 'sc-1',
        title: 'AVRUPA DEVLERİ KARŞI KARŞIYA',
        subtitle: '2026 Nominal GSYİH Sıralaması — Kim Zirvede?',
        metricBadge: 'BÖLÜM 01 · VERİ ANALİZİ',
        durationSec: 2.5,
        bgColor: '#091124',
        accentColor: '#3B82F6',
        animation: 'zoom-in',
      },
      {
        id: 'sc-2',
        title: '1. ALMANYA · $4.59 TRİLYON',
        subtitle: 'Sanayi ve ihracat gücüyle Avrupa liderliğini koruyor.',
        metricBadge: 'SIRA #1 · AVRUPA',
        durationSec: 2.5,
        bgColor: '#111827',
        accentColor: '#F59E0B',
        animation: 'slide-up',
      },
      {
        id: 'sc-3',
        title: 'SENİN FAVORİ ÜLKEN HANGİSİ?',
        subtitle: 'Yorumlara yaz, bir sonraki videoda analiz edelim!',
        metricBadge: 'ABONE OL · @WORLDRAANK',
        durationSec: 2.5,
        bgColor: '#0A192F',
        accentColor: '#10B981',
        animation: 'pulse',
      },
    ],
  },
  {
    id: 'proj-product-ad',
    name: 'Ürün Reklamı — Kablosuz Mekanik Klavye Lansmanı',
    ratio: '1:1',
    scenes: [
      {
        id: 'sc-p1',
        title: 'ZERO LAG. SAF HİS.',
        subtitle: 'CNC Alüminyum Kasa · 1000Hz Polling Rate',
        metricBadge: 'YENİ SERİ · K75 PRO',
        durationSec: 2.5,
        bgColor: '#0F172A',
        accentColor: '#38BDF8',
        animation: 'zoom-in',
      },
      {
        id: 'sc-p2',
        title: '4000mAh BATARYA ÖMRÜ',
        subtitle: 'Tek şarjla 6 haftaya kadar kesintisiz çalışma performansı.',
        metricBadge: 'STOKLARDA · ÜCRETSİZ KARGO',
        durationSec: 2.5,
        bgColor: '#1E1B4B',
        accentColor: '#818CF8',
        animation: 'pan-left',
      },
    ],
  },
  {
    id: 'proj-corporate',
    name: 'Kurumsal Tanıtım — Özel Yazılım & Otomasyon Çözümleri',
    ratio: '16:9',
    scenes: [
      {
        id: 'sc-c1',
        title: 'RUZGAR DEV STUDIO',
        subtitle: 'İşletmeniz İçin Ölçeklenebilir Web, Mobil ve Otomasyon Sistemleri',
        metricBadge: 'FULL-STACK & PYTHON OTOMASYON',
        durationSec: 3.0,
        bgColor: '#060B16',
        accentColor: '#2563EB',
        animation: 'zoom-in',
      },
      {
        id: 'sc-c2',
        title: 'MANUEL İŞ YÜKÜNÜ AZALTIN',
        subtitle: 'Veri işleme, REST API entegrasyonları ve modern kullanıcı arayüzleri.',
        metricBadge: 'R10.NET: RUZGAR_CENG',
        durationSec: 3.0,
        bgColor: '#0F172A',
        accentColor: '#0EA5E9',
        animation: 'slide-up',
      },
    ],
  },
];
