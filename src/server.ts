import './config';

import express from 'express';
import { initializeRoutes } from './routes';
import { connectDatabase } from './database';
import { initializeMiddleware } from './middleware';

const app = express();
const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    initializeMiddleware(app);

    await connectDatabase();

    initializeRoutes(app);
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
