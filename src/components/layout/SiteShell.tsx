"use client";
import { useEffect, useState, type ReactNode } from "react";
import { Menu } from "lucide-react";
import { site } from "@/config/site";
import { Sidebar } from "./Sidebar";
import styles from "./layout.module.css";

const storageKey = "eldire-sidebar-collapsed";

export function SiteShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try { setCollapsed(localStorage.getItem(storageKey) === "true"); } catch {}
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMobileOpen(false); };
    window.addEventListener("keydown", onKey);
    const media = window.matchMedia("(min-width: 761px)");
    const onResize = () => { if (media.matches) setMobileOpen(false); };
    media.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onResize);
    };
  }, [mobileOpen]);

  function toggle() {
    const next = !collapsed;
    setCollapsed(next);
    try { localStorage.setItem(storageKey, String(next)); } catch {}
  }

  return <div className={styles.shell} data-collapsed={collapsed} data-mobile-open={mobileOpen}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={styles.mobileHeader}>
      <a href="#home" className={styles.mobileWordmark} aria-label="Eldire Photography home">{site.logo ? <img src={site.logo} alt="Eldire Photography"/> : "Eldire Photography"}</a>
      <button type="button" className="icon-button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="site-sidebar" onClick={() => setMobileOpen(!mobileOpen)}><Menu size={23} /></button>
    </header>
    {mobileOpen && <button className={styles.backdrop} type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
    <Sidebar collapsed={collapsed && !mobileOpen} onToggle={toggle} onNavigate={() => setMobileOpen(false)} />
    <main id="main" className={styles.main}>{children}</main>
  </div>;
}
