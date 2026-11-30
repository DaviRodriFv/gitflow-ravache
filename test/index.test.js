const { test } = require('node:test');
const assert = require('node:assert');
const server = require('../index');

test('responde Hello World', async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  const res = await fetch(`http://localhost:${port}/`);
  assert.strictEqual(res.status, 200);
  assert.strictEqual(await res.text(), 'Hello World!\n');
  server.close();
});
