import { Test } from '@nestjs/testing';
import { BorrowRequestsService } from './borrow-requests.service';
import { PrismaService } from '../prisma/prisma.service';

describe('BorrowRequestsService', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      providers: [
        BorrowRequestsService,
        { provide: PrismaService, useValue: {} },
      ],
    }).compile();

    expect(module.get(BorrowRequestsService)).toBeDefined();
  });
});
