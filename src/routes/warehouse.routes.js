const controller = require('../controllers/warehouse.controller');

async function warehouseRoutes(fastify) {

fastify.post(
  '/warehouse-list',
  controller.getWarehouseList
);

fastify.post(
  '/add-warehouse',
  controller.addWarehouse
);

};

module.exports = warehouseRoutes;