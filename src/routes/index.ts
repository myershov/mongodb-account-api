import { Express } from 'express';
import { accountRouter } from '../modules/account/routes';

export function initializeRoutes(app: Express): void {
  app.get('/', (req, res) => {
    res.json({ message: 'Hello, World!' });
  });

  app.use('/accounts', accountRouter);
}
