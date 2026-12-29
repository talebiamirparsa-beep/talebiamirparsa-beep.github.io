
/**
 * دسته‌بندی قطعات (type):
 *   1 = چکش‌های راک اند راک
 *   2 = لاینینگ‌های راک اند راک
 *   3 = چکش‌های کوبیت
 *   4 = بغل‌بندهای کوبیت
 *   5 = چکش‌های آسیابی
 *
 * گرید آلیاژ (grades) — می‌توان چند عدد گذاشت:
 *   کرومین: 1=17%Cr | 2=20%Cr | 3=22%Cr+0.5%Mo | 4=25%Cr | 5=30%Cr
 *   نایه‌ارد: 6=نی‌هارد۲ | 7=نی‌هارد۴ | 8=نی‌هارد۴ویژه
 *   9=فولاد | 10=چدن نشکن
 *   مثال: grades: [1, 3]  یا  grades: [6, 7]
 *
 * عکس واقعی محصول:
 *   imageSource: "product",
 *   image: "/images/اسم-فایل.webp",
 */

export type SuppliedPart = {
  name: { fa: string; ar: string };
  type: string;
  model: string | null;
  structure: { fa: string; ar: string };
  image: string;
  images?: string[];
  imageSource?: "reference" | "product";
  /** کدهای گرید از جدول بالا؛ چند گرید مجاز است */
  grades?: number[];
};

const pending = {
  fa: "سایر ابعاد و مشخصات تأییدشده پس از بررسی کارخانه ثبت می‌شوند.",
  ar: "تُسجّل بقية الأبعاد والمواصفات المعتمدة بعد مراجعة المصنع.",
};

/** User-supplied titles are authoritative; this list deliberately makes no alloy or operating-status assignments. */
export const suppliedParts: SuppliedPart[] = [
  // Hammers (12)
  {
    name: { fa: "چکش HS10", ar: "مطرقة HS10" },
    type: "3",
    grades: [],
    model: "HS10",
    structure: pending,
    image: "/images/hammer.webp",
  },
  {
    name: { fa: "چکش HS11", ar: "مطرقة HS11" },
    type: "3",
    grades: [],
    model: "HS11",
    structure: pending,
    image: "/images/hammer.webp",
  },
  {
    name: { fa: "چکش HS14", ar: "مطرقة HS14" },
    type: "3",
    grades: [],
    model: "HS14",
    structure: pending,
    image: "/images/hammer.webp",
  },
  {
    name: { fa: "چکش 120", ar: "مطرقة 120" },
    type: "3",
    grades: [],
    model: "120",
    structure: pending,
    image: "/images/hammer.webp",
  },
  {
    name: { fa: "چکش 180", ar: "مطرقة 180" },
    type: "3",
    grades: [],
    model: "180",
    structure: pending,
    image: "/images/hammer.webp",
  },
  {
    name: { fa: "چکش HS7", ar: "مطرقة HS7" },
    type: "3",
    grades: [],
    model: "HS7",
    structure: pending,
    image: "/images/hammer.webp",
  },
  {
    name: { fa: "چکش HS10 210KG", ar: "مطرقة HS10 210KG" },
    type: "3",
    grades: [],
    model: "HS10",
    structure: pending,
    image: "/images/hammer.webp",
  },
  {
    name: { fa: "چکش ۲۴ سانتی", ar: "مطرقة 24 سم" },
    type: "5",
    grades: [],
    model: null,
    structure: {
      fa: "عبارت «۲۴ سانتی» بخشی از نام اعلام‌شده است؛ ابعاد تأییدشده جداگانه ثبت نشده‌اند.",
      ar: "عبارة «24 سم» جزء الاسم المقدّم؛ لم تُسجّل أبعاد معتمدة منفصلة.",
    },
    image: "/images/hammer.webp",
  },
  {
    name: {
      fa: "چکش آسیابی ۲ سوراخ ۲۴ سانتی",
      ar: "مطرقة طاحونة بثقبين، 24 سم",
    },
    type: "5",
    grades: [],
    model: null,
    structure: {
      fa: "آسیابی؛ ۲ سوراخ؛ عبارت ۲۴ سانتی در عنوان ارسالی. مشخصه سوراخ ۴۰ تأیید نشده است.",
      ar: "للطاحونة؛ ثقبان؛ وعبارة 24 سم في العنوان المقدّم. لم يُعتمد مقاس ثقب 40.",
    },
    image: "/images/hammer.webp",
  },
  {
    name: {
      fa: "چکش آسیابی ۲ سوراخ ۲۰ سانتی",
      ar: "مطرقة طاحونة بثقبين، 20 سم",
    },
    type: "5",
    grades: [],
    model: null,
    structure: {
      fa: "آسیابی؛ ۲ سوراخ؛ عبارت ۲۰ سانتی در عنوان ارسالی.",
      ar: "للطاحونة؛ ثقبان؛ وعبارة 20 سم في العنوان المقدّم.",
    },
    image: "/images/hammer.webp",
  },
  {
    name: {
      fa: "چکش آسیابی ۲ سوراخ ۲۷ سانتی",
      ar: "مطرقة طاحونة بثقبين، 27 سم",
    },
    type: "5",
    grades: [],
    model: null,
    structure: {
      fa: "آسیابی؛ ۲ سوراخ؛ عبارت ۲۷ سانتی در عنوان ارسالی.",
      ar: "للطاحونة؛ ثقبان؛ وعبارة 27 سم في العنوان المقدّم.",
    },
    image: "/images/hammer.webp",
  },
  {
    name: { fa: "چکش آسیابی هلالی", ar: "مطرقة طاحونة هلالية" },
    type: "5",
    grades: [],
    model: null,
    structure: { fa: "آسیابی؛ هلالی.", ar: "للطاحونة؛ هلالية." },
    image: "/images/hammer.webp",
  },
  // Hazmak (1)
  {
    name: { fa: "هازماک", ar: "هازماك" },
    type: "3",
    grades: [],
    model: null,
    structure: pending,
    image: "/images/parts.webp",
  },
  // Flanges (5)
  {
    name: { fa: "فلنج ۹ پیچ روتر V8", ar: "فلنجة دوّار V8 بتسعة مسامير" },
    type: "2",
    grades: [],
    model: "V8",
    structure: {
      fa: "روتر V8؛ ۹ پیچ، مطابق عنوان ارسالی.",
      ar: "دوّار V8؛ تسعة مسامير وفق العنوان المقدّم.",
    },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "فلنج بارریز V10", ar: "فلنجة تغذية V10" },
    type: "2",
    grades: [],
    model: "V10",
    structure: { fa: "بارریز؛ مدل V10.", ar: "للتغذية؛ الطراز V10." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "فلنج روی روتر V10", ar: "فلنجة أعلى الدوّار V10" },
    type: "2",
    grades: [],
    model: "V10",
    structure: { fa: "روی روتر؛ مدل V10.", ar: "أعلى الدوّار؛ الطراز V10." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "فلنج بارریز V8", ar: "فلنجة تغذية V8" },
    type: "2",
    grades: [],
    model: "V8",
    structure: { fa: "بارریز؛ مدل V8.", ar: "للتغذية؛ الطراز V8." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "فلنج روی روتر V8", ar: "فلنجة أعلى الدوّار V8" },
    type: "2",
    grades: [],
    model: "V8",
    structure: { fa: "روی روتر؛ مدل V8.", ar: "أعلى الدوّار؛ الطراز V8." },
    image: "/images/parts.webp",
  },
  // Cones (4)
  {
    name: { fa: "کله‌قندی V10", ar: "قطعة مخروطية V10" },
    type: "1",
    grades: [],
    model: "V10",
    structure: pending,
    image: "/images/parts.webp",
  },
  {
    name: {
      fa: "کله‌قندی V800 طرح عبادی",
      ar: "قطعة مخروطية V800 بتصميم عبادي",
    },
    type: "1",
    grades: [],
    model: "V800",
    structure: {
      fa: "طرح عبادی، مطابق نام ارسالی.",
      ar: "بتصميم عبادي وفق الاسم المقدّم.",
    },
    image: "/images/parts.webp",
  },
  {
    name: {
      fa: "کله‌قندی ترکیه‌ای (ممتاز)",
      ar: "قطعة مخروطية تركية (ممتازة)",
    },
    type: "1",
    grades: [],
    model: null,
    structure: {
      fa: "ترکیه‌ای (ممتاز)، مطابق نام ارسالی؛ جزئیات ساختاری دیگر در انتظار تأیید.",
      ar: "تركية (ممتازة) وفق الاسم المقدّم؛ بقية التفاصيل البنيوية بانتظار الاعتماد.",
    },
    image: "/images/parts.webp",
    images: [
      "/images/parts.webp",
      "/images/parts.webp",
    ],
    imageSource: "product",
  },
  {
    name: { fa: "کله‌قندی V8", ar: "قطعة مخروطية V8" },
    type: "1",
    grades: [],
    model: "V8",
    structure: pending,
    image: "/images/parts.webp",
  },
  // Linings (16)
  {
    name: { fa: "لاینینگ روی سندان HS10", ar: "بطانة فوق السندان HS10" },
    type: "4",
    grades: [],
    model: "HS10",
    structure: { fa: "روی سندان؛ مدل HS10.", ar: "فوق السندان؛ الطراز HS10." },
    image: "/images/parts.webp",
  },
  {
    name: {
      fa: "لاینینگ روی سندان HS10 ماشین رول",
      ar: "بطانة فوق السندان HS10، لآلة رول",
    },
    type: "4",
    grades: [],
    model: "HS10",
    structure: {
      fa: "روی سندان؛ ماشین رول؛ مدل HS10.",
      ar: "فوق السندان؛ آلة رول؛ الطراز HS10.",
    },
    image: "/images/parts.webp",
  },
  {
    name: {
      fa: "لاینینگ روی سندان HS10 سنگین",
      ar: "بطانة فوق السندان HS10، ثقيلة",
    },
    type: "4",
    grades: [],
    model: "HS10",
    structure: {
      fa: "روی سندان؛ نوع سنگین؛ مدل HS10.",
      ar: "فوق السندان؛ النوع الثقيل؛ الطراز HS10.",
    },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ V10 راست", ar: "بطانة V10 يمين" },
    type: "2",
    grades: [],
    model: "V10",
    structure: { fa: "راست؛ مدل V10.", ar: "يمين؛ الطراز V10." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ V10 چپ", ar: "بطانة V10 يسار" },
    type: "2",
    grades: [],
    model: "V10",
    structure: { fa: "چپ؛ مدل V10.", ar: "يسار؛ الطراز V10." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ V8 راست", ar: "بطانة V8 يمين" },
    type: "2",
    grades: [],
    model: "V8",
    structure: { fa: "راست؛ مدل V8.", ar: "يمين؛ الطراز V8." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ V8 چپ", ar: "بطانة V8 يسار" },
    type: "2",
    grades: [],
    model: "V8",
    structure: { fa: "چپ؛ مدل V8.", ar: "يسار؛ الطراز V8." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ عبادی راست", ar: "بطانة عبادي يمين" },
    type: "2",
    grades: [],
    model: null,
    structure: { fa: "طرح عبادی؛ سمت راست.", ar: "تصميم عبادي؛ الجهة اليمنى." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ عبادی چپ", ar: "بطانة عبادي چپ" },
    type: "2",
    grades: [],
    model: null,
    structure: { fa: "طرح عبادی؛ سمت چپ.", ar: "تصميم عبادي؛ الجهة اليسرى." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ ۱۰۴", ar: "بطانة 104" },
    type: "2",
    grades: [],
    model: "104",
    structure: pending,
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ ۱۰۳", ar: "بطانة 103" },
    type: "2",
    grades: [],
    model: "103",
    structure: pending,
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ ۴ سوراخ", ar: "بطانة بأربعة ثقوب" },
    type: "2",
    grades: [],
    model: null,
    structure: {
      fa: "۴ سوراخ، مطابق عنوان ارسالی.",
      ar: "أربعة ثقوب وفق العنوان المقدّم.",
    },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ ۲ سوراخ", ar: "بطانة بثقبين" },
    type: "2",
    grades: [],
    model: null,
    structure: {
      fa: "۲ سوراخ، مطابق عنوان ارسالی.",
      ar: "ثقبان وفق العنوان المقدّم.",
    },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ هلالی تخت", ar: "بطانة هلالية مسطحة" },
    type: "2",
    grades: [],
    model: null,
    structure: { fa: "هلالی؛ تخت.", ar: "هلالية؛ مسطحة." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ ۱۶×۳۰ شش‌پر", ar: "بطانة 16×30 سداسية الفصوص" },
    type: "2",
    grades: [],
    model: null,
    structure: {
      fa: "عبارت ۱۶×۳۰ و شش‌پر مطابق عنوان ارسالی؛ ابعاد تأییدشده جداگانه ثبت نشده‌اند.",
      ar: "عبارتا 16×30 وسداسية الفصوص وفق العنوان المقدّم؛ لم تُسجّل أبعاد معتمدة منفصلة.",
    },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لاینینگ هلالی", ar: "بطانة هلالية" },
    type: "2",
    grades: [],
    model: null,
    structure: { fa: "هلالی.", ar: "هلالية." },
    image: "/images/parts.webp",
  },
  // Other parts (9)
  {
    name: { fa: "سندان دو سوراخ تو پر", ar: "سندان مصمت ذو ثقبين" },
    type: "4",
    grades: [],
    model: null,
    structure: {
      fa: "دو سوراخ؛ تو پر، مطابق عنوان ارسالی.",
      ar: "ذو ثقبين؛ مصمت وفق العنوان المقدّم.",
    },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "مثلثی", ar: "قطعة مثلثة" },
    type: "4",
    grades: [],
    model: null,
    structure: { fa: "مثلثی.", ar: "مثلثة." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "بغل‌بند هازماک", ar: "قطعة جانبية هازماك" },
    type: "4",
    grades: [],
    model: null,
    structure: { fa: "بغل‌بند هازماک.", ar: "قطعة جانبية هازماك." },
    image: "/images/parts.webp",
  },
  {
    name: {
      fa: "بغل‌بند بندنافی‌دار ۲۰×۲۵",
      ar: "قطعة جانبية ببندنافي‌دار 20×25",
    },
    type: "4",
    grades: [],
    model: null,
    structure: {
      fa: "بندنافی‌دار؛ عبارت ۲۰×۲۵ مطابق عنوان ارسالی و نیازمند تأیید ابعاد.",
      ar: "بندنافي‌دار؛ عبارة 20×25 كما وردت في الاسم، والأبعاد بانتظار الاعتماد.",
    },
    image: "/images/parts.webp",
  },
  {
    name: {
      fa: "بغل‌بند بندنافی‌دار ۲۵×۲۵",
      ar: "قطعة جانبية ببندنافي‌دار 25×25",
    },
    type: "4",
    grades: [],
    model: null,
    structure: {
      fa: "بندنافی‌دار؛ عبارت ۲۵×۲۵ مطابق عنوان ارسالی و نیازمند تأیید ابعاد.",
      ar: "بندنافي‌دار؛ عبارة 25×25 كما وردت في الاسم، والأبعاد بانتظار الاعتماد.",
    },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "هلالی بالا، لبه بلند", ar: "قطعة هلالية علوية، حافة مرتفعة" },
    type: "2",
    grades: [],
    model: null,
    structure: {
      fa: "هلالی بالا؛ لبه بلند.",
      ar: "هلالية علوية؛ حافة مرتفعة.",
    },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "هلالی پایین، لبه پایین", ar: "قطعة هلالية سفلية، حافة سفلية" },
    type: "2",
    grades: [],
    model: null,
    structure: {
      fa: "هلالی پایین؛ لبه پایین.",
      ar: "هلالية سفلية؛ حافة سفلية.",
    },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "ذوزنقه", ar: "قطعة شبه منحرفة" },
    type: "4",
    grades: [],
    model: null,
    structure: { fa: "ذوزنقه.", ar: "شبه منحرفة." },
    image: "/images/parts.webp",
  },
  {
    name: { fa: "لوزی", ar: "قطعة مُعَيَّنة" },
    type: "4",
    grades: [],
    model: null,
    structure: { fa: "لوزی.", ar: "مُعَيَّنة." },
    image: "/images/parts.webp",
  },
];
