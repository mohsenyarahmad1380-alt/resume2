// src/components/sections/ProjectsSection.jsx
import React from 'react';
import ProjectCard from '../ui/ProjectCard';

// دیتای تستی برای مشاهده ظاهر (تصاویر از Unsplash به عنوان Placeholder هستند)
const sampleProjects = [
  {
    id: 1,
    title: 'سیستم جامع مدیریت ارتباط با مشتریان (CRM)',
    summary: 'معماری مدرن با قابلیت تفکیک شماره‌های چندگانه، بهینه‌سازی فرم‌های بزرگ با ساختارهای نرمال‌سازی شده و پیاده‌سازی فیلترینگ چندسطحی بدون افت فریم‌ریت.',
    tags: ['React', 'Tailwind', 'State Management', 'REST API'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 2,
    title: 'پلتفرم تجارت الکترونیک با معماری Soft Delete',
    summary: 'طراحی کاتالوگ محصولات با ایندکس‌گذاری B-Tree روی ستون‌های مالی، سیستم سبد خرید با استیت ایزوله و بازیابی امن رکوردهای آرشیو شده.',
    tags: ['React', 'Database Design', 'Architecture', 'Clean UI'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
];

export default function ProjectsSection() {
  const handleMoreInfo = (project) => {
    alert(`در مراحل بعد برای «${project.title}» یک مودال جزئیات معماری باز می‌کنیم.`);
  };

  return (
    <section className="space-y-6">
      {/* تیتر بخش پروژه‌ها */}
      <div className="flex items-center justify-between pb-4 border-b border-border-subtle">
        <div>
          <h2 className="text-xl font-bold text-white">پروژه‌های برگزیده</h2>
          <p className="text-xs text-txt-muted mt-1">
            تمرکز بر مسائل معماری، عملکرد و پیاده‌سازی استاندارد نرم‌افزار
          </p>
        </div>
        <span className="text-xs font-mono text-txt-muted bg-surface px-2.5 py-1 rounded-md border border-border-subtle">
          تعداد: {sampleProjects.length}
        </span>
      </div>

      {/* لیست کارت‌ها */}
      <div className="grid grid-cols-1 gap-6">
        {sampleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onMoreInfo={handleMoreInfo}
          />
        ))}
      </div>
    </section>
  );
}