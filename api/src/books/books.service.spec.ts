import { Test } from '@nestjs/testing';
import { BooksService } from './books.service';
import { PrismaService } from '../prisma/prisma.service';

describe('BooksService', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      providers: [
        BooksService,
        { provide: PrismaService, useValue: {} },
      ],
    }).compile();

    expect(module.get(BooksService)).toBeDefined();
  });
});
