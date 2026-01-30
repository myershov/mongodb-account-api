import swaggerJsdoc from 'swagger-jsdoc';
import { Express } from 'express';
import swaggerUi from 'swagger-ui-express';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'MongoDB Account API',
      version: '1.0.0',
      description: 'RESTful API for managing accounts with MongoDB',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}`,
        description: 'Development server',
      },
    ],
    components: {
      schemas: {
        Account: {
          type: 'object',
          required: ['name', 'scope', 'createdAt'],
          properties: {
            _id: {
              type: 'string',
              description: 'MongoDB ObjectId',
              example: '507f1f77bcf86cd799439011',
            },
            name: {
              type: 'string',
              description: 'Account name',
              example: 'Example Account',
            },
            scope: {
              type: 'string',
              enum: ['account', 'prospect', 'child'],
              description: 'Account scope',
              example: 'account',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
              example: '2026-01-30T12:00:00.000Z',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              nullable: true,
              description: 'Last update timestamp (null on creation)',
              example: '2026-01-30T13:00:00.000Z',
            },
          },
        },
        CreateAccountPayload: {
          type: 'object',
          required: ['name', 'scope'],
          properties: {
            name: {
              type: 'string',
              description: 'Account name',
              example: 'New Account',
            },
            scope: {
              type: 'string',
              enum: ['account', 'prospect', 'child'],
              description: 'Account scope',
              example: 'account',
            },
          },
        },
        UpdateAccountPayload: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              description: 'Account name',
              example: 'Updated Account',
            },
            scope: {
              type: 'string',
              enum: ['account', 'prospect', 'child'],
              description: 'Account scope',
              example: 'prospect',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message',
              example: 'Account not found',
            },
          },
        },
        ValidationError: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              code: {
                type: 'string',
                example: 'invalid_type',
              },
              expected: {
                type: 'string',
                example: 'string',
              },
              received: {
                type: 'string',
                example: 'number',
              },
              path: {
                type: 'array',
                items: {
                  type: 'string',
                },
                example: ['name'],
              },
              message: {
                type: 'string',
                example: 'Expected string, received number',
              },
            },
          },
        },
      },
    },
  },
  apis: ['./src/modules/**/*.ts', './src/routes/**/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);

/**
 * @name setupSwagger
 * @description Configures and mounts Swagger UI documentation at /api-docs endpoint
 */
export function setupSwagger(app: Express): void {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}
