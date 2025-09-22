
'use client'
import React from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const router = useRouter();

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		if (email === "admin" && password === "Gifedeagos.00") {
			router.push("/home");
		} else {
			setError("Usuario o contraseña incorrectos");
		}
	}

	return (
		<div className="flex min-h-screen items-center justify-center bg-gray-100">
			<div className="w-full max-w-md px-4">
				<form className="bg-white p-8 rounded-lg shadow-lg space-y-6" onSubmit={handleSubmit}>
					<h1 className="text-2xl font-bold text-center mb-6 text-gray-800">Iniciar sesión</h1>
					<div>
						<label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Usuario</label>
						<Input id="email" name="email" type="text" placeholder="admin" required className="mt-1" value={email} onChange={e => setEmail(e.target.value)} />
					</div>
					<div>
						<label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
						<Input id="password" name="password" type="password" placeholder="••••••••" required className="mt-1" value={password} onChange={e => setPassword(e.target.value)} />
					</div>
					{error && <div className="text-red-500 text-sm text-center">{error}</div>}
					<Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">Entrar</Button>
				</form>
			</div>
		</div>
	);
}
