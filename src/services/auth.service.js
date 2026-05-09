exports.loginService = async (
  db,
  data,
  fastify
) => {

  const { username, password } = data;

  const [users] = await db.query(
    'SELECT * FROM users WHERE username = ?',
    [username]
  );

  if (users.length === 0) {
    throw new Error('USER_NOT_FOUND');
  }

  const user = users[0];

  if (user.password !== password) {
    throw new Error('INVALID_PASSWORD');
  }

  const token = fastify.jwt.sign({
    userId: user.id,
    username: user.username
  });

  return {
    message: 'Login successful',
    token,
    
  };

};