const controller = require('../controllers/equipment.controller');

async function equipmentRoutes(fastify) {

  // ADD EQUIPMENT
  fastify.post(
    '/add-equipment',
    controller.addEquipment
  );

  // EQUIPMENT LIST
  fastify.post(
    '/equipment-list',
    controller.getEquipmentList
  );
}

module.exports = equipmentRoutes;