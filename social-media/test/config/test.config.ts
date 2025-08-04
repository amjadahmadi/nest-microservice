export const testConfig = {
  database: {
    type: 'postgres',
    host: 'localhost',
    port: '5432',
    username: 'user',
    password: 'pass',
    database: 'test_socialmedia',
    synchronize: true,
  },
  app: {
    messagePrefix: 'TEST'
  },
  auth: {
    jwt: {
      secret: 'secret-123',
      expiresIn: '1m',
    },
  },
};
