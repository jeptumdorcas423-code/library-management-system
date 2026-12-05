import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  // Patron creates a borrow request
  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    if (book.availableCopies < 1) {
      throw new BadRequestException('No available copies');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }
// Patron views their own borrowing history
findByUser(userId: number) {
  return this.prisma.borrowRequest.findMany({
    where: { userId },
    include: {
      book: true,
    },
    orderBy: {
      requestDate: 'desc',
    },
  });
}
  // List all requests (Librarian)
  findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: {
        requestDate: 'desc',
      },
    });
  }

  // Update request status (Librarian)
  async update(
    id: number,
    dto: UpdateBorrowRequestDto,
  ) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    if (
      dto.status === BorrowStatus.BORROWED &&
      request.status !== BorrowStatus.APPROVED
    ) {
      throw new BadRequestException(
        'Only approved requests can be borrowed',
      );
    }

    if (
      dto.status === BorrowStatus.RETURNED &&
      !(
  request.status === BorrowStatus.BORROWED ||
  request.status === BorrowStatus.OVERDUE
)    ) {
      throw new BadRequestException(
        'Only borrowed books can be returned',
      );
    }

    if (
      dto.status === BorrowStatus.APPROVED &&
      request.status !== BorrowStatus.REQUESTED
    ) {
      throw new BadRequestException(
        'Only requested books can be approved',
      );
    }

    if (
      dto.status === BorrowStatus.RETURNED &&
      !request.dueDate
    ) {
      throw new BadRequestException(
        'Due date is missing',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      let fineAmount = request.fineAmount;

      if (dto.status === BorrowStatus.BORROWED) {
        if (dto.dueDate) {
          // Use the supplied due date.
        } else {
          throw new BadRequestException(
            'A due date is required when issuing a book',
          );
        }

        const result = await tx.book.updateMany({
          where: {
            id: request.bookId,
            availableCopies: { gt: 0 },
          },
          data: {
            availableCopies: { decrement: 1 },
          },
        });

        if (result.count === 0) {
          throw new BadRequestException(
            'No available copies',
          );
        }
      }

      let returnDate: Date | undefined;

      if (dto.status === BorrowStatus.RETURNED) {
        returnDate = new Date();

        fineAmount = calculateFine(
          request.dueDate!,
          returnDate,
        );

        await tx.book.update({
          where: { id: request.bookId },
          data: {
            availableCopies: { increment: 1 },
          },
        });
      }

      return tx.borrowRequest.update({
        where: { id },
        data: {
          status: dto.status,
          ...(dto.status === BorrowStatus.BORROWED && {
            dueDate: new Date(dto.dueDate!),
          }),
          ...(returnDate && { returnDate }),
          fineAmount,
        },
      });
    });
  }
}