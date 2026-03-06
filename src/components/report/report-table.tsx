"use client";

import * as React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { getAllItems } from "@/lib/data";
import { applyFilters } from "@/lib/report";
import { useReportFilters } from "./report-filters";
import { eur } from "@/lib/utils";

export function ReportTable() {
  const { filters } = useReportFilters();
  const items = React.useMemo(() => applyFilters(getAllItems(), filters), [filters]);

  return (
    <Card style={{ borderTop: "3px solid #4B3F3E" }}>
      <CardHeader className="flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-bold" style={{ color: "#332222" }}>Registros filtrados</CardTitle>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: "#F54C49", color: "#fff" }}>
          {items.length} resultados
        </span>
      </CardHeader>
      <CardContent className="p-0">
        {items.length === 0 ? (
          <div className="py-12 text-center text-sm" style={{ color: "#755E5E" }}>Sin resultados para los filtros seleccionados</div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow style={{ backgroundColor: "#f7f4f3" }}>
                <TableHead>ID</TableHead>
                <TableHead>Título</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Responsable</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Importe</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((it) => (
                <TableRow key={it.id} className="hover:bg-[#faf6f5]">
                  <TableCell className="font-bold">
                    <Link className="hover:underline" href={`/detalle/${it.id}`} style={{ color: "#F54C49" }}>{it.id}</Link>
                  </TableCell>
                  <TableCell className="max-w-[220px] truncate font-medium" style={{ color: "#332222" }}>{it.title}</TableCell>
                  <TableCell>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{ backgroundColor: "#f0e8e7", color: "#A06065" }}>
                      {it.category}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm" style={{ color: "#4B3F3E" }}>{it.owner}</TableCell>
                  <TableCell className="text-sm" style={{ color: "#755E5E" }}>{new Date(it.date).toLocaleDateString("es-ES")}</TableCell>
                  <TableCell>
                    <Badge variant={it.status === "open" ? "default" : "secondary"}>
                      {it.status === "open" ? "Abierta" : "Cerrada"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold" style={{ color: "#332222" }}>{eur(it.amount)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
