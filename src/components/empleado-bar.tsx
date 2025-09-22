'use client'
import React from "react";
import { useEmpresa } from "@/context/empresa-context";

interface EmpleadoBarProps {
  empleado?: {
    fullName?: string;
    cuil?: string;
    documentNumber?: string;
    position?: string;
  };
}

export const EmpleadoBar: React.FC<EmpleadoBarProps> = ({ empleado }) => {
  const { empresa } = useEmpresa();

  return (
      <div className="w-full bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 text-white flex items-center justify-between px-8 py-2 shadow-[0_-4px_16px_-4px_rgba(30,64,175,0.25)] border-t border-blue-300">
      <div className="flex flex-col md:flex-row md:items-center gap-2">
        {empresa && (
          <span className="font-semibold tracking-tight flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M3 7l9-4 9 4" />
            </svg>
            {empresa.name} <span className="ml-2 text-blue-100 font-medium text-base bg-blue-900/30 px-2 py-0.5 rounded-lg border border-blue-400">CUIT: {empresa.cuit}</span>
          </span>
        )}
        {empleado && (
          <span className="ml-0 md:ml-6 text-blue-100 font-medium text-base bg-blue-900/30 px-3 py-1 rounded-lg border border-blue-400">
            Empleado: {empleado.fullName || "-"} | CUIL: {empleado.cuil || "-"} | DNI: {empleado.documentNumber || "-"} | Cargo: {empleado.position || "-"}
          </span>
        )}
      </div>
    </div>
  );
};
