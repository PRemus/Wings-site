import { createClient } from '@supabase/supabase-js';
import { handleDeletionRequest } from '@/lib/deletion-request';
import { getWingsSupabaseConfig } from '@/lib/supabase-wings';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  // This route requests manual deletion. It has no privileged database client.
  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: 'Online requests are temporarily unavailable. Contact wings.app@yahoo.com for help.' }, { status: 503 });
  const { supabaseUrl, supabaseAnonKey } = getWingsSupabaseConfig();
  const auth = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return handleDeletionRequest(request, {
    verifyUser: async (token) => {
      const { data, error } = await auth.auth.getUser(token);
      return error ? null : data.user;
    },
    deliver: async ({ id, userId, email, confirmedAt }) => {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'Idempotency-Key': `account-deletion/${id}` },
        body: JSON.stringify({
          from: 'Wings Privacy <support@wingsapp.fit>',
          to: ['wings.app@yahoo.com'],
          subject: `Verified Wings account deletion request ${id.slice(0, 12)}`,
          text: `A user verified email ownership and explicitly requested permanent account deletion.\n\nAccount ID: ${userId}\nVerified email: ${email}\nConfirmed at: ${confirmedAt}\nReference: ${id}\n\nMANUAL ACTION REQUIRED: follow docs/account-deletion-requests.md. This email does not mean the account has been deleted. Do not identify the deletion target from a forwarded or modified email. Reconcile this authenticated account ID with the verified email in Supabase before processing.`,
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) throw new Error('Delivery failed');
    },
  });
}
