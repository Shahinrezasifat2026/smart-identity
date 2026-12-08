import type { Achievement, Education, Experience, Skill } from "@prisma/client";
import { ArrowUpRight } from "lucide-react";

interface ProfessionalSectionProps {
  experiences: Experience[];
  educations: Education[];
  achievements: Achievement[];
  skills: Skill[];
  showExperience: boolean;
  showEducation: boolean;
  showAchievements: boolean;
  showSkills: boolean;
  isDark: boolean;
  accentColor?: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  ACHIEVEMENT: "Achievement",
  AWARD: "Award",
  CERTIFICATION: "Certification",
  ORGANIZATION: "Organization",
  PROJECT: "Project",
};

export function ProfessionalSection({
  experiences,
  educations,
  achievements,
  skills,
  showExperience,
  showEducation,
  showAchievements,
  showSkills,
  isDark,
  accentColor = "#0F3D6E",
}: ProfessionalSectionProps) {
  const visExp = showExperience ? experiences.filter((e) => e.isVisible) : [];
  const visEdu = showEducation ? educations.filter((e) => e.isVisible) : [];
  const visAch = showAchievements ? achievements.filter((a) => a.isVisible) : [];
  const visSkills = showSkills ? skills.filter((s) => s.isVisible) : [];

  const dividerClass = isDark ? "border-white/10" : "border-slate-900/[0.06]";

  return (
    <div className={`space-y-8 divide-y ${dividerClass}`}>
      {visExp.length > 0 && (
        <section aria-labelledby="exp-heading" className="space-y-5">
          <div className="flex items-center gap-3">
            <span
              className="h-[2px] w-5 inline-block rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            <h2
              id="exp-heading"
              className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70"
            >
              Experience
            </h2>
          </div>

          <div className="space-y-5">
            {visExp.map((exp) => (
              <div
                key={exp.id}
                className="border-l-2 pl-4"
                style={{ borderColor: `${accentColor}40` }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-semibold">{exp.role}</h3>
                  <span className="text-[11px] font-mono opacity-55">
                    {exp.startDate} — {exp.isCurrent ? "Present" : exp.endDate || ""}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium opacity-75 mt-0.5">
                  {exp.company}
                  {exp.location ? ` · ${exp.location}` : ""}
                </p>
                {exp.description && (
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed opacity-70">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {visEdu.length > 0 && (
        <section aria-labelledby="edu-heading" className="pt-7 space-y-4">
          <div className="flex items-center gap-3">
            <span
              className="h-[2px] w-5 inline-block rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            <h2
              id="edu-heading"
              className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70"
            >
              Education
            </h2>
          </div>

          <div className="space-y-4">
            {visEdu.map((edu) => (
              <div key={edu.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-semibold">{edu.degree}</h3>
                  {(edu.startYear || edu.endYear) && (
                    <span className="text-[11px] font-mono opacity-55">
                      {[edu.startYear, edu.endYear].filter(Boolean).join(" — ")}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm opacity-75 mt-0.5">
                  {edu.institution}
                  {edu.fieldOfStudy ? ` · ${edu.fieldOfStudy}` : ""}
                </p>
                {edu.description && (
                  <p className="mt-1.5 text-xs sm:text-sm opacity-70">{edu.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {visAch.length > 0 && (
        <section aria-labelledby="ach-heading" className="pt-7 space-y-4">
          <div className="flex items-center gap-3">
            <span
              className="h-[2px] w-5 inline-block rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            <h2
              id="ach-heading"
              className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70"
            >
              Honors & Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {visAch.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 ${
                  isDark
                    ? "border-white/10 bg-white/[0.04]"
                    : "border-slate-200/75 bg-white/70"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-widest opacity-55">
                      {CATEGORY_LABELS[item.category] || item.category}
                      {item.year ? ` · ${item.year}` : ""}
                    </span>
                    <h3 className="text-sm font-semibold mt-0.5">{item.title}</h3>
                    {item.issuer && (
                      <p className="text-xs opacity-65 mt-0.5">{item.issuer}</p>
                    )}
                  </div>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${item.title}`}
                      className="p-1 opacity-60 hover:opacity-100"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
                {item.description && (
                  <p className="mt-2 text-xs leading-relaxed opacity-70">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {visSkills.length > 0 && (
        <section aria-labelledby="skills-heading" className="pt-7 space-y-4">
          <div className="flex items-center gap-3">
            <span
              className="h-[2px] w-5 inline-block rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            <h2
              id="skills-heading"
              className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70"
            >
              Expertise
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {visSkills.map((skill) => (
              <div
                key={skill.id}
                className={`rounded-full border px-3.5 py-1.5 text-xs sm:text-sm ${
                  isDark
                    ? "border-white/10 bg-white/[0.05]"
                    : "border-slate-200/80 bg-white/80"
                }`}
              >
                <span className="font-medium">{skill.name}</span>
                {skill.category && (
                  <span className="ml-2 text-xs opacity-50">{skill.category}</span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
