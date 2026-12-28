import assert from 'node:assert/strict';
import { test } from 'node:test';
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
    const missing = await fetch(base + '/not-a-route');
    assert.equal(missing.status, 404);
  } finally {
    await app.close();
  }
});
