require("dotenv").config();

const app = require("./app");

const startServer = async () => {

  try {

    await app.listen({
      port: process.env.PORT || 3000,
      host: "0.0.0.0",
    });

    console.log(
      `🚀 Server Running On Port ${process.env.PORT}`
    );

  } catch (error) {

    app.log.error(error);

    process.exit(1);

  }

};

startServer();