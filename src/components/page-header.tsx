import { HelpButton } from "@/components/help-button";

export function PageHeader({
  title,
  description,
  helpKey,
}: {
  title: string;
  description?: string;
  helpKey: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 pb-2" style={{ borderBottom: "2px solid #F54C49", marginBottom: "1.5rem" }}>
      <div className="min-w-0">
        <p className="overline mb-1">IT Manager Pro</p>
        <h1 className="text-2xl font-bold tracking-tight" style={{ color: "#332222" }}>{title}</h1>
        {description && (
          <p className="text-sm mt-1" style={{ color: "#755E5E" }}>{description}</p>
        )}
      </div>
      <HelpButton helpKey={helpKey} />
    </div>
  );
}
