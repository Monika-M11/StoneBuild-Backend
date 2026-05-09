// GET WAREHOUSE LIST
exports.getWarehouseListService = async (
  db,
  data
) => {

  const page = Number(data.page) || 1;

  const count = Number(data.count) || 10;

  const offset = (page - 1) * count;

  const search = data.search || '';

  const query = `
  
    SELECT *
    
    FROM warehouses

    WHERE warehouseName LIKE ?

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
      FROM warehouses
      WHERE warehouseName LIKE ?
    `,
    [`%${search}%`]
  );

  return {
    warehouses: rows,
    total: totalResult.total,
    page,
    count,
    has_more:
      offset + rows.length < totalResult.total
  };
};

exports.addWarehouseService = async (
  db,
  data
) => {

  const {
    warehouseName,
    inchargeNumber,
    address,
    pincode
  } = data;

  const query = `
  
    INSERT INTO warehouses (
      warehouseName,
      inchargeNumber,
      address,
      pincode
    )

    VALUES (?, ?, ?, ?)

  `;

  const values = [
    warehouseName,
    inchargeNumber,
    address,
    pincode
  ];

  const [result] = await db.query(
    query,
    values
  );

  return {
    id: result.insertId
  };
};