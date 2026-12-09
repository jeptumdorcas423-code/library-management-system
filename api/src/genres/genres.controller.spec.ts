import { Test } from '@nestjs/testing';
import { GenresController } from './genres.controller';
import { GenresService } from './genres.service';

describe('GenresController', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      controllers: [GenresController],
      providers: [{ provide: GenresService, useValue: {} }],
    }).compile();

    expect(module.get(GenresController)).toBeDefined();
  });
});
