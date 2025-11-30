"use client";
import { useBuilderStore } from "@/lib/builderStore";
import { useState } from "react";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1">
      <span className="text-xs text-slate-600">{label}</span>
      {children}
    </label>
  );
}

function Tabs({
  tabs,
  value,
  onChange
}: {
  tabs: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="border-b border-border mb-3 flex gap-2">
      {tabs.map((t) => (
        <button
          key={t}
          className={
            "px-3 py-2 text-sm border-b-2 " +
            (value === t ? "border-primary text-foreground" : "border-transparent text-slate-600")
          }
          onClick={() => onChange(t)}
          type="button"
        >
          {t}
        </button>
      ))}
    </div>
  );
}

export default function SettingsPanel() {
  const selectedId = useBuilderStore((s) => s.selectedFieldId);
  const field = useBuilderStore((s) => s.fields.find((f) => f.id === selectedId));
  const updateField = useBuilderStore((s) => s.updateField);
  const settings = useBuilderStore((s) => s.settings);
  const updateSettings = useBuilderStore((s) => s.updateSettings);
  const [tab, setTab] = useState<string>("Design");

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Settings</h3>
      {field ? (
        <div className="rounded-md border border-border p-3">
          <h4 className="font-medium mb-2 text-sm">Field Settings</h4>
          <div className="grid gap-2">
            <Row label="Label">
              <input
                className="border border-border rounded-md px-3 py-2 text-sm"
                value={field.label}
                onChange={(e) => updateField(field.id, { label: e.target.value })}
              />
            </Row>
            <Row label="Placeholder">
              <input
                className="border border-border rounded-md px-3 py-2 text-sm"
                value={field.placeholder ?? ""}
                onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
              />
            </Row>
            <Row label="Required">
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={!!field.required}
                onChange={(e) => updateField(field.id, { required: e.target.checked })}
              />
            </Row>
            {field.type === "select" && (
              <Row label="Options (comma-separated)">
                <input
                  className="border border-border rounded-md px-3 py-2 text-sm"
                  value={(field.options ?? []).join(", ")}
                  onChange={(e) =>
                    updateField(
                      field.id,
                      { options: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) } as any
                    )
                  }
                />
              </Row>
            )}
          </div>
        </div>
      ) : (
        <div className="text-sm text-slate-600">Select a field to edit its settings.</div>
      )}

      <Tabs
        tabs={["Design", "Template", "Marketing", "Thank You Page"]}
        value={tab}
        onChange={setTab}
      />
      {tab === "Design" && (
        <div className="grid gap-2">
          <Row label="Theme Color">
            <input
              type="color"
              className="h-9 w-16 p-0 border border-border rounded-md"
              value={settings.themeColor}
              onChange={(e) => updateSettings({ themeColor: e.target.value })}
            />
          </Row>
          <Row label="Submit Button Text">
            <input
              className="border border-border rounded-md px-3 py-2 text-sm"
              value={settings.submitButtonText}
              onChange={(e) => updateSettings({ submitButtonText: e.target.value })}
            />
          </Row>
        </div>
      )}
      {tab === "Template" && (
        <div className="grid gap-2">
          <Row label="Layout Template">
            <select
              className="border border-border rounded-md px-3 py-2 text-sm"
              value={settings.template}
              onChange={(e) => updateSettings({ template: e.target.value as any })}
            >
              <option value="basic">Basic</option>
              <option value="card">Card</option>
            </select>
          </Row>
        </div>
      )}
      {tab === "Marketing" && (
        <div className="grid gap-2">
          <Row label="Email Opt-in">
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={settings.marketing.enableEmailOptIn}
              onChange={(e) =>
                updateSettings({
                  marketing: { ...settings.marketing, enableEmailOptIn: e.target.checked }
                })
              }
            />
          </Row>
          <Row label="Sync to Integration">
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={settings.marketing.syncToIntegration}
              onChange={(e) =>
                updateSettings({
                  marketing: { ...settings.marketing, syncToIntegration: e.target.checked }
                })
              }
            />
          </Row>
        </div>
      )}
      {tab === "Thank You Page" && (
        <div className="grid gap-2">
          <Row label="Thank You Message">
            <textarea
              className="border border-border rounded-md px-3 py-2 text-sm"
              rows={3}
              value={settings.thankYouMessage}
              onChange={(e) => updateSettings({ thankYouMessage: e.target.value })}
            />
          </Row>
        </div>
      )}
    </div>
  );
}
