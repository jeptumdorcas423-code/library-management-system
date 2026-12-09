import { Test } from '@nestjs/testing';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';

describe('BooksController', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      controllers: [BooksController],
      providers: [{ provide: BooksService, useValue: {} }],
    }).compile();

    expect(module.get(BooksController)).toBeDefined();
  });
});
