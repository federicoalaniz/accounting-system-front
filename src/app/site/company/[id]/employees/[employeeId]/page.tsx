"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { EmployeeForm } from "@/components/employee-form";
import { useEmpresa } from "@/context/empresa-context";

export default function EditEmployeePage() {
  const params = useParams();
  const router = useRouter();
  const companyId = params?.id as string;
  const employeeId = params?.employeeId as string;
  const { empresa } = useEmpresa();
  const [form, setForm] = useState({
    name: "",
    lastname: "",
    cuil: "",
    dni: "",
    birthDate: "",
    gender: "",
    address: "",
    phone: "",
    email: "",
    hireDate: "",
    endDate: "",
    laborInfo: {
      position: "",
      convenio: "",
      categoria: "",
      sindicato: "",
      jornada: "",
      modalidad: "",
    },
    baseSalary: "",
    salaryComponents: [],
    socialSecurity: {
      obraSocial: "",
      aporteExtra: "",
      sindicato: false,
      jubilacion: false,
    },
    bankInfo: {
      banco: "",
      cbu: "",
      alias: "",
      accountType: "",
    },
    active: true,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (companyId && employeeId) {
      fetch(`http://localhost:8000/companies/${companyId}/employees/${employeeId}`)
        .then(res => res.json())
        .then(data => {
          setForm(prev => {
            // Si el backend devuelve lastname vacío, conserva el anterior
            const safeLastname = data.lastname !== undefined && data.lastname !== null && data.lastname !== "" ? data.lastname : prev.lastname;
            return {
              ...prev,
              ...data,
              name: data.name || prev.name,
              lastname: safeLastname,
              cuil: data.cuil || prev.cuil,
              dni: data.dni || prev.dni,
              laborInfo: {
                ...prev.laborInfo,
                ...(data.laborInfo || {}),
              },
              bankInfo: {
                ...prev.bankInfo,
                ...(data.bankInfo || {}),
              },
            };
          });
          setLoading(false);
        });
    }
  }, [companyId, employeeId]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setForm(prev => ({
        ...prev,
        [parent]: {
          ...((prev as any)[parent]),
          [child]: value,
        },
      }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      name: form.name,
      lastname: form.lastname,
      cuil: form.cuil,
      dni: form.dni,
      birthDate: form.birthDate,
      gender: form.gender,
      address: form.address,
      phone: form.phone,
      email: form.email,
      hireDate: form.hireDate,
      endDate: form.endDate,
      laborInfo: { ...form.laborInfo },
      baseSalary: form.baseSalary,
      salaryComponents: form.salaryComponents,
      socialSecurity: { ...form.socialSecurity },
      bankInfo: { ...form.bankInfo },
      active: form.active,
    };
    if (!payload.name || !payload.lastname || !payload.dni || !payload.cuil) {
      alert("Por favor completa nombre, apellido, DNI y CUIL antes de guardar.");
      return;
    }
    fetch(`http://localhost:8000/companies/${companyId}/employees/${employeeId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(res => res.json())
      .then(() => router.push(`/site/company/${companyId}/employees`));
  }

  if (loading || !form) {
    return <div className="p-8 text-center text-gray-500">Cargando datos del empleado...</div>;
  }

  return (
    <div className="w-full px-2 md:px-8 lg:px-32 xl:px-64 mt-8">
      <div className="flex items-center mb-8">
        <button type="button" onClick={() => router.back()} className="mr-4 text-gray-600 hover:text-gray-900">
          <svg xmlns="http://www.w3.org/2000/svg" className="size-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-3xl md:text-3xl font-bold">Editar empleado</h1>
      </div>
      <EmployeeForm
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        isEdit={true}
        onCancel={() => router.back()}
      />
    </div>
  );
}
