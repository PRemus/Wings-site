import { createHash } from 'node:crypto';

export type VerifiedUser = { id: string; email?: string; phone?: string; email_confirmed_at?: string };
type Dependencies = {
  verifyUser: (token: string) => Promise<VerifiedUser | null>;
  deliver: (request: { id: string; userId: string; email: string; confirmedAt: string }) => Promise<void>;
  now?: () => number;
};

const json = (body: object, status: number) => Response.json(body, {
  status, headers: { 'Cache-Control': 'no-store' },
});

/** No email/user ID supplied by the browser is ever used as the account target. */
export async function handleDeletionRequest(request: Request, deps: Dependencies): Promise<Response> {
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return json({ error: 'Please submit this request from the Wings website.' }, 403);
  }
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return json({ error: 'Invalid request.' }, 400);
  }
  const token = request.headers.get('authorization')?.match(/^Bearer ([^\s]+)$/)?.[1];
  if (!token || token.length > 16000) return json({ error: 'Verify your email first.' }, 401);
  const body = await request.text();
  if (body.length > 1024) return json({ error: 'Invalid request.' }, 400);
  let confirmed = false;
  try { confirmed = JSON.parse(body)?.confirmed === true; } catch { /* Invalid JSON. */ }
  if (!confirmed) return json({ error: 'Confirm your deletion request first.' }, 400);

  try {
    // Supabase Auth validates the token before we inspect its claims.
    const user = await deps.verifyUser(token);
    if (!user?.email || !user.email_confirmed_at) return json({ error: 'Verify your email first.' }, 401);
    let claims;
    try { claims = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString()); }
    catch { return json({ error: 'Verify your email again.' }, 401); }
    const now = Math.floor((deps.now?.() ?? Date.now()) / 1000);
    const proof = Array.isArray(claims.amr) && claims.amr.find((entry: { method?: string; timestamp?: number }) =>
      (entry.method === 'magiclink' || (entry.method === 'otp' && !claims.phone && !user.phone)) &&
      typeof entry.timestamp === 'number' && entry.timestamp <= now && now - entry.timestamp <= 900
    );
    if (claims.sub !== user.id || claims.email !== user.email || claims.role !== 'authenticated' ||
        typeof claims.exp !== 'number' || claims.exp <= now || !proof) {
      return json({ error: 'Use a fresh email verification link, then confirm within 15 minutes.' }, 401);
    }
    const id = createHash('sha256').update(`${user.id}:${proof.timestamp}`).digest('hex');
    await deps.deliver({ id, userId: user.id, email: user.email, confirmedAt: new Date(now * 1000).toISOString() });
    return json({ success: true, reference: id.slice(0, 12) }, 200);
  } catch {
    // Never log access tokens, email addresses or provider response bodies.
    return json({ error: 'Your request could not be delivered. Please try again or contact Wings support.' }, 503);
  }
}
