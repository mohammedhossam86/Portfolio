"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { REVEAL_VIEWPORT, REVEAL_TRANSITION } from "@/components/providers/MotionProvider";
import {
  Mail,
  Copy,
  Check,
  Send,
  Download,
  MapPin,
} from "lucide-react";
import { FaLinkedinIn, FaGithub, FaGitlab } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = "mohammedhossam343@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="section-alt !border-b-0 relative py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
        >
          <SectionHeader
            index="08"
            label="Contact"
            icon={Mail}
            title="Get in Touch"
            description="Open to backend engineering, distributed systems, and AI code evaluation roles. Reach out directly by email or connect via LinkedIn and GitHub."
            centered
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={REVEAL_TRANSITION}
          className="max-w-2xl mx-auto surface-card p-6 sm:p-8"
        >
          {/* Status Row (single subtle availability dot across the site) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[var(--color-border)]">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400 font-medium">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"
              />
              <span>Available for Full-Time &amp; Freelance Roles</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--color-text-muted)]">
              <MapPin size={13} aria-hidden="true" className="text-[var(--color-accent)]" />
              <span>Cairo, Egypt</span>
            </div>
          </div>

          {/* Email Copy Box */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 p-2 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] mb-6">
            <div className="flex-1 flex items-center gap-2.5 px-3 py-2 w-full text-[var(--color-text-primary)] font-mono text-sm select-all overflow-hidden">
              <Mail size={16} aria-hidden="true" className="text-[var(--color-accent)] shrink-0" />
              <span className="truncate">{email}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-bg-secondary)] hover:border-[var(--color-border-hover)] text-[var(--color-text-primary)] text-xs font-semibold font-mono transition-colors border border-[var(--color-border)] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={14} aria-hidden="true" className="text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Primary Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <a
              href={`mailto:${email}?subject=Engineering%20Inquiry`}
              aria-label="Send Email"
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#c2410c] hover:bg-[#9a3412] text-white dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 font-semibold text-xs sm:text-sm font-mono transition-colors"
            >
              <Send size={14} aria-hidden="true" />
              <span>Send Email</span>
            </a>
            <a
              href="/cv.pdf"
              download="Mohammed_Hossam_CV.pdf"
              aria-label="Download CV"
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] hover:border-[var(--color-border-hover)] text-[var(--color-text-primary)] font-semibold text-xs sm:text-sm font-mono transition-colors"
            >
              <Download size={14} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="pt-5 border-t border-[var(--color-border)] flex flex-wrap items-center justify-center gap-5 text-xs font-mono text-[var(--color-text-secondary)]">
            <a
              href="https://www.linkedin.com/in/mohammed-hossam-6705a1302/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-1.5 hover:text-[var(--color-text-primary)] transition-colors"
            >
              <FaLinkedinIn size={13} role={undefined} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/mohammedhossam86"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-1.5 hover:text-[var(--color-text-primary)] transition-colors"
            >
              <FaGithub size={13} role={undefined} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href="https://gitlab.com/mohammedhossam86"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitLab Profile"
              className="inline-flex items-center gap-1.5 hover:text-[var(--color-text-primary)] transition-colors"
            >
              <FaGitlab size={13} role={undefined} aria-hidden="true" />
              <span>GitLab</span>
            </a>
            <a
              href="https://leetcode.com/u/mohammedhossam86/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              className="inline-flex items-center gap-1.5 hover:text-[var(--color-text-primary)] transition-colors"
            >
              <SiLeetcode size={13} role={undefined} aria-hidden="true" />
              <span>LeetCode</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
