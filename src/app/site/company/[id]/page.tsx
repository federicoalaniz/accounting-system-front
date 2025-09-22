'use client'
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmpresaForm, EmpresaFormValues } from "@/components/empresa-form";

export default function EmpresaFormPage() {
  const params = useParams();
  const id = params?.id as string;
  const isEdit = id && id !== "new";

  const [form, setForm] = useState<EmpresaFormValues>({
    name: "",
    cuit: "",
    address: "",
    phone: "",
    email: "",
    inicioActividades: "",
    contact: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      position: "",
    },
    labor: {
      agreement: "",
      category: "",
      union: "",
    },
    bank: {
      bankName: "",
      cbu: "",
      savingsAccount: "",
    },
    active: true,
  });
      const [cuitError, setCuitError] = useState("");  
    const [cuitLoading, setCuitLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      fetch(`http://localhost:8000/companies/${id}`)
        .then(res => res.json())
        .then(data => {
          setForm({
            name: data.name || "",
            cuit: data.cuit || "",
            address: data.address || "",
            phone: data.phone || "",
            email: data.email || "",
            inicioActividades: data.inicioActividades ? data.inicioActividades.slice(0, 10) : "",
            contact: {
              firstName: data.contact?.firstName || "",
              lastName: data.contact?.lastName || "",
              phone: data.contact?.phone || "",
              email: data.contact?.email || "",
              position: data.contact?.position || "",
            },
            labor: {
              agreement: data.labor?.agreement || "",
              category: data.labor?.category || "",
              union: data.labor?.union || "",
            },
            bank: {
              bankName: data.bank?.bankName || "",
              cbu: data.bank?.cbu || "",
              savingsAccount: data.bank?.savingsAccount || "",
            },
            active: typeof data.active === "boolean" ? data.active : true,
          });
        });
    }
  }, [id, isEdit]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    if (name.startsWith("labor.")) {
      setForm((prev) => ({
        ...prev,
        labor: { ...prev.labor, [name.split(".")[1]]: value },
      }));
    } else if (name.startsWith("bank.")) {
      setForm((prev) => ({
        ...prev,
        bank: { ...prev.bank, [name.split(".")[1]]: value },
      }));
    } else if (name.startsWith("contact.")) {
      setForm((prev) => ({
        ...prev,
        contact: { ...prev.contact, [name.split(".")[1]]: value },
      }));
    } else if (type === "checkbox") {
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  }

    async function handleCuitBlur() {
      const cuit = form.cuit.trim();
      setCuitError("");
      if (cuit.length === 11) {
        setCuitLoading(true);
        try {
         const res = await fetch(`http://localhost:8000/cuit/${cuit}`);
          if (res.ok) {
            const data = await res.json();
            if (data.razon_social || data.direccion) {
              setForm((prev) => ({
                ...prev,
                name: data.razon_social || prev.name,
                address: data.direccion || prev.address,
              }));
              setCuitError("");
            } else {
              setCuitError("No se encontraron datos para el CUIT ingresado.");
            }
          } else {
            setCuitError("No se pudo consultar el CUIT. Intente nuevamente.");
          }
        } catch (err) {
          setCuitError("Error al consultar el CUIT.");
        }
        setCuitLoading(false);
      }
    }

  function handleSubmit(values: EmpresaFormValues) {
    const url = isEdit ? `http://localhost:8000/companies/${id}` : 'http://localhost:8000/companies';
    const method = isEdit ? 'PUT' : 'POST';
    fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
    })
      .then(res => res.json())
      .then(data => {
        alert(isEdit ? 'Empresa actualizada correctamente' : 'Empresa creada correctamente');
        window.location.href = '/site/company';
      })
      .catch(() => {
        alert('Error al guardar la empresa');
      });
  }

  return (
    <div className="px-20 pb-20">
      <div className="flex items-center mb-8">
        <button type="button" onClick={() => window.location.href = '/site/company'} className="mr-4 text-gray-600 hover:text-gray-900">
          <svg xmlns="http://www.w3.org/2000/svg" className="size-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-3xl md:text-3xl font-bold">{isEdit ? "Editar Empresa" : "Crear Empresa"}</h1>
      </div>
      <EmpresaForm
        values={form}
        onChange={setForm}
        onSubmit={handleSubmit}
        cuitError={cuitError}
        cuitLoading={cuitLoading}
        onCuitBlur={handleCuitBlur}
        isEdit={!!isEdit}
      />
    </div>
  );
}
