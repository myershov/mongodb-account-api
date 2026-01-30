import express, { Express } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import { getEnvRequired } from '@utils/env';

/**
 * @name initializeMiddleware
 * @description Initializes and configures all Express middleware including security, CORS, logging, and body parsing
 */
export function initializeMiddleware(app: Express): void {
  app.use(helmet());

  app.use(
    cors({
      origin: getEnvRequired('ORIGIN_URL'),
      credentials: true,
    })
  );

  if (process.env.NODE_ENV === 'development') {
    app.use(morgan('combined'));
  }

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
}
