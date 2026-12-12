
import React from 'react';
import { navItems } from '../data/navitems';

export default function DesktopSidebar({ activeTab, setActiveTab }) {
  const socialLinks = [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Telegram', href: 'https://t.me' },
    { label: 'Email', href: 'mailto:test@example.com' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen fixed top-0 right-0 bg-surface/50 backdrop-blur-xl border-l border-border-subtle p-5 z-40 select-none">
      
      {/* ۱. پروفایل و وضعیت آنلاین */}
      <div className="flex items-center gap-3 pb-6 border-b border-border-subtle">
        {/* نشانگر نام با پس‌زمینه */}
        <div className="relative">
          <div className="w-11 h-11 rounded-xl bg-surface-hover border border-border-subtle flex items-center justify-center font-bold text-accent-blue">
            پروفایل
          </div>
          {/* پالس سبز رنگ آنلاین */}
          <span className="absolute -bottom-1 -left-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-green opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-status-green"></span>
          </span>
        </div>

        <div className="flex flex-col">
          <span className="font-bold text-sm text-txt-main">
            نام شما
          </span>
          <span className="text-xs text-status-green font-medium">
            آماده همکاری
          </span>
        </div>
      </div>

      {/* ۲. لیست منوها (کامپوننت‌های متنی) */}
         <nav className="flex-1 py-6 space-y-2">
        
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-right px-4 py-2.5 rounded-lg text-sm cursor-pointer transition-all duration-300 ease-out active:scale-[0.98] ${
                isActive
                  ? 'text-white font-medium bg-gradient-to-l from-blue-500 to-blue-700 shadow-[0_0_20px_rgba(59,130,246,0.45)] -translate-x-1.5'
                  : 'text-txt-muted hover:text-white bg-transparent hover:-translate-x-1'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* ۳. شبکه‌های اجتماعی (لینک‌های متنی) */}
      <div className="pt-4 border-t border-border-subtle">
        <div className="grid grid-cols-2 gap-2">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-center py-2 px-1 rounded-md bg-surface-hover/60 hover:bg-surface-hover text-txt-muted hover:text-txt-main border border-border-subtle transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

    </aside>
  );
}