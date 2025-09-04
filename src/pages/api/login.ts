import type { APIRoute } from "astro"
export const POST: APIRoute = async ({ request }) => {
	const data = await request.formData()
	const username = data.get("username")
	const password = data.get("password")

	if (!username || !password) {
		return new Response(
			JSON.stringify({
				message: "Las credenciales son obligatorias",
				success: false,
			}),
			{ status: 400 }
		)
	}

	const response = await fetch("http://localhost:8080/api/auth/login", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			username: username,
			password: password,
		}),
	})

	if (response.status !== 200) {
		return new Response(
			JSON.stringify({
				message: "Credenciales incorrectas",
				success: false,
			}),
			{ status: 401 }
		)
	}

	return new Response(
		JSON.stringify({
			message: "Success!",
			success: true,
		}),
		{ status: 200 }
	)
}
