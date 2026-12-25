export const supportedLocales = ['en', 'zh', 'ru', 'fr', 'vi', 'bn', 'ar']

export const localeNames = {
  en: 'English',
  zh: '中文',
  ru: 'Русский',
  fr: 'Français',
  vi: 'Tiếng Việt',
  bn: 'বাংলা',
  ar: 'العربية'
}

const copy = {
  en: {
    home: 'Home', menu: 'Menu', language: 'Language', switchLanguage: 'Switch language', close: 'Close menu',
    products: 'Machines & Pricing', productsOverview: 'All machines', hotPress: '300/325 hot-press models', coldPress: '355-500 cold-press models', smallPress: 'Small shop oil presses', supporting: 'Supporting equipment', filling: 'Filling & packaging',
    solutions: 'Processing Solutions', solutionsOverview: 'All solutions', productionLines: 'Complete production lines', seedOils: 'Seed oil processes', nutOils: 'Nut oil processes', fruitOils: 'Fruit oil processes', fillingLines: 'Filling package solutions',
    guides: 'Buyer Guides', guideCenter: 'Guide center', technology: 'Technical guides', industry: 'Industry insights', companyNews: 'Company news',
    advantages: 'Why Choose Us', about: 'Company', quote: 'Get a Quote', catalog: 'Catalog (PDF)', breadcrumb: 'Breadcrumb',
    recommended: 'Recommended next step',
    productHeading: 'Turn this machine page into a purchase decision',
    productIntro: 'Compare the right capacity, confirm the raw-material process and request a factory configuration before ordering.',
    solutionHeading: 'Build the complete process around your raw material',
    solutionIntro: 'Connect pretreatment, pressing, filtration and packaging into one practical production route.',
    guideHeading: 'Apply this guide to a real equipment project',
    guideIntro: 'Use the technical answer to compare models, production routes and delivered project cost.',
    companyHeading: 'Verify the factory, service and project fit',
    companyIntro: 'Review equipment, production solutions and after-sales support before requesting a commercial proposal.',
    contactHeading: 'Prepare the information needed for an accurate quote',
    contactIntro: 'Machine recommendations are more accurate when we know your raw material, daily output, power standard and destination.',
    compareModels: 'Compare machine models', compareModelsText: 'Check hot-press, cold-press and small-shop models by batch capacity.',
    planLine: 'Plan a complete production line', planLineText: 'Match cleaning, crushing, roasting, pressing, filtering and filling equipment.',
    processRoute: 'Choose the oilseed process', processRouteText: 'Review preparation and pressing routes for seeds, nuts and specialty materials.',
    buyerGuides: 'Read buying and technical guides', buyerGuidesText: 'Compare price, capacity, process, operation and startup requirements.',
    factoryProof: 'Review factory advantages', factoryProofText: 'Check quality control, customization, service and delivery experience.',
    requestQuote: 'Request price and configuration', requestQuoteText: 'Send the material, target output and destination for a matched factory quote.',
    officialSite: 'Open the manufacturer website', officialSiteText: 'Review additional machine, process and buyer resources on hydraulic-oil-press.com.',
    view: 'Open page', request: 'Request quote', openOfficial: 'Open website'
  },
  zh: {
    home: '首页', menu: '菜单', language: '语言', switchLanguage: '切换语言', close: '关闭菜单',
    products: '设备与价格', productsOverview: '全部设备', hotPress: '300/325 热榨机型', coldPress: '355-500 冷榨机型', smallPress: '门店小型榨油机', supporting: '榨油配套设备', filling: '灌装与包装设备',
    solutions: '加工解决方案', solutionsOverview: '全部解决方案', productionLines: '完整生产线', seedOils: '籽类油料工艺', nutOils: '坚果油工艺', fruitOils: '果实油工艺', fillingLines: '灌装配套方案',
    guides: '采购指南', guideCenter: '指南中心', technology: '技术指南', industry: '行业资讯', companyNews: '公司动态',
    advantages: '选择我们的理由', about: '公司介绍', quote: '获取报价', catalog: '产品图册', breadcrumb: '面包屑导航',
    recommended: '建议下一步',
    productHeading: '把机型参数转化为采购决策', productIntro: '先比较产能、确认原料工艺，再根据电压和交付地区获取厂家配置与报价。',
    solutionHeading: '围绕原料建立完整加工流程', solutionIntro: '把清理、粉碎、蒸炒、压榨、过滤和灌装组合成可落地的生产路线。',
    guideHeading: '把技术信息用于真实设备项目', guideIntro: '继续比较机型、生产流程和到厂总投资，减少选型与采购偏差。',
    companyHeading: '核实厂家实力、服务能力和项目匹配度', companyIntro: '查看设备、生产方案、质量控制和售后支持，再提交正式采购需求。',
    contactHeading: '准备获得准确报价所需的信息', contactIntro: '提供原料、日产量、电压标准和目的地后，我们可以给出更准确的机型与生产线方案。',
    compareModels: '比较榨油机型号', compareModelsText: '按批次产能比较热榨、冷榨和门店小型机型。',
    planLine: '规划完整生产线', planLineText: '组合清理、粉碎、蒸炒、压榨、过滤和灌装设备。',
    processRoute: '选择油料加工工艺', processRouteText: '查看籽类、坚果和高价值油料的预处理与压榨路线。',
    buyerGuides: '阅读采购与技术指南', buyerGuidesText: '比较价格、产能、工艺、操作和建厂要求。',
    factoryProof: '查看厂家优势', factoryProofText: '核实质量控制、定制能力、售后和交付经验。',
    requestQuote: '获取价格与配置', requestQuoteText: '提交原料、目标产量和目的地，获取匹配的厂家报价。',
    officialSite: '访问厂家官网', officialSiteText: '前往 hydraulic-oil-press.com 查看更多设备、工艺和采购资料。',
    view: '查看页面', request: '提交询价', openOfficial: '打开官网'
  },
  ru: {
    home: 'Главная', menu: 'Меню', language: 'Язык', switchLanguage: 'Сменить язык', close: 'Закрыть меню',
    products: 'Оборудование и цены', productsOverview: 'Все оборудование', hotPress: 'Модели 300/325 для горячего отжима', coldPress: 'Модели 355-500 для холодного отжима', smallPress: 'Малые прессы для магазина', supporting: 'Вспомогательное оборудование', filling: 'Розлив и упаковка',
    solutions: 'Технологические решения', solutionsOverview: 'Все решения', productionLines: 'Комплектные производственные линии', seedOils: 'Технологии для семян', nutOils: 'Технологии для орехов', fruitOils: 'Технологии для плодового сырья', fillingLines: 'Решения для розлива',
    guides: 'Руководства покупателя', guideCenter: 'Центр руководств', technology: 'Технические руководства', industry: 'Отраслевые материалы', companyNews: 'Новости компании',
    advantages: 'Почему мы', about: 'О компании', quote: 'Запросить КП', catalog: 'Каталог (PDF)', breadcrumb: 'Навигационная цепочка',
    recommended: 'Рекомендуемый следующий шаг',
    productHeading: 'Превратите страницу модели в решение о покупке', productIntro: 'Сравните производительность, уточните технологию сырья и запросите заводскую комплектацию перед заказом.',
    solutionHeading: 'Постройте полный процесс под ваше сырье', solutionIntro: 'Объедините подготовку, прессование, фильтрацию и упаковку в практичную производственную линию.',
    guideHeading: 'Примените руководство к реальному проекту', guideIntro: 'Используйте технические данные для сравнения моделей, технологии и полной стоимости проекта.',
    companyHeading: 'Проверьте завод, сервис и соответствие проекту', companyIntro: 'Изучите оборудование, решения и послепродажную поддержку перед запросом коммерческого предложения.',
    contactHeading: 'Подготовьте данные для точного расчета', contactIntro: 'Укажите сырье, суточную производительность, электросеть и страну поставки для точного подбора.',
    compareModels: 'Сравнить модели прессов', compareModelsText: 'Сравните горячий, холодный отжим и малые модели по загрузке.',
    planLine: 'Спланировать полную линию', planLineText: 'Подберите очистку, дробление, обжарку, прессование, фильтрацию и розлив.',
    processRoute: 'Выбрать технологию сырья', processRouteText: 'Изучите процессы для семян, орехов и ценного масличного сырья.',
    buyerGuides: 'Читать руководства', buyerGuidesText: 'Сравните цену, производительность, технологию и требования к запуску.',
    factoryProof: 'Проверить преимущества завода', factoryProofText: 'Оцените контроль качества, изготовление на заказ, сервис и поставки.',
    requestQuote: 'Запросить цену и комплектацию', requestQuoteText: 'Отправьте сырье, требуемую мощность и страну для заводского КП.',
    officialSite: 'Открыть сайт производителя', officialSiteText: 'Дополнительные материалы по оборудованию и закупке доступны на hydraulic-oil-press.com.',
    view: 'Открыть страницу', request: 'Запросить КП', openOfficial: 'Открыть сайт'
  },
  fr: {
    home: 'Accueil', menu: 'Menu', language: 'Langue', switchLanguage: 'Changer de langue', close: 'Fermer le menu',
    products: 'Machines et prix', productsOverview: 'Toutes les machines', hotPress: 'Modèles 300/325 à chaud', coldPress: 'Modèles 355-500 à froid', smallPress: 'Petites presses pour boutique', supporting: 'Équipements complémentaires', filling: 'Remplissage et emballage',
    solutions: 'Solutions de procédé', solutionsOverview: 'Toutes les solutions', productionLines: 'Lignes de production complètes', seedOils: 'Procédés pour graines', nutOils: 'Procédés pour noix', fruitOils: 'Procédés pour fruits', fillingLines: 'Solutions de remplissage',
    guides: "Guides d'achat", guideCenter: 'Centre de guides', technology: 'Guides techniques', industry: 'Analyses du secteur', companyNews: "Actualités de l'entreprise",
    advantages: 'Pourquoi nous choisir', about: "L'entreprise", quote: 'Demander un devis', catalog: 'Catalogue (PDF)', breadcrumb: "Fil d'Ariane",
    recommended: 'Étape suivante recommandée',
    productHeading: "Transformez cette fiche machine en décision d'achat", productIntro: "Comparez la capacité, validez le procédé de la matière et demandez une configuration usine avant de commander.",
    solutionHeading: 'Construisez le procédé complet autour de votre matière', solutionIntro: 'Reliez prétraitement, pressage, filtration et conditionnement dans une ligne réaliste.',
    guideHeading: "Appliquez ce guide à un projet d'équipement réel", guideIntro: 'Utilisez les informations techniques pour comparer les modèles, le procédé et le coût livré.',
    companyHeading: "Vérifiez l'usine, le service et l'adéquation au projet", companyIntro: 'Consultez les machines, les solutions et le service après-vente avant la proposition commerciale.',
    contactHeading: 'Préparez les informations pour un devis précis', contactIntro: "Indiquez la matière, la capacité journalière, l'alimentation électrique et la destination pour un choix précis.",
    compareModels: 'Comparer les modèles', compareModelsText: 'Comparez pressage à chaud, à froid et petites machines par capacité de lot.',
    planLine: 'Planifier une ligne complète', planLineText: 'Associez nettoyage, broyage, cuisson, pressage, filtration et remplissage.',
    processRoute: 'Choisir le procédé oléagineux', processRouteText: 'Étudiez les procédés pour graines, noix et matières à haute valeur.',
    buyerGuides: "Lire les guides d'achat", buyerGuidesText: 'Comparez prix, capacité, procédé, exploitation et exigences de démarrage.',
    factoryProof: "Vérifier les atouts de l'usine", factoryProofText: 'Contrôlez qualité, personnalisation, service et expérience de livraison.',
    requestQuote: 'Demander prix et configuration', requestQuoteText: 'Envoyez matière, capacité et destination pour un devis usine adapté.',
    officialSite: 'Ouvrir le site du fabricant', officialSiteText: "Consultez d'autres ressources machines, procédés et achat sur hydraulic-oil-press.com.",
    view: 'Voir la page', request: 'Demander un devis', openOfficial: 'Ouvrir le site'
  },
  vi: {
    home: 'Trang chủ', menu: 'Danh mục', language: 'Ngôn ngữ', switchLanguage: 'Chuyển ngôn ngữ', close: 'Đóng danh mục',
    products: 'Máy và giá', productsOverview: 'Tất cả thiết bị', hotPress: 'Dòng ép nóng 300/325', coldPress: 'Dòng ép lạnh 355-500', smallPress: 'Máy ép dầu nhỏ cho cửa hàng', supporting: 'Thiết bị phụ trợ', filling: 'Chiết rót và đóng gói',
    solutions: 'Giải pháp chế biến', solutionsOverview: 'Tất cả giải pháp', productionLines: 'Dây chuyền sản xuất hoàn chỉnh', seedOils: 'Quy trình dầu hạt', nutOils: 'Quy trình dầu hạt cứng', fruitOils: 'Quy trình dầu từ quả', fillingLines: 'Giải pháp chiết rót',
    guides: 'Hướng dẫn mua hàng', guideCenter: 'Trung tâm hướng dẫn', technology: 'Hướng dẫn kỹ thuật', industry: 'Thông tin ngành', companyNews: 'Tin công ty',
    advantages: 'Vì sao chọn chúng tôi', about: 'Công ty', quote: 'Nhận báo giá', catalog: 'Catalog (PDF)', breadcrumb: 'Đường dẫn điều hướng',
    recommended: 'Bước tiếp theo đề xuất',
    productHeading: 'Chuyển trang máy thành quyết định mua hàng', productIntro: 'So sánh công suất, xác nhận quy trình nguyên liệu và nhận cấu hình nhà máy trước khi đặt hàng.',
    solutionHeading: 'Xây dựng quy trình hoàn chỉnh theo nguyên liệu', solutionIntro: 'Kết nối tiền xử lý, ép, lọc và đóng gói thành một tuyến sản xuất thực tế.',
    guideHeading: 'Áp dụng hướng dẫn vào dự án thiết bị thực tế', guideIntro: 'Dùng thông tin kỹ thuật để so sánh model, quy trình và tổng chi phí giao hàng.',
    companyHeading: 'Xác minh nhà máy, dịch vụ và độ phù hợp dự án', companyIntro: 'Xem thiết bị, giải pháp và hỗ trợ sau bán hàng trước khi yêu cầu đề xuất thương mại.',
    contactHeading: 'Chuẩn bị dữ liệu để nhận báo giá chính xác', contactIntro: 'Cung cấp nguyên liệu, sản lượng ngày, điện áp và điểm đến để chọn máy chính xác hơn.',
    compareModels: 'So sánh model máy', compareModelsText: 'So sánh máy ép nóng, ép lạnh và máy nhỏ theo công suất mẻ.',
    planLine: 'Lập dây chuyền hoàn chỉnh', planLineText: 'Kết hợp làm sạch, nghiền, rang, ép, lọc và chiết rót.',
    processRoute: 'Chọn quy trình nguyên liệu', processRouteText: 'Xem quy trình cho hạt, hạt cứng và nguyên liệu dầu giá trị cao.',
    buyerGuides: 'Đọc hướng dẫn mua hàng', buyerGuidesText: 'So sánh giá, công suất, quy trình, vận hành và yêu cầu khởi động.',
    factoryProof: 'Xem lợi thế nhà máy', factoryProofText: 'Kiểm tra chất lượng, tùy chỉnh, dịch vụ và kinh nghiệm giao hàng.',
    requestQuote: 'Nhận giá và cấu hình', requestQuoteText: 'Gửi nguyên liệu, công suất và điểm đến để nhận báo giá phù hợp.',
    officialSite: 'Mở website nhà sản xuất', officialSiteText: 'Xem thêm tài liệu về máy, quy trình và mua hàng tại hydraulic-oil-press.com.',
    view: 'Mở trang', request: 'Nhận báo giá', openOfficial: 'Mở website'
  },
  bn: {
    home: 'হোম', menu: 'মেনু', language: 'ভাষা', switchLanguage: 'ভাষা পরিবর্তন', close: 'মেনু বন্ধ করুন',
    products: 'মেশিন ও দাম', productsOverview: 'সব মেশিন', hotPress: '৩০০/৩২৫ হট-প্রেস মডেল', coldPress: '৩৫৫-৫০০ কোল্ড-প্রেস মডেল', smallPress: 'দোকানের ছোট অয়েল প্রেস', supporting: 'সহায়ক যন্ত্রপাতি', filling: 'ফিলিং ও প্যাকেজিং',
    solutions: 'প্রক্রিয়াকরণ সমাধান', solutionsOverview: 'সব সমাধান', productionLines: 'সম্পূর্ণ উৎপাদন লাইন', seedOils: 'বীজ তেলের প্রক্রিয়া', nutOils: 'বাদাম তেলের প্রক্রিয়া', fruitOils: 'ফলজাত তেলের প্রক্রিয়া', fillingLines: 'ফিলিং সমাধান',
    guides: 'ক্রয় নির্দেশিকা', guideCenter: 'গাইড কেন্দ্র', technology: 'প্রযুক্তিগত নির্দেশিকা', industry: 'শিল্প তথ্য', companyNews: 'কোম্পানি সংবাদ',
    advantages: 'কেন আমাদের বেছে নেবেন', about: 'কোম্পানি', quote: 'কোটেশন নিন', catalog: 'ক্যাটালগ (PDF)', breadcrumb: 'নেভিগেশন পথ',
    recommended: 'প্রস্তাবিত পরবর্তী ধাপ',
    productHeading: 'মেশিনের তথ্যকে ক্রয় সিদ্ধান্তে রূপ দিন', productIntro: 'অর্ডারের আগে ক্ষমতা তুলনা করুন, কাঁচামালের প্রক্রিয়া নিশ্চিত করুন এবং কারখানার কনফিগারেশন নিন।',
    solutionHeading: 'কাঁচামাল অনুযায়ী সম্পূর্ণ প্রক্রিয়া তৈরি করুন', solutionIntro: 'প্রি-ট্রিটমেন্ট, প্রেসিং, ফিল্টারিং ও প্যাকেজিংকে একটি ব্যবহারযোগ্য উৎপাদন লাইনে যুক্ত করুন।',
    guideHeading: 'বাস্তব যন্ত্রপাতি প্রকল্পে এই গাইড প্রয়োগ করুন', guideIntro: 'মডেল, প্রক্রিয়া ও ডেলিভারি-সহ মোট খরচ তুলনা করতে প্রযুক্তিগত তথ্য ব্যবহার করুন।',
    companyHeading: 'কারখানা, সেবা ও প্রকল্পের উপযোগিতা যাচাই করুন', companyIntro: 'বাণিজ্যিক প্রস্তাব চাওয়ার আগে মেশিন, সমাধান ও বিক্রয়োত্তর সহায়তা দেখুন।',
    contactHeading: 'সঠিক কোটেশনের জন্য তথ্য প্রস্তুত করুন', contactIntro: 'কাঁচামাল, দৈনিক উৎপাদন, বিদ্যুৎ মান এবং গন্তব্য দিলে সঠিক মেশিন নির্বাচন করা যায়।',
    compareModels: 'মেশিন মডেল তুলনা করুন', compareModelsText: 'ব্যাচ ক্ষমতা অনুযায়ী হট-প্রেস, কোল্ড-প্রেস ও ছোট মেশিন তুলনা করুন।',
    planLine: 'সম্পূর্ণ উৎপাদন লাইন পরিকল্পনা করুন', planLineText: 'পরিষ্কার, ভাঙা, ভাজা, প্রেসিং, ফিল্টারিং ও ফিলিং যুক্ত করুন।',
    processRoute: 'তেলবীজ প্রক্রিয়া বেছে নিন', processRouteText: 'বীজ, বাদাম ও উচ্চমূল্যের কাঁচামালের প্রক্রিয়া দেখুন।',
    buyerGuides: 'ক্রয় ও প্রযুক্তি গাইড পড়ুন', buyerGuidesText: 'দাম, ক্ষমতা, প্রক্রিয়া, পরিচালনা ও স্টার্টআপ চাহিদা তুলনা করুন।',
    factoryProof: 'কারখানার সুবিধা দেখুন', factoryProofText: 'মান নিয়ন্ত্রণ, কাস্টমাইজেশন, সেবা ও ডেলিভারি অভিজ্ঞতা যাচাই করুন।',
    requestQuote: 'দাম ও কনফিগারেশন নিন', requestQuoteText: 'কাঁচামাল, ক্ষমতা ও গন্তব্য পাঠিয়ে উপযুক্ত কারখানা কোটেশন নিন।',
    officialSite: 'প্রস্তুতকারকের ওয়েবসাইট খুলুন', officialSiteText: 'hydraulic-oil-press.com-এ আরও মেশিন, প্রক্রিয়া ও ক্রয় তথ্য দেখুন।',
    view: 'পৃষ্ঠা খুলুন', request: 'কোটেশন নিন', openOfficial: 'ওয়েবসাইট খুলুন'
  },
  ar: {
    home: 'الرئيسية', menu: 'القائمة', language: 'اللغة', switchLanguage: 'تغيير اللغة', close: 'إغلاق القائمة',
    products: 'الموديلات والأسعار', productsOverview: 'جميع الموديلات', hotPress: 'موديلات العصر الساخن 300/325', coldPress: 'موديلات العصر البارد 355-500', smallPress: 'مكابس صغيرة للمحلات', supporting: 'المعدات المساندة', filling: 'التعبئة والتغليف',
    solutions: 'خطوط الإنتاج والحلول', solutionsOverview: 'جميع الحلول', productionLines: 'خطوط الإنتاج الكاملة', seedOils: 'حلول عصر البذور', nutOils: 'حلول عصر المكسرات', fruitOils: 'حلول عصر الثمار', fillingLines: 'حلول التعبئة',
    guides: 'أدلة المشتري', guideCenter: 'مركز الأدلة', technology: 'الأدلة الفنية', industry: 'مقالات القطاع', companyNews: 'أخبار المصنع',
    advantages: 'لماذا نحن', about: 'عن المصنع', quote: 'اطلب عرض سعر', catalog: 'الكتالوج (PDF)', breadcrumb: 'مسار التنقل',
    recommended: 'الخطوة التالية الموصى بها',
    productHeading: 'قارن الموديلات واحصل على سعر المصنع المباشر', productIntro: 'اختر السعة المناسبة وتواصل مباشرة مع مصنع تشيان لونغ في تشينغتشو بدون وسطاء.',
    solutionHeading: 'خط إنتاج متكامل حسب نوع البذور أو الثمار', solutionIntro: 'من التنظيف والتحميص إلى العصر الهيدروليكي والترشيح والتعبئة.',
    guideHeading: 'تطبيق المواصفات الفنية على مشروعك الفعلي', guideIntro: 'قارن الموديلات والأسعار وتكلفة الشحن قبل الطلب.',
    companyHeading: 'تحقق من المصنع الحقيقي عبر مكالمة فيديو مباشرة', companyIntro: 'تأكد من خط الإنتاج والمخزون وخدمة ما بعد البيع مباشرة من المصنع.',
    contactHeading: 'أرسل تفاصيل مشروعك لعرض سعر دقيق', contactIntro: 'أخبرنا بنوع البذور والكمية اليومية والبلد لنرسل لك التكوين والسعر المباشر.',
    compareModels: 'مقارنة موديلات المكابس', compareModelsText: 'قارن موديلات QL300 إلى QL500 من حيث الضغط والسعة وسعر المصنع.',
    planLine: 'استعرض خطوط الإنتاج', planLineText: 'خطوط عصر السمسم وحبة البركة والزيتون وزيت النخيل.',
    processRoute: 'اختيار حل العصر المناسب', processRouteText: 'اطلع على خطوات العصر البارد والساخن ونسبة استخلاص الزيت.',
    buyerGuides: 'زيارة الموقع الرسمي بالعربية', buyerGuidesText: 'المزيد من الأسعار وحاسبة الأرباح على hydraulic-oil-press.com/ar/.',
    factoryProof: 'التحقق من المصنع المباشر', factoryProofText: 'احجز جولة فيديو مباشرة داخل مصنع تشيان لونغ في تشينغتشو.',
    requestQuote: 'اطلب عرض سعر ومكالمة فيديو', requestQuoteText: 'تواصل عبر واتساب +86 199 0636 5856 للحصول على عرض سعر مباشر.',
    officialSite: 'افتح الموقع الرسمي بالعربية', officialSiteText: 'تصفح الموديلات وحاسبة الأرباح على hydraulic-oil-press.com/ar/.',
    view: 'افتح الصفحة', request: 'اطلب عرض سعر', openOfficial: 'افتح الموقع'
  }
}

export const getLocaleCopy = (locale) => copy[locale] || copy.en

export const getLocaleFromPath = (value = '') => {
  const match = String(value).match(/^\/?(en|zh|ru|fr|vi|bn|ar)(?:\/|$)/)
  return match ? match[1] : 'en'
}

export const localizedPath = (locale, path = '/') => {
  if (path === '/') return `/${locale}`
  const clean = `/${String(path).replace(/^\/+|\/+$/g, '')}`
  return `/${locale}${clean}`
}

const mobileModelLabels = {
  en: ['300 Hot-Press Model', '325 Hot-Press Model', '355 Cold-Press Model', '400 Cold-Press Model', '426 Cold-Press Model', '480 Cold-Press Model', '500 Cold-Press Model'],
  zh: ['300 热榨机型', '325 热榨机型', '355 冷榨机型', '400 冷榨机型', '426 冷榨机型', '480 冷榨机型', '500 冷榨机型'],
  ru: ['Модель 300, горячий отжим', 'Модель 325, горячий отжим', 'Модель 355, холодный отжим', 'Модель 400, холодный отжим', 'Модель 426, холодный отжим', 'Модель 480, холодный отжим', 'Модель 500, холодный отжим'],
  fr: ['Modèle 300 à chaud', 'Modèle 325 à chaud', 'Modèle 355 à froid', 'Modèle 400 à froid', 'Modèle 426 à froid', 'Modèle 480 à froid', 'Modèle 500 à froid'],
  vi: ['Model 300 ép nóng', 'Model 325 ép nóng', 'Model 355 ép lạnh', 'Model 400 ép lạnh', 'Model 426 ép lạnh', 'Model 480 ép lạnh', 'Model 500 ép lạnh'],
  bn: ['৩০০ হট-প্রেস মডেল', '৩২৫ হট-প্রেস মডেল', '৩৫৫ কোল্ড-প্রেস মডেল', '৪০০ কোল্ড-প্রেস মডেল', '৪২৬ কোল্ড-প্রেস মডেল', '৪৮০ কোল্ড-প্রেস মডেল', '৫০০ কোল্ড-প্রেস মডেল']
}

export const fillingCategoryOrder = [
  'bottle-washing',
  'filling',
  'light-inspection',
  'sealing',
  'corking',
  'cap-shrinking',
  'drying',
  'labeling',
  'laser-coding',
  'packing-palletizing',
  'fruit-veg-processing',
  'filtering',
  'brewing',
  'dairy-processing'
]

export const buildMobileNavigation = (locale) => {
  const t = getLocaleCopy(locale)
  if (locale === 'ar') {
    return [
      { key: 'home', label: t.home, href: '/ar/' },
      { key: 'products', label: t.products, href: '/ar/products/' },
      {
        key: 'solutions', label: t.solutions, overviewLabel: t.solutionsOverview, href: '/ar/solutions/', items: [
          { label: 'خط عصر زيت السمسم', href: '/ar/solutions/sesame' },
          { label: 'مكبس زيت حبة البركة', href: '/ar/solutions/black-seed' },
          { label: 'خط عصر زيت الزيتون', href: '/ar/solutions/olive' },
          { label: 'خط عصر زيت النخيل 10 طن/ساعة', href: '/ar/solutions/palm' }
        ]
      },
      { key: 'quote', label: t.quote, href: '/ar/contact/', primary: true }
    ]
  }
  const modelLabels = mobileModelLabels[locale] || mobileModelLabels.en
  return [
    { key: 'home', label: t.home, href: localizedPath(locale, '/') },
    {
      key: 'products', label: t.products, overviewLabel: t.productsOverview, href: localizedPath(locale, '/products/'), items: [
        ...['300', '325', '355', '400', '426', '480', '500'].map((model, index) => ({
          label: modelLabels[index],
          href: localizedPath(locale, `/products/${model}`)
        })),
        { label: t.smallPress, href: localizedPath(locale, '/products/korean-type-small-hydraulic-oil-press-machine') },
        { label: t.supporting, href: localizedPath(locale, '/products/supporting') },
        { label: t.filling, href: localizedPath(locale, '/products/filling-equipment') }
      ]
    },
    {
      key: 'solutions', label: t.solutions, overviewLabel: t.solutionsOverview, href: localizedPath(locale, '/solutions/'), items: [
        { label: t.productionLines, href: localizedPath(locale, '/solutions/production-lines') },
        { label: t.seedOils, href: localizedPath(locale, '/solutions/seed-oils') },
        { label: t.nutOils, href: localizedPath(locale, '/solutions/nuts') },
        { label: t.fruitOils, href: localizedPath(locale, '/solutions/fruits') },
        { label: t.fillingLines, href: localizedPath(locale, '/solutions/filling-packages') },
        ...fillingCategoryOrder.map((category) => ({
          label: category === 'filling'
            ? t.filling
            : (breadcrumbCategoryLabels[locale] || breadcrumbCategoryLabels.en)[category],
          href: localizedPath(locale, `/solutions/${category}/`)
        }))
      ]
    },
    {
      key: 'guides', label: t.guides, overviewLabel: t.guideCenter, href: localizedPath(locale, '/news/'), items: [
        { label: t.technology, href: localizedPath(locale, '/news/technology/') },
        { label: t.industry, href: localizedPath(locale, '/news/industry/') },
        { label: t.companyNews, href: localizedPath(locale, '/news/company/') }
      ]
    },
    { key: 'advantages', label: t.advantages, href: localizedPath(locale, '/advantages/') },
    { key: 'about', label: t.about, href: localizedPath(locale, '/about/') },
    { key: 'catalog', label: t.catalog, href: `/images/qianlong-hydraulic-oil-press-catalog-2026-${locale}.pdf`, newTab: true },
    { key: 'quote', label: t.quote, href: localizedPath(locale, '/contact/'), primary: true }
  ]
}

const breadcrumbCategoryLabels = {
  en: {
    'bottle-washing': 'Bottle Washing', brewing: 'Brewing Equipment', 'cap-shrinking': 'Cap Shrinking', corking: 'Corking Equipment',
    'dairy-processing': 'Dairy Processing', drying: 'Drying Equipment', filtering: 'Filtering Equipment',
    'fruit-veg-processing': 'Fruit & Vegetable Processing', labeling: 'Labeling Equipment', 'laser-coding': 'Laser Coding',
    'light-inspection': 'Light Inspection', 'packing-palletizing': 'Packing & Palletizing', sealing: 'Sealing Equipment'
  },
  zh: {
    'bottle-washing': '冲瓶设备', brewing: '酿造设备', 'cap-shrinking': '缩帽设备', corking: '打塞设备',
    'dairy-processing': '乳品加工', drying: '烘干设备', filtering: '过滤设备', 'fruit-veg-processing': '果蔬预处理',
    labeling: '贴标设备', 'laser-coding': '激光打码', 'light-inspection': '灯检设备',
    'packing-palletizing': '装箱与码垛', sealing: '封口设备'
  },
  ru: {
    'bottle-washing': 'Мойка бутылок', brewing: 'Оборудование для виноделия', 'cap-shrinking': 'Термоусадка колпачков',
    corking: 'Укупорочное оборудование', 'dairy-processing': 'Переработка молока', drying: 'Сушильное оборудование',
    filtering: 'Фильтрационное оборудование', 'fruit-veg-processing': 'Переработка фруктов и овощей',
    labeling: 'Этикетировочное оборудование', 'laser-coding': 'Лазерная маркировка', 'light-inspection': 'Световая инспекция',
    'packing-palletizing': 'Упаковка и паллетирование', sealing: 'Запаивающее оборудование'
  },
  fr: {
    'bottle-washing': 'Lavage de bouteilles', brewing: 'Équipements de vinification', 'cap-shrinking': 'Rétraction de capsules',
    corking: 'Bouchage', 'dairy-processing': 'Transformation laitière', drying: 'Séchage', filtering: 'Filtration',
    'fruit-veg-processing': 'Prétraitement fruits et légumes', labeling: 'Étiquetage', 'laser-coding': 'Marquage laser',
    'light-inspection': 'Inspection lumineuse', 'packing-palletizing': 'Emballage et palettisation', sealing: 'Scellage'
  },
  vi: {
    'bottle-washing': 'Rửa chai', brewing: 'Thiết bị sản xuất đồ uống', 'cap-shrinking': 'Co màng nắp', corking: 'Đóng nút',
    'dairy-processing': 'Chế biến sữa', drying: 'Thiết bị sấy', filtering: 'Thiết bị lọc',
    'fruit-veg-processing': 'Sơ chế rau quả', labeling: 'Thiết bị dán nhãn', 'laser-coding': 'Khắc mã laser',
    'light-inspection': 'Kiểm tra ánh sáng', 'packing-palletizing': 'Đóng gói và xếp pallet', sealing: 'Thiết bị niêm phong'
  },
  bn: {
    'bottle-washing': 'বোতল ধোয়া', brewing: 'পানীয় উৎপাদন সরঞ্জাম', 'cap-shrinking': 'ক্যাপ শ্রিংকিং', corking: 'কর্কিং',
    'dairy-processing': 'দুগ্ধ প্রক্রিয়াকরণ', drying: 'শুকানোর সরঞ্জাম', filtering: 'ফিল্টারিং সরঞ্জাম',
    'fruit-veg-processing': 'ফল ও সবজি প্রি-ট্রিটমেন্ট', labeling: 'লেবেলিং সরঞ্জাম', 'laser-coding': 'লেজার কোডিং',
    'light-inspection': 'লাইট ইন্সপেকশন', 'packing-palletizing': 'প্যাকিং ও প্যালেটাইজিং', sealing: 'সিলিং সরঞ্জাম'
  }
}

export const sectionLabels = (locale) => {
  const t = getLocaleCopy(locale)
  return {
    products: t.products,
    solutions: t.solutions,
    news: t.guides,
    advantages: t.advantages,
    about: t.about,
    contact: t.quote,
    technology: t.technology,
    industry: t.industry,
    company: t.companyNews,
    'production-lines': t.productionLines,
    'seed-oils': t.seedOils,
    nuts: t.nutOils,
    fruits: t.fruitOils,
    filling: t.filling,
    'filling-packages': t.fillingLines,
    ...(breadcrumbCategoryLabels[locale] || breadcrumbCategoryLabels.en)
  }
}


const OFFICIAL_SITE = 'https://hydraulic-oil-press.com'
// Deep links to the matching manufacturer-site page; anything unmapped goes to the homepage.
const officialDeepLinks = {
  '/products/300': '/products/300325-model-for-hot-pressing/',
  '/products/325': '/products/300325-model-for-hot-pressing/',
  '/products/355': '/products/cold-press-model-from-370-ton-to-630-ton/',
  '/products/400': '/products/cold-press-model-from-370-ton-to-630-ton/',
  '/products/426': '/products/cold-press-model-from-370-ton-to-630-ton/',
  '/products/480': '/products/cold-press-model-from-370-ton-to-630-ton/',
  '/products/500': '/products/cold-press-model-from-370-ton-to-630-ton/',
  '/products/korean-type-small-hydraulic-oil-press-machine': '/products/korean-type-small-hydraulic-oil-press-machine-for-shop-small-business/',
  '/products/khop-10kg-small-hydraulic-oil-press-machine': '/small-sesame-oil-press-machine/khop-10kg-small-hydraulic-oil-press-machine/',
  '/products/khop-15kg-small-hydraulic-oil-press-machine': '/small-sesame-oil-press-machine/khop-15kg-small-hydraulic-oil-press-machine/',
  '/products/khop-20kg-small-hydraulic-oil-press-machine': '/small-sesame-oil-press-machine/khop-20kg-small-hydraulic-oil-press-machine/',
  '/products/small-sesame-oil-press-machine': '/small-sesame-oil-press-machine/',
  '/products/supporting': '/products/supporting-machine-for-hydraulic-oil-press-machine/',
  '/products/pre-press-machine': '/pre-press-machine/',
  '/products/cake-pulverizer': '/oil-cake-pulverizer/',
  '/products/cake-wrapping-machine': '/cake-wrapping-machine/',
  '/products/27kw-electric-steamer': '/27kw-electric-steamer-upgraded-model/',
  '/products/automatic-drum-roaster': '/automatic-drum-roaster/',
  '/products/peanut-peeling-machine': '/products/oil-mill-equipment/peanut-peeling-machine/',
  '/products/oilseed-color-sorter': '/products/oil-mill-equipment/oilseed-color-sorter/',
  '/products/line-builder': '/products/oil-line-builder/',
  '/products/equipment-by-process': '/products/equipment-by-process/',
  '/news/learning-path': '/learn/',
  '/products/lyf-501s-small-screw-oil-press-machine': '/small-oil-press-machine/mini-oil-press-machine-3-4kg-500w/',
  '/products/lyf-503-small-screw-oil-press-machine': '/small-oil-press-machine/lyf-503-oil-press-machine-3-6kg/',
  '/products/lyf-505-small-screw-oil-press-machine': '/small-oil-press-machine/small-home-oil-press-machine-6kg/',
  '/products/lyf-508-small-screw-oil-press-machine': '/small-oil-press-machine/lyf-508-oil-press-machine-4-6kg/',
  '/products/lyf-508t-small-screw-oil-press-machine': '/small-oil-press-machine/mini-oil-press-machine-3-5kg/',
  '/products/lyf-509-small-screw-oil-press-machine': '/small-oil-press-machine/lyf-mj-600w-oil-press-machine-3-5kg/',
  '/products/lyf-899-small-screw-oil-press-machine': '/small-oil-press-machine/mini-oil-press-machine-5-7kg-720w/',
  '/products/lyf-t11-small-screw-oil-press-machine': '/small-oil-press-machine/small-screw-oil-press-machine-10kg-1250w/',
  '/products/lyf-t12-small-screw-oil-press-machine': '/small-oil-press-machine/small-oil-press-machine-10kg-h/',
  '/products/lyf-t80-small-screw-oil-press-machine': '/small-oil-press-machine/lyf-t80-oil-press-machine-30kg-h/',
  '/products/lyf-t81-small-screw-oil-press-machine': '/small-oil-press-machine/commercial-oil-press-machine-20kg-h/',
  '/products/small-screw-oil-press-machine': '/small-oil-press-machine/',
  '/products/pre-treatment': '/products/oilseed-pretreatment-equipment/',
  '/products/post-treatment': '/products/oil-filtration-equipment/',
  '/products/heat-conducting-oil-flat-bottom-frying-pan': '/electric-thermal-oil-flat-bottom-wok/',
  '/products/sesame-screening-machine': '/sesame-screening-machine/',
  '/products/edible-oil-refining-equipment': '/edible-oil-refining-line/',
  '/products/refining-and-dewaxing-equipment': '/edible-oil-refining-line/',
  '/products/filtration-equipment': '/products/oil-filtration-equipment/',
  '/products/pneumatic-filter-press': '/pneumatic-oil-filter-with-multi-layer-paper-inside/',
  '/products/filling-equipment': '/products/filling-machine-series/',
  '/products/filling/end-of-line-packaging-machines': '/products/filling-machine-series/end-of-line-packaging-machines/',
  '/solutions/packing-palletizing': '/products/filling-machine-series/end-of-line-packaging-machines/',
  '/solutions/filling-packages': '/products/filling-machine-series/',
  '/solutions/elevator-systems': '/products/elevator-conveyor-systems/',
  '/solutions/production-lines': '/production-lines/',
  '/solutions/sesame': '/production-lines/sesame-hydraulic-oil-production-line/',
  '/solutions/peanut': '/production-lines/peanut-hydraulic-oil-press-production-line/',
  '/solutions/coconut': '/production-lines/coconut-oil-production-line/',
  '/solutions/flaxseed': '/production-lines/flaxseed-linseed-oil-production-line/',
  '/solutions/rapeseed': '/production-lines/rapeseed-hydraulic-oil-production-line/',
  '/solutions/soybean': '/production-lines/soybean-hydraulic-oil-production-line/',
  '/solutions/sunflower': '/sunflower-hydraulic-oil-production-line/',
  '/solutions/palm': '/production-lines/palm-oil-production-line/',
  '/solutions/avocado': '/oilseeds-solution/avocado-oil-line/',
  '/solutions/tea-seed': '/tea-seed-camellia-oil-production-line/',
  '/solutions/grape-seed': '/grape-seed-oil-line/',
}
const officialTarget = (path = '') => {
  if (/^\/ar(?:\/|$)/.test(path)) return OFFICIAL_SITE + '/ar/'
  const suffix = path.replace(/^\/(en|zh|fr|ru|vi|bn|ar)(?=\/|$)/, '').replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '')
  return OFFICIAL_SITE + (officialDeepLinks[suffix] || '/')
}

export const classifyPage = (path = '') => {
  if (/\/contact\/?$/.test(path)) return 'contact'
  if (/\/products(?:\/|$)/.test(path)) return 'product'
  if (/\/solutions(?:\/|$)/.test(path)) return 'solution'
  if (/\/(?:about|advantages)(?:\/|$)/.test(path)) return 'company'
  return 'guide'
}

export const buildPathway = (locale, path) => {
  const t = getLocaleCopy(locale)
  const kind = classifyPage(path)
  const headings = {
    product: [t.productHeading, t.productIntro],
    solution: [t.solutionHeading, t.solutionIntro],
    guide: [t.guideHeading, t.guideIntro],
    company: [t.companyHeading, t.companyIntro],
    contact: [t.contactHeading, t.contactIntro]
  }
  const card = (title, text, target, primary = false, external = false) => ({
    title,
    text,
    href: external ? target : localizedPath(locale, target),
    primary,
    external
  })
  if (locale === 'ar') {
    return {
      kind,
      heading: headings[kind][0],
      intro: headings[kind][1],
      cards: [
        card(t.compareModels, t.compareModelsText, '/products/'),
        card(t.planLine, t.planLineText, '/solutions/'),
        card(t.requestQuote, t.requestQuoteText, '/contact/', true),
        card(t.officialSite, t.officialSiteText, OFFICIAL_SITE + '/ar/', false, true)
      ]
    }
  }
  const cardsByKind = {
    product: [
      card(t.planLine, t.planLineText, '/solutions/production-lines'),
      card(t.processRoute, t.processRouteText, '/solutions/seed-oils'),
      card(t.buyerGuides, t.buyerGuidesText, '/news/technology/'),
      card(t.requestQuote, t.requestQuoteText, '/contact/', true),
      card(t.officialSite, t.officialSiteText, officialTarget(path), false, true)
    ],
    solution: [
      card(t.compareModels, t.compareModelsText, '/products/'),
      card(t.planLine, t.planLineText, '/solutions/production-lines'),
      card(t.buyerGuides, t.buyerGuidesText, '/news/technology/'),
      card(t.requestQuote, t.requestQuoteText, '/contact/', true),
      card(t.officialSite, t.officialSiteText, officialTarget(path), false, true)
    ],
    guide: [
      card(t.compareModels, t.compareModelsText, '/products/'),
      card(t.processRoute, t.processRouteText, '/solutions/seed-oils'),
      card(t.planLine, t.planLineText, '/solutions/production-lines'),
      card(t.requestQuote, t.requestQuoteText, '/contact/', true)
    ],
    company: [
      card(t.compareModels, t.compareModelsText, '/products/'),
      card(t.planLine, t.planLineText, '/solutions/production-lines'),
      card(t.buyerGuides, t.buyerGuidesText, '/news/technology/'),
      card(t.requestQuote, t.requestQuoteText, '/contact/', true),
      card(t.officialSite, t.officialSiteText, officialTarget(path), false, true)
    ],
    contact: [
      card(t.compareModels, t.compareModelsText, '/products/'),
      card(t.processRoute, t.processRouteText, '/solutions/seed-oils'),
      card(t.planLine, t.planLineText, '/solutions/production-lines'),
      card(t.factoryProof, t.factoryProofText, '/advantages/')
    ]
  }
  return { kind, heading: headings[kind][0], intro: headings[kind][1], cards: cardsByKind[kind] }
}
