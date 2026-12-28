const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');

test('La page accueil retourne HTTP 200', async () => {
    const response = await request(app).get('/');
    assert.equal(response.status, 200);
    assert.ok(response.text.includes('Mini-Projet CI/CD'));
});

test('Health Check retourne HTTP 200', async () => {
    const response = await request(app).get('/api/health');
    assert.equal(response.status, 200);
    assert.equal(response.body.status, 'ok');
});

test('API version retourne une version valide', async () => {
    const response = await request(app).get('/api/version');
    assert.equal(response.status, 200);
    assert.match(response.body.version, /^V[0-9]+$/);
});

test('API version retourne le commit', async () => {
    const response = await request(app).get('/api/version');
    assert.equal(response.status, 200);
    assert.equal(
        response.body.commit,
        process.env.APP_VERSION || 'local'
    );
});

test('Une route inexistante retourne HTTP 404', async () => {
    const response = await request(app).get('/inexistante');
    assert.equal(response.status, 404);
});
