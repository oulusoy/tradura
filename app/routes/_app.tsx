// ============================================
// app/routes/_app.tsx - Protected Layout
// ============================================
import { Outlet, useLoaderData, Form, NavLink, redirect } from 'react-router';
import type { Route } from './+types/_app';
import { requireAuth, getUserPermissions } from '~/auth.server';
import { canAccess } from '~/utils/permissions';
import { LogOut, Package, Users, Settings, Warehouse, Package2, PersonStanding } from 'lucide-react';

export async function loader({ request }: Route.LoaderArgs) {
    const user = await requireAuth(request);
    const permissions = getUserPermissions(user);
    return { user, permissions };
}

export async function action({ request }: Route.ActionArgs) {
    // Logout Action - Cookie löschen und zu Login weiterleiten
    const headers = new Headers();
    headers.append('Set-Cookie', 'userId=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax');

    return redirect('/login', { headers });
}

export default function AppLayout({ loaderData }: Route.ComponentProps) {
    const { user, permissions } = loaderData;

    const navItems = [
        { to: '/', icon: Package, label: 'Bestellungen', permission: 'order' },
        { to: '/product', icon: Package2, label: 'Product', permission: 'product' },
        { to: '/lager', icon: Warehouse, label: 'Lager', permission: 'lager' },
        { to: '/kunden', icon: Users, label: 'Kunden', permission: 'customer' },
        { to: '/mitarbeiter', icon: Users, label: 'Mitarbeiter', permission: 'employee' },
        { to: '/einstellungen', icon: Settings, label: 'Einstellungen', permission: 'einstellungen' },
        { to: '/personal', icon: PersonStanding, label: 'Personal', permission: 'staff' }
    ];

    return (
        <div className="flex h-screen">
            {/* Sidebar */}
            <div className="bg-indigo-900 text-white w-64 flex flex-col">
                <div className="p-6 border-b border-indigo-800">
                    <h1 className="text-2xl font-bold">Großhandel</h1>
                    <p className="text-indigo-300 text-sm mt-1">{user.name}</p>
                    <span className="inline-block mt-2 px-3 py-1 bg-indigo-700 rounded-full text-xs">
                        {user.role.toUpperCase()}
                    </span>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {navItems.map(item =>
                        canAccess(permissions, item.permission) && (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.to === '/'}
                                className={({ isActive }) =>
                                    `flex items-center space-x-3 px-4 py-3 rounded-lg transition ${isActive ? 'bg-indigo-800' : 'hover:bg-indigo-800'
                                    }`
                                }
                            >
                                <item.icon className="w-5 h-5" />
                                <span>{item.label}</span>
                            </NavLink>
                        )
                    )}
                </nav>

                <div className="p-4 border-t border-indigo-800">
                    <Form method="post" action="/logout">
                        <button
                            type="submit"
                            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-indigo-800 transition text-red-300 hover:text-red-200"
                        >
                            <LogOut className="w-5 h-5" />
                            <span>Abmelden</span>
                        </button>
                    </Form>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto bg-gray-100">
                <Outlet />
            </div>
        </div>
    );
}