const service = require('../services/equipment.service');


// ADD EQUIPMENT
exports.addEquipment = async (
  request,
  reply
) => {

  try {

    const data = request.body.data;

    await service.addEquipmentService(
      request.server.db,
      data
    );

    return reply.send({
      success: true,
      message: 'Equipment added successfully'
    });

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to add equipment'
    });
  }
};


// EQUIPMENT LIST
exports.getEquipmentList = async (
  request,
  reply
) => {

  try {

    const data = request.body.data;

    const result =
      await service.getEquipmentListService(
        request.server.db,
        data
      );

    return reply.send({
      success: true,
      message: 'Equipments fetched successfully',
      data: result
    });

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to fetch equipments'
    });
  }
};