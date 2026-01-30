import { MongoClient, Db, Collection, Document } from 'mongodb';
import { getEnv, getEnvRequired } from '@utils/env';

const MONGODB_URI = getEnvRequired('MONGODB_URI');
const MONGODB_NAME = getEnv('MONGODB_DB_NAME', 'test');

let client: MongoClient | null = null;
let database: Db | null = null;

/**
 * @name connectDatabase
 * @description Establishes a connection to MongoDB and sets up event handlers
 */
export async function connectDatabase(): Promise<Db> {
  if (database) {
    console.log('Database already connected');
    return database;
  }

  try {
    console.log('Attempting to connect to MongoDB...');

    client = new MongoClient(MONGODB_URI);
    await client.connect();
    setupConnectionEventHandlers();
    database = client.db(MONGODB_NAME);

    console.log('MongoDB connected successfully');

    return database;
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
}

/**
 * @name disconnectDatabase
 * @description Closes the MongoDB connection and cleans up resources
 */
export async function disconnectDatabase(): Promise<void> {
  if (!database) {
    console.log('Database not connected');
    return;
  }

  if (!client) {
    console.log('Client not connected');
    return;
  }

  await client.close();
  client = null;
  database = null;
  console.log('MongoDB disconnected');
}

/**
 * @name setupConnectionEventHandlers
 * @description Sets up event handlers for MongoDB connection monitoring and graceful shutdown
 */
function setupConnectionEventHandlers(): void {
  // Process-level event handlers
  process.on('SIGINT', async () => {
    console.log('Process interrupted, closing MongoDB connection...');
    await disconnectDatabase();
    process.exit(0);
  });

  process.on('uncaughtException', async (err) => {
    console.error('Uncaught Exception:', err);
    await disconnectDatabase();
    process.exit(1);
  });

  process.on('unhandledRejection', async (err) => {
    console.error('Unhandled Rejection:', err);
    await disconnectDatabase();
    process.exit(1);
  });

  // Client-level event handlers
  if (!client) return;

  // Monitor connection pool events
  client.on('connectionPoolCreated', () => {
    console.log('MongoDB connection pool created');
  });

  client.on('connectionCreated', () => {
    console.log('MongoDB connection created');
  });

  client.on('connectionReady', () => {
    console.log('MongoDB connection ready');
  });

  // Monitor connection errors
  client.on('error', (err) => {
    console.error('MongoDB connection error:', err);
  });

  // Monitor connection pool closure
  client.on('connectionPoolClosed', () => {
    console.log('MongoDB connection pool closed');
  });

  // Monitor topology changes (server discovery, reconnection, etc.)
  client.on('topologyDescriptionChanged', (event) => {
    if (event.newDescription.type === 'Unknown') {
      console.warn('MongoDB topology changed: connection may be lost');
    }
  });
}

/**
 * @name getDatabase
 * @description Returns the database instance, connecting if not already connected
 */
export async function getDatabase(): Promise<Db> {
  if (!database) {
    database = await connectDatabase();
  }

  return database!;
}

/**
 * @name getCollection
 * @description Returns a MongoDB collection by name, ensuring the database is connected
 */
export async function getCollection<T extends Document>(
  name: string
): Promise<Collection<T>> {
  const database = await getDatabase();
  return database.collection<T>(name);
}
