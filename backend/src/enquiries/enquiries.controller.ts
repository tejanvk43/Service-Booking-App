import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { EnquiriesService } from './enquiries.service.js';
import { CreateEnquiryDto } from './dto/create-enquiry.dto.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';

@Controller('enquiries')
@UseGuards(JwtAuthGuard)
export class EnquiriesController {
  constructor(private readonly enquiriesService: EnquiriesService) {}

  @Post()
  create(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateEnquiryDto,
  ) {
    return this.enquiriesService.create(userId, dto);
  }
}
