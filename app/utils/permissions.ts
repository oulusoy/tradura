// ============================================
// app/utils/permissions.ts - Client-safe Utils
// ============================================
import type { User } from '~/auth.server';

// Client-sichere Permission-Check Funktion
export function canAccess(userPermissions: string[], permission: string): boolean {
    return userPermissions.includes(permission);
}