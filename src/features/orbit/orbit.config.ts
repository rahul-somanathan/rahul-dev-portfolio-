export type OrbitAnchor = {
  id: string;
  ring: 0 | 1 | 2;               // 0=inner(core), 1=middle(domains), 2=outer(KPIs)
  slot: number;                   // tick index around the ring, 0..(ticksPerRing-1)
  label: string;
  href?: string;                  // navigate to route
  action?: "palette" | "email";   // trigger palette/email
  kpi?: { label: string; value: string; href?: string }; // for outer ring chips
};

export const ORBIT_ANCHORS: OrbitAnchor[] = [
  // Inner ring — core actions
  { id: "work",    ring: 0, slot: 0,  label: "Work",    href: "/work" },
  { id: "about",   ring: 0, slot: 3,  label: "About",   href: "/about" },
  { id: "contact", ring: 0, slot: 6,  label: "Contact", href: "/contact" },
  { id: "palette", ring: 0, slot: 9,  label: "⌘K",      action: "palette" },

  // Middle ring — domains
  { id: "dom-sys", ring: 1, slot: 1,  label: "Distributed Systems", href: "/work?tag=distributed-systems" },
  { id: "dom-ai",  ring: 1, slot: 4,  label: "AI Automation",       href: "/work?tag=ai-automation" },
  { id: "dom-mod", ring: 1, slot: 7,  label: "Modernization",       href: "/work?tag=modernization" },
  { id: "dom-dev", ring: 1, slot: 10, label: "DevOps",              href: "/work?tag=devops" },

  // Outer ring — KPIs (link to a case)
  { id: "kpi-scale",  ring: 2, slot: 0, label: "Scale",    kpi: { label: "Scale",    value: "1M+ filings/yr", href: "/work/tax-modernization-azure" } },
  { id: "kpi-uptime", ring: 2, slot: 4, label: "Uptime",   kpi: { label: "Uptime",   value: "99.9%",          href: "/work/tax-modernization-azure" } },
  { id: "kpi-ttv",    ring: 2, slot: 8, label: "TTV",      kpi: { label: "TTV",      value: "days→hours",     href: "/work/tax-modernization-azure" } },
];
