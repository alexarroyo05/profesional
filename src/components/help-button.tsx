"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { HelpCircle } from "lucide-react";

const HELP: Record<string, { title: string; body: string }> = {
  home: {
    title: "Ayuda: Inicio",
    body: "Desde el panel de inicio puedes acceder a todas las secciones de la aplicación.\n\n• Listado: consulta y gestiona las incidencias registradas.\n• Informe: filtra datos y visualiza métricas clave.\n• Ayuda: accede al manual completo y documentación.\n\nLa barra lateral izquierda es tu navegación principal. La topbar agrupa las acciones globales.",
  },
  listado: {
    title: "Ayuda: Listado de incidencias",
    body: "Esta pantalla muestra todas las incidencias ordenadas por fecha.\n\n• Haz clic en 'Ver detalle' para ver la información completa de una incidencia.\n• El badge indica si está Abierta (rojo) o Cerrada (gris).\n• Usa el menú 'Acciones' en la topbar para crear nuevas incidencias, exportar o sincronizar.",
  },
  detalle: {
    title: "Ayuda: Detalle de incidencia",
    body: "Vista completa de una incidencia individual.\n\n• Categoría: tipo de incidencia (Hardware, Software, Red, Otros).\n• Responsable: técnico asignado.\n• Importe: coste asociado a la resolución.\n• Notas: descripción y observaciones.\n\nUsa 'Volver al listado' para regresar.",
  },
  informe: {
    title: "Ayuda: Informes",
    body: "Herramienta de análisis con filtros interactivos.\n\n• Filtros disponibles: Estado, Categoría, Responsable, rango de fechas.\n• KPIs: total de registros, abiertas, cerradas e importe total.\n• El gráfico agrupa las incidencias por categoría.\n• La tabla inferior muestra los registros filtrados con enlace al detalle.",
  },
  ayuda: {
    title: "Ayuda: Centro de ayuda",
    body: "Aquí encontrarás toda la documentación de la aplicación.\n\n• Manual HTML: guía completa de uso en formato navegable.\n• Ayuda contextual: cada pantalla tiene su propio botón '?' con información específica.\n• Para instalar en Android, consulta la sección de instalación del manual.",
  },
};

export function HelpButton({ helpKey }: { helpKey: string }) {
  const content = HELP[helpKey] ?? { title: "Ayuda", body: "No hay ayuda definida para esta pantalla." };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 text-xs font-bold"
          style={{ borderColor: "#CA605E", color: "#CA605E" }}
          title="Ayuda contextual"
        >
          <HelpCircle size={14} />
          Ayuda
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle style={{ color: "#332222" }}>{content.title}</DialogTitle>
        </DialogHeader>
        <div className="text-sm whitespace-pre-wrap leading-relaxed" style={{ color: "#4B3F3E" }}>
          {content.body}
        </div>
      </DialogContent>
    </Dialog>
  );
}
