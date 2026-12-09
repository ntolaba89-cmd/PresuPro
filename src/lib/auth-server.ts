
import 'server-only';

import { createSupabaseServerClient } from '@/lib/supabase-server';

/**
 * Devuelve el usuario Supabase verificado para la solicitud actual.
 * Nunca se debe confiar en un ID enviado por el navegador.
 */
export async function getAuthenticatedUser() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return user;
}
