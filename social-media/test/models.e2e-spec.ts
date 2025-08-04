// Set environment variables before any imports
process.env.NODE_ENV = 'development';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { TestSetup } from './utils/test-setup';
import * as fs from 'fs';
import { join } from 'path';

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

  const testModels = {
    make: 'Toyota',
    model: 'Camry',
    year: '2021',
    bodyType: 'Sedan',
    price: '25000',
    mileage: '30000',
    isNew: false,
  };
  const testUser = {
    email: 'test@example.com',
    password: '@Aa123456789',
    confirmPassword: '@Aa123456789',
    name: 'test',
  };
  it('/models/create (Post)', async () => {
    await request(testSetup.app.getHttpServer())
      .post('/models/create')
      .attach(
        'exterior',
        fs.createReadStream(join(__dirname, 'fixtures/exterior1.jpg')),
      )
      .attach(
        'exterior',
        fs.createReadStream(join(__dirname, 'fixtures/exterior2.jpg')),
      )
      .attach(
        'interior',
        fs.createReadStream(join(__dirname, 'fixtures/interior1.jpg')),
      )
      .field('make', testModels.make)
      .field('model', testModels.model)
      .field('year', testModels.year)
      .field('bodyType', testModels.bodyType)
      .field('price', testModels.price)
      .field('mileage', testModels.mileage)
      .field('isNew', String(testModels.isNew))
      .expect((res) => {
        console.log(res.body); // <-- Add this
      }) // convert boolean to string
      .expect(201)
      .expect((res) => {
        expect(res.body.make).toBe(testModels.make);
        expect(res.body.ownerId).toBe("user-123");
        expect(res.body.model).toBe(testModels.model);
        expect(res.body.year).toBe(testModels.year);
        expect(res.body.bodyType).toBe(testModels.bodyType);
        expect(res.body.price).toBe(testModels.price);
        expect(res.body.mileage).toBe(testModels.mileage);
        expect(res.body.isNew).toBe(testModels.isNew);
        expect(res.body.exteriorImageUrls.length).toBe(2);
        expect(res.body.interiorImageUrls.length).toBe(1);
      });
  });
});
