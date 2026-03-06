"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
import { getAllItems } from "@/lib/data";
import { applyFilters, groupByCategory } from "@/lib/report";
import { useReportFilters } from "./report-filters";
import { eur } from "@/lib/utils";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border p-3 shadow-lg text-sm" style={{ backgroundColor: "#332222", borderColor: "#4B3F3E", color: "#fff" }}>
      <div className="font-bold mb-2" style={{ color: "#F54C49" }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex gap-3 justify-between">
          <span style={{ color: "#A06065" }}>{p.dataKey === "count" ? "Incidencias" : "Importe"}</span>
          <span className="font-semibold">{p.dataKey === "amount" ? eur(p.value) : p.value}</span>
        </div>
      ))}
    </div>
  );
};

export function ReportChart() {
  const { filters } = useReportFilters();
  const items = React.useMemo(() => applyFilters(getAllItems(), filters), [filters]);
  const data = React.useMemo(() => groupByCategory(items), [items]);

  return (
    <Card style={{ borderTop: "3px solid #CA605E" }}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-bold" style={{ color: "#332222" }}>
          Distribución por categoría
        </CardTitle>
        <p className="text-xs" style={{ color: "#755E5E" }}>Número de incidencias e importe total por categoría</p>
      </CardHeader>
      <CardContent className="h-[300px] pt-2">
        {data.length === 0 ? (
          <div className="h-full flex items-center justify-center text-sm" style={{ color: "#755E5E" }}>
            Sin datos para los filtros seleccionados
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e0df" />
              <XAxis dataKey="category" tick={{ fontSize: 12, fill: "#4B3F3E" }} />
              <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#755E5E" }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#755E5E" }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 12, color: "#4B3F3E" }}
                formatter={(v) => v === "count" ? "Incidencias" : "Importe (€)"}
              />
              <Bar yAxisId="left" dataKey="count" name="count" fill="#F54C49" radius={[4, 4, 0, 0]} />
              <Bar yAxisId="right" dataKey="amount" name="amount" fill="#A06065" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
