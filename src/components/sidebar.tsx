"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, List, BarChart2, HelpCircle, Monitor } from "lucide-react";

const nav = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/listado", label: "Listado", icon: List },
  { href: "/informe", label: "Informe", icon: BarChart2 },
  { href: "/ayuda", label: "Ayuda", icon: HelpCircle },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:flex-col" style={{ width: 240, minHeight: "100dvh", backgroundColor: "#332222" }}>
      {/* Logo / Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b" style={{ borderColor: "#4B3F3E" }}>
        <div className="flex items-center justify-center rounded-lg" style={{ width: 36, height: 36, backgroundColor: "#F54C49" }}>
          <Monitor size={18} color="white" />
        </div>
        <div>
          <div className="font-bold text-sm leading-tight" style={{ color: "#ffffff" }}>IT Manager</div>
          <div className="text-xs" style={{ color: "#A06065" }}>Pro Suite</div>
        </div>
      </div>

      {/* Nav section label */}
      <div className="px-5 pt-5 pb-2">
        <span className="overline" style={{ color: "#755E5E" }}>Navegación</span>
      </div>

      {/* Nav links */}
      <nav className="flex flex-col gap-1 px-3 flex-1">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all"
              style={{
                backgroundColor: active ? "#F54C49" : "transparent",
                color: active ? "#ffffff" : "#A06065",
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "#4B3F3E";
                  (e.currentTarget as HTMLElement).style.color = "#ffffff";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "#A06065";
                }
              }}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t" style={{ borderColor: "#4B3F3E" }}>
        <div className="text-xs" style={{ color: "#755E5E" }}>v1.0 · Next.js + shadcn</div>
      </div>
    </aside>
  );
}
