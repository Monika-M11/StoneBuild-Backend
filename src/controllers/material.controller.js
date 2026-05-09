const service = require('../services/material.service');


// ADD MATERIAL
exports.addMaterial = async (
  request,
  reply
) => {

  try {

    const data = request.body.data;

    const result =
      await service.addMaterialService(
        request.server.db,
        data
      );

    return reply.send({
      success: true,
      message: 'Material added successfully',
      data: result
    });

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to add material'
    });
  }
};


// GET MATERIAL LIST
exports.getMaterialList = async (
  request,
  reply
) => {

  try {

    const data = request.body.data;

    const result =
      await service.getMaterialListService(
        request.server.db,
        data
      );

    return reply.send({
      success: true,
      message: 'Materials fetched successfully',
      data: result
    });

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to fetch materials'
    });
  }
};