"use client";

import { Button } from "@/components/ui/button";
import { ItemStatus } from "@/lib/data";

export function DetalleActions({ status }: { status: ItemStatus }) {
  return (
    <div className="flex gap-3 mt-6 pt-5" style={{ borderTop: "1px solid #e8e0df" }}>
      <Button onClick={() => alert("Cambiar estado (placeholder)")}>
        {status === "open" ? "Marcar como cerrada" : "Reabrir incidencia"}
      </Button>
      <Button variant="secondary" onClick={() => alert("Exportar (placeholder)")}>
        Exportar PDF
      </Button>
    </div>
  );
}
