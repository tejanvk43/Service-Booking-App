import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEnquiryDto } from './dto/create-enquiry.dto.js';

@Injectable()
export class EnquiriesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateEnquiryDto) {
    // Verify product exists
    const product = await this.prisma.product.findUnique({
      where: { id: dto.productId },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return this.prisma.enquiry.create({
      data: {
        userId,
        productId: dto.productId,
        message: dto.message,
      },
      include: {
        product: { select: { id: true, name: true } },
      },
    });
  }
}
