import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/5">
      <div className="container py-8 text-sm text-muted flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Rahul. All rights reserved.</p>
        <div className="flex gap-3">
          <Link href="/uses" className="hover:text-fg">Uses</Link>
          <Link href="/colophon" className="hover:text-fg">Colophon</Link>
          <a href="mailto:hello@example.com" className="hover:text-fg">Email</a>
        </div>
      </div>
    </footer>
  );
}
