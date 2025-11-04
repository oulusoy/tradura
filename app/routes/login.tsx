// ============================================
// app/routes/login.tsx - Login Route
// ============================================
import { Form, redirect, useActionData, useNavigation } from 'react-router';
import type { Route } from './+types/login';
import { login, getUserFromSession } from '~/auth.server';
import { Shield } from 'lucide-react';

export async function loader({ request }: Route.LoaderArgs) {
    // Wenn bereits eingeloggt, redirect zu Bestellungen
    const user = await getUserFromSession(request);
    if (user) {
        return redirect('/');
    }
    return null;
}

export async function action({ request }: Route.ActionArgs) {
    const formData = await request.formData();
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    const result = await login(username, password);

    if (result.error) {
        return { error: result.error };
    }

    // Session erstellen und redirect
    return redirect('/', {
        headers: {
            'Set-Cookie': `userId=${result.user!!.id}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`
        }
    });
}

export default function Login({ actionData }: Route.ComponentProps) {
    const navigation = useNavigation();
    const isSubmitting = navigation.state === 'submitting';

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-full mb-4">
                        <Shield className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Großhändler Portal</h1>
                    <p className="text-gray-600">Melden Sie sich an um fortzufahren</p>
                </div>

                <Form method="post" className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Benutzername
                        </label>
                        <input
                            type="text"
                            name="username"
                            required
                            className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            placeholder="Benutzername eingeben"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Passwort
                        </label>
                        <input
                            type="password"
                            name="password"
                            required
                            className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            placeholder="Passwort eingeben"
                        />
                    </div>

                    {actionData?.error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                            {actionData.error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 transition"
                    >
                        {isSubmitting ? 'Anmelden...' : 'Anmelden'}
                    </button>
                </Form>

                <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-sm text-gray-600 text-center mb-2">Demo-Zugänge:</p>
                    <div className="text-xs text-gray-500 space-y-1">
                        <p>Admin: admin / admin123</p>
                        <p>Manager: manager / manager123</p>
                        <p>Verkauf: verkauf / verkauf123</p>
                        <p>Lager: lager / lager123</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
