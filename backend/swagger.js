const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'GenAI Colosseum API',
      version: '1.0.0',
      description: 'API documentation for GenAI Colosseum backend',
    },
    servers: [
      {
        url: 'https://genai-colosseum-website.onrender.com',
        description: 'Production server',
      },
      {
        url: 'http://localhost:5000',
        description: 'Local server',
      },
    ],
  },
  apis: ['./routes/*.js'], // 👈 where your routes live
};

module.exports = swaggerJSDoc(options);
