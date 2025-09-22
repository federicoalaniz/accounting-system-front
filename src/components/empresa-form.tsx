import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { DatePicker } from "@/components/ui/date-picker";
import IMask from 'imask';
import ReactDOM from 'react-dom';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export interface EmpresaFormValues {
  name: string;
  cuit: string;
  address: string;
  phone: string;
  email: string;
  inicioActividades: string;
  contact: {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    position: string;
  };
  labor: {
    agreement: string;
    category: string;
    union: string;
  };
  bank: {
    bankName: string;
    cbu: string;
    savingsAccount: string;
  };
  active: boolean;
}

interface EmpresaFormProps {
  values: EmpresaFormValues;
  onChange: (values: EmpresaFormValues) => void;
  onSubmit: (values: EmpresaFormValues) => void;
  cuitError?: string;
  cuitLoading?: boolean;
  onCuitBlur?: () => void;
  isEdit?: boolean;
}

export const EmpresaForm: React.FC<EmpresaFormProps> = (props) => {
  const { values, onChange, onSubmit, isEdit } = props;
  const cuitRef = React.useRef<HTMLInputElement>(null);
  const phoneRef = React.useRef<HTMLInputElement>(null);
  const contactPhoneRef = React.useRef<HTMLInputElement>(null);
  const cbuRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (cuitRef.current) {
      const mask = IMask(cuitRef.current, { mask: '00-00000000-0' });
      mask.on('accept', () => {
        onChange({ ...values, cuit: mask.value });
      });
    }
    if (phoneRef.current) {
      const mask = IMask(phoneRef.current, { mask: '(0000) 000-0000-000' });
      mask.on('accept', () => {
        onChange({ ...values, phone: mask.value });
      });
    }
    if (contactPhoneRef.current) {
      const mask = IMask(contactPhoneRef.current, { mask: '(0000) 000-0000-000' });
      mask.on('accept', () => {
        onChange({
          ...values,
          contact: {
            ...values.contact,
            phone: mask.value
          }
        });
      });
    }
    if (cbuRef.current) {
      const mask = IMask(cbuRef.current, { mask: '0000000000000000000000' });
      mask.on('accept', () => {
        onChange({
          ...values,
          bank: {
            ...values.bank,
            cbu: mask.value
          }
        });
      });
    }
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    if (name.startsWith("labor.")) {
      onChange({
        ...values,
        labor: { ...values.labor, [name.split(".")[1]]: value },
      });
    } else if (name.startsWith("bank.")) {
      onChange({
        ...values,
        bank: { ...values.bank, [name.split(".")[1]]: value },
      });
    } else if (name.startsWith("contact.")) {
      onChange({
        ...values,
        contact: { ...values.contact, [name.split(".")[1]]: value },
      });
    } else if (type === "checkbox") {
      onChange({ ...values, [name]: checked });
    } else {
      onChange({ ...values, [name]: value });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(values);
  }

  return (
    <form className="space-y-8" onSubmit={handleSubmit}>
      {/* Datos de la empresa */}
      <div>
        <h3 className="font-semibold mb-2">Datos de la empresa</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="cuit">CUIT</Label>
            <Input ref={cuitRef} name="cuit" value={values.cuit} onChange={handleChange} required />
          </div>
          <div>
            <Label htmlFor="name">Nombre</Label>
            <Input name="name" value={values.name} onChange={handleChange} required />
          </div>
          <div>
            <Label htmlFor="address">Dirección</Label>
            <Input name="address" value={values.address} onChange={handleChange} required />
          </div>
          <div>
            <Label htmlFor="phone">Teléfono</Label>
            <Input ref={phoneRef} name="phone" value={values.phone} onChange={handleChange} required />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input name="email" value={values.email} onChange={handleChange} type="email" required />
          </div>
          <div>
            <Label htmlFor="inicioActividades">Inicio de actividades</Label>
            <DatePicker
              value={values.inicioActividades ? new Date(values.inicioActividades + 'T00:00:00') : undefined}
              onChange={date => {
                if (date) {
                  // Ajustar a zona local y guardar como yyyy-mm-dd
                  const year = date.getFullYear();
                  const month = String(date.getMonth() + 1).padStart(2, '0');
                  const day = String(date.getDate()).padStart(2, '0');
                  onChange({ ...values, inicioActividades: `${year}-${month}-${day}` });
                } else {
                  onChange({ ...values, inicioActividades: "" });
                }
              }}
              placeholder="Selecciona la fecha"
              disabled={false}
            />
          </div>
        </div>
      </div>
      {/* Datos de contacto */}
      <div>
        <h3 className="font-semibold mb-2">Datos de contacto</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="contact.firstName">Nombre</Label>
            <Input name="contact.firstName" value={values.contact.firstName} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="contact.lastName">Apellido</Label>
            <Input name="contact.lastName" value={values.contact.lastName} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="contact.phone">Teléfono</Label>
            <Input ref={contactPhoneRef} name="contact.phone" value={values.contact.phone} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="contact.email">Email</Label>
            <Input name="contact.email" value={values.contact.email} onChange={handleChange} type="email" />
          </div>
          <div>
            <Label htmlFor="contact.position">Cargo</Label>
            <Input name="contact.position" value={values.contact.position} onChange={handleChange} />
          </div>
        </div>
      </div>
      {/* Datos de convenio y sindicales */}
      <div>
        <h3 className="font-semibold mb-2">Datos de convenio y sindicales</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="labor.category">Categoría</Label>
            <Input name="labor.category" value={values.labor.category} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="labor.agreement">Convenio</Label>
            <Input name="labor.agreement" value={values.labor.agreement} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="labor.union">Sindicato</Label>
            <Input name="labor.union" value={values.labor.union} onChange={handleChange} />
          </div>
        </div>
      </div>
      {/* Datos bancarios */}
      <div>
        <h3 className="font-semibold mb-2">Datos bancarios</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="bank.bankName">Banco</Label>
            <Input name="bank.bankName" value={values.bank.bankName} onChange={handleChange} />
          </div>
          <div>
            <Label htmlFor="bank.cbu">CBU</Label>
            <Input ref={cbuRef} name="bank.cbu" value={values.bank.cbu} onChange={handleChange} maxLength={22} required />
          </div>
          <div>
            <Label htmlFor="bank.savingsAccount">Caja de ahorro</Label>
            <Input name="bank.savingsAccount" value={values.bank.savingsAccount} onChange={handleChange} />
          </div>
        </div>
      </div>
      <div>
        <Label htmlFor="active" className="flex items-center gap-2">
          <Checkbox name="active" checked={values.active} onCheckedChange={(checked: boolean) => handleChange({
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
  );
};
