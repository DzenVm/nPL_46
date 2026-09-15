"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import styles from "./site-header.module.css";

const NAV_ITEMS = [
  { href: "/", label: "Strona główna" },
  { href: "/o-grze", label: "O grze" },
  { href: "/mechaniki", label: "Mechaniki" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export function SiteHeader() {
  const currentPath = usePathname();

  return (
    <header className={styles.bar}>
      <div className={`shell ${styles.row}`}>
        <span className={styles.mark}>
          <strong>{siteConfig.domain}</strong>
        </span>

        <nav className={styles.nav} aria-label="Nawigacja główna">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={currentPath === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.cta}>
          <Link href="/#test-dowodzenia" className={styles.ctaButton}>
            Test stylu dowodzenia
          </Link>
        </div>

        <details className={styles.mobileMenu}>
          <summary>Menu</summary>
          <div className={styles.mobilePanel}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={currentPath === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/#test-dowodzenia">Test stylu dowodzenia</Link>
          </div>
        </details>
      </div>
    </header>
  );
}
