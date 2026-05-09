const service = require('../services/warehouse.service');


// GET WAREHOUSE LIST
exports.getWarehouseList = async (
  request,
  reply
) => {

  try {

    const data = request.body.data;

    const result =
      await service.getWarehouseListService(
        request.server.db,
        data
      );

    return {
      success: true,
      message: 'Warehouses fetched successfully',
      data: result
    };

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to fetch warehouses'
    });
  }
};


exports.addWarehouse = async (
  request,
  reply
) => {

  try {

    const data = request.body.data;

    const result =
      await service.addWarehouseService(
        request.server.db,
        data
      );

    return {
      success: true,
      message: 'Warehouse added successfully',
      data: result
    };

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to add warehouse'
    });
  }
};