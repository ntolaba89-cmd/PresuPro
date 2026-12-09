
import { notFound, redirect } from 'next/navigation';
import { getAuthenticatedUser } from '@/lib/auth-server';
import { prisma } from '@/lib/db';
import { QuoteView } from '@/components/custom/quote-view';

export default async function QuoteViewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect('/login');
  }

  const { id } = await params;

  // Buscar el presupuesto y verificar que pertenezca al usuario.
  const quote = await prisma.quote.findFirst({
    where: {
      id,
      userId: user.id,
    },
    select: {
      id: true,
    },
  });

  if (!quote) {
    notFound();
  }

  return <QuoteView id={quote.id} />;
}
