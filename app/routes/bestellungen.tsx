// ============================================
// app/routes/bestellungen.tsx
// ============================================
import { useLoaderData } from 'react-router';
import type { Route } from './+types/bestellungen';
import { requirePermission } from '~/auth.server';
import { Package, Clock, CheckCircle, XCircle } from 'lucide-react';

export async function loader({ request }: Route.LoaderArgs) {
    const user = await requirePermission(request, 'bestellungen');

    // Demo-Daten
    const orders = [
        { id: 1, orderNumber: 'B-2024-001', customer: 'Edeka Nord', status: 'offen', items: 24, total: '2.450 €' },
        { id: 2, orderNumber: 'B-2024-002', customer: 'Rewe Süd', status: 'versendet', items: 18, total: '1.890 €' },
        { id: 3, orderNumber: 'B-2024-003', customer: 'Kaufland Ost', status: 'abgeschlossen', items: 35, total: '4.120 €' },
        { id: 4, orderNumber: 'B-2024-004', customer: 'Aldi West', status: 'offen', items: 12, total: '980 €' }
    ];

    return { user, orders };
}

const statusIcons = {
    offen: Clock,
    versendet: Package,
    abgeschlossen: CheckCircle,
    storniert: XCircle
};

const statusColors = {
    offen: 'bg-yellow-100 text-yellow-800',
    versendet: 'bg-blue-100 text-blue-800',
    abgeschlossen: 'bg-green-100 text-green-800',
    storniert: 'bg-red-100 text-red-800'
};

export default function Bestellungen({ loaderData }: Route.ComponentProps) {
    const { orders } = loaderData;

    return (
        <div className="p-8">
            <div className="mb-6">
                <h2 className="text-3xl font-bold text-gray-900">Bestellungen</h2>
                <p className="text-gray-600 mt-1">Übersicht aller Bestellungen</p>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bestellnummer</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kunde</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Artikel</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Summe</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                    {orders.map(order => {
                        const StatusIcon = statusIcons[order.status as keyof typeof statusIcons];
                        return (
                            <tr key={order.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                                    {order.orderNumber}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                                    {order.customer}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status as keyof typeof statusColors]}`}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                                    {order.items} Stück
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap font-semibold text-gray-900">
                                    {order.total}
                                </td>
                            </tr>
                        );
                    })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
