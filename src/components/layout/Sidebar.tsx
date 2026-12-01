"use client";
import { useEffect, useState } from "react";
import { Home, Camera, Images, UserRound, Mail, CalendarDays, ChevronLeft, ChevronRight, Instagram, Facebook, MapPin, X } from "lucide-react";
import { navigation, site } from "@/config/site";
import { Brand } from "./Brand";
import styles from "./layout.module.css";

const icons = { home: Home, camera: Camera, images: Images, user: UserRound, mail: Mail };

export function Sidebar({ collapsed, onToggle, onNavigate }: { collapsed: boolean; onToggle: () => void; onNavigate: () => void }) {
  const [active, setActive] = useState("#home");
  useEffect(() => {
    const sync = () => setActive(window.location.hash || "#home");
    sync();
    window.addEventListener("hashchange", sync);
    const observer = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (current) setActive("#" + current.target.id);
    }, { rootMargin: "-15% 0px -55% 0px", threshold: 0 });
    navigation.forEach(item => {
      const section = document.getElementById(item.href.slice(1));
      if (section) observer.observe(section);
    });
    return () => { observer.disconnect(); window.removeEventListener("hashchange", sync); };
  }, []);
  const ToggleIcon = collapsed ? ChevronRight : ChevronLeft;

  return <aside id="site-sidebar" className={styles.sidebar} data-compact={collapsed}>
    <button type="button" className={styles.collapse} title={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} onClick={onToggle}><ToggleIcon size={18} /></button>
    <div className={styles.sidebarContent}>
    <div className={styles.sidebarTop}>
      <Brand compact={collapsed} />
      <button type="button" className={styles.mobileClose} aria-label="Close navigation" onClick={onNavigate}><X size={22} /></button>
    </div>
    <div className={styles.navDivider}/>
    <nav aria-label="Main navigation" className={styles.nav}>
      {navigation.map(item => {
        const Icon = icons[item.icon];
        return <a key={item.href} href={item.href} aria-label={item.label} title={collapsed ? item.label : undefined} aria-current={active === item.href ? "location" : undefined} onClick={() => { setActive(item.href); onNavigate(); }} className={styles.navLink}>
          <Icon size={20} strokeWidth={1.6} /><span className={styles.navText}>{item.label}</span>
        </a>;
      })}
    </nav>
    <a className={styles.booking} href="#contact" title={collapsed ? "Book a session" : undefined} aria-label="Book a session" onClick={onNavigate}><CalendarDays size={19} strokeWidth={1.6}/><span className={styles.navText}>Book a session</span></a>
    <div className={styles.sidebarBottom}>
      {(site.instagram || site.facebook) && <div className={styles.socials}>
        {site.instagram && <a href={site.instagram} aria-label="Instagram"><Instagram size={18}/></a>}
        {site.facebook && <a href={site.facebook} aria-label="Facebook"><Facebook size={18}/></a>}
      </div>}
      <p className={styles.location}><MapPin size={15}/><span className={styles.navText}>{site.location}</span></p>
    </div>
    </div>
  </aside>;
}
