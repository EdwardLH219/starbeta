import Link from "next/link";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Team", href: "#" },
      { label: "Press", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "How It Works", href: "#platform" },
      { label: "Features", href: "#platform" },
      { label: "Case Studies", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
  {
    title: "For Founders",
    links: [
      { label: "Apply Now", href: "#apply" },
      { label: "Program Details", href: "#" },
      { label: "Resources", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-800 bg-ink-950">
      <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-16 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="text-[28px] font-bold tracking-tight text-ink-0">
              StarBeta
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-ink-500">
              Where AI ventures are
              <br />
              architected for scale.
            </p>
            <div className="mt-5 flex gap-4">
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-ink-500 transition-colors duration-200 hover:text-ink-0"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="X (Twitter)"
                className="text-ink-500 transition-colors duration-200 hover:text-ink-0"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-ink-500">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-ink-400 transition-colors duration-200 hover:text-ink-0"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider + legal */}
        <div className="mt-16 border-t border-ink-800 pt-6">
          <p className="text-xs text-ink-500">
            &copy; {new Date().getFullYear()} StarBeta. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
