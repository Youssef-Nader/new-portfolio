"use client";

// Homepage hero preserves the premium tone while using reusable project data and CTAs.
import { ArrowRight, BriefcaseBusiness, CircleCheck } from "lucide-react";
import { useEffect, useState } from "react";

import { personalInfo } from "@/data/personal";

import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import styles from "./hero-section.module.css";

type AvailabilityStatus = "hiring" | "working";

const availabilityCopy: Record<
  AvailabilityStatus,
  { label: string; sentence: string }
> = {
  hiring: {
    label: "Open for hiring",
    sentence: "Available for freelance and full-time opportunities",
  },
  working: {
    label: "Working now",
    sentence: "Currently working on active projects, open to future conversations",
  },
};

const storageKey = "portfolio-availability-status";

export function HeroSection() {
  const [availabilityStatus, setAvailabilityStatus] =
    useState<AvailabilityStatus>("hiring");
  const availability = availabilityCopy[availabilityStatus];
  const isHiring = availabilityStatus === "hiring";

  useEffect(() => {
    const savedStatus = window.localStorage.getItem(storageKey);

    if (savedStatus === "hiring" || savedStatus === "working") {
      setAvailabilityStatus(savedStatus);
    }
  }, []);

  function toggleAvailability() {
    setAvailabilityStatus((currentStatus) => {
      const nextStatus = currentStatus === "hiring" ? "working" : "hiring";
      window.localStorage.setItem(storageKey, nextStatus);
      return nextStatus;
    });
  }

  return (
    <section className={styles.section}>
      <div className={styles.background} />
      <Container className={styles.layout}>
        <Reveal className={styles.content}>
          <div className={styles.availability} data-status={availabilityStatus}>
            <span className={styles.dot} />
            <span className={styles.availabilityText}>
              {availability.sentence}
            </span>
            <button
              type="button"
              className={styles.availabilityToggle}
              onClick={toggleAvailability}
              aria-pressed={isHiring}
              aria-label="Toggle availability status"
            >
              {isHiring ? (
                <CircleCheck className="h-4 w-4" />
              ) : (
                <BriefcaseBusiness className="h-4 w-4" />
              )}
              <span>{availability.label}</span>
            </button>
          </div>

          <div className={styles.headlineGroup}>
            <h1 className={styles.headline}>
              {personalInfo.name}
              <span className={styles.accentTitle}>{personalInfo.title}</span>
            </h1>
            <p className={styles.intro}>{personalInfo.intro}</p>
          </div>

          <div className={styles.actions}>
            <ButtonLink href="/projects" size="lg">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Contact Me
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className={styles.panel}>
            <div className={styles.panelGrid} />
            <div className={styles.panelContent}>
              <div className={styles.stats}>
                <div className={styles.statCard}>
                  <p className={styles.statLabel}>Focus</p>
                  <p className={styles.statValue}>UX Systems</p>
                </div>
                <div className={styles.statCard}>
                  <p className={styles.statLabel}>Stack</p>
                  <p className={styles.statValue}>Next + TS</p>
                </div>
              </div>

              <div className={styles.signatureCard}>
                <p className={styles.signatureLabel}>Signature approach</p>
                <p className={styles.signatureText}>
                  Premium interface design backed by scalable architecture.
                </p>
              </div>

              <div className={styles.pillGrid}>
                {["Responsive", "Accessible", "Fast"].map((item) => (
                  <div key={item} className={styles.pill}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
