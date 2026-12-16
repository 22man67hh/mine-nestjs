import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  Min,
} from 'class-validator';

export enum CropType {
  WHEAT = 'WHEAT',
  RICE = 'RICE',
  FLOUR = 'FLOUR',
  CORN = 'CORN',
  VEGETABLE = 'VEGETABLE',
  FRUIT = 'FRUIT',
  PULSES = 'PULSES',

  COTTON = 'COTTON',
  OTHER = 'OTHER',
}

export class CreateCropDto {
  @IsString()
  @IsNotEmpty({ message: 'name is required' })
  name!: string;

  // @IsOptional()
  // imagePath?: string;
  @IsString()
  @IsNotEmpty()
  plantDate!: string;
  @IsOptional()
  @IsString()
  harvestDate?: string;
  @IsEnum(CropType, {
    message: `crop type be must be one of ${Object.values(CropType)}`,
  })
  cropType!: CropType;
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  quantity?: number;


@IsOptional()
@IsNumber({ maxDecimalPlaces: 2 })
@Min(0)
@Max(99999999.99)
fieldArea?: number;
@IsOptional()
@IsString()
fieldUnit?: string;



  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsString()
  @IsNotEmpty()
  unit!: string;

  
 
}
