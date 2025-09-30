// config/swagger.js
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Truck API',
    version: '1.0.0',
    description: 'This is the API documentation for the Truck Management System.',
  },
  servers: [
    {
      url: 'http://localhost:4000/api', // Update this URL if your API is hosted elsewhere
      description: 'Local development server',
    },
  ],
  components: {
    securitySchemes: {
      Bearer: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  security: [
    {
      Bearer: [],
    },
  ],
};

const options = {
  swaggerDefinition,
  // apis: ['./routes/*.js', './controllers/*.js', './services/*.js'], // Add paths to your controller and routes files
  apis: ['./src/routes/*.js', './src/controllers/*.js', './src/services/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

export { swaggerSpec, swaggerUi };
