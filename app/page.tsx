export default function Page() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="col-span-2 rounded-lg border border-border bg-card p-4 shadow-soft">
        <h2 className="font-semibold mb-2">Dashboard</h2>
        <p className="text-sm text-slate-600">
          Quick overview of your forms, leads, and performance.
        </p>
      </div>
      <div className="rounded-lg border border-border bg-card p-4 shadow-soft">
        <h3 className="font-semibold mb-2">Getting Started</h3>
        <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
          <li>Open the Form Builder to create your lead form</li>
          <li>Connect integrations in Integrations</li>
          <li>Review submissions in Collected Leads</li>
        </ul>
      </div>
    </div>
  );
}
