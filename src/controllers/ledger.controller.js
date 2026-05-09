const service = require('../services/ledger.service');

// ➕ Add Ledger
const addLedger = async (req, reply) => {
  try {
    const { data } = req.body;

    if (!data?.ledgerType || !data?.ledgerName) {
      return reply.code(400).send({
        status: false,
        message: 'ledgerType and ledgerName are required',
      });
    }

    const result = await service.addLedgerService(
      req.server.db,
      data.ledgerType,
      data.ledgerName
    );

    return reply.send({
      status: true,
      message: 'Ledger added successfully',
      data: result,
    });
  } catch (err) {
    console.error(err);
    return reply.code(500).send({
      status: false,
      message: 'Internal Server Error',
    });
  }
};


const getLedgerList = async (req, reply) => {
  try {
    const { data } = req.body;

    const result = await service.getLedgerListService(
      req.server.db,
      data?.ledgerType || ''
    );

    return reply.send({
      status: true,
      data: {
        ledgers: result,
      },
    });
  } catch (err) {
    console.error(err);
    return reply.code(500).send({
      status: false,
      message: 'Internal Server Error',
    });
  }
};

module.exports = {
  addLedger,
  getLedgerList,
};