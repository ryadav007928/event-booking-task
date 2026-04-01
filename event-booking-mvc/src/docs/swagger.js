const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Event Booking System API',
      version: '1.0.0',
      description: 'MVC based Event Booking System with JWT auth and MongoDB'
    },
    servers: [
      {
        url: 'http://localhost:5000/api'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    paths: {
      '/register': {
        post: {
          summary: 'Register user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    email: { type: 'string' },
                    password: { type: 'string' },
                    role: { type: 'string', enum: ['admin', 'user'] }
                  },
                  required: ['name', 'email', 'password']
                }
              }
            }
          },
          responses: { '201': { description: 'Created' } }
        }
      },
      '/login': {
        post: {
          summary: 'Login user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    email: { type: 'string' },
                    password: { type: 'string' }
                  },
                  required: ['email', 'password']
                }
              }
            }
          },
          responses: { '200': { description: 'OK' } }
        }
      },
      '/events': {
        get: {
          summary: 'Get events',
          parameters: [
            { name: 'start', in: 'query', schema: { type: 'string' } },
            { name: 'end', in: 'query', schema: { type: 'string' } },
            { name: 'page', in: 'query', schema: { type: 'integer' } },
            { name: 'limit', in: 'query', schema: { type: 'integer' } }
          ],
          responses: { '200': { description: 'OK' } }
        },
        post: {
          summary: 'Create event',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    date: { type: 'string', format: 'date-time' },
                    capacity: { type: 'integer' }
                  },
                  required: ['name', 'date', 'capacity']
                }
              }
            }
          },
          responses: { '201': { description: 'Created' } }
        }
      },
      '/events/{id}': {
        put: {
          summary: 'Update event',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { '200': { description: 'Updated' } }
        },
        delete: {
          summary: 'Delete event',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { '200': { description: 'Deleted' } }
        }
      },
      '/bookings': {
        post: {
          summary: 'Book event',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    eventId: { type: 'string' },
                    seats: { type: 'integer' }
                  },
                  required: ['eventId']
                }
              }
            }
          },
          responses: { '201': { description: 'Booked' } }
        }
      },
      '/bookings/my': {
        get: {
          summary: 'Get my bookings',
          security: [{ bearerAuth: [] }],
          responses: { '200': { description: 'OK' } }
        }
      },
      '/bookings/export': {
        get: {
          summary: 'Export bookings as CSV',
          security: [{ bearerAuth: [] }],
          responses: { '200': { description: 'CSV file' } }
        }
      }
    }
  },
  apis: []
};

module.exports = swaggerJSDoc(options);
