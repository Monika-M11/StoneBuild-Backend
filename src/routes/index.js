async function routes(fastify) {

  // health check
  fastify.get('/', async () => {

    return {
      success: true,
      message: 'API Running'
    };

  });


  // auth routes
  fastify.register(
    require('./auth.routes'),
    {
      prefix: '/auth'
    }
  );


  fastify.register(
  require('./contact.routes'),
  {
    prefix: '/contacts'
  }
);


  fastify.register(
  require('./warehouse.routes'),
  {
    prefix: '/warehouse'
  }
);


  fastify.register(
  require('./equipment.routes'),
  {
    prefix: '/equipment'
  }
);


  fastify.register(
  require('./expense.routes'),
  {
    prefix: '/expense'
  }
);


  fastify.register(
  require('./material.routes'),
  {
    prefix: '/material'
  }
);



  fastify.register(
  require('./purchase.routes'),
  {
    prefix: '/purchase'
  }
);


  fastify.register(
  require('./ledger.routes'),
  {
    prefix: '/ledger'
  }
);
}

module.exports = routes;