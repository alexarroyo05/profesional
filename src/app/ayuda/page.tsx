import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Smartphone, Settings, ExternalLink, HelpCircle } from "lucide-react";

const sections = [
  {
    icon: BookOpen,
    title: "Manual de usuario",
    description: "Guía completa de uso de la aplicación en formato HTML navegable.",
    action: { label: "Abrir manual", href: "/help/manual.html", external: true },
    color: "#F54C49",
  },
  {
    icon: HelpCircle,
    title: "Ayuda contextual",
    description: "Cada pantalla dispone de un botón de ayuda '?' con información específica sobre esa sección.",
    color: "#CA605E",
  },
  {
    icon: Smartphone,
    title: "Instalación Android",
    description: "Descarga e instala la APK en tu dispositivo Android. Requiere activar 'Fuentes desconocidas' en Ajustes > Seguridad.",
    color: "#A06065",
  },
  {
    icon: Settings,
    title: "Configuración básica",
    description: "La aplicación no requiere configuración adicional. Los datos se cargan automáticamente al iniciar.",
    color: "#4B3F3E",
  },
];

export default function AyudaPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Centro de ayuda"
        description="Documentación, manual de usuario e instrucciones de instalación Android."
        helpKey="ayuda"
      />

      <div className="grid gap-4 md:grid-cols-2">
        {sections.map(({ icon: Icon, title, description, action, color }) => (
          <Card key={title} style={{ borderTop: `3px solid ${color}` }}>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center rounded-lg" style={{ width: 36, height: 36, backgroundColor: `${color}18` }}>
                  <Icon size={16} style={{ color }} />
                </div>
                <CardTitle className="text-base" style={{ color: "#332222" }}>{title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm leading-relaxed" style={{ color: "#4B3F3E" }}>{description}</p>
              {action && (
                <Button asChild variant="secondary" size="sm" className="gap-1.5 text-xs">
                  <a href={action.href} target="_blank" rel="noreferrer">
                    {action.label} <ExternalLink size={11} />
                  </a>
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Flow section */}
      <Card style={{ backgroundColor: "#332222", border: "none" }}>
        <CardContent className="p-6">
          <p className="overline mb-4" style={{ color: "#F54C49" }}>Flujo de uso recomendado</p>
          <div className="flex flex-wrap gap-3 items-center text-sm" style={{ color: "#A06065" }}>
            {["1. Inicio → resumen KPI", "2. Listado → explorar incidencias", "3. Detalle → ver/gestionar", "4. Informe → filtrar y analizar"].map((step, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className="font-semibold" style={{ color: "#ffffff" }}>{step}</span>
                {i < 3 && <span style={{ color: "#755E5E" }}>›</span>}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
