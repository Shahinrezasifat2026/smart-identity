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
}: ProfessionalSectionProps) {
  const visExp = showExperience ? experiences.filter((e) => e.isVisible) : [];
  const visEdu = showEducation ? educations.filter((e) => e.isVisible) : [];
  const visAch = showAchievements ? achievements.filter((a) => a.isVisible) : [];
  const visSkills = showSkills ? skills.filter((s) => s.isVisible) : [];

  return (
    <>
      {visExp.length > 0 && (
        <section aria-labelledby="exp-heading" className="py-10 border-b border-current/10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <h2
                id="exp-heading"
                className="text-xs font-semibold uppercase tracking-[0.16em] opacity-55"
              >
                Experience
              </h2>
            </div>

            <div className="md:col-span-8 space-y-6">
              {visExp.map((exp) => (
                <div
                  key={exp.id}
                  className={`border-l-2 pl-5 ${
                    isDark ? "border-zinc-800" : "border-zinc-200"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold">{exp.role}</h3>
                    <span className="text-xs font-mono opacity-55">
                      {exp.startDate} — {exp.isCurrent ? "Present" : exp.endDate || ""}
                    </span>
                  </div>
                  <p className="text-sm font-medium opacity-75 mt-0.5">
                    {exp.company}
                    {exp.location ? ` · ${exp.location}` : ""}
                  </p>
                  {exp.description && (
                    <p className="mt-2 text-sm leading-relaxed opacity-75">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {visEdu.length > 0 && (
        <section aria-labelledby="edu-heading" className="py-10 border-b border-current/10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <h2
                id="edu-heading"
                className="text-xs font-semibold uppercase tracking-[0.16em] opacity-55"
              >
                Education
              </h2>
            </div>

            <div className="md:col-span-8 space-y-5">
              {visEdu.map((edu) => (
                <div key={edu.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold">{edu.degree}</h3>
                    {(edu.startYear || edu.endYear) && (
                      <span className="text-xs font-mono opacity-55">
                        {[edu.startYear, edu.endYear].filter(Boolean).join(" — ")}
                      </span>
                    )}
                  </div>
                  <p className="text-sm opacity-75 mt-0.5">
                    {edu.institution}
                    {edu.fieldOfStudy ? ` · ${edu.fieldOfStudy}` : ""}
                  </p>
                  {edu.description && (
                    <p className="mt-1.5 text-sm opacity-70">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {visAch.length > 0 && (
        <section aria-labelledby="ach-heading" className="py-10 border-b border-current/10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <h2
                id="ach-heading"
                className="text-xs font-semibold uppercase tracking-[0.16em] opacity-55"
              >
                Honors & Credentials
              </h2>
            </div>

            <div className="md:col-span-8 space-y-4">
              {visAch.map((item) => (
                <div
                  key={item.id}
                  className={`border p-4 ${
                    isDark ? "border-zinc-800 bg-zinc-900/30" : "border-zinc-200 bg-white"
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
                        <p className="text-xs opacity-70 mt-0.5">{item.issuer}</p>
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
                    <p className="mt-2 text-xs leading-relaxed opacity-75">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {visSkills.length > 0 && (
        <section aria-labelledby="skills-heading" className="py-10 border-b border-current/10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <h2
                id="skills-heading"
                className="text-xs font-semibold uppercase tracking-[0.16em] opacity-55"
              >
                Expertise
              </h2>
            </div>

            <div className="md:col-span-8 flex flex-wrap gap-2">
              {visSkills.map((skill) => (
                <div
                  key={skill.id}
                  className={`border px-3 py-1.5 text-sm ${
                    isDark
                      ? "border-zinc-800 bg-zinc-900/40"
                      : "border-zinc-200 bg-white"
                  }`}
                >
                  <span className="font-medium">{skill.name}</span>
                  {skill.category && (
                    <span className="ml-2 text-xs opacity-50">{skill.category}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
