// app/routes/logout.tsx
import { redirect } from 'react-router';
import type { Route } from './+types/logout';

export async function action({ request }: Route.ActionArgs) {
    const headers = new Headers();
    headers.append('Set-Cookie', 'userId=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax');

    return redirect('/login', { headers });
}

export async function loader() {
    return redirect('/login');
}