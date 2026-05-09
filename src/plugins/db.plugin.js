const fp = require("fastify-plugin");
const mysql = require("mysql2/promise");

async function dbPlugin(fastify) {

  try {

    const pool = mysql.createPool({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASS || "",
      database: process.env.DB_NAME,

      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    // TEST CONNECTION
    const connection = await pool.getConnection();

    console.log("✅ MySQL Connected");

    connection.release();

    // DECORATE FASTIFY
    fastify.decorate("db", pool);

    // CLOSE CONNECTION
    fastify.addHook("onClose", async () => {
      await pool.end();
    });

  } catch (error) {

    fastify.log.error(error);

    process.exit(1);

  }

}

module.exports = fp(dbPlugin);