import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleDeletionRequest, type VerifiedUser } from '../lib/deletion-request.ts';

const now = 1800000000;
const user: VerifiedUser = { id: 'account-1', email: 'owner@example.test', email_confirmed_at: '2026-01-01' };
const claims = { sub: user.id, email: user.email, role: 'authenticated', exp: now + 3600, amr: [{ method: 'otp', timestamp: now - 10 }] };
const jwt = (payload: object) => `header.${Buffer.from(JSON.stringify(payload)).toString('base64url')}.signature`;
function request(payload: object = claims, body: object = { confirmed: true }, origin = 'https://www.wingsapp.fit') {
  return new Request('https://www.wingsapp.fit/api/account-deletion-request', {
    method: 'POST', headers: { origin, 'content-type': 'application/json', authorization: `Bearer ${jwt(payload)}` }, body: JSON.stringify(body),
  });
}

test('only server-verified identity is delivered; browser-supplied target is ignored', async () => {
  const delivered: unknown[] = [];
  const result = await handleDeletionRequest(request(claims, { confirmed: true, email: 'victim@example.test', userId: 'victim' }), {
    verifyUser: async () => user, deliver: async (value) => { delivered.push(value); }, now: () => now * 1000,
  });
  assert.equal(result.status, 200);
  assert.equal((delivered[0] as { email: string }).email, user.email);
  assert.equal((delivered[0] as { userId: string }).userId, user.id);
});

for (const [name, payload] of [
  ['password session', { ...claims, amr: [{ method: 'password', timestamp: now }] }],
  ['old verification even after token refresh', { ...claims, amr: [{ method: 'otp', timestamp: now - 901 }] }],
  ['future verification', { ...claims, amr: [{ method: 'otp', timestamp: now + 1 }] }],
  ['expired token', { ...claims, exp: now }],
  ['mismatched subject', { ...claims, sub: 'victim' }],
  ['mismatched email', { ...claims, email: 'victim@example.test' }],
  ['SMS OTP', { ...claims, phone: '+10000000000' }],
] as const) {
  test(`rejects ${name}`, async () => {
    const result = await handleDeletionRequest(request(payload), {
      verifyUser: async () => user, deliver: async () => { assert.fail('must not send'); }, now: () => now * 1000,
    });
    assert.equal(result.status, 401);
  });
}
test('rejects a fabricated token rejected by Supabase', async () => {
  const result = await handleDeletionRequest(request(), { verifyUser: async () => null, deliver: async () => assert.fail('must not send') });
  assert.equal(result.status, 401);
});
test('does not act on cross-origin requests or missing confirmation', async () => {
  const deps = { verifyUser: async () => user, deliver: async () => assert.fail('must not send') };
  assert.equal((await handleDeletionRequest(request(claims, { confirmed: true }, 'https://other.test'), deps)).status, 403);
  assert.equal((await handleDeletionRequest(request(claims, { confirmed: false }), deps)).status, 400);
});
test('does not report success if delivery fails', async () => {
  const result = await handleDeletionRequest(request(), {
    verifyUser: async () => user, deliver: async () => { throw new Error('provider error'); }, now: () => now * 1000,
  });
  assert.equal(result.status, 503);
});
test('retries for the same verification use the same delivery key', async () => {
  const keys: string[] = [];
  const deps = { verifyUser: async () => user, deliver: async ({ id }: { id: string }) => { keys.push(id); }, now: () => now * 1000 };
  await handleDeletionRequest(request(), deps); await handleDeletionRequest(request(), deps);
  assert.equal(keys[0], keys[1]);
});
