import { PartialType } from '@nestjs/mapped-types';
import { CreateCropIncomeDto } from './create-crop-income.dto';

export class UpdateCropIncomeDto extends PartialType(CreateCropIncomeDto) {}
