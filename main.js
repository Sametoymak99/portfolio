/* ==========================================================================
   SAMET OYMAK — PORTFOLIO INTERACTIVE ENGINE (2026)
   Features:
   - Bespoke Canvas2D Topographic Silk Ribbon Ambient Background
   - Complete Bilingual (TR / EN) Localization System
   - Dark / Light Editorial Theme Persistence
   - Filterable Project Showcase + Case-Study & Technical Note Reader Modal
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. BILINGUAL CONTENT DICTIONARY (TR & EN)
     ------------------------------------------------------------------------ */
  const i18n = {
    tr: {
      pageTitle: 'Samet Oymak — AI Developer & Bilgisayar Mühendisliği',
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
        domains: 'YAPAY ZEKA AJANLARI • NÜMERİK OPTİMİZASYON • FULL-STACK',
        greeting: 'Merhaba, ben',
        lead: 'Yerel ve bulut tabanlı dil modellerini birleştiren çoklu ajan sistemleri, diferansiyel denklem tabanlı optimizasyon motorları ve gerçek zamanlı harita/mobil uygulamalar geliştiriyorum.',
        ctaPrimary: 'Seçili Çalışmalar',
        ctaSecondary: 'İletişime Geç',
        liveLabel: 'Canlı Sistemler:',
        quickRoute: 'Akıllı Rota App',
        quickEv: 'EV Batarya Colab',
        labInspect: 'Mimariyi Gör →'
      },
      projects: {
        eyebrow: '01 // SEÇİLİ ÇALIŞMALAR',
        title: 'Öne Çıkan Mühendislik Projeleri',
        subtitle: 'Çoklu ajan yapay zeka asistanlarından nümerik batarya optimizasyonuna ve gerçek zamanlı harita destekli sosyal platformlara uzanan güncel çalışmalarım.',
        filterAll: 'Tümü (6)',
        filterAi: 'Yapay Zeka & Ajanlar',
        filterFullstack: 'Web & Mobil',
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
        subtitle: 'Bilgisayar bilimi temellerini modern yapay zeka modelleri, bilimsel hesaplama araçları ve ölçeklenebilir uygulama mimarileriyle birleştiriyorum.',
        col1Title: 'Yapay Zeka & Ajanlar',
        col1Desc: 'Yerel ve bulut modelleriyle otonom görev yürütme ve görü sistemleri.',
        col2Title: 'Yazılım, Web & Mobil',
        col2Desc: 'Uçtan uca çapraz platform mobil uygulamalar ve gerçek zamanlı web servisleri.',
        col3Title: 'Algoritma & Nümerik',
        col3Desc: 'Matematiksel modelleme, diferansiyel denklemler ve çizge optimizasyonu.',
        col4Title: 'Donanım & Altyapı',
        col4Desc: 'Gömülü sistem haberleşmesi, coğrafi veri işleme ve sürekli entegrasyon.'
      },
      about: {
        eyebrow: '03 // PROFİL & YAKLAŞIM',
        title: 'Mühendislik Yaklaşımım',
        p1: '<strong>İstanbul Medeniyet Üniversitesi Bilgisayar Mühendisliği</strong> 3. sınıf öğrencisiyim. Teorik bilgisayar bilimi ve matematiksel optimizasyon temellerini, doğrudan kullanılabilen gerçek dünya yazılımlarına dönüştürmeye odaklanıyorum.',
        p2: 'Çalışmalarımda özellikle <strong>yerel büyük dil modelleri (Ollama, DeepSeek, Qwen Coder)</strong> ile bulut tabanlı ajan sistemlerini birleştiren otonom asistanlar, <strong>diferansiyel denklem tabanlı enerji optimizasyonu</strong> ve gerçek zamanlı <strong>harita/konum tabanlı sosyal platformlar</strong> üzerinde derinleşiyorum.',
        p3: 'Yazılımı yalnızca ekran üzerinde çalışan kod olarak değil; MQTT ve ESP32 aracılığıyla fiziksel dünyayla etkileşime giren, ölçülebilir performans üreten bütüncül bir mühendislik disiplini olarak ele alıyorum.',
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
        item1Detail: 'Veri Yapıları ve Algoritmalar, Nesne Yönelimli Programlama, Nümerik Analiz, Derin Öğrenme, Görüntü İşleme ve Mobil Uygulama Geliştirme odaklı lisans eğitimi.',
        item2Period: 'MAYIS 2026 • SERTİFİKA',
        item2Title: 'Python ile Makine Öğrenmesi',
        item2Detail: 'Veri ön işleme, özellik mühendisliği, denetimli/denetimsiz öğrenme modelleri ve model doğrulama teknikleri üzerine uygulamalı uzmanlık eğitimi.',
        item3Period: '2025 — 2026 • ARAŞTIRMA & AÇIK KAYNAK',
        item3Title: 'Bağımsız AI Ajanları & Ürün Geliştirme',
        item3Detail: 'F.R.I.D.A.Y. NEXUS çoklu ajan sistemi, Stanford/NASA veri setleriyle EV batarya şarj optimizasyonu ve Toplan & Oyna canlı PWA/Flutter platformunun geliştirilmesi.'
      },
      notes: {
        eyebrow: '04 // MÜHENDİSLİK NOTLARI',
        title: 'Teknik Yazılar & Araştırma Notları',
        subtitle: 'Geliştirdiğim projelerde karşılaştığım algoritmik problemler, mimari kararlar ve optimizasyon bulguları üzerine teknik notlar.',
        readArticle: 'Yazıyı Oku →'
      },
      contact: {
        eyebrow: '05 // İLETİŞİM',
        title: 'Birlikte yeni bir sistem inşa edelim.',
        desc: 'Staj olanakları, açık kaynak iş birlikleri, yapay zeka projeleri veya teknik fikir alışverişi için bana doğrudan e-posta ya da LinkedIn üzerinden ulaşabilirsiniz.',
        sendEmail: 'E-posta Gönder',
        copiedToast: 'E-posta adresi panoya kopyalandı: sametoymak123@gmail.com'
      },
      footer: {
        copy: '© 2026 Samet Oymak. İstanbul\'da tasarlandı ve geliştirildi.'
      }
    },

    en: {
      pageTitle: 'Samet Oymak — AI Developer & Computer Engineering',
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
        domains: 'AI AGENTS • NUMERICAL OPTIMIZATION • FULL-STACK',
        greeting: 'Hello, I\'m',
        lead: 'I design multi-agent architectures uniting local and cloud LLMs, ODE-based numerical optimization engines, and real-time geospatial web & mobile applications.',
        ctaPrimary: 'Selected Work',
        ctaSecondary: 'Get in Touch',
        liveLabel: 'Live Systems:',
        quickRoute: 'Smart Route App',
        quickEv: 'EV Battery Colab',
        labInspect: 'Inspect System →'
      },
      projects: {
        eyebrow: '01 // SELECTED WORK',
        title: 'Featured Engineering Projects',
        subtitle: 'Recent systems spanning multi-agent AI assistants, numerical EV battery optimization, and real-time geospatial social platforms.',
        filterAll: 'All (6)',
        filterAi: 'AI & Agents',
        filterFullstack: 'Web & Mobile',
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
        subtitle: 'Combining core computer science fundamentals with modern machine learning frameworks, numerical solvers, and scalable product engineering.',
        col1Title: 'AI & Autonomous Agents',
        col1Desc: 'Autonomous task execution and computer vision with local & cloud models.',
        col2Title: 'Software, Web & Mobile',
        col2Desc: 'Cross-platform mobile apps and real-time full-stack web applications.',
        col3Title: 'Algorithms & Numerical',
        col3Desc: 'Mathematical modeling, ODE solvers, and multi-criteria graph search.',
        col4Title: 'IoT & Infrastructure',
        col4Desc: 'Embedded telemetry, geospatial pipelines, and automated CI/CD.'
      },
      about: {
        eyebrow: '03 // PROFILE & PHILOSOPHY',
        title: 'Engineering Approach',
        p1: 'I am a 3rd-year <strong>Computer Engineering student at Istanbul Medeniyet University</strong> (GPA: 3.22 / 4.00). My work centers on translating rigorous algorithmic and mathematical foundations into reliable, user-facing software.',
        p2: 'I specialize in <strong>autonomous multi-agent assistants</strong> orchestrating local LLMs (Ollama, DeepSeek, Qwen Coder) with cloud APIs, <strong>ODE-based numerical optimization</strong>, and <strong>real-time geospatial web & Flutter platforms</strong>.',
        p3: 'Beyond pure software, I enjoy bridging digital intelligence with physical hardware through MQTT protocols and ESP32/Arduino microcontrollers.',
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
        item1Detail: 'Coursework focused on Data Structures & Algorithms, Object-Oriented Programming, Numerical Analysis, Deep Learning, Computer Vision, and Mobile Development.',
        item2Period: 'MAY 2026 • CERTIFICATION',
        item2Title: 'Machine Learning with Python',
        item2Detail: 'Applied training covering data preprocessing, feature engineering, supervised/unsupervised learning models, and validation pipelines.',
        item3Period: '2025 — 2026 • RESEARCH & OPEN SOURCE',
        item3Title: 'Autonomous AI Systems & Product Engineering',
        item3Detail: 'Developed F.R.I.D.A.Y. NEXUS multi-agent OS assistant, EV lithium-ion charging optimization on NASA/Stanford datasets, and Toplan & Oyna live PWA/Flutter platform.'
      },
      notes: {
        eyebrow: '04 // ENGINEERING NOTES',
        title: 'Technical Notes & Case Insights',
        subtitle: 'Selected write-ups on algorithmic trade-offs, multi-agent orchestration, and numerical modeling from my recent builds.',
        readArticle: 'Read Note →'
      },
      contact: {
        eyebrow: '05 // CONTACT',
        title: 'Let\'s build something meaningful together.',
        desc: 'Feel free to reach out via email or LinkedIn for software/AI engineering internships, open-source collaborations, or technical discussions.',
        sendEmail: 'Send Email',
        copiedToast: 'Email copied to clipboard: sametoymak123@gmail.com'
      },
      footer: {
        copy: '© 2026 Samet Oymak. Designed and engineered in Istanbul.'
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. AUTHENTIC 2026 PROJECTS DATA
     ------------------------------------------------------------------------ */
  const projectsData = [
    {
      id: 'topla',
      index: '01 / 2026',
      categories: ['fullstack'],
      liveType: 'app',
      liveUrl: 'https://sametoymak99.github.io/TOPLA/',
      repoUrl: 'https://github.com/Sametoymak99/TOPLA',
      tags: ['Flutter', 'PWA', 'Supabase', 'PostGIS', 'OpenStreetMap', 'GitHub Actions'],
      tr: {
        badge: 'CANLI PWA & FLUTTER',
        title: 'Toplan & Oyna (TOPLA)',
        summary: 'Spor müsabakaları, kutu oyunu buluşmaları ve e-spor etkinliklerini gerçek zamanlı sokak haritası, otomatik takım dengeleme ve Elo ligiyle organize eden sosyal platform.',
        highlight: 'Gerçek zamanlı Supabase + GPS mesafe sıralamalı OpenStreetMap + 2D saha dizilişi',
        kicker: '01 // FULL-STACK SOSYAL & KONUM TABANLI PLATFORM',
        details: `
          <p><strong>Toplan &amp; Oyna</strong>, çevrelerindeki halı saha, basketbol, tenis, kutu oyunu ve e-spor etkinliklerini tek platformdan organize etmek ve eksik oyuncuları kaos yaşamadan tamamlamak için tasarlanmış uçtan uca bir <strong>Flutter</strong> ve <strong>Web PWA</strong> ürünüdür.</p>
          <h4>Öne Çıkan Mühendislik Özellikleri</h4>
          <ul>
            <li><strong>Gerçek Sokak Haritası (Leaflet + OpenStreetMap + GPS):</strong> Boş kontenjanlı etkinlik pinleri ve anlık kullanıcı konumuna göre mesafe sıralaması.</li>
            <li><strong>Görsel 2D Saha Dizilişi &amp; Otomatik Dengeleme:</strong> Futbol ve basketbol kadrolarında güven puanına göre tek tıkla dengeli A/B takımı oluşturma.</li>
            <li><strong>Elo Ligi, QR Yoklama &amp; Güven Puanı:</strong> Sahada QR check-in, maç sonu yoklama (<em>Geldi +2 / Gelmedi −15</em>) ve MVP oylaması.</li>
            <li><strong>KVKK Uyumlu Ödeme &amp; Gerçek Zamanlı Sohbet:</strong> Kadro dışına maskelenmiş IBAN paylaşımı, kişi başı masraf bölüştürücü, dekont onayı ve sadece onaylı kadroya açık Supabase Realtime sohbet odası.</li>
          </ul>
        `
      },
      en: {
        badge: 'LIVE PWA & FLUTTER',
        title: 'Toplan & Oyna (TOPLA)',
        summary: 'Social & competitive event organization platform featuring live OpenStreetMap geospatial discovery, 2D pitch formation balancing, Elo leagues, and QR attendance.',
        highlight: 'Supabase Realtime + PostGIS / GPS OpenStreetMap + Automated CI/CD PWA',
        kicker: '01 // FULL-STACK GEOSPATIAL & SOCIAL PLATFORM',
        details: `
          <p><strong>Toplan &amp; Oyna</strong> is an end-to-end <strong>Flutter</strong> and mobile-first <strong>Progressive Web App (PWA)</strong> built to organize local football, basketball, tennis, board-game, and esports matches without coordination chaos.</p>
          <h4>Key Architectural Highlights</h4>
          <ul>
            <li><strong>Geospatial Discovery (OpenStreetMap + GPS):</strong> Interactive map pins showing open roster slots sorted by real-time GPS proximity and SOS urgent player alerts.</li>
            <li><strong>Interactive 2D Pitch Lineup &amp; Auto-Balancing:</strong> Drag-ready A/B squad visualization with 1-click team balancing powered by player reliability &amp; Elo ratings.</li>
            <li><strong>QR Check-In, Trust Score &amp; Elo League:</strong> On-field QR attendance verification, MVP voting, and recurring weekly match generation.</li>
            <li><strong>Privacy-First Expense Splitting &amp; Realtime Chat:</strong> Masked IBAN sharing, receipt verification for captains, and Supabase Realtime squad chat protected by Row-Level Security (RLS).</li>
          </ul>
        `
      }
    },
    {
      id: 'friday-nexus',
      index: '02 / 2026',
      categories: ['ai'],
      liveType: null,
      liveUrl: null,
      repoUrl: 'https://github.com/Sametoymak99/friday-coder-project',
      tags: ['Python', 'Ollama', 'DeepSeek & Qwen', 'Gemini API', 'MQTT', 'ESP32'],
      tr: {
        badge: 'ÇOKLU AJAN + IOT',
        title: 'F.R.I.D.A.Y. NEXUS — Multi-Agent AI OS',
        summary: 'Yerel LLM\'ler (Ollama) ile bulut modellerini (Gemini API) birleştiren; otonom kod üretimi, sistem kontrolü ve MQTT/ESP32 akıllı donanım yönetimi sunan çoklu ajan asistanı.',
        highlight: 'Yerel DeepSeek/Qwen Coder + Sesli Etkileşim + ESP32/Arduino Donanım Köprüsü',
        kicker: '02 // OTONOM ÇOKLU AJAN YAPAY ZEKA SİSTEMİ',
        details: `
          <p><strong>F.R.I.D.A.Y. NEXUS</strong>, yalnızca metin yanıtları üreten bir sohbet botu yerine işletim sistemi, geliştirme ortamı ve fiziksel IoT donanımları üzerinde doğrudan görev yürütebilen çoklu ajanlı bir yapay zeka katmanıdır.</p>
          <h4>Sistem Yetenekleri &amp; Mimari</h4>
          <ul>
            <li><strong>Hibrit LLM Orkestrasyonu:</strong> Gizlilik ve çevrimdışı hız gerektiren görevlerde Ollama üzerinden yerel modelleri, karmaşık muhakeme ve sesli etkileşimde Gemini API altyapısını kullanır.</li>
            <li><strong>Otonom Yazılım Ajanı:</strong> Dosya sistemi okuma/yazma, kod üretimi, birim testlerini otomatik çalıştırma (<code>run_tests</code>) ve GitHub branch/push otomasyonu gerçekleştirir.</li>
            <li><strong>Fiziksel Dünya &amp; IoT Kontrolü:</strong> MQTT protokolü ve seri haberleşme üzerinden ESP32 / Arduino tabanlı aydınlatma, röle ve sensör düğümlerini yönetir.</li>
          </ul>
        `
      },
      en: {
        badge: 'MULTI-AGENT + IOT',
        title: 'F.R.I.D.A.Y. NEXUS — Multi-Agent AI OS',
        summary: 'Autonomous multi-agent assistant orchestrating local LLMs (Ollama: DeepSeek, Qwen Coder) and Gemini API for code execution, OS automation, and MQTT/ESP32 hardware control.',
        highlight: 'Hybrid Local/Cloud LLM Routing + Autonomous Coding + ESP32 IoT Bridge',
        kicker: '02 // AUTONOMOUS MULTI-AGENT AI SYSTEM',
        details: `
          <p><strong>F.R.I.D.A.Y. NEXUS</strong> is a multi-agent AI operating layer engineered to plan and execute real tasks across desktop environments, developer workflows, and physical IoT microcontrollers.</p>
          <h4>System Architecture &amp; Capabilities</h4>
          <ul>
            <li><strong>Hybrid LLM Orchestration:</strong> Combines local Ollama inference (DeepSeek &amp; Qwen Coder) for low-latency code synthesis with Gemini API voice and reasoning pipelines.</li>
            <li><strong>Autonomous Developer Tooling:</strong> Reads/edits project files, executes Python code, runs automated unit test suites, and manages GitHub branches/commits.</li>
            <li><strong>MQTT &amp; Embedded Hardware Integration:</strong> Controls ESP32 and Arduino smart-home relays, sensors, and desktop telemetry through structured tool calls.</li>
          </ul>
        `
      }
    },
    {
      id: 'ev-battery',
      index: '03 / 2026',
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
        kicker: '03 // NÜMERİK ANALİZ & ENERJİ OPTİMİZASYONU',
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
        kicker: '03 // SCIENTIFIC COMPUTING & NUMERICAL OPTIMIZATION',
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
      id: 'smart-city-route',
      index: '04 / 2026',
      categories: ['algo', 'fullstack'],
      liveType: 'app',
      liveUrl: 'https://akilli-eh-r-rota-planlayici-vweyvngll2u9pcrtthfxet.streamlit.app/',
      repoUrl: 'https://github.com/Sametoymak99/AKILLI-EH-R-ROTA-PLANLAYICI',
      tags: ['Python', 'Streamlit', 'Dijkstra', 'State-Space BFS', 'GeoJSON', 'Graph Theory'],
      tr: {
        badge: 'CANLI STREAMLIT APP',
        title: 'Akıllı Şehir Çok Modlu Rota Planlayıcı',
        summary: '7.000+ duraklı gerçek GeoJSON ulaşım ağında otobüs, raylı sistem, deniz ulaşımı ve yürüme geçişlerini durum uzaylı BFS ve ağırlıklı Dijkstra ile optimize eden web uygulaması.',
        highlight: '7.000+ Durak GeoJSON • State-Based Aktarma Sayımı • Çok Kriterli Rota',
        kicker: '04 // ÇİZGE KURAMI & COĞRAFİ ROTA MOTORU',
        details: `
          <p>Büyükşehir toplu taşıma ağındaki otobüs, metro/tramvay ve deniz hatlarını tek bir çok katmanlı çizge (multimodal graph) üzerinde birleştirerek yolcular için en kısa süreli veya en az aktarmalı güzergâhı hesaplar.</p>
          <h4>Algoritmik İyileştirmeler</h4>
          <ul>
            <li><strong>Durum Uzaylı BFS (<code>(node_id, transport_type)</code>):</strong> Yürüme kenarlarını sahte aktarma olarak sayma hatasını ortadan kaldırarak yalnızca gerçek araçtan-araca hat değişimlerini minimize eder.</li>
            <li><strong>Ceza Ağırlıklı Dijkstra:</strong> Hat takibi yaparak aynı hat üzerindeki durak geçişlerini cezasız tutar, aktarma (300 sn) ve gereksiz yürüme başlangıçlarını gerçekçi ağırlıklarla dengeler.</li>
            <li><strong>Canlı Web Arayüzü:</strong> Streamlit üzerinde interaktif durak arama ve karşılaştırmalı güzergâh analizi sunar.</li>
          </ul>
        `
      },
      en: {
        badge: 'LIVE STREAMLIT APP',
        title: 'Smart City Multimodal Route Planner',
        summary: 'Multimodal transit routing engine over 7,000+ GeoJSON stops across bus, rail, maritime, and walking links using state-space BFS and transfer-aware Dijkstra.',
        highlight: '7,000+ GeoJSON Stops • State-Space Transfer Minimization • Live Web App',
        kicker: '04 // GRAPH ALGORITHMS & SPATIAL ROUTING ENGINE',
        details: `
          <p>Models an urban public transit network of over <strong>7,000+ stops</strong> across bus, rail, and ferry lines from GeoJSON spatial layers to compute fastest, fewest-transfer, and multi-criteria routes.</p>
          <h4>Algorithmic Design</h4>
          <ul>
            <li><strong>State-Space BFS (<code>(node_id, transport_type)</code>):</strong> Tracks active transit modes so walking connectors facilitate transfers without falsely inflating vehicle transfer counts.</li>
            <li><strong>Line-Aware Weighted Dijkstra:</strong> Preserves zero penalty while staying on the same transit line while applying realistic transfer (300s) and walking penalties.</li>
            <li><strong>Interactive Deployment:</strong> Hosted live on Streamlit Cloud for instant station lookup and route breakdown.</li>
          </ul>
        `
      }
    },
    {
      id: 'deep-learning-vision',
      index: '05 / 2026',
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
        kicker: '05 // DERİN ÖĞRENME & BİLGİSAYARLI GÖRÜ',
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
        kicker: '05 // DEEP LEARNING & COMPUTER VISION',
        details: `
          <p>Bridges dataset training with real-world image capture by combining <strong>PyTorch</strong> neural network models with an <strong>OpenCV</strong> localization and normalization pipeline.</p>
          <h4>Technical Pipeline</h4>
          <ul>
            <li><strong>OpenCV Preprocessing:</strong> Grayscale conversion, Gaussian denoising, adaptive thresholding, and bounding-box contour extraction to isolate individual handwritten symbols.</li>
            <li><strong>Model Inference:</strong> Serialized PyTorch weights (<code>ann_model.pth</code>) delivering fast classification predictions with visual confidence overlays.</li>
          </ul>
        `
      }
    },
    {
      id: 'dsa-eda-suite',
      index: '06 / 2025–2026',
      categories: ['algo'],
      liveType: null,
      liveUrl: null,
      repoUrl: 'https://github.com/Sametoymak99/Data-Structures-and-Algorithm',
      tags: ['C++', 'Java', 'Spring', 'Python', 'Pandas', 'Seaborn'],
      tr: {
        badge: 'TEMEL BİLİMLER & VERİ',
        title: 'Veri Yapıları, Algoritmalar & EDA Araç Seti',
        summary: 'C++ ve Java dillerinde bellek dostu veri yapıları implementasyonları, Spring tabanlı OOP mimari çalışmaları ve Python/Pandas keşifçi veri analizi şablonları.',
        highlight: 'C++ Pointer Veri Yapıları • Java Spring OOP • Pandas/Seaborn Veri Analitiği',
        kicker: '06 // ALGORİTMA TEMELLERİ & VERİ ANALİTİĞİ',
        details: `
          <p>Yüksek performanslı yazılım mühendisliğinin temelini oluşturan veri yapıları, nesne yönelimli tasarım prensipleri ve istatistiksel veri analizi çalışmalarını bir araya getirir.</p>
          <h4>Kapsam</h4>
          <ul>
            <li><strong>C++ &amp; Java Veri Yapıları:</strong> Bağlı listeler, ağaç yapıları, sıralama ve çizge dolaşma algoritmalarının düşük seviye bellek yönetimiyle gerçeklenmesi.</li>
            <li><strong>Keşifçi Veri Analizi (EDA):</strong><a href="https://github.com/Sametoymak99/data_analysis" target="_blank" rel="noopener noreferrer" style="color: var(--accent); text-decoration: underline; margin-left: 4px;">data_analysis</a> deposunda NumPy, Pandas ve Seaborn ile aykırı değer analizi ve istatistiksel görselleştirme akışları.</li>
          </ul>
        `
      },
      en: {
        badge: 'CS FUNDAMENTALS & DATA',
        title: 'Data Structures, Algorithms & EDA Suite',
        summary: 'Memory-conscious C++ and Java data structure implementations, Spring OOP modular applications, and exploratory data analysis pipelines with Pandas and Seaborn.',
        highlight: 'C++ Low-Level Structures • Java Spring OOP • Python Exploratory Data Analysis',
        kicker: '06 // CORE COMPUTER SCIENCE & DATA ANALYTICS',
        details: `
          <p>Consolidates foundational implementations across low-level data structures, object-oriented backend patterns, and statistical data exploration.</p>
          <h4>Scope</h4>
          <ul>
            <li><strong>C++ &amp; Java Implementations:</strong> Pointer-based linked lists, trees, sorting algorithms, and modular Java/Spring exception &amp; logging architectures.</li>
            <li><strong>Exploratory Data Analysis:</strong> Vectorized preprocessing, outlier detection, and statistical plotting workflows in the companion <a href="https://github.com/Sametoymak99/data_analysis" target="_blank" rel="noopener noreferrer" style="color: var(--accent); text-decoration: underline;">data_analysis</a> repository.</li>
          </ul>
        `
      }
    }
  ];

  /* ------------------------------------------------------------------------
     3. TECHNICAL NOTES / ARTICLES DATA
     ------------------------------------------------------------------------ */
  const notesData = [
    {
      id: 'note-hybrid-agents',
      tr: {
        topic: 'AI AGENTS & LLM',
        date: 'Haziran 2026 • 4 dk',
        title: 'Çoklu Ajan Mimarisinde Yerel LLM ve Bulut Modellerini Orkestre Etmek',
        excerpt: 'F.R.I.D.A.Y. NEXUS projesinde Ollama (DeepSeek/Qwen Coder) ile Gemini API\'yi görev karmaşıklığı ve gecikme süresine göre birlikte çalıştırma stratejisi.',
        kicker: 'MÜHENDİSLİK NOTU // AI AGENTS',
        body: `
          <p>Otonom bir kişisel asistan tasarlarken tek bir büyük dil modeline bağımlı kalmak ya yüksek API maliyeti/gecikme ya da donanım sınırları nedeniyle yetersiz muhakeme üretir. <strong>F.R.I.D.A.Y. NEXUS</strong> mimarisinde bu problemi görev bazlı hibrit yönlendirme ile çözdüm.</p>
          <h4>1. Görev Sınıflandırma ve Yönlendirme</h4>
          <p>Yerel dosya okuma, kod şablonu üretme veya deterministik kabuk (shell) komutları doğrudan <code>Ollama</code> üzerinde çalışan <strong>Qwen Coder / DeepSeek</strong> modellerine yönlendirilir. Böylece veri cihaz dışına çıkmaz ve çevrimdışı hız korunur.</p>
          <h4>2. Araç Çağırma (Tool Calling) ve Donanım Köprüsü</h4>
          <p>Çok adımlı planlama, sesli etkileşim ve belirsiz doğal dil isteklerinde ise bulut modeli devreye girerek yapılandırılmış JSON araç çağrıları üretir. Bu çağrılar aynı arayüz üzerinden hem GitHub işlemlerini hem de <code>MQTT</code> aracılığıyla <strong>ESP32</strong> sensör ve rölelerini tetikleyebilir.</p>
        `
      },
      en: {
        topic: 'AI AGENTS & LLM',
        date: 'June 2026 • 4 min read',
        title: 'Orchestrating Local Ollama Models and Cloud APIs in Multi-Agent Systems',
        excerpt: 'How F.R.I.D.A.Y. NEXUS routes coding, OS automation, and ESP32 IoT tool calls between local DeepSeek/Qwen models and Gemini API.',
        kicker: 'ENGINEERING NOTE // AI AGENTS',
        body: `
          <p>Relying on a single LLM provider for an autonomous desktop and hardware assistant creates an unavoidable trade-off between cloud latency/privacy and local VRAM limits. While building <strong>F.R.I.D.A.Y. NEXUS</strong>, I adopted a task-aware hybrid routing architecture.</p>
          <h4>1. Local-First Code &amp; Shell Execution</h4>
          <p>Routine code refactoring, local file inspection, and deterministic system commands run locally via <code>Ollama</code> using <strong>Qwen Coder</strong> and <strong>DeepSeek</strong>—keeping sensitive workspace files on-device with zero API cost.</p>
          <h4>2. Unified Tool-Calling Across Software &amp; MQTT Hardware</h4>
          <p>Complex multi-step reasoning and voice interactions leverage Gemini API to emit structured tool invocations, allowing a single agent loop to run unit tests, push Git branches, or toggle <strong>ESP32</strong> smart-home relays over <code>MQTT</code>.</p>
        `
      }
    },
    {
      id: 'note-ev-pareto',
      tr: {
        topic: 'NÜMERİK OPTİMİZASYON',
        date: 'Kasım 2026 • 5 dk',
        title: 'Lityum-İyon Bataryalarda Hızlı Şarj, Isı ve Yaşlanma Ödünleşimi',
        excerpt: 'Thevenin eşdeğer devre ODE sistemi üzerinde RK4 ve SLSQP kullanarak geleneksel CC-CV şarjına alternatif Pareto-optimal akım profilleri üretmek.',
        kicker: 'MÜHENDİSLİK NOTU // NÜMERİK ANALİZ',
        body: `
          <p>Elektrikli araç bataryalarında şarj akımını artırmak süreyi kısaltırken iç direnç (<code>I²R</code>) kayıplarını karesel olarak büyütür ve termal yaşlanmayı hızlandırır. Bu nedenle problem tek amaçlı değil, kısıtlı bir <strong>çok amaçlı optimizasyon</strong> problemidir.</p>
          <h4>1. Fizik Tabanlı ODE Simülasyonu</h4>
          <p>Stanford ve NASA veri setlerinden kestirilen açık devre gerilimi (<code>OCV-SOC</code>) eğrileri ve polarizasyon parametreleri, 4. dereceden Runge-Kutta (<code>RK4</code>) çözücüsü ile zamana bağlı olarak entegre edilir.</p>
          <h4>2. SLSQP ile Kısıtlı Çözüm ve Pareto Cephesi</h4>
          <p>Maksimum hücre gerilimi (4.2V) ve güvenli sıcaklık üst sınırı eşitsizlik kısıtı olarak tanımlandığında, <code>SciPy SLSQP</code> çözücüsü yüksek SOC bölgelerinde akımı kademeli düşürerek sabit CC-CV protokolüne kıyasla ısı birikimini ve yaşlanma göstergesini anlamlı biçimde azaltır.</p>
        `
      },
      en: {
        topic: 'NUMERICAL OPTIMIZATION',
        date: 'November 2026 • 5 min read',
        title: 'Balancing Charge Speed, Thermal Loss, and Degradation in EV Batteries',
        excerpt: 'Solving coupled Thevenin electro-thermal ODEs with RK4 and SLSQP to discover Pareto-optimal charging profiles beyond standard CC-CV.',
        kicker: 'ENGINEERING NOTE // SCIENTIFIC COMPUTING',
        body: `
          <p>Pushing higher current into a lithium-ion cell cuts charging time linearly but amplifies resistive heating (<code>I²R</code>) quadratically, accelerating capacity fade. Designing optimal charging protocols is fundamentally a <strong>constrained multi-objective optimization</strong> problem.</p>
          <h4>1. Coupled Electro-Thermal ODE Integration</h4>
          <p>Using empirical OCV-SOC lookup curves and RC polarization parameters calibrated against Stanford and NASA datasets, cell voltage and core temperature states are integrated cleanly via 4th-order Runge-Kutta (<code>RK4</code>).</p>
          <h4>2. Pareto Trade-Offs via SLSQP</h4>
          <p>Enforcing hard upper bounds on terminal voltage (4.2V) and temperature via <code>SciPy SLSQP</code> yields multistage current trajectories that outperform conventional CC-CV baselines along the time-vs-aging Pareto front.</p>
        `
      }
    },
    {
      id: 'note-state-bfs',
      tr: {
        topic: 'ÇİZGE ALGORİTMALARI',
        date: 'Ocak 2026 • 4 dk',
        title: 'Çok Modlu Ulaşım Ağlarında Neden Klasik BFS Yetersiz Kalır?',
        excerpt: '7.000+ duraklı şehir içi ulaşım çizgesinde yürüme bağlantılarının aktarma sayısını bozmasını durum uzayı (state-space) modellemesiyle çözmek.',
        kicker: 'MÜHENDİSLİK NOTU // ALGORİTMALAR',
        body: `
          <p>Gerçek dünya toplu taşıma ağlarında her durak geçişini eşit ağırlıklı bir kenar olarak kabul eden standart <code>BFS</code>, en az duraklı yolu bulur; ancak yolcunun aradığı şey <strong>en az araç değiştirmeli (aktarmalı)</strong> rotadır.</p>
          <h4>1. Durum Uzayı Tanımı: <code>(durak_id, hat_turu)</code></h4>
          <p>Ziyaret kümesini yalnızca düğüm kimliği yerine aktif ulaşım moduyla genişlettiğimizde, aynı metro veya otobüs hattında 12 durak ilerlemek <strong>0 aktarma</strong> olarak korunurken yalnızca farklı bir araca geçişler aktarma sayacını artırır.</p>
          <h4>2. Yürüme Kenarlarının Modellenmesi</h4>
          <p>İki yakın istasyon arasındaki yürüme kenarları aktarma sayılmaz; ancak ağırlıklı Dijkstra tarafında 600 saniyelik başlangıç maliyetiyle dengelenerek algoritmanın toplu taşıma yerine gerçekçi olmayan uzun yürüyüşler önermesi engellenir.</p>
        `
      },
      en: {
        topic: 'GRAPH ALGORITHMS',
        date: 'January 2026 • 4 min read',
        title: 'Why Naive BFS Fails on Multimodal Urban Transit Graphs',
        excerpt: 'Modeling (node_id, transport_mode) state tuples across 7,000+ GeoJSON transit stops to separate walking connectors from true vehicle transfers.',
        kicker: 'ENGINEERING NOTE // ALGORITHMS',
        body: `
          <p>On a multimodal public transit graph, textbook <code>BFS</code> minimizes stop count rather than what commuters actually care about: <strong>minimizing vehicle-to-vehicle transfers</strong>.</p>
          <h4>1. Expanding the State Tuple: <code>(stop_id, line_mode)</code></h4>
          <p>By tracking the active line/mode inside the visited state space, riding 12 consecutive stations on the same rail line incurs <strong>zero transfer cost</strong>, whereas switching from bus to rail increments the transfer counter accurately.</p>
          <h4>2. Calibrating Walking Connectors</h4>
          <p>Short pedestrian links bridge nearby stations without counting as a vehicle transfer, while a calibrated 600-second walking penalty in our line-aware Dijkstra solver prevents unrealistic cross-city walking detours.</p>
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
  let activeModalItem = null; // { type: 'project' | 'note', id: string }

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

    if (activeModalItem) {
      populateModalContent(activeModalItem.type, activeModalItem.id);
    }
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
     7. EVENT LISTENERS & UI INTERACTIONS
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
     8. BESPOKE TOPOGRAPHIC SILK FLOW CANVAS BACKGROUND
     Organic harmonic contour ribbons in warm copper & sage-teal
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

      // Soft interactive ambient focal glow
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

      // Flowing harmonic topographic contour ribbons (no grid lines, no dots)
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

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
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
     9. ISTANBUL CLOCK & INTERACTIVE 3-MODE HERO ENGINEERING SIMULATION
     Modes:
       - 'agents': F.R.I.D.A.Y. NEXUS Multi-Agent LLM + ESP32 MQTT Graph
       - 'pareto': EV Battery SLSQP Pareto Front vs CC-CV Trajectory
       - 'graph' : 7,000+ Stop State-Space BFS / Dijkstra Transit Search
     ------------------------------------------------------------------------ */
  let currentSimMode = 'agents';
  const simMeta = {
    agents: {
      projectId: 'friday-nexus',
      tr: {
        title: 'F.R.I.D.A.Y. NEXUS — Hibrit Çoklu Ajan Ağı',
        sub: 'Ollama (DeepSeek / Qwen) + Gemini API + ESP32 MQTT'
      },
      en: {
        title: 'F.R.I.D.A.Y. NEXUS — Hybrid Multi-Agent Mesh',
        sub: 'Ollama (DeepSeek / Qwen) + Gemini API + ESP32 MQTT'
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
        title: 'Akıllı Şehir Ulaşım Ağı — Durum Uzaylı Rota',
        sub: '7.000+ GeoJSON Durak • State-Space BFS & Dijkstra'
      },
      en: {
        title: 'Smart City Transit — State-Space Pathfinding',
        sub: '7,000+ GeoJSON Stops • State-Space BFS & Dijkstra'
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
        setSimMode(btn.getAttribute('data-sim-mode') || 'agents', true);
      });
    });

    if (inspectBtn) {
      inspectBtn.addEventListener('click', () => {
        const meta = simMeta[currentSimMode];
        if (meta) openModal('project', meta.projectId);
      });
    }

    // Gentle auto-cycle every 6.5s until user interacts
    const modeOrder = ['agents', 'pareto', 'graph'];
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

    // Fixed transit network topology for Mode 03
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

    function drawAgentsMode(pal) {
      const nodes = {
        input: { x: w * 0.14, y: h * 0.52, label: currentLang === 'tr' ? 'İSTEK / SES' : 'PROMPT / VOICE' },
        router: { x: w * 0.42, y: h * 0.52, label: 'ORCHESTRATOR' },
        local: { x: w * 0.72, y: h * 0.28, label: 'OLLAMA • QWEN' },
        cloud: { x: w * 0.72, y: h * 0.76, label: 'GEMINI API' },
        code: { x: w * 0.89, y: h * 0.16, label: 'PY / GIT' },
        iot: { x: w * 0.89, y: h * 0.86, label: 'ESP32 MQTT' }
      };

      const links = [
        [nodes.input, nodes.router, true],
        [nodes.router, nodes.local, true],
        [nodes.router, nodes.cloud, false],
        [nodes.local, nodes.code, true],
        [nodes.cloud, nodes.iot, false]
      ];

      links.forEach(([a, b, warm], idx) => {
        const cpx1 = a.x + (b.x - a.x) * 0.5;
        const cpy1 = a.y;
        const cpx2 = a.x + (b.x - a.x) * 0.5;
        const cpy2 = b.y;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.bezierCurveTo(cpx1, cpy1, cpx2, cpy2, b.x, b.y);
        ctx.strokeStyle = warm ? pal.copperLine : pal.sageLine;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Moving signal pulse along cubic bezier
        const u = (simTime * 0.55 + idx * 0.23) % 1;
        const inv = 1 - u;
        const px =
          inv * inv * inv * a.x +
          3 * inv * inv * u * cpx1 +
          3 * inv * u * u * cpx2 +
          u * u * u * b.x;
        const py =
          inv * inv * inv * a.y +
          3 * inv * inv * u * cpy1 +
          3 * inv * u * u * cpy2 +
          u * u * u * b.y;

        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = warm ? pal.copper : pal.sage;
        ctx.fill();
      });

      drawPill(nodes.input.x, nodes.input.y, nodes.input.label, pal);
      drawPill(nodes.router.x, nodes.router.y, nodes.router.label, {
        pillBg: pal.copperSoft,
        pillStroke: pal.copper,
        pillText: pal.text
      });
      drawPill(nodes.local.x, nodes.local.y, nodes.local.label, pal);
      drawPill(nodes.cloud.x, nodes.cloud.y, nodes.cloud.label, pal);
      drawPill(nodes.code.x, nodes.code.y, nodes.code.label, pal);
      drawPill(nodes.iot.x, nodes.iot.y, nodes.iot.label, {
        pillBg: pal.sageSoft,
        pillStroke: pal.sage,
        pillText: pal.text
      });

      // Telemetry HUD top-left
      ctx.fillStyle = pal.muted;
      ctx.font = '400 10.5px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('LOCAL INFERENCE: 18ms  •  MQTT BROKER: ONLINE', 18, 24);
    }

    function drawParetoMode(pal) {
      const padL = 48;
      const padR = 28;
      const padT = 38;
      const padB = 38;
      const pw = w - padL - padR;
      const ph = h - padT - padB;

      // Axes
      ctx.strokeStyle = pal.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + ph);
      ctx.lineTo(padL + pw, padT + ph);
      ctx.stroke();

      // Dashed CC-CV baseline curve (higher heat/aging — sits above optimal frontier)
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

      // Optimal SLSQP Convex Pareto Frontier (lower heat/aging for every charge duration)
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

      // Scanning optimal operating point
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
      // Base transit network edges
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

      // Highlighted optimal multimodal path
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

      // Nodes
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
          ? 'STATE-SPACE BFS + DIJKSTRA  •  7.240 DURAK  •  1 AKTARMA'
          : 'STATE-SPACE BFS + DIJKSTRA  •  7,240 STOPS  •  1 TRANSFER',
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

      if (currentSimMode === 'agents') drawAgentsMode(pal);
      else if (currentSimMode === 'pareto') drawParetoMode(pal);
      else drawGraphMode(pal);

      simTime += 0.016;
      window.requestAnimationFrame(renderSimFrame);
    }

    updateSimCaption();
    renderSimFrame();
  }

  /* Hook language switcher to also refresh simulation caption */
  const origApplyLanguage = applyLanguage;
  function applyLanguageWithSim(lang) {
    origApplyLanguage(lang);
    updateSimCaption();
  }
  if (langToggleBtn) {
    langToggleBtn.replaceWith(langToggleBtn.cloneNode(true));
    const freshLangBtn = document.getElementById('lang-toggle');
    freshLangBtn.addEventListener('click', () => {
      applyLanguageWithSim(currentLang === 'tr' ? 'en' : 'tr');
    });
  }

  /* ------------------------------------------------------------------------
     10. INITIALIZE
     ------------------------------------------------------------------------ */
  applyTheme(currentTheme);
  applyLanguageWithSim(currentLang);
  initIstanbulClock();
  initAmbientCanvas();
  initHeroLabSimulation();
})();

