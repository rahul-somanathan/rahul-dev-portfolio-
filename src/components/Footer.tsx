import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/5">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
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
