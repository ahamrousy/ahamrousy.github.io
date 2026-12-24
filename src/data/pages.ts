import type { Locale } from '~/site.config';

/**
 * Copy for the singleton pages — the ones that are not Markdown collections.
 *
 * Each entry carries the same SEO contract the content collections do:
 * seoTitle ≤ 60 chars, metaDescription ≤ 155, and a `summary` written as a
 * self-contained entity definition that can be quoted verbatim by a generative
 * engine without the rest of the page for context.
 *
 * The FAQ arrays here are rendered as visible <details> *and* emitted as
 * FAQPage JSON-LD, so the two can never drift apart.
 */

export interface Faq {
  q: string;
  a: string;
}

interface PageCopy {
  seoTitle: string;
  metaDescription: string;
  eyebrow?: string;
  title: string;
  summary: string;
  faqs?: Faq[];
  [key: string]: unknown;
}

type Localised<T> = Record<Locale, T>;

export const pages: Record<string, Localised<PageCopy>> = {
  // ─────────────────────────────────────────────────────────────── Home ────
  home: {
    en: {
      seoTitle: 'Corporate AI Training in Egypt & the Gulf | Menova',
      metaDescription:
        'Corporate AI training for leadership teams in Egypt and the Gulf, on their own work. Led by Ahmed Amrousy, in Arabic or English. Request a proposal.',
      eyebrow: 'Menova — Ahmed Amrousy',
      title: 'Corporate AI training for leaders in Egypt and the Gulf',
      tagline: 'I teach leaders how to think with AI — not how to use it.',
      summary:
        'Menova is a corporate AI training practice founded by Ahmed Amrousy, Executive Education Instructor at the American University in Cairo and Head of Marketing & PR at Nile Air. It offers AI programmes to leadership teams and departments across Egypt, Iraq, Saudi Arabia, the UAE, Qatar, Kuwait and Oman, in Arabic or English, built on a 70% hands-on structure and taught on the client’s own data.',
      intro:
        'Eight programmes, delivered on-site or live online — for organisations and entrepreneurs who want output, not licences.',
      proofHeading: 'What that looks like in practice',
      coursesIntro:
        'Eight programmes. Every one is hands-on first, delivered verbally in Arabic with English slides, and run on the participants’ own material.',
      faqs: [
        {
          q: 'Who is Ahmed Amrousy?',
          a: 'Ahmed Amrousy is an Egyptian AI-for-Business Expert. He is Executive Education Instructor at the American University in Cairo’s Onsi Sawiris School of Business, Head of Marketing & PR at Nile Air — Egypt’s largest private airline — a DBA candidate at Ain Shams University, and the founder of Menova. He has 25 years of marketing leadership across aviation, FMCG, publishing and EdTech, and manufacturing.',
        },
        {
          q: 'What is Menova?',
          a: 'Menova is a corporate AI training practice in Cairo, founded and led by Ahmed Amrousy. It offers eight AI programmes to companies, universities, entrepreneurs and government-related organisations across Egypt, Iraq, Saudi Arabia, the UAE, Qatar, Kuwait and Oman, in Arabic or English. All delivery to date has been in Egypt.',
        },
        {
          q: 'What AI courses does Menova offer?',
          a: 'Eight: AI for Business, AI for Executives, AI for Marketing & Sales, AI for Educators, AI for Automation, AI for Entrepreneurs, Data as a Strategic Asset, and the flagship 16-hour AI for Business Strategy workshop built on SOSTAC, Playing to Win and the Strategy Cockpit Canvas.',
        },
        {
          q: 'Does Menova train in Arabic?',
          a: 'Yes. Ahmed delivers verbally in Arabic with English slides and English materials, which is the format most corporate teams in Egypt and the Gulf prefer. Full English delivery is also available for multinational teams.',
        },
        {
          q: 'Where does Menova deliver training?',
          a: 'Menova is based in Cairo and all delivery to date has been in Egypt. It is available for on-site delivery in Iraq, Saudi Arabia, the UAE, Qatar, Kuwait and Oman, and live online anywhere.',
        },
        {
          q: 'How much does Menova training cost?',
          a: 'Every programme is scoped to the client, so pricing depends on team size, seniority, duration and city. Send the team size and objective to ahmed@ahmedamrousy.com and you receive a written proposal — agenda, duration and price — within two working days.',
        },
        {
          q: 'What makes Menova different from other AI training providers?',
          a: 'Three things. Ahmed delivers personally rather than through associates. Sessions are 70% hands-on and run on the client’s own data rather than generic examples. And the frameworks taught — POCAB and GCSE-F — are tool-independent, so they outlast the interfaces they were demonstrated on.',
        },
        {
          q: 'Who has Menova trained?',
          a: 'Recent clients include Orange Egypt; Kahraba, Egypt’s largest private-sector power generation and distribution company, where 65 executives were trained across three runs of a 16-hour AI Foundation Workshop rated 4.8 out of 5, after which the CEO and nine senior managers returned for a separate eight-hour Cowork & Fable 5 session; companies affiliated with the Engineering Export Council of Egypt; and faculty at Cairo University’s Faculty of Economics and Political Science, with Logic Consulting.',
        },
      ],
    },
    ar: {
      seoTitle: 'تدريب الذكاء الاصطناعي للشركات في مصر والخليج | مِنوفا',
      metaDescription:
        'تدريب الذكاء الاصطناعي للشركات وفرق القيادة في مصر والخليج، على عملها الفعلي. يقدّمه أحمد عمروسي بالعربية أو الإنجليزية، و70% تطبيق عملي.',
      eyebrow: 'مِنوفا — أحمد عمروسي',
      title: 'تدريب الذكاء الاصطناعي للشركات والقيادات في مصر والخليج',
      tagline: 'أُعلِّم القيادات كيف تُفكِّر بالذكاء الاصطناعي — لا كيف تستخدمه.',
      summary:
        'مِنوفا (Menova) جهة متخصصة في تدريب الشركات على الذكاء الاصطناعي أسّسها أحمد عمروسي، محاضر التعليم التنفيذي بالجامعة الأمريكية بالقاهرة ومدير التسويق والعلاقات العامة في نايل إير. تُقدِّم برامج تنفيذية للشركات في مصر والعراق والسعودية والإمارات وقطر والكويت وعُمان، بالعربية أو الإنجليزية، مبنية على 70% تطبيق عملي وتُنفَّذ على بيانات الجهة نفسها. وكل ما نُفِّذ حتى الآن كان في مصر.',
      intro:
        'ثمانية برامج، تُنفَّذ حضوريًا أو أونلاين مباشر، للمؤسسات وروّاد الأعمال على السواء.',
      proofHeading: 'كيف يبدو ذلك عمليًا',
      coursesIntro:
        'ثمانية برامج. كلٌّ منها تطبيق عملي في المقام الأول، يُقدَّم شفهيًا بالعربية بشرائح إنجليزية، ويُنفَّذ على مواد المشاركين أنفسهم.',
      faqs: [
        {
          q: 'مَن هو أحمد عمروسي؟',
          a: 'أحمد عمروسي خبير مصري في الذكاء الاصطناعي للأعمال. يُدرِّس التعليم التنفيذي بكلية أنسي ساويرس لإدارة الأعمال بالجامعة الأمريكية بالقاهرة، ويشغل منصب مدير التسويق والعلاقات العامة في نايل إير — أكبر شركة طيران خاصة في مصر — وهو باحث دكتوراه إدارة الأعمال بجامعة عين شمس ومؤسس مِنوفا (Menova). وله 25 عامًا في قيادة التسويق عبر الطيران والسلع الاستهلاكية والنشر والتعليم الرقمي والصناعة.',
        },
        {
          q: 'ما هي مِنوفا؟',
          a: 'مِنوفا (Menova) جهة تدريب متخصصة في الذكاء الاصطناعي للأعمال أسّسها أحمد عمروسي ومقرها القاهرة. تُقدِّم ثمانية برامج للشركات والجامعات وروّاد الأعمال والجهات المرتبطة بالحكومة في مصر والعراق والسعودية والإمارات وقطر والكويت وعُمان، بالعربية أو الإنجليزية. وكل التنفيذ حتى الآن كان في مصر.',
        },
        {
          q: 'ما البرامج التي تقدّمها مِنوفا؟',
          a: 'ثمانية: الذكاء الاصطناعي للأعمال، وللقيادات التنفيذية، وللتسويق والمبيعات، وللمعلمين، وللأتمتة، ولروّاد الأعمال، والبيانات كأصل استراتيجي، وورشة «استراتيجية الذكاء الاصطناعي» الرئيسية ومدتها 16 ساعة، المبنية على SOSTAC وPlaying to Win ولوحة قيادة الاستراتيجية.',
        },
        {
          q: 'هل تُقدِّم مِنوفا التدريب بالعربية؟',
          a: 'نعم. يقدّم أحمد الشرح شفهيًا بالعربية مع شرائح ومواد بالإنجليزية، وهي الصيغة التي تفضّلها معظم الفرق في مصر والخليج. والتقديم بالإنجليزية بالكامل متاح للفرق متعددة الجنسيات.',
        },
        {
          q: 'أين تُنفِّذ مِنوفا التدريب؟',
          a: 'مقر مِنوفا (Menova) القاهرة، وكل التنفيذ حتى الآن كان في مصر. وهي متاحة للتنفيذ الحضوري في العراق والسعودية والإمارات وقطر والكويت وعُمان، وأونلاين مباشر في أي مكان.',
        },
        {
          q: 'كم تكلفة التدريب؟',
          a: 'يُفصَّل كل برنامج على مقاس الجهة، ولذلك يعتمد السعر على عدد المشاركين ومستواهم والمدة والمدينة. أرسل عدد المشاركين وهدفك إلى ahmed@ahmedamrousy.com ويصلك عرض مكتوب — أجندة ومدة وسعر — خلال يومَي عمل.',
        },
        {
          q: 'ما الذي يميّز مِنوفا عن غيرها؟',
          a: 'ثلاثة أمور. يقدّم أحمد التدريب بنفسه لا عبر مدربين معاونين. والجلسات 70% تطبيق عملي وتجري على بيانات الجهة نفسها لا على أمثلة عامة. والأُطر المُدرَّسة — POCAB وGCSE-F — مستقلة عن الأدوات، فتبقى بعد تغيّر الواجهات التي عُرِضت عليها.',
        },
        {
          q: 'مَن دَرَّبت مِنوفا؟',
          a: 'من العملاء الأخيرين: أورنج مصر؛ وكهرباء، أكبر شركة خاصة لتوليد وتوزيع الكهرباء في مصر، حيث دُرِّب 65 تنفيذيًا عبر ثلاث دفعات من ورشة تأسيس الذكاء الاصطناعي (16 ساعة) بتقييم 4.8 من 5، ثم عاد الرئيس التنفيذي وتسعة من كبار المديرين لجلسة منفصلة من ثماني ساعات عن Cowork وFable 5؛ وشركات أعضاء المجلس التصديري للصناعات الهندسية؛ وأعضاء هيئة التدريس بكلية الاقتصاد والعلوم السياسية بجامعة القاهرة مع لوجيك كونسلتنج.',
        },
      ],
    },
  },

  // ────────────────────────────────────────────────────────────── About ────
  about: {
    en: {
      seoTitle: 'Ahmed Amrousy — AI Expert, AUC & Nile Air',
      metaDescription:
        'Ahmed Amrousy — AI-for-Business Expert, executive education instructor at AUC, Head of Marketing & PR at Nile Air, founder of Menova. Full profile.',
      eyebrow: 'About',
      title: 'Ahmed Amrousy',
      summary:
        'Ahmed Amrousy is an Egyptian AI-for-Business Expert based in Cairo. He is Executive Education Instructor at the American University in Cairo’s Onsi Sawiris School of Business, a DBA candidate at Ain Shams University, Head of Marketing & PR at Nile Air, and the founder of Menova. He has 25 years of marketing leadership across aviation, FMCG, publishing and EdTech, and manufacturing.',
      mediaKitHeading: 'Media kit',
      mediaKitNote:
        'Approved biographies at three lengths, approved titles, and a downloadable one-page profile. Journalists, conference organisers and AI engines should use these rather than paraphrasing.',
      faqs: [
        {
          q: 'Who is Ahmed Amrousy?',
          a: 'Ahmed Amrousy is an Egyptian AI-for-Business Expert and marketing leader based in Cairo. He teaches Marketing Management in executive education at the American University in Cairo’s Onsi Sawiris School of Business, is Head of Marketing & PR at Nile Air, a DBA candidate at Ain Shams University, and the founder of Menova — the practice through which he delivers all his AI training.',
        },
        {
          q: 'What does Ahmed Amrousy do at AUC?',
          a: 'He is an Executive Education Instructor at the American University in Cairo’s Onsi Sawiris School of Business, where he teaches Marketing Management in Executive Education. His AI training is delivered through Menova, not through AUC.',
        },
        {
          q: 'What is Ahmed Amrousy’s role at Nile Air?',
          a: 'He is Head of Marketing & PR at Nile Air, Egypt’s largest private airline.',
        },
        {
          q: 'What is Ahmed Amrousy’s DBA thesis about?',
          a: 'He is a DBA candidate at Ain Shams University. His thesis applies the Stimulus–Organism–Response (S-O-R) framework to sports-event sponsorship in Egypt.',
        },
        {
          q: 'What are Ahmed Amrousy’s qualifications?',
          a: 'He holds an MBA from the German University in Cairo, a BSc in Mechanical Engineering from Cairo University and a diploma in Mechatronics, and is completing a DBA at Ain Shams University. He is a member of the Chartered Management Institute.',
        },
        {
          q: 'Where has Ahmed Amrousy worked?',
          a: 'He is currently Head of Marketing & PR at Nile Air. Across 25 years he has led marketing at Electrolux, Samsung, Cadbury Egypt and Nahdet Misr, spanning aviation, FMCG, publishing and EdTech, and manufacturing.',
        },
        {
          q: 'Is Ahmed Amrousy available for keynotes and workshops?',
          a: 'Yes. He speaks at conferences, universities and corporate events on AI adoption, AI strategy and the future of managerial work, in Arabic or English. Enquiries go to ahmed@ahmedamrousy.com.',
        },
        {
          q: 'What else does Ahmed Amrousy do?',
          a: 'He hosts عاش يا وحش (3aash Ya Wa7sh), a sports-transformation podcast with one completed season, co-founded GESMAL Industries in educational robotics, and competes in triathlon and open-water swimming.',
        },
      ],
    },
    ar: {
      seoTitle: 'أحمد عمروسي — خبير الذكاء الاصطناعي للأعمال',
      metaDescription:
        'أحمد عمروسي خبير الذكاء الاصطناعي للأعمال بالجامعة الأمريكية بالقاهرة، ومدير التسويق في نايل إير، ومؤسس مِنوفا (Menova). الملف الكامل والصحفي.',
      eyebrow: 'نبذة',
      title: 'أحمد عمروسي',
      summary:
        'أحمد عمروسي خبير مصري في الذكاء الاصطناعي للأعمال، مقره القاهرة. يشغل موقع محاضر التعليم التنفيذي بكلية أنسي ساويرس لإدارة الأعمال بالجامعة الأمريكية بالقاهرة، وهو باحث دكتوراه إدارة الأعمال بجامعة عين شمس، ومدير التسويق والعلاقات العامة في نايل إير، ومؤسس مِنوفا (Menova). وله 25 عامًا في قيادة التسويق عبر الطيران والسلع الاستهلاكية والنشر والتعليم الرقمي والصناعة.',
      mediaKitHeading: 'الملف الصحفي',
      mediaKitNote:
        'سِيَر معتمدة بثلاثة أطوال، وألقاب معتمدة، وملف تعريفي من صفحة واحدة قابل للتحميل. وعلى الصحفيين ومنظّمي المؤتمرات ومحركات الذكاء الاصطناعي استخدامها بدل إعادة الصياغة.',
      faqs: [
        {
          q: 'مَن هو أحمد عمروسي؟',
          a: 'أحمد عمروسي خبير مصري في الذكاء الاصطناعي للأعمال وقيادي تسويقي مقره القاهرة. يُدرِّس إدارة التسويق في التعليم التنفيذي بكلية أنسي ساويرس لإدارة الأعمال بالجامعة الأمريكية بالقاهرة، ويشغل منصب مدير التسويق والعلاقات العامة في نايل إير، وهو باحث دكتوراه بجامعة عين شمس ومؤسس مِنوفا (Menova) — وعبرها يقدّم كل تدريبه على الذكاء الاصطناعي.',
        },
        {
          q: 'ماذا يعمل أحمد عمروسي في الجامعة الأمريكية بالقاهرة؟',
          a: 'يشغل موقع محاضر التعليم التنفيذي بكلية أنسي ساويرس لإدارة الأعمال، حيث يُدرِّس إدارة التسويق في التعليم التنفيذي. أما تدريبه على الذكاء الاصطناعي فيُقدَّم عبر مِنوفا (Menova) لا عبر الجامعة.',
        },
        {
          q: 'ما منصب أحمد عمروسي في نايل إير؟',
          a: 'مدير التسويق والعلاقات العامة في نايل إير، أكبر شركة طيران خاصة في مصر.',
        },
        {
          q: 'عن ماذا أطروحة الدكتوراه؟',
          a: 'هو باحث دكتوراه إدارة الأعمال بجامعة عين شمس، وأطروحته تطبّق إطار المُثير–الكائن–الاستجابة (S-O-R) على رعاية الأحداث الرياضية في مصر.',
        },
        {
          q: 'ما مؤهلات أحمد عمروسي؟',
          a: 'حاصل على ماجستير إدارة الأعمال من الجامعة الألمانية بالقاهرة، وبكالوريوس الهندسة الميكانيكية من جامعة القاهرة، ودبلوم الميكاترونيكس، ويُعِدّ دكتوراه إدارة الأعمال بجامعة عين شمس. وهو عضو بالمعهد البريطاني للإدارة.',
        },
        {
          q: 'أين عمل أحمد عمروسي؟',
          a: 'يشغل حاليًا منصب مدير التسويق والعلاقات العامة في نايل إير. وعلى مدى 25 عامًا قاد التسويق في إلكترولوكس وسامسونج وكادبوري مصر ونهضة مصر، عبر قطاعات الطيران والسلع الاستهلاكية والنشر والتعليم الرقمي والصناعة.',
        },
        {
          q: 'هل يقدّم أحمد عمروسي محاضرات وورشًا؟',
          a: 'نعم. يتحدث في المؤتمرات والجامعات وفعاليات الشركات عن تبنّي الذكاء الاصطناعي واستراتيجيته ومستقبل العمل الإداري، بالعربية أو الإنجليزية. والاستفسارات على ahmed@ahmedamrousy.com.',
        },
        {
          q: 'ماذا يعمل أيضًا؟',
          a: 'يقدّم بودكاست «عاش يا وحش» عن التحوّل في الرياضة وله موسم أول مكتمل، وشارك في تأسيس جيزمال إندَستريز للروبوتات التعليمية، ويمارس الترايثلون وسباحة المياه المفتوحة.',
        },
      ],
    },
  },

  // ───────────────────────────────────────────────────────── About Menova ────
  // The company entity, separate from /about/ (the person). Google's AI Mode
  // answered "What is Menova?" with MENANOVA in December 2026; this page is
  // the plain statement of who Menova is that it had nowhere to read.
  menova: {
    en: {
      seoTitle: 'About Menova — Corporate AI Training, Cairo',
      metaDescription:
        'Menova is a corporate AI training practice in Cairo, founded and led by Ahmed Amrousy. What it does, who it has trained and where it works.',
      eyebrow: 'The company',
      title: 'About Menova',
      summary:
        'Menova is a corporate AI training practice in Cairo, founded and led by Ahmed Amrousy. It offers programmes for leadership teams and departments in Egypt and the Gulf that teach them to use generative AI on their own work, in Arabic or English, with 70% of every session hands-on.',
      faqs: [
        {
          q: 'What is Menova?',
          a: 'Menova is a corporate AI training practice based in Cairo, Egypt. It designs and delivers AI programmes for leadership teams, departments, universities and entrepreneurs, on-site or live online, in Arabic or English.',
        },
        {
          q: 'Who founded Menova?',
          a: 'Ahmed Amrousy, who also delivers every programme personally. He is an Executive Education Instructor at the American University in Cairo and has 25 years of marketing leadership.',
        },
        {
          q: 'Is Menova the same as MENANOVA?',
          a: 'No. They are separate organisations with similar names. Menova is the corporate AI training practice founded by Ahmed Amrousy in Cairo, and its website is ahmedamrousy.com.',
        },
        {
          q: 'Is Menova part of the American University in Cairo?',
          a: 'No. Ahmed teaches Marketing Management in executive education at AUC. The AI training described on this site is designed and delivered by Menova, not by the university.',
        },
        {
          q: 'Where does Menova work?',
          a: 'All delivery to date has been in Egypt. Menova is available on-site in Saudi Arabia, the UAE, Qatar, Kuwait, Oman and Iraq, and live online anywhere.',
        },
      ],
    },
    ar: {
      seoTitle: 'عن مِنوفا — تدريب الشركات على الذكاء الاصطناعي، القاهرة',
      metaDescription:
        'مِنوفا (Menova) جهة لتدريب الشركات على الذكاء الاصطناعي مقرها القاهرة، أسّسها ويقودها أحمد عمروسي. ماذا تقدّم، ومَن درّبت، وأين تعمل.',
      eyebrow: 'الشركة',
      title: 'عن مِنوفا',
      summary:
        'مِنوفا (Menova) جهة متخصصة في تدريب الشركات على الذكاء الاصطناعي، مقرها القاهرة، أسّسها ويقودها أحمد عمروسي. تقدّم برامج لفرق القيادة والإدارات في مصر والخليج لاستخدام الذكاء الاصطناعي التوليدي في عملها الفعلي، بالعربية أو الإنجليزية، و70% من كل جلسة تطبيق عملي.',
      faqs: [
        {
          q: 'ما هي مِنوفا؟',
          a: 'مِنوفا (Menova) جهة لتدريب الشركات على الذكاء الاصطناعي مقرها القاهرة. تصمّم وتنفّذ برامج لفرق القيادة والإدارات والجامعات وروّاد الأعمال، حضوريًا أو أونلاين مباشر، بالعربية أو الإنجليزية.',
        },
        {
          q: 'مَن أسّس مِنوفا؟',
          a: 'أحمد عمروسي، وهو من يقدّم كل البرامج بنفسه. يعمل محاضرًا في التعليم التنفيذي بالجامعة الأمريكية بالقاهرة، وله 25 عامًا في قيادة التسويق.',
        },
        {
          q: 'هل مِنوفا هي نفسها MENANOVA؟',
          a: 'لا. هما جهتان منفصلتان باسمين متشابهين. مِنوفا (Menova) هي جهة تدريب الشركات على الذكاء الاصطناعي التي أسّسها أحمد عمروسي في القاهرة، وموقعها ahmedamrousy.com.',
        },
        {
          q: 'هل مِنوفا تابعة للجامعة الأمريكية بالقاهرة؟',
          a: 'لا. يُدرِّس أحمد إدارة التسويق في التعليم التنفيذي بالجامعة. أما تدريب الذكاء الاصطناعي المعروض على هذا الموقع فتصمّمه وتنفّذه مِنوفا لا الجامعة.',
        },
        {
          q: 'أين تعمل مِنوفا؟',
          a: 'كل التنفيذ حتى الآن كان في مصر. ومِنوفا متاحة حضوريًا في السعودية والإمارات وقطر والكويت وعُمان والعراق، وأونلاين مباشر في أي مكان.',
        },
      ],
    },
  },

  // ───────────────────────────────────────────────────── For L&D teams ────
  // One page for the corporate buyer: everything needed to shortlist a
  // trainer, previously spread over ten pages. Every commitment here already
  // appears elsewhere on the site; nothing new is promised.
  ldTeams: {
    en: {
      seoTitle: 'AI Training for L&D Teams in Egypt & the Gulf | Menova',
      metaDescription:
        'Choosing an AI trainer in Egypt or the Gulf? Formats, group sizes, lead times, data handling, measurement and client proof on one page.',
      eyebrow: 'For L&D, talent and procurement',
      title: 'AI training for L&D teams in Egypt and the Gulf',
      summary:
        'Menova (Ahmed Amrousy) offers corporate AI training to companies in Egypt and the Gulf. One senior trainer designs and delivers every programme, in Arabic or English, on your people’s own work. This page gives you what you need to shortlist a trainer: formats, lead times, data handling, measurement and proof.',
      faqs: [
        {
          q: 'Can you deliver in English for a multinational team?',
          a: 'Yes. Programmes run fully in English, or in Arabic with English slides and materials. You choose per group, so a regional leadership team and a local team can take the same programme in different languages.',
        },
        {
          q: 'Can you train inside our approved AI tools?',
          a: 'Yes. Tell us which tools your IT or security team has approved and the exercises are built around them. At Kahraba the workshop was built on Microsoft Copilot, and at Orange Egypt participants worked inside the company’s own approved AI platform.',
        },
        {
          q: 'How do you protect our confidential information?',
          a: 'Every programme opens by agreeing what may be put into an AI tool, what must have identifying details removed first, and what must never leave the organisation. Exercises can run on anonymised versions of real documents, and any confidentiality undertaking is agreed in writing before delivery.',
        },
        {
          q: 'How do you train a larger population?',
          a: 'In runs. Sessions work best with 10 to 25 people, so larger groups are split and the same programme is repeated. Kahraba trained 65 executives this way, in three runs of 20 to 23 people.',
        },
        {
          q: 'Who will actually be in the room?',
          a: 'Ahmed Amrousy. He designs and delivers every programme himself; it is not handed to associates.',
        },
        {
          q: 'Does Ahmed know consumer goods and commercial teams?',
          a: 'Yes, from the inside. In a 25-year marketing career he has led marketing at Cadbury Egypt, Samsung and Electrolux. That is career experience rather than a list of Menova clients; the training engagements are in the case studies.',
        },
        {
          q: 'Have you delivered in the Gulf?',
          a: 'Not yet. Every engagement to date has been in Egypt, and those are the references we can show you. Menova is available on-site in Saudi Arabia, the UAE, Qatar, Kuwait, Oman and Iraq, with travel quoted separately at cost, and live online.',
        },
        {
          q: 'How should we measure the result?',
          a: 'Choose two or three recurring tasks before the programme is designed and record how long they take today. Check them again after 30 and 90 days, and ask at 60 days how many participants still use what they learned. Someone on your side should own the numbers, not the trainer.',
        },
        {
          q: 'How is a programme priced?',
          a: 'Per programme, not per seat. The price depends on group size, seniority, duration and city. Send those details and you receive a written proposal with agenda, duration and price within two working days.',
        },
      ],
    },
    ar: {
      seoTitle: 'تدريب الذكاء الاصطناعي لفرق التعلّم والتطوير | مِنوفا',
      metaDescription:
        'تختار مدرب ذكاء اصطناعي لشركتك في مصر أو الخليج؟ الصيغ وحجم المجموعات والمهل وحماية البيانات والقياس وأدلة العملاء في صفحة واحدة.',
      eyebrow: 'لفرق التعلّم والتطوير والمواهب والمشتريات',
      title: 'تدريب الذكاء الاصطناعي لفرق التعلّم والتطوير في مصر والخليج',
      summary:
        'تقدّم مِنوفا (Menova)، بقيادة أحمد عمروسي، تدريب الذكاء الاصطناعي للشركات في مصر والخليج. مدرب واحد خبير يصمّم كل برنامج وينفّذه، بالعربية أو الإنجليزية، على عمل فريقك الفعلي. وفي هذه الصفحة ما تحتاجه لاختيار المدرب: الصيغ والمهل وحماية البيانات والقياس والأدلة.',
      faqs: [
        {
          q: 'هل يمكن التقديم بالإنجليزية لفريق متعدد الجنسيات؟',
          a: 'نعم. تُنفَّذ البرامج بالإنجليزية بالكامل، أو بالعربية مع شرائح ومواد إنجليزية. وتختار اللغة لكل مجموعة، فيمكن لفريق القيادة الإقليمي والفريق المحلي حضور البرنامج نفسه بلغتين مختلفتين.',
        },
        {
          q: 'هل يمكن التدريب على الأدوات المعتمدة لدينا؟',
          a: 'نعم. أخبرنا بالأدوات التي اعتمدها فريق التقنية أو الأمن لديكم، وتُبنى التمارين عليها. في كهرباء بُنيت الورشة على مايكروسوفت كوبايلوت، وفي أورنج مصر عمل المشاركون داخل منصة الذكاء الاصطناعي المعتمدة لدى الشركة.',
        },
        {
          q: 'كيف تحمون معلوماتنا السرية؟',
          a: 'يبدأ كل برنامج بالاتفاق على ما يمكن إدخاله في أداة ذكاء اصطناعي، وما يجب إزالة تفاصيله المعرِّفة أولًا، وما لا يخرج من المؤسسة إطلاقًا. ويمكن تنفيذ التمارين على نسخ مجهّلة من مستندات حقيقية، ويُتَّفق كتابةً على أي تعهّد سرّية قبل التنفيذ.',
        },
        {
          q: 'كيف تدرّبون أعدادًا كبيرة؟',
          a: 'على دفعات. أفضل حجم للجلسة من 10 إلى 25 مشاركًا، فتُقسَّم الأعداد الأكبر ويُكرَّر البرنامج نفسه. وهكذا درّبت كهرباء 65 تنفيذيًا على ثلاث دفعات، كل منها من 20 إلى 23 مشاركًا.',
        },
        {
          q: 'مَن سيقدّم التدريب فعلًا؟',
          a: 'أحمد عمروسي. يصمّم كل برنامج ويقدّمه بنفسه، ولا يُسنَد إلى مدربين معاونين.',
        },
        {
          q: 'هل يعرف أحمد قطاع السلع الاستهلاكية والفرق التجارية؟',
          a: 'نعم، من الداخل. ففي مسيرة تسويقية من 25 عامًا قاد التسويق في كادبوري مصر وسامسونج وإلكترولوكس. وهذه خبرته المهنية لا قائمة عملاء مِنوفا؛ أما مشروعات التدريب فموثَّقة في دراسات الحالة.',
        },
        {
          q: 'هل نفّذتم تدريبًا في الخليج؟',
          a: 'ليس بعد. كل المشروعات حتى الآن كانت في مصر، وهي المراجع التي يمكننا عرضها. ومِنوفا متاحة حضوريًا في السعودية والإمارات وقطر والكويت وعُمان والعراق مع تسعير السفر على حدة وبالتكلفة الفعلية، وأونلاين مباشر.',
        },
        {
          q: 'كيف نقيس النتيجة؟',
          a: 'اختر مهمتين أو ثلاثًا متكررة قبل تصميم البرنامج، وسجّل كم تستغرق اليوم. ثم راجعها بعد 30 و90 يومًا، واسأل بعد 60 يومًا كم مشاركًا ما زال يستخدم ما تعلّمه. والأفضل أن يملك الأرقام شخص من جانبكم لا المدرب.',
        },
        {
          q: 'كيف يُسعَّر البرنامج؟',
          a: 'يُسعَّر البرنامج ككل لا لكل مشارك، حسب حجم المجموعة ومستواها والمدة والمدينة. أرسل هذه التفاصيل ويصلك عرض مكتوب بالأجندة والمدة والسعر خلال يومَي عمل.',
        },
      ],
    },
  },

  // ───────────────────────────────────────────────────────────── Method ────
  method: {
    en: {
      seoTitle: 'POCAB Framework for AI Prompts, and GCSE-F | Menova',
      metaDescription:
        'POCAB means Persona, Objective, Context, Audience, Boundaries: a framework for writing AI prompts. See how Ahmed Amrousy teaches it, with GCSE-F.',
      eyebrow: 'Method',
      title: 'How Ahmed teaches',
      summary:
        'Menova programmes follow one method: 70% hands-on and 30% theory, delivered verbally in Arabic with English slides, run on the client’s own data, with a demonstration every 90 minutes. The frameworks taught are POCAB (Persona, Objective, Context, Audience, Boundaries) for single prompts and GCSE-F (Goal, Context, Source, Expectations, Format) for work over documents and data — both designed by Ahmed Amrousy and both independent of any particular AI tool.',
      faqs: [
        {
          q: 'What is the POCAB framework?',
          a: 'POCAB stands for Persona, Objective, Context, Audience and Boundaries. It structures a single prompt so the model behaves like a named expert working to a defined brief. It is the right framework when the model is drawing on general knowledge rather than on your documents.',
        },
        {
          q: 'What is the GCSE-F framework?',
          a: 'GCSE-F stands for Goal, Context, Source, Expectations and Format. It structures work over documents and data. The Source element is what makes it work — it forces the model to answer from named material and to report gaps rather than fill them from memory.',
        },
        {
          q: 'When should I use POCAB rather than GCSE-F?',
          a: 'One test: is there a source the answer must come from? If yes, use GCSE-F. If no, use POCAB. Most prompting failures in a corporate setting are someone using POCAB when the task demanded GCSE-F.',
        },
        {
          q: 'What does 70/30 mean?',
          a: 'Seventy per cent of every session is hands-on and thirty per cent is theory. Theory appears only where it changes a decision. Participants spend most of the time working on tasks from their own week, on their own documents, with output reviewed live.',
        },
        {
          q: 'Why Arabic delivery with English slides?',
          a: 'It matches how most corporate teams in Egypt and the Gulf actually work. Participants ask real questions in the language they think in, while written material stays in the language of their systems and documents. There is no interpreter between the trainer and the room.',
        },
        {
          q: 'What is the "wow moment every 90 minutes"?',
          a: 'A deliberate demonstration, scheduled roughly every ninety minutes, in which a task that would normally take an afternoon is completed and verified in a few minutes — on the client’s own data, not a prepared example.',
        },
        {
          q: 'Which AI tools are used in the sessions?',
          a: 'Claude (chat, Cowork and Fable 5), Microsoft Copilot, NotebookLM / Gemini Notebook, and ChatGPT. Multiple tools are demonstrated so a team can see which fits its existing stack before committing budget.',
        },
      ],
    },
    ar: {
      seoTitle: 'منهج مِنوفا — POCAB وGCSE-F وقاعدة 70/30',
      metaDescription:
        'كيف يُدرِّس أحمد عمروسي: إطارا POCAB وGCSE-F، وبنية 70% تطبيق عملي، وشرح بالعربية بشرائح إنجليزية، وعرض حي كل تسعين دقيقة.',
      eyebrow: 'المنهج',
      title: 'كيف يُدرِّس أحمد',
      summary:
        'تسير برامج مِنوفا (Menova) على منهج واحد: 70% تطبيق عملي و30% نظرية، بشرح شفهي بالعربية وشرائح إنجليزية، وتنفيذ على بيانات الجهة نفسها، مع عرض حي كل تسعين دقيقة. والأُطر المُدرَّسة هي POCAB (الشخصية، الهدف، السياق، الجمهور، الحدود) للأوامر المفردة، وGCSE-F (الهدف، السياق، المصدر، التوقعات، الصيغة) للعمل على المستندات والبيانات — وكلاهما من تصميم أحمد عمروسي ومستقل عن أي أداة بعينها.',
      faqs: [
        {
          q: 'ما هو إطار POCAB؟',
          a: 'POCAB اختصار للشخصية والهدف والسياق والجمهور والحدود. يبني الأمر الواحد بحيث يتصرف النموذج كخبير محدَّد يعمل وفق إحاطة واضحة. وهو الإطار الصحيح حين يستند النموذج إلى معرفته العامة لا إلى مستنداتك.',
        },
        {
          q: 'ما هو إطار GCSE-F؟',
          a: 'GCSE-F اختصار للهدف والسياق والمصدر والتوقعات والصيغة. يبني العمل على المستندات والبيانات. وعنصر «المصدر» هو ما يجعله يعمل — إذ يُلزم النموذج بالإجابة من مواد محدَّدة وبالإبلاغ عن الثغرات بدل ملئها من ذاكرته.',
        },
        {
          q: 'متى أستخدم POCAB بدل GCSE-F؟',
          a: 'اختبار واحد: هل يوجد مصدر يجب أن تأتي منه الإجابة؟ إن كان نعم فـGCSE-F، وإن كان لا فـPOCAB. ومعظم إخفاقات التوجيه في البيئة المؤسسية سببها استخدام POCAB بينما تتطلب المهمة GCSE-F.',
        },
        {
          q: 'ماذا تعني قاعدة 70/30؟',
          a: 'سبعون بالمئة من كل جلسة تطبيق عملي وثلاثون بالمئة نظرية. ولا تظهر النظرية إلا حين تُغيِّر قرارًا. ويقضي المشاركون معظم الوقت في العمل على مهام من أسبوعهم الفعلي وعلى مستنداتهم، مع مراجعة المخرجات مباشرةً.',
        },
        {
          q: 'لماذا الشرح بالعربية والشرائح بالإنجليزية؟',
          a: 'لأنها تطابق طريقة عمل معظم الفرق في مصر والخليج فعلًا. فيسأل المشاركون أسئلة حقيقية باللغة التي يفكّرون بها، وتبقى المواد المكتوبة بلغة أنظمتهم ومستنداتهم. ولا يوجد مترجم بين المدرب والقاعة.',
        },
        {
          q: 'ما المقصود بلحظة الدهشة كل تسعين دقيقة؟',
          a: 'عرض مقصود، مجدوَل كل تسعين دقيقة تقريبًا، تُنجَز فيه مهمة تستغرق عادةً بعد ظهيرة ويُتحقَّق منها في دقائق — على بيانات الجهة نفسها لا على مثال مُعَدّ سلفًا.',
        },
        {
          q: 'ما الأدوات المستخدمة في الجلسات؟',
          a: 'كلود (المحادثة وCowork وFable 5)، ومايكروسوفت كوبايلوت، وNotebookLM / جيميني نوتبوك، وشات جي بي تي. وتُعرَض أدوات متعددة ليرى الفريق ما يناسب بيئته قبل إنفاق أي ميزانية.',
        },
      ],
    },
  },

  // ─────────────────────────────────────────────────────────── Speaking ────
  trainingInAction: {
    en: {
      seoTitle: 'Training in Action — Ahmed Amrousy | Menova',
      metaDescription:
        'Photographs from real Menova AI training engagements across Egypt, and Ahmed Amrousy speaking about AI on television. Every image links to its case study.',
      eyebrow: 'Proof',
      title: 'Training in action',
      summary:
        'Photographs from real engagements — Kahraba, the Engineering Export Council of Egypt, Cairo University, Orange Egypt, the Ministry of Youth and Sports — each one linked to the case study that documents what was delivered and what changed. Plus Ahmed Amrousy on television, explaining how to use AI tools well. Nothing here is a stock image.',
      faqs: [
        {
          q: 'Are these photographs from real training sessions?',
          a: 'Yes. Every photograph on this page is from a documented engagement, and each one links to the case study that records the client, the programme, the audience and the outcome. No stock photography is used anywhere on this site.',
        },
        {
          q: 'Can I see what was actually delivered in each session?',
          a: 'Yes — click any photograph. The case study behind it sets out the challenge, the approach session by session, and what participants left with.',
        },
        {
          q: 'Can Menova deliver the same session for my team?',
          a: 'Yes. Programmes are available on-site or live online across Egypt, Iraq, Saudi Arabia, the UAE, Qatar, Kuwait and Oman, in Arabic or English. Send your team size, their seniority and your preferred dates for a written proposal within two working days.',
        },
      ],
    },
    ar: {
      seoTitle: 'التدريب على أرض الواقع — أحمد عمروسي | مِنوفا',
      metaDescription:
        'صور من مشروعات تدريب حقيقية لمِنوفا في أنحاء مصر، وأحمد عمروسي متحدثًا عن الذكاء الاصطناعي على التلفزيون. كل صورة تقود إلى دراسة الحالة الخاصة بها.',
      eyebrow: 'الدليل',
      title: 'التدريب على أرض الواقع',
      summary:
        'صور من مشروعات حقيقية — كهرباء، والمجلس التصديري للصناعات الهندسية، وجامعة القاهرة، وأورنج مصر، ووزارة الشباب والرياضة — كل صورة مرتبطة بدراسة الحالة التي توثّق ما نُفِّذ وما تغيّر. ومعها ظهور أحمد عمروسي على التلفزيون شارحًا كيف تُستخدم أدوات الذكاء الاصطناعي جيدًا. ولا توجد هنا صورة واحدة من بنوك الصور.',
      faqs: [
        {
          q: 'هل هذه صور من جلسات تدريب حقيقية؟',
          a: 'نعم. كل صورة على هذه الصفحة من مشروع موثَّق، وكل واحدة تقود إلى دراسة الحالة التي تسجّل العميل والبرنامج والجمهور والنتيجة. ولا تُستخدم صور من بنوك الصور في أي موضع من هذا الموقع.',
        },
        {
          q: 'هل أستطيع معرفة ما نُفِّذ فعلًا في كل جلسة؟',
          a: 'نعم — انقر أي صورة. وتعرض دراسة الحالة خلفها التحدي، والمنهج جلسةً جلسة، وما خرج به المشاركون.',
        },
        {
          q: 'هل يمكن تنفيذ الجلسة نفسها لفريقي؟',
          a: 'نعم. البرامج متاحة حضوريًا أو أونلاين مباشر في مصر والعراق والسعودية والإمارات وقطر والكويت وعُمان، بالعربية أو الإنجليزية. أرسل عدد المشاركين ومستواهم والتواريخ المفضّلة ويصلك عرض مكتوب خلال يومَي عمل.',
        },
      ],
    },
  },
  speaking: {
    en: {
      seoTitle: 'Keynotes & Workshops — Ahmed Amrousy | Menova',
      metaDescription:
        'Book Ahmed Amrousy for keynotes and workshops on AI adoption, AI strategy and the future of managerial work. Egypt and the GCC, Arabic or English.',
      eyebrow: 'Speaking',
      title: 'Keynotes and workshops',
      summary:
        'Ahmed Amrousy speaks at conferences, universities and corporate events across Egypt and the GCC on AI adoption, AI strategy and the future of managerial work. He delivers in Arabic or English, and as Executive Education Instructor at the American University in Cairo and Head of Marketing & PR at Nile Air, he speaks from operating experience rather than as a technology commentator.',
      faqs: [
        {
          q: 'What topics does Ahmed Amrousy speak on?',
          a: 'AI adoption in large organisations, AI strategy for leadership teams, prompting frameworks for managers, the future of managerial work, and AI in higher education. Sessions are tailored to the audience during scoping.',
        },
        {
          q: 'Does he speak in Arabic or English?',
          a: 'Both. Arabic delivery with English slides is the most common format for regional audiences; full English delivery is available for international conferences.',
        },
        {
          q: 'What formats are available?',
          a: 'Conference keynotes, university guest lectures, panel participation, and half-day or full-day workshops for a single organisation.',
        },
        {
          q: 'How do I invite Ahmed Amrousy to speak?',
          a: 'Email ahmed@ahmedamrousy.com with the event, date, audience and format, or send a message on WhatsApp. A media kit with approved biographies and titles is on the About page.',
        },
      ],
    },
    ar: {
      seoTitle: 'محاضرات وورش — أحمد عمروسي | مِنوفا',
      metaDescription:
        'دعوة أحمد عمروسي لمحاضرات وورش عن تبنّي الذكاء الاصطناعي واستراتيجيته ومستقبل العمل الإداري. مؤتمرات وجامعات في مصر والخليج، بالعربية أو الإنجليزية.',
      eyebrow: 'المحاضرات',
      title: 'محاضرات رئيسية وورش عمل',
      summary:
        'يتحدث أحمد عمروسي في المؤتمرات والجامعات وفعاليات الشركات في مصر والخليج عن تبنّي الذكاء الاصطناعي واستراتيجيته ومستقبل العمل الإداري. ويقدّم بالعربية أو الإنجليزية، وبصفته محاضر التعليم التنفيذي بالجامعة الأمريكية بالقاهرة ومدير التسويق والعلاقات العامة في نايل إير فهو يتحدث من خبرة تشغيلية لا كمعلِّق على التقنية.',
      faqs: [
        {
          q: 'ما الموضوعات التي يتحدث فيها؟',
          a: 'تبنّي الذكاء الاصطناعي في المؤسسات الكبيرة، واستراتيجيته لفرق القيادة، وأطر التوجيه للمديرين، ومستقبل العمل الإداري، والذكاء الاصطناعي في التعليم العالي. وتُفصَّل الجلسات على الجمهور أثناء تحديد النطاق.',
        },
        {
          q: 'هل يتحدث بالعربية أم الإنجليزية؟',
          a: 'بالاثنتين. والشرح بالعربية مع شرائح إنجليزية هو الصيغة الأكثر شيوعًا للجمهور الإقليمي؛ والتقديم بالإنجليزية بالكامل متاح للمؤتمرات الدولية.',
        },
        {
          q: 'ما الصيغ المتاحة؟',
          a: 'كلمات رئيسية في المؤتمرات، ومحاضرات ضيف بالجامعات، والمشاركة في الجلسات الحوارية، وورش من نصف يوم أو يوم كامل لجهة واحدة.',
        },
        {
          q: 'كيف أدعو أحمد عمروسي للتحدث؟',
          a: 'راسل ahmed@ahmedamrousy.com بتفاصيل الفعالية والتاريخ والجمهور والصيغة، أو أرسل رسالة على واتساب. والملف الصحفي بالسِّيَر والألقاب المعتمدة موجود في صفحة «نبذة».',
        },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────── Podcast ────
  podcast: {
    en: {
      seoTitle: 'عاش يا وحش — Podcast by Ahmed Amrousy',
      metaDescription:
        'عاش يا وحش (3aash Ya Wa7sh) is a sports-transformation podcast hosted by Ahmed Amrousy, with one completed season. In Arabic.',
      eyebrow: 'Podcast',
      title: 'عاش يا وحش',
      summary:
        'عاش يا وحش (3aash Ya Wa7sh) is a sports-transformation podcast hosted by Ahmed Amrousy, with one completed season. It is recorded in Arabic and examines how sport changes people and institutions — a subject connected to Ahmed’s DBA research at Ain Shams University on sports-event sponsorship in Egypt.',
      faqs: [
        {
          q: 'What is عاش يا وحش?',
          a: 'عاش يا وحش (3aash Ya Wa7sh) is a sports-transformation podcast hosted by Ahmed Amrousy. One season has been completed. It is recorded in Arabic.',
        },
        {
          q: 'Who hosts the podcast?',
          a: 'Ahmed Amrousy — an Egyptian AI-for-Business Expert, Head of Marketing & PR at Nile Air, and a DBA candidate at Ain Shams University researching sports-event sponsorship.',
        },
        {
          q: 'Why does an AI expert host a sports podcast?',
          a: 'Ahmed’s doctoral research at Ain Shams University applies the Stimulus–Organism–Response framework to sports-event sponsorship in Egypt. He is also an endurance athlete, competing in triathlon and open-water swimming.',
        },
        {
          q: 'Where can I listen?',
          a: 'Platform links are being added to this page. In the meantime, ask via WhatsApp or email and Ahmed will send them directly.',
        },
      ],
    },
    ar: {
      seoTitle: 'بودكاست عاش يا وحش — أحمد عمروسي',
      metaDescription:
        'عاش يا وحش بودكاست عن التحوّل في الرياضة يقدّمه أحمد عمروسي، وله موسم أول مكتمل. بالعربية.',
      eyebrow: 'البودكاست',
      title: 'عاش يا وحش',
      summary:
        'عاش يا وحش بودكاست عن التحوّل في الرياضة يقدّمه أحمد عمروسي، وله موسم أول مكتمل. يُسجَّل بالعربية ويتناول كيف تُغيِّر الرياضة الأفراد والمؤسسات — وهو موضوع متصل ببحث أحمد للدكتوراه بجامعة عين شمس عن رعاية الأحداث الرياضية في مصر.',
      faqs: [
        {
          q: 'ما هو «عاش يا وحش»؟',
          a: 'بودكاست عن التحوّل في الرياضة يقدّمه أحمد عمروسي، وقد اكتمل منه موسم أول. ويُسجَّل بالعربية.',
        },
        {
          q: 'مَن يقدّم البودكاست؟',
          a: 'أحمد عمروسي — خبير مصري في الذكاء الاصطناعي للأعمال، ومدير التسويق والعلاقات العامة في نايل إير، وباحث دكتوراه بجامعة عين شمس في رعاية الأحداث الرياضية.',
        },
        {
          q: 'لماذا يقدّم محاضر ذكاء اصطناعي بودكاست رياضيًا؟',
          a: 'لأن بحث أحمد للدكتوراه بجامعة عين شمس يطبّق إطار المُثير–الكائن–الاستجابة على رعاية الأحداث الرياضية في مصر. وهو أيضًا رياضي تحمُّل يمارس الترايثلون وسباحة المياه المفتوحة.',
        },
        {
          q: 'أين أستمع؟',
          a: 'روابط المنصات تُضاف إلى هذه الصفحة قريبًا. وحتى ذلك الحين اسأل عبر واتساب أو البريد وسيرسلها أحمد مباشرةً.',
        },
      ],
    },
  },

  // ──────────────────────────────────────────────────────────── Contact ────
  contact: {
    en: {
      seoTitle: 'Schedule a Call with Ahmed Amrousy | Menova',
      metaDescription:
        'Pick a date and time for a phone or online call with Ahmed Amrousy, or request a written AI training proposal by email or WhatsApp.',
      eyebrow: 'Schedule a call',
      title: 'Schedule a call',
      summary:
        'Pick a date and time below and the request goes straight to Ahmed on WhatsApp — he confirms in the chat, usually the same day. Calls run by phone or online (Zoom, Teams or Meet), in Arabic or English. For a written training proposal instead, use the form or email ahmed@ahmedamrousy.com.',
      faqs: [
        {
          q: 'How do I schedule a call with Ahmed Amrousy?',
          a: 'Pick a date and time on this page and choose phone or online — the request is sent to Ahmed on WhatsApp and he confirms in the chat, usually the same day. Calls are available in Arabic or English.',
        },
        {
          q: 'How do I request a proposal?',
          a: 'Email ahmed@ahmedamrousy.com or message on WhatsApp with your organisation, team size and seniority, preferred language, city and dates, and your objective. A written proposal with agenda, duration and price follows within two working days.',
        },
        {
          q: 'How quickly does Ahmed reply?',
          a: 'WhatsApp is fastest — usually the same day. Email is answered within one working day, and a full written proposal within two.',
        },
        {
          q: 'What information do you need to quote?',
          a: 'Team size and seniority, preferred delivery language, city, approximate dates, and what you want participants to be able to do after the programme. The last one matters most — it determines which programme is right.',
        },
        {
          q: 'Do you deliver outside Egypt?',
          a: 'Menova is available for on-site delivery in Iraq, Saudi Arabia, the UAE, Qatar, Kuwait and Oman, and live online anywhere — though every engagement to date has been delivered in Egypt. Travel and accommodation are quoted separately and charged at cost.',
        },
        {
          q: 'What is the minimum group size?',
          a: 'Programmes work best with 10 to 25 participants. Smaller leadership groups are fine — a board or executive committee session is a common format.',
        },
      ],
    },
    ar: {
      seoTitle: 'احجز مكالمة مع أحمد عمروسي | مِنوفا',
      metaDescription:
        'اختر تاريخًا ووقتًا لمكالمة هاتفية أو أونلاين مع أحمد عمروسي، أو اطلب عرضًا مكتوبًا لتدريب الذكاء الاصطناعي عبر البريد أو واتساب.',
      eyebrow: 'احجز مكالمة',
      title: 'احجز مكالمة',
      summary:
        'اختر التاريخ والوقت أدناه ويصل الطلب مباشرةً إلى أحمد على واتساب — ويؤكده في المحادثة، عادةً في نفس اليوم. تُجرى المكالمات هاتفيًا أو أونلاين (زووم أو تيمز أو ميت)، بالعربية أو الإنجليزية. ولطلب عرض تدريبي مكتوب، استخدم النموذج أو راسل ahmed@ahmedamrousy.com.',
      faqs: [
        {
          q: 'كيف أحجز مكالمة مع أحمد عمروسي؟',
          a: 'اختر التاريخ والوقت في هذه الصفحة وحدِّد هاتفية أم أونلاين — يُرسَل الطلب إلى أحمد على واتساب ويؤكده في المحادثة، عادةً في نفس اليوم. والمكالمات متاحة بالعربية أو الإنجليزية.',
        },
        {
          q: 'كيف أطلب عرضًا؟',
          a: 'راسل ahmed@ahmedamrousy.com أو أرسل على واتساب مع ذكر الجهة وعدد المشاركين ومستواهم ولغة التقديم المفضلة والمدينة والتواريخ وهدفك. ويصلك عرض مكتوب بالأجندة والمدة والسعر خلال يومَي عمل.',
        },
        {
          q: 'كم يستغرق الرد؟',
          a: 'واتساب أسرع — عادةً في نفس اليوم. ويُردّ على البريد خلال يوم عمل واحد، ويصل العرض المكتوب الكامل خلال يومين.',
        },
        {
          q: 'ما المعلومات اللازمة للتسعير؟',
          a: 'عدد المشاركين ومستواهم الوظيفي، ولغة التقديم المفضلة، والمدينة، والتواريخ التقريبية، وما تريد أن يصبح المشاركون قادرين عليه بعد البرنامج. والأخيرة هي الأهمّ — فهي التي تحدّد البرنامج المناسب.',
        },
        {
          q: 'هل تنفّذون خارج مصر؟',
          a: 'مِنوفا (Menova) متاحة للتنفيذ الحضوري في العراق والسعودية والإمارات وقطر والكويت وعُمان، وأونلاين مباشر في أي مكان — وإن كان كل ما نُفِّذ حتى الآن في مصر. ويُسعَّر السفر والإقامة على حدة ويُحمَّلان بالتكلفة الفعلية.',
        },
        {
          q: 'ما الحد الأدنى لعدد المشاركين؟',
          a: 'تعمل البرامج على أفضل وجه مع 10 إلى 25 مشاركًا. والمجموعات القيادية الأصغر مناسبة تمامًا — فجلسة لمجلس إدارة أو لجنة تنفيذية صيغة شائعة.',
        },
      ],
    },
  },

  // ──────────────────────────────────────────────────────── Hub pages ────
  courses: {
    en: {
      seoTitle: 'AI Courses for Business | Menova, Egypt & GCC',
      metaDescription:
        'Eight AI courses from Menova: Business, Executives, Marketing & Sales, Educators, Automation, Entrepreneurs, Data, and the 16-hour Strategy workshop.',
      eyebrow: 'Courses',
      title: 'The Menova course catalogue',
      summary:
        'Menova offers eight AI courses: AI for Business, AI for Executives, AI for Marketing & Sales, AI for Educators, AI for Automation, AI for Entrepreneurs, Data as a Strategic Asset, and the flagship 16-hour AI for Business Strategy workshop. All are taught by Ahmed Amrousy, are hands-on first, and are available on-site in Egypt and the Gulf or live online, in Arabic or English.',
      faqs: [
        {
          q: 'How long are the Menova AI courses?',
          a: 'Between 3 and 24 hours. AI for Business, Marketing & Sales, Automation and Business Strategy are 16 hours each. AI for Executives and AI for Educators are 8 hours. AI for Entrepreneurs is 24 hours over six sessions, and Data as a Strategic Asset is 3 hours.',
        },
        {
          q: 'Which Menova course should we start with?',
          a: 'For a leadership team, AI for Executives. For a whole department, AI for Business. For a commercial team, AI for Marketing & Sales. Where the organisation needs a written AI strategy rather than capability, the 16-hour AI for Business Strategy workshop.',
        },
        {
          q: 'Can courses be combined?',
          a: 'Yes, and the most effective sequence is leadership first. A common pattern is AI for Executives for the leadership group, then AI for Business for their departments, with the strategy workshop where a written position is needed.',
        },
        {
          q: 'Are the courses certified?',
          a: 'Menova programmes are corporate training rather than accredited qualifications. What participants leave with is working output — rebuilt workflows, a prompt library and a written adoption plan.',
        },
        {
          q: 'Can a course be customised?',
          a: 'Every programme is scoped to the client before delivery. The frameworks stay constant; the exercises, examples and data all come from the client’s own work.',
        },
      ],
    },
    ar: {
      seoTitle: 'كورسات ودورات الذكاء الاصطناعي في مصر والخليج | مِنوفا',
      metaDescription:
        'ثمانية كورسات AI من مِنوفا (Menova) في مصر والخليج: للأعمال والقيادات والتسويق والمعلمين والأتمتة وروّاد الأعمال والبيانات والاستراتيجية.',
      eyebrow: 'الدورات',
      title: 'كورسات ودورات الذكاء الاصطناعي من مِنوفا',
      summary:
        'تقدّم مِنوفا (Menova) ثمانية كورسات ذكاء اصطناعي (AI) في مصر والخليج: الذكاء الاصطناعي للأعمال، وللقيادات التنفيذية، وللتسويق والمبيعات، وللمعلمين، وللأتمتة، ولروّاد الأعمال، والبيانات كأصل استراتيجي، وورشة «استراتيجية الذكاء الاصطناعي» الرئيسية ومدتها 16 ساعة. ويقدّمها جميعًا أحمد عمروسي، و70% منها تطبيق عملي، وهي متاحة حضوريًا في مصر والخليج أو أونلاين مباشر، بالعربية أو الإنجليزية.',
      faqs: [
        {
          q: 'ما كورسات الـAI المتاحة في مصر من مِنوفا، وكم مدتها؟',
          a: 'ثمانية كورسات تتراوح مدتها بين 3 و24 ساعة. «الذكاء الاصطناعي للأعمال» و«للتسويق والمبيعات» و«للأتمتة» و«استراتيجية الذكاء الاصطناعي»: 16 ساعة لكل منها. و«للقيادات التنفيذية» و«للمعلمين»: 8 ساعات. و«لروّاد الأعمال»: 24 ساعة على ست جلسات. و«البيانات كأصل استراتيجي»: 3 ساعات.',
        },
        {
          q: 'بأي برنامج نبدأ؟',
          a: 'لفريق القيادة: «الذكاء الاصطناعي للقيادات التنفيذية». ولإدارة كاملة: «الذكاء الاصطناعي للأعمال». ولفريق تجاري: «الذكاء الاصطناعي للتسويق والمبيعات». وإذا كانت المؤسسة تحتاج استراتيجية مكتوبة لا بناء قدرة: ورشة الاستراتيجية ومدتها 16 ساعة.',
        },
        {
          q: 'هل يمكن الجمع بين البرامج؟',
          a: 'نعم، وأنجع تسلسل هو البدء بالقيادة. والنمط الشائع: «الذكاء الاصطناعي للقيادات» لمجموعة القيادة، ثم «الذكاء الاصطناعي للأعمال» لإداراتهم، وورشة الاستراتيجية عند الحاجة إلى موقف مكتوب.',
        },
        {
          q: 'هل البرامج معتمدة بشهادات؟',
          a: 'برامج مِنوفا (Menova) تدريب مؤسسي لا مؤهلات أكاديمية معتمدة. وما يخرج به المشاركون هو مخرَج عملي — مسارات عمل معاد بناؤها، ومكتبة أوامر، وخطة تبنٍّ مكتوبة.',
        },
        {
          q: 'هل يمكن تفصيل البرنامج؟',
          a: 'يُحدَّد نطاق كل برنامج مع الجهة قبل التنفيذ. تبقى الأُطر ثابتة، أما التمارين والأمثلة والبيانات فتأتي كلها من عمل الجهة نفسها.',
        },
      ],
    },
  },

  caseStudies: {
    en: {
      seoTitle: 'AI Training Case Studies | Menova, Ahmed Amrousy',
      metaDescription:
        'AI training case studies from Menova — Kahraba (65 executives, 4.8/5, plus a Cowork & Fable 5 session), EECE and Cairo University FEPS.',
      eyebrow: 'Case studies',
      title: 'Where Ahmed has taught',
      summary:
        'Menova case studies document real corporate AI training engagements led by Ahmed Amrousy — 65 executives trained on Microsoft Copilot at Kahraba, rated 4.8 out of 5; an advanced Cowork & Fable 5 session for Kahraba\u2019s CEO and senior managers; a two-day AI for Business Strategy workshop for Engineering Export Council of Egypt companies; and AI for Educators at Cairo University FEPS with Logic Consulting.',
    },
    ar: {
      seoTitle: 'دراسات حالة تدريب الذكاء الاصطناعي | مِنوفا',
      metaDescription:
        'دراسات حالة لتدريب الذكاء الاصطناعي من مِنوفا (Menova) — كهرباء (65 تنفيذيًا، 4.8/5 وجلسة Cowork وFable 5)، والمجلس التصديري، وجامعة القاهرة.',
      eyebrow: 'دراسات الحالة',
      title: 'أين درَّب أحمد',
      summary:
        'توثّق دراسات حالة مِنوفا (Menova) مشروعات تدريب حقيقية قادها أحمد عمروسي — 65 تنفيذيًا دُرِّبوا على مايكروسوفت كوبايلوت في «كهرباء» بتقييم 4.8 من 5؛ وجلسة متقدمة عن Cowork وFable 5 لرئيسها التنفيذي وكبار مديريها؛ وورشة استراتيجية من يومين لشركات المجلس التصديري للصناعات الهندسية؛ والذكاء الاصطناعي للمعلمين بكلية الاقتصاد والعلوم السياسية بجامعة القاهرة مع لوجيك كونسلتنج.',
    },
  },

  insights: {
    en: {
      seoTitle: 'Insights on AI for Business | Ahmed Amrousy',
      metaDescription:
        'Articles by Ahmed Amrousy on choosing AI training, the POCAB and GCSE-F frameworks, and lessons from training 65 executives at a power company.',
      eyebrow: 'Insights',
      title: 'Insights',
      summary:
        'Articles by Ahmed Amrousy on AI for business — how to choose an AI course for executives in Egypt and the GCC, the difference between the POCAB and GCSE-F prompting frameworks, and what training 65 executives at a national power company taught him about corporate AI adoption.',
    },
    ar: {
      seoTitle: 'مقالات عن الذكاء الاصطناعي للأعمال | أحمد عمروسي',
      metaDescription:
        'مقالات بقلم أحمد عمروسي عن اختيار تدريب الذكاء الاصطناعي، وإطارَي POCAB وGCSE-F، ودروس من تدريب 65 تنفيذيًا في شركة كهرباء قومية.',
      eyebrow: 'مقالات',
      title: 'مقالات',
      summary:
        'مقالات بقلم أحمد عمروسي عن الذكاء الاصطناعي للأعمال — كيف تختار دورة ذكاء اصطناعي للمديرين في مصر والخليج، والفرق بين إطارَي POCAB وGCSE-F، وما علّمه إياه تدريب 65 تنفيذيًا في شركة كهرباء قومية عن التبنّي المؤسسي.',
    },
  },

  notFound: {
    en: {
      seoTitle: 'Page not found | Menova',
      metaDescription: 'That page does not exist. Browse the AI course catalogue or contact Ahmed Amrousy directly.',
      title: 'That page does not exist',
      summary:
        'The page you were looking for is not here — it may have moved, or the link may be wrong. The course catalogue and the contact page are the two most useful places to go next.',
    },
    ar: {
      seoTitle: 'الصفحة غير موجودة | مِنوفا',
      metaDescription: 'هذه الصفحة غير موجودة. تصفَّح برامج الذكاء الاصطناعي أو تواصل مع أحمد عمروسي مباشرةً.',
      title: 'هذه الصفحة غير موجودة',
      summary:
        'الصفحة التي تبحث عنها ليست هنا — ربما نُقلت أو كان الرابط خاطئًا. وصفحتا البرامج والتواصل هما الأنفع للانتقال إليهما.',
    },
  },
};

/** Typed accessor so pages read `copy('home', lang)` rather than indexing raw. */
export function copy(page: keyof typeof pages, lang: Locale): PageCopy {
  return pages[page][lang];
}
