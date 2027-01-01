import assert from 'node:assert/strict';
import { test, mock } from 'node:test';
import { createRequire } from 'node:module';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../dist/app.module.js';

test('HTTP discovery contract and invalid-input handling', async () => {
  const app = await NestFactory.create(AppModule, { logger: false });
  await app.listen(0, '127.0.0.1');
  try {
    const base = await app.getUrl();
    const health = await fetch(base + '/health');
    assert.equal(health.status, 200);
    assert.equal((await health.json()).status, 'ok');
    const response = await fetch(base + '/v1/demo/cleaners?postcode=E16AN');
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.demo, true);
    assert.equal(body.count, 2);
    assert.ok(body.data.every(person => person.demoOnly && person.serviceAreas.includes('E1')));
    const invalid = await fetch(base + '/v1/demo/cleaners?postcode=invalid');
    assert.equal(invalid.status, 400);
    const repeated = await fetch(base + '/v1/demo/cleaners?postcode=E1&postcode=E2');
    assert.equal(repeated.status, 400);
    for (const query of ['postcode[]=E1', 'postcode[area]=E1', 'postcode=E1&postcode=E2', 'postcod=E1', 'postcode=' + 'E'.repeat(33)]) {
      const rejected = await fetch(base + '/v1/demo/cleaners?' + query);
      assert.equal(rejected.status, 400, query);
      const error = await rejected.json();
      assert.equal(error.message, 'Enter a valid UK postcode or outward code (for example E1 or SW1A 1AA).');
      assert.equal('data' in error, false);
    }
    const unfiltered = await fetch(base + '/v1/demo/cleaners');
    assert.equal(unfiltered.status, 200);
    assert.equal((await unfiltered.json()).count, 3);
    const require = createRequire(import.meta.url);
    const service = require('../dist/demo.service.js');
    const failure = mock.method(service, 'findDemoCleaners', () => {
      throw new Error('internal diagnostic must not reach clients');
    });
    try {
      const failed = await fetch(base + '/v1/demo/cleaners?postcode=E1');
      assert.equal(failed.status, 500);
      assert.equal((await failed.json()).message, 'Internal server error');
    } finally {
      failure.mock.restore();
    }
    const missing = await fetch(base + '/not-a-route');
    assert.equal(missing.status, 404);
  } finally {
    await app.close();
  }
});
