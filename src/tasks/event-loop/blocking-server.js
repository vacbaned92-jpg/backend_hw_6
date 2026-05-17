const fastify = require('fastify')({ logger: false });
const PORT = 3000;
fastify.get('/fast', async (request, reply) => {
  return { message: 'I am fast' };
});
fastify.get('/slow', async (request, reply) => {
  let sum = 0;
  for (let i = 1; i <= 5_000_000_000; i++) {
    sum += i;
  }
  return { result: sum };
});
const start = async () => {
  try {
    await fastify.listen({ port: PORT });
    console.log(`Server running at http://localhost:${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
['SIGINT', 'SIGTERM'].forEach(signal => {
  process.on(signal, async () => {
    console.log(`\nReceived ${signal}, closing server...`);
    await fastify.close();
    console.log('Server closed');
    process.exit(0);
  });
});
start();