import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { useFetcher } from 'react-router';
import { Fragment } from 'react';

export default function StaffModal({ open, onClose }: { open: boolean; onClose: () => void }) {
    const fetcher = useFetcher<{ success?: boolean; error?: string }>();

    return (
        <Transition show={open} as={Fragment} appear>
            <Dialog as="div" className="relative z-50" onClose={onClose}>
                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <DialogPanel className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg">
                        <DialogTitle className="text-gray-700 text-2xl font-bold mb-4">
                            Neuen Mitarbeiter anlegen
                        </DialogTitle>

                        {/* ---------------- Success / Error Messages ---------------- */}
                        {fetcher.data?.success && (
                            <div className="mb-4 p-3 bg-green-100 text-green-800 rounded-lg">
                                Benutzer erfolgreich erstellt!
                            </div>
                        )}
                        {fetcher.data?.error && (
                            <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
                                {fetcher.data.error}
                            </div>
                        )}

                        <fetcher.Form method="post" action='/personal/create' className="space-y-4">
                            <input name="firstname" required placeholder="Vorname" className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
                            <input name="lastname" required placeholder="Nachname" className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
                            <input name="email" required type="email" placeholder="Email" className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
                            <select name="role" required className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                                <option value="" disabled>Rolle auswählen</option>
                                <option value="admin">Admin</option>
                                <option value="manager">Manager</option>
                                <option value="viewer">Viewer</option>
                            </select>
                            <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 transition">
                                Speichern
                            </button>
                        </fetcher.Form>
                    </DialogPanel>
                </div>
            </Dialog>
        </Transition>
    );
}
