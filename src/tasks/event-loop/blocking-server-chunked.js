const fastify = require('fastify')({ logger: false });
const PORT = 3000;

function heavySumInChunks(start, end, callback) {
  let sum = 0;
  let i = start;
  function doChunk() {
    const chunkSize = 100_000_000;
    const chunkEnd = Math.min(i + chunkSize, end + 1);
    for (; i < chunkEnd; i++) {
      sum += i;
    }
    if (i <= end) {
      setImmediate(doChunk);
    } else {
      callback(sum);
    }
  }
  doChunk();
}

fastify.get('/fast', async (request, reply) => {
  return { message: 'I am fast' };
});
fastify.get('/slow', async (request, reply) => {
  return new Promise((resolve) => {
    const start = 1;
    const end = 5_000_000_000;
    heavySumInChunks(start, end, (result) => {
      resolve({ result });
    });
  });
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