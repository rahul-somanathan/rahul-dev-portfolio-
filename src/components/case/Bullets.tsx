export default function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-5 space-y-2 marker:text-muted">
      {items.map((x, i) => <li key={i} className="text-sm md:text-base">{x}</li>)}
    </ul>
  );
}
