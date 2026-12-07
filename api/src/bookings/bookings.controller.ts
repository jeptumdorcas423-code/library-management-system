import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Req,
  UseGuards,
  Param,
  ParseIntPipe,
  Query,
  BadRequestException,
} from '@nestjs/common';

import { Request } from 'express';
import { Role } from '@prisma/client';

import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

import { JwtAuthGuard } from '../auth/jwt-auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    role: Role;
  };
}

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
  ) {}

  @Post('bookings')
  @Roles(Role.PATRON)
  create(
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreateBookingDto,
  ) {
    return this.bookingsService.create(
      req.user.userId,
      dto,
    );
  }

  @Get('spaces')
  @Roles(Role.PATRON)
  findSpaces() {
    return this.bookingsService.findSpaces();
  }

  @Get('bookings/calendar')
  @Roles(Role.PATRON)
  getCalendar(
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    if (!startDate || !endDate) {
      throw new BadRequestException(
        'Start date and end date are required',
      );
    }

    return this.bookingsService.getCalendar(
      startDate,
      endDate,
    );
  }

  @Get('admin/bookings')
  @Roles(Role.LIBRARIAN)
  findAll() {
    return this.bookingsService.findAll();
  }

  @Patch('admin/bookings/:id/cancel')
  @Roles(Role.LIBRARIAN)
  cancel(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.bookingsService.cancel(id);
  }
}