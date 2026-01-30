import { Express } from 'express';
import { accountRouter } from '../modules/account/routes';
import { setupSwagger } from '../config/swagger';

export function initializeRoutes(app: Express): void {
  app.get('/', (req, res) => {
    res.json({ message: 'Hello, World!' });
  });

  setupSwagger(app);

  app.use('/accounts', accountRouter);
}
