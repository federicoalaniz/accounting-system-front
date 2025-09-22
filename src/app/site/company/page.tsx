"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Eye, Pencil, Trash } from "lucide-react";
import { useEmpresa } from "@/context/empresa-context";



export default function EmpresasPage() {
	const router = useRouter();
	const [empresas, setEmpresas] = React.useState<any[]>([]);
	const [search, setSearch] = React.useState("");
	const { empresa, setEmpresa } = useEmpresa();
	useEffect(() => {
		fetch('http://localhost:8000/companies')
			.then(res => res.json())
			.then(data => setEmpresas(data));
	}, []);

	const handleEdit = (id: string) => {
		router.push(`/site/company/${id}`);
	};

	const handleDelete = (id: string) => {
		if (window.confirm('¿Seguro que deseas eliminar esta empresa?')) {
			fetch(`http://localhost:8000/companies/${id}`, {
				method: 'DELETE',
			})
				.then(res => res.json())
				.then(() => {
					setEmpresas(empresas.filter(e => e._id !== id));
				});
		}
	};

	const filteredEmpresas = empresas.filter(e => {
		const contacto = `${e.contact?.firstName || ''} ${e.contact?.lastName || ''}`.toLowerCase();
		return (
			(e.name || '').toLowerCase().includes(search.toLowerCase()) ||
			(e.cuit || '').toLowerCase().includes(search.toLowerCase()) ||
			contacto.includes(search.toLowerCase())
		);
	});

	return (
		<div className="">
			<div className="flex items-center justify-between mb-2">
				<h1 className="text-2xl font-bold">Empresas</h1>
				<Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
					onClick={() => router.push("/site/company/new")}
				>
					+ Agregar Empresa
				</Button>
			</div>
			<p className="text-gray-600 mb-8">Aqui agregar empresas. Al seleccionarlas se mostraran sus empleados.</p>
			<div className="mb-6 flex items-center gap-4">
				<Input
					placeholder="Buscar empresas..."
					className="w-full max-w-xl"
					value={search}
					onChange={e => setSearch(e.target.value)}
				/>
				<div className="flex gap-2">
					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger asChild>
								<Button
									className="bg-blue-500 text-white px-4 py-2 rounded shadow disabled:opacity-50 disabled:cursor-not-allowed"
									onClick={() => empresa && router.push(`/site/company/${empresa._id}/employees`)}
									disabled={!empresa}
								>
									Ver empleados
								</Button>
							</TooltipTrigger>
							{!empresa && (
								<TooltipContent
									side="top"
									className="bg-blue-700 text-white px-4 py-2 rounded shadow-lg border border-blue-400 text-sm font-medium"
								>
									Selecciona una empresa para ver sus empleados
								</TooltipContent>
							)}
						</Tooltip>
					</TooltipProvider>
					{/* Otros botones opcionales */}
					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger asChild>
								<Button className="bg-gray-100 text-gray-700 px-4 py-2 rounded shadow">Exportar</Button>
							</TooltipTrigger>
							<TooltipContent side="top" className="bg-gray-800 text-white px-4 py-2 rounded shadow-lg border border-gray-400 text-sm font-medium">
								Exporta la lista de empresas a un archivo
							</TooltipContent>
						</Tooltip>
					</TooltipProvider>
					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger asChild>
								<Button className="bg-gray-100 text-gray-700 px-4 py-2 rounded shadow">Importar</Button>
							</TooltipTrigger>
							<TooltipContent side="top" className="bg-gray-800 text-white px-4 py-2 rounded shadow-lg border border-gray-400 text-sm font-medium">
								Importa empresas desde un archivo
							</TooltipContent>
						</Tooltip>
					</TooltipProvider>
				</div>
			</div>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Nombre</TableHead>
						<TableHead>CUIT</TableHead>
						<TableHead>Contacto</TableHead>
						<TableHead className="text-center">Acciones</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{filteredEmpresas.map((empresaItem, idx) => (
						<TableRow
							key={empresaItem._id || idx}
							className={`transition-all duration-300 cursor-pointer ${empresa?._id === empresaItem._id ? 'bg-gray-600 shadow-[0_2px_12px_-4px_rgba(30,64,175,0.20)] text-white' : 'hover:bg-blue-100'}`}
							onClick={() => setEmpresa(empresaItem)}
						>
							<TableCell className={`${empresa?._id === empresaItem._id ? 'font-bold text-white' : ''}`}>{empresaItem.name}</TableCell>
							<TableCell className={`${empresa?._id === empresaItem._id ? 'text-white' : ''}`}>{empresaItem.cuit}</TableCell>
							<TableCell className={`${empresa?._id === empresaItem._id ? 'text-white' : ''}`}>{empresaItem.contact?.firstName} {empresaItem.contact?.lastName}</TableCell>
							<TableCell className={`flex gap-3 justify-center ${empresa?._id === empresaItem._id ? 'text-white' : ''}`}>
								<Button variant="ghost" size="icon" aria-label="View" className={`${empresa?._id === empresaItem._id ? 'text-white hover:text-black' : ''}`}>
									<Eye className="size-4" />
								</Button>
								<Button variant="ghost" size="icon" aria-label="Edit" onClick={() => handleEdit(empresaItem._id)} className={`${empresa?._id === empresaItem._id ? 'text-white hover:text-black' : ''}`}>
									<Pencil className="size-4" />
								</Button>
								<Button variant="ghost" size="icon" aria-label="Delete" onClick={() => handleDelete(empresaItem._id)}>
									<Trash className="size-4 text-red-500" />
								</Button>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}
