import { useState } from "react";
import {
  ArrowUpLeft,
  ArrowLeft,
  ChevronDown,
  Menu,
  X,
  Layers3,
  MoveDown,
  ArrowUp,
  Globe2,
  Eye,
  FileText,
} from "lucide-react";
import { useI18n, localeHref } from "@/lib/i18n";
import {
  families,
  partTypes,
  type Product,
  productSlug,
  gradeBySlug,
  confirmedProductVariants,
} from "@shared/catalog";
import { imageSrc } from "@shared/assets";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";

export function Brand({ footer = false }: { footer?: boolean }) {
  const { t, locale } = useI18n();
  return (
    <a
      className={`brand ${footer ? "brand-footer" : ""}`}
      href={localeHref(locale)}
      aria-label={`SRA ${t.company}`}
    >
      <div className="wordmark" dir="ltr">
        SR<span>A</span>
        <i />
      </div>
      <div className="brand-name">
        {t.company}
        <small dir="ltr">ALBORZ CASTING INDUSTRIES</small>
      </div>
    </a>
  );
}
export function Header() {
  const { locale, t, path } = useI18n();
  const [open, setOpen] = useState(false);
  const links = [
    ["", t.home],
    ["products", t.products],
    ["alloys", t.alloys],
    ["capabilities", t.capabilities],
    ["about", t.about],
    ["articles", t.articles],
    ["contact", t.contact],
  ];
  return (
    <header className="site-header">
      <div className="topbar wrap">
        <span>
          <i className="live-dot" />
          {t.eyebrow}
        </span>
        <span className="topbar-en" dir="ltr">
          PRECISION IN EVERY CAST.
        </span>
      </div>
      <div className="nav-wrap wrap">
        <Brand />
        <nav
          className={`main-nav ${open ? "is-open" : ""}`}
          aria-label={t.menu}
        >
          {links.map(([url, label]) => (
            <a
              className={path === url ? "active" : ""}
              key={url}
              href={localeHref(locale, url)}
              onClick={() => setOpen(false)}
            >
              {label}
              {url === "products" && <ChevronDown size={12} />}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <div className="language">
            <a
              href={`/fa/${path}${window.location.search}`}
              onClick={e => {
                e.preventDefault();
                window.location.assign(`/fa/${path}${window.location.search}`);
              }}
              lang="fa"
              className={locale === "fa" ? "selected" : ""}
            >
              فارسی
            </a>
            <span>/</span>
            <a
              href={`/ar/${path}${window.location.search}`}
              onClick={e => {
                e.preventDefault();
                window.location.assign(`/ar/${path}${window.location.search}`);
              }}
              lang="ar"
              className={locale === "ar" ? "selected" : ""}
            >
              العربية
            </a>
          </div>
          <a
            href={localeHref(locale, "quote")}
            className="btn btn-copper nav-quote"
          >
            {t.quote}
            <ArrowUpLeft size={17} />
          </a>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function ButtonLink({
  href,
  children,
  secondary = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
  className?: string;
}) {
  return (
    <a
      className={`btn ${secondary ? "btn-outline" : "btn-copper"} ${className}`}
      href={href}
    >
      {children}
      <ArrowUpLeft size={18} />
    </a>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkText,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  href?: string;
  linkText?: string;
  dark?: boolean;
}) {
  return (
    <div className={`section-heading ${dark ? "heading-dark" : ""}`}>
      <div>
        <span className="eyebrow">
          <i />
          {eyebrow}
        </span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {href && (
        <a className="text-link" href={href}>
          {linkText}
          <ArrowLeft size={18} />
        </a>
      )}
    </div>
  );
}
export function ProductCard({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  const { locale, t } = useI18n();
  const [quick, setQuick] = useState(false);
  const slug = productSlug(product);
  const partType = partTypes.find(item => item.id === product.type);
  return (
    <>
      <article className={`product-card ${compact ? "compact" : ""}`}>
        <a
          className={`product-image ${
            product.imageSource === "product" ? "actual-product-frame" : ""
          }`}
          href={localeHref(locale, `products/${slug}`)}
        >
          {(product.imageSource === "product" ? t.productPhotoBadge : t.imageRefShort) ? (
            <span className="sample-pill">
              {product.imageSource === "product"
                ? t.productPhotoBadge
                : t.imageRefShort}
            </span>
          ) : null}
          <img
            loading="lazy"
            className={
              product.imageSource === "product"
                ? "actual-product-image"
                : undefined
            }
            src={imageSrc(product.image)}
            alt={product.name[locale]}
          />
          <span className="image-corner">
            <ArrowUpLeft size={20} />
          </span>
        </a>
        <div className="product-info">
          <div className="product-meta">
            <span>{partType?.name[locale] || t.sample}</span>
            <button
              aria-label={`${t.quick}: ${product.name[locale]}`}
              onClick={() => setQuick(true)}
            >
              <Eye size={16} />
              {t.quick}
            </button>
          </div>
          <h3>
            <a href={localeHref(locale, `products/${slug}`)}>
              {product.name[locale]}
            </a>
          </h3>
          <div className="product-card-bottom">
            <a href={localeHref(locale, `products/${slug}`)}>
              {t.details}
              <ArrowLeft size={16} />
            </a>
            <a
              className="small-quote"
              href={localeHref(
                locale,
                `quote?product=${encodeURIComponent(slug)}`
              )}
            >
              {t.quote}
            </a>
          </div>
        </div>
      </article>
      <Dialog open={quick} onOpenChange={setQuick}>
        <DialogContent
          dir="rtl"
          className="quick-dialog"
          showCloseButton={false}
        >
          <DialogClose className="quick-close" aria-label={t.close}>
            <X size={20} />
          </DialogClose>
          <DialogTitle>{product.name[locale]}</DialogTitle>
          <DialogDescription>
            {product.imageSource === "reference"
              ? t.sampleNotice
              : t.actualProductNotice}
          </DialogDescription>
          <img
            className="quick-image"
            src={imageSrc(product.image)}
            alt={product.name[locale]}
          />
          <div className="quick-specs">
            <span>
              {t.model}: <bdi>{product.model || t.productModelPending}</bdi>
            </span>
            <span>
              {t.approvalStatus}:{" "}
              {product.verificationStatus === "approved"
                ? t.approved
                : t.awaitingApproval}
            </span>
          </div>
          {confirmedProductVariants(product).some(
            variant => variant.gradeSlug
          ) && (
            <p className="technical-note">
              {t.productionVariantPending}:{" "}
              {confirmedProductVariants(product)
                .filter(variant => variant.gradeSlug)
                .map(variant => {
                  const family = families.find(
                    item => item.id === variant.family
                  );
                  const grade = variant.gradeSlug
                    ? gradeBySlug(variant.family, variant.gradeSlug)
                    : null;
                  return `${family?.name[locale] || ""} ${grade?.name[locale] || ""}`;
                })
                .join(" · ")}
            </p>
          )}
          <ButtonLink href={localeHref(locale, `products/${slug}`)}>
            {t.details}
          </ButtonLink>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  const { locale, t } = useI18n();
  return (
    <nav
      className="breadcrumb"
      aria-label={locale === "fa" ? "مسیر صفحه" : "مسار الصفحة"}
    >
      <a href={localeHref(locale)}>{t.home}</a>
      {items.map((item, i) => (
        <span key={i}>
          <span className="crumb-slash">/</span>
          {item.href ? (
            <a href={item.href}>{item.label}</a>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
export function PageHeading({
  title,
  description,
  eyebrow = "SRA / ENGINEERED TO PERFORM",
}: {
  title: string;
  description: string;
  eyebrow?: string;
}) {
  return (
    <div className="page-heading">
      <div className="wrap">
        <span className="eyebrow latin" dir="ltr">
          {eyebrow}
        </span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <span className="page-watermark" aria-hidden="true">
        SRA
      </span>
    </div>
  );
}
export function SampleNotice() {
  const { t } = useI18n();
  return (
    <p className="sample-notice">
      <FileText size={17} />
      {t.sampleNotice}
    </p>
  );
}
export function Footer() {
  const { locale, t } = useI18n();
  return (
    <footer className="site-footer">
      <div className="footer-main wrap">
        <div className="footer-brand">
          <Brand footer />
          <p>{t.footerDesc}</p>
          <span className="footer-engineered" dir="ltr">
            ALLOY ENGINEERING. INDUSTRIAL STRENGTH.
          </span>
        </div>
        <div>
          <h3>{t.products}</h3>
          <a href={localeHref(locale, "products?type=5")}>
            {locale === "fa" ? "چکش‌های سنگ‌شکن" : "مطارق الكسارات"}
          </a>
          {families.map(f => (
            <a key={f.id} href={localeHref(locale, `alloys/${f.id}`)}>
              {f.name[locale]}
            </a>
          ))}
        </div>
        <div>
          <h3>{t.quickLinks}</h3>
          {[
            ["about", t.about],
            ["capabilities", t.capabilities],
            ["articles", t.articles],
            ["quote", t.quote],
          ].map(([url, label]) => (
            <a key={url} href={localeHref(locale, url)}>
              {label}
            </a>
          ))}
        </div>
        <div className="footer-contact">
          <h3>{t.contact}</h3>
          <p>{t.contactPending}</p>
          <a className="text-link" href={localeHref(locale, "contact")}>
            {t.consult}
            <ArrowUpLeft size={16} />
          </a>
          <div className="footer-language">
            <Globe2 size={15} />
            <a
              href={`/fa/${window.location.pathname.split("/").slice(2).join("/")}${window.location.search}`}
              onClick={e => {
                e.preventDefault();
                window.location.assign(
                  `/fa/${window.location.pathname.split("/").slice(2).join("/")}${window.location.search}`
                );
              }}
            >
              فارسی
            </a>
            <span>/</span>
            <a
              href={`/ar/${window.location.pathname.split("/").slice(2).join("/")}${window.location.search}`}
              onClick={e => {
                e.preventDefault();
                window.location.assign(
                  `/ar/${window.location.pathname.split("/").slice(2).join("/")}${window.location.search}`
                );
              }}
            >
              العربية
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom wrap">
        <span>
          © {new Date().getFullYear()} SRA. {t.copyright}
        </span>
        <a
          href="#top"
          aria-label={locale === "fa" ? "بازگشت به بالا" : "العودة للأعلى"}
        >
          <ArrowUp size={17} />
        </a>
        <span className="latin">CAST WITH PURPOSE.</span>
      </div>
    </footer>
  );
}
