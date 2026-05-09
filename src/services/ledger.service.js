// Use Fastify-decorated DB pool (set in src/plugins/db.plugin.js)
// IMPORTANT: db is injected as request.server.db in controllers.

const addLedgerService = async (serverDb, ledgerType, ledgerName) => {
  const [result] = await serverDb.execute(

    `INSERT INTO ledgers (ledger_type, ledger_name) VALUES (?, ?)`,
    [ledgerType, ledgerName]
  );

  return {
    id: result.insertId,
    ledgerType,
    ledgerName,
  };
};

// 📄 Get Ledger List
const getLedgerListService = async (serverDb, ledgerType) => {
  let query = `SELECT * FROM ledgers`;
  let params = [];

  if (ledgerType) {
    query += ` WHERE ledger_type = ?`;
    params.push(ledgerType);
  }

  const [rows] = await serverDb.execute(query, params);

  return rows.map((r) => ({
    id: r.id,
    ledgerType: r.ledger_type,
    ledgerName: r.ledger_name,
  }));
};

module.exports = {
  addLedgerService,
  getLedgerListService,
};