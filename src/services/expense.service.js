// ADD EXPENSE
exports.addExpenseService = async (
  db,
  data
) => {

  const query = `
  
    INSERT INTO expenses (
      date,
      category,
      amount,
      bankAccount,
      paymentMode
    )

    VALUES (?, ?, ?, ?, ?)

  `;

  const values = [
    data.date,
    data.category,
    data.amount,
    data.bankAccount,
    data.paymentMode
  ];

  const [result] = await db.query(
    query,
    values
  );

  return {
    id: result.insertId
  };
};


// GET EXPENSE LIST
exports.getExpenseListService = async (
  db,
  data
) => {

  const page = Number(data.page) || 1;

  const count = Number(data.count) || 10;

  const offset = (page - 1) * count;

  const search = data.search || '';

  const query = `
  
    SELECT *

    FROM expenses

    WHERE category LIKE ?

    ORDER BY id DESC

    LIMIT ?
    OFFSET ?

  `;

  const values = [
    `%${search}%`,
    count,
    offset
  ];

  const [rows] = await db.query(
    query,
    values
  );

  const [[totalResult]] = await db.query(
    `
      SELECT COUNT(*) as total

      FROM expenses

      WHERE category LIKE ?
    `,
    [`%${search}%`]
  );

  return {
    expenses: rows,
    total: totalResult.total,
    page,
    count,
    has_more:
      offset + rows.length < totalResult.total
  };
};