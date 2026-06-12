// src/app/api/projects/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { query, queryOne } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import type { Project } from '@/types';

export async function GET() {
  try {
    const payload = await requireAuth();
    let projects: Project[];
    if (payload.role === 'admin') {
      projects = await query<Project>('SELECT * FROM projects ORDER BY created_at DESC');
    } else {
      projects = await query<Project>(
        'SELECT * FROM projects WHERE user_id = ? ORDER BY created_at DESC',
        [payload.userId]
      );
    }
    return NextResponse.json({ success: true, data: projects });
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'UNAUTHENTICATED') {
      return NextResponse.json({ error: 'Nicht angemeldet.' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Serverfehler.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const payload = await requireAuth('admin');
    const body = await req.json();
    const {
      user_id, name, type, description, price,
      contact_person, admin_notes, order_date, shoot_date,
      delivery_date, status = 'inquiry', progress_percent = 0,
    } = body;

    if (!user_id || !name || !type) {
      return NextResponse.json({ error: 'Pflichtfelder fehlen.' }, { status: 400 });
    }

    await query(
      `INSERT INTO projects
        (user_id, name, type, description, price, status, progress_percent,
         contact_person, admin_notes, order_date, shoot_date, delivery_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [user_id, name, type, description, price, status, progress_percent,
       contact_person, admin_notes, order_date, shoot_date, delivery_date]
    );

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err: unknown) {
    if (err instanceof Error && (err.message === 'UNAUTHENTICATED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: 'Zugriff verweigert.' }, { status: 403 });
    }
    return NextResponse.json({ error: 'Serverfehler.' }, { status: 500 });
  }
}
