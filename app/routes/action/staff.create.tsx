import { createUserInCognito } from '../../auth.server';

export async function action({ request }: Route.ActionArgs) {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    console.log(data)

    const username = data.email as string;
    const password = "abc123!";
    const role = data.role as Role;
    const name = data.firstname + data.lastname as string;

    if (!username || !password || !role || !name) {
        return { success: false, error: "Bitte alle Felder ausfüllen" };
    }

    try {
        const result = await createUserInCognito(username, password, role, name);

        if (!result.success) {
            // Fehler vom Cognito Client zurückgeben
            return { success: false, error: result.error };
        }

        return { success: true };
    } catch (err: any) {
        console.error("Unexpected error creating user:", err);
        return { success: false, error: err.message || "Unbekannter Fehler" };
    }
}

export default function Staff({ loaderData }: Route.ComponentProps) {
    return null;
}
