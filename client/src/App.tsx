import { useEffect } from "react";
import { I18n, dictionary } from "@/lib/i18n";
import type { Locale } from "@shared/catalog";
import {
  findPublishedProduct,
  gradeBySlug,
  articles,
  families,
} from "@shared/catalog";
import { Header, Footer } from "@/components/site/Site";
import Home from "@/pages/Home";
import {
  Catalog,
  ProductPage,
  AlloysPage,
  AboutPage,
  ArticlesPage,
  ContactPage,
  Missing,
} from "@/pages/Pages";
import ErrorBoundary from "@/components/ErrorBoundary";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
function Site() {
  const parts = window.location.pathname.split("/").filter(Boolean);
  const locale: Locale = parts[0] === "ar" ? "ar" : "fa";
  const path = parts.slice(1).join("/");
  const t = dictionary[locale];
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = "rtl";
    let title = t.home;
    const key = parts[1] as keyof typeof t;
    if (
      [
        "products",
        "alloys",
        "about",
        "articles",
        "contact",
        "quote",
        "capabilities",
      ].includes(parts[1])
    )
      title = String(t[key]);
    if (parts[1] === "products" && parts[2])
      title = findPublishedProduct(parts[2])?.name[locale] || t.notFound;
    if (parts[1] === "articles" && parts[2])
      title =
        articles.find(a => a.id === parts[2])?.title[locale] || t.notFound;
    if (parts[1] === "alloys" && parts[2])
      title = parts[3]
        ? gradeBySlug(parts[2], parts[3])?.name[locale] || t.notFound
        : families.find(f => f.id === parts[2])?.name[locale] || t.notFound;
    document.title = `${title} | SRA — ${t.company}`;
  }, [locale, path]);
  let page: React.ReactNode = <Missing />;
  if (parts.length === 0) {
    window.location.replace("/fa/");
    return null;
  }
  if (parts[0] === "fa" || parts[0] === "ar") {
    if (!path) page = <Home />;
    else if (path === "products") page = <Catalog />;
    else if (parts[1] === "products" && parts.length === 3)
      page = <ProductPage slug={parts[2]} />;
    else if (parts[1] === "alloys" && parts.length <= 4)
      page = <AlloysPage familyId={parts[2]} grade={parts[3]} />;
    else if (path === "about" || path === "capabilities")
      page = <AboutPage capabilities={path === "capabilities"} />;
    else if (parts[1] === "articles" && parts.length <= 3)
      page = <ArticlesPage id={parts[2]} />;
    else if (path === "contact" || path === "quote")
      page = <ContactPage quote={path === "quote"} />;
  }
  return (
    <I18n.Provider value={{ locale, t, path }}>
      <div id="top" />
      <a className="skip-link" href="#main">
        {locale === "fa" ? "رفتن به محتوای اصلی" : "انتقل إلى المحتوى الرئيسي"}
      </a>
      <Header />
      <main id="main">{page}</main>
      <Footer />
    </I18n.Provider>
  );
}
export default function App() {
  return (
    <ErrorBoundary>
      <TooltipProvider>
        <Toaster />
        <Site />
      </TooltipProvider>
    </ErrorBoundary>
  );
}
