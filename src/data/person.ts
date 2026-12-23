/**
 * The Ahmed Amrousy entity record — the single source of truth.
 *
 * Everything downstream reads from here: Person JSON-LD, the About page, the
 * media kit, /llms.txt, the downloadable PDF, and the chatbot's answers. One
 * record means the name, the job titles and the course names are spelled
 * identically everywhere, which is precisely what search and generative
 * engines need in order to resolve **one** entity instead of several.
 *
 * Every fact below was supplied by Ahmed. Nothing here is inferred. Anything
 * still unknown is marked TODO rather than guessed.
 */

export const person = {
  /** Canonical spelling. Never vary this string. */
  name: 'Ahmed Amrousy',
  nameAr: 'أحمد عمروسي',
  /** Every form people actually search for. Used in JSON-LD alternateName. */
  alternateNames: [
    'Eng. Ahmed Amrousy',
    'Eng Ahmed Amrousy',
    'Dr. Amrousy',
    'Dr Amrousy',
    'Ahmed Amrousy AUC',
    'أحمد عمروسي',
    'م. أحمد عمروسي',
    'الدكتور أحمد عمروسي',
  ],
  honorificPrefix: 'Eng.',
  /** One file and one description for every place that names Ahmed's photo. */
  portrait: {
    file: 'images/ahmed-amrousy-headshot.jpg',
    width: 640,
    height: 800,
    alt: {
      en: 'Eng. Ahmed Amrousy, corporate AI trainer in Egypt and founder of Menova',
      ar: 'م. أحمد عمروسي، مدرب الذكاء الاصطناعي للشركات في مصر ومؤسس مِنوفا',
    },
  },
  jobTitle: {
    en: 'Head of Marketing & PR, Nile Air · Executive Education Instructor, AUC · Founder, Menova',
    ar: 'مدير التسويق والعلاقات العامة في نايل إير · محاضر التعليم التنفيذي بالجامعة الأمريكية بالقاهرة · مؤسس مِنوفا',
  },
  tagline: {
    en: 'I teach leaders how to think with AI — not how to use it.',
    ar: 'أُعلِّم القيادات كيف تُفكِّر بالذكاء الاصطناعي — لا كيف تستخدمه.',
  },
  location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
  nationality: { en: 'Egyptian', ar: 'مصري' },

  /**
   * Roles, in the order Ahmed wants them presented:
   * AUC first, DBA second, industry third, training record fourth.
   */
  roles: [
    {
      id: 'auc',
      org: { en: 'The American University in Cairo', ar: 'الجامعة الأمريكية بالقاهرة' },
      unit: { en: 'Onsi Sawiris School of Business — Executive Education', ar: 'كلية أنسي ساويرس لإدارة الأعمال — التعليم التنفيذي' },
      title: { en: 'Executive Education Instructor', ar: 'محاضر التعليم التنفيذي' },
      url: 'https://business.aucegypt.edu/',
    },
    {
      id: 'ain-shams',
      org: { en: 'Ain Shams University', ar: 'جامعة عين شمس' },
      unit: { en: 'Doctorate of Business Administration (DBA)', ar: 'دكتوراه إدارة الأعمال المهنية' },
      title: { en: 'DBA Candidate', ar: 'باحث دكتوراه' },
      note: {
        en: 'Thesis: the Stimulus–Organism–Response (S-O-R) framework applied to sports-event sponsorship in Egypt.',
        ar: 'موضوع الأطروحة: تطبيق إطار المُثير–الكائن–الاستجابة (S-O-R) على رعاية الأحداث الرياضية في مصر.',
      },
      url: '',
    },
    {
      id: 'nile-air',
      org: { en: 'Nile Air', ar: 'نايل إير' },
      unit: { en: "Egypt's largest private airline", ar: 'أكبر شركة طيران خاصة في مصر' },
      title: { en: 'Head of Marketing & PR', ar: 'مدير التسويق والعلاقات العامة' },
      url: 'https://www.nileair.com/',
    },
    {
      id: 'menova',
      org: { en: 'Menova', ar: 'مِنوفا' },
      unit: { en: 'AI-for-Business training', ar: 'تدريب الذكاء الاصطناعي للأعمال' },
      title: { en: 'Founder', ar: 'المؤسس' },
      url: '',
    },
    {
      id: 'gesmal',
      org: { en: 'GESMAL Industries', ar: 'جيزمال إندَستريز' },
      unit: { en: 'Educational robotics', ar: 'الروبوتات التعليمية' },
      title: { en: 'Co-founder', ar: 'شريك مؤسس' },
      url: '',
    },
  ],

  education: [
    {
      degree: { en: 'DBA (candidate)', ar: 'دكتوراه إدارة الأعمال (باحث)' },
      org: { en: 'Ain Shams University', ar: 'جامعة عين شمس' },
    },
    {
      degree: { en: 'MBA', ar: 'ماجستير إدارة الأعمال' },
      org: { en: 'German University in Cairo', ar: 'الجامعة الألمانية بالقاهرة' },
    },
    {
      degree: { en: 'BSc Mechanical Engineering', ar: 'بكالوريوس الهندسة الميكانيكية' },
      org: { en: 'Cairo University', ar: 'جامعة القاهرة' },
    },
    {
      degree: { en: 'Diploma in Mechatronics', ar: 'دبلوم الميكاترونيكس' },
      org: { en: '', ar: '' },
    },
  ],

  memberships: [{ en: 'Member, Chartered Management Institute (CMI)', ar: 'عضو المعهد البريطاني للإدارة (CMI)' }],

  /** 25 years of marketing leadership, by sector. */
  industryExperience: {
    years: '25',
    sectors: [
      { en: 'Aviation', ar: 'الطيران', orgs: ['Nile Air'] },
      { en: 'FMCG', ar: 'السلع الاستهلاكية', orgs: ['Electrolux', 'Samsung', 'Cadbury Egypt'] },
      { en: 'Publishing & EdTech', ar: 'النشر والتعليم الرقمي', orgs: ['Nahdet Misr'] },
      { en: 'Manufacturing', ar: 'الصناعة', orgs: [] },
    ],
  },

  /** Headline numbers. Keep these citable — generative engines quote figures. */
  stats: [
    { value: '25', label: { en: 'years in marketing leadership', ar: 'عامًا في قيادة التسويق' } },
    { value: '65', label: { en: 'executives trained at Kahraba, across three runs', ar: 'مسؤولًا تنفيذيًا دُرِّبوا في كهرباء عبر ثلاث دفعات' } },
    { value: '4.8/5', label: { en: 'participant rating, Kahraba AI Foundation Workshop', ar: 'تقييم المشاركين في ورشة تأسيس الذكاء الاصطناعي بكهرباء' } },
    { value: '70/30', label: { en: 'hands-on to theory, every session', ar: 'تطبيق عملي مقابل نظرية في كل جلسة' } },
  ],

  /** Other public work — real signals for the name entity. */
  otherWork: {
    podcast: {
      name: 'عاش يا وحش',
      nameLatin: '3aash Ya Wa7sh',
      description: {
        en: 'A sports-transformation podcast hosted by Ahmed Amrousy. One completed season.',
        ar: 'بودكاست عن التحوّل في الرياضة يقدّمه أحمد عمروسي. موسم أول مكتمل.',
      },
    },
    sport: {
      en: 'Endurance athlete — triathlon and open-water swimming.',
      ar: 'رياضي تحمُّل — ترايثلون وسباحة المياه المفتوحة.',
    },
    /** Broadcast appearance. A verifiable third-party credential, which is
        exactly the kind of signal the entity strategy depends on. */
    television: {
      url: 'https://youtu.be/SzcTls2LhVM',
      label: {
        en: 'Guest AI expert on national television',
        ar: 'ضيف خبير في الذكاء الاصطناعي على التلفزيون',
      },
      description: {
        en: 'Ahmed Amrousy appearing as a guest AI expert on national television, discussing artificial intelligence for business audiences.',
        ar: 'ظهور أحمد عمروسي ضيفًا خبيرًا في الذكاء الاصطناعي على التلفزيون، متحدثًا عن الذكاء الاصطناعي لجمهور الأعمال.',
      },
    },
  },

  /**
   * Media-kit bios at three lengths. Journalists and AI engines both need a
   * ready-made source of truth; giving them one stops paraphrase drift.
   */
  bios: {
    en: {
      short:
        "Ahmed Amrousy is an Egyptian AI-for-Business Expert and marketing leader. He teaches Marketing Management in executive education at the American University in Cairo's Onsi Sawiris School of Business, is Head of Marketing & PR at Nile Air, and founded Menova, a corporate AI training practice based in Cairo and available across Egypt and the GCC.",
      medium:
        "Ahmed Amrousy is an Egyptian AI-for-Business Expert and marketing leader. He teaches Marketing Management in executive education at the American University in Cairo's Onsi Sawiris School of Business, is Head of Marketing & PR at Nile Air — Egypt's largest private airline — and is the founder of Menova, a corporate AI training practice based in Cairo and available across Egypt, Saudi Arabia and the UAE. A DBA candidate at Ain Shams University, he holds an MBA from the German University in Cairo and a BSc in Mechanical Engineering from Cairo University. Across 25 years he has led marketing at Electrolux, Samsung, Cadbury Egypt and Nahdet Misr. His teaching position is simple: leaders should learn to think with AI, not merely to use it.",
      long:
        "Ahmed Amrousy is an Egyptian AI-for-Business Expert and marketing leader based in Cairo. He teaches Marketing Management in executive education at the American University in Cairo's Onsi Sawiris School of Business. He is a DBA candidate at Ain Shams University, writing on the Stimulus–Organism–Response framework applied to sports-event sponsorship in Egypt. In industry he is Head of Marketing & PR at Nile Air, Egypt's largest private airline, and he has spent 25 years leading marketing across FMCG, publishing and EdTech, and manufacturing — including Electrolux, Samsung, Cadbury Egypt and Nahdet Misr. He holds an MBA from the German University in Cairo, a BSc in Mechanical Engineering from Cairo University and a diploma in Mechatronics, and is a member of the Chartered Management Institute. He has appeared as a guest AI expert on national television. He is the founder of Menova, an AI-for-Business training practice, and co-founder of GESMAL Industries, an educational robotics venture. Through Menova he has trained 65 executives at Kahraba, Egypt's largest private-sector power generation and distribution company, across three runs of a 16-hour AI Foundation Workshop rated 4.8 out of 5, followed by a separate eight-hour session on Claude Cowork and Fable 5 for the CEO and nine senior managers; companies affiliated with the Engineering Export Council of Egypt; and faculty at Cairo University's Faculty of Economics and Political Science, in partnership with Logic Consulting. His sessions are 70% hands-on and 30% theory, delivered verbally in Arabic with English slides, built on live demonstrations against real client data. He teaches two prompting frameworks of his own design, POCAB and GCSE-F, alongside SOSTAC and Playing to Win for AI strategy. He also hosts the sports-transformation podcast عاش يا وحش and competes in triathlon and open-water swimming.",
    },
    ar: {
      short:
        'أحمد عمروسي خبير مصري في الذكاء الاصطناعي للأعمال وقيادي تسويقي. يُدرِّس إدارة التسويق في التعليم التنفيذي بكلية أنسي ساويرس لإدارة الأعمال بالجامعة الأمريكية بالقاهرة، ويشغل منصب مدير التسويق والعلاقات العامة في نايل إير، وأسَّس مِنوفا (Menova) لتدريب الشركات على الذكاء الاصطناعي، ومقرها القاهرة وتغطي مصر والخليج.',
      medium:
        'أحمد عمروسي خبير مصري في الذكاء الاصطناعي للأعمال وقيادي تسويقي. يُدرِّس إدارة التسويق في التعليم التنفيذي بكلية أنسي ساويرس لإدارة الأعمال بالجامعة الأمريكية بالقاهرة، ويشغل منصب مدير التسويق والعلاقات العامة في نايل إير — أكبر شركة طيران خاصة في مصر — وهو مؤسس مِنوفا (Menova) لتدريب الشركات على الذكاء الاصطناعي، ومقرها القاهرة وتغطي مصر والسعودية والإمارات. باحث دكتوراه إدارة الأعمال بجامعة عين شمس، حاصل على ماجستير إدارة الأعمال من الجامعة الألمانية بالقاهرة وبكالوريوس الهندسة الميكانيكية من جامعة القاهرة. قاد التسويق على مدى 25 عامًا في إلكترولوكس وسامسونج وكادبوري مصر ونهضة مصر. وموقفه من التدريب واضح: على القيادات أن تتعلَّم التفكير بالذكاء الاصطناعي لا مجرد استخدامه.',
      long:
        'أحمد عمروسي خبير مصري في الذكاء الاصطناعي للأعمال وقيادي تسويقي، مقره القاهرة. يُدرِّس في التعليم التنفيذي بكلية أنسي ساويرس لإدارة الأعمال بالجامعة الأمريكية بالقاهرة، حيث يُدرِّس إدارة التسويق في التعليم التنفيذي. وهو باحث دكتوراه إدارة الأعمال بجامعة عين شمس، وأطروحته عن تطبيق إطار المُثير–الكائن–الاستجابة على رعاية الأحداث الرياضية في مصر. وعلى الجانب المهني يشغل منصب مدير التسويق والعلاقات العامة في نايل إير، أكبر شركة طيران خاصة في مصر، بعد 25 عامًا في قيادة التسويق عبر قطاعات السلع الاستهلاكية والنشر والتعليم الرقمي والصناعة — من إلكترولوكس وسامسونج إلى كادبوري مصر ونهضة مصر. حاصل على ماجستير إدارة الأعمال من الجامعة الألمانية بالقاهرة، وبكالوريوس الهندسة الميكانيكية من جامعة القاهرة، ودبلوم الميكاترونيكس، وعضو بالمعهد البريطاني للإدارة. وظهر ضيفًا خبيرًا في الذكاء الاصطناعي على التلفزيون. أسَّس مِنوفا (Menova) لتدريب الشركات على الذكاء الاصطناعي، وشارك في تأسيس جيزمال إندَستريز للروبوتات التعليمية. ومن خلال مِنوفا درَّب 65 تنفيذيًا في «كهرباء»، أكبر شركة خاصة لتوليد وتوزيع الكهرباء في مصر، عبر ثلاث دفعات من ورشة تأسيس الذكاء الاصطناعي (16 ساعة) بتقييم 4.8 من 5، تلتها جلسة منفصلة من ثماني ساعات عن Claude Cowork وFable 5 للرئيس التنفيذي وتسعة من كبار المديرين؛ وشركات أعضاء المجلس التصديري للصناعات الهندسية؛ وأعضاء هيئة التدريس بكلية الاقتصاد والعلوم السياسية بجامعة القاهرة بالشراكة مع لوجيك كونسلتنج. جلساته 70% تطبيق عملي و30% نظرية، تُقدَّم شفهيًا بالعربية بشرائح إنجليزية، وتقوم على عروض حية على بيانات حقيقية. يُدرِّس إطارَين للتوجيه من تصميمه هما POCAB وGCSE-F، إلى جانب SOSTAC وPlaying to Win لبناء استراتيجية الذكاء الاصطناعي. كما يقدّم بودكاست «عاش يا وحش» عن التحوّل في الرياضة، ويمارس الترايثلون وسباحة المياه المفتوحة.',
    },
  },

  /**
   * Press coverage of Nile Air — the airline where Ahmed is Head of Marketing
   * & PR — from the El Alamein International Air Show (EIAS 2026).
   *
   * One story, carried by three national outlets. The articles report on the
   * company, not on Ahmed personally, so they are presented here as the work
   * of the function he leads rather than as personal press. Nothing here is
   * claimed in Person JSON-LD for that reason.
   *
   * Headlines are Arabic in the original; the English strings are translations
   * and the cards say so, so an English reader knows what they are clicking.
   */
  press: {
    event: {
      en: 'El Alamein International Air Show (EIAS 2026)',
      ar: 'معرض العلمين الدولي للطيران (EIAS 2026)',
    },
    items: [
      {
        url: 'https://gate.ahram.org.eg/News/5924741.aspx',
        publisher: { en: 'Ahram Gate', ar: 'بوابة الأهرام' },
        logo: 'images/press/ahram-gate.png',
        logoWidth: 158,
        logoHeight: 96,
        image: 'images/press/nile-air-eias-ahram.webp',
        date: '2026-09-10',
        headline: {
          en: 'Civil Aviation Minister visits the Nile Air stand and hears its expansion plans',
          ar: 'وزير الطيران المدني يزور جناح النيل للطيران ويستمع لخططها التوسعية',
        },
        alt: {
          en: 'Dr Sameh El-Hefny, Minister of Civil Aviation, being briefed at the Nile Air stand at the El Alamein International Air Show.',
          ar: 'الدكتور سامح الحفني وزير الطيران المدني خلال زيارته جناح النيل للطيران بمعرض العلمين الدولي للطيران.',
        },
        caption: {
          en: 'Ahmed Amrousy with Dr Sameh El-Hefny, Minister of Civil Aviation, at the Nile Air stand.',
          ar: 'أحمد عمروسي مع الدكتور سامح الحفني، وزير الطيران المدني، في جناح النيل للطيران.',
        },
      },
      {
        url: 'https://www.sada-elarab.com/818989',
        publisher: { en: 'Sada El-Arab', ar: 'صدى العرب' },
        logo: 'images/press/sada-elarab.png',
        logoWidth: 129,
        logoHeight: 96,
        image: 'images/press/nile-air-eias-sada.webp',
        date: '2026-09-11',
        headline: {
          en: 'Nile Air presents its expansion plans and signs strategic agreements at the El Alamein International Air Show',
          ar: '«النيل للطيران» تستعرض خططها التوسعية وتُبرم اتفاقيات استراتيجية في معرض العلمين الدولي',
        },
        alt: {
          en: 'The Minister of Civil Aviation at the Nile Air stand during the El Alamein International Air Show.',
          ar: 'وزير الطيران المدني في جناح النيل للطيران خلال معرض العلمين الدولي للطيران.',
        },
        caption: {
          en: 'Ahmed Amrousy at the Nile Air stand during the Minister of Civil Aviation’s visit.',
          ar: 'أحمد عمروسي في جناح النيل للطيران خلال زيارة وزير الطيران المدني.',
        },
      },
      {
        url: 'https://m.gomhuriaonline.com/Gomhuria/1794868.html',
        publisher: { en: 'Al-Gomhuria Gate', ar: 'بوابة الجمهورية' },
        logo: 'images/press/gomhuria.png',
        logoWidth: 205,
        logoHeight: 96,
        image: 'images/press/nile-air-eias-gomhuria.webp',
        date: '2026-09-11',
        headline: {
          en: 'Nile Air presents its expansion plans and signs strategic agreements',
          ar: 'النيل للطيران تستعرض خططها التوسعية وتُبرم اتفاقيات استراتيجية',
        },
        alt: {
          en: 'Nile Air leadership with officials at the airline’s stand during the El Alamein International Air Show.',
          ar: 'قيادات النيل للطيران مع المسؤولين في جناح الشركة بمعرض العلمين الدولي للطيران.',
        },
        caption: {
          en: 'Ahmed Amrousy (centre) with the Minister of Civil Aviation and Nile Air leadership.',
          ar: 'أحمد عمروسي (في الوسط) مع وزير الطيران المدني وقيادات النيل للطيران.',
        },
      },
    ],
  },

  /** Approved titles for press use — stops publications inventing their own. */
  approvedTitles: {
    en: [
      'Eng. Ahmed Amrousy — Founder, Menova',
      'Ahmed Amrousy — Executive Education Instructor, AUC School of Business',
      'Ahmed Amrousy — Head of Marketing & PR, Nile Air',
      'Ahmed Amrousy — AI-for-Business Expert',
    ],
    ar: [
      'م. أحمد عمروسي — مؤسس مِنوفا',
      'أحمد عمروسي — محاضر التعليم التنفيذي بالجامعة الأمريكية بالقاهرة',
      'أحمد عمروسي — مدير التسويق والعلاقات العامة، نايل إير',
      'أحمد عمروسي — خبير الذكاء الاصطناعي للأعمال',
    ],
  },
} as const;

/**
 * Official AUC Executive Education instructor badges — issued by the Onsi
 * Sawiris School of Business. Displayed under the portrait on the About page
 * and home hero. Files supplied by AUC; do not redraw or restyle them.
 */
export const badges = [
  {
    file: 'images/badges/auc-instructor-2024-2025.webp',
    width: 280,
    height: 250,
    alt: {
      en: 'AUC School of Business — Executive Education Instructor badge, 2024–25',
      ar: 'شارة محاضر التعليم التنفيذي بكلية إدارة الأعمال بالجامعة الأمريكية بالقاهرة 2024–25',
    },
  },
  {
    file: 'images/badges/auc-instructor-2025-2026.webp',
    width: 172,
    height: 146,
    alt: {
      en: 'AUC School of Business — Executive Education Instructor badge, 2025–26',
      ar: 'شارة محاضر التعليم التنفيذي بكلية إدارة الأعمال بالجامعة الأمريكية بالقاهرة 2025–26',
    },
  },
] as const;

/**
 * Logo wall. `file` points at a placeholder SVG that ships with the repo —
 * drop a real logo at the same path and it appears automatically.
 * See public/images/README.md for exact sizes. Never add a logo Ahmed has not
 * actually worked with.
 */
export const logoWall = [
  { name: 'Orange Egypt', file: 'images/logos/orange.svg' },
  { name: 'PDC Group', file: 'images/logos/pdc-group.png' },
  { name: 'Azhar Dream', file: 'images/logos/azhar-dream.png' },
  { name: 'Vodafone', file: 'images/logos/vodafone.svg' },
  { name: 'Kahraba', file: 'images/logos/kahraba.png' },
  { name: 'USAID', file: 'images/logos/usaid.png' },
  { name: 'The American University in Cairo — School of Business', file: 'images/logos/auc.png' },
  { name: 'Cairo University', file: 'images/logos/cairo-university.png' },
  { name: 'Engineering Export Council of Egypt', file: 'images/logos/eece.png' },
  { name: 'British University in Egypt', file: 'images/logos/bue.png' },
  { name: 'Nile University', file: 'images/logos/nile-university.png' },
  { name: 'Arab Academy for Science, Technology & Maritime Transport', file: 'images/logos/arab-academy.png' },
  { name: 'Logic Consulting', file: 'images/logos/logic-consulting.png' },
  { name: 'TRAIN', file: 'images/logos/train.png' },
] as const;

/** Frameworks Ahmed teaches. Referenced by /method/ and by course pages. */
export const frameworks = {
  pocab: {
    acronym: 'POCAB',
    expansion: 'Persona · Objective · Context · Audience · Boundaries',
    expansionAr: 'الشخصية · الهدف · السياق · الجمهور · الحدود',
    use: {
      en: 'Structures a single prompt so the model behaves like a named expert working to a defined brief.',
      ar: 'يُبنى به الأمر الواحد بحيث يتصرف النموذج كخبير محدَّد يعمل وفق إحاطة واضحة.',
    },
    parts: [
      { letter: 'P', term: { en: 'Persona', ar: 'الشخصية' }, q: { en: 'Who should the model be?', ar: 'مَن يكون النموذج؟' } },
      { letter: 'O', term: { en: 'Objective', ar: 'الهدف' }, q: { en: 'What decision does this serve?', ar: 'أي قرار يخدمه هذا؟' } },
      { letter: 'C', term: { en: 'Context', ar: 'السياق' }, q: { en: 'What does it need to know first?', ar: 'ما الذي يجب أن يعرفه أولًا؟' } },
      { letter: 'A', term: { en: 'Audience', ar: 'الجمهور' }, q: { en: 'Who reads the output?', ar: 'مَن سيقرأ المُخرَج؟' } },
      { letter: 'B', term: { en: 'Boundaries', ar: 'الحدود' }, q: { en: 'What is off-limits?', ar: 'ما الممنوع؟' } },
    ],
  },
  gcsef: {
    acronym: 'GCSE-F',
    expansion: 'Goal · Context · Source · Expectations · Format',
    expansionAr: 'الهدف · السياق · المصدر · التوقعات · الصيغة',
    use: {
      en: 'Structures work over documents and data — the model must answer from a named source, not from memory.',
      ar: 'يُبنى به العمل على المستندات والبيانات — على النموذج أن يُجيب من مصدر محدَّد لا من ذاكرته.',
    },
    parts: [
      { letter: 'G', term: { en: 'Goal', ar: 'الهدف' }, q: { en: 'What must be produced?', ar: 'ما المطلوب إنتاجه؟' } },
      { letter: 'C', term: { en: 'Context', ar: 'السياق' }, q: { en: 'What situation surrounds it?', ar: 'ما الوضع المحيط به؟' } },
      { letter: 'S', term: { en: 'Source', ar: 'المصدر' }, q: { en: 'Which documents are authoritative?', ar: 'أي المستندات مرجعية؟' } },
      { letter: 'E', term: { en: 'Expectations', ar: 'التوقعات' }, q: { en: 'What does good look like?', ar: 'كيف يبدو المُخرَج الجيد؟' } },
      { letter: 'F', term: { en: 'Format', ar: 'الصيغة' }, q: { en: 'How should it be laid out?', ar: 'كيف يُعرَض؟' } },
    ],
  },
} as const;

/** Advanced prompting techniques taught in the executive and strategy programmes. */
export const promptingTechniques = [
  { en: 'Chain-of-thought', ar: 'سلسلة التفكير' },
  { en: 'Chain-of-verification', ar: 'سلسلة التحقق' },
  { en: 'Self-critique', ar: 'النقد الذاتي' },
  { en: 'Tree-of-thoughts', ar: 'شجرة الأفكار' },
  { en: 'Expert-panel', ar: 'لجنة الخبراء' },
] as const;

/** Tools demonstrated live in sessions. */
export const tools = [
  { name: 'Claude', detail: { en: 'chat, Cowork and Fable 5', ar: 'المحادثة وCowork وFable 5' } },
  { name: 'Microsoft Copilot', detail: { en: 'inside Microsoft 365', ar: 'داخل مايكروسوفت 365' } },
  { name: 'NotebookLM / Gemini Notebook', detail: { en: 'source-grounded research', ar: 'بحث مُستنِد إلى مصادر' } },
  { name: 'ChatGPT', detail: { en: 'general reasoning and agents', ar: 'الاستدلال العام والوكلاء' } },
] as const;
