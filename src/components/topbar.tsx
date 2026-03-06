"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, RefreshCw, ChevronDown, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const breadcrumbs: Record<string, string> = {
  "/": "Inicio",
  "/listado": "Listado de incidencias",
  "/informe": "Informes y análisis",
  "/ayuda": "Centro de ayuda",
};

export function Topbar() {
  const pathname = usePathname();
  const label = breadcrumbs[pathname] ?? pathname.replace("/", "");

  return (
    <header
      className="sticky top-0 z-10 flex items-center justify-between px-6"
      style={{
        height: 56,
        backgroundColor: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid #e8e0df",
      }}
    >
      {/* Breadcrumb / page title */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#F54C49" }}>
          IT Manager
        </span>
        <span style={{ color: "#755E5E" }}>›</span>
        <span className="text-sm font-medium" style={{ color: "#332222" }}>{label}</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Quick link to informe */}
        <Button
          asChild
          variant="outline"
          size="sm"
          className="hidden sm:flex text-xs font-semibold"
          style={{ borderColor: "#CA605E", color: "#CA605E" }}
        >
          <Link href="/informe">Ver informe</Link>
        </Button>

        {/* Notification bell (decorative) */}
        <button
          className="relative flex items-center justify-center rounded-lg transition-colors"
          style={{ width: 34, height: 34 }}
          title="Notificaciones"
          onClick={() => alert("Sin notificaciones pendientes.")}
        >
          <Bell size={16} style={{ color: "#755E5E" }} />
        </button>

        {/* Actions dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              size="sm"
              className="text-xs font-bold gap-1"
              style={{ backgroundColor: "#F54C49", color: "#fff" }}
            >
              Acciones <ChevronDown size={12} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem onClick={() => alert("Nueva incidencia (placeholder)")}>
              Nueva incidencia
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => alert("Exportar (placeholder)")}>
              <Download size={14} className="mr-2" /> Exportar
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => alert("Sincronizar (placeholder)")}>
              <RefreshCw size={14} className="mr-2" /> Sincronizar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
