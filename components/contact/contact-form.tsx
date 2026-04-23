"use client";

// The contact form submits directly to Formspree for reliable delivery.
import type { FormEvent } from "react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import styles from "./contact-form.module.css";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mqewzqnd";

export function ContactForm() {
  const [isPending, setIsPending] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!status || isError) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setStatus(null);
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [isError, status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);
    setStatus(null);
    setIsError(false);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
        errors?: { message?: string }[];
      };

      if (!response.ok) {
        throw new Error(
          data.error ??
            data.errors?.[0]?.message ??
            "Something went wrong while sending your message.",
        );
      }

      setStatus(data.message ?? "Your message has been sent successfully.");
      form.reset();
    } catch (error) {
      setIsError(true);
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong while sending your message.",
      );
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      {/* Form fields are organized into compact reusable groups. */}
      <div className={styles.fieldGrid}>
        <label className={styles.fieldLabel}>
          <span className={styles.labelText}>Full Name</span>
          <input
            name="name"
            required
            className={styles.input}
            placeholder="John Doe"
          />
        </label>

        <label className={styles.fieldLabel}>
          <span className={styles.labelText}>Email</span>
          <input
            name="email"
            type="email"
            required
            className={styles.input}
            placeholder="john@example.com"
          />
        </label>
      </div>

      <label className={styles.fieldBlock}>
        <span className={styles.labelText}>Subject</span>
        <input
          name="subject"
          required
          className={styles.input}
          placeholder="Project inquiry"
        />
      </label>

      <label className={styles.fieldBlock}>
        <span className={styles.labelText}>Message</span>
        <textarea
          name="message"
          required
          rows={6}
          className={styles.textarea}
          placeholder="Tell me about your product, goals, or the experience you want to build."
        />
      </label>

      <div className={styles.footer}>
        <Button type="submit" size="lg" disabled={isPending} className={styles.submitButton}>
          {isPending ? "Sending..." : "Send Message"}
        </Button>
        {status ? (
          <p
            className={`${styles.helperText} ${
              isError ? styles.helperTextError : styles.helperTextSuccess
            }`}
          >
            {status}
          </p>
        ) : null}
      </div>
    </form>
  );
}
