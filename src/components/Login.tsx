import { navigate } from "astro:transitions/client"
import { useCallback, useState, type FC, type FormEvent } from "react"

export const Login: FC = () => {
	const [error, setError] = useState("")
	const onSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		const formData = new FormData(e.target as HTMLFormElement)
		const response = await fetch("/api/login", {
			method: "POST",
			body: formData,
		})
		const data = await response.json()
		if (data?.success) {
			return navigate("/home")
		}
		setError(data?.message || "Error al iniciar sesión")
	}, [])
	return (
		<div className='w-full max-w-md bg-white rounded-2xl shadow-lg p-8'>
			<h2 className='text-2xl font-bold text-center text-gray-800 mb-6'>Iniciar Sesión</h2>

			<form className='space-y-5' onSubmit={onSubmit}>
				<div>
					<label htmlFor='username' className='block text-sm font-medium text-gray-700 mb-1'>
						Correo electrónico
					</label>
					<input
						type='email'
						id='username'
						name='username'
						placeholder='usuario@ejemplo.com'
						required
						className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none'
					/>
				</div>

				<div>
					<label htmlFor='password' className='block text-sm font-medium text-gray-700 mb-1'>
						Contraseña
					</label>
					<input
						type='password'
						id='password'
						name='password'
						placeholder='••••••••'
						required
						className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none'
					/>
					{error && <p className='text-sm text-red-600 text-center mt-2'>{error}</p>}
				</div>

				<button type='submit' className='w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition'>
					Entrar
				</button>
			</form>

			<p className='text-sm text-gray-600 text-center mt-6'>
				¿No tienes cuenta?
				<a href='/register' className='text-indigo-600 hover:underline'>
					Regístrate
				</a>
			</p>
		</div>
	)
}
