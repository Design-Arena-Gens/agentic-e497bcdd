export default function Page() {
  return (
    <section className="rounded-lg border border-border bg-card p-4 shadow-soft">
      <h2 className="font-semibold mb-2">Pricing</h2>
      <ul className="grid md:grid-cols-3 gap-4">
        <li className="border border-border rounded-lg p-4">
          <h3 className="font-semibold">Starter</h3>
          <p className="text-sm text-slate-600">$0/month</p>
        </li>
        <li className="border border-border rounded-lg p-4">
          <h3 className="font-semibold">Pro</h3>
          <p className="text-sm text-slate-600">$29/month</p>
        </li>
        <li className="border border-border rounded-lg p-4">
          <h3 className="font-semibold">Business</h3>
          <p className="text-sm text-slate-600">$99/month</p>
        </li>
      </ul>
    </section>
  );
}
