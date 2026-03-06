"use client";

import * as React from "react";
import { eur } from "@/lib/utils";
import { getAllItems, getItemById, type Item } from "@/lib/data";
import { applyFilters, computeKpis, groupByCategory, defaultFilters, getOwners, type ReportFilters } from "@/lib/report";
import {
  Home, List, BarChart2, HelpCircle, Menu, X, ChevronRight,
  ArrowLeft, Tag, User, Calendar, Euro, FileText, Filter,
  Hash, FolderOpen, FolderCheck, AlertCircle, CheckCircle2,
  Download, RefreshCw, Bell, ArrowRight, ExternalLink, BookOpen,
  Smartphone, Settings
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid
} from "recharts";

// ─── BRAND COLOURS ───────────────────────────────────────────────
const C = {
  primary:   "#F54C49",
  secondary: "#CA605E",
  muted:     "#A06065",
  taupe:     "#755E5E",
  mocha:     "#4B3F3E",
  cocoa:     "#332222",
  bg:        "#f7f4f3",
  surface:   "#ffffff",
  border:    "#e8e0df",
};

// ─── TYPES ───────────────────────────────────────────────────────
type Page = "home" | "listado" | "detalle" | "informe" | "ayuda";

// ─── HELP CONTENT ────────────────────────────────────────────────
const HELP: Record<string, { title: string; body: string }> = {
  home:    { title: "Ayuda: Inicio",        body: "Panel principal con resumen de KPIs. Usa la barra lateral o los botones para navegar a cada sección." },
  listado: { title: "Ayuda: Listado",       body: "Lista todas las incidencias. El borde rojo indica abierta, gris indica cerrada. Pulsa 'Ver' para ver el detalle." },
  detalle: { title: "Ayuda: Detalle",       body: "Vista completa de una incidencia. Muestra categoría, responsable, fecha, importe y notas. Usa los botones de acción." },
  informe: { title: "Ayuda: Informe",       body: "Filtra por estado, categoría, responsable y fechas. Los KPIs y el gráfico se actualizan en tiempo real." },
  ayuda:   { title: "Ayuda: Centro ayuda",  body: "Documentación completa, manual de usuario y guía de instalación Android." },
};

// ─── MODAL ───────────────────────────────────────────────────────
function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: C.surface, borderRadius: 14, width: "100%", maxWidth: 460, boxShadow: "0 8px 40px rgba(51,34,34,0.25)", overflow: "hidden" }}>
        <div style={{ background: C.cocoa, padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ color: C.primary, fontWeight: 800, fontSize: 15 }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: C.muted, cursor: "pointer", padding: 4, borderRadius: 6 }}>
            <X size={18} />
          </button>
        </div>
        <div style={{ padding: 20 }}>{children}</div>
      </div>
    </div>
  );
}

// ─── BADGE ───────────────────────────────────────────────────────
function Badge({ open }: { open: boolean }) {
  return (
    <span style={{
      background: open ? C.primary : "#e8e0df",
      color: open ? "#fff" : C.mocha,
      fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 99,
    }}>
      {open ? "Abierta" : "Cerrada"}
    </span>
  );
}

// ─── SIDEBAR ─────────────────────────────────────────────────────
function Sidebar({ page, navigate, open, onClose }: {
  page: Page; navigate: (p: Page) => void; open: boolean; onClose: () => void;
}) {
  const nav = [
    { id: "home"    as Page, label: "Inicio",    icon: Home },
    { id: "listado" as Page, label: "Listado",   icon: List },
    { id: "informe" as Page, label: "Informe",   icon: BarChart2 },
    { id: "ayuda"   as Page, label: "Ayuda",     icon: HelpCircle },
  ];

  const sidebarStyle: React.CSSProperties = {
    position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 100,
    width: 240, background: C.cocoa, display: "flex", flexDirection: "column",
    transition: "transform 0.25s ease",
    transform: open ? "translateX(0)" : "translateX(-100%)",
    boxShadow: open ? "4px 0 24px rgba(0,0,0,0.35)" : "none",
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 99, background: "rgba(0,0,0,0.4)" }} />
      )}
      <aside style={sidebarStyle}>
        {/* Brand — paddingTop absorbs status bar */}
        <div style={{ padding: "env(safe-area-inset-top, 20px) 20px 16px", paddingTop: "max(20px, env(safe-area-inset-top, 20px))", borderBottom: `1px solid ${C.mocha}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontWeight: 900, fontSize: 14 }}>IT</span>
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 13, lineHeight: 1.2 }}>IT Manager</div>
              <div style={{ color: C.muted, fontSize: 11 }}>Pro Suite</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: C.taupe, cursor: "pointer", padding: 4 }}>
            <X size={18} />
          </button>
        </div>

        {/* Nav label */}
        <div style={{ padding: "16px 20px 8px" }}>
          <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: C.taupe }}>Navegación</span>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: "0 10px", display: "flex", flexDirection: "column", gap: 2 }}>
          {nav.map(({ id, label, icon: Icon }) => {
            const active = page === id;
            return (
              <button key={id} onClick={() => { navigate(id); onClose(); }}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 14px", borderRadius: 10, border: "none", cursor: "pointer",
                  background: active ? C.primary : "transparent",
                  color: active ? "#fff" : C.muted,
                  fontWeight: active ? 700 : 500, fontSize: 14, textAlign: "left",
                  transition: "all 0.15s",
                }}
              >
                <Icon size={17} />
                {label}
                {active && <ChevronRight size={14} style={{ marginLeft: "auto" }} />}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{ padding: "16px 20px", borderTop: `1px solid ${C.mocha}` }}>
          <span style={{ color: C.taupe, fontSize: 11 }}>v1.0 · Next.js + Capacitor</span>
        </div>
      </aside>
    </>
  );
}

// ─── TOPBAR ──────────────────────────────────────────────────────
function Topbar({ page, navigate, onMenuOpen, onHelp }: {
  page: Page; navigate: (p: Page) => void; onMenuOpen: () => void; onHelp: () => void;
}) {
  const labels: Record<Page, string> = {
    home: "Inicio", listado: "Listado", detalle: "Detalle", informe: "Informe", ayuda: "Ayuda",
  };

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: "rgba(255,255,255,0.97)", backdropFilter: "blur(8px)",
      borderBottom: `1px solid ${C.border}`,
      // Safe area: padding-top absorbs Android status bar height
      paddingTop: "env(safe-area-inset-top, 0px)",
    }}>
      {/* Actual content row */}
      <div style={{
        height: 52, display: "flex", alignItems: "center",
        justifyContent: "space-between", padding: "0 14px", gap: 8,
      }}>
        {/* Left: hamburger + breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
          <button onClick={onMenuOpen} style={{
            background: "none", border: "none", cursor: "pointer",
            padding: 7, borderRadius: 8, color: C.mocha,
            display: "flex", alignItems: "center", flexShrink: 0,
          }}>
            <Menu size={22} />
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 0 }}>
            <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: C.primary, flexShrink: 0 }}>IT</span>
            <span style={{ color: C.taupe, fontSize: 13, flexShrink: 0 }}>›</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: C.cocoa, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{labels[page]}</span>
          </div>
        </div>

        {/* Right: only help button — clean, no overlap */}
        <button onClick={onHelp} style={{
          background: C.primary, border: "none", color: "#fff",
          fontSize: 14, fontWeight: 900, width: 34, height: 34,
          borderRadius: 9, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          ?
        </button>
      </div>
    </header>
  );
}

// ─── PAGE HEADER ─────────────────────────────────────────────────
function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div style={{ borderBottom: `2px solid ${C.primary}`, paddingBottom: 12, marginBottom: 24 }}>
      <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: C.primary, marginBottom: 4 }}>
        IT Manager Pro
      </div>
      <h1 style={{ fontSize: 22, fontWeight: 800, color: C.cocoa, letterSpacing: "-0.02em", margin: 0 }}>{title}</h1>
      {description && <p style={{ fontSize: 13, color: C.taupe, margin: "4px 0 0" }}>{description}</p>}
    </div>
  );
}

// ─── CARD ─────────────────────────────────────────────────────────
function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: C.surface, borderRadius: 12, border: `1px solid ${C.border}`,
      boxShadow: "0 1px 4px rgba(51,34,34,0.07)", overflow: "hidden", ...style,
    }}>
      {children}
    </div>
  );
}

// ─── HOME PAGE ───────────────────────────────────────────────────
function HomePage({ navigate }: { navigate: (p: Page, id?: string) => void }) {
  const items = getAllItems();
  const kpi = computeKpis(items);

  const kpis = [
    { label: "Total",    value: kpi.total,       icon: Hash,        color: C.primary },
    { label: "Abiertas", value: kpi.open,         icon: AlertCircle, color: C.secondary },
    { label: "Cerradas", value: kpi.closed,        icon: CheckCircle2,color: C.mocha },
    { label: "Importe",  value: eur(kpi.amountTotal), icon: Euro,    color: C.taupe },
  ];

  const sections = [
    { id: "listado" as Page, label: "Listado",  desc: "Consulta y gestiona incidencias.", icon: List,      color: C.primary },
    { id: "informe" as Page, label: "Informe",  desc: "Filtra, analiza KPIs y gráficos.", icon: BarChart2, color: C.secondary },
    { id: "ayuda"   as Page, label: "Ayuda",    desc: "Manual y documentación.",          icon: HelpCircle,color: C.muted },
  ];

  return (
    <div>
      <PageHeader title="Panel de control" description="Bienvenida al sistema de gestión de incidencias IT." />

      {/* KPI row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 20 }}>
        {kpis.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} style={{ borderTop: `3px solid ${color}` }}>
            <div style={{ padding: "14px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: C.taupe }}>{label}</span>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={13} style={{ color }} />
                </div>
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.cocoa }}>{value}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Section cards */}
      <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: C.taupe, marginBottom: 10 }}>Secciones</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {sections.map(({ id, label, desc, icon: Icon, color }) => (
          <button key={id} onClick={() => navigate(id)} style={{
            background: C.surface, border: `1px solid ${C.border}`, borderLeft: `4px solid ${color}`,
            borderRadius: 12, padding: "14px 16px", cursor: "pointer", textAlign: "left",
            display: "flex", alignItems: "center", gap: 14,
          }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon size={18} style={{ color }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: C.cocoa }}>{label}</div>
              <div style={{ fontSize: 12, color: C.taupe, marginTop: 2 }}>{desc}</div>
            </div>
            <ArrowRight size={16} style={{ color: C.taupe, flexShrink: 0 }} />
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── LISTADO PAGE ────────────────────────────────────────────────
function ListadoPage({ navigate }: { navigate: (p: Page, id?: string) => void }) {
  const items = getAllItems();
  return (
    <div>
      <PageHeader title="Listado de incidencias" description={`${items.length} incidencias · ordenadas por fecha`} />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map((it) => (
          <Card key={it.id} style={{ borderLeft: `4px solid ${it.status === "open" ? C.primary : C.taupe}` }}>
            <div style={{ padding: "14px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: C.primary }}>#{it.id}</span>
                  <Badge open={it.status === "open"} />
                </div>
                <button onClick={() => navigate("detalle", it.id)} style={{
                  background: C.cocoa, border: "none", color: "#fff",
                  fontSize: 12, fontWeight: 700, padding: "5px 12px", borderRadius: 7, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 4,
                }}>
                  Ver <ArrowRight size={11} />
                </button>
              </div>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.cocoa, marginBottom: 6 }}>{it.title}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, fontSize: 12, color: C.taupe }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Tag size={11} />{it.category}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><User size={11} />{it.owner}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Calendar size={11} />{new Date(it.date).toLocaleDateString("es-ES")}</span>
                {it.amount > 0 && <span style={{ fontWeight: 700, color: C.mocha }}>{eur(it.amount)}</span>}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── DETALLE PAGE ─────────────────────────────────────────────────
function DetallePage({ id, navigate }: { id: string; navigate: (p: Page) => void }) {
  const item = getItemById(id);
  if (!item) return <div style={{ padding: 20, color: C.taupe }}>Incidencia no encontrada.</div>;

  const fields = [
    { icon: Tag,      label: "Categoría",   value: item.category },
    { icon: User,     label: "Responsable", value: item.owner },
    { icon: Calendar, label: "Fecha",       value: new Date(item.date).toLocaleDateString("es-ES") },
    { icon: Euro,     label: "Importe",     value: eur(item.amount) },
  ];

  return (
    <div>
      <PageHeader title="Detalle de incidencia" description={`Referencia #${item.id} · ${item.category}`} />

      <button onClick={() => navigate("listado")} style={{
        background: "none", border: "none", cursor: "pointer", color: C.taupe,
        display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600,
        padding: "0 0 16px", marginTop: -8,
      }}>
        <ArrowLeft size={14} /> Volver al listado
      </button>

      <Card style={{ borderTop: `4px solid ${item.status === "open" ? C.primary : C.taupe}` }}>
        <div style={{ padding: "20px 20px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, paddingBottom: 16, borderBottom: `1px solid ${C.border}`, marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: C.primary, marginBottom: 4 }}>#{item.id}</div>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: C.cocoa, margin: 0 }}>{item.title}</h2>
            </div>
            <Badge open={item.status === "open"} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            {fields.map(({ icon: Icon, label, value }) => (
              <div key={label} style={{ background: C.bg, borderRadius: 10, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: "#F54C4918", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={13} style={{ color: C.primary }} />
                </div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: C.taupe }}>{label}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.cocoa }}>{value}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: C.bg, borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <FileText size={13} style={{ color: C.muted }} />
              <span style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: C.taupe }}>Notas</span>
            </div>
            <p style={{ fontSize: 13, color: C.mocha, lineHeight: 1.6, margin: 0 }}>{item.notes}</p>
          </div>
        </div>

        <div style={{ padding: "16px 20px", borderTop: `1px solid ${C.border}`, display: "flex", gap: 10 }}>
          <button onClick={() => alert("Cambiar estado (placeholder)")} style={{
            flex: 1, background: C.primary, border: "none", color: "#fff",
            fontWeight: 700, fontSize: 13, padding: "10px 16px", borderRadius: 8, cursor: "pointer",
          }}>
            {item.status === "open" ? "Marcar cerrada" : "Reabrir"}
          </button>
          <button onClick={() => alert("Exportar (placeholder)")} style={{
            flex: 1, background: "none", border: `1px solid ${C.cocoa}`, color: C.cocoa,
            fontWeight: 700, fontSize: 13, padding: "10px 16px", borderRadius: 8, cursor: "pointer",
          }}>
            Exportar PDF
          </button>
        </div>
      </Card>
    </div>
  );
}

// ─── INFORME PAGE ─────────────────────────────────────────────────
function InformePage({ navigate }: { navigate: (p: Page, id?: string) => void }) {
  const [filters, setFilters] = React.useState<ReportFilters>(defaultFilters());
  const owners = React.useMemo(() => getOwners(), []);
  const allItems = React.useMemo(() => getAllItems(), []);
  const categories = React.useMemo(() => Array.from(new Set(allItems.map(x => x.category))).sort(), [allItems]);
  const items = React.useMemo(() => applyFilters(allItems, filters), [allItems, filters]);
  const kpi = React.useMemo(() => computeKpis(items), [items]);
  const chartData = React.useMemo(() => groupByCategory(items), [items]);
  const isFiltered = filters.status !== "all" || filters.category !== "all" || filters.owner !== "all" || !!filters.from || !!filters.to;

  const sel = (label: string, value: string, onChange: (v: string) => void, options: {value:string,label:string}[]) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: C.taupe }}>{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} style={{
        height: 36, borderRadius: 8, border: `1px solid ${C.border}`,
        padding: "0 10px", fontSize: 13, color: C.cocoa, background: C.surface, cursor: "pointer",
      }}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );

  const kpis = [
    { label: "Total",    value: kpi.total,              icon: Hash,        color: C.primary },
    { label: "Abiertas", value: kpi.open,                icon: FolderOpen,  color: C.secondary },
    { label: "Cerradas", value: kpi.closed,              icon: FolderCheck, color: C.muted },
    { label: "Importe",  value: eur(kpi.amountTotal),    icon: Euro,        color: C.mocha },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: C.cocoa, border: `1px solid ${C.mocha}`, borderRadius: 8, padding: "10px 14px" }}>
        <div style={{ color: C.primary, fontWeight: 800, fontSize: 13, marginBottom: 6 }}>{label}</div>
        {payload.map((p: any) => (
          <div key={p.dataKey} style={{ display: "flex", gap: 12, justifyContent: "space-between", fontSize: 12 }}>
            <span style={{ color: C.muted }}>{p.dataKey === "count" ? "Incidencias" : "Importe"}</span>
            <span style={{ color: "#fff", fontWeight: 700 }}>{p.dataKey === "amount" ? eur(p.value) : p.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      <PageHeader title="Informes y análisis" description="Filtra incidencias y analiza KPIs y distribución." />

      {/* Filters */}
      <Card style={{ borderTop: `3px solid ${C.primary}`, marginBottom: 16 }}>
        <div style={{ padding: "14px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <Filter size={13} style={{ color: C.primary }} />
            <span style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: C.primary }}>Filtros</span>
            {isFiltered && (
              <button onClick={() => setFilters(defaultFilters())} style={{
                marginLeft: "auto", background: "none", border: `1px solid ${C.taupe}`,
                color: C.taupe, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 6, cursor: "pointer",
              }}>
                <X size={11} style={{ display: "inline", marginRight: 3 }} />Reset
              </button>
            )}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {sel("Estado", filters.status, v => setFilters(f => ({...f, status: v as any})), [
              {value:"all",label:"Todos"},{value:"open",label:"Abiertas"},{value:"closed",label:"Cerradas"}
            ])}
            {sel("Categoría", filters.category, v => setFilters(f => ({...f, category: v as any})), [
              {value:"all",label:"Todas"}, ...categories.map(c => ({value:c,label:c}))
            ])}
            {sel("Responsable", filters.owner, v => setFilters(f => ({...f, owner: v as any})), [
              {value:"all",label:"Todos"}, ...owners.map(o => ({value:o,label:o}))
            ])}
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <label style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: C.taupe }}>Desde</label>
              <input type="date" value={filters.from ?? ""} onChange={e => setFilters(f => ({...f, from: e.target.value || undefined}))} style={{
                height: 36, borderRadius: 8, border: `1px solid ${C.border}`,
                padding: "0 10px", fontSize: 13, color: C.cocoa, background: C.surface,
              }} />
            </div>
          </div>
        </div>
      </Card>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 16 }}>
        {kpis.map(({ label, value, icon: Icon, color }) => (
          <Card key={label} style={{ borderTop: `3px solid ${color}` }}>
            <div style={{ padding: "12px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                <span style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: C.taupe }}>{label}</span>
                <div style={{ width: 26, height: 26, borderRadius: 7, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={12} style={{ color }} />
                </div>
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: C.cocoa }}>{value}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Chart */}
      <Card style={{ borderTop: `3px solid ${C.secondary}`, marginBottom: 16 }}>
        <div style={{ padding: "14px 16px 0" }}>
          <div style={{ fontWeight: 800, fontSize: 14, color: C.cocoa, marginBottom: 2 }}>Distribución por categoría</div>
          <div style={{ fontSize: 12, color: C.taupe, marginBottom: 12 }}>Incidencias e importes</div>
        </div>
        <div style={{ height: 220, padding: "0 8px 12px" }}>
          {chartData.length === 0 ? (
            <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: C.taupe, fontSize: 13 }}>Sin datos</div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                <XAxis dataKey="category" tick={{ fontSize: 11, fill: C.mocha }} />
                <YAxis tick={{ fontSize: 10, fill: C.taupe }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, color: C.mocha }} formatter={(v) => v === "count" ? "Nº" : "Importe"} />
                <Bar dataKey="count" fill={C.primary} radius={[4,4,0,0]} />
                <Bar dataKey="amount" fill={C.muted} radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </Card>

      {/* Table */}
      <Card style={{ borderTop: `3px solid ${C.mocha}` }}>
        <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${C.border}` }}>
          <span style={{ fontWeight: 800, fontSize: 14, color: C.cocoa }}>Registros filtrados</span>
          <span style={{ background: C.primary, color: "#fff", fontSize: 11, fontWeight: 800, padding: "2px 10px", borderRadius: 99 }}>{items.length}</span>
        </div>
        {items.length === 0 ? (
          <div style={{ padding: 24, textAlign: "center", color: C.taupe, fontSize: 13 }}>Sin resultados</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            {items.map((it, i) => (
              <div key={it.id} onClick={() => navigate("detalle", it.id)} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "12px 16px", borderBottom: i < items.length - 1 ? `1px solid ${C.border}` : "none",
                cursor: "pointer", gap: 12,
              }}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span style={{ fontSize: 11, fontWeight: 800, color: C.primary }}>#{it.id}</span>
                    <Badge open={it.status === "open"} />
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.cocoa, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.title}</div>
                  <div style={{ fontSize: 11, color: C.taupe, marginTop: 2 }}>{it.category} · {it.owner}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.cocoa }}>{eur(it.amount)}</div>
                  <div style={{ fontSize: 11, color: C.taupe }}>{new Date(it.date).toLocaleDateString("es-ES")}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

// ─── AYUDA PAGE ───────────────────────────────────────────────────
function AyudaPage() {
  const sections = [
    { icon: BookOpen,   title: "Manual de usuario",   desc: "Guía completa de uso en formato HTML.", color: C.primary,   href: "/help/manual.html" },
    { icon: HelpCircle, title: "Ayuda contextual",    desc: "Pulsa '?' en cualquier pantalla.",      color: C.secondary, href: null },
    { icon: Smartphone, title: "Instalación Android", desc: "APK lista para instalar en Android.",   color: C.muted,     href: null },
    { icon: Settings,   title: "Configuración",       desc: "No requiere configuración adicional.",  color: C.mocha,     href: null },
  ];

  const flow = ["1. Inicio → KPIs", "2. Listado → incidencias", "3. Detalle → gestionar", "4. Informe → analizar"];

  return (
    <div>
      <PageHeader title="Centro de ayuda" description="Documentación e instrucciones de instalación." />
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
        {sections.map(({ icon: Icon, title, desc, color, href }) => (
          <Card key={title} style={{ borderTop: `3px solid ${color}` }}>
            <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={16} style={{ color }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: C.cocoa }}>{title}</div>
                <div style={{ fontSize: 12, color: C.taupe, marginTop: 2 }}>{desc}</div>
              </div>
              {href && (
                <a href={href} target="_blank" rel="noreferrer" style={{
                  background: "none", border: `1px solid ${C.cocoa}`, color: C.cocoa,
                  fontSize: 12, fontWeight: 700, padding: "5px 12px", borderRadius: 7,
                  textDecoration: "none", display: "flex", alignItems: "center", gap: 4, flexShrink: 0,
                }}>
                  Abrir <ExternalLink size={11} />
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>
      <Card style={{ background: C.cocoa, border: "none" }}>
        <div style={{ padding: "16px 20px" }}>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: C.primary, marginBottom: 12 }}>Flujo recomendado</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {flow.map((step, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", background: C.primary, color: "#fff", fontSize: 11, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
                <span style={{ fontSize: 13, color: C.muted }}>{step.replace(/^\d+\. /, "")}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]       = React.useState<Page>("home");
  const [detalleId, setDetalleId] = React.useState<string>("");
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [helpOpen, setHelpOpen]       = React.useState(false);

  const navigate = React.useCallback((p: Page, id?: string) => {
    if (p === "detalle" && id) setDetalleId(id);
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const helpContent = HELP[page] ?? HELP["home"];

  return (
    <div style={{ minHeight: "100dvh", background: C.bg, fontFamily: "Geist, 'Noto Sans JP', system-ui, sans-serif" }}>
      <Sidebar page={page} navigate={navigate} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Topbar
        page={page}
        navigate={navigate}
        onMenuOpen={() => setSidebarOpen(true)}
        onHelp={() => setHelpOpen(true)}
      />

      <main style={{ maxWidth: 680, margin: "0 auto", padding: "20px 16px 48px" }}>
        {page === "home"    && <HomePage navigate={navigate} />}
        {page === "listado" && <ListadoPage navigate={navigate} />}
        {page === "detalle" && <DetallePage id={detalleId} navigate={navigate} />}
        {page === "informe" && <InformePage navigate={navigate} />}
        {page === "ayuda"   && <AyudaPage />}
      </main>

      {helpOpen && (
        <Modal title={helpContent.title} onClose={() => setHelpOpen(false)}>
          <p style={{ fontSize: 14, color: C.mocha, lineHeight: 1.65, whiteSpace: "pre-wrap" }}>{helpContent.body}</p>
        </Modal>
      )}
    </div>
  );
}
