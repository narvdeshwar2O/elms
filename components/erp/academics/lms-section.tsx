"use client";

import { BookOpen } from "lucide-react";
import { LMS_COURSES } from "@/lib/mock-data";

export function LmsSection() {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
        <BookOpen className="size-5 text-blue-700" />
        LMS Courses &amp; Digital Curriculum
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {LMS_COURSES.map((course) => (
          <div key={course.id} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm flex flex-col">
            <span className="text-xs font-mono font-semibold text-blue-700">{course.code}</span>
            <h3 className="font-bold text-slate-900 mt-1 text-sm leading-snug">{course.title}</h3>
            <p className="text-xs text-slate-500 mt-1.5 flex-1">{course.faculty}</p>
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>{course.modules} modules</span>
                <span className="font-semibold text-blue-700">{course.completion}% avg</span>
              </div>
              <div className="h-1.5 rounded-full bg-blue-100 overflow-hidden">
                <div className="h-full rounded-full bg-blue-700" style={{ width: `${course.completion}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
