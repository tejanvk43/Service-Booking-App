import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsDateString,
} from 'class-validator';
import { BookingType } from '@prisma/client';

export class CreateBookingDto {
  @IsString()
  @IsNotEmpty()
  serviceId!: string;

  @IsEnum(BookingType)
  type!: BookingType;

  @IsDateString()
  date!: string;

  @IsString()
  @IsNotEmpty()
  timeSlot!: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
