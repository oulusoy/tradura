// ============================================
// app/routes/product.tsx
// ============================================
import { useLoaderData, Form } from 'react-router';
import type { Route } from './+types/product';
import { requirePermission } from '~/auth.server';
import { Plus, Edit, Trash2, Package } from 'lucide-react';

export async function loader({ request }: Route.LoaderArgs) {
    const user = await requirePermission(request, 'product');

    // Demo-Produktdaten
    const products = [
        {
            id: 1,
            name: 'Tomate',
            unit: '1 kg',
            basePrice: '5.99 €',
            customPricing: true,
            category: 'Gemüse',
            stock: 450,
            sku: 'PROD-001'
        },
        {
            id: 2,
            name: 'Gurke',
            unit: '1 kg',
            basePrice: '3.49 €',
            customPricing: false,
            category: 'Gemüse',
            stock: 320,
            sku: 'PROD-002'
        },
        {
            id: 3,
            name: 'Apfel Royal Gala',
            unit: '1 kg',
            basePrice: '4.99 €',
            customPricing: true,
            category: 'Obst',
            stock: 580,
            sku: 'PROD-003'
        },
        {
            id: 4,
            name: 'Banane',
            unit: '1 kg',
            basePrice: '2.99 €',
            customPricing: false,
            category: 'Obst',
            stock: 420,
            sku: 'PROD-004'
        },
        {
            id: 5,
            name: 'Paprika rot',
            unit: '1 kg',
            basePrice: '6.49 €',
            customPricing: true,
            category: 'Gemüse',
            stock: 210,
            sku: 'PROD-005'
        },
        {
            id: 6,
            name: 'Orange',
            unit: '1 kg',
            basePrice: '3.99 €',
            customPricing: false,
            category: 'Obst',
            stock: 390,
            sku: 'PROD-006'
        }
    ];

    return { user, products };
}

export async function action({ request }: Route.ActionArgs) {
    const user = await requirePermission(request, 'product');
    const formData = await request.formData();

    const action = formData.get('_action');
    const productId = formData.get('productId');

    if (action === 'delete') {
        console.log(`Delete product ${productId}`);
    }

    if (action === 'edit') {
        console.log(`Edit product ${productId}`);
    }

    return null;
}

export default function Produkt({ loaderData }: Route.ComponentProps) {
    const { products } = loaderData;

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900">Produkte</h2>
                    <p className="text-gray-600 mt-1">Übersicht aller Produkte</p>
                </div>
                <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center space-x-2">
                    <Plus className="w-5 h-5" />
                    <span>Neues Produkt anlegen</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => (
                    <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition">
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center">
                                    <div className="bg-green-100 rounded-lg p-3 mr-3">
                                        <Package className="w-6 h-6 text-green-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-900">{product.name}</h3>
                                        <p className="text-sm text-gray-500">{product.category}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 mb-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Einheit:</span>
                                    <span className="font-medium text-gray-900">{product.unit}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Basispreis:</span>
                                    <span className="font-bold text-lg text-indigo-600">{product.basePrice}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Bestand:</span>
                                    <span className="font-medium text-gray-900">{product.stock} kg</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">SKU:</span>
                                    <span className="font-mono text-xs text-gray-500">{product.sku}</span>
                                </div>
                            </div>

                            {product.customPricing && (
                                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                    <p className="text-xs text-blue-800 font-medium flex items-center">
                                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                                        Individuelle Preisanpassung möglich
                                    </p>
                                </div>
                            )}

                            <div className="flex space-x-2 pt-4 border-t">
                                <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 transition">
                                    <Edit className="w-4 h-4" />
                                    <span className="text-sm font-medium">Bearbeiten</span>
                                </button>
                                <Form method="post" className="flex-1">
                                    <input type="hidden" name="_action" value="delete" />
                                    <input type="hidden" name="productId" value={product.id} />
                                    <button
                                        type="submit"
                                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        <span className="text-sm font-medium">Löschen</span>
                                    </button>
                                </Form>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">💡 Hinweis:</h3>
                <p className="text-sm text-blue-800">
                    Produkte mit individueller Preisanpassung erlauben kundenspezifische Preise.
                    Dies ist nützlich für Großkunden mit speziellen Konditionen.
                </p>
            </div>
        </div>
    );
}