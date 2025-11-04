// ============================================
// app/routes/kunden.tsx
// ============================================
import { useLoaderData } from 'react-router';
import type { Route } from './+types/customer';
import { requirePermission } from '~/auth.server';
import { Building2, Mail, Phone } from 'lucide-react';

export async function loader({ request }: Route.LoaderArgs) {
    const user = await requirePermission(request, 'customer');

    // Demo-Daten
    const customers = [
        { id: 1, name: 'Edeka Nord GmbH', contact: 'Hans Müller', email: 'mueller@edeka-nord.de', phone: '+49 40 12345678', orders: 24 },
        { id: 2, name: 'Rewe Süd AG', contact: 'Anna Schmidt', email: 'schmidt@rewe-sued.de', phone: '+49 89 87654321', orders: 18 },
        { id: 3, name: 'Kaufland Ost', contact: 'Peter Weber', email: 'weber@kaufland.de', phone: '+49 30 55555555', orders: 35 },
        { id: 4, name: 'Aldi West KG', contact: 'Lisa Becker', email: 'becker@aldi.de', phone: '+49 221 98765432', orders: 12 }
    ];

    return { user, customers };
}

export default function Customer({ loaderData }: Route.ComponentProps) {
    const { customers } = loaderData;

    return (
        <div className="p-8">
            <div className="mb-6">
                <h2 className="text-3xl font-bold text-gray-900">Kunden</h2>
                <p className="text-gray-600 mt-1">Übersicht aller Geschäftskunden</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {customers.map(customer => (
                    <div key={customer.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center">
                                <div className="bg-indigo-100 rounded-lg p-3 mr-4">
                                    <Building2 className="w-6 h-6 text-indigo-600" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900">{customer.name}</h3>
                                    <p className="text-gray-600 text-sm">{customer.contact}</p>
                                </div>
                            </div>
                            <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-semibold">
                {customer.orders} Bestellungen
              </span>
                        </div>

                        <div className="space-y-2 text-sm">
                            <div className="flex items-center text-gray-600">
                                <Mail className="w-4 h-4 mr-2" />
                                {customer.email}
                            </div>
                            <div className="flex items-center text-gray-600">
                                <Phone className="w-4 h-4 mr-2" />
                                {customer.phone}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
