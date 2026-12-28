import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Search,
  SlidersHorizontal,
  X,
  Layers3,
  Info,
  FileText,
} from "lucide-react";
import { useI18n, localeHref } from "@/lib/i18n";
import {
  products,
  families,
  partTypes,
  filterProducts,
  articles,
  productSlug,
  findPublishedProduct,
  gradeBySlug,
  productSupportsVariant,
  approvedElementPercent,
  confirmedProductVariants,
} from "@shared/catalog";
import { assets, imageSrc } from "@shared/assets";
import {
  ProductCard,
  PageHeading,
  Breadcrumb,
  ButtonLink,
  SectionHeading,
  SampleNotice,
} from "@/components/site/Site";
import { ArticleCards, ProductionSection, QuoteSection } from "./Home";
import QuoteForm from "@/components/site/QuoteForm";
export function Catalog() {
  const { locale, t } = useI18n();
  const [query, setQuery] = useState(
    new URLSearchParams(window.location.search)
  );
  const [panel, setPanel] = useState(false);
  const [limit, setLimit] = useState(6);
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(query);
    value ? next.set(key, value) : next.delete(key);
    if (key === "family") next.delete("grade");
    setQuery(next);
    setLimit(6);
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${next.size ? "?" + next.toString() : ""}`
    );
  };
  const clear = () => {
    setQuery(new URLSearchParams());
    setLimit(6);
    window.history.replaceState(null, "", window.location.pathname);
  };
  const list = filterProducts(query, locale);
  const selectedFamily = families.find(f => f.id === query.get("family"));
  const modelOptions = [
    ...new Set(
      products
        .filter(p => p.publicationStatus === "published" && p.model)
        .map(p => p.model!)
    ),
  ].sort((a, b) => a.localeCompare(b));
  const holeOptions = [
    ...new Set(
      products
        .map(p => p.holeCount)
        .filter((value): value is number => value !== null)
    ),
  ].sort((a, b) => a - b);
  const hasSides = products.some(p => p.side !== null);
  const grades = selectedFamily
    ? selectedFamily.grades
        .filter(g => g.publicationStatus === "published")
        .map(g => g.slug)
    : families.flatMap(f =>
        f.grades
          .filter(g => g.publicationStatus === "published")
          .map(g => g.slug)
      );
  const active = [
    "family",
    "grade",
    "type",
    "model",
    "structure",
    "q",
  ].filter(k => query.get(k));
  return (
    <>
      <PageHeading title={t.catalogTitle} description={t.catalogDesc} />
      <section className="wrap catalog-section">
        <Breadcrumb items={[{ label: t.products }]} />
        <SampleNotice />
        <div className="catalog-layout">
          <aside className={`filters-panel ${panel ? "open" : ""}`}>
            <div className="filter-title">
              <h2>
                <SlidersHorizontal size={18} />
                {t.filters}
              </h2>
              <button className="text-link" onClick={clear}>
                {t.clear}
              </button>
            </div>
            <fieldset>
              <legend>{t.family}</legend>
              {[
                { id: "", name: { fa: t.allFamilies, ar: t.allFamilies } },
                ...families,
              ].map(f => (
                <label className="radio-label" key={f.id}>
                  <input
                    type="radio"
                    name="family"
                    checked={(query.get("family") || "") === f.id}
                    onChange={() => set("family", f.id)}
                  />
                  <span>{f.name[locale]}</span>
                  <small>
                    {f.id
                      ? products.filter(
                          p =>
                            p.publicationStatus === "published" &&
                            productSupportsVariant(p, f.id)
                        ).length
                      : products.filter(
                          p => p.publicationStatus === "published"
                        ).length}
                  </small>
                </label>
              ))}
            </fieldset>
            {selectedFamily &&
              !products.some(
                p =>
                  p.publicationStatus === "published" &&
                  productSupportsVariant(p, selectedFamily.id)
              ) && (
                <small className="filter-note">
                  {t.associatedPartsPending}
                </small>
              )}
            <fieldset>
              <legend>{t.partType}</legend>
              {[
                { id: "", name: { fa: t.allTypes, ar: t.allTypes } },
                ...partTypes,
              ].map(type => (
                <label className="radio-label" key={type.id}>
                  <input
                    type="radio"
                    name="type"
                    checked={(query.get("type") || "") === type.id}
                    onChange={() => set("type", type.id)}
                  />
                  <span>{type.name[locale]}</span>
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>{t.grade}</legend>
              <select
                value={query.get("grade") || ""}
                onChange={e => set("grade", e.target.value)}
              >
                <option value="">{t.allGrades}</option>
                {grades.map(g => (
                  <option key={g} value={g}>
                    {(() => {
                      const grade = (
                        selectedFamily?.grades ||
                        families.flatMap(f => f.grades)
                      ).find(item => item.slug === g);
                      return `${grade?.name[locale] || g}${grade?.approvalStatus !== "approved" ? ` — ${t.awaitingApproval}` : ""}`;
                    })()}
                  </option>
                ))}
              </select>
              {query.get("family") &&
                families.find(f => f.id === query.get("family"))?.grades
                  .length === 0 && (
                  <small className="filter-note">{t.gradesPending}</small>
                )}
            </fieldset>
            <fieldset>
              <legend>{t.partModelFilter}</legend>
              <select
                value={query.get("model") || ""}
                onChange={e => set("model", e.target.value)}
              >
                <option value="">{t.allModels}</option>
                {modelOptions.map(model => (
                  <option key={model} value={model}>
                    {model}
                  </option>
                ))}
              </select>
            </fieldset>
            <fieldset>
              <legend>{t.structureFilter}</legend>
              <input
                type="search"
                value={query.get("structure") || ""}
                placeholder={t.structureFilter}
                aria-label={t.structureFilter}
                onChange={e => set("structure", e.target.value)}
              />
            </fieldset>
            <div className="filter-help">
              <Layers3 size={25} strokeWidth={1.2} />
              <p>{t.gradeGuide}</p>
              <a className="text-link" href={localeHref(locale, "quote")}>
                {t.consult}
                <ArrowUpLeft size={17} />
              </a>
            </div>
          </aside>
          <div className="catalog-main">
            <div className="catalog-toolbar">
              <label className="search-input">
                <Search size={18} />
                <input
                  type="search"
                  value={query.get("q") || ""}
                  placeholder={t.search}
                  aria-label={t.search}
                  onChange={e => set("q", e.target.value)}
                />
              </label>
              <button
                className="btn filter-toggle"
                aria-expanded={panel}
                onClick={() => setPanel(!panel)}
              >
                <SlidersHorizontal size={17} />
                {t.filters}
              </button>
              <select
                aria-label={t.sort}
                value={query.get("sort") || ""}
                onChange={e => set("sort", e.target.value)}
              >
                <option value="">{t.defaultSort}</option>
                <option value="name">{t.nameSort}</option>
                <option value="reverse">{t.reverseSort}</option>
              </select>
            </div>
            <div className="results-bar">
              <span>
                <b>{list.length.toLocaleString(locale)}</b> {t.results}
              </span>
              <div className="filter-chips">
                {active.map(key => {
                  const value = query.get(key)!;
                  const label =
                    key === "family"
                      ? families.find(f => f.id === value)?.name[locale]
                      : key === "grade"
                        ? families
                            .flatMap(f => f.grades)
                            .find(grade => grade.slug === value)?.name[
                            locale
                          ] || value
                        : key === "type"
                          ? partTypes.find(p => p.id === value)?.name[locale]
                          : key === "holes"
                            ? `${value} · ${t.holeCountFilter}`
                            : key === "side"
                              ? value === "right"
                                ? t.rightSide
                                : t.leftSide
                              : value;
                  return (
                    <button
                      key={key}
                      onClick={() => set(key, "")}
                      aria-label={`${t.clear}: ${label}`}
                    >
                      {label}
                      <X size={12} />
                    </button>
                  );
                })}
              </div>
            </div>
            {list.length ? (
              <div className="catalog-grid">
                {list.slice(0, limit).map(p => (
                  <ProductCard key={productSlug(p)} product={p} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Search size={35} strokeWidth={1} />
                <h2>{t.noResults}</h2>
                <p>{t.noResultsDesc}</p>
                <button className="btn btn-copper" onClick={clear}>
                  {t.clear}
                </button>
              </div>
            )}
            {list.length > limit && (
              <button
                className="btn btn-outline-dark load-more"
                onClick={() => setLimit(l => l + 6)}
              >
                {t.loadMore}
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
export function ProductPage({ slug }: { slug: string }) {
  const { locale, t } = useI18n();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const product = findPublishedProduct(slug);
  if (!product) return <Missing />;
  const galleryImages = product.images.length
    ? product.images
    : [product.image];
  const activeImage = galleryImages[activeImageIndex] || product.image;
  const visibleVariants = confirmedProductVariants(product);
  const confirmedFamilyNames = [
    ...new Set(
      visibleVariants
        .map(
          variant =>
            families.find(family => family.id === variant.family)?.name[locale]
        )
        .filter((name): name is string => !!name)
    ),
  ];
  const confirmedGradeNames = visibleVariants.map(variant => {
    const grade = variant.gradeSlug
      ? gradeBySlug(variant.family, variant.gradeSlug)
      : undefined;
    return grade?.name[locale] || t.awaitingApproval;
  });
  const confirmedOperations = [
    ...new Set(
      visibleVariants.map(variant =>
        variant.operationalStatus === "operational"
          ? t.operational
          : variant.operationalStatus === "non-operational"
            ? t.nonOperational
            : t.operationPending
      )
    ),
  ];
  return (
    <>
      <div className="wrap">
        <Breadcrumb
          items={[
            { label: t.products, href: localeHref(locale, "products") },
            { label: product.name[locale] },
          ]}
        />
        <div className="product-detail">
          <div className="detail-visual">
            {(product.imageSource === "product" ? t.productPhotoBadge : t.imageRefShort) ? (
              <span className="sample-pill">
                {product.imageSource === "product"
                  ? t.productPhotoBadge
                  : t.imageRefShort}
              </span>
            ) : null}
            <img
              className={
                product.imageSource === "product"
                  ? "actual-product-image"
                  : undefined
              }
              src={imageSrc(activeImage)}
              alt={product.name[locale]}
            />
            {galleryImages.length > 1 && (
              <div
                className="detail-gallery"
                role="group"
                aria-label={t.productGallery}
              >
                {galleryImages.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    className={`detail-gallery-thumb ${
                      index === activeImageIndex ? "active" : ""
                    }`}
                    aria-label={`${t.viewProductPhoto} ${(
                      index + 1
                    ).toLocaleString(locale)}`}
                    aria-pressed={index === activeImageIndex}
                    onClick={() => setActiveImageIndex(index)}
                  >
                    <img src={imageSrc(image)} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}

          </div>
          <div className="detail-copy">
            <span className="eyebrow latin">SRA / INDUSTRIAL PARTS</span>
            <h1>{product.name[locale]}</h1>
            <p>{product.description[locale]}</p>
            <div className="spec-table">
              <table>
                <tbody>
                  <tr>
                    <th>{t.mainPartName}</th>
                    <td>{product.name[locale]}</td>
                  </tr>
                  <tr>
                    <th>{t.model}</th>
                    <td>
                      <bdi>{product.model || t.productModelPending}</bdi>
                    </td>
                  </tr>
                  <tr>
                    <th>{t.partType}</th>
                    <td>
                      {partTypes.find(type => type.id === product.type)?.name[
                        locale
                      ] || t.pending}
                    </td>
                  </tr>
                  <tr>
                    <th>{t.family}</th>
                    <td>
                      {confirmedFamilyNames.length
                        ? confirmedFamilyNames.join(" · ")
                        : t.associatedPartsPending}
                    </td>
                  </tr>
                  <tr>
                    <th>{t.grade}</th>
                    <td>
                      {confirmedGradeNames.length
                        ? confirmedGradeNames.join(" · ")
                        : t.associatedPartsPending}
                    </td>
                  </tr>
                  <tr>
                    <th>{t.operationStatus}</th>
                    <td>
                      {confirmedOperations.length
                        ? confirmedOperations.join(" · ")
                        : t.operationPending}
                    </td>
                  </tr>
                  {product.holeCount !== null && (
                    <tr>
                      <th>{t.holeCountFilter}</th>
                      <td>
                        {product.holeCount.toLocaleString(locale)} ·{" "}
                        {t.productListed}
                      </td>
                    </tr>
                  )}
                  {product.side && (
                    <tr>
                      <th>{t.sideFilter}</th>
                      <td>
                        {product.side === "right" ? t.rightSide : t.leftSide} ·{" "}
                        {t.productListed}
                      </td>
                    </tr>
                  )}
                  <tr>
                    <th>{t.dimensions}</th>
                    <td>{product.dimensions?.[locale] || t.pending}</td>
                  </tr>
                  <tr>
                    <th>{t.structure}</th>
                    <td>{product.structure[locale]}</td>
                  </tr>
                  <tr>
                    <th>{t.approvalStatus}</th>
                    <td>
                      {product.verificationStatus === "approved"
                        ? t.approved
                        : t.awaitingApproval}
                    </td>
                  </tr>
                  <tr>
                    <th>{t.publicationStatus}</th>
                    <td>
                      {product.publicationStatus === "published"
                        ? t.published
                        : t.draft}
                    </td>
                  </tr>
                  {product.verificationStatus === "approved" &&
                    product.confirmedSpecs
                      .filter(spec => spec.approvalStatus === "approved")
                      .map((spec, i) => (
                        <tr key={i}>
                          <th>{spec.label[locale]}</th>
                          <td>{spec.value[locale]}</td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </div>
            <ButtonLink
              href={localeHref(
                locale,
                `quote?product=${encodeURIComponent(productSlug(product))}`
              )}
            >
              {t.quote}
            </ButtonLink>
            <p className="technical-note">
              <Info size={16} />
              {t.specsPending}
            </p>
          </div>
        </div>
        {visibleVariants.length > 0 ? (
          <section className="production-variants-detail">
            <SectionHeading
              eyebrow={t.family}
              title={t.productionVariants}
              description={t.productionVariantPending}
            />
            <div className="variant-table-wrap">
              <table className="variant-table">
                <thead>
                  <tr>
                    <th>{t.family}</th>
                    <th>{t.grade}</th>
                    <th>{t.elementComposition}</th>
                    <th>{t.specs}</th>
                    <th>{t.operationStatus}</th>
                    <th>{t.approvalStatus}</th>
                    <th>{t.publicationStatus}</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleVariants.map((variant, index) => {
                    const family = families.find(
                      item => item.id === variant.family
                    );
                    const grade = variant.gradeSlug
                      ? gradeBySlug(variant.family, variant.gradeSlug)
                      : null;
                    const elements = variant.composition.length
                      ? variant.composition
                      : family?.compositionFields || [];
                    return (
                      <tr
                        key={`${variant.family}-${variant.gradeSlug || "pending"}-${index}`}
                      >
                        <td>{family?.name[locale] || t.pending}</td>
                        <td>{grade?.name[locale] || t.awaitingApproval}</td>
                        <td>
                          {elements.length ? (
                            <span className="element-values">
                              {elements.map(element => (
                                <span key={element.symbol}>
                                  <bdi>{element.symbol}</bdi>:{" "}
                                  {approvedElementPercent(
                                    product,
                                    variant,
                                    element
                                  ) !== null ? (
                                    <bdi>
                                      {approvedElementPercent(
                                        product,
                                        variant,
                                        element
                                      )!.toLocaleString(locale)}
                                      %
                                    </bdi>
                                  ) : (
                                    t.compositionPending
                                  )}
                                </span>
                              ))}
                            </span>
                          ) : (
                            t.awaitingApproval
                          )}
                        </td>
                        <td>
                          {variant.approvalStatus === "approved" &&
                          variant.publicationStatus === "published" &&
                          variant.confirmedSpecs.some(
                            spec => spec.approvalStatus === "approved"
                          )
                            ? variant.confirmedSpecs
                                .filter(
                                  spec => spec.approvalStatus === "approved"
                                )
                                .map(
                                  spec =>
                                    `${spec.label[locale]}: ${spec.value[locale]}`
                                )
                                .join(" · ")
                            : t.awaitingApproval}
                        </td>
                        <td>
                          {variant.operationalStatus === "operational"
                            ? t.operational
                            : variant.operationalStatus === "non-operational"
                              ? t.nonOperational
                              : t.operationPending}
                        </td>
                        <td>
                          {variant.approvalStatus === "approved"
                            ? t.approved
                            : t.awaitingApproval}
                        </td>
                        <td>
                          {variant.publicationStatus === "published"
                            ? t.published
                            : t.draft}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        ) : (
          <p className="technical-note">
            <Info size={16} />
            {t.productionVariantPending}
          </p>
        )}
        <div className="detail-description">
          <h2>{t.specs}</h2>
          <p>{t.specsPending}</p>
          {product.attachments.map(file => (
            <a href={file.url} key={file.url} download>
              {file.name[locale]}
            </a>
          ))}
        </div>
        <section className="section related-section">
          <SectionHeading
            eyebrow={t.products}
            title={t.related}
            href={localeHref(locale, "products")}
            linkText={t.viewAll}
          />
          <div className="catalog-grid">
            {products
              .filter(
                p =>
                  p.publicationStatus === "published" && productSlug(p) !== slug
              )
              .slice(0, 3)
              .map(p => (
                <ProductCard product={p} key={productSlug(p)} />
              ))}
          </div>
        </section>
      </div>
      <QuoteSection productSlug={productSlug(product)} />
    </>
  );
}
export function AlloysPage({
  familyId,
  grade,
}: {
  familyId?: string;
  grade?: string;
}) {
  const { locale, t } = useI18n();
  const family = families.find(f => f.id === familyId);
  if (familyId && !family) return <Missing />;
  const gradeDefinition = grade
    ? gradeBySlug(familyId || "", grade)
    : undefined;
  if (
    grade &&
    (!gradeDefinition || gradeDefinition.publicationStatus !== "published")
  )
    return <Missing />;
  return (
    <>
      <PageHeading
        title={
          family
            ? `${family.name[locale]}${gradeDefinition ? " / " + gradeDefinition.name[locale] : ""}`
            : t.alloys
        }
        description={family ? family.description[locale] : t.materialDesc}
      />
      <section className="wrap section alloy-page">
        <Breadcrumb
          items={[
            {
              label: t.alloys,
              href: family ? localeHref(locale, "alloys") : undefined,
            },
            ...(family ? [{ label: family.name[locale] }] : []),
          ]}
        />
        {!family ? (
          <>
            <div className="alloy-page-grid">
              {families.map((f, i) => (
                <a
                  className="material-card"
                  href={localeHref(locale, `alloys/${f.id}`)}
                  key={f.id}
                >
                  <span className="material-number" dir="ltr">
                    0{i + 1}
                  </span>
                  <span className="latin">{f.english}</span>
                  <h2>{f.name[locale]}</h2>
                  <p>{f.description[locale]}</p>
                  <span className="text-link">
                    {t.selectGrade}
                    <ArrowLeft size={18} />
                  </span>
                </a>
              ))}
            </div>
            <div className="alloy-guide" id="guide">
              <Layers3 size={36} strokeWidth={1} />
              <div>
                <h2>{t.guide}</h2>
                <p>{t.materialDesc}</p>
                <p>{t.gradeGuide}</p>
              </div>
              <ButtonLink href={localeHref(locale, "quote")}>
                {t.consult}
              </ButtonLink>
            </div>
          </>
        ) : (
          <>
            <div className="family-intro">
              <h2>{grade ? t.viewProducts : t.selectGrade}</h2>
              <p>{t.gradeGuide}</p>
              {grade && (
                <p className="technical-note">
                  <Info size={16} />
                  {t.associatedPartsPending}
                </p>
              )}
            </div>
            {gradeDefinition && (
              <div className="composition-template">
                <h3>{t.elementComposition}</h3>
                <p>{t.gradeCompositionNote}</p>
                {gradeDefinition.composition.length ? (
                  gradeDefinition.composition.map(element => (
                    <div key={element.symbol}>
                      <span>
                        {element.name[locale]} (<bdi>{element.symbol}</bdi>)
                      </span>
                      <span>
                        {element.percent !== null &&
                        element.approvalStatus === "approved" &&
                        gradeDefinition.approvalStatus === "approved" ? (
                          <bdi dir="ltr">
                            {element.percent.toLocaleString(locale)}%
                          </bdi>
                        ) : (
                          t.compositionPending
                        )}
                      </span>
                    </div>
                  ))
                ) : (
                  <p>{t.gradesPending}</p>
                )}
                {gradeDefinition.approvalStatus !== "approved" && (
                  <p className="technical-note">{t.awaitingApproval}</p>
                )}
              </div>
            )}
            {!grade &&
              (family.grades.length ? (
                <div className="grade-grid">
                  {family.grades
                    .filter(g => g.publicationStatus === "published")
                    .map(g => (
                      <a
                        href={localeHref(
                          locale,
                          `alloys/${family.id}/${g.slug}`
                        )}
                        className="grade-card"
                        key={g.slug}
                      >
                        <span dir="ltr">
                          {family.english} {g.slug}
                        </span>
                        <h3>{g.name[locale]}</h3>
                        {g.approvalStatus !== "approved" && (
                          <small>{t.awaitingApproval}</small>
                        )}
                        <ArrowUpLeft />
                      </a>
                    ))}
                </div>
              ) : (
                <p className="info-note">
                  <Info size={20} />
                  {t.gradesPending}
                </p>
              ))}
            {family.compositionFields.length > 0 && (
              <div className="composition-template">
                <h3>{t.elementComposition}</h3>
                <p>{t.gradeCompositionNote}</p>
                {family.compositionFields.map(element => (
                  <div key={element.symbol}>
                    <span>
                      {element.name[locale]} (<bdi>{element.symbol}</bdi>)
                    </span>
                    <span>{t.compositionPending}</span>
                  </div>
                ))}
              </div>
            )}
            <SampleNotice />
            {products.some(
              p =>
                p.publicationStatus === "published" &&
                productSupportsVariant(p, family.id, grade)
            ) ? (
              <div className="catalog-grid">
                {products
                  .filter(
                    p =>
                      p.publicationStatus === "published" &&
                      productSupportsVariant(p, family.id, grade)
                  )
                  .map(p => (
                    <ProductCard product={p} key={productSlug(p)} />
                  ))}
              </div>
            ) : (
              <p className="info-note">
                <Info size={20} />
                {t.associatedPartsPending}
              </p>
            )}
            <a
              className="text-link back-link"
              href={localeHref(locale, "alloys")}
            >
              {t.backAlloys}
              <ArrowLeft size={17} />
            </a>
          </>
        )}
      </section>
    </>
  );
}
export function AboutPage({
  capabilities = false,
}: {
  capabilities?: boolean;
}) {
  const { locale, t } = useI18n();
  return (
    <>
      <PageHeading
        title={capabilities ? t.capabilities : t.about}
        description={capabilities ? t.productionDesc : t.introFoot}
      />
      {capabilities ? (
        <ProductionSection />
      ) : (
        <section className="wrap section about-editorial">
          <div>
            <span className="eyebrow">
              <i />
              {t.company}
            </span>
            <h2>{t.introTitle}</h2>
            <p>{t.introDesc}</p>
            <p>{t.featuredDesc}</p>
            <ButtonLink href={localeHref(locale, "products")}>
              {t.viewProducts}
            </ButtonLink>
          </div>
          <figure>
            <img src={assets.foundry} alt={t.company} />
          </figure>
        </section>
      )}
      {!capabilities && (
        <section className="wrap section metafo-section">
          <div className="metafo-copy">
            <span className="eyebrow">
              <i />
              METAFO
            </span>
            <h2>{t.metafoTitle}</h2>
            <p>{t.metafoDesc}</p>
          </div>
          <div className="metafo-photo-slot">
            <img
              src="/images/metafo-certificate.webp"
              alt=""
              onError={e => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <span>{t.metafoPhotoLabel}</span>
          </div>
        </section>
      )}
      <section className="wrap about-points">
        <SectionHeading
          eyebrow="SRA / INDUSTRIAL FOCUS"
          title={capabilities ? t.productionTitle : t.whyTitle}
        />
        <div className="about-points-grid">
          {(capabilities ? t.productionSteps : t.whyItems).map((title, i) => (
            <article key={title}>
              <span dir="ltr">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{capabilities ? t.unverified : t.whyDescriptions[i]}</p>
            </article>
          ))}
        </div>
      </section>
      <QuoteSection />
    </>
  );
}
export function ArticlesPage({ id }: { id?: string }) {
  const { locale, t } = useI18n();
  const article = articles.find(a => a.id === id);
  if (id && !article) return <Missing />;
  if (!article)
    return (
      <>
        <PageHeading title={t.articles} description={t.journalDesc} />
        <section className="wrap section">
          <Breadcrumb items={[{ label: t.articles }]} />
          <ArticleCards />
        </section>
      </>
    );
  return (
    <>
      <div className="article-detail wrap">
        <Breadcrumb
          items={[
            { label: t.articles, href: localeHref(locale, "articles") },
            { label: article.title[locale] },
          ]}
        />
        <header>
          <span className="eyebrow">
            <i />
            {article.category[locale]}
          </span>
          <h1>{article.title[locale]}</h1>
          <p>{article.summary[locale]}</p>
        </header>
        <figure>
          <img src={imageSrc(article.image)} alt={article.title[locale]} />
          
        </figure>
        <div className="article-prose">
          {article.sections.map(section => (
            <section key={section.title[locale]}>
              <h2>{section.title[locale]}</h2>
              <p>{section.body[locale]}</p>
            </section>
          ))}
          <p className="technical-note">
            <Info size={18} />
            {t.technicalNote}
          </p>
          <ButtonLink href={localeHref(locale, "quote")}>
            {t.consult}
          </ButtonLink>
        </div>
      </div>
      <section className="wrap section">
        <SectionHeading title={t.journal} eyebrow={t.articles} />
        <ArticleCards />
      </section>
    </>
  );
}
export function ContactPage({ quote = false }: { quote?: boolean }) {
  const { locale, t } = useI18n();
  const productSlug =
    new URLSearchParams(window.location.search).get("product") || "";
  return (
    <>
      <PageHeading
        title={quote ? t.quote : t.contactTitle}
        description={quote ? t.quoteDesc : t.contactDesc}
      />
      <section className="wrap section contact-layout">
        <div className="contact-info">
          <span className="eyebrow">
            <i />
            {t.company}
          </span>
          <h2>{t.quoteTitle}</h2>
          <p>{t.quoteDesc}</p>
          <div className="contact-info-box">
            <h3>{t.contact}</h3>
            <p>{t.contactPending}</p>
            <div className="contact-phones">
              <a className="contact-phone" href={`tel:${t.phoneTalebiNum}`} dir="ltr">
                <span className="contact-phone-name">{t.phoneTalebi}</span>
                <span className="contact-phone-num">{t.phoneTalebiNum}</span>
              </a>
              <a className="contact-phone" href={`tel:${t.phoneSasaniNum}`} dir="ltr">
                <span className="contact-phone-name">{t.phoneSasani}</span>
                <span className="contact-phone-num">{t.phoneSasaniNum}</span>
              </a>
            </div>
            <div className="social-links">
              <a
                className="social-link social-whatsapp"
                href="https://wa.me/989125617731"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span>WhatsApp</span>
              </a>
              <a
                className="social-link social-instagram"
                href="https://www.instagram.com/sra.foundry"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>
          <div className="contact-info-box">
            <h3>{t.guide}</h3>
            <p>{t.gradeGuide}</p>
            <a className="text-link" href={localeHref(locale, "alloys")}>
              {t.alloys}
              <ArrowLeft size={17} />
            </a>
          </div>
        </div>
        <QuoteForm initialProductSlug={productSlug} />
      </section>
    </>
  );
}
export function Missing() {
  const { locale, t } = useI18n();
  return (
    <section className="wrap missing-page">
      <span className="latin">404 / SRA</span>
      <h1>{t.notFound}</h1>
      <ButtonLink href={localeHref(locale)}>{t.backHome}</ButtonLink>
    </section>
  );
}
