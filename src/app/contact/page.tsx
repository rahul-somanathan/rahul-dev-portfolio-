import { Mail, Github, Linkedin } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Contact — Rahul",
  description:
    "Let’s connect about building reliable, human-centered systems that scale.",
};

export default function Contact() {
  return (
    <section className="container py-20 max-w-2xl">
      <h1 className="text-3xl md:text-5xl font-medium">Let’s build reliable systems together.</h1>
      <p className="text-muted mt-4">
        Whether you’re exploring collaboration, hiring, or just want to discuss system design —
        drop a note. I read every message personally.
      </p>

      <div className="mt-10 flex flex-col gap-4">
        <a
          href="mailto:rahul.somanathan@example.com"
          className="inline-flex items-center gap-2 text-accent underline-offset-4 hover:underline"
        >
          <Mail className="w-5 h-5" />
          rahul.somanathan@example.com
        </a>

        <a
          href="/docs/resume.pdf"
          className="inline-flex items-center gap-2 text-muted hover:text-fg"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="font-medium">Résumé (PDF)</span>
        </a>

        <a
          href="https://cal.com/rahul-somanathan"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-muted hover:text-fg"
        >
          Schedule a short call →
        </a>
      </div>

      <hr className="my-12 border-white/10" />

      <div className="flex gap-5 text-muted">
        <a
          href="https://github.com/rahul-somanathan"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-fg"
          aria-label="GitHub"
        >
          <Github className="w-5 h-5" />
        </a>
        <a
          href="https://linkedin.com/in/rahul-somanathan"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-fg"
          aria-label="LinkedIn"
        >
          <Linkedin className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
