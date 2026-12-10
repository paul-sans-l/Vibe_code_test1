export default function DemoNotice({ envVar }) {
  return (
    <p className="notice">
      Showing demo data. Add <code>{envVar}</code> to your <code>.env</code> file for live results.
    </p>
  );
}
