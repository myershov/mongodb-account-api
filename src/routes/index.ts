import { Express } from 'express';
import { accountRouter } from '@modules/account/routes';
import { setupSwagger } from '@config/swagger';

/**
 * @name initializeRoutes
 * @description Registers all application routes including the root route, Swagger documentation, and account routes
 */
export function initializeRoutes(app: Express): void {
  app.get('/', (req, res) => {
    res.json({ message: 'Hello, World!' });
  });

  setupSwagger(app);

  app.use('/accounts', accountRouter);
}
