const fp = require("fastify-plugin");
const jwt = require("@fastify/jwt");

async function jwtPlugin(fastify) {

  await fastify.register(jwt, {
    secret: process.env.JWT_SECRET,
  });

}

module.exports = fp(jwtPlugin);