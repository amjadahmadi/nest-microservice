export const testConfig = {
  database: {
    type: 'postgres',
    host: 'localhost',
    port: '5432',
    username: 'user',
    password: 'pass',
    database: 'test_auth',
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
