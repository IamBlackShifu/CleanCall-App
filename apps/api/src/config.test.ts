import assert from 'node:assert/strict';
import test from 'node:test';
import { readDemoConfig } from './config';

test('defaults bind the demo only to loopback', () => {
  assert.deepEqual(readDemoConfig({}), {
    port: 4000, host: '127.0.0.1',
    allowedOrigins: ['http://localhost:3000', 'http://localhost:8081']
  });
});

test('LAN exposure is explicit and origins are normalised', () => {
  assert.deepEqual(readDemoConfig({ HOST: '0.0.0.0', PORT: '4500', ADMIN_ORIGIN: 'https://example.test/' }), {
    port: 4500, host: '0.0.0.0', allowedOrigins: ['https://example.test', 'http://localhost:8081']
  });
});

test('invalid ports fail closed', () => {
  for (const PORT of ['', '0', '-1', '65536', '1.5', '4e3', ' 4000', 'abc']) {
    assert.throws(() => readDemoConfig({ PORT }), /PORT/);
  }
  assert.equal(readDemoConfig({ PORT: '65535' }).port, 65535);
});

test('invalid origins never become a wildcard CORS allowance', () => {
  for (const ADMIN_ORIGIN of ['', '*', 'null', 'file:///tmp', 'https://user:pass@example.test',
    'https://example.test/path', 'https://example.test/?q=x', 'https://example.test/#x']) {
    assert.throws(() => readDemoConfig({ ADMIN_ORIGIN }), /ADMIN_ORIGIN/);
  }
});

test('production and unintended bind hosts are rejected', () => {
  assert.throws(() => readDemoConfig({ NODE_ENV: 'production' }), /production/);
  assert.throws(() => readDemoConfig({ HOST: '' }), /HOST/);
  assert.throws(() => readDemoConfig({ HOST: 'example.test' }), /HOST/);
});
