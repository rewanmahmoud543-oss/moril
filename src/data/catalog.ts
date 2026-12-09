import { CategoryId, Language, Product } from '../types/store';

export const HERO_CAMPAIGN_IMAGE = '/src/assets/images/moril_hero_campaign_1796783694090.jpg';

export const FREE_SHIPPING_THRESHOLD_EGP = 5000;
export const STANDARD_SHIPPING_EGP = 150;
export const PROMO_CODE = 'MORIL10';
export const PROMO_DISCOUNT_RATE = 0.1;

export const PRODUCTS: Product[] = [
  {
    id: 'coat-architectural-wool',
    sku: 'MR-01',
    category: 'outerwear',
    name: {
      ar: 'معطف ترنش صوف معماري',
      en: 'Architectural Wool Trench Coat',
    },
    subtitle: {
      ar: 'صوف بكر مزدوج الوجه · قصة مستقيمة',
      en: 'Double-faced virgin wool · Structured drape',
    },
    description: {
      ar: 'معطف طويل مصمم بخطوط هندسية حادة من الصوف البكر الفاحم، يتميز بحزام خصر قابل للتعديل وأكتاف محددة تمنح إطلالة رسمية متوازنة في الأجواء الباردة.',
      en: 'Full-length tailored trench crafted from double-faced virgin wool in deep charcoal, finished with storm lapels, concealed horn buttons, and an adjustable waist belt.',
    },
    composition: {
      ar: '٩٠٪ صوف بكر إيطالي، ١٠٪ كشمير، بطانة حرير فسكوز',
      en: '90% Italian Virgin Wool, 10% Cashmere, Viscose Twill Lining',
    },
    care: {
      ar: 'تنظيف جاف متخصص فقط · يُحفظ على شماعة عريضة',
      en: 'Specialist dry clean only · Store on wide cedar hanger',
    },
    availability: {
      ar: 'إصدار محدود',
      en: 'Limited Run',
    },
    priceEgp: 8900,
    image: '/src/assets/images/moril_tailored_coat_1796783694123.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'charcoal', hex: '#2F3133', name: { ar: 'رمادي فحمي', en: 'Charcoal' } },
      { id: 'obsidian', hex: '#141413', name: { ar: 'أسود داكن', en: 'Obsidian' } },
    ],
  },
  {
    id: 'blazer-ivory-silk-linen',
    sku: 'MR-02',
    category: 'outerwear',
    name: {
      ar: 'بليزر كتان وحرير عاجي',
      en: 'Ivory Silk-Linen Tailored Blazer',
    },
    subtitle: {
      ar: 'مزيج حرير وكتان طبيعي · ياقة مدببة',
      en: 'Natural silk-linen blend · Peak lapel',
    },
    description: {
      ar: 'بليزر مفصل بدقة من مزيج الكتان والحرير العاجي، مصمم ببطانة نصفية تمنح انسيابية خفيفة مع هيكل كتف متماسك يناسب الإطلالات اليومية والرسمية.',
      en: 'Half-canvas tailored blazer cut from crisp ivory silk-linen, balancing breathable lightness with sharp peak lapels and horn button closures.',
    },
    composition: {
      ar: '٦٢٪ كتان طبيعي، ٣٨٪ حرير توت',
      en: '62% European Flax Linen, 38% Mulberry Silk',
    },
    care: {
      ar: 'تنظيف جاف لطيف · كي بالبخار على درجة منخفضة',
      en: 'Gentle dry clean · Low-heat steam press',
    },
    availability: {
      ar: 'متاح الآن',
      en: 'In Stock',
    },
    priceEgp: 6450,
    image: '/src/assets/images/moril_linen_blazer_1796783695028.jpg',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { id: 'ivory', hex: '#EFECE3', name: { ar: 'عاجي طبيعي', en: 'Natural Ivory' } },
      { id: 'sand', hex: '#C8BFA8', name: { ar: 'رملي دافئ', en: 'Warm Sand' } },
    ],
  },
  {
    id: 'shirt-egyptian-poplin',
    sku: 'MR-03',
    category: 'tops',
    name: {
      ar: 'قميص بوبلين قطن مصري واسع',
      en: 'Egyptian Cotton Poplin Overshirt',
    },
    subtitle: {
      ar: 'قطن الجيزة طويل التيلة · أزرار مخفية',
      en: 'Long-staple Giza cotton · Concealed placket',
    },
    description: {
      ar: 'قميص عصري منسوج من قطن الجيزة المصري فائق النعومة بكثافة خيوط عالية، مع أزرار مخفية وأكمام واسعة قابلة للطي لإطلالة نقية وخالية من التكلف.',
      en: 'Cut in a relaxed architectural silhouette from high-density long-staple Egyptian Giza cotton poplin, detailed with a concealed placket and crisp French seams.',
    },
    composition: {
      ar: '١٠٠٪ قطن مصري طويل التيلة (جيزة ٨٦)',
      en: '100% Long-Staple Egyptian Cotton (Giza 86)',
    },
    care: {
      ar: 'غسيل بارد لطيف ٣٠° · يُجفف بعيدًا عن الشمس المباشرة',
      en: 'Cold gentle wash 30°C · Line dry in shade',
    },
    availability: {
      ar: 'متاح الآن',
      en: 'In Stock',
    },
    priceEgp: 3200,
    image: '/src/assets/images/moril_poplin_shirt_1796783694380.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'chalk', hex: '#F7F7F5', name: { ar: 'أبيض طباشيري', en: 'Chalk White' } },
      { id: 'slate', hex: '#63686E', name: { ar: 'رمادي حجري', en: 'Slate Stone' } },
    ],
  },
  {
    id: 'trousers-pleated-espresso',
    sku: 'MR-04',
    category: 'trousers',
    name: {
      ar: 'بنطلون صوف بثنيات أمامية عريضة',
      en: 'Wide-Leg Pleated Wool Trousers',
    },
    subtitle: {
      ar: 'صوف بارد مرن · خصر مرتفع',
      en: 'Cool tropical wool · High-rise double pleat',
    },
    description: {
      ar: 'بنطلون بقصة واسعة انسيابية وثنيات أمامية عميقة تبرز طول القامة، مصنوع من صوف التروبيكال البارد المقاوم للتجعد للراحة طوال اليوم.',
      en: 'High-waisted trousers with deep twin front pleats and an elongated wide leg, tailored from breathable crease-resistant tropical wool.',
    },
    composition: {
      ar: '٩٦٪ صوف تروبيكال، ٤٪ إيلاستين طبيعي',
      en: '96% Tropical Merino Wool, 4% Elastane',
    },
    care: {
      ar: 'تنظيف جاف · كي بقطعة قماش واقية',
      en: 'Dry clean recommended · Press with protective cloth',
    },
    availability: {
      ar: 'متاح الآن',
      en: 'In Stock',
    },
    priceEgp: 4300,
    image: '/src/assets/images/moril_pleated_trousers_1796783695385.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { id: 'espresso', hex: '#3B2F2A', name: { ar: 'بني إسبريسو', en: 'Espresso' } },
      { id: 'obsidian', hex: '#181818', name: { ar: 'أسود فاحم', en: 'Obsidian' } },
    ],
  },
  {
    id: 'knit-ribbed-merino',
    sku: 'MR-05',
    category: 'tops',
    name: {
      ar: 'توب تريكو ميرينو بياقة مرتفعة',
      en: 'Sculpted Ribbed Merino Turtleneck',
    },
    subtitle: {
      ar: 'صوف ميرينو ناعم ١٠٠٪ · غرزة مضلعة',
      en: '100% Extra-fine Merino · Architectural rib',
    },
    description: {
      ar: 'كنزة تريكو ناعمة محبوكة بغرزة مضلعة دقيقة تتبع انسيابية الجسم دون شد، مع ياقة عالية هندسية مصممة للارتداء منفردة أو تحت البليزر.',
      en: 'Fine-gauge knitted turtleneck sculpted from extra-fine merino wool in a vertical architectural rib that layers effortlessly beneath tailored outerwear.',
    },
    composition: {
      ar: '١٠٠٪ صوف ميرينو فائق النعومة (١٩ ميكرون)',
      en: '100% Extra-Fine Merino Wool (19 Micron)',
    },
    care: {
      ar: 'غسيل يدوي بماء بارد · يُجفف مسطحًا',
      en: 'Hand wash cold · Dry flat on towel',
    },
    availability: {
      ar: 'إصدار محدود',
      en: 'Limited Run',
    },
    priceEgp: 3850,
    image: '/src/assets/images/moril_merino_knit_1796783695588.jpg',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { id: 'obsidian', hex: '#141413', name: { ar: 'أسود حالك', en: 'Obsidian' } },
      { id: 'garnet', hex: '#7A1F2B', name: { ar: 'عنابي عميق', en: 'Deep Garnet' } },
    ],
  },
  {
    id: 'accessory-cashmere-stole',
    sku: 'MR-06',
    category: 'accessories',
    name: {
      ar: 'وشاح كشمير منسوج يدويًا',
      en: 'Handwoven Cashmere Atelier Stole',
    },
    subtitle: {
      ar: 'نول يدوي · حواف متدرجة غير مخيطة',
      en: 'Loom-woven cashmere · Raw eyelash fringe',
    },
    description: {
      ar: 'قطعة أتيليه حصرية من الكشمير المنسوج بنول يدوي بنقشة التويل المعمارية، بملمس دافئ وخفيف يكتمل به تنسيق المعاطف والبدلات الكلاسيكية.',
      en: 'An intimate atelier edition loomed from pure brushed cashmere with an architectural twill weave and subtle hand-knotted fringe.',
    },
    composition: {
      ar: '١٠٠٪ كشمير نقي منسوج يدويًا (٢١٠ × ٧٠ سم)',
      en: '100% Pure Handwoven Cashmere (210 × 70 cm)',
    },
    care: {
      ar: 'تنظيف جاف لطيف · يُحفظ مطويًا في كيس قطني',
      en: 'Gentle dry clean · Store folded in cotton dust bag',
    },
    availability: {
      ar: 'إصدار الأتيليه',
      en: 'Atelier Edition',
    },
    priceEgp: 2950,
    isTextileArt: true,
    sizes: ['One Size'],
    colors: [
      { id: 'oat', hex: '#DDD7CC', name: { ar: 'حجري دافئ', en: 'Warm Stone' } },
      { id: 'garnet', hex: '#7A1F2B', name: { ar: 'عنابي أتيليه', en: 'Atelier Garnet' } },
      { id: 'obsidian', hex: '#141413', name: { ar: 'فاحم', en: 'Obsidian' } },
    ],
  },
];

export const CATEGORY_LABELS: Record<CategoryId, Record<Language, string>> = {
  all: { ar: 'جميع القطع', en: 'All Pieces' },
  outerwear: { ar: 'معاطف وبليزرات', en: 'Outerwear' },
  tops: { ar: 'قمصان وتريكو', en: 'Tops & Knitwear' },
  trousers: { ar: 'بناطيل مفصلة', en: 'Trousers' },
  accessories: { ar: 'إكسسوارات', en: 'Accessories' },
};

export const UI_COPY = {
  ar: {
    brand: 'MORIL',
    nav: {
      campaign: 'الحملة',
      collection: 'المجموعات',
      atelier: 'الأتيليه',
      contact: 'تواصل معنا',
    },
    bagLabel: 'الحقيبة',
    hero: {
      season: 'مجموعة خريف وشتاء ٢٠٢٦ · القاهرة',
      headline: 'أناقة معمارية منسوجة من أرقى الألياف الطبيعية',
      subcopy:
        'تقدم دار موريل قطعًا خالدة تجمع بين هندسة التفصيل الدقيق وقطن الجيزة المصري الفاخر مع الصوف الإيطالي.',
      primaryCta: 'استكشف المجموعة',
      secondaryCta: 'قصة الأتيليه',
      langSwitch: 'English',
    },
    collection: {
      heading: 'المجموعة المختارة',
      subheading: 'ست قطع رئيسية مصممة لتكمل خزانة ملابس متوازنة تدوم لسنوات.',
      searchPlaceholder: 'ابحث عن قطعة، خامة، أو كود...',
      savedOnly: 'المحفوظات',
      sortFeatured: 'الترتيب: المختارة',
      sortPriceAsc: 'السعر: من الأقل للأعلى',
      sortPriceDesc: 'السعر: من الأعلى للأقل',
      quickView: 'معاينة وتفصيل',
      quickAdd: 'إضافة سريعة',
      emptyTitle: 'لا توجد قطع مطابقة لبحثك',
      emptyDesc: 'جرّب تغيير كلمات البحث أو إعادة ضبط فلاتر التصنيف.',
      resetFilters: 'إعادة ضبط الفلاتر',
      currency: 'ج.م',
    },
    productModal: {
      selectColor: 'اللون',
      selectSize: 'المقاس',
      sizeGuide: 'دليل المقاسات',
      hideSizeGuide: 'إخفاء دليل المقاسات',
      composition: 'تركيبة القماش',
      care: 'إرشادات العناية',
      addToBag: 'أضف إلى الحقيبة',
      saveItem: 'حفظ في المفضلة',
      savedItem: 'محفوظة في المفضلة',
      close: 'إغلاق',
      chest: 'الصدر (سم)',
      waist: 'الخصر (سم)',
      length: 'الطول (سم)',
    },
    atelier: {
      kicker: 'دار موريل للتصميم · التأسيس ٢٠٢٢',
      heading: 'التفصيل كفن معماري لا يرتبط بموسم عابر',
      body: 'في أتيليه موريل، تبدأ كل قطعة باختيار الخيط الطبيعي قبل رسم الباترون. نعتمد على قطن الجيزة المصري طويل التيلة وأصواف الميرينو المعتمدة، مع إنهاء يدوي للدرزات الداخلية لضمان ثبات القصة لعقود.',
      metrics: [
        { value: '100%', label: 'ألياف طبيعية معتمدة بدون بوليستر' },
        { value: '18', label: 'خطوة فحص وتفصيل يدوي لكل قطعة' },
        { value: '48h', label: 'شحن سريع للقاهرة الكبرى والخليج' },
      ],
      testimonialsHeading: 'شهادات عملاء الأتيليه',
      testimonials: [
        {
          quote:
            'بعد تجربة قميص البوبلين في موسم كامل، ظل القماش محافظًا على قوامه المشدود ونعومته دون أي بهتان، وهو ما لم أجده في علامات عالمية أغلى سعرًا.',
          name: 'نادية الشريف',
          role: 'مهندسة معمارية، استوديو القاهرة للعمارة',
        },
        {
          quote:
            'توازن قصة البليزر العاجي عند الأكتاف مذهل؛ ارتديته في ثلاثة مؤتمرات دولية متتالية دون الحاجة إلى تعديل واحد في المقاس.',
          name: 'ليلى المنصور',
          role: 'مستشارة استراتيجية، مجموعة أفق الاستثمارية',
        },
      ],
    },
    bag: {
      title: 'حقيبة التسوق',
      emptyTitle: 'حقيبتك فارغة حاليًا',
      emptyDesc: 'تصفح مجموعة موريل وأضف القطع التي تناسب إطلالتك.',
      browseCta: 'تصفح المجموعة',
      freeShippingReached: 'تهانينا! طلبك مؤهل للشحن السريع المجاني.',
      freeShippingRemaining: 'أضف بقيمة {amount} ج.م للحصول على شحن مجاني.',
      promoPlaceholder: 'كود الخصم (جرّب MORIL10)',
      applyPromo: 'تطبيق',
      promoApplied: 'تم تطبيق خصم ١٠٪ (MORIL10)',
      promoInvalid: 'كود الخصم غير صالح. جرّب MORIL10',
      subtotal: 'المجموع الفرعي',
      discount: 'الخصم',
      shipping: 'الشحن',
      free: 'مجاني',
      total: 'الإجمالي',
      proceedCheckout: 'إتمام الطلب',
      backToBag: 'العودة للحقيبة',
      checkoutTitle: 'بيانات التوصيل والدفع',
      fullName: 'الاسم الكامل',
      phone: 'رقم الهاتف',
      city: 'المدينة / المحافظة',
      address: 'العنوان بالتفصيل',
      paymentMethod: 'طريقة الدفع',
      cod: 'الدفع عند الاستلام (COD)',
      card: 'بطاقة بنكية عند التسليم أو أونلاين',
      confirmOrder: 'تأكيد الطلب الآن',
      orderConfirmedTitle: 'تم تأكيد طلبك بنجاح',
      orderConfirmedSubtitle: 'رقم الطلب {order} · جاري التجهيز في الأتيليه',
      doneCta: 'العودة للمتجر',
      remove: 'حذف',
    },
    footer: {
      tagline: 'أزياء جاهزة بتفصيل معماري وخامات مصرية وإيطالية نقية.',
      addressTitle: 'الأتيليه الرئيسي',
      address: '١٤ شارع البرازيل، الزمالك، القاهرة · يوميًا ١١ ص – ٩ م',
      contactEmail: 'atelier@moril-wear.com',
      newsletterTitle: 'النشرة البريدية للإصدارات',
      newsletterDesc: 'اشترك لتصلك مواعيد الإطلاق الخاصة قبل طرحها للعامة.',
      emailPlaceholder: 'بريدك الإلكتروني',
      subscribe: 'اشترك',
      subscribed: 'شكرًا لانضمامك. تم تسجيل بريدك للإصدارات القادمة.',
      invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      rights: '© ٢٠٢٦ دار موريل للأزياء (MORIL). جميع الحقوق محفوظة.',
    },
    toastAdded: 'تمت إضافة "{name}" إلى الحقيبة',
  },
  en: {
    brand: 'MORIL',
    nav: {
      campaign: 'Campaign',
      collection: 'Collection',
      atelier: 'Atelier',
      contact: 'Contact',
    },
    bagLabel: 'Bag',
    hero: {
      season: 'Autumn / Winter 2026 · Cairo Atelier',
      headline: 'Architectural tailoring woven from pure natural fibers',
      subcopy:
        'MORIL crafts enduring ready-to-wear silhouettes pairing precision tailoring with long-staple Egyptian Giza cotton and Italian merino wool.',
      primaryCta: 'Explore Collection',
      secondaryCta: 'Our Atelier',
      langSwitch: 'العربية',
    },
    collection: {
      heading: 'Selected Collection',
      subheading: 'Six foundational silhouettes engineered for a disciplined, long-lasting wardrobe.',
      searchPlaceholder: 'Search garment, fabric, or SKU...',
      savedOnly: 'Saved',
      sortFeatured: 'Sort: Featured',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      quickView: 'Details & Sizing',
      quickAdd: 'Quick Add',
      emptyTitle: 'No matching garments found',
      emptyDesc: 'Try adjusting your search query or clearing the category filter.',
      resetFilters: 'Reset Filters',
      currency: 'EGP',
    },
    productModal: {
      selectColor: 'Colorway',
      selectSize: 'Size',
      sizeGuide: 'Size Guide',
      hideSizeGuide: 'Hide Size Guide',
      composition: 'Material Composition',
      care: 'Garment Care',
      addToBag: 'Add to Bag',
      saveItem: 'Save Piece',
      savedItem: 'Saved to Wishlist',
      close: 'Close',
      chest: 'Chest (cm)',
      waist: 'Waist (cm)',
      length: 'Length (cm)',
    },
    atelier: {
      kicker: 'MORIL Design House · Est. 2022',
      heading: 'Tailoring treated as quiet architecture beyond seasonal noise',
      body: 'Every MORIL piece begins at the fiber mill before a single pattern is drafted. We source long-staple Egyptian Giza cotton and traceable virgin wools, finishing interior seams by hand so each garment holds its line for decades.',
      metrics: [
        { value: '100%', label: 'Certified natural fibers, zero synthetics' },
        { value: '18', label: 'Hand-tailoring and inspection checkpoints' },
        { value: '48h', label: 'Express dispatch across Cairo & GCC' },
      ],
      testimonialsHeading: 'Client Perspectives',
      testimonials: [
        {
          quote:
            'After an entire season of weekly wear, the Giza poplin shirt kept its crisp collar architecture and matte sheen without fading.',
          name: 'Nadia El-Sherif',
          role: 'Principal Architect, Cairo Spatial Studio',
        },
        {
          quote:
            'The shoulder balance on the ivory silk-linen blazer required zero alterations—I wore it across three back-to-back summits.',
          name: 'Layla Al-Mansour',
          role: 'Strategy Advisor, Horizon Partners',
        },
      ],
    },
    bag: {
      title: 'Shopping Bag',
      emptyTitle: 'Your bag is currently empty',
      emptyDesc: 'Explore the MORIL capsule to add tailored pieces to your bag.',
      browseCta: 'Browse Collection',
      freeShippingReached: 'Complimentary express shipping unlocked.',
      freeShippingRemaining: 'Add {amount} EGP more for complimentary express shipping.',
      promoPlaceholder: 'Promo code (try MORIL10)',
      applyPromo: 'Apply',
      promoApplied: '10% Atelier code applied (MORIL10)',
      promoInvalid: 'Invalid code. Try MORIL10',
      subtotal: 'Subtotal',
      discount: 'Discount',
      shipping: 'Shipping',
      free: 'Complimentary',
      total: 'Total',
      proceedCheckout: 'Proceed to Checkout',
      backToBag: 'Back to Bag',
      checkoutTitle: 'Delivery & Payment',
      fullName: 'Full Name',
      phone: 'Phone Number',
      city: 'City / Governorate',
      address: 'Street Address',
      paymentMethod: 'Payment Method',
      cod: 'Cash on Delivery (COD)',
      card: 'Card Payment on Delivery / Online',
      confirmOrder: 'Confirm Order',
      orderConfirmedTitle: 'Order Confirmed',
      orderConfirmedSubtitle: 'Order {order} · Preparing at Atelier',
      doneCta: 'Return to Storefront',
      remove: 'Remove',
    },
    footer: {
      tagline: 'Architectural ready-to-wear crafted in Egyptian cotton and pure wool.',
      addressTitle: 'Flagship Atelier',
      address: '14 Brazil St, Zamalek, Cairo · Daily 11:00 – 21:00',
      contactEmail: 'atelier@moril-wear.com',
      newsletterTitle: 'Private Releases',
      newsletterDesc: 'Receive early access notifications before capsule releases open.',
      emailPlaceholder: 'Your email address',
      subscribe: 'Subscribe',
      subscribed: 'Subscribed. You will receive early capsule invitations.',
      invalidEmail: 'Please enter a valid email address.',
      rights: '© 2026 MORIL Fashion House. All rights reserved.',
    },
    toastAdded: 'Added "{name}" to bag',
  },
} as const;

export function formatPrice(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US');
  return lang === 'ar' ? `${formatted} ج.م` : `${formatted} EGP`;
}
