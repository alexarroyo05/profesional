import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { getItemById, getAllItems } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Tag, Euro, FileText } from "lucide-react";
import { eur } from "@/lib/utils";
import { DetalleActions } from "@/components/detalle-actions";

export function generateStaticParams() {
  return getAllItems().map((item) => ({ id: item.id }));
}

export default async function DetallePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = getItemById(id);
  if (!item) return notFound();

  const fields = [
    { icon: Tag,      label: "Categoría",   value: item.category },
    { icon: User,     label: "Responsable", value: item.owner },
    { icon: Calendar, label: "Fecha",       value: new Date(item.date).toLocaleDateString("es-ES") },
    { icon: Euro,     label: "Importe",     value: eur(item.amount) },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Detalle de incidencia"
        description={`Referencia #${item.id} · ${item.category}`}
        helpKey="detalle"
      />

      <Button asChild variant="ghost" size="sm" className="gap-1 -mt-2 p-0 h-auto text-xs" style={{ color: "#755E5E" }}>
        <Link href="/listado"><ArrowLeft size={12} /> Volver al listado</Link>
      </Button>

      <Card style={{ borderTop: `4px solid ${item.status === "open" ? "#F54C49" : "#755E5E"}` }}>
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-4 mb-6 pb-5" style={{ borderBottom: "1px solid #e8e0df" }}>
            <div>
              <div className="text-xs font-bold mb-1" style={{ color: "#F54C49" }}>#{item.id}</div>
              <h2 className="text-xl font-bold" style={{ color: "#332222" }}>{item.title}</h2>
            </div>
            <Badge variant={item.status === "open" ? "default" : "secondary"} className="shrink-0">
              {item.status === "open" ? "Abierta" : "Cerrada"}
            </Badge>
          </div>

          <div className="grid gap-4 md:grid-cols-2 mb-6">
            {fields.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: "#f7f4f3" }}>
                <div className="flex items-center justify-center rounded-lg" style={{ width: 32, height: 32, backgroundColor: "#F54C4918" }}>
                  <Icon size={14} style={{ color: "#F54C49" }} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide" style={{ color: "#755E5E" }}>{label}</div>
                  <div className="text-sm font-semibold" style={{ color: "#332222" }}>{value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-lg" style={{ backgroundColor: "#f7f4f3" }}>
            <div className="flex items-center gap-2 mb-2">
              <FileText size={13} style={{ color: "#A06065" }} />
              <span className="text-xs font-bold uppercase tracking-wide" style={{ color: "#755E5E" }}>Notas</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#4B3F3E" }}>{item.notes}</p>
          </div>

          <DetalleActions status={item.status} />
        </CardContent>
      </Card>
    </div>
  );
}
