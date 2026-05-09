const fastify = require('fastify');
require('dotenv').config();

// create fastify instance
const app = fastify({
  logger: true
});


// --------------------
// Plugins
// --------------------

const cors = require('@fastify/cors');

const dbPlugin = require('./plugins/db.plugin');

const jwtPlugin = require('./plugins/jwt.plugin');


// --------------------
// Routes
// --------------------

const routes = require('./routes');


// --------------------
// Register Plugins
// --------------------

// enable CORS
app.register(cors, {
  origin: true
});

// database plugin
app.register(dbPlugin);

// jwt plugin
app.register(jwtPlugin);


// --------------------
// Register Routes
// --------------------

app.register(routes);


// --------------------
// Global Error Handler
// --------------------

app.setErrorHandler((error, request, reply) => {

  request.log.error(error);

  // custom errors
  if (error.message === 'User already exists') {

    return reply.code(409).send({
      success: false,
      message: error.message
    });

  }

  // default error
  return reply.code(500).send({
    success: false,
    message: 'Internal Server Error'
  });

});


// export app
module.exports = app;