"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { getAllItems } from "@/lib/data";
import { applyFilters, computeKpis } from "@/lib/report";
import { useReportFilters } from "./report-filters";
import { eur } from "@/lib/utils";
import { Hash, FolderOpen, FolderCheck, Euro } from "lucide-react";

type KpiConfigItem = {
  key: "total" | "open" | "closed" | "amountTotal";
  label: string;
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  color: string;
  isCurrency?: boolean;
};

const kpiConfig: KpiConfigItem[] = [
  { key: "total",       label: "Total registros", icon: Hash,        color: "#F54C49" },
  { key: "open",        label: "Abiertas",         icon: FolderOpen,  color: "#CA605E" },
  { key: "closed",      label: "Cerradas",         icon: FolderCheck, color: "#A06065" },
  { key: "amountTotal", label: "Importe total",    icon: Euro,        color: "#4B3F3E", isCurrency: true },
];

export function KpiCards() {
  const { filters } = useReportFilters();
  const items = React.useMemo(() => applyFilters(getAllItems(), filters), [filters]);
  const kpi = React.useMemo(() => computeKpis(items), [items]);

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {kpiConfig.map(({ key, label, icon: Icon, color, isCurrency }) => (
        <Card key={key} className="relative overflow-hidden" style={{ borderTop: `3px solid ${color}` }}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#755E5E" }}>{label}</span>
              <div className="flex items-center justify-center rounded-lg" style={{ width: 32, height: 32, backgroundColor: `${color}18` }}>
                <Icon size={15} style={{ color }} />
              </div>
            </div>
            <div className="text-2xl font-bold tracking-tight" style={{ color: "#332222" }}>
              {isCurrency ? eur(kpi[key] as number) : kpi[key]}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
