// translation.js — Bilingual Translation Dictionaries & State Controller

export const translations = {
  ar: {
    // Navigation
    nav_home: 'الرئيسية',
    nav_about: 'من نحن',
    nav_manifesto: 'البيان',
    nav_services: 'خدماتنا',
    nav_approach: 'منهجيتنا',
    nav_faq: 'الأسئلة الشائعة',
    nav_contact: 'تواصل معنا',
    nav_portal: 'بوابة العملاء',
    nav_logout: 'تسجيل الخروج',
    nav_welcome: 'أهلاً بك،',
    nav_partner: 'شريك وايت برايم',

    // Hero Section
    hero_eyebrow: '/ وايت برايم للمقاولات الإنشائية',
    hero_title_1: 'وايت برايم',
    hero_title_2: 'ريادة هندسية',
    hero_subtitle: 'صياغة المنشآت بلغة المواد الحية وقوانين الهندسة الفاخرة.',
    hero_cta: 'ابدأ مشروعك',
    hero_scroll: 'تصفح لتكتشف',
    preloader_subtitle: 'رؤية هندسية. تنفيذ دقيق.',

    // About Section
    about_eyebrow: 'من نحن',
    about_title_1: 'وايت برايم',
    about_title_2: 'ريادة هندسية.',
    about_subtext: '/ مقاولات عامة وتشييد معماري فاخر',
    about_p1: 'تأسست "وايت برايم" لتكون قوة دافعة في قطاع المقاولات العامة والتشييد المعماري الفاخر. نحن لا نبني مجرد هياكل، بل نصيغ معالم تعكس رؤية طموحة وتصميماً هندسياً لا يساوم على الجودة. نتبنى في كل مشروع فلسفة "الفخامة الهادئة" التي تتجلى في دقة التفاصيل، ومتانة الأساسات، ونقاء التشطيبات النهائية.',
    about_p2: 'ترتكز منهجيتنا الصارمة على التخطيط الاستباقي المتقدم والمطابقة الدقيقة لأعلى المواصفات الفنية. من مرحلة صب الخرسانات الظاهرة وهياكل الصلب المعقدة، وصولاً إلى كسوات الحجر الطبيعي وتطويع المساحات، ندير كل تفصيلة باحترافية مطلقة. فريقنا المتكامل من النخب الهندسية يضمن التزاماً صارماً بجداول التسليم دون المساس برقي النتيجة.',
    about_p3: 'نحن هنا لنرتقي بمفهوم التنفيذ، ونحوّل المخططات الأكثر تعقيداً إلى واقع ملموس يتحدى الزمن ويفوق تطلعات عملائنا.',
    value_1_num: '01.',
    value_1_title: 'الدقة المطلقة',
    value_1_desc: 'نطبق إجراءات دقيقة لمراقبة الجودة والتحقق من مطابقة التنفيذ للمخططات والمواصفات المعتمدة.',
    value_2_num: '02.',
    value_2_title: 'الصلابة البنيوية',
    value_2_desc: 'تشييد هياكل خرسانية وفولاذية مكشوفة تتسم بالقوة والأناقة المعمارية.',

    // Manifesto Section
    manifesto_subtitle: 'البيان المهني',
    manifesto_title_1: 'نحوّل المخططات',
    manifesto_title_2: 'إلى واقع',
    manifesto_title_3: 'يُبنى.',
    manifesto_sub: 'صياغة المنشآت بلغة المواد الحية وقوانين الهندسة',
    manifesto_p1: '<strong>وايت برايم للمقاولات العامة</strong><br>شريكك الموثوق في تنفيذ مشاريع بمختلف النطاقات والمتطلبات الفنية. نؤمن بأن جودة المشروع تبدأ من الطريقة المتبعة في التخطيط والتحضير، قبل أن تظهر في النتيجة النهائية.',
    manifesto_p2: 'نعمل على تنفيذ المشاريع بكفاءة ودقة متناهية، من أعمال صب الخرسانات الظاهرة وهياكل الصلب المكشوفة، إلى التسليم المتكامل. نهتم بتطويع المساحات وتلبية متطلبات التصاميم الأكثر تعقيداً.',

    // Services Section
    services_subtitle: 'دليل الخدمات',
    services_title: 'حلول التنفيذ المعماري المتكاملة',
    service_0_name: 'المقاولات العامة',
    service_0_sub: 'general contracting',
    service_1_name: 'أعمال الإنشاء والتنفيذ',
    service_1_sub: 'construction engineering',
    service_2_name: 'أعمال التشطيبات الراقية',
    service_2_sub: 'finish & custom fabrication',
    service_3_name: 'الأعمال الكهربائية والميكانيكية',
    service_3_sub: 'mep installations',
    service_4_name: 'إدارة وتنفيذ المشاريع',
    service_4_sub: 'project execution management',
    service_5_name: 'الترميم والتطوير الهيكلي',
    service_5_sub: 'structural renovation',

    // Approach Section
    approach_subtitle: 'منهجية التنفيذ',
    approach_title_1: 'منهجية واضحة.',
    approach_title_2: 'تنفيذ دقيق.',
    approach_desc: 'نتعامل مع تنفيذ الموقع كعملية تسلسلية متتابعة ودقيقة. يتم التحقق من الإحداثيات وتوجيه القوالب لضمان موثوقية الأداء وجودة البناء.',
    step_1_title: '٠١ / دراسة وتخطيط',
    step_1_subtitle: 'فهم وتحدد الأبعاد الهندسية للمشروع',
    step_1_desc: 'مراجعة وتحليل متطلبات المشروع، دراسة نطاق الأعمال الإنشائية وتفاصيل التجهيز قبل النزول للميدان.',
    step_2_title: '٠٢ / تنسيق وتجهيز',
    step_2_subtitle: 'تهيئة الموقع وتحضير الموارد والمعدات',
    step_2_desc: 'تنظيم مراحل العمل، تنسيق مهندسي الإشراف، وتوفير كافة الإمدادات والمخططات التفصيلية المعتمدة.',
    step_3_title: '٠٣ / تنفيذ',
    step_3_subtitle: 'تحويل المخططات والرسومات الإنشائية إلى صروح قائمة',
    step_3_desc: 'بدء الحفر والتدعيم، أعمال صب الخرسانات وتركيب الهياكل المعدنية بمهنية تضمن سلامة واستقرار المبنى.',
    step_4_title: '٠٤ / متابعة الجودة',
    step_4_subtitle: 'المراقبة المستمرة للمطابقة الهندسية للتنفيذ',
    step_4_desc: 'إخضاع المواد والمنشآت للفحوصات الهندسية ومتابعة جودة التشطيب والتوصيلات لضمان التوافق المطلق.',
    step_5_title: '٠٥ / تسليم',
    step_5_subtitle: 'إنهاء مراحل العمل والتدقيق النهائي للمشروع',
    step_5_desc: 'استكمال التشطيبات النهائية ومراجعة المطابقات مع جهات الإشراف تمهيداً للتسليم المعتمد للعميل.',

    // Why Us Section
    why_us_subtitle: 'لماذا وايت برايم؟',
    why_us_title_1: 'شريك تنفيذ',
    why_us_title_2: 'يمكنك',
    why_us_title_3: 'الاعتماد عليه.',
    why_us_desc: 'نؤمن أن نجاح المشروع لا يعتمد على التنفيذ وحده، بل على وضوح التخطيط، سرعة الاستجابة، إدارة التفاصيل، الالتزام بالمواصفات، والتواصل المستمر مع العميل طوال دورة المشروع.',
    why_us_p1_title: 'الجودة',
    why_us_p1_desc: 'تنفيذ متين يضمن استدامة المبنى لجيل بعد جيل.',
    why_us_p2_title: 'الدقة',
    why_us_p2_desc: 'التزام صارم بالمقاييس وأدق تفاصيل المخطط.',
    why_us_p3_title: 'الالتزام',
    why_us_p3_desc: 'إدارة منضبطة لمراحل وتواريخ تسليم بنود العقد.',
    why_us_p4_title: 'الموثوقية',
    why_us_p4_desc: 'الشفافية الكاملة في توريد المواد وإدارة الميزانيات.',

    // FAQ Section
    faq_subtitle: 'الأسئلة الشائعة',
    faq_title: 'أجوبة الموثوقية الهندسية',
    faq_q1: 'ما هو نطاق المشاريع التي تتولى وايت برايم تنفيذها؟',
    faq_a1: 'نتخصص في تنفيذ المشاريع السكنية الفاخرة، المجمعات التجارية الراقية، والأعمال الإنشائية المعقدة التي تتطلب دقة متناهية مثل الخرسانة الظاهرة (Fair-faced Concrete) والهياكل الإنشائية المعدنية ذات التفاصيل الهندسية الصعبة.',
    faq_q2: 'كيف تضمنون جودة صب الخرسانة الظاهرة (Fair-faced Concrete)؟',
    faq_a2: 'نعتمد على خلاطات خرسانية مخصصة، ونستخدم قوالب خشبية مستوردة ومعالجة بدقة عالية، مع تطبيق أنظمة تدعيم صارمة لمنع أي انحناء أو عيوب بصرية، بالإضافة إلى الإشراف الهندسي المباشر أثناء عمليات الصب والفك.',
    faq_q3: 'هل تقدم شركة وايت برايم خدمات التصميم المعماري أم التنفيذ فقط؟',
    faq_a3: 'تركز وايت برايم بشكل أساسي على المقاولات والتنفيذ الهندسي الفاخر. نحن نعمل بتكامل مع المكاتب الاستشارية والجهات ذات العلاقة لضمان انسيابية التنفيذ، وتحويل المخططات والرسومات المعمارية إلى واقع ملموس بدقة هندسية مطلقة.',
    faq_q4: 'ما هي منهجية وايت برايم في إدارة وتنسيق جداول المشاريع؟',
    faq_a4: 'نتبع نظام تخطيط استباقي متطور يعتمد على تتبع المسار الحرج للمشروع، ومطابقة التوريدات وتنسيق مقاولي الباطن والفرق الهندسية عبر منصة إدارة مركزية، مما يضمن الالتزام التام بالتواريخ التعاقدية دون الإخلال بجودة البناء البنيوي.',

    // Contact Form & Telemetry details
    contact_headline: 'مقر التأسيس',
    contact_lead: 'نشارك حصرياً المطورين والمصممين المعماريين الذين يثمنون الموثوقية واستقرار الهيكل الإنشائي والالتزام التام بالتعليمات.',
    contact_office_label: 'المكتب الرئيسي:',
    contact_office_address: 'مكة المكرمة - الحمراء ام الجود - خلف مدارس عبدالرحمن فقيه',
    contact_email_label: 'البريد الإلكتروني:',
    contact_phone_label: 'الهاتف:',
    contact_placeholder_name: 'الاسم الثنائي / الجهة المالكة',
    contact_placeholder_email: 'البريد الإلكتروني',
    contact_placeholder_phone: 'رقم الجوال',
    contact_select_default: 'اختر نطاق الأعمال الهندسي...',
    contact_select_concrete: 'صب خرساني متكامل',
    contact_select_steel: 'هياكل معدنية وزجاجية',
    contact_select_civil: 'بنية تحتية كبرى',
    contact_select_other: 'أعمال مقاولات مخصصة',
    contact_placeholder_brief: 'تفاصيل المشروع والحدود الإنشائية المطلوبة...',
    contact_btn_submit: 'إرسال الطلب',

    // Footer
    footer_desc_detailed: 'وايت برايم هي شركة سعودية رائدة في قطاع المقاولات العامة والتشييد المعماري الفاخر، ملتزمة بتقديم معايير هندسية صارمة لا تقبل المساومة لتنفيذ المشاريع الكبرى.',
    footer_title_links: 'روابط سريعة',
    footer_title_contact: 'معلومات التواصل',
    footer_label_office: 'المكتب:',
    footer_label_email: 'البريد:',
    footer_label_phone: 'الهاتف:',
    footer_rights: '© 2026 شركة وايت برايم للمقاولات العامة. جميع الحقوق محفوظة.',
    footer_back_to_top: 'العودة للأعلى ↑',
    footer_service_1: 'مقاولات عامة إنسيابية',
    footer_service_2: 'صب الخرسانة الظاهرة',
    footer_service_3: 'هياكل معدنية معقدة',
    footer_service_4: 'تشطيبات معمارية فاخرة',
    footer_service_5: 'أنظمة إلكتروميكانيكية',
    footer_service_6: 'إدارة مشاريع متكاملة',

    // Client gateway Auth Lock (landing page contact section overlay)
    form_title: 'ابدأ مشروعك الهندسي الآن',
    form_label_name: 'اسم الجهة المالكة / العميل:',
    form_label_email: 'البريد الإلكتروني للاتصال:',
    form_label_phone: 'رقم الجوال للتواصل:',
    form_label_scope: 'نطاق الأعمال الهندسي المطلوب:',
    form_scope_default: '-- اختر النطاق الهندسي المناسب لطلبك --',
    form_scope_concrete: 'صب خرساني متكامل (Monolithic Concrete)',
    form_scope_steel: 'هياكل معدنية وزجاجية (Steel Structures)',
    form_scope_civil: 'بنية تحتية كبرى (Civil Engineering)',
    form_scope_other: 'أعمال مقاولات أخرى',
    form_label_brief: 'نبذة مختصرة عن نطاق وتفاصيل المشروع:',
    form_btn_submit: 'إرسال طلب المشروع والمطابقة الفنية',
    form_auth_lock_text: 'يرجى تسجيل الدخول للتمكن من رفع طلبات المشاريع أو التقديرات الهندسية.',
    form_auth_lock_btn: '🔑 تسجيل الدخول لبوابة الشركاء',

    // Auth Pages (login.html)
    auth_login_title: 'تسجيل الدخول',
    auth_login_subtitle: 'الوصول للمخططات والتقارير الفنية الميدانية',
    auth_signup_title: 'إنشاء حساب جديد',
    auth_signup_subtitle: 'بوابة شركاء وايت برايم للمقاولات',
    auth_label_email: 'البريد الإلكتروني المهني',
    auth_label_password: 'كلمة المرور',
    auth_label_fname: 'الاسم الأول',
    auth_label_lname: 'الاسم الأخير',
    auth_label_phone: 'رقم الجوال',
    auth_remember: 'تذكرني',
    auth_forgot: 'نسيت كلمة المرور؟',
    auth_btn_login: 'دخول البوابة',
    auth_btn_signup: 'إنشاء الحساب وتفعيله',
    auth_no_account: 'ليس لديك حساب؟',
    auth_have_account: 'لديك حساب بالفعل؟',
    auth_go_signup: 'إنشاء حساب جديد',
    auth_go_login: 'تسجيل الدخول للبوابة',

    // Admin Dashboard (admin.html)
    admin_active_title: 'لوحة التحكم الهندسية',
    admin_logout: 'تسجيل الخروج',
    admin_tab_overview: '📊 نظرة عامة',
    admin_tab_submissions: '📥 طلبات المشاريع',
    admin_tab_clients: '👥 حسابات العملاء',
    admin_tab_quotations: '📝 منشئ العروض',
    admin_tab_settings: '⚙️ إعدادات البوابة',
    admin_tab_website: '🌐 زيارة الموقع',
    admin_refresh: '🔄 Refresh Feed',
    
    // Admin Overview
    admin_overview_title: 'مؤشرات قاعدة البيانات',
    admin_total_requests: 'إجمالي طلبات المشاريع',
    admin_concrete_requests: 'طلبات الصب الخرساني',
    admin_steel_requests: 'طلبات الهياكل المعدنية',
    admin_civil_requests: 'طلبات البنية التحتية',
    admin_other_requests: 'طلبات أعمال أخرى',
    admin_analytics_title: 'تحليلات وتفاعل حسابات البوابة',
    admin_registered_accounts: 'إجمالي الحسابات المسجلة',
    admin_active_accounts: 'عملاء نشطين (قدموا طلبات)',
    admin_inactive_accounts: 'عملاء خاملين (بلا طلبات)',
    admin_conversion_rate: 'معدل تحويل العملاء',
    admin_charts_title: 'التقارير والمخططات البيانية التفاعلية',
    admin_chart_scope_title: 'مخطط توزيع نطاقات المشاريع الإنشائية',
    admin_chart_activity_title: 'مخطط مقارنة التفاعل ونشاط البوابة',
    
    // Admin Submissions
    admin_sub_title: 'طلبات المشاريع الواردة من بوابة العملاء',
    admin_filter_scope: 'تصفية حسب النطاق الهندسي:',
    admin_filter_all: '-- عرض جميع النطاقات الهندسية --',
    admin_table_name: 'اسم العميل / الجهة',
    admin_table_email: 'البريد الإلكتروني',
    admin_table_phone: 'رقم الجوال',
    admin_table_scope: 'النطاق الهندسي',
    admin_table_brief: 'نبذة المشروع',
    admin_table_date: 'تاريخ التقديم',
    admin_table_actions: 'إجراءات',
    admin_table_delete: 'حذف',
    admin_table_empty: 'لا توجد طلبات مشاريع مسجلة في قاعدة البيانات حالياً.',

    // Admin Clients
    admin_clients_title: 'الحسابات المسجلة في البوابة',
    admin_clients_fname: 'الاسم الأول',
    admin_clients_lname: 'الاسم الأخير',
    admin_clients_phone: 'رقم الجوال',
    admin_clients_email: 'البريد الإلكتروني',
    admin_clients_empty: 'لا توجد حسابات عملاء مسجلة حالياً.',

    // Admin Quotations Builder
    admin_quo_title: 'منشئ عروض الأسعار والتقديرات الهندسية',
    admin_quo_card_title: 'بيانات العميل والمشروع الإنشائي',
    admin_quo_label_client: 'اسم العميل / الجهة المالكة:',
    admin_quo_label_project: 'نوع المشروع الإنشائي:',
    admin_quo_label_ref: 'الرقم المرجعي لعرض السعر:',
    admin_quo_label_date: 'تاريخ عرض السعر:',
    admin_quo_table_title: 'بيان بنود الأعمال والمواد',
    admin_quo_th_desc: 'بيان البند والاعمال المطلوبة',
    admin_quo_th_unit: 'الوحدة',
    admin_quo_th_qty: 'الكمية',
    admin_quo_th_price: 'سعر الوحدة (ريال)',
    admin_quo_th_total: 'الإجمالي (ريال)',
    admin_quo_th_actions: 'إجراء',
    admin_quo_btn_add: '➕ إضافة بند عمل جديد',
    admin_quo_notes_title: 'ملاحظات عرض السعر',
    admin_quo_notes_placeholder: 'اكتب شروط الدفع، بنود التشييد المحددة، أو جدول العمل الهندسي المتوقع...',
    admin_quo_calc_title: 'ملخص الحسابات المالية',
    admin_quo_calc_subtotal: 'الإجمالي قبل الضريبة:',
    admin_quo_calc_vat: 'ضريبة القيمة المضافة (15%):',
    admin_quo_calc_grand: 'المجموع النهائي شامل الضريبة:',
    admin_quo_btn_save: '✨ إنشاء وحفظ عرض السعر',
    admin_quo_btn_print: '🖨️ تصدير كـ PDF (طباعة A4)',
    admin_quo_btn_send: '💬 إرسال تفاصيل العرض واتساب',

    // Admin Settings
    admin_settings_title: 'إعدادات البوابة وقاعدة البيانات',
    admin_settings_connection: 'حالة الاتصال الفني',
    admin_settings_success: 'متصل بخادم Supabase بنجاح',
    admin_settings_endpoint: 'رابط السيرفر:',
    admin_settings_auth_method: 'طريقة المصادقة:',
    admin_settings_sql_guidelines: 'إرشادات تهيئة الجداول في لوحة سوبا بيس',
    admin_settings_sql_p: 'لتخزين تفاصيل المشاريع وتأكيد حسابات العملاء بشكل صحيح، تأكد من تنفيذ كود الـ SQL التالي في **SQL Editor** داخل لوحة تحكم سوبا بيس الخاصة بك:',

    // Modal Details
    modal_title: 'تفاصيل طلب المشروع',
    modal_section_title: 'بيانات المشروع المرسلة',
    modal_linked_title: 'الحساب المستخدم لإرسال الطلب',
    modal_label_name: 'الجهة المالكة / العميل:',
    modal_label_phone: 'رقم الجوال:',
    modal_label_email: 'البريد الإلكتروني:',
    modal_label_scope: 'نطاق الأعمال الهندسي:',
    modal_label_date: 'تاريخ الإرسال:',
    modal_label_brief: 'تفاصيل ونبذة المشروع:',
    modal_contact_wa: '💬 تواصل واتساب'
  },
  en: {
    // Navigation
    nav_home: 'Home',
    nav_about: 'About Us',
    nav_manifesto: 'Manifesto',
    nav_services: 'Services',
    nav_approach: 'Approach',
    nav_faq: 'FAQ',
    nav_contact: 'Contact Us',
    nav_portal: 'Client Portal',
    nav_logout: 'Log Out',
    nav_welcome: 'Welcome,',
    nav_partner: 'White Prime Partner',

    // Hero Section
    hero_eyebrow: '/ WHITE PRIME STRUCTURAL CONSTRUCTION',
    hero_title_1: 'WHITE PRIME',
    hero_title_2: 'ENGINEERING EXCELLENCE',
    hero_subtitle: 'Forging structures through living materials and luxury engineering.',
    hero_cta: 'Start Your Project',
    hero_scroll: 'Scroll to Discover',
    preloader_subtitle: 'Engineering Vision. Precise Execution.',

    // About Section
    about_eyebrow: 'About Us',
    about_title_1: 'White Prime:',
    about_title_2: 'Engineering Leadership.',
    about_subtext: '/ general contracting & luxury execution',
    about_p1: 'White Prime was established to be a driving force in the general contracting and luxury architectural construction sector. We do not just build structures; we craft landmarks that reflect an ambitious vision and engineering design that never compromises on quality. In every project, we adopt the philosophy of "quiet luxury" manifested in precision details, foundation durability, and pristine finishes.',
    about_p2: 'Our rigorous methodology is anchored in advanced proactive planning and precise matching of the highest technical specifications. From the stage of exposed concrete pouring and complex steel structures, to natural stone cladding and spatial adaptability, we manage every detail with absolute professionalism. Our integrated team of engineering elites ensures strict adherence to delivery schedules without compromising on the elegance of the result.',
    about_p3: 'We are here to elevate the concept of execution, turning the most complex blueprints into a tangible reality that challenges time and exceeds our clients\' expectations.',
    value_1_num: '01.',
    value_1_title: 'Absolute Precision',
    value_1_desc: 'Applying precise quality control procedures to verify execution compliance with approved blueprints and specifications.',
    value_2_num: '02.',
    value_2_title: 'Structural Solidity',
    value_2_desc: 'Constructing exposed concrete and steel frameworks that define strength and architectural elegance.',

    // Manifesto Section
    manifesto_subtitle: 'Professional Manifesto',
    manifesto_title_1: 'We Turn Blueprints',
    manifesto_title_2: 'Into Built',
    manifesto_title_3: 'Reality.',
    manifesto_sub: 'Forging structures through living materials and engineering rules',
    manifesto_p1: '<strong>White Prime General Contracting</strong><br>Your trusted partner in executing projects across different scopes and technical requirements. We believe that project quality begins in the way we plan and prepare, before it shows in the final result.',
    manifesto_p2: 'We execute projects with efficiency and extreme precision, from exposed concrete pouring and steel structures, to turnkey delivery. We adapt spaces to satisfy the most demanding architectural layout designs.',

    // Services Section
    services_subtitle: 'Services Directory',
    services_title: 'Integrated Architectural Execution Solutions',
    service_0_name: 'General Contracting',
    service_0_sub: '',
    service_1_name: 'Construction Engineering',
    service_1_sub: '',
    service_2_name: 'Finish & Custom Fabrication',
    service_2_sub: '',
    service_3_name: 'MEP Installations',
    service_3_sub: '',
    service_4_name: 'Project Execution Management',
    service_4_sub: '',
    service_5_name: 'Structural Renovation',
    service_5_sub: '',

    // Approach Section
    approach_subtitle: 'Our Approach',
    approach_title_1: 'Clear Methodology.',
    approach_title_2: 'Precise Execution.',
    approach_desc: 'We approach site execution as a sequential and precise process. Coordinates are verified and formworks are aligned to guarantee performance reliability and construction quality.',
    step_1_title: '01 / Study & Planning',
    step_1_subtitle: 'Understanding Project Engineering Dimensions',
    step_1_desc: 'Reviewing and analyzing project requirements, studying scope of works, and preparing details before site mobilization.',
    step_2_title: '02 / Coordination & Prep',
    step_2_subtitle: 'Site Mobilization, Resource & Equipment Setup',
    step_2_desc: 'Organizing work phases, coordinating supervision engineers, and providing all supplies and detailed shop drawings.',
    step_3_title: '03 / Structural Execution',
    step_3_subtitle: 'Translating Blueprints into Built Standing Structures',
    step_3_desc: 'Launching excavation, shoring, concrete pouring, and steel framing with expertise ensuring building safety and stability.',
    step_4_title: '04 / Quality Control',
    step_4_subtitle: 'Continuous Inspection of Engineering Compliance',
    step_4_desc: 'Subjecting materials and systems to lab tests, inspecting finishing quality and connections for absolute compatibility.',
    step_5_title: '05 / Final Handover',
    step_5_subtitle: 'Work Completion & Final Project Auditing',
    step_5_desc: 'Completing final touches and auditing compliance reports with supervising bodies prior to formal client handover.',

    // Why Us Section
    why_us_subtitle: 'Why White Prime?',
    why_us_title_1: 'An Execution',
    why_us_title_2: 'Partner You Can',
    why_us_title_3: 'Rely On.',
    why_us_desc: 'We believe that project success does not depend on execution alone, but on clarity of planning, speed of response, detail management, compliance with specifications, and continuous communication with the client throughout the project lifecycle.',
    why_us_p1_title: 'Quality',
    why_us_p1_desc: 'Solid execution ensuring structural longevity for generations.',
    why_us_p2_title: 'Precision',
    why_us_p2_desc: 'Strict compliance with metrics and blueprint details.',
    why_us_p3_title: 'Commitment',
    why_us_p3_desc: 'Disciplined scheduling of contract phase handovers.',
    why_us_p4_title: 'Reliability',
    why_us_p4_desc: 'Complete transparency in material procurement and budget control.',

    // FAQ Section
    faq_subtitle: 'FAQ',
    faq_title: 'Detailed Engineering Answers',
    faq_q1: 'What is the scope of projects that White Prime executes?',
    faq_a1: 'We specialize in executing luxury residential projects, commercial complexes, and complex structural works requiring extreme precision like fair-faced concrete and challenging structural steel frames.',
    faq_q2: 'How do you guarantee the quality of fair-faced concrete pouring?',
    faq_a2: 'We rely on customized concrete mixes, use premium treated wooden formwork, apply strict shoring systems to prevent deflection, and maintain direct engineering supervision during pouring and stripping stages.',
    faq_q3: 'Does White Prime offer architectural design services or execution only?',
    faq_a3: 'White Prime focuses primarily on general contracting and high-end engineering execution. We work in integration with consultancy offices and related entities to ensure smooth execution, turning blueprints and architectural designs into reality with absolute precision.',
    faq_q4: 'What is White Prime\'s methodology in project scheduling?',
    faq_a4: 'We follow an advanced proactive scheduling system tracking the critical path, matching procurement, and coordinating subcontractors through a centralized management platform to ensure timeline compliance.',

    // Contact Form & Telemetry details
    contact_headline: 'Corporate Head Office',
    contact_lead: 'We partner exclusively with developers and architects who value reliability, structural integrity, and timeline commitment.',
    contact_office_label: 'Corporate Head Office:',
    contact_office_address: 'Makkah - Al-Hamra Um Al-Jood - Behind Abdulrahman Fakieh Schools',
    contact_email_label: 'Email Address:',
    contact_phone_label: 'Phone Number:',
    contact_placeholder_name: 'Client / Entity Name',
    contact_placeholder_email: 'Email Address',
    contact_placeholder_phone: 'Phone Number',
    contact_select_default: 'Select appropriate engineering scope...',
    contact_select_concrete: 'Monolithic Concrete Works',
    contact_select_steel: 'Steel & Tension Structures',
    contact_select_civil: 'Infrastructure & Civil Engineering',
    contact_select_other: 'Custom Contracting Works',
    contact_placeholder_brief: 'Scope description and expected structural boundary requirements...',
    contact_btn_submit: 'Submit Project Request',

    // Footer
    footer_desc_detailed: 'White Prime is a leading Saudi general contracting and luxury architectural construction firm, committed to delivering uncompromising engineering standards for major projects.',
    footer_title_links: 'Quick Links',
    footer_title_contact: 'Contact Info',
    footer_label_office: 'Office:',
    footer_label_email: 'Email:',
    footer_label_phone: 'Phone:',
    footer_rights: '© 2026 White Prime General Contracting. All rights reserved.',
    footer_back_to_top: 'Back to Top ↑',
    footer_service_1: 'Exposed Concrete Pouring',
    footer_service_2: 'Monolithic Concrete Works',
    footer_service_3: 'Structural Steel Frames',
    footer_service_4: 'Premium Claddings & Finishes',
    footer_service_5: 'Integrated MEP Systems',
    footer_service_6: 'Turnkey Project Management',

    // Client gateway Auth Lock (landing page contact section overlay)
    form_title: 'Start Your Engineering Project',
    form_label_name: 'Client / Entity Name:',
    form_label_email: 'Contact Email Address:',
    form_label_phone: 'Contact Phone Number:',
    form_label_scope: 'Required Engineering Scope:',
    form_scope_default: '-- Select appropriate engineering scope --',
    form_scope_concrete: 'Monolithic Concrete Works',
    form_scope_steel: 'Steel & Tension Structures',
    form_scope_civil: 'Infrastructure & Civil Engineering',
    form_scope_other: 'Other General Contracting Works',
    form_label_brief: 'Brief details and scope description of the project:',
    form_btn_submit: 'Submit Project Request & Match Spec',
    form_auth_lock_text: 'Please log in to submit project requests or architectural estimates.',
    form_auth_lock_btn: '🔑 Log in to Partners Portal',

    // Auth Pages (login.html)
    auth_login_title: 'Sign In',
    auth_login_subtitle: 'Access technical drawings and field execution reports',
    auth_signup_title: 'Create Account',
    auth_signup_subtitle: 'White Prime Contracting Partners Portal',
    auth_label_email: 'Professional Email Address',
    auth_label_password: 'Password',
    auth_label_fname: 'First Name',
    auth_label_lname: 'Last Name',
    auth_label_phone: 'Phone Number',
    auth_remember: 'Remember me',
    auth_forgot: 'Forgot Password?',
    auth_btn_login: 'Enter Portal',
    auth_btn_signup: 'Create & Activate Account',
    auth_no_account: "Don't have an account?",
    auth_have_account: 'Already have an account?',
    auth_go_signup: 'Register New Account',
    auth_go_login: 'Log in to Portal',

    // Admin Dashboard (admin.html)
    admin_active_title: 'Engineering Admin Telemetry',
    admin_logout: 'Logout',
    admin_tab_overview: '📊 Overview',
    admin_tab_submissions: '📥 Project Requests',
    admin_tab_clients: '👥 Clients Base',
    admin_tab_quotations: '📝 Quotation Builder',
    admin_tab_settings: '⚙️ Portal Settings',
    admin_tab_website: '🌐 Visit Website',
    admin_refresh: '🔄 Refresh Feed',

    // Admin Overview
    admin_overview_title: 'Database Telemetry Metrics',
    admin_total_requests: 'Total Projects Requests',
    admin_concrete_requests: 'Concrete Works Requests',
    admin_steel_requests: 'Steel Structures Requests',
    admin_civil_requests: 'Civil Infrastructure Requests',
    admin_other_requests: 'Other Scope Requests',
    admin_analytics_title: 'Portal Accounts Interaction & Analytics',
    admin_registered_accounts: 'Total Registered Accounts',
    admin_active_accounts: 'Active Clients (with requests)',
    admin_inactive_accounts: 'Inactive Clients (no requests)',
    admin_conversion_rate: 'Clients Conversion Rate',
    admin_charts_title: 'Interactive Reports & Visual Analytics',
    admin_chart_scope_title: 'Project Structural Scopes Distribution Chart',
    admin_chart_activity_title: 'Portal Accounts Activity Comparison Chart',

    // Admin Submissions
    admin_sub_title: 'Project Requests Received from Portal',
    admin_filter_scope: 'Filter by Structural Scope:',
    admin_filter_all: '-- Display All Engineering Scopes --',
    admin_table_name: 'Client / Entity Name',
    admin_table_email: 'Email Address',
    admin_table_phone: 'Phone Number',
    admin_table_scope: 'Engineering Scope',
    admin_table_brief: 'Project Brief',
    admin_table_date: 'Submission Date',
    admin_table_actions: 'Actions',
    admin_table_delete: 'Delete',
    admin_table_empty: 'No project requests registered in database currently.',

    // Admin Clients
    admin_clients_title: 'Registered Clients Accounts',
    admin_clients_fname: 'First Name',
    admin_clients_lname: 'Last Name',
    admin_clients_phone: 'Phone Number',
    admin_clients_email: 'Email Address',
    admin_clients_empty: 'No registered client profiles found.',

    // Admin Quotations Builder
    admin_quo_title: 'Quotation Builder & Architectural Estimates',
    admin_quo_card_title: 'Client & Structural Project Details',
    admin_quo_label_client: 'Client / Entity Name:',
    admin_quo_label_project: 'Structural Project Type:',
    admin_quo_label_ref: 'Quotation Reference Number:',
    admin_quo_label_date: 'Quotation Issuance Date:',
    admin_quo_table_title: 'Line-Items, Works & Scope Details',
    admin_quo_th_desc: 'Item Work Scope & Specifications',
    admin_quo_th_unit: 'Unit',
    admin_quo_th_qty: 'Qty',
    admin_quo_th_price: 'Unit Price (SAR)',
    admin_quo_th_total: 'Subtotal (SAR)',
    admin_quo_th_actions: 'Action',
    admin_quo_btn_add: '➕ Add New Work Item',
    admin_quo_notes_title: 'Quotation Notes & Conditions',
    admin_quo_notes_placeholder: 'Write timeline, payment terms, structural conditions, or expected materials scheduling...',
    admin_quo_calc_title: 'Financial Estimation Summary',
    admin_quo_calc_subtotal: 'Total before VAT:',
    admin_quo_calc_vat: 'VAT (15%):',
    admin_quo_calc_grand: 'Grand Total (Inclusive of VAT):',
    admin_quo_btn_save: '✨ Create & Save Quotation',
    admin_quo_btn_print: '🖨️ Export as PDF (A4 Sheet)',
    admin_quo_btn_send: '💬 Send Quotation via WhatsApp',

    // Admin Settings
    admin_settings_title: 'Portal Settings & Database Configuration',
    admin_settings_connection: 'Technical Connection Status',
    admin_settings_success: 'Connected to Supabase Server successfully',
    admin_settings_endpoint: 'Endpoint URL:',
    admin_settings_auth_method: 'Authentication Method:',
    admin_settings_sql_guidelines: 'Supabase Database Schema Configurations',
    admin_settings_sql_p: 'To store project submissions and client accounts telemetry correctly, execute the following SQL code inside the **SQL Editor** in your Supabase Dashboard:',

    // Modal Details
    modal_title: 'Project Request Details',
    modal_section_title: 'Submitted Project Details',
    modal_linked_title: 'Client Account Details (Logged In)',
    modal_label_name: 'Client / Entity Name:',
    modal_label_phone: 'Phone Number:',
    modal_label_email: 'Email Address:',
    modal_label_scope: 'Engineering Scope:',
    modal_label_date: 'Submission Date:',
    modal_label_brief: 'Project Scope Brief Details:',
    modal_contact_wa: '💬 WhatsApp Chat'
  }
};

// Apply translations dynamically to all matching elements on the current page
export function applyLanguage(lang) {
  // Save preference
  localStorage.setItem('wp_lang', lang);

  // Set document attributes
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  // Find all elements with data-i18n
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key] !== undefined) {
      el.innerHTML = translations[lang][key]; // Using innerHTML to support strong/br tags
    }
  });

  // Find all elements with data-i18n-placeholder
  const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
  placeholders.forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang] && translations[lang][key] !== undefined) {
      el.setAttribute('placeholder', translations[lang][key]);
    }
  });

  // Update language toggle buttons text
  const toggleButtons = document.querySelectorAll('.lang-toggle-btn');
  toggleButtons.forEach(btn => {
    btn.textContent = lang === 'ar' ? 'EN' : 'العربية';
  });

  // Dispatch global event for other scripts to respond to language changes
  const event = new CustomEvent('languageChanged', { detail: { lang } });
  window.dispatchEvent(event);
}

/**
 * Fetch CMS content overrides from Supabase and merge into translations.
 * Falls back gracefully to local defaults if the database is unreachable.
 */
async function loadCMSOverrides() {
  try {
    // Dynamic import of supabase client to avoid circular dependencies
    const { supabase } = await import('./lib/supabase.js');
    
    const { data, error } = await supabase
      .from('site_content')
      .select('key, lang, value');
    
    if (error) throw error;
    
    if (data && data.length > 0) {
      data.forEach(row => {
        if (translations[row.lang]) {
          translations[row.lang][row.key] = row.value;
        }
      });
    }
  } catch (err) {
    // Silently fall back to local defaults — the site still works
    console.warn('CMS: Using local defaults (DB unreachable):', err.message || err);
  }
}

// Initialize language settings on DOM load
export async function initTranslations() {
  const currentLang = localStorage.getItem('wp_lang') || 'ar';
  
  // First: apply local defaults immediately (instant render, no flicker)
  applyLanguage(currentLang);
  
  // Then: fetch CMS overrides from Supabase and re-apply
  await loadCMSOverrides();
  applyLanguage(currentLang);

  // Attach global click event on toggles (delegated)
  document.addEventListener('click', (e) => {
    if (e.target.closest('.lang-toggle-btn')) {
      const nextLang = localStorage.getItem('wp_lang') === 'ar' ? 'en' : 'ar';
      applyLanguage(nextLang);
    }
  });
}
