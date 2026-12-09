
// @polsia:user-owned — quote detail endpoint.

import 'server-only';

import { NextResponse } from 'next/server';
import { getAuthenticatedUser } from '@/lib/auth-server';
import { normalizeQuote } from '@/lib/business/quotes';
import { prisma } from '@/lib/db';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  // Verificar la identidad del usuario.
  const user = await getAuthenticatedUser();

  if (!user) {
    return NextResponse.json(
      { error: 'Debes iniciar sesión para consultar este presupuesto.' },
      { status: 401 },
    );
  }

  const { id } = await params;

  try {
    // Buscar el presupuesto por ID y propietario.
    const quote = await prisma.quote.findFirst({
      where: {
        id,
        userId: user.id,
      },
      include: {
        items: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!quote) {
      return NextResponse.json(
        { error: 'Presupuesto no encontrado.' },
        { status: 404 },
      );
    }

    return NextResponse.json(normalizeQuote(quote));
  } catch {
    return NextResponse.json(
      { error: 'No hemos podido cargar el presupuesto. Inténtalo de nuevo.' },
      { status: 500 },
    );
  }
}
