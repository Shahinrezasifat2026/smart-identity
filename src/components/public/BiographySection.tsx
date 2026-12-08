import type { Biography } from "@prisma/client";
import { parseStringArray } from "@/lib/utils";

interface BiographySectionProps {
  biography: Biography | null;
  isDark: boolean;
  accentColor?: string;
}

export function BiographySection({
  biography,
  isDark,
  accentColor = "#0F3D6E",
}: BiographySectionProps) {
  if (!biography) return null;

  const languages = parseStringArray(biography.languages);
  const interests = parseStringArray(biography.interests);
  const metadataItems: Array<{ label: string; value: string }> = [];

  if (biography.nickname) metadataItems.push({ label: "Known As", value: biography.nickname });
  if (biography.profession) metadataItems.push({ label: "Profession", value: biography.profession });
  if (biography.organization)
    metadataItems.push({ label: "Organization", value: biography.organization });
  if (biography.designation)
    metadataItems.push({ label: "Designation", value: biography.designation });
  if (biography.educationSummary)
    metadataItems.push({ label: "Education", value: biography.educationSummary });
  if (biography.currentAddress)
    metadataItems.push({ label: "Current Location", value: biography.currentAddress });
  if (biography.permanentAddress)
    metadataItems.push({ label: "Permanent Address", value: biography.permanentAddress });
  if (biography.nationality)
    metadataItems.push({ label: "Nationality", value: biography.nationality });
  if (biography.dateOfBirth)
    metadataItems.push({ label: "Date of Birth", value: biography.dateOfBirth });
  if (languages.length > 0)
    metadataItems.push({ label: "Languages", value: languages.join(", ") });

  const hasNarrative = Boolean(biography.shortBio || biography.detailedBio);
  if (!hasNarrative && metadataItems.length === 0 && interests.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="bio-heading" className="space-y-5">
      <div className="flex items-center gap-3">
        <span
          className="h-[2px] w-5 inline-block rounded-full"
          style={{ backgroundColor: accentColor }}
        />
        <h2
          id="bio-heading"
          className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-70"
        >
          Biography
        </h2>
      </div>

      {biography.shortBio && (
        <p className="text-sm sm:text-base font-medium leading-relaxed opacity-90">
          {biography.shortBio}
        </p>
      )}

      {biography.detailedBio && (
        <div className="space-y-3 text-sm leading-relaxed opacity-75 whitespace-pre-line">
          {biography.detailedBio}
        </div>
      )}

      {metadataItems.length > 0 && (
        <dl
          className={`grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-t pt-5 ${
            isDark ? "border-white/10" : "border-slate-900/[0.06]"
          }`}
        >
          {metadataItems.map((item) => (
            <div key={item.label}>
              <dt className="text-[10px] font-semibold uppercase tracking-wider opacity-50">
                {item.label}
              </dt>
              <dd className="mt-0.5 text-sm font-medium">{item.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {interests.length > 0 && (
        <div className="pt-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider opacity-50 mb-2.5">
            Interests
          </p>
          <div className="flex flex-wrap gap-2">
            {interests.map((interest) => (
              <span
                key={interest}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  isDark
                    ? "border-white/10 bg-white/[0.05] text-zinc-300"
                    : "border-slate-200/80 bg-white/80 text-slate-700"
                }`}
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
