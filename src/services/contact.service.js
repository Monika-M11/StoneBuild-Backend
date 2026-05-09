exports.getContactListService = async (
  db,
  page,
  count,
  search
) => {

  // pagination calculation
  const offset = (page - 1) * count;

  let query = `
    SELECT *
    FROM contacts
  `;

  let queryParams = [];

  // search support
  if (search) {

    query += `
      WHERE contactName LIKE ?
    `;

    queryParams.push(`%${search}%`);
  }

  // pagination
  query += `
    LIMIT ?
    OFFSET ?
  `;

  queryParams.push(Number(count));
  queryParams.push(Number(offset));

  // get contacts
  const [contacts] = await db.query(
    query,
    queryParams
  );

  // total count query
  let totalQuery = `
    SELECT COUNT(*) as total
    FROM contacts
  `;

  let totalParams = [];

  if (search) {

    totalQuery += `
      WHERE contactName LIKE ?
    `;

    totalParams.push(`%${search}%`);
  }

  const [totalResult] = await db.query(
    totalQuery,
    totalParams
  );

  const total = totalResult[0].total;

  // check next page exists
  const has_more =
    offset + contacts.length < total;

  return {
    contacts,
    total,
    page,
    count,
    has_more
  };
};


// ADD CONTACT
exports.addContactService = async (
  db,
  data
) => {

  const query = `
  
    INSERT INTO contacts (

      contactName,
      phoneNumber,
      email,
      DOB,
      addressLine1,
      addressLine2,
      city,
      pincode,
      bankName,
      branchName,
      bankAccountNumber,
      ifscCode,
      gstin,
      aadhaarNumber,
      panNumber

    )

    VALUES (

      ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?,
      ?, ?, ?

    )
  `;

  const values = [

    data.contactName,
    data.phoneNumber,
    data.email,
    data.DOB,
    data.addressLine1,
    data.addressLine2,
    data.city,
    data.pincode,
    data.bankName,
    data.branchName,
    data.bankAccountNumber,
    data.ifscCode,
    data.gstin,
    data.aadhaarNumber,
    data.panNumber

  ];

  const [result] = await db.query(
    query,
    values
  );

  return {
    id: result.insertId
  };
};

