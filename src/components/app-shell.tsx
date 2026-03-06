import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex" style={{ backgroundColor: "#f7f4f3" }}>
      <Sidebar />
      <div className="min-w-0 flex-1 flex flex-col">
        <Topbar />
        <main className="flex-1 mx-auto w-full max-w-6xl p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
