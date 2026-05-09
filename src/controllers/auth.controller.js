const service = require('../services/auth.service');

exports.login = async (request, reply) => {

  try {

    const result = await service.loginService(
      request.server.db,
      request.body.data,
      request.server
    );

    return {
      success: true,
      ...result
    };

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Login failed'
    });

  }

};