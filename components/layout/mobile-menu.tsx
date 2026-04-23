"use client";

// Mobile menu mirrors the desktop nav while keeping small-screen navigation accessible.
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dispatch, SetStateAction } from "react";

import type { NavLink } from "@/types";

type MobileMenuProps = {
  links: NavLink[];
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
};

export function MobileMenu({ links, open, setOpen }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.2 }}
          className="md:hidden"
        >
          <div className="mt-4 rounded-3xl border border-outline/50 bg-surface/90 p-4 shadow-glass backdrop-blur-xl">
            {links.map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-accent/15 text-accent"
                      : "text-foreground/70 hover:bg-white/5 hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
