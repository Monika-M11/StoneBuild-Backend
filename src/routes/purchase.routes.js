const controller = require('../controllers/purchase.controller');

async function purchaseRoutes(fastify) {

  fastify.post(
    '/add-purchase',
    controller.addPurchase
  );

  fastify.post(
    '/purchase-list',
    controller.getPurchaseList
  );
}

module.exports = purchaseRoutes;