// src/App.jsx
import React, { useState } from 'react';
import DesktopSidebar from './layout/DesktopSidebar';
import ProjectsSection from './sections/ProjectsView';
import SkillsSection from './sections/SkillsView';
export default function App() {
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <div className="min-h-screen bg-canvas text-txt-main flex">
      {/* سایدبار سمت راست */}
      <DesktopSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* محتوای اصلی */}
      {/* ۲. محتوای متغیر بر اساس تب انتخابی */}
      <main className="flex-1 lg:mr-64 p-6 lg:p-10 max-w-5xl transition-all">
        {activeTab === 'projects' && <ProjectsSection />}
        {activeTab === 'skills' && <SkillsSection />}
        
        {/* این بخش در مرحله بعد پیاده‌سازی می‌شود */}
        {activeTab === 'about' && (
          <div className="border border-border-subtle bg-surface/30 rounded-2xl p-8 text-center backdrop-blur-sm">
            <h3 className="text-lg font-bold text-white mb-2">بخش درباره من</h3>
            <p className="text-xs text-txt-muted">
              در مرحله بعدی بیوگرافی مهندسی و رویکرد یادگیری را به این بخش اضافه می‌کنیم.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}