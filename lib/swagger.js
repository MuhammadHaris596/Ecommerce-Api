
const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Ecommerce API',
     description: 'This is the REST API documentation for the Ecommerce backend built with Express and MongoDB.',
  },
  host: 'localhost:3000'
};

const outputFile = './swagger-output.json';
const routes = ['./server.js'];


swaggerAutogen(outputFile, routes, doc);

