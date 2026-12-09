import { Test } from '@nestjs/testing';
import { BorrowRequestsController } from './borrow-requests.controller';
import { BorrowRequestsService } from './borrow-requests.service';

describe('BorrowRequestsController', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      controllers: [BorrowRequestsController],
      providers: [{ provide: BorrowRequestsService, useValue: {} }],
    }).compile();

    expect(module.get(BorrowRequestsController)).toBeDefined();
  });
});
