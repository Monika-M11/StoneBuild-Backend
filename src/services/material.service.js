// ADD MATERIAL
exports.addMaterialService = async (
  db,
  data
) => {

  const query = `
  
    INSERT INTO materials (
      materialName,
      hsn,
      shortCode,
      printingName,
      gst,
      cess
    )

    VALUES (?, ?, ?, ?, ?, ?)

  `;

  const values = [
    data.materialName,
    data.hsn,
    data.shortCode,
    data.printingName,
    data.gst,
    data.cess
  ];

  const [result] = await db.query(
    query,
    values
  );

  return {
    id: result.insertId
  };
};


// GET MATERIAL LIST
exports.getMaterialListService = async (
  db,
  data
) => {

  const page = Number(data.page) || 1;

  const count = Number(data.count) || 10;

  const offset = (page - 1) * count;

  const search = data.search || '';

  const query = `
  
    SELECT *

    FROM materials

    WHERE materialName LIKE ?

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

      FROM materials

      WHERE materialName LIKE ?
    `,
    [`%${search}%`]
  );

  return {
    materials: rows,
    total: totalResult.total,
    page,
    count,
    has_more:
      offset + rows.length < totalResult.total
  };
};