"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Education, Experience, Skill } from "@prisma/client";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import {
  deleteEducationAction,
  deleteExperienceAction,
  deleteSkillAction,
  upsertEducationAction,
  upsertExperienceAction,
  upsertSkillAction,
} from "@/actions/professional";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/admin/AdminToast";

interface ExperienceManagerProps {
  profileId: string;
  experiences: Experience[];
  educations: Education[];
  skills: Skill[];
}

export function ExperienceManager({
  profileId,
  experiences,
  educations,
  skills,
}: ExperienceManagerProps) {
  const router = useRouter();
  const { notify } = useToast();
  const [tab, setTab] = useState<"experience" | "education" | "skills">("experience");

  const [editExp, setEditExp] = useState<Partial<Experience> | null>(null);
  const [editEdu, setEditEdu] = useState<Partial<Education> | null>(null);
  const [editSkill, setEditSkill] = useState<Partial<Skill> | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: "experience" | "education" | "skill";
    id: string;
    label: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSaveExp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editExp) return;
    setSaving(true);
    try {
      const res = await upsertExperienceAction(profileId, editExp);
      notify(res.ok ? "success" : "error", res.message);
      if (res.ok) {
        setEditExp(null);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSaveEdu = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editEdu) return;
    setSaving(true);
    try {
      const res = await upsertEducationAction(profileId, editEdu);
      notify(res.ok ? "success" : "error", res.message);
      if (res.ok) {
        setEditEdu(null);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editSkill) return;
    setSaving(true);
    try {
      const res = await upsertSkillAction(profileId, editSkill);
      notify(res.ok ? "success" : "error", res.message);
      if (res.ok) {
        setEditSkill(null);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      const res =
        deleteTarget.kind === "experience"
          ? await deleteExperienceAction(profileId, deleteTarget.id)
          : deleteTarget.kind === "education"
          ? await deleteEducationAction(profileId, deleteTarget.id)
          : await deleteSkillAction(profileId, deleteTarget.id);
      notify(res.ok ? "success" : "error", res.message);
      setDeleteTarget(null);
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Experience, Education & Skills
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Manage career timeline, academic degrees, and core competencies.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (tab === "experience") {
              setEditExp({
                company: "",
                role: "",
                location: "",
                startDate: "",
                endDate: "",
                isCurrent: false,
                description: "",
                isVisible: true,
                sortOrder: experiences.length,
              });
            } else if (tab === "education") {
              setEditEdu({
                institution: "",
                degree: "",
                fieldOfStudy: "",
                startYear: "",
                endYear: "",
                description: "",
                isVisible: true,
                sortOrder: educations.length,
              });
            } else {
              setEditSkill({
                name: "",
                category: "",
                isVisible: true,
                sortOrder: skills.length,
              });
            }
          }}
          className="inline-flex items-center gap-2 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
        >
          <Plus className="w-4 h-4" />
          Add {tab === "experience" ? "Experience" : tab === "education" ? "Education" : "Skill"}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-zinc-200 gap-6 text-sm">
        {(["experience", "education", "skills"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`pb-3 font-medium capitalize border-b-2 transition-colors ${
              tab === t
                ? "border-zinc-950 text-zinc-950"
                : "border-transparent text-zinc-500 hover:text-zinc-900"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Lists */}
      {tab === "experience" && (
        <div className="border border-zinc-200 bg-white divide-y divide-zinc-200">
          {experiences.length === 0 ? (
            <p className="p-8 text-center text-sm text-zinc-500">
              No work experience entries yet.
            </p>
          ) : (
            experiences.map((exp) => (
              <div
                key={exp.id}
                className="p-4 flex items-start justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-semibold text-zinc-950">
                    {exp.role}
                  </p>
                  <p className="text-xs text-zinc-600 mt-0.5">
                    {exp.company} · {exp.startDate} —{" "}
                    {exp.isCurrent ? "Present" : exp.endDate || ""}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditExp(exp)}
                    className="p-2 border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDeleteTarget({
                        kind: "experience",
                        id: exp.id,
                        label: exp.role,
                      })
                    }
                    className="p-2 border border-zinc-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "education" && (
        <div className="border border-zinc-200 bg-white divide-y divide-zinc-200">
          {educations.length === 0 ? (
            <p className="p-8 text-center text-sm text-zinc-500">
              No education entries yet.
            </p>
          ) : (
            educations.map((edu) => (
              <div
                key={edu.id}
                className="p-4 flex items-start justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-semibold text-zinc-950">
                    {edu.degree}
                  </p>
                  <p className="text-xs text-zinc-600 mt-0.5">
                    {edu.institution}
                    {edu.fieldOfStudy ? ` · ${edu.fieldOfStudy}` : ""}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditEdu(edu)}
                    className="p-2 border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDeleteTarget({
                        kind: "education",
                        id: edu.id,
                        label: edu.degree,
                      })
                    }
                    className="p-2 border border-zinc-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "skills" && (
        <div className="border border-zinc-200 bg-white divide-y divide-zinc-200">
          {skills.length === 0 ? (
            <p className="p-8 text-center text-sm text-zinc-500">
              No skills added yet.
            </p>
          ) : (
            skills.map((skill) => (
              <div
                key={skill.id}
                className="p-4 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-medium text-zinc-950">
                    {skill.name}
                  </p>
                  {skill.category && (
                    <p className="text-xs text-zinc-500">{skill.category}</p>
                  )}
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditSkill(skill)}
                    className="p-2 border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDeleteTarget({
                        kind: "skill",
                        id: skill.id,
                        label: skill.name,
                      })
                    }
                    className="p-2 border border-zinc-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Experience Modal */}
      {editExp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSaveExp}
            className="w-full max-w-lg border border-zinc-200 bg-white p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <h2 className="text-base font-semibold">
                {editExp.id ? "Edit Experience" : "Add Experience"}
              </h2>
              <button type="button" onClick={() => setEditExp(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Role / Position *
                </label>
                <input
                  required
                  value={editExp.role || ""}
                  onChange={(e) => setEditExp({ ...editExp, role: e.target.value })}
                  className="w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Company / Organization *
                </label>
                <input
                  required
                  value={editExp.company || ""}
                  onChange={(e) =>
                    setEditExp({ ...editExp, company: e.target.value })
                  }
                  className="w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Start Date *
                </label>
                <input
                  required
                  value={editExp.startDate || ""}
                  onChange={(e) =>
                    setEditExp({ ...editExp, startDate: e.target.value })
                  }
                  placeholder="2020"
                  className="w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  End Date
                </label>
                <input
                  disabled={editExp.isCurrent}
                  value={editExp.endDate || ""}
                  onChange={(e) =>
                    setEditExp({ ...editExp, endDate: e.target.value })
                  }
                  placeholder="2024"
                  className="w-full border border-zinc-300 px-3 py-2 text-sm disabled:bg-zinc-100"
                />
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={editExp.isCurrent ?? false}
                onChange={(e) =>
                  setEditExp({ ...editExp, isCurrent: e.target.checked })
                }
                className="h-4 w-4 accent-zinc-950"
              />
              <span>Currently working here</span>
            </label>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={editExp.description || ""}
                onChange={(e) =>
                  setEditExp({ ...editExp, description: e.target.value })
                }
                className="w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => setEditExp(null)}
                className="border border-zinc-300 px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="bg-zinc-950 px-4 py-2 text-sm text-white"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Education Modal */}
      {editEdu && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSaveEdu}
            className="w-full max-w-lg border border-zinc-200 bg-white p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <h2 className="text-base font-semibold">
                {editEdu.id ? "Edit Education" : "Add Education"}
              </h2>
              <button type="button" onClick={() => setEditEdu(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Institution *
              </label>
              <input
                required
                value={editEdu.institution || ""}
                onChange={(e) =>
                  setEditEdu({ ...editEdu, institution: e.target.value })
                }
                className="w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Degree *
                </label>
                <input
                  required
                  value={editEdu.degree || ""}
                  onChange={(e) =>
                    setEditEdu({ ...editEdu, degree: e.target.value })
                  }
                  className="w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Field of Study
                </label>
                <input
                  value={editEdu.fieldOfStudy || ""}
                  onChange={(e) =>
                    setEditEdu({ ...editEdu, fieldOfStudy: e.target.value })
                  }
                  className="w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Start Year
                </label>
                <input
                  value={editEdu.startYear || ""}
                  onChange={(e) =>
                    setEditEdu({ ...editEdu, startYear: e.target.value })
                  }
                  className="w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  End Year
                </label>
                <input
                  value={editEdu.endYear || ""}
                  onChange={(e) =>
                    setEditEdu({ ...editEdu, endYear: e.target.value })
                  }
                  className="w-full border border-zinc-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => setEditEdu(null)}
                className="border border-zinc-300 px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="bg-zinc-950 px-4 py-2 text-sm text-white"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Skill Modal */}
      {editSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSaveSkill}
            className="w-full max-w-md border border-zinc-200 bg-white p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
              <h2 className="text-base font-semibold">
                {editSkill.id ? "Edit Skill" : "Add Skill"}
              </h2>
              <button type="button" onClick={() => setEditSkill(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Skill Name *
              </label>
              <input
                required
                value={editSkill.name || ""}
                onChange={(e) =>
                  setEditSkill({ ...editSkill, name: e.target.value })
                }
                className="w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1">
                Category (Optional)
              </label>
              <input
                value={editSkill.category || ""}
                onChange={(e) =>
                  setEditSkill({ ...editSkill, category: e.target.value })
                }
                className="w-full border border-zinc-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => setEditSkill(null)}
                className="border border-zinc-300 px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="bg-zinc-950 px-4 py-2 text-sm text-white"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Confirm Deletion"
        description={`Delete "${deleteTarget?.label}"?`}
        isLoading={saving}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
