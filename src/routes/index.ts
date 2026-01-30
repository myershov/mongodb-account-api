import { Express } from 'express';

export function initializeRoutes(app: Express): void {
  app.get('/', (req, res) => {
    res.json({ message: 'Hello, World!' });
  });
}
