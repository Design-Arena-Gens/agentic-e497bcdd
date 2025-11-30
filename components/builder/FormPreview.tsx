"use client";
import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
  rectIntersection
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useBuilderStore } from "@/lib/builderStore";
import { Settings2, GripVertical, Trash2 } from "lucide-react";

function SortableField({ id }: { id: string }) {
  const field = useBuilderStore((s) => s.fields.find((f) => f.id === id));
  const setSelected = useBuilderStore((s) => s.setSelectedField);
  const remove = useBuilderStore((s) => s.removeField);
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id
  });
  const style = {
    transform: CSS.Translate.toString(transform),
    transition
  };
  if (!field) return null;
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="border border-border rounded-md p-3 bg-white flex items-start gap-2"
    >
      <button
        className="text-slate-500 hover:text-slate-700 mt-1"
        {...attributes}
        {...listeners}
        aria-label="Drag handle"
      >
        <GripVertical className="h-4 w-4" />
      </button>
      <div className="flex-1 space-y-1">
        <label className="text-sm font-medium">{field.label}</label>
        {field.type === "textarea" ? (
          <textarea
            placeholder={field.placeholder}
            className="w-full border border-border rounded-md px-3 py-2 text-sm"
            rows={3}
            disabled
          />
        ) : field.type === "select" ? (
          <select className="w-full border border-border rounded-md px-3 py-2 text-sm" disabled>
            {(field.options ?? []).map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : (
          <input
            placeholder={field.placeholder}
            className="w-full border border-border rounded-md px-3 py-2 text-sm"
            disabled
          />
        )}
      </div>
      <div className="flex flex-col gap-2">
        <button
          className="text-slate-500 hover:text-slate-800"
          onClick={() => setSelected(id)}
          aria-label="Field settings"
          type="button"
        >
          <Settings2 className="h-4 w-4" />
        </button>
        <button
          className="text-red-500 hover:text-red-700"
          onClick={() => remove(id)}
          aria-label="Remove field"
          type="button"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function FormPreview() {
  const fields = useBuilderStore((s) => s.fields);
  const add = useBuilderStore((s) => s.addFieldFromPalette);
  const move = useBuilderStore((s) => s.moveField);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));
  const ids = fields.map((f) => f.id);

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!active) return;
    const data = active.data?.current as any;
    const fromPalette = data?.palette;
    if (fromPalette) {
      // Adding a new field dropped anywhere over preview list area
      add(data.type, data.presetLabel);
      return;
    }
    // Reorder existing
    if (over && active.id !== over.id) {
      move(String(active.id), String(over.id));
    }
  }

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Form Preview</h3>
      <DndContext onDragEnd={onDragEnd} sensors={sensors} collisionDetection={rectIntersection}>
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          <div className="min-h-[200px] border-2 border-dashed border-border rounded-lg p-3 bg-white space-y-3">
            {fields.length === 0 ? (
              <div className="text-sm text-slate-500">
                Drag fields here to build your form.
              </div>
            ) : (
              fields.map((f) => <SortableField key={f.id} id={f.id} />)
            )}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
