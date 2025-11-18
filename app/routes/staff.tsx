// ============================================
// app/routes/staff.tsx
// ============================================
import { useLoaderData, Form } from 'react-router';
import type { Route } from './+types/staff';
import { requirePermission } from '~/auth.server';
import { Edit, Plus } from 'lucide-react';
import { useState, Fragment } from 'react';
import StaffModal from '~/components/StaffModal';

export async function loader({ request }: Route.LoaderArgs) {
    const user = await requirePermission(request, 'staff');

    const staff = [
        { id: 1, name: 'Max Mustermann', role: 'Admin', status: 'active' },
        { id: 2, name: 'Anna Schmidt', role: 'Manager', status: 'inactive' },
        { id: 3, name: 'Tom Weber', role: 'Verkauf', status: 'active' }
    ];

    return { user, staff: staff };
}

export default function Staff({ loaderData }: Route.ComponentProps) {
    const { staff } = loaderData;
    const [openModal, setOpenModal] = useState(false);

    return (
        <div className="p-8 text-gray-800">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Personal</h2>
                    <p className="text-gray-600 mt-1">Übersicht aller Mitarbeiter</p>
                </div>
                <button onClick={() => setOpenModal(!openModal)} className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center space-x-2">
                    <Plus className="w-5 h-5" />
                    <span>Neuen Mitarbeiter anlegen</span>
                </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {staff.map(member => {
                            return (
                                <tr key={member.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                                        {member.name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                                        {member.role}
                                    </td>
                                    {

                                    }
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                                        {member.status}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                                        <button>
                                            <Edit className="w-5 h-5 text-indigo-600 hover:text-indigo-800 cursor-pointer" />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {openModal && (
                <StaffModal
                    open={openModal}
                    onClose={() => setOpenModal(false)}
                />
            )}

        </div>
    );
}
