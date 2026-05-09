const controller = require('../controllers/contact.controller');

async function contactRoutes(fastify) {

  // POST /contact-list
  fastify.post(
    '/contact-list',
    controller.getContactList
  );

  // POST /add-contact
  fastify.post(
    '/add-contact',
    controller.addContact
  );

}

module.exports = contactRoutes;