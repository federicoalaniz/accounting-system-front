'use client'
import React from "react";
import { useEmpresa } from "@/context/empresa-context";

interface EmpleadoBarProps {
  // Eliminado: ahora se usa contexto
}

import { useEmpleadoSeleccionado } from "@/context/empleado-context";
import { User, Store } from "lucide-react";

export const EmpleadoBar: React.FC = () => {
  const { empresa } = useEmpresa();
  const { empleado } = useEmpleadoSeleccionado();

  return (
    <div className="w-full bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 text-white flex items-center justify-between px-8 py-2 shadow-[0_-4px_16px_-4px_rgba(30,64,175,0.25)] border-t border-blue-300">
      <div className="flex flex-col md:flex-row md:items-center gap-8">
        {empresa && (
          <span className="font-semibold tracking-tight flex items-center gap-2">
            <Store className="h-6 w-6 text-blue-200" />
            {empresa.name} <span className="ml-2 text-blue-100 font-medium text-base bg-blue-900/30 px-2 py-0.5 rounded-lg border border-blue-400">CUIT: {empresa.cuit}</span>
          </span>
        )}
        {empleado && (
          <span className="font-semibold tracking-tight flex items-center gap-2">
            <User className="h-6 w-6 text-blue-200" />
            {empleado.fullName || "-"}
            <span className="ml-0 md:ml-6 text-blue-100 font-medium text-base bg-blue-900/30 px-3 py-1 rounded-lg border border-blue-400">
               CUIL: {empleado.cuil || "-"}
            </span>
          </span>
        )}
      </div>
    </div>
  );
};
