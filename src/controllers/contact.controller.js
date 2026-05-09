const service = require('../services/contact.service');


// ADD CONTACT
exports.addContact = async (
  request,
  reply
) => {

  try {

    // ✅ extract actual payload
    const data = request.body.data;

    console.log('ADD CONTACT DATA:', data);

    const result =
      await service.addContactService(
        request.server.db,
        data
      );

    return {
      success: true,
      message: 'Contact added successfully',
      data: result
    };

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to add contact'
    });
  }
};

exports.getContactList = async (request, reply) => {

  try {

    const {
      page = 1,
      count = 10,
      search = ''
    } = request.body.data;

    const result = await service.getContactListService(
      request.server.db,
      page,
      count,
      search
    );

    return {
      success: true,
      message: 'Contacts fetched successfully',
      data: result
    };

  } catch (error) {

    request.log.error(error);

    return reply.code(500).send({
      success: false,
      message: 'Failed to fetch contacts'
    });
  }
};