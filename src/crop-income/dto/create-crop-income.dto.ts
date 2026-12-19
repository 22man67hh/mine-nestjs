import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsNumber,
  IsInt,
  IsPositive,
  IsDateString,
  Min,
  Max,
  IsDate,
  MaxDate,
} from 'class-validator';

import { IncomeSource, PaymentStatus } from '@prisma/client';
import { Type } from 'class-transformer';

export class CreateCropIncomeDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsOptional()
  @IsEnum(IncomeSource)
  source?: IncomeSource;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  quantity?: number;

  @IsOptional()
  @IsString()
  unit?: string;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(99999999.99)
  pricePerUnit?: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(99999999.99)
  totalAmount!: number;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  @MaxDate(()=>new Date(),{
    message: 'Income date cannot be in the future',
  })
  incomeDate?: Date;

  @IsOptional()
  @IsString()
  buyerName?: string;

  @IsOptional()
  @IsEnum(PaymentStatus)
  paymentStatus?: PaymentStatus;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsString()
  receiptUrl?: string;

  @IsInt()
  @IsPositive()
  cropId!: number;
}