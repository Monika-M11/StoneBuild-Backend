const service = require('../services/purchase.service');


// ADD PURCHASE
exports.addPurchase = async (
  request,
  reply
) => {

  try {

    const data = request.body.data;

    const result =
      await service.addPurchaseService(
        request.server.db,
        data
      );

    return reply.send({
      success: true,
      message: 'Purchase added successfully',
      data: result
    });

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to add purchase'
    });
  }
};


// GET PURCHASE LIST
exports.getPurchaseList = async (
  request,
  reply
) => {

  try {

    const data = request.body.data;

    const result =
      await service.getPurchaseListService(
        request.server.db,
        data
      );

    return reply.send({
      success: true,
      message: 'Purchases fetched successfully',
      data: result
    });

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to fetch purchases'
    });
  }
};