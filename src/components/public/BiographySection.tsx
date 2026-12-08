import type { Biography } from "@prisma/client";
import { parseStringArray } from "@/lib/utils";

interface BiographySectionProps {
  biography: Biography | null;
  isDark: boolean;
}

export function BiographySection({ biography, isDark }: BiographySectionProps) {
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
    <section aria-labelledby="bio-heading" className="py-10 border-b border-current/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <h2
            id="bio-heading"
            className="text-xs font-semibold uppercase tracking-[0.16em] opacity-55"
          >
            Biography
          </h2>
          {biography.shortBio && (
            <p className="mt-3 text-sm leading-relaxed opacity-80">
              {biography.shortBio}
            </p>
          )}
        </div>

        <div className="md:col-span-8 space-y-6">
          {biography.detailedBio && (
            <div className="space-y-4 text-sm sm:text-base leading-relaxed opacity-90 whitespace-pre-line">
              {biography.detailedBio}
            </div>
          )}

          {metadataItems.length > 0 && (
            <dl
              className={`grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-t pt-6 ${
                isDark ? "border-zinc-800" : "border-zinc-200"
              }`}
            >
              {metadataItems.map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] font-medium uppercase tracking-wider opacity-50">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {interests.length > 0 && (
            <div className="pt-2">
              <p className="text-[11px] font-medium uppercase tracking-wider opacity-50 mb-2.5">
                Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className={`border px-2.5 py-1 text-xs font-medium ${
                      isDark
                        ? "border-zinc-800 bg-zinc-900/60 text-zinc-300"
                        : "border-zinc-200 bg-white text-zinc-700"
                    }`}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
