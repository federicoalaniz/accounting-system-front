import React from "react";
import { Sidebar } from "@/components/ui/sidebar";
import { EmpleadoBar } from "@/components/empleado-bar";

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <div className="fixed left-0 top-0 h-screen w-64 bg-white border-r z-20">
        <Sidebar>
          <div className="text-xl font-bold mb-8">Menú</div>
          <nav className="flex flex-col gap-2">
            <a href="/site/company" className="px-3 py-2 rounded hover:bg-gray-100 text-gray-700 font-medium">Empresas</a>
          </nav>
        </Sidebar>
      </div>
      <main className="flex-1 bg-gray-50 p-8 ml-64 overflow-y-auto max-h-screen">
        {children}
        {/* Barra superior con empresa y empleado seleccionado */}
        <div className="fixed bottom-0 left-64 right-0 z-30">
          {/* TODO: pasar empleado seleccionado si existe */}
          <EmpleadoBar />
        </div>
      </main>
    </div>
  );
}
