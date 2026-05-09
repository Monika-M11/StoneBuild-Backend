// ADD PURCHASE
exports.addPurchaseService = async (
  db,
  data
) => {

  // INSERT PURCHASE
  const purchaseQuery = `
  
    INSERT INTO purchases (
      orderDate,
      contactName,
      vehicleType,
      vehicleAmount,
      deliveryDate,
      remarks
    )

    VALUES (?, ?, ?, ?, ?, ?)

  `;

  const purchaseValues = [
    data.orderDate,
    data.contactName,
    data.vehicleType,
    data.vehicleAmount,
    data.deliveryDate,
    data.remarks
  ];

  const [purchaseResult] = await db.query(
    purchaseQuery,
    purchaseValues
  );

  const purchaseId = purchaseResult.insertId;

  // INSERT MATERIALS
  for (const item of data.materials) {

    const materialQuery = `
    
      INSERT INTO purchase_materials (
        purchaseId,
        material,
        qty,
        unit,
        rate,
        tax,
        total
      )

      VALUES (?, ?, ?, ?, ?, ?, ?)

    `;

    const materialValues = [
      purchaseId,
      item.material,
      item.qty,
      item.unit,
      item.rate,
      item.tax,
      item.total
    ];

    await db.query(
      materialQuery,
      materialValues
    );
  }

  return {
    purchaseId
  };
};


// GET PURCHASE LIST
exports.getPurchaseListService = async (
  db,
  data
) => {

  const page = Number(data.page) || 1;

  const count = Number(data.count) || 10;

  const offset = (page - 1) * count;

  const search = data.search || '';

  const query = `
  
    SELECT *

    FROM purchases

    WHERE contactName LIKE ?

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

  // FETCH MATERIALS FOR EACH PURCHASE
  for (const purchase of rows) {

    const [materials] = await db.query(
      `
        SELECT *

        FROM purchase_materials

        WHERE purchaseId = ?
      `,
      [purchase.id]
    );

    purchase.materials = materials;
  }

  const [[totalResult]] = await db.query(
    `
      SELECT COUNT(*) as total

      FROM purchases

      WHERE contactName LIKE ?
    `,
    [`%${search}%`]
  );

  return {
    purchases: rows,
    total: totalResult.total,
    page,
    count,
    has_more:
      offset + rows.length < totalResult.total
  };
};