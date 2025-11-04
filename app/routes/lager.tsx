// ============================================
// app/routes/lager.tsx
// ============================================
import { useLoaderData } from 'react-router';
import type { Route } from './+types/lager';
import { requirePermission } from '~/auth.server';
import { AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';

export async function loader({ request }: Route.LoaderArgs) {
    const user = await requirePermission(request, 'lager');

    // Demo-Daten
    const inventory = [
        { id: 1, sku: 'SKU-001', name: 'Äpfel Royal Gala', stock: 450, minStock: 200, status: 'ok' },
        { id: 2, sku: 'SKU-002', name: 'Bananen Premium', stock: 180, minStock: 300, status: 'low' },
        { id: 3, sku: 'SKU-003', name: 'Orangen Valencia', stock: 50, minStock: 150, status: 'critical' },
        { id: 4, sku: 'SKU-004', name: 'Tomaten Cherry', stock: 890, minStock: 200, status: 'ok' }
    ];

    return { user, inventory };
}

export default function Lager({ loaderData }: Route.ComponentProps) {
    const { inventory } = loaderData;

    return (
        <div className="p-8">
            <div className="mb-6">
                <h2 className="text-3xl font-bold text-gray-900">Lager</h2>
                <p className="text-gray-600 mt-1">Bestandsübersicht und Lagerverwaltung</p>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">SKU</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Artikel</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bestand</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mindestbestand</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                    {inventory.map(item => (
                        <tr key={item.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-gray-600">
                                {item.sku}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                                {item.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className="font-semibold text-gray-900">{item.stock}</span>
                                <span className="text-gray-500 text-sm ml-1">Einheiten</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                                {item.minStock}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                {item.status === 'ok' && (
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Ausreichend
                    </span>
                                )}
                                {item.status === 'low' && (
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
                      <TrendingDown className="w-3 h-3 mr-1" />
                      Niedrig
                    </span>
                                )}
                                {item.status === 'critical' && (
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      Kritisch
                    </span>
                                )}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
