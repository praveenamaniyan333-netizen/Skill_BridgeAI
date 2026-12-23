import React, { useState } from 'react';
import { LogOut, Menu, RotateCcw, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
  badgeTone?: 'info' | 'matched' | 'warn';
}

interface PortalShellProps {
  portalLabel: string;
  accountName: string;
  accountMeta: string;
  accountInitials: string;
  navItems: NavItem[];
  activeTab: string;
  onSelectTab: (id: string) => void;
  onOpenProfile: () => void;
  onLogout: () => void;
  onResetDemo?: () => void;
  pageTitle: string;
  pageSubtitle: string;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
}

export const PortalShell: React.FC<PortalShellProps> = ({
  portalLabel,
  accountName,
  accountMeta,
  accountInitials,
  navItems,
  activeTab,
  onSelectTab,
  onOpenProfile,
  onLogout,
  onResetDemo,
  pageTitle,
  pageSubtitle,
  headerRight,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id: string) => {
    onSelectTab(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const SidebarContent = (
    <div className="flex h-full flex-col bg-navy-900">
      <div className="flex h-16 items-center justify-between border-b border-slate-200/[0.07] px-5">
        <BrandMark size="sm" subtitle={portalLabel} />
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1.5 text-steel-300 hover:bg-navy-800 hover:text-white lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4" aria-label={portalLabel}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          const badgeClass =
            item.badgeTone === 'matched'
              ? 'bg-emerald-500/15 text-emerald-300'
              : item.badgeTone === 'warn'
              ? 'bg-amber-500/15 text-amber-300'
              : 'bg-sky-500/15 text-sky-300';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`group relative flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-colors duration-150 ${
                active
                  ? 'bg-sky-500/15 text-white'
                  : 'text-steel-300 hover:bg-navy-800/70 hover:text-slate-100'
              }`}
            >
              {active ? (
                <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-sky-400" />
              ) : null}
              <span className="flex min-w-0 items-center gap-2.5">
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? 'text-sky-400' : 'text-steel-400 group-hover:text-sky-300'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge !== undefined && item.badge !== '' ? (
                <span className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${badgeClass}`}>
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Account & Utilities */}
      <div className="space-y-2 border-t border-slate-200/[0.07] p-3">
        <button
          type="button"
          onClick={() => {
            onOpenProfile();
            setMobileOpen(false);
          }}
          className="flex w-full items-center gap-2.5 rounded-lg p-2 text-left transition-colors hover:bg-navy-800/75"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-500/15 font-display text-xs font-bold text-sky-300">
            {accountInitials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">{accountName}</p>
            <p className="truncate text-[11px] text-steel-400">{accountMeta}</p>
          </div>
        </button>

        <div className="flex items-center gap-1.5">
          {onResetDemo ? (
            <button
              type="button"
              onClick={onResetDemo}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-steel-400 transition-colors hover:bg-navy-800 hover:text-steel-200"
              title="Restore default sample data"
            >
              <RotateCcw className="h-3 w-3" />
              Reset Data
            </button>
          ) : null}
          <button
            type="button"
            onClick={onLogout}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-rose-300/90 transition-colors hover:bg-rose-500/15 hover:text-rose-200"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 lg:flex">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 border-r border-slate-200/[0.07] lg:block xl:w-64">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 h-full w-64 border-r border-slate-200/10 shadow-elevated">
            {SidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200/[0.07] bg-navy-950/90 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="rounded-lg border border-slate-200/10 bg-navy-850 p-2 text-steel-200 hover:text-white lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate font-display text-base font-bold tracking-tight text-white sm:text-lg">
                  {pageTitle}
                </h1>
                <p className="hidden truncate text-xs text-steel-400 sm:block">{pageSubtitle}</p>
              </div>
            </div>

            {headerRight ? <div className="flex items-center gap-2">{headerRight}</div> : null}
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
};
