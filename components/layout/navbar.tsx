"use client";

// The global navbar is shared by every route and highlights the active page.
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navigationLinks } from "@/data/navigation";
import { personalInfo } from "@/data/personal";
import { cn } from "@/lib/utils";

import { Container } from "@/components/ui/container";
import { MobileMenu } from "./mobile-menu";
import styles from "./navbar.module.css";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <Container className={styles.container}>
        <div className={styles.shell}>
          <div className={styles.row}>
            <Link href="/" className={styles.brand}>
              {personalInfo.name}
            </Link>

            <nav className={styles.desktopNav}>
              {navigationLinks.map((link) => {
                const active = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      styles.navLink,
                      active ? styles.navLinkActive : styles.navLinkIdle,
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className={styles.actions}>
              <ThemeToggle />
              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((current) => !current)}
                className={styles.menuButton}
              >
                {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <MobileMenu links={navigationLinks} open={open} setOpen={setOpen} />
        </div>
      </Container>
    </header>
  );
}
