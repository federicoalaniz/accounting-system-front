'use client'
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EmpresaFormPage() {
  const params = useParams();
  const id = params?.id as string;
  const isEdit = id && id !== "new";

  const [form, setForm] = useState({
    name: "",
    cuit: "",
    address: "",
    phone: "",
    email: "",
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

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const url = isEdit ? `http://localhost:8000/companies/${id}` : 'http://localhost:8000/companies';
    const method = isEdit ? 'PUT' : 'POST';
    fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form),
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
    <div className="w-full">
      <div className="flex items-center mb-8">
        <button type="button" onClick={() => window.location.href = '/site/company'} className="mr-4 text-gray-600 hover:text-gray-900">
          <svg xmlns="http://www.w3.org/2000/svg" className="size-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-3xl md:text-3xl font-bold">{isEdit ? "Editar Empresa" : "Crear Empresa"}</h1>
      </div>
      <form className="space-y-8" onSubmit={handleSubmit}>
          {/* Datos de la empresa */}
          <div>
            <h3 className="font-semibold mb-2">Datos de la empresa</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="cuit">CUIT</Label>
                <Input name="cuit" value={form.cuit} onChange={handleChange} required onBlur={handleCuitBlur} />
                {cuitLoading && (
                  <span className="text-xs text-gray-500">Consultando datos...</span>
                )}
                {cuitError && (
                  <span className="text-xs text-red-500">{cuitError}</span>
                )}
              </div>
              <div>
                <Label htmlFor="name">Nombre</Label>
                <Input name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="address">Dirección</Label>
                <Input name="address" value={form.address} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="phone">Teléfono</Label>
                <Input name="phone" value={form.phone} onChange={handleChange} required />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input name="email" value={form.email} onChange={handleChange} type="email" required />
              </div>
            </div>
          </div>
          {/* Datos de contacto */}
          <div>
            <h3 className="font-semibold mb-2">Datos de contacto</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contact.firstName">Nombre</Label>
                <Input name="contact.firstName" value={form.contact.firstName} onChange={handleChange} />
              </div>
              <div>
                <Label htmlFor="contact.lastName">Apellido</Label>
                <Input name="contact.lastName" value={form.contact.lastName} onChange={handleChange} />
              </div>
              <div>
                <Label htmlFor="contact.phone">Teléfono</Label>
                <Input name="contact.phone" value={form.contact.phone} onChange={handleChange} />
              </div>
              <div>
                <Label htmlFor="contact.email">Email</Label>
                <Input name="contact.email" value={form.contact.email} onChange={handleChange} type="email" />
              </div>
              <div>
                <Label htmlFor="contact.position">Cargo</Label>
                <Input name="contact.position" value={form.contact.position} onChange={handleChange} />
              </div>
            </div>
          </div>
          {/* Datos de convenio y sindicales */}
          <div>
            <h3 className="font-semibold mb-2">Datos de convenio y sindicales</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="labor.category">Categoría</Label>
                <Input name="labor.category" value={form.labor.category} onChange={handleChange} />
              </div>
              <div>
                <Label htmlFor="labor.agreement">Convenio</Label>
                <Input name="labor.agreement" value={form.labor.agreement} onChange={handleChange} />
              </div>
              <div>
                <Label htmlFor="labor.union">Sindicato</Label>
                <Input name="labor.union" value={form.labor.union} onChange={handleChange} />
              </div>
            </div>
          </div>
          {/* Datos bancarios */}
          <div>
            <h3 className="font-semibold mb-2">Datos bancarios</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bank.bankName">Banco</Label>
                <Input name="bank.bankName" value={form.bank.bankName} onChange={handleChange} />
              </div>
              <div>
                <Label htmlFor="bank.cbu">CBU</Label>
                <Input name="bank.cbu" value={form.bank.cbu} onChange={handleChange} />
              </div>
              <div>
                <Label htmlFor="bank.savingsAccount">Caja de ahorro</Label>
                <Input name="bank.savingsAccount" value={form.bank.savingsAccount} onChange={handleChange} />
              </div>
            </div>
          </div>
          <div>
            <Label htmlFor="active" className="flex items-center gap-2">
              <Checkbox name="active" checked={form.active} onCheckedChange={(checked: boolean) => handleChange({
                target: { name: "active", type: "checkbox", checked } as any
              } as any)} />
              Activo
            </Label>
          </div>
          <div className="flex gap-4 justify-end">
            <Button type="button" variant="ghost" className="px-4 py-2 text-sm" onClick={() => window.location.href = '/site/company'}>
              Cancelar
            </Button>
            <Button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 font-semibold shadow">
              {isEdit ? "Actualizar Empresa" : "Guardar Empresa"}
            </Button>
          </div>
      </form>
    </div>
  );
}
