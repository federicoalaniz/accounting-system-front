'use client';
import React, { createContext, useContext, useState, ReactNode } from "react";

export interface EmpleadoSeleccionado {
  fullName?: string;
  cuil?: string;
  documentNumber?: string;
  position?: string;
}

interface EmpleadoContextType {
  empleado: EmpleadoSeleccionado | undefined;
  setEmpleado: (empleado: EmpleadoSeleccionado | undefined) => void;
}

const EmpleadoContext = createContext<EmpleadoContextType | undefined>(undefined);

export const useEmpleadoSeleccionado = () => {
  const context = useContext(EmpleadoContext);
  if (!context) throw new Error("useEmpleadoSeleccionado debe usarse dentro de EmpleadoProvider");
  return context;
};

export const EmpleadoProvider = ({ children }: { children: ReactNode }) => {
  const [empleado, setEmpleado] = useState<EmpleadoSeleccionado | undefined>(undefined);
  return (
    <EmpleadoContext.Provider value={{ empleado, setEmpleado }}>
      {children}
    </EmpleadoContext.Provider>
  );
};
