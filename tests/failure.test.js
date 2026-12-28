const test = require('node:test');
const assert = require('node:assert/strict');

test('Intentional failure for CI demonstration', () => {
    assert.equal(1, 2);
});
