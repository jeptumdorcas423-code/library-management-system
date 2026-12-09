import { Test } from '@nestjs/testing';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';

describe('BookingsController', () => {
  it('should be defined', async () => {
    const module = await Test.createTestingModule({
      controllers: [BookingsController],
      providers: [{ provide: BookingsService, useValue: {} }],
    }).compile();

    expect(module.get(BookingsController)).toBeDefined();
  });
});
