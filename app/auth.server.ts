
// ============================================
// app/auth.server.ts - Server-side Auth Logic
// ============================================
import { redirect } from 'react-router';
import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";
import {
    CognitoIdentityProviderClient,
    AdminCreateUserCommand,
    AdminSetUserPasswordCommand
} from "@aws-sdk/client-cognito-identity-provider";

const dynamoClient = new DynamoDBClient({
    region: "eu-central-1",
    endpoint: process.env.DYNAMO_ENDPOINT || "http://dynamodb-local:8000",
});

const cognitoClient = new CognitoIdentityProviderClient({
    region: "eu-central-1",
    endpoint: "http://localhost:9229",
    credentials: { accessKeyId: "test", secretAccessKey: "test" }
});

export const ROLES = {
    ADMIN: 'admin',
    MANAGER: 'manager',
    VERKAUF: 'verkauf',
    LAGER: 'lager',
    READONLY: 'readonly'
} as const;

export async function createUserInCognito(
    username: string,
    password: string,
    role: Role,
    name: string
) {
    try {
        const createUserResult = await cognitoClient.send(
            new AdminCreateUserCommand({
                UserPoolId: "local_6tFUU2BH", // TODO process.env.COGNITO_USER_POOL_ID!,
                Username: username,
                UserAttributes: [
                    { Name: 'custom:role', Value: role },
                    { Name: 'name', Value: name }
                ],
                MessageAction: 'SUPPRESS' // Keine E-Mail senden
            })
        );

        await cognitoClient.send(
            new AdminSetUserPasswordCommand({
                UserPoolId: "local_6tFUU2BH",
                Username: username,
                Password: password,
                Permanent: true
            })
        );

        const sub = createUserResult.User?.Username || username; // oder User.Attributes.find(a => a.Name==='sub')?.Value

        return {
            success: true,
            user: { username, sub, role, name }
        };
    } catch (error: any) {
        console.error("Error creating user in Cognito:", error);
        return {
            success: false,
            error: error.message || "Unknown error"
        };
    }
}


export type Role = typeof ROLES[keyof typeof ROLES];

export interface User {
    id: number;
    username: string;
    role: Role;
    name: string;
}

export const PERMISSIONS: Record<Role, string[]> = {
    [ROLES.ADMIN]: ['order', 'lager', 'customer', 'mitarbeiter', 'einstellungen', 'product', 'staff'],
    [ROLES.MANAGER]: ['order', 'lager', 'customer', 'mitarbeiter', 'product'],
    [ROLES.VERKAUF]: ['order', 'customer'],
    [ROLES.LAGER]: ['lager', 'order'],
    [ROLES.READONLY]: ['order', 'customer', 'lager']
};

// Demo Users (In Produktion: Datenbank)
const DEMO_USERS = [
    { id: 1, username: 'admin', password: 'admin123', role: ROLES.ADMIN, name: 'Max Mustermann' },
    { id: 2, username: 'manager', password: 'manager123', role: ROLES.MANAGER, name: 'Anna Schmidt' },
    { id: 3, username: 'verkauf', password: 'verkauf123', role: ROLES.VERKAUF, name: 'Tom Weber' },
    { id: 4, username: 'lager', password: 'lager123', role: ROLES.LAGER, name: 'Lisa Müller' }
];

// User aus Session holen
export async function getUserFromSession(request: Request): Promise<User | null> {
    const cookieHeader = request.headers.get('Cookie');
    if (!cookieHeader) return null;

    // Parse userId aus Cookie
    const cookies = Object.fromEntries(
        cookieHeader.split('; ').map(c => c.split('='))
    );
    const userId = cookies.userId ? parseInt(cookies.userId) : null;

    if (!userId) return null;

    // In Produktion: Datenbank-Abfrage
    const user = DEMO_USERS.find(u => u.id === userId);
    if (!user) return null;

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
}

// Login-Funktion
export async function login(username: string, password: string) {
    const user = DEMO_USERS.find(
        u => u.username === username && u.password === password
    );

    if (!user) {
        return { error: 'Ungültige Anmeldedaten' };
    }

    const { password: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword };
}

// Berechtigungsprüfung (Server-only)
export function hasPermission(user: User | null, permission: string): boolean {
    if (!user) return false;
    return PERMISSIONS[user.role]?.includes(permission) || false;
}

// Permissions für User berechnen und zurückgeben
export function getUserPermissions(user: User): string[] {
    return PERMISSIONS[user.role] || [];
}

// Geschützte Route - wirft Redirect wenn nicht authentifiziert
export async function requireAuth(request: Request) {
    const user = await getUserFromSession(request);
    if (!user) {
        throw redirect('/login');
    }
    return user;
}

// Geschützte Route mit Berechtigung
export async function requirePermission(request: Request, permission: string) {
    const user = await requireAuth(request);
    if (!hasPermission(user, permission)) {
        throw redirect('/unauthorized');
    }
    return user;
}

