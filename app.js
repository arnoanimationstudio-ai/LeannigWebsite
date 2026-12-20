/* =========================================================
   O,MR Educational Platform — Vanilla JS Controller
   Handles: Theme, FA/EN i18n, Earth Horizon (.jpg -> .png -> CSS fallback)
   with parallax, Interactive Dubbing Player, courses.json Catalog,
   Pricing Toggle, FAQ Accordion, Waitlist (localStorage demo), Modal & Toasts
   ========================================================= */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Embedded fallback if index.html is opened directly via file:// without HTTP server
  const FALLBACK_COURSES = [
    {
      id: 'ai-python-foundations',
      category: 'ai',
      categoryLabel: { fa: 'هوش مصنوعی و ML', en: 'AI & ML' },
      level: { fa: 'مقدماتی تا متوسط', en: 'Beginner to Mid' },
      duration: { fa: '۱۴ ساعت', en: '14h' },
      lessons: { fa: '۳۶ درس', en: '36 lessons' },
      dubStatus: { fa: 'دوبله کامل + دوزبانه', en: 'Full AI Dub + Dual Sub' },
      gradient: 'linear-gradient(135deg, #0ea5e9 0%, #1d4ed8 52%, #091529 100%)',
      title: { fa: 'مبانی هوش مصنوعی و یادگیری ماشین با پایتون', en: 'AI & Machine Learning Foundations with Python' },
      desc: { fa: 'از صفر تا ساخت مدل‌های واقعی با NumPy، Pandas و Scikit-Learn همراه با پروژه‌های عملی و دوبله تخصصی فارسی.', en: 'Go from zero to building real ML models with NumPy, Pandas, and Scikit-Learn through hands-on projects.' },
      sampleSubFa: '«در این فصل یاد می‌گیریم چطور داده‌ها را تمیز کنیم و اولین مدل رگرسیون خود را روی داده واقعی آموزش دهیم.»',
      sampleSubEn: '"In this chapter, we\'ll clean raw datasets and train our first regression model on real-world data."'
    },
    {
      id: 'llm-apps-engineering',
      category: 'ai',
      categoryLabel: { fa: 'هوش مصنوعی و ML', en: 'AI & ML' },
      level: { fa: 'متوسط', en: 'Intermediate' },
      duration: { fa: '۱۱ ساعت', en: '11h' },
      lessons: { fa: '۲۸ درس', en: '28 lessons' },
      dubStatus: { fa: 'دوبله کامل + دوزبانه', en: 'Full AI Dub + Dual Sub' },
      gradient: 'linear-gradient(135deg, #10b981 0%, #0f766e 48%, #072638 100%)',
      title: { fa: 'مهندسی اپلیکیشن‌های LLM و RAG در عمل', en: 'Practical LLM Apps & RAG Engineering' },
      desc: { fa: 'طراحی دستیارهای دقیق، جستجوی معنایی، خروجی ساختاریافته، پرامپت‌نویسی حرفه‌ای و استقرار امن سرویس‌های هوش مصنوعی.', en: 'Build reliable AI assistants with semantic search, structured outputs, prompt engineering, and production deployment.' },
      sampleSubFa: '«برای کاهش خطای مدل، ابتدا اسناد مرتبط را با جستجوی برداری بازیابی می‌کنیم و سپس پاسخ نهایی را تولید می‌کنیم.»',
      sampleSubEn: '"To reduce hallucinations, we first retrieve relevant chunks via vector search before generating the final answer."'
    },
    {
      id: 'modern-backend-apis',
      category: 'code',
      categoryLabel: { fa: 'برنامه‌نویسی و بک‌اند', en: 'Programming & Backend' },
      level: { fa: 'متوسط', en: 'Intermediate' },
      duration: { fa: '۱۶ ساعت', en: '16h' },
      lessons: { fa: '۴۲ درس', en: '42 lessons' },
      dubStatus: { fa: 'زیرنویس دوزبانه + دمو دوبله', en: 'Dual Sub + Dub Demo' },
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #4338ca 55%, #0c1222 100%)',
      title: { fa: 'طراحی APIهای مدرن و بک‌اند مقیاس‌پذیر', en: 'Modern API Design & Scalable Backend' },
      desc: { fa: 'معماری REST، احراز هویت امن، کشینگ، نرخ‌گذاری و بهترین روش‌های استقرار سرویس‌های پرسرعت سمت سرور.', en: 'Master REST architecture, secure authentication, caching, rate limiting, and deploying fast server-side APIs.' },
      sampleSubFa: '«یک API خوب فقط کار نمی‌کند؛ باید قابل پیش‌بینی، مستند، سریع و در برابر خطاهای لبه‌ای مقاوم باشد.»',
      sampleSubEn: '"A great API doesn\'t just work—it is predictable, well-documented, fast, and resilient to edge-case failures."'
    },
    {
      id: 'sql-analytics-mastery',
      category: 'data',
      categoryLabel: { fa: 'داده و SQL', en: 'Data & SQL' },
      level: { fa: 'مقدماتی', en: 'Beginner' },
      duration: { fa: '۹ ساعت', en: '9h' },
      lessons: { fa: '۲۴ درس', en: '24 lessons' },
      dubStatus: { fa: 'دوبله کامل + دوزبانه', en: 'Full AI Dub + Dual Sub' },
      gradient: 'linear-gradient(135deg, #06b6d4 0%, #0369a1 54%, #08121f 100%)',
      title: { fa: 'تحلیل داده و تسلط بر SQL در پروژه‌های واقعی', en: 'SQL & Data Analytics for Real Projects' },
      desc: { fa: 'نوشتن کوئری‌های تحلیلی تمیز، Window Functions، بهینه‌سازی ایندکس و تبدیل داده‌های خام به گزارش‌های کاربردی.', en: 'Write clean analytical queries, master window functions, tune indexes, and turn raw tables into insights.' },
      sampleSubFa: '«با Window Functions می‌توانیم بدون از دست دادن جزئیات هر ردیف، مجموع تجمعی و رتبه‌بندی را محاسبه کنیم.»',
      sampleSubEn: '"With window functions, we can compute running totals and rankings without collapsing individual rows."'
    },
    {
      id: 'web-performance-js',
      category: 'code',
      categoryLabel: { fa: 'برنامه‌نویسی و بک‌اند', en: 'Programming & Backend' },
      level: { fa: 'متوسط تا پیشرفته', en: 'Mid to Advanced' },
      duration: { fa: '۱۰ ساعت', en: '10h' },
      lessons: { fa: '۲۶ درس', en: '26 lessons' },
      dubStatus: { fa: 'زیرنویس دوزبانه', en: 'Dual Subtitles' },
      gradient: 'linear-gradient(135deg, #38bdf8 0%, #0284c7 45%, #0b1628 100%)',
      title: { fa: 'جاوااسکریپت مدرن و بهینه‌سازی سرعت وب', en: 'Modern JavaScript & Web Performance' },
      desc: { fa: 'درک عمیق Event Loop، شاخص‌های Core Web Vitals و ساخت رابط‌های کاربری سبک، پرسرعت و واکنش‌گرا.', en: 'Deep dive into the event loop, Core Web Vitals, and crafting lightweight, instantaneous web interfaces.' },
      sampleSubFa: '«هر میلی‌ثانیه تاخیر در رندر اولیه مستقیماً روی تجربه کاربری و نرخ تبدیل محصول اثر می‌گذارد.»',
      sampleSubEn: '"Every millisecond of initial render delay directly impacts user experience and product conversion."'
    },
    {
      id: '3d-interactive-design',
      category: 'design',
      categoryLabel: { fa: 'سه‌بعدی و طراحی', en: '3D & Design' },
      level: { fa: 'مقدماتی تا متوسط', en: 'Beginner to Mid' },
      duration: { fa: '۱۲ ساعت', en: '12h' },
      lessons: { fa: '۳۰ درس', en: '30 lessons' },
      dubStatus: { fa: 'دوبله کامل + دوزبانه', en: 'Full AI Dub + Dual Sub' },
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #4338ca 52%, #0a1020 100%)',
      title: { fa: 'طراحی سه‌بعدی و رابط‌های تعاملی برای وب', en: '3D Modeling & Interactive UI Design' },
      desc: { fa: 'اصول نورپردازی، متریال‌سازی و ترکیب هوشمند عناصر سه‌بعدی مینیمال با سیستم‌های طراحی تمیز و مدرن.', en: 'Explore lighting, materials, and blending minimal 3D elements into clean, modern digital interfaces.' },
      sampleSubFa: '«نورپردازی دقیق می‌تواند ساده‌ترین فرم هندسی را به یک نقطه کانونی سینمایی و حرفه‌ای تبدیل کند.»',
      sampleSubEn: '"Thoughtful lighting can transform the simplest geometric shape into a cinematic, professional focal point."'
    }
  ];

  // Editable launch placeholder metrics — replace with live figures as courses publish
  const METRICS = [
    { value: { fa: '+۱۲۰', en: '120+' }, label: { fa: 'ساعت آموزش منتخب (در صف انتشار)', en: 'Hours of curated content (planned)' } },
    { value: { fa: '۳ حالت', en: '3 Modes' }, label: { fa: 'دوبله، دوزبانه و زبان اصلی', en: 'AI dub, dual sub, and original' } },
    { value: { fa: '۹۸٪', en: '98%' }, label: { fa: 'دقت همگام‌سازی زیرنویس', en: 'Subtitle sync accuracy target' } },
    { value: { fa: 'رایگان', en: 'Free' }, label: { fa: 'دسترسی به دموها در فاز اول', en: 'MVP demos during Phase 1' } }
  ];

  const TRANSCRIPT = [
    {
      time: 0, label: '00:00',
      fa: 'شبکه‌های عصبی با تنظیم وزن‌ها، الگوهای پیچیده داده را یاد می‌گیرند.',
      en: 'Neural networks learn complex data patterns by adjusting their weights.'
    },
    {
      time: 6, label: '00:06',
      fa: 'در هر مرحله، تابع خطا میزان فاصله پیش‌بینی با پاسخ واقعی را می‌سنجد.',
      en: 'At each step, the loss function measures how far predictions are from truth.'
    },
    {
      time: 12, label: '00:12',
      fa: 'سپس الگوریتم Backpropagation گرادیان‌ها را به عقب منتقل می‌کند.',
      en: 'Then backpropagation propagates gradients backward through each layer.'
    },
    {
      time: 18, label: '00:18',
      fa: 'با تکرار این چرخه، مدل به‌تدریج دقیق‌تر و قابل اعتمادتر می‌شود.',
      en: 'By repeating this cycle, the model gradually becomes more accurate.'
    }
  ];

  const ROADMAPS = [
    {
      title: { fa: 'هوش مصنوعی و پایتون', en: 'AI & Python' },
      duration: { fa: '۸ هفته', en: '8 weeks' },
      steps: {
        fa: ['مبانی پایتون و کار با داده', 'آمار کاربردی و Scikit-Learn', 'شبکه‌های عصبی و Deep Learning', 'ساخت پروژه LLM و RAG'],
        en: ['Python & data foundations', 'Applied stats & Scikit-Learn', 'Neural nets & Deep Learning', 'Build an LLM & RAG app']
      }
    },
    {
      title: { fa: 'وب مدرن و بک‌اند', en: 'Modern Web & Backend' },
      duration: { fa: '۱۰ هفته', en: '10 weeks' },
      steps: {
        fa: ['HTML، CSS و جاوااسکریپت مدرن', 'بهینه‌سازی سرعت و تجربه کاربری', 'طراحی REST API و احراز هویت', 'دیتابیس SQL و استقرار کلود'],
        en: ['HTML, CSS & modern JS', 'Performance & UX polish', 'REST APIs & authentication', 'SQL databases & cloud deploy']
      }
    },
    {
      title: { fa: 'طراحی سه‌بعدی و تعاملی', en: '3D & Interactive Design' },
      duration: { fa: '۶ هفته', en: '6 weeks' },
      steps: {
        fa: ['مدل‌سازی فرم‌های مینیمال', 'نورپردازی و متریال‌های مدرن', 'ترکیب عناصر سه‌بعدی در وب', 'طراحی سیستم و پروتوتایپ نهایی'],
        en: ['Minimal 3D form modeling', 'Lighting & modern materials', 'Integrating 3D into web UI', 'Design systems & final prototype']
      }
    }
  ];

  const FEATURES = [
    {
      icon: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
      title: { fa: 'دوبله طبیعی هوش مصنوعی', en: 'Natural AI Dubbing' },
      desc: { fa: 'صدای روان فارسی با حفظ لحن مدرس و اصطلاحات تخصصی انگلیسی.', en: 'Smooth Persian voiceovers preserving instructor tone and technical terms.' }
    },
    {
      icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><line x1="7" y1="13" x2="17" y2="13"/><line x1="7" y1="16" x2="13" y2="16"/>',
      title: { fa: 'زیرنویس دوزبانه تعاملی', en: 'Interactive Dual Subtitles' },
      desc: { fa: 'نمایش همزمان فارسی و انگلیسی با امکان پرش سریع به هر جمله.', en: 'View Persian and English together with instant click-to-seek transcripts.' }
    },
    {
      icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
      title: { fa: 'پخش سبک و پرسرعت', en: 'Lightweight Fast Streaming' },
      desc: { fa: 'بهینه‌شده برای اینترنت موبایل و مشاهده روان با کمترین حجم مصرفی.', en: 'Optimized for mobile networks and smooth playback at low bandwidth.' }
    },
    {
      icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>',
      title: { fa: 'خلاصه درس و سورس‌کد', en: 'Summaries & Source Code' },
      desc: { fa: 'دسترسی سریع به نکات کلیدی هر جلسه و فایل‌های تمرینی همراه.', en: 'Quick chapter takeaways paired with downloadable exercise files.' }
    },
    {
      icon: '<circle cx="6" cy="18" r="3"/><circle cx="18" cy="6" r="3"/><path d="M8.5 16.5L15.5 7.5"/>',
      title: { fa: 'مسیرهای یادگیری هدفمند', en: 'Guided Roadmaps' },
      desc: { fa: 'چیدمان گام‌به‌گام دوره‌ها برای رسیدن به تسلط واقعی در هر مهارت.', en: 'Structured step-by-step paths to take you from basics to mastery.' }
    },
    {
      icon: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
      title: { fa: 'نشانه‌گذاری و پیگیری پیشرفت', en: 'Progress & Bookmarks' },
      desc: { fa: 'ذخیره نکات مهم و ادامه یادگیری دقیقاً از همان ثانیه قبلی.', en: 'Bookmark key moments and resume learning right where you left off.' }
    }
  ];

  const PRICING = [
    {
      id: 'free',
      featured: false,
      name: { fa: 'رایگان', en: 'Free' },
      monthly: { fa: '۰ تومان', en: '$0' },
      annual: { fa: '۰ تومان', en: '$0' },
      period: { fa: 'همیشه رایگان', en: 'Forever free' },
      desc: { fa: 'مناسب برای آشنایی با کیفیت دوبله و زیرنویس O,MR.', en: 'Explore the AI dubbing and dual-subtitle experience.' },
      features: {
        fa: ['دسترسی به دموهای فاز اول', 'زیرنویس دوزبانه نمونه', 'مرور مسیرهای یادگیری', 'ثبت پیشنهاد دوره جدید'],
        en: ['Phase 1 free demos', 'Sample dual subtitles', 'Browse learning roadmaps', 'Request new courses']
      },
      cta: { fa: 'شروع رایگان', en: 'Start Free' }
    },
    {
      id: 'pro',
      featured: true,
      badge: { fa: 'پیشنهاد ویژه', en: 'Most Popular' },
      name: { fa: 'حرفه‌ای', en: 'Pro' },
      monthly: { fa: '۲۹۰ هزار تومان', en: '$12' },
      annual: { fa: '۲۳۲ هزار تومان', en: '$9.6' },
      period: { fa: 'در ماه (فاز دوم)', en: 'per month (Phase 2)' },
      desc: { fa: 'برای یادگیرندگان جدی که می‌خواهند سریع‌تر رشد کنند.', en: 'For dedicated learners accelerating their technical skills.' },
      features: {
        fa: ['دوبله کامل فارسی همه دوره‌ها', 'دانلود خلاصه درس و سورس‌کد', 'نشانه‌گذاری نامحدود', 'کیفیت پخش بهینه موبایل'],
        en: ['Full AI dub on all courses', 'Summaries & source code', 'Unlimited bookmarks', 'Mobile-optimized streaming']
      },
      cta: { fa: 'ثبت‌نام لیست انتظار', en: 'Join Waitlist' }
    },
    {
      id: 'team',
      featured: false,
      name: { fa: 'تیمی', en: 'Team' },
      monthly: { fa: '۸۹۰ هزار تومان', en: '$39' },
      annual: { fa: '۷۱۲ هزار تومان', en: '$31' },
      period: { fa: 'تا ۵ عضو (فاز دوم)', en: 'up to 5 seats (Phase 2)' },
      desc: { fa: 'مناسب برای تیم‌های فنی، استارتاپ‌ها و گروه‌های دانشجویی.', en: 'Ideal for engineering teams, startups, and study groups.' },
      features: {
        fa: ['تمام امکانات طرح حرفه‌ای', 'مدیریت دسترسی اعضای تیم', 'اولویت در ترجمه دوره درخواستی', 'پشتیبانی اختصاصی'],
        en: ['Everything in Pro', 'Shared team seat management', 'Priority course dub requests', 'Dedicated support']
      },
      cta: { fa: 'تماس با ما', en: 'Contact Us' }
    }
  ];

  // Editable sample testimonials — replace with verified learner quotes after beta
  const TESTIMONIALS = [
    {
      initials: { fa: 'ام', en: 'AM' },
      name: { fa: 'امیرحسین مرادی', en: 'Amirhossein Moradi' },
      role: { fa: 'توسعه‌دهنده پایتون', en: 'Python Developer' },
      quote: {
        fa: '«قابلیت جابه‌جایی سریع بین زیرنویس دوزبانه و دوبله باعث شد مفاهیم RAG را خیلی سریع‌تر از همیشه یاد بگیرم.»',
        en: '"Switching smoothly between dual subtitles and AI dubbing helped me grasp RAG concepts way faster than before."'
      }
    },
    {
      initials: { fa: 'سح', en: 'SH' },
      name: { fa: 'سارا حسینی', en: 'Sara Hosseini' },
      role: { fa: 'تحلیل‌گر داده', en: 'Data Analyst' },
      quote: {
        fa: '«طراحی محیط خیلی تمیز و بدون حواس‌پرتی است. روی موبایل هم بدون افت سرعت و با کیفیت عالی پخش می‌شود.»',
        en: '"The interface is clean and distraction-free. It streams smoothly even on mobile data with crisp subtitles."'
      }
    },
    {
      initials: { fa: 'پک', en: 'PK' },
      name: { fa: 'پارسا کریمی', en: 'Parsa Karimi' },
      role: { fa: 'طراح محصول و سه‌بعدی', en: '3D & Product Designer' },
      quote: {
        fa: '«اینکه اصطلاحات اصلی انگلیسی در کنار توضیح روان فارسی حفظ می‌شود، بزرگ‌ترین مزیت O,MR است.»',
        en: '"Keeping the original English technical terms alongside clear Persian explanations is O,MR\'s biggest strength."'
      }
    }
  ];

  const FAQS = [
    {
      q: { fa: 'کیفیت دوبله هوش مصنوعی چطور است؟', en: 'How good is the AI dubbing quality?' },
      a: { fa: 'دوبله‌ها با مدل‌های پیشرفته تولید صوت ساخته شده و پیش از انتشار بازبینی می‌شوند تا اصطلاحات تخصصی به‌درستی حفظ شوند.', en: 'Dubs are generated with modern neural voices and reviewed before publishing to preserve technical terminology.' }
    },
    {
      q: { fa: 'آیا می‌توانم زیرنویس فارسی و انگلیسی را تغییر دهم؟', en: 'Can I toggle between Persian and English subtitles?' },
      a: { fa: 'بله، در هر لحظه می‌توانید بین حالت دوزبانه، فقط فارسی و فقط انگلیسی جابه‌جا شوید.', en: 'Yes, you can switch instantly between dual subtitles, Persian-only, and English-only modes.' }
    },
    {
      q: { fa: 'آیا روی موبایل و اینترنت ضعیف هم کار می‌کند؟', en: 'Does it work well on mobile and low bandwidth?' },
      a: { fa: 'بله، رابط کاربری کاملاً واکنش‌گرا است و استریم ویدیو برای مصرف حجم کمتر بهینه شده است.', en: 'Yes, the platform is fully responsive and designed for lightweight, low-bandwidth streaming.' }
    },
    {
      q: { fa: 'چطور می‌توانم یک دوره جدید پیشنهاد بدهم؟', en: 'How can I request a new course?' },
      a: { fa: 'از بخش لیست انتظار در انتهای صفحه، موضوع یا نام دوره مورد نظرتان را وارد کنید تا در اولویت قرار گیرد.', en: 'Use the waitlist form at the bottom of the page to suggest any course topic for our priority queue.' }
    },
    {
      q: { fa: 'آیا دسترسی در نسخه اولیه رایگان است؟', en: 'Is the MVP free to try?' },
      a: { fa: 'بله، در فاز اول تمام پیش‌نمایش‌ها و دموها کاملاً رایگان در دسترس هستند.', en: 'Yes, during Phase 1 all previews and demo lessons are completely free.' }
    },
    {
      q: { fa: 'سیستم پرداخت و کیف‌پول چه زمانی فعال می‌شود؟', en: 'When will wallet payments launch?' },
      a: { fa: 'در فاز دوم، امکان شارژ کیف‌پول و خرید تک‌دوره یا اشتراک به‌صورت شفاف فعال خواهد شد.', en: 'Wallet-based top-ups and pay-per-course access are planned for Phase 2.' }
    }
  ];

  const UI_TEXT = {
    fa: {
      docTitle: 'O,MR — از بهترین‌های جهان، به زبان خودت یاد بگیر',
      navCourses: 'دوره‌ها', navDubbing: 'دوبله هوشمند', navRoadmaps: 'مسیرهای یادگیری',
      navPricing: 'تعرفه‌ها', navFaq: 'سوالات متداول', navCta: 'شروع یادگیری',
      ariaLangToggle: 'تغییر زبان به انگلیسی',
      ariaThemeToLight: 'تغییر پوسته به روشن', ariaThemeToDark: 'تغییر پوسته به تاریک',
      ariaMenuOpen: 'باز کردن منو', ariaMenuClose: 'بستن منو',
      ariaPlayPause: 'پخش یا توقف پیش‌نمایش',
      ariaSeekBar: 'نوار زمان پیش‌نمایش',
      ariaSearch: 'جستجو در دوره‌ها',
      ariaBilling: 'تغییر به پرداخت سالانه',
      ariaModalClose: 'بستن پنجره',
      heroBadge: 'نسخه اولیه MVP · دسترسی رایگان به دموها',
      heroTitle: 'از بهترین‌های جهان،<br />به زبان خودت یاد بگیر',
      heroSubtitle: 'آموزش‌های برتر جهان، با دوبله و زیرنویس هوش مصنوعی',
      heroExplore: 'مشاهده دوره‌ها', heroDemo: 'تماشای دمو',
      heroPill1: 'دوبله طبیعی هوش مصنوعی', heroPill2: 'زیرنویس دوزبانه تعاملی', heroPill3: 'پخش سبک و پرسرعت',
      dubKicker: 'تجربه یادگیری بدون مرز', dubTitle: 'دوبله هوشمند و زیرنویس دوزبانه',
      dubDesc: 'با یک کلیک بین دوبله فارسی طبیعی، زیرنویس دوزبانه همزمان و متن اصلی انگلیسی جابه‌جا شوید.',
      dubTabDual: 'زیرنویس دوزبانه', dubTabFa: 'دوبله فارسی هوشمند', dubTabEn: 'متن اصلی انگلیسی',
      playerLesson: 'درس ۰۴ · شبکه‌های عصبی', transcriptTitle: 'متن همگام‌شده درس',
      pipe1Title: 'استخراج و رونویسی', pipe1Desc: 'تشخیص دقیق صدا و زمان‌بندی جملات اصلی',
      pipe2Title: 'ترجمه و دوبله تخصصی', pipe2Desc: 'حفظ اصطلاحات فنی با صدای طبیعی هوش مصنوعی',
      pipe3Title: 'همگام‌سازی و بازبینی', pipe3Desc: 'تنظیم زیرنویس دوزبانه و کنترل کیفیت نهایی',
      coursesKicker: 'کتابخانه آموزشی', coursesTitle: 'دوره‌های برگزیده',
      coursesDesc: 'دوره‌ها را بر اساس دسته‌بندی یا کلیدواژه جستجو کنید و پیش‌نمایش دوزبانه را ببینید.',
      searchPlaceholder: 'جستجو در دوره‌ها...', coursesEmpty: 'دوره‌ای با این فیلتر یا عبارت پیدا نشد.',
      catAll: 'همه', previewBtn: 'پیش‌نمایش',
      roadKicker: 'مسیر مشخص و هدفمند', roadTitle: 'مسیرهای یادگیری',
      roadDesc: 'به‌جای سردرگمی بین صدها ویدیو، قدم‌به‌قدم تا تسلط بر یک مهارت واقعی پیش بروید.',
      featKicker: 'چرا O,MR؟', featTitle: 'طراحی‌شده برای یادگیری عمیق',
      featDesc: 'همه ابزارهایی که برای درک سریع مفاهیم فنی و تمرین عملی نیاز دارید در یک محیط سبک.',
      priceKicker: 'تعرفه‌های شفاف', priceTitle: 'طرح مناسب خودتان را انتخاب کنید',
      priceDesc: 'در فاز اول، دموها و نمونه‌درس‌ها کاملاً رایگان است. پرداخت اعتباری و خرید تک‌دوره با کیف‌پول در فاز دوم فعال می‌شود.',
      billMonthly: 'ماهانه', billAnnual: 'سالانه', billDiscount: '۲۰٪ تخفیف',
      testKicker: 'نظر یادگیرندگان اولیه', testTitle: 'تجربه کاربران نسخه آزمایشی',
      faqKicker: 'پاسخ به سوالات رایج', faqTitle: 'سوالات متداول',
      waitKicker: 'دسترسی زودهنگام', waitTitle: 'به لیست انتظار O,MR بپیوندید',
      waitDesc: 'ایمیل یا آیدی تلگرام خود را ثبت کنید تا به‌محض انتشار دوره‌های جدید و نسخه کامل، به شما خبر دهیم.',
      waitContactLabel: 'ایمیل یا آیدی تلگرام', waitContactPh: 'name@example.com یا @telegram_id',
      waitTopicLabel: 'دوره یا موضوع پیشنهادی (اختیاری)', waitTopicPh: 'مثلاً: PyTorch، Docker یا Blender',
      waitSubmit: 'ثبت درخواست',
      footerTagline: 'آموزش‌های برتر جهان، با دوبله و زیرنویس هوش مصنوعی.',
      backToTop: 'بازگشت به بالا ↑', footerCredit: 'طراحی و توسعه توسط تیم O,MR',
      modalSubLabel: 'نمونه زیرنویس دوزبانه', modalCta: 'درخواست دسترسی', modalClose: 'بستن',
      demoTitle: 'دموی تجربه یادگیری O,MR',
      demoDesc: 'نمونه‌ای از پخش سبک همراه با دوبله هوشمند فارسی و زیرنویس دوزبانه همزمان.',
      demoCat: 'پیش‌نمایش پلتفرم',
      toastContactErr: 'لطفاً یک ایمیل معتبر یا آیدی تلگرام (با @) وارد کنید.',
      toastWaitlistOk: 'درخواست شما در لیست انتظار دمو ثبت شد. سپاس از همراهی شما!',
      toastStub: 'به‌زودی راه‌اندازی می‌شود!'
    },
    en: {
      docTitle: "O,MR — Learn from the World's Best, in Your Language",
      navCourses: 'Courses', navDubbing: 'AI Dubbing', navRoadmaps: 'Roadmaps',
      navPricing: 'Pricing', navFaq: 'FAQ', navCta: 'Start Learning',
      ariaLangToggle: 'Switch language to Persian',
      ariaThemeToLight: 'Switch to light theme', ariaThemeToDark: 'Switch to dark theme',
      ariaMenuOpen: 'Open menu', ariaMenuClose: 'Close menu',
      ariaPlayPause: 'Play or pause preview',
      ariaSeekBar: 'Preview playback timeline',
      ariaSearch: 'Search courses',
      ariaBilling: 'Toggle annual billing',
      ariaModalClose: 'Close modal',
      heroBadge: 'MVP Early Access · Free Demo Previews',
      heroTitle: "Learn from the World's Best,<br />in Your Language",
      heroSubtitle: 'آموزش‌های برتر جهان، با دوبله و زیرنویس هوش مصنوعی',
      heroExplore: 'Explore Courses', heroDemo: 'Watch Demo',
      heroPill1: 'Natural AI Dubbing', heroPill2: 'Interactive Dual Subtitles', heroPill3: 'Fast Low-Bandwidth Player',
      dubKicker: 'Learning Without Barriers', dubTitle: 'AI Dubbing & Dual Subtitles',
      dubDesc: 'Switch effortlessly between natural Persian AI dubbing, synced dual subtitles, and original English audio.',
      dubTabDual: 'Dual Subtitles', dubTabFa: 'AI Dub (FA)', dubTabEn: 'Original EN',
      playerLesson: 'Lesson 04 · Neural Networks', transcriptTitle: 'Synced Transcript',
      pipe1Title: 'Extract & Transcribe', pipe1Desc: 'Accurate speech recognition and sentence timestamps',
      pipe2Title: 'Translate & Dub', pipe2Desc: 'Natural AI voice preserving technical terminology',
      pipe3Title: 'Sync & Review', pipe3Desc: 'Dual subtitle alignment and final quality check',
      coursesKicker: 'Course Library', coursesTitle: 'Featured Courses',
      coursesDesc: 'Filter by category or search keywords to preview bilingual lesson samples.',
      searchPlaceholder: 'Search courses...', coursesEmpty: 'No courses matched your filter or search query.',
      catAll: 'All', previewBtn: 'Preview',
      roadKicker: 'Structured Paths', roadTitle: 'Learning Roadmaps',
      roadDesc: 'Follow step-by-step milestones instead of getting lost across scattered tutorials.',
      featKicker: 'Why O,MR?', featTitle: 'Built for Deep Learning',
      featDesc: 'Everything you need to understand complex technical topics quickly in a lightweight interface.',
      priceKicker: 'Transparent Pricing', priceTitle: 'Choose Your Plan',
      priceDesc: 'Phase 1 demos are completely free. Wallet-based pay-per-course access will launch in Phase 2.',
      billMonthly: 'Monthly', billAnnual: 'Annual', billDiscount: '20% off',
      testKicker: 'Early Feedback', testTitle: 'What Early Learners Say',
      faqKicker: 'Common Questions', faqTitle: 'Frequently Asked Questions',
      waitKicker: 'Early Access', waitTitle: 'Join the O,MR Waitlist',
      waitDesc: 'Leave your email or Telegram handle to get notified as soon as new dubbed courses launch.',
      waitContactLabel: 'Email or Telegram ID', waitContactPh: 'name@example.com or @telegram_id',
      waitTopicLabel: 'Suggested course topic (optional)', waitTopicPh: 'e.g. PyTorch, Docker, or Blender',
      waitSubmit: 'Join Waitlist',
      footerTagline: 'Top global courses with AI dubbing and dual subtitles.',
      backToTop: 'Back to top ↑', footerCredit: 'Built by the O,MR team',
      modalSubLabel: 'Bilingual Subtitle Sample', modalCta: 'Request Access', modalClose: 'Close',
      demoTitle: 'O,MR Learning Experience Demo',
      demoDesc: 'A quick preview of our lightweight player with natural Persian AI dubbing and synced dual subtitles.',
      demoCat: 'Platform Preview',
      toastContactErr: 'Please enter a valid email address or @telegram handle.',
      toastWaitlistOk: 'You are on the demo waitlist! Thanks for joining O,MR.',
      toastStub: 'channel is coming soon!'
    }
  };

  // App State
  let lang = localStorage.getItem('omr_lang') === 'en' ? 'en' : 'fa';
  let theme = localStorage.getItem('omr_theme') === 'light' ? 'light' : 'dark';
  let courses = FALLBACK_COURSES;
  let activeCategory = 'all';
  let searchQuery = '';
  let dubMode = 'dual';
  let annualBilling = false;

  // Player Simulation State
  const TOTAL_SEC = 24;
  let simTime = 0;
  let simPlaying = false;
  let simTimer = null;

  const html = document.documentElement;
  const $ = (id) => document.getElementById(id);

  // Hero Media Pipeline (idempotent single-shot .jpg -> .png fallback + CSS fallback)
  const heroSectionEl = document.querySelector('.hero');
  const heroEarthEl = $('heroEarth');
  const heroMediaEls = Array.from(document.querySelectorAll('.hero-media'));
  let heroInView = true;

  function getActiveHeroMedia() {
    return heroMediaEls.find((el) => el.dataset.themeMedia === theme) || null;
  }

  function updateHeroParallax() {
    const active = getActiveHeroMedia();
    if (!active) return;

    if (prefersReducedMotion || !heroInView) {
      if (prefersReducedMotion) active.style.setProperty('--hero-parallax', '0px');
      return;
    }

    const scrollTop = window.scrollY;
    const shift = Math.min(96, Math.round(scrollTop * 0.14));
    active.style.setProperty('--hero-parallax', `${shift}px`);
  }

  function syncHeroMediaState() {
    if (!heroEarthEl) return;
    const active = getActiveHeroMedia();

    heroMediaEls.forEach((el) => {
      if (el !== active) {
        el.style.setProperty('--hero-parallax', '0px');
      }
    });

    const showFallback = !active || active.dataset.loadFailed === 'true';
    heroEarthEl.classList.toggle('is-fallback', showFallback);
    updateHeroParallax();
  }

  function handleHeroMediaLoad(img) {
    delete img.dataset.loadFailed;
    img.dataset.loaded = 'true';
    syncHeroMediaState();
  }

  function handleHeroMediaError(img) {
    const fallbackSrc = img.dataset.fallbackSrc;
    if (fallbackSrc && img.dataset.fallbackApplied !== 'true') {
      img.dataset.fallbackApplied = 'true';
      img.src = fallbackSrc;
      return;
    }
    delete img.dataset.loaded;
    img.dataset.loadFailed = 'true';
    syncHeroMediaState();
  }

  function initHeroMedia() {
    heroMediaEls.forEach((img) => {
      if (img.dataset.mediaBound === 'true') return;
      img.dataset.mediaBound = 'true';

      img.addEventListener('load', () => handleHeroMediaLoad(img));
      img.addEventListener('error', () => handleHeroMediaError(img));

      if (img.complete) {
        if (img.naturalWidth > 0) handleHeroMediaLoad(img);
        else handleHeroMediaError(img);
      }
    });

    if (heroSectionEl && 'IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          heroInView = entries[0].isIntersecting;
          if (heroInView) updateHeroParallax();
        },
        { threshold: 0 }
      );
      heroObserver.observe(heroSectionEl);
    }

    syncHeroMediaState();
  }

  // Toast Helper
  function showToast(message) {
    const container = $('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

<<<<<<< HEAD
  // One-time .jpg -> .png fallback for Hero backdrop images
  function wireHeroMediaFallback() {
    document.querySelectorAll('.hero-media').forEach((img) => {
      img.addEventListener('error', () => {
        if (img.dataset.fallbackTried === '1') {
          img.style.visibility = 'hidden';
          return;
        }
        img.dataset.fallbackTried = '1';
        if (img.src.endsWith('.jpg')) {
          img.src = img.src.replace(/\.jpg$/, '.png');
        }
      });
    });
  }

=======
>>>>>>> 1cea7c279eac22e0f72e157f1f17f714a113e2cb
  // Theme
  function applyTheme(next) {
    theme = next;
    html.setAttribute('data-theme', theme);
    localStorage.setItem('omr_theme', theme);
<<<<<<< HEAD
=======
    const dict = UI_TEXT[lang];
    $('themeToggle').setAttribute('aria-label', theme === 'dark' ? dict.ariaThemeToLight : dict.ariaThemeToDark);
    syncHeroMediaState();
>>>>>>> 1cea7c279eac22e0f72e157f1f17f714a113e2cb
  }

  // Render Functions
  function renderMetrics() {
    $('metricsGrid').innerHTML = METRICS.map((m) => `
      <div class="metric-card">
        <div class="metric-value">${m.value[lang]}</div>
        <div class="metric-label">${m.label[lang]}</div>
      </div>
    `).join('');
  }

  function getActiveTranscriptIndex() {
    let idx = 0;
    for (let i = 0; i < TRANSCRIPT.length; i++) {
      if (simTime >= TRANSCRIPT[i].time) idx = i;
    }
    return idx;
  }

  function renderTranscript() {
    const activeIdx = getActiveTranscriptIndex();
    $('transcriptList').innerHTML = TRANSCRIPT.map((item, idx) => `
      <button type="button" class="transcript-item ${idx === activeIdx ? 'active' : ''}" data-time="${item.time}">
        <div class="tr-time">${item.label}</div>
        <div class="tr-fa">${item.fa}</div>
        <div class="tr-en">${item.en}</div>
      </button>
    `).join('');

    $('transcriptList').querySelectorAll('.transcript-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        simTime = Number(btn.dataset.time);
        updatePlayerUI();
      });
    });
  }

  function updatePlayerUI() {
    const idx = getActiveTranscriptIndex();
    const item = TRANSCRIPT[idx];
    const subFa = $('activeSubFa');
    const subEn = $('activeSubEn');
    const badge = $('playerModeBadge');

    if (dubMode === 'dual') {
      subFa.textContent = item.fa;
      subEn.textContent = item.en;
      subFa.style.display = 'block';
      subEn.style.display = 'block';
      badge.textContent = lang === 'fa' ? 'زیرنویس دوزبانه' : 'Dual Subtitles';
    } else if (dubMode === 'fa') {
      subFa.textContent = item.fa;
      subFa.style.display = 'block';
      subEn.style.display = 'none';
      badge.textContent = lang === 'fa' ? 'دوبله فارسی' : 'AI Dub (FA)';
    } else {
      subEn.textContent = item.en;
      subFa.style.display = 'none';
      subEn.style.display = 'block';
      badge.textContent = lang === 'fa' ? 'انگلیسی اصلی' : 'Original EN';
    }

    const pct = Math.min(100, (simTime / TOTAL_SEC) * 100);
    $('playerProgress').style.width = `${pct}%`;
    $('playerTrack').setAttribute('aria-valuenow', String(simTime));
    const fmt = (s) => `00:${String(Math.floor(s)).padStart(2, '0')}`;
    $('playerTime').textContent = `${fmt(simTime)} / 00:${TOTAL_SEC}`;

    $('transcriptList').querySelectorAll('.transcript-item').forEach((el, i) => {
      el.classList.toggle('active', i === idx);
    });
  }

  function togglePlayback() {
    simPlaying = !simPlaying;
    $('simPlayBtn').classList.toggle('playing', simPlaying);
    $('waveform').classList.toggle('playing', simPlaying);

    if (simPlaying) {
      simTimer = setInterval(() => {
        simTime += 1;
        if (simTime > TOTAL_SEC) simTime = 0;
        updatePlayerUI();
      }, 1000);
    } else {
      clearInterval(simTimer);
    }
  }

  function getCategories() {
    const map = new Map();
    map.set('all', UI_TEXT[lang].catAll);
    courses.forEach((c) => {
      if (!map.has(c.category)) map.set(c.category, c.categoryLabel[lang]);
    });
    return Array.from(map.entries());
  }

  function renderFilterChips() {
    const cats = getCategories();
    $('filterChips').innerHTML = cats.map(([key, label]) => `
      <button type="button" class="chip ${activeCategory === key ? 'active' : ''}" data-cat="${key}">${label}</button>
    `).join('');

    $('filterChips').querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeCategory = chip.dataset.cat;
        renderFilterChips();
        renderCourses();
      });
    });
  }

  function renderCourses() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = courses.filter((c) => {
      const catOk = activeCategory === 'all' || c.category === activeCategory;
      const text = `${c.title.fa} ${c.title.en} ${c.desc.fa} ${c.desc.en} ${c.categoryLabel.fa} ${c.categoryLabel.en}`.toLowerCase();
      return catOk && (!q || text.includes(q));
    });

    $('coursesEmpty').hidden = filtered.length > 0;
    $('coursesGrid').innerHTML = filtered.map((c) => `
      <article class="course-card">
        <div class="course-cover" style="background: ${c.gradient};">
          <span class="course-cat-badge">${c.categoryLabel[lang]}</span>
          <span class="course-dub-badge">${c.dubStatus[lang]}</span>
        </div>
        <div class="course-body">
          <h3 class="course-title">${c.title[lang]}</h3>
          <p class="course-desc">${c.desc[lang]}</p>
          <div class="course-meta">
            <span>${c.level[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>${c.duration[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>${c.lessons[lang]}</span>
          </div>
          <div class="course-footer">
            <button type="button" class="btn btn-secondary btn-sm course-preview-btn" data-id="${c.id}">${UI_TEXT[lang].previewBtn}</button>
          </div>
        </div>
      </article>
    `).join('');

    $('coursesGrid').querySelectorAll('.course-preview-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const course = courses.find((item) => item.id === btn.dataset.id);
        if (course) openCourseModal(course);
      });
    });
  }

  function renderRoadmaps() {
    $('roadmapsGrid').innerHTML = ROADMAPS.map((r) => `
      <div class="roadmap-card">
        <div class="roadmap-header">
          <h3 class="roadmap-title">${r.title[lang]}</h3>
          <span class="roadmap-duration">${r.duration[lang]}</span>
        </div>
        <ol class="roadmap-steps">
          ${r.steps[lang].map((s, i) => `
            <li><span class="milestone-num">${i + 1}</span><span>${s}</span></li>
          `).join('')}
        </ol>
      </div>
    `).join('');
  }

  function renderFeatures() {
    $('featuresGrid').innerHTML = FEATURES.map((f) => `
      <div class="feature-card">
        <div class="feature-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${f.icon}</svg>
        </div>
        <h3>${f.title[lang]}</h3>
        <p>${f.desc[lang]}</p>
      </div>
    `).join('');
  }

  function renderPricing() {
    $('pricingGrid').innerHTML = PRICING.map((p) => `
      <div class="price-card ${p.featured ? 'featured' : ''}">
        ${p.featured && p.badge ? `<span class="popular-tag">${p.badge[lang]}</span>` : ''}
        <div class="price-name">${p.name[lang]}</div>
        <div>
          <span class="price-amount">${annualBilling ? p.annual[lang] : p.monthly[lang]}</span>
          <span class="price-period"> / ${p.period[lang]}</span>
        </div>
        <p class="price-desc">${p.desc[lang]}</p>
        <ul class="price-features">
          ${p.features[lang].map((feat) => `<li>${feat}</li>`).join('')}
        </ul>
        <a href="#waitlist" class="btn ${p.featured ? 'btn-primary' : 'btn-secondary'}">${p.cta[lang]}</a>
      </div>
    `).join('');
  }

  function renderTestimonials() {
    $('testimonialsGrid').innerHTML = TESTIMONIALS.map((t) => `
      <article class="testimonial-card">
        <p class="testimonial-quote">${t.quote[lang]}</p>
        <div class="testimonial-author">
          <span class="avatar-badge" aria-hidden="true">${t.initials[lang]}</span>
          <div>
            <div class="author-name">${t.name[lang]}</div>
            <div class="author-role">${t.role[lang]}</div>
          </div>
        </div>
      </article>
    `).join('');
  }

  function renderFAQ() {
    $('faqList').innerHTML = FAQS.map((f, i) => `
      <div class="faq-item">
        <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="faq-ans-${i}">
          <span>${f.q[lang]}</span>
          <span class="faq-plus" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer" id="faq-ans-${i}" hidden>${f.a[lang]}</div>
      </div>
    `).join('');

    $('faqList').querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const ans = document.getElementById(btn.getAttribute('aria-controls'));
        btn.setAttribute('aria-expanded', String(!expanded));
        ans.hidden = expanded;
      });
    });
  }

  function applyLanguage(next) {
    lang = next;
    html.lang = lang;
    html.dir = lang === 'fa' ? 'rtl' : 'ltr';
    localStorage.setItem('omr_lang', lang);

    const dict = UI_TEXT[lang];
    document.title = dict.docTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        if (key === 'heroTitle') el.innerHTML = dict[key];
        else el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key]) el.placeholder = dict[key];
    });

    $('langToggle').setAttribute('aria-label', dict.ariaLangToggle);
    $('themeToggle').setAttribute('aria-label', theme === 'dark' ? dict.ariaThemeToLight : dict.ariaThemeToDark);
    $('mobileMenuBtn').setAttribute('aria-label', $('mobileDrawer').hidden ? dict.ariaMenuOpen : dict.ariaMenuClose);
    $('simPlayBtn').setAttribute('aria-label', dict.ariaPlayPause);
    $('playerTrack').setAttribute('aria-label', dict.ariaSeekBar);
    $('courseSearch').setAttribute('aria-label', dict.ariaSearch);
    $('billingSwitch').setAttribute('aria-label', dict.ariaBilling);
    $('modalCloseBtn').setAttribute('aria-label', dict.ariaModalClose);

    document.querySelectorAll('.lang-opt').forEach((opt) => {
      opt.classList.toggle('active', opt.dataset.lang === lang);
    });

    renderMetrics();
    renderTranscript();
    updatePlayerUI();
    renderFilterChips();
    renderCourses();
    renderRoadmaps();
    renderFeatures();
    renderPricing();
    renderTestimonials();
    renderFAQ();
  }

  // Accessible Reusable Modal
  let lastFocusedEl = null;

  function openModal({ category, title, desc, subFa, subEn, meta }) {
    lastFocusedEl = document.activeElement;
    $('modalCategory').textContent = category;
    $('modalTitle').textContent = title;
    $('modalDesc').textContent = desc;
    $('modalSubFa').textContent = subFa;
    $('modalSubEn').textContent = subEn;
    $('modalMeta').innerHTML = meta.map((m) => `<span>${m}</span>`).join(' · ');
    $('previewModal').hidden = false;
    $('modalCloseBtn').focus();
  }

  function openCourseModal(c) {
    openModal({
      category: c.categoryLabel[lang],
      title: c.title[lang],
      desc: c.desc[lang],
      subFa: c.sampleSubFa,
      subEn: c.sampleSubEn,
      meta: [c.level[lang], c.duration[lang], c.lessons[lang], c.dubStatus[lang]]
    });
  }

  function openDemoModal() {
    const dict = UI_TEXT[lang];
    openModal({
      category: dict.demoCat,
      title: dict.demoTitle,
      desc: dict.demoDesc,
      subFa: TRANSCRIPT[0].fa,
      subEn: TRANSCRIPT[0].en,
      meta: lang === 'fa'
        ? ['دوبله فارسی', 'زیرنویس دوزبانه', 'پخش سبک']
        : ['AI Dub (FA)', 'Dual Subtitles', 'Lightweight Player']
    });
  }

  function closeModal() {
    $('previewModal').hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  // Fetch courses.json with embedded fallback
  async function loadCourses() {
    try {
      const res = await fetch('courses.json');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length) {
          courses = data;
          renderFilterChips();
          renderCourses();
        }
      }
    } catch {
      // Embedded fallback array remains active (e.g. local file:// access)
    }
  }

<<<<<<< HEAD
  // Scroll Progress & Hero Media Parallax
  function setupScrollEffects() {
    let ticking = false;
    const progressEl = $('scrollProgress');
=======
  // Scroll Progress, Active Hero Parallax & Scroll Reveals
  function setupScrollEffects() {
    let ticking = false;
    const progressEl = $('scrollProgress');

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressEl.style.width = `${pct}%`;

      updateHeroParallax();
      ticking = false;
    };
>>>>>>> 1cea7c279eac22e0f72e157f1f17f714a113e2cb

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
<<<<<<< HEAD
      window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressEl.style.width = `${pct}%`;

        if (!prefersReducedMotion && scrollTop < window.innerHeight * 1.1) {
          const activeMedia = document.querySelector(theme === 'dark' ? '.earth-dark' : '.blackhole-light');
          if (activeMedia) {
            activeMedia.style.transform = `translate3d(-50%, ${Math.round(scrollTop * 0.12)}px, 0)`;
          }
        }
        ticking = false;
      });
=======
      window.requestAnimationFrame(updateScroll);
>>>>>>> 1cea7c279eac22e0f72e157f1f17f714a113e2cb
    }, { passive: true });

    updateScroll();

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    }
  }

  // Bind Events
  function bindEvents() {
    $('themeToggle').addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
    $('langToggle').addEventListener('click', () => applyLanguage(lang === 'fa' ? 'en' : 'fa'));

    // Mobile Drawer
    const menuBtn = $('mobileMenuBtn');
    const drawer = $('mobileDrawer');
    menuBtn.addEventListener('click', () => {
      const isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
      menuBtn.setAttribute('aria-label', isOpen ? UI_TEXT[lang].ariaMenuOpen : UI_TEXT[lang].ariaMenuClose);
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', UI_TEXT[lang].ariaMenuOpen);
      });
    });

    // Demo & Modal
    $('watchDemoBtn').addEventListener('click', openDemoModal);
    $('modalCloseBtn').addEventListener('click', closeModal);
    $('modalCloseSecondary').addEventListener('click', closeModal);
    $('modalCtaBtn').addEventListener('click', closeModal);
    $('previewModal').addEventListener('click', (e) => {
      if (e.target === $('previewModal')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('previewModal').hidden) closeModal();
    });

    // Dubbing Mode Tabs
    document.querySelectorAll('.dub-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        dubMode = tab.dataset.mode;
        document.querySelectorAll('.dub-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        updatePlayerUI();
      });
    });

    // Simulated Player + RTL-aware Seeking
    $('simPlayBtn').addEventListener('click', togglePlayback);
    $('playerTrack').addEventListener('click', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const rawRatio = html.dir === 'rtl'
        ? (rect.right - e.clientX) / rect.width
        : (e.clientX - rect.left) / rect.width;
      const ratio = Math.max(0, Math.min(1, rawRatio));
      simTime = Math.round(ratio * TOTAL_SEC);
      updatePlayerUI();
    });
    $('playerTrack').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = html.dir === 'rtl' ? -1 : 1;
        const delta = e.key === 'ArrowRight' ? 2 * dir : -2 * dir;
        simTime = Math.max(0, Math.min(TOTAL_SEC, simTime + delta));
        updatePlayerUI();
      }
    });

    // Course Search
    $('courseSearch').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderCourses();
    });

    // Pricing Billing Toggle
    $('billingSwitch').addEventListener('click', () => {
      annualBilling = !annualBilling;
      $('billingSwitch').setAttribute('aria-checked', String(annualBilling));
      renderPricing();
    });

    // Waitlist Form
    $('waitlistForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const contact = $('waitlistContact').value.trim();
      const topic = $('waitlistTopic').value.trim();
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
      const isTelegram = /^@[a-zA-Z0-9_]{4,}$/.test(contact);

      if (!isEmail && !isTelegram) {
        showToast(UI_TEXT[lang].toastContactErr);
        return;
      }

      const queue = JSON.parse(localStorage.getItem('omr_waitlist') || '[]');
      queue.push({ contact, topic, lang, createdAt: new Date().toISOString() });
      localStorage.setItem('omr_waitlist', JSON.stringify(queue));

      /*
      // Ready for future Cloudflare Pages Functions + D1 integration:
      fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contact, topic, lang })
      }).catch(() => {});
      */

      e.target.reset();
      showToast(UI_TEXT[lang].toastWaitlistOk);
    });

    // Footer stub links
    document.querySelectorAll('.stub-link').forEach((btn) => {
      btn.addEventListener('click', () => {
        showToast(`${btn.dataset.stub} — ${UI_TEXT[lang].toastStub}`);
      });
    });
  }

  // Initialize
<<<<<<< HEAD
  wireHeroMediaFallback();
=======
  initHeroMedia();
>>>>>>> 1cea7c279eac22e0f72e157f1f17f714a113e2cb
  applyTheme(theme);
  applyLanguage(lang);
  bindEvents();
  setupScrollEffects();
  loadCourses();
})();
