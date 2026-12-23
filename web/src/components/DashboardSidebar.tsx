'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { useAuth } from '@/lib/auth';
import { loadKeys, totalRequests } from '@/lib/apiKeys';

interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
}

interface NavGroup {
  label?: string;
  items: NavItem[];
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const GROUPS: NavGroup[] = [
  {
    items: [
      {
        href: '/dashboard',
        label: 'Home',
        icon: (
          <Icon>
            <path d="M4 10.5 12 4l8 6.5" />
            <path d="M6 9.5V20h12V9.5" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/playground',
        label: 'Playground',
        icon: (
          <Icon>
            <path d="M9 3h6" />
            <path d="M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/get-a-logo',
        label: 'Get a logo',
        icon: (
          <Icon>
            <rect x="3" y="4" width="18" height="16" rx="2.5" />
            <circle cx="8.5" cy="9.5" r="1.5" />
            <path d="m4 17 4.5-4.5 3.5 3.5 3-3L20 16" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/brand-kit',
        label: 'Get a brand kit',
        icon: (
          <Icon>
            <path d="M3 8.5 12 4l9 4.5-9 4.5z" />
            <path d="M3 8.5V16l9 4.5 9-4.5V8.5" />
            <path d="M12 13v7.5" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/search',
        label: 'Search brands',
        icon: (
          <Icon>
            <circle cx="11" cy="11" r="7" />
            <path d="m16.5 16.5 4 4" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/identify',
        label: 'Identify a merchant',
        icon: (
          <Icon>
            <circle cx="12" cy="12" r="9" />
            <path d="m15.5 8.5-2 5-5 2 2-5z" />
          </Icon>
        ),
      },
    ],
  },
  {
    label: 'Manage',
    items: [
      {
        href: '/dashboard/metrics',
        label: 'Metrics',
        icon: (
          <Icon>
            <path d="M4 4v16h16" />
            <path d="M8 16v-4M12 16V8M16 16v-6" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/keys',
        label: 'API Keys',
        icon: (
          <Icon>
            <circle cx="7.5" cy="15.5" r="4.5" />
            <path d="m10.7 12.3 8.3-8.3M15.5 7.5 18 10M18.5 4.5 21 7" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/billing',
        label: 'Billing',
        icon: (
          <Icon>
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="M3 10h18M7 15h4" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/mcp',
        label: 'MCP',
        icon: (
          <Icon>
            <path d="M9 3v6M15 3v6" />
            <path d="M7 9h10v3a5 5 0 0 1-10 0z" />
            <path d="M12 17v4" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/settings',
        label: 'Settings',
        icon: (
          <Icon>
            <circle cx="12" cy="12" r="3.2" />
            <path d="M12 3.5v2.2M12 18.3v2.2M4.5 7.8l1.9 1.1M17.6 15.1l1.9 1.1M4.5 16.2l1.9-1.1M17.6 8.9l1.9-1.1" />
          </Icon>
        ),
      },
    ],
  },
  {
    label: 'Support',
    items: [
      {
        href: '/#docs',
        label: 'Docs',
        icon: (
          <Icon>
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v18H6.5A2.5 2.5 0 0 1 4 18.5z" />
            <path d="M8 3v18" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/support#contact',
        label: 'Contact us',
        icon: (
          <Icon>
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="m4 7 8 6 8-6" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/support#request-update',
        label: 'Request update',
        icon: (
          <Icon>
            <path d="M20 12a8 8 0 1 1-2.3-5.6" />
            <path d="M20 4v4h-4" />
          </Icon>
        ),
      },
      {
        href: '/dashboard/support#feedback',
        label: 'Share feedback',
        icon: (
          <Icon>
            <path d="M4 5h16v11H9l-5 4z" />
          </Icon>
        ),
      },
    ],
  },
];

function isActive(pathname: string, href: string): boolean {
  if (href.includes('#') || !href.startsWith('/dashboard')) return false;
  return href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(href);
}

function SidebarLink({ href, item }: { href: string; item: NavItem }) {
  const active = isActive(href, item.href);
  return (
    <Link
      href={item.href}
      className={`flex items-center gap-2.5 whitespace-nowrap rounded-lg border px-3 py-2 text-sm font-medium transition ${
        active
          ? 'border-brand-500/30 bg-brand-500/10 text-brand-300'
          : 'border-transparent text-white/60 hover:bg-white/5 hover:text-white'
      }`}
    >
      {item.icon}
      {item.label}
    </Link>
  );
}

function SidebarFooter() {
  const { user } = useAuth();
  const [used, setUsed] = useState(0);

  useEffect(() => {
    setUsed(totalRequests(loadKeys()));
  }, []);

  return (
    <div className="hidden lg:mt-auto lg:block lg:border-t lg:border-white/10 lg:pt-4">
      <div className="space-y-1.5">
        <Link
          href="/dashboard/billing"
          className="flex items-center gap-2 text-xs text-white/50 transition hover:text-white"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
          {used.toLocaleString('en-GB')} CDN requests used
        </Link>
        <Link
          href="/dashboard/billing"
          className="flex items-center gap-2 text-xs text-white/50 transition hover:text-white"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          0 API credits used
        </Link>
      </div>
      <p className="mt-4 truncate text-xs text-white/40" title={user?.email ?? ''}>
        {user?.email}
      </p>
      <Link href="/#community" className="mt-2 block text-xs text-white/50 transition hover:text-white">
        Community
      </Link>
    </div>
  );
}

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <div className="border-b border-white/10 px-4 py-3 lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:w-60 lg:shrink-0 lg:flex-col lg:self-start lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-4 lg:py-6">
      <nav
        aria-label="Dashboard"
        className="flex gap-3 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
      >
        {GROUPS.map((group, groupIndex) => (
          <div key={group.label ?? groupIndex} className="contents lg:block">
            {group.label ? (
              <p className="hidden px-3 pb-1.5 pt-5 text-xs font-semibold uppercase tracking-wide text-white/30 lg:block">
                {group.label}
              </p>
            ) : null}
            <div className="flex gap-1 lg:flex-col lg:gap-0.5">
              {group.items.map((item) => (
                <SidebarLink key={item.href} href={pathname} item={item} />
              ))}
            </div>
          </div>
        ))}
      </nav>
      <SidebarFooter />
    </div>
  );
}
