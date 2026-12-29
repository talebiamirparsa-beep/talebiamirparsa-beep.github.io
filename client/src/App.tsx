import React, { useEffect, useState } from "react";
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
import { MessageCircle } from "lucide-react";
import ErrorBoundary from "@/components/ErrorBoundary";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
/**
 * جابه‌جایی بین صفحه‌ها بدون بارگذاری مجدد کل سایت:
 * کلیک روی لینک‌های داخلی (/fa/... و /ar/...) را می‌گیرد، آدرس را با history عوض
 * می‌کند و برنامه را دوباره رندر می‌کند. بدون این، هر کلیک یک بار صفحه‌ی سفید می‌داد.
 */
function useClientNavigation() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const rerender = () => setTick(n => n + 1);
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const anchor = (e.target as Element | null)?.closest?.("a");
      if (!anchor) return;
      const target = anchor.getAttribute("target");
      if ((target && target !== "_self") || anchor.hasAttribute("download"))
        return;
      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      )
        return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (!/^\/(fa|ar)(\/|$)/.test(url.pathname)) return;
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      )
        return;
      e.preventDefault();
      window.history.pushState(null, "", url.pathname + url.search + url.hash);
      rerender();
      if (url.hash) {
        requestAnimationFrame(() =>
          document.getElementById(url.hash.slice(1))?.scrollIntoView()
        );
      } else {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener("popstate", rerender);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", rerender);
      document.removeEventListener("click", onClick);
    };
  }, []);
}

function WhatsAppButton({ locale }: { locale: Locale }) {
  const label = locale === "fa" ? "گفتگو در واتس‌اپ" : "المحادثة عبر واتساب";
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/989125617731"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

function Site() {
  useClientNavigation();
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
      <main id="main">
        <React.Fragment key={window.location.pathname + window.location.search}>
          {page}
        </React.Fragment>
      </main>
      <Footer />
      <WhatsAppButton locale={locale} />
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
