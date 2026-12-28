import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  MoveDown,
  Mountain,
  Factory,
  Layers3,
  Settings2,
  ScanLine,
  ShieldCheck,
  MessagesSquare,
  Component,
  ChevronLeft,
} from "lucide-react";
import { useI18n, localeHref } from "@/lib/i18n";
import {
  categories,
  families,
  products,
  articles,
  productSlug,
} from "@shared/catalog";
import { assets, imageSrc } from "@shared/assets";
import {
  ButtonLink,
  SectionHeading,
  ProductCard,
  SampleNotice,
} from "@/components/site/Site";
import QuoteForm from "@/components/site/QuoteForm";
export function CatalogFinder() {
  const { locale, t } = useI18n();
  const [family, setFamily] = useState("");
  return (
    <form
      className="catalog-finder"
      action={localeHref(locale, "products")}
      method="get"
    >
      <label className="finder-search">
        <span>{t.search}</span>
        <input
          type="search"
          name="q"
          placeholder={t.search}
          aria-label={t.search}
        />
      </label>
      <label>
        <span>{t.family}</span>
        <select
          name="family"
          value={family}
          onChange={e => setFamily(e.target.value)}
        >
          <option value="">{t.allFamilies}</option>
          {families.map(f => (
            <option key={f.id} value={f.id}>
              {f.name[locale]}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>{t.grade}</span>
        <select
          key={family}
          name="grade"
          disabled={
            !!family && !families.find(f => f.id === family)?.grades.length
          }
          defaultValue=""
        >
          <option value="">{t.allGrades}</option>
          {(family
            ? families
                .find(f => f.id === family)
                ?.grades.filter(g => g.publicationStatus === "published")
            : families.flatMap(f =>
                f.grades.filter(g => g.publicationStatus === "published")
              )
          )?.map(g => (
            <option key={`${family}-${g.slug}`} value={g.slug}>
              {g.name[locale]}
              {g.approvalStatus !== "approved"
                ? ` — ${t.awaitingApproval}`
                : ""}
            </option>
          ))}
        </select>
      </label>
      <button className="btn btn-copper" type="submit">
        {t.viewProducts}
        <ArrowLeft size={17} />
      </button>
    </form>
  );
}
export function ArticleCards() {
  const { locale, t } = useI18n();
  return (
    <div className="article-grid">
      {articles.map((article, i) => (
        <a
          href={localeHref(locale, `articles/${article.id}`)}
          className="article-card"
          key={article.id}
        >
          <div className="article-image">
            <img
              loading="lazy"
              src={imageSrc(article.image)}
              alt={article.title[locale]}
            />
            <span className="article-number">0{i + 1}</span>
          </div>
          <div className="article-body">
            <span className="article-category">
              {article.category[locale]}
              <i />
            </span>
            <h3>{article.title[locale]}</h3>
            <p>{article.summary[locale]}</p>
            <span className="text-link">
              {t.readMore}
              <ArrowUpLeft size={18} />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
export function AlloySection({ full = false }: { full?: boolean }) {
  const { locale, t } = useI18n();
  return (
    <section className={`alloy-section ${full ? "full-alloys" : ""}`}>
      <div className="alloy-engineering" aria-hidden="true">
        <div />
        <div />
        <div />
        <span>Fe</span>
        <i>METALLURGY / SRA</i>
      </div>
      <div className="wrap alloy-inner">
        <div className="alloy-copy">
          <span className="eyebrow">
            <i />
            {t.alloys}
          </span>
          <h2>{t.materialTitle}</h2>
          <p>{t.materialDesc}</p>
          <ButtonLink href={localeHref(locale, "alloys")} secondary>
            {t.guide}
          </ButtonLink>
        </div>
        <div className="alloy-list">
          {families.map((family, i) => (
            <a href={localeHref(locale, `alloys/${family.id}`)} key={family.id}>
              <span className="alloy-index" dir="ltr">
                0{i + 1}
              </span>
              <div>
                <h3>{family.name[locale]}</h3>
                <span className="latin">
                  {family.english}
                  {family.grades.length
                    ? ` / ${family.grades
                        .map(grade => grade.name[locale] || grade.slug)
                        .join(" · ")}`
                    : ""}
                </span>
              </div>
              <ArrowUpLeft size={24} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ProductionSection() {
  const { locale, t } = useI18n();
  return (
    <>
      <section className="production-section wrap section">
        <div className="production-photo">
          <img loading="lazy" src={assets.production} alt={t.company} />
          <span className="production-image-mark latin">THE ART OF CASTING.</span>
        </div>
        <div className="production-copy">
          <span className="eyebrow">
            <i />
            {t.capabilities}
          </span>
          <h2>{t.productionTitle}</h2>
          <p>{t.productionDesc}</p>
          <div className="process-list">
            {t.productionSteps.map((step, i) => (
              <div key={step}>
                <span dir="ltr">0{i + 1}</span>
                {step}
                <ArrowUpLeft size={17} />
              </div>
            ))}
          </div>
          <a className="text-link" href={localeHref(locale, "capabilities")}>
            {t.capabilities}
            <ArrowLeft size={18} />
          </a>
        </div>
      </section>
      <section className="export-section wrap section">
        <div className="export-copy">
          <span className="eyebrow">
            <i />
            {t.capabilities}
          </span>
          <h2>{t.exportTitle}</h2>
          <p>{t.exportDesc}</p>
          <div className="process-list">
            {t.exportSteps.map((step, i) => (
              <div key={step}>
                <span dir="ltr">0{i + 1}</span>
                {step}
                <ArrowUpLeft size={17} />
              </div>
            ))}
          </div>
        </div>
        <div className="export-gallery">
          {[1, 2, 3, 4].map(n => (
            <div className="export-photo-slot" key={n}>
              <img
                src={`/images/export-${n}.webp`}
                alt=""
                onError={e => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <span>
                {t.exportPhotoLabel} {n}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
export function QuoteSection({ productSlug = "" }: { productSlug?: string }) {
  const { t } = useI18n();
  return (
    <section className="quote-section" id="inquiry">
      <div className="wrap quote-layout">
        <div className="quote-copy">
          <span className="eyebrow">
            <i />
            {t.consult}
          </span>
          <h2>{t.quoteTitle}</h2>
          <p>{t.quoteDesc}</p>
          <div className="quote-decor">
            <MessagesSquare size={29} strokeWidth={1} />
            <span>{t.engineered}</span>
          </div>
          <span className="quote-large-mark" aria-hidden="true">
            SRA
          </span>
        </div>
        <QuoteForm initialProductSlug={productSlug} />
      </div>
    </section>
  );
}
export default function Home() {
  const { locale, t } = useI18n();
  const sectors = [
    { text: t.industry1, Icon: Mountain },
    { text: t.industry2, Icon: Factory },
    { text: t.industry3, Icon: Settings2 },
    { text: t.industry4, Icon: Layers3 },
  ];
  return (
    <>
      <section className="hero">
        <img
          className="hero-background"
          src={assets.foundry}
          alt={t.company}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="wrap hero-inner">
          <div className="hero-content">
            <span className="hero-label">
              <i />
              {t.heroTag}
              <span className="latin">SRA FOUNDRY</span>
            </span>
            <h1>
              {t.hero1}
              {t.hero2 ? (
                <>
                  <br />
                  <span>{t.hero2}</span>
                </>
              ) : null}
            </h1>
            <p>{t.heroDesc}</p>
            <div className="hero-actions">
              <ButtonLink href={localeHref(locale, "products")}>
                {t.viewProducts}
              </ButtonLink>
              <ButtonLink href={localeHref(locale, "quote")} secondary>
                {t.consult}
              </ButtonLink>
            </div>
            <div className="hero-endline">
              <span className="latin">ENGINEERED TO PERFORM.</span>
              <span className="hero-end-rule" />
            </div>
          </div>
          <div className="hero-side-label" dir="ltr">
            METAL. PRECISION. PERFORMANCE.
          </div>
          <a className="hero-scroll" href="#introduction">
            <MoveDown size={18} />
            <span>{t.scroll}</span>
          </a>
        </div>
        <div className="sector-band">
          <div className="wrap sector-inner">
            <span className="sector-heading">
              {locale === "fa"
                ? "همراه صنایع، در شرایط سخت"
                : "مع الصناعة، في أصعب الظروف"}
              <span className="latin">BUILT FOR INDUSTRY</span>
            </span>
            {sectors.map(({ text, Icon }) => (
              <div className="sector-item" key={text}>
                <Icon size={25} strokeWidth={1.3} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="intro wrap section" id="introduction">
        <div className="intro-heading">
          <span className="eyebrow">
            <i />
            {t.introLabel}
          </span>
          <h2>{t.introTitle}</h2>
        </div>
        <div className="intro-text">
          <p>{t.introDesc}</p>
          <div>
            <a className="text-link" href={localeHref(locale, "about")}>
              {t.more}
              <ArrowLeft size={19} />
            </a>
            <span className="intro-foot">{t.introFoot}</span>
          </div>
        </div>
      </section>
      <section className="solutions-section section">
        <div className="wrap">
          <SectionHeading
            eyebrow={t.products}
            title={t.solutions}
            description={t.solutionsDesc}
            href={localeHref(locale, "products")}
            linkText={t.viewAll}
          />
          <div className="category-grid">
            {categories.map((category, i) => (
              <a
                key={category.id}
                className="category-card"
                href={localeHref(locale, `products?${category.query}`)}
              >
                <div className="category-card-top">
                  <span className="latin">{category.english}</span>
                  <span dir="ltr">0{i + 1}</span>
                </div>
                <div className="category-image">
                  <img
                    loading="lazy"
                    src={imageSrc(category.image)}
                    alt={category.name[locale]}
                  />
                </div>
                <div className="category-content">
                  <h3>{category.name[locale]}</h3>
                  <p>{category.description[locale]}</p>
                  <span className="category-arrow">
                    <ArrowUpLeft size={23} />
                  </span>
                </div>
              </a>
            ))}
          </div>
          <SampleNotice />
          <div className="catalog-strip">
            <div>
              <ScanLine size={27} strokeWidth={1.4} />
              <div>
                <h3>{t.catalogTitle}</h3>
                <p>{t.catalogDesc}</p>
              </div>
            </div>
            <a className="text-link" href={localeHref(locale, "products")}>
              {t.viewProducts}
              <ArrowLeft size={19} />
            </a>
          </div>
          <CatalogFinder />
        </div>
      </section>
      <AlloySection />
      <section className="featured-section section wrap">
        <div className="featured-intro">
          <span className="eyebrow">
            <i />
            {t.featured}
          </span>
          <h2>{t.featuredTitle}</h2>
          <p>{t.featuredDesc}</p>
          <a
            className="text-link"
            href={localeHref(locale, "products?type=5")}
          >
            {t.viewProducts}
            <ArrowLeft size={18} />
          </a>
          <div className="hammer-outline" aria-hidden="true">
            <Settings2 size={80} strokeWidth={0.5} />
            <span className="latin">CRUSHER HAMMERS</span>
          </div>
        </div>
        <div className="featured-products">
          {products
            .filter(
              p => p.publicationStatus === "published" && p.type === "hammer"
            )
            .slice(0, 3)
            .map(p => (
              <ProductCard product={p} key={productSlug(p)} />
            ))}
        </div>
      </section>
      <ProductionSection />
      <section className="why-section">
        <div className="wrap why-inner">
          <div>
            <span className="eyebrow">
              <i />
              {locale === "fa" ? "چرا SRA؟" : "لماذا SRA؟"}
            </span>
            <h2>{t.whyTitle}</h2>
          </div>
          <div className="why-grid">
            {t.whyItems.map((title, i) => {
              const Icon = [Component, Layers3, ScanLine, MessagesSquare][i];
              return (
                <div className="why-item" key={title}>
                  <Icon size={26} strokeWidth={1.2} />
                  <h3>{title}</h3>
                  <p>{t.whyDescriptions[i]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="journal-section wrap section">
        <SectionHeading
          eyebrow={t.articles}
          title={t.journal}
          description={t.journalDesc}
          href={localeHref(locale, "articles")}
          linkText={t.allArticles}
        />
        <ArticleCards />
      </section>
      <QuoteSection />
    </>
  );
}
