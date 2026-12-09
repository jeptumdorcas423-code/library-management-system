import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import * as bcrypt from 'bcrypt';

import { AppModule } from './../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Library Management System (e2e)', () => {
  let app: INestApplication<App>;
  let patronToken: string;
  let librarianToken: string;

  const password = 'Password123!';

  const mockUsers = [
    {
      id: 1,
      name: 'Test Patron',
      email: 'patron@test.com',
      password: '',
      role: 'PATRON',
    },
    {
      id: 2,
      name: 'Test Librarian',
      email: 'librarian@test.com',
      password: '',
      role: 'LIBRARIAN',
    },
  ];

  const mockPrisma = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    book: {
      findMany: jest.fn().mockResolvedValue([]),
    },
    genre: {
      findMany: jest.fn().mockResolvedValue([]),
    },
    space: {
      findUnique: jest.fn(),
      findMany: jest.fn().mockResolvedValue([]),
    },
    booking: {
      findFirst: jest.fn(),
      findMany: jest.fn().mockResolvedValue([]),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
  };

  beforeAll(async () => {
    process.env.JWT_SECRET = 'test-secret-key-for-e2e-testing';

    const hashedPassword = await bcrypt.hash(password, 10);

    mockUsers.forEach((user) => {
      user.password = hashedPassword;
    });

    mockPrisma.user.findUnique.mockImplementation(({ where }) =>
      Promise.resolve(
        mockUsers.find((user) => user.email === where.email) ?? null,
      ),
    );

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(mockPrisma)
      .compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    await app.init();

    const patronLogin = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'patron@test.com',
        password,
      });

    patronToken = patronLogin.body.access_token;

    const librarianLogin = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'librarian@test.com',
        password,
      });

    librarianToken = librarianLogin.body.access_token;
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    jest.clearAllMocks();

    mockPrisma.booking.findFirst.mockResolvedValue(null);
    mockPrisma.booking.create.mockResolvedValue({
      id: 1,
      userId: 1,
      spaceId: 1,
      status: 'CONFIRMED',
    });
    mockPrisma.booking.findMany.mockResolvedValue([]);
    mockPrisma.space.findUnique.mockResolvedValue({
      id: 1,
      name: 'Study Room 1',
      capacity: 4,
    });
  });

  describe('Application', () => {
    it('GET / should return Hello World', () => {
      return request(app.getHttpServer())
        .get('/')
        .expect(200)
        .expect('Hello World!');
    });
  });

  describe('Authentication', () => {
    it('should successfully log in a patron', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'patron@test.com',
          password,
        })
        .expect(201);

      expect(response.body.access_token).toBeDefined();
      expect(response.body.user.role).toBe('PATRON');
    });

    it('should reject an incorrect password', () => {
      return request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'patron@test.com',
          password: 'wrongpassword',
        })
        .expect(401);
    });
  });

  describe('Role-based access control', () => {
    it('should reject requests without authentication', () => {
      return request(app.getHttpServer()).get('/admin/bookings').expect(401);
    });

    it('should prevent a patron from accessing librarian bookings', () => {
      return request(app.getHttpServer())
        .get('/admin/bookings')
        .set('Authorization', `Bearer ${patronToken}`)
        .expect(403);
    });

    it('should allow a librarian to access all bookings', () => {
      return request(app.getHttpServer())
        .get('/admin/bookings')
        .set('Authorization', `Bearer ${librarianToken}`)
        .expect(200);
    });
  });

  describe('Study-space booking', () => {
    const bookingData = {
      spaceId: 1,
      date: '2027-01-15',
      startTime: '2027-01-15T09:00:00.000Z',
      endTime: '2027-01-15T10:00:00.000Z',
    };

    it('should allow a patron to create a booking', async () => {
      await request(app.getHttpServer())
        .post('/bookings')
        .set('Authorization', `Bearer ${patronToken}`)
        .send(bookingData)
        .expect(201);

      expect(mockPrisma.booking.create).toHaveBeenCalled();
    });

    it('should reject a booking that overlaps with an existing booking', async () => {
      mockPrisma.booking.findFirst.mockResolvedValue({
        id: 5,
        spaceId: 1,
        status: 'CONFIRMED',
      });

      await request(app.getHttpServer())
        .post('/bookings')
        .set('Authorization', `Bearer ${patronToken}`)
        .send(bookingData)
        .expect(409);

      expect(mockPrisma.booking.create).not.toHaveBeenCalled();
    });

    it('should reject a booking when the end time is before the start time', () => {
      return request(app.getHttpServer())
        .post('/bookings')
        .set('Authorization', `Bearer ${patronToken}`)
        .send({
          ...bookingData,
          startTime: '2027-01-15T11:00:00.000Z',
          endTime: '2027-01-15T10:00:00.000Z',
        })
        .expect(400);
    });
  });
});
