import React from "react";
import { Input } from "@/components/ui/input";
import { MaskedInput } from "@/components/masked-input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { DatePicker } from "@/components/ui/date-picker";
import { GenderCombobox } from "@/components/ui/gender-combobox";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export interface EmployeeFormProps {
  form: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  isEdit?: boolean;
  onCancel?: () => void;
}

export const EmployeeForm: React.FC<EmployeeFormProps> = ({ form, onChange, onSubmit, isEdit = false, onCancel }) => (
  <form className="space-y-8" onSubmit={onSubmit}>
    {/* Datos personales */}
    <div>
      <h3 className="font-semibold mb-2">Datos personales</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Nombre</Label>
          <Input name="name" value={form.name} onChange={onChange} required />
        </div>
        <div>
          <Label htmlFor="lastname">Apellido</Label>
          <Input name="lastname" value={form.lastname} onChange={onChange} required />
        </div>
        <MaskedInput
          label="CUIL"
          name="cuil"
          value={form.cuil}
          onChange={onChange}
          mask="00-00000000-0"
          required
        />
        <MaskedInput
          label="DNI"
          name="dni"
          value={form.dni}
          onChange={onChange}
          mask="00.000.000"
          required
        />
        <div>
          <Label htmlFor="birthDate">Fecha de nacimiento</Label>
          <DatePicker
            value={form.birthDate ? new Date(form.birthDate) : undefined}
            onChange={(date: Date | undefined) => {
              onChange({
                target: {
                  name: "birthDate",
                  value: date ? date.toISOString().slice(0, 10) : ""
                }
              } as React.ChangeEvent<HTMLInputElement>);
            }}
            placeholder="Fecha de nacimiento"
          />
        </div>
        <div>
          <Label htmlFor="gender">Género</Label>
          <Select
            value={form.gender}
            onValueChange={value => {
              onChange({
                target: {
                  name: "gender",
                  value,
                }
              } as React.ChangeEvent<HTMLInputElement>);
            }}
          >
            <SelectTrigger className="w-full bg-white h-10 rounded-md border border-input px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
              <SelectValue placeholder="Selecciona género" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Masculino</SelectItem>
              <SelectItem value="female">Femenino</SelectItem>
              <SelectItem value="not_informed">No informado</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="address">Dirección</Label>
          <Input name="address" value={form.address} onChange={onChange} />
        </div>
        <div>
          <MaskedInput
            label="Teléfono"
            name="phone"
            value={form.phone}
            onChange={onChange}
            mask="(0000) 000 000"
            placeholder="(2657) 660 312"
            required={false}
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input name="email" value={form.email} onChange={onChange} type="email" />
        </div>
      </div>
    </div>
    {/* Datos laborales */}
    <div>
      <h3 className="font-semibold mb-2">Datos laborales</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="hireDate">Fecha de ingreso</Label>
          <DatePicker
            value={form.hireDate ? new Date(form.hireDate) : undefined}
            onChange={(date: Date | undefined) => {
              onChange({
                target: {
                  name: "hireDate",
                  value: date ? date.toISOString().slice(0, 10) : ""
                }
              } as React.ChangeEvent<HTMLInputElement>);
            }}
            placeholder="Fecha de ingreso"
          />
        </div>
        <div>
          <Label htmlFor="endDate">Fecha de egreso</Label>
          <DatePicker
            value={form.endDate ? new Date(form.endDate) : undefined}
            onChange={(date: Date | undefined) => {
              onChange({
                target: {
                  name: "endDate",
                  value: date ? date.toISOString().slice(0, 10) : ""
                }
              } as React.ChangeEvent<HTMLInputElement>);
            }}
            placeholder="Fecha de egreso"
          />
        </div>
        <div>
          <Label htmlFor="laborInfo.position">Cargo</Label>
          <Input name="laborInfo.position" value={form.laborInfo.position} onChange={onChange} />
        </div>
        <div>
          <Label htmlFor="laborInfo.convenio">Convenio</Label>
          <Input name="laborInfo.convenio" value={form.laborInfo.convenio} onChange={onChange} />
        </div>
        <div>
          <Label htmlFor="laborInfo.categoria">Categoría</Label>
          <Input name="laborInfo.categoria" value={form.laborInfo.categoria} onChange={onChange} />
        </div>
        <div>
          <Label htmlFor="laborInfo.sindicato">Sindicato</Label>
          <Input name="laborInfo.sindicato" value={form.laborInfo.sindicato} onChange={onChange} />
        </div>
        <div>
          <Label htmlFor="laborInfo.jornada">Jornada</Label>
          <Input name="laborInfo.jornada" value={form.laborInfo.jornada} onChange={onChange} />
        </div>
        <div>
          <Label htmlFor="laborInfo.modalidad">Modalidad</Label>
          <Input name="laborInfo.modalidad" value={form.laborInfo.modalidad} onChange={onChange} />
        </div>
      </div>
    </div>
    {/* Datos bancarios */}
    <div>
      <h3 className="font-semibold mb-2">Datos bancarios</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="bankInfo.banco">Banco</Label>
          <Input name="bankInfo.banco" value={form.bankInfo.banco} onChange={onChange} />
        </div>
        <div>
          <Label htmlFor="bankInfo.cbu">CBU</Label>
          <Input name="bankInfo.cbu" value={form.bankInfo.cbu} onChange={onChange} />
        </div>
        <div>
          <Label htmlFor="bankInfo.alias">Alias</Label>
          <Input name="bankInfo.alias" value={form.bankInfo.alias} onChange={onChange} />
        </div>
        <div>
          <Label htmlFor="bankInfo.accountType">Tipo de cuenta</Label>
          <Input name="bankInfo.accountType" value={form.bankInfo.accountType} onChange={onChange} />
        </div>
      </div>
    </div>
    <div className="flex gap-4 justify-end">
      {onCancel && (
        <Button type="button" variant="ghost" className="px-4 py-2 text-sm" onClick={onCancel}>
          Cancelar
        </Button>
      )}
      <Button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 font-semibold shadow">
        {isEdit ? "Actualizar empleado" : "Guardar empleado"}
      </Button>
    </div>
  </form>
);
