import { test } from 'node:test';
import assert from 'node:assert/strict';
import catalogue from '../api/catalogue-state.js';
import retractation from '../api/retractation.js';
import checkout from '../api/checkout.js';

function call(handler, method) {
  const headers = {};
  const response = {
    code: 0,
    body: null,
    setHeader(key, value) { headers[key.toLowerCase()] = value; },
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; return this; }
  };
  handler({ method }, response);
  return { ...response, headers };
}

test('Catalogue state is public but checkout remains disabled', () => {
  const result = call(catalogue, 'GET');
  assert.equal(result.code, 200);
  assert.equal(result.body.checkoutEnabled, false);
  assert.deepEqual(result.body.availableSkus, []);
  assert.equal(result.body.cgvUrl, null);
  assert.equal(result.headers['cache-control'], 'no-store');
});
test('Catalogue cannot be modified by HTTP POST', () => {
  assert.equal(call(catalogue, 'POST').code, 405);
});
test('Withdrawal availability is false until a verified storage/email backend exists', () => {
  const r = call(retractation, 'GET');
  assert.equal(r.code, 200);
  assert.equal(r.body.available, false);
  assert.equal(r.body.contact, 'labrech44@iaoupasia.com');
});
test('Withdrawal POST never falsely acknowledges customer information', () => {
  const r = call(retractation, 'POST');
  assert.equal(r.code, 503);
  assert.equal(r.body.ok, false);
  assert.ok(!('reference' in r.body));
});
test('Checkout POST cannot initiate Stripe payment', () => {
  const r = call(checkout, 'POST');
  assert.equal(r.code, 503);
  assert.equal(r.body.ok, false);
  assert.ok(!('checkoutUrl' in r.body));
});
test('Checkout GET is rejected', () => {
  assert.equal(call(checkout, 'GET').code, 405);
});
