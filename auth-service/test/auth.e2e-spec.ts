// Set environment variables before any imports
process.env.NODE_ENV = 'development';

import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { TestSetup } from './utils/test-setup';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Role } from 'shared-utils/common/enums/role.enum';

import { User } from '../src/users/user.entity/user.entity';
import { PasswordService } from '../src/users/password/password.service';
import { JwtService } from '@nestjs/jwt';



describe('AppController (e2e)', () => {
  let testSetup: TestSetup;

  beforeEach(async () => {
    testSetup = await TestSetup.create(AppModule);
  });

  afterEach(async () => {
    if (testSetup) {
      await testSetup.cleanup();
    }
  });

  afterAll(async () => {
    if (testSetup) {
      await testSetup.teardown();
    }
  });

  const testUser = {
    email: 'test@example.com',
    password: '@Aa123456789',
    confirmPassword: '@Aa123456789',
    name: 'test',
  };
  it('/auth/register (Post)', () => {
    return request(testSetup.app.getHttpServer())
      .post('/auth/register')
      .send(testUser)
      .expect(201)
      .expect((res) => {
        expect(res.body.accessToken.length).toBeGreaterThan(0);
        expect(res.body).not.toHaveProperty('password');
        expect(res.body).not.toHaveProperty('confirmPassword');
      });
  });
  it('/auth/register (Post) dupliacte-email', async () => {
    await request(testSetup.app.getHttpServer())
      .post('/auth/register')
      .send(testUser);
    return request(testSetup.app.getHttpServer())
      .post('/auth/register')
      .send(testUser)
      .expect(400);
  });

  it('/auth/login (Post)', async () => {
    await request(testSetup.app.getHttpServer())
      .post('/auth/register')
      .send(testUser);
    const response = await request(testSetup.app.getHttpServer())
      .post('/auth/login')
      .send({ email: testUser.email, password: testUser.password });
    expect(response.status).toBe(200);
    expect(response.body.accessToken.length).toBeGreaterThan(0);
    expect(response.body).not.toHaveProperty('password');
    expect(response.body).not.toHaveProperty('confirmPassword');
  });
  it('/auth/profile (get)', async () => {
    await request(testSetup.app.getHttpServer())
      .post('/auth/register')
      .send(testUser);
    const response = await request(testSetup.app.getHttpServer())
      .post('/auth/login')
      .send({ email: testUser.email, password: testUser.password });
    const token = response.body.accessToken;
    return await request(testSetup.app.getHttpServer())
      .get('/auth/profile')
      .set('Authorization', `Bearer ${token}`)
      .expect(200)
      .expect((res) => {
        expect(res.body.email).toBe(testUser.email);
      });
  });
  it('it should includ roles in JWT', async () => {
    const userRepo = testSetup.app.get(getRepositoryToken(User));
    await userRepo.save({
      ...testUser,
      roles: [Role.ADMIN],
      password: await testSetup.app
        .get(PasswordService)
        .hashPassword(testUser.password),
    });
    const response = await request(testSetup.app.getHttpServer())
      .post('/auth/login')
      .send({ email: testUser.email, password: testUser.password });
    const decoded = testSetup.app
      .get(JwtService)
      .verify(response.body.accessToken);
    expect(decoded.roles).toBeDefined();
    expect(decoded.roles).toContain(Role.ADMIN);
  });

  it('auth/register register admin', async () => {
    const userAdmin = {
      ...testUser,
      roles: [Role.USER],
    };
    userAdmin.email = "admin@email.com"
    await request(testSetup.app.getHttpServer())
      .post('/auth/register')
      .send(userAdmin)
      .expect(201);
    const userRepo = testSetup.app.get(getRepositoryToken(User));
    const user =await userRepo.findOne({ where: { email: userAdmin.email } });
    expect(user.roles).not.toContain(Role.ADMIN);
  });
});
