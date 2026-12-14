// src/components/sections/SkillsSection.jsx
import React from 'react';

export default function SkillsSection() {
  // تعریف رنگ و متن نشانگرهای وضعیت
  const statusConfig = {
    learning: {
      label: 'در حال یادگیری',
      className: 'bg-status-green/10 text-status-green border-status-green/30 shadow-[0_0_10px_rgba(16,185,129,0.15)]',
    },
    intermediate: {
      label: 'تسلط کاربردی',
      className: 'bg-accent-blue/10 text-accent-blue border-accent-blue/30',
    },
    foundational: {
      label: 'آشنایی پایه',
      className: 'bg-txt-muted/10 text-txt-muted border-border-subtle',
    },
    advanced: {
      label: 'تسلط عمیق',
      className: 'bg-badge-purple/10 text-badge-purple border-badge-purple/30',
    },
  };

  // ۱. فرانت‌اند
  const frontendSkills = [
    { name: 'JavaScript (ES6+)', desc: 'توابع ناهمگام (Async/Await)، متدهای آرایه و معماری ماژولار', status: 'intermediate' },
    { name: 'React.js', desc: 'استیت‌های محلی، هوک‌های پایه، چرخه حیات و تفکیک کامپوننت‌ها', status: 'intermediate' },
    { name: 'Tailwind CSS', desc: 'طراحی واکنش‌گرا، متغیرهای تم، فلکس‌باکس و گرید', status: 'intermediate' },
    { name: 'HTML5 & Semantic Web', desc: 'ساختار استاندارد صفحات وب، اصول دسترسی‌پذیری و فرم‌ها', status: 'advanced' },
    { name: 'TypeScript', desc: 'تایپ‌دهی استاتیک، اینترفیس‌ها و افزایش پایداری کد در مقیاس بزرگ', status: 'learning' },
  ];

  // ۲. بک‌اند و دیتابیس
  const backendSkills = [
    { name: 'SQL & Database Design', desc: 'طراحی شمای رابطه‌ای، کلیدهای خارجی و ایندکس‌گذاری B-Tree', status: 'learning' },
    { name: 'RESTful API Architecture', desc: 'درک متدهای HTTP، کدهای وضعیت، فرمت JSON و ادغام با فرانت', status: 'intermediate' },
    { name: 'PHP & Laravel', desc: 'معماری MVC، روتینگ و ساخت سرویس‌های سمت سرور', status: 'learning' },
  ];

  // ۳. ابزارها و گردش کار
  const toolSkills = [
    { name: 'Git & GitHub', desc: 'کنترل نسخه، مدیریت برنچ‌ها، کامیت‌های معنادار و مستندسازی', status: 'intermediate' },
    { name: 'Vite & Modern Tooling', desc: 'بیلد سیستم مدرن، تنظیم Path Aliases و مدیریت وابستگی‌ها', status: 'intermediate' },
    { name: 'Chrome DevTools', desc: 'خطایابی فرانت‌اند، پایش ریکوئست‌های شبکه (Network) و DOM', status: 'intermediate' },
  ];

  // ۴. اصول مهندسی نرم‌افزار و تفکر برنامه‌نویسی (بخش متنی)
  const engineeringPrinciples = [
    {
      title: 'کد تمیز و کامپوننت‌های تک‌مسئولیتی (Clean Code & SRP)',
      desc: 'باور به شکستن کدهای شلوغ به ماژول‌ها و کامپوننت‌های مستقل و خوانا، نام‌گذاری دقیق متغیرها و پرهیز از تکرار بیهوده کد (DRY).',
    },
    {
      title: 'رویکرد داده‌محور قبل از شروع کدنویسی (Data-First Thinking)',
      desc: 'تحلیل دقیق مدل‌های داده و روابط قبل از پیاده‌سازی ظاهر، برای جلوگیری از ری‌فکتورهای پرهزینه و پیچیده شدن استیت‌ها.',
    },
    {
      title: 'حل مسئله با اتکا به مستندات رسمی (Documentation-Driven)',
      desc: 'استفاده مستقیم از داکیومنت‌های رسمی و درک چرایی رفتار ابزارها به جای کپی‌کردن کورکورانه کدهای آماده.',
    },
  ];

  return (
    <section className="space-y-8">
      
      {/* تیتر بالای صفحه */}
      <div className="pb-4 border-b border-border-subtle">
        <h2 className="text-xl font-bold text-white">مهارت‌ها، ابزارها و متدولوژی</h2>
        <p className="text-xs text-txt-muted mt-1">
          تفکیک حوزه‌های فنی به همراه وضعیت تسلط و رویکرد مهندسی در توسعه نرم‌افزار
        </p>
      </div>

      {/* ۱. کارت‌های بخش فرانت‌اند */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-accent-blue flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent-blue shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
          طراحی و توسعه فرانت‌اند (Frontend)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {frontendSkills.map((skill) => {
            const badge = statusConfig[skill.status];
            return (
              <div
                key={skill.name}
                className="bg-surface/40 hover:bg-surface/70 border border-border-subtle hover:border-accent-blue/30 rounded-xl p-4 transition-all duration-200 backdrop-blur-sm relative flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <span className="font-bold text-sm text-white">{skill.name}</span>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border whitespace-nowrap ${badge.className}`}>
                    {badge.label}
                  </span>
                </div>
                <p className="text-xs text-txt-muted leading-relaxed">{skill.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ۲. کارت‌های بخش بک‌اند و دیتابیس */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-status-green flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-status-green shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
          توسعه سمت سرور و دیتابیس (Backend & Data)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {backendSkills.map((skill) => {
            const badge = statusConfig[skill.status];
            return (
              <div
                key={skill.name}
                className="bg-surface/40 hover:bg-surface/70 border border-border-subtle hover:border-status-green/30 rounded-xl p-4 transition-all duration-200 backdrop-blur-sm relative flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <span className="font-bold text-sm text-white">{skill.name}</span>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border whitespace-nowrap ${badge.className}`}>
                    {badge.label}
                  </span>
                </div>
                <p className="text-xs text-txt-muted leading-relaxed">{skill.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ۳. کارت‌های بخش ابزارها */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-badge-purple flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-badge-purple shadow-[0_0_8px_rgba(139,92,246,0.8)]"></span>
          ابزارها و محیط توسعه (Tools & Workflow)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {toolSkills.map((skill) => {
            const badge = statusConfig[skill.status];
            return (
              <div
                key={skill.name}
                className="bg-surface/40 hover:bg-surface/70 border border-border-subtle hover:border-badge-purple/30 rounded-xl p-4 transition-all duration-200 backdrop-blur-sm relative flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <span className="font-bold text-sm text-white">{skill.name}</span>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border whitespace-nowrap ${badge.className}`}>
                    {badge.label}
                  </span>
                </div>
                <p className="text-xs text-txt-muted leading-relaxed">{skill.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ۴. بخش متنی: اصول مهندسی و تفکر برنامه‌نویسی */}
      <div className="space-y-3 pt-2">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-badge-amber shadow-[0_0_8px_rgba(245,158,11,0.8)]"></span>
          متدولوژی و اصول مهندسی نرم‌افزار
        </h3>

        <div className="bg-surface/30 border border-border-subtle rounded-2xl p-5 backdrop-blur-sm space-y-4">
          {engineeringPrinciples.map((item, index) => (
            <div
              key={item.title}
              className={`pb-4 ${index !== engineeringPrinciples.length - 1 ? 'border-b border-border-subtle/50' : ''}`}
            >
              <h4 className="text-xs font-bold text-txt-main mb-1">
                {item.title}
              </h4>
              <p className="text-xs text-txt-muted leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}