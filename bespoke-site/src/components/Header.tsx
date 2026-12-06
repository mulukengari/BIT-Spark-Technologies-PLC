"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { productCategories } from "@/lib/products";
import { solutionCategories } from "@/lib/solutions";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const openMenu = document.querySelector<HTMLButtonElement>(
          '.nav-dropdown > button[aria-expanded="true"]'
        );
        setOpen(false);
        setDropdown(null);
        (openMenu ?? menuButtonRef.current)?.focus();
      }
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const closeNavigation = () => {
    setOpen(false);
    setDropdown(null);
  };

  const renderMegaMenu = (
    menuId: "services" | "products",
    title: string,
    description: string,
    href: string,
    items: { title: string; href: string }[]
  ) => (
    <div
      className="nav-dropdown"
      onMouseLeave={() => setDropdown(null)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setDropdown(null);
      }}
    >
      <button
        className={isActive(href) ? "active" : ""}
        aria-current={isActive(href) ? "page" : undefined}
        aria-expanded={dropdown === menuId}
        aria-controls={dropdown === menuId ? `${menuId}-menu` : undefined}
        onClick={() => setDropdown(dropdown === menuId ? null : menuId)}
        onMouseEnter={() => setDropdown(menuId)}
      >
        {menuId === "services" ? "Services" : "Products"}
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {dropdown === menuId && (
          <motion.div
            className="mega-menu"
            id={`${menuId}-menu`}
            aria-label={`${title} menu`}
            initial={reduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            <div className="mega-menu-intro">
              <span className="kicker">{menuId === "services" ? "Our capabilities" : "Explore categories"}</span>
              <h2>{title}</h2>
              <p>{description}</p>
              <Link className="text-link" href={href} onClick={closeNavigation}>
                View all {menuId === "services" ? "services" : "products"}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="mega-menu-links">
              {items.map((item) => (
                <Link href={item.href} key={item.title} onClick={closeNavigation}>
                  <span>{item.title}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label="BIT Spark Technologies home">
          <Logo />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/" className={isActive("/") ? "active" : ""} aria-current={isActive("/") ? "page" : undefined}>Home</Link>
          <Link href="/about" className={isActive("/about") ? "active" : ""} aria-current={isActive("/about") ? "page" : undefined}>About Us</Link>
          {renderMegaMenu(
            "services",
            "Services",
            "Explore connected technology services for enterprise environments.",
            "/services",
            solutionCategories.map(({ title, slug }) => ({
              title,
              href: `/services/${slug}`,
            }))
          )}
          {renderMegaMenu(
            "products",
            "Products",
            "Browse product categories and request sourcing for your requirements.",
            "/products",
            productCategories.map(({ id, title }) => ({
              title,
              href: `/products#${id}`,
            }))
          )}
          <Link href="/services" className={isActive("/services") ? "active" : ""} aria-current={isActive("/services") ? "page" : undefined}>Solutions</Link>
          <Link href="/industries" className={isActive("/industries") ? "active" : ""} aria-current={isActive("/industries") ? "page" : undefined}>Industries</Link>
          <Link href="/projects" className={isActive("/projects") ? "active" : ""} aria-current={isActive("/projects") ? "page" : undefined}>Projects</Link>
          <Link href="/partners" className={isActive("/partners") ? "active" : ""} aria-current={isActive("/partners") ? "page" : undefined}>Technology Partners</Link>
          <Link href="/insights" className={isActive("/insights") ? "active" : ""} aria-current={isActive("/insights") ? "page" : undefined}>Insights</Link>
          <Link href="/careers" className={isActive("/careers") ? "active" : ""} aria-current={isActive("/careers") ? "page" : undefined}>Careers</Link>
        </nav>
        <Link href="/contact" className="nav-contact">
          Contact Us <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <button
          ref={menuButtonRef}
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close main navigation" : "Open main navigation"}
          aria-expanded={open}
          aria-controls={open ? "mobile-navigation" : undefined}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mobile-nav"
            initial={reduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
          >
            <Link href="/" onClick={closeNavigation}>Home</Link>
            <Link href="/about" onClick={closeNavigation}>About Us</Link>
            <Link href="/services" onClick={closeNavigation}>Services</Link>
            <Link href="/products" onClick={closeNavigation}>Products</Link>
            <Link href="/services" onClick={closeNavigation}>Solutions</Link>
            <Link href="/industries" onClick={closeNavigation}>Industries</Link>
            <Link href="/projects" onClick={closeNavigation}>Projects</Link>
            <Link href="/partners" onClick={closeNavigation}>Technology Partners</Link>
            <Link href="/insights" onClick={closeNavigation}>Insights</Link>
            <Link href="/careers" onClick={closeNavigation}>Careers</Link>
            <Link href="/contact" onClick={closeNavigation}>Contact Us</Link>
            <Link href="/request-quote" onClick={closeNavigation}>Request a Quote</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
