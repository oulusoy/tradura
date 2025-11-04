// ============================================
// app/routes/unauthorized.tsx
// ============================================
import { Link } from 'react-router';

export default function Unauthorized() {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Keine Berechtigung</h1>
                <p className="text-gray-600 mb-6">Sie haben keinen Zugriff auf diesen Bereich.</p>
                <Link to="/" className="text-indigo-600 hover:text-indigo-800">
                    Zurück zum Dashboard
                </Link>
            </div>
        </div>
    );
}