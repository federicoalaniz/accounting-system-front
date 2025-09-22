"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Pencil, Trash } from "lucide-react";
import { useEmpresa } from "@/context/empresa-context";

export default function EmployeesPage() {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  const { empresa, setEmpresa } = useEmpresa();
  const params = useParams();
  const router = useRouter();
  const companyId = params?.id as string;
  const [employees, setEmployees] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Si no hay empresa en contexto, obtener y setear
    if (!empresa) {
      fetch(`http://localhost:8000/companies/${companyId}`)
        .then(res => res.json())
        .then(data => {
          if (data && data._id && data.name && data.cuit) {
            setEmpresa({ _id: data._id, name: data.name, cuit: data.cuit });
          }
        });
    }
    fetch(`http://localhost:8000/companies/${companyId}/employees`)
      .then(res => res.json())
      .then(data => {
        if (!data || !Array.isArray(data)) {
          setEmployees([]);
        } else {
          setEmployees(data);
        }
      })
      .catch(() => setEmployees([]));
  }, [companyId]);

  const handleEdit = (id: string) => {
    router.push(`/site/company/${companyId}/employees/${id}`);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('¿Seguro que deseas eliminar este empleado?')) {
      fetch(`http://localhost:8000/companies/${companyId}/employees/${id}`, {
        method: 'DELETE',
      })
        .then(res => res.json())
        .then(() => {
          setEmployees(employees.filter(e => e._id !== id));
        });
    }
  };

  const filteredEmployees = Array.isArray(employees)
    ? employees.filter(e => (
        (e.name || '').toLowerCase().includes(search.toLowerCase()) ||
        (e.dni || '').toLowerCase().includes(search.toLowerCase()) ||
        (e.position || '').toLowerCase().includes(search.toLowerCase())
      ))
    : [];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Empleados</h1>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          onClick={() => router.push(`/site/company/${companyId}/employees/new`)}
        >
          + Agregar Empleado
        </Button>
      </div>
      <div className="mb-6">
        <Input
          placeholder="Buscar empleados..."
          className="w-full max-w-xl"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      {(!employees || employees.length === 0) ? (
        <div className="text-center text-gray-500 py-8 border rounded bg-gray-50">
          No hay empleados registrados para esta empresa.
        </div>
      ) : (
        <Table>
          <TableHeader>
             <TableRow>
               <TableHead>Nombre</TableHead>
               <TableHead>CUIL</TableHead>
               <TableHead>Cargo</TableHead>
               <TableHead className="text-center">Acciones</TableHead>
             </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEmployees.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-gray-500 py-8">
                  No hay empleados que coincidan con la búsqueda.
                </TableCell>
              </TableRow>
            ) : (
              filteredEmployees.map((employee, idx) => (
                <TableRow
                  key={employee._id || idx}
                  className={`transition-all duration-300 cursor-pointer ${selectedEmployeeId === employee._id ? 'bg-gray-600 shadow-[0_2px_12px_-4px_rgba(30,64,175,0.20)] text-white' : 'hover:bg-blue-100'}`}
                  onClick={() => setSelectedEmployeeId(employee._id)}
                >
                  <TableCell className={`${selectedEmployeeId === employee._id ? 'font-bold text-white' : ''}`}>{employee.name} {employee.lastname}</TableCell>
                  <TableCell className={`${selectedEmployeeId === employee._id ? 'text-white' : ''}`}>{employee.cuil}</TableCell>
                  <TableCell className={`${selectedEmployeeId === employee._id ? 'text-white' : ''}`}>{employee.position}</TableCell>
                  <TableCell className={`flex gap-3 justify-center ${selectedEmployeeId === employee._id ? 'text-white' : ''}`}>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon" aria-label="Editar" onClick={e => { e.stopPropagation(); handleEdit(employee._id); }} className={`${selectedEmployeeId === employee._id ? 'text-white hover:text-black' : ''}`}>
                            <Pencil className="size-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="bg-blue-700 text-white px-4 py-2 rounded shadow-lg border border-blue-400 text-sm font-medium">
                          Editar empleado
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon" aria-label="Eliminar" onClick={e => { e.stopPropagation(); handleDelete(employee._id); }}>
                            <Trash className="size-4 text-red-500" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="bg-red-700 text-white px-4 py-2 rounded shadow-lg border border-red-400 text-sm font-medium">
                          Eliminar empleado
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
