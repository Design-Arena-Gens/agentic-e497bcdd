"use client";
import { useDraggable } from "@dnd-kit/core";
import { CSSProperties } from "react";
import { useBuilderStore } from "@/lib/builderStore";

type PaletteItem = {
  id: string;
  label: string;
  type:
    | "text"
    | "email"
    | "phone"
    | "textarea"
    | "number"
    | "select";
  presetLabel?: string;
};

const ITEMS: PaletteItem[] = [
  { id: "full-name", label: "Full Name", type: "text", presetLabel: "Full Name" },
  { id: "first-name", label: "First Name", type: "text", presetLabel: "First Name" },
  { id: "last-name", label: "Last Name", type: "text", presetLabel: "Last Name" },
  { id: "phone", label: "Phone", type: "phone", presetLabel: "Phone" },
  { id: "email", label: "Email", type: "email", presetLabel: "Email" },
  { id: "full-address", label: "Full Address", type: "textarea", presetLabel: "Full Address" },
  { id: "state", label: "State/Province", type: "text", presetLabel: "State/Province" },
  { id: "city", label: "City/Town", type: "text", presetLabel: "City/Town" },
  { id: "postal", label: "Postal Code", type: "text", presetLabel: "Postal Code" },
  { id: "product", label: "Product", type: "text", presetLabel: "Product" },
  { id: "variant", label: "Variant", type: "text", presetLabel: "Variant" },
  { id: "quantity", label: "Quantity", type: "number", presetLabel: "Quantity" },
  { id: "notes", label: "Notes/Instructions", type: "textarea", presetLabel: "Notes/Instructions" },
  { id: "payment", label: "Payment Method", type: "select", presetLabel: "Payment Method" }
];

function DraggableItem({ id, label, type, presetLabel }: PaletteItem) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    data: { palette: true, type, presetLabel }
  });
  const style: CSSProperties | undefined = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;
  const add = useBuilderStore((s) => s.addFieldFromPalette);
  return (
    <button
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className="w-full text-left border border-border rounded-md px-3 py-2 text-sm bg-white hover:bg-muted active:opacity-80"
      onDoubleClick={() => add(type as any, presetLabel)}
      aria-label={`Drag ${label}`}
      type="button"
    >
      {label}
    </button>
  );
}

export default function FieldsPanel() {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold">Fields</h3>
      <div className="grid gap-2">
        {ITEMS.map((i) => (
          <DraggableItem key={i.id} {...i} />
        ))}
      </div>
      <p className="text-xs text-slate-500">
        Tip: Double-click to add quickly. Drag to the preview to place.
      </p>
    </div>
  );
}
