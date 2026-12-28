import { suppliedParts } from "./product-list";

export type Locale = "fa" | "ar";
export type Bilingual = { fa: string; ar: string };
export const text = (fa: string, ar: string): Bilingual => ({ fa, ar });
export type ApprovalStatus = "approved" | "pending";
export type PublicationStatus = "published" | "draft";
export type OperationalStatus = "operational" | "non-operational" | "pending";
export interface AlloyElement {
  symbol: string;
  name: Bilingual;
  percent: number | null;
  approvalStatus: ApprovalStatus;
}
export interface AlloyGrade {
  slug: string;
  name: Bilingual;
  composition: AlloyElement[];
  approvalStatus: ApprovalStatus;
  publicationStatus: PublicationStatus;
}
export interface AlloyFamily {
  id: string;
  name: Bilingual;
  english: string;
  grades: AlloyGrade[];
  compositionFields: AlloyElement[];
  description: Bilingual;
}
const compositionElement = (
  symbol: "Cr" | "Mo",
  percent: number | null,
  approved: boolean
): AlloyElement => ({
  symbol,
  name:
    symbol === "Cr" ? text("کروم", "الكروم") : text("مولیبدن", "الموليبدينوم"),
  percent,
  approvalStatus: approved ? "approved" : "pending",
});
const unconfirmedChromin = () => [
  compositionElement("Cr", null, false),
  compositionElement("Mo", null, false),
];
const chrominGrade = (
  grade: string,
  fa: string,
  ar: string,
  composition: AlloyElement[],
  approved: boolean
): AlloyGrade => ({
  slug: grade.toLowerCase().replace(".", "-"),
  name: text(fa, ar),
  composition,
  approvalStatus: approved ? "approved" : "pending",
  publicationStatus: "published",
});
export const families: AlloyFamily[] = [
  {
    id: "nihard",
    name: text("نایهارد", "ني هارد"),
    english: "NI-HARD",
    grades: [
      {
        slug: "2",
        name: text("نایهارد ۲", "ني هارد 2"),
        composition: [],
        approvalStatus: "approved",
        publicationStatus: "published",
      },
      {
        slug: "4",
        name: text("نایهارد ۴", "ني هارد 4"),
        composition: [],
        approvalStatus: "approved",
        publicationStatus: "published",
      },
      {
        slug: "4-special",
        name: text("نایهارد ۴ ویژه", "ني هارد 4 خاص"),
        composition: [],
        approvalStatus: "approved",
        publicationStatus: "published",
      },
    ],
    compositionFields: [],
    description: text(
      "گریدهای معرفی‌شده نایهارد ۲، ۴ و ۴ ویژه. ارتباط هر گرید با قطعه و مشخصات فنی آن تنها پس از تأیید کارخانه ثبت می‌شود.",
      "درجات ني هارد المعروضة هي 2 و4 و4 الخاصة. لا تُسجّل صلة درجة بقطعة أو مواصفاتها إلا بعد اعتماد المصنع."
    ),
  },
  {
    id: "chromin",
    name: text("کرومین", "كرومين"),
    english: "CHROMIUM ALLOY",
    grades: [
      chrominGrade("17", "کرومین ۱۷", "كرومين 17", unconfirmedChromin(), true),
      chrominGrade("20", "کرومین ۲۰", "كرومين 20", unconfirmedChromin(), true),
      chrominGrade(
        "22.5",
        "کرومین Cr 22% · 0.5% Mo",
        "كرومين Cr 22% · 0.5% Mo",
        [
          compositionElement("Cr", 22, true),
          compositionElement("Mo", 0.5, true),
        ],
        true
      ),
      chrominGrade("25", "کرومین ۲۵", "كرومين 25", unconfirmedChromin(), true),
      chrominGrade("30", "کرومین ۳۰", "كرومين 30", unconfirmedChromin(), true),
    ],
    compositionFields: unconfirmedChromin(),
    description: text(
      "گریدهای ۱۷٪، ۲۰٪، ۲۲٪+۰٫۵٪Mo، ۲۵٪ و ۳۰٪ کروم مستقل ثبت شده‌اند. هر گرید کرومین می‌تواند با درصد مشخصی مولیبدن ریخته شود (کرومین ویژه) و امکان عملیات حرارتی دارد؛ جزئیات ویژه فقط در توضیحات فنی ذکر می‌شود.",
      "سُجّلت درجات الكروم 17٪ و20٪ و22٪+0.5٪Mo و25٪ و30٪ بشكل مستقل. يمكن صب كل درجة مع نسبة موليبدينوم محددة (كرومين خاص) كما يمكن معالجتها حرارياً؛ تُذكر التفاصيل الخاصة في الوصف الفني فقط."
    ),
  },
  {
    id: "steel",
    name: text("فولاد", "الفولاذ"),
    english: "STEEL",
    grades: [],
    compositionFields: [],
    description: text(
      "الفولاد خانواده‌ای مستقل است؛ گریدها و مشخصات پس از تأیید کارخانه ثبت می‌شوند.",
      "الفولاذ عائلة مستقلة؛ تُسجّل الدرجات والمواصفات بعد اعتماد المصنع."
    ),
  },
  {
    id: "ductile",
    name: text("چدن نشکن", "حديد الزهر المرن"),
    english: "DUCTILE IRON",
    grades: [],
    compositionFields: [],
    description: text(
      "چدن نشکن خانواده‌ای مستقل است؛ گریدها و مشخصات پس از تأیید کارخانه ثبت می‌شوند.",
      "حديد الزهر المرن عائلة مستقلة؛ تُسجّل الدرجات والمواصفات بعد اعتماد المصنع."
    ),
  },
];
export const partTypes = [
  // شماره برای product-list.ts:
  // 1 = چکش‌های راک اند راک
  // 2 = لاینینگ‌های راک اند راک
  // 3 = چکش‌های کوبیت
  // 4 = بغل‌بندهای کوبیت
  // 5 = چکش‌های آسیابی
  { id: "1", name: text("کله قندی", "قطعه مخروطیه") },
  { id: "2", name: text("لاینینگ‌های راک اند راک", "بطانات الروك آند روك") },
  { id: "3", name: text("چکش‌های کوبیت", "مطارق الكوبيت") },
  { id: "4", name: text("بغل‌بندهای کوبیت", "جوانب الكوبيت") },
  { id: "5", name: text("چکش‌های آسیابی", "مطارق الطاحونة") },
];
export interface ProductSpec {
  label: Bilingual;
  value: Bilingual;
  approvalStatus: ApprovalStatus;
}
export interface ProductionVariant {
  family: string;
  gradeSlug: string | null;
  composition: AlloyElement[];
  operationalStatus: OperationalStatus;
  confirmedSpecs: ProductSpec[];
  approvalStatus: ApprovalStatus;
  publicationStatus: PublicationStatus;
}

/** شماره گرید برای product-list.ts (فیلد grades):
 *  کرومین: 1=17%Cr | 2=20%Cr | 3=22%Cr+0.5%Mo | 4=25%Cr | 5=30%Cr
 *  نایه‌ارد: 6=نی‌هارد۲ | 7=نی‌هارد۴ | 8=نی‌هارد۴ویژه
 *  9=فولاد | 10=چدن نشکن
 *  چند گرید: grades: [1, 3, 6]
 */
export const GRADE_CODE_MAP: Record<
  number,
  { family: string; gradeSlug: string | null }
> = {
  1: { family: "chromin", gradeSlug: "17" },
  2: { family: "chromin", gradeSlug: "20" },
  3: { family: "chromin", gradeSlug: "22-5" },
  4: { family: "chromin", gradeSlug: "25" },
  5: { family: "chromin", gradeSlug: "30" },
  6: { family: "nihard", gradeSlug: "2" },
  7: { family: "nihard", gradeSlug: "4" },
  8: { family: "nihard", gradeSlug: "4-special" },
  9: { family: "steel", gradeSlug: null },
  10: { family: "ductile", gradeSlug: null },
};

export function variantsFromGradeCodes(
  codes: number[] | undefined
): ProductionVariant[] {
  if (!codes?.length) return [];
  const out: ProductionVariant[] = [];
  for (const code of codes) {
    const mapped = GRADE_CODE_MAP[code];
    if (!mapped) continue;
    out.push({
      family: mapped.family,
      gradeSlug: mapped.gradeSlug,
      composition: [],
      operationalStatus: "pending",
      confirmedSpecs: [],
      approvalStatus: "approved",
      publicationStatus: "published",
    });
  }
  return out;
}

/** One physical part, matched by main name + model + structure, with no product-ID field. */
export interface Product {
  name: Bilingual;
  model: string | null;
  structure: Bilingual;
  side: "right" | "left" | null;
  holeCount: number | null;
  dimensions: Bilingual | null;
  type: string;
  image: string;
  images: string[];
  imageSource: "reference" | "product";
  description: Bilingual;
  variants: ProductionVariant[];
  confirmedSpecs: ProductSpec[];
  applications: Bilingual[];
  attachments: { name: Bilingual; url: string }[];
  isSample: boolean;
  verificationStatus: ApprovalStatus;
  publicationStatus: PublicationStatus;
}
const pendingDescription = text(
  "نام مطابق فهرست ارسالی ثبت شده است؛ مشخصات فنی نهایی پس از تأیید کارخانه تکمیل می‌شود.",
  "سُجّل الاسم وفق القائمة المقدّمة؛ وتُستكمل المواصفات الفنية النهائية بعد اعتماد المصنع."
);
const pendingProductStructure = text(
  "سایر مشخصات ساختاری، ابعاد و جزئیات فنی در انتظار تأیید کارخانه است.",
  "بقية المواصفات البنيوية والأبعاد والتفاصيل الفنية بانتظار اعتماد المصنع."
);
const rawProducts: Product[] = suppliedParts.map(part => ({
  name: text(part.name.fa, part.name.ar),
  model: part.model,
  structure:
    part.structure.fa ===
    "سایر ابعاد و مشخصات تأییدشده پس از بررسی کارخانه ثبت می‌شوند."
      ? pendingProductStructure
      : text(part.structure.fa, part.structure.ar),
  side: part.name.fa.includes("راست")
    ? "right"
    : part.name.fa.includes("چپ")
      ? "left"
      : null,
  holeCount: (() => {
    if (/دو\s*سوراخ/.test(part.name.fa)) return 2;
    const match = part.name.fa.match(/([0-9۰-۹]+)\s*سوراخ/);
    if (!match) return null;
    const digits = match[1].replace(/[۰-۹]/g, digit =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    );
    const count = Number(digits);
    return Number.isSafeInteger(count) ? count : null;
  })(),
  dimensions: null,
  type: part.type,
  image: part.image,
  images: part.images?.length ? part.images : [part.image],
  imageSource: part.imageSource ?? "reference",
  description: pendingDescription,
  variants: variantsFromGradeCodes((part as { grades?: number[] }).grades),
  confirmedSpecs: [],
  applications: [],
  attachments: [],
  isSample: false,
  // محصولی که برایش گرید گذاشته شده، تأییدشده حساب می‌شود تا گرید در سایت دیده شود
  verificationStatus: (part as { grades?: number[] }).grades?.length
    ? "approved"
    : "pending",
  publicationStatus: "published",
}));
function normalizeIdentityPart(value: string | null | undefined) {
  return (value ?? "")
    .normalize("NFKC")
    .toLocaleLowerCase("fa")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u064b-\u065f\u0670\u0640]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
export function productIdentity(product: Product) {
  return [
    normalizeIdentityPart(product.name.fa),
    normalizeIdentityPart(product.model),
    normalizeIdentityPart(product.structure.fa),
    normalizeIdentityPart(product.dimensions?.fa),
  ].join("|");
}
/** Merge part records with identical technical identity; variants remain on one part record. */
export function mergeEquivalentProducts(input: Product[]): Product[] {
  const merged = new Map<string, Product>();
  for (const product of input) {
    const identity = productIdentity(product);
    const existing = merged.get(identity);
    if (!existing) {
      merged.set(identity, {
        ...product,
        images: [...product.images],
        variants: [...product.variants],
      });
      continue;
    }
    const variantKeys = new Set(
      existing.variants.map(variant => JSON.stringify(variant))
    );
    for (const variant of product.variants) {
      const key = JSON.stringify(variant);
      if (!variantKeys.has(key)) {
        existing.variants.push(variant);
        variantKeys.add(key);
      }
    }
    existing.images = [...new Set([...existing.images, ...product.images])];
    if (existing.verificationStatus !== product.verificationStatus)
      existing.verificationStatus = "pending";
    if (existing.publicationStatus !== product.publicationStatus)
      existing.publicationStatus = "draft";
  }
  return [...merged.values()];
}
export const products = mergeEquivalentProducts(rawProducts);
const publishedProducts = () =>
  products.filter(product => product.publicationStatus === "published");
const transliteration: Record<string, string> = {
  ا: "a",
  آ: "a",
  ب: "b",
  پ: "p",
  ت: "t",
  ث: "s",
  ج: "j",
  چ: "ch",
  ح: "h",
  خ: "kh",
  د: "d",
  ذ: "z",
  ر: "r",
  ز: "z",
  ژ: "zh",
  س: "s",
  ش: "sh",
  ص: "s",
  ض: "z",
  ط: "t",
  ظ: "z",
  ع: "",
  غ: "gh",
  ف: "f",
  ق: "q",
  ک: "k",
  گ: "g",
  ل: "l",
  م: "m",
  ن: "n",
  و: "v",
  ه: "h",
  ی: "i",
  ء: "",
  ؤ: "v",
  ئ: "y",
  ة: "h",
  ى: "a",
  ي: "i",
  ك: "k",
};
const knownPersianWords: Record<string, string> = {
  چکش: "chamokosh",
  سنگ: "sang",
  شکن: "shekan",
  قطعه: "ghate",
  ضدسایش: "zedsayesh",
  ریختگی: "rikhtagi",
  فلنج: "flange",
  بارریز: "barriz",
};
function slugPart(value: string) {
  const words = normalizeIdentityPart(value)
    .replace(/[۰-۹]/g, digit => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .split(" ")
    .filter(Boolean);
  return words
    .map(
      word =>
        knownPersianWords[word] ||
        [...word]
          .map(char => transliteration[char] ?? char)
          .join("")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "")
    )
    .filter(Boolean)
    .join("-");
}
/** Stable readable route derived from the physical part identity; not stored as a product field. */
export function productSlug(product: Product) {
  const name = slugPart(product.name.fa);
  const duplicateName =
    products.filter(item => slugPart(item.name.fa) === name).length > 1;
  const model =
    product.model &&
    (duplicateName ||
      !normalizeIdentityPart(product.name.fa).includes(
        normalizeIdentityPart(product.model)
      ))
      ? slugPart(product.model)
      : "";
  const structure = duplicateName
    ? slugPart(product.structure.fa).slice(0, 64)
    : "";
  const dimensions = product.dimensions
    ? slugPart(product.dimensions.fa).slice(0, 48)
    : "";
  return [name, model, structure, dimensions].filter(Boolean).join("-");
}
export function findPublishedProduct(slug: string) {
  return publishedProducts().find(product => productSlug(product) === slug);
}
export function gradeBySlug(familyId: string, gradeSlug: string) {
  return families
    .find(family => family.id === familyId)
    ?.grades.find(grade => grade.slug === gradeSlug);
}
/** Only publish part/grade options after both the part and the connected records have approval. */
export function confirmedProductVariants(product: Product) {
  if (
    product.verificationStatus !== "approved" ||
    product.publicationStatus !== "published"
  )
    return [];
  return product.variants.filter(variant => {
    if (
      variant.approvalStatus !== "approved" ||
      variant.publicationStatus !== "published"
    )
      return false;
    if (!variant.gradeSlug) return true;
    const grade = gradeBySlug(variant.family, variant.gradeSlug);
    return (
      !!grade &&
      grade.approvalStatus === "approved" &&
      grade.publicationStatus === "published"
    );
  });
}
/** A numeric element percentage is public only after the part, variant, grade and element are approved. */
export function approvedElementPercent(
  product: Product,
  variant: ProductionVariant,
  element: AlloyElement
): number | null {
  if (
    product.verificationStatus !== "approved" ||
    product.publicationStatus !== "published" ||
    variant.approvalStatus !== "approved" ||
    variant.publicationStatus !== "published" ||
    element.approvalStatus !== "approved" ||
    element.percent === null ||
    !variant.gradeSlug
  ) {
    return null;
  }
  const grade = gradeBySlug(variant.family, variant.gradeSlug);
  if (
    !grade ||
    grade.approvalStatus !== "approved" ||
    grade.publicationStatus !== "published"
  ) {
    return null;
  }
  return element.percent;
}
export function productSupportsVariant(
  product: Product,
  familyId: string,
  gradeSlug?: string | null
) {
  return confirmedProductVariants(product).some(
    variant =>
      variant.family === familyId &&
      (!gradeSlug || variant.gradeSlug === gradeSlug)
  );
}
export const categories = [
  {
    id: "1",
    name: text("کله قندی", "قطعه مخروطیه"),
    english: "CONES",
    description: text(
      "کله قندی و قطعات مرتبط",
      "القطع المخروطیة و القطع المرتبط"
    ),
    image: "/images/hammer.webp",
    query: "type=1",
  },
  {
    id: "2",
    name: text("لاینینگ‌های راک اند راک", "بطانات الروك آند روك"),
    english: "ROCK & ROCK LININGS",
    description: text(
      "لاینینگ و پوشش‌های داخلی سنگ‌شکن راک اند راک",
      "البطانات والتغليف الداخلي لكسارات الروك آند روك"
    ),
    image: "/images/parts.webp",
    query: "type=2",
  },
  {
    id: "3",
    name: text("چکش‌های کوبیت", "مطارق الكوبيت"),
    english: "CUBIT HAMMERS",
    description: text(
      "چکش‌های سنگ‌شکن کوبیت و ضربه‌ای",
      "مطارق الكسارات الكوبية والصدمية"
    ),
    image: "/images/blowbar.webp",
    query: "type=3",
  },
  {
    id: "4",
    name: text("بغل‌بندهای کوبیت", "جوانب الكوبيت"),
    english: "CUBIT SIDE PLATES",
    description: text(
      "بغل‌بند و قطعات جانبی سنگ‌شکن کوبیت",
      "الجوانب والقطع الجانبية لكسارات الكوبيت"
    ),
    image: "/images/parts.webp",
    query: "type=4",
  },
  {
    id: "5",
    name: text("چکش‌های آسیابی", "مطارق الطاحونة"),
    english: "MILL HAMMERS",
    description: text(
      "چکش‌های آسیاب و قطعات مرتبط",
      "مطارق المطاحن والقطع المرتبطة"
    ),
    image: "/images/hammer.webp",
    query: "type=5",
  },
];
export const articles = [
  {
    id: "hammer-selection",
    category: text("راهنمای فنی", "دليل فني"),
    title: text(
      "چگونه چکش مناسب سنگ‌شکن را انتخاب کنیم؟",
      "كيف تختار المطرقة المناسبة للكسارة؟"
    ),
    summary: text(
      "از نوع ماده ورودی تا شرایط ضربه؛ پرسش‌هایی که پیش از انتخاب باید پاسخ دهید.",
      "من نوع مادة التغذية إلى ظروف الصدمات؛ أسئلة يجب الإجابة عنها قبل الاختيار."
    ),
    image: "/images/hammer.webp",
    sections: [
      {
        title: text("از شرایط کاری شروع کنید", "ابدأ بظروف التشغيل"),
        body: text(
          "نام دستگاه، نقشه قطعه، ابعاد نصب، نوع ماده ورودی و شرح الگوی سایش را جمع‌آوری کنید. انتخاب قطعه تنها بر پایه ظاهر یا نام آلیاژ، برای تصمیم فنی کافی نیست.",
          "اجمع اسم المعدّة ورسم القطعة وأبعاد التركيب ونوع مادة التغذية ووصف نمط التآكل. لا يكفي شكل القطعة أو اسم السبيكة وحده لاتخاذ قرار فني."
        ),
      },
      {
        title: text(
          "سایش و ضربه را با هم بررسی کنید",
          "ادرس التآكل والصدمات معاً"
        ),
        body: text(
          "شدت ضربه و نوع سایش در انتخاب متریال اثر دارند. اطلاعات توقف‌ها، شکست‌های قبلی و وضعیت نصب به تیم فنی کمک می‌کند گزینه متناسب را بررسی کند. هیچ آلیاژی بدون بررسی شرایط، بهترین گزینه برای همه کاربردها نیست.",
          "تؤثر شدة الصدمات ونوع التآكل في اختيار المادة. تساعد بيانات التوقفات والكسور السابقة وحالة التركيب الفريق الفني على دراسة الخيار المناسب. لا توجد سبيكة أفضل لجميع الاستخدامات دون دراسة الظروف."
        ),
      },
      {
        title: text("نقشه و مشخصات را تأیید کنید", "اعتمد الرسم والمواصفات"),
        body: text(
          "پیش از سفارش، ابعاد، تلرانس‌ها، تعداد و معیارهای پذیرش را با تأمین‌کننده هماهنگ کنید. مشخصات سختی یا ترکیب شیمیایی فقط باید از مدارک تأییدشده استخراج شوند.",
          "قبل الطلب، اتفق مع المورد على الأبعاد والتفاوتات والكمية ومعايير القبول. يجب أخذ قيم الصلادة والتركيب الكيميائي من الوثائق المعتمدة فقط."
        ),
      },
    ],
  },
  {
    id: "nihard-families",
    category: text("متالورژی کاربردی", "علم المعادن التطبيقي"),
    title: text("آشنایی با خانواده‌های نایهارد", "التعرّف إلى عائلات ني هارد"),
    summary: text(
      "چرا نام خانواده آلیاژ به‌تنهایی برای انتخاب یک قطعه کافی نیست؟",
      "لماذا لا يكفي اسم عائلة السبيكة وحده لاختيار القطعة؟"
    ),
    image: "/images/blowbar.webp",
    sections: [
      {
        title: text("خانواده با گرید تفاوت دارد", "العائلة تختلف عن الدرجة"),
        body: text(
          "در کاتالوگ، خانواده آلیاژ و گرید دو سطح مستقل‌اند. نایهارد ۲، نایهارد ۴ و نایهارد ۴ ویژه جداگانه ثبت شده‌اند؛ ویژگی نهایی هر محصول باید بر اساس مشخصات تأییدشده شرکت ثبت شود.",
          "تُعد عائلة السبيكة ودرجتها مستويين منفصلين في الكتالوج. سُجّلت درجات ني هارد 2 وني هارد 4 وني هارد 4 الخاصة بصورة مستقلة؛ ويجب توثيق خصائص كل منتج وفق مواصفات الشركة المعتمدة."
        ),
      },
      {
        title: text("پیش از انتخاب گرید", "قبل اختيار الدرجة"),
        body: text(
          "شرایط تماس، نوع ماده ساینده، میزان ضربه و شکل قطعه را به تیم فنی اعلام کنید. از تعمیم سختی یا عمر کاری یک قطعه به تمام محصولات یک خانواده خودداری کنید.",
          "أبلغ الفريق الفني بظروف التلامس ونوع المادة الكاشطة وشدة الصدمات وشكل القطعة. لا تعمّم صلادة قطعة أو عمرها التشغيلي على جميع منتجات العائلة."
        ),
      },
    ],
  },
  {
    id: "wear-factors",
    category: text("دانش صنعت", "معرفة صناعية"),
    title: text(
      "عوامل مؤثر بر سایش قطعات صنعتی",
      "العوامل المؤثرة في تآكل الأجزاء الصناعية"
    ),
    summary: text(
      "نگاهی به ماده ورودی، الگوی بارگذاری و شرایط بهره‌برداری.",
      "نظرة على مادة التغذية ونمط التحميل وظروف التشغيل."
    ),
    image: "/images/production.webp",
    sections: [
      {
        title: text("اطلاعات بهره‌برداری را ثبت کنید", "سجّل بيانات التشغيل"),
        body: text(
          "تغییر در ماده ورودی، شرایط نصب یا الگوی بارگذاری می‌تواند رفتار سایش را تغییر دهد. ثبت منظم شرایط کار و تصویربرداری از قطعه فرسوده به شناخت الگو کمک می‌کند.",
          "قد يؤدي تغيّر مادة التغذية أو ظروف التركيب أو نمط التحميل إلى تغيّر سلوك التآكل. يساعد التسجيل المنتظم لظروف التشغيل وتصوير القطع المتآكلة على فهم النمط."
        ),
      },
      {
        title: text("مقایسه در شرایط مشابه", "قارن في ظروف متشابهة"),
        body: text(
          "مقایسه عملکرد باید با در نظر گرفتن شرایط مشابه انجام شود. بدون داده معتبر، درصد افزایش دوام یا عمر مفید قابل استناد نیست. برای بررسی فنی، تصاویر، نقشه و سابقه کارکرد را آماده کنید.",
          "يجب مقارنة الأداء في ظروف متشابهة. لا يمكن الاستناد إلى نسبة زيادة المتانة أو العمر التشغيلي دون بيانات موثوقة. جهّز الصور والرسم وسجل التشغيل للمراجعة الفنية."
        ),
      },
    ],
  },
];
export function filterProducts(query: URLSearchParams, locale: Locale) {
  const q = (query.get("q") || "").trim().toLocaleLowerCase();
  const result = publishedProducts().filter(product => {
    const searchable = [product.name.fa, product.name.ar, product.model || ""];
    return (
      (!q || searchable.some(value => value.toLocaleLowerCase().includes(q))) &&
      ((!query.get("family") && !query.get("grade")) ||
        confirmedProductVariants(product).some(
          variant =>
            (!query.get("family") || variant.family === query.get("family")) &&
            (!query.get("grade") || variant.gradeSlug === query.get("grade"))
        )) &&
      (!query.get("type") || product.type === query.get("type")) &&
      (!query.get("model") ||
        normalizeIdentityPart(product.model) ===
          normalizeIdentityPart(query.get("model"))) &&
      (!query.get("holes") ||
        String(product.holeCount || "") === query.get("holes")) &&
      (!query.get("side") || product.side === query.get("side")) &&
      (!query.get("structure") ||
        [product.structure.fa, product.structure.ar].some(value =>
          normalizeIdentityPart(value).includes(
            normalizeIdentityPart(query.get("structure"))
          )
        ))
    );
  });
  if (query.get("sort") === "name")
    result.sort((a, b) => a.name[locale].localeCompare(b.name[locale], locale));
  if (query.get("sort") === "reverse") result.reverse();
  return result;
}
