// ADD EQUIPMENT
exports.addEquipmentService = async (
  db,
  data
) => {

 const query = `
  INSERT INTO equipments (
    name,
    brand,
    model,
    totalCount,
    status
  )
  VALUES (?, ?, ?, ?, ?)
`;

const values = [
  data.name,
  data.brand,
  data.model,
  data.totalCount,
  data.status || 'Available'
];

  await db.query(query, values);
};



// GET EQUIPMENT LIST
exports.getEquipmentListService = async (
  db,
  data
) => {

  const page = Number(data.page) || 1;

  const count = Number(data.count) || 10;

  const offset = (page - 1) * count;

  const search = data.search || '';

  const query = `

    SELECT *

    FROM equipments

    WHERE name LIKE ?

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

      FROM equipments

      WHERE name LIKE ?
    `,
    [`%${search}%`]
  );

  return {

    equipments: rows.map((item) => ({
      ...item,
      serialNumbers: JSON.parse(
        item.serialNumbers || '[]'
      )
    })),

    total: totalResult.total,

    page,

    count,

    has_more:
      offset + rows.length < totalResult.total
  };
};