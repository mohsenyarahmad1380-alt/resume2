// src/components/ui/ProjectCard.jsx
import React from 'react';

export default function ProjectCard({ project, onMoreInfo }) {
  const { title, summary, image, tags, demoUrl, githubUrl } = project;

  return (
    <div className="group bg-surface/40 hover:bg-surface/70 border border-border-subtle hover:border-accent-blue/30 rounded-2xl p-5 transition-all duration-300 backdrop-blur-sm">
      <div className="flex flex-col-reverse lg:flex-row items-center gap-6">
        
        {/* ۱. سمت راست: اطلاعات، توضیحات و دکمه‌ها */}
        <div className="flex-1 w-full flex flex-col justify-between text-right">
          <div>
            {/* تگ‌های تکنولوژی */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-accent-blue/10 text-accent-blue border border-accent-blue/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* عنوان پروژه */}
            <h3 className="text-lg font-bold text-white group-hover:text-accent-blue transition-colors">
              {title}
            </h3>

            {/* خلاصه توضیحات */}
            <p className="mt-2 text-sm text-txt-muted leading-relaxed line-clamp-3">
              {summary}
            </p>
          </div>

          {/* اکشن‌ها و دکمه‌های پایینی */}
          <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-border-subtle/60">
            {/* دکمه مشاهده زنده پروژه */}
            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium px-4 py-2 rounded-lg text-white bg-gradient-to-l from-blue-500 to-blue-700 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] transition-all active:scale-95 cursor-pointer"
            >
              مشاهده پروژه
            </a>

            {/* دکمه گیت‌هاب */}
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium px-3.5 py-2 rounded-lg text-txt-muted hover:text-white bg-surface-hover hover:bg-surface-hover/80 border border-border-subtle transition-all active:scale-95 cursor-pointer"
            >
              گیت‌هاب
            </a>

            {/* دکمه اطلاعات بیشتر (برای نمایش مودال جزئیات معماری) */}
            <button
              onClick={() => onMoreInfo(project)}
              className="text-xs font-medium px-3.5 py-2 rounded-lg text-txt-muted hover:text-accent-blue hover:bg-accent-blue/5 transition-all mr-auto cursor-pointer"
            >
              اطلاعات بیشتر ←
            </button>
          </div>
        </div>

        {/* ۲. سمت چپ: تصویر پیش‌نمایش پروژه */}
        <div className="w-full lg:w-5/12 aspect-video rounded-xl overflow-hidden border border-border-subtle bg-surface relative">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
          {/* لایه گرادیانت ملایم روی تصویر برای هماهنگی با تم تیره */}
          <div className="absolute inset-0 bg-gradient-to-t from-canvas/40 via-transparent to-transparent pointer-events-none" />
        </div>

      </div>
    </div>
  );
}