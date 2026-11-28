/* ==========================================================================
   SAMET OYMAK — PORTFOLIO INTERACTIVE ENGINE (2026)
   Features:
   - 3-Mode Interactive Engineering Lab Stage (NeuroVision V1 Phosphene, EV Pareto, 22K+ A* Graph)
   - Bespoke Canvas2D Topographic Silk Ribbon Ambient Background
   - Complete Bilingual (TR / EN) Localization System across all 7 GitHub Projects
   - Dark / Light Editorial Theme Persistence + Accessible Case-Study Reader Modal
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. BILINGUAL CONTENT DICTIONARY (TR & EN)
     ------------------------------------------------------------------------ */
  const i18n = {
    tr: {
      pageTitle: 'Samet Oymak — AI, NLP, Neurotechnology & Bilgisayar Mühendisliği',
      nav: {
        projects: 'Projeler',
        stack: 'Yetkinlikler',
        about: 'Hakkımda',
        notes: 'Notlar',
        contact: 'İletişim'
      },
      hero: {
        mastheadLeft: 'İSTANBUL MEDENİYET ÜNİVERSİTESİ • BİLGİSAYAR MÜHENDİSLİĞİ (3. SINIF • GNO 3.22)',
        mastheadRight: 'STAJ & AR-GE İŞ BİRLİKLERİNE AÇIK',
        domains: 'YAPAY GÖRME & NLP • NÜMERİK OPTİMİZASYON • FULL-STACK',
        greeting: 'Merhaba, ben',
        lead: '3B yapay görme ve kortikal fosfen simülasyonları, Türkçe Transformer (BERTurk) dil modelleri, nümerik optimizasyon motorları ve gerçek zamanlı harita/mobil platformlar geliştiriyorum.',
        ctaPrimary: 'Seçili Çalışmalar',
        ctaSecondary: 'İletişime Geç',
        liveLabel: 'Canlı Sistemler:',
        quickRoute: 'İstanbul A* Rota',
        labInspect: 'Mimariyi Gör →'
      },
      projects: {
        eyebrow: '01 // SEÇİLİ ÇALIŞMALAR',
        title: 'Öne Çıkan Mühendislik & Ar-Ge Projeleri',
        subtitle: '3B nöro-görme simülasyonlarından Türkçe Transformer kıyaslamalarına, nümerik batarya optimizasyonuna ve gerçek zamanlı harita platformlarına uzanan açık kaynak projelerim.',
        filterAll: 'Tümü (7)',
        filterAi: 'Yapay Zeka, Görü & NLP',
        filterFullstack: 'Web, 3B & Mobil',
        filterAlgo: 'Algoritma & Optimizasyon',
        liveDemo: 'Canlı Uygulama',
        openColab: 'Colab Defteri',
        sourceCode: 'GitHub',
        caseStudy: 'Teknik Detay →',
        closeModal: 'Kapat'
      },
      stack: {
        eyebrow: '02 // TEKNİK YETKİNLİKLER',
        title: 'Teknoloji Yığını & Çalışma Alanları',
        subtitle: 'Derin öğrenme, Türkçe doğal dil işleme ve matematiksel optimizasyon altyapısını yüksek etkileşimli 3B/web ve mobil ürünlerle birleştiriyorum.',
        col1Title: 'Doğal Dil İşleme & LLM',
        col1Desc: 'Türkçe dilbilimsel çözümleme, Transformer ince ayarı ve sesli AI sistemleri.',
        col2Title: 'Bilgisayarlı Görü & 3B',
        col2Desc: 'Gerçek zamanlı nesne/derinlik algılama, 3B sahne modelleme ve fosfen simülasyonu.',
        col3Title: 'Algoritma & Optimizasyon',
        col3Desc: 'Büyük ölçekli çizge arama, diferansiyel denklemler ve çok amaçlı optimizasyon.',
        col4Title: 'Yazılım, Web & Mobil',
        col4Desc: 'Harita tabanlı gerçek zamanlı sosyal platformlar ve çapraz platform uygulamalar.'
      },
      about: {
        eyebrow: '03 // PROFİL & YAKLAŞIM',
        title: 'Mühendislik Yaklaşımım',
        p1: '<strong>İstanbul Medeniyet Üniversitesi Bilgisayar Mühendisliği</strong> 3. sınıf öğrencisiyim. Derin öğrenme, doğal dil işleme ve matematiksel optimizasyon araştırmalarını doğrudan tarayıcıda veya mobilde deneyimlenebilen gerçek dünya sistemlerine dönüştürmeye odaklanıyorum.',
        p2: 'Güncel çalışmalarımda görme engelli bireyler için ortak 3B sahne modeli ve kortikal fosfen kodlamasını birleştiren <strong>NeuroVision</strong> mimarisi, veri sızıntısından arındırılmış <strong>Türkçe Transformer (BERTurk / XLM-RoBERTa)</strong> kıyaslamaları ve <strong>22.000+ duraklı A* ulaşım optimizasyonu</strong> üzerinde derinleşiyorum.',
        p3: 'Her projede tekrarlanabilir deney düzenekleri kurmayı, algoritmik karmaşıklığı ölçmeyi ve karmaşık modelleri sezgisel arayüzlerle sunmayı temel mühendislik ilkesi olarak benimsiyorum.',
        langTr: 'Türkçe',
        langTrLevel: 'ANA DİL',
        langEn: 'İngilizce',
        langDe: 'Almanca'
      },
      edu: {
        eyebrow: 'EĞİTİM & SERTİFİKALAR',
        title: 'Akademik Geçmiş',
        item1Period: '2024 — DEVAM EDİYOR • İSTANBUL',
        item1Title: 'Bilgisayar Mühendisliği Lisans (3. Sınıf)',
        item1Detail: 'Veri Yapıları ve Algoritmalar, Doğal Dil İşleme, Nümerik Analiz, Derin Öğrenme, Bilgisayarlı Görü ve Mobil Uygulama Geliştirme odaklı lisans eğitimi.',
        item2Period: 'MAYIS 2026 • SERTİFİKA',
        item2Title: 'Python ile Makine Öğrenmesi',
        item2Detail: 'Veri ön işleme, özellik mühendisliği, denetimli/denetimsiz öğrenme modelleri ve model doğrulama teknikleri üzerine uygulamalı uzmanlık eğitimi.',
        item3Period: '2025 — 2026 • ARAŞTIRMA & AÇIK KAYNAK',
        item3Title: 'Yapay Görme, Türkçe NLP & Ürün Geliştirme',
        item3Detail: 'NeuroVision 3B yapay görme simülatörü, BERTurk duygu analizi ve uçtan uca Türkçe NLP hattı, EV batarya şarj optimizasyonu ve Toplan & Oyna canlı PWA/Flutter platformu.'
      },
      notes: {
        eyebrow: '04 // MÜHENDİSLİK NOTLARI',
        title: 'Teknik Yazılar & Araştırma Notları',
        subtitle: 'Geliştirdiğim projelerde karşılaştığım algoritmik problemler, deney tasarımı kararları ve optimizasyon bulguları üzerine teknik notlar.',
        readArticle: 'Yazıyı Oku →'
      },
      contact: {
        eyebrow: '05 // İLETİŞİM',
        title: 'Birlikte yeni bir sistem inşa edelim.',
        desc: 'Staj olanakları, açık kaynak Ar-Ge iş birlikleri, yapay zeka projeleri veya teknik fikir alışverişi için bana doğrudan e-posta ya da LinkedIn üzerinden ulaşabilirsiniz.',
        sendEmail: 'E-posta Gönder',
        copiedToast: 'E-posta adresi panoya kopyalandı: sametoymak123@gmail.com'
      },
      footer: {
        copy: '© 2026 Samet Oymak. İstanbul\'da tasarlandı ve geliştirildi.'
      }
    },

    en: {
      pageTitle: 'Samet Oymak — AI Vision, Turkish NLP & Computer Engineering',
      nav: {
        projects: 'Projects',
        stack: 'Capabilities',
        about: 'About',
        notes: 'Notes',
        contact: 'Contact'
      },
      hero: {
        mastheadLeft: 'ISTANBUL MEDENIYET UNIVERSITY • COMPUTER ENGINEERING (3RD YEAR • GPA 3.22)',
        mastheadRight: 'OPEN FOR R&D & ENGINEERING INTERNSHIPS',
        domains: 'ARTIFICIAL VISION & NLP • NUMERICAL OPTIMIZATION • FULL-STACK',
        greeting: 'Hello, I\'m',
        lead: 'I build 3D artificial vision & cortical phosphene simulations, Turkish Transformer (BERTurk) NLP benchmarks, numerical optimization engines, and real-time geospatial platforms.',
        ctaPrimary: 'Selected Work',
        ctaSecondary: 'Get in Touch',
        liveLabel: 'Live Systems:',
        quickRoute: 'Istanbul A* Route',
        labInspect: 'Inspect System →'
      },
      projects: {
        eyebrow: '01 // SELECTED WORK',
        title: 'Featured Engineering & R&D Projects',
        subtitle: 'Open-source systems spanning 3D neuro-vision prosthetics simulation, leakage-free Turkish Transformer benchmarks, numerical battery optimization, and live geospatial apps.',
        filterAll: 'All (7)',
        filterAi: 'AI, Vision & NLP',
        filterFullstack: 'Web, 3D & Mobile',
        filterAlgo: 'Algorithms & Optimization',
        liveDemo: 'Live App',
        openColab: 'Open in Colab',
        sourceCode: 'GitHub',
        caseStudy: 'Case Study →',
        closeModal: 'Close'
      },
      stack: {
        eyebrow: '02 // CAPABILITIES',
        title: 'Technical Stack & Domains',
        subtitle: 'Bridging deep learning, Turkish natural language processing, and numerical optimization with interactive 3D/web and mobile product engineering.',
        col1Title: 'NLP & Transformers',
        col1Desc: 'Turkish morphological/dependency analysis, Transformer fine-tuning, and speech AI.',
        col2Title: 'Computer Vision & 3D',
        col2Desc: 'Real-time object/depth perception, 3D scene modeling, and V1 phosphene encoding.',
        col3Title: 'Algorithms & Numerical',
        col3Desc: 'Large-scale multimodal A* search, ODE solvers, and multi-objective optimization.',
        col4Title: 'Software, Web & Mobile',
        col4Desc: 'Real-time geospatial social platforms and cross-platform mobile apps.'
      },
      about: {
        eyebrow: '03 // PROFILE & PHILOSOPHY',
        title: 'Engineering Approach',
        p1: 'I am a 3rd-year <strong>Computer Engineering student at Istanbul Medeniyet University</strong> (GPA: 3.22 / 4.00). My work focuses on turning deep learning, NLP, and mathematical optimization research into interactive, deployable systems.',
        p2: 'Recently, I designed <strong>NeuroVision</strong> (a dual-channel smart-glasses &amp; 96-electrode V1 cortical phosphene simulator), leakage-free <strong>Turkish Transformer benchmarks (BERTurk, DistilBERTurk, XLM-RoBERTa)</strong>, and an <strong>A* multimodal transit planner across 22,000+ Istanbul stops</strong>.',
        p3: 'Across every repository, I prioritize reproducible experimental pipelines, measurable algorithmic efficiency, and clear interactive interfaces.',
        langTr: 'Turkish',
        langTrLevel: 'NATIVE',
        langEn: 'English',
        langDe: 'German'
      },
      edu: {
        eyebrow: 'EDUCATION & CREDENTIALS',
        title: 'Academic Background',
        item1Period: '2024 — PRESENT • ISTANBUL',
        item1Title: 'B.Sc. in Computer Engineering (3rd Year)',
        item1Detail: 'Coursework focused on Data Structures & Algorithms, Natural Language Processing, Numerical Analysis, Deep Learning, Computer Vision, and Mobile Development.',
        item2Period: 'MAY 2026 • CERTIFICATION',
        item2Title: 'Machine Learning with Python',
        item2Detail: 'Applied training covering data preprocessing, feature engineering, supervised/unsupervised learning models, and validation pipelines.',
        item3Period: '2025 — 2026 • RESEARCH & OPEN SOURCE',
        item3Title: 'Artificial Vision, Turkish NLP & Product Engineering',
        item3Detail: 'Built NeuroVision 3D cortical vision simulator, BERTurk sentiment benchmark & Turkish NLP pipeline, EV battery optimization, and Toplan & Oyna live PWA/Flutter platform.'
      },
      notes: {
        eyebrow: '04 // ENGINEERING NOTES',
        title: 'Technical Notes & Case Insights',
        subtitle: 'Selected write-ups on cortical visual encoding, leakage-free Transformer evaluation, and multimodal A* graph pruning.',
        readArticle: 'Read Note →'
      },
      contact: {
        eyebrow: '05 // CONTACT',
        title: 'Let\'s build something meaningful together.',
        desc: 'Feel free to reach out via email or LinkedIn for AI/software engineering internships, R&D collaborations, or technical discussions.',
        sendEmail: 'Send Email',
        copiedToast: 'Email copied to clipboard: sametoymak123@gmail.com'
      },
      footer: {
        copy: '© 2026 Samet Oymak. Designed and engineered in Istanbul.'
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. ALL 7 ACTIVE GITHUB PROJECTS DATA (100% VERIFIED LIVE LINKS)
     ------------------------------------------------------------------------ */
  const projectsData = [
    {
      id: 'neurovision',
      index: '01 / 2026',
      categories: ['ai', 'fullstack'],
      liveType: 'app',
      liveUrl: 'https://sametoymak99.github.io/NeuroVision/',
      repoUrl: 'https://github.com/Sametoymak99/NeuroVision',
      tags: ['3D Simülasyon', 'PyTorch', 'YOLOv8/11', 'Depth & Optical Flow', '96-Ch V1 Fosfen', 'Web Speech AI'],
      tr: {
        badge: 'CANLI 3B SİMÜLASYON',
        title: 'NeuroVision — Akıllı Gözlük & V1 Yapay Görme Sistemi',
        summary: 'Görme engelli bireyler için ortak 3B sahne modeli üzerinden 96-kanallı görsel korteks (V1) fosfen kodlaması ile proaktif sesli yapay zekâ asistanını birleştiren bütünleşik Ar-Ge platformu.',
        highlight: '360° X-Ray 3B Kafa & V1 Korteks Sahnesi + Gerçek Kamera Fosfen Stüdyosu',
        kicker: '01 // NÖROTEKNOLOJİ, 3B GÖRÜ & YARDIMCI YAPAY ZEKA',
        details: `
          <p><strong>NeuroVision</strong>, akıllı gözlük kamerasından gelen görüntüyü tek bir <strong>Ortak 3B Sahne Modeli</strong> üzerinde işleyerek eşzamanlı iki algı kanalına aktaran özgün bir yapay görme ve yardımcı teknoloji projesidir.</p>
          <h4>Çift Kanallı Mimari &amp; İnteraktif Stüdyo</h4>
          <ul>
            <li><strong>Kanal 1 — Neural Encoder &amp; 96-Kanal V1 Fosfen Simülasyonu:</strong> Nesne sınırları, monoküler/stereo derinlik ve hareket vektörlerini (Optical Flow) önem skoruna göre süzerek görsel korteks elektrot matrisine uygun fosfen örüntülerine dönüştürür.</li>
            <li><strong>Kanal 2 — İşitsel AI Asistanı:</strong> Aynı sahne modelinden çarpışma süresi (<code>TTC</code>) tehlike uyarıları, reçete/belge okuma (OCR) ve Türkçe sesli yönlendirme üretir.</li>
            <li><strong>Canlı Web Simülatörü:</strong> 360° döndürülebilir X-Ray anatomik 3B kafa modeli, sürüklenebilir mutfak/sokak/SLAM senaryoları ve bilgisayar kamerasından gerçek zamanlı fosfen üretimi içerir.</li>
          </ul>
        `
      },
      en: {
        badge: 'LIVE 3D SIMULATION',
        title: 'NeuroVision — Smart Glasses & Cortical Vision Simulator',
        summary: 'Assistive neurotechnology R&D platform unifying a shared 3D scene model, 96-channel V1 visual cortex phosphene encoding, and a proactive voice AI assistant.',
        highlight: '360° X-Ray 3D Cortex Rig + Live Webcam Phosphene & SLAM Simulation Studio',
        kicker: '01 // NEUROTECHNOLOGY, 3D VISION & ASSISTIVE AI',
        details: `
          <p><strong>NeuroVision</strong> bridges smart-glasses computer vision with cortical visual prosthesis research by feeding a single <strong>Shared 3D Scene Model</strong> into two synchronized perceptual channels.</p>
          <h4>Dual-Channel Architecture &amp; Live Web Studio</h4>
          <ul>
            <li><strong>Channel 1 — Neural Encoder &amp; 96-Electrode V1 Phosphene Simulation:</strong> Extracts semantic salience, depth, and optical flow vectors to synthesize biologically grounded cortical stimulation patterns.</li>
            <li><strong>Channel 2 — Proactive Auditory AI Assistant:</strong> Delivers time-to-collision (<code>TTC</code>) street hazard alerts, prescription OCR reading, and natural Turkish voice guidance.</li>
            <li><strong>Interactive Browser Simulator:</strong> Includes a 360° X-Ray anatomical 3D head/glasses rig, interactive object-finding &amp; 3D SLAM scenarios, and live webcam phosphene rendering.</li>
          </ul>
        `
      }
    },
    {
      id: 'turkish-sentiment',
      index: '02 / 2026',
      categories: ['ai'],
      liveType: 'colab',
      liveUrl: 'https://colab.research.google.com/github/Sametoymak99/turkish-sentiment-benchmark/blob/main/notebooks/duygu_analizi_model_karsilastirma.ipynb',
      repoUrl: 'https://github.com/Sametoymak99/turkish-sentiment-benchmark',
      tags: ['PyTorch', 'BERTurk', 'DistilBERTurk', 'XLM-RoBERTa', 'Hugging Face', 'Turkish NLP'],
      tr: {
        badge: 'COLAB DENEY DÜZENEĞİ',
        title: 'Turkish Sentiment Transformer Benchmark',
        summary: 'Türkçe e-ticaret ürün yorumlarında BERTurk, DistilBERTurk ve XLM-RoBERTa modellerini veri sızıntısından (data leakage) arındırılmış ortak deney düzeneğinde karşılaştıran çalışma.',
        highlight: 'BOUN TabiLab Veri Seti • BERTurk %85.25 Macro-F1 vs DistilBERTurk 2x Hız',
        kicker: '02 // TRANSFORMER KIYASLAMASI & TÜRKÇE DUYGU ANALİZİ',
        details: `
          <p>BOUN TabiLab <em>Turkish Product Reviews</em> veri seti üzerinde Türkçe odaklı, damıtılmış (distilled) ve çok dilli önceden eğitilmiş Transformer encoder mimarilerini adil ve tekrarlanabilir koşullarda kıyaslar.</p>
          <h4>Deney Tasarımı &amp; Bulgular</h4>
          <ul>
            <li><strong>Veri Sızıntısı Kontrolü:</strong> <code>train</code>, <code>validation</code> ve <code>test</code> ayrımları korunarak bölümler arası birebir metin tekrarları temizlenmiş, sabit tohum (<code>seed=42</code>) ve dengeli örnekleme uygulanmıştır.</li>
            <li><strong>Ölçülen Performans:</strong> <strong>BERTurk</strong> (<code>110.6M</code>) <strong>0.8525 Macro-F1</strong> ile en yüksek doğruluğa ulaşırken, <strong>XLM-RoBERTa</strong> (<code>278M</code>) <strong>0.8324 Macro-F1</strong> elde etmiş; <strong>DistilBERTurk</strong> (<code>68.1M</code>) ise eğitim süresini yarıya indirmiştir (5.5 dk).</li>
          </ul>
        `
      },
      en: {
        badge: 'REPRODUCIBLE COLAB',
        title: 'Turkish Sentiment Transformer Benchmark',
        summary: 'Leakage-free benchmark comparing monolingual, distilled, and multilingual Transformer encoders (BERTurk, DistilBERTurk, XLM-RoBERTa) on Turkish product review sentiment.',
        highlight: 'BOUN TabiLab Dataset • BERTurk 85.25% Macro-F1 • 2x Faster DistilBERTurk',
        kicker: '02 // TRANSFORMER BENCHMARKING & TURKISH NLP',
        details: `
          <p>Evaluates monolingual Turkish, knowledge-distilled, and multilingual Transformer encoders under identical hyperparameters (<code>seed=42</code>) on deduplicated splits of the BOUN TabiLab Turkish Product Reviews corpus.</p>
          <h4>Experimental Rigor &amp; Results</h4>
          <ul>
            <li><strong>Zero Data Leakage:</strong> Strict intra-split and cross-split exact-match deduplication across train, validation, and test partitions.</li>
            <li><strong>Accuracy vs. Latency Trade-Off:</strong> <strong>BERTurk</strong> (<code>110.6M</code>) leads at <strong>0.8525 Macro-F1</strong>, outperforming 2.5x larger <strong>XLM-RoBERTa</strong> (<code>0.8324</code>), while <strong>DistilBERTurk</strong> cuts fine-tuning time in half.</li>
          </ul>
        `
      }
    },
    {
      id: 'smart-city-route',
      index: '03 / 2026',
      categories: ['algo', 'fullstack'],
      liveType: 'app',
      liveUrl: 'https://akilli-eh-r-rota-planlayici-vweyvngll2u9pcrtthfxet.streamlit.app/',
      repoUrl: 'https://github.com/Sametoymak99/AKILLI-EH-R-ROTA-PLANLAYICI',
      tags: ['Python', 'A* & Pruning', 'Streamlit', 'Folium', 'GeoJSON', 'İstanbulkart Motoru'],
      tr: {
        badge: 'CANLI STREAMLIT APP',
        title: 'İstanbul Çok Modlu Akıllı Rota Planlayıcı',
        summary: 'Metro, Marmaray, Metrobüs, İETT ve Vapur hatlarını kapsayan 22.000+ durak ve 250.000+ kenarlı çizgede A* tabanlı 3\'lü rota, İstanbulkart ücret ve CO₂ tasarruf planlayıcısı.',
        highlight: '22.000+ Durak & 250K+ Kenar • Haversine A* + Canlı Trafik & Yol Kapatma',
        kicker: '03 // ÇOK MODLU A* ÇİZGE MOTORU & AKILLI ŞEHİR',
        details: `
          <p>İstanbul toplu ulaşım ağını <strong>~22.000+ durak düğümü</strong> ve <strong>250.000+ yönlü kenar</strong> ile modelleyerek tek sorguda <em>En Hızlı</em>, <em>En Az Aktarma</em> ve <em>Dengeli</em> 3 alternatif güzergâhı eşzamanlı hesaplar.</p>
          <h4>Algoritma &amp; Sistem Mimarisi</h4>
          <ul>
            <li><strong>Çok Kaynaklı A* ve Baskınlık Budaması:</strong> Haversine alt sınır sezgiseli (heuristic) ve dominance pruning ile büyük ölçekli grafikte milisaniyeler içinde arama yapar.</li>
            <li><strong>Gerçek Hat Kesişimi (<code>frozenset</code>):</strong> Ortak koridorlarda sahte aktarma ve mükerrer ücretlendirmeyi önler; Tam, Öğrenci ve Öğretmen profillerine göre gerçekçi İstanbulkart tarifesi hesaplar.</li>
            <li><strong>Etkileşimli Folium Harita &amp; Simülasyon:</strong> Tıkla-seç durak atama, ara durak ekleme, dinamik yol kapatma / bölgesel trafik çarpanı (1x–5x) ve CO₂ kazanım analizi sunar.</li>
          </ul>
        `
      },
      en: {
        badge: 'LIVE STREAMLIT APP',
        title: 'Istanbul Multimodal A* Smart Route Planner',
        summary: 'A*-powered transit planner across 22,000+ stops and 250,000+ directed edges (Metro, Marmaray, Metrobus, IETT, Ferry) featuring Istanbulkart fare calculation and CO₂ analytics.',
        highlight: '22,000+ Stops & 250K+ Edges • Haversine A* + Dominance Pruning + Folium',
        kicker: '03 // MULTIMODAL A* GRAPH ENGINE & SMART MOBILITY',
        details: `
          <p>Models Istanbul's multimodal public transit network (~<strong>22,000+ stop nodes</strong> and <strong>250,000+ directed edges</strong> including 350m pedestrian transfers) to simultaneously compute <em>Fastest</em>, <em>Fewest-Transfer</em>, and <em>Balanced</em> routes.</p>
          <h4>Algorithmic &amp; Product Features</h4>
          <ul>
            <li><strong>Multi-Source A* with Dominance Pruning:</strong> Combines admissible Haversine lower-bound heuristics with state dominance pruning and <code>frozenset</code> corridor tracking to prevent false transfers.</li>
            <li><strong>Istanbulkart Fare &amp; Traffic Simulation:</strong> Computes tiered transfer fares (Full, Student, Teacher/60+), supports dynamic edge closures &amp; regional congestion multipliers (1x–5x), and estimates CO₂ savings.</li>
          </ul>
        `
      }
    },
    {
      id: 'topla',
      index: '04 / 2026',
      categories: ['fullstack'],
      liveType: 'app',
      liveUrl: 'https://sametoymak99.github.io/TOPLAN-OYNA/',
      repoUrl: 'https://github.com/Sametoymak99/TOPLAN-OYNA',
      tags: ['Flutter', 'PWA', 'Supabase', 'PostGIS', 'OpenStreetMap', 'GitHub Actions'],
      tr: {
        badge: 'CANLI PWA & FLUTTER',
        title: 'Toplan & Oyna (TOPLAN-OYNA)',
        summary: 'Halı saha, basketbol, tenis, kutu oyunu ve e-spor etkinliklerini gerçek sokak haritası, 2D saha dizilişi, Elo ligi ve KVKK uyumlu ödeme/yoklama takibiyle yöneten sosyal platform.',
        highlight: 'Gerçek zamanlı Supabase + GPS mesafe sıralamalı OpenStreetMap + 2D saha dizilişi',
        kicker: '04 // FULL-STACK SOSYAL & KONUM TABANLI PLATFORM',
        details: `
          <p><strong>Toplan &amp; Oyna</strong>, spor müsabakaları ve sosyal etkinliklerde eksik oyuncu bulma, kadro dengeleme, masraf bölüşümü ve yoklama süreçlerini tek merkezden yöneten canlı <strong>Web PWA</strong> ve <strong>Flutter</strong> uygulamasıdır.</p>
          <h4>Öne Çıkan Mühendislik Özellikleri</h4>
          <ul>
            <li><strong>Gerçek Sokak Haritası (OpenStreetMap + GPS):</strong> Boş kontenjan pinleri, SOS acil oyuncu çağrısı ve anlık GPS mesafe sıralaması.</li>
            <li><strong>Görsel 2D Saha Dizilişi &amp; Otomatik Dengeleme:</strong> Güven puanına göre tek tıkla dengeli A/B takımı kurma, QR check-in yoklama ve MVP oylaması.</li>
            <li><strong>KVKK Uyumlu Ödeme &amp; Realtime Sohbet:</strong> Kadro dışına maskelenmiş IBAN, dekont onayı, 1080×1920 Story kartı üretimi ve Supabase Realtime grup sohbeti.</li>
          </ul>
        `
      },
      en: {
        badge: 'LIVE PWA & FLUTTER',
        title: 'Toplan & Oyna (TOPLAN-OYNA)',
        summary: 'Social & competitive event platform for football, basketball, tennis, board games, and esports with OpenStreetMap discovery, 2D pitch balancing, Elo leagues, and QR check-in.',
        highlight: 'Supabase Realtime + PostGIS / GPS OpenStreetMap + 2D Squad Balancing',
        kicker: '04 // FULL-STACK GEOSPATIAL & SOCIAL PLATFORM',
        details: `
          <p><strong>Toplan &amp; Oyna</strong> is a live <strong>Progressive Web App (PWA)</strong> and <strong>Flutter</strong> application built to organize local matches, fill missing player slots, and manage split payments and attendance.</p>
          <h4>Key Architectural Highlights</h4>
          <ul>
            <li><strong>Geospatial Map Discovery:</strong> Live OpenStreetMap pins with GPS distance sorting and urgent SOS player alerts.</li>
            <li><strong>2D Pitch Lineup &amp; Elo Rating:</strong> Interactive A/B squad formation with 1-click team balancing, QR attendance tracking, and MVP voting.</li>
            <li><strong>Privacy-First Payments &amp; Realtime Chat:</strong> Masked IBAN sharing, receipt approval, auto-generated 1080×1920 Story share cards, and RLS-protected Supabase Realtime chat.</li>
          </ul>
        `
      }
    },
    {
      id: 'turkish-nlp-pipeline',
      index: '05 / 2026',
      categories: ['ai'],
      liveType: 'colab',
      liveUrl: 'https://colab.research.google.com/github/Sametoymak99/turkish-nlp-pipeline/blob/main/turkish_nlp_pipeline.ipynb',
      repoUrl: 'https://github.com/Sametoymak99/turkish-nlp-pipeline',
      tags: ['BERTurk', 'Stanza (UPOS/NER)', 'Word2Vec', 'TF-IDF & LinearSVC', 'Multi-Head Attention'],
      tr: {
        badge: 'UÇTAN UCA TÜRKÇE NLP',
        title: 'End-to-End Turkish NLP Pipeline',
        summary: 'TTC-4900 Türkçe haber korpusu üzerinde morfolojik/dilbilimsel çözümlemeden (Stanza), klasik vektör temsillerine (TF-IDF, Word2Vec) ve BERTurk dikkat görselleştirmesine uzanan kapsamlı hat.',
        highlight: 'Türkçeye Özgü Ön İşleme + Stanza Dependency/NER + 768d BERTurk Gömmeleri',
        kicker: '05 // DOĞAL DİL İŞLEME & DİLBİLİMSEL ÇÖZÜMLEME',
        details: `
          <p>7 kategorili <code>savasy/ttc4900</code> Türkçe haber veri seti üzerinde geleneksel istatistiksel NLP yöntemleriyle modern Transformer mimarilerini uçtan uca karşılaştıran kapsamlı araştırma hattıdır.</p>
          <h4>7 Aşamalı İşlem Hattı</h4>
          <ul>
            <li><strong>Türkçe Morfoloji &amp; Stanza Analizi:</strong> <code>I→ı / İ→i</code> duyarlı normalizasyon, Stemming vs Stanza Lemmatization, UPOS etiketleme, Dependency Parsing ve eklemeli yapı kaynaklı NER hata analizi.</li>
            <li><strong>Klasik Temsiller &amp; Sınıflandırma:</strong> BoW, TF-IDF (teorik IDF doğrulamalı) ve Gensim Skip-gram Word2Vec uzayları ile Naive Bayes, Logistic Regression ve LinearSVC kıyaslaması.</li>
            <li><strong>BERTurk Derin İnceleme:</strong> WordPiece alt-kelime ek analizi, eş sesli kelimelerde bağlamsal gömme (contextual embedding) ayrımı ve Multi-Head Attention ağırlık haritaları.</li>
          </ul>
        `
      },
      en: {
        badge: 'END-TO-END TURKISH NLP',
        title: 'End-to-End Turkish NLP Pipeline',
        summary: 'Comprehensive 7-stage Turkish NLP study on TTC-4900 spanning Stanza dependency/NER linguistics, BoW/TF-IDF/Word2Vec representations, LinearSVC, and BERTurk attention analysis.',
        highlight: 'Agglutinative Turkish Preprocessing + Stanza Parsing + 768d BERTurk Embeddings',
        kicker: '05 // NATURAL LANGUAGE PROCESSING & COMPUTATIONAL LINGUISTICS',
        details: `
          <p>Contrasts classical statistical/distributional NLP pipelines against contextual Transformer representations across the 7-class <code>savasy/ttc4900</code> Turkish news dataset.</p>
          <h4>Pipeline Architecture</h4>
          <ul>
            <li><strong>Linguistic &amp; Morphological Analysis:</strong> Turkish-aware case folding (<code>I→ı, İ→i</code>), Snowball stemming vs. Stanza lemmatization, UPOS tagging, dependency parsing, and agglutinative NER error analysis.</li>
            <li><strong>Classical Vector Spaces:</strong> Leakage-free BoW, TF-IDF, and Skip-gram Word2Vec pipelines benchmarked across MultinomialNB, Logistic Regression, and LinearSVC.</li>
            <li><strong>BERTurk Interpretability:</strong> Subword suffix tokenization, polysemy contextual similarity experiments, and Multi-Head Attention heatmaps.</li>
          </ul>
        `
      }
    },
    {
      id: 'ev-battery',
      index: '06 / 2026',
      categories: ['ai', 'algo'],
      liveType: 'colab',
      liveUrl: 'https://colab.research.google.com/github/Sametoymak99/EV-Battery-Optimization/blob/main/notebooks/EV_Battery_Optimization_Full_Colab.ipynb',
      repoUrl: 'https://github.com/Sametoymak99/EV-Battery-Optimization',
      tags: ['Python', 'SciPy SLSQP', 'Adam', 'RK4 ODE', 'NumPy', 'Pareto & Monte Carlo'],
      tr: {
        badge: 'BİLİMSEL OPTİMİZASYON',
        title: 'EV Batarya Çok Amaçlı Şarj Optimizasyonu',
        summary: 'Lityum-iyon bataryaların (INR21700-M50T) şarj sürecini Thevenin eşdeğer devresi ve termal ODE sistemiyle modelleyip süre, ısı kaybı ve yaşlanmayı minimize eden nümerik motor.',
        highlight: 'Stanford & NASA Veri Setleri • RK4 Çözücü • SLSQP / Adam Pareto Analizi',
        kicker: '06 // NÜMERİK ANALİZ & ENERJİ OPTİMİZASYONU',
        details: `
          <p>Elektrikli araçlarda kullanılan <strong>LG Chem INR21700-M50T</strong> hücrelerinin şarj dinamiklerini birinci dereceden Thevenin eşdeğer devresi, birleştirilmiş (lumped) termal model ve ampirik yaşlanma denklemleriyle çözen kapsamlı nümerik optimizasyon çalışmasıdır.</p>
          <h4>Matematiksel Modelleme &amp; Yöntem</h4>
          <ul>
            <li><strong>Çok Amaçlı Maliyet Fonksiyonu:</strong> Şarj süresi (<code>J1</code>), iç direnç kaynaklı Joule enerji kaybı (<code>J2</code>) ve batarya kapasite yaşlanmasını (<code>J3</code>) gerilim/sıcaklık güvenlik kısıtları altında birlikte minimize eder.</li>
            <li><strong>Sayısal Çözücüler:</strong> Euler, 4. dereceden Runge-Kutta (RK4) ve <code>solve_ivp</code> ODE çözücüleri ile Gradient Descent, Adam ve SciPy SLSQP algoritmalarını karşılaştırır.</li>
            <li><strong>Doğrulama:</strong> Geleneksel CC-CV şarj protokolüne karşı Pareto cephesi ve Monte Carlo belirsizlik analizi üretir.</li>
          </ul>
        `
      },
      en: {
        badge: 'NUMERICAL OPTIMIZATION',
        title: 'Multi-Objective EV Battery Charging Optimization',
        summary: 'Mathematical modeling and numerical optimization of lithium-ion (INR21700-M50T) charging profiles minimizing charge time, Joule heat loss, and degradation.',
        highlight: 'Stanford & NASA Datasets • Thevenin + Thermal ODEs • SLSQP & Pareto Front',
        kicker: '06 // SCIENTIFIC COMPUTING & NUMERICAL OPTIMIZATION',
        details: `
          <p>Models the electro-thermal and aging dynamics of <strong>LG Chem INR21700-M50T</strong> lithium-ion cells using a 1st-order Thevenin equivalent circuit coupled with lumped thermal ODEs on real Stanford and NASA battery datasets.</p>
          <h4>Mathematical Pipeline &amp; Solvers</h4>
          <ul>
            <li><strong>Constrained Multi-Objective Formulation:</strong> Simultaneously minimizes normalized charging duration (<code>J1</code>), resistive energy loss (<code>J2</code>), and cyclic aging (<code>J3</code>) subject to strict voltage, SOC, and temperature bounds.</li>
            <li><strong>Numerical Integration &amp; Optimizers:</strong> Implements RK4 ODE solvers alongside Gradient Descent, Adam, and SciPy SLSQP constrained optimization.</li>
            <li><strong>Benchmarking:</strong> Evaluates Pareto trade-off fronts and Monte Carlo robustness against industry-standard CC-CV charging baselines.</li>
          </ul>
        `
      }
    },
    {
      id: 'deep-learning-vision',
      index: '07 / 2026',
      categories: ['ai'],
      liveType: null,
      liveUrl: null,
      repoUrl: 'https://github.com/Sametoymak99/DEEP_LEARNING',
      tags: ['PyTorch', 'OpenCV', 'ANN & CNN', 'Torchvision', 'NumPy', 'Matplotlib'],
      tr: {
        badge: 'DERİN ÖĞRENME & GÖRÜ',
        title: 'PyTorch & OpenCV Görüntü Tanıma Hattı',
        summary: 'PyTorch ile eğitilen yapay sinir ağı modelleri ve OpenCV görüntü ön işleme adımlarıyla gerçek dünya el yazısı rakamların tespiti, kesitlenmesi ve sınıflandırılması.',
        highlight: 'PyTorch Model Eğitimi + OpenCV Kontur/Eşikleme + Gerçek Görsel Çıkarımı',
        kicker: '07 // DERİN ÖĞRENME & BİLGİSAYARLI GÖRÜ',
        details: `
          <p>Sentetik veri seti doğruluğunun ötesine geçerek kamera veya el çizimiyle üretilmiş gerçek dünya görsellerindeki karakterleri tespit edip sınıflandıran uçtan uca bir <strong>PyTorch + OpenCV</strong> hattıdır.</p>
          <h4>Teknik Akış</h4>
          <ul>
            <li><strong>Görüntü Ön İşleme:</strong> Gri tonlama, Gauss bulanıklaştırma, adaptif eşikleme ve kontur kutulama (bounding-box) ile çoklu rakamların tekil tensörlere ayrıştırılması.</li>
            <li><strong>Sinir Ağı Mimarisi:</strong> PyTorch üzerinde eğitilen çok katmanlı sinir ağı ağırlıkları (<code>ann_model.pth</code>) ile hızlı çıkarım ve olasılık görselleştirmesi.</li>
          </ul>
        `
      },
      en: {
        badge: 'DEEP LEARNING & VISION',
        title: 'PyTorch & OpenCV Visual Recognition Pipeline',
        summary: 'End-to-end neural network training in PyTorch paired with OpenCV contour segmentation and preprocessing for real-world handwritten digit detection and inference.',
        highlight: 'PyTorch Neural Architecture + OpenCV Adaptive Segmentation + Live Inference',
        kicker: '07 // DEEP LEARNING & COMPUTER VISION',
        details: `
          <p>Bridges dataset training with real-world image capture by combining <strong>PyTorch</strong> neural network models with an <strong>OpenCV</strong> localization and normalization pipeline.</p>
          <h4>Technical Pipeline</h4>
          <ul>
            <li><strong>OpenCV Preprocessing:</strong> Grayscale conversion, Gaussian denoising, adaptive thresholding, and bounding-box contour extraction to isolate individual handwritten symbols.</li>
            <li><strong>Model Inference:</strong> Serialized PyTorch weights (<code>ann_model.pth</code>) delivering fast classification predictions with visual confidence overlays.</li>
          </ul>
        `
      }
    }
  ];

  /* ------------------------------------------------------------------------
     3. TECHNICAL NOTES / ARTICLES DATA (ALIGNED WITH NEW R&D REPOS)
     ------------------------------------------------------------------------ */
  const notesData = [
    {
      id: 'note-neurovision',
      tr: {
        topic: 'NÖROTEKNOLOJİ & 3B GÖRÜ',
        date: 'Kasım 2026 • 5 dk',
        title: 'Ortak 3B Sahne Modelinden 96-Kanallı V1 Görsel Korteks Fosfen Kodlamasına',
        excerpt: 'NeuroVision mimarisinde yüksek çözünürlüklü kamera akışını sınırlı elektrot kapasitesine indirgerken anlamsal önem ve derinlik bilgisini korumak.',
        kicker: 'ARAŞTIRMA NOTU // NEUROVISION',
        body: `
          <p>Kortikal görsel protez araştırmalarındaki temel darboğaz, milyonlarca piksellik doğal görüntüyü yalnızca onlarca/yüzlerce elektrottan oluşan <strong>V1 görsel korteks matrisine</strong> anlamlı biçimde kodlamaktır. Doğrudan parlaklık eşiklemesi uygulandığında arka plan gürültüsü kritik engelleri bastırır.</p>
          <h4>1. Anlamsal Önem ve 3B Derinlik Füzyonu</h4>
          <p><strong>NeuroVision</strong> içinde nesne bölütleme (YOLO/Seg), monoküler derinlik ve optik akış vektörleri tek bir <em>Ortak 3B Sahne Modelinde</em> birleştirilir. Yalnızca kullanıcıya yakın, hareketli veya görevle ilişkili nesneler 96-kanallı fosfen kodlayıcıya aktarılır.</p>
          <h4>2. Eşzamanlı Görsel + İşitsel Kanal</h4>
          <p>Düşük çözünürlüklü uzamsal farkındalık fosfen örüntüsüyle sağlanırken, yüksek yoğunluklu metin/reçete bilgisi (OCR) ve çarpışma süresi (<code>TTC</code>) uyarıları sesli AI asistanı üzerinden tamamlayıcı kanal olarak iletilir.</p>
        `
      },
      en: {
        topic: 'NEUROTECH & 3D VISION',
        date: 'November 2026 • 5 min read',
        title: 'From Shared 3D Scene Models to 96-Channel V1 Cortical Phosphene Encoding',
        excerpt: 'How NeuroVision compresses megapixel RGB-D streams into salient, low-bandwidth cortical electrode patterns alongside proactive voice AI.',
        kicker: 'RESEARCH NOTE // NEUROVISION',
        body: `
          <p>A core bottleneck in cortical visual prostheses is compressing high-dimensional camera imagery onto a sparse <strong>96-electrode V1 array</strong>. Naive edge or intensity downsampling floods the user's percept with background clutter.</p>
          <h4>1. Salience-Weighted 3D Encoding</h4>
          <p>In <strong>NeuroVision</strong>, segmentation masks, depth maps, and optical flow vectors populate a unified <em>Shared 3D Scene Model</em> so only task-relevant objects and approaching hazards trigger phosphene stimulation.</p>
          <h4>2. Complementary Multimodal Feedback</h4>
          <p>While cortical phosphenes convey fast spatial layout and motion cues, dense semantic tasks such as prescription OCR and time-to-collision (<code>TTC</code>) warnings are routed to the open-ear voice assistant.</p>
        `
      }
    },
    {
      id: 'note-turkish-transformers',
      tr: {
        topic: 'TÜRKÇE NLP & TRANSFORMERS',
        date: 'Kasım 2026 • 4 dk',
        title: 'Türkçe Metin Sınıflandırmada BERTurk, DistilBERTurk ve XLM-RoBERTa Ödünleşimi',
        excerpt: 'Eklemeli Türkçe morfolojisinde tek dilli WordPiece dağarcığının çok dilli modellere üstünlüğü ve veri sızıntısı (leakage) temizliğinin önemi.',
        kicker: 'DENEY NOTU // TURKISH NLP',
        body: `
          <p>Büyük ölçekli kullanıcı yorumu veri setlerinde bölümler arası (<code>train/test</code>) yinelenen metinler temizlenmediğinde model başarımı yapay olarak şişer. Duygu analizi kıyaslamamızda önce tüm bölümler arası birebir tekrarları arındırdık.</p>
          <h4>1. Neden 110M Parametreli BERTurk, 278M XLM-RoBERTa'yı Geçti?</h4>
          <p>Türkçenin zengin yapım/çekim ekleri çok dilli alt-kelime (subword) dağarcığında aşırı parçalanmaya uğrarken, doğrudan Türkçe korpus üzerinde eğitilmiş <strong>BERTurk</strong> kök ve ek sınırlarını çok daha isabetli temsil ederek <strong>0.8525 Macro-F1</strong> skoruna ulaştı.</p>
          <h4>2. Üretim Ortamı İçin DistilBERTurk</h4>
          <p>Bilgi damıtma (knowledge distillation) ile 68.1M parametreye indirgenen <strong>DistilBERTurk</strong>, eğitim ve çıkarım süresini yaklaşık %50 kısaltarak düşük gecikmeli senaryolar için güçlü bir alternatif sunar.</p>
        `
      },
      en: {
        topic: 'TURKISH NLP & TRANSFORMERS',
        date: 'November 2026 • 4 min read',
        title: 'Benchmarking BERTurk, DistilBERTurk, and XLM-RoBERTa Without Data Leakage',
        excerpt: 'Why a 110M-parameter monolingual Turkish tokenizer outperforms a 278M multilingual encoder on agglutinative sentiment analysis.',
        kicker: 'BENCHMARK NOTE // TURKISH NLP',
        body: `
          <p>Public review corpora frequently contain near-identical or repeated entries across splits. Enforcing strict cross-split deduplication before fine-tuning ensures our evaluation reflects true generalization.</p>
          <h4>1. Monolingual Subword Advantage in Agglutinative Morphology</h4>
          <p>Despite having less than half the parameter count, <strong>BERTurk</strong> (<code>110.6M</code>, <strong>0.8525 Macro-F1</strong>) outperformed <strong>XLM-RoBERTa</strong> (<code>278M</code>, <code>0.8324</code>) thanks to a dedicated Turkish WordPiece vocabulary that preserves stem-suffix boundaries.</p>
          <h4>2. Latency vs. Accuracy with DistilBERTurk</h4>
          <p>At <code>68.1M</code> parameters, <strong>DistilBERTurk</strong> halves training duration, offering a practical operating point for CPU or edge deployments.</p>
        `
      }
    },
    {
      id: 'note-istanbul-astar',
      tr: {
        topic: 'ÇİZGE ALGORİTMALARI',
        date: 'Kasım 2026 • 5 dk',
        title: '22.000+ Duraklı İstanbul Ulaşım Çizgesinde A* ve Baskınlık Budaması',
        excerpt: 'Çok modlu toplu taşıma ağında frozenset hat kesişimi ve Haversine alt sınır sezgiseliyle hem sahte aktarmaları önlemek hem de aramayı hızlandırmak.',
        kicker: 'MÜHENDİSLİK NOTU // AKILLI ROTA & EV PARETO',
        body: `
          <p>22.000'den fazla durak ve 250.000+ yönlü kenardan oluşan İstanbul ulaşım ağında aynı koridoru paylaşan birden fazla İETT veya metro hattı bulunur. Her kenara tek bir hat kimliği atamak, yolcu araçtan inmediği halde sahte aktarma ve hatalı <strong>İstanbulkart</strong> ücreti üretir.</p>
          <h4>1. <code>frozenset</code> Hat Kesişimi ve Çok Kaynaklı A*</h4>
          <p>Ardışık duraklar arasındaki ortak hat kümesini <code>frozenset</code> kesişimiyle takip ettiğimizde, kesişim boşalmadığı sürece yolcunun aynı araçta kaldığı matematiksel olarak garanti edilir.</p>
          <h4>2. Baskınlık (Dominance) Budaması</h4>
          <p>Aynı durağa hem daha geç varan hem de daha fazla aktarma yapmış olan alt durumlar öncelik kuyruğundan erken budanarak 3 farklı kriterdeki (<em>En Hızlı, En Az Aktarma, Dengeli</em>) rotalar anlık olarak hesaplanır.</p>
        `
      },
      en: {
        topic: 'GRAPH ALGORITHMS',
        date: 'November 2026 • 5 min read',
        title: 'Scaling Multimodal A* with Dominance Pruning Across 22,000+ Istanbul Stops',
        excerpt: 'Eliminating phantom transfers and duplicate Istanbulkart fares via frozenset corridor intersection and admissible Haversine heuristics.',
        kicker: 'ENGINEERING NOTE // MULTIMODAL ROUTING',
        body: `
          <p>Across 22,000+ transit stops and 250,000+ directed edges in Istanbul, dozens of bus and rail lines share trunk corridors. Modeling edges naively triggers false transfers and overcharges tiered <strong>Istanbulkart</strong> fares.</p>
          <h4>1. Corridor Continuity via <code>frozenset</code> Intersection</h4>
          <p>Maintaining the active candidate line set via <code>frozenset</code> intersections along consecutive stops guarantees zero transfer penalty whenever at least one common route continues.</p>
          <h4>2. State Dominance Pruning</h4>
          <p>Pruning states dominated in both arrival time and transfer count keeps multi-source A* expansion fast enough for interactive live traffic and edge-closure simulations.</p>
        `
      }
    }
  ];

  /* ------------------------------------------------------------------------
     4. STATE & DOM ELEMENTS
     ------------------------------------------------------------------------ */
  let currentLang = localStorage.getItem('samet_portfolio_lang') || 'tr';
  if (currentLang !== 'tr' && currentLang !== 'en') currentLang = 'tr';

  let currentTheme = localStorage.getItem('samet_portfolio_theme') || 'dark';
  if (currentTheme !== 'dark' && currentTheme !== 'light') currentTheme = 'dark';

  let activeFilter = 'all';
  let activeModalItem = null;

  const htmlEl = document.documentElement;
  const langToggleBtn = document.getElementById('lang-toggle');
  const langLabelEl = document.getElementById('lang-label');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeLabelEl = document.getElementById('theme-label');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const projectsGrid = document.getElementById('projects-grid');
  const notesGrid = document.getElementById('notes-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  const modalBackdrop = document.getElementById('detail-modal');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalActions = document.getElementById('modal-actions');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyToast = document.getElementById('copy-toast');

  /* ------------------------------------------------------------------------
     5. RENDERING & LOCALIZATION
     ------------------------------------------------------------------------ */
  function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function applyTheme(theme) {
    currentTheme = theme;
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('samet_portfolio_theme', theme);
    if (themeLabelEl) {
      themeLabelEl.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
    }
  }

  function renderProjects() {
    if (!projectsGrid) return;
    const dict = i18n[currentLang].projects;

    projectsGrid.innerHTML = projectsData
      .map((project) => {
        const copy = project[currentLang];
        const isHidden = activeFilter !== 'all' && !project.categories.includes(activeFilter);
        const liveBadgeClass = project.liveType ? 'project-badge live' : 'project-badge';

        let primaryExternalLink = '';
        if (project.liveType === 'app' && project.liveUrl) {
          primaryExternalLink = `
            <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="link-inline accent" id="proj-live-${project.id}">
              <span>${dict.liveDemo}</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
          `;
        } else if (project.liveType === 'colab' && project.liveUrl) {
          primaryExternalLink = `
            <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="link-inline accent" id="proj-colab-${project.id}">
              <span>${dict.openColab}</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
          `;
        }

        const tagsHtml = project.tags.map((t) => `<span class="tech-tag">${t}</span>`).join('');

        return `
          <article class="project-card${isHidden ? ' hidden' : ''}" data-project-id="${project.id}">
            <div>
              <div class="project-meta-top">
                <span class="project-index">${project.index}</span>
                <span class="${liveBadgeClass}">${copy.badge}</span>
              </div>
              <h3 class="project-title">${copy.title}</h3>
              <p class="project-summary">${copy.summary}</p>
              <div class="project-highlight">${copy.highlight}</div>
              <div class="tag-list">${tagsHtml}</div>
            </div>

            <div class="project-links">
              <div class="project-external-group">
                ${primaryExternalLink}
                <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="link-inline" id="proj-repo-${project.id}">
                  <span>${dict.sourceCode}</span>
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
              <button type="button" class="btn-case-study" id="proj-detail-${project.id}" data-open-project="${project.id}">
                ${dict.caseStudy}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    projectsGrid.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal('project', btn.getAttribute('data-open-project'));
      });
    });
  }

  function renderNotes() {
    if (!notesGrid) return;
    const readLabel = i18n[currentLang].notes.readArticle;

    notesGrid.innerHTML = notesData
      .map((note) => {
        const copy = note[currentLang];
        return `
          <article class="note-card" id="card-${note.id}" tabindex="0" role="button" aria-label="${copy.title}" data-open-note="${note.id}">
            <div>
              <div class="note-meta">
                <span class="note-topic">${copy.topic}</span>
                <span>${copy.date}</span>
              </div>
              <h3 class="note-title">${copy.title}</h3>
              <p class="note-excerpt">${copy.excerpt}</p>
            </div>
            <span class="note-read-more">${readLabel}</span>
          </article>
        `;
      })
      .join('');

    notesGrid.querySelectorAll('[data-open-note]').forEach((card) => {
      const trigger = () => openModal('note', card.getAttribute('data-open-note'));
      card.addEventListener('click', trigger);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. ACCESSIBLE MODAL LOGIC
     ------------------------------------------------------------------------ */
  function populateModalContent(type, id) {
    const projDict = i18n[currentLang].projects;

    if (type === 'project') {
      const proj = projectsData.find((p) => p.id === id);
      if (!proj) return;
      const copy = proj[currentLang];
      modalKicker.textContent = copy.kicker;
      modalTitle.textContent = copy.title;
      modalBody.innerHTML = copy.details;

      let actionsHtml = '';
      if (proj.liveType === 'app' && proj.liveUrl) {
        actionsHtml += `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${projDict.liveDemo} &#8599;</a>`;
      } else if (proj.liveType === 'colab' && proj.liveUrl) {
        actionsHtml += `<a href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${projDict.openColab} &#8599;</a>`;
      }
      actionsHtml += `<a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${projDict.sourceCode} &#8599;</a>`;
      modalActions.innerHTML = actionsHtml;
    } else if (type === 'note') {
      const note = notesData.find((n) => n.id === id);
      if (!note) return;
      const copy = note[currentLang];
      modalKicker.textContent = copy.kicker;
      modalTitle.textContent = copy.title;
      modalBody.innerHTML = copy.body;
      modalActions.innerHTML = `<button type="button" class="btn btn-secondary" id="modal-bottom-close">${projDict.closeModal}</button>`;
      const bottomClose = document.getElementById('modal-bottom-close');
      if (bottomClose) bottomClose.addEventListener('click', closeModal);
    }
  }

  function openModal(type, id) {
    activeModalItem = { type, id };
    populateModalContent(type, id);
    modalBackdrop.classList.add('active');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    activeModalItem = null;
    modalBackdrop.classList.remove('active');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     7. HERO SIMULATION METADATA & LANGUAGE APPLICATION
     ------------------------------------------------------------------------ */
  let currentSimMode = 'neuro';
  const simMeta = {
    neuro: {
      projectId: 'neurovision',
      tr: {
        title: 'NeuroVision — 96-Kanal V1 Fosfen & 3B Sahne',
        sub: 'Ortak 3B Sahne Modeli + Neural Encoder + Sesli AI Asistan'
      },
      en: {
        title: 'NeuroVision — 96-Ch V1 Phosphene & 3D Scene',
        sub: 'Shared 3D Scene Model + Neural Encoder + Voice AI'
      }
    },
    pareto: {
      projectId: 'ev-battery',
      tr: {
        title: 'EV Batarya Şarj Optimizasyonu — Pareto Cephesi',
        sub: 'Thevenin ODE + RK4 • SLSQP vs Klasik CC-CV'
      },
      en: {
        title: 'EV Battery Charging — Pareto Trade-Off Frontier',
        sub: 'Thevenin ODE + RK4 • SLSQP vs Standard CC-CV'
      }
    },
    graph: {
      projectId: 'smart-city-route',
      tr: {
        title: 'İstanbul Çok Modlu A* Rota & Ücret Motoru',
        sub: '22.000+ Durak & 250K+ Kenar • Haversine A* & İstanbulkart'
      },
      en: {
        title: 'Istanbul Multimodal A* Transit & Fare Engine',
        sub: '22,000+ Stops & 250K+ Edges • Haversine A* & Pruning'
      }
    }
  };

  function updateSimCaption() {
    const titleEl = document.getElementById('lab-caption-title');
    const subEl = document.getElementById('lab-caption-sub');
    const meta = simMeta[currentSimMode] && simMeta[currentSimMode][currentLang];
    if (meta && titleEl && subEl) {
      titleEl.textContent = meta.title;
      subEl.textContent = meta.sub;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    htmlEl.setAttribute('lang', lang);
    localStorage.setItem('samet_portfolio_lang', lang);

    const dict = i18n[lang];
    document.title = dict.pageTitle;

    if (langLabelEl) {
      langLabelEl.textContent = lang === 'tr' ? 'EN' : 'TR';
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = getNestedValue(dict, key);
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const val = getNestedValue(dict, key);
      if (val !== null) el.innerHTML = val;
    });

    renderProjects();
    renderNotes();
    updateSimCaption();

    if (activeModalItem) {
      populateModalContent(activeModalItem.type, activeModalItem.id);
    }
  }

  /* ------------------------------------------------------------------------
     8. EVENT LISTENERS & UI INTERACTIONS
     ------------------------------------------------------------------------ */
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'tr' ? 'en' : 'tr');
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderProjects();
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModalItem) {
      closeModal();
    }
  });

  if (copyEmailBtn && copyToast) {
    let toastTimer = null;
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'sametoymak123@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const temp = document.createElement('textarea');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      copyToast.textContent = i18n[currentLang].contact.copiedToast;
      copyToast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => copyToast.classList.remove('show'), 2800);
    });
  }

  /* Scroll Reveal & Active Nav Highlighting */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal-up').forEach((el) => revealObserver.observe(el));

  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  /* ------------------------------------------------------------------------
     9. BESPOKE TOPOGRAPHIC SILK FLOW CANVAS BACKGROUND
     ------------------------------------------------------------------------ */
  function initAmbientCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let time = 0;
    let rafId = null;

    const pointer = { x: 0.65, y: 0.32, targetX: 0.65, targetY: 0.32 };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener(
      'pointermove',
      (e) => {
        pointer.targetX = e.clientX / Math.max(width, 1);
        pointer.targetY = e.clientY / Math.max(height, 1);
      },
      { passive: true }
    );

    resize();

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;

      const isLight = currentTheme === 'light';
      const copperAlpha = isLight ? 0.075 : 0.068;
      const sageAlpha = isLight ? 0.055 : 0.048;

      const glowX = pointer.x * width;
      const glowY = pointer.y * height;
      const radial = ctx.createRadialGradient(glowX, glowY, 10, glowX, glowY, Math.max(width, height) * 0.48);
      if (isLight) {
        radial.addColorStop(0, 'hsla(28, 82%, 48%, 0.075)');
        radial.addColorStop(0.55, 'hsla(168, 48%, 38%, 0.03)');
        radial.addColorStop(1, 'hsla(38, 30%, 95%, 0)');
      } else {
        radial.addColorStop(0, 'hsla(31, 80%, 55%, 0.075)');
        radial.addColorStop(0.55, 'hsla(166, 45%, 45%, 0.028)');
        radial.addColorStop(1, 'hsla(216, 18%, 6%, 0)');
      }
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      const ribbonCount = 7;
      ctx.lineWidth = 1.15;

      for (let i = 0; i < ribbonCount; i++) {
        const ratio = i / (ribbonCount - 1);
        const baseY = height * (0.18 + ratio * 0.68);
        const isWarm = i % 2 === 0;

        const strokeHue = isWarm ? (isLight ? '26, 78%, 40%' : '31, 78%, 58%') : (isLight ? '168, 52%, 32%' : '166, 44%, 50%');
        const alpha = (isWarm ? copperAlpha : sageAlpha) * (1 - Math.abs(ratio - 0.5) * 0.65);

        ctx.beginPath();
        const step = Math.max(28, Math.floor(width / 42));
        for (let x = 0; x <= width + step; x += step) {
          const nx = x / width;
          const wave1 = Math.sin(nx * 3.6 + time * 0.55 + i * 0.72) * (34 + i * 6);
          const wave2 = Math.cos(nx * 6.2 - time * 0.38 + i * 1.15) * 18;
          const pointerPull = (pointer.y - 0.5) * 28 * Math.exp(-Math.pow(nx - pointer.x, 2) * 5.5);
          const y = baseY + wave1 + wave2 + pointerPull;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `hsla(${strokeHue}, ${alpha.toFixed(4)})`;
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        time += 0.0065;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !prefersReducedMotion && !rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. ISTANBUL CLOCK & INTERACTIVE 3-MODE HERO ENGINEERING SIMULATION
     Modes:
       - 'neuro' : NeuroVision 96-Channel V1 Cortical Phosphene & 3D Scene Encoder
       - 'pareto': EV Battery SLSQP Pareto Front vs CC-CV Trajectory
       - 'graph' : Istanbul 22,000+ Stop Multimodal A* & Dominance Pruning
     ------------------------------------------------------------------------ */
  function initIstanbulClock() {
    const clockEl = document.getElementById('ist-clock-text');
    if (!clockEl) return;
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat('tr-TR', {
          timeZone: 'Europe/Istanbul',
          hour: '2-digit',
          minute: '2-digit'
        }).format(new Date());
        clockEl.textContent = `IST ${formatted}`;
      } catch (_) {
        clockEl.textContent = 'IST UTC+3';
      }
    };
    tick();
    setInterval(tick, 20000);
  }

  function initHeroLabSimulation() {
    const simCanvas = document.getElementById('hero-sim-canvas');
    if (!simCanvas) return;
    const ctx = simCanvas.getContext('2d');
    if (!ctx) return;

    const tabs = document.querySelectorAll('[data-sim-mode]');
    const inspectBtn = document.getElementById('lab-inspect-btn');
    let userLockedMode = false;
    let simTime = 0;
    let w = 0;
    let h = 0;

    function setSimMode(mode, locked = false) {
      currentSimMode = mode;
      if (locked) userLockedMode = true;
      tabs.forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-sim-mode') === mode);
      });
      updateSimCaption();
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        setSimMode(btn.getAttribute('data-sim-mode') || 'neuro', true);
      });
    });

    if (inspectBtn) {
      inspectBtn.addEventListener('click', () => {
        const meta = simMeta[currentSimMode];
        if (meta) openModal('project', meta.projectId);
      });
    }

    const modeOrder = ['neuro', 'pareto', 'graph'];
    setInterval(() => {
      if (!userLockedMode && !document.hidden) {
        const nextIdx = (modeOrder.indexOf(currentSimMode) + 1) % modeOrder.length;
        setSimMode(modeOrder[nextIdx], false);
      }
    }, 6500);

    function resizeSim() {
      const rect = simCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(rect.width, 300);
      h = Math.max(rect.height, 200);
      simCanvas.width = Math.floor(w * dpr);
      simCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener('resize', resizeSim, { passive: true });
    resizeSim();

    const graphNodes = [
      { x: 0.11, y: 0.56, label: 'KADIKÖY', optimalIdx: 0 },
      { x: 0.24, y: 0.30, label: '' },
      { x: 0.26, y: 0.68, label: 'AYRILIKÇEŞME', optimalIdx: 1 },
      { x: 0.38, y: 0.22, label: '' },
      { x: 0.43, y: 0.48, label: 'ÜSKÜDAR', optimalIdx: 2 },
      { x: 0.42, y: 0.78, label: '' },
      { x: 0.58, y: 0.26, label: '' },
      { x: 0.61, y: 0.52, label: 'YENİKAPI', optimalIdx: 3 },
      { x: 0.62, y: 0.79, label: '' },
      { x: 0.76, y: 0.32, label: 'ŞİŞHANE', optimalIdx: 4 },
      { x: 0.78, y: 0.67, label: '' },
      { x: 0.90, y: 0.44, label: 'LEVENT', optimalIdx: 5 }
    ];
    const graphEdges = [
      [0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5],
      [3, 6], [4, 6], [4, 7], [5, 7], [5, 8],
      [6, 9], [7, 9], [7, 10], [8, 10], [9, 11], [10, 11]
    ];
    const optimalEdges = [
      [0, 2], [2, 4], [4, 7], [7, 9], [9, 11]
    ];

    function drawPill(x, y, text, colors) {
      ctx.font = '500 10.5px "JetBrains Mono", ui-monospace, monospace';
      const padX = 9;
      const tw = ctx.measureText(text).width;
      const bw = tw + padX * 2;
      const bh = 24;
      ctx.fillStyle = colors.pillBg;
      ctx.strokeStyle = colors.pillStroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x - bw / 2, y - bh / 2, bw, bh, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = colors.pillText;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, x, y + 0.5);
    }

    function drawNeuroVisionMode(pal) {
      // Left: RGB-D Camera -> Shared 3D Scene -> Splits to Right: 12x8 (96-ch) V1 Phosphene Matrix & Voice AI
      const camNode = { x: w * 0.15, y: h * 0.38, label: 'RGB-D + YOLO' };
      const sceneNode = { x: w * 0.40, y: h * 0.52, label: currentLang === 'tr' ? '3B SAHNE' : '3D SCENE' };
      const voiceNode = { x: w * 0.40, y: h * 0.83, label: 'WHISPER / TTS' };

      // Matrix frame on the right (12 cols x 8 rows = 96 electrodes)
      const cols = 12;
      const rows = 8;
      const gridW = Math.min(w * 0.36, 195);
      const gridH = gridW * (rows / cols);
      const gx = w * 0.58;
      const gy = (h - gridH) * 0.5 + 4;

      // Conduits
      const conduits = [
        [camNode, sceneNode, true],
        [sceneNode, { x: gx, y: gy + gridH * 0.45 }, true],
        [sceneNode, voiceNode, false]
      ];

      conduits.forEach(([a, b, warm], idx) => {
        const cx1 = a.x + (b.x - a.x) * 0.5;
        const cx2 = cx1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.bezierCurveTo(cx1, a.y, cx2, b.y, b.x, b.y);
        ctx.strokeStyle = warm ? pal.copperLine : pal.sageLine;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        const u = (simTime * 0.6 + idx * 0.28) % 1;
        const inv = 1 - u;
        const px = inv * inv * inv * a.x + 3 * inv * inv * u * cx1 + 3 * inv * u * u * cx2 + u * u * u * b.x;
        const py = inv * inv * inv * a.y + 3 * inv * inv * u * a.y + 3 * inv * u * u * b.y + u * u * u * b.y;
        ctx.beginPath();
        ctx.arc(px, py, 3.3, 0, Math.PI * 2);
        ctx.fillStyle = warm ? pal.copper : pal.sage;
        ctx.fill();
      });

      // Outer V1 Array Housing
      ctx.strokeStyle = pal.pillStroke;
      ctx.fillStyle = pal.pillBg;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(gx - 10, gy - 12, gridW + 20, gridH + 24, 10);
      ctx.fill();
      ctx.stroke();

      // 96-Channel V1 Phosphene Stimulation Pattern (moving salient silhouette)
      const cxFocus = 0.5 + Math.sin(simTime * 0.85) * 0.22;
      const cyFocus = 0.5 + Math.cos(simTime * 0.65) * 0.18;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = (c + 0.5) / cols;
          const ny = (r + 0.5) / rows;
          const ex = gx + nx * gridW;
          const ey = gy + ny * gridH;

          const dist = Math.hypot(nx - cxFocus, (ny - cyFocus) * 1.15);
          // Ring/contour + core salience activation
          const salience = Math.max(0, Math.exp(-Math.pow(dist - 0.18, 2) * 38) * 0.95 + Math.exp(-dist * dist * 18) * 0.55);

          ctx.beginPath();
          ctx.arc(ex, ey, 2.2 + salience * 2.4, 0, Math.PI * 2);
          if (salience > 0.28) {
            ctx.fillStyle = salience > 0.62 ? pal.copper : pal.sage;
            ctx.globalAlpha = Math.min(1, 0.35 + salience * 0.75);
          } else {
            ctx.fillStyle = pal.muted;
            ctx.globalAlpha = 0.22;
          }
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      ctx.font = '500 9.5px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = pal.muted;
      ctx.textAlign = 'center';
      ctx.fillText('96-CH V1 CORTEX ARRAY', gx + gridW / 2, gy + gridH + 24);

      drawPill(camNode.x, camNode.y, camNode.label, pal);
      drawPill(sceneNode.x, sceneNode.y, sceneNode.label, {
        pillBg: pal.copperSoft,
        pillStroke: pal.copper,
        pillText: pal.text
      });
      drawPill(voiceNode.x, voiceNode.y, voiceNode.label, {
        pillBg: pal.sageSoft,
        pillStroke: pal.sage,
        pillText: pal.text
      });

      ctx.fillStyle = pal.muted;
      ctx.font = '400 10.5px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('V1 PHOSPHENE ENCODER: 96 CH  •  TTC HAZARD: SAFE', 18, 22);
    }

    function drawParetoMode(pal) {
      const padL = 48;
      const padR = 28;
      const padT = 38;
      const padB = 38;
      const pw = w - padL - padR;
      const ph = h - padT - padB;

      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + ph);
      ctx.lineTo(padL + pw, padT + ph);
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        const x = padL + pw * (0.12 + t * 0.82);
        const lossNorm = 0.22 + 0.68 * Math.exp(-t * 2.3);
        const y = padT + ph * (1 - lossNorm);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = pal.copper;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const t = i / 50;
        const x = padL + pw * (0.08 + t * 0.86);
        const lossNorm = 0.10 + 0.66 * Math.exp(-t * 2.9);
        const y = padT + ph * (1 - lossNorm);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      const scan = 0.22 + (Math.sin(simTime * 0.9) * 0.5 + 0.5) * 0.55;
      const sx = padL + pw * (0.08 + scan * 0.86);
      const sLoss = 0.10 + 0.66 * Math.exp(-scan * 2.9);
      const sy = padT + ph * (1 - sLoss);

      ctx.beginPath();
      ctx.arc(sx, sy, 11, 0, Math.PI * 2);
      ctx.fillStyle = pal.copperSoft;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = pal.copper;
      ctx.fill();

      const j1Min = (24 + scan * 22).toFixed(1);
      const tempC = (37.8 - scan * 4.9).toFixed(1);
      drawPill(
        Math.min(Math.max(sx, 115), w - 115),
        sy - 24,
        `SLSQP • ${j1Min} dk • ${tempC}°C`,
        { pillBg: pal.pillBg, pillStroke: pal.copper, pillText: pal.text }
      );

      ctx.fillStyle = pal.muted;
      ctx.font = '400 10.5px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        currentLang === 'tr'
          ? 'PARETO CEPHESİ: SÜRE (J1) vs YAŞLANMA & ISI (J2+J3)'
          : 'PARETO FRONTIER: CHARGE TIME (J1) vs AGING & HEAT (J2+J3)',
        18,
        22
      );
      ctx.textAlign = 'right';
      ctx.fillText('--- CC-CV', w - 22, padT + 20);
    }

    function drawGraphMode(pal) {
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = pal.axis;
      graphEdges.forEach(([i, j]) => {
        const a = graphNodes[i];
        const b = graphNodes[j];
        ctx.beginPath();
        ctx.moveTo(a.x * w, a.y * h);
        ctx.lineTo(b.x * w, b.y * h);
        ctx.stroke();
      });

      const progress = (simTime * 0.65) % (optimalEdges.length + 1.2);
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = pal.copper;
      optimalEdges.forEach(([i, j], idx) => {
        if (progress < idx) return;
        const seg = Math.min(1, progress - idx);
        const a = graphNodes[i];
        const b = graphNodes[j];
        ctx.beginPath();
        ctx.moveTo(a.x * w, a.y * h);
        ctx.lineTo((a.x + (b.x - a.x) * seg) * w, (a.y + (b.y - a.y) * seg) * h);
        ctx.stroke();
      });

      graphNodes.forEach((n) => {
        const nx = n.x * w;
        const ny = n.y * h;
        const isOpt = n.optimalIdx !== undefined;
        ctx.beginPath();
        ctx.arc(nx, ny, isOpt ? 5 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = isOpt ? pal.copper : pal.muted;
        ctx.fill();

        if (n.label) {
          ctx.font = '500 9.5px "JetBrains Mono", ui-monospace, monospace';
          ctx.fillStyle = pal.text;
          ctx.textAlign = 'center';
          const yOffset = n.optimalIdx === 1 ? 15 : -12;
          ctx.fillText(n.label, nx, ny + yOffset);
        }
      });

      ctx.fillStyle = pal.sage;
      ctx.font = '500 10.5px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        currentLang === 'tr'
          ? 'HAVERSINE A* + PRUNING  •  22.000+ DURAK  •  250K+ KENAR'
          : 'HAVERSINE A* + PRUNING  •  22,000+ STOPS  •  250K+ EDGES',
        18,
        24
      );
    }

    function renderSimFrame() {
      ctx.clearRect(0, 0, w, h);
      const isLight = currentTheme === 'light';
      const pal = {
        text: isLight ? '#161b22' : '#f4f1ea',
        muted: isLight ? '#6e7785' : '#7b8492',
        axis: isLight ? 'rgba(22, 27, 34, 0.14)' : 'rgba(244, 241, 234, 0.12)',
        copper: isLight ? '#be5d13' : '#e68e37',
        copperLine: isLight ? 'rgba(190, 93, 19, 0.42)' : 'rgba(230, 142, 55, 0.42)',
        copperSoft: isLight ? 'rgba(190, 93, 19, 0.14)' : 'rgba(230, 142, 55, 0.18)',
        sage: isLight ? '#217d6b' : '#45b099',
        sageLine: isLight ? 'rgba(33, 125, 107, 0.38)' : 'rgba(69, 176, 153, 0.38)',
        sageSoft: isLight ? 'rgba(33, 125, 107, 0.14)' : 'rgba(69, 176, 153, 0.18)',
        pillBg: isLight ? 'rgba(253, 252, 250, 0.94)' : 'rgba(20, 23, 28, 0.92)',
        pillStroke: isLight ? 'rgba(22, 27, 34, 0.18)' : 'rgba(244, 241, 234, 0.18)',
        pillText: isLight ? '#161b22' : '#f4f1ea'
      };

      if (currentSimMode === 'neuro') drawNeuroVisionMode(pal);
      else if (currentSimMode === 'pareto') drawParetoMode(pal);
      else drawGraphMode(pal);

      simTime += 0.016;
      window.requestAnimationFrame(renderSimFrame);
    }

    updateSimCaption();
    renderSimFrame();
  }

  /* ------------------------------------------------------------------------
     11. INITIALIZE
     ------------------------------------------------------------------------ */
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  initIstanbulClock();
  initAmbientCanvas();
  initHeroLabSimulation();
})();
