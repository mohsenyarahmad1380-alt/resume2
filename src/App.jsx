// src/App.jsx
import React, { useState } from 'react';
import DesktopSidebar from './layout/DesktopSidebar';
export default function App() {
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <div className="min-h-screen bg-canvas text-txt-main flex">
      {/* سایدبار سمت راست */}
      <DesktopSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* محتوای اصلی */}
      <main className="flex-1 lg:mr-64 p-8">
        <div className="max-w-3xl border border-border-subtle bg-surface/40 rounded-xl p-6">
          <h1 className="text-xl font-bold mb-2">
            داشبورد فعال: {activeTab}
          </h1>
          <p className="text-sm text-txt-muted">
            سایدبار با موفقیت و بدون هیچ پکیج اضافه‌ای لود شد. روی دکمه‌ها کلیک کنید تا عملکرد تغییر وضعیت را ببینید.
          </p>
        </div>
      </main>
    </div>
  );
}