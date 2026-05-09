const controller = require('../controllers/expense.controller');

async function expenseRoutes(fastify) {

  fastify.post(
    '/add-expenses',
    controller.addExpense
  );

  fastify.post(
    '/expense-list',
    controller.getExpenseList
  );
}

module.exports = expenseRoutes;