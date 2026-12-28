import { useState, type FormEvent } from "react";
import {
  ArrowUpLeft,
  Check,
  ShieldCheck,
  Loader2,
  Paperclip,
} from "lucide-react";
import {
  families,
  products,
  partTypes,
  productSlug,
  findPublishedProduct,
  confirmedProductVariants,
  productSupportsVariant,
} from "@shared/catalog";
import { useI18n } from "@/lib/i18n";
const empty = {
  fullName: "",
  company: "",
  phone: "",
  email: "",
  productSlug: "",
  productType: "",
  family: "",
  grade: "",
  operationalStatus: "",
  quantity: "",
  notes: "",
  honeypot: "",
};
export default function QuoteForm({
  initialProductSlug = "",
  compact = false,
}: {
  initialProductSlug?: string;
  compact?: boolean;
}) {
  const { locale, t } = useI18n();
  const urlSelection = new URLSearchParams(window.location.search);
  const selected =
    findPublishedProduct(initialProductSlug) ||
    findPublishedProduct(urlSelection.get("product") || "");
  const selectedFamilies = [
    ...new Set(
      selected
        ? confirmedProductVariants(selected).map(variant => variant.family)
        : []
    ),
  ];
  const requestedFamily = families.find(
    family => family.id === urlSelection.get("family")
  );
  const validRequestedFamily =
    requestedFamily &&
    (!selected || productSupportsVariant(selected, requestedFamily.id))
      ? requestedFamily
      : undefined;
  const initialFamily =
    validRequestedFamily?.id ||
    (selectedFamilies.length === 1 ? selectedFamilies[0] : "");
  const initialFamilyVariants = selected
    ? confirmedProductVariants(selected).filter(
        variant => variant.family === initialFamily
      )
    : [];
  const requestedGrade = requestedFamily?.grades.find(
    grade => grade.slug === urlSelection.get("grade")
  );
  const validRequestedGrade =
    requestedGrade?.publicationStatus === "published" &&
    initialFamily === requestedFamily?.id &&
    (!selected ||
      productSupportsVariant(selected, initialFamily, requestedGrade.slug));
  const initialGrade =
    (validRequestedGrade ? requestedGrade?.slug : undefined) ||
    (initialFamilyVariants.length === 1
      ? initialFamilyVariants[0].gradeSlug || ""
      : "");
  const initialOperation = urlSelection.get("operation") || "";
  const canRestoreOperation =
    !!selected &&
    confirmedProductVariants(selected).some(
      variant =>
        variant.family === initialFamily &&
        (!initialGrade || variant.gradeSlug === initialGrade) &&
        variant.operationalStatus === initialOperation &&
        initialOperation !== "pending"
    );
  const [values, setValues] = useState({
    ...empty,
    productSlug: selected ? productSlug(selected) : "",
    productType: selected?.type || "",
    family: initialFamily,
    grade: initialGrade,
    operationalStatus: canRestoreOperation ? initialOperation : "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [reference, setReference] = useState("");
  const [serverError, setServerError] = useState("");
  const syncSelection = (selection: typeof empty) => {
    const url = new URL(window.location.href);
    const params = url.searchParams;
    for (const [key, value] of [
      ["product", selection.productSlug],
      ["family", selection.family],
      ["grade", selection.grade],
      ["operation", selection.operationalStatus],
    ]) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    window.history.replaceState(
      window.history.state,
      "",
      `${url.pathname}${params.toString() ? `?${params.toString()}` : ""}${url.hash}`
    );
  };
  const update = (key: keyof typeof empty, value: string) => {
    const next = {
      ...values,
      [key]: value,
      ...(key === "family" || key === "grade" ? { operationalStatus: "" } : {}),
      ...(key === "family" ? { grade: "" } : {}),
    };
    setValues(next);
    setErrors(prev => ({ ...prev, [key]: "" }));
    syncSelection(next);
  };
  const chooseProduct = (slug: string) => {
    const product = findPublishedProduct(slug);
    const confirmedVariants = product ? confirmedProductVariants(product) : [];
    const variantFamilies = [
      ...new Set(confirmedVariants.map(variant => variant.family)),
    ];
    const onlyFamily = variantFamilies.length === 1 ? variantFamilies[0] : "";
    const familyVariants = confirmedVariants.filter(
      variant => variant.family === onlyFamily
    );
    const onlyGrade =
      familyVariants.length === 1 ? familyVariants[0].gradeSlug || "" : "";
    const next = {
      ...values,
      productSlug: slug,
      productType: product?.type || "",
      family: onlyFamily,
      grade: onlyGrade,
      operationalStatus: "",
    };
    setValues(next);
    syncSelection(next);
  };
  const selectedProduct = findPublishedProduct(values.productSlug);
  const availableFamilies = selectedProduct
    ? families.filter(family =>
        productSupportsVariant(selectedProduct, family.id)
      )
    : families;
  const availableGrades =
    families
      .find(family => family.id === values.family)
      ?.grades.filter(
        grade =>
          !selectedProduct ||
          productSupportsVariant(selectedProduct, values.family, grade.slug)
      ) || [];
  const availableOperations =
    selectedProduct && values.family
      ? [
          ...new Set(
            confirmedProductVariants(selectedProduct)
              .filter(
                variant =>
                  variant.family === values.family &&
                  (values.grade
                    ? variant.gradeSlug === values.grade
                    : !variant.gradeSlug)
              )
              .map(variant => variant.operationalStatus)
              .filter(status => status !== "pending")
          ),
        ]
      : [];
  async function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    ["fullName", "company", "phone"].forEach(key => {
      if (!values[key as keyof typeof empty].trim()) next[key] = t.required;
    });
    const digits = values.phone
      .replace(/[۰-۹]/g, c => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)))
      .replace(/[٠-٩]/g, c => String("٠١٢٣٤٥٦٧٨٩".indexOf(c)))
      .replace(/\D/g, "");
    if (
      values.phone &&
      (!/^\+?[0-9۰-۹٠-٩\s().-]+$/.test(values.phone) ||
        digits.length < 7 ||
        digits.length > 20)
    )
      next.phone = t.badPhone;
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = t.badEmail;
    const pieceCount = values.quantity
      .replace(/[۰-۹]/g, digit => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
      .replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
    if (pieceCount && !/^[1-9]\d{0,8}$/.test(pieceCount))
      next.quantity = t.invalidQuantity;
    setErrors(next);
    if (Object.keys(next).length) {
      setTimeout(
        () =>
          document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
        0
      );
      return;
    }
    setStatus("loading");
    setServerError("");
    // ارسال مستقیم به واتساپ فروش
    try {
      const { productSlug, ...inquiry } = values;
      const ref = "SRA-" + Date.now().toString(36).toUpperCase();
      setReference(ref);
      const body = [
        "درخواست استعلام قیمت — SRA",
        "کد پیگیری: " + ref,
        "نام: " + (inquiry.fullName || ""),
        "شرکت: " + (inquiry.company || ""),
        "تلفن: " + (inquiry.phone || ""),
        "ایمیل: " + (inquiry.email || ""),
        "محصول: " + (productSlug || inquiry.productType || ""),
        "خانواده آلیاژ: " + (inquiry.family || ""),
        "گرید: " + (inquiry.grade || ""),
        "تعداد: " + (inquiry.quantity || ""),
        "وضعیت: " + (inquiry.operationalStatus || ""),
        "توضیحات: " + (inquiry.notes || ""),
      ].join("\n");
      const wa = "https://wa.me/989125617731?text=" + encodeURIComponent(body);
      window.open(wa, "_blank", "noopener,noreferrer");
      setStatus("success");
    } catch {
      setServerError(t.submitError);
      setStatus("error");
    }
  }
  if (status === "success")
    return (
      <div className="form-success" role="status">
        <span className="success-check">
          <Check size={30} />
        </span>
        <h3>{t.success}</h3>
        <p>{t.successDesc}</p>
        <div>
          {t.referenceId}
          <strong dir="ltr">{reference}</strong>
        </div>
        <button
          className="btn btn-copper"
          onClick={() => {
            setStatus("idle");
            setValues({ ...empty });
          }}
        >
          {t.sendAnother}
          <ArrowUpLeft size={17} />
        </button>
      </div>
    );
  const field = (
    key: "fullName" | "company" | "phone" | "email" | "quantity",
    label: string,
    type = "text",
    required = false
  ) => (
    <label className="form-field">
      {label}
      {required && <span className="required"> *</span>}
      <input
        value={values[key]}
        required={required}
        type={key === "quantity" ? "number" : type}
        min={key === "quantity" ? 1 : undefined}
        max={key === "quantity" ? 999_999_999 : undefined}
        step={key === "quantity" ? 1 : undefined}
        maxLength={
          key === "fullName" || key === "company"
            ? 160
            : key === "phone"
              ? 32
              : key === "quantity"
                ? 64
                : 320
        }
        autoComplete={
          key === "fullName"
            ? "name"
            : key === "company"
              ? "organization"
              : key === "phone"
                ? "tel"
                : key === "email"
                  ? "email"
                  : "off"
        }
        inputMode={
          key === "phone" ? "tel" : key === "quantity" ? "numeric" : undefined
        }
        dir={key === "phone" || key === "email" ? "ltr" : undefined}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `error-${key}` : undefined}
        onChange={e => update(key, e.target.value)}
      />
      {errors[key] && (
        <span id={`error-${key}`} className="field-error">
          {errors[key]}
        </span>
      )}
    </label>
  );
  return (
    <form
      className={`quote-form ${compact ? "compact-form" : ""}`}
      onSubmit={submit}
      noValidate
    >
      <div className="form-row">
        {field("fullName", t.fullName, "text", true)}
        {field("company", t.companyField, "text", true)}
      </div>
      <div className="form-row">
        {field("phone", t.phone, "tel", true)}
        {field("email", t.email, "email")}
      </div>
      <div className="form-row">
        <label className="form-field">
          {t.productField}
          <select
            value={values.productSlug}
            onChange={e => chooseProduct(e.target.value)}
          >
            <option value="">{t.select}</option>
            {products
              .filter(p => p.publicationStatus === "published")
              .map(p => (
                <option key={productSlug(p)} value={productSlug(p)}>
                  {p.name[locale]}
                  {p.model ? ` — ${p.model}` : ""} — {t.sample}
                </option>
              ))}
          </select>
        </label>
        <label className="form-field">
          {t.partType}
          <select
            value={values.productType}
            disabled={!!selectedProduct}
            onChange={e => update("productType", e.target.value)}
          >
            <option value="">{t.select}</option>
            {partTypes.map(p => (
              <option key={p.id} value={p.id}>
                {p.name[locale]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="form-row thirds">
        <label className="form-field">
          {t.family}
          <select
            value={values.family}
            onChange={e => update("family", e.target.value)}
          >
            <option value="">{t.select}</option>
            {availableFamilies.map(f => (
              <option key={f.id} value={f.id}>
                {f.name[locale]}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field">
          {t.grade}
          <select
            value={values.grade}
            onChange={e => update("grade", e.target.value)}
            disabled={!availableGrades.length}
          >
            <option value="">
              {availableGrades.length ? t.select : t.pending}
            </option>
            {availableGrades.map(grade => (
              <option key={grade.slug} value={grade.slug}>
                {grade.name[locale]}
                {grade.approvalStatus !== "approved"
                  ? ` — ${t.awaitingApproval}`
                  : ""}
              </option>
            ))}
          </select>
        </label>
        {availableOperations.length > 1 && (
          <label className="form-field">
            {t.operationStatus}
            <select
              value={values.operationalStatus}
              onChange={e => update("operationalStatus", e.target.value)}
            >
              <option value="">{t.select}</option>
              {availableOperations.map(operation => (
                <option key={operation} value={operation}>
                  {operation === "operational"
                    ? t.operational
                    : t.nonOperational}
                </option>
              ))}
            </select>
          </label>
        )}
        {field("quantity", t.quantity)}
      </div>
      <label className="form-field">
        {t.notes}
        <textarea
          rows={3}
          maxLength={4000}
          placeholder={t.notesPlaceholder}
          value={values.notes}
          onChange={e => update("notes", e.target.value)}
        />
      </label>
      <label className="honey" aria-hidden="true">
        Website
        <input
          tabIndex={-1}
          autoComplete="off"
          value={values.honeypot}
          onChange={e => update("honeypot", e.target.value)}
        />
      </label>
      <p className="attachment-note">
        <Paperclip size={15} />
        {t.attachmentNote}
      </p>
      {serverError && (
        <div className="form-error" role="alert">
          {serverError}
        </div>
      )}
      <div className="form-submit-row">
        <button
          disabled={status === "loading"}
          type="submit"
          className="btn btn-copper"
        >
          {status === "loading" ? t.submitting : t.submit}
          {status === "loading" ? (
            <Loader2 className="spin" size={18} />
          ) : (
            <ArrowUpLeft size={18} />
          )}
        </button>
        <span>
          <ShieldCheck size={15} />
          {t.privacy}
        </span>
      </div>
      <p className="form-footnote">{t.notEmail}</p>
    </form>
  );
}
