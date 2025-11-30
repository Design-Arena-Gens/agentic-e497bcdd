"use client";
import { DndContext } from "@dnd-kit/core";
import FieldsPanel from "@/components/builder/FieldsPanel";
import FormPreview from "@/components/builder/FormPreview";
import SettingsPanel from "@/components/builder/SettingsPanel";
import { useBuilderStore } from "@/lib/builderStore";

export default function Page() {
  const settings = useBuilderStore((s) => s.settings);
  return (
    <div className="grid gap-4 md:grid-cols-12">
      <div className="md:col-span-3 rounded-lg border border-border bg-card p-4 shadow-soft">
        <FieldsPanel />
      </div>
      <div className="md:col-span-6 rounded-lg border border-border bg-card p-4 shadow-soft">
        <FormPreview />
        <div className="pt-4">
          <button
            className="px-4 py-2 rounded-md text-white"
            style={{ backgroundColor: settings.themeColor }}
            type="button"
          >
            {settings.submitButtonText}
          </button>
        </div>
      </div>
      <div className="md:col-span-3 rounded-lg border border-border bg-card p-4 shadow-soft">
        <SettingsPanel />
      </div>
    </div>
  );
}
