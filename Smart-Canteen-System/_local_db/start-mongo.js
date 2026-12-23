/**
 * Starts a real local MongoDB (mongod) instance on 127.0.0.1:27017
 * with persistent data stored in ./data (no admin rights or signup required).
 * Stop anytime with Ctrl+C.
 */
const fs = require('fs');
const path = require('path');
const { MongoMemoryServer } = require('mongodb-memory-server');

const dataDir = path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });

async function main() {
  const mongod = await MongoMemoryServer.create({
    instance: {
      ip: '127.0.0.1',
      port: 27017,
      dbName: 'freshbite_canteen',
      dbPath: dataDir,
      storageEngine: 'wiredTiger',
    },
  });

  console.log('====================================================');
  console.log('Local MongoDB is RUNNING!');
  console.log('URI: mongodb://127.0.0.1:27017/freshbite_canteen');
  console.log('Data folder:', dataDir);
  console.log('Keep this terminal open while running FreshBite.');
  console.log('====================================================');

  const shutdown = async () => {
    console.log('\nStopping MongoDB gracefully...');
    await mongod.stop();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((err) => {
  console.error('Failed to start local MongoDB:', err);
  process.exit(1);
});
