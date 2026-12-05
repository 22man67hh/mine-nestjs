import {
  IsEnum,
  IsNotEmpty,
  isNumber,
  IsNumber,
  IsPositive,
  IsString,
} from 'class-validator';

import { SupplyCategory, SupplyUnit } from '@prisma/client';
export class CreateFarmSupplyDto {
  @IsNotEmpty()
  @IsString()
  name!: string;

  @IsNotEmpty()
  @IsEnum(SupplyCategory, {
    message: `category must be one of ${Object.values(SupplyCategory).join(',')}`,
  })
  category!: SupplyCategory;

  @IsNotEmpty()
  @IsEnum(SupplyUnit, {
    message: `unit must be one of ${Object.values(SupplyUnit).join(',')}`,
  })
  purchaseUnit!: SupplyUnit;

  @IsNotEmpty()
  @IsEnum(SupplyUnit, {
    message: `unit must be one of ${Object.values(SupplyUnit).join(',')}`,
  })
  consumeUnit!: SupplyUnit;

  @IsNumber()
  @IsPositive()
  availableQuantity?: number;

  @IsNumber()
  @IsPositive()
  avgPricePerUnit?: number;

  @IsNumber()
  @IsPositive()
  lowStockThreshold?: number;
}
