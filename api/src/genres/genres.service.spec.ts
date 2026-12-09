import { Test } from '@nestjs/testing';
import { GenresService } from './genres.service';
import { PrismaService } from '../prisma/prisma.service';

describe('GenresService', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      providers: [
        GenresService,
        { provide: PrismaService, useValue: {} },
      ],
    }).compile();

    expect(module.get(GenresService)).toBeDefined();
  });
});
