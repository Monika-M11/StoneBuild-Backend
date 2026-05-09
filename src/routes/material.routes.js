const controller = require('../controllers/material.controller');

async function materialRoutes(fastify) {

  fastify.post(
    '/add-material',
    controller.addMaterial
  );

  fastify.post(
    '/material-list',
    controller.getMaterialList
  );
}

module.exports = materialRoutes;