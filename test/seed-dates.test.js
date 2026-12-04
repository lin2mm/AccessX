// Sample data must not expire (store/bootstrap.js resolveRelativeDates). The demo contractor
// shipped with validTo 2026-11-18; after that date codes for it were refused and the
// access-review and cross-tenant isolation gates failed in CI on a docs-only commit.
const test = require('node:test');
const assert = require('node:assert');
const { resolveRelativeDates } = require('../store/bootstrap');
const seed = require('../data/acl.json');

test('seed: no person in the shipped sample has a fixed expiry date', () => {
  for (const u of seed.users || []) assert.equal(u.validTo, undefined, `${u.id} has a fixed validTo; use validToDays`);
  assert.ok((seed.users || []).some(u => typeof u.validToDays === 'number'), 'the sample still has a contractor with an end date');
});

test('resolveRelativeDates: days become a date from "now"; legacy dates are untouched', () => {
  const now = Date.parse('2030-01-01T00:00:00Z');
  const out = resolveRelativeDates({ users: [{ id: 'a', validToDays: 90 }, { id: 'b', validTo: '2020-05-05T00:00:00Z', validToDays: 5 }, { id: 'c' }] }, now);
  assert.deepEqual(out.users, [
    { id: 'a', validTo: '2030-04-01T00:00:00.000Z' },
    { id: 'b', validTo: '2020-05-05T00:00:00Z' },
    { id: 'c' },
  ]);
  const plain = { users: [{ id: 'x', validTo: '2021-01-01T00:00:00Z' }] };
  assert.equal(resolveRelativeDates(plain), plain, 'data without validToDays is returned as is');
});

test('a freshly seeded tenant: the demo contractor expires ~90 days from today and can get a code', async t => {
  const { boot } = require('../support/boot');
  const api = await boot({ ADMIN_TOKEN: 'o' });
  t.after(api.close);
  const users = (await api.call('GET', '/api/users', { token: 'o' })).body.users;
  const clean = users.find(u => u.id === 'u3');
  assert.ok(clean && clean.validTo, 'CleanCo has an end date');
  const days = (Date.parse(clean.validTo) - Date.now()) / 864e5;
  assert.ok(days > 89 && days <= 90, `CleanCo ends in ${days.toFixed(2)} days`);
  const r = await api.call('POST', '/api/passcode', { token: 'o', body: { lockId: 9003, userId: 'u3', acknowledgeScheduleGap: true } });
  assert.equal(r.status, 200, JSON.stringify(r.body));
});
