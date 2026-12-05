import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsNumber,
  IsInt,
  IsOptional,
  IsBoolean,
  IsDateString,
  IsPositive,
  Min,
  Max,
} from 'class-validator';

import { ExpenseType } from '@prisma/client';

export class CreateCropExpenseDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsEnum(ExpenseType, {
    message: `expense must be on of ${Object.values(ExpenseType).join(',')}`,
  })
  expense!: ExpenseType;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(99999999.99)
  amount!: number;

  @IsOptional()
  @IsInt()
  @IsPositive()
  quantity?: number;

  @IsOptional()
  @IsString()
  unit?: string;

  @IsDateString()
  @IsNotEmpty()
  expenseDate!: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsOptional()
  @IsBoolean()
  isParma?: boolean;

  @IsOptional()
  @IsBoolean()
  isPaid?: boolean;

  @IsOptional()
  @IsInt()
  @IsPositive()
  cropId?: number;

  @IsOptional()
  @IsInt()
  @IsPositive()
  supplyId?: number;
}