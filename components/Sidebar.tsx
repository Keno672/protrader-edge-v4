'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavItem = { href: string; label: string };

const publicNav: NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/signals', label: 'Signals' },
  { href: '/markets', label: 'Markets' },
  { href: '/learn', label: 'Learn' },
  { href: '/account', label: 'Account' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/login', label: 'Login' },
  { href: '/payments', label: 'Payments' },
];

const adminNav: NavItem[] = [
  { href: '/admin', label: 'Edge Desk' },
  { href: '/admin/uploads', label: 'Uploads' },
  { href: '/admin/signals', label: 'Signals' },
  { href: '/admin/news', label: 'News' },
  { href: '/admin/performance', label: 'Performance' },
  { href: '/admin/members', label: 'Members' },
];

function NavSection({ title, items }: { title?: string; items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <div className="nav-section">
      {title ? <div className="nav-title">{title}</div> : null}
      {items.map((item) => {
        const active = pathname === item.href;
        return (
          <Link key={item.href} href={item.href} className={`nav-link ${active ? 'active' : ''}`}>
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <aside className="sidebar">
      <div className="brand-card">
        <div className="brand-badge">P</div>
        <div>
          <div className="brand-name">ProTrader Edge</div>
          <div className="brand-sub">Signals, Structure, and Market Intelligence</div>
        </div>
      </div>

      {!isAdmin && <NavSection items={publicNav} />}

      {isAdmin && (
        <>
          <NavSection title="Admin" items={adminNav} />
          <div className="sidebar-note">
            Admin routes are intended to be protected by authentication and role-based access in the next step.
          </div>
        </>
      )}
    </aside>
  );
}