const controller = require('../controllers/ledger.controller');

async function ledgerRoutes(fastify) {
  fastify.post('/new-ledger', controller.addLedger);
  fastify.post('/ledger-list', controller.getLedgerList);
}

module.exports = ledgerRoutes;