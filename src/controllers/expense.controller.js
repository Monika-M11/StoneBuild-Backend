const service = require('../services/expense.service');


// ADD EXPENSE
exports.addExpense = async (
  request,
  reply
) => {

  try {

    const data = request.body.data;

    const result =
      await service.addExpenseService(
        request.server.db,
        data
      );

    return reply.send({
      success: true,
      message: 'Expense added successfully',
      data: result
    });

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to add expense'
    });
  }
};


// GET EXPENSE LIST
exports.getExpenseList = async (
  request,
  reply
) => {

  try {

    const data = request.body.data;

    const result =
      await service.getExpenseListService(
        request.server.db,
        data
      );

    return reply.send({
      success: true,
      message: 'Expenses fetched successfully',
      data: result
    });

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to fetch expenses'
    });
  }
};