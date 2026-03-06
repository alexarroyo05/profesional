import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { getAllItems } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User, Tag } from "lucide-react";
import { eur } from "@/lib/utils";

export default function ListadoPage() {
  const items = getAllItems();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Listado de incidencias"
        description={`${items.length} incidencias registradas · ordenadas por fecha`}
        helpKey="listado"
      />

      <div className="grid gap-3">
        {items.map((it) => (
          <Card
            key={it.id}
            className="transition-all hover:shadow-md"
            style={{ borderLeft: `4px solid ${it.status === "open" ? "#F54C49" : "#755E5E"}` }}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold" style={{ color: "#F54C49" }}>#{it.id}</span>
                    <Badge variant={it.status === "open" ? "default" : "secondary"}>
                      {it.status === "open" ? "Abierta" : "Cerrada"}
                    </Badge>
                  </div>
                  <div className="font-semibold truncate mb-2" style={{ color: "#332222" }}>{it.title}</div>
                  <div className="flex flex-wrap gap-3 text-xs" style={{ color: "#755E5E" }}>
                    <span className="flex items-center gap-1"><Tag size={11} />{it.category}</span>
                    <span className="flex items-center gap-1"><User size={11} />{it.owner}</span>
                    <span className="flex items-center gap-1"><Calendar size={11} />{new Date(it.date).toLocaleDateString("es-ES")}</span>
                    {it.amount > 0 && <span className="font-semibold" style={{ color: "#4B3F3E" }}>{eur(it.amount)}</span>}
                  </div>
                </div>
                <Button asChild variant="secondary" size="sm" className="shrink-0 gap-1">
                  <Link href={`/detalle/${it.id}`}>
                    Ver <ArrowRight size={12} />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
