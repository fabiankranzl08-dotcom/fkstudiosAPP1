// src/app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { queryOne } from '@/lib/db';
import { verifyPassword, signToken, setAuthCookie } from '@/lib/auth';
import type { User } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ error: 'E-Mail und Passwort erforderlich.' }, { status: 400 });
    }

    const user = await queryOne<User & { password_hash: string }>(
      'SELECT id, email, first_name, last_name, role, is_active, password_hash FROM users WHERE email = ?',
      [email.toLowerCase().trim()]
    );

    if (!user) {
      return NextResponse.json({ error: 'Ungültige Anmeldedaten.' }, { status: 401 });
    }
    if (!user.is_active) {
      return NextResponse.json({ error: 'Konto deaktiviert. Bitte Kontakt aufnehmen.' }, { status: 403 });
    }
    if (!(await verifyPassword(password, user.password_hash))) {
      return NextResponse.json({ error: 'Ungültige Anmeldedaten.' }, { status: 401 });
    }

    const token = signToken({ userId: user.id, email: user.email, role: user.role });
    await setAuthCookie(token);

    return NextResponse.json({
      success: true,
      data: { role: user.role, firstName: user.first_name },
    });
  } catch (err) {
    console.error('[login]', err);
    return NextResponse.json({ error: 'Serverfehler.' }, { status: 500 });
  }
}
