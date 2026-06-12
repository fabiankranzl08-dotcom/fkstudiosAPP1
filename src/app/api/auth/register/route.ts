// src/app/api/auth/register/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { query, queryOne } from '@/lib/db';
import { hashPassword, signToken, setAuthCookie } from '@/lib/auth';
import type { User } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const { first_name, last_name, email, password } = await req.json();

    if (!first_name || !last_name || !email || !password) {
      return NextResponse.json({ error: 'Alle Felder sind erforderlich.' }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json({ error: 'Passwort muss mindestens 8 Zeichen haben.' }, { status: 400 });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await queryOne('SELECT id FROM users WHERE email = ?', [normalizedEmail]);
    if (existing) {
      return NextResponse.json({ error: 'Diese E-Mail ist bereits registriert.' }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);
    await query(
      `INSERT INTO users (first_name, last_name, email, password_hash, role, is_active)
       VALUES (?, ?, ?, ?, 'customer', 1)`,
      [first_name.trim(), last_name.trim(), normalizedEmail, passwordHash]
    );

    const user = await queryOne<User>(
      'SELECT id, email, role FROM users WHERE email = ?',
      [normalizedEmail]
    );
    if (!user) throw new Error('User creation failed');

    // Default notification settings
    await query(
      `INSERT INTO notification_settings (user_id, preference) VALUES (?, 'push_email')`,
      [user.id]
    );

    const token = signToken({ userId: user.id, email: user.email, role: user.role });
    await setAuthCookie(token);

    return NextResponse.json({ success: true, data: { role: user.role } }, { status: 201 });
  } catch (err) {
    console.error('[register]', err);
    return NextResponse.json({ error: 'Serverfehler.' }, { status: 500 });
  }
}
